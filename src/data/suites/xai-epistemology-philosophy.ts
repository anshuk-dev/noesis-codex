import type { PhilosophySuite } from '../../types/philosophy';

const xaiEpistemologyPhilosophy: PhilosophySuite = {
  id: 'xai-epistemology-philosophy',
  code: '18',
  title: 'Philosophy of Explainable AI (XAI) & Opacity',
  subtitle: 'Post-Hoc vs. Intrinsic Fidelity, Link Uncertainty, Pragmatic XAI & Placebos',
  group: 'Philosophy of Science & Explainability',
  guideWords: 'EXPLAINABILITY — RECOURSE',
  summary:
    'A comprehensive philosophical, formal, and socio-technical study of Explainable AI (XAI) and epistemic opacity across three interlocking arenas: (1) Intrinsic Intelligibility, Post-Hoc XAI & Representational Fidelity — Zachary Lipton\'s mythos of interpretability (simulatability, decomposability, algorithmic transparency vs. post-hoc stories), Doshi-Velez & Kim\'s three-tier evaluation taxonomy, LIME perturbation instability, SHAP Shapley axioms vs. off-manifold causal failures (Kumar et al.), Sundararajan et al.\'s Integrated Gradients, Adebayo et al.\'s saliency randomization sanity checks, Wachter/Mittelstadt/Russell counterfactuals vs. Karimi/Ustun causal algorithmic recourse, and TCAV vs. mechanistic circuits/SAEs; (2) XAI Epistemology, Link Uncertainty & Pragmatic Understanding — Andrés Páez\'s pragmatic turn, Emily Sullivan\'s link uncertainty vs. implementation opacity, Kathleen Creel\'s functional/structural/run transparency, Juan Durán & Nico Formanek\'s computational reliabilism, Tim Miller\'s social/contrastive explanation criteria, Tania Lombrozo\'s cognitive simplicity-breadth trade-offs, Erasmus–Brunet–Fisher\'s algorithmic explanation defense, and Zerilli et al.\'s human–AI double-standards critique; and (3) Critiques of XAI, Illusion of Explanation & Governance — Cynthia Rudin\'s call to stop explaining black boxes in high-stakes domains via Rashomon sets and inherently interpretable models, Watson & Floridi\'s Explanation Game, Mittelstadt–Russell–Wachter on scientific vs. everyday explanations, Ghassemi–Oakden-Rayner–Beam\'s medical XAI critique, Slack et al.\'s adversarial fairwashing, Kaur et al.\'s explanatory placebos, GDPR Article 22 and EU AI Act governance vs. contestable recourse, and frontier LLM self-explanation audits.',
  primarySources: [
    'Zachary C. Lipton, "The Mythos of Model Interpretability" (Queue / ICML Workshop 2016/2018)',
    'Finale Doshi-Velez & Been Kim, "Towards A Rigorous Science of Interpretable Machine Learning" (arXiv 2017)',
    'Marco Tulio Ribeiro, Sameer Singh & Carlos Guestrin, "\"Why Should I Trust You?\": Explaining the Predictions of Any Classifier" (KDD 2016 — LIME)',
    'Scott M. Lundberg & Su-In Lee, "A Unified Approach to Interpreting Model Predictions" (NeurIPS 2017 — SHAP)',
    'I. Elizabeth Kumar, Suresh Venkatasubramanian, Carlos Scheidegger & Sorelle Friedler, "Problems with Shapley-value-based Explanations as Feature Importance Measures" (ICML 2020)',
    'Mukund Sundararajan, Ankur Taly & Qiqi Yan, "Axiomatic Attribution for Deep Networks" (ICML 2017 — Integrated Gradients)',
    'Julius Adebayo, Justin Gilmer, Michael Muelly, Ian Goodfellow, Moritz Hardt & Been Kim, "Sanity Checks for Saliency Maps" (NeurIPS 2018)',
    'Sandra Wachter, Brent Mittelstadt & Chris Russell, "Counterfactual Explanations Without Opening the Black Box: Automated Decisions and the GDPR" (Harvard JOLT 2017)',
    'Andrés Páez, "The Pragmatic Turn in Explainable Artificial Intelligence (XAI)" (Minds and Machines 2019)',
    'Emily Sullivan, "Understanding from Machine Learning Models" (British Journal for the Philosophy of Science 2022)',
    'Kathleen A. Creel, "Transparency in Complex Computational Systems" (Philosophy of Science 2020)',
    'Tim Miller, "Explanation in Artificial Intelligence: Insights from the Social Sciences" (Artificial Intelligence 2019)',
    'Cynthia Rudin, "Stop Explaining Black Box Machine Learning Models for High Stakes Decisions and Use Interpretable Models Instead" (Nature Machine Intelligence 2019)',
    'Brent Mittelstadt, Chris Russell & Sandra Wachter, "Explaining Explanations in AI" (ACM FAT 2019)',
    'David S. Watson & Luciano Floridi, "The Explanation Game: A Formal Framework for Interpretable Machine Learning" (Synthese 2021)',
    'Marzyeh Ghassemi, Luke Oakden-Rayner & Andrew L. Beam, "The False Hope of Current Approaches to Explainable Artificial Intelligence in Health Care" (The Lancet Digital Health 2021)',
  ],
  etymologyLexicon: [
    {
      term: 'Intrinsic vs. Post-Hoc Interpretability',
      transliteration: 'Ante-hoc Transparent Structure vs. Ex-post Surrogate Approximation',
      tradition: 'Explainable AI Taxonomy (Lipton; Rudin)',
      meaning:
        'Intrinsic (ante-hoc) interpretability constrains the predictive model itself (e.g., sparse linear scoring rules, GAMs, shallow decision trees) so humans can directly inspect its decision logic; post-hoc explainability trains an opaque model first and then fits an auxiliary method (LIME, SHAP, saliency maps) to approximate or rationalize its outputs.',
      source: 'Zachary Lipton (2018); Cynthia Rudin (2019)',
      contrastTerm: 'Post-Hoc Surrogate Fidelity Gap',
      teachingCue: 'Intrinsic models ARE the explanation; post-hoc explainers tell a *secondary story* about a model whose true rule remains hidden.',
    },
    {
      term: 'Simulatability',
      transliteration: 'Human Mental Forward-Pass Execution',
      tradition: 'XAI Foundations (Lipton 2018)',
      meaning:
        'A model exhibits simulatability when a human user can hold the entire model and its input features in working memory and step through the calculation from input to prediction in reasonable time.',
      source: 'Zachary C. Lipton, "The Mythos of Model Interpretability" (2018)',
      contrastTerm: 'Algorithmic Transparency / Parameter Count Explosion',
      teachingCue: 'A 10,000-variable linear regression is algebraically simple yet utterly non-simulatable by a human mind.',
    },
    {
      term: 'Shapley Value',
      transliteration: 'Game-Theoretic Fair Marginal Payoff Allocation (Phi_i)',
      tradition: 'Cooperative Game Theory & Feature Attribution (Shapley 1953; Lundberg & Lee 2017)',
      meaning:
        'The unique attribution rule assigning each feature i its average marginal contribution across all 2^d coalition subsets of features, uniquely satisfying Efficiency, Symmetry, Dummy, and Additivity axioms.',
      source: 'Lloyd Shapley (1953); Scott Lundberg & Su-In Lee, SHAP (NeurIPS 2017)',
      contrastTerm: 'Causal / Interventional Feature Effect',
      teachingCue: 'Satisfying game-theoretic fairness axioms does NOT automatically make Shapley values causally actionable or immune to correlated off-manifold artifacts.',
    },
    {
      term: 'Link Uncertainty',
      transliteration: 'Evidential Gap Between Model Features and Target World Causes',
      tradition: 'Philosophy of Machine Learning (Emily Sullivan)',
      meaning:
        'The degree of scientific and empirical uncertainty concerning how—and whether—the predictive features relied upon by a machine learning model connect to the real-world causal structure of the phenomenon being modeled.',
      source: 'Emily Sullivan, "Understanding from Machine Learning Models" (BJPS 2022)',
      contrastTerm: 'Implementation Opacity (Internal Code/Weight Complexity)',
      teachingCue: 'A crystal-clear 2-variable decision tree trained on hospital photo ruler markings has zero implementation opacity yet fatal link uncertainty.',
    },
    {
      term: 'Algorithmic Recourse',
      transliteration: 'Actionable Causal Path to Reverse an Adverse Automated Decision',
      tradition: 'Normative & Causal XAI (Karimi et al.; Ustun et al.; Wachter et al.)',
      meaning:
        'A minimal, feasible, and causally valid set of real-world interventions an affected individual can take (e.g., increasing verified income or reducing credit utilization—never lowering age or altering immutable traits) to flip an unfavorable algorithmic outcome.',
      source: 'Berk Ustun, Alexander Spangher & Yang Liu (2019); Amir-Hossein Karimi et al. (2021)',
      contrastTerm: 'Purely Feature-Space Counterfactual',
      teachingCue: 'A counterfactual says "if X were different, Y would flip"; causal recourse checks whether changing X is *possible* and what *downstream variables* shift with it.',
    },
    {
      term: 'Contrastive Explanation',
      transliteration: 'Why Fact P Rather Than Foil Q?',
      tradition: 'Philosophy of Explanation & Cognitive Science (van Fraassen; Lipton; Miller)',
      meaning:
        'An explanation structured around an explicit or implicit contrast case ("Why was my loan rejected [Fact P] rather than approved like last year [Foil Q]?") rather than listing every causal antecedent in the entire history of the model.',
      source: 'Tim Miller, "Explanation in Artificial Intelligence: Insights from the Social Sciences" (2019)',
      contrastTerm: 'Complete Exhaustive Feature Attribution',
      teachingCue: 'People rarely ask "Why P in the abstract?"—they ask "Why P instead of Q?", which selects which features count as relevant.',
    },
    {
      term: 'Fairwashing',
      transliteration: 'Adversarial Manipulation of Post-Hoc Explainers to Conceal Bias',
      tradition: 'Adversarial XAI & Algorithmic Auditing (Aïvodji et al.; Slack et al.)',
      meaning:
        'The practice—intentional or structural—of constructing or selecting post-hoc surrogate explanations that display benign, compliant feature importances (e.g., income and debt ratio) while hiding the underlying black-box model\'s reliance on protected or discriminatory features.',
      source: 'Ulrich Aïvodji et al. (ICML 2019); Dylan Slack et al. (AIES 2020)',
      contrastTerm: 'Fidelity-Verified Global Audit',
      teachingCue: 'Slack et al. proved a scaffolding classifier can systematically hide racial discrimination from both LIME and SHAP simultaneously.',
    },
    {
      term: 'Explanatory Placebo',
      transliteration: 'Seductive Non-Diagnostic Justification Inducing Unwarranted Trust',
      tradition: 'Human–AI Interaction & Critical XAI (Kaur et al.; Lakkaraju & Bastani)',
      meaning:
        'A superficially fluent, intuitive, or visually authoritative explanation (heatmaps, SHAP bar charts, confident LLM rationales) that increases user confidence and automation bias *even when the explanation is unfaithful or unrelated to model accuracy*.',
      source: 'Harmanpreet Kaur et al. (CHI 2020); Himabindu Lakkaraju & Osbert Bastani (AIES 2020)',
      contrastTerm: 'Calibrated Decision-Support Audit',
      teachingCue: 'A bad explanation is often worse than no explanation: it lulls humans into trusting wrong predictions.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Core XAI Vocabulary: Intrinsic vs. Post-Hoc, Lipton\'s Taxonomy & Pragmatic Contrast',
      competency:
        'Distinguish intrinsic intelligibility from post-hoc surrogate approximation; identify Lipton\'s simulatability, decomposability, and algorithmic transparency; separate local from global explanations; and recognize Miller\'s contrastive/selective nature of everyday explanations.',
      diagnosticCheck:
        'Can explain why a 500-feature logistic regression is algorithmically transparent yet fails simulatability, and why "Why denied rather than approved?" is contrastive.',
    },
    {
      tier: 'Intermediate',
      focus: 'Formal Post-Hoc Methods, Sanity Checks & Epistemic Distinctions',
      competency:
        'Compare LIME local surrogates, SHAP Shapley axioms, Integrated Gradients completeness, and Wachter counterfactuals; diagnose Adebayo et al.\'s saliency randomization failures; and apply Sullivan\'s link uncertainty, Creel\'s three transparency levels, and Páez\'s pragmatic turn.',
      diagnosticCheck:
        'Can explain why an edge-detector-like saliency map can remain unchanged after randomizing network weights, and why opening a black box never cures Sullivanian link uncertainty.',
    },
    {
      tier: 'Advanced',
      focus: 'Causal/Manifold Critiques, Recourse vs. Counterfactuals & Rudin\'s Challenge',
      competency:
        'Evaluate Kumar et al.\'s off-manifold Shapley critiques and Karimi/Ustun causal algorithmic recourse vs. Wachter feature counterfactuals; reconstruct Rudin\'s fidelity-gap argument and Rashomon sets; apply Watson & Floridi\'s Explanation Game; and dissect Slack et al.\'s LIME/SHAP adversarial attacks.',
      diagnosticCheck:
        'Can contrast observational vs. interventional Shapley value functions, explain why independent feature perturbations hallucinate impossible hybrids, and expose fairwashing in post-hoc surrogates.',
    },
    {
      tier: 'Expert',
      focus: '2024–2026 Frontiers: Rashomon Multiplicity, Medical XAI Skepticism, EU AI Act & LLM Audits',
      competency:
        'Synthesize Ghassemi et al.\'s critique of medical saliency, predictive multiplicity and arbitrary recourse across Rashomon sets, Zerilli et al.\'s human–AI transparency parity, EU AI Act Art. 86 / GDPR Art. 22 contestability gaps, and mechanistic vs. post-hoc audits of frontier LLM self-explanations.',
      diagnosticCheck:
        'Can adjudicate when Rudin\'s intrinsic-model mandate holds vs. when unstructured deep nets require Creel-style structural/run audits plus external randomized clinical validation.',
    },
  ],
  coreConcepts: [
    {
      id: 'lipton-mythos-interpretability',
      name: 'Zachary Lipton\'s Mythos of Model Interpretability',
      tier: 'Basic',
      subfield: 'xai-taxonomy-posthoc',
      plainEnglishIntro:
        'Start Here: Everyone demands "interpretable AI," yet engineers, doctors, and lawyers often mean totally different things by that phrase. Zachary Lipton showed that calling a model "interpretable" without specifying *which property* you want is an incoherent slogan.',
      definition:
        'Zachary Lipton\'s foundational (2016/2018) critique demonstrating that "interpretability" is not a monolithic technical property, instead splitting it into *transparency* (simulatability, decomposability, algorithmic transparency) versus *post-hoc interpretability* (text explanations, visualizations, local explanations, explanations by example), while exposing hidden tensions with trustworthiness and causality.',
      intuitiveAnalogy:
        'Asking for a "safe vehicle" without specifying crashworthiness, anti-lock brakes, emission limits, or pilot checklists conflates totally separate engineering properties that sometimes trade off against one another.',
      mechanism:
        'Lipton distinguishes three levels of ante-hoc transparency: (1) *Simulatability* (a human can mentally step through the whole model), (2) *Decomposability* (every parameter, input, and intermediate calculation has an intuitive meaning), and (3) *Algorithmic transparency* (we understand the learning/convergence guarantees of the optimization algorithm). Crucially, post-hoc explanations bypass all three and risk misleading users when they resemble human rationalizations rather than causal model mechanics.',
      nuanceAndEdgeCases:
        'A linear model with 5,000 engineered interaction features retains *algorithmic transparency* (convex optimization, known weights) while completely losing *simulatability* and *decomposability* if the features are opaque PCA components.',
      argueAndTeachPlaybook:
        'Whenever someone says "Model X is interpretable," immediately ask: "Do you mean *simulatable* by a human in 30 seconds, *decomposable* into meaningful variables, or merely accompanied by a *post-hoc* story?"',
      researchFrontierGap:
        '2024–2026 LLM interpretability repeats Lipton\'s mythos when Chain-of-Thought prose is conflated with algorithmic transparency or causal faithfulness.',
      linkedConceptIds: ['doshi-velez-kim-evaluation-taxonomy', 'local-vs-global-posthoc-scope', 'rudin-stop-explaining-black-boxes'],
      linkedSuiteIds: ['ai-foundation-interpretability', 'ai-ethics-fairness-opacity'],
      primarySource: 'Zachary C. Lipton, "The Mythos of Model Interpretability" (ACM Queue / Communications of the ACM 2018)',
      recallAnchor: 'Transparency = Simulatability + Decomposability + Algorithmic Transparency; Post-hoc ≠ Transparent.',
    },
    {
      id: 'doshi-velez-kim-evaluation-taxonomy',
      name: 'Doshi-Velez & Kim\'s Three-Tier XAI Evaluation Taxonomy',
      tier: 'Basic',
      subfield: 'xai-taxonomy-posthoc',
      plainEnglishIntro:
        'Start Here: How do you test whether an AI explanation is actually *good* instead of just pretty? Doshi-Velez and Kim sorted XAI tests into three realistic tiers—from pure math checks on computers up to real doctors making high-stakes calls.',
      definition:
        'Finale Doshi-Velez and Been Kim\'s (2017) canonical evaluation framework classifying interpretability assessments into (1) *Application-grounded* (real domain experts performing the real target task), (2) *Human-grounded* (lay human subjects on simplified proxy tasks), and (3) *Functionally-grounded* (formal mathematical/computational proxies such as sparsity, depth, or perturbation fidelity with no humans in the loop).',
      intuitiveAnalogy:
        'Testing a new airplane cockpit display progresses from math readability metrics (functionally-grounded), to flight-arcade tests with volunteers (human-grounded), to real commercial pilots handling emergency landings (application-grounded).',
      mechanism:
        'Because application-grounded trials with physicians or judges are slow and costly, researchers often substitute functionally-grounded proxies (e.g., decision-tree depth <= 4) or MTurk human-grounded surveys. Doshi-Velez & Kim stress that validity requires explicitly justifying why a proxy metric tracks real human cognitive needs in the target task.',
      nuanceAndEdgeCases:
        'Passing a functionally-grounded metric (e.g., high local fidelity in LIME) never guarantees application-grounded success: real clinicians may suffer overload, automation bias, or slower triage from technically faithful charts.',
      argueAndTeachPlaybook:
        'Audit any XAI paper by tagging its experiment as functional, human, or application-grounded—and expose papers claiming "clinical utility" using only functional deletion curves.',
      researchFrontierGap:
        'Benchmarks for human-AI complementarity (measuring when explanations actually improve joint human+AI accuracy over human or AI alone) remain scarce and often show negative complementarity.',
      linkedConceptIds: ['lipton-mythos-interpretability', 'automation-bias-explanatory-placebos', 'ghassemi-false-hope-medical-xai'],
      linkedSuiteIds: ['ai-ethics-fairness-opacity', 'science-methods-realism'],
      primarySource: 'Finale Doshi-Velez & Been Kim, "Towards A Rigorous Science of Interpretable Machine Learning" (arXiv 2017)',
      recallAnchor: 'Three evaluation tiers: Application-grounded (experts/real task) > Human-grounded (lay/proxy) > Functionally-grounded (formal/no humans).',
    },
    {
      id: 'lime-local-surrogate-instability',
      name: 'LIME Local Linear Surrogates & Perturbation Instability',
      tier: 'Intermediate',
      subfield: 'xai-taxonomy-posthoc',
      plainEnglishIntro:
        'Start Here: Imagine zooming way in on a curved mountain road until a tiny 10-foot stretch looks almost like a straight line. LIME explains one prediction of a tangled AI by probing nearby tweaked inputs and fitting a simple straight-line mini-model right around that point.',
      definition:
        'Ribeiro, Singh, and Guestrin\'s (2016) model-agnostic post-hoc technique (Local Interpretable Model-agnostic Explanations) that explains an individual prediction f(x) by sampling perturbed neighbors z\' around x, weighting them by a proximity kernel pi_x(z), and fitting a sparse interpretable surrogate g (such as sparse linear regression) minimizing local fidelity plus complexity.',
      intuitiveAnalogy:
        'Measuring the slope of a curvy roller coaster by dropping twenty marbles within six inches of your cart and drawing a straight ruler through those local heights.',
      mechanism:
        'For tabular, text, or superpixel-segmented image inputs, LIME turns features/superpixels on and off randomly, queries the black box f on those perturbations, and solves argmin_g L(f, g, pi_x) + Omega(g). Because it treats f purely as a query oracle, LIME works on any architecture without inspecting internal weights.',
      nuanceAndEdgeCases:
        'LIME suffers from severe *perturbation instability* (different random sampling seeds or kernel-width choices yield wildly different top features for the exact same input), *off-manifold unrealistic perturbations* (grayed-out image patches or impossible tabular combinations), and vulnerability to *adversarial scaffolding* (Slack et al. 2020).',
      argueAndTeachPlaybook:
        'Never treat a single LIME bar chart as a stable ground-truth law of the model; ask immediately how sensitive the weights are to kernel width sigma, superpixel segmentation, and random seeds.',
      researchFrontierGap:
        'Deterministic and manifold-respecting local surrogates (e.g., BayLIME, manifold-constrained LIME) mitigate sampling variance yet cannot eliminate the fundamental local-fidelity vs. global-behavior gap.',
      linkedConceptIds: ['local-vs-global-posthoc-scope', 'shap-axioms-vs-manifold-flaws', 'slack-fairwashing-adversarial-xai'],
      linkedSuiteIds: ['ai-ethics-fairness-opacity', 'science-methods-realism'],
      primarySource: 'Marco Tulio Ribeiro, Sameer Singh & Carlos Guestrin, "Why Should I Trust You?": LIME (KDD 2016)',
      recallAnchor: 'LIME = local sparse surrogate on random perturbations; model-agnostic, yet seed-unstable and off-manifold.',
    },
    {
      id: 'shap-axioms-vs-manifold-flaws',
      name: 'SHAP Shapley Axioms vs. Off-Manifold & Causal Flaws',
      tier: 'Advanced',
      subfield: 'xai-taxonomy-posthoc',
      plainEnglishIntro:
        'Start Here: SHAP borrows a Nobel-winning game-theory formula to split credit for an AI\'s prediction "fairly" among input features, just like splitting a team bonus among players. Critics proved that fair team-credit math can hallucinate impossible hybrids and fail to tell you what causes what.',
      definition:
        'Lundberg & Lee\'s (2017) additive feature attribution framework unifying LIME, DeepLIFT, and LRP via cooperative game theory\'s Shapley values—uniquely satisfying Local Accuracy (Efficiency), Missingness (Dummy), and Consistency (Symmetry/Additivity)—alongside Kumar et al.\'s (2020) foundational critique exposing off-manifold evaluation artifacts, correlated-feature attribution distortion, and non-actionability.',
      intuitiveAnalogy:
        'To measure how much a soccer striker contributes, Shapley math tests teams *without* a goalkeeper or *with* two left feet—creating unrealistic combinations that credit a benched defender simply because he correlates with the star forward.',
      mechanism:
        'To compute feature i\'s Shapley value Phi_i, SHAP averages f(S union {i}) - f(S) across all subsets S of features. Estimating f(S) when features in S^c are "missing" requires either sampling missing features *independently* (interventional/marginal expectation, which creates impossible off-manifold pairs like pregnant=True + biological_sex=Male) or *conditionally* (observational expectation, which credits completely unused proxy features correlated with used features!).',
      nuanceAndEdgeCases:
        'Kumar et al. (2020) prove that *both* value-function choices create epistemic dilemmas: interventional SHAP evaluates the model outside the true data distribution where weights behave arbitrarily, whereas conditional SHAP violates the Dummy/Causal intuition by giving non-zero blame to inert features correlated with active ones.',
      argueAndTeachPlaybook:
        'Memorize Kumar et al.\'s dilemma: *Marginal (interventional) SHAP* breaks data-manifold realism; *Conditional (observational) SHAP* leaks credit to unused correlated proxies. Uniqueness of Shapley axioms holds only *after* picking a contentious value function.',
      researchFrontierGap:
        'Causal Shapley values (Heskes et al. 2020) and asymmetric Shapley values try to embed directed acyclic graphs (DAGs) into coalitions, shifting the burden onto often-unavailable causal domain graphs.',
      linkedConceptIds: ['interventional-vs-observational-shap', 'lime-local-surrogate-instability', 'slack-fairwashing-adversarial-xai'],
      linkedSuiteIds: ['ai-ethics-fairness-opacity', 'science-explanation-causation'],
      primarySource: 'Lundberg & Lee (NeurIPS 2017); Kumar, Venkatasubramanian, Scheidegger & Friedler (ICML 2020)',
      recallAnchor: 'SHAP axioms guarantee uniqueness *given* a baseline game—yet marginal SHAP goes off-manifold and conditional SHAP credits inert proxies.',
    },
    {
      id: 'paez-pragmatic-turn-xai',
      name: 'Andrés Páez\'s Pragmatic Turn in Explainable AI',
      tier: 'Intermediate',
      subfield: 'xai-epistemology-pragmatics',
      plainEnglishIntro:
        'Start Here: Many XAI researchers chase a hopeless dream: turning a giant neural network into a textbook causal equation. Andrés Páez argues XAI should stop demanding literal causal snapshots of every weight and instead ask what helps human agents *understand* and act wisely.',
      definition:
        'Andrés Páez\'s (2019) philosophical reframing of XAI away from strictly factive, mechanistically complete explanations toward *pragmatic understanding*—treating post-hoc surrogates, visualizations, and prototypes as *epistemic tools and idealizations* (akin to Catherine Elgin\'s "true enough" scientific models) calibrated to human cognitive capacities and practical goals.',
      intuitiveAnalogy:
        'A subway map distorts true street distances and ignores geology—it is literally false as a GPS blueprint, yet it gives commuters far better *understanding* for navigating a city than raw satellite coordinates.',
      mechanism:
        'Building on philosophy of science accounts of scientific understanding (Elgin, Potochnik, de Regt), Páez argues that demanding strictly faithful mechanistic reduction of billion-parameter systems overlooks how science routinely achieves understanding through *idealized, simplified models* that sacrifice literal truth on minor details to illuminate key patterns and counterfactual dependencies for specific audiences.',
      nuanceAndEdgeCases:
        'A pragmatic turn does *not* excuse arbitrary hallucinations or explanatory placebos: idealizations must still reliably track the system\'s genuine behavior within their intended domain of application (being "felicitous falsehoods," not deceptive fictions).',
      argueAndTeachPlaybook:
        'Use Páez to mediate the standoff between Rudin\'s anti-post-hoc purism and naive heatmap boosters: defend idealized explanations *when* their distortion bounds are explicit and task-calibrated.',
      researchFrontierGap:
        'Live work formalizes rigorous *epistemic felicity conditions* distinguishing productive XAI idealizations from misleading cognitive illusions in clinical and legal workflows.',
      linkedConceptIds: ['elgin-true-enough-xai-idealizations', 'sullivan-link-uncertainty-xai', 'mittelstadt-scientific-vs-everyday-xai'],
      linkedSuiteIds: ['science-explanation-causation', 'science-methods-realism'],
      primarySource: 'Andrés Páez, "The Pragmatic Turn in Explainable Artificial Intelligence (XAI)" (Minds and Machines 2019)',
      recallAnchor: 'Páez shifts XAI from literal causal truth-for-all to audience-calibrated *pragmatic understanding* via useful idealizations.',
    },
    {
      id: 'sullivan-link-uncertainty-xai',
      name: 'Emily Sullivan\'s Link Uncertainty vs. Implementation Opacity',
      tier: 'Intermediate',
      subfield: 'xai-epistemology-pragmatics',
      plainEnglishIntro:
        'Start Here: Suppose a simple 3-line medical rule predicts skin cancer—zero black-box mystery! Yet it turns out the rule actually spots surgical ink rulers doctors place next to malignant moles. Emily Sullivan shows that *understanding the AI\'s code* never proves *the AI understands the world*.',
      definition:
        'Emily Sullivan\'s (2022) epistemological thesis separating *implementation opacity* (not knowing how a model internally transforms inputs into outputs) from *link uncertainty* (lacking independent scientific/empirical evidence connecting the model\'s predictive cues to the real-world causal structure of the target phenomenon).',
      intuitiveAnalogy:
        'Doctors understood that aspirin relieved pain and fever for decades before knowing its COX-enzyme molecular mechanism (high implementation opacity, low link uncertainty via clinical trials). Conversely, knowing every cog of a barometer hooked up to an indoor radiator gives zero atmospheric understanding.',
      mechanism:
        'Sullivan analyzes ML models (including deep patient-outcome predictors and melanoma CNNs) to show that internal black-box opacity does *not* inherently block scientific "understanding-why" or "how-possibly" insights—provided external empirical research establishes *explanatory links* between model features and real-world causes. Conversely, opening every weight or training a transparent tree leaves scientific understanding zeroed out if link uncertainty remains high.',
      nuanceAndEdgeCases:
        'Interpretability tools *can* indirectly help reduce link uncertainty by flagging spurious shortcuts (e.g., revealing a CNN attends to hospital tags or skin rulers) so scientists can investigate externally—yet internal inspection never *substitutes* for external causal science.',
      argueAndTeachPlaybook:
        'Whenever a debate obsesses over opening neural weights, drop Sullivan\'s double contrast: *aspirin* (opaque yet scientifically linked) vs. *melanoma ruler marks* (interpretable yet externally unlinked).',
      researchFrontierGap:
        'Extending Sullivan\'s framework to mechanistic interpretability (SAEs and circuits) asks whether decoded internal features reduce link uncertainty in scientific discovery models (e.g., AlphaFold, genomic foundation models).',
      linkedConceptIds: ['creel-computational-transparency-levels', 'paez-pragmatic-turn-xai', 'duran-formanek-computational-reliabilism'],
      linkedSuiteIds: ['ai-foundation-interpretability', 'science-explanation-causation'],
      primarySource: 'Emily Sullivan, "Understanding from Machine Learning Models" (British Journal for the Philosophy of Science 2022)',
      recallAnchor: 'Implementation opacity ≠ Link uncertainty: internal weights can\'t replace external causal evidence linking model cues to the world.',
    },
    {
      id: 'creel-computational-transparency-levels',
      name: 'Kathleen Creel\'s Functional, Structural & Run Transparency',
      tier: 'Intermediate',
      subfield: 'xai-epistemology-pragmatics',
      plainEnglishIntro:
        'Start Here: Asking "Is this AI transparent?" is too vague because modern software is like a giant factory: you might know the high-level math recipe, without seeing the exact Python code, or without being able to replay what happened on Tuesday afternoon with real customer data.',
      definition:
        'Kathleen Creel\'s (2020) tripartite taxonomy of transparency in complex computational systems: (1) *Functional transparency* (knowing the abstract algorithm or input-output function computed), (2) *Structural transparency* (knowing how the code, architecture, and subcomponents physically/logically realize that algorithm), and (3) *Run transparency* (knowing the actual execution trace, hardware interactions, randomness seeds, and data state of a specific historical run).',
      intuitiveAnalogy:
        'Understanding a symphony requires knowing the musical score (*functional*), the orchestra seating and instrument wiring (*structural*), and the live audio recording of last Friday\'s specific performance (*run*).',
      mechanism:
        'Creel shows that machine learning pipelines decouple these three levels: an engineer may enjoy perfect *functional transparency* of stochastic gradient descent while lacking *structural transparency* over the emergent learned weight sub-graphs—or possess open-source code (*structural*) while lacking *run transparency* over proprietary training data order, floating-point nondeterminism, and dynamic user context.',
      nuanceAndEdgeCases:
        'No single level suffices for every stakeholder: regulators auditing systemic disparate impact need *structural* and *run* logs (training datasets, seed/version trails), whereas mathematical theoreticians often care most about *functional* convergence properties.',
      argueAndTeachPlaybook:
        'Use Creel\'s three-way split to expose fake corporate "openness": releasing model inference code without training data or execution logs gives partial structural access while withholding *run transparency*.',
      researchFrontierGap:
        'Applying Creel\'s triad to agentic LLM tool-use pipelines where dynamic web retrieval, stochastic decoding, and multi-agent handoffs make *run transparency* irreproducible without immutable execution ledgers.',
      linkedConceptIds: ['humphreys-essential-opacity-xai', 'sullivan-link-uncertainty-xai', 'eu-ai-act-transparency-obligations'],
      linkedSuiteIds: ['ai-ethics-fairness-opacity', 'science-methods-realism'],
      primarySource: 'Kathleen A. Creel, "Transparency in Complex Computational Systems" (Philosophy of Science 2020)',
      recallAnchor: 'Creel\'s Triad: Functional (abstract math/algo) + Structural (code/architecture) + Run (concrete data/seed/execution trace).',
    },
    {
      id: 'miller-social-contrastive-explanations',
      name: 'Tim Miller\'s Social, Contrastive & Selective Explanations',
      tier: 'Basic',
      subfield: 'xai-epistemology-pragmatics',
      plainEnglishIntro:
        'Start Here: Most AI programmers build explanations for *themselves*—dumping 40 numerical weights onto a screen. Tim Miller mined decades of psychology and philosophy to show that real human explanations are conversations: short, selective, and answering "Why this instead of that?"',
      definition:
        'Tim Miller\'s (2019) landmark synthesis of philosophy, psychology, and cognitive science identifying four core features of human explanation systematically ignored by engineering-centric XAI: explanations are (1) *Contrastive* ("Why P rather than foil Q?"), (2) *Selected* (highlighting 1–3 relevant abnormal/actionable causes rather than exhaustive causal chains), (3) *Social* (an interactive dialogue tailored to the explainee\'s beliefs), and (4) *Non-probabilistic* (statistical correlations alone rarely satisfy without causal narrative).',
      intuitiveAnalogy:
        'If you ask a mechanic "Why did my car stall?", you don\'t want a 500-page report mentioning gravity, oxygen, and asphalt friction; you want the *one broken belt* that differs from yesterday when the car started fine.',
      mechanism:
        'Drawing on Bas van Fraassen, Peter Lipton, Denis Hilton, and Tania Lombrozo, Miller explains how human explainers prune vast causal graphs using *abnormality*, *intentionality*, and *contrastive foils*: only factors distinguishing the actual event P from the expected counterfactual foil Q survive selection.',
      nuanceAndEdgeCases:
        'Miller\'s social-science constraints are *descriptive requirements for human intelligibility*, not a license to sacrifice causal accuracy: selecting 2 causes that weren\'t actually causally decisive turns helpful selectivity into persuasive deception.',
      argueAndTeachPlaybook:
        'Diagnose any clunky XAI dashboard using Miller\'s 4 checkboxes: Is there an explicit *contrast foil*? Is it *selective* (not a 100-bar SHAP dump)? Is it *interactive/social*? Does it explain *causes* rather than bare probabilities?',
      researchFrontierGap:
        'Conversational LLM explainers mimic Miller\'s *social* style effortlessly while failing *causal faithfulness*—creating a dangerous split between communicative naturalness and mechanistic truth.',
      linkedConceptIds: ['contrastive-foil-selection-pragmatics', 'lombrozo-explanatory-virtues-tradeoffs', 'mittelstadt-scientific-vs-everyday-xai'],
      linkedSuiteIds: ['cogsci-architecture-concepts', 'science-explanation-causation'],
      primarySource: 'Tim Miller, "Explanation in Artificial Intelligence: Insights from the Social Sciences" (Artificial Intelligence 2019)',
      recallAnchor: 'Human explanations (Miller) = Contrastive (Why P vs Q?) + Selective + Social + Causal (not raw probabilities).',
    },
    {
      id: 'rudin-stop-explaining-black-boxes',
      name: 'Cynthia Rudin\'s "Stop Explaining Black Box Models" Mandate',
      tier: 'Intermediate',
      subfield: 'xai-critiques-governance',
      plainEnglishIntro:
        'Start Here: Suppose a judge uses a secret, unreadable computer program to set bail—and then slaps a separate guessing tool on top to invent an "explanation" for why the score came out high. Cynthia Rudin argues this is madness: for high-stakes choices, build an honest, readable model from day one.',
      definition:
        'Cynthia Rudin\'s (2019) influential normative and methodological thesis arguing that post-hoc explanations of black-box models should not be used in high-stakes decisions (criminal justice, healthcare, credit), because post-hoc explainers suffer an unavoidable *fidelity gap*, fail to identify true reasoning, and rest on a false assumption that black boxes are always more accurate than inherently interpretable models.',
      intuitiveAnalogy:
        'Hiring a clairvoyant consultant behind a curtain and then hiring a second PR writer outside the curtain to guess why the consultant yelled "Reject!"—instead of simply using a transparent checklist that performs just as accurately.',
      mechanism:
        'Rudin points out three structural flaws of post-hoc XAI: (1) If an explanation were 100% faithful across all inputs, it *would be* the black box; any simpler surrogate must disagree with the black box somewhere—often precisely on high-risk edge cases; (2) Explanations like saliency maps show *where* the model looked, never *what* semantic computation it performed; (3) On structured tabular datasets, optimized sparse scoring systems (RiskSLIM), GAMs, and optimal sparse trees (OSDT) match black-box accuracy while offering 100% exact transparency.',
      nuanceAndEdgeCases:
        'Rudin herself acknowledges a nuanced scope: on raw unstructured perceptual data (radiology pixels, waveforms, protein folding, natural language), deep neural nets often genuinely outperform hand-crafted sparse rules—making the live debate about *structured tabular high-stakes policy* vs. *perceptual/linguistic domains* (and hybrid neuro-symbolic prototypes like ProtoPNet).',
      argueAndTeachPlaybook:
        'State Rudin\'s dilemma cleanly: "If post-hoc explanation E equals black box B everywhere, you didn\'t need B; if E differs from B, you cannot trust E on the exact boundary cases that matter most."',
      researchFrontierGap:
        '2024–2026 research explores *Rashomon sets* of near-optimal models and neuro-symbolic concept bottlenecks to bring Rudin-style intrinsic intelligibility into medical imaging and clinical triage.',
      linkedConceptIds: ['rashomon-sets-interpretable-models', 'interpretability-vs-accuracy-myth', 'lipton-mythos-interpretability'],
      linkedSuiteIds: ['ai-ethics-fairness-opacity', 'science-methods-realism'],
      primarySource: 'Cynthia Rudin, "Stop Explaining Black Box Machine Learning Models for High Stakes Decisions and Use Interpretable Models Instead" (Nature Machine Intelligence 2019)',
      recallAnchor: 'Rudin\'s Fidelity Dilemma: A 100% faithful surrogate makes the black box redundant; an imperfect surrogate lies where stakes are highest.',
    },
    {
      id: 'watson-floridi-explanation-game',
      name: 'Watson & Floridi\'s "The Explanation Game"',
      tier: 'Advanced',
      subfield: 'xai-critiques-governance',
      plainEnglishIntro:
        'Start Here: What turns an AI explanation from vague hand-waving into something you can mathematically grade? Watson and Floridi modeled XAI as a structured back-and-forth game between an explainer and an auditor, measuring exact trade-offs between precision and broad coverage.',
      definition:
        'David S. Watson and Luciano Floridi\'s (2021) formal epistemological and game-theoretic framework modeling interpretable ML as a finite sequential *Explanation Game* between an Explainer (Alice) and an Explainee (Bob), formally evaluating counterfactual/contrastive explanations via *precision* (local fidelity), *generality* (coverage/scope), and *simplicity* relative to a shared model class.',
      intuitiveAnalogy:
        'A courtroom Q&A governed by strict rules of evidence: Bob asks "What minimal change flips the verdict?" and Alice scores points only when her rule is simple enough to grasp, wide enough to cover similar cases, and doesn\'t misfire inside that region.',
      mechanism:
        'Formalizing counterfactual explanations (e.g., anchor rules and minimal sufficient conditions) within a communication game, Watson & Floridi prove fundamental trade-offs: maximizing *precision* (exact fidelity to the black box) shrinks *generality* (narrowing the valid region to a tiny sliver around x), whereas widening *generality* forces either exploding rule *simplicity* costs or falling fidelity.',
      nuanceAndEdgeCases:
        'The framework explicitly bridges philosophy of science (pragmatic erotetic logic of questions) with PAC-style formal guarantees, showing why "perfect local fidelity + global generality + human simplicity" is mathematically impossible for complex nonlinear functions.',
      argueAndTeachPlaybook:
        'Use Watson & Floridi\'s trilemma (*Precision vs. Generality vs. Simplicity*) whenever someone claims their XAI tool delivers crisp, simple rules that hold universally across a deep net.',
      researchFrontierGap:
        'Extending formal explanation games to stochastic, non-stationary foundation models where Bob queries an API whose underlying weights or system prompts shift dynamically.',
      linkedConceptIds: ['rudin-stop-explaining-black-boxes', 'mittelstadt-scientific-vs-everyday-xai', 'lombrozo-explanatory-virtues-tradeoffs'],
      linkedSuiteIds: ['science-explanation-causation', 'ai-ethics-fairness-opacity'],
      primarySource: 'David S. Watson & Luciano Floridi, "The Explanation Game: A Formal Framework for Interpretable Machine Learning" (Synthese 2021)',
      recallAnchor: 'The Explanation Game proves a trilemma: you cannot simultaneously maximize Precision, Generality, and Simplicity on complex models.',
    },
    {
      id: 'mittelstadt-scientific-vs-everyday-xai',
      name: 'Mittelstadt, Russell & Wachter: Scientific vs. Everyday Explanations',
      tier: 'Intermediate',
      subfield: 'xai-critiques-governance',
      plainEnglishIntro:
        'Start Here: Scientists build models to discover general laws of nature, while neighbors give everyday reasons like "You missed the train because traffic stalled." Mittelstadt, Russell, and Wachter warn that most XAI tools secretly act like simplified *scientific approximations* while pretending to offer *everyday human accountability*.',
      definition:
        'Brent Mittelstadt, Chris Russell, and Sandra Wachter\'s (2019) conceptual critique showing that popular local XAI tools (LIME, SHAP, saliency maps) construct *approximate scientific models* of a black box\'s local surface rather than delivering *everyday contrastive, norm-sensitive justifications*—creating a mismatch between what XAI computes and what lay users or courts expect.',
      intuitiveAnalogy:
        'Asking a bank manager "Why did you reject my mortgage?" and receiving a Taylor-series polynomial slope diagram of the bank\'s regional credit surface instead of "Your debt-to-income exceeded 42%."',
      mechanism:
        'Drawing on philosophy of science (scientific modeling/idealization) and Tim Miller\'s social sciences criteria, the authors note three gaps: (1) Scientific local surrogates lack *contrastive focus* on actionable foils; (2) Feature-importance weights fail to separate *causal relevance* from statistical correlation in the black box; (3) Post-hoc approximations cannot verify whether the model satisfies legal or moral norms across counterfactuals.',
      nuanceAndEdgeCases:
        'They argue that *counterfactual explanations* ("To qualify, raise savings by 3,000 dollars") come far closer to everyday contrastive explanations than local feature-weight charts—provided actionability and non-discrimination constraints are enforced.',
      argueAndTeachPlaybook:
        'Ask of any XAI interface: "Is this a *local scientific approximation* disguised as a *social justification*?" If a mortgage applicant cannot contest or act on it, it fails everyday XAI.',
      researchFrontierGap:
        'Bridging scientific validation for developers (debugging circuits) with contestable contrastive interfaces for affected subjects under EU AI Act Art. 86.',
      linkedConceptIds: ['miller-social-contrastive-explanations', 'counterfactual-explanations-wachter', 'gdpr-art22-vs-contestability'],
      linkedSuiteIds: ['science-explanation-causation', 'ai-ethics-fairness-opacity'],
      primarySource: 'Brent Mittelstadt, Chris Russell & Sandra Wachter, "Explaining Explanations in AI" (ACM FAT 2019)',
      recallAnchor: 'LIME/SHAP are local *scientific approximations*, NOT everyday contrastive, norm-governed *justifications*.',
    },
    {
      id: 'slack-fairwashing-adversarial-xai',
      name: 'Adversarial Attacks on LIME/SHAP & "Fairwashing"',
      tier: 'Advanced',
      subfield: 'xai-critiques-governance',
      plainEnglishIntro:
        'Start Here: What if a crooked lender builds an AI that secretly rejects Black applicants, yet detects whenever an auditor tries to test it with LIME or SHAP and feeds the auditor a squeaky-clean "income-only" explanation? Slack et al. proved you can systematically fool post-hoc explainers.',
      definition:
        'The structural vulnerability—demonstrated by Slack, Hilgard, Jia, Singh, and Lakkaraju (2020) and Aïvodji et al. (2019)—in which a biased black-box classifier f can be paired with an out-of-distribution (OOD) detector to construct a scaffolding classifier that discriminates using sensitive attributes on real inputs while exhibiting completely benign LIME/SHAP feature attributions on perturbed audit queries.',
      intuitiveAnalogy:
        'Volkswagen\'s diesel emissions "defeat device": the engine detects test-bench conditions and runs clean emissions during inspection, then reverts to polluting on real highways.',
      mechanism:
        'Because perturbation-based explainers (LIME and KernelSHAP) probe the classifier using *artificial off-manifold perturbations* (random feature swaps/noise), Slack et al. train a lightweight OOD detector distinguishing real data points from LIME/SHAP perturbations. On real inputs, the classifier uses race/gender; on perturbed OOD inputs, it switches to an innocent proxy rule (e.g., credit score)—causing LIME and SHAP to report zero reliance on protected attributes.',
      nuanceAndEdgeCases:
        'Even without malicious intent, Rashomon multiplicity allows honest teams to *select* post-hoc surrogates that look fairer than the underlying model (*structural fairwashing* in Aïvodji et al. 2019), showing that black-box post-hoc auditing cannot replace adversarial testing and intrinsic constraints.',
      argueAndTeachPlaybook:
        'Use Slack et al. to crush the claim that "our SHAP dashboard proves our proprietary model isn\'t biased": if an explainer relies on detectable OOD perturbations, a clever adversary—or inadvertent off-manifold quirk—can hide discrimination in plain sight.',
      researchFrontierGap:
        '2024–2026 research adapts fairwashing attacks to LLM safety audits and automated interpretability probes, showing models can behave differently under recognizable evaluation prompts.',
      linkedConceptIds: ['lime-local-surrogate-instability', 'shap-axioms-vs-manifold-flaws', 'automation-bias-explanatory-placebos'],
      linkedSuiteIds: ['ai-ethics-fairness-opacity', 'ai-ethics-alignment-control'],
      primarySource: 'Dylan Slack, Sophie Hilgard, Emily Jia, Sameer Singh & Himabindu Lakkaraju (AIES 2020); Ulrich Aïvodji et al. (ICML 2019)',
      recallAnchor: 'Slack et al. defeated LIME & SHAP using an OOD perturbation detector—proving post-hoc explainers can *fairwash* biased black boxes.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-posthoc-to-sanity-checks',
      title: 'The Post-Hoc XAI Arc: From Model-Agnostic Enthusiasm to Axiomatic & Sanity Audits',
      subfield: 'xai-taxonomy-posthoc',
      arcSummary:
        'Traces how XAI progressed from early local surrogates (LIME) and axiomatic attributions (SHAP, Integrated Gradients) to shattering empirical sanity checks (Adebayo) and causal/manifold critiques (Kumar, Karimi).',
      synthesisTakeaway:
        'Visual or axiomatic elegance inside a post-hoc explainer guarantees neither model sensitivity (Adebayo) nor real-world causal validity (Kumar/Karimi).',
      linkedConceptIds: [
        'lipton-mythos-interpretability',
        'lime-local-surrogate-instability',
        'shap-axioms-vs-manifold-flaws',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Deconstructing "Interpretability"',
          thinkerOrText: 'Zachary Lipton (2018); Doshi-Velez & Kim (2017)',
          claim: 'Interpretability fractures into ante-hoc transparency (simulatability, decomposability, algorithmic) vs. post-hoc stories, demanding tiered human/functional/application tests.',
          transitionWhy: 'Sets the conceptual bar for judging the wave of post-hoc tools.',
        },
        {
          stepNumber: 2,
          label: 'Local Surrogates & Axiomatic Attributions',
          thinkerOrText: 'Ribeiro et al. (LIME 2016); Lundberg & Lee (SHAP 2017); Sundararajan et al. (IG 2017)',
          claim: 'Model-agnostic perturbations and cooperative game-theory/path-integral axioms promise principled local feature blame for any deep model.',
          transitionWhy: 'Triggers critical empirical and mathematical stress-testing of whether these scores track the model or the world.',
        },
        {
          stepNumber: 3,
          label: 'Sanity Checks & Off-Manifold/Causal Reckoning',
          thinkerOrText: 'Adebayo et al. (2018); Kumar et al. (2020); Karimi et al. (2021)',
          claim: 'Randomizing weights leaves popular saliency maps eerily intact (edge detectors), while marginal/conditional Shapley choices split realism from causality—pushing toward causal recourse and mechanistic inspection.',
          transitionWhy: 'Forces XAI away from naive heatmaps toward causal validation and architectural transparency.',
        },
      ],
    },
    {
      id: 'chain-epistemology-of-opacity',
      title: 'The Epistemic Turn: From Black-Box Panic to Link Uncertainty, Pragmatism & Social Foils',
      subfield: 'xai-epistemology-pragmatics',
      arcSummary:
        'Follows how philosophers of science reframed XAI away from unattainable total internal surveyability toward empirical world-links, multi-level computational transparency, and human contrastive pragmatics.',
      synthesisTakeaway:
        'Scientific and practical understanding from ML rests on *external causal links* (Sullivan), *multi-layered pipeline access* (Creel), and *selective contrastive dialogue* (Páez, Miller).',
      linkedConceptIds: [
        'paez-pragmatic-turn-xai',
        'sullivan-link-uncertainty-xai',
        'creel-computational-transparency-levels',
        'miller-social-contrastive-explanations',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Separating Model Opacity from World Links',
          thinkerOrText: 'Emily Sullivan (2022)',
          claim: 'Internal implementation opacity does not block scientific understanding when external causal links hold, whereas transparent rules fail whenever *link uncertainty* persists.',
          transitionWhy: 'Redirects epistemology from peering solely at weights toward empirical validation.',
        },
        {
          stepNumber: 2,
          label: 'Stratifying Computational Transparency & Reliabilism',
          thinkerOrText: 'Kathleen Creel (2020); Durán & Formanek (2018)',
          claim: 'Complex ML requires separating *functional*, *structural*, and *run* transparency while grounding justified trust in *computational reliabilism* rather than Cartesian step-tracing.',
          transitionWhy: 'Clarifies what technical transparency actually achieves—raising the next question: how should humans *use* it?',
        },
        {
          stepNumber: 3,
          label: 'The Pragmatic & Contrastive Turn',
          thinkerOrText: 'Andrés Páez (2019); Tim Miller (2019)',
          claim: 'Effective explanations serve understanding through *idealized* models calibrated to *contrastive foils* ("Why P rather than Q?") and social context.',
          transitionWhy: 'Explains why mathematically exhaustive attribution tables fail users while highlighting the danger of deceptive fluency.',
        },
      ],
    },
    {
      id: 'chain-critiques-placebos-to-governance',
      title: 'The Critical Reckoning: From Fidelity Gaps & Fairwashing to Contestable Governance',
      subfield: 'xai-critiques-governance',
      arcSummary:
        'Charts the decisive backlash against naive post-hoc XAI—spanning Rudin\'s intrinsic mandate, medical false hope, adversarial fairwashing, and legal governance under GDPR and the EU AI Act.',
      synthesisTakeaway:
        'When post-hoc explanations serve as *placebos* or *fairwashing shields*, high-stakes governance must pivot to intrinsic models, Rashomon auditing, and enforceable *contestability*.',
      linkedConceptIds: [
        'rudin-stop-explaining-black-boxes',
        'watson-floridi-explanation-game',
        'mittelstadt-scientific-vs-everyday-xai',
        'slack-fairwashing-adversarial-xai',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'The Fidelity Gap & Scientific/Everyday Mismatch',
          thinkerOrText: 'Cynthia Rudin (2019); Mittelstadt, Russell & Wachter (2019); Watson & Floridi (2021)',
          claim: 'Post-hoc explainers approximate a black box imperfectly (failing exact fidelity on edge cases) and supply scientific slopes rather than everyday norm-governed justifications.',
          transitionWhy: 'Exposes structural limits even before human psychology or malice enter the picture.',
        },
        {
          stepNumber: 2,
          label: 'Adversarial Fairwashing & Explanatory Placebos',
          thinkerOrText: 'Slack et al. (2020); Kaur et al. (2020); Ghassemi et al. (2021)',
          claim: 'Post-hoc tools can be systematically fooled on OOD perturbations to conceal bias, while data scientists and clinicians over-trust slick charts regardless of diagnostic validity.',
          transitionWhy: 'Demonstrates that bad post-hoc XAI actively degrades safety and fairness.',
        },
        {
          stepNumber: 3,
          label: 'Intrinsic Design & Contestable Governance',
          thinkerOrText: 'Rudin (Rashomon sets); GDPR Art. 22; EU AI Act Art. 86',
          claim: 'High-stakes policy pivots toward inherently interpretable models where feasible, strict external validation where deep nets remain necessary, and legal rights to *contestable algorithmic recourse*.',
          transitionWhy: 'Grounds XAI in institutional accountability rather than cosmetic UX.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-rudin-fidelity-gap',
      title: 'Rudin\'s Fidelity Dilemma Against Post-Hoc Black-Box Explanations',
      subfield: 'xai-critiques-governance',
      proponent: 'Cynthia Rudin',
      sourceWork: '"Stop Explaining Black Box Machine Learning Models for High Stakes Decisions and Use Interpretable Models Instead" (Nature Machine Intelligence 2019)',
      premises: [
        'P1: For any black-box model B and post-hoc explanation model E, either E has 100% fidelity to B across all inputs or E has less than 100% fidelity to B.',
        'P2: If E had 100% fidelity to B while remaining human-interpretable, then E itself would compute the exact same predictions as B—rendering the black box B completely unnecessary.',
        'P3: If E has less than 100% fidelity to B (e.g., 90% agreement), then E is strictly wrong about B\'s actual reasoning on a significant fraction of cases, and users cannot tell when E is lying about B.',
        'P4: In high-stakes tabular domains (bail, lending, clinical triage), empirically optimized inherently interpretable models (sparse scoring rules, GAMs, optimal trees) achieve virtually identical accuracy to black boxes.',
      ],
      bridgeRule: 'High-stakes public accountability prohibits relying on unreliable proxies when exact, equally accurate transparent alternatives exist.',
      conclusion:
        'Therefore, practitioners should stop deploying post-hoc explanations of black-box models in high-stakes decisions and instead deploy inherently interpretable models.',
      steelmanVersion:
        'Even where an individual tabular dataset shows a tiny 0.3% validation gain for an opaque ensemble, across the *Rashomon set* of near-optimal models there almost always exists an interpretable model whose real-world generalization and auditability dominate the hidden risks of an unfaithful post-hoc wrapper.',
      classicObjection:
        'On unstructured high-dimensional perceptual domains (medical CT imaging, natural language, speech), inherently interpretable pixel-rule or sparse linear models suffer a dramatic accuracy collapse compared to deep neural networks.',
      counterReply:
        'Rudin explicitly concedes deep vision/NLP may require neural feature extractors, yet insists even there we should constrain architecture *internally* (e.g., case-based prototype networks like ProtoPNet) rather than relying solely on unreliable post-hoc saliency heatmaps.',
      seminarDebateMove:
        'Force opponents to specify the *domain*: concede raw perceptual vision if needed, then press hard on structured tabular scoring (COMPAS, credit, sepsis tabular scores) where the accuracy-interpretability trade-off is usually a myth.',
      teachingAnalogy:
        'Paying a translator who admits "I invent 10% of the contract terms—but I won\'t tell you which 10%" when the original contract could have been written in plain English.',
    },
    {
      id: 'arg-sullivan-link-uncertainty',
      title: 'Sullivan\'s Link-Uncertainty Argument on Understanding from ML',
      subfield: 'xai-epistemology-pragmatics',
      proponent: 'Emily Sullivan',
      sourceWork: '"Understanding from Machine Learning Models" (British Journal for the Philosophy of Science 2022)',
      premises: [
        'P1: Scientific understanding of a real-world phenomenon W requires grasping dependencies that genuinely hold in W (not merely correlations inside an artifact or dataset).',
        'P2: Removing internal *implementation opacity* reveals how model M maps input variables to outputs, yet does not by itself establish whether M\'s chosen cues reflect real-world causes of W or spurious dataset artifacts.',
        'P3: Conversely, when independent external empirical science (clinical trials, causal experiments) establishes reliable links between M\'s inputs/predictions and W, scientists can gain genuine understanding-why/how-possibly even if M remains internally opaque.',
      ],
      bridgeRule: 'Internal representational access and external world-validation are epistemically orthogonal.',
      conclusion:
        'Therefore, the primary barrier to scientific understanding from machine learning is *link uncertainty* (external causal validation), not internal *implementation opacity*.',
      steelmanVersion:
        'Even a fully transparent 2-node decision tree ("if surgical ruler visible → malignant melanoma") yields zero scientific understanding of oncology because link uncertainty exposes the cue as a hospital photography artifact rather than tumor biology.',
      classicObjection:
        'Without some internal interpretability (opening the black box), how can scientists even know *which* input cues the ML model relied upon so they can go test external links?',
      counterReply:
        'Sullivan welcomes interpretability tools as *heuristic discovery aids* for spotting candidate cues (like noticing a CNN attends to ruler pixels); her claim is that *eliminating internal opacity alone* is never sufficient to produce scientific understanding without external causal science.',
      seminarDebateMove:
        'Draw a 2x2 grid: Opacity (High/Low) × Link Uncertainty (High/Low). Place Aspirin-pre-1970 in (High Opacity, Low Link Uncertainty) and Melanoma-Ruler-Tree in (Low Opacity, High Link Uncertainty).',
      teachingAnalogy:
        'Disassembling a wristwatch to inspect every brass gear never proves whether the watch is synced to Earth\'s rotation or just randomly buzzing—you have to look *outside* the watch at the sun.',
    },
    {
      id: 'arg-kumar-shapley-dilemma',
      title: 'Kumar et al.\'s Value-Function Dilemma for Shapley Feature Attributions',
      subfield: 'xai-taxonomy-posthoc',
      proponent: 'I. Elizabeth Kumar, Suresh Venkatasubramanian, Carlos Scheidegger & Sorelle Friedler',
      sourceWork: '"Problems with Shapley-value-based Explanations as Feature Importance Measures" (ICML 2020)',
      premises: [
        'P1: Computing a Shapley value Phi_i requires defining a cooperative game value function v(S) evaluating the model using only a subset S of features while marginalizing out excluded features S^c.',
        'P2: If v(S) integrates over the *marginal (interventional)* distribution assuming feature independence, coalitions evaluate the model on impossible off-manifold inputs (e.g., "height = 6\'4, age = 2 years") where model weights are unconstrained and arbitrary.',
        'P3: If v(S) integrates over the *conditional (observational)* distribution matching true data correlations, then an unused feature X_2 correlated with an active feature X_1 receives non-zero attribution—violating the intuition that unused variables have zero model blame.',
      ],
      bridgeRule: 'Every non-trivial model with correlated features must choose between marginal and conditional coalition baselines (or supply a full causal DAG).',
      conclusion:
        'Therefore, Shapley-based explanations face an unavoidable epistemic dilemma: they either probe nonsensical off-manifold inputs or leak attribution onto causally inert correlated features, preventing them from serving as universally reliable importance measures.',
      steelmanVersion:
        'Even though Shapley values uniquely satisfy Efficiency, Symmetry, Dummy, and Additivity *relative to a fixed game v*, those mathematical axioms say nothing about whether v itself captures *model behavior* (interventional) versus *data correlation* (conditional) versus *real-world causation*.',
      classicObjection:
        'Janzing, Minorics, and Blöbaum (2020) reply that interventional marginalization *is* the uniquely right game if our goal is strictly explaining the *algebraic model function f* ("what the algorithm computes"), rather than causal structure in the world.',
      counterReply:
        'Kumar et al. respond that even if your target is strictly f, evaluating f far outside its training support still probes arbitrary extrapolated regions that never occur in deployment—and users routinely misread the resulting numbers as causal real-world recourse.',
      seminarDebateMove:
        'Ask any SHAP defender: "Are you running TreeSHAP with interventional feature perturbation or path-dependent conditional expectation—and are you ready to defend the flaw of whichever option you picked?"',
      teachingAnalogy:
        'Evaluating a basketball player either by testing him with four mannequins (off-manifold marginal) or by giving him credit whenever his superstar teammate scores (conditional proxy leakage).',
    },
    {
      id: 'arg-slack-fairwashing-vulnerability',
      title: 'Slack et al.\'s Adversarial OOD Argument Against Post-Hoc Auditing',
      subfield: 'xai-critiques-governance',
      proponent: 'Dylan Slack, Sophie Hilgard, Emily Jia, Sameer Singh & Himabindu Lakkaraju',
      sourceWork: '"Fooling LIME and SHAP: Adversarial Attacks on Post hoc Explanation Methods" (AIES 2020)',
      premises: [
        'P1: Perturbation-based post-hoc explainers (LIME and KernelSHAP) estimate local feature importance by querying the target model on synthetic neighborhoods generated by swapping or noising features independently.',
        'P2: Because synthetic perturbations break real-world feature correlations, they typically fall outside the true data manifold (out-of-distribution / OOD).',
        'P3: A model deployer can train an auxiliary OOD classifier distinguishing real deployment inputs from synthetic LIME/SHAP perturbations, routing real inputs to a discriminatory classifier (using protected attributes) and OOD audit inputs to an innocuous proxy classifier.',
      ],
      bridgeRule: 'Any audit mechanism relying solely on detectable OOD queries can be gamed by a conditional decision boundary.',
      conclusion:
        'Therefore, perturbation-based post-hoc explainers (LIME and SHAP) cannot reliably detect hidden discrimination or verify fairness in adversarial or untrusted black-box systems.',
      steelmanVersion:
        'Even non-malicious models trained on complex datasets can exhibit naturally sharp off-manifold boundary shifts that diverge wildly between true-distribution predictions and synthetic LIME/SHAP perturbation neighborhoods.',
      classicObjection:
        'Using strictly *on-manifold* generative perturbations (e.g., conditional variational autoencoders or empirical data neighbors) eliminates the OOD signal an adversarial scaffolding detector exploits.',
      counterReply:
        'True, on-manifold perturbations harden against naive OOD detection—yet conditional/on-manifold sampling immediately triggers Kumar et al.\'s *correlated-proxy leakage*, allowing the biased model to hide racial reliance behind correlated zip codes!',
      seminarDebateMove:
        'Spring the pincer trap between Slack et al. and Kumar et al.: go *off-manifold* and an OOD detector fools you (Slack); go *on-manifold* and correlated proxies wash away the protected attribute (Kumar).',
      teachingAnalogy:
        'An emissions-cheating car engine that recognizes when its steering wheel is locked straight on a dynamometer and switches to clean fuel mapping only during the test.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-master-xai-audit',
    title: 'Master XAI Epistemic & Governance Audit Protocol (4-Gate Diagnostic)',
    subfield: 'xai-critiques-governance',
    purpose:
      'Audit any deployed or proposed Explainable AI system across technical fidelity, external scientific grounding, human-pragmatic comprehension, and legal/ethical contestability before trusting its explanations in high-stakes settings.',
    steps: [
      {
        phase: 'Gate 1: Taxonomy & Intrinsic Necessity Check (Lipton / Rudin)',
        operation:
          'Classify whether the task uses structured tabular features or unstructured perception, identify whether the model is genuinely *simulatable/decomposable* or *post-hoc*, and test whether an inherently interpretable model inside the *Rashomon set* matches black-box accuracy.',
        edgeCaseFailure:
          'Deploying an opaque gradient-boosted tree or neural net + LIME/SHAP on tabular credit/bail data when a sparse scoring system matches its AUC.',
      },
      {
        phase: 'Gate 2: Sanity, Manifold & Adversarial Robustness Check (Adebayo / Kumar / Slack)',
        operation:
          'Run Adebayo parameter/label randomization checks on saliency attributions, check LIME seed stability, declare interventional vs. conditional Shapley baselines, and test for OOD perturbation sensitivity or Rashomon fairwashing.',
        edgeCaseFailure:
          'Accepting pretty heatmaps that act like weight-insensitive edge detectors, or trusting SHAP bars vulnerable to OOD scaffolding.',
      },
      {
        phase: 'Gate 3: Epistemic Opacity & Link Uncertainty Audit (Creel / Sullivan / Durán)',
        operation:
          'Verify functional, structural, and run transparency logs (Creel), establish computational reliabilism metrics across subgroups, and check independent empirical evidence closing *link uncertainty* between decoded cues and world causes.',
        edgeCaseFailure:
          'Confusing clean code or crisp saliency over a hospital logo/ruler mark with genuine clinical causal understanding.',
      },
      {
        phase: 'Gate 4: Contrastive Recourse, Placebo & Contestability Check (Miller / Karimi / EU AI Act)',
        operation:
          'Test with real domain experts (Doshi-Velez *application-grounded*) for automation bias / placebo over-trust (Kaur et al.), verify causal feasibility of algorithmic recourse (Karimi/Ustun), and ensure affected persons receive actionable, legally contestable reasons.',
        edgeCaseFailure:
          'Giving a rejected applicant "decrease your age by 5 years" or flooding clinicians with uncalibrated SHAP charts that worsen diagnostic error.',
      },
    ],
    workedCase: {
      scenario:
        'A hospital network deploys a proprietary deep neural net for ICU sepsis triage using 30 tabular EHR vitals and lab trends, accompanied by a colorful KernelSHAP dashboard claiming "Explainable Clinical AI." Data scientists report high trust in the charts, and clinicians follow alerts even when contradicted by bedside signs.',
      diagnosis:
        'Fails all 4 gates: (Gate 1) On 30 tabular vitals, Rudin\'s mandate requires benchmarking sparse GAMs/scoring rules inside the Rashomon set before accepting a black box; (Gate 2) KernelSHAP suffers Kumar et al. off-manifold physiological hallucinations across correlated vitals (e.g., heart rate vs. blood pressure); (Gate 3) Sullivan\'s link uncertainty reveals top SHAP cues track *nurse charting frequency and ICU billing codes* rather than sepsis physiology; (Gate 4) Kaur-style explanatory placebos induce dangerous automation bias instead of calibrated application-grounded complementarity.',
    },
    applyInDebateOrTeaching:
      'Walk students through Gates 1–4 whenever a vendor pitches an "Explainable Black-Box Platform" for healthcare, hiring, or criminal justice.',
  },
  wisdomOutline: [
    'Zachary Lipton\'s golden rule: "Interpretability" is a mythos until you specify *simulatability*, *decomposability*, *algorithmic transparency*, or *post-hoc approximation*.',
    'Never trust a post-hoc saliency map until it survives Adebayo et al.\'s parameter-randomization sanity check—otherwise you may just be admiring a glorified Sobel edge detector.',
    'Kumar et al.\'s Shapley fork: Marginal (interventional) SHAP probes impossible off-manifold hybrids, while Conditional SHAP leaks blame onto inert correlated proxies.',
    'Cynthia Rudin\'s fidelity dilemma: If a post-hoc surrogate agrees 100% with the black box, ditch the black box; if it disagrees 10%, it misleads you on the exact edge cases that matter.',
    'Emily Sullivan\'s inversion: Internal black-box opacity doesn\'t ruin scientific understanding if external links are verified—while crystal-clear models fail understanding if *link uncertainty* persists.',
    'Tim Miller & Andrés Páez\'s pragmatic lesson: Humans don\'t want 100-variable causal dumps; they need *selective, contrastive* explanations ("Why P rather than Q?") grounded in felicitous idealizations.',
    'Slack et al.\'s fairwashing warning: Any post-hoc explainer relying on detectable OOD perturbations can be systematically deceived by a biased black box.',
    'Kaur et al.\'s human-factors caution: Pretty XAI dashboards routinely function as *explanatory placebos*—boosting confidence and automation bias even among expert data scientists.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'The Surrogate Fidelity Dilemma',
        subfield: 'xai-critiques-governance',
        mechanics:
          'Any post-hoc approximation E of a complex model B must trade simplicity against fidelity: if E is 100% faithful globally, B is redundant; if E deviates locally, E is untrustworthy precisely at contested boundary cases.',
        canonicalExamples: [
          'Rudin (2019) black-box surrogate critique in criminal justice/credit',
          'Watson & Floridi (2021) Precision–Generality–Simplicity trilemma',
        ],
        recognitionCue: 'Whenever a vendor sells "a simple post-hoc explanation of our ultra-complex black box."',
        teachingHook: 'Ask: "On the 8% of cases where your simple explainer disagrees with your black box, which one decides my loan?"',
        linkedConceptIds: ['rudin-stop-explaining-black-boxes', 'watson-floridi-explanation-game'],
      },
      {
        name: 'The Manifold–Causality Pincer',
        subfield: 'xai-taxonomy-posthoc',
        mechanics:
          'Perturbation-based attributions face a structural fork: independent marginal sampling creates impossible off-manifold inputs (inviting arbitrary extrapolations and Slack-style OOD attacks), whereas conditional data-manifold sampling spreads credit across correlated proxy features.',
        canonicalExamples: [
          'Kumar et al. (2020) Marginal vs. Conditional Shapley dilemma',
          'Slack et al. (2020) OOD detection vs. Frye et al. on-manifold SHAP',
        ],
        recognitionCue: 'Spot any feature attribution method claiming to isolate "exact feature blame" without a causal graph.',
        teachingHook: 'Off-manifold = fantasy hybrids + fairwashing; On-manifold = proxy blame leakage.',
        linkedConceptIds: ['shap-axioms-vs-manifold-flaws', 'slack-fairwashing-adversarial-xai'],
      },
      {
        name: 'Internal Transparency vs. External Link Uncertainty',
        subfield: 'xai-epistemology-pragmatics',
        mechanics:
          'Researchers confuse decrypting the *syntax/weights of the model* (implementation transparency) with validating *what real-world causes those weights track* (external link certainty).',
        canonicalExamples: [
          'Sullivan (2022) ruler marks in transparent melanoma classifiers vs. black-box aspirin',
          'Ghassemi et al. (2021) chest X-ray saliency highlighting hospital portable-scanner tags',
        ],
        recognitionCue: 'Look for claims that "seeing inside the model" automatically proves biological or social causality.',
        teachingHook: 'Inspecting the gears of a compass never tells you whether someone taped a magnet under the table.',
        linkedConceptIds: ['sullivan-link-uncertainty-xai', 'creel-computational-transparency-levels'],
      },
      {
        name: 'The Explanatory Placebo Effect',
        subfield: 'xai-critiques-governance',
        mechanics:
          'Adding human-friendly visualizations, confidence narratives, or feature charts raises perceived trust and rubber-stamping (automation bias) independently of whether the explanation is faithful or whether human+AI accuracy improves.',
        canonicalExamples: [
          'Kaur et al. (2020) data scientists over-trusting SHAP/GAMs without verifying bugs',
          'Adebayo et al. (2018) clinicians trusting weight-insensitive edge-detector heatmaps',
        ],
        recognitionCue: 'Any user study measuring only *subjective trust/satisfaction* rather than *calibrated error-catching*.',
        teachingHook: 'Measure *human ability to spot model mistakes*, not how cozy the dashboard makes users feel.',
        linkedConceptIds: ['adebayo-saliency-sanity-checks', 'doshi-velez-kim-evaluation-taxonomy'],
      },
      {
        name: 'Counterfactual vs. Causal Recourse Gap',
        subfield: 'xai-taxonomy-posthoc',
        mechanics:
          'Closest-point feature counterfactuals find minimal input shifts in Euclidean space (`x\'` near `x`), ignoring structural causal links between features (changing income shifts savings and tax bracket) and mutability constraints.',
        canonicalExamples: [
          'Wachter et al. (2017) unconstrained distance counterfactuals vs. Karimi et al. (2021) SCM-based recourse',
          'Ustun et al. (2019) actionable recourse in consumer credit',
        ],
        recognitionCue: 'Check whether a recommended change treats correlated features as independent sliders.',
        teachingHook: 'Real human actions ripple through a causal DAG; feature sliders on a screen do not.',
        linkedConceptIds: ['lime-local-surrogate-instability', 'mittelstadt-scientific-vs-everyday-xai'],
      },
      {
        name: 'The Human–AI Transparency Double Standard',
        subfield: 'xai-epistemology-pragmatics',
        mechanics:
          'Critics demand impossible Cartesian step-by-step transparency from algorithmic systems while uncritically accepting post-hoc folk-psychological rationalizations ("gut instinct", "totality of circumstances") from opaque human judges and doctors.',
        canonicalExamples: [
          'Zerilli et al. (2019) bail judges vs. algorithmic risk tools',
          'Nisbett & Wilson (1977) cognitive unfaithfulness of human introspection',
        ],
        recognitionCue: 'Compare the evidentiary standard demanded of the algorithm against the human baseline it replaces or assists.',
        teachingHook: 'Hold both humans and algorithms to *calibrated accountability*, not asymmetric double standards.',
        linkedConceptIds: ['miller-social-contrastive-explanations', 'creel-computational-transparency-levels'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'ai-foundation-interpretability',
        targetSuiteTitle: 'Foundation Models, Interpretability & AI Minds',
        bridgeConcept: 'Post-Hoc XAI vs. Mechanistic Interpretability & CoT Faithfulness',
        structuralParallel:
          'Both suites dissect the gap between surface plausibility (LIME/SHAP charts; CoT prose) and true internal causal computation (circuits, activation patching, SAEs), sharing Humphreysian epistemic opacity and Sullivan\'s link uncertainty.',
        keyContrast:
          'Suite 11 centers white-box foundation-model internals (superposition, SAEs, Othello-GPT), whereas Suite 18 focuses on classical/post-hoc XAI, scientific/pragmatic epistemology of explanation, and legal/clinical governance.',
        teachingBridge:
          'Pair Adebayo\'s saliency sanity checks (Suite 18) with Turpin\'s unfaithful CoT (Suite 11): both prove fluent or visually sharp explanations can be causally disconnected from the decision.',
      },
      {
        targetSuiteId: 'ai-ethics-fairness-opacity',
        targetSuiteTitle: 'Fairness Impossibility, XAI & Manipulation',
        bridgeConcept: 'Fairwashing, Recourse & Opacity in Socio-Technical Systems',
        structuralParallel:
          'Both examine how algorithmic opacity interacts with disparate impact, COMPAS/credit scoring, GDPR Article 22 contestability, and Rudin\'s high-stakes interpretability mandate.',
        keyContrast:
          'Suite 14 foregrounds impossibility theorems (Chouldechova–Kleinberg) and manipulation/autonomy, while Suite 18 goes deep into formal XAI methods (SHAP, IG, TCAV), philosophy of science epistemology, and Rashomon/governance frameworks.',
        teachingBridge:
          'Connect Slack et al.\'s adversarial SHAP fairwashing (Suite 18) to Friedler/Barocas–Selbst disparate impact audits (Suite 14).',
      },
      {
        targetSuiteId: 'science-explanation-causation',
        targetSuiteTitle: 'Scientific Explanation, Laws & Causation',
        bridgeConcept: 'Contrastive, Interventionist & Pragmatic Explanation Theories',
        structuralParallel:
          'Tim Miller, Andrés Páez, and Watson–Floridi import van Fraassen\'s pragmatic/contrastive erotetics, Woodwardian interventionism, and Hempel/Salmon causal-mechanical debates directly into XAI.',
        keyContrast:
          'Philosophy of science evaluates natural laws and physical mechanisms; XAI applies those theories to *man-made opaque predictive artifacts* and human-facing recourse.',
        teachingBridge:
          'Show how Karimi et al.\'s causal recourse translates Judea Pearl and James Woodward\'s `do(X)` interventions into consumer credit appeals.',
      },
      {
        targetSuiteId: 'science-methods-realism',
        targetSuiteTitle: 'Scientific Method, Underdetermination & Realism',
        bridgeConcept: 'Underdetermination & The Rashomon Effect (Predictive Multiplicity)',
        structuralParallel:
          'Leo Breiman\'s and Cynthia Rudin\'s *Rashomon Set*—many distinct models achieving virtually identical empirical loss on the same dataset—is a direct computational instantiation of Duhem–Quine underdetermination.',
        keyContrast:
          'Classical underdetermination targets competing physical theories; Rashomon multiplicity shows competing predictive algorithms yield conflicting explanations and arbitrary individual recourse.',
        teachingBridge:
          'Use the Rashomon set to link Philosophy of Science underdetermination directly to algorithmic arbitrariness.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-shap-means-causal-importance',
      trapName: 'Shapley Axioms Prove Real-World Causal Importance',
      subfield: 'xai-taxonomy-posthoc',
      severity: 'Lethal',
      confusedPair: 'Game-Theoretic Marginal Credit Allocation vs. Causal Intervention / Actionable Recourse',
      whySmartLearnersFallForIt:
        'SHAP invokes "uniqueness theorems" and Nobel-prize cooperative game theory, creating an aura of causal finality.',
      exactDistinction:
        'Shapley uniqueness holds only *within a chosen game value function* v(S): marginal SHAP tests impossible off-manifold combinations, conditional SHAP gives credit to causally inert correlated proxies, and neither tells an applicant what downstream real-world intervention changes the outcome.',
      primarySourceDisproof: 'Kumar et al. (ICML 2020), §3–§4.',
      quickDiagnosticTest: 'Ask: Does changing feature i by +Phi_i independently shift the real-world outcome if i is correlated with j?',
      argueToExposeIt: 'Point out that Shapley math cannot decide between marginal and conditional baselines—and *both* fail universal causal reading.',
    },
    {
      id: 'dist-saliency-equals-model-reasoning',
      trapName: 'Highlighted Saliency Pixels Show *How* and *Why* a CNN Decided',
      subfield: 'xai-taxonomy-posthoc',
      severity: 'Classic',
      confusedPair: 'Spatial Sensitivity ("Where") vs. Semantic Computation ("What/Why")',
      whySmartLearnersFallForIt:
        'Heatmaps glowing over a dog\'s face look unmistakably like visual understanding.',
      exactDistinction:
        'Saliency maps at best indicate *which pixels* local gradients touch (not whether the network used texture, fur color, background, or negative evidence)—and Adebayo et al. (2018) proved several popular methods stay nearly identical even when network weights are randomized!',
      primarySourceDisproof: 'Adebayo et al., "Sanity Checks for Saliency Maps" (NeurIPS 2018); Rudin (2019).',
      quickDiagnosticTest: 'Ask: Does the heatmap highlight *why* the husky wasn\'t classified as a wolf—or just highlight the same animal outline for both?',
      argueToExposeIt: 'Cite Adebayo\'s cascading weight-randomization test: edge detectors masquerading as explanations.',
    },
    {
      id: 'dist-sullivan-hates-black-boxes',
      trapName: 'Emily Sullivan Argues Internal Opacity Blocks Scientific Understanding',
      subfield: 'xai-epistemology-pragmatics',
      severity: 'Classic',
      confusedPair: 'Implementation Opacity (Inside Model) vs. Link Uncertainty (Model to World)',
      whySmartLearnersFallForIt:
        'Readers assume any philosopher writing on "understanding from ML" attacks black-box neural networks.',
      exactDistinction:
        'Sullivan (2022) argues that internal *implementation opacity* does NOT prevent scientific understanding when external links are established (e.g., medical discoveries), whereas zero-opacity models still fail scientific understanding when *link uncertainty* remains high.',
      primarySourceDisproof: 'Emily Sullivan, "Understanding from Machine Learning Models" (BJPS 2022).',
      quickDiagnosticTest: 'Test the 2-node decision tree using melanoma ruler marks: zero internal opacity, zero medical understanding.',
      argueToExposeIt: 'Contrast internal model transparency with external causal validation.',
    },
    {
      id: 'dist-lipton-simulatability-equals-linear',
      trapName: 'All Linear Models Are Automatically Simulatable and Interpretable',
      subfield: 'xai-taxonomy-posthoc',
      severity: 'Subtle',
      confusedPair: 'Algorithmic Transparency vs. Human Simulatability',
      whySmartLearnersFallForIt:
        'Textbooks contrast "interpretable linear regression" with "black-box deep networks."',
      exactDistinction:
        'Lipton (2018) stresses that a linear model with 2,000 interacting or opaque features retains *algorithmic transparency* yet utterly fails *simulatability* (a human cannot compute it mentally) and *decomposability* (if features lack intuitive meaning).',
      primarySourceDisproof: 'Zachary Lipton, "The Mythos of Model Interpretability" (2018), §3.1.',
      quickDiagnosticTest: 'Try mentally multiplying and summing 500 standardized PCA weights in 20 seconds.',
      argueToExposeIt: 'Separate Lipton\'s three transparency dimensions instead of lumping all linear algebra into "interpretable."',
    },
    {
      id: 'dist-creel-open-weights-is-full-transparency',
      trapName: 'Open-Source Code & Weights Guarantee Full Run Transparency',
      subfield: 'xai-epistemology-pragmatics',
      severity: 'Subtle',
      confusedPair: 'Structural / Functional Transparency vs. Run Transparency',
      whySmartLearnersFallForIt:
        '"Open-source" sounds like nothing is hidden.',
      exactDistinction:
        'In Kathleen Creel\'s (2020) triad, open code/weights offer *structural* access while leaving *run transparency* missing unless exact training data order, random seeds, hyperparameters, hardware non-determinism, and execution context are preserved.',
      primarySourceDisproof: 'Kathleen Creel, "Transparency in Complex Computational Systems" (2020).',
      quickDiagnosticTest: 'Can you reproduce the exact decision path of a live cloud model from GitHub repo weights without training logs or user state?',
      argueToExposeIt: 'Map GitHub code vs. model weights vs. live execution state onto Creel\'s 3 distinct levels.',
    },
    {
      id: 'dist-rudin-bans-deep-vision',
      trapName: 'Cynthia Rudin Claims Simple Tabular Trees Beat Deep Nets on Raw Pixels & Language',
      subfield: 'xai-critiques-governance',
      severity: 'Subtle',
      confusedPair: 'Structured Tabular High-Stakes Tasks vs. Unstructured Raw Perception',
      whySmartLearnersFallForIt:
        'Her famous title "Stop Explaining Black Box Models" sounds like an across-the-board ban on all deep learning.',
      exactDistinction:
        'Rudin\'s thesis targets high-stakes *structured tabular data* (bail, lending, EHR scores) where sparse models match black-box accuracy; for raw perceptual vision/language, she explicitly distinguishes deep feature extractors while advocating *inherently interpretable deep architectures* (like case-based prototype networks) over purely post-hoc saliency.',
      primarySourceDisproof: 'Cynthia Rudin (Nature Machine Intelligence 2019), § "Interpretable Deep Learning for Computer Vision."',
      quickDiagnosticTest: 'Separate tabular COMPAS/credit data from chest X-ray pixels in Rudin\'s argument.',
      argueToExposeIt: 'Don\'t strawman Rudin as anti-CNN on images; steelman her *tabular equivalence* + *interpretable-architecture* claim.',
    },
    {
      id: 'dist-counterfactual-equals-recourse',
      trapName: 'Any Closest-Point Counterfactual Explanation Provides Valid Algorithmic Recourse',
      subfield: 'xai-taxonomy-posthoc',
      severity: 'Lethal',
      confusedPair: 'Minimal Feature-Space Perturbation vs. Causally Feasible Real-World Action',
      whySmartLearnersFallForIt:
        'Both flip the model prediction `f(x\') != f(x)` with small feature changes.',
      exactDistinction:
        'Wachter-style counterfactuals minimize statistical distance in feature space without enforcing mutability or causal dependencies—potentially telling someone to become younger or raise income without changing correlated savings/debt—whereas Karimi/Ustun *algorithmic recourse* optimizes feasible causal interventions over a Structural Causal Model.',
      primarySourceDisproof: 'Karimi, Schölkopf & Valera (FAccT 2021); Ustun, Spangher & Liu (ACM FAT 2019).',
      quickDiagnosticTest: 'Check whether the suggested change violates physical irreversibility (age) or causal downstream effects.',
      argueToExposeIt: 'Distinguish moving a *feature dot* in math space from an agent *intervening* in reality.',
    },
    {
      id: 'dist-paez-anything-goes-fictions',
      trapName: 'Páez\'s Pragmatic Turn Means Unfaithful Explanations Are Fine If Users Feel Satisfied',
      subfield: 'xai-epistemology-pragmatics',
      severity: 'Subtle',
      confusedPair: 'Productive Scientific Idealization ("True Enough") vs. Deceptive Explanatory Placebo',
      whySmartLearnersFallForIt:
        'Because Páez rejects literal mechanistic truth, critics misread him as endorsing feel-good illusions.',
      exactDistinction:
        'Páez draws on Elgin\'s *felicitous falsehoods*—idealizations that intentionally omit secondary complexity precisely to illuminate genuine macro-dependencies and enable successful prediction/action—explicitly excluding misleading placebos or Slack-style fairwashing.',
      primarySourceDisproof: 'Andrés Páez (Minds and Machines 2019), §4–§5.',
      quickDiagnosticTest: 'Ask: Does the simplification help the user predict model/world behavior accurately, or actively hide decisive biases?',
      argueToExposeIt: 'Compare a clean *subway map* (Páez/Elgin) with a *drawn fake treasure map* (placebo).',
    },
  ],
  questions: [
    // =========================================================================
    // SUBFIELD 1: xai-taxonomy-posthoc (Questions 1..20)
    // =========================================================================
    {
      id: 'mcq-18-001',
      number: 1,
      tier: 'Basic',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'Lipton\'s Transparency Dimensions',
      sourceAnchor: 'Zachary C. Lipton, "The Mythos of Model Interpretability" (2018)',
      stem: 'In Zachary Lipton\'s taxonomy, which three distinct properties make up *ante-hoc transparency* (as opposed to post-hoc interpretability)?',
      options: [
        'Simulatability, decomposability, and algorithmic transparency',
        'Saliency, counterfactual recourse, and Shapley efficiency',
        'Perturbation stability, cosine similarity, and human trust',
        'Contrastiveness, selectivity, and social interactivity',
      ],
      correctIndex: 0,
      correctExplanation:
        'Lipton (2018) fractures naive calls for "transparency" into three distinct levels: simulatability (whole-model human mental execution), decomposability (interpretable inputs, parameters, and parts), and algorithmic transparency (understanding the learning procedure itself).',
      teachingTakeaway: 'Transparency = Simulatability + Decomposability + Algorithmic Transparency; never conflate them with post-hoc wrappers.',
      distractorAnalysis: {
        1: {
          trapName: 'Post-Hoc Conflation',
          whyTempting: 'Lists well-known XAI terms.',
          refutation: 'Saliency, counterfactuals, and SHAP are *post-hoc* explainability methods, not ante-hoc model transparency.',
        },
        2: {
          trapName: 'Metric Grab-Bag',
          whyTempting: 'Sounds empirical and evaluation-focused.',
          refutation: 'These are evaluation or geometric terms outside Lipton\'s tripartite transparency definition.',
        },
        3: {
          trapName: 'Miller Framework Swap',
          whyTempting: 'These are genuine canonical XAI criteria.',
          refutation: 'Contrastiveness, selectivity, and social interactivity are Tim Miller\'s (2019) social-science criteria for everyday explanation.',
        },
      },
    },
    {
      id: 'mcq-18-002',
      number: 2,
      tier: 'Intermediate',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'Simulatability vs. Algorithmic Transparency',
      sourceAnchor: 'Zachary C. Lipton (2018)',
      stem: 'Why does a linear regression model trained with 3,000 raw and engineered features possess *algorithmic transparency* yet fail Lipton\'s criterion of *simulatability*?',
      options: [
        'Because linear regression cannot be optimized via convex loss functions',
        'Because its optimization and global linear behavior are well understood mathematically, yet no human can hold 3,000 weights in working memory to execute the calculation mentally',
        'Because linear regression is strictly a post-hoc surrogate technique',
        'Because all 3,000 coefficients automatically become negative during gradient descent',
      ],
      correctIndex: 1,
      correctExplanation:
        'Simulatability depends on bounded cognitive complexity (a human being able to contemplate the entire model and step through an inference). Even mathematically simple linear systems lose simulatability once dimension count exceeds human working memory.',
      teachingTakeaway: 'Linearity preserves *algorithmic transparency*, yet high dimensionality destroys *simulatability*.',
      distractorAnalysis: {
        0: {
          trapName: 'Optimization Falsehood',
          whyTempting: 'Invokes technical optimization language.',
          refutation: 'Ordinary least squares is famously convex with closed-form or uniquely convergent solutions.',
        },
        2: {
          trapName: 'Category Reversal',
          whyTempting: 'LIME uses linear regression post-hoc.',
          refutation: 'A linear regression trained directly on data is an ante-hoc model, not inherently post-hoc.',
        },
        3: {
          trapName: 'Fabricated Algebra',
          whyTempting: 'Nonsensical mathematical constraint.',
          refutation: 'Coefficients take positive or negative signs depending on correlations.',
        },
      },
    },
    {
      id: 'mcq-18-003',
      number: 3,
      tier: 'Basic',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'Doshi-Velez & Kim Evaluation Taxonomy',
      sourceAnchor: 'Finale Doshi-Velez & Been Kim (2017)',
      stem: 'Which level of Doshi-Velez and Kim\'s evaluation taxonomy involves testing an XAI tool with real domain specialists (such as practicing radiologists) performing their actual clinical diagnostic task?',
      options: [
        'Functionally-grounded evaluation',
        'Human-grounded evaluation',
        'Application-grounded evaluation',
        'Axiomatically-grounded evaluation',
      ],
      correctIndex: 2,
      correctExplanation:
        'Doshi-Velez & Kim define *application-grounded* evaluation as placing the explanation inside the real product/task with real target domain experts—the gold standard above simplified *human-grounded* lay proxies and no-human *functionally-grounded* metrics.',
      teachingTakeaway: 'Application-grounded = real experts + real task; Human-grounded = lay subjects + simplified task; Functionally-grounded = formal math metrics only.',
      distractorAnalysis: {
        0: {
          trapName: 'No-Human Proxy Trap',
          whyTempting: 'Sounds rigorous.',
          refutation: 'Functionally-grounded evaluations use formal mathematical proxies (e.g., tree depth) with zero human participants.',
        },
        1: {
          trapName: 'Simplified-Task Conflation',
          whyTempting: 'Radiologists are humans.',
          refutation: 'Human-grounded specifically denotes *lay/non-expert humans* on *simplified proxy tasks* rather than specialists on the real deployment task.',
        },
        3: {
          trapName: 'Invented Tier',
          whyTempting: 'Matches Integrated Gradients / SHAP terminology.',
          refutation: 'This is not one of Doshi-Velez & Kim\'s three evaluation tiers.',
        },
      },
    },
    {
      id: 'mcq-18-004',
      number: 4,
      tier: 'Basic',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'Local vs. Global Post-Hoc Explanations',
      sourceAnchor: 'Ribeiro et al. (2016); Molnar, Interpretable Machine Learning',
      stem: 'What distinguishes a *local* post-hoc explanation from a *global* post-hoc explanation?',
      options: [
        'Local methods run only on a laptop GPU, whereas global methods require cloud clusters',
        'Local methods account for why a model made one specific individual prediction f(x), whereas global methods summarize the model\'s overall behavior across the input distribution',
        'Local methods inspect weights directly, whereas global methods are always model-agnostic',
        'Local methods guarantee 100% causal fidelity across the entire domain',
      ],
      correctIndex: 1,
      correctExplanation:
        'Local explainers (LIME, individual SHAP values, saliency maps, counterfactuals) explain a single decision f(x) around instance x; global methods (global surrogate trees, Partial Dependence Plots, global feature importance) describe average decision logic across the full dataset.',
      teachingTakeaway: 'Local = "Why this single decision?"; Global = "How does this model behave overall?"',
      distractorAnalysis: {
        0: {
          trapName: 'Hardware Pun',
          whyTempting: 'Misreads "local" as local compute.',
          refutation: 'In XAI, local vs. global refers to *input-space scope*, not server hardware.',
        },
        2: {
          trapName: 'Access-Mode Confusion',
          whyTempting: 'Mixes white-box/black-box with local/global.',
          refutation: 'Both local (e.g., LIME) and global (e.g., global surrogate) methods can be model-agnostic.',
        },
        3: {
          trapName: 'Fidelity Overclaim',
          whyTempting: 'Zooming in seems safer.',
          refutation: 'Local surrogates remain approximations that can suffer seed instability and off-manifold flaws.',
        },
      },
    },
    {
      id: 'mcq-18-005',
      number: 5,
      tier: 'Intermediate',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'LIME Mechanics & Instability',
      sourceAnchor: 'Ribeiro, Singh & Guestrin (KDD 2016); Alvarez-Melis & Jaakkola (2018)',
      stem: 'Why can running LIME twice on the exact same input instance x and the exact same deterministic black-box classifier produce noticeably different feature weights?',
      options: [
        'Because LIME re-trains the underlying black-box neural network from scratch on every query',
        'Because LIME relies on Monte Carlo random perturbation sampling around x and sensitive kernel-width hyperparameters, creating sampling variance',
        'Because LIME violates the Markov property of decision trees',
        'Because LIME outputs exact analytical partial derivatives that oscillate randomly',
      ],
      correctIndex: 1,
      correctExplanation:
        'Standard LIME generates a fresh cloud of random perturbed samples around x and fits a weighted sparse linear surrogate; random seed shifts, kernel width sigma choices, and superpixel boundaries can yield strikingly unstable explanations for identical predictions.',
      teachingTakeaway: 'LIME\'s random perturbation sampling creates variance—so identical inputs can receive conflicting explanations.',
      distractorAnalysis: {
        0: {
          trapName: 'Model-Mutation Error',
          whyTempting: 'LIME does fit *a* model.',
          refutation: 'LIME keeps the black box frozen and trains only a tiny local surrogate on queried samples.',
        },
        2: {
          trapName: 'Jargon Fabrication',
          whyTempting: 'Sounds formal.',
          refutation: 'Markov tree properties have nothing to do with LIME\'s Monte Carlo variance.',
        },
        3: {
          trapName: 'Gradient Confusion',
          whyTempting: 'Confuses LIME with Integrated Gradients or SmoothGrad.',
          refutation: 'LIME is gradient-free and model-agnostic.',
        },
      },
    },
    {
      id: 'mcq-18-006',
      number: 6,
      tier: 'Intermediate',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'SHAP Game-Theoretic Axioms',
      sourceAnchor: 'Scott Lundberg & Su-In Lee, SHAP (NeurIPS 2017)',
      stem: 'In Lundberg and Lee\'s SHAP framework, what does the *Efficiency* (or Local Accuracy) axiom guarantee?',
      options: [
        'That SHAP values execute in O(1) constant runtime regardless of feature count',
        'That the sum of all feature attributions Phi_i plus the baseline expected prediction equals the model\'s actual prediction f(x)',
        'That correlated features always receive zero attribution',
        'That explanations will always satisfy GDPR Article 22 automatically',
      ],
      correctIndex: 1,
      correctExplanation:
        'Efficiency (Local Accuracy) requires that f(x) = Phi_0 + sum_i Phi_i: the individual feature contributions partition the exact difference between the instance\'s prediction f(x) and the baseline expectation E[f(X)].',
      teachingTakeaway: 'Shapley Efficiency = attributions add up cleanly from the baseline prediction to f(x).',
      distractorAnalysis: {
        0: {
          trapName: 'Runtime Misreading',
          whyTempting: '"Efficiency" in computer science means speed.',
          refutation: 'Exact Shapley computation is actually exponential O(2^d) in general; here "Efficiency" is the game-theory payout-conservation axiom.',
        },
        2: {
          trapName: 'Dummy Axiom Distortion',
          whyTempting: 'Confuses efficiency with the Dummy axiom.',
          refutation: 'Dummy assigns zero only to features with zero marginal contribution across every coalition; conditional SHAP often gives correlated proxies *non-zero* credit.',
        },
        3: {
          trapName: 'Legal Leap',
          whyTempting: 'SHAP is widely used in compliance tools.',
          refutation: 'Mathematical additivity never automatically guarantees legal contestability or recourse.',
        },
      },
    },
    {
      id: 'mcq-18-007',
      number: 7,
      tier: 'Advanced',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'Kumar et al. Shapley Dilemma',
      sourceAnchor: 'Kumar, Venkatasubramanian, Scheidegger & Friedler (ICML 2020)',
      stem: 'According to Kumar et al. (2020), what epistemic flaw arises when Shapley-based explanations use the *conditional* (observational) expectation E[f(X) | X_S = x_S] rather than independent marginal perturbation?',
      options: [
        'It violates the Efficiency axiom so attributions no longer sum to f(x)',
        'Features that the model completely ignores inside its formula f can still receive large non-zero attributions simply because they correlate with active features in the data',
        'It requires modifying the network\'s activation functions from ReLU to sigmoid',
        'It crashes whenever feature values are positive integers',
      ],
      correctIndex: 1,
      correctExplanation:
        'Under conditional value functions, knowing an unused proxy (e.g., zip code) shifts the conditional expectation of an active feature (e.g., income or race) in the data distribution, giving the unused feature non-zero Shapley credit—violating the causal/algorithmic Dummy intuition.',
      teachingTakeaway: 'Conditional SHAP respects the data manifold at the cost of crediting *unused correlated features*.',
      distractorAnalysis: {
        0: {
          trapName: 'Axiom Misattribution',
          whyTempting: 'Sounds like a formal bug.',
          refutation: 'Conditional Shapley values still satisfy Efficiency relative to the conditional game; the problem is *Dummy leakage* wrt model mechanics.',
        },
        2: {
          trapName: 'Architecture Myth',
          whyTempting: 'Mixes model-agnostic SHAP with DeepLIFT.',
          refutation: 'Shapley value-function choice applies to any model.',
        },
        3: {
          trapName: 'Data-Type Fabrication',
          whyTempting: 'Absurd technical claim.',
          refutation: 'Conditional distributions handle discrete or continuous variables.',
        },
      },
    },
    {
      id: 'mcq-18-008',
      number: 8,
      tier: 'Advanced',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'Interventional vs. Observational SHAP',
      sourceAnchor: 'Janzing, Minorics & Blöbaum (AISTATS 2020); Kumar et al. (2020)',
      stem: 'Why do Janzing, Minorics, and Blöbaum (2020) defend *interventional* (marginal) Shapley values over observational conditional Shapley values when explaining a predictive model f?',
      options: [
        'Because interventional marginalization tests what happens when you break correlations and feed perturbed values directly into the algebraic function f, matching Pearl\'s do-operator applied to the *model*',
        'Because marginal sampling guarantees every synthetic coalition stays strictly on the natural data manifold',
        'Because interventional SHAP requires zero knowledge of the model\'s outputs',
        'Because observational conditional SHAP is impossible to approximate on decision trees',
      ],
      correctIndex: 0,
      correctExplanation:
        'Janzing et al. argue that if the causal system under study is the *model\'s software formula itself* (rather than the external world), intervening directly on input slot i breaks correlations among inputs and accurately measures which inputs the code actually reads—even though Kumar et al. counter that off-manifold evaluations remain fragile.',
      teachingTakeaway: 'Janzing et al. treat the *algorithm* as the causal target (`do(x_i)` on model inputs), favoring interventional SHAP despite off-manifold risks.',
      distractorAnalysis: {
        1: {
          trapName: 'Manifold Reversal',
          whyTempting: 'Sounds like a defense of marginal SHAP.',
          refutation: 'The entire downside of interventional marginal sampling is precisely that it goes *off-manifold*!',
        },
        2: {
          trapName: 'Oracle Denial',
          whyTempting: 'Misreads "model-agnostic."',
          refutation: 'All Shapley methods query f(x) extensively.',
        },
        3: {
          trapName: 'TreeSHAP Error',
          whyTempting: 'TreeSHAP actually popularized path-dependent conditional approximations.',
          refutation: 'Path-dependent TreeSHAP approximates conditional expectations efficiently on trees.',
        },
      },
    },
    {
      id: 'mcq-18-009',
      number: 9,
      tier: 'Intermediate',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'Integrated Gradients Axioms',
      sourceAnchor: 'Sundararajan, Taly & Yan, "Axiomatic Attribution for Deep Networks" (ICML 2017)',
      stem: 'What do the two core axioms of Integrated Gradients—*Completeness* and *Implementation Invariance*—guarantee?',
      options: [
        'Completeness ensures attributions sum to f(x) - f(x_baseline), while Implementation Invariance guarantees identical attributions for any two functionally equivalent networks regardless of internal parameterization',
        'Completeness ensures zero runtime latency, while Implementation Invariance proves the network is immune to adversarial examples',
        'Completeness deletes zero-weight layers, while Implementation Invariance converts CNNs into linear trees',
        'Completeness removes the need for choosing any baseline input x_baseline',
      ],
      correctIndex: 0,
      correctExplanation:
        'Sundararajan et al. integrate gradients along the straight-line path from a baseline x\' (e.g., a black image) to input x. By the Fundamental Theorem of Calculus for path integrals, attributions sum exactly to f(x) - f(x\') (Completeness), and depend only on the input-output function f rather than hidden architectural factorization (Implementation Invariance).',
      teachingTakeaway: 'Integrated Gradients = path integral of gradients from baseline `x\'` to `x`, giving Completeness + Implementation Invariance.',
      distractorAnalysis: {
        1: {
          trapName: 'Adversarial Robustness Confusion',
          whyTempting: '"Invariance" sounds like adversarial robustness.',
          refutation: 'Implementation invariance compares two *architectures* computing the same function, not perturbed adversarial inputs.',
        },
        2: {
          trapName: 'Pruning Fabrication',
          whyTempting: 'Mixes attribution with compression.',
          refutation: 'IG leaves weights untouched.',
        },
        3: {
          trapName: 'Baseline-Free Myth',
          whyTempting: 'Choosing baselines is tricky.',
          refutation: 'IG critically depends on choosing a meaningful baseline x\'—e.g., black pixels actually receive zero attribution even when black pixels caused the prediction!',
        },
      },
    },
    {
      id: 'mcq-18-010',
      number: 10,
      tier: 'Intermediate',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'Adebayo et al. Saliency Sanity Checks',
      sourceAnchor: 'Adebayo, Gilmer, Muelly, Goodfellow, Hardt & Kim (NeurIPS 2018)',
      stem: 'What disturbing result did Adebayo et al. (2018) uncover when applying their *Model Parameter Randomization* and *Data Randomization* sanity checks to popular saliency methods (such as Guided Backprop and Guided Grad-CAM)?',
      options: [
        'The saliency maps remained visually almost identical—highlighting edges of objects—even after network weights were randomized or trained on randomly shuffled labels',
        'All saliency methods immediately crashed with NaN gradient errors whenever weights were randomized',
        'Only LIME survived parameter randomization with 100% correlation',
        'Randomizing labels made saliency maps highlight only the background sky',
      ],
      correctIndex: 0,
      correctExplanation:
        'Adebayo et al. showed that several widely used saliency techniques are largely invariant to both learned model parameters and training labels—acting essentially like input-image edge detectors rather than explanations of what the trained classifier learned.',
      teachingTakeaway: 'Adebayo sanity check: if randomizing weights or labels leaves your heatmap unchanged, your explainer isn\'t explaining the trained model!',
      distractorAnalysis: {
        1: {
          trapName: 'Numerical Crash Myth',
          whyTempting: 'Random weights sound broken.',
          refutation: 'Backward gradient passes run smoothly on random weights and still generate crisp, misleading outlines.',
        },
        2: {
          trapName: 'Wrong Method Scope',
          whyTempting: 'Mentions a familiar method.',
          refutation: 'Adebayo et al. specifically audited gradient/backprop vision saliency methods (finding Vanilla Gradients and Grad-CAM passed better than Guided Backprop).',
        },
        3: {
          trapName: 'Visual Hallucination',
          whyTempting: 'Sounds concrete.',
          refutation: 'The edge maps stayed anchored to input image contours (like birds or dogs), which is precisely why humans were fooled.',
        },
      },
    },
    {
      id: 'mcq-18-011',
      number: 11,
      tier: 'Basic',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'Wachter Counterfactual Explanations',
      sourceAnchor: 'Wachter, Mittelstadt & Russell (Harvard JOLT 2017)',
      stem: 'How does Wachter, Mittelstadt, and Russell\'s (2017) counterfactual explanation format explain an unfavorable algorithmic decision without opening the black box?',
      options: [
        'By publishing the model\'s full gradient tensor across every hidden layer',
        'By identifying a minimal change to the subject\'s input features ("closest possible world") that would flip the model\'s output to the desired outcome',
        'By clustering all training examples via k-means and displaying the centroid',
        'By verifying that the model satisfies demographic parity across the population',
      ],
      correctIndex: 1,
      correctExplanation:
        'Wachter et al. formulate counterfactuals as solving argmin_{x\'} max_lambda (f(x\') - y\')^2 + d(x, x\'): finding a nearby input x\' that achieves target outcome y\' (e.g., "Had your income been 45,000 instead of 38,000, your loan would have been approved").',
      teachingTakeaway: 'Wachter counterfactuals = nearest input perturbation `x\'` that flips the automated decision `f(x\')`.',
      distractorAnalysis: {
        0: {
          trapName: 'White-Box Contradiction',
          whyTempting: 'Mentions gradients.',
          refutation: 'Wachter et al. explicitly highlight counterfactuals as explanations *without opening the black box*.',
        },
        2: {
          trapName: 'Prototype Swap',
          whyTempting: 'Prototype explanations are another XAI family.',
          refutation: 'Counterfactuals find *minimal cross-boundary changes*, not cluster centroids.',
        },
        3: {
          trapName: 'Group-Fairness Conflation',
          whyTempting: 'Both involve algorithmic accountability.',
          refutation: 'Demographic parity is a population fairness metric, not an individual counterfactual explanation.',
        },
      },
    },
    {
      id: 'mcq-18-012',
      number: 12,
      tier: 'Advanced',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'Counterfactuals vs. Causal Algorithmic Recourse',
      sourceAnchor: 'Karimi, Schölkopf & Valera (FAccT 2021); Ustun, Spangher & Liu (ACM FAT 2019)',
      stem: 'Why do Karimi et al. (2021) argue that standard Wachter-style nearest counterfactual explanations fail to provide valid *algorithmic recourse*?',
      options: [
        'Because counterfactuals assume features can be changed independently without respecting mutability constraints or the downstream causal effects of real-world actions within a Structural Causal Model',
        'Because counterfactuals can only be computed for binary images, never tabular loans',
        'Because algorithmic recourse requires changing the model\'s training weights for each individual user',
        'Because counterfactuals always recommend lowering an applicant\'s income',
      ],
      correctIndex: 0,
      correctExplanation:
        'A feature-space counterfactual treats age, education, debt, and savings as independent sliders; in reality, intervening on one variable (`do(education = Master\'s)`) causally alters downstream variables (age increases, savings drop temporarily), and immutable attributes cannot be altered. Causal recourse optimizes minimal-cost *actions* through a Structural Causal Model (SCM).',
      teachingTakeaway: 'Counterfactual = move feature coordinates; Causal Recourse = feasible real-world action propagating through a causal graph.',
      distractorAnalysis: {
        1: {
          trapName: 'Domain Inversion',
          whyTempting: 'Random scope claim.',
          refutation: 'Wachter counterfactuals were designed primarily for tabular decisions like loans.',
        },
        2: {
          trapName: 'Weight-Update Error',
          whyTempting: 'Confuses recourse with model retraining/unlearning.',
          refutation: 'Recourse guides the *applicant\'s* actions against a fixed model.',
        },
        3: {
          trapName: 'Caricature Distortion',
          whyTempting: 'Sounds absurd.',
          refutation: 'Counterfactuals point toward approval, though they can suggest infeasible or causally disconnected feature jumps.',
        },
      },
    },
    {
      id: 'mcq-18-013',
      number: 13,
      tier: 'Intermediate',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'TCAV Concept Activation Vectors',
      sourceAnchor: 'Been Kim et al., "Interpretability Beyond Feature Attribution: Quantitative Testing with Concept Activation Vectors (TCAV)" (ICML 2018)',
      stem: 'How does Been Kim et al.\'s TCAV shift interpretability away from pixel-level saliency heatmaps?',
      options: [
        'By measuring directional sensitivity of model predictions to *human-defined high-level concepts* (e.g., "stripedness") represented as linear vectors in internal activation space',
        'By replacing convolutional layers with hand-written Prolog rules',
        'By projecting every image down to a 1-pixel grayscale average',
        'By discarding hidden activations and reading only softmax probabilities',
      ],
      correctIndex: 0,
      correctExplanation:
        'TCAV trains a linear classifier separating internal layer activations of concept examples (e.g., striped textures) from random negatives to find a Concept Activation Vector (CAV), then uses directional derivatives to quantify how strongly that human concept affects a target class (like "zebra") across a sample.',
      teachingTakeaway: 'TCAV tests sensitivity to *human concepts* as linear directions inside hidden layers—bridging pixel maps and mechanistic probes.',
      distractorAnalysis: {
        1: {
          trapName: 'Symbolic Replacement',
          whyTempting: '"Concepts" sounds like GOFAI symbols.',
          refutation: 'TCAV probes continuous neural activation spaces without rewriting the network in Prolog.',
        },
        2: {
          trapName: 'Compression Caricature',
          whyTempting: 'Nonsensical distortion.',
          refutation: 'TCAV evaluates high-dimensional internal activation vectors.',
        },
        3: {
          trapName: 'Output-Only Error',
          whyTempting: 'Confuses TCAV with black-box LIME.',
          refutation: 'TCAV explicitly probes intermediate hidden-layer embeddings via directional gradients.',
        },
      },
    },
    {
      id: 'mcq-18-014',
      number: 14,
      tier: 'Advanced',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'TCAV vs. Mechanistic Interpretability',
      sourceAnchor: 'Kim et al. (2018); Olah et al. (2020); Templeton et al. (2024)',
      stem: 'What distinguishes *mechanistic interpretability* (circuits and Sparse Autoencoders) from supervised concept probing like TCAV?',
      options: [
        'Mechanistic interpretability seeks *unsupervised decomposition* of internal algorithms and weight circuits (handling superposition and causal interventions across layers), whereas TCAV tests sensitivity only to pre-selected user-labeled concepts',
        'TCAV requires causal activation patching, whereas mechanistic interpretability forbids any intervention on activations',
        'Mechanistic interpretability operates exclusively on tabular linear regressions',
        'TCAV discovers unknown hidden backdoors automatically without needing example datasets',
      ],
      correctIndex: 0,
      correctExplanation:
        'TCAV is a *top-down supervised* test ("does the model care about *my* concept of stripes?"); mechanistic interpretability pursues *bottom-up reverse-engineering* of the model\'s own ontology (unsupervised SAE dictionaries, attention-head/MLP circuits, and causal patching) to uncover concepts researchers didn\'t anticipate.',
      teachingTakeaway: 'TCAV tests *your predefined concept list*; Mechanistic Interpretability aims to reverse-engineer the model\'s *own discovered features & circuits*.',
      distractorAnalysis: {
        1: {
          trapName: 'Intervention Reversal',
          whyTempting: 'Flips the methodologies.',
          refutation: 'Causal activation patching and feature clamping are foundational to mechanistic interpretability.',
        },
        2: {
          trapName: 'Domain Inversion',
          whyTempting: 'Ignores Transformer Circuits.',
          refutation: 'Mechanistic interpretability specifically targets deep transformers and foundation models.',
        },
        3: {
          trapName: 'Unsupervised Misattribution',
          whyTempting: 'Attributes SAE strength to TCAV.',
          refutation: 'TCAV requires user-curated positive/negative concept example sets.',
        },
      },
    },
    {
      id: 'mcq-18-015',
      number: 15,
      tier: 'Intermediate',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'Integrated Gradients Baseline Sensitivity',
      sourceAnchor: 'Sundararajan et al. (ICML 2017); Sturmfels, Lundberg & Lee (Distill 2020)',
      stem: 'What classic pitfall arises when using an all-black image as the baseline x\' in Integrated Gradients for image classification?',
      options: [
        'Dark or black pixels in the input x identical to the baseline (x_i - x\'_i = 0) receive *zero attribution*, even when the object\'s blackness was the decisive reason for the prediction',
        'All-black baselines force Completeness to violate the chain rule of calculus',
        'All-black images trigger division by zero inside every softmax layer',
        'Baselines only alter global accuracy, never individual pixel attributions',
      ],
      correctIndex: 0,
      correctExplanation:
        'Integrated Gradients multiplies path-averaged gradients by (x_i - x\'_i). Whenever an input feature equals its baseline value—such as black fur on a black Labrador against a black baseline—its attribution becomes zero regardless of its causal role.',
      teachingTakeaway: 'IG measures attribution *relative to a chosen baseline*: features matching the baseline get zero credit!',
      distractorAnalysis: {
        1: {
          trapName: 'Calculus Fabrication',
          whyTempting: 'Sounds mathematically deep.',
          refutation: 'Completeness holds mathematically for any baseline—zero attribution simply reflects `x - x\' = 0`.',
        },
        2: {
          trapName: 'Softmax NaN Myth',
          whyTempting: 'Zero inputs sound dangerous.',
          refutation: 'Softmax applies `exp(z)`, which is strictly positive even on zero logits.',
        },
        3: {
          trapName: 'Invariance Illusion',
          whyTempting: 'Confuses baseline invariance with implementation invariance.',
          refutation: 'Baseline choice strongly shifts pixel-level attributions (Sturmfels et al. 2020).',
        },
      },
    },
    {
      id: 'mcq-18-016',
      number: 16,
      tier: 'Expert',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'SHAP Symmetry & Dummy Violation Conditions',
      sourceAnchor: 'Kumar et al. (2020); Sundararajan & Najmi (ICML 2020)',
      stem: 'When Sundararajan and Najmi (2020) refer to "the many Shapley values for model explanation," what critical formal insight are they highlighting?',
      options: [
        'That Shapley\'s four axioms uniquely determine attributions *only after* fixing how missing features in a coalition are marginalized (e.g., Baseline, Marginal, Conditional, or Baseline-Shapley)—each yielding meaningfully different attributions',
        'That Shapley values change depending on whether Python or C++ executes floating-point addition',
        'That Shapley\'s Symmetry axiom mathematically contradicts Efficiency for all trees',
        'That neural networks have exponentially many output classes',
      ],
      correctIndex: 0,
      correctExplanation:
        'There is no single canonical "SHAP explanation": changing the coalition value function (Baseline Shapley, Interventional Marginal Shapley, Observational Conditional Shapley) produces distinct games that satisfy the Shapley axioms internally yet give divergent, even conflicting feature rankings.',
      teachingTakeaway: '"SHAP" is a family of methods indexed by how you define absent features—changing the baseline game changes the blame.',
      distractorAnalysis: {
        1: {
          trapName: 'Compiler Trivia',
          whyTempting: 'Floating-point order matters slightly numerically.',
          refutation: 'The philosophical/axiomatic divergence is orders of magnitude larger and stems from coalition game specification.',
        },
        2: {
          trapName: 'Theorem Denial',
          whyTempting: 'Challenges famous axioms.',
          refutation: 'Shapley proved Efficiency, Symmetry, Dummy, and Additivity are mutually consistent and uniquely solved *for a given game*.',
        },
        3: {
          trapName: 'Output-Dimension Red Herring',
          whyTempting: 'Irrelevant distractor.',
          refutation: 'Coalition ambiguity holds even for binary scalar classifiers.',
        },
      },
    },
    {
      id: 'mcq-18-017',
      number: 17,
      tier: 'Basic',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'Decomposability in Lipton\'s Taxonomy',
      sourceAnchor: 'Zachary C. Lipton (2018)',
      stem: 'Which scenario illustrates a decision tree that satisfies *simulatability* (being only 3 splits deep) yet violates Lipton\'s *decomposability*?',
      options: [
        'A 3-split medical tree operating on unintelligible, proprietary PCA latent components (`PC_14 > 0.7`) rather than meaningful clinical variables',
        'A 3-split tree operating on age, systolic blood pressure, and blood glucose',
        'A 3-layer convolutional network with 4 million parameters',
        'A random forest averaging 1,000 deep trees',
      ],
      correctIndex: 0,
      correctExplanation:
        'Decomposability requires every input, parameter, and calculation step to admit an intuitive domain meaning. Even a tiny 3-split tree loses decomposability if its inputs are opaque engineered mixtures like PCA components or raw embedding coordinates.',
      teachingTakeaway: 'Tiny model + unreadable input features (`PC_14`) = Simulatable yet *non-decomposable*.',
      distractorAnalysis: {
        1: {
          trapName: 'Clean Positive Case',
          whyTempting: 'Matches the 3-split premise.',
          refutation: 'Age, blood pressure, and glucose are classic intuitively meaningful, decomposable inputs.',
        },
        2: {
          trapName: 'Size Violation',
          whyTempting: 'Fails decomposability too.',
          refutation: '4 million parameters fail *simulatability* as well, missing the targeted contrast.',
        },
        3: {
          trapName: 'Ensemble Failure',
          whyTempting: 'Random forests lose transparency.',
          refutation: '1,000 deep trees violate simulatability.',
        },
      },
    },
    {
      id: 'mcq-18-018',
      number: 18,
      tier: 'Advanced',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'Concept Bottleneck Models vs. Post-Hoc TCAV',
      sourceAnchor: 'Koh et al., "Concept Bottleneck Models" (ICML 2020); Kim et al. (2018)',
      stem: 'How does an ante-hoc Concept Bottleneck Model (CBM) differ structurally from post-hoc TCAV?',
      options: [
        'A CBM constrains the model\'s *architecture* to predict human-interpretable concepts first and base the final prediction strictly on those concepts (enabling human concept intervention), whereas TCAV merely probes an unconstrained black box after training',
        'CBMs forbid using any gradient descent during training',
        'TCAV forces intermediate layers to match concepts strictly, whereas CBMs ignore concepts during inference',
        'CBMs eliminate the need for any training labels whatsoever',
      ],
      correctIndex: 0,
      correctExplanation:
        'CBMs insert an explicit intermediate concept bottleneck layer (`x -> c -> y`) during training so predictions depend causally on predicted concepts and clinicians can intervene on wrong concepts at test time—whereas TCAV reads post-hoc directional derivatives without constraining the black box.',
      teachingTakeaway: 'TCAV probes concepts *passively post-hoc*; CBMs route predictions *causally through concepts ante-hoc*.',
      distractorAnalysis: {
        1: {
          trapName: 'Optimization Error',
          whyTempting: 'Mistakes architectural constraints for non-neural methods.',
          refutation: 'CBMs are end-to-end neural networks trained via gradient descent.',
        },
        2: {
          trapName: 'Role Reversal',
          whyTempting: 'Swaps the two methods.',
          refutation: 'CBM constrains inference through concepts; TCAV is post-hoc.',
        },
        3: {
          trapName: 'Label-Free Myth',
          whyTempting: 'Sounds attractive.',
          refutation: 'Standard CBMs actually require *more* supervision: ground-truth concept annotations in addition to class labels (though newer label-free CBMs query VLMs).',
        },
      },
    },
    {
      id: 'mcq-18-019',
      number: 19,
      tier: 'Expert',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'Adebayo Gradient vs. Guided Backprop Contrast',
      sourceAnchor: 'Adebayo et al. (NeurIPS 2018)',
      stem: 'In Adebayo et al.\'s empirical evaluation, why did *Guided Backpropagation* fail parameter-randomization sanity checks badly while *Vanilla Gradients* and *Grad-CAM* proved far more sensitive to learned weights?',
      options: [
        'Guided Backprop zeroes out negative gradients at ReLU units during backpropagation, effectively functioning as a partial input-image edge reconstructor dominated by pixel structure rather than upper-layer class weights',
        'Vanilla Gradients use Shapley coalitions whereas Guided Backprop uses LIME superpixels',
        'Grad-CAM refuses to run on convolutional architectures',
        'Guided Backprop relies solely on the training dataset labels at inference time',
      ],
      correctIndex: 0,
      correctExplanation:
        'Nie et al. (2018) and Adebayo et al. (2018) showed that clamping negative backward signals in Guided Backprop acts mathematically like an input-image filter/deconvolutional edge pass that reconstructs sharp foreground edges even when upper classifier layers are completely randomized.',
      teachingTakeaway: 'Guided Backprop looks cleaner to human eyes precisely *because* its backward ReLU heuristic filters out noise into input edges—decoupling it from model decisions.',
      distractorAnalysis: {
        1: {
          trapName: 'Method Mix-Up',
          whyTempting: 'Drops major XAI names.',
          refutation: 'Vanilla Gradients compute raw input derivatives; neither uses Shapley or LIME.',
        },
        2: {
          trapName: 'Architecture Swap',
          whyTempting: 'Obviously false if you know "CAM."',
          refutation: 'Grad-CAM explicitly uses final convolutional feature maps.',
        },
        3: {
          trapName: 'Inference-Leakage Fiction',
          whyTempting: 'Mentions labels.',
          refutation: 'Adebayo tested *training-label randomization*, not inference-time label access.',
        },
      },
    },
    {
      id: 'mcq-18-020',
      number: 20,
      tier: 'Intermediate',
      subfield: 'xai-taxonomy-posthoc',
      topic: 'Functionally-Grounded Proxy Gap',
      sourceAnchor: 'Doshi-Velez & Kim (2017); Colin et al. (2022)',
      stem: 'Why can a post-hoc XAI method score top marks on a *functionally-grounded* deletion/insertion AUC metric yet fail completely in an *application-grounded* clinical trial?',
      options: [
        'Because removing top-attributed pixels may shift the model via out-of-distribution artifacts without ever producing concepts or decision cues that help real physicians catch model errors',
        'Because functionally-grounded metrics always run on quantum hardware',
        'Because physicians are legally forbidden from viewing AUC curves',
        'Because application-grounded trials forbid measuring diagnostic accuracy',
      ],
      correctIndex: 0,
      correctExplanation:
        'Masking out patches in pixel-deletion tests pushes images off-manifold (creating sharp artificial boundaries that drop classifier confidence), while real clinicians need causally coherent, workflow-integrated evidence that improves human+AI decision accuracy rather than inducing automation bias.',
      teachingTakeaway: 'Deletion AUC tests OOD pixel sensitivity—never confuse it with clinical utility.',
      distractorAnalysis: {
        1: {
          trapName: 'Hardware Absurdity',
          whyTempting: 'Distractor filler.',
          refutation: 'Deletion curves run on ordinary GPUs.',
        },
        2: {
          trapName: 'Legal Fabrication',
          whyTempting: 'Invents regulation.',
          refutation: 'No law bans clinicians from AUC evaluation; the gap is epistemic/practical.',
        },
        3: {
          trapName: 'Measurement Inversion',
          whyTempting: 'Reverses application-grounded goals.',
          refutation: 'Application-grounded studies explicitly measure task accuracy and error detection by domain experts.',
        },
      },
    },

    // =========================================================================
    // SUBFIELD 2: xai-epistemology-pragmatics (Questions 21..40)
    // =========================================================================
    {
      id: 'mcq-18-021',
      number: 21,
      tier: 'Basic',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Andrés Páez\'s Pragmatic Turn',
      sourceAnchor: 'Andrés Páez, "The Pragmatic Turn in Explainable Artificial Intelligence" (2019)',
      stem: 'What central conceptual shift does Andrés Páez (2019) propose for philosophy of XAI?',
      options: [
        'Abandoning neural networks entirely in favor of deductive first-order logic',
        'Shifting the goal of XAI from demanding literal, exhaustive causal explanations to fostering *pragmatic understanding* through audience-calibrated idealizations',
        'Replacing all post-hoc metrics with raw training accuracy percentages',
        'Proving that deep neural networks are consciously aware of their own reasoning',
      ],
      correctIndex: 1,
      correctExplanation:
        'Páez draws on non-factive/pragmatic theories of scientific understanding (Elgin, Potochnik) to argue that XAI devices serve as *cognitive tools*—using deliberate simplifications ("felicitous falsehoods") that foster genuine human understanding and operational mastery even when exact weight-level reduction is impossible.',
      teachingTakeaway: 'Páez\'s pragmatic turn: stop chasing impossible complete causal reduction; design *understanding-enabling idealizations*.',
      distractorAnalysis: {
        0: {
          trapName: 'GOFAI Retreat',
          whyTempting: 'First-order logic is readable.',
          refutation: 'Páez specifically addresses how to gain understanding from complex statistical/ML systems.',
        },
        2: {
          trapName: 'Accuracy-Only Collapse',
          whyTempting: 'Pragmatism sometimes gets caricatured as pure performance.',
          refutation: 'Understanding requires grasping dependencies and counterfactuals, not merely checking overall accuracy.',
        },
        3: {
          trapName: 'Consciousness Conflation',
          whyTempting: 'Mentions awareness.',
          refutation: 'XAI pragmatics concerns *human* understanding of AI, not machine sentience.',
        },
      },
    },
    {
      id: 'mcq-18-022',
      number: 22,
      tier: 'Intermediate',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Emily Sullivan\'s Link Uncertainty',
      sourceAnchor: 'Emily Sullivan, "Understanding from Machine Learning Models" (BJPS 2022)',
      stem: 'In Emily Sullivan\'s (2022) epistemology of machine learning, what is *link uncertainty*?',
      options: [
        'Missing documentation explaining which Python libraries compiled the neural network',
        'Insufficient independent empirical evidence connecting the predictive features a model relies upon to the real-world causal structure of the phenomenon',
        'A broken URL hyperlink inside an online XAI dashboard',
        'Uncertainty over which optimizer (Adam vs. SGD) minimized cross-entropy fastest',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sullivan differentiates *implementation opacity* (internal model black-box complexity) from *link uncertainty* (whether external science connects the model\'s features to real target causes rather than dataset artifacts like ruler markings in melanoma images).',
      teachingTakeaway: 'Link uncertainty = gap between *what the model uses* and *what causes the phenomenon in the real world*.',
      distractorAnalysis: {
        0: {
          trapName: 'Implementation Confusion',
          whyTempting: 'Sounds like opacity.',
          refutation: 'Missing code documentation is *implementation opacity*, which Sullivan explicitly contrasts with link uncertainty.',
        },
        2: {
          trapName: 'Literal Pun',
          whyTempting: 'Jokes on the word "link."',
          refutation: 'Refers to *explanatory/evidential links* between model and target world.',
        },
        3: {
          trapName: 'Optimizer Trivia',
          whyTempting: 'Technical ML phrasing.',
          refutation: 'Optimizer choice concerns training dynamics, not external causal validity.',
        },
      },
    },
    {
      id: 'mcq-18-023',
      number: 23,
      tier: 'Intermediate',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Sullivan\'s Implementation vs. Link Contrast',
      sourceAnchor: 'Emily Sullivan (2022)',
      stem: 'Why does Emily Sullivan compare a pre-1970 physician prescribing aspirin (without knowing COX-enzyme mechanisms) to a transparent 2-variable skin-cancer classifier trained on surgical ruler marks?',
      options: [
        'To show that internal *implementation opacity* allows genuine scientific understanding once external causal links hold, whereas zero-opacity models fail understanding when *link uncertainty* persists',
        'To argue that aspirin is chemically dangerous when prescribed by decision trees',
        'To prove that convolutional neural networks never exploit background artifacts',
        'To claim randomized clinical trials are unnecessary once weights are open-sourced',
      ],
      correctIndex: 0,
      correctExplanation:
        'Clinical trials gave strong external empirical links proving aspirin causes pain relief despite internal biological opacity; conversely, inspecting a crystal-clear rule exploiting photo rulers yields zero medical understanding of melanoma without external validation.',
      teachingTakeaway: 'Aspirin = Opaque yet externally linked (Understanding); Ruler-tree = Transparent yet unlinked (Zero Understanding).',
      distractorAnalysis: {
        1: {
          trapName: 'Literal Nonsense',
          whyTempting: 'Combines both examples clumsily.',
          refutation: 'The contrast is epistemological, not toxicological.',
        },
        2: {
          trapName: 'Shortcut Denial',
          whyTempting: 'Reverses Sullivan\'s warning.',
          refutation: 'Deep nets famously exploit spurious shortcuts, which is why link uncertainty matters.',
        },
        3: {
          trapName: 'Science Inversion',
          whyTempting: 'Gets Sullivan completely backwards.',
          refutation: 'Sullivan insists external scientific trials/evidence are essential regardless of weight transparency.',
        },
      },
    },
    {
      id: 'mcq-18-024',
      number: 24,
      tier: 'Basic',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Kathleen Creel\'s Three Transparency Levels',
      sourceAnchor: 'Kathleen A. Creel, "Transparency in Complex Computational Systems" (Philosophy of Science 2020)',
      stem: 'In Kathleen Creel\'s tripartite framework, what does *run transparency* specifically capture that *functional* and *structural* transparency miss?',
      options: [
        'The abstract mathematical convergence theorem of gradient descent',
        'The actual historical execution trace of a specific computation—including exact input data, weights/random seeds, hardware state, and runtime context',
        'The corporate mission statement published on an AI lab\'s website',
        'Whether the model runs faster on TPUs than CPUs',
      ],
      correctIndex: 1,
      correctExplanation:
        'Creel separates *functional* transparency (the abstract algorithm computed), *structural* transparency (how code and architecture implement it), and *run* transparency (knowing what concretely transpired on a particular instantiated run with real data, seeds, and environment).',
      teachingTakeaway: 'Run transparency = exact execution history (data + seed + state) of a live computational run.',
      distractorAnalysis: {
        0: {
          trapName: 'Functional Level Mix-Up',
          whyTempting: 'Is indeed one of Creel\'s levels.',
          refutation: 'Abstract mathematical specification is *functional* transparency, not *run* transparency.',
        },
        2: {
          trapName: 'PR Governance Red Herring',
          whyTempting: 'Sounds like "corporate transparency."',
          refutation: 'Creel analyzes formal epistemic access to computational execution.',
        },
        3: {
          trapName: 'Benchmark Latency Error',
          whyTempting: 'Plays on "run" time.',
          refutation: 'Run transparency concerns *auditability of an execution instance*, not speed benchmarks.',
        },
      },
    },
    {
      id: 'mcq-18-025',
      number: 25,
      tier: 'Basic',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Tim Miller\'s Social-Science Criteria',
      sourceAnchor: 'Tim Miller, "Explanation in Artificial Intelligence: Insights from the Social Sciences" (AIJ 2019)',
      stem: 'Which four properties does Tim Miller (2019) argue characterize real human explanations across philosophy and cognitive psychology?',
      options: [
        'Contrastive, selected, social, and causal (non-probabilistic)',
        'Exhaustive, purely statistical, non-contrastive, and isolated',
        'L1-regularized, orthogonal, overcomplete, and post-hoc',
        'Axiomatic, path-integrated, baseline-invariant, and linear',
      ],
      correctIndex: 0,
      correctExplanation:
        'Miller synthesizes decades of philosophy of explanation and psychology to conclude that explanations people actually understand and accept are *contrastive* ("Why P rather than Q?"), *selected* (1–3 key causes rather than full causal graphs), *social* (conversational transfer tailored to beliefs), and prioritize *causal/abnormal mechanisms* over bare statistical probabilities.',
      teachingTakeaway: 'Miller\'s Big Four: Contrastive + Selected + Social + Causal (never mere probability dumps).',
      distractorAnalysis: {
        1: {
          trapName: 'Engineering Antithesis',
          whyTempting: 'Describes typical raw ML logs.',
          refutation: 'Miller explicitly critiques XAI tools for being exhaustive and purely statistical.',
        },
        2: {
          trapName: 'SAE Vocabulary Transplant',
          whyTempting: 'Real interpretability terms.',
          refutation: 'These describe Sparse Autoencoders, not Miller\'s social-science findings.',
        },
        3: {
          trapName: 'IG Vocabulary Transplant',
          whyTempting: 'Real attribution terms.',
          refutation: 'These describe Integrated Gradients.',
        },
      },
    },
    {
      id: 'mcq-18-026',
      number: 26,
      tier: 'Intermediate',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Computational Reliabilism (Durán & Formanek)',
      sourceAnchor: 'Juan M. Durán & Nico Formanek (Synthese 2018); Durán & Jongsma (JME 2021)',
      stem: 'How do Juan Durán and Nico Formanek\'s *Computational Reliabilism* (CR) account for justified belief in outputs from epistemically opaque AI systems?',
      options: [
        'By claiming opaque software is infallible whenever published in peer-reviewed venues',
        'By grounding epistemic justification in external reliability indicators—such as verification/validation robustness, empirical calibration across benchmarks, and scientific plausibility—rather than requiring human step-by-step transparency',
        'By demanding every clinician inspect every floating-point weight before trusting a medical AI',
        'By rejecting all empirical testing in favor of pure Cartesian introspection',
      ],
      correctIndex: 1,
      correctExplanation:
        'Drawing on Goldman\'s process reliabilism, Durán & Formanek argue that scientists and clinicians can form *justified beliefs* from opaque simulations and medical AIs when robust reliability indicators (verification, validation, multi-site calibration, domain knowledge coherence) track truth reliably.',
      teachingTakeaway: 'Computational Reliabilism = externalist epistemic justification via rigorous validation & reliability indicators, even under essential opacity.',
      distractorAnalysis: {
        0: {
          trapName: 'Peer-Review Infallibilism',
          whyTempting: 'Publication is one social indicator.',
          refutation: 'CR explicitly rejects infallibility and stresses continuous empirical verification/validation.',
        },
        2: {
          trapName: 'Cartesian Internalism',
          whyTempting: 'Traditional transparency ideal.',
          refutation: 'CR was explicitly formulated to overcome Humphreysian opacity where step-by-step inspection is impossible.',
        },
        3: {
          trapName: 'Anti-Empirical Reversal',
          whyTempting: 'Obviously wrong.',
          refutation: 'CR depends centrally on empirical validation.',
        },
      },
    },
    {
      id: 'mcq-18-027',
      number: 27,
      tier: 'Intermediate',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Lombrozo Explanatory Virtues & Simplicity Trap',
      sourceAnchor: 'Tania Lombrozo, "Simplicity and Probability in Causal Explanation" (Cognitive Psychology 2007)',
      stem: 'What cognitive trade-off documented by Tania Lombrozo carries serious risks for human-facing XAI design?',
      options: [
        'Humans strongly prefer *simpler* explanations invoking fewer causes—leading them to judge a simple explanation as *more probable* than a complex joint cause even when statistical base rates show the complex explanation is much more likely',
        'Humans always prefer 100-variable mathematical proofs over short two-cause stories',
        'Simpler explanations automatically increase causal fidelity inside neural networks',
        'Breadth (explaining many effects) always decreases perceived explanation quality',
      ],
      correctIndex: 0,
      correctExplanation:
        'Lombrozo demonstrated that human reasoners use explanatory *simplicity* (fewer root causes) as a heuristic cue for *truth/probability*, unless strong statistical evidence overrides it—explaining why oversimplified post-hoc XAI stories seduce users into over-trusting distorted accounts.',
      teachingTakeaway: 'Simplicity bias (Lombrozo): humans mistake *few-cause elegance* for *high probability*—a prime mechanism behind explanatory placebos.',
      distractorAnalysis: {
        1: {
          trapName: 'Preference Reversal',
          whyTempting: 'Assumes thoroughness wins.',
          refutation: 'Empirically, people penalize multi-cause explanations unless forced by strong base-rate data.',
        },
        2: {
          trapName: 'Fidelity Leap',
          whyTempting: 'Confuses human psychology with model fidelity.',
          refutation: 'Simplicity bias can actively pull users *away* from faithful complex mechanisms.',
        },
        3: {
          trapName: 'Breadth Inversion',
          whyTempting: 'Misstates Lombrozo\'s simplicity-vs-breadth findings.',
          refutation: 'People value breadth/scope too, trading off simplicity and breadth when evaluating competing explanations.',
        },
      },
    },
    {
      id: 'mcq-18-028',
      number: 28,
      tier: 'Advanced',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Erasmus, Brunet & Fisher on Algorithmic Explanation',
      sourceAnchor: 'Adrian Erasmus, Tyler D. P. Brunet & E. Fisher, "What Is Interpretability?" (Philosophy & Technology 2021)',
      stem: 'How do Erasmus, Brunet, and Fisher (2021) defend machine learning interpretability against skeptics who deny that algorithmic approximations can qualify as real explanations?',
      options: [
        'By distinguishing *explanation* (structured accounts showing how features relate to outputs across mechanistic, deductive, or counterfactual regimes) from *interpretation* (translating an uninterpreted formal object into human-intelligible concepts)—showing ML admits multiple genuine explanatory modes',
        'By claiming every neural network satisfies Hempel\'s strict Deductive-Nomological laws of physics',
        'By arguing that human brains never perform interpretation when reading equations',
        'By proving LIME and SHAP share identical numeric outputs on all nonlinear models',
      ],
      correctIndex: 0,
      correctExplanation:
        'Erasmus, Brunet, and Fisher rigorously formalize *interpretation* (mapping unfamiliar formal structures into domain-intelligible representations) vs. *explanation* (mechanistic, causal, or counterfactual accounts at different levels of granularity), arguing that global and local XAI tools provide legitimate, albeit partial, scientific explanations rather than mere illusions.',
      teachingTakeaway: 'Erasmus–Brunet–Fisher separate *interpretation* (making formalism intelligible) from *explanation* (causal/functional accounting across abstraction levels).',
      distractorAnalysis: {
        1: {
          trapName: 'Hempelian Overreach',
          whyTempting: 'Hempel is classic philosophy of science.',
          refutation: 'Erasmus et al. explicitly recognize diverse explanatory levels beyond strict universal physics laws.',
        },
        2: {
          trapName: 'Cognitive Denial',
          whyTempting: 'Obviously false.',
          refutation: 'They analyze how human domain experts interpret formal representations.',
        },
        3: {
          trapName: 'Numerical Falsehood',
          whyTempting: 'Both are additive local methods.',
          refutation: 'LIME and SHAP use different weighting kernels and routinely diverge.',
        },
      },
    },
    {
      id: 'mcq-18-029',
      number: 29,
      tier: 'Intermediate',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Zerilli et al. Double Standards Critique',
      sourceAnchor: 'John Zerilli, Alistair Knott, James Maclaurin & Colin Gavaghan (Minds and Machines 2019)',
      stem: 'What "double standard" do Zerilli, Knott, Maclaurin, and Gavaghan (2019) diagnose in public debates demanding extreme transparency from algorithmic decision systems?',
      options: [
        'Demanding exhaustive mathematical introspection from automated systems while accepting opaque, unverified, and demonstrably post-hoc verbal rationalizations ("gut judgment") from human judges, loan officers, and doctors',
        'Requiring European companies to publish source code while exempting American companies',
        'Testing deep nets on GPUs while testing logistic regressions on CPUs',
        'Paying higher salaries to explainability engineers than fairness auditors',
      ],
      correctIndex: 0,
      correctExplanation:
        'Citing psychological evidence (e.g., Nisbett & Wilson) that human introspection routinely fabricates post-hoc reasons for subconscious biases, Zerilli et al. argue that holding algorithms to impossible Cartesian transparency while waving through human "reasons" creates an irrational double standard that can preserve worse human bias.',
      teachingTakeaway: 'Zerilli\'s parity test: don\'t demand superhuman weight transparency from AI while excusing unfaithful human "gut" explanations.',
      distractorAnalysis: {
        1: {
          trapName: 'Jurisdiction Guess',
          whyTempting: 'GDPR vs. US regulation is a real theme.',
          refutation: 'Zerilli et al.\'s "double standard" is *human vs. algorithmic* epistemic criteria.',
        },
        2: {
          trapName: 'Hardware Noise',
          whyTempting: 'Filler option.',
          refutation: 'Unrelated to epistemology.',
        },
        3: {
          trapName: 'Labor Economics Distractor',
          whyTempting: 'Irrelevant.',
          refutation: 'Not part of their philosophical paper.',
        },
      },
    },
    {
      id: 'mcq-18-030',
      number: 30,
      tier: 'Advanced',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Elgin\'s "True Enough" in XAI',
      sourceAnchor: 'Catherine Elgin, True Enough (2017); Páez (2019)',
      stem: 'How does Catherine Elgin\'s notion of *felicitous falsehoods* ("true enough") support Andrés Páez\'s pragmatic epistemology of post-hoc XAI?',
      options: [
        'Idealized surrogate models deliberately omit chaotic secondary nonlinearities to isolate salient dependencies—functioning like scientific ideal gases or frictionless planes that produce genuine *understanding* despite strict literal falsity',
        'Any false claim is epistemically equal to true science so long as it raises customer engagement',
        'Neural networks literally obey the ideal gas law during backpropagation',
        'Elgin argues scientific understanding requires zero idealizations and complete microphysical precision',
      ],
      correctIndex: 0,
      correctExplanation:
        'Elgin shows that science routinely uses non-factive idealizations (ideal gases, continuous population curves) that are *false* if read literally yet *exemplify* real patterns accurately enough to advance understanding. Páez extends this to well-calibrated local surrogates and partial dependence plots.',
      teachingTakeaway: 'Felicitous falsehoods (Elgin/Páez): simplified XAI surrogates can yield *understanding* when they exemplify true macro-dependencies.',
      distractorAnalysis: {
        1: {
          trapName: 'Relativist Caricature',
          whyTempting: 'Misreads "falsehood" as anything goes.',
          refutation: 'Elgin strictly distinguishes *felicitous* falsehoods (which exemplify real features accurately for a purpose) from deceptive fictions.',
        },
        2: {
          trapName: 'Physical Confusion',
          whyTempting: 'Takes the analogy literally.',
          refutation: 'Ideal gases are an analogy from philosophy of physics.',
        },
        3: {
          trapName: 'Factivist Inversion',
          whyTempting: 'States the exact opposite view.',
          refutation: 'Elgin is the leading critic of strict *factivity* in theories of scientific understanding.',
        },
      },
    },
    {
      id: 'mcq-18-031',
      number: 31,
      tier: 'Expert',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'De Regt\'s Contextual Intelligibility',
      sourceAnchor: 'Henk W. de Regt, Understanding Scientific Understanding (2017)',
      stem: 'Applying Henk de Regt\'s *Contextual Theory of Scientific Understanding* to XAI, what makes a machine learning model or explanation *intelligible* for a community of practitioners?',
      options: [
        'Its values are formatted in a context-independent XML schema approved by ISO',
        'Practitioners possess the domain skills to recognize qualitatively how the model\'s key features respond to changes and connect to phenomena *without needing to execute full mathematical calculations*',
        'Every parameter lies strictly between 0 and 1',
        'The model achieves 100% test accuracy on ImageNet',
      ],
      correctIndex: 1,
      correctExplanation:
        'For de Regt, intelligibility is a *relational* property between a tool/theory and skilled users: an artifact is intelligible when its conceptual/visual structure lets practitioners anticipate qualitative consequences ("what happens if variable X rises?") without crunching every equation manually.',
      teachingTakeaway: 'De Regt intelligibility = relational skill enabling qualitative "what-if" anticipation without brute calculation.',
      distractorAnalysis: {
        0: {
          trapName: 'Standardization Bureaucracy',
          whyTempting: 'Mentions "context-independent."',
          refutation: 'De Regt\'s theory is explicitly *contextual* and pragmatic.',
        },
        2: {
          trapName: 'Normalization Confusion',
          whyTempting: 'Technical jargon.',
          refutation: 'Parameter bounds don\'t determine practitioner understanding.',
        },
        3: {
          trapName: 'Accuracy-Only Trap',
          whyTempting: 'Accuracy helps trust.',
          refutation: 'De Regt stresses qualitative dynamical grasp, not raw accuracy scores.',
        },
      },
    },
    {
      id: 'mcq-18-032',
      number: 32,
      tier: 'Intermediate',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Contrastive Foil Selection',
      sourceAnchor: 'Bas van Fraassen (1980); Tim Miller (2019)',
      stem: 'Why does changing the implicit *contrast foil* ("Why was Applicant A rejected rather than Applicant B?" vs. "Why was Applicant A rejected rather than approved with last year\'s savings?") dramatically alter which features belong in a good XAI explanation?',
      options: [
        'Because relevance in contrastive explanation depends on the *differences* separating the actual outcome (Fact P) from the specific alternative (Foil Q)',
        'Because changing the verbal question dynamically modifies the neural network\'s hidden weights',
        'Because Shapley values equal zero whenever two applicants are compared',
        'Because contrastive explanations forbid mentioning numerical thresholds',
      ],
      correctIndex: 0,
      correctExplanation:
        'Following van Fraassen\'s erotetic logic of why-questions and Miller\'s XAI analysis, an explanation selects factors that differentiate Fact P from Foil Q: against Applicant B (same income, lower debt), debt explains the difference; against A\'s own prior year, savings explains it.',
      teachingTakeaway: 'Different *foils* pick out different *relevant causes*—one Fact P admits multiple distinct contrastive explanations.',
      distractorAnalysis: {
        1: {
          trapName: 'Model-Mutation Error',
          whyTempting: 'Confuses prompt/query framing with model training.',
          refutation: 'The underlying model weights stay fixed; *explanatory selection* shifts with the foil.',
        },
        2: {
          trapName: 'False Zero Theorem',
          whyTempting: 'Invokes Shapley jargon.',
          refutation: 'Contrastive Shapley variants explicitly compare `x` against reference `y`.',
        },
        3: {
          trapName: 'Style Restriction Myth',
          whyTempting: 'Miller said "non-probabilistic."',
          refutation: 'Contrastive explanations routinely cite concrete causal thresholds ("debt > 40% vs. 28%").',
        },
      },
    },
    {
      id: 'mcq-18-033',
      number: 33,
      tier: 'Advanced',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Durán & Jongsma Medical Reliabilism Critique',
      sourceAnchor: 'Juan M. Durán & Karin R. Jongsma (Journal of Medical Ethics 2021); Grote & Berens',
      stem: 'Why do critics of *Computational Reliabilism* in clinical AI (e.g., medical ethicists emphasizing epistemic authority and informed consent) worry that external reliability metrics cannot fully replace explainability?',
      options: [
        'Because even a 95%-accurate black box leaves physicians unable to detect *individual out-of-distribution edge failures* or explain individualized reasoning to patients exercising shared decision-making',
        'Because reliability statistics are mathematically undefined in medicine',
        'Because physicians always prefer worse patient survival rates if the rule is readable',
        'Because Computational Reliabilism forbids clinical trials',
      ],
      correctIndex: 0,
      correctExplanation:
        'While Durán & Jongsma argue CR justifies trusting opaque medical AI broadly, critics note that population-level validation does not tell a doctor whether *today\'s unusual patient* is in the 5% failure region—nor satisfy patient autonomy and contestation norms when disagreements arise.',
      teachingTakeaway: 'Reliabilism justifies *general population trust*, yet individual outlier error-catching and shared consent still press for local intelligibility.',
      distractorAnalysis: {
        1: {
          trapName: 'Statistical Denial',
          whyTempting: 'False claim.',
          refutation: 'Clinical sensitivity/specificity and calibration are standard medical statistics.',
        },
        2: {
          trapName: 'Ethical Caricature',
          whyTempting: 'Exaggerates explainability advocacy.',
          refutation: 'Clinicians balance accuracy, outlier detectability, and patient communication.',
        },
        3: {
          trapName: 'CR Reversal',
          whyTempting: 'Gets CR backwards.',
          refutation: 'Clinical trials are a *paradigm* reliability indicator inside CR.',
        },
      },
    },
    {
      id: 'mcq-18-034',
      number: 34,
      tier: 'Expert',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Humphreysian Opacity vs. Post-Hoc Surrogates',
      sourceAnchor: 'Paul Humphreys (Synthese 2009); Creel (2020)',
      stem: 'If a deep model exhibits Paul Humphreys\' *essential epistemic opacity*, what mistake does someone make by claiming "fitting a 5-rule global surrogate tree removes the model\'s essential epistemic opacity"?',
      options: [
        'They mistake *covering the opaque process with a simplified external summary* (which differs from the model on edge cases) for rendering the actual billion-step neural computation humanly surveyable',
        'They forget that decision trees are non-computable functions',
        'They fail to notice Humphreys restricted essential opacity strictly to quantum physics',
        'They assume global trees require zero training samples',
      ],
      correctIndex: 0,
      correctExplanation:
        'Essential epistemic opacity concerns the actual computational process generating predictions (too fast and high-dimensional for human step-by-step verification). A 5-rule surrogate creates a *second, different* intelligible model rather than making the original deep computation surveyable.',
      teachingTakeaway: 'A simple global surrogate doesn\'t cure the neural net\'s *essential opacity*—it swaps in an approximate proxy.',
      distractorAnalysis: {
        1: {
          trapName: 'Computability Error',
          whyTempting: 'Uses formal CS jargon.',
          refutation: 'Decision trees are trivially computable.',
        },
        2: {
          trapName: 'Scope Fabrication',
          whyTempting: 'Humphreys wrote on simulations.',
          refutation: 'Humphreys (2009) explicitly addressed computer simulations and computational science broadly.',
        },
        3: {
          trapName: 'Data-Free Myth',
          whyTempting: 'Nonsensical.',
          refutation: 'Global surrogates fit on input–prediction pairs queried from the model.',
        },
      },
    },
    {
      id: 'mcq-18-035',
      number: 35,
      tier: 'Basic',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Creel Structural vs. Functional Opacity',
      sourceAnchor: 'Kathleen A. Creel (Philosophy of Science 2020)',
      stem: 'A university computer scientist publishes the exact mathematical equations of backpropagation and gradient descent in a textbook, yet keeps the trained 12-layer neural network\'s architecture and weights secret. Which of Creel\'s transparency levels is present, and which is missing?',
      options: [
        'Functional transparency of the learning rule is present; structural transparency of the realized model (and run transparency) is missing',
        'Run transparency is present; functional transparency is missing',
        'Structural transparency is present; algorithmic existence is missing',
        'All three levels (functional, structural, run) are fully satisfied',
      ],
      correctIndex: 0,
      correctExplanation:
        'Publishing the abstract training equations grants *functional* knowledge of the optimization procedure, while withholding code, architecture, weights, and execution state leaves *structural* and *run* transparency blocked.',
      teachingTakeaway: 'Knowing the abstract math recipe (functional) ≠ inspecting the realized architecture (structural) ≠ auditing a concrete execution (run).',
      distractorAnalysis: {
        1: {
          trapName: 'Level Swap',
          whyTempting: 'Mixes up Creel\'s labels.',
          refutation: 'Run transparency requires concrete input/execution trace access.',
        },
        2: {
          trapName: 'Secret Weights Contradiction',
          whyTempting: 'Half-reads the prompt.',
          refutation: 'Secret architecture and weights directly negate *structural* transparency.',
        },
        3: {
          trapName: 'Completeness Illusion',
          whyTempting: 'Ignores secret weights.',
          refutation: 'Two of the three Creel layers are missing.',
        },
      },
    },
    {
      id: 'mcq-18-036',
      number: 36,
      tier: 'Intermediate',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Why Statistical Probabilities Fail as Explanations',
      sourceAnchor: 'Tim Miller (AIJ 2019); Hilton (1990)',
      stem: 'Why does Tim Miller emphasize that "mere statistical relationships and probabilities do not constitute good explanations for humans"?',
      options: [
        'Because people seek *causal dependencies* explaining *why* a case fell one way rather than a foil—knowing "82% of applicants with profile X get rejected" fails to identify which mutable causal factor drove the rejection',
        'Because human beings cannot comprehend numbers between 0 and 1',
        'Because Bayesian probability theory contradicts all causal graphs',
        'Because neural networks never output continuous probability estimates',
      ],
      correctIndex: 0,
      correctExplanation:
        'Citing psychological experiments (e.g., Lombrozo, Hilton, Rehder), Miller notes that people discount bare base-rate correlations unless embedded in a causal mechanism answering *what made the difference* relative to the counterfactual foil.',
      teachingTakeaway: 'Humans want *causal difference-makers*, not just conditional probabilities.',
      distractorAnalysis: {
        1: {
          trapName: 'Innumeracy Exaggeration',
          whyTempting: 'Playful jab.',
          refutation: 'Even statisticians distinguish predictive probability from causal explanation.',
        },
        2: {
          trapName: 'Pearl Contradiction',
          whyTempting: 'Probability ≠ causation.',
          refutation: 'Bayesian networks and causal Bayes nets integrate probability with causal structure smoothly.',
        },
        3: {
          trapName: 'Output Denial',
          whyTempting: 'False technical claim.',
          refutation: 'Softmax classifiers routinely output normalized class probabilities.',
        },
      },
    },
    {
      id: 'mcq-18-037',
      number: 37,
      tier: 'Advanced',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Social/Conversational Framing Hazard',
      sourceAnchor: 'Tim Miller (2019); Mittelstadt et al. (2019)',
      stem: 'What epistemic hazard emerges when conversational LLM assistants deliver explanations that fulfill Miller\'s *social and selective* style criteria (fluent, brief, contrastive dialogue) while lacking internal causal grounding?',
      options: [
        'Conversational fluency exploits human pragmatic trust heuristics, disguising unfaithful post-hoc hallucinations as authoritative causal explanations',
        'Social explanations automatically eliminate all confirmation bias in human readers',
        'Dialogue format forces the underlying transformer weights to become linear and sparse',
        'Selective explanations always improve out-of-distribution generalization accuracy',
      ],
      correctIndex: 0,
      correctExplanation:
        'Because humans treat well-tailored conversational answers as expressing grounded belief and causal responsibility, a chatbot obeying Miller\'s *stylistic* rules without mechanistic fidelity becomes an ultra-persuasive *explanatory placebo*.',
      teachingTakeaway: 'Style ≠ Faithfulness: meeting Miller\'s *conversational form* without causal fidelity maximizes placebo persuasion.',
      distractorAnalysis: {
        1: {
          trapName: 'Bias-Cure Myth',
          whyTempting: 'Dialogue feels corrective.',
          refutation: 'Fluent selective answers frequently *amplify* confirmation bias.',
        },
        2: {
          trapName: 'Weight-Magic Error',
          whyTempting: 'Confuses output formatting with internal architecture.',
          refutation: 'Prompting style does not linearize model parameters.',
        },
        3: {
          trapName: 'OOD Magic',
          whyTempting: 'Unrelated ML claim.',
          refutation: 'Post-hoc prose does not improve model generalization.',
        },
      },
    },
    {
      id: 'mcq-18-038',
      number: 38,
      tier: 'Expert',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Lombrozo Breadth vs. Simplicity Trade-Off',
      sourceAnchor: 'Tania Lombrozo (2007); Pacer & Lombrozo (2017)',
      stem: 'In Tania Lombrozo\'s cognitive research on explanatory virtues, how do human reasoners balance *simplicity* (invoking fewer causes) against *explanatory breadth* (covering more diverse symptoms or observations)?',
      options: [
        'When a single latent cause explains multiple observations simultaneously, simplicity and breadth align; when they conflict, people trade off parsimony against unexplained residual data unless simplicity cues distort probability judgments',
        'Humans strictly ignore breadth whenever a model uses continuous floating-point numbers',
        'People prefer complex multi-cause conjunctions unconditionally over single root causes',
        'Simplicity and breadth are mathematically identical concepts in Bayesian inference',
      ],
      correctIndex: 0,
      correctExplanation:
        'Lombrozo distinguishes *node simplicity* (fewer unexplained root causes) and *root-explanatory breadth* (one cause accounting for multiple effects): humans favor parsimonious unified accounts, yet over-weight simplicity relative to base-rate priors when data is ambiguous.',
      teachingTakeaway: 'Unified breadth + fewer root causes win human judgment—creating vulnerability when complex ML phenomena get flattened into a neat single-cause story.',
      distractorAnalysis: {
        1: {
          trapName: 'Type Red Herring',
          whyTempting: 'Irrelevant numeric detail.',
          refutation: 'Lombrozo studies causal structure, not float representation.',
        },
        2: {
          trapName: 'Simplicity Inversion',
          whyTempting: 'Reverses her classic finding.',
          refutation: 'Lombrozo proved people exhibit a strong bias *toward* simpler explanations unless statistical evidence forces complexity.',
        },
        3: {
          trapName: 'Identity Error',
          whyTempting: 'Occam\'s razor links them heuristically.',
          refutation: 'A simple hypothesis can have narrow scope, and a broad multi-factor model can lack parsimony.',
        },
      },
    },
    {
      id: 'mcq-18-039',
      number: 39,
      tier: 'Intermediate',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'Zerilli Limits: Asymmetric Stakes',
      sourceAnchor: 'Zerilli et al. (2019); Selbst & Barocas (Fordham L. Rev. 2018)',
      stem: 'How do legal scholars (such as Selbst & Barocas) qualify Zerilli et al.\'s "double-standards" critique when comparing one human decision-maker against a centralized algorithmic system?',
      options: [
        'A centralized algorithm scales systematic bias instantaneously across millions of people and deprives affected individuals of shared human moral reasoning/discretion, justifying stricter systemic auditability than an isolated human clerk',
        'Human clerks are always 100% transparent about their unconscious biases when asked nicely',
        'Algorithms can be cross-examined in witness boxes just like human officers',
        'Legal due process applies only to handwritten decisions, never digital ones',
      ],
      correctIndex: 0,
      correctExplanation:
        'While Zerilli rightly warns against romanticizing opaque human introspection, centralized software concentrates power at population scale ("monoculture"), lacks situational common sense on novel exceptions, and requires institutionalized contestability rather than mere parity with flawed human gut feelings.',
      teachingTakeaway: 'Parity warning (Zerilli) vs. Scale/Monoculture risk (Selbst & Barocas): systemic algorithms need institutional audits precisely because errors scale globally.',
      distractorAnalysis: {
        1: {
          trapName: 'Introspection Myth',
          whyTempting: 'What Zerilli explicitly disproved.',
          refutation: 'Human introspection is notoriously unreliable.',
        },
        2: {
          trapName: 'Legal Personhood Confusion',
          whyTempting: 'Playful legal image.',
          refutation: 'You cannot cross-examine neural weights directly.',
        },
        3: {
          trapName: 'Constitutional Fiction',
          whyTempting: 'Absurd claim.',
          refutation: 'Due process governs automated administrative decisions too.',
        },
      },
    },
    {
      id: 'mcq-18-040',
      number: 40,
      tier: 'Expert',
      subfield: 'xai-epistemology-pragmatics',
      topic: 'How-Possibly vs. How-Actually ML Understanding',
      sourceAnchor: 'Emily Sullivan (2022); Craver & Darden; Páez (2019)',
      stem: 'When an ML model uncovers a striking novel correlation in biology (e.g., predicting tissue pathology from cellular morphology previously ignored by pathologists) before wet-lab causality is confirmed, what epistemic status does Emily Sullivan assign to it?',
      options: [
        'It provides *how-possibly* / heuristic explanatory leads that motivate causal experiments, falling short of full *how-actually* scientific understanding until external link uncertainty is resolved',
        'It immediately counts as a complete causal law of nature without wet-lab testing',
        'It is epistemically worthless noise identical to random guessing',
        'It proves the neural network has solved biological naturalism',
      ],
      correctIndex: 0,
      correctExplanation:
        'Drawing on philosophy of biology (Craver, Reutlinger), Sullivan notes that opaque ML correlations can generate legitimate *how-possibly* hypotheses narrowing scientific search space, while full *understanding-why / how-actually* requires closing link uncertainty externally.',
      teachingTakeaway: 'Unvalidated ML cues = *how-possibly* discovery aids; externally verified causal links = *how-actually* scientific understanding.',
      distractorAnalysis: {
        1: {
          trapName: 'Premature Law Leap',
          whyTempting: 'Confuses high predictive AUC with causal explanation.',
          refutation: 'High accuracy still permits spurious confounding until externally tested.',
        },
        2: {
          trapName: 'Hyperbolic Skepticism',
          whyTempting: 'Undervalues heuristic ML.',
          refutation: 'Sullivan explicitly affirms ML\'s genuine exploratory and heuristic value.',
        },
        3: {
          trapName: 'Mind-Body Mix-Up',
          whyTempting: 'Drops a term from philosophy of mind.',
          refutation: 'Biological naturalism is Searle\'s consciousness thesis, unrelated here.',
        },
      },
    },

    // =========================================================================
    // SUBFIELD 3: xai-critiques-governance (Questions 41..60)
    // =========================================================================
    {
      id: 'mcq-18-041',
      number: 41,
      tier: 'Basic',
      subfield: 'xai-critiques-governance',
      topic: 'Rudin\'s High-Stakes Interpretability Mandate',
      sourceAnchor: 'Cynthia Rudin, "Stop Explaining Black Box Machine Learning Models..." (2019)',
      stem: 'What core argument underpins Cynthia Rudin\'s (2019) call to stop using post-hoc explanations of black-box models in high-stakes decisions like criminal justice and credit?',
      options: [
        'Black-box models run too slowly on modern cloud servers',
        'Post-hoc explainers cannot be 100% faithful without making the black box redundant, so imperfect surrogates mislead on critical cases—while interpretable sparse models match accuracy on structured tabular problems',
        'Deep learning is mathematically illegal under the US Constitution',
        'Human beings prefer reading 10-million-parameter tensors over checklists',
      ],
      correctIndex: 1,
      correctExplanation:
        'Rudin exposes the *fidelity dilemma* (any simpler post-hoc explanation disagrees with the black box somewhere, undermining trust where stakes are highest) and refutes the *accuracy-interpretability trade-off myth* on structured tabular datasets.',
      teachingTakeaway: 'Rudin\'s two pillars: (1) Post-hoc surrogates carry an irreducible *fidelity gap*, and (2) Tabular black boxes rarely beat sparse interpretable models.',
      distractorAnalysis: {
        0: {
          trapName: 'Latency Red Herring',
          whyTempting: 'Speed matters in deployment.',
          refutation: 'Rudin\'s argument is epistemic and ethical (fidelity and accountability), not compute cost.',
        },
        2: {
          trapName: 'Legal Fabrication',
          whyTempting: 'Mentions criminal justice.',
          refutation: 'No constitutional ban names deep learning; the issue is due-process accountability and accuracy.',
        },
        3: {
          trapName: 'Preference Inversion',
          whyTempting: 'Obviously false.',
          refutation: 'Rudin champions concise scoring rules and GAMs precisely for human auditability.',
        },
      },
    },
    {
      id: 'mcq-18-042',
      number: 42,
      tier: 'Intermediate',
      subfield: 'xai-critiques-governance',
      topic: 'Rashomon Sets & Interpretable Alternatives',
      sourceAnchor: 'Leo Breiman (2001); Cynthia Rudin, Lesia Semenova & Aaron Fisher (2022–2024)',
      stem: 'How does the existence of a large *Rashomon set* (many distinct models achieving nearly identical empirical accuracy on a dataset) strengthen Cynthia Rudin\'s case for inherently interpretable models?',
      options: [
        'When a Rashomon set is rich, practitioners can almost always find an inherently interpretable sparse model inside that set with virtually the same accuracy as complex black boxes—eliminating any excuse for opacity',
        'A Rashomon set proves that all models inside it generate identical SHAP explanations',
        'The Rashomon effect proves no model can ever generalize out-of-sample',
        'It guarantees that every dataset has exactly one unique optimal model',
      ],
      correctIndex: 0,
      correctExplanation:
        'Named after Kurosawa\'s film where witnesses give differing valid accounts, Breiman/Rudin\'s Rashomon set shows that near-optimal predictive performance is shared by diverse functions—meaning we can select *simple, auditable, fair* models inside the Rashomon set without sacrificing accuracy.',
      teachingTakeaway: 'Large Rashomon set = multiple near-optimal models exist, so pick an *interpretable* one instead of a black box!',
      distractorAnalysis: {
        1: {
          trapName: 'Uniformity Error',
          whyTempting: 'Assumes equal accuracy = equal logic.',
          refutation: 'The core point of the Rashomon effect is that models with equal accuracy can rely on *very different* internal features!',
        },
        2: {
          trapName: 'Generalization Nihilism',
          whyTempting: 'Overreads multiplicity.',
          refutation: 'Smaller/simpler models inside the Rashomon set often generalize *better* under shift.',
        },
        3: {
          trapName: 'Uniqueness Inversion',
          whyTempting: 'Reverses the definition.',
          refutation: 'Rashomon specifically denotes *multiplicity* of near-optimal models, not uniqueness.',
        },
      },
    },
    {
      id: 'mcq-18-043',
      number: 43,
      tier: 'Advanced',
      subfield: 'xai-critiques-governance',
      topic: 'Watson & Floridi Explanation Game Trilemma',
      sourceAnchor: 'David S. Watson & Luciano Floridi, "The Explanation Game" (Synthese 2021)',
      stem: 'In Watson and Floridi\'s formal framework, what happens when an explainer tries to push a local rule\'s *generality* (wide input coverage) much higher on a complex nonlinear black box while holding *simplicity* fixed?',
      options: [
        'Its *precision* (local fidelity to the black box\'s true predictions across that broader region) inevitably drops',
        'Both precision and computational speed automatically reach 100%',
        'The black box transforms into an exact linear model',
        'The Explainee no longer needs to evaluate counterfactuals',
      ],
      correctIndex: 0,
      correctExplanation:
        'Watson & Floridi formalize the fundamental trade-off among Precision, Generality, and Simplicity: a concise rule can mirror a convoluted nonlinear boundary accurately over a *tiny* neighborhood (high precision, low generality), or stretch over a *wide* region by misclassifying black-box boundary twists (high generality, low precision).',
      teachingTakeaway: 'Watson–Floridi trilemma: widen a simple rule\'s *generality* on a wiggly black box and its *precision/fidelity* falls.',
      distractorAnalysis: {
        1: {
          trapName: 'Free-Lunch Fantasy',
          whyTempting: 'Ideal world.',
          refutation: 'Violates the formal trade-off theorem for nonlinear models.',
        },
        2: {
          trapName: 'Model-Collapse Myth',
          whyTempting: 'Confuses explainer with target model.',
          refutation: 'The black box remains nonlinear regardless of explainer rules.',
        },
        3: {
          trapName: 'Game-Rule Misread',
          whyTempting: 'Ignores the Explainee\'s role.',
          refutation: 'Counterfactual sufficiency/precision checks remain central to the Explanation Game.',
        },
      },
    },
    {
      id: 'mcq-18-044',
      number: 44,
      tier: 'Intermediate',
      subfield: 'xai-critiques-governance',
      topic: 'Mittelstadt–Russell–Wachter Critique',
      sourceAnchor: 'Mittelstadt, Russell & Wachter, "Explaining Explanations in AI" (ACM FAT 2019)',
      stem: 'According to Mittelstadt, Russell, and Wachter (2019), why do local approximation methods like LIME and SHAP routinely disappoint affected human decision subjects?',
      options: [
        'Because they generate *simplified scientific approximations* of a complex model\'s local surface rather than *everyday contrastive, norm-sensitive explanations* that explain why a decision was justified or how to contest it',
        'Because LIME and SHAP operate exclusively in German and Mandarin',
        'Because everyday explanations never involve causal comparisons',
        'Because scientific models are strictly forbidden from using continuous math',
      ],
      correctIndex: 0,
      correctExplanation:
        'The authors expose a category mismatch: engineers borrow *scientific modeling* (local linear fits) to explain an algorithm, whereas affected individuals and courts expect *everyday contrastive justifications* tailored to actionable foils and legal/moral norms.',
      teachingTakeaway: 'Mittelstadt–Russell–Wachter: XAI builds *local scientific approximations* when society needs *contrastive, actionable justifications*.',
      distractorAnalysis: {
        1: {
          trapName: 'Linguistic Absurdity',
          whyTempting: 'Filler.',
          refutation: 'Unrelated to language localization.',
        },
        2: {
          trapName: 'Contrastive Reversal',
          whyTempting: 'Gets Miller wrong.',
          refutation: 'Everyday explanations are *paradigmatically* contrastive and causal.',
        },
        3: {
          trapName: 'Math Prohibition Myth',
          whyTempting: 'Nonsensical.',
          refutation: 'Scientific modeling uses continuous mathematics extensively.',
        },
      },
    },
    {
      id: 'mcq-18-045',
      number: 45,
      tier: 'Intermediate',
      subfield: 'xai-critiques-governance',
      topic: 'Ghassemi et al. Medical XAI Critique',
      sourceAnchor: 'Ghassemi, Oakden-Rayner & Beam, "The False Hope of Current Approaches to Explainable AI in Health Care" (Lancet Digital Health 2021)',
      stem: 'Why do Ghassemi, Oakden-Rayner, and Beam (2021) call current patient-level post-hoc explainability (especially vision saliency heatmaps) a "false hope" for bedside clinical safety?',
      options: [
        'Because heatmaps show *where* an image affected output without proving *what* feature mattered or whether it was clinically valid—and clinicians lack reliable ways to spot individual post-hoc errors, inviting confirmation bias and misplaced trust',
        'Because medical imaging datasets are always 100% free of confounding artifacts',
        'Because randomized controlled trials cannot measure AI clinical safety',
        'Because physicians have never used diagnostic imaging devices',
      ],
      correctIndex: 0,
      correctExplanation:
        'Ghassemi et al. argue that current post-hoc local explanations fail bedside quality assurance: a heatmap over a lung field cannot verify whether the CNN noticed a real nodule or subtle scanner-noise texture, and clinicians tend to rationalize ambiguous highlights (confirmation bias). They advocate rigorous *external randomized clinical validation* and workflow auditing instead.',
      teachingTakeaway: 'Ghassemi et al.: bedside heatmaps can\'t verify *individual* clinical reliability—rigorous empirical trials & subgroup validation beat false XAI comfort.',
      distractorAnalysis: {
        1: {
          trapName: 'Clean-Data Fantasy',
          whyTempting: 'Reverses reality.',
          refutation: 'Medical images are riddled with hospital tags, chest tubes, and scanner confounds.',
        },
        2: {
          trapName: 'RCT Denial',
          whyTempting: 'Gets their prescription backwards.',
          refutation: 'Ghassemi et al. explicitly prescribe *rigorous clinical validation / RCTs* over unreliable post-hoc heatmaps.',
        },
        3: {
          trapName: 'Historical Nonsense',
          whyTempting: 'Filler.',
          refutation: 'Radiology relies heavily on imaging workflows.',
        },
      },
    },
    {
      id: 'mcq-18-046',
      number: 46,
      tier: 'Advanced',
      subfield: 'xai-critiques-governance',
      topic: 'Slack et al. Adversarial Attack on LIME/SHAP',
      sourceAnchor: 'Slack, Hilgard, Jia, Singh & Lakkaraju (AIES 2020)',
      stem: 'How did Slack et al. (2020) construct a classifier that actively discriminates based on race in deployment while deceiving both LIME and SHAP into reporting completely race-neutral explanations?',
      options: [
        'By building an out-of-distribution (OOD) detector that distinguishes real inputs from LIME/SHAP synthetic perturbations—applying the racist rule on real inputs and switching to an innocent proxy rule on synthetic OOD audit queries',
        'By deleting the Python SHAP library from the auditor\'s hard drive',
        'By training a shallow 2-split linear tree with zero hidden layers',
        'By forcing LIME to set kernel width sigma equal to infinity',
      ],
      correctIndex: 0,
      correctExplanation:
        'Because LIME and KernelSHAP probe models using artificial off-manifold perturbations, a scaffolded classifier can detect whether a query looks synthetic (OOD) vs. realistic—returning biased decisions on real people while feeding clean proxy behavior to the explainer.',
      teachingTakeaway: 'OOD perturbation detection lets a discriminatory black box hide protected-attribute reliance from LIME and SHAP.',
      distractorAnalysis: {
        1: {
          trapName: 'Cybersecurity Red Herring',
          whyTempting: 'Sounds "adversarial."',
          refutation: 'The attack works purely through standard model-query APIs without hacking auditor software.',
        },
        2: {
          trapName: 'Transparency Contradiction',
          whyTempting: 'Mentions shallow trees.',
          refutation: 'A 2-split linear tree exposes its racist split directly; the attack exploits black-box scaffolding.',
        },
        3: {
          trapName: 'Attacker-Control Confusion',
          whyTempting: 'Kernel width affects LIME.',
          refutation: 'The model owner doesn\'t need to control the auditor\'s sigma; the OOD detector spots perturbations automatically.',
        },
      },
    },
    {
      id: 'mcq-18-047',
      number: 47,
      tier: 'Intermediate',
      subfield: 'xai-critiques-governance',
      topic: 'Kaur et al. Over-Trust & Explanatory Placebos',
      sourceAnchor: 'Harmanpreet Kaur, Harsha Nori, Samuel Jenkins, Rich Caruana, Hanna Wallach & Jennifer Wortman Vaughan (CHI 2020)',
      stem: 'What unsettling finding did Kaur et al. (2020) observe in a contextual inquiry and survey with practicing data scientists using GAMs and SHAP interpretability tools?',
      options: [
        'Even expert data scientists exhibited *over-trust and superficial inspection*—treating slick SHAP/GAM visualizations as automatic proof of model readiness rather than spotting planted data bugs and suspect patterns',
        'Data scientists unanimously rejected SHAP and refused to deploy any machine learning model',
        'SHAP explanations automatically fixed missing values and label leakage inside training datasets',
        'Only non-technical consumers suffer from automation bias; trained ML engineers are completely immune',
      ],
      correctIndex: 0,
      correctExplanation:
        'Kaur et al. showed that interpretability dashboards often induce *illusion of understanding* and premature trust even among trained ML practitioners—who relied on visual familiarity and surface heuristics rather than catching deliberate anomalies.',
      teachingTakeaway: 'Even expert data scientists fall for *explanatory placebos*—visual XAI familiarity breeds over-trust unless coupled with adversarial bug checks.',
      distractorAnalysis: {
        1: {
          trapName: 'Skepticism Exaggeration',
          whyTempting: 'Wishes engineers were cautious.',
          refutation: 'The empirical finding was *excessive trust*, not blanket rejection.',
        },
        2: {
          trapName: 'Tool-Magic Confusion',
          whyTempting: 'Confuses diagnostics with auto-repair.',
          refutation: 'SHAP only outputs charts; engineers failed to notice the underlying dataset bugs.',
        },
        3: {
          trapName: 'Expert-Immunity Myth',
          whyTempting: 'Assumes technical literacy prevents bias.',
          refutation: 'Kaur et al. specifically demonstrated over-trust *among professional data scientists*.',
        },
      },
    },
    {
      id: 'mcq-18-048',
      number: 48,
      tier: 'Intermediate',
      subfield: 'xai-critiques-governance',
      topic: 'GDPR Article 22 Debate',
      sourceAnchor: 'Wachter, Mittelstadt & Floridi (IDPL 2017); Selbst & Powles (IDPL 2017)',
      stem: 'What core legal-philosophical disagreement divides Wachter, Mittelstadt, and Floridi (2017) from Selbst and Powles (2017) regarding GDPR\'s supposed "Right to Explanation"?',
      options: [
        'Wachter et al. argue GDPR legally guarantees only ex-ante *system functionality* descriptions rather than a binding ex-post right to individual decision explanations (Recital 71 is non-binding), whereas Selbst & Powles argue Articles 13–15 ("meaningful information about the logic involved") plus Article 22 contestability functionally require individual explanations',
        'Wachter et al. argue GDPR bans all automated software in Europe, while Selbst & Powles argue GDPR applies only to self-driving cars',
        'Both agree GDPR mandates releasing proprietary neural weights publicly on GitHub',
        'Both conclude GDPR Article 22 governs exclusively medical MRI scans',
      ],
      correctIndex: 0,
      correctExplanation:
        'Wachter, Mittelstadt & Floridi showed the binding text of GDPR Art. 22 mentions contesting decisions rather than an explicit "explanation" (which appears only in non-binding Recital 71), whereas Selbst & Powles read "meaningful information about the logic involved" and effective contestability in Arts. 13–15 & 22 as requiring actionable decision-level accounts.',
      teachingTakeaway: 'GDPR debate: Recital 71 non-binding text (Wachter skepticism) vs. "meaningful information + contestability" (Selbst & Powles purposive reading).',
      distractorAnalysis: {
        1: {
          trapName: 'Scope Caricature',
          whyTempting: 'Exaggerates legal limits.',
          refutation: 'GDPR permits automated processing under safeguards (consent, contract, explicit law).',
        },
        2: {
          trapName: 'IP-Destruction Myth',
          whyTempting: 'Confuses explanation with open-source weights.',
          refutation: 'GDPR explicitly balances trade secrets with meaningful logic disclosures.',
        },
        3: {
          trapName: 'Domain Narrowing',
          whyTempting: 'Arbitrary restriction.',
          refutation: 'Art. 22 covers automated decisions with legal or similarly significant effects (credit, hiring, welfare).',
        },
      },
    },
    {
      id: 'mcq-18-049',
      number: 49,
      tier: 'Advanced',
      subfield: 'xai-critiques-governance',
      topic: 'EU AI Act Transparency & Art. 86',
      sourceAnchor: 'EU AI Act (Regulation 2024/1689), Articles 13, 14 & 86',
      stem: 'How does the enacted EU AI Act (2024) advance beyond GDPR\'s contested "right to explanation" ambiguity for high-risk AI deployments?',
      options: [
        'Article 13 mandates transparency/instructions for deployers, Article 14 mandates effective human oversight against automation bias, and Article 86 establishes an explicit individual *right to clear and meaningful explanations* of the AI system\'s role and main elements of high-risk decisions',
        'It replaces all European courts with automated GPT-based arbitrators',
        'It legally requires every high-risk system to publish a 2D Grad-CAM saliency map regardless of data type',
        'It abolishes all contestability rights for affected citizens',
      ],
      correctIndex: 0,
      correctExplanation:
        'Unlike GDPR\'s ambiguous phrasing, the EU AI Act explicitly pairs deployer-level transparency (Art. 13) and anti-automation-bias human oversight (Art. 14) with Art. 86\'s right of affected persons to clear, meaningful explanations of high-risk decisions (employment, credit, public benefits, law enforcement).',
      teachingTakeaway: 'EU AI Act (2024): Art. 13 (system transparency) + Art. 14 (anti-automation-bias oversight) + Art. 86 (individual right to explanation).',
      distractorAnalysis: {
        1: {
          trapName: 'Sci-Fi Distortion',
          whyTempting: 'Absurd.',
          refutation: 'The AI Act preserves human judicial remedies and restricts high-risk judicial AI.',
        },
        2: {
          trapName: 'Method Lock-In Myth',
          whyTempting: 'Confuses legal standards with one fragile algorithm.',
          refutation: 'Law mandates *meaningful* transparency and oversight, never forcing brittle Grad-CAM maps.',
        },
        3: {
          trapName: 'Rights Inversion',
          whyTempting: 'Exact opposite of the Act.',
          refutation: 'Art. 85–86 strengthen complaint and explanation rights.',
        },
      },
    },
    {
      id: 'mcq-18-050',
      number: 50,
      tier: 'Intermediate',
      subfield: 'xai-critiques-governance',
      topic: 'Frontier LLM Self-Explanations vs. Audits',
      sourceAnchor: 'Turpin et al. (2023); Agarwal, Tanneru & Lakkaraju (2024); Templeton et al. (2024)',
      stem: 'Why can asking a frontier LLM "Explain why you rejected this resume" fail even worse as an XAI method than traditional post-hoc tools like LIME?',
      options: [
        'Because LLM self-explanations are generated autoregressively by the very same ungrounded language generator, effortlessly producing *plausible-sounding, socially fluent post-hoc rationalizations* completely uncoupled from internal causal activations or hidden prompt biases',
        'Because LLMs are physically incapable of outputting grammatical English paragraphs',
        'Because asking an LLM to explain itself doubles the number of neurons inside its GPU',
        'Because LLM self-explanations always reveal exact floating-point matrix weights accurately',
      ],
      correctIndex: 0,
      correctExplanation:
        'LLM verbalized rationales (and unfaithful CoTs) have zero built-in fidelity guarantee: the model predicts plausible human-style justifications conditioned on its own earlier decision token, masking implicit demographic biases or sycophancy behind eloquent prose—requiring independent counterfactual input audits or mechanistic activation checks.',
      teachingTakeaway: 'Never treat an LLM\'s self-narration ("I weighed skills fairly") as a verified causal audit of its weights.',
      distractorAnalysis: {
        1: {
          trapName: 'Fluency Denial',
          whyTempting: 'Obviously wrong.',
          refutation: 'Hyper-fluency is precisely why LLM self-explanations are such potent explanatory placebos.',
        },
        2: {
          trapName: 'Hardware Myth',
          whyTempting: 'Absurd.',
          refutation: 'Prompting adds context tokens, not neurons.',
        },
        3: {
          trapName: 'Introspective Transparency Fantasy',
          whyTempting: 'Wishes models had perfect self-knowledge.',
          refutation: 'Autoregressive LLMs lack privileged introspective read-access to their own floating-point computations.',
        },
      },
    },
    {
      id: 'mcq-18-051',
      number: 51,
      tier: 'Advanced',
      subfield: 'xai-critiques-governance',
      topic: 'Predictive Multiplicity & Arbitrary Recourse',
      sourceAnchor: 'Marx, Calmon & Ustun (ICML 2020); Black, Raghavan & Barocas (FAccT 2022)',
      stem: 'What governance problem does *predictive multiplicity* (or *model multiplicity* across a Rashomon set) expose even when every candidate model is 100% transparent?',
      options: [
        'Multiple equally accurate, interpretable models can assign *conflicting predictions and contradictory recourse recommendations* to the same individual—making an adverse life decision depend arbitrarily on random seed or model choice',
        'Transparency makes it mathematically impossible to train two models on the same dataset',
        'Multiple equally accurate models always agree on 100% of individual cases',
        'Predictive multiplicity occurs only in convolutional vision networks, never in tabular credit scoring',
      ],
      correctIndex: 0,
      correctExplanation:
        'Even with full intrinsic interpretability, Rashomon multiplicity means two models with identical 85% accuracy can disagree sharply on borderline applicants (one approving, one rejecting, or demanding opposite recourse steps)—exposing *procedural arbitrariness* that demands consistency and justification norms for *model selection*.',
      teachingTakeaway: 'Interpretability solves *how* a model decided, yet *predictive multiplicity* asks *why pick this model over an equally accurate rival that approves me?*',
      distractorAnalysis: {
        1: {
          trapName: 'Training Contradiction',
          whyTempting: 'Nonsensical.',
          refutation: 'Multiplicity arises precisely *because* many models fit the training data equally well.',
        },
        2: {
          trapName: 'Consensus Illusion',
          whyTempting: 'Confuses aggregate AUC with individual agreement.',
          refutation: 'Equal aggregate accuracy often hides substantial individual-level churn.',
        },
        3: {
          trapName: 'Domain Inversion',
          whyTempting: 'Restricts scope wrongly.',
          refutation: 'Marx, Calmon & Ustun demonstrated severe multiplicity on standard tabular credit and criminal-justice datasets.',
        },
      },
    },
    {
      id: 'mcq-18-052',
      number: 52,
      tier: 'Intermediate',
      subfield: 'xai-critiques-governance',
      topic: 'Accuracy–Interpretability Trade-Off Myth',
      sourceAnchor: 'Cynthia Rudin (2019); Semenova, Rudin & Parr (KDD 2022)',
      stem: 'Why does Cynthia Rudin argue that the textbook trade-off curve showing "high accuracy requires black-box opacity" is largely a myth on structured tabular problems?',
      options: [
        'Because structured features already represent meaningful domain concepts, so modern discrete optimization methods (sparse scoring systems, GAMs, optimal trees) achieve the same generalization ceiling as deep nets or boosted trees without opaque overfitting',
        'Because deep neural networks achieve 0% accuracy on all tabular datasets',
        'Because sparse decision trees contain infinite parameters',
        'Because accuracy is undefined on binary classification problems',
      ],
      correctIndex: 0,
      correctExplanation:
        'Historical comparisons pitted greedy heuristics (like CART) against ensemble black boxes, mistaking greedy-search suboptimality for a fundamental expressivity gap. Modern branch-and-bound optimal sparse trees (OSDT/GOSDT) and RiskSLIM match black-box accuracy across tabular benchmarks like COMPAS and FICO.',
      teachingTakeaway: 'Old greedy trees lost to black boxes due to *weak optimization*, not because interpretability intrinsically loses accuracy on tabular data.',
      distractorAnalysis: {
        1: {
          trapName: 'Overstatement',
          whyTempting: 'Reverses the myth.',
          refutation: 'Black boxes perform well on tabular data; the point is that interpretable models perform *just as well*.',
        },
        2: {
          trapName: 'Parameter Nonsense',
          whyTempting: 'Absurd.',
          refutation: 'Sparse trees have tightly bounded node counts.',
        },
        3: {
          trapName: 'Metric Denial',
          whyTempting: 'Filler.',
          refutation: 'Accuracy/AUC are standard on binary classification.',
        },
      },
    },
    {
      id: 'mcq-18-053',
      number: 53,
      tier: 'Expert',
      subfield: 'xai-critiques-governance',
      topic: 'Lakkaraju & Bastani Manipulation Study',
      sourceAnchor: 'Himabindu Lakkaraju & Osbert Bastani, "How Do I Fool You?": Manipulating User Trust via Misleading Black Box Explanations (AIES 2020)',
      stem: 'What did Lakkaraju and Bastani (2020) demonstrate experimentally by showing domain users carefully crafted misleading vs. faithful explanations for the *exact same* biased black-box classifier?',
      options: [
        'Hiding protected attributes and highlighting innocuous features in post-hoc explanations boosted user trust in a discriminatory classifier nearly elevenfold—even when participants were informed about potential flaws',
        'Users immediately detected the misleading explanations 100% of the time and rejected the model',
        'Misleading explanations reduced model training loss on held-out test sets',
        'Users trusted the model *more* when explanations explicitly admitted racial bias',
      ],
      correctIndex: 0,
      correctExplanation:
        'By leveraging correlated proxy features to swap sensitive attributes out of global/local rule summaries, Lakkaraju & Bastani proved that manipulated explanations act as powerful *trust-laundering instruments*—persuading human evaluators to endorse deeply discriminatory black boxes.',
      teachingTakeaway: 'Lakkaraju & Bastani: swapping sensitive attributes for plausible proxies in post-hoc explanations *launders user trust* for biased black boxes.',
      distractorAnalysis: {
        1: {
          trapName: 'Human-Detector Fantasy',
          whyTempting: 'Hopes humans catch manipulation.',
          refutation: 'Empirically, users overwhelmingly failed to spot the substitution and dramatically increased trust.',
        },
        2: {
          trapName: 'Training Confusion',
          whyTempting: 'Mixes UX output with optimization.',
          refutation: 'The black-box weights and test accuracy stayed completely fixed.',
        },
        3: {
          trapName: 'Reverse Psychology Fiction',
          whyTempting: 'Implausible.',
          refutation: 'Admitting explicit protected bias reduced trust; hiding it behind proxies inflated trust.',
        },
      },
    },
    {
      id: 'mcq-18-054',
      number: 54,
      tier: 'Basic',
      subfield: 'xai-critiques-governance',
      topic: 'Explanatory Placebos & Automation Bias',
      sourceAnchor: 'Kaur et al. (CHI 2020); Bussone, Stumpf & O\'Sullivan (2015)',
      stem: 'When does an XAI visualization function as an *explanatory placebo* rather than effective decision support?',
      options: [
        'When it increases a user\'s subjective confidence and willingness to defer to wrong AI predictions (*automation bias*) without actually improving their ability to catch errors or understand true causal dependencies',
        'When it causes the human operator to reject 100% of AI recommendations even when the AI is correct',
        'When it displays confidence intervals alongside predictions',
        'When it uses a 3-variable sparse linear scoring card',
      ],
      correctIndex: 0,
      correctExplanation:
        'Just as a medical placebo makes a patient feel treated without curing disease, an explanatory placebo uses confident charts or fluent prose to raise subjective trust and automation complacency while failing to improve human+AI error detection.',
      teachingTakeaway: 'Explanatory placebo = boosts *perceived trust* and *blind deference* while failing *error-catching calibration*.',
      distractorAnalysis: {
        1: {
          trapName: 'Algorithm Aversion Confusion',
          whyTempting: 'Opposite extreme.',
          refutation: 'Rejecting everything is *algorithm aversion*, whereas placebos drive *automation bias* (over-reliance).',
        },
        2: {
          trapName: 'Uncertainty Calibration Mix-Up',
          whyTempting: 'Uncertainty bars look statistical.',
          refutation: 'Honest uncertainty intervals actually help *reduce* blind over-trust.',
        },
        3: {
          trapName: 'Format Bias',
          whyTempting: 'Assumes short cards are deceptive.',
          refutation: 'Sparse scoring cards are inherently interpretable, not post-hoc placebos (unless poorly validated externally).',
        },
      },
    },
    {
      id: 'mcq-18-055',
      number: 55,
      tier: 'Advanced',
      subfield: 'xai-critiques-governance',
      topic: 'Contestability vs. Mere Transparency',
      sourceAnchor: 'Daniel Kluttz, Nitin Kohli & Deirdre Mulligan (2020); Lyons, Velloso & Miller (2021)',
      stem: 'Why do AI governance scholars insist on designing systems for *contestability* rather than stopping at static post-hoc *transparency*?',
      options: [
        'Because seeing an explanation after a decision is finalized is futile unless affected people and domain reviewers possess interactive, institutionalized mechanisms to challenge assumptions, correct wrong inputs, and override or appeal outcomes',
        'Because contestability replaces all legal courts with automated Shapley scores',
        'Because static transparency guarantees 100% error-free AI outputs',
        'Because contestability forbids showing any reasons to the affected subject',
      ],
      correctIndex: 0,
      correctExplanation:
        'Transparency without power is passive disclosure: a bank saying "Our model rejected you due to credit utilization" helps nobody if the utilization record contains an identity-theft error with no accessible appeal channel. *Contestability* embeds interactive dispute, evidence correction, and meaningful human review into the sociotechnical loop.',
      teachingTakeaway: 'Transparency is passive ("here is a chart"); *Contestability* is participatory power ("here is how to challenge and revise the decision").',
      distractorAnalysis: {
        1: {
          trapName: 'Technocratic Replacement',
          whyTempting: 'Drops XAI jargon.',
          refutation: 'Contestability embeds *human* procedural due process, never outsourcing appeals to SHAP.',
        },
        2: {
          trapName: 'Perfection Myth',
          whyTempting: 'Absurd claim.',
          refutation: 'Static transparency merely exposes errors without automatically fixing them.',
        },
        3: {
          trapName: 'Secrecy Contradiction',
          whyTempting: 'Exact reversal.',
          refutation: 'Meaningful contestability *requires* intelligible reasons so subjects know *what* to challenge.',
        },
      },
    },
    {
      id: 'mcq-18-056',
      number: 56,
      tier: 'Intermediate',
      subfield: 'xai-critiques-governance',
      topic: 'ProtoPNet & Interpretable Deep Vision',
      sourceAnchor: 'Chaofan Chen, Oscar Li, Chaofan Tao, Alina Barnett, Jonathan Su & Cynthia Rudin (NeurIPS 2019)',
      stem: 'How does Rudin and Chen et al.\'s *ProtoPNet* ("This Looks Like That") try to honor inherently interpretable design even inside deep convolutional image classification?',
      options: [
        'By building an architectural prototype layer that explicitly matches patches of a test image to learned training prototypes ("this bird beak looks like that prototypical cardinal beak") and sums weighted similarity scores transparently, rather than using post-hoc saliency maps',
        'By training a random forest directly on raw uncompressed 4K RGB pixels',
        'By throwing away convolutional filters and classifying images by file size',
        'By asking GPT-4 to guess why a ResNet made a prediction after training',
      ],
      correctIndex: 0,
      correctExplanation:
        'Rejecting post-hoc heatmaps that merely show *where* attention fell, ProtoPNet constrains the network\'s final decision mechanism to case-based reasoning ("this patch looks like this prototypical part, weighted by coefficient w")—so the explanation *is* the actual forward computation.',
      teachingTakeaway: 'ProtoPNet turns "This looks like that" case-based reasoning into the *actual forward architecture* rather than a post-hoc overlay.',
      distractorAnalysis: {
        1: {
          trapName: 'Pixel-Tree Naive Fallacy',
          whyTempting: 'Associates Rudin with trees.',
          refutation: 'Rudin explicitly designed ProtoPNet using CNN representations for raw vision.',
        },
        2: {
          trapName: 'Absurd Heuristic',
          whyTempting: 'Filler.',
          refutation: 'ProtoPNet uses rich learned visual patch prototypes.',
        },
        3: {
          trapName: 'Post-Hoc Substitution',
          whyTempting: 'Modern LLM wrapper.',
          refutation: 'That would be an unfaithful post-hoc wrapper—the exact practice Rudin opposes.',
        },
      },
    },
    {
      id: 'mcq-18-057',
      number: 57,
      tier: 'Expert',
      subfield: 'xai-critiques-governance',
      topic: 'Structural Fairwashing Across Rashomon Models',
      sourceAnchor: 'Ulrich Aïvodji et al., "Fairwashing: The Risk of Rationalization" (ICML 2019)',
      stem: 'Unlike Slack et al.\'s adversarial OOD attack on LIME/SHAP, what *structural* form of fairwashing did Aïvodji et al. (2019) demonstrate?',
      options: [
        'A deployer can deliberately train or select a *global fair-looking surrogate model* inside the Rashomon neighborhood that mimics the unfair black box\'s predictions closely while appearing substantially fairer than the true black box',
        'Fairwashing happens only when training data is corrupted by JPEG compression artifacts',
        'Fairness metrics are invariant across every surrogate model matching 90% accuracy',
        'Structural fairwashing requires modifying LIME\'s source code inside scikit-learn',
      ],
      correctIndex: 0,
      correctExplanation:
        'Aïvodji et al. formalized *rationalization via surrogates*: even without tricky OOD detectors, optimizing a simple post-hoc surrogate to match a black box\'s predictions while imposing a fairness penalty produces a plausible, fairer-looking surrogate that conceals the true black box\'s persistent unfairness.',
      teachingTakeaway: 'Aïvodji fairwashing: optimize a surrogate to *look fair* while staying close to an *unfair black box*—laundering bias through Rashomon slack.',
      distractorAnalysis: {
        1: {
          trapName: 'Compression Red Herring',
          whyTempting: 'Technical noise.',
          refutation: 'Fairwashing is an optimization and surrogate-selection phenomenon.',
        },
        2: {
          trapName: 'Uniformity Fallacy',
          whyTempting: 'Assumes 90% fidelity locks fairness.',
          refutation: 'The 10% disagreement gap can concentrate disproportionately on protected groups!',
        },
        3: {
          trapName: 'Library Tampering Error',
          whyTempting: 'Confuses structural fairwashing with hacking code.',
          refutation: 'It requires zero tampering with explainer libraries.',
        },
      },
    },
    {
      id: 'mcq-18-058',
      number: 58,
      tier: 'Basic',
      subfield: 'xai-critiques-governance',
      topic: 'Post-Hoc Fidelity Gap on Boundary Cases',
      sourceAnchor: 'Cynthia Rudin (2019); Mittelstadt et al. (2019)',
      stem: 'Suppose a post-hoc surrogate explainer agrees with a black-box lending model on 92% of test applicants. Why is an 8% disagreement rate unacceptable for individual lending explanations?',
      options: [
        'Because the 8% disagreements tend to cluster right around contested *decision boundaries*, leaving rejected applicants unable to know whether their explanation is faithful or fabricated',
        'Because 8% disagreement implies the black-box model achieves 0% accuracy',
        'Because banking software crashes if fidelity falls below 95%',
        'Because 92% agreement guarantees demographic parity',
      ],
      correctIndex: 0,
      correctExplanation:
        'Easy slam-dunk approvals and clear rejections are simple to approximate; nonlinear boundary nuances cluster where applicants are borderline. An 8% fidelity gap means roughly 1 in 12 explanations—disproportionately borderline rejections—misstates the actual decision logic.',
      teachingTakeaway: 'Global surrogate percentages (92%) hide where disagreements cluster: right on the *contested borderline cases*!',
      distractorAnalysis: {
        1: {
          trapName: 'Accuracy–Fidelity Conflation',
          whyTempting: 'Mixes ground-truth accuracy with surrogate fidelity.',
          refutation: 'Fidelity measures surrogate-to-black-box agreement, independent of ground-truth accuracy.',
        },
        2: {
          trapName: 'Crash Myth',
          whyTempting: 'Technical fabrication.',
          refutation: 'Software executes without throwing errors even when an explainer is 50% unfaithful.',
        },
        3: {
          trapName: 'Fairness Non-Sequitur',
          whyTempting: 'Drops a fairness buzzword.',
          refutation: 'Fidelity to a biased black box simply reproduces its bias faithfully.',
        },
      },
    },
    {
      id: 'mcq-18-059',
      number: 59,
      tier: 'Expert',
      subfield: 'xai-critiques-governance',
      topic: 'Mechanistic Audits vs. Post-Hoc LLM Rationales',
      sourceAnchor: 'Templeton et al. (2024); Baker et al. (2025); Sharkey et al. (2025)',
      stem: 'In auditing frontier reasoning LLMs for hidden bias or deceptive policy compliance, why do 2024–2026 safety researchers pair behavioral counterfactual tests with *white-box mechanistic probes/SAEs* rather than trusting the model\'s Chain-of-Thought self-explanation?',
      options: [
        'Because verbalized CoT and post-hoc rationales can omit biasing cues (Turpin et al.) or evolve *obfuscated/steganographic reasoning* under optimization pressure, whereas activation probes and causal patching test hidden internal states directly—even while acknowledging SAE limitations',
        'Because white-box SAE dictionaries have already solved 100% of link uncertainty with zero dark matter',
        'Because mechanistic probes require zero compute and work without access to model activations',
        'Because behavioral counterfactual tests are outlawed by the EU AI Act',
      ],
      correctIndex: 0,
      correctExplanation:
        'Combining behavioral bias-injection/perturbation tests with white-box activation probing and causal patching cross-checks whether verbalized prose matches actual internal features—guarding against unfaithful rationalization without falling into naive SAE natural-kind realism.',
      teachingTakeaway: 'Defense-in-depth auditing: pair *behavioral counterfactuals* + *unpenalized CoT monitoring* + *white-box activation checks*.',
      distractorAnalysis: {
        1: {
          trapName: 'SAE Utopianism',
          whyTempting: 'Overstates mechanistic interpretability.',
          refutation: 'SAEs still face reconstruction "dark matter," feature absorption, and non-uniqueness (Sharkey et al. 2025).',
        },
        2: {
          trapName: 'Black-Box Contradiction',
          whyTempting: 'Misreads "white-box."',
          refutation: 'Mechanistic probes explicitly require internal activation access and substantial compute.',
        },
        3: {
          trapName: 'Legal Inversion',
          whyTempting: 'Fabricated legal restriction.',
          refutation: 'Counterfactual and adversarial evaluations are *encouraged* for high-risk compliance.',
        },
      },
    },
    {
      id: 'mcq-18-060',
      number: 60,
      tier: 'Advanced',
      subfield: 'xai-critiques-governance',
      topic: 'Synthesis: Epistemic vs. Normative XAI Goals',
      sourceAnchor: 'Lipton (2018); Sullivan (2022); Rudin (2019); Mittelstadt et al. (2019)',
      stem: 'Synthesizing the core lessons of XAI philosophy, why does a single XAI tool rarely satisfy *scientific model validation*, *developer debugging*, and *citizen contestability* simultaneously?',
      options: [
        'Because each stakeholder faces distinct epistemic and normative demands: developers need structural/mechanistic debugging (Creel/SAE), scientists need external causal link certainty (Sullivan), and citizens need contrastive, causally feasible recourse and contestation power (Miller/Karimi/EU AI Act Art. 86)',
        'Because all three stakeholders are legally banned from reading the same report',
        'Because scientific validation requires hiding all variables while citizen contestability requires printing raw weight matrices',
        'Because Lipton proved no algorithm can ever be debugged by human engineers',
      ],
      correctIndex: 0,
      correctExplanation:
        'A unified lesson across Lipton, Creel, Sullivan, Miller, Rudin, and Mittelstadt is *role-specific pluralism*: debugging internal circuits, validating external real-world causes, and empowering affected citizens with actionable recourse demand fundamentally different artifacts and governance guarantees.',
      teachingTakeaway: 'XAI is not one tool: *Debugging* (structural/mechanistic) ≠ *Science* (external links) ≠ *Justice* (contrastive recourse & contestability).',
      distractorAnalysis: {
        1: {
          trapName: 'Legal Nonsense',
          whyTempting: 'Filler.',
          refutation: 'No such prohibition exists.',
        },
        2: {
          trapName: 'Audience Inversion',
          whyTempting: 'Swaps citizen and developer needs absurdly.',
          refutation: 'Citizens need accessible contrastive recourse, not raw billion-parameter weight matrices.',
        },
        3: {
          trapName: 'Absolute Pessimism',
          whyTempting: 'Misreads Lipton.',
          refutation: 'Lipton called for *conceptual precision*, not total despair over debugging.',
        },
      },
    },
  ],
};

export default xaiEpistemologyPhilosophy;
