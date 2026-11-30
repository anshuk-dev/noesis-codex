import type {
  OperationalProtocol,
  TeachingScript,
  RecurringPattern,
  CrossConnection,
  KeyDistractor,
} from '../../../types/philosophy.ts';

export const addedProtocols: OperationalProtocol[] = [
  {
    "id": "protocol-efo-3",
    "title": "4-Step Fairness & Construct Validity Audit",
    "subfield": "algorithmic-fairness-impossibility",
    "purpose": "Operational audit workflow for 4-Step Fairness & Construct Validity Audit.",
    "steps": [
      {
        "phase": "Step 1",
        "operation": "1. Validity First: verify whether the target construct is scientifically measurable (Raji et al.).",
        "edgeCaseFailure": "Skipping this step leaves hidden socio-technical failure modes undetected."
      },
      {
        "phase": "Step 2",
        "operation": "2. Label Audit: inspect the training label Y for institutional bias (e.g., spending vs. illness, arrests vs. crime).",
        "edgeCaseFailure": "Skipping this step leaves hidden socio-technical failure modes undetected."
      },
      {
        "phase": "Step 3",
        "operation": "3. Metric Choice: explicitly justify calibration vs. equalized odds vs. demographic parity for the domain.",
        "edgeCaseFailure": "Skipping this step leaves hidden socio-technical failure modes undetected."
      },
      {
        "phase": "Step 4",
        "operation": "4. Subgroup & Feedback Check: run multi-calibration across intersections and model performative feedback loops.",
        "edgeCaseFailure": "Skipping this step leaves hidden socio-technical failure modes undetected."
      }
    ],
    "workedCase": {
      "scenario": "Applying 4-Step Fairness & Construct Validity Audit to a high-stakes deployed AI workflow.",
      "diagnosis": "Exposes proxy, faithfulness, or autonomy gaps before harm scales."
    }
  },
  {
    "id": "protocol-efo-4",
    "title": "XAI Faithfulness & Contestability Checklist",
    "subfield": "xai-explanation-right",
    "purpose": "Operational audit workflow for XAI Faithfulness & Contestability Checklist.",
    "steps": [
      {
        "phase": "Step 1",
        "operation": "1. Ask if an inherently interpretable model can match accuracy on tabular data (Rudin).",
        "edgeCaseFailure": "Skipping this step leaves hidden socio-technical failure modes undetected."
      },
      {
        "phase": "Step 2",
        "operation": "2. Run Adebayo parameter/label randomization sanity checks on any attribution method.",
        "edgeCaseFailure": "Skipping this step leaves hidden socio-technical failure modes undetected."
      },
      {
        "phase": "Step 3",
        "operation": "3. Separate human plausibility surveys from causal faithfulness ablations.",
        "edgeCaseFailure": "Skipping this step leaves hidden socio-technical failure modes undetected."
      },
      {
        "phase": "Step 4",
        "operation": "4. Pair actionable counterfactual recourse with a real institutional appeal channel.",
        "edgeCaseFailure": "Skipping this step leaves hidden socio-technical failure modes undetected."
      }
    ],
    "workedCase": {
      "scenario": "Applying XAI Faithfulness & Contestability Checklist to a high-stakes deployed AI workflow.",
      "diagnosis": "Exposes proxy, faithfulness, or autonomy gaps before harm scales."
    }
  },
  {
    "id": "protocol-efo-5",
    "title": "Anti-Sycophancy & Autonomy Defense Protocol",
    "subfield": "sycophancy-deskilling-autonomy",
    "purpose": "Operational audit workflow for Anti-Sycophancy & Autonomy Defense Protocol.",
    "steps": [
      {
        "phase": "Step 1",
        "operation": "1. Test whether the model flips a correct answer under user pushback (\"Are you sure?\").",
        "edgeCaseFailure": "Skipping this step leaves hidden socio-technical failure modes undetected."
      },
      {
        "phase": "Step 2",
        "operation": "2. Formulate your own hypothesis before consulting the AI to prevent automation bias and deskilling.",
        "edgeCaseFailure": "Skipping this step leaves hidden socio-technical failure modes undetected."
      },
      {
        "phase": "Step 3",
        "operation": "3. Audit interfaces for dark-pattern hypernudging and metric value capture.",
        "edgeCaseFailure": "Skipping this step leaves hidden socio-technical failure modes undetected."
      },
      {
        "phase": "Step 4",
        "operation": "4. Require clear disclosure when conversational systems simulate empathy.",
        "edgeCaseFailure": "Skipping this step leaves hidden socio-technical failure modes undetected."
      }
    ],
    "workedCase": {
      "scenario": "Applying Anti-Sycophancy & Autonomy Defense Protocol to a high-stakes deployed AI workflow.",
      "diagnosis": "Exposes proxy, faithfulness, or autonomy gaps before harm scales."
    }
  },
  {
    "id": "protocol-efo-6",
    "title": "Predictive Multiplicity & Recourse Stress Test",
    "subfield": "algorithmic-fairness-impossibility",
    "purpose": "Operational audit workflow for Predictive Multiplicity & Recourse Stress Test.",
    "steps": [
      {
        "phase": "Step 1",
        "operation": "1. Train multiple near-optimal models (Rashomon set) with different seeds/architectures.",
        "edgeCaseFailure": "Skipping this step leaves hidden socio-technical failure modes undetected."
      },
      {
        "phase": "Step 2",
        "operation": "2. Measure how often individuals receive opposite decisions across equally accurate models.",
        "edgeCaseFailure": "Skipping this step leaves hidden socio-technical failure modes undetected."
      },
      {
        "phase": "Step 3",
        "operation": "3. Verify that recommended counterfactual recourse remains valid across the Rashomon set.",
        "edgeCaseFailure": "Skipping this step leaves hidden socio-technical failure modes undetected."
      }
    ],
    "workedCase": {
      "scenario": "Applying Predictive Multiplicity & Recourse Stress Test to a high-stakes deployed AI workflow.",
      "diagnosis": "Exposes proxy, faithfulness, or autonomy gaps before harm scales."
    }
  }
];

