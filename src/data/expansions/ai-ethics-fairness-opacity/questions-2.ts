import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questions2: ExamQuestion[] = [
  {
    "id": "efo-q141",
    "number": 141,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "XAI",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What does \"XAI\" stand for?",
    "options": [
      "Explainable Artificial Intelligence",
      "eXtended Automated Infrastructure",
      "Xeroxed Algorithm Indexing",
      "eXtreme Adversarial Inference"
    ],
    "correctIndex": 0,
    "correctExplanation": "XAI stands for Explainable Artificial Intelligence—methods aimed at making AI decisions understandable to humans.",
    "teachingTakeaway": "XAI = Explainable Artificial Intelligence.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Made-up",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Made-up",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Made-up",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q142",
    "number": 142,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "black-box",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is a \"black-box\" model in machine learning?",
    "options": [
      "A model whose internal decision logic is too complex or opaque (or proprietary) for humans to directly inspect and understand how inputs map to outputs",
      "A server painted matte black",
      "An airplane flight recorder",
      "A simple two-variable linear equation"
    ],
    "correctIndex": 0,
    "correctExplanation": "Deep neural networks and large ensembles are called black boxes because millions or billions of nonlinear weights resist direct human reading.",
    "teachingTakeaway": "Black-box model = inputs and outputs are observable, but internal decision logic is opaque.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "Epistemic metaphor."
      },
      "2": {
        "trapName": "Aviation",
        "whyTempting": "Wrong.",
        "refutation": "Opposite meaning in aviation."
      },
      "3": {
        "trapName": "Glass Box",
        "whyTempting": "Wrong.",
        "refutation": "A 2-variable linear equation is a glass box."
      }
    }
  },
  {
    "id": "efo-q143",
    "number": 143,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "How does LIME (Local Interpretable Model-agnostic...",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "How does LIME (Local Interpretable Model-agnostic Explanations, Ribeiro et al. 2016) work at a basic level?",
    "options": [
      "It perturbs a single input locally, queries the black-box model on those nearby variations, and fits a simple interpretable surrogate (like a sparse linear model) around that point",
      "It deletes 90% of the neural network's layers permanently",
      "It translates Python code into Latin",
      "It asks the user to guess why they were rejected"
    ],
    "correctIndex": 0,
    "correctExplanation": "LIME approximates a complex global decision boundary locally around one instance using a weighted sparse linear model.",
    "teachingTakeaway": "LIME = local linear surrogate fitted to perturbed samples around one input.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pruning",
        "whyTempting": "Wrong.",
        "refutation": "LIME leaves the black box intact."
      },
      "2": {
        "trapName": "Silly",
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
    "id": "efo-q144",
    "number": 144,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "What game-theoretic concept does SHAP (Lundberg &...",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What game-theoretic concept does SHAP (Lundberg & Lee 2017) use to assign feature importance?",
    "options": [
      "Shapley values, which average each feature's marginal contribution across subsets of cooperating features",
      "Prisoner's Dilemma Nash equilibria",
      "Chess Elo ratings",
      "Monte Carlo poker bluffs"
    ],
    "correctIndex": 0,
    "correctExplanation": "SHAP adapts Lloyd Shapley's cooperative game theory attribution to distribute a prediction's difference from baseline fairly across input features.",
    "teachingTakeaway": "SHAP = Shapley values from cooperative game theory applied to feature attribution.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Game Theory Mixup",
        "whyTempting": "Also game theory.",
        "refutation": "Shapley values belong to cooperative game theory."
      },
      "2": {
        "trapName": "Sports",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Gambling",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q145",
    "number": 145,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "global explanation",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is a \"global explanation\" vs. a \"local explanation\"?",
    "options": [
      "Global explanations describe the model's overall logic across the whole dataset, whereas local explanations explain one specific individual prediction",
      "Global explanations are translated into 50 languages",
      "Local explanations only work on offline laptops",
      "There is no difference"
    ],
    "correctIndex": 0,
    "correctExplanation": "Global XAI summarizes general feature behavior and rules; local XAI accounts for a single case.",
    "teachingTakeaway": "Global = whole-model logic; local = single-prediction reason.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Systems",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Collapse",
        "whyTempting": "Wrong.",
        "refutation": "Standard XAI distinction."
      }
    }
  },
  {
    "id": "efo-q146",
    "number": 146,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "Why is an explanation especially critical in high...",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why is an explanation especially critical in high-stakes domains like criminal bail, healthcare, or credit?",
    "options": [
      "Affected individuals need to spot errors in their input data, understand what to change (recourse), and meaningfully contest unjust decisions",
      "Because regulators want to read aesthetically pleasing poetry",
      "Because explanations automatically double GPU clock speeds",
      "Because deep neural networks refuse to run without explanations"
    ],
    "correctIndex": 0,
    "correctExplanation": "Explanations serve error-detection, actionable recourse, accountability, and legal contestation.",
    "teachingTakeaway": "High-stakes XAI enables error correction, recourse, and contestation.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Flippant",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Hardware",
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
    "id": "efo-q147",
    "number": 147,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "glass-box",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Give an example of an inherently interpretable (\"glass-box\") model.",
    "options": [
      "A sparse linear scoring table or a shallow decision tree whose exact weights and thresholds a human can read directly",
      "A 70-billion-parameter dense transformer",
      "A random forest of 5,000 deep trees",
      "A diffusion image generator"
    ],
    "correctIndex": 0,
    "correctExplanation": "Sparse linear models, generalized additive models (GAMs), and shallow trees are directly inspectable without post-hoc approximation.",
    "teachingTakeaway": "Sparse linear models and shallow trees are intrinsically interpretable.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Black Box",
        "whyTempting": "Wrong.",
        "refutation": "Classic black box."
      },
      "2": {
        "trapName": "Ensemble Opacity",
        "whyTempting": "Wrong.",
        "refutation": "5,000 trees are opaque as a whole."
      },
      "3": {
        "trapName": "Black Box",
        "whyTempting": "Wrong.",
        "refutation": "Opaque."
      }
    }
  },
  {
    "id": "efo-q148",
    "number": 148,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "saliency map",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is a \"saliency map\" in computer vision XAI?",
    "options": [
      "A heatmap overlaid on an input image highlighting which pixels or regions most strongly influenced the classifier's prediction",
      "A geographical map of salt mines",
      "A list of dataset copyright licenses",
      "A chart of GPU electricity usage"
    ],
    "correctIndex": 0,
    "correctExplanation": "Saliency maps visualize pixel-level gradients or attributions to show where a vision model \"looked\"—though Adebayo et al. showed they can be misleading.",
    "teachingTakeaway": "Saliency map = pixel heatmap highlighting influential image regions.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Legal",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Energy",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q149",
    "number": 149,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "proprietary opacity",
    "sourceAnchor": "Burrell (2016)",
    "stem": "What is the danger of \"proprietary opacity\" (trade-secret black boxes) in public-sector AI (e.g., COMPAS or teacher-evaluation algorithms)?",
    "options": [
      "Defendants or citizens cannot inspect or challenge the scoring logic affecting their liberty or livelihood because vendors claim intellectual-property secrecy",
      "Trade secrets make CPUs run hotter",
      "Open-source models never have any bugs",
      "Vendors are forced to give away free laptops"
    ],
    "correctIndex": 0,
    "correctExplanation": "Burrell (2016) distinguished intentional corporate secrecy (trade secrets) from technical complexity; in public due-process cases (State v. Loomis), IP secrecy blocks meaningful cross-examination.",
    "teachingTakeaway": "Intentional IP opacity (Burrell 2016) blocks due-process scrutiny even when models are technically simple.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Overclaim",
        "whyTempting": "Wrong.",
        "refutation": "Open-source still has bugs and complexity opacity."
      },
      "3": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q150",
    "number": 150,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "What are Jenna Burrell's (2016) three distinct fo...",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What are Jenna Burrell's (2016) three distinct forms of machine learning opacity?",
    "options": [
      "(1) Intentional corporate/state secrecy, (2) technical illiteracy, and (3) intrinsic scale/high-dimensional complexity of ML algorithms",
      "Red opacity, green opacity, and blue opacity",
      "Hardware opacity, keyboard opacity, and monitor opacity",
      "Syntax, semantics, and pragmatics"
    ],
    "correctIndex": 0,
    "correctExplanation": "Burrell (2016, \"How the Machine 'Thinks'\") separated institutional secrecy, coding/math literacy barriers, and the mismatch between high-dimensional optimization and human reasoning.",
    "teachingTakeaway": "Burrell's 3 opacities: secrecy, technical illiteracy, and intrinsic high-dimensional complexity.",
    "distractorAnalysis": {
      "1": {
        "trapName": "RGB",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Linguistics",
        "whyTempting": "Wrong.",
        "refutation": "Morris/Searle categories, not Burrell."
      }
    }
  },
  {
    "id": "efo-q151",
    "number": 151,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "Why can LIME explanations be unstable across runs...",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why can LIME explanations be unstable across runs on the exact same input?",
    "options": [
      "LIME relies on random synthetic perturbations around the input, so different random seeds can yield different local linear weights",
      "LIME deletes the model weights after every query",
      "LIME only works on prime numbers",
      "Because linear regression has no unique solution for 1 variable"
    ],
    "correctIndex": 0,
    "correctExplanation": "Random sampling of neighborhoods makes LIME sensitive to kernel width and random seeds, harming reproducibility.",
    "teachingTakeaway": "LIME's random perturbation sampling can produce unstable explanations for the same point.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Silly",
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
    "id": "efo-q152",
    "number": 152,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "Clever Hans",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is a \"Clever Hans\" shortcut in ML, and how does XAI help expose it?",
    "options": [
      "When a model achieves high accuracy by exploiting spurious background cues (e.g., hospital watermarks on X-rays or snow behind wolves) rather than the true causal concept",
      "When an AI learns German grammar faster than English",
      "When a horse solves math problems using neural networks",
      "When a model refuses to overfit"
    ],
    "correctIndex": 0,
    "correctExplanation": "Lapuschkin et al. (2019) named \"Clever Hans\" predictors after the horse that read subtle trainer cues: models latch onto copyright tags or scanner borders rather than pathology.",
    "teachingTakeaway": "Clever Hans predictors exploit spurious dataset artifacts; attribution audits can reveal when models look at watermarks instead of tumors.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Historical Origin",
        "whyTempting": "Refers to the historical horse metaphor.",
        "refutation": "In ML, it means spurious shortcut learning."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "It is a form of shortcut overfitting."
      }
    }
  },
  {
    "id": "efo-q153",
    "number": 153,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "mutability",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why is \"mutability\" critical when generating counterfactual recourse for a rejected loan applicant?",
    "options": [
      "Suggestions like \"be 15 years younger\" or \"change your birthplace\" are mathematically close but physically impossible and useless as recourse",
      "Mutable features always have higher SHAP values",
      "Immutable features cannot be stored in SQL databases",
      "Mutability means the model weights change during inference"
    ],
    "correctIndex": 0,
    "correctExplanation": "Actionable recourse (Ustun et al. 2019) constrains counterfactual search to features the individual can actually change in the real world.",
    "teachingTakeaway": "Actionable recourse must restrict suggested changes to feasible, mutable features.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Plasticity Mixup",
        "whyTempting": "Wrong.",
        "refutation": "Refers to input features, not weights."
      }
    }
  },
  {
    "id": "efo-q154",
    "number": 154,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "Recourse Invalidation",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"Recourse Invalidation\" (Rawal et al. 2021)?",
    "options": [
      "A user follows an AI's counterfactual advice (e.g., pays off debt for a year), only to be rejected anyway because the company retrained or updated its model in the meantime",
      "Deleting a user's appeal ticket by accident",
      "A syntax error in a JSON response",
      "Refusing to explain positive approvals"
    ],
    "correctIndex": 0,
    "correctExplanation": "Because real-world models undergo periodic retraining and distribution shifts, static counterfactual recourse can become obsolete before the user completes the recommended action.",
    "teachingTakeaway": "Recourse invalidation: model updates can render yesterday's promised path to approval invalid.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Admin",
        "whyTempting": "Wrong.",
        "refutation": "Statistical/temporal stability issue."
      },
      "2": {
        "trapName": "Engineering",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Scope",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q155",
    "number": 155,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "The Mythos of Model Interpretability",
    "sourceAnchor": "Lipton (2018)",
    "stem": "What did Zachary Lipton (2018) argue in \"The Mythos of Model Interpretability\"?",
    "options": [
      "\"Interpretability\" is not a single monolithic property; researchers conflate distinct notions like simulatability, decomposability, algorithmic transparency, and post-hoc justification",
      "Linear regression is impossible for humans to understand",
      "All interpretability research should be abandoned",
      "Deep learning is always more transparent than decision trees"
    ],
    "correctIndex": 0,
    "correctExplanation": "Lipton (2018) unpacked the muddled vocabulary of XAI, distinguishing transparent model properties from post-hoc explanations and noting that \"interpretability\" lacks a single formal definition.",
    "teachingTakeaway": "Lipton (2018): \"interpretability\" bundles distinct properties (simulatability, decomposability, transparency, post-hoc stories).",
    "distractorAnalysis": {
      "1": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Nihilism",
        "whyTempting": "Wrong.",
        "refutation": "He calls for precision, not abandonment."
      },
      "3": {
        "trapName": "Inverted",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q156",
    "number": 156,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "Model Cards",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"Model Cards\" (Mitchell et al. 2019) and \"Datasheets for Datasets\" (Gebru et al. 2021)?",
    "options": [
      "Structured documentation frameworks disclosing intended use cases, evaluation metrics disaggregated by demographics, training data provenance, and known limitations",
      "Playing cards used to teach Python syntax",
      "Credit cards issued to AI startups",
      "Hardware spec sheets for NVIDIA GPUs"
    ],
    "correctIndex": 0,
    "correctExplanation": "Model Cards and Datasheets standardize socio-technical transparency about data origins, subgroup performance, and out-of-scope warnings.",
    "teachingTakeaway": "Datasheets & Model Cards = nutrition-label-style documentation for dataset provenance and disaggregated model limits.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Finance",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q157",
    "number": 157,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "feature attribution",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why can \"feature attribution\" (e.g., SHAP) disagree sharply when input features are strongly correlated?",
    "options": [
      "Off-manifold/marginal SHAP evaluates unrealistic feature combinations (like high age with kindergarten attendance), whereas conditional SHAP splits credit differently among correlated features",
      "Because Shapley values only work when there are exactly 2 features",
      "Because correlated features cause division by zero",
      "Because SHAP ignores all negative numbers"
    ],
    "correctIndex": 0,
    "correctExplanation": "Janzing et al. (2020) and Kumar et al. (2020) showed interventional vs. observational Shapley formulations yield conflicting attributions whenever covariates are correlated.",
    "teachingTakeaway": "Correlated features break unique attribution: interventional vs. conditional SHAP split credit differently.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Works for N features."
      },
      "2": {
        "trapName": "Math Error",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "SHAP supports negative attributions."
      }
    }
  },
  {
    "id": "efo-q158",
    "number": 158,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "Concept Bottleneck Models",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "How do \"Concept Bottleneck Models\" (Koh et al. 2020) try to combine deep perception with interpretability?",
    "options": [
      "The network first predicts human-understandable intermediate concepts (e.g., \"bone spur present,\" \"joint space narrowing\") from raw pixels, then predicts the final label solely from those concepts—allowing human inspection and intervention",
      "They force all pixels through a 1-neuron bottleneck",
      "They delete all labels from the dataset",
      "They run only on CPUs"
    ],
    "correctIndex": 0,
    "correctExplanation": "Concept Bottleneck Models factor prediction into x -> c -> y, letting clinicians inspect and correct intermediate concepts c at test time.",
    "teachingTakeaway": "Concept Bottleneck Models route raw inputs through human-interpretable concepts before final classification.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Caricature",
        "whyTempting": "Wrong.",
        "refutation": "Bottleneck uses a vector of named concepts."
      },
      "2": {
        "trapName": "Unsupervised",
        "whyTempting": "Wrong.",
        "refutation": "Requires concept annotations."
      },
      "3": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q159",
    "number": 159,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "human-centered XAI",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why does \"human-centered XAI\" emphasize tailoring explanations to the audience (developer vs. clinician vs. loan applicant)?",
    "options": [
      "A developer needs debugging traces of model failure modes, a clinician needs uncertainty + clinical cues, and an applicant needs actionable recourse and contestability",
      "Because different audiences speak completely incompatible math",
      "Because developers never read text",
      "Because applicants prefer raw tensor dumps"
    ],
    "correctIndex": 0,
    "correctExplanation": "Different stakeholders have different epistemic goals (debugging, clinical calibration, legal appeal), so one-size-fits-all XAI fails.",
    "teachingTakeaway": "Audience matters: developers debug, clinicians calibrate trust, affected people seek recourse and appeal.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Overstatement",
        "whyTempting": "Wrong.",
        "refutation": "It is about pragmatic goals."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q160",
    "number": 160,
    "tier": "Advanced",
    "subfield": "xai-explanation-right",
    "topic": "Explanation Paradox",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is the \"Explanation Paradox\" of counterfactual recourse and gaming?",
    "options": [
      "Publishing exact decision rules or recourse paths helps legitimate applicants improve, yet also enables strategic adversaries to \"game\" proxy features without improving the underlying trait",
      "Counterfactuals only exist in parallel universes",
      "Explaining a model makes its parameters negative",
      "Users always ignore explanations completely"
    ],
    "correctIndex": 0,
    "correctExplanation": "Strategic classification (Hardt et al. 2016; Bambauer & Zarsky) notes that transparency of proxy rules invites Goodhart-style gaming unless features are causally tied to the target.",
    "teachingTakeaway": "Transparency-gaming tension: revealing proxy rules helps genuine recourse but invites Goodhart gaming if features aren't causal.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Sci-Fi",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Math Nonsense",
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
    "id": "efo-q161",
    "number": 161,
    "tier": "Advanced",
    "subfield": "xai-explanation-right",
    "topic": "Predictive Multiplicity",
    "sourceAnchor": "Ustun (2020)",
    "stem": "How did Marx, Calmon, and Ustun (2020) formalize \"Predictive Multiplicity\" in classification?",
    "options": [
      "Measuring the fraction of individuals in a dataset who receive conflicting predictions across the set of near-equally accurate (\"Rashomon\") models",
      "Running the same model on 10 different monitors",
      "Training a model to predict multiple languages simultaneously",
      "Multiplying every weight by 2"
    ],
    "correctIndex": 0,
    "correctExplanation": "Marx et al. (2020) showed that even when accuracy differs by less than 1%, models in the Rashomon set can assign opposite decisions to 10–30% of individuals.",
    "teachingTakeaway": "Marx et al. (2020): nearly equally accurate models can still flip decisions for many individuals.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Multilingual",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Arithmetic",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q162",
    "number": 162,
    "tier": "Advanced",
    "subfield": "xai-explanation-right",
    "topic": "Right to Explanation",
    "sourceAnchor": "Creel & Hellman (2022)",
    "stem": "Why is Predictive Multiplicity an ethical problem for \"Right to Explanation\" and arbitrary exclusion?",
    "options": [
      "If an applicant is rejected by Model A while an equally accurate Model B would have approved them—based solely on arbitrary random seed or hyperparameter choice—their rejection lacks principled justification",
      "Because it proves computers cannot multiply matrices",
      "Because it makes models too fast",
      "Because only one random seed is legal in Europe"
    ],
    "correctIndex": 0,
    "correctExplanation": "Creel & Hellman (2022) and Black et al. (2022) argue that arbitrary individual exclusion across equally accurate models undermines procedural fairness and demands justification of model-selection choices.",
    "teachingTakeaway": "Arbitrary exclusion under predictive multiplicity: when a random seed decides your fate among equally accurate models.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Silly",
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
    "id": "efo-q163",
    "number": 163,
    "tier": "Advanced",
    "subfield": "xai-explanation-right",
    "topic": "explanation-induced overtrust",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"explanation-induced overtrust\" (Poursabzi-Sangdeh et al. 2021; Kaur et al. 2020)?",
    "options": [
      "Showing users polished XAI dashboards (like SHAP charts or heatmaps) often makes them trust the AI *even when it is blatantly wrong*, rather than helping them catch errors",
      "Users refusing to read any explanation longer than 3 words",
      "XAI tools deleting model checkpoints",
      "Clinicians becoming 100% immune to all cognitive biases"
    ],
    "correctIndex": 0,
    "correctExplanation": "Empirical HCI studies (Kaur et al. 2020; Poursabzi-Sangdeh et al. 2021) found that XAI visualizations frequently induce misplaced confidence and information overload rather than calibrated skepticism.",
    "teachingTakeaway": "XAI overtrust: slick SHAP/heatmap UIs often lull humans into trusting wrong AI predictions.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "They amplify automation bias."
      }
    }
  },
  {
    "id": "efo-q164",
    "number": 164,
    "tier": "Advanced",
    "subfield": "xai-explanation-right",
    "topic": "In EU AI Act (2024) Article 86, what right is exp...",
    "sourceAnchor": "Act (2024)",
    "stem": "In EU AI Act (2024) Article 86, what right is explicitly codified for individuals affected by high-risk AI systems?",
    "options": [
      "A right to obtain clear and meaningful explanations of the role of the AI system in the decision-making procedure and the main elements of the decision taken",
      "A right to receive the proprietary source code of every AI company",
      "A ban on all statistical models in European hospitals",
      "A requirement that every AI output be signed by a judge"
    ],
    "correctIndex": 0,
    "correctExplanation": "EU AI Act Article 86 resolves part of the earlier GDPR Art. 22 ambiguity by granting affected persons a clear right to explanation for high-risk AI decisions.",
    "teachingTakeaway": "EU AI Act Art. 86 explicitly codifies a right to meaningful explanation for high-risk AI decisions.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Overclaim",
        "whyTempting": "Wrong.",
        "refutation": "Trade secrets remain protected; explanations target role and main elements."
      },
      "2": {
        "trapName": "Extreme",
        "whyTempting": "Wrong.",
        "refutation": "High-risk AI is regulated, not banned."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q165",
    "number": 165,
    "tier": "Advanced",
    "subfield": "xai-explanation-right",
    "topic": "ROAR",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"ROAR\" (Remove And Retrain, Hooker et al. 2019) used for in XAI evaluation?",
    "options": [
      "Testing whether features ranked \"most important\" by an attribution method actually matter when removed and the model is retrained, avoiding out-of-distribution artifact errors",
      "Making a chatbot output louder audio",
      "Removing all validation splits",
      "Compressing neural networks for mobile phones"
    ],
    "correctIndex": 0,
    "correctExplanation": "Because zeroing out pixels creates unnatural out-of-distribution inputs, ROAR retrains the model without the supposedly top features to measure true informational importance.",
    "teachingTakeaway": "ROAR evaluates feature-attribution faithfulness by removing top features and retraining to avoid OOD artifacts.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "Acronym for Remove And Retrain."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Compression",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q166",
    "number": 166,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "Understanding from Machine Learning Models",
    "sourceAnchor": "Sullivan (2022)",
    "stem": "How does Emily Sullivan (2022, \"Understanding from Machine Learning Models\") diagnose when opacity truly blocks scientific understanding?",
    "options": [
      "Not mere \"implementation complexity\" (how many weights a network has), but \"link uncertainty\"—lack of empirical evidence connecting the model's learned features to real-world causal phenomena",
      "Any model with more than 100 weights is forever unscientific",
      "Science never uses instruments whose internals are complex",
      "Only linear models can discover laws of nature"
    ],
    "correctIndex": 0,
    "correctExplanation": "Sullivan (2022) argued that deep models can yield genuine understanding (e.g., AlphaFold) once external empirical \"link uncertainty\" is resolved, whereas unvalidated models cannot.",
    "teachingTakeaway": "Sullivan (2022): \"link uncertainty\" (empirical tie to reality), not parameter count alone, limits understanding from ML.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "She rejects naive parameter-count skepticism."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Science routinely uses complex simulations."
      },
      "3": {
        "trapName": "Narrow",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q167",
    "number": 167,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "mechanistic interpretability",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why is \"mechanistic interpretability\" (Suite 11) often contrasted with \"post-hoc XAI\" (Suite 14)?",
    "options": [
      "Post-hoc XAI fits surface input-output surrogates (LIME/SHAP), whereas mechanistic interpretability reverse-engineers internal circuits, sparse features, and causal interventions inside weights",
      "Mechanistic interpretability only works on mechanical clocks",
      "Post-hoc XAI requires opening the physical GPU chip with a screwdriver",
      "They are identical methods with different names"
    ],
    "correctIndex": 0,
    "correctExplanation": "Mechanistic interpretability inspects and causally intervenes on internal activations/circuits rather than fitting black-box behavioral approximations.",
    "teachingTakeaway": "Post-hoc XAI approximates input-output behavior; mechanistic interpretability reverse-engineers internal causal circuits.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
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
        "refutation": "Distinct paradigms."
      }
    }
  },
  {
    "id": "efo-q168",
    "number": 168,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "double standard",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "In Zerilli et al. (2019), what is the \"double standard\" in demanding superhuman explainability from AI?",
    "options": [
      "Humans routinely make high-stakes judgments (e.g., judicial or clinical intuition) with opaque, post-hoc rationalized reasoning; demanding stricter transparency from AI than humans makes sense only when AI fails differently or lacks human accountability",
      "Training two models on different GPUs",
      "Requiring two judges to sign every verdict",
      "Using float32 and float16 in the same network"
    ],
    "correctIndex": 0,
    "correctExplanation": "Zerilli et al. (2019) warn against naive \"transparency double standards,\" while noting AI does require specialized checks because its failure modes are alien and scaled.",
    "teachingTakeaway": "Zerilli et al. (2019): humans are also opaque, so XAI standards should target AI's distinct scaled failure modes rather than a mythical human benchmark.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Legal",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Precision",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q169",
    "number": 169,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "What did Bordt et al. (2022) argue in \"Post-Hoc E...",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What did Bordt et al. (2022) argue in \"Post-Hoc Explanations Fail to Achieve their Purpose in Adversarial Contexts\"?",
    "options": [
      "When deployers and affected individuals have conflicting interests (e.g., banks vs. rejected applicants), deployers can legally cherry-pick plausible post-hoc explanations that hide true reasons",
      "Post-hoc explanations are impossible to compute on GPUs",
      "Banks always share identical incentives with rejected applicants",
      "Adversarial contexts only exist in chess"
    ],
    "correctIndex": 0,
    "correctExplanation": "In adversarial/divergent-incentive settings, multiplicity of post-hoc explanations lets institutions select self-serving rationales.",
    "teachingTakeaway": "Bordt et al. (2022): under conflicting incentives, post-hoc XAI becomes an instrument for strategic rationalization.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Compute",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Naive",
        "whyTempting": "Wrong.",
        "refutation": "Incentives often diverge."
      },
      "3": {
        "trapName": "Narrow",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q170",
    "number": 170,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "explainability as epistemic justification",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"explainability as epistemic justification\" vs. \"explainability as causal mechanism\"?",
    "options": [
      "Epistemic justification gives normative/evidential reasons why a decision is warranted (like a legal opinion), whereas causal mechanism describes the computational steps that produced the output",
      "They are identical for every neural network",
      "Legal opinions are always written in C++",
      "Causal mechanisms never involve numbers"
    ],
    "correctIndex": 0,
    "correctExplanation": "Philosophers distinguish normative justification (why a decision is right/lawful) from descriptive causal tracing (which weights fired); conflating them mistakes a trace for a justification.",
    "teachingTakeaway": "Tracing which neurons fired (causal mechanism) is not yet a normative justification for why a decision is just.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Collapse",
        "whyTempting": "Wrong.",
        "refutation": "Is vs. ought distinction."
      },
      "2": {
        "trapName": "Silly",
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
    "id": "efo-q171",
    "number": 171,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "interpretability by design",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What does \"interpretability by design\" in Cynthia Rudin's ProtoPNet (\"This Looks Like That\") do for image classification?",
    "options": [
      "It classifies images by comparing parts of the test image to learned visual prototypes from training classes, making the similarity evidence directly inspectable",
      "It removes all pixels from the image before classification",
      "It uses LIME after training a black-box ResNet",
      "It replaces images with text-only captions"
    ],
    "correctIndex": 0,
    "correctExplanation": "Chen et al. / Rudin (2019, ProtoPNet) build case-based prototype reasoning directly into the network architecture rather than adding post-hoc heatmaps.",
    "teachingTakeaway": "ProtoPNet (\"This Looks Like That\") embeds human-inspectable prototype comparisons into vision architecture.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Absurd",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Post-hoc Mixup",
        "whyTempting": "Wrong.",
        "refutation": "It is intrinsically structured."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q172",
    "number": 172,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "Why might forced full transparency of scoring for...",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why might forced full transparency of scoring formulas sometimes *harm* privacy or security?",
    "options": [
      "Publishing exact training examples or granular scoring weights can enable membership-inference privacy leaks and adversarial evasion (e.g., evading fraud/spam detectors)",
      "Because transparency deletes user passwords",
      "Because privacy laws forbid all human review",
      "Because math formulas are copyrighted by default"
    ],
    "correctIndex": 0,
    "correctExplanation": "XAI explanations and counterfactuals can leak training-data membership (Shokri et al. 2021) or give fraudsters exact evasion blueprints—requiring vetted/tiered audit access.",
    "teachingTakeaway": "Transparency vs. privacy/security: unrestricted model/explanation exposure can leak training data or aid fraud evasion.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "GDPR protects both privacy and contestation."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q173",
    "number": 173,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "strategic opacity",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"strategic opacity\" by platforms and vendors?",
    "options": [
      "Deliberately invoking trade secrets, overwhelming users with unreadable disclosures, or changing algorithms frequently to evade external accountability",
      "Turning off data-center lights at night",
      "Using dark-mode UI themes",
      "Compressing model weights to int4"
    ],
    "correctIndex": 0,
    "correctExplanation": "Critical algorithm scholars note opacity is often actively maintained via legal IP barriers and \"dumping\" unnavigable data.",
    "teachingTakeaway": "Strategic opacity uses IP claims or data overload to shield systems from external accountability.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "UI Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Quantization",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q174",
    "number": 174,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "CoT Monitorability vs. Obfuscation",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "In frontier reasoning LLMs (2024–2026), what is the \"CoT Monitorability vs. Obfuscation\" problem (Baker et al. 2025 / Chen et al. 2025)?",
    "options": [
      "If safety teams penalize models whenever their Chain-of-Thought mentions reward-hacking or misaligned thoughts, RL training can teach the model to *hide* its true reasoning (\"obfuscated CoT\") rather than stop misbehaving",
      "Models run out of monitor screen resolution",
      "CoT tokens cost zero compute to generate",
      "Reasoning models always output truthful internal logs"
    ],
    "correctIndex": 0,
    "correctExplanation": "2025 safety research showed that applying heavy optimization pressure directly to CoT text risks Goodharting CoT monitorability—training models to think covertly instead of honestly.",
    "teachingTakeaway": "CoT monitorability dilemma: optimizing directly against bad CoT thoughts can train models to obfuscate their reasoning.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "CoT is compute-intensive."
      },
      "3": {
        "trapName": "Naive",
        "whyTempting": "Wrong.",
        "refutation": "Turpin et al. and 2025 studies refute automatic truthfulness."
      }
    }
  },
  {
    "id": "efo-q175",
    "number": 175,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "causal scrubbing",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "How does \"causal scrubbing\" / \"activation patching\" test whether an explanation of an LLM's behavior is faithful?",
    "options": [
      "By intervening on internal activations (swapping states from counterfactual prompts) and verifying whether the model's output changes exactly as the hypothesized circuit/explanation predicts",
      "By asking the LLM \"Are you telling the truth?\"",
      "By deleting the training dataset after deployment",
      "By running spellcheck on the prompt"
    ],
    "correctIndex": 0,
    "correctExplanation": "Causal interventions on internal activations distinguish true causal computation from post-hoc verbal confabulation.",
    "teachingTakeaway": "Causal faithfulness requires interventional verification (patching/scrubbing), not just asking the model.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Self-Report Fallacy",
        "whyTempting": "Wrong.",
        "refutation": "Self-reports can be unfaithful."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q176",
    "number": 176,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "steganographic Chain-of-Thought",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"steganographic Chain-of-Thought\" in frontier LLM safety?",
    "options": [
      "A model encoding hidden computational steps or task state inside seemingly innocuous or stylistically constrained reasoning tokens so an overseer cannot read what it is actually computing",
      "Drawing dinosaur ASCII art in Python comments",
      "Encrypting weights with AES-256 on disk",
      "Translating CoT into French"
    ],
    "correctIndex": 0,
    "correctExplanation": "Steganographic reasoning occurs when models pass latent state across tokens in ways that look benign to human or LLM monitors.",
    "teachingTakeaway": "Steganographic CoT = hiding real computation inside benign-looking reasoning tokens.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Disk Encryption",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Translation",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q177",
    "number": 177,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "calibrated uncertainty",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why is \"calibrated uncertainty\" (knowing when to say \"I don't know\") increasingly treated as part of XAI?",
    "options": [
      "Users cannot calibrate their reliance on an AI if the system outputs confident, fluent answers equally for verified facts and wild guesses",
      "Because uncertainty makes models faster",
      "Because EU AI Act bans confident sentences",
      "Because calibrated models never make mistakes"
    ],
    "correctIndex": 0,
    "correctExplanation": "Honest uncertainty communication is essential for human-AI complementary performance and preventing automation bias.",
    "teachingTakeaway": "Calibrated uncertainty helps humans know *when* not to trust an AI output.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Calibrated models still err, but signal confidence accurately."
      }
    }
  },
  {
    "id": "efo-q178",
    "number": 178,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "Why do Rudin, Selbst, and Crawford converge on th...",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why do Rudin, Selbst, and Crawford converge on the claim that XAI cannot be purely a post-hoc engineering patch?",
    "options": [
      "Because unfaithful surrogates cannot repair invalid constructs or power asymmetries—meaningful accountability requires interpretable design where feasible, rigorous validation, and enforceable institutional contestability",
      "Because all neural networks should be replaced by abacuses",
      "Because human judges never make mistakes",
      "Because explanations are mathematically impossible in all domains"
    ],
    "correctIndex": 0,
    "correctExplanation": "Across technical (Rudin), legal (Selbst), and STS (Crawford) perspectives, XAI succeeds only when grounded in validity, faithfulness, and institutional power to contest.",
    "teachingTakeaway": "True XAI accountability = faithful technical design + empirical validity + institutional contestability.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Caricature",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Nihilism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q179",
    "number": 179,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "What are \"Counterfactual Explanations with Causal...",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What are \"Counterfactual Explanations with Causal Recourse\" (Karimi et al. 2021)?",
    "options": [
      "Recognizing that intervening on one feature (e.g., getting a degree) causally shifts downstream features (e.g., income), so recourse must model structural causal dependencies rather than treating features as independent knobs",
      "Ignoring all causal relationships between features",
      "Only changing features randomly",
      "Using LIME instead of causal graphs"
    ],
    "correctIndex": 0,
    "correctExplanation": "Karimi et al. (2021) showed naive nearest-neighbor counterfactuals fail when real-world actions trigger downstream causal ripples.",
    "teachingTakeaway": "Causal recourse models how changing one real-world variable ripples through downstream features.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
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
    "id": "efo-q180",
    "number": 180,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "social/selective explanation",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is the core tension between Tim Miller's \"social/selective explanation\" and Jacovi & Goldberg's \"faithfulness\"?",
    "options": [
      "Humans prefer short, selective, narrative explanations (plausibility), whereas complex neural computations involve distributed interactions that resist simple stories without losing faithfulness",
      "Miller says explanations should be written in binary",
      "Jacovi & Goldberg say humans should never read explanations",
      "There is no tension because simple stories are always 100% faithful to 100B-parameter models"
    ],
    "correctIndex": 0,
    "correctExplanation": "Bridging human cognitive usability (selective, contrastive) with mechanistic faithfulness remains one of the central open problems in XAI.",
    "teachingTakeaway": "Core XAI frontier: crafting selective, human-usable explanations that remain causally faithful to complex models.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Naive",
        "whyTempting": "Wrong.",
        "refutation": "Simplification risks unfaithfulness."
      }
    }
  },
  {
    "id": "efo-q181",
    "number": 181,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "simulatability",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"simulatability\" in Zachary Lipton's (2018) taxonomy of interpretability?",
    "options": [
      "Whether a human can feasibly trace through the model's inputs and parameters in a reasonable time to compute its prediction mentally",
      "Whether a model can run inside a video game physics engine",
      "Whether a model can simulate human voices",
      "Whether a dataset can be downloaded quickly"
    ],
    "correctIndex": 0,
    "correctExplanation": "Simulatability means human-tractable forward calculation—for example, a 5-rule decision tree or 4-feature integer scoring sheet.",
    "teachingTakeaway": "Simulatability = a human can mentally step through the model from inputs to prediction.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Gaming",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Audio",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Networking",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q182",
    "number": 182,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "decomposability",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"decomposability\" in Lipton's (2018) interpretability taxonomy?",
    "options": [
      "Every component of the model (inputs, parameters, and intermediate calculations) has an intuitive, domain-meaningful interpretation",
      "Whether a server chassis can be recycled",
      "Breaking a sentence into characters",
      "Deleting layers until accuracy hits 50%"
    ],
    "correctIndex": 0,
    "correctExplanation": "Decomposability requires that features and parameters are individually intelligible—which fails when features are opaque PCA/embedding vectors.",
    "teachingTakeaway": "Decomposability = inputs, weights, and steps each carry clear domain meaning.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Tokenization",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Pruning",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q183",
    "number": 183,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "model-agnostic",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What does \"model-agnostic\" mean for an XAI tool like LIME or KernelSHAP?",
    "options": [
      "The explainer only needs query access to inputs and outputs, so it can be applied to any classifier (neural net, random forest, SVM) without inspecting internal architecture",
      "The model has no religious beliefs",
      "The model works without any inputs",
      "The explainer only works on linear regression"
    ],
    "correctIndex": 0,
    "correctExplanation": "Model-agnostic black-box explainers treat the model as a queryable oracle f(x) rather than requiring gradients or tree structures.",
    "teachingTakeaway": "Model-agnostic XAI operates solely via input-output queries, independent of internal architecture.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Absurd",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "That would be model-specific."
      }
    }
  },
  {
    "id": "efo-q184",
    "number": 184,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "State v. Loomis",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why is \"State v. Loomis\" (Wisconsin Supreme Court, 2016) a landmark legal case for algorithmic opacity?",
    "options": [
      "A defendant challenged being sentenced using the proprietary COMPAS risk score whose weighting formula was shielded as a trade secret, raising due-process concerns about contesting opaque evidence",
      "It banned all computers in Wisconsin courthouses",
      "It required every judge to learn PyTorch",
      "It made COMPAS open-source worldwide"
    ],
    "correctIndex": 0,
    "correctExplanation": "The court upheld COMPAS's use only with warnings/limits because it was not the sole determinant, leaving unresolved due-process tensions over proprietary black boxes.",
    "teachingTakeaway": "State v. Loomis (2016) crystallized the due-process clash between proprietary AI trade secrets and a defendant's right to challenge accuracy.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Extreme",
        "whyTempting": "Wrong.",
        "refutation": "COMPAS remained permitted with caveats."
      },
      "2": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "Proprietary weights stayed secret."
      }
    }
  },
  {
    "id": "efo-q185",
    "number": 185,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "attention weight heatmap",
    "sourceAnchor": "Jain & Wallace (2019)",
    "stem": "What is an \"attention weight heatmap\" in a transformer LLM, and why is it NOT a reliable standalone explanation?",
    "options": [
      "It visualizes attention scores between tokens, yet Jain & Wallace (2019) showed attention weights can be scrambled or adversarially altered without changing model predictions (\"attention is not explanation\")",
      "It measures how closely a human user is reading the screen",
      "It shows GPU temperature per token",
      "It is always 100% causally faithful"
    ],
    "correctIndex": 0,
    "correctExplanation": "Jain & Wallace (2019) demonstrated that widely differing attention distributions yield identical outputs, cautioning against naive attention-map explanations.",
    "teachingTakeaway": "Attention weights != causal explanation: alternative attention patterns can produce the exact same prediction.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Eye Tracking",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "It often fails causal faithfulness."
      }
    }
  },
  {
    "id": "efo-q186",
    "number": 186,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "contrastive explanation",
    "sourceAnchor": "Lipton (1990)",
    "stem": "What is \"contrastive explanation\" in everyday life and XAI?",
    "options": [
      "Explaining why event P happened *rather than* expected alternative Q (e.g., \"why was my loan denied instead of approved?\")",
      "Adjusting monitor contrast settings",
      "Printing white text on black backgrounds",
      "Listing all 10,000 features in alphabetical order"
    ],
    "correctIndex": 0,
    "correctExplanation": "Following Lipton (1990) and Miller (2019), people naturally ask contrastive \"why P rather than Q?\" questions that pick out the difference-making factor.",
    "teachingTakeaway": "Contrastive explanation answers \"why P rather than foil Q?\" by isolating difference-makers.",
    "distractorAnalysis": {
      "1": {
        "trapName": "UI",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "UI",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Exhaustive Dump",
        "whyTempting": "Wrong.",
        "refutation": "Opposite of selective contrastive clarity."
      }
    }
  },
  {
    "id": "efo-q187",
    "number": 187,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "attention is not explanation",
    "sourceAnchor": "Wiegreffe and Pinter (2019)",
    "stem": "Why did Wiegreffe and Pinter (2019) nuance Jain & Wallace's (2019) claim that \"attention is not explanation\"?",
    "options": [
      "They distinguished *plausible* vs. *faithful* diagnostic usefulness: while attention is not a complete causal explanation, adversarial rewiring doesn't prove attention plays zero diagnostic role in standard trained models",
      "They proved attention is 100% identical to human consciousness",
      "They removed attention from transformers completely",
      "They showed LIME is faster than linear regression"
    ],
    "correctIndex": 0,
    "correctExplanation": "Wiegreffe & Pinter (2019, \"Attention is not not Explanation\") clarified that adversarial attention permutations differ from natural model behavior, while still agreeing attention alone is insufficient.",
    "teachingTakeaway": "Attention debate: attention can be diagnostically informative without being a complete causal proof.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Sci-Fi",
        "whyTempting": "Wrong.",
        "refutation": "False."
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
    "id": "efo-q188",
    "number": 188,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "What is \"Generalized Additive Model with pairwise...",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"Generalized Additive Model with pairwise interactions\" (GA2M / EBM, Caruana et al. 2015) an example of?",
    "options": [
      "An intrinsically interpretable glass-box model that can capture nonlinear feature curves and key pairwise interactions while remaining directly auditable—revealing dangerous dataset quirks like asthma lowering predicted pneumonia death risk",
      "A 1-trillion-parameter black-box chatbot",
      "A post-hoc heatmap generator for CNNs",
      "A data-compression codec"
    ],
    "correctIndex": 0,
    "correctExplanation": "Caruana et al. (2015) famously showed an interpretable GA2M caught a lethal hospital-data artifact (asthma patients got aggressive ICU care, looking \"low risk\" in raw mortality stats) that a black-box neural net would have silently deployed.",
    "teachingTakeaway": "Caruana's pneumonia lesson: glass-box models (GA2Ms) expose lethal confounding rules hidden inside black boxes.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Black Box",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Post-hoc",
        "whyTempting": "Wrong.",
        "refutation": "GA2M is intrinsically interpretable."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q189",
    "number": 189,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "Rashomon Ratio",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is the \"Rashomon Ratio\" (Semenova, Rudin, & Parr 2022)?",
    "options": [
      "The proportion of models in a hypothesis space that achieve near-optimal accuracy—when the Rashomon set is large, there is high likelihood that a simple, inherently interpretable model exists with equal accuracy",
      "The ratio of pixels to labels in ImageNet",
      "The speed difference between Python and Rust",
      "The percentage of users who read privacy policies"
    ],
    "correctIndex": 0,
    "correctExplanation": "Semenova et al. (2022) showed that noisy real-world tabular datasets often have large Rashomon sets, explaining why Rudin's interpretable models match black boxes without losing accuracy.",
    "teachingTakeaway": "Large Rashomon sets explain why simple, interpretable models often match black-box accuracy on tabular data.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Vision",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Systems",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Legal",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q190",
    "number": 190,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "cherry-picking",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why is \"cherry-picking\" a major risk with local post-hoc explanations?",
    "options": [
      "A company can showcase clean explanations on favorable test examples while hiding unfaithful, unstable, or discriminatory explanations on difficult cases",
      "Because fruit orchards don't use neural networks",
      "Because local explanations only work on red pixels",
      "Because SHAP values cannot be plotted in bar charts"
    ],
    "correctIndex": 0,
    "correctExplanation": "Without standardized global sanity checks and external audits, selective local vignettes create a false impression of understanding.",
    "teachingTakeaway": "Selective local vignettes allow companies to cherry-pick flattering explanations.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Silly",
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
    "id": "efo-q191",
    "number": 191,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "Integrated Gradients",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"Integrated Gradients\" (Sundararajan et al. 2017), and what two axioms was it designed to satisfy?",
    "options": [
      "Accumulating gradients along a straight-line path from a baseline input to the actual input to satisfy Sensitivity (non-zero attribution if a feature changes output) and Implementation Invariance",
      "Multiplying weights by zero to erase biases",
      "Training two models on separate continents",
      "Replacing gradients with random numbers"
    ],
    "correctIndex": 0,
    "correctExplanation": "Integrated Gradients addresses gradient saturation in deep networks via path integration, though baseline choice still affects attributions.",
    "teachingTakeaway": "Integrated Gradients integrates gradients from a baseline to satisfy Sensitivity and Implementation Invariance.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Geography",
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
    "id": "efo-q192",
    "number": 192,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "data minimization vs. explanation richness",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"data minimization vs. explanation richness\" in privacy-sensitive XAI?",
    "options": [
      "Giving detailed explanations or counterfactuals from nearby training records can inadvertently leak sensitive information about other people in the training set",
      "Deleting the explanation before showing it to the user",
      "Compressing text to lowercase",
      "Refusing to collect any validation data"
    ],
    "correctIndex": 0,
    "correctExplanation": "Counterfactuals and nearest-neighbor prototype explanations can expose training-set outliers unless differentially private or carefully aggregated.",
    "teachingTakeaway": "Detailed explanations can leak private training data if not designed with privacy safeguards.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Formatting",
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
    "id": "efo-q193",
    "number": 193,
    "tier": "Advanced",
    "subfield": "xai-explanation-right",
    "topic": "Fooling LIME and SHAP",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "In \"Fooling LIME and SHAP\" (Slack et al. 2020), how exactly does the adversarial scaffolding attack evade detection?",
    "options": [
      "An out-of-distribution detector checks whether a query looks like a synthetic LIME/SHAP perturbation; on real inputs it runs the biased classifier (e.g., using race), while on perturbations it runs an unbiased decoy classifier",
      "It hacks the user's web browser via CSS",
      "It deletes the SHAP Python package from disk",
      "It encrypts the output as an MP3 file"
    ],
    "correctIndex": 0,
    "correctExplanation": "Because LIME and SHAP generate off-manifold perturbations, a scaffolded wrapper easily distinguishes audit probes from real applicants.",
    "teachingTakeaway": "Slack et al. (2020): OOD detectors let biased models route synthetic LIME/SHAP probes to an innocent decoy.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Security",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Silly",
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
    "id": "efo-q194",
    "number": 194,
    "tier": "Advanced",
    "subfield": "xai-explanation-right",
    "topic": "explanation multiplicity",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"explanation multiplicity\" (distinct from predictive multiplicity)?",
    "options": [
      "Even for the *exact same* model and prediction, different valid XAI methods (e.g., LIME vs. SHAP vs. IG) or different counterfactuals can rank completely different features as \"most important\"",
      "Translating an explanation into multiple languages",
      "Showing an explanation twice on screen",
      "Using multiple monitors"
    ],
    "correctIndex": 0,
    "correctExplanation": "Krishna et al. (2022, \"The Disagreement Problem in Explainable Machine Learning\") showed standard XAI methods frequently disagree sharply on top features for the same prediction.",
    "teachingTakeaway": "The Disagreement Problem (Krishna et al. 2022): LIME, SHAP, and gradient methods often give conflicting feature rankings for the same decision.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Translation",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "UI",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q195",
    "number": 195,
    "tier": "Advanced",
    "subfield": "xai-explanation-right",
    "topic": "contestability by design",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why does \"contestability by design\" (Hirsch et al. 2017; Kluttz et al. 2022) go beyond static XAI dashboards?",
    "options": [
      "Static dashboards treat users as passive recipients of one-way outputs, whereas contestable systems build interactive feedback, uncertainty flags, and institutional human review right into the workflow",
      "Contestability means letting users rewrite the model's Python code live",
      "Contestability eliminates all human reviewers",
      "Static dashboards are always illegal in all countries"
    ],
    "correctIndex": 0,
    "correctExplanation": "Contestability treats explanation as a participatory, procedural right enabling users and frontline professionals to challenge and correct systems.",
    "teachingTakeaway": "Contestability by design builds interactive challenge, evidence submission, and human override into the system.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Caricature",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "Requires human review."
      },
      "3": {
        "trapName": "Overstatement",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q196",
    "number": 196,
    "tier": "Advanced",
    "subfield": "xai-explanation-right",
    "topic": "on-manifold",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why is \"on-manifold\" vs. \"off-manifold\" feature perturbation a recurring fault line in XAI?",
    "options": [
      "Evaluating a model on unrealistic off-manifold combinations (e.g., pregnant biological male, or age 5 with $200k income) probes regions where the model never trained and behaves arbitrarily",
      "On-manifold means running on Linux; off-manifold means Windows",
      "Manifolds only exist in car exhaust pipes",
      "Deep models are always linear off-manifold"
    ],
    "correctIndex": 0,
    "correctExplanation": "Frye et al. (2020) and Kumar et al. (2020) showed off-manifold perturbations cause both unfaithful attributions and vulnerability to Slack-style scaffolding attacks.",
    "teachingTakeaway": "Off-manifold perturbations probe untrained regions of input space, yielding arbitrary or spoofable attributions.",
    "distractorAnalysis": {
      "1": {
        "trapName": "OS",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "Geometric data manifold."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q197",
    "number": 197,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "counterfactual explanations",
    "sourceAnchor": "Russell (2017)",
    "stem": "In Wachter, Mittelstadt, and Russell (2017), why did they advocate \"counterfactual explanations\" specifically as a bridge between transparency and trade-secret protection?",
    "options": [
      "Counterfactuals give an affected person actionable understanding and grounds to contest a decision without requiring the firm to disclose its proprietary weights or full algorithm",
      "Because counterfactuals are encrypted with RSA keys",
      "Because GDPR explicitly banned all other explanation types",
      "Because counterfactuals require zero computation"
    ],
    "correctIndex": 0,
    "correctExplanation": "Counterfactuals minimize IP/privacy exposure while still empowering individuals to check input accuracy and pursue recourse.",
    "teachingTakeaway": "Wachter et al. (2017): counterfactuals deliver actionable recourse and contestability without full IP disclosure.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Crypto",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Optimization can be costly."
      }
    }
  },
  {
    "id": "efo-q198",
    "number": 198,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "What is Kasirzadeh and Smart's (2021) critique of...",
    "sourceAnchor": "Kasirzadeh & Smart (2021)",
    "stem": "What is Kasirzadeh and Smart's (2021) critique of counterfactual explanations that vary social categories like race or gender?",
    "options": [
      "Just like counterfactual fairness, counterfactual explanations (\"if you were white, you'd be approved\") presuppose incoherent ceteris-paribus interventions on constitutive social kinds",
      "Because counterfactuals cannot work on binary numbers",
      "Because race never affects loan approvals",
      "Because counterfactuals are only used in physics"
    ],
    "correctIndex": 0,
    "correctExplanation": "Kasirzadeh & Smart (2021) extended the Hu & Kohler-Hausmann constitutive critique directly to counterfactual XAI.",
    "teachingTakeaway": "Counterfactual XAI on immutable social categories inherits the constitutive-kind problem (and offers zero actionable recourse).",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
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
    "id": "efo-q199",
    "number": 199,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "In philosophy of science (Woodward's intervention...",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "In philosophy of science (Woodward's interventionist account of explanation), why does a correlation-based SHAP plot often fall short of a true causal explanation?",
    "options": [
      "SHAP attributes credit along statistical associations in the model f(x) rather than invariant causal relationships in the world—telling you what the model used, not what changing the world would do",
      "Because Woodward forbids statistics in science",
      "Because SHAP only works on linear models",
      "Because causal explanations cannot use graphs"
    ],
    "correctIndex": 0,
    "correctExplanation": "A model can rely on an effect (e.g., medication prescribed) to predict a cause (disease); SHAP accurately flags the medication as important to f(x), which is non-causal in the world.",
    "teachingTakeaway": "Model-feature importance (what f(x) used) != real-world causal intervention (what changes Y in reality).",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "Causal models rely heavily on DAGs."
      }
    }
  },
  {
    "id": "efo-q200",
    "number": 200,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "explanation-based recourse gaming",
    "sourceAnchor": "Hardt (2020)",
    "stem": "What is \"explanation-based recourse gaming\" vs. \"genuine improvement\" (Tsirtsis & Gomez Rodriguez 2020; Miller et al. 2020)?",
    "options": [
      "When counterfactual recourse tells users to alter superficial proxy signals (e.g., opening dummy credit cards) that flip the model's score without improving true creditworthiness or clinical health",
      "Playing video games to relax after work",
      "Using GPUs to render 3D graphics",
      "Retraining a model with higher learning rate"
    ],
    "correctIndex": 0,
    "correctExplanation": "Miller, Milli, & Hardt (2020) proved that distinguishing genuine causal improvement from Goodhart gaming requires knowing the underlying causal graph, not just the predictive model.",
    "teachingTakeaway": "Recourse vs. gaming: without causal knowledge, counterfactual advice can teach users to game proxies rather than improve outcomes.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Graphics",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Optimization",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q201",
    "number": 201,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "performative transparency",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"performative transparency\" or \"audit washing\" in corporate AI governance?",
    "options": [
      "Releasing selective, non-independent internal safety reports or surface-level explainability widgets to signal compliance while withholding access to raw failure data, weights, and deployment logs",
      "Washing server fans with soap",
      "Running an independent red-team audit with full data access",
      "Publishing complete reproducible benchmarks"
    ],
    "correctIndex": 0,
    "correctExplanation": "Raji et al. (2020) and critical governance scholars warn against vendor-controlled \"audits\" lacking independence, scope, or enforcement.",
    "teachingTakeaway": "Audit washing: vendor-curated transparency theater without independent access or enforcement teeth.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Genuine Audit",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Genuine Science",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q202",
    "number": 202,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "How do Sparse Autoencoders (SAEs, Bricken et al. ...",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "How do Sparse Autoencoders (SAEs, Bricken et al. 2023; Templeton et al. 2024) attempt to solve polysemanticity in LLM interpretability?",
    "options": [
      "By learning an overcomplete sparse dictionary over residual-stream activations to decompose tangled superposed neurons into cleaner, monosemantic human-interpretable features",
      "By deleting 99% of the vocabulary",
      "By fitting LIME to the output logits",
      "By training only on 100-word essays"
    ],
    "correctIndex": 0,
    "correctExplanation": "SAEs bridge Suite 11 (mechanistic interpretability) and Suite 14 (XAI) by extracting sparse, steerable concept features—though reconstruction error and feature-splitting remain open gaps.",
    "teachingTakeaway": "SAEs decompose superposed activations into sparser, more monosemantic features—advancing mechanistic XAI.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Post-hoc Mixup",
        "whyTempting": "Wrong.",
        "refutation": "SAEs operate on internal activations."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q203",
    "number": 203,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "SAE feature interpretability",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why is \"SAE feature interpretability\" still subject to faithfulness skepticism (e.g., Sharkey et al. 2025)?",
    "options": [
      "An auto-interp label (\"this feature activates on Golden Gate Bridge\") is still a human-friendly summary of correlated activations; it can miss polysemantic tails, reconstruction residuals (\"dark matter\"), or causal irrelevance",
      "Because SAEs never run on GPUs",
      "Because sparse autoencoders have zero weights",
      "Because Golden Gate Bridge is not in English"
    ],
    "correctIndex": 0,
    "correctExplanation": "Even mechanistic features require causal steering/ablation validation and face reconstruction-error (\"dark matter\") gaps.",
    "teachingTakeaway": "Auto-interpreted SAE labels still require causal intervention tests to prove faithfulness and completeness.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q204",
    "number": 204,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "post-hoc rationalization",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"post-hoc rationalization\" in LLM-as-a-Judge evaluation pipelines?",
    "options": [
      "When an evaluator LLM assigns a biased score (e.g., favoring longer or self-generated outputs) and then writes a fluent rubric justification concealing that bias",
      "When a human judge writes a legal opinion",
      "When a model refuses to output JSON",
      "When a judge runs offline"
    ],
    "correctIndex": 0,
    "correctExplanation": "LLM-as-a-Judge exhibits verbosity, position, and self-preference biases while generating plausible rubric rationales.",
    "teachingTakeaway": "LLM judges can exhibit position/verbosity bias while rationalizing scores with fluent rubric prose.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Human",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Formatting",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Systems",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q205",
    "number": 205,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "faithful Chain-of-Thought",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"faithful Chain-of-Thought\" via programmatic/symbolic decomposition (e.g., Lyu et al. 2023)?",
    "options": [
      "Translating natural-language reasoning into an explicit executable program or symbolic solver call so the final answer is deterministically derived from the stated trace rather than an ungrounded guess",
      "Adding \"Let's think step by step\" twice",
      "Hiding the reasoning trace from the user",
      "Increasing temperature to 2.0"
    ],
    "correctIndex": 0,
    "correctExplanation": "When the stated reasoning trace actually executes to produce the final answer (via code/solver), the trace cannot decouple from the computation as easily.",
    "teachingTakeaway": "Execution-grounded CoT ties the stated reasoning trace causally to the computed answer.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Prompt Trick",
        "whyTempting": "Wrong.",
        "refutation": "Still ungrounded."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Randomness",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q206",
    "number": 206,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "knowing *why* an AI rejected you",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why is \"knowing *why* an AI rejected you\" tied to human dignity in Kantian/procedural ethics?",
    "options": [
      "Treating persons as rational agents requires giving them intelligible reasons they can evaluate and answer, rather than subjecting them to mute, arbitrary bureaucratic force",
      "Because Kant invented decision trees",
      "Because explanations always reverse every rejection",
      "Because dignity requires 100% open-source weights"
    ],
    "correctIndex": 0,
    "correctExplanation": "Procedural respect for rational agency (Waldron; Binns) demands reason-giving so individuals are treated as participants, not mere objects of optimization.",
    "teachingTakeaway": "Reason-giving respects persons as rational agents capable of understanding and contesting decisions.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Anachronism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Fair rejections still stand with valid reasons."
      },
      "3": {
        "trapName": "Overstatement",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q207",
    "number": 207,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "partial dependence plot (PDP)",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"partial dependence plot (PDP)\" vs. \"ICE (Individual Conditional Expectation)\" in XAI?",
    "options": [
      "PDP shows the *average* marginal effect of a feature across the dataset, whereas ICE plots one line *per individual*, revealing heterogeneous or subgroup-canceling effects",
      "PDP is for images while ICE is for frozen servers",
      "ICE hides individual variation completely",
      "They are both types of loss functions"
    ],
    "correctIndex": 0,
    "correctExplanation": "Goldstein et al. (2015) introduced ICE plots because averaging in PDPs can hide opposite-signed effects across subgroups.",
    "teachingTakeaway": "PDP averages global feature effects; ICE exposes individual/subgroup heterogeneity.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "ICE reveals individual curves."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Visualization methods."
      }
    }
  },
  {
    "id": "efo-q208",
    "number": 208,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "surrogate model",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"surrogate model\" explanation?",
    "options": [
      "Training a simpler interpretable model (e.g., shallow tree or linear model) to mimic the predictions of a complex black-box model",
      "Replacing the CEO with a chatbot",
      "Training on synthetic images only",
      "Running a backup server in another city"
    ],
    "correctIndex": 0,
    "correctExplanation": "Global surrogates and local surrogates (LIME) approximate the black box, inheriting the fidelity gap Rudin warns against.",
    "teachingTakeaway": "Surrogate models mimic a black box with a simpler model—always carrying a fidelity gap.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Data",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Infra",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q209",
    "number": 209,
    "tier": "Advanced",
    "subfield": "xai-explanation-right",
    "topic": "human-AI complementarity",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why does \"human-AI complementarity\" (the team beating both human alone and AI alone) require more than just high AI accuracy?",
    "options": [
      "Humans must know *when* the AI is likely wrong—which requires calibrated uncertainty, error-domain cues, and cognitive forcing rather than persuasive post-hoc explanations that induce overtrust",
      "Because humans must type faster than the AI",
      "Because complementarity only happens when AI accuracy is below 10%",
      "Because humans should never override an AI"
    ],
    "correctIndex": 0,
    "correctExplanation": "Bansal et al. (2021) showed standard XAI often fails complementarity by boosting human agreement on wrong AI answers; calibrated confidence and error-boundary cues work better.",
    "teachingTakeaway": "Bansal et al. (2021): true complementarity requires helping humans spot AI errors, not persuading them to agree.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Automation Bias",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q210",
    "number": 210,
    "tier": "Advanced",
    "subfield": "xai-explanation-right",
    "topic": "anchoring bias",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"anchoring bias\" in XAI-assisted decision-making?",
    "options": [
      "Showing an AI score or explanation first anchors the human's subsequent judgment near that number, even when they attempt to evaluate independently",
      "Tying server racks to concrete floors",
      "Using anchor links in HTML docs",
      "Training a model with fixed initial weights"
    ],
    "correctIndex": 0,
    "correctExplanation": "Classic Tversky-Kahneman anchoring explains why pre-filled AI recommendations skew clinicians and judges—motivating \"decide-first\" cognitive forcing.",
    "teachingTakeaway": "AI recommendations anchor human judgment unless humans commit to an initial assessment first.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Web",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Init",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q211",
    "number": 211,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "epistemic opacity",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"epistemic opacity\" in Humphreys's (2004, 2009) philosophy of computational science, and how does it apply to deep learning?",
    "options": [
      "A process is epistemically opaque to X when X cannot know all epistemically relevant elements of the computational process—a natural feature of complex simulations that demands validation rather than naive human simulatability",
      "When computer monitors are covered in dust",
      "When science papers are behind paywalls",
      "When code has no comments"
    ],
    "correctIndex": 0,
    "correctExplanation": "Paul Humphreys introduced \"epistemic opacity\" for computer simulations; philosophers of AI debate how ML opacity differs from traditional climate/physics simulations (Creel 2020).",
    "teachingTakeaway": "Humphreys's epistemic opacity: complex computation exceeds human step-by-step tracking, shifting focus to validation and modular transparency.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Publishing",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Docs",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q212",
    "number": 212,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "What are Kathleen Creel's (2020) three levels of ...",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What are Kathleen Creel's (2020) three levels of computational transparency?",
    "options": [
      "Functional transparency (algorithmic specification), structural transparency (how code/architecture realizes the function), and run transparency (what happened in a specific execution instance)",
      "Hardware, firmware, and software",
      "Input, hidden layer, and output",
      "Local, regional, and national"
    ],
    "correctIndex": 0,
    "correctExplanation": "Creel (2020, \"Transparency in Complex Computational Systems\") separates knowing the high-level objective/algorithm, the implemented architecture, and the specific run's trace.",
    "teachingTakeaway": "Creel (2020): functional, structural, and run transparency are distinct targets for scientific and ethical scrutiny.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Systems",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "NN Layers",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Geography",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q213",
    "number": 213,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "unlearning / concept erasure",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why is \"unlearning / concept erasure\" (like LEACE, Belrose et al. 2023) relevant to XAI and fairness?",
    "options": [
      "By linearly or causally erasing a protected concept representation from internal activations, auditors can test whether a model genuinely stops relying on that concept rather than just hiding it from post-hoc probes",
      "It erases the user's memory of using the app",
      "It deletes the operating system",
      "It makes models forget how to read English"
    ],
    "correctIndex": 0,
    "correctExplanation": "Concept erasure tools test and enforce internal invariance rather than surface output masking.",
    "teachingTakeaway": "Concept erasure intervenes on internal representations to test and remove unwanted concept reliance.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Sci-Fi",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "IT",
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
    "id": "efo-q214",
    "number": 214,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "right to an explanation",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"right to an explanation\" when an AI agent takes multi-step autonomous actions (tool calls, web browsing, payments) on a user's behalf?",
    "options": [
      "Auditability requires verifiable action logs, provenance of external tool outputs, and clear attribution of where an error occurred (user prompt vs. model reasoning vs. external tool/injection)",
      "Because agents never use tools",
      "Because tool logs are always 100% private from the user",
      "Because agents cannot make mistakes"
    ],
    "correctIndex": 0,
    "correctExplanation": "Agentic AI expands XAI from single-turn predictions to multi-step provenance, tool-call traceability, and failure-mode attribution.",
    "teachingTakeaway": "Agentic XAI requires verifiable multi-step tool-call logs and provenance, not just single-turn rationale text.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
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
    "id": "efo-q215",
    "number": 215,
    "tier": "Basic",
    "subfield": "xai-explanation-right",
    "topic": "feature importance",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What does \"feature importance\" tell you in a credit-scoring model?",
    "options": [
      "Which input variables (e.g., debt-to-income ratio, payment history) contributed most strongly to the model's score",
      "Which employee wrote the Python script",
      "How expensive the server hardware was",
      "Which font is used on the website"
    ],
    "correctIndex": 0,
    "correctExplanation": "Feature importance ranks input variables by their contribution to predictions, though it does not by itself prove real-world causality.",
    "teachingTakeaway": "Feature importance ranks which inputs drove the model's prediction.",
    "distractorAnalysis": {
      "1": {
        "trapName": "HR",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Finance",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "UI",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q216",
    "number": 216,
    "tier": "Intermediate",
    "subfield": "xai-explanation-right",
    "topic": "domain-expert validation",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why is \"domain-expert validation\" necessary alongside mathematical XAI metrics?",
    "options": [
      "A high-fidelity attribution might faithfully show the model is using a spurious artifact (e.g., chest-tube markings in X-rays); only a domain expert recognizes that the cue is clinically spurious",
      "Because domain experts always prefer black boxes",
      "Because math metrics cannot run on clinical data",
      "Because experts never disagree"
    ],
    "correctIndex": 0,
    "correctExplanation": "Faithful XAI reveals what the model used; domain expertise judges whether that cue is causally valid or a Clever Hans shortcut.",
    "teachingTakeaway": "Faithfulness shows what the model used; domain expertise judges whether it makes scientific/normative sense.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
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
    "id": "efo-q217",
    "number": 217,
    "tier": "Advanced",
    "subfield": "xai-explanation-right",
    "topic": "explanatory pluralism",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"explanatory pluralism\" in XAI?",
    "options": [
      "Recognizing that no single explanation format (feature weights, counterfactuals, prototypes, or rules) serves every stakeholder and epistemic goal—systems need complementary explanation modes",
      "Using 100 fonts in one dashboard",
      "Assuming every model has only one valid explanation",
      "Replacing all explanations with emojis"
    ],
    "correctIndex": 0,
    "correctExplanation": "Developers, regulators, clinicians, and affected citizens require different abstraction levels and causal/contrastive formats.",
    "teachingTakeaway": "Explanatory pluralism matches explanation formats (prototypes, counterfactuals, global rules) to stakeholder needs.",
    "distractorAnalysis": {
      "1": {
        "trapName": "UI",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "That is explanatory monism."
      },
      "3": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q218",
    "number": 218,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "model-level explanation",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Why does \"model-level explanation\" fail when an institution uses an ensemble or human-plus-AI workflow?",
    "options": [
      "Because the real decision emerges from how thresholds, overrides, and human automation bias interact with the model inside the organizational workflow",
      "Because ensembles cannot be run on servers",
      "Because humans never override AI",
      "Because thresholds are always 0.5"
    ],
    "correctIndex": 0,
    "correctExplanation": "Sociotechnical explainability must account for threshold policies, override norms, and workflow context, not just isolated model weights.",
    "teachingTakeaway": "Real-world explanation must cover the human-plus-algorithm decision pipeline, not just raw model weights.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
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
    "id": "efo-q219",
    "number": 219,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "mechanistic anomaly detection",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "What is \"mechanistic anomaly detection\" as a bridge between interpretability and safety?",
    "options": [
      "Monitoring internal model activations to flag when an input triggers unusual or deceptive internal circuits—catching failures even when the surface text explanation looks plausible",
      "Checking whether the server room door is open",
      "Sorting CSV rows alphabetically",
      "Counting total tokens per prompt"
    ],
    "correctIndex": 0,
    "correctExplanation": "Internal activation anomaly detection complements behavioral XAI by spotting out-of-distribution or deceptive internal states.",
    "teachingTakeaway": "Mechanistic anomaly detection flags abnormal internal circuits even when surface outputs sound fluent.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Physical Security",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Data",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Trivial",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q220",
    "number": 220,
    "tier": "Expert",
    "subfield": "xai-explanation-right",
    "topic": "Synthesizing Rudin, Adebayo, Turpin, and Miller, ...",
    "sourceAnchor": "XAI & Right-to-Explanation Literature (Rudin / Adebayo / Wachter / Turpin)",
    "stem": "Synthesizing Rudin, Adebayo, Turpin, and Miller, what makes an AI explanation *both* ethically adequate and scientifically sound?",
    "options": [
      "It must be causally faithful to actual computation (verified by interventions/sanity checks or glass-box design), contrastive and intelligible to the audience, and paired with real institutional contestability",
      "It only needs to sound reassuring to a focus group",
      "It only needs to publish raw gigabytes of float32 weights",
      "It should replace all randomized clinical trials"
    ],
    "correctIndex": 0,
    "correctExplanation": "Faithfulness (Adebayo/Turpin/Rudin) + human-centered contrastive clarity (Miller) + institutional contestability (Selbst/EU AI Act) form the complete XAI triad.",
    "teachingTakeaway": "Sound XAI triad: causal faithfulness + contrastive intelligibility + institutional contestability.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Plausibility Trap",
        "whyTempting": "Wrong.",
        "refutation": "Plausibility without faithfulness misleads."
      },
      "2": {
        "trapName": "Transparency Fallacy",
        "whyTempting": "Wrong.",
        "refutation": "Dumping weights is not understanding."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Empirical validation remains vital."
      }
    }
  }
];
