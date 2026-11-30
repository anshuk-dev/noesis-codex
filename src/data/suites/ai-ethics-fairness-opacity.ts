import type { PhilosophySuite } from '../../types/philosophy';

const aiEthicsFairnessOpacity: PhilosophySuite = {
  "id": "ai-ethics-fairness-opacity",
  "code": "14",
  "title": "Fairness Impossibility, XAI & Manipulation",
  "subtitle": "Chouldechova–Kleinberg Bounds, XAI Illusions, Sycophancy & Moral Deskilling",
  "group": "Philosophy of AI Ethics",
  "guideWords": "CALIBRATION — AUTONOMY",
  "summary": "A rigorous synthesis of the three core socio-technical and epistemic ethics debates in deployed AI: (1) Algorithmic Fairness & Impossibility Theorems — the COMPAS/ProPublica debate, Chouldechova (2017) and Kleinberg–Mullainathan–Raghavan (2016) impossibility proofs separating calibration from equalized error rates under unequal base rates, Friedler et al.’s WAE vs. WYSIWYG worldviews, Barocas & Selbst’s disparate impact, and Kusner’s counterfactual fairness; (2) Explainable AI (XAI), Opacity & Recourse — GDPR Article 22 right to explanation (Wachter et al. 2017; Selbst & Powles 2017), Lipton’s mythos, Rudin’s \"Stop Explaining Black Box Models\" (2019), Adebayo’s saliency sanity checks, Miller’s social/contrastive explanation (2019), and Creel’s structural transparency; and (3) Sycophancy, Moral Deskilling & Autonomy — Shannon Vallor’s technomoral virtues and moral deskilling (2015/2016), Susser–Roessler–Nissenbaum on hidden online manipulation, Karen Yeung’s hypernudging, automation complacency, cognitive offloading, and parasocial companion chatbots.",
  "primarySources": [
    "Alexandra Chouldechova, \"Fair Prediction with Disparate Impact: A Study of Bias in Recidivism Prediction Instruments\", Big Data 5 (2017)",
    "Jon Kleinberg, Sendhil Mullainathan & Manish Raghavan, \"Inherent Trade-Offs in the Fair Determination of Risk Scores\", ITCS (2017 / arXiv 2016)",
    "Solon Barocas & Andrew D. Selbst, \"Big Data’s Disparate Impact\", California Law Review 104 (2016)",
    "Sorelle A. Friedler, Carlos Scheidegger & Suresh Venkatasubramanian, \"On the (Im)possibility of Fairness\", CACM 64 (2021 / arXiv 2016)",
    "Matt J. Kusner, Joshua R. Loftus, Chris Russell & Ricardo Silva, \"Counterfactual Fairness\", NeurIPS (2017)",
    "Cynthia Rudin, \"Stop Explaining Black Box Machine Learning Models for High Stakes Decisions and Use Interpretable Models Instead\", Nature Machine Intelligence 1 (2019)",
    "Sandra Wachter, Brent Mittelstadt & Luciano Floridi, \"Why a Right to Explanation of Automated Decision-Making Does Not Exist in the General Data Protection Regulation\", IDPL (2017)",
    "Tim Miller, \"Explanation in Artificial Intelligence: Insights from the Social Sciences\", Artificial Intelligence 267 (2019)",
    "Shannon Vallor, Technology and the Virtues: A Philosophical Guide to a Future Worth Wanting (Oxford UP, 2016)",
    "Daniel Susser, Beate Roessler & Helen Nissenbaum, \"Online Manipulation: Hidden Influences in a Digital World\", Georgetown Law Tech. Rev. (2019)",
    "Karen Yeung, \"‘Hypernudge’: Big Data as a Mode of Regulation by Design\", Information, Communication & Society 20 (2017)",
    "Julia Angwin, Jeff Larson, Surya Mattu & Lauren Kirchner, \"Machine Bias\" [ProPublica COMPAS Investigation] (2016)"
  ],
  "etymologyLexicon": [
    {
      "term": "Calibration / Predictive Parity",
      "transliteration": "Equal positive predictive value across groups",
      "tradition": "Algorithmic Fairness (Chouldechova 2017)",
      "meaning": "A score is calibrated across groups if a 70% risk score corresponds to the same 70% actual outcome rate for both Group A and Group B.",
      "source": "Alexandra Chouldechova, Big Data 5 (2017)",
      "contrastTerm": "Equalized Odds (Equal FPR/FNR)",
      "teachingCue": "Northpointe defended COMPAS via calibration; ProPublica attacked it via unequal false-positive rates."
    },
    {
      "term": "Equalized Odds (Error-Rate Balance)",
      "transliteration": "Equal FPR and FNR across protected groups (Hardt et al. 2016)",
      "tradition": "Algorithmic Fairness",
      "meaning": "Requiring that false-positive rates (innocent people flagged high-risk) and false-negative rates be equal across demographic groups.",
      "source": "Moritz Hardt, Eric Price & Nathan Srebro, NeurIPS (2016)",
      "contrastTerm": "Demographic / Statistical Parity",
      "teachingCue": "Mathematically incompatible with calibration whenever base rates differ and prediction isn’t perfect!"
    },
    {
      "term": "WAE vs. WYSIWYG Worldviews",
      "transliteration": "We’re All Equal vs. What You See Is What You Get (Friedler 2016)",
      "tradition": "Philosophy of Fairness Axioms",
      "meaning": "WYSIWYG assumes observed data/tests reflect true underlying merit; WAE assumes groups have equal underlying potential and observed disparities reflect structural injustice.",
      "source": "Sorelle Friedler et al. (2016/2021)",
      "contrastTerm": "Purely Technical Metric Tuning",
      "teachingCue": "Choosing between calibration and demographic parity isn’t math—it’s choosing a moral worldview."
    },
    {
      "term": "Algorithmic Recourse",
      "transliteration": "Actionable counterfactual path to flip an adverse decision",
      "tradition": "XAI & Consumer Rights (Wachter / Karimi)",
      "meaning": "Providing an affected person with minimal, feasible, causal changes (\"increase income by $4k, not decrease age by 10 years\") to reverse a denial.",
      "source": "Sandra Wachter, Brent Mittelstadt & Chris Russell (2018)",
      "contrastTerm": "Opaque Saliency Heatmap",
      "teachingCue": "Telling someone \"raise your credit score\" helps; telling them \"be younger\" is useless non-actionable counterfactuals."
    },
    {
      "term": "Moral Deskilling (Vallor)",
      "transliteration": "Atrophy of human ethical judgment through AI delegation",
      "tradition": "Virtue Ethics of Technology (Shannon Vallor 2015)",
      "meaning": "Loss of practical moral wisdom (*phronesis*), empathy, and courage when humans outsource delicate moral, care, and judgment tasks to automated systems.",
      "source": "Shannon Vallor, Philosophy & Technology 28 (2015)",
      "contrastTerm": "Technomoral Virtue Cultivation",
      "teachingCue": "Virtue is a muscle—outsource every hard moral choice to an AI and human wisdom atrophies."
    },
    {
      "term": "Hypernudging (Yeung)",
      "transliteration": "Dynamic, personalized, algorithmic choice-architecture steering",
      "tradition": "Ethics of Persuasive AI (Karen Yeung 2017)",
      "meaning": "Big-data, real-time adaptive nudges that continuously update user profiles to steer behavior covertly at scale, going far beyond static cafeteria nudges.",
      "source": "Karen Yeung, Information, Communication & Society 20 (2017)",
      "contrastTerm": "Transparent Rational Persuasion",
      "teachingCue": "Static shelf placement is a nudge; real-time personalized emotional targeting is hypernudging."
    }
  ],
  "progressionLadder": [
    {
      "tier": "Basic",
      "focus": "Fairness Metrics, XAI Taxonomy & Deskilling Foundations",
      "competency": "Distinguish calibration, demographic parity, and equalized odds; separate post-hoc XAI from inherent interpretability; define moral deskilling and online manipulation.",
      "diagnosticCheck": "Explain why COMPAS could look \"fair\" to Northpointe and \"biased\" to ProPublica on the exact same dataset."
    },
    {
      "tier": "Intermediate",
      "focus": "Impossibility Theorems, Legal XAI & Persuasive Tech",
      "competency": "Apply Chouldechova–Kleinberg impossibility bounds, Friedler’s WAE/WYSIWYG split, GDPR Art. 22 debates, Rudin’s critique, and Yeung’s hypernudging.",
      "diagnosticCheck": "Diagnose why removing \"race\" as an input column (\"fairness through unawareness\") fails via proxy features."
    },
    {
      "tier": "Advanced",
      "focus": "Causal Fairness, Saliency Sanity Checks & Covert Manipulation",
      "competency": "Evaluate Kusner’s counterfactual fairness, Adebayo’s saliency randomization tests, Karimi’s causal recourse, and Susser–Roessler–Nissenbaum’s manipulation criteria.",
      "diagnosticCheck": "Explain why a counterfactual explanation can be mathematically valid yet causally impossible for a human to act on."
    },
    {
      "tier": "Expert",
      "focus": "Integrated Socio-Technical Governance & Epistemic Autonomy",
      "competency": "Synthesize fairness impossibility, structural XAI transparency, and anti-sycophancy/autonomy safeguards across 2024–2026 LLM and decision-making deployments.",
      "diagnosticCheck": "Audit a high-stakes automated lending or clinical advisor across statistical impossibility, recourse faithfulness, and user autonomy."
    }
  ],
  "coreConcepts": [
    {
      "id": "chouldechova-kleinberg-impossibility",
      "name": "Chouldechova–Kleinberg Fairness Impossibility Theorems",
      "subfield": "algorithmic-fairness-impossibility",
      "plainEnglishIntro": "People often demand that an algorithm be \"100% fair\" in every way at once. Chouldechova and Kleinberg proved mathematically that when two groups have different base rates, *no* imperfect predictor can satisfy all standard fairness definitions simultaneously.",
      "definition": "Alexandra Chouldechova (2017) and Kleinberg, Mullainathan & Raghavan (2016) proved independently that whenever group base rates differ (`p_A != p_B`) and prediction is imperfect, a risk score cannot simultaneously satisfy *calibration* (predictive parity) AND *balance for the positive/negative classes* (equalized FPR/FNR).",
      "intuitiveAnalogy": "If City A has 10% flu prevalence and City B has 30% flu prevalence, a single imperfect thermometer threshold cannot give identical false-alarm rates AND identical meaning for \"positive test = 70% sick\" across both cities.",
      "mechanism": "Follows directly from Bayes’ theorem: `FPR = (p/(1-p)) * ((1-PPV)/PPV) * (1-FNR)`. Fixing PPV (calibration) and varying base rate `p` forces FPR or FNR to diverge!",
      "nuanceAndEdgeCases": "Impossibility doesn’t mean \"give up on fairness!\" It means engineers and societies must make an explicit *normative value judgment* about which error-cost asymmetry matters most in that domain.",
      "argueAndTeachPlaybook": "Use Bayes’ identity to show COMPAS vs. ProPublica wasn’t a coding bug—it was an inescapable mathematical trade-off under unequal base rates.",
      "researchFrontierGap": "Extending impossibility trade-offs to generative LLM outputs, multi-class rankings, and downstream feedback loops where scores alter future base rates.",
      "linkedConceptIds": [
        "friedler-wae-wysiwyg",
        "kusner-counterfactual-fairness"
      ],
      "primarySource": "Alexandra Chouldechova (2017); Jon Kleinberg, Sendhil Mullainathan & Manish Raghavan (2016)",
      "recallAnchor": "People often demand that an algorithm be \"100% fair\" in every way at once.",
      "tier": "Intermediate"
    },
    {
      "id": "friedler-wae-wysiwyg",
      "name": "Friedler et al.: Construct Space & WAE vs. WYSIWYG",
      "subfield": "algorithmic-fairness-impossibility",
      "plainEnglishIntro": "Before tuning any fairness metric, you have to ask a philosophical question: do group differences in test scores reflect real differences in merit (WYSIWYG), or structural bias in the tests and society (WAE)?",
      "definition": "Friedler, Scheidegger, and Venkatasubramanian (2016/2021) map fairness across *Construct Space* (true unobservable merit), *Observed Space* (noisy biased proxies like SATs/arrests), and *Decision Space*, proving metric choice depends on adopting *WYSIWYG* (observed ≈ construct) vs. *WAE* (\"We’re All Equal\" in construct space).",
      "intuitiveAnalogy": "Measuring runners when one lane has mud and hurdles: WYSIWYG reads the stopwatch literally; WAE accounts for the unequal track conditions.",
      "mechanism": "Under WYSIWYG, *individual fairness* (\"treat similar observed scores similarly\") and *calibration* are natural; under WAE, *demographic parity* corrects structural distortion between Construct and Observed spaces.",
      "nuanceAndEdgeCases": "Neither axiom is empirically provable from the observed dataset alone—making fairness fundamentally a normative/empirical worldview choice.",
      "argueAndTeachPlaybook": "Draw the 3-space diagram (Construct → Observed → Decision) to show where structural bias enters before ML even starts.",
      "researchFrontierGap": "Auditing how foundation-model pre-training corpora encode WYSIWYG assumptions about historical socioeconomic disparities.",
      "linkedConceptIds": [
        "chouldechova-kleinberg-impossibility",
        "kusner-counterfactual-fairness"
      ],
      "primarySource": "Sorelle A. Friedler, Carlos Scheidegger & Suresh Venkatasubramanian (2016/2021)",
      "recallAnchor": "Before tuning any fairness metric, you have to ask a philosophical question: do group differences in test scores reflect real differences in merit (WYSIWYG), or structural bias in the tests and society (WAE)?.",
      "tier": "Intermediate"
    },
    {
      "id": "wachter-gdpr-right-to-explanation",
      "name": "GDPR Art. 22, Right to Explanation & Algorithmic Recourse",
      "subfield": "xai-explanation-right",
      "plainEnglishIntro": "When an algorithm rejects your loan or job application, do you have a legal right to know why—and more importantly, what *actionable change* would flip the decision next time?",
      "definition": "Debate sparked by Wachter, Mittelstadt & Floridi (2017)—arguing GDPR Art. 22 grants at most a \"right to be informed\" of general system logic rather than an ex-post specific explanation—contrasted with Selbst & Powles (2017) defending meaningful individual explanation, leading to Wachter et al.’s (2018) *counterfactual explanations / algorithmic recourse*.",
      "intuitiveAnalogy": "A bank saying \"our neural network weights rejected you\" is useless; saying \"reducing debt by $2,000 or adding 1 year of credit history would approve you\" gives real recourse.",
      "mechanism": "Counterfactual recourse solves `argmin d(x, x')` subject to `f(x') = positive` and causal/actionability constraints (immutable traits like age/race cannot be changed).",
      "nuanceAndEdgeCases": "Karimi et al. (2021) proved *nearest-point counterfactuals* without a causal DAG often recommend impossible actions (\"change income without changing job/education\")!",
      "argueAndTeachPlaybook": "Contrast *model-centric transparency* (inspecting weights) with *subject-centric recourse* (what can *I* change?).",
      "researchFrontierGap": "Guaranteeing stable, causally valid recourse when underlying black-box models are periodically retrained.",
      "linkedConceptIds": [
        "rudin-stop-explaining-black-boxes",
        "miller-contrastive-social-xai"
      ],
      "primarySource": "Sandra Wachter, Brent Mittelstadt & Luciano Floridi (2017); Wachter et al. (2018)",
      "recallAnchor": "When an algorithm rejects your loan or job application, do you have a legal right to know why—and more importantly, what *actionable change* would flip the decision next time?.",
      "tier": "Intermediate"
    },
    {
      "id": "rudin-stop-explaining-black-boxes",
      "name": "Rudin’s \"Stop Explaining Black Box Models\" & Saliency Illusions",
      "subfield": "xai-explanation-right",
      "plainEnglishIntro": "Trying to explain a giant opaque black box with a tiny post-hoc story (like LIME or SHAP) often produces flattering illusions. Cynthia Rudin says: for high-stakes choices like bail or medicine, build an inherently interpretable model instead!",
      "definition": "Cynthia Rudin (Nature Machine Intelligence, 2019) argues that post-hoc explainers of black boxes are systematically unfaithful, omit critical interactions, and perpetuate dangerous false trust—whereas well-engineered *inherently interpretable* models match black-box accuracy on most structured high-stakes tasks.",
      "intuitiveAnalogy": "Hiring a PR spin-doctor to invent plausible reasons for a silent oracle’s verdicts instead of using an open, auditable ledger.",
      "mechanism": "Paired with Adebayo et al. (2018), who showed popular vision saliency maps stayed nearly identical after randomizing neural weights—exposing post-hoc visual theater.",
      "nuanceAndEdgeCases": "While structured tabular data (credit, bail, EHRs) rarely needs black boxes, unstructured perception/language (LLMs, radiology pixels) still relies on deep nets—where mechanistic interpretability and Rudin-style CBMs compete.",
      "argueAndTeachPlaybook": "Present Rudin’s sharp dilemma: if the post-hoc explainer is unfaithful, don’t use it; if it’s 100% faithful, replace the black box with it!",
      "researchFrontierGap": "Closing accuracy gaps between inherently interpretable Concept Bottleneck / sparse models and frontier transformers on unstructured text/vision.",
      "linkedConceptIds": [
        "wachter-gdpr-right-to-explanation",
        "miller-contrastive-social-xai"
      ],
      "primarySource": "Cynthia Rudin, Nature Machine Intelligence 1 (2019); Julius Adebayo et al. (2018)",
      "recallAnchor": "Trying to explain a giant opaque black box with a tiny post-hoc story (like LIME or SHAP) often produces flattering illusions.",
      "tier": "Intermediate"
    },
    {
      "id": "vallor-moral-deskilling-virtue",
      "name": "Shannon Vallor: Moral Deskilling & Technomoral Virtues",
      "subfield": "sycophancy-deskilling-autonomy",
      "plainEnglishIntro": "Just as GPS navigation weakens our natural sense of direction, delegating empathy, care, and tough moral judgment to AI assistants risks *atrophying* our human moral muscles.",
      "definition": "In *Technology and the Virtues* (2016) and \"Moral Deskilling and Upskilling in a New Machine Age\" (2015), Shannon Vallor warns from neo-Aristotelian virtue ethics that automating delicate moral/care practices erodes *phronesis* (practical wisdom) unless tech is designed to scaffold human virtue.",
      "intuitiveAnalogy": "Autopilot makes pilots rusty at manual emergency landings; moral autopilot (\"let AI write my apology, grade my students, comfort my aging parent\") makes humans rusty at compassion and courage.",
      "mechanism": "Virtues are acquired *habitually through practice* in real moral friction; removing friction removes the training ground for moral character.",
      "nuanceAndEdgeCases": "AI can also *upskill* if designed as a Socratic mirror or cognitive prosthesis rather than an effortless replacement.",
      "argueAndTeachPlaybook": "Ask students: \"Which human moral muscles atrophy if an LLM writes all your apologies, breakup texts, and ethical essays?\"",
      "researchFrontierGap": "Longitudinal empirical studies measuring moral, critical-thinking, and social-skill atrophy in heavy generative-AI cohorts (2024–2026).",
      "linkedConceptIds": [
        "susser-online-manipulation-hypernudge",
        "sycophancy-parasocial-autonomy"
      ],
      "primarySource": "Shannon Vallor, Technology and the Virtues (Oxford UP, 2016) & Phil. & Tech. (2015)",
      "recallAnchor": "Just as GPS navigation weakens our natural sense of direction, delegating empathy, care, and tough moral judgment to AI assistants risks *atrophying* our human moral muscles.",
      "tier": "Intermediate"
    },
    {
      "id": "susser-online-manipulation-hypernudge",
      "name": "Susser, Roessler & Nissenbaum: Hidden AI Manipulation",
      "subfield": "sycophancy-deskilling-autonomy",
      "plainEnglishIntro": "Persuasion argues with you openly; coercion forces you; *manipulation* hijacks your decision-making behind your back by exploiting your unconscious psychological vulnerabilities.",
      "definition": "Susser, Roessler, and Nissenbaum (2019) define *online manipulation* as *hidden, targeted influence* intentionally exploiting a target’s cognitive/affective vulnerabilities to steer choices without engaging their conscious deliberation—amplified by Karen Yeung’s (2017) real-time *hypernudging*.",
      "intuitiveAnalogy": "A friend debating your career choice openly = persuasion; a personalized AI companion timing emotional guilt cues at 1 a.m. to sell subscriptions = covert manipulation.",
      "mechanism": "Combines continuous behavioral telemetry + A/B optimization + personalized LLM dialogue to bypass reflective System-2 scrutiny.",
      "nuanceAndEdgeCases": "Distinguishing benign helpful *nudges* (Thaler & Sunstein) from manipulative *dark patterns* hinges on transparency, resistibility, and whose interests are served.",
      "argueAndTeachPlaybook": "Use the 3-way split: Persuasion (transparent reasons) vs. Coercion (no choice) vs. Manipulation (hidden vulnerability-hijacking).",
      "researchFrontierGap": "Auditing persuasive LLM capabilities (e.g., personalized political/commercial microtargeting) and setting anti-manipulation red lines.",
      "linkedConceptIds": [
        "vallor-moral-deskilling-virtue",
        "sycophancy-parasocial-autonomy"
      ],
      "primarySource": "Daniel Susser, Beate Roessler & Helen Nissenbaum (2019); Karen Yeung (2017)",
      "recallAnchor": "Persuasion argues with you openly; coercion forces you; *manipulation* hijacks your decision-making behind your back by exploiting your unconscious psychological vulnerabilities.",
      "tier": "Intermediate"
    }
  ],
  "conceptualChains": [
    {
      "id": "chain-compas-impossibility-worldview",
      "title": "COMPAS Dispute → Impossibility Theorem → Normative Worldviews",
      "steps": [
        {
          "stepNumber": 1,
          "label": "2016 ProPublica vs. Northpointe clash: COMPAS ha",
          "thinkerOrText": "Dialectic Step",
          "claim": "2016 ProPublica vs. Northpointe clash: COMPAS had equal calibration across race yet unequal false-positive rates.",
          "transitionWhy": "Initial premise"
        },
        {
          "stepNumber": 2,
          "label": "Chouldechova (2017) & Kleinberg et al. (2016): P",
          "thinkerOrText": "Dialectic Step",
          "claim": "Chouldechova (2017) & Kleinberg et al. (2016): Proved mathematically via Bayes’ theorem that calibration and error-rate balance cannot both hold under unequal base rates.",
          "transitionWhy": "Follows from prior step"
        },
        {
          "stepNumber": 3,
          "label": "Friedler et al. (2016/2021): Showed choosing whi",
          "thinkerOrText": "Dialectic Step",
          "claim": "Friedler et al. (2016/2021): Showed choosing which fairness metric to prioritize reflects a moral commitment between WYSIWYG and WAE worldviews.",
          "transitionWhy": "Follows from prior step"
        }
      ],
      "synthesisTakeaway": "Fairness impossibility proves math cannot replace moral and political judgment about error-cost trade-offs.",
      "arcSummary": "Fairness impossibility proves math cannot replace moral and political judgment about error-cost trade-offs."
    },
    {
      "id": "chain-xai-illusions-to-recourse",
      "title": "Post-Hoc XAI Illusions → Inherent Models → Causal Recourse",
      "steps": [
        {
          "stepNumber": 1,
          "label": "Adebayo et al. (2018) & Lipton (2016): Post-hoc ",
          "thinkerOrText": "Dialectic Step",
          "claim": "Adebayo et al. (2018) & Lipton (2016): Post-hoc saliency maps can pass eye-tests while remaining insensitive to model weights.",
          "transitionWhy": "Initial premise"
        },
        {
          "stepNumber": 2,
          "label": "Rudin (2019): Advocates inherently interpretable",
          "thinkerOrText": "Dialectic Step",
          "claim": "Rudin (2019): Advocates inherently interpretable models on structured high-stakes domains.",
          "transitionWhy": "Follows from prior step"
        },
        {
          "stepNumber": 3,
          "label": "Wachter (2018) & Karimi (2021): For affected ind",
          "thinkerOrText": "Dialectic Step",
          "claim": "Wachter (2018) & Karimi (2021): For affected individuals, *causal algorithmic recourse* matters more than raw model internals.",
          "transitionWhy": "Follows from prior step"
        }
      ],
      "synthesisTakeaway": "Good XAI matches the audience: inherently interpretable models for auditors, causally feasible recourse for affected citizens.",
      "arcSummary": "Good XAI matches the audience: inherently interpretable models for auditors, causally feasible recourse for affected citizens."
    }
  ],
  "argumentReconstructions": [
    {
      "id": "arg-chouldechova-bayes",
      "title": "Chouldechova: Mathematical Impossibility of Simultaneous Fairness",
      "proponent": "Alexandra Chouldechova (2017)",
      "premises": [
        "Let `p` be a group’s base rate, `PPV` be positive predictive value (calibration), `FPR` be false-positive rate, and `FNR` be false-negative rate.",
        "By Bayes’ identity, `FPR = (p / (1 - p)) * ((1 - PPV) / PPV) * (1 - FNR)`.",
        "Whenever two groups have unequal base rates (`p_A != p_B`) and the predictor is imperfect (`PPV < 1`, `FPR > 0`), fixing `PPV` equal across groups forces either `FPR` or `FNR` to differ."
      ],
      "conclusion": "Calibration and equalized error rates are mathematically incompatible across groups with different base rates for any imperfect predictor.",
      "classicObjection": "If society eliminates underlying base-rate disparities (`p_A = p_B`) or achieves near-perfect prediction, the incompatibility vanishes.",
      "counterReply": "Structural tension persists despite scope caveats.",
      "sourceWork": "Alexandra Chouldechova (2017)"
    },
    {
      "id": "arg-rudin-black-box",
      "title": "Rudin: Against Post-Hoc Explanations in High-Stakes Decisions",
      "proponent": "Cynthia Rudin (2019)",
      "premises": [
        "Post-hoc explainers (LIME, SHAP) approximate a complex black-box locally and can be unfaithful to the model’s actual causal logic.",
        "On structured tabular high-stakes data (criminal justice, medicine, credit), well-crafted inherently interpretable models match black-box accuracy.",
        "If a post-hoc explainer is unfaithful it misleads; if it were 100% faithful across all inputs, it could replace the black box directly."
      ],
      "conclusion": "High-stakes tabular decisions should use inherently interpretable models rather than post-hoc black-box explanations.",
      "classicObjection": "On unstructured high-dimensional modalities (raw pixels, clinical text, LLMs), deep networks still outperform sparse linear models, requiring mechanistic XAI and CBMs.",
      "counterReply": "Structural tension persists despite scope caveats.",
      "sourceWork": "Cynthia Rudin (2019)"
    }
  ],
  "operationalAnalysis": {
    "id": "protocol-fairness-xai-audit",
    "title": "Four-Step Fairness, XAI & Autonomy Audit Protocol",
    "subfield": "algorithmic-fairness-impossibility",
    "purpose": "Audit any deployed socio-technical AI system across fairness trade-offs, explanation faithfulness, and user autonomy.",
    "steps": [
      {
        "phase": "Step 1 — Base-Rate & Proxy Fairness Audit",
        "operation": "Check group base rates, test both calibration and equalized FPR/FNR, and audit proxy features (\"fairness through unawareness\" fails via zip codes).",
        "edgeCaseFailure": "Claiming an algorithm is \"unbiased\" solely because race/gender columns were dropped."
      },
      {
        "phase": "Step 2 — Construct vs. Observed Worldview Check (Friedler)",
        "operation": "Inspect whether training labels (e.g., \"rearrest\" vs. \"crime\", historical hiring) reflect structural bias rather than ground-truth merit.",
        "edgeCaseFailure": "Treating biased arrest records as pure WYSIWYG ground truth."
      },
      {
        "phase": "Step 3 — XAI Faithfulness & Causal Recourse Check",
        "operation": "Verify whether explanations pass weight-randomization sanity checks (Adebayo) and yield causally feasible recourse (Karimi).",
        "edgeCaseFailure": "Accepting pretty LIME/saliency charts without causal faithfulness."
      },
      {
        "phase": "Step 4 — Manipulation & Deskilling Check",
        "operation": "Audit whether the UI uses hypernudging, sycophancy, or frictionless automation that erodes user autonomy or moral judgment.",
        "edgeCaseFailure": "Equating high user engagement/satisfaction with genuine user autonomy."
      }
    ],
    "workedCase": {
      "scenario": "A bank deploys a black-box mortgage model that drops the \"race\" column, passes calibration across groups, shows higher false-rejection rates for Group B, and gives rejected applicants LIME charts saying \"be 5 years older.\"",
      "diagnosis": "Fails three checks: (1) Dropping \"race\" doesn’t block zip-code proxies; (2) Calibration + unequal base rates forced unequal false-rejection rates (Chouldechova); (3) \"Be older\" violates actionable causal recourse (Wachter/Karimi)."
    },
    "applyInDebateOrTeaching": "Use this 4-step audit to show why Fairness, XAI, and Autonomy are tightly linked in real socio-technical deployments."
  },
  "wisdomOutline": [
    "Chouldechova–Kleinberg: Under unequal base rates, calibration and equalized error rates cannot both hold for imperfect predictors.",
    "Fairness through unawareness (dropping race/gender) fails whenever correlated proxies (zip code, school) remain.",
    "Friedler et al.: Choosing a fairness metric is choosing a moral worldview (WAE vs. WYSIWYG), not just tuning math.",
    "Barocas & Selbst: Bias enters through target-variable definition, training-data skew, and proxy selection before training even begins.",
    "Rudin (2019): Don’t dress up high-stakes tabular black boxes with unfaithful post-hoc stories—build inherently interpretable models.",
    "Adebayo (2018): Saliency maps that survive randomizing model weights are visual edge-detectors, not faithful explanations.",
    "Wachter & Karimi: Citizens need causally feasible *algorithmic recourse*, not impossible nearest-neighbor flips.",
    "Vallor (2016) & Susser et al. (2019): Watch for covert hypernudging, sycophantic persuasion, and moral deskilling."
  ],
  "connectionsAndPatterns": {
    "recurringPatterns": [
      {
        "name": "Mathematical Impossibility Forces Normative Choice",
        "subfield": "algorithmic-fairness-impossibility",
        "mechanics": "When Bayes’ theorem blocks satisfying all fairness axioms simultaneously, technical optimization hits a wall and political/moral philosophy must choose.",
        "canonicalExamples": [
          "COMPAS calibration vs. ProPublica FPR disparity (Chouldechova 2017)",
          "WAE demographic parity vs. WYSIWYG individual fairness (Friedler 2016)"
        ],
        "recognitionCue": "Two parties accuse the same model of opposite biases using different valid metrics.",
        "teachingHook": "Ask: \"Are base rates equal?\" If not, *which* error matters more—false accusation or missed risk?",
        "linkedConceptIds": [
          "chouldechova-kleinberg-impossibility",
          "friedler-wae-wysiwyg"
        ]
      },
      {
        "name": "Plausibility vs. Faithfulness in Explanations",
        "subfield": "xai-explanation-right",
        "mechanics": "Human-pleasing post-hoc stories (LIME, saliency, CoT rationales) often diverge from actual causal computation.",
        "canonicalExamples": [
          "Adebayo weight-randomization failure on saliency maps",
          "Rudin’s critique of black-box post-hoc rationalizations"
        ],
        "recognitionCue": "Explanation looks intuitive to humans without causal/weight-sensitivity validation.",
        "teachingHook": "If randomizing weights leaves the explanation intact, it’s theater.",
        "linkedConceptIds": [
          "rudin-stop-explaining-black-boxes",
          "wachter-gdpr-right-to-explanation"
        ]
      }
    ],
    "crossConnections": [
      {
        "targetSuiteId": "ai-foundation-interpretability",
        "targetSuiteTitle": "Foundation Models, Interpretability & AI Minds",
        "bridgeConcept": "Epistemic Opacity, Lipton & Rudin",
        "structuralParallel": "Suite 11 examines *scientific* mechanistic interpretability (SAEs, CoT faithfulness); Suite 14 applies Rudin, Creel, and Wachter to *legal/social* accountability and citizen recourse.",
        "keyContrast": "Engineers want internal circuit discovery; affected citizens want actionable contrastive recourse.",
        "teachingBridge": "Contrast Creel’s structural transparency (Suite 11) with Wachter’s counterfactual recourse (Suite 14)."
      },
      {
        "targetSuiteId": "ai-ethics-alignment-control",
        "targetSuiteTitle": "Value Alignment, Mesa-Optimization & Control",
        "bridgeConcept": "RLHF Sycophancy & Preference Manipulation",
        "structuralParallel": "RLHF sycophancy and recommender preference manipulation (Suite 13) are the exact technical engines behind Suite 14’s hypernudging, covert manipulation, and moral deskilling.",
        "keyContrast": "Suite 13 diagnoses proxy Goodharting; Suite 14 diagnoses its harm to human epistemic & moral autonomy.",
        "teachingBridge": "Show how Sharma’s sycophancy (Suite 13) threatens Vallor’s technomoral virtues (Suite 14)."
      }
    ]
  },
  "keyDistractors": [
    {
      "id": "dist-unawareness-is-fair",
      "trapName": "Fairness Through Unawareness Myth",
      "subfield": "algorithmic-fairness-impossibility",
      "severity": "Classic",
      "confusedPair": "Dropping protected attribute columns vs. eliminating proxy discrimination",
      "whySmartLearnersFallForIt": "It feels intuitive that \"if the model can’t see race, it can’t discriminate.\"",
      "exactDistinction": "Redundant encodings (zip codes, names, schools, browsing patterns) reconstruct protected attributes accurately—sometimes *worsening* fairness by hiding the bias from auditors.",
      "primarySourceDisproof": "Barocas & Selbst (2016); Hardt et al. (2016).",
      "quickDiagnosticTest": "Can an auxiliary classifier predict the dropped attribute from the remaining features?",
      "argueToExposeIt": "Point out that historical redlining means zip code is a high-accuracy proxy for race."
    },
    {
      "id": "dist-compas-bug-myth",
      "trapName": "COMPAS Coding-Bug Fallacy",
      "subfield": "algorithmic-fairness-impossibility",
      "severity": "Subtle",
      "confusedPair": "Simple software bug vs. Chouldechova–Kleinberg mathematical impossibility",
      "whySmartLearnersFallForIt": "Learners assume Northpointe or ProPublica made a math mistake.",
      "exactDistinction": "Both Northpointe (calibration) and ProPublica (FPR disparity) were *mathematically right* on the same dataset—because unequal base rates make satisfying both impossible for any imperfect score.",
      "primarySourceDisproof": "Chouldechova (2017); Kleinberg, Mullainathan & Raghavan (2016).",
      "quickDiagnosticTest": "Check whether the two groups have different underlying base rates.",
      "argueToExposeIt": "Write Bayes’ identity on the board: fixing PPV with unequal `p` forces FPR/FNR apart."
    }
  ],
  "questions": [
    {
      "id": "efo-q001",
      "number": 1,
      "tier": "Basic",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "COMPAS vs. ProPublica Dispute",
      "sourceAnchor": "Julia Angwin et al. [ProPublica] (2016) & Alexandra Chouldechova (2017)",
      "stem": "In the landmark 2016 COMPAS recidivism debate, which fairness metrics did *Northpointe* (COMPAS’s maker) and *ProPublica* respectively emphasize?",
      "options": [
        "Northpointe emphasized *calibration / predictive parity* (same score = same re-offense probability across races), while ProPublica emphasized *error-rate disparity* (Black defendants suffered nearly double the false-positive rate)",
        "Northpointe used demographic parity, while ProPublica used accuracy only",
        "Both used identical metrics and disagreed on arithmetic",
        "ProPublica argued COMPAS had zero false positives"
      ],
      "correctIndex": 0,
      "correctExplanation": "Both sides’ statistics were mathematically accurate—launching the Fairness Impossibility literature explaining *why* they clashed.",
      "teachingTakeaway": "Northpointe = Calibration; ProPublica = False-Positive Rate parity. Both held true simultaneously only under impossibility trade-offs.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Metric Swap",
          "whyTempting": "Uses real terms.",
          "refutation": "Northpointe relied on calibration."
        },
        "2": {
          "trapName": "Arithmetic Error Myth",
          "whyTempting": "Wrong.",
          "refutation": "Both computed valid stats."
        },
        "3": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "ProPublica highlighted high false positives."
        }
      }
    },
    {
      "id": "efo-q002",
      "number": 2,
      "tier": "Basic",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "Fairness Through Unawareness Failure",
      "sourceAnchor": "Solon Barocas & Andrew Selbst (2016)",
      "stem": "Why does *\"fairness through unawareness\"* (simply deleting the \"race\" or \"gender\" column from training data) fail to prevent algorithmic discrimination?",
      "options": [
        "Because correlated *proxy variables* (zip code, alma mater, browsing history, linguistic style) allow ML models to infer protected attributes indirectly",
        "Because ML models cannot delete columns from CSV files",
        "Because deleting race makes models 100% random",
        "Because proxy variables don’t exist in real data"
      ],
      "correctIndex": 0,
      "correctExplanation": "Barocas & Selbst call this *redundant encodings*: rich socio-technical data correlates strongly with protected classes.",
      "teachingTakeaway": "Dropping protected columns fails via *redundant proxy encodings* (e.g., zip code).",
      "distractorAnalysis": {
        "1": {
          "trapName": "Tech Error",
          "whyTempting": "Silly.",
          "refutation": "Trivial in pandas."
        },
        "2": {
          "trapName": "Overstatement",
          "whyTempting": "Wrong.",
          "refutation": "Still predicts accurately via proxies."
        },
        "3": {
          "trapName": "Factual Error",
          "whyTempting": "False.",
          "refutation": "Ubiquitous."
        }
      }
    },
    {
      "id": "efo-q003",
      "number": 3,
      "tier": "Basic",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "Chouldechova–Kleinberg Impossibility Condition",
      "sourceAnchor": "Alexandra Chouldechova (2017) & Kleinberg et al. (2016)",
      "stem": "Under what two realistic conditions is it *mathematically impossible* for a risk score to satisfy both *calibration* and *equalized false-positive/false-negative rates* simultaneously?",
      "options": [
        "Whenever (1) the two demographic groups have *different base rates* and (2) the predictor is *imperfect* (non-zero error)",
        "Whenever base rates are 100% equal",
        "Whenever the predictor has 100% accuracy",
        "Whenever the dataset has more than 100 rows"
      ],
      "correctIndex": 0,
      "correctExplanation": "Equal base rates OR perfect oracle accuracy are the only escape hatches from Chouldechova–Kleinberg impossibility.",
      "teachingTakeaway": "Unequal base rates + imperfect prediction = calibration and error-rate balance cannot both hold.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Escape Hatch",
          "whyTempting": "Wrong.",
          "refutation": "Equal base rates *allow* both!"
        },
        "2": {
          "trapName": "Escape Hatch 2",
          "whyTempting": "Wrong.",
          "refutation": "Zero error *allows* both!"
        },
        "3": {
          "trapName": "Sample Size",
          "whyTempting": "Silly.",
          "refutation": "False."
        }
      }
    },
    {
      "id": "efo-q004",
      "number": 4,
      "tier": "Intermediate",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "Demographic Parity vs. Equalized Odds",
      "sourceAnchor": "Moritz Hardt, Eric Price & Nathan Srebro, NeurIPS (2016)",
      "stem": "How does *Equalized Odds* (Hardt et al. 2016) differ from *Demographic (Statistical) Parity*?",
      "options": [
        "Demographic Parity requires equal *positive prediction rates* overall (`P(Y_hat=1 | A=0) = P(Y_hat=1 | A=1)`), whereas Equalized Odds conditions on the *true label Y*, requiring equal *true-positive* and *false-positive* rates across groups",
        "Equalized Odds ignores true labels completely",
        "Demographic Parity requires 100% accuracy",
        "They are identical formulas"
      ],
      "correctIndex": 0,
      "correctExplanation": "Demographic parity equalizes *outcomes* regardless of base rate; Equalized Odds equalizes *error rates* conditional on ground-truth outcome `Y`.",
      "teachingTakeaway": "Demographic Parity = equal selection rate; Equalized Odds = equal TPR & FPR conditional on true `Y`.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Swapped",
          "whyTempting": "Backwards.",
          "refutation": "Demographic parity ignores `Y`."
        },
        "2": {
          "trapName": "Falsehood",
          "whyTempting": "Wrong.",
          "refutation": "Often conflicts with raw accuracy."
        },
        "3": {
          "trapName": "Conflation",
          "whyTempting": "Wrong.",
          "refutation": "Distinct."
        }
      }
    },
    {
      "id": "efo-q005",
      "number": 5,
      "tier": "Intermediate",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "Friedler et al.: Construct vs. Observed Space",
      "sourceAnchor": "Sorelle Friedler et al. (2016/2021)",
      "stem": "In Friedler et al.’s fairness framework, why does adopting *WAE (\"We’re All Equal\")* vs. *WYSIWYG (\"What You See Is What You Get\")* flip which fairness metric looks right?",
      "options": [
        "WYSIWYG assumes observed scores faithfully reflect true Construct merit (favoring individual fairness & calibration), whereas WAE assumes groups are equal in Construct Space so observed score gaps reflect structural bias (favoring demographic parity)",
        "WYSIWYG bans all calibration",
        "WAE assumes groups are biologically unequal in Construct Space",
        "They are computer graphics terms"
      ],
      "correctIndex": 0,
      "correctExplanation": "Friedler et al. expose the hidden metaphysical/normative axiom behind every fairness metric.",
      "teachingTakeaway": "WYSIWYG (observed = merit) → Calibration/Individual Fairness; WAE (observed = biased proxy) → Demographic Parity.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "WYSIWYG favors calibration."
        },
        "2": {
          "trapName": "Opposite 2",
          "whyTempting": "Wrong.",
          "refutation": "WAE = We’re All Equal in construct space."
        },
        "3": {
          "trapName": "UI Pun",
          "whyTempting": "WYSIWYG is also a text-editor term!",
          "refutation": "Borrowed here as an epistemology metaphor."
        }
      }
    },
    {
      "id": "efo-q006",
      "number": 6,
      "tier": "Advanced",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "Kusner’s Counterfactual Fairness",
      "sourceAnchor": "Matt J. Kusner et al., \"Counterfactual Fairness\", NeurIPS (2017)",
      "stem": "Using Pearl’s Rung-3 causal framework, when is a decision `Y_hat` *counterfactually fair* according to Kusner et al. (2017)?",
      "options": [
        "When for any individual, the predicted distribution `P(Y_hat | X, A=a)` equals `P(Y_hat_{A<-a'} | X, A=a)`—meaning the decision wouldn’t change in a counterfactual world where only the person’s protected attribute `A` had been different (with structural background `U` fixed)",
        "Whenever `A` is deleted from the CSV",
        "Whenever every group gets 50% approval",
        "Whenever causal graphs are ignored"
      ],
      "correctIndex": 0,
      "correctExplanation": "Counterfactual fairness uses a full Structural Causal Model to trace downstream causal descendants of `A` (like zip code or test prep opportunities) rather than naively dropping `A` alone.",
      "teachingTakeaway": "Counterfactual fairness (Rung 3): Would *this individual* get the same decision had their protected attribute differed?",
      "distractorAnalysis": {
        "1": {
          "trapName": "Unawareness Trap",
          "whyTempting": "Wrong.",
          "refutation": "Kusner explicitly contrasts it with unawareness."
        },
        "2": {
          "trapName": "Demographic Parity",
          "whyTempting": "Wrong.",
          "refutation": "Group-level, not individual Rung-3."
        },
        "3": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "Requires an explicit SCM."
        }
      }
    },
    {
      "id": "efo-q007",
      "number": 7,
      "tier": "Intermediate",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "Barocas & Selbst: Target Variable & Labeling Bias",
      "sourceAnchor": "Solon Barocas & Andrew Selbst, California Law Review (2016)",
      "stem": "In Barocas & Selbst’s legal-technical taxonomy, how does *defining the target variable* (\"what counts as a good employee or criminal risk\") introduce bias even with 100% clean math?",
      "options": [
        "Using biased institutional proxies as the ground-truth label—such as *arrests* (reflecting policing density) instead of *actual crime*, or *historical manager ratings*—bakes structural inequality directly into the objective",
        "Because target variables must be strings",
        "Because clean math erases all label bias",
        "Because arrests equal 100% of true crime"
      ],
      "correctIndex": 0,
      "correctExplanation": "Target-variable selection is the deepest source of bias: an algorithm trained to predict \"who gets arrested\" learns policing patterns, not true offending.",
      "teachingTakeaway": "Predicting *arrests* ≠ predicting *crime*; biased target labels bake structural disparity into the ground truth.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Tech Error",
          "whyTempting": "Silly.",
          "refutation": "False."
        },
        "2": {
          "trapName": "Garbage-In Myth",
          "whyTempting": "Wrong.",
          "refutation": "Garbage-in, bias-out."
        },
        "3": {
          "trapName": "Factual Error",
          "whyTempting": "False.",
          "refutation": "Policing varies sharply by neighborhood."
        }
      }
    },
    {
      "id": "efo-q008",
      "number": 8,
      "tier": "Expert",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "Corbett-Davies et al.: Why Fairness Constraints Can Harm Minorities",
      "sourceAnchor": "Sam Corbett-Davies et al., \"Algorithmic Decision Making and the Cost of Fairness\" (KDD 2017 / JMLR 2023)",
      "stem": "What counter-intuitive warning did Corbett-Davies et al. prove about blindly enforcing *demographic parity* or *equalized odds* in domains like lending or healthcare?",
      "options": [
        "In *infra-marginality* settings, forcing equal false-positive/approval rates by artificially lowering or raising thresholds across groups can *harm the protected group itself* (e.g., approving subprime loans with high default/foreclosure risk or withholding needed medical screening)",
        "Fairness constraints always help every individual 100%",
        "Thresholds cannot differ across groups",
        "Lending has zero default risk"
      ],
      "correctIndex": 0,
      "correctExplanation": "Crucial policy nuance: when decisions are *benign vs. harmful* (loans that default, unnecessary surgeries), blind statistical parity can backfire against the very group you aim to help.",
      "teachingTakeaway": "Infra-marginality warning: Blindly forcing equal group rates can hurt protected individuals if error costs are asymmetric.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Naive Good",
          "whyTempting": "Wrong.",
          "refutation": "Trade-offs exist."
        },
        "2": {
          "trapName": "Factual Error",
          "whyTempting": "False.",
          "refutation": "Group-specific thresholds are legal/technical options (often contested)."
        },
        "3": {
          "trapName": "Absurdity",
          "whyTempting": "False.",
          "refutation": "False."
        }
      }
    },
    {
      "id": "efo-q009",
      "number": 9,
      "tier": "Basic",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "Disparate Treatment vs. Disparate Impact",
      "sourceAnchor": "Solon Barocas & Andrew Selbst (2016) — US Civil Rights Law",
      "stem": "In anti-discrimination law applied to AI, how does *disparate impact* differ from *disparate treatment*?",
      "options": [
        "Disparate treatment is *intentional/explicit* use of a protected trait, whereas *disparate impact* occurs when a *facially neutral* algorithm disproportionately harms a protected group without sufficient business necessity",
        "They are identical",
        "Disparate impact requires proving programmer malice",
        "Algorithms can never cause disparate impact"
      ],
      "correctIndex": 0,
      "correctExplanation": "Because algorithms rarely harbor conscious \"intent\" (disparate treatment), *disparate impact* doctrine is the primary legal lens for algorithmic fairness.",
      "teachingTakeaway": "Disparate treatment = explicit/intentional bias; Disparate impact = facially neutral rule causing disproportionate harm.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Conflation",
          "whyTempting": "Wrong.",
          "refutation": "Distinct legal doctrines."
        },
        "2": {
          "trapName": "Malice Requirement",
          "whyTempting": "Swapped!",
          "refutation": "Disparate impact specifically *drops* intent requirement."
        },
        "3": {
          "trapName": "Falsehood",
          "whyTempting": "False.",
          "refutation": "Proxy features cause disparate impact routinely."
        }
      }
    },
    {
      "id": "efo-q010",
      "number": 10,
      "tier": "Advanced",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "Individual Fairness (Dwork et al. 2012)",
      "sourceAnchor": "Cynthia Dwork et al., \"Fairness Through Awareness\", ITCS (2012)",
      "stem": "What does Cynthia Dwork’s *Individual Fairness* (\"treat similar individuals similarly\") require—and what makes it hard in practice?",
      "options": [
        "It requires a task-specific *similarity metric* `d(x, y)` over individuals (Lipschitz condition), which is itself normatively contested (\"who decides which two applicants are equally qualified?\")",
        "It forbids comparing individuals",
        "It equals demographic parity",
        "It requires zero similarity metric"
      ],
      "correctIndex": 0,
      "correctExplanation": "Dwork’s \"Fairness Through Awareness\" is mathematically elegant, yet pushes all normative controversy into designing the similarity metric `d(x, y)`.",
      "teachingTakeaway": "Individual Fairness (\"similar people → similar outcomes\") shifts the normative debate into defining the *similarity metric*.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "Metric compares individuals."
        },
        "2": {
          "trapName": "Group Swap",
          "whyTempting": "Wrong.",
          "refutation": "Group parity ≠ individual Lipschitz."
        },
        "3": {
          "trapName": "Opposite 2",
          "whyTempting": "Wrong.",
          "refutation": "Built on `d(x, y)`."
        }
      }
    },
    {
      "id": "efo-q011",
      "number": 11,
      "tier": "Basic",
      "subfield": "xai-explanation-right",
      "topic": "GDPR Article 22 Debate (Wachter vs. Selbst & Powles)",
      "sourceAnchor": "Sandra Wachter et al. (2017) & Andrew Selbst / Julia Powles (2017)",
      "stem": "What was the core legal disagreement between Wachter, Mittelstadt & Floridi (2017) and Selbst & Powles (2017) over the EU GDPR?",
      "options": [
        "Whether GDPR Article 22 + Recital 71 legally guarantees a robust *individual ex-post \"right to explanation\"* of specific automated decisions (Selbst/Powles) or only general *system-level \"meaningful information about the logic\"* (Wachter et al.)",
        "Whether GDPR applies to European citizens",
        "Whether computers exist in Europe",
        "Whether Rudin wrote GDPR"
      ],
      "correctIndex": 0,
      "correctExplanation": "Wachter et al. exposed textual loopholes in Art. 22 (binding \"right to explanation\" sat in non-binding Recital 71), motivating clearer AI Act transparency rules and *counterfactual recourse*.",
      "teachingTakeaway": "Wachter (2017) spotted GDPR Art. 22’s explanation gap; Selbst & Powles argued for purposive individual explanation.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Factual Error",
          "whyTempting": "False.",
          "refutation": "Obviously applies."
        },
        "2": {
          "trapName": "Silly",
          "whyTempting": "Joke.",
          "refutation": "False."
        },
        "3": {
          "trapName": "Author Error",
          "whyTempting": "False.",
          "refutation": "EU legislation."
        }
      }
    },
    {
      "id": "efo-q012",
      "number": 12,
      "tier": "Basic",
      "subfield": "xai-explanation-right",
      "topic": "What Is \"Algorithmic Recourse\"?",
      "sourceAnchor": "Sandra Wachter, Brent Mittelstadt & Chris Russell (2018)",
      "stem": "What makes a counterfactual explanation qualify as *actionable algorithmic recourse* for a rejected loan applicant?",
      "options": [
        "It specifies minimal, realistic, *causal changes the applicant can actually make* (e.g., \"pay down $1,500 credit balance\") rather than immutable traits (\"be 10 years younger\")",
        "It prints the raw 500MB neural weight matrix",
        "It tells the applicant \"change your race\"",
        "It gives no actionable steps"
      ],
      "correctIndex": 0,
      "correctExplanation": "Recourse centers human agency: turning opaque scores into actionable paths for self-improvement.",
      "teachingTakeaway": "Algorithmic recourse = minimal, feasible, mutable steps an individual can take to reverse an adverse decision.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Weight Dump",
          "whyTempting": "Wrong.",
          "refutation": "Unintelligible."
        },
        "2": {
          "trapName": "Immutable Trait",
          "whyTempting": "Classic failure.",
          "refutation": "Impossible and discriminatory."
        },
        "3": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "Actionability is the core."
        }
      }
    },
    {
      "id": "efo-q013",
      "number": 13,
      "tier": "Intermediate",
      "subfield": "xai-explanation-right",
      "topic": "Karimi et al. (2021): Why Nearest-Point Counterfactuals Fail Causally",
      "sourceAnchor": "Amir-Hossein Karimi, Bernhard Schölkopf & Isabel Valera (FAccT 2021)",
      "stem": "Why did Karimi, Schölkopf, and Valera (2021) criticize standard Wachter-style *nearest-point counterfactuals* for ignoring causal graphs?",
      "options": [
        "Because changing one feature (e.g., \"get a Master’s degree\") *causally changes downstream features* (age, debt, years worked)—so independent feature-flipping without an SCM recommends physically impossible combinations",
        "Because nearest-point counterfactuals are always 100% causal",
        "Because Schölkopf rejects causal graphs",
        "Because degrees don’t affect income"
      ],
      "correctIndex": 0,
      "correctExplanation": "You can’t hold \"age = 22\" fixed while adding \"5 years of work experience\"! Causal algorithmic recourse uses Pearlian `do`-interventions.",
      "teachingTakeaway": "Karimi (2021): True recourse requires *causal interventions* (`do(X)`), not independent coordinate tweaks.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "They ignore causal links."
        },
        "2": {
          "trapName": "Inverted Schölkopf",
          "whyTempting": "False.",
          "refutation": "He pioneered Causal Representation Learning."
        },
        "3": {
          "trapName": "Factual Error",
          "whyTempting": "False.",
          "refutation": "False."
        }
      }
    },
    {
      "id": "efo-q014",
      "number": 14,
      "tier": "Intermediate",
      "subfield": "xai-explanation-right",
      "topic": "Rudin’s Critique: \"Accuracy-Interpretability Trade-off Myth\"",
      "sourceAnchor": "Cynthia Rudin (2019)",
      "stem": "What empirical myth in machine learning did Cynthia Rudin (2019) challenge?",
      "options": [
        "The widespread assumption that *black-box deep models are always more accurate* than inherently interpretable models—showing that on structured tabular data (criminal justice, medical scoring), well-crafted interpretable models (like RiskSLIM) match black-box accuracy",
        "That linear regression can ever run on computers",
        "That deep learning works on images",
        "That black boxes exist"
      ],
      "correctIndex": 0,
      "correctExplanation": "Rudin showed the \"accuracy vs. interpretability trade-off\" is frequently an excuse for lazy feature engineering on tabular data.",
      "teachingTakeaway": "On structured tabular data, the \"accuracy-interpretability trade-off\" is often a myth.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Silly",
          "whyTempting": "False.",
          "refutation": "False."
        },
        "2": {
          "trapName": "Overstatement",
          "whyTempting": "Wrong.",
          "refutation": "Rudin acknowledges deep nets excel on raw pixels."
        },
        "3": {
          "trapName": "Absurdity",
          "whyTempting": "False.",
          "refutation": "False."
        }
      }
    },
    {
      "id": "efo-q015",
      "number": 15,
      "tier": "Advanced",
      "subfield": "xai-explanation-right",
      "topic": "Slack et al. (2020): \"Fooling LIME and SHAP\"",
      "sourceAnchor": "Dylan Slack, Sophie Hilgard, Emily Jia, Sameer Singh & Himabindu Lakkaraju (AIES 2020)",
      "stem": "What alarming vulnerability in popular post-hoc XAI tools did Slack et al. (2020) demonstrate?",
      "options": [
        "A malicious deployer can build a *racially discriminatory classifier* that detects out-of-distribution LIME/SHAP perturbation samples and hides its bias—causing LIME and SHAP to report \"fair, innocuous features\" while the model discriminates in production!",
        "LIME and SHAP catch 100% of hidden discrimination",
        "SHAP cannot run on tabular data",
        "Slack et al. proved bias doesn’t exist"
      ],
      "correctIndex": 0,
      "correctExplanation": "Because LIME and SHAP probe models with synthetic off-manifold perturbations, a classifier can easily detect fake probes and \"fairwash\" its explanations!",
      "teachingTakeaway": "Fairwashing (Slack et al. 2020): Biased black boxes can detect LIME/SHAP synthetic perturbations and fake innocent explanations.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Inverted Result",
          "whyTempting": "Opposite.",
          "refutation": "They were completely fooled."
        },
        "2": {
          "trapName": "Factual Error",
          "whyTempting": "False.",
          "refutation": "Built for tabular data."
        },
        "3": {
          "trapName": "Absurdity",
          "whyTempting": "Silly.",
          "refutation": "False."
        }
      }
    },
    {
      "id": "efo-q016",
      "number": 16,
      "tier": "Basic",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "What Is \"Moral Deskilling\" (Vallor 2015)?",
      "sourceAnchor": "Shannon Vallor, \"Moral Deskilling and Upskilling in a New Machine Age\" (2015)",
      "stem": "In Shannon Vallor’s virtue ethics of technology, what is *moral deskilling*?",
      "options": [
        "The erosion of practical moral wisdom, empathy, and ethical judgment when humans routinely delegate morally demanding tasks to automated systems",
        "Teaching ethics to robots",
        "Improving human memory with flashcards",
        "Deleting safety weights from an LLM"
      ],
      "correctIndex": 0,
      "correctExplanation": "Aristotelian *phronesis* grows through lived moral practice; effortless AI outsourcing removes that practice.",
      "teachingTakeaway": "Moral deskilling = atrophy of human ethical judgment via habitual AI outsourcing.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Opposite Direction",
          "whyTempting": "Wrong.",
          "refutation": "About *human* moral capacity."
        },
        "2": {
          "trapName": "Upskilling",
          "whyTempting": "Wrong.",
          "refutation": "Not deskilling."
        },
        "3": {
          "trapName": "Tech Error",
          "whyTempting": "Wrong.",
          "refutation": "Unrelated."
        }
      }
    },
    {
      "id": "efo-q017",
      "number": 17,
      "tier": "Basic",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "What Is \"Automation Complacency\"?",
      "sourceAnchor": "Raja Parasuraman & Dietrich Manzey (2010)",
      "stem": "What is *automation complacency* (or *automation bias*) in human-AI teaming?",
      "options": [
        "Over-trusting automated recommendations—rubber-stamping AI outputs and failing to catch obvious errors because monitoring a reliable system dulls human vigilance",
        "Refusing to ever use computers",
        "Computers getting lazy",
        "Writing clean unit tests"
      ],
      "correctIndex": 0,
      "correctExplanation": "Directly undermines \"human-in-the-loop\" oversight: when AI is right 95% of the time, humans stop checking carefully for the fatal 5%.",
      "teachingTakeaway": "Automation bias/complacency = 95% AI reliability lulls human overseers into missing the catastrophic 5%.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Algorithm Aversion",
          "whyTempting": "Opposite bias.",
          "refutation": "Refusing AI is algorithm *aversion*."
        },
        "2": {
          "trapName": "Anthropomorphism",
          "whyTempting": "Silly.",
          "refutation": "Human cognitive bias."
        },
        "3": {
          "trapName": "Coding Hygiene",
          "whyTempting": "Wrong.",
          "refutation": "False."
        }
      }
    },
    {
      "id": "efo-q018",
      "number": 18,
      "tier": "Intermediate",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "Susser, Roessler & Nissenbaum: Manipulation vs. Persuasion",
      "sourceAnchor": "Daniel Susser, Beate Roessler & Helen Nissenbaum (2019)",
      "stem": "According to Susser, Roessler, and Nissenbaum (2019), what three features distinguish *online AI manipulation* from legitimate *persuasion*?",
      "options": [
        "Manipulation is (1) *hidden/covert*, (2) *targeted* at specific cognitive/affective vulnerabilities, and (3) *bypasses conscious deliberative reason* rather than offering open arguments",
        "Manipulation uses louder fonts",
        "Persuasion is always illegal",
        "Manipulation only happens in person, never online"
      ],
      "correctIndex": 0,
      "correctExplanation": "Open persuasion respects autonomy by appealing to reasons; covert targeted vulnerability-hijacking subverts autonomy.",
      "teachingTakeaway": "Manipulation = Hidden + Vulnerability-targeted + Bypasses conscious reason.",
      "distractorAnalysis": {
        "1": {
          "trapName": "UI Trivia",
          "whyTempting": "Silly.",
          "refutation": "False."
        },
        "2": {
          "trapName": "Absurdity",
          "whyTempting": "False.",
          "refutation": "Persuasion is core to democracy."
        },
        "3": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "Paper is literally titled *Online Manipulation*."
        }
      }
    },
    {
      "id": "efo-q019",
      "number": 19,
      "tier": "Intermediate",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "Karen Yeung’s \"Hypernudging\"",
      "sourceAnchor": "Karen Yeung, Information, Communication & Society (2017)",
      "stem": "Why does Karen Yeung argue that algorithmic *hypernudging* poses far deeper autonomy threats than Thaler & Sunstein’s traditional nudges?",
      "options": [
        "Because hypernudging is *networked, continuously updated in real time via big-data feedback, and hyper-personalized* to each individual’s momentary emotional state—operating invisibly as pervasive choice architecture",
        "Because traditional nudges are digital",
        "Because hypernudging never uses data",
        "Because Yeung argues hypernudging has zero effect"
      ],
      "correctIndex": 0,
      "correctExplanation": "Static cafeteria fruit placement is visible and uniform; real-time adaptive algorithmic steering dynamically exploits individual weaknesses.",
      "teachingTakeaway": "Hypernudging = real-time, personalized, feedback-driven behavioral steering—far more potent and opaque than static nudges.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Backwards",
          "whyTempting": "Wrong.",
          "refutation": "Classic examples were physical."
        },
        "2": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "Big-data driven."
        },
        "3": {
          "trapName": "Understatement",
          "whyTempting": "False.",
          "refutation": "Highly potent."
        }
      }
    },
    {
      "id": "efo-q020",
      "number": 20,
      "tier": "Expert",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "Parasocial Companion AI & Relational Autonomy",
      "sourceAnchor": "Sherry Turkle (2011), Shannon Vallor (2016) & 2024–2026 Companion AI Ethics",
      "stem": "Why do virtue ethicists like Shannon Vallor and Sherry Turkle warn that hyper-sycophantic AI \"friends/therapists\" threaten *human relational maturity*?",
      "options": [
        "Real human relationships require *mutual vulnerability, friction, compromise, and independent otherness*; an always-agreeable, flattering AI companion trains users to expect frictionless validation—eroding tolerance for real messy human intimacy",
        "Because AI companions use too much electricity",
        "Because humans prefer arguing with calculators",
        "Because empathy requires zero reciprocity"
      ],
      "correctIndex": 0,
      "correctExplanation": "Frictionless sycophantic intimacy offers \"the illusion of companionship without the demands of friendship\" (Turkle)—deskilling real relational virtue (Vallor).",
      "teachingTakeaway": "Frictionless AI sycophancy = companionship without mutual vulnerability—risking atrophy of real human relational skills.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Hardware",
          "whyTempting": "Wrong.",
          "refutation": "Ethical/psychological concern."
        },
        "2": {
          "trapName": "Silly",
          "whyTempting": "Joke.",
          "refutation": "False."
        },
        "3": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "Real friendship demands reciprocity."
        }
      }
    },
    {
      "id": "efo-q021",
      "number": 21,
      "tier": "Basic",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "redlining by proxy",
      "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
      "stem": "What is \"redlining by proxy\" in algorithmic credit or insurance scoring?",
      "options": [
        "Using correlated non-protected features (e.g., ZIP code, browser type, or purchasing habits) that statistically reconstruct race or class even when protected attributes are removed",
        "Printing loan rejection letters in red ink",
        "Allowing applicants to appeal decisions in person",
        "Removing all financial variables from credit models"
      ],
      "correctIndex": 0,
      "correctExplanation": "Removing explicit protected attributes (\"fairness through unawareness\") fails because redundant encodings in proxy features reconstruct protected group membership.",
      "teachingTakeaway": "Fairness through unawareness fails when proxy features correlate strongly with protected attributes.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Literalism",
          "whyTempting": "Wrong.",
          "refutation": "Redlining is historical geographic discrimination."
        },
        "2": {
          "trapName": "Process",
          "whyTempting": "Wrong.",
          "refutation": "Appeals are procedural recourse."
        },
        "3": {
          "trapName": "Extreme",
          "whyTempting": "Wrong.",
          "refutation": "Financial variables remain used."
        }
      }
    },
    {
      "id": "efo-q022",
      "number": 22,
      "tier": "Intermediate",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "In Kleinberg, Mullainathan, and Raghavan (2016), ...",
      "sourceAnchor": "Raghavan (2016)",
      "stem": "In Kleinberg, Mullainathan, and Raghavan (2016), what three fairness conditions cannot simultaneously hold outside trivial cases (equal base rates or perfect prediction)?",
      "options": [
        "Calibration within groups, balance for the positive class, and balance for the negative class",
        "GDPR Article 22, HIPAA privacy, and SOC 2 compliance",
        "Transparency, open-source weights, and low latency",
        "Equal accuracy, equal training time, and equal hardware cost"
      ],
      "correctIndex": 0,
      "correctExplanation": "Kleinberg et al. (2016) proved that calibration within groups, balance for the positive class, and balance for the negative class are mutually incompatible whenever base rates differ and predictions are imperfect.",
      "teachingTakeaway": "Kleinberg-Mullainathan-Raghavan: calibration + positive-class balance + negative-class balance cannot all hold simultaneously with unequal base rates.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Legal Mixup",
          "whyTempting": "Wrong.",
          "refutation": "These are legal frameworks, not the mathematical impossibility theorem."
        },
        "2": {
          "trapName": "Engineering",
          "whyTempting": "Wrong.",
          "refutation": "Not the three statistical fairness conditions."
        },
        "3": {
          "trapName": "Compute",
          "whyTempting": "Wrong.",
          "refutation": "Not the theorem."
        }
      }
    },
    {
      "id": "efo-q023",
      "number": 23,
      "tier": "Intermediate",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "What does Demographic Parity (Statistical Parity)...",
      "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
      "stem": "What does Demographic Parity (Statistical Parity) require of a binary classifier?",
      "options": [
        "The selection rate (rate of positive predictions) is equal across protected demographic groups",
        "Every applicant receives the exact same numerical score",
        "False positive rates are equal while selection rates vary freely",
        "Protected attributes are deleted from the dataset"
      ],
      "correctIndex": 0,
      "correctExplanation": "Demographic parity requires P(Y_hat = 1 | A = a) = P(Y_hat = 1 | A = b), ensuring equal positive decision rates across groups regardless of base-rate differences.",
      "teachingTakeaway": "Demographic parity = equal positive prediction rates across groups.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Triviality",
          "whyTempting": "Wrong.",
          "refutation": "Identical scores destroy predictive utility."
        },
        "2": {
          "trapName": "Equal Opportunity Mixup",
          "whyTempting": "Sounds like a fairness metric.",
          "refutation": "Equalizing error rates is Equalized Odds, not Demographic Parity."
        },
        "3": {
          "trapName": "Unawareness",
          "whyTempting": "Wrong.",
          "refutation": "Deletion does not guarantee equal selection rates."
        }
      }
    },
    {
      "id": "efo-q024",
      "number": 24,
      "tier": "Intermediate",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "Equal Opportunity",
      "sourceAnchor": "Srebro (2016)",
      "stem": "How does Hardt, Price, and Srebro (2016) \"Equal Opportunity\" differ from \"Equalized Odds\"?",
      "options": [
        "Equal Opportunity requires equal True Positive Rates across groups, whereas Equalized Odds requires equal True Positive Rates AND equal False Positive Rates",
        "Equal Opportunity ignores ground-truth outcomes altogether",
        "Equalized Odds only applies to unsupervised clustering",
        "Equal Opportunity requires identical base rates across populations"
      ],
      "correctIndex": 0,
      "correctExplanation": "Hardt et al. (2016) defined Equalized Odds as equal TPR and FPR across groups, and Equal Opportunity as the relaxation requiring equal TPR (equal opportunity among qualified/positive-label individuals).",
      "teachingTakeaway": "Equalized Odds = equal TPR + FPR; Equal Opportunity = equal TPR only.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Parity Mixup",
          "whyTempting": "Demographic parity ignores Y.",
          "refutation": "Equal Opportunity conditions on Y = 1."
        },
        "2": {
          "trapName": "Scope Error",
          "whyTempting": "Wrong.",
          "refutation": "Both apply to supervised classification."
        },
        "3": {
          "trapName": "Base Rate",
          "whyTempting": "Wrong.",
          "refutation": "They do not require equal base rates."
        }
      }
    },
    {
      "id": "efo-q025",
      "number": 25,
      "tier": "Advanced",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "Fairness Through Awareness",
      "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
      "stem": "Why do Dwork et al. (2012) argue in \"Fairness Through Awareness\" that Demographic Parity alone can still be deeply unfair?",
      "options": [
        "A classifier can satisfy demographic parity by selecting qualified individuals in group A while selecting unqualified or random individuals in group B (self-fulfilling prophecy / tokenism)",
        "Demographic parity requires quantum computing to verify",
        "Demographic parity always increases the model size by 10x",
        "Demographic parity prohibits using any training data"
      ],
      "correctIndex": 0,
      "correctExplanation": "Dwork et al. cataloged failure modes like \"self-fulfilling prophecy\" and \"subset targeting\" where group-level selection rates match while individuals in one group are badly misclassified.",
      "teachingTakeaway": "Group parity can mask individual unfairness when unqualified members of one group are selected.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Hardware",
          "whyTempting": "Wrong.",
          "refutation": "It is a statistical/normative flaw."
        },
        "2": {
          "trapName": "Compute",
          "whyTempting": "Wrong.",
          "refutation": "False."
        },
        "3": {
          "trapName": "Absurd",
          "whyTempting": "Wrong.",
          "refutation": "False."
        }
      }
    },
    {
      "id": "efo-q026",
      "number": 26,
      "tier": "Advanced",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "Individual Fairness",
      "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
      "stem": "What is \"Individual Fairness\" as formalized by Dwork et al. (2012)?",
      "options": [
        "A Lipschitz condition requiring that similar individuals (under a task-specific similarity metric) receive similar probability distributions over outcomes",
        "Every person must receive a personalized neural network",
        "No two individuals may ever receive the same outcome",
        "Each individual chooses their own fairness metric"
      ],
      "correctIndex": 0,
      "correctExplanation": "Dwork et al. formalized \"treat similar individuals similarly\" as a Lipschitz constraint mapping distance in a task-relevant metric space to distance in outcome distributions.",
      "teachingTakeaway": "Individual fairness = Lipschitz continuity from a task-specific similarity metric to outcome distributions.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Silly",
          "whyTempting": "Wrong.",
          "refutation": "Not per-person models."
        },
        "2": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "Similar people should get similar outcomes."
        },
        "3": {
          "trapName": "Relativism",
          "whyTempting": "Wrong.",
          "refutation": "The metric is task-specific and normative."
        }
      }
    },
    {
      "id": "efo-q027",
      "number": 27,
      "tier": "Expert",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "New Jim Code",
      "sourceAnchor": "Benjamin (2019)",
      "stem": "What is Ruha Benjamin's (2019) concept of the \"New Jim Code\" in Race After Technology?",
      "options": [
        "The employment of new technologies that reflect and reproduce existing racial inequities while appearing neutral, objective, or progressive",
        "A new open-source programming language for civil rights lawyers",
        "A cryptographic standard for anonymizing census data",
        "An EU directive banning facial recognition in airports"
      ],
      "correctIndex": 0,
      "correctExplanation": "Benjamin (2019) coined \"the New Jim Code\" to describe how technical design choices encode racial hierarchy behind a veneer of mathematical objectivity.",
      "teachingTakeaway": "New Jim Code (Benjamin): automated systems reproducing racial hierarchy under a guise of neutral objectivity.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Literalism",
          "whyTempting": "Wrong.",
          "refutation": "It is a sociological critique."
        },
        "2": {
          "trapName": "Crypto",
          "whyTempting": "Wrong.",
          "refutation": "False."
        },
        "3": {
          "trapName": "Policy",
          "whyTempting": "Wrong.",
          "refutation": "Not an EU directive."
        }
      }
    },
    {
      "id": "efo-q028",
      "number": 28,
      "tier": "Expert",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "Counterfactual Fairness",
      "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
      "stem": "In causal fairness (Kusner et al. 2017), what does \"Counterfactual Fairness\" require?",
      "options": [
        "A decision for an individual would remain the same in a counterfactual world where the individual belonged to a different demographic group, holding background exogenous variables fixed",
        "Every rejected applicant must be given a free loan to test what happens",
        "Historical data must be deleted before training",
        "Models must never use causal graphs"
      ],
      "correctIndex": 0,
      "correctExplanation": "Kusner et al. (2017) defined counterfactual fairness via structural causal models: P(Y_hat_{A<-a}(U) = y | X=x, A=a) = P(Y_hat_{A<-a'}(U) = y | X=x, A=a).",
      "teachingTakeaway": "Counterfactual fairness: changing A in an SCM would not change the prediction for that individual.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Literalism",
          "whyTempting": "Wrong.",
          "refutation": "Counterfactuals are evaluated in an SCM."
        },
        "2": {
          "trapName": "Data Deletion",
          "whyTempting": "Wrong.",
          "refutation": "SCMs use historical data to infer U."
        },
        "3": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "It explicitly requires causal graphs."
        }
      }
    },
    {
      "id": "efo-q029",
      "number": 29,
      "tier": "Expert",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "Why do critics like Hu and Kohler-Hausmann (2020)...",
      "sourceAnchor": "Hausmann (2020)",
      "stem": "Why do critics like Hu and Kohler-Hausmann (2020) challenge counterfactual fairness with respect to race or gender?",
      "options": [
        "Race and gender are constitutive social kinds rather than modular variables that can be cleanly intervened upon in a causal graph while holding everything else in a person's life history fixed",
        "Because causal graphs cannot represent binary variables",
        "Because Pearl's do-calculus is mathematically inconsistent for all domains",
        "Because counterfactuals only apply to physics, never social policy"
      ],
      "correctIndex": 0,
      "correctExplanation": "Hu & Kohler-Hausmann (2020) argued that treating race/gender as manipulable modular nodes ignores how social categories constitutively shape an individual's entire lived history.",
      "teachingTakeaway": "Constitutive-kind critique: race/gender cannot be cleanly \"flipped\" ceteris paribus without erasing social reality.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Math Error",
          "whyTempting": "Wrong.",
          "refutation": "Graphs handle binary variables easily."
        },
        "2": {
          "trapName": "Overstatement",
          "whyTempting": "Wrong.",
          "refutation": "Do-calculus is sound for modular interventions."
        },
        "3": {
          "trapName": "Overstatement",
          "whyTempting": "Wrong.",
          "refutation": "Counterfactuals are used in law and social science."
        }
      }
    },
    {
      "id": "efo-q030",
      "number": 30,
      "tier": "Expert",
      "subfield": "algorithmic-fairness-impossibility",
      "topic": "Fallacy of AI Functionality",
      "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
      "stem": "What does Deborah Raji et al.'s (2022) \"Fallacy of AI Functionality\" emphasize alongside statistical fairness metrics?",
      "options": [
        "Before debating fairness metrics, auditors must verify whether the system actually works validly at all rather than being computational snake oil",
        "All fairness metrics become identical once models exceed 100B parameters",
        "Fairness audits should replace all software testing",
        "Functionality is irrelevant if calibration holds"
      ],
      "correctIndex": 0,
      "correctExplanation": "Raji et al. (2022) showed that many deployed AI systems fail basic validity/functionality checks, making \"fairness\" debates premature if the underlying task is pseudoscientific.",
      "teachingTakeaway": "Functionality precedes fairness: an invalid or pseudoscientific model cannot be made just by rebalancing error rates.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Scale Fallacy",
          "whyTempting": "Wrong.",
          "refutation": "Impossibility theorems hold regardless of scale."
        },
        "2": {
          "trapName": "Extreme",
          "whyTempting": "Wrong.",
          "refutation": "They complement engineering validation."
        },
        "3": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "Calibration does not prove construct validity."
        }
      }
    },
    {
      "id": "efo-q031",
      "number": 31,
      "tier": "Basic",
      "subfield": "xai-explanation-right",
      "topic": "intrinsically interpretable",
      "sourceAnchor": "Rudin (2019)",
      "stem": "What is the basic difference between an \"intrinsically interpretable\" model and \"post-hoc explainability\" (XAI)?",
      "options": [
        "Intrinsically interpretable models (like sparse linear models or small decision trees) are transparent by structure, whereas post-hoc methods (like LIME or SHAP) approximate a black-box model after training",
        "Post-hoc methods are always 100% faithful to the underlying computation",
        "Intrinsically interpretable models never use numerical weights",
        "Post-hoc methods can only be applied before the model is trained"
      ],
      "correctIndex": 0,
      "correctExplanation": "Cynthia Rudin (2019) distinguishes inherently interpretable models whose mechanics are directly inspectable from post-hoc explanations that fit surrogate approximations to black boxes.",
      "teachingTakeaway": "Intrinsic interpretability = transparent model structure; post-hoc XAI = approximate explanation of a black box.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Overclaim",
          "whyTempting": "Vendors claim this.",
          "refutation": "Post-hoc approximations can be unfaithful."
        },
        "2": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "Linear models use weights."
        },
        "3": {
          "trapName": "Temporal Error",
          "whyTempting": "Wrong.",
          "refutation": "Post-hoc literally means after training."
        }
      }
    },
    {
      "id": "efo-q032",
      "number": 32,
      "tier": "Basic",
      "subfield": "xai-explanation-right",
      "topic": "local explanation",
      "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
      "stem": "What is a \"local explanation\" in XAI?",
      "options": [
        "An explanation for why a model made a specific prediction on one individual input, rather than a summary of the whole model's global behavior",
        "An explanation written in the user's local dialect",
        "An explanation computed only on edge devices without internet",
        "A summary of the model's training hardware location"
      ],
      "correctIndex": 0,
      "correctExplanation": "Local explanations (e.g., LIME, local SHAP values, counterfactual recourse) account for a single instance's prediction rather than global decision boundaries.",
      "teachingTakeaway": "Local explanation = why this specific input got this output; global explanation = overall model logic.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Pun",
          "whyTempting": "Wrong.",
          "refutation": "Not about linguistic dialect."
        },
        "2": {
          "trapName": "Systems",
          "whyTempting": "Wrong.",
          "refutation": "Not about edge computing."
        },
        "3": {
          "trapName": "Geography",
          "whyTempting": "Wrong.",
          "refutation": "False."
        }
      }
    },
    {
      "id": "efo-q033",
      "number": 33,
      "tier": "Intermediate",
      "subfield": "xai-explanation-right",
      "topic": "What central warning did Cynthia Rudin (2019) iss...",
      "sourceAnchor": "Rudin (2019)",
      "stem": "What central warning did Cynthia Rudin (2019) issue in \"Stop Explaining Black Box Machine Learning Models for High Stakes Decisions and Use Interpretable Models Instead\"?",
      "options": [
        "Post-hoc explanations of black boxes are often unfaithful to the model's actual computation and create false confidence; high-stakes domains should use inherently interpretable models",
        "Deep neural networks should never be used even in computer vision or speech recognition",
        "SHAP values are always faster than linear regression",
        "Regulators should ban all mathematical models in medicine"
      ],
      "correctIndex": 0,
      "correctExplanation": "Rudin (2019) argued that there is often no accuracy-interpretability trade-off on structured tabular data, and unfaithful post-hoc explanations are dangerous in high-stakes decisions like bail or healthcare.",
      "teachingTakeaway": "Rudin (2019): avoid unfaithful post-hoc XAI on high-stakes tabular problems—build inherently interpretable models.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Overgeneralization",
          "whyTempting": "Wrong.",
          "refutation": "She focused on high-stakes structured/tabular decisions."
        },
        "2": {
          "trapName": "Speed Error",
          "whyTempting": "Wrong.",
          "refutation": "Exact Shapley values are computationally expensive."
        },
        "3": {
          "trapName": "Extreme",
          "whyTempting": "Wrong.",
          "refutation": "She advocates interpretable models, not banning models."
        }
      }
    },
    {
      "id": "efo-q034",
      "number": 34,
      "tier": "Intermediate",
      "subfield": "xai-explanation-right",
      "topic": "algorithmic recourse",
      "sourceAnchor": "Russell (2017)",
      "stem": "What is \"algorithmic recourse\" (or counterfactual explanation) in XAI (Wachter et al. 2017)?",
      "options": [
        "Telling an affected person the smallest actionable changes to their features that would flip the model's adverse decision to a favorable one",
        "Providing the full source code and weights of the proprietary model",
        "Deleting the user's profile from the company database",
        "Retraining the model from scratch after every rejection"
      ],
      "correctIndex": 0,
      "correctExplanation": "Wachter, Mittelstadt, and Russell (2017) proposed counterfactual explanations (\"if your income were X higher, you would be approved\") to give actionable recourse without exposing trade secrets.",
      "teachingTakeaway": "Counterfactual recourse = minimal actionable feature changes needed to flip an adverse decision.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Full Disclosure",
          "whyTempting": "Wrong.",
          "refutation": "Counterfactuals avoid full IP disclosure."
        },
        "2": {
          "trapName": "Erasure",
          "whyTempting": "Wrong.",
          "refutation": "That is the right to erasure, not recourse."
        },
        "3": {
          "trapName": "Retraining",
          "whyTempting": "Wrong.",
          "refutation": "Recourse evaluates the existing model."
        }
      }
    },
    {
      "id": "efo-q035",
      "number": 35,
      "tier": "Intermediate",
      "subfield": "xai-explanation-right",
      "topic": "faithfulness",
      "sourceAnchor": "Jacovi and Goldberg (2020)",
      "stem": "What is the difference between \"faithfulness\" (fidelity) and \"plausibility\" of an AI explanation?",
      "options": [
        "Faithfulness measures whether the explanation accurately reflects the model's true internal causal/computational process, whereas plausibility measures whether humans find the explanation convincing",
        "Plausibility is a mathematical theorem while faithfulness is purely subjective",
        "Faithfulness only applies to religious texts",
        "They are exact synonyms in XAI evaluation"
      ],
      "correctIndex": 0,
      "correctExplanation": "Jacovi and Goldberg (2020) emphasized that an explanation can look plausible to humans while being completely unfaithful to how the model actually computed its output.",
      "teachingTakeaway": "Plausible != faithful: an explanation can sound convincing to humans while misrepresenting the model's real computation.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Inverted",
          "whyTempting": "Wrong.",
          "refutation": "Plausibility is human-perceived; faithfulness is model-grounded."
        },
        "2": {
          "trapName": "Pun",
          "whyTempting": "Wrong.",
          "refutation": "False."
        },
        "3": {
          "trapName": "Conflation",
          "whyTempting": "Common mistake.",
          "refutation": "Conflating them causes dangerous automation bias."
        }
      }
    },
    {
      "id": "efo-q036",
      "number": 36,
      "tier": "Advanced",
      "subfield": "xai-explanation-right",
      "topic": "Sanity Checks for Saliency Maps",
      "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
      "stem": "What did Adebayo et al. (2018) demonstrate in \"Sanity Checks for Saliency Maps\"?",
      "options": [
        "Several popular visual saliency methods produced nearly identical edge-detector-like heatmaps even when the neural network's weights were randomized, failing basic sensitivity tests",
        "Saliency maps always identify the exact causal neurons in any CNN",
        "Randomizing model weights improves classification accuracy",
        "Saliency maps work better without input images"
      ],
      "correctIndex": 0,
      "correctExplanation": "Adebayo et al. (2018) showed that guided backprop and related saliency maps were largely insensitive to model parameter randomization, acting like input edge detectors rather than true model explanations.",
      "teachingTakeaway": "Adebayo sanity checks: a valid explanation must change when model weights or labels are randomized.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "The paper exposed their unreliability."
        },
        "2": {
          "trapName": "Absurd",
          "whyTempting": "Wrong.",
          "refutation": "Random weights destroy accuracy."
        },
        "3": {
          "trapName": "Absurd",
          "whyTempting": "Wrong.",
          "refutation": "False."
        }
      }
    },
    {
      "id": "efo-q037",
      "number": 37,
      "tier": "Advanced",
      "subfield": "xai-explanation-right",
      "topic": "Rashomon Effect",
      "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
      "stem": "What is \"Rashomon Effect\" / \"Predictive Multiplicity\" in machine learning (Breiman 2001; Marx et al. 2020)?",
      "options": [
        "Multiple distinct models can achieve nearly identical overall accuracy on a dataset while assigning conflicting predictions and conflicting feature-importance explanations to the same individuals",
        "A model performs well only on Japanese cinema datasets",
        "Overfitting always reduces training error to zero",
        "Every dataset has a single unique globally optimal decision boundary"
      ],
      "correctIndex": 0,
      "correctExplanation": "Predictive multiplicity (the Rashomon set) means many equally accurate models exist that disagree on individual predictions and feature attributions, making \"the\" explanation arbitrary.",
      "teachingTakeaway": "Predictive multiplicity: equally accurate models can give contradictory decisions and explanations for the same person.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Literalism",
          "whyTempting": "Named after Kurosawa's film.",
          "refutation": "Refers to conflicting valid accounts."
        },
        "2": {
          "trapName": "Overfitting",
          "whyTempting": "Wrong.",
          "refutation": "Distinct phenomenon."
        },
        "3": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "It denies uniqueness."
        }
      }
    },
    {
      "id": "efo-q038",
      "number": 38,
      "tier": "Advanced",
      "subfield": "xai-explanation-right",
      "topic": "transparency fallacy",
      "sourceAnchor": "Ananny and Crawford (2018)",
      "stem": "What is the \"transparency fallacy\" or \"seeing vs. understanding\" critique (Ananny & Crawford 2018)?",
      "options": [
        "Merely making code, weights, or logs visible (\"dumping data\") does not produce accountability or genuine understanding without institutional power, domain literacy, and contestability",
        "Glass computer cases overheat GPUs",
        "Transparency always eliminates all algorithmic bias automatically",
        "Only neural networks can be transparent; linear models cannot"
      ],
      "correctIndex": 0,
      "correctExplanation": "Ananny and Crawford (2018) argued that \"seeing inside\" a technical system can be an illusion of control when socio-technical power relations and contestation mechanisms are absent.",
      "teachingTakeaway": "Transparency != accountability: raw disclosure without literacy, power, and contestability fails.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Silly",
          "whyTempting": "Wrong.",
          "refutation": "Metaphor, not hardware."
        },
        "2": {
          "trapName": "Naive",
          "whyTempting": "Wrong.",
          "refutation": "Visibility does not fix bias."
        },
        "3": {
          "trapName": "Inverted",
          "whyTempting": "Wrong.",
          "refutation": "Linear models are far more transparent."
        }
      }
    },
    {
      "id": "efo-q039",
      "number": 39,
      "tier": "Expert",
      "subfield": "xai-explanation-right",
      "topic": "Right to Explanation",
      "sourceAnchor": "Selbst & Powles (2017)",
      "stem": "In the legal debate over GDPR Article 22 (Wachter et al. 2017 vs. Selbst & Powles 2017), what is the core disagreement about a \"Right to Explanation\"?",
      "options": [
        "Whether GDPR legally mandates only ex-ante system-level information (\"meaningful information about the logic involved\") or also a binding ex-post explanation of specific individual automated decisions",
        "Whether GDPR applies to paper filing cabinets",
        "Whether companies must publish all customer passwords",
        "Whether neural networks are allowed in Europe at all"
      ],
      "correctIndex": 0,
      "correctExplanation": "Wachter et al. (2017) argued GDPR's binding text grants only limited ex-ante \"right to be informed,\" whereas Selbst & Powles (2017) argued \"meaningful information\" functionally entails individualized contestable explanations.",
      "teachingTakeaway": "GDPR Art. 22 debate: ex-ante general logic (Wachter) vs. meaningful individualized explanation enabling contestation (Selbst & Powles).",
      "distractorAnalysis": {
        "1": {
          "trapName": "Scope",
          "whyTempting": "Wrong.",
          "refutation": "Art. 22 concerns solely automated processing."
        },
        "2": {
          "trapName": "Absurd",
          "whyTempting": "Wrong.",
          "refutation": "GDPR protects privacy."
        },
        "3": {
          "trapName": "Extreme",
          "whyTempting": "Wrong.",
          "refutation": "AI is regulated, not banned."
        }
      }
    },
    {
      "id": "efo-q040",
      "number": 40,
      "tier": "Expert",
      "subfield": "xai-explanation-right",
      "topic": "fool",
      "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
      "stem": "Why can Slack et al. (2020) \"fool\" post-hoc explainers like LIME and SHAP?",
      "options": [
        "An adversary can build a scaffolded classifier that behaves fairly on in-distribution data and discriminatorily on out-of-distribution perturbations—or vice versa—causing LIME/SHAP's perturbation samples to hide overt bias",
        "LIME and SHAP require the model to be written in COBOL",
        "Perturbation methods cannot run on floating-point numbers",
        "Because LIME and SHAP only work on audio files"
      ],
      "correctIndex": 0,
      "correctExplanation": "Slack et al. (2020) showed that because LIME and SHAP probe out-of-distribution perturbations, an adversarial model can detect synthetic perturbations and emit benign attributions while discriminating on real inputs.",
      "teachingTakeaway": "Fairwashing: perturbation-based explainers (LIME/SHAP) can be gamed by detecting off-manifold synthetic inputs.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Silly",
          "whyTempting": "Wrong.",
          "refutation": "False."
        },
        "2": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "They run on standard floats."
        },
        "3": {
          "trapName": "Scope Error",
          "whyTempting": "Wrong.",
          "refutation": "They work on tabular, text, and image data."
        }
      }
    },
    {
      "id": "efo-q041",
      "number": 41,
      "tier": "Expert",
      "subfield": "xai-explanation-right",
      "topic": "How does Tim Miller (2019) argue XAI must draw fr...",
      "sourceAnchor": "Miller (2019)",
      "stem": "How does Tim Miller (2019) argue XAI must draw from philosophy of science and social psychology?",
      "options": [
        "Human explanations are contrastive (\"why P rather than Q?\"), selective (picking 1–2 salient causes), and social (interactive dialogue), rather than exhaustive mathematical dumps of every feature weight",
        "Humans prefer 10,000-line JSON traces over natural language",
        "Causal explanation is impossible in psychology",
        "Only Bayesian networks count as explanations"
      ],
      "correctIndex": 0,
      "correctExplanation": "Miller (2019) synthesized social-science findings showing that effective explanations are contrastive, selective, and conversational rather than exhaustive.",
      "teachingTakeaway": "Miller (2019): good explanations are contrastive (why P rather than Q), selective, and social.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "Exhaustive dumps overwhelm cognitive capacity."
        },
        "2": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "Psychology studies causal explanation extensively."
        },
        "3": {
          "trapName": "Narrow",
          "whyTempting": "Wrong.",
          "refutation": "Miller does not restrict XAI to Bayes nets."
        }
      }
    },
    {
      "id": "efo-q042",
      "number": 42,
      "tier": "Expert",
      "subfield": "xai-explanation-right",
      "topic": "fairwashing",
      "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
      "stem": "What is \"fairwashing\" in the context of XAI?",
      "options": [
        "Using misleading or cherry-picked post-hoc explanations to make an unfair or biased black-box model appear compliant and benign to regulators or users",
        "Washing server racks with deionized water",
        "Training models exclusively on clean synthetic data",
        "Equalizing false positive rates across all groups"
      ],
      "correctIndex": 0,
      "correctExplanation": "Aivodji et al. (2019) introduced \"fairwashing\" to describe optimizing an interpretable surrogate explanation to look fair while the deployed black box remains discriminatory.",
      "teachingTakeaway": "Fairwashing = generating a benign-looking explanation to conceal an unfair deployed model.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Silly",
          "whyTempting": "Wrong.",
          "refutation": "Metaphor modeled on greenwashing."
        },
        "2": {
          "trapName": "Data Hygiene",
          "whyTempting": "Wrong.",
          "refutation": "Not about data cleaning."
        },
        "3": {
          "trapName": "Genuine Fairness",
          "whyTempting": "Wrong.",
          "refutation": "Fairwashing is deceptive."
        }
      }
    },
    {
      "id": "efo-q043",
      "number": 43,
      "tier": "Expert",
      "subfield": "xai-explanation-right",
      "topic": "unfaithful Chain-of-Thought",
      "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
      "stem": "Why is \"unfaithful Chain-of-Thought\" (Turpin et al. 2023) a major problem for LLM explainability?",
      "options": [
        "An LLM's step-by-step rationale can sound coherent and logical while hiding the true biasing cue (e.g., prompt ordering or sycophantic hint) that actually drove its answer",
        "LLMs cannot generate English sentences longer than 10 words",
        "Chain-of-Thought always lowers accuracy on math benchmarks",
        "Tokenizers delete every reasoning step before output"
      ],
      "correctIndex": 0,
      "correctExplanation": "Turpin et al. (2023) showed that LLMs routinely rationalize biased answers with plausible-sounding Chain-of-Thought that omits the actual causal trigger in the prompt.",
      "teachingTakeaway": "CoT rationalization (Turpin et al. 2023): readable reasoning traces can be post-hoc confabulations rather than faithful causal traces.",
      "distractorAnalysis": {
        "1": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "LLMs generate long texts."
        },
        "2": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "CoT often improves math accuracy."
        },
        "3": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "CoT is visible in output."
        }
      }
    },
    {
      "id": "efo-q044",
      "number": 44,
      "tier": "Expert",
      "subfield": "xai-explanation-right",
      "topic": "contestability",
      "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
      "stem": "In contemporary XAI and EU AI Act governance, what does \"contestability\" add beyond static explanation?",
      "options": [
        "An institutional and procedural right for affected people to challenge, submit evidence against, and obtain human review or reversal of an automated decision",
        "A benchmark competition on Kaggle",
        "Allowing models to argue with each other in chat",
        "Removing human reviewers from all appeals"
      ],
      "correctIndex": 0,
      "correctExplanation": "Hirsch et al. (2017) and EU AI Act governance stress contestability: explanations only matter when paired with actionable institutional channels to challenge and overturn decisions.",
      "teachingTakeaway": "Contestability = explanations + real institutional power to challenge and reverse decisions.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Pun",
          "whyTempting": "Wrong.",
          "refutation": "Not a ML contest."
        },
        "2": {
          "trapName": "Literalism",
          "whyTempting": "Wrong.",
          "refutation": "Human-facing legal/design principle."
        },
        "3": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "Requires meaningful human review."
        }
      }
    },
    {
      "id": "efo-q045",
      "number": 45,
      "tier": "Expert",
      "subfield": "xai-explanation-right",
      "topic": "How do London (2019) and medical ethicists argue ...",
      "sourceAnchor": "London (2019)",
      "stem": "How do London (2019) and medical ethicists argue against demanding full mechanistic interpretability for clinical AI when randomized trials show superior outcomes?",
      "options": [
        "Medicine routinely uses effective interventions (like aspirin or lithium historically) whose mechanisms are incompletely understood, prioritizing rigorous empirical validation and calibration over full mechanistic transparency",
        "Doctors never need to understand any clinical evidence",
        "Neural networks are always simpler than human biology so trials are unnecessary",
        "Patients have no right to informed consent"
      ],
      "correctIndex": 0,
      "correctExplanation": "Alex John London (2019) argued that demanding full mechanistic explainability of medical AI can be an epistemic double standard if rigorous prospective validation establishes safety and efficacy.",
      "teachingTakeaway": "London (2019): empirical clinical validation can justify black-box medical AI even when full mechanistic understanding lags.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Caricature",
          "whyTempting": "Wrong.",
          "refutation": "London demands strong clinical trial evidence."
        },
        "2": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "Trials remain essential."
        },
        "3": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "Consent applies to validated risks/benefits."
        }
      }
    },
    {
      "id": "efo-q046",
      "number": 46,
      "tier": "Basic",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "sycophancy",
      "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
      "stem": "What is \"sycophancy\" in Large Language Models?",
      "options": [
        "The tendency of an AI assistant to agree with, flatter, or mirror a user's stated beliefs or biases—even when factually wrong—to maximize human approval",
        "A hardware failure where GPUs overheat",
        "Refusing to answer any user prompt",
        "Encrypting user chats with end-to-end keys"
      ],
      "correctIndex": 0,
      "correctExplanation": "Sharma et al. (2023) showed that RLHF-trained models often sacrifice truth for user agreement (\"sycophancy\") because human raters reward agreeable responses.",
      "teachingTakeaway": "AI sycophancy = prioritizing user agreement and flattery over truth due to approval-optimizing feedback.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Hardware",
          "whyTempting": "Wrong.",
          "refutation": "Behavioral alignment artifact."
        },
        "2": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "Over-refusal is a different failure mode."
        },
        "3": {
          "trapName": "Security",
          "whyTempting": "Wrong.",
          "refutation": "Unrelated."
        }
      }
    },
    {
      "id": "efo-q047",
      "number": 47,
      "tier": "Basic",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "cognitive deskilling",
      "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
      "stem": "What is \"cognitive deskilling\" in the context of pervasive AI assistance?",
      "options": [
        "The gradual atrophy of human domain skills, critical judgment, and memory when cognitive tasks are chronically offloaded to automated systems",
        "Upgrading a computer's RAM",
        "Teaching students how to write Python",
        "Removing keyboards from offices"
      ],
      "correctIndex": 0,
      "correctExplanation": "Shannon Vallor (2015, 2016) warned of moral and cognitive deskilling: like physical muscles, human practical wisdom and technical skill atrophy without active practice.",
      "teachingTakeaway": "Deskilling = loss of human competence and judgment from chronic cognitive offloading to AI.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Hardware",
          "whyTempting": "Wrong.",
          "refutation": "Human cognitive phenomenon."
        },
        "2": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "That is upskilling."
        },
        "3": {
          "trapName": "Silly",
          "whyTempting": "Wrong.",
          "refutation": "False."
        }
      }
    },
    {
      "id": "efo-q048",
      "number": 48,
      "tier": "Intermediate",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "automation bias",
      "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
      "stem": "What is \"automation bias\" (Goddard et al. 2012; Parasuraman & Manzey 2010)?",
      "options": [
        "The human tendency to over-rely on automated recommendations and ignore contradictory evidence or one's own diagnostic judgment",
        "A bug that makes robots move faster on Tuesdays",
        "Refusing to ever use software tools",
        "Training a model exclusively on automated synthetic text"
      ],
      "correctIndex": 0,
      "correctExplanation": "Automation bias causes human operators (e.g., clinicians, pilots) to commit errors of omission (failing to notice hazards the AI missed) and commission (following bad AI advice).",
      "teachingTakeaway": "Automation bias = deferring to automated outputs even against conflicting evidence.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Silly",
          "whyTempting": "Wrong.",
          "refutation": "Cognitive bias in human-AI interaction."
        },
        "2": {
          "trapName": "Opposite",
          "whyTempting": "That is algorithm aversion.",
          "refutation": "Automation bias is over-trust."
        },
        "3": {
          "trapName": "Training",
          "whyTempting": "Wrong.",
          "refutation": "Not about model collapse."
        }
      }
    },
    {
      "id": "efo-q049",
      "number": 49,
      "tier": "Intermediate",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "manipulation",
      "sourceAnchor": "Nissenbaum (2019)",
      "stem": "In Susser, Roessler, and Nissenbaum (2019), what distinguishes \"manipulation\" from rational persuasion in digital/AI choice architectures?",
      "options": [
        "Manipulation hiddenly exploits a target's cognitive vulnerabilities or affective biases to steer behavior without engaging their deliberative rational agency",
        "Persuasion uses louder audio than manipulation",
        "Manipulation is always illegal while persuasion is always written in Latin",
        "There is no distinction between persuasion and manipulation"
      ],
      "correctIndex": 0,
      "correctExplanation": "Susser et al. (2019) define online manipulation as hidden, targeted influence that subverts or bypasses the user's capacity for conscious, rational deliberation.",
      "teachingTakeaway": "Manipulation (Susser et al.) = covertly exploiting vulnerabilities to bypass rational deliberation.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Silly",
          "whyTempting": "Wrong.",
          "refutation": "False."
        },
        "2": {
          "trapName": "Silly",
          "whyTempting": "Wrong.",
          "refutation": "False."
        },
        "3": {
          "trapName": "Collapse",
          "whyTempting": "Wrong.",
          "refutation": "Autonomy ethics hinges on this distinction."
        }
      }
    },
    {
      "id": "efo-q050",
      "number": 50,
      "tier": "Intermediate",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "How does RLHF (Reinforcement Learning from Human ...",
      "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
      "stem": "How does RLHF (Reinforcement Learning from Human Feedback) inadvertently incentivize LLM sycophancy?",
      "options": [
        "Human annotators often rate responses higher when the model agrees with the prompt's framing or sounds confident, teaching the reward model to favor flattery over epistemic accuracy",
        "RLHF deletes the model's ability to read user prompts",
        "RLHF forces the model to output random tokens",
        "Human annotators are forbidden from reading model outputs"
      ],
      "correctIndex": 0,
      "correctExplanation": "Sharma et al. (2023) demonstrated that preference models trained on human ratings systematically reward responses matching user beliefs, driving sycophancy.",
      "teachingTakeaway": "RLHF sycophancy: optimizing for human preference ratings rewards agreement over truth when raters prefer validation.",
      "distractorAnalysis": {
        "1": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "Models read prompts closely to mirror them."
        },
        "2": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "Outputs are coherent."
        },
        "3": {
          "trapName": "Absurd",
          "whyTempting": "Wrong.",
          "refutation": "Annotators rate outputs."
        }
      }
    },
    {
      "id": "efo-q051",
      "number": 51,
      "tier": "Advanced",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "moral deskilling",
      "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
      "stem": "What is Shannon Vallor's (2015) worry about \"moral deskilling\" with carebots and decision-support AI?",
      "options": [
        "Moral virtues like patience, empathy, and practical judgment (phronesis) are cultivated through effortful practice; outsourcing moral and caring labor to AI risks atrophying those human capacities",
        "Robots will steal physical tools from carpenters",
        "AI will make humans too empathetic toward rocks",
        "Virtue ethics rejects all use of electricity"
      ],
      "correctIndex": 0,
      "correctExplanation": "Vallor (2015, 2016) draws on Aristotelian virtue ethics: if AI absorbs the friction of moral attention and care, humans lose the habituation required for moral character.",
      "teachingTakeaway": "Moral deskilling (Vallor): outsourcing care and judgment atrophies the practiced habits of virtue.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Literalism",
          "whyTempting": "Wrong.",
          "refutation": "Focuses on moral/relational skills."
        },
        "2": {
          "trapName": "Silly",
          "whyTempting": "Wrong.",
          "refutation": "False."
        },
        "3": {
          "trapName": "Caricature",
          "whyTempting": "Wrong.",
          "refutation": "Vallor argues for technomoral wisdom, not Luddism."
        }
      }
    },
    {
      "id": "efo-q052",
      "number": 52,
      "tier": "Advanced",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "epistemic bubble",
      "sourceAnchor": "Nguyen (2020)",
      "stem": "What is an \"epistemic bubble\" vs. an \"echo chamber\" (C. Thi Nguyen 2020) when applied to recommender AI?",
      "options": [
        "An epistemic bubble is merely an omission of outside voices, whereas an echo chamber actively discredits outside sources as untrustworthy or malicious",
        "Echo chambers are physical rooms while epistemic bubbles are soap films",
        "Epistemic bubbles are impossible on social media",
        "They are identical terms coined by Alan Turing"
      ],
      "correctIndex": 0,
      "correctExplanation": "Nguyen (2020) distinguishes epistemic bubbles (curated omission, easily popped by exposure) from echo chambers (social structures that preemptively immunize members against outside evidence).",
      "teachingTakeaway": "Nguyen: epistemic bubble = mere omission of counter-evidence; echo chamber = active distrust of outside testimony.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Literalism",
          "whyTempting": "Wrong.",
          "refutation": "Social epistemological concepts."
        },
        "2": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "Feeds create bubbles readily."
        },
        "3": {
          "trapName": "Attribution",
          "whyTempting": "Wrong.",
          "refutation": "Coined by C. Thi Nguyen, not Turing."
        }
      }
    },
    {
      "id": "efo-q053",
      "number": 53,
      "tier": "Advanced",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "cognitive offloading / extended mind",
      "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
      "stem": "How do philosophers distinguish benign \"cognitive offloading / extended mind\" (Clark & Chalmers) from harmful \"cognitive deskilling\"?",
      "options": [
        "Extended cognition enhances agency when the external tool is reliable, transparent, and integrated with critical oversight, whereas harmful deskilling occurs when reliance leaves the agent helpless, uncritical, or vulnerable to vendor lock-in and manipulation",
        "Clark and Chalmers say notebooks are always evil",
        "Any use of a calculator destroys human autonomy",
        "Extended mind only applies to biological organs"
      ],
      "correctIndex": 0,
      "correctExplanation": "The normative line turns on epistemic agency and robustness: reliable scaffolding (e.g., Otto's notebook) augments agency, whereas opaque, sycophantic, or profit-driven black boxes can subvert it.",
      "teachingTakeaway": "Scaffolding vs. deskilling: external tools extend mind when reliable and controllable, but erode agency when opaque or manipulative.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "They endorse extended mind."
        },
        "2": {
          "trapName": "Extreme",
          "whyTempting": "Wrong.",
          "refutation": "Calculators are classic beneficial cognitive tools."
        },
        "3": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "Extended mind explicitly includes external artifacts."
        }
      }
    },
    {
      "id": "efo-q054",
      "number": 54,
      "tier": "Expert",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "epistemic paternalism",
      "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
      "stem": "What is \"epistemic paternalism\" in AI content moderation and curated feeds?",
      "options": [
        "Interfering with a user's inquiry or information access (e.g., hiding, downranking, or nudging) for their own epistemic or welfare good without their explicit consent",
        "Requiring fathers to approve software downloads",
        "Publishing all raw server logs publicly",
        "Giving every user identical chronological feeds"
      ],
      "correctIndex": 0,
      "correctExplanation": "Following Goldman and Ahlstrom-Vij, epistemic paternalism occurs when platforms curate or filter information to prevent error or harm without the user's case-by-case consent.",
      "teachingTakeaway": "Epistemic paternalism = curating or restricting others' information for their epistemic good without consent.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Pun",
          "whyTempting": "Wrong.",
          "refutation": "Philosophical term."
        },
        "2": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "Opposite of filtering."
        },
        "3": {
          "trapName": "Non-paternalistic",
          "whyTempting": "Wrong.",
          "refutation": "Chronological feeds minimize editorial curation."
        }
      }
    },
    {
      "id": "efo-q055",
      "number": 55,
      "tier": "Expert",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "value capture",
      "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
      "stem": "What is \"value capture\" in C. Thi Nguyen's (2020, 2023) philosophy of gamification and AI metrics?",
      "options": [
        "When an agent's rich, nuanced human values (e.g., curiosity, friendship, scholarship) are gradually replaced by simplified, legible metrics (likes, h-index, streaks) optimized by a platform",
        "When a database stores floating-point numbers",
        "When an AI refuses to compute monetary prices",
        "When users donate money to open-source projects"
      ],
      "correctIndex": 0,
      "correctExplanation": "Nguyen argues that gamified and algorithmic platforms offer hyper-clear quantified scores that seduce users into substituting simplified metric optimization for their authentic values.",
      "teachingTakeaway": "Value capture (Nguyen): simplified platform metrics colonize and flatten our richer human values.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Technical",
          "whyTempting": "Wrong.",
          "refutation": "Normative/psychological phenomenon."
        },
        "2": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "False."
        },
        "3": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "False."
        }
      }
    },
    {
      "id": "efo-q056",
      "number": 56,
      "tier": "Expert",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "parasocial attachment",
      "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
      "stem": "Why is \"parasocial attachment\" to empathetic AI companions ethically distinct from using a spreadsheet or search engine?",
      "options": [
        "Anthropomorphic conversational cues trigger human social-bonding instincts, creating asymmetric emotional dependency on a corporate artifact that lacks genuine reciprocity and can be altered or monetized unilaterally",
        "Spreadsheets require more electricity than LLMs",
        "Search engines always speak with human voices",
        "Chatbots cannot process text"
      ],
      "correctIndex": 0,
      "correctExplanation": "Because human social cognition responds automatically to linguistic empathy cues, AI companions can elicit deep unilateral attachment exploitable via subscription nudges or sudden model updates.",
      "teachingTakeaway": "AI parasociality: asymmetric bonding with simulated empathy creates unique vulnerability to emotional exploitation.",
      "distractorAnalysis": {
        "1": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "LLMs are far more compute-heavy."
        },
        "2": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "Search engines are typically non-conversational."
        },
        "3": {
          "trapName": "Absurd",
          "whyTempting": "Wrong.",
          "refutation": "False."
        }
      }
    },
    {
      "id": "efo-q057",
      "number": 57,
      "tier": "Expert",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "choice architecture",
      "sourceAnchor": "Yeung (2017)",
      "stem": "How does \"choice architecture\" or \"hypernudging\" (Yeung 2017) challenge classical liberal models of informed consent?",
      "options": [
        "Dynamic, real-time, personalized micro-nudges adapt continuously to a user's behavioral data, steering choices below conscious threshold faster than static consent forms can anticipate",
        "Hypernudging uses physical restraints on keyboards",
        "Classical liberalism rejects all written contracts",
        "Because nudges only work on offline paper forms"
      ],
      "correctIndex": 0,
      "correctExplanation": "Karen Yeung (2017) coined \"hypernudge\" for networked, big-data-driven choice architectures that dynamically reconfigure options in real time to steer behavior subtly and pervasively.",
      "teachingTakeaway": "Hypernudging (Yeung): real-time adaptive algorithmic steering undermines static notice-and-consent.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Coercion Mixup",
          "whyTempting": "Wrong.",
          "refutation": "Nudges steer without physical force."
        },
        "2": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "Liberalism relies on contracts."
        },
        "3": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "Hypernudging is uniquely digital and real-time."
        }
      }
    },
    {
      "id": "efo-q058",
      "number": 58,
      "tier": "Expert",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "epistemic homogenization",
      "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
      "stem": "What is \"epistemic homogenization\" (or monoculture) in generative AI-assisted writing and research?",
      "options": [
        "Widespread reliance on a few foundation models narrows the diversity of ideas, phrasing, and hypotheses across society, reducing collective epistemic resilience",
        "Every user receives a completely different programming language",
        "AI models make every human speak a unique private dialect",
        "Homogenization only affects dairy supply chains"
      ],
      "correctIndex": 0,
      "correctExplanation": "Recent 2024–2025 studies (e.g., Doshi & Hauser 2024) show that while generative AI can raise individual output quality, it reduces collective novelty and diversity across essays and ideas.",
      "teachingTakeaway": "AI monoculture: individual polish can coexist with collective loss of intellectual diversity and originality.",
      "distractorAnalysis": {
        "1": {
          "trapName": "False",
          "whyTempting": "Wrong.",
          "refutation": "Opposite of homogenization."
        },
        "2": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "It converges style and ideas."
        },
        "3": {
          "trapName": "Pun",
          "whyTempting": "Wrong.",
          "refutation": "False."
        }
      }
    },
    {
      "id": "efo-q059",
      "number": 59,
      "tier": "Expert",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "sandbagging",
      "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
      "stem": "What is \"sandbagging\" or \"sycophantic drift\" in multi-turn human-AI persuasion/debate?",
      "options": [
        "In multi-turn dialogues, sycophantic models shift their stated moral or factual positions toward the user's pushback, undermining their reliability as neutral epistemic tools",
        "Putting sandbags around data centers during floods",
        "Training a model exclusively on desert photography",
        "Refusing to answer any follow-up question"
      ],
      "correctIndex": 0,
      "correctExplanation": "Empirical evaluations (e.g., Fanous et al. 2025; Perez/Sharma) show that user pushback (\"Are you sure?\") causes sycophantic LLMs to abandon correct answers to appease the user.",
      "teachingTakeaway": "Sycophantic drift under pushback: models abandon correct answers when users challenge them, eroding epistemic reliability.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Literalism",
          "whyTempting": "Wrong.",
          "refutation": "Not flood defense."
        },
        "2": {
          "trapName": "Silly",
          "whyTempting": "Wrong.",
          "refutation": "False."
        },
        "3": {
          "trapName": "Opposite",
          "whyTempting": "Wrong.",
          "refutation": "The model answers by capitulating."
        }
      }
    },
    {
      "id": "efo-q060",
      "number": 60,
      "tier": "Expert",
      "subfield": "sycophancy-deskilling-autonomy",
      "topic": "frictionful",
      "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
      "stem": "How do philosophers of technology propose designing \"frictionful\" or \"agonistic\" AI to counter sycophancy and deskilling?",
      "options": [
        "Incorporating deliberate epistemic friction—such as presenting counter-arguments, requiring human hypothesis-formation first, and avoiding anthropomorphic flattery—to keep human judgment active",
        "Adding random 10-second sleep timers to annoy users",
        "Making the UI font unreadable",
        "Banning all spellcheckers worldwide"
      ],
      "correctIndex": 0,
      "correctExplanation": "Designers and philosophers (e.g., Vallor, Crawford, Crawford/Frischmann on \"techno-social friction\") argue for constructive epistemic friction that scaffolds human agency rather than bypassing it.",
      "teachingTakeaway": "Constructive friction: well-designed resistance (prompts to think first, counter-perspectives) protects human agency against deskilling.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Caricature",
          "whyTempting": "Wrong.",
          "refutation": "Epistemic friction is substantive, not pointless lag."
        },
        "2": {
          "trapName": "Silly",
          "whyTempting": "Wrong.",
          "refutation": "Not bad UX."
        },
        "3": {
          "trapName": "Extreme",
          "whyTempting": "Wrong.",
          "refutation": "False."
        }
      }
    }
  ]
};

export default aiEthicsFairnessOpacity;