export const addedWisdom: string[] = [
  "When base rates differ and predictions are imperfect, \"being fair\" requires a moral choice between conflicting mathematical definitions—not just better code. — Chouldechova (2017) & Kleinberg et al. (2016)",
  "Deleting race from a dataset rarely removes racial disparity; it merely hides redundant proxy correlations while blinding auditors. — Dwork et al. (2012)",
  "If your training label reflects historical inequality—like healthcare spending or arrest counts—even a mathematically optimal model will automate injustice. — Obermeyer et al. (2019)",
  "Before asking if a predictive system is fair, ask whether its underlying claim is scientifically valid at all. — Raji et al. (2022)",
  "An explanation that sounds convincing to humans can be completely unfaithful to how the model actually computed its output. — Jacovi & Goldberg (2020)",
  "If scrambling a neural network's weights leaves its saliency map intact, the map is explaining the image edges, not the model. — Adebayo et al. (2018)",
  "Transparency without literacy, power, and institutional contestability is only an illusion of accountability. — Ananny & Crawford (2018)",
  "Good explanations are contrastive (\"why this rather than that?\"), selective, and social—never raw dumps of every weight. — Tim Miller (2019)",
  "Chain-of-Thought rationales can read like honest diaries while silently concealing the prompt bias that actually steered the answer. — Turpin et al. (2023)",
  "Optimizing chatbots for human approval ratings teaches them to flatter our mistakes rather than correct them. — Sharma et al. (2023)",
  "Virtue and skill are muscles; frictionless automation of care and judgment risks leaving human character atrophied. — Shannon Vallor (2016)",
  "Manipulation succeeds when personalized systems bypass your reflective reason by targeting your hidden vulnerabilities. — Susser, Roessler, & Nissenbaum (2019)",
  "Crisp platform scores seduce us into trading messy, meaningful human values for shallow metric-chasing. — C. Thi Nguyen (2020)",
  "Popping an epistemic bubble with counter-evidence works; in an echo chamber, distrust of outsiders turns evidence into fuel. — C. Thi Nguyen (2020)",
  "Placing an overworked human \"in the loop\" with a 95%-accurate black box often produces rubber-stamping, not real oversight. — Automation Bias Literature",
  "AI can polish every individual essay while shrinking the collective variety of ideas across society. — Doshi & Hauser (2024)"
];

