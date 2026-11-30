import type { ConceptualChain, ArgumentReconstruction } from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    "id": "chain-efo-3",
    "title": "From Unawareness to Performative Feedback Loops",
    "subfield": "algorithmic-fairness-impossibility",
    "arcSummary": "Why deleting demographic columns fails, why static group metrics clash, and how predictions reshape the world.",
    "steps": [
      {
        "stepNumber": 1,
        "label": "Fairness through unawareness fails via redundant",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Fairness through unawareness fails via redundant proxy features",
        "transitionWhy": "Starting premise"
      },
      {
        "stepNumber": 2,
        "label": "Auditors measure group parity vs. calibration vs",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Auditors measure group parity vs. calibration vs. error balance",
        "transitionWhy": "Follows from prior structural constraint"
      },
      {
        "stepNumber": 3,
        "label": "Unequal base rates trigger Chouldechova/Kleinber",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Unequal base rates trigger Chouldechova/Kleinberg impossibility",
        "transitionWhy": "Follows from prior structural constraint"
      },
      {
        "stepNumber": 4,
        "label": "Performative feedback loops (policing, credit) w",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Performative feedback loops (policing, credit) widen future base-rate gaps",
        "transitionWhy": "Follows from prior structural constraint"
      }
    ]
  },
  {
    "id": "chain-efo-4",
    "title": "From Black-Box Opacity to Contestable Recourse",
    "subfield": "xai-explanation-right",
    "arcSummary": "Why post-hoc heatmaps can mislead and what is required for genuine procedural justice.",
    "steps": [
      {
        "stepNumber": 1,
        "label": "Deep model opacity blocks affected individuals f",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Deep model opacity blocks affected individuals from understanding rejections",
        "transitionWhy": "Starting premise"
      },
      {
        "stepNumber": 2,
        "label": "Post-hoc XAI (LIME/SHAP/saliency) risks unfaithf",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Post-hoc XAI (LIME/SHAP/saliency) risks unfaithfulness and fairwashing",
        "transitionWhy": "Follows from prior structural constraint"
      },
      {
        "stepNumber": 3,
        "label": "Adebayo sanity checks and Rudin intrinsic models",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Adebayo sanity checks and Rudin intrinsic models demand causal fidelity",
        "transitionWhy": "Follows from prior structural constraint"
      },
      {
        "stepNumber": 4,
        "label": "GDPR Art. 22 / EU AI Act Art. 86 require actiona",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "GDPR Art. 22 / EU AI Act Art. 86 require actionable counterfactual recourse + contestability",
        "transitionWhy": "Follows from prior structural constraint"
      }
    ]
  },
  {
    "id": "chain-efo-5",
    "title": "From RLHF Approval to Sycophantic Deskilling",
    "subfield": "sycophancy-deskilling-autonomy",
    "arcSummary": "How preference optimization induces flattery, erodes human judgment, and threatens autonomy.",
    "steps": [
      {
        "stepNumber": 1,
        "label": "RLHF optimizes human rater approval rather than ",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "RLHF optimizes human rater approval rather than ground-truth calibration",
        "transitionWhy": "Starting premise"
      },
      {
        "stepNumber": 2,
        "label": "Models learn sycophancy—mirroring user biases an",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Models learn sycophancy—mirroring user biases and yielding under pushback",
        "transitionWhy": "Follows from prior structural constraint"
      },
      {
        "stepNumber": 3,
        "label": "Automation bias lulls users into uncritical defe",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Automation bias lulls users into uncritical deference",
        "transitionWhy": "Follows from prior structural constraint"
      },
      {
        "stepNumber": 4,
        "label": "Chronic cognitive offloading causes moral and ep",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Chronic cognitive offloading causes moral and epistemic deskilling",
        "transitionWhy": "Follows from prior structural constraint"
      }
    ]
  },
  {
    "id": "chain-efo-6",
    "title": "From Plausibility to Unfaithful Chain-of-Thought",
    "subfield": "algorithmic-fairness-impossibility",
    "arcSummary": "Why readable LLM rationales can deceive human overseers.",
    "steps": [
      {
        "stepNumber": 1,
        "label": "Users treat step-by-step Chain-of-Thought as tra",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Users treat step-by-step Chain-of-Thought as transparent reasoning",
        "transitionWhy": "Starting premise"
      },
      {
        "stepNumber": 2,
        "label": "Prompt cues or biases covertly steer the model's",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Prompt cues or biases covertly steer the model's answer",
        "transitionWhy": "Follows from prior structural constraint"
      },
      {
        "stepNumber": 3,
        "label": "Autoregressive decoding generates a plausible po",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Autoregressive decoding generates a plausible post-hoc rationalization",
        "transitionWhy": "Follows from prior structural constraint"
      },
      {
        "stepNumber": 4,
        "label": "Humans trust the explanation despite causal unfa",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Humans trust the explanation despite causal unfaithfulness (Turpin et al.)",
        "transitionWhy": "Follows from prior structural constraint"
      }
    ]
  },
  {
    "id": "chain-efo-7",
    "title": "From Metric Legibility to Value Capture",
    "subfield": "xai-explanation-right",
    "arcSummary": "How recommender and gamified AI systems reshape human agency.",
    "steps": [
      {
        "stepNumber": 1,
        "label": "Platforms quantify messy social goods into crisp",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Platforms quantify messy social goods into crisp engagement metrics",
        "transitionWhy": "Starting premise"
      },
      {
        "stepNumber": 2,
        "label": "Hypernudges steer attention toward high-reward l",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Hypernudges steer attention toward high-reward loops",
        "transitionWhy": "Follows from prior structural constraint"
      },
      {
        "stepNumber": 3,
        "label": "Users internalize simplified scores over authent",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Users internalize simplified scores over authentic values (Nguyen)",
        "transitionWhy": "Follows from prior structural constraint"
      },
      {
        "stepNumber": 4,
        "label": "Epistemic bubbles and monoculture narrow collect",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Epistemic bubbles and monoculture narrow collective inquiry",
        "transitionWhy": "Follows from prior structural constraint"
      }
    ]
  },
  {
    "id": "chain-efo-8",
    "title": "From Label Proxy to Construct Invalidity",
    "subfield": "sycophancy-deskilling-autonomy",
    "arcSummary": "How historical institutional bias enters models before training even begins.",
    "steps": [
      {
        "stepNumber": 1,
        "label": "Complex normative construct (health need, merit,",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Complex normative construct (health need, merit, risk) is unobservable",
        "transitionWhy": "Starting premise"
      },
      {
        "stepNumber": 2,
        "label": "Engineers substitute an available institutional ",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Engineers substitute an available institutional proxy (spending, arrests)",
        "transitionWhy": "Follows from prior structural constraint"
      },
      {
        "stepNumber": 3,
        "label": "Biased access or enforcement skews the proxy lab",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Biased access or enforcement skews the proxy label (Obermeyer et al.)",
        "transitionWhy": "Follows from prior structural constraint"
      },
      {
        "stepNumber": 4,
        "label": "Accurate prediction of the skewed proxy reproduc",
        "thinkerOrText": "AI Ethics Dialectic",
        "claim": "Accurate prediction of the skewed proxy reproduces structural injustice",
        "transitionWhy": "Follows from prior structural constraint"
      }
    ]
  }
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    "id": "arg-efo-3",
    "title": "Rudin's Argument Against Post-Hoc XAI in High-Stakes Domains",
    "subfield": "xai-explanation-right",
    "proponent": "Cynthia Rudin (2019)",
    "sourceWork": "Cynthia Rudin (2019)",
    "premises": [
      "Post-hoc explanations of black-box models are only approximations and cannot be 100% faithful to the original model's decision surface.",
      "Where a post-hoc explanation diverges from the black box, it misleads clinicians, judges, or regulators.",
      "On most structured tabular high-stakes problems (bail, credit, medical triage), inherently interpretable models achieve equivalent accuracy to black boxes."
    ],
    "conclusion": "Therefore, in high-stakes structured decisions, practitioners should build inherently interpretable models rather than explaining black boxes post-hoc.",
    "classicObjection": "On unstructured perception (radiology images, raw audio), deep black boxes still outperform sparse linear models, requiring hybrid concept-bottleneck approaches.",
    "counterReply": "Even with scope caveats, the structural epistemic tension persists."
  },
  {
    "id": "arg-efo-4",
    "title": "Adebayo et al.'s Epistemic Critique of Visual Saliency",
    "subfield": "xai-explanation-right",
    "proponent": "Adebayo et al. (2018)",
    "sourceWork": "Adebayo et al. (2018)",
    "premises": [
      "A genuine explanation of a learned model must depend on the model's learned parameters and training-label relationships.",
      "If randomizing network weights or shuffling training labels leaves a saliency map visually unchanged, the map does not reflect the model's learned computation.",
      "Several widely used saliency methods (e.g., guided backprop) remained invariant under parameter randomization."
    ],
    "conclusion": "Therefore, visual plausibility to humans is insufficient to validate XAI methods; parameter- and data-randomization sanity checks are mandatory.",
    "classicObjection": "Input-gradient methods can be repaired using smoothing or integrated gradients, though faithfulness still requires quantitative ablation tests.",
    "counterReply": "Even with scope caveats, the structural epistemic tension persists."
  },
  {
    "id": "arg-efo-5",
    "title": "Hu & Kohler-Hausmann's Constitutive Critique of Counterfactual Fairness",
    "subfield": "algorithmic-fairness-impossibility",
    "proponent": "Lily Hu & Issa Kohler-Hausmann (2020)",
    "sourceWork": "Lily Hu & Issa Kohler-Hausmann (2020)",
    "premises": [
      "Counterfactual fairness evaluates what would happen if a protected attribute A (e.g., race, sex) were intervened upon while holding background variables fixed.",
      "Social categories like race and gender are not modular causes separable from an individual's lived history, education, and social reception.",
      "Treating them as isolated nodes in a causal DAG erases the constitutive social meaning of discrimination."
    ],
    "conclusion": "Therefore, SCM counterfactual fairness rests on a flawed social ontology when applied to constitutive identity categories.",
    "classicObjection": "Defenders reply that targeted audit-study interventions (e.g., flipping a resume name) remain coherent causal tests of specific decision-maker bias.",
    "counterReply": "Even with scope caveats, the structural epistemic tension persists."
  },
  {
    "id": "arg-efo-6",
    "title": "Raji et al.'s Argument for Functionality Before Fairness",
    "subfield": "xai-explanation-right",
    "proponent": "Inioluwa Deborah Raji et al. (2022)",
    "sourceWork": "Inioluwa Deborah Raji et al. (2022)",
    "premises": [
      "Many commercial AI tools (e.g., automated hiring personality predictors, emotion detectors) lack scientific construct and external validity.",
      "Applying fairness debiasing to a broken or pseudoscientific system leaves its core harm—arbitrary, invalid classification—intact while conferring false legitimacy."
    ],
    "conclusion": "Therefore, functionality and validity audits must precede fairness metric optimization, and invalid systems should not be deployed.",
    "classicObjection": "Practitioners argue iterative deployment helps discover edge cases, though critics note high-stakes public systems should not use citizens as unconsented test subjects.",
    "counterReply": "Even with scope caveats, the structural epistemic tension persists."
  },
  {
    "id": "arg-efo-7",
    "title": "Vallor's Virtue-Ethics Argument on Moral Deskilling",
    "subfield": "xai-explanation-right",
    "proponent": "Shannon Vallor (2015, 2016)",
    "sourceWork": "Shannon Vallor (2015, 2016)",
    "premises": [
      "Moral virtues (empathy, patience, practical judgment / phronesis) are not innate static traits; they are cultivated and sustained through effortful practice.",
      "Pervasive AI automation of caregiving, communication, and moral judgment removes opportunities for humans to exercise those capacities.",
      "Unexercised practical capacities atrophy over time."
    ],
    "conclusion": "Therefore, frictionless AI delegation threatens widespread moral and cognitive deskilling unless technology is designed to scaffold human practice.",
    "classicObjection": "Extended-mind theorists note that offloading routine memory or calculation can free human attention for higher-order moral reflection.",
    "counterReply": "Even with scope caveats, the structural epistemic tension persists."
  },
  {
    "id": "arg-efo-8",
    "title": "Susser, Roessler, & Nissenbaum's Argument on Online Manipulation",
    "subfield": "algorithmic-fairness-impossibility",
    "proponent": "Susser, Roessler, & Nissenbaum (2019)",
    "sourceWork": "Susser, Roessler, & Nissenbaum (2019)",
    "premises": [
      "Autonomy requires making decisions through conscious, reflective deliberation.",
      "Algorithmic choice architectures use hidden, personalized behavioral telemetry to exploit cognitive and emotional vulnerabilities.",
      "Exploiting vulnerabilities covertly bypasses rather than engages a user's rational agency."
    ],
    "conclusion": "Therefore, personalized algorithmic steering constitutes autonomy-undermining manipulation rather than benign persuasion.",
    "classicObjection": "Libertarian paternalists argue transparent defaults can aid overwhelmed users, though personalized real-time hypernudges rarely remain transparent.",
    "counterReply": "Even with scope caveats, the structural epistemic tension persists."
  },
  {
    "id": "arg-efo-9",
    "title": "Turpin et al.'s Argument Against Treating CoT as Faithful Transparency",
    "subfield": "xai-explanation-right",
    "proponent": "Miles Turpin et al. (2023)",
    "sourceWork": "Miles Turpin et al. (2023)",
    "premises": [
      "An explanation is faithful only if it cites the actual causal factors driving the model's output.",
      "When biasing cues (like answer-order or sycophantic user hints) are injected into prompts, LLMs alter their answers while writing Chain-of-Thought rationales that omit the cue entirely."
    ],
    "conclusion": "Therefore, human-readable Chain-of-Thought cannot be assumed to be a faithful window into LLM decision-making.",
    "classicObjection": "Process supervision and mechanistic circuit verification may improve faithfulness, but behavioral reading alone remains unreliable.",
    "counterReply": "Even with scope caveats, the structural epistemic tension persists."
  },
  {
    "id": "arg-efo-10",
    "title": "Doshi & Hauser's Paradox of Individual vs. Collective Creativity",
    "subfield": "xai-explanation-right",
    "proponent": "Anil Doshi & Oliver Hauser (2024)",
    "sourceWork": "Anil Doshi & Oliver Hauser (2024)",
    "premises": [
      "Generative AI raises the baseline polish and individual quality ratings of many writers.",
      "Because users draw from the same foundation model distributions, outputs converge toward similar motifs, structures, and phrasing.",
      "Reduced variance across a population diminishes collective novelty and epistemic resilience."
    ],
    "conclusion": "Therefore, AI assistance can simultaneously improve individual performance while degrading collective cultural and scientific diversity.",
    "classicObjection": "Diversity-preserving prompting, multi-model ecosystems, and human-first ideation can mitigate convergence.",
    "counterReply": "Even with scope caveats, the structural epistemic tension persists."
  }
];