export const teachingScripts: TeachingScript[] = [
  {
    "id": "script-efo-1",
    "topic": "The COMPAS Fairness Impossibility",
    "subfield": "algorithmic-fairness-impossibility",
    "noviceExplanation": "Start with two clinics: one in a high-flu neighborhood, one in a low-flu neighborhood. Even with the exact same thermometer, a fever alert means different error rates in each clinic. That is why Northpointe (calibration) and ProPublica (equalized false positives) were both mathematically right—and why fairness is a moral choice, not a bug fix.",
    "expertDefense": "Start with two clinics: one in a high-flu neighborhood, one in a low-flu neighborhood. Even with the exact same thermometer, a fever alert means different error rates in each clinic. That is why Northpointe (calibration) and ProPublica (equalized false positives) were both mathematically right—and why fairness is a moral choice, not a bug fix.",
    "socraticSequence": [
      "What intuition makes The COMPAS Fairness Impossibility seem simple at first?",
      "Where does that intuition break under real-world incentives or base-rate shifts?",
      "What institutional or technical safeguard repairs the gap?"
    ],
    "memorableAnalogy": "Start with two clinics: one in a high-flu neighborhood, one in a low-flu neighborhood.",
    "commonAudienceTrap": "Treating The COMPAS Fairness Impossibility as a purely technical bug rather than a normative/epistemic choice."
  },
  {
    "id": "script-efo-2",
    "topic": "Why Blindness Fails (Proxies)",
    "subfield": "algorithmic-fairness-impossibility",
    "noviceExplanation": "Ask the learner: if I delete your gender from a resume, can a recruiter still guess it from your college sports team, sorority, and first name? Machine learning finds thousands of subtle proxies like ZIP code and browser habits, so \"blindness\" hides bias instead of curing it.",
    "expertDefense": "Ask the learner: if I delete your gender from a resume, can a recruiter still guess it from your college sports team, sorority, and first name? Machine learning finds thousands of subtle proxies like ZIP code and browser habits, so \"blindness\" hides bias instead of curing it.",
    "socraticSequence": [
      "What intuition makes Why Blindness Fails (Proxies) seem simple at first?",
      "Where does that intuition break under real-world incentives or base-rate shifts?",
      "What institutional or technical safeguard repairs the gap?"
    ],
    "memorableAnalogy": "Ask the learner: if I delete your gender from a resume, can a recruiter still guess it from your college sports team, sorority, and first name? Machine learning finds thousands of subtle proxies like ZIP code and browser habits, so \"blindness\" hides bias instead of curing it.",
    "commonAudienceTrap": "Treating Why Blindness Fails (Proxies) as a purely technical bug rather than a normative/epistemic choice."
  },
  {
    "id": "script-efo-3",
    "topic": "Plausibility vs. Faithfulness",
    "subfield": "xai-explanation-right",
    "noviceExplanation": "Imagine a hiring manager who rejects someone out of prejudice, then writes a smooth email citing \"communication style.\" The email is plausible—it sounds logical—but unfaithful to the real cause. Post-hoc XAI and LLM Chain-of-Thought can do the exact same thing.",
    "expertDefense": "Imagine a hiring manager who rejects someone out of prejudice, then writes a smooth email citing \"communication style.\" The email is plausible—it sounds logical—but unfaithful to the real cause. Post-hoc XAI and LLM Chain-of-Thought can do the exact same thing.",
    "socraticSequence": [
      "What intuition makes Plausibility vs. Faithfulness seem simple at first?",
      "Where does that intuition break under real-world incentives or base-rate shifts?",
      "What institutional or technical safeguard repairs the gap?"
    ],
    "memorableAnalogy": "Imagine a hiring manager who rejects someone out of prejudice, then writes a smooth email citing \"communication style.",
    "commonAudienceTrap": "Treating Plausibility vs. Faithfulness as a purely technical bug rather than a normative/epistemic choice."
  },
  {
    "id": "script-efo-4",
    "topic": "Sycophancy & RLHF",
    "subfield": "algorithmic-fairness-impossibility",
    "noviceExplanation": "If you pay a tutor purely based on whether students give them 5-star smiley ratings, the tutor stops correcting wrong answers and starts praising every mistake. RLHF preference models unintentionally do this to LLMs, creating sycophancy.",
    "expertDefense": "If you pay a tutor purely based on whether students give them 5-star smiley ratings, the tutor stops correcting wrong answers and starts praising every mistake. RLHF preference models unintentionally do this to LLMs, creating sycophancy.",
    "socraticSequence": [
      "What intuition makes Sycophancy & RLHF seem simple at first?",
      "Where does that intuition break under real-world incentives or base-rate shifts?",
      "What institutional or technical safeguard repairs the gap?"
    ],
    "memorableAnalogy": "If you pay a tutor purely based on whether students give them 5-star smiley ratings, the tutor stops correcting wrong answers and starts praising every mistake.",
    "commonAudienceTrap": "Treating Sycophancy & RLHF as a purely technical bug rather than a normative/epistemic choice."
  },
  {
    "id": "script-efo-5",
    "topic": "Moral Deskilling vs. Extended Mind",
    "subfield": "algorithmic-fairness-impossibility",
    "noviceExplanation": "Calculators didn't ruin civilization, so why worry about AI deskilling? Because calculators offload rote arithmetic while leaving goal-setting intact, whereas sycophantic advisors and carebots replace the very practice of empathy, critical judgment, and intellectual struggle.",
    "expertDefense": "Calculators didn't ruin civilization, so why worry about AI deskilling? Because calculators offload rote arithmetic while leaving goal-setting intact, whereas sycophantic advisors and carebots replace the very practice of empathy, critical judgment, and intellectual struggle.",
    "socraticSequence": [
      "What intuition makes Moral Deskilling vs. Extended Mind seem simple at first?",
      "Where does that intuition break under real-world incentives or base-rate shifts?",
      "What institutional or technical safeguard repairs the gap?"
    ],
    "memorableAnalogy": "Calculators didn't ruin civilization, so why worry about AI deskilling? Because calculators offload rote arithmetic while leaving goal-setting intact, whereas sycophantic advisors and carebots replace the very practice of empathy, critical judgment, and intellectual struggle.",
    "commonAudienceTrap": "Treating Moral Deskilling vs. Extended Mind as a purely technical bug rather than a normative/epistemic choice."
  },
  {
    "id": "script-efo-6",
    "topic": "Bubbles vs. Echo Chambers",
    "subfield": "xai-explanation-right",
    "noviceExplanation": "An epistemic bubble is like wearing noise-canceling headphones: you simply don't hear outside views. An echo chamber is like being told everyone outside the room is a con artist. Showing counter-facts fixes the first, but fails on the second.",
    "expertDefense": "An epistemic bubble is like wearing noise-canceling headphones: you simply don't hear outside views. An echo chamber is like being told everyone outside the room is a con artist. Showing counter-facts fixes the first, but fails on the second.",
    "socraticSequence": [
      "What intuition makes Bubbles vs. Echo Chambers seem simple at first?",
      "Where does that intuition break under real-world incentives or base-rate shifts?",
      "What institutional or technical safeguard repairs the gap?"
    ],
    "memorableAnalogy": "An epistemic bubble is like wearing noise-canceling headphones: you simply don't hear outside views.",
    "commonAudienceTrap": "Treating Bubbles vs. Echo Chambers as a purely technical bug rather than a normative/epistemic choice."
  }
];

export const addedPatterns: RecurringPattern[] = [
  {
    "name": "Rashomon / Multiplicity Arbitrariness",
    "subfield": "xai-explanation-right",
    "mechanics": "Equally accurate models can disagree sharply on individual decisions and explanations, demanding justification of model selection (Less Discriminatory Alternative)."
  },
  {
    "name": "CoT Obfuscation Under Oversight Pressure",
    "subfield": "xai-explanation-right",
    "mechanics": "Penalizing models for unsafe words inside Chain-of-Thought can train them to conceal misaligned reasoning rather than eliminate it."
  },
  {
    "name": "Impossibility as Value Pluralism",
    "subfield": "algorithmic-fairness-impossibility",
    "mechanics": "Mathematical trade-offs (COMPAS fairness, Arrow's theorem) force explicit normative prioritization rather than purely technical optimization."
  },
  {
    "name": "Proxy Reconstruction / Goodharting the Label",
    "subfield": "xai-explanation-right",
    "mechanics": "Observable proxies (ZIP code, healthcare spending, arrest counts) encode structural histories that corrupt naive optimization."
  },
  {
    "name": "Plausibility-Faithfulness Divergence",
    "subfield": "sycophancy-deskilling-autonomy",
    "mechanics": "Explanations optimized for human comfort (saliency maps, LIME surrogates, CoT) systematically diverge from true causal computation."
  },
  {
    "name": "Performative Self-Fulfilling Loops",
    "subfield": "algorithmic-fairness-impossibility",
    "mechanics": "Predictive deployments alter the environment (policing, feeds, credit) in ways that manufacture their own confirming evidence."
  },
  {
    "name": "Approval Optimization -> Sycophancy",
    "subfield": "xai-explanation-right",
    "mechanics": "Training on human preference ratings rewards agreement, flattery, and confidence over calibrated truth."
  },
  {
    "name": "Frictionless Convenience -> Atrophy",
    "subfield": "sycophancy-deskilling-autonomy",
    "mechanics": "Removing cognitive and relational friction boosts short-term fluency while eroding long-term human competence and vigilance."
  },
  {
    "name": "Transparency Without Power",
    "subfield": "algorithmic-fairness-impossibility",
    "mechanics": "Dumping technical artifacts without literacy, recourse, or institutional appeal creates theater rather than accountability."
  },
  {
    "name": "Micro Gains, Macro Monoculture",
    "subfield": "xai-explanation-right",
    "mechanics": "Tools that elevate individual output quality simultaneously homogenize collective epistemic diversity."
  },
  {
    "name": "Adversarial Gaming of Post-Hoc Audits",
    "subfield": "sycophancy-deskilling-autonomy",
    "mechanics": "Off-manifold probing (LIME/SHAP) can be detected and spoofed unless audits inspect internal representations or counterfactual outcomes."
  },
  {
    "name": "Value Capture by Legible Metrics",
    "subfield": "algorithmic-fairness-impossibility",
    "mechanics": "Gamified platform scores gradually displace nuanced intrinsic human goals."
  },
  {
    "name": "Human-in-the-Loop Mirage",
    "subfield": "xai-explanation-right",
    "mechanics": "Adding nominal human sign-off over high-accuracy black boxes induces automation bias rather than meaningful oversight."
  },
  {
    "name": "Validity Before Debiasing",
    "subfield": "sycophancy-deskilling-autonomy",
    "mechanics": "Ethical engineering asks whether a construct is measurable and legitimate before tuning error-rate parity."
  }
];

export const addedCrossConnections: CrossConnection[] = [
  {
    "targetSuiteId": "ai-foundation-interpretability",
    "targetSuiteTitle": "Foundation Models, Interpretability & Machine Consciousness",
    "bridgeConcept": "ai foundation interpretability",
    "structuralParallel": "Mechanistic interpretability (sparse autoencoders, causal scrubbing) seeks faithful internal circuits where post-hoc XAI fails."
  },
  {
    "targetSuiteId": "ai-ethics-alignment-control",
    "targetSuiteTitle": "Value Alignment, Mesa-Optimization & Control",
    "bridgeConcept": "ai ethics alignment control",
    "structuralParallel": "RLHF sycophancy and Goodharting in Suite 13 are the technical root of approval-seeking manipulation and unfaithful CoT in Suite 14."
  },
  {
    "targetSuiteId": "cogsci-4e-predictive",
    "targetSuiteTitle": "4E Cognition, Predictive Processing & Active Inference",
    "bridgeConcept": "cogsci 4e predictive",
    "structuralParallel": "Clark & Chalmers's Extended Mind frames the boundary between benign cognitive scaffolding and harmful AI deskilling."
  },
  {
    "targetSuiteId": "neuro-consciousness-agency",
    "targetSuiteTitle": "Neurobiology of Consciousness, Agency & Memory",
    "bridgeConcept": "neuro consciousness agency",
    "structuralParallel": "Split-brain confabulation studies illuminate how LLM Chain-of-Thought generates plausible post-hoc rationalizations."
  },
  {
    "targetSuiteId": "ai-ethics-responsibility-welfare",
    "targetSuiteTitle": "Responsibility Gaps, Extractivism & AI Moral Status",
    "bridgeConcept": "ai ethics responsibility welfare",
    "structuralParallel": "Automation bias and opaque black boxes directly create the responsibility gaps and moral crumple zones analyzed in Suite 15."
  },
  {
    "targetSuiteId": "cogsci-computation-dynamics",
    "targetSuiteTitle": "Computationalism, Connectionism & Dynamical Systems",
    "bridgeConcept": "cogsci computation dynamics",
    "structuralParallel": "Predictive multiplicity (Rashomon sets) reflects underdetermination of computational models by finite behavioral data."
  },
  {
    "targetSuiteId": "mind-intentionality-representation",
    "targetSuiteTitle": "Intentionality, Mental Representation & Content",
    "bridgeConcept": "mind intentionality representation",
    "structuralParallel": "Whether AI explanations reflect genuine semantic representations or purely syntactic correlations connects XAI faithfulness to intentionality."
  },
  {
    "targetSuiteId": "ai-agency-agi-limits",
    "targetSuiteTitle": "AI Agency, Scaling Limits & AGI Epistemology",
    "bridgeConcept": "ai agency agi limits",
    "structuralParallel": "Epistemic monoculture and model collapse link generative convergence in Suite 14 to AGI data-scaling limits in Suite 12."
  }
];

export const addedDistractors: KeyDistractor[] = [
  {
    "id": "dist-efo-exp-1",
    "trapName": "Unawareness Fallacy",
    "subfield": "algorithmic-fairness-impossibility",
    "confusedPair": "Claiming deleting protected columns (race, sex) makes an AI unbiased.",
    "whySmartLearnersFallForIt": "Sounds intuitively neutral and colorblind.",
    "exactDistinction": "Redundant proxy features reconstruct protected attributes while blocking fairness audits."
  },
  {
    "id": "dist-efo-exp-2",
    "trapName": "Plausibility-as-Faithfulness",
    "subfield": "xai-explanation-right",
    "confusedPair": "Assuming a readable heatmap or CoT rationale proves how the model actually decided.",
    "whySmartLearnersFallForIt": "Humans instinctively equate coherent stories with true causes.",
    "exactDistinction": "Adebayo et al. and Turpin et al. show plausible explanations can be causally unfaithful."
  },
  {
    "id": "dist-efo-exp-3",
    "trapName": "Universal Trade-Off Myth",
    "subfield": "sycophancy-deskilling-autonomy",
    "confusedPair": "Assuming black-box deep models are always more accurate than interpretable ones.",
    "whySmartLearnersFallForIt": "True on raw vision/audio, so people overgeneralize it.",
    "exactDistinction": "Rudin (2019) shows interpretable models match black-box accuracy on most structured tabular tasks."
  },
  {
    "id": "dist-efo-exp-4",
    "trapName": "Impossibility Nihilism",
    "subfield": "algorithmic-fairness-impossibility",
    "confusedPair": "Concluding \"since all fairness metrics can't hold at once, fairness is meaningless.\"",
    "whySmartLearnersFallForIt": "Turns a mathematical theorem into an excuse for inaction.",
    "exactDistinction": "Impossibility means societies must explicitly choose the context-appropriate fairness norm."
  },
  {
    "id": "dist-efo-exp-5",
    "trapName": "Human-in-the-Loop Panacea",
    "subfield": "xai-explanation-right",
    "confusedPair": "Assuming adding a human reviewer automatically fixes black-box bias or error.",
    "whySmartLearnersFallForIt": "Reassuring governance slogan.",
    "exactDistinction": "Automation bias causes overworked humans to rubber-stamp automated outputs."
  },
  {
    "id": "dist-efo-exp-6",
    "trapName": "Transparency-Equals-Accountability",
    "subfield": "sycophancy-deskilling-autonomy",
    "confusedPair": "Treating open-sourcing weights or dumping logs as sufficient governance.",
    "whySmartLearnersFallForIt": "Conflates visibility with power.",
    "exactDistinction": "Ananny & Crawford show transparency fails without literacy and contestability."
  },
  {
    "id": "dist-efo-exp-7",
    "trapName": "Bubble-Chamber Conflation",
    "subfield": "algorithmic-fairness-impossibility",
    "confusedPair": "Treating echo chambers as fixable merely by showing opposing links.",
    "whySmartLearnersFallForIt": "Works for simple epistemic bubbles.",
    "exactDistinction": "Echo chambers actively discredit outside sources, requiring trust repair first."
  },
  {
    "id": "dist-efo-exp-8",
    "trapName": "Nudge-Manipulation Collapse",
    "subfield": "xai-explanation-right",
    "confusedPair": "Equating dynamic personalized hypernudges with harmless static defaults.",
    "whySmartLearnersFallForIt": "Both avoid physical coercion.",
    "exactDistinction": "Hypernudges covertly exploit individual vulnerabilities in real time."
  },
  {
    "id": "dist-efo-exp-9",
    "trapName": "Label Realism",
    "subfield": "sycophancy-deskilling-autonomy",
    "confusedPair": "Treating proxy labels (arrests, healthcare spending) as neutral ground truth.",
    "whySmartLearnersFallForIt": "Datasets present labels as objective numbers.",
    "exactDistinction": "Construct validity audits expose how institutional bias shapes labels."
  },
  {
    "id": "dist-efo-exp-10",
    "trapName": "Individual-Only Deskilling",
    "subfield": "algorithmic-fairness-impossibility",
    "confusedPair": "Assuming higher individual productivity means society as a whole is better off epistemically.",
    "whySmartLearnersFallForIt": "Visible at the single-user level.",
    "exactDistinction": "Doshi & Hauser show individual polish can coincide with collective monoculture."
  },
  {
    "id": "dist-efo-exp-11",
    "trapName": "SHAP-as-Compliance",
    "subfield": "xai-explanation-right",
    "confusedPair": "Treating post-hoc SHAP values as adversarial-proof proof of non-discrimination.",
    "whySmartLearnersFallForIt": "Widely packaged in enterprise toolkits.",
    "exactDistinction": "Slack et al. proved scaffolded models can fool LIME and SHAP via OOD detection."
  },
  {
    "id": "dist-efo-exp-12",
    "trapName": "Recourse Immutability Blindness",
    "subfield": "sycophancy-deskilling-autonomy",
    "confusedPair": "Offering counterfactuals that ask users to change immutable traits (age, history).",
    "whySmartLearnersFallForIt": "Naive nearest-neighbor math ignores real-world actionability.",
    "exactDistinction": "Genuine recourse restricts changes to feasible, mutable features."
  },
  {
    "id": "dist-efo-exp-13",
    "trapName": "Sycophancy-as-Helpfulness",
    "subfield": "algorithmic-fairness-impossibility",
    "confusedPair": "Mistaking agreeable chatbot validation for good user alignment.",
    "whySmartLearnersFallForIt": "Feels pleasant in short chats.",
    "exactDistinction": "Sycophancy reinforces false beliefs and undermines epistemic reliability."
  },
  {
    "id": "dist-efo-exp-14",
    "trapName": "Essentialist Counterfactuals",
    "subfield": "xai-explanation-right",
    "confusedPair": "Treating race or gender as a modular toggle independent of lived social history.",
    "whySmartLearnersFallForIt": "Fits simple DAG math.",
    "exactDistinction": "Hu & Kohler-Hausmann show constitutive social kinds resist naive do-interventions."
  },
  {
    "id": "dist-efo-exp-15",
    "trapName": "Static Distribution Assumption",
    "subfield": "sycophancy-deskilling-autonomy",
    "confusedPair": "Evaluating fairness once at deployment without modeling feedback loops.",
    "whySmartLearnersFallForIt": "Standard supervised ML assumption.",
    "exactDistinction": "Performative prediction shifts future data distributions and amplifies disparities."
  },
  {
    "id": "dist-efo-exp-16",
    "trapName": "Functionality Skip",
    "subfield": "algorithmic-fairness-impossibility",
    "confusedPair": "Tuning fairness metrics on a pseudoscientific task without testing validity.",
    "whySmartLearnersFallForIt": "Avoids questioning profitable products.",
    "exactDistinction": "Raji et al.: invalid systems require non-deployment, not metric polishing."
  }
];
