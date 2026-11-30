import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questions1: ExamQuestion[] = [
  {
    "id": "efo-q061",
    "number": 61,
    "tier": "Basic",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "base rate",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What does \"base rate\" mean in algorithmic risk prediction?",
    "options": [
      "The underlying proportion of positive outcomes (e.g., actual re-offense or loan default) in a given group before any model is applied",
      "The minimum salary paid to data annotators",
      "The learning rate hyperparameter of a neural network",
      "The number of layers in a transformer"
    ],
    "correctIndex": 0,
    "correctExplanation": "A group's base rate is P(Y = 1 | A = a), the ground-truth prevalence of the predicted event in that population.",
    "teachingTakeaway": "Base rate = underlying prevalence P(Y=1) in a group.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Labor",
        "whyTempting": "Wrong.",
        "refutation": "Statistical term."
      },
      "2": {
        "trapName": "Optimization",
        "whyTempting": "Wrong.",
        "refutation": "Not learning rate."
      },
      "3": {
        "trapName": "Architecture",
        "whyTempting": "Wrong.",
        "refutation": "Not layer count."
      }
    }
  },
  {
    "id": "efo-q062",
    "number": 62,
    "tier": "Basic",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "False Positive",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "In binary classification, what is a \"False Positive\"?",
    "options": [
      "Predicting the positive/flagged class (e.g., \"high risk\" or \"fraud\") for someone whose true outcome is negative",
      "Predicting a negative outcome for someone whose true outcome is negative",
      "Correctly identifying a high-risk individual",
      "Deleting a column from a CSV file"
    ],
    "correctIndex": 0,
    "correctExplanation": "A false positive occurs when Y_hat = 1 while Y = 0 (e.g., falsely flagging an innocent person as high risk).",
    "teachingTakeaway": "False positive = flagging someone as positive when their true label is negative.",
    "distractorAnalysis": {
      "1": {
        "trapName": "True Negative",
        "whyTempting": "Wrong.",
        "refutation": "That is a true negative."
      },
      "2": {
        "trapName": "True Positive",
        "whyTempting": "Wrong.",
        "refutation": "That is a true positive."
      },
      "3": {
        "trapName": "Preprocessing",
        "whyTempting": "Wrong.",
        "refutation": "Not a confusion-matrix cell."
      }
    }
  },
  {
    "id": "efo-q063",
    "number": 63,
    "tier": "Basic",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Why did Obermeyer et al. (2019) find racial bias ...",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "Why did Obermeyer et al. (2019) find racial bias in a widely used U.S. hospital care-management algorithm?",
    "options": [
      "The algorithm used past healthcare spending as a proxy for medical need, under-scoring Black patients who historically had less healthcare access at the same illness severity",
      "The hospital explicitly wrote a rule subtracting 50 points from Black patients",
      "Black patients refused to fill out any medical forms",
      "The algorithm only accepted handwritten cursive notes"
    ],
    "correctIndex": 0,
    "correctExplanation": "Obermeyer et al. (2019) showed how label-choice bias (cost vs. biological illness) systematically underestimated Black patients' sickness.",
    "teachingTakeaway": "Obermeyer et al. (2019): using healthcare cost as a proxy for health need encodes access disparities as lower illness.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Explicit Animus",
        "whyTempting": "Wrong.",
        "refutation": "Race was excluded from inputs; bias entered via the target label."
      },
      "2": {
        "trapName": "Victim Blame",
        "whyTempting": "Wrong.",
        "refutation": "Structural access barriers drove lower spending."
      },
      "3": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q064",
    "number": 64,
    "tier": "Basic",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "disparate impact",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"disparate impact\" in anti-discrimination law and algorithmic fairness?",
    "options": [
      "A facially neutral policy or algorithm that disproportionately harms members of a protected group without sufficient business or institutional justification",
      "Intentionally writing explicit racial slurs into code",
      "Any model that achieves less than 100% accuracy",
      "Hardware damage caused by server power surges"
    ],
    "correctIndex": 0,
    "correctExplanation": "Disparate impact (Griggs v. Duke Power; Barocas & Selbst 2016) concerns unjustified disproportionate adverse outcomes even without discriminatory intent.",
    "teachingTakeaway": "Disparate impact = unjustified disproportionate harm from facially neutral rules.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Disparate Treatment",
        "whyTempting": "Wrong.",
        "refutation": "Intentional/explicit discrimination is disparate treatment."
      },
      "2": {
        "trapName": "Accuracy Mixup",
        "whyTempting": "Wrong.",
        "refutation": "Imperfect accuracy alone is not disparate impact."
      },
      "3": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "Legal/ethical concept."
      }
    }
  },
  {
    "id": "efo-q065",
    "number": 65,
    "tier": "Basic",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "calibration within groups",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"calibration within groups\" in plain English?",
    "options": [
      "A risk score of 80% means an 80% chance of the event happening regardless of which demographic group a person belongs to",
      "Every demographic group receives an average score of 80%",
      "Monitors in the data center show identical colors",
      "Every applicant is given the same score"
    ],
    "correctIndex": 0,
    "correctExplanation": "Calibration within groups requires P(Y=1 | S=s, A=a) = s across all groups a, so scores carry consistent probabilistic meaning.",
    "teachingTakeaway": "Calibration = a score means the same real-world probability in every group.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Parity Mixup",
        "whyTempting": "Wrong.",
        "refutation": "Equal averages is demographic parity, not calibration."
      },
      "2": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "Not display calibration."
      },
      "3": {
        "trapName": "Trivial",
        "whyTempting": "Wrong.",
        "refutation": "Constant scores destroy discrimination."
      }
    }
  },
  {
    "id": "efo-q066",
    "number": 66,
    "tier": "Basic",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Fairness Through Unawareness",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "Why is \"Fairness Through Unawareness\" (removing protected attributes) generally insufficient?",
    "options": [
      "Correlated proxy variables (like ZIP code, school, or shopping habits) allow machine learning models to infer protected attributes indirectly",
      "Because computers cannot delete columns from tables",
      "Because removing columns always crashes Python",
      "Because protected attributes are never correlated with anything"
    ],
    "correctIndex": 0,
    "correctExplanation": "Redundant encodings mean many non-protected covariates jointly reconstruct race, gender, or class.",
    "teachingTakeaway": "Proxy variables reconstruct deleted protected attributes.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Column deletion is trivial technically."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "Social life creates strong correlations."
      }
    }
  },
  {
    "id": "efo-q067",
    "number": 67,
    "tier": "Basic",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Equal Opportunity",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What does \"Equal Opportunity\" (Hardt et al. 2016) equalize across groups?",
    "options": [
      "The True Positive Rate (the probability that a truly qualified/positive individual receives a positive prediction)",
      "The total number of applicants from each group",
      "The number of neurons in the model",
      "The False Positive Rate only"
    ],
    "correctIndex": 0,
    "correctExplanation": "Equal Opportunity requires P(Y_hat=1 | Y=1, A=a) = P(Y_hat=1 | Y=1, A=b), ensuring equally qualified people have equal chances of selection.",
    "teachingTakeaway": "Equal Opportunity = equal True Positive Rates across groups.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Demographic Parity",
        "whyTempting": "Wrong.",
        "refutation": "That ignores Y=1."
      },
      "2": {
        "trapName": "Architecture",
        "whyTempting": "Wrong.",
        "refutation": "Unrelated."
      },
      "3": {
        "trapName": "FPR Mixup",
        "whyTempting": "Wrong.",
        "refutation": "Equalized Odds adds FPR; Equal Opportunity targets TPR."
      }
    }
  },
  {
    "id": "efo-q068",
    "number": 68,
    "tier": "Basic",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "historical bias",
    "sourceAnchor": "Suresh & Guttag (2021)",
    "stem": "What is \"historical bias\" in training data?",
    "options": [
      "Even accurately measured historical data reflects past societal discrimination, unequal policing, or exclusion that a model will learn to perpetuate",
      "Training a model on data from ancient Rome",
      "Using an outdated version of PyTorch",
      "Forgetting to shuffle the training batch"
    ],
    "correctIndex": 0,
    "correctExplanation": "Suresh & Guttag (2021) define historical bias as existing socio-technical inequities embedded in the world even before sampling or measurement.",
    "teachingTakeaway": "Historical bias: accurate snapshots of an unjust past still teach models to reproduce injustice.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "Refers to structural social history."
      },
      "2": {
        "trapName": "Tooling",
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
    "id": "efo-q069",
    "number": 69,
    "tier": "Basic",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "representation bias",
    "sourceAnchor": "Buolamwini & Gebru (2018)",
    "stem": "What is \"representation bias\" in a facial recognition dataset (Buolamwini & Gebru 2018, Gender Shades)?",
    "options": [
      "When darker-skinned and female faces are severely underrepresented in training/benchmark datasets, causing far higher error rates on those groups",
      "When a dataset contains too many high-resolution photos",
      "When images are stored in PNG instead of JPEG",
      "When every face is centered in the frame"
    ],
    "correctIndex": 0,
    "correctExplanation": "Buolamwini & Gebru (2018) showed commercial facial-analysis classifiers had ~0.8% error on lighter-skinned men vs. up to ~34.7% error on darker-skinned women due to dataset skew.",
    "teachingTakeaway": "Gender Shades (2018): underrepresentation in training/eval sets caused dramatic intersectional accuracy gaps.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Resolution",
        "whyTempting": "Wrong.",
        "refutation": "Not about pixel count."
      },
      "2": {
        "trapName": "Format",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Framing",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q070",
    "number": 70,
    "tier": "Basic",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "intersectionality",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "Why is \"intersectionality\" (Crenshaw; Buolamwini & Gebru) crucial in fairness audits?",
    "options": [
      "A model can appear balanced on \"women\" overall and \"Black people\" overall while still failing catastrophically on Black women specifically",
      "It only applies to traffic-light AI at road intersections",
      "It proves group metrics are always impossible to compute",
      "It requires models to use only linear decision boundaries"
    ],
    "correctIndex": 0,
    "correctExplanation": "Single-axis audits (race alone, gender alone) mask compounding disparities at intersecting identities.",
    "teachingTakeaway": "Single-axis fairness audits miss intersectional subgroup harms.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "Legal/sociological framework by Kimberlé Crenshaw."
      },
      "2": {
        "trapName": "Overstatement",
        "whyTempting": "Wrong.",
        "refutation": "Disaggregated subgroup metrics are computable."
      },
      "3": {
        "trapName": "Geometry",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q071",
    "number": 71,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "In Chouldechova (2017), under what two exceptiona...",
    "sourceAnchor": "Chouldechova (2017)",
    "stem": "In Chouldechova (2017), under what two exceptional conditions CAN calibration and equal false-positive/false-negative rates hold simultaneously?",
    "options": [
      "Either base rates are identical across groups, or the predictor achieves zero error (perfect prediction)",
      "Whenever the neural network has at least 10 hidden layers",
      "Whenever protected attributes are encrypted with SHA-256",
      "Whenever the dataset has more than 1 million rows"
    ],
    "correctIndex": 0,
    "correctExplanation": "Chouldechova's algebraic identity links PPV (calibration), FPR, FNR, and prevalence p; equalizing PPV, FPR, and FNR forces equal p unless FPR = FNR = 0.",
    "teachingTakeaway": "Calibration + error-rate balance requires either equal base rates or 100% accuracy.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Architecture",
        "whyTempting": "Wrong.",
        "refutation": "Algebraic constraint independent of depth."
      },
      "2": {
        "trapName": "Crypto",
        "whyTempting": "Wrong.",
        "refutation": "Irrelevant."
      },
      "3": {
        "trapName": "Sample Size",
        "whyTempting": "Wrong.",
        "refutation": "Holds even for infinite population distributions."
      }
    }
  },
  {
    "id": "efo-q072",
    "number": 72,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "In the COMPAS debate, what fairness criterion did...",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "In the COMPAS debate, what fairness criterion did Northpointe (Equivant) emphasize vs. ProPublica?",
    "options": [
      "Northpointe emphasized calibration within racial groups (same score = same rearrest probability), whereas ProPublica emphasized equalized false-positive/false-negative rates across groups",
      "Northpointe emphasized demographic parity while ProPublica emphasized GPU speed",
      "Northpointe emphasized open-source weights while ProPublica emphasized GDPR",
      "Both emphasized identical metrics and disagreed only on arithmetic"
    ],
    "correctIndex": 0,
    "correctExplanation": "Northpointe defended predictive parity / calibration; ProPublica showed Black non-reoffenders were nearly twice as likely as white non-reoffenders to be labeled high risk.",
    "teachingTakeaway": "COMPAS clash: calibration (Northpointe) vs. error-rate balance (ProPublica).",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Openness",
        "whyTempting": "Wrong.",
        "refutation": "COMPAS was proprietary."
      },
      "3": {
        "trapName": "Collapse",
        "whyTempting": "Wrong.",
        "refutation": "They used incompatible fairness definitions."
      }
    }
  },
  {
    "id": "efo-q073",
    "number": 73,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "allocation harm",
    "sourceAnchor": "Crawford (2017)",
    "stem": "What is \"allocation harm\" vs. \"representational harm\" (Kate Crawford 2017; Barocas et al.)?",
    "options": [
      "Allocation harm occurs when an AI withholds opportunities or resources (loans, bail, jobs), whereas representational harm occurs when AI reinforces demeaning stereotypes or invisibility across groups",
      "Allocation harm only affects CPU memory, while representational harm affects disk storage",
      "Representational harm is always legal, while allocation harm is only aesthetic",
      "They are identical terms for overfitting"
    ],
    "correctIndex": 0,
    "correctExplanation": "Crawford (2017) distinguished material resource distribution harms (allocation) from cultural/symbolic status harms (representation, e.g., stereotypical image search results).",
    "teachingTakeaway": "Allocation harm = unfair resource/opportunity distribution; representational harm = demeaning or erasing groups culturally.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Systems",
        "whyTempting": "Wrong.",
        "refutation": "Sociotechnical taxonomy."
      },
      "2": {
        "trapName": "Inversion",
        "whyTempting": "Wrong.",
        "refutation": "Both are serious ethical harms."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Not overfitting."
      }
    }
  },
  {
    "id": "efo-q074",
    "number": 74,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "What is the main normative limitation of Demograp...",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is the main normative limitation of Demographic Parity in hiring or lending?",
    "options": [
      "It ignores differences in qualification/ground-truth rates and can be satisfied by selecting unqualified members of a disadvantaged group (\"self-fulfilling prophecy\")",
      "It requires equalizing False Positive Rates",
      "It can only be computed on unlabeled text",
      "It guarantees individual fairness automatically"
    ],
    "correctIndex": 0,
    "correctExplanation": "Dwork et al. (2012) noted demographic parity ignores Y and permits hiring unqualified candidates in one group to hit quota parity, hurting both individuals and future base-rate perceptions.",
    "teachingTakeaway": "Demographic parity ignores ground-truth qualifications and does not guarantee individual fairness.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Equalized Odds",
        "whyTempting": "Wrong.",
        "refutation": "Equalized Odds conditions on Y."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Applies to binary decisions."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Group parity can violate individual fairness."
      }
    }
  },
  {
    "id": "efo-q075",
    "number": 75,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Equalized Odds",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "Why is \"Equalized Odds\" strictly stronger than \"Equal Opportunity\"?",
    "options": [
      "Equalized Odds requires equality of BOTH True Positive Rates (Y=1) and False Positive Rates (Y=0) across groups, whereas Equal Opportunity requires only equal True Positive Rates",
      "Equalized Odds requires a larger GPU cluster",
      "Equal Opportunity forbids false negatives completely",
      "Equalized Odds ignores true labels Y"
    ],
    "correctIndex": 0,
    "correctExplanation": "Hardt et al. (2016) defined Equal Opportunity as the Y=1 slice of Equalized Odds.",
    "teachingTakeaway": "Equalized Odds = equal TPR and equal FPR; Equal Opportunity = equal TPR only.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Compute",
        "whyTempting": "Wrong.",
        "refutation": "Statistical definition."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Equalizes TPR, does not make FNR zero."
      },
      "3": {
        "trapName": "Parity Mixup",
        "whyTempting": "Wrong.",
        "refutation": "It conditions on Y."
      }
    }
  },
  {
    "id": "efo-q076",
    "number": 76,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Predictive Parity",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What does \"Predictive Parity\" (equal Positive Predictive Value across groups) measure?",
    "options": [
      "Among individuals predicted positive (Y_hat = 1), the fraction who actually have Y = 1 is equal across demographic groups",
      "Equal overall accuracy across groups",
      "Equal false negative rates across groups",
      "Equal training loss at epoch 1"
    ],
    "correctIndex": 0,
    "correctExplanation": "Predictive parity requires P(Y=1 | Y_hat=1, A=a) = P(Y=1 | Y_hat=1, A=b), closely related to binary calibration.",
    "teachingTakeaway": "Predictive parity = equal precision / PPV across groups.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Accuracy",
        "whyTempting": "Wrong.",
        "refutation": "Overall accuracy mixes TPR and TNR."
      },
      "2": {
        "trapName": "FNR",
        "whyTempting": "Wrong.",
        "refutation": "That is error-rate balance."
      },
      "3": {
        "trapName": "Training",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q077",
    "number": 77,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "What did Lum and Isaac (2016) demonstrate about p...",
    "sourceAnchor": "Lum and Isaac (2016)",
    "stem": "What did Lum and Isaac (2016) demonstrate about predictive policing tools like PredPol?",
    "options": [
      "Training on police-recorded arrest/crime reports creates a runaway feedback loop sending more patrols to over-policed neighborhoods, generating even more arrests that validate the biased model",
      "Predictive policing eliminates all crime within six months",
      "PredPol used satellite thermal imaging of houses",
      "Arrest records are a completely unbiased measure of underlying drug use"
    ],
    "correctIndex": 0,
    "correctExplanation": "Lum & Isaac (2016) simulated PredPol on Oakland drug-use vs. drug-arrest data, showing runaway feedback amplification in historically over-policed areas.",
    "teachingTakeaway": "Lum & Isaac (2016): predictive policing mistakes enforcement data for crime prevalence and amplifies disparities via feedback.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hype",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Sci-Fi",
        "whyTempting": "Wrong.",
        "refutation": "It used historical crime/arrest logs."
      },
      "3": {
        "trapName": "Label Realism",
        "whyTempting": "Wrong.",
        "refutation": "Drug arrests strongly diverge from self-reported drug use."
      }
    }
  },
  {
    "id": "efo-q078",
    "number": 78,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "measurement modeling",
    "sourceAnchor": "Jacobs and Wallach (2021)",
    "stem": "In Jacobs and Wallach (2021), why is \"measurement modeling\" from social science essential to algorithmic fairness?",
    "options": [
      "Many fairness failures stem from mismatch between abstract normative constructs (e.g., \"teacher quality,\" \"risk\") and noisy or biased observable proxies—before modeling even starts",
      "Because social scientists only use ruler measurements",
      "Because measurement theory replaces gradient descent",
      "Because neural networks cannot process integers"
    ],
    "correctIndex": 0,
    "correctExplanation": "Jacobs & Wallach (2021) frame fairness as a construct-validity problem requiring explicit articulation of how latent constructs relate to observed indicators.",
    "teachingTakeaway": "Jacobs & Wallach (2021): fairness requires construct validity—checking how latent concepts map to proxy data.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "Psychometric/social-science measurement theory."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Complements ML optimization."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q079",
    "number": 79,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "pre-processing,",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"pre-processing,\" \"in-processing,\" and \"post-processing\" in fairness mitigation?",
    "options": [
      "Modifying training data/labels (pre), adding fairness constraints to the training loss (in), or adjusting decision thresholds/scores after training (post)",
      "Buying GPUs, plugging them in, and recycling them",
      "Writing prompts, deleting prompts, and saving PDFs",
      "Three stages of hardware cooling"
    ],
    "correctIndex": 0,
    "correctExplanation": "Fairness interventions target either the input data (reweighting/resampling), the objective function (adversarial debiasing/regularization), or output thresholds (Hardt et al. post-processing).",
    "teachingTakeaway": "Fairness interventions happen pre-training (data), in-training (loss), or post-training (thresholds).",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "ML pipeline stages."
      },
      "2": {
        "trapName": "Prompting",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Cooling",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q080",
    "number": 80,
    "tier": "Advanced",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Why can group-specific decision thresholds (a com...",
    "sourceAnchor": "Bent (2019)",
    "stem": "Why can group-specific decision thresholds (a common post-processing fix for Equalized Odds) face legal or ethical challenges?",
    "options": [
      "Using protected attributes explicitly to set different cutoff scores for different groups can trigger disparate-treatment / equal-protection challenges (e.g., Ricci v. DeStefano)",
      "Because computers cannot store two different threshold floats",
      "Because group thresholds always lower accuracy to 0%",
      "Because calibration becomes infinite"
    ],
    "correctIndex": 0,
    "correctExplanation": "Bent (2019) and Kim (2017) highlight the tension in U.S. law between curing disparate impact via race-conscious post-processing and avoiding unlawful disparate treatment.",
    "teachingTakeaway": "Legal tension: race-conscious post-processing fixes disparate impact but risks disparate-treatment challenges.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Systems",
        "whyTempting": "Wrong.",
        "refutation": "Trivial in code; hard in constitutional/employment law."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Usually trades off small accuracy margins."
      },
      "3": {
        "trapName": "Math Nonsense",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q081",
    "number": 81,
    "tier": "Advanced",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "competing math metrics",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is Deborah Hellman's (2020) philosophical critique of treating error-rate parity and predictive parity as symmetrical \"competing math metrics\"?",
    "options": [
      "Different metrics track distinct moral wrongs: predictive parity reflects epistemic belief-formation (what a score means), whereas error-rate disparities reflect who bears the wrongful burden of false accusation or missed opportunity",
      "Hellman argues mathematics has no axioms",
      "Hellman claims all false positives are morally good",
      "Hellman argues computers should flip coins for every court case"
    ],
    "correctIndex": 0,
    "correctExplanation": "Hellman (2020, \"Measuring Algorithmic Fairness\") argues calibration is an epistemic norm about evidence, while false-positive/false-negative ratios govern the moral distribution of error burdens.",
    "teachingTakeaway": "Hellman (2020): calibration is an epistemic norm (evidence); error-rate balance is a distributive-justice norm (who bears error costs).",
    "distractorAnalysis": {
      "1": {
        "trapName": "Absurd",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Caricature",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q082",
    "number": 82,
    "tier": "Advanced",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Fairness Through Awareness",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "How does \"Fairness Through Awareness\" (Dwork et al. 2012) handle the tension between individual fairness and group parity?",
    "options": [
      "It treats individual fairness (Lipschitz similarity) as primary, while allowing fair affirmative transformations (earth-mover adjustments) when historical bias distorts the raw similarity metric",
      "It bans all similarity metrics",
      "It deletes all group labels permanently",
      "It uses only random decision trees"
    ],
    "correctIndex": 0,
    "correctExplanation": "Dwork et al. showed that if the task metric d(x,y) is trusted, Lipschitz fairness prevents group-level gaming; when structural bias skews features, Earth Mover's Distance alignment can bridge groups.",
    "teachingTakeaway": "Dwork et al.: individual Lipschitz fairness prevents tokenism while allowing structured group-metric alignment.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "Similarity metrics are its core."
      },
      "2": {
        "trapName": "Unawareness",
        "whyTempting": "Wrong.",
        "refutation": "Explicitly rejects unawareness."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Not restricted to random trees."
      }
    }
  },
  {
    "id": "efo-q083",
    "number": 83,
    "tier": "Advanced",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "fairness gerrymandering",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"fairness gerrymandering\" (Kearns et al. 2018)?",
    "options": [
      "Satisfying a fairness metric separately on coarse marginal groups (e.g., race alone and gender alone) while violating fairness severely on structured subgroups (e.g., older women of color)",
      "Redrawing U.S. congressional maps with an LLM",
      "Training a model on two different continents",
      "Using too many decimal places in accuracy reports"
    ],
    "correctIndex": 0,
    "correctExplanation": "Kearns et al. (2018) coined \"fairness gerrymandering\" to show that marginal parity hides severe disparities on conjunctions of protected attributes.",
    "teachingTakeaway": "Fairness gerrymandering = passing marginal race and gender checks while failing intersecting subgroups.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Metaphor from redistricting.",
        "refutation": "Refers to subgroup masking."
      },
      "2": {
        "trapName": "Geography",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Formatting",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q084",
    "number": 84,
    "tier": "Advanced",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Framing Trap",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "In Selbst et al. (2019), what is the \"Framing Trap\" in Fair-ML?",
    "options": [
      "Abstracting an algorithmic model away from its surrounding social, legal, and institutional context—assuming fairness is a property of the classifier alone rather than the sociotechnical system",
      "Putting picture frames around computer monitors",
      "Using PyTorch instead of TensorFlow",
      "Forgetting to normalize image pixel values"
    ],
    "correctIndex": 0,
    "correctExplanation": "Selbst et al. (2019, \"Fairness and Abstraction in Sociotechnical Systems\") identified five abstraction traps: framing, portability, formalism, ripple-effect, and solutionism traps.",
    "teachingTakeaway": "Framing Trap (Selbst et al.): fairness belongs to the whole sociotechnical institution, not an isolated classifier.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "STS/Fair-ML concept."
      },
      "2": {
        "trapName": "Tooling",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Preprocessing",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q085",
    "number": 85,
    "tier": "Advanced",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Portability Trap",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is the \"Portability Trap\" identified by Selbst et al. (2019)?",
    "options": [
      "Assuming a \"fair\" model or metric designed for one social/institutional context (e.g., US pretrial bail) can be dropped unchanged into another context (e.g., European hiring or healthcare)",
      "Writing code that runs on both Mac and Linux",
      "Carrying a laptop in a backpack",
      "Using Docker containers for deployment"
    ],
    "correctIndex": 0,
    "correctExplanation": "Because meaning, base rates, legal norms, and proxies are context-dependent, technical fairness solutions are not plug-and-play across domains.",
    "teachingTakeaway": "Portability Trap: fairness solutions are context-bound and break when transplanted blindly across institutions.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Software Engineering",
        "whyTempting": "Sounds like code portability.",
        "refutation": "Refers to social-context portability."
      },
      "2": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "DevOps",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q086",
    "number": 86,
    "tier": "Advanced",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "delayed impact",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"delayed impact\" in Liu et al. (2018)?",
    "options": [
      "Static fairness constraints (like demographic parity or equal opportunity) evaluated at a single step can actually harm the disadvantaged group over time—for example, approving loans that lead to higher default rates and ruined credit",
      "Network latency delaying webpage loads by 200ms",
      "Waiting two weeks for GPU delivery",
      "Running gradient descent with momentum"
    ],
    "correctIndex": 0,
    "correctExplanation": "Liu et al. (2018, \"Delayed Impact of Fair Machine Learning\") proved that myopic one-step fairness constraints can decrease a disadvantaged group's long-term welfare if institutional dynamics are ignored.",
    "teachingTakeaway": "Delayed impact (Liu et al.): myopic one-step fairness can backfire on long-term group welfare.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Networking",
        "whyTempting": "Wrong.",
        "refutation": "Dynamic welfare modeling."
      },
      "2": {
        "trapName": "Logistics",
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
    "id": "efo-q087",
    "number": 87,
    "tier": "Advanced",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "distributive justice",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"distributive justice\" vs. \"procedural justice\" in algorithmic decision-making?",
    "options": [
      "Distributive justice concerns who gets what outcomes and error burdens, whereas procedural justice concerns whether the decision process itself is transparent, unbiased, respectful, and contestable",
      "Distributive justice means running training across distributed GPUs",
      "Procedural justice means writing code in procedural C rather than Python",
      "They are identical concepts in Rawls"
    ],
    "correctIndex": 0,
    "correctExplanation": "Even if outcome statistics look balanced, an opaque, unappealable, humiliating automated process still violates procedural justice (Tyler; Binns 2018).",
    "teachingTakeaway": "Distributive = fair outcomes/errors; procedural = fair, respectful, contestable process.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Systems",
        "whyTempting": "Wrong.",
        "refutation": "Political/legal philosophy."
      },
      "2": {
        "trapName": "Programming",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Collapse",
        "whyTempting": "Wrong.",
        "refutation": "Distinct normative dimensions."
      }
    }
  },
  {
    "id": "efo-q088",
    "number": 88,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Big Data's Disparate Impact,",
    "sourceAnchor": "Barocas and Selbst (2016)",
    "stem": "In Barocas and Selbst (2016), \"Big Data's Disparate Impact,\" why does U.S. Title VII anti-discrimination law struggle to police algorithmic bias?",
    "options": [
      "Algorithms rarely show discriminatory intent (disparate treatment), and under disparate impact doctrine, employers can defend correlated features as a \"business necessity\" if they predict job performance—even when reflecting structural inequality",
      "Because computers are legally classified as immune sovereigns",
      "Because Title VII only covers handwritten paper resumes",
      "Because statistics are inadmissible in U.S. courts"
    ],
    "correctIndex": 0,
    "correctExplanation": "Barocas & Selbst (2016) showed how target-variable definition, training-data skew, and proxy correlations slip past intent-centered law and broad business-necessity defenses.",
    "teachingTakeaway": "Barocas & Selbst (2016): data-driven proxies and \"business necessity\" defenses expose major gaps in anti-discrimination law.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Deployers remain liable."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Applies to digital hiring."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Statistical evidence is central to disparate impact."
      }
    }
  },
  {
    "id": "efo-q089",
    "number": 89,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Performatively Stable",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"Performatively Stable\" vs. \"Performatively Optimal\" equilibrium in Perdomo et al. (2020)?",
    "options": [
      "A performatively stable model is a fixed point where retraining on the induced distribution returns the same model, whereas a performatively optimal model explicitly minimizes loss accounting for how its deployment shifts the distribution",
      "Performatively stable models never use floating-point numbers",
      "They are identical whenever datasets are large",
      "Performatively optimal models forbid any user interaction"
    ],
    "correctIndex": 0,
    "correctExplanation": "Repeated retraining converges to performative stability (a fixed point), which can be suboptimal or socially worse than proactively optimizing over the induced shift D(theta).",
    "teachingTakeaway": "Performative stability (retraining fixed point) != performative optimality (anticipating distribution shift).",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Collapse",
        "whyTempting": "Wrong.",
        "refutation": "They generally differ."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Interaction drives the shift."
      }
    }
  },
  {
    "id": "efo-q090",
    "number": 90,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "ideal-theoretic",
    "sourceAnchor": "Binns (2018)",
    "stem": "Why do Binns (2018) and Fazelpour & Lipton (2020) critique purely \"ideal-theoretic\" fairness metrics in ML?",
    "options": [
      "Borrowing idealized formulas without modeling real-world historical injustice, non-compliance, and institutional power can produce \"non-ideal\" interventions that worsen real-world harm",
      "Because Plato invented gradient descent",
      "Because political philosophy has nothing to say about justice",
      "Because ideal theory forbids using probability"
    ],
    "correctIndex": 0,
    "correctExplanation": "Fazelpour & Lipton (2020) draw on Charles Mills's non-ideal theory: mathematical parity on an unjust baseline can entrench harm unless historical context and institutional incentives are modeled.",
    "teachingTakeaway": "Non-ideal fairness theory: evaluate interventions against real-world institutional power, not frictionless mathematical utopias.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Anachronism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "They bring political philosophy into Fair-ML."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q091",
    "number": 91,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Path-Specific Counterfactual Fairness",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"Path-Specific Counterfactual Fairness\" (Nabi & Shpitser 2018; Chiappa 2019)?",
    "options": [
      "A refinement of causal fairness that blocks only unfair causal pathways from a protected attribute to the decision while allowing morally legitimate mediating pathways",
      "Forcing every user to walk the same physical path to an office",
      "Removing all edges from a causal graph",
      "Optimizing only shortest-path routing in networks"
    ],
    "correctIndex": 0,
    "correctExplanation": "Rather than banning all influence of A, path-specific fairness distinguishes illegitimate pathways (e.g., direct prejudice) from legitimate task-relevant mediators, though defining \"legitimate\" remains normative.",
    "teachingTakeaway": "Path-specific fairness isolates illegitimate causal pathways from A to Y_hat rather than blocking all paths.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "Causal DAG pathways."
      },
      "2": {
        "trapName": "Trivial",
        "whyTempting": "Wrong.",
        "refutation": "Removes causal structure."
      },
      "3": {
        "trapName": "Networking",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q092",
    "number": 92,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "cost of fairness",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What does Corbett-Davies et al. (2017) show about the \"cost of fairness\" when maximizing public safety subject to parity constraints?",
    "options": [
      "Imposing demographic parity or equalized-odds constraints forces decision-makers away from a single uniform risk threshold, creating a quantifiable trade-off with immediate aggregate utility/safety",
      "Fairness constraints always increase short-term predictive accuracy",
      "Uniform risk thresholds satisfy all three fairness definitions at once",
      "Cost of fairness only refers to AWS cloud billing"
    ],
    "correctIndex": 0,
    "correctExplanation": "Corbett-Davies et al. (2017) proved that maximizing immediate expected utility uses group-blind risk thresholds (calibration), whereas parity constraints require group-specific thresholds.",
    "teachingTakeaway": "Corbett-Davies et al.: uniform risk thresholds maximize immediate calibration/utility but violate error-rate and parity constraints when base rates differ.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Wishful Thinking",
        "whyTempting": "Wrong.",
        "refutation": "Adding constraints cannot raise unconstrained optimum."
      },
      "2": {
        "trapName": "Impossibility Denial",
        "whyTempting": "Wrong.",
        "refutation": "Violates impossibility."
      },
      "3": {
        "trapName": "Finance",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q093",
    "number": 93,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Algorithmic Monoculture",
    "sourceAnchor": "Kleinberg and Raghavan (2021)",
    "stem": "What is \"Algorithmic Monoculture\" in Kleinberg and Raghavan (2021)?",
    "options": [
      "When many independent institutions (e.g., all major employers) adopt the same foundation model or scoring vendor, a single applicant rejected by one is systematically rejected by all (\"systemic exclusion\")",
      "Training a model exclusively on agricultural crop photos",
      "Running only one GPU per data center",
      "Using a single programming language for web apps"
    ],
    "correctIndex": 0,
    "correctExplanation": "Kleinberg & Raghavan (2021) proved that even if a shared algorithm is slightly more accurate individually, monoculture correlates errors across institutions and can worsen social welfare.",
    "teachingTakeaway": "Algorithmic monoculture: shared models correlate errors across gatekeepers, locking out capable outliers everywhere.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "Metaphor from ecology."
      },
      "2": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Tooling",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q094",
    "number": 94,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Levelling Down",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is the \"Levelling Down\" objection in algorithmic fairness (Mittelstadt et al. 2023; Zietlow et al. 2022)?",
    "options": [
      "Achieving equal error rates or equal accuracy across groups by degrading performance on the advantaged group without improving outcomes for the disadvantaged group",
      "Flattening uneven server-room floors",
      "Reducing model parameter count via quantization",
      "Lowering learning rates at the end of training"
    ],
    "correctIndex": 0,
    "correctExplanation": "Mittelstadt et al. (2023) warned that naive parity constraints in healthcare or vision can satisfy \"equal accuracy\" by harming better-served groups while helping nobody.",
    "teachingTakeaway": "Levelling down: achieving parity by making advantaged groups worse off without helping disadvantaged groups.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "Parfitian egalitarian objection."
      },
      "2": {
        "trapName": "Compression",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "LR Schedule",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q095",
    "number": 95,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Multi-calibration",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "How does \"Multi-calibration\" (Hébert-Johnson et al. 2018) connect to \"Omniprediction\" (Gopalan et al. 2022)?",
    "options": [
      "A single multi-calibrated predictor can simultaneously yield near-optimal decisions for many downstream loss functions and decision-makers without retraining for each objective",
      "It proves all neural networks are conscious",
      "It eliminates the need for any training data",
      "It allows calibration and equalized odds to hold simultaneously with unequal base rates"
    ],
    "correctIndex": 0,
    "correctExplanation": "Gopalan et al. (2022) showed multi-calibration implies omniprediction across broad classes of convex loss functions, unifying subgroup fairness with downstream utility.",
    "teachingTakeaway": "Multi-calibration powers omniprediction: one subgroup-calibrated predictor serves diverse downstream objectives.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Sci-Fi",
        "whyTempting": "Wrong.",
        "refutation": "Statistical learning theory."
      },
      "2": {
        "trapName": "Absurd",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Impossibility Violation",
        "whyTempting": "Wrong.",
        "refutation": "Impossibility with error balance remains."
      }
    }
  },
  {
    "id": "efo-q096",
    "number": 96,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "covert dialect bias",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "Why does \"covert dialect bias\" in LLMs (Hofmann et al. 2024) evade standard overt-toxicity filters?",
    "options": [
      "Even when LLMs refuse overt racial slurs after RLHF, they still assign harsher criminality, lower-prestige jobs, or worse verdicts to speakers of African American English (AAE) compared to Standard American English",
      "Because LLMs cannot tokenize dialect words",
      "Because toxicity filters only scan images",
      "Because AAE speakers never use digital devices"
    ],
    "correctIndex": 0,
    "correctExplanation": "Hofmann et al. (2024, Nature) showed RLHF reduces overt stereotyping while leaving deep covert prejudice against AAE intact—a modern linguistic proxy form of the New Jim Code.",
    "teachingTakeaway": "Hofmann et al. (2024): RLHF masks overt slurs while leaving covert dialect discrimination against AAE intact.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "LLMs process AAE fluently."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "They scan text."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q097",
    "number": 97,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Data Dignity",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"Data Dignity\" or \"Participatory / Contestable AI\" in recent fairness governance?",
    "options": [
      "Involving affected communities in defining constructs, labels, acceptable error trade-offs, and deployment veto rights rather than treating fairness as a purely top-down engineering parameter",
      "Giving every server rack an honorary title",
      "Paying users 1 cent to click CAPTCHAs",
      "Deleting all public datasets"
    ],
    "correctIndex": 0,
    "correctExplanation": "Because fairness metrics conflict and constructs are value-laden, participatory governance shifts normative choices from unilateral corporate engineers to affected stakeholders.",
    "teachingTakeaway": "Participatory AI governance: affected communities co-decide constructs, thresholds, and non-deployment.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Trivial",
        "whyTempting": "Wrong.",
        "refutation": "Not micro-tasking."
      },
      "3": {
        "trapName": "Extreme",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q098",
    "number": 98,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Why is \"demographic parity in generative image/te...",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "Why is \"demographic parity in generative image/text outputs\" (e.g., forcing 50/50 gender or racial ratios on every historical prompt) philosophically contested?",
    "options": [
      "Blindly enforcing uniform output quotas without context can generate historical anachronisms (e.g., diverse 1940s German soldiers) while failing to address deeper occupational or evaluative biases",
      "Because diffusion models cannot render more than one person",
      "Because prompts have no semantic meaning",
      "Because historical accuracy never matters"
    ],
    "correctIndex": 0,
    "correctExplanation": "2024–2025 controversies (e.g., naive prompt-rewriting diversity filters) showed that blunt parity injection without semantic context breaks historical/factual fidelity instead of fixing structural bias.",
    "teachingTakeaway": "Blunt output quotas in generative AI collide with historical/factual context when applied mechanically.",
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
        "trapName": "Extreme",
        "whyTempting": "Wrong.",
        "refutation": "Context-sensitivity is essential."
      }
    }
  },
  {
    "id": "efo-q099",
    "number": 99,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "conformal fairness",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"conformal fairness\" / \"equalized coverage\" in uncertainty-quantified AI?",
    "options": [
      "Ensuring prediction sets or confidence intervals contain the true label at the promised probability (e.g., 90%) equally across protected subgroups rather than giving overconfident sets to minorities",
      "Making every bounding box the exact same pixel size",
      "Training models only on conformal geometric maps",
      "Removing uncertainty estimates from medical AI"
    ],
    "correctIndex": 0,
    "correctExplanation": "Group-conditional conformal prediction ensures uncertainty intervals do not silently under-cover underrepresented groups.",
    "teachingTakeaway": "Group-conditional conformal prediction equalizes coverage reliability of uncertainty intervals across groups.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "Statistical coverage sets."
      },
      "2": {
        "trapName": "Geometry",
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
    "id": "efo-q100",
    "number": 100,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "In synthesizing algorithmic fairness (Chouldechov...",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "In synthesizing algorithmic fairness (Chouldechova, Dwork, Obermeyer, Benjamin, Raji), what is the deepest lesson for AI governance?",
    "options": [
      "No universal formula makes an AI fair: governance must pair validity checks (does it work?), label audits (what is Y?), explicit normative metric choices, and institutional power to contest or refuse deployment",
      "Pick Demographic Parity everywhere and ignore all other metrics",
      "Delete protected attributes and trust gradient descent",
      "Wait for AGI to solve ethics automatically"
    ],
    "correctIndex": 0,
    "correctExplanation": "Fairness is irreducibly sociotechnical: validity, measurement, normative trade-offs, and contestability must all work together.",
    "teachingTakeaway": "Fairness synthesis: validity + label audit + explicit normative metric choice + contestability/refusal.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Monism",
        "whyTempting": "Wrong.",
        "refutation": "Ignores context and validity."
      },
      "2": {
        "trapName": "Unawareness",
        "whyTempting": "Wrong.",
        "refutation": "Fails via proxies."
      },
      "3": {
        "trapName": "Techno-solutionism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q101",
    "number": 101,
    "tier": "Basic",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "measurement bias",
    "sourceAnchor": "Suresh & Guttag (2021)",
    "stem": "What is \"measurement bias\" in machine learning datasets?",
    "options": [
      "When the sensors, reporting systems, or proxy labels used to record outcomes differ in accuracy or completeness across demographic groups",
      "When a dataset file exceeds 1 gigabyte",
      "When a model uses floating-point 16 instead of 32",
      "When a programmer uses metric units instead of imperial"
    ],
    "correctIndex": 0,
    "correctExplanation": "Suresh & Guttag (2021) define measurement bias as systematic error in how features or labels are captured across groups (e.g., arrest counts vs. actual offending).",
    "teachingTakeaway": "Measurement bias = proxy features or labels systematically mismeasure one group relative to another.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Size",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Precision",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Units",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q102",
    "number": 102,
    "tier": "Basic",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "aggregation bias",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"aggregation bias\" (Suresh & Guttag 2021)?",
    "options": [
      "Using a single one-size-fits-all model for distinct subpopulations whose underlying feature-outcome relationships differ (e.g., diabetes HbA1c profiles across ethnicities)",
      "Summing all integers in a Python list",
      "Combining multiple CSV files into one folder",
      "Running gradient descent with a batch size of 32"
    ],
    "correctIndex": 0,
    "correctExplanation": "Aggregation bias occurs when a pooled model assumes one relationship fits heterogeneous subgroups.",
    "teachingTakeaway": "Aggregation bias = forcing one pooled model onto subpopulations with distinct causal/clinical patterns.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Programming",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "File System",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Batching",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q103",
    "number": 103,
    "tier": "Basic",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "evaluation bias",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"evaluation bias\" in AI benchmarks?",
    "options": [
      "Using benchmark test sets that fail to represent the real-world target population or rely on aggregate metrics that hide subgroup failures",
      "Giving students grades at the end of a semester",
      "Checking test accuracy after epoch 10",
      "Evaluating Python code with eval()"
    ],
    "correctIndex": 0,
    "correctExplanation": "For example, evaluating commercial face systems on predominantly light-skinned celebrity benchmarks hid catastrophic error rates on darker-skinned women.",
    "teachingTakeaway": "Evaluation bias = unrepresentative benchmarks or un-disaggregated metrics masking subgroup failure.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Education",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Normal ML",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Programming",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q104",
    "number": 104,
    "tier": "Basic",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "deployment bias",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"deployment bias\" (Suresh & Guttag 2021)?",
    "options": [
      "A mismatch between how a model was designed/validated to be used and how human institutions actually use it in practice (e.g., using a pretrial risk score for sentencing)",
      "Uploading code to GitHub on a Friday",
      "Installing Docker on a Linux server",
      "Running inference on a GPU instead of a CPU"
    ],
    "correctIndex": 0,
    "correctExplanation": "Even a well-calibrated risk score causes harm when judges or clinicians repurpose it outside its validated scope or treat it as infallible.",
    "teachingTakeaway": "Deployment bias = mismatch between intended validation context and real-world institutional use.",
    "distractorAnalysis": {
      "1": {
        "trapName": "DevOps",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "DevOps",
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
    "id": "efo-q105",
    "number": 105,
    "tier": "Basic",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "four-fifths (80%) rule",
    "sourceAnchor": "Guidelines (1978)",
    "stem": "In employment law, what is the \"four-fifths (80%) rule\" used as a rule of thumb for disparate impact?",
    "options": [
      "A selection rate for any protected group that is less than 80% of the rate for the highest-selected group triggers prima facie scrutiny for adverse impact",
      "Models must achieve at least 80% accuracy on MNIST",
      "80% of employees must work remotely",
      "Four out of five neurons must be active"
    ],
    "correctIndex": 0,
    "correctExplanation": "The U.S. EEOC Uniform Guidelines (1978) 4/5ths rule flags selection-rate ratios below 0.8 as evidence of potential disparate impact.",
    "teachingTakeaway": "EEOC 4/5ths rule: selection rate < 80% of the highest group's rate flags potential disparate impact.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Accuracy",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Remote Work",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Sparsity",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q106",
    "number": 106,
    "tier": "Basic",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "automation of historical prejudice",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"automation of historical prejudice\" in hiring algorithms (e.g., Amazon's scrapped 2018 resume screener)?",
    "options": [
      "Training a model on 10 years of past company hires (predominantly men) taught it to penalize resumes containing the word \"women's\" or graduates of women's colleges",
      "The model refused to read PDF files",
      "The model only hired people born in 2018",
      "The model deleted all job postings"
    ],
    "correctIndex": 0,
    "correctExplanation": "Because historical hiring favored men, supervised learning on past hires learned anti-female proxies—even without an explicit gender field.",
    "teachingTakeaway": "Supervised learning on biased historical decisions automates past exclusion via subtle resume proxies.",
    "distractorAnalysis": {
      "1": {
        "trapName": "File Format",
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
    "id": "efo-q107",
    "number": 107,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "disparate treatment",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "Why does \"disparate treatment\" differ from \"disparate impact\" in algorithmic fairness?",
    "options": [
      "Disparate treatment involves intentionally or explicitly using protected characteristics in decisions, whereas disparate impact concerns facially neutral rules that produce unjustified disproportionate harm",
      "Disparate impact only applies to physical crashes",
      "Disparate treatment is always legal while disparate impact is always criminal",
      "They are identical terms"
    ],
    "correctIndex": 0,
    "correctExplanation": "Algorithmic systems rarely commit overt disparate treatment, yet routinely generate disparate impact through correlated proxies and skewed labels.",
    "teachingTakeaway": "Disparate treatment = explicit/intentional group differentiation; disparate impact = neutral-looking rules causing unequal harm.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Inverted",
        "whyTempting": "Wrong.",
        "refutation": "Both can violate civil-rights law."
      },
      "3": {
        "trapName": "Collapse",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q108",
    "number": 108,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Balance for the Positive Class",
    "sourceAnchor": "Raghavan (2016)",
    "stem": "What is \"Balance for the Positive Class\" in Kleinberg, Mullainathan, and Raghavan (2016)?",
    "options": [
      "Among individuals who actually have the positive outcome (Y = 1), the average risk score assigned by the model is equal across demographic groups",
      "Every demographic group has the same number of positive outcomes",
      "Positive predictions are always 1.0",
      "Negative outcomes are ignored during training"
    ],
    "correctIndex": 0,
    "correctExplanation": "Kleinberg et al. proved that calibration within groups + balance for positive class + balance for negative class cannot coexist under unequal base rates and imperfect prediction.",
    "teachingTakeaway": "Balance for positive class = equal expected risk score among true Y=1 individuals across groups.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Base Rate Mixup",
        "whyTempting": "Wrong.",
        "refutation": "Base rates differ across groups."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Scores are continuous probabilities."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q109",
    "number": 109,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Why do binary decisions (approve/reject) vs. cont...",
    "sourceAnchor": "Chouldechova (2017)",
    "stem": "Why do binary decisions (approve/reject) vs. continuous risk scores behave slightly differently in fairness impossibility theorems?",
    "options": [
      "Both face fundamental trade-offs when base rates differ: for binary classifiers, calibration (predictive parity) clashes with Equalized Odds (equal TPR and FPR); for continuous scores, calibration clashes with positive/negative class balance",
      "Continuous scores escape all impossibility theorems completely",
      "Binary classifiers never have false positives",
      "Continuous scores cannot be calibrated"
    ],
    "correctIndex": 0,
    "correctExplanation": "Chouldechova (2017) focused on binary/thresholded scores (PPV vs. FPR/FNR), while Kleinberg et al. (2016) proved the continuous-score analog.",
    "teachingTakeaway": "Impossibility holds for both binary decisions (Chouldechova) and continuous risk scores (Kleinberg et al.).",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Kleinberg et al. proved it for continuous scores."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Calibration is standard for scores."
      }
    }
  },
  {
    "id": "efo-q110",
    "number": 110,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Fairness Through Awareness",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"Fairness Through Awareness\" (Dwork et al. 2012) contrasting against?",
    "options": [
      "Against \"fairness through unawareness\" (blindly deleting protected attributes), arguing instead that auditors must explicitly use group and similarity information to prevent proxy discrimination",
      "Against sleep deprivation in engineers",
      "Against meditation apps",
      "Against open-source licensing"
    ],
    "correctIndex": 0,
    "correctExplanation": "Dwork et al. showed blindness fails due to redundant encodings and proposed explicit similarity-metric awareness + fair affirmative mappings.",
    "teachingTakeaway": "Fairness requires explicit awareness of protected groups and task similarity—not colorblind column deletion.",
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
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q111",
    "number": 111,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "in-processing",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "In Zafar et al. (2017), how does \"in-processing\" fairness mitigation work?",
    "options": [
      "By adding a differentiable fairness penalty (e.g., bounding covariance between protected attributes and decision boundary) directly into the optimization objective during training",
      "By deleting 50% of the test set after deployment",
      "By manually editing predictions in Excel",
      "By training only on synthetic noise"
    ],
    "correctIndex": 0,
    "correctExplanation": "In-processing embeds fairness constraints (or adversarial discriminators, Zhang et al. 2018) directly into model training.",
    "teachingTakeaway": "In-processing optimizes accuracy and fairness constraints jointly during training.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Post-processing",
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
    "id": "efo-q112",
    "number": 112,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "equalized false negative rates",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"equalized false negative rates\" especially important for in medical screening or cancer triage?",
    "options": [
      "Ensuring that sick patients from one demographic group are not systematically missed (\"false negatives\") at higher rates than sick patients from another group",
      "Ensuring healthy patients get unnecessary surgery equally",
      "Making sure hospital printers run at the same speed",
      "Ignoring true disease prevalence"
    ],
    "correctIndex": 0,
    "correctExplanation": "When the cost of a missed diagnosis (FNR = 1 - TPR) is severe, equalizing TPR / FNR (Equal Opportunity) carries acute moral weight.",
    "teachingTakeaway": "In high-cost missed-detection domains (cancer, medical triage), equalizing FNR/TPR carries paramount moral weight.",
    "distractorAnalysis": {
      "1": {
        "trapName": "FPR",
        "whyTempting": "Wrong.",
        "refutation": "Unnecessary procedures are false positives."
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
    "id": "efo-q113",
    "number": 113,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Why is equalizing False Positive Rates (FPR) espe...",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "Why is equalizing False Positive Rates (FPR) especially critical in punitive domains like criminal bail or welfare-fraud flagging?",
    "options": [
      "Because a false positive subjects an innocent person to wrongful detention, surveillance, or loss of vital benefits",
      "Because false positives give innocent people free prizes",
      "Because FPR only applies to unsupervised clustering",
      "Because criminal courts never use risk scores"
    ],
    "correctIndex": 0,
    "correctExplanation": "In punitive/adversarial settings, false positives impose grave wrongful burdens—the core concern of ProPublica's COMPAS critique.",
    "teachingTakeaway": "In punitive settings (bail, fraud), false positives inflict wrongful harm on innocent people.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "In punitive systems, positive = flagged/detained."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Risk scores are widely used."
      }
    }
  },
  {
    "id": "efo-q114",
    "number": 114,
    "tier": "Advanced",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Formalism Trap",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is the \"Formalism Trap\" in Selbst et al. (2019)?",
    "options": [
      "Assuming a rich, contested social/moral concept like \"fairness\" or \"justice\" can be fully captured by a single static mathematical equation",
      "Wearing formal suits to machine learning conferences",
      "Using formal type annotations in TypeScript",
      "Proving theorems in Lean 4"
    ],
    "correctIndex": 0,
    "correctExplanation": "Selbst et al. (2019) warn that reducing procedural, relational, and structural justice to one optimization constraint distorts what fairness requires.",
    "teachingTakeaway": "Formalism Trap: treating rich normative justice as fully reducible to a single mathematical constraint.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Software",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Verification",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q115",
    "number": 115,
    "tier": "Advanced",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Ripple Effect Trap",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is the \"Ripple Effect Trap\" in Selbst et al. (2019)?",
    "options": [
      "Failing to anticipate how introducing an algorithmic tool alters human incentives, workflows, and power relations inside the broader institution",
      "Water ripples cooling liquid-immersed servers",
      "Gradient ripples in loss curves",
      "Sound waves interfering in microphones"
    ],
    "correctIndex": 0,
    "correctExplanation": "For example, judges or social workers may game, defer to, or work around risk tools in ways that shift real outcomes unexpectedly.",
    "teachingTakeaway": "Ripple Effect Trap: new AI tools reshape human incentives and institutional behavior in unforeseen ways.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Optimization",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Acoustics",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q116",
    "number": 116,
    "tier": "Advanced",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Solutionism Trap",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is the \"Solutionism Trap\" (Morozov 2013; Selbst et al. 2019)?",
    "options": [
      "Assuming that machine learning is the right tool to \"solve\" complex social problems (like poverty, recidivism, or homelessness) when structural policy or non-deployment is needed",
      "Writing clean solutions to LeetCode problems",
      "Dissolving salt in server cooling tanks",
      "Always choosing the simplest linear model"
    ],
    "correctIndex": 0,
    "correctExplanation": "Technological solutionism frames political and structural problems as prediction problems solvable by better algorithms.",
    "teachingTakeaway": "Solutionism Trap: treating deep structural problems as mere prediction tasks for AI.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Chemistry",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Occam",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q117",
    "number": 117,
    "tier": "Advanced",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Why did Abeba Birhane (2021, \"Algorithmic Injusti...",
    "sourceAnchor": "Birhane (2021)",
    "stem": "Why did Abeba Birhane (2021, \"Algorithmic Injustice: A Relational Ethics Approach\") critique mainstream Fair-ML?",
    "options": [
      "For treating fairness as an abstract, individualistic, mathematical optimization problem while ignoring relational power asymmetries, lived harms to marginalized communities, and colonial data practices",
      "For using too many relational databases like PostgreSQL",
      "For caring about marginalized communities",
      "For opposing all ethics completely"
    ],
    "correctIndex": 0,
    "correctExplanation": "Birhane (2021) advocates a relational ethics centered on concrete power relations, historical context, and accountability to impacted communities.",
    "teachingTakeaway": "Relational AI ethics (Birhane 2021) shifts focus from abstract statistical parity to concrete power relations and lived harm.",
    "distractorAnalysis": {
      "1": {
        "trapName": "SQL Pun",
        "whyTempting": "Wrong.",
        "refutation": "Philosophical relational ethics."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "She centers marginalized communities."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q118",
    "number": 118,
    "tier": "Advanced",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "auditing studies",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "How do \"auditing studies\" (like Bertrand & Mullainathan's resume-name experiment adapted to AI) complement statistical parity metrics?",
    "options": [
      "By holding all qualifications identical and varying only a single demographic signal (e.g., name or dialect) to test causal discrimination directly in deployed black-box systems",
      "By auditing corporate tax returns",
      "By deleting all resumes from HR servers",
      "By replacing interviews with random coin flips"
    ],
    "correctIndex": 0,
    "correctExplanation": "Algorithmic audit studies (Sweeney 2013 on Google Ads; Hofmann et al. 2024 on LLM dialect bias) reveal direct differential treatment in black-box APIs.",
    "teachingTakeaway": "Controlled audit studies test causal differential treatment in deployed black-box systems.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Accounting",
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
    "id": "efo-q119",
    "number": 119,
    "tier": "Advanced",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Rawlsian Maximin Fairness",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"Rawlsian Maximin Fairness\" in machine learning (Hashimoto et al. 2018; Diana et al. 2021)?",
    "options": [
      "Optimizing model performance to maximize the welfare (or minimize the worst-case error/loss) of the worst-off demographic subgroup rather than only maximizing average accuracy",
      "Giving every subgroup identical worst-case accuracy by degrading the best group",
      "Training models only on Rawls's A Theory of Justice text",
      "Maximizing the maximum learning rate"
    ],
    "correctIndex": 0,
    "correctExplanation": "Inspired by Rawls's Difference Principle, minimax/maximin fairness improves worst-off subgroup outcomes without artificially levelling down better-off groups.",
    "teachingTakeaway": "Rawlsian minimax fairness minimizes worst-off subgroup error instead of levelling down advantaged groups.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Levelling Down",
        "whyTempting": "Wrong.",
        "refutation": "Minimax avoids gratuitous levelling down."
      },
      "2": {
        "trapName": "Literalism",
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
    "id": "efo-q120",
    "number": 120,
    "tier": "Advanced",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "disparate learning",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "Why does \"disparate learning\" / minority-group sample size asymmetry create accuracy gaps even without malicious bias?",
    "options": [
      "When minority groups form a smaller fraction of training data, standard empirical risk minimization prioritizes fitting the majority distribution, yielding higher variance and error on minority subgroups",
      "Because minorities have fewer letters in their names",
      "Because GPUs process majority data faster",
      "Because gradient descent ignores odd-numbered rows"
    ],
    "correctIndex": 0,
    "correctExplanation": "Chen et al. (2018, \"Why Is My Classifier Discriminatory?\") decomposed disparity into bias, variance, and noise, showing sample-size imbalance alone degrades minority accuracy.",
    "teachingTakeaway": "Under empirical risk minimization, smaller minority sample sizes naturally produce higher subgroup variance and error.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Silly",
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
    "id": "efo-q121",
    "number": 121,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "In Chen, Johansson, and Sontag (2018), what are t...",
    "sourceAnchor": "Sontag (2018)",
    "stem": "In Chen, Johansson, and Sontag (2018), what are the three statistical sources of unfairness—and why does the distinction matter?",
    "options": [
      "Bias (model class too simple for subgroup), variance (too few samples for subgroup), and noise (irreducible label/measurement uncertainty)—because collecting more data fixes variance, whereas changing model class or labels is needed for bias/noise",
      "CPU, GPU, and TPU",
      "Python, C++, and Rust",
      "Pre-training, fine-tuning, and prompting"
    ],
    "correctIndex": 0,
    "correctExplanation": "Decomposing disparity into bias, variance, and noise prevents harmful interventions (e.g., adding random noise to equalize groups) when better data collection can improve minority performance.",
    "teachingTakeaway": "Bias-variance-noise decomposition guides whether to collect more subgroup data vs. fix model capacity or noisy labels.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Languages",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Pipeline",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q122",
    "number": 122,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "luck egalitarianism",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "How does \"luck egalitarianism\" vs. \"relational egalitarianism\" (Elizabeth Anderson 1999; Kasirzadeh 2022) inform algorithmic fairness?",
    "options": [
      "Luck egalitarianism asks whether disparities stem from brute luck vs. choice, whereas relational egalitarianism asks whether AI systems create social hierarchies, domination, and unequal standing among citizens",
      "Luck egalitarianism uses random number generators for all decisions",
      "Relational egalitarianism only applies to family members",
      "Both reject all forms of statistical analysis"
    ],
    "correctIndex": 0,
    "correctExplanation": "Kasirzadeh and others apply Anderson's relational egalitarianism to ask whether opaque automated gatekeeping erodes equal democratic standing.",
    "teachingTakeaway": "Relational egalitarianism evaluates whether AI creates domination and hierarchy, not just statistical luck-neutralization.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Literalism",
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
    "id": "efo-q123",
    "number": 123,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "synthetic data",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "Why can \"synthetic data\" intended to balance underrepresented groups still fail fairness audits?",
    "options": [
      "If the generative model itself learned stereotypes or lacks real-world subgroup diversity, synthetic minority examples can be caricatured, off-manifold, or mask missing real-world measurement",
      "Because synthetic data is stored in XML",
      "Because neural networks refuse to train on generated pixels",
      "Because synthetic data always has zero variance"
    ],
    "correctIndex": 0,
    "correctExplanation": "Generative augmentation can amplify mode collapse and stereotyping unless validated against genuine domain-specific subgroup distributions.",
    "teachingTakeaway": "Synthetic demographic balancing risks stereotyping and mode collapse if it substitutes for real-world representation.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Format",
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
    "id": "efo-q124",
    "number": 124,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "infra-marginality",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"infra-marginality\" in statistical discrimination and fairness audits (Simoiu, Corbett-Davies, & Goel 2017)?",
    "options": [
      "Because risk distributions differ across groups, comparing average outcome rates above a threshold (like post-stop hit rates) can mislead about the threshold actually applied—making standard outcome tests ambiguous",
      "Computing margins in CSS stylesheets",
      "Training models on infrastructure logs",
      "Deleting marginal probabilities from Bayes' rule"
    ],
    "correctIndex": 0,
    "correctExplanation": "Simoiu et al. (2017) highlighted infra-marginality in police stop-and-frisk audits: average hit rates conflate threshold bias with tail shape of risk distributions.",
    "teachingTakeaway": "Infra-marginality: average outcomes above a threshold conflate decision-threshold bias with differences in underlying risk tails.",
    "distractorAnalysis": {
      "1": {
        "trapName": "CSS",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "IT",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Math Nonsense",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q125",
    "number": 125,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "bias amplification",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"bias amplification\" (Zhao et al. 2017, \"Men Also Like Shopping\")?",
    "options": [
      "A trained model predicts stereotypical associations *even more strongly* than their true frequency in the training corpus (e.g., if 67% of cooking photos show women, the model predicts women 85% of the time)",
      "Making audio speakers louder for biased prompts",
      "Doubling the learning rate every epoch",
      "Adding Gaussian noise to labels"
    ],
    "correctIndex": 0,
    "correctExplanation": "Zhao et al. (2017) showed structured predictors and vision-language models systematically exaggerate training-set skews at inference time.",
    "teachingTakeaway": "Bias amplification: models don't just mirror dataset skews—they often exaggerate them.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Audio",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Optimization",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Noise",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q126",
    "number": 126,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Counterfactual Risk Assessment",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "In Coston et al. (2020), what is \"Counterfactual Risk Assessment\" in selective-labels settings (like pretrial bail)?",
    "options": [
      "Recognizing that we only observe outcomes (e.g., failure to appear) for defendants who were *released*, not those detained—so naive calibration on observed labels suffers severe selection bias",
      "Guessing what a model would do on Mars",
      "Training models without any historical records",
      "Detaining 100% of defendants to eliminate missing labels"
    ],
    "correctIndex": 0,
    "correctExplanation": "Lakkaraju et al. (2017) and Coston et al. (2020) analyzed the \"selective labels problem\": historical human judges hid outcomes for everyone they jailed or denied loans to.",
    "teachingTakeaway": "Selective labels problem: historical decisions censor ground truth for rejected/detained cases, biasing naive fairness audits.",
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
        "trapName": "Absurd",
        "whyTempting": "Wrong.",
        "refutation": "Unethical and absurd."
      }
    }
  },
  {
    "id": "efo-q127",
    "number": 127,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "fairness in ranking",
    "sourceAnchor": "Singh & Joachims (2018)",
    "stem": "Why is \"fairness in ranking\" (e.g., search engines, LinkedIn, job feeds) harder than binary classification?",
    "options": [
      "Position bias means attention decays sharply down the ranked list, so small score differences produce huge exposure disparities, and fairness must be amortized across repeated queries",
      "Because rankings cannot use floating-point numbers",
      "Because users always click the 50th result first",
      "Because search engines never use machine learning"
    ],
    "correctIndex": 0,
    "correctExplanation": "Singh & Joachims (2018) formalized fair ranking as fair exposure allocation over attention-weighted positions, often requiring stochastic policies.",
    "teachingTakeaway": "Fair ranking addresses sharp position-attention decay by allocating exposure fairly across repeated queries.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "Users heavily favor top-ranked items."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q128",
    "number": 128,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "neutral, view-from-nowhere",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "Why do feminist and critical-race AI scholars (e.g., D'Ignazio & Klein, Data Feminism 2020) critique \"neutral, view-from-nowhere\" data visualizations and fairness dashboards?",
    "options": [
      "Because every dataset and metric embodies situated choices about what to count, whom to categorize, and whose harms count—pretending to a \"god trick\" hides accountability",
      "Because they oppose all charts and graphs",
      "Because numbers cannot represent proportions",
      "Because spreadsheets are inherently sexist"
    ],
    "correctIndex": 0,
    "correctExplanation": "Drawing on Donna Haraway's \"situated knowledges,\" Data Feminism emphasizes making provenance, missing data, and power choices explicit.",
    "teachingTakeaway": "Data Feminism: reject the \"view from nowhere\"; disclose situated choices about categorization, missingness, and power.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Caricature",
        "whyTempting": "Wrong.",
        "refutation": "They advocate better, transparent visualization."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Caricature",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q129",
    "number": 129,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "unobservability of protected attributes",
    "sourceAnchor": "Zhou (2022)",
    "stem": "What is \"unobservability of protected attributes\" in privacy-preserving fairness auditing?",
    "options": [
      "Banks or platforms often do not collect race/ethnicity directly (due to privacy or legal limits), making disparity measurement hard unless secure multi-party computation or Bayesian surname/geo proxies (BISG) are carefully used",
      "Making all user profiles invisible on social media",
      "Deleting the test set",
      "Turning off monitor screens during audits"
    ],
    "correctIndex": 0,
    "correctExplanation": "Kallus, Mao, & Zhou (2022) proved that noisy proxy imputation (like BISG) can severely misestimate true disparities—creating a deep privacy-vs.-fairness tension.",
    "teachingTakeaway": "Privacy-fairness tension: lacking direct demographic data forces noisy proxies (BISG) that can mismeasure disparity.",
    "distractorAnalysis": {
      "1": {
        "trapName": "UI",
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
    "id": "efo-q130",
    "number": 130,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Why is \"algorithmic fairness for LLMs and generat...",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "Why is \"algorithmic fairness for LLMs and generative AI\" fundamentally harder than tabular classification?",
    "options": [
      "Outputs are open-ended, high-dimensional text/images with no single binary label Y, encompassing representational harms, persona stereotyping, covert dialect bias, and cultural erasure across languages",
      "Because LLMs have zero parameters",
      "Because text cannot express stereotypes",
      "Because impossibility theorems do not apply to probability distributions"
    ],
    "correctIndex": 0,
    "correctExplanation": "Generative fairness requires evaluating open-ended semantic, representational, and pragmatic harms across multilingual and multimodal contexts.",
    "teachingTakeaway": "Generative AI fairness shifts from binary confusion matrices to open-ended representational, dialectal, and cultural harms.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite",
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
    "id": "efo-q131",
    "number": 131,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "digital language divide",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"digital language divide\" / low-resource language disparity in frontier AI?",
    "options": [
      "LLMs perform dramatically worse—and show higher hallucination, refusal, and safety-jailbreak rates—in low-resource languages than in English, excluding billions of speakers from safe AI access",
      "Programming in Python vs. JavaScript",
      "Using ASCII instead of UTF-8",
      "Translating British spelling to American spelling"
    ],
    "correctIndex": 0,
    "correctExplanation": "2024–2025 multilingual safety benchmarks show English-centric pretraining and RLHF leave low-resource languages both less capable and more vulnerable to safety failures.",
    "teachingTakeaway": "Multilingual inequality: English-centric training leaves low-resource languages with lower capability and weaker safety guardrails.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Coding",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Encoding",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Minor",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q132",
    "number": 132,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "performative fairness",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"performative fairness\" (or \"fairness-washing\" benchmarks) in corporate AI evaluation?",
    "options": [
      "Publishing narrow, cherry-picked benchmark scores (e.g., passing an English toxicity filter) to claim an AI is \"debiased\" while ignoring real-world downstream disparate impact",
      "Training models to act in theater plays",
      "Perdomo et al.'s mathematical theorem on shifting distributions",
      "Running audits on live production traffic"
    ],
    "correctIndex": 0,
    "correctExplanation": "Distinct from Perdomo's technical \"performative prediction,\" corporate fairness theater uses narrow benchmark checklists to preempt regulation.",
    "teachingTakeaway": "Fairness theater: cherry-picked benchmark scores mask real-world downstream disparities.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Term Distinction",
        "whyTempting": "Similar phrase.",
        "refutation": "Perdomo's \"performative prediction\" is distribution shift; \"fairness-washing\" is PR."
      },
      "3": {
        "trapName": "Genuine Audit",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q133",
    "number": 133,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "In the EU AI Act (2024), why does Article 10(5) c...",
    "sourceAnchor": "Act (2024)",
    "stem": "In the EU AI Act (2024), why does Article 10(5) create a specific legal exception allowing processing of sensitive demographic data?",
    "options": [
      "To permit high-risk AI providers to detect and mitigate bias (fairness through awareness) under strict privacy safeguards, resolving the clash with GDPR's general ban on sensitive-data processing",
      "To let advertisers sell racial profiles freely",
      "To abolish GDPR completely",
      "To ban all demographic fairness audits"
    ],
    "correctIndex": 0,
    "correctExplanation": "Article 10(5) explicitly authorizes strictly necessary processing of special-category data for bias detection and correction in high-risk AI.",
    "teachingTakeaway": "EU AI Act Art. 10(5) carves out strict privacy-guarded permission to use sensitive data for bias auditing.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "Advertising misuse remains banned."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "GDPR remains in force."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "It enables audits."
      }
    }
  },
  {
    "id": "efo-q134",
    "number": 134,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "long-term dynamic fairness",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "Why is \"long-term dynamic fairness\" (modeling feedback loops over t = 1..T) replacing static one-shot fairness in 2024–2026 research?",
    "options": [
      "Because static constraints (like one-shot demographic parity) can harm disadvantaged groups over multiple rounds via default/policing feedback loops, whereas dynamic/performative modeling tracks cumulative welfare",
      "Because static models cannot run on modern GPUs",
      "Because time-series models never have bias",
      "Because base rates never change over time"
    ],
    "correctIndex": 0,
    "correctExplanation": "Synthesizing Liu et al. (2018) and Perdomo et al. (2020): longitudinal social systems require dynamic equilibrium analysis rather than one-shot snapshot metrics.",
    "teachingTakeaway": "Dynamic fairness models multi-round feedback loops so interventions improve long-term welfare rather than backfiring.",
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
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "Base rates evolve endogenously."
      }
    }
  },
  {
    "id": "efo-q135",
    "number": 135,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "unjustified disparate impact",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"unjustified disparate impact\" vs. \"justified business necessity\" in algorithmic hiring?",
    "options": [
      "A disparity is legally/morally scrutinized as unjustified if an equally predictive alternative exists with less disparate impact, or if the predictive feature merely reflects biased labels rather than real job capability",
      "Any disparity is automatically justified if it saves 1 dollar",
      "Any model with 100% accuracy has disparate impact",
      "Business necessity means whatever maximizes CEO bonuses"
    ],
    "correctIndex": 0,
    "correctExplanation": "Under Title VII's \"less discriminatory alternative\" prong (Black et al. 2022), deployers must seek models from the Rashomon set that achieve comparable accuracy with lower disparity.",
    "teachingTakeaway": "Less Discriminatory Alternative (LDA): when equally accurate models exist, choosing a higher-disparity model is unjustified.",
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
        "trapName": "Cynical",
        "whyTempting": "Wrong.",
        "refutation": "Requires genuine job-relatedness."
      }
    }
  },
  {
    "id": "efo-q136",
    "number": 136,
    "tier": "Advanced",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "Predictive Multiplicity",
    "sourceAnchor": "Barocas (2022)",
    "stem": "How do Emily Black, Manish Raghavan, and Solon Barocas (2022) connect \"Predictive Multiplicity\" to the legal duty to search for a \"Less Discriminatory Alternative\" (LDA)?",
    "options": [
      "Because many models in the Rashomon set achieve nearly identical accuracy, employers cannot claim a high-disparity model was \"necessary\" without searching the Rashomon set for a fairer equally accurate model",
      "They argue employers should pick models by throwing darts",
      "They argue accuracy should be set to 0%",
      "They prove all models in a Rashomon set have identical disparities"
    ],
    "correctIndex": 0,
    "correctExplanation": "Black et al. (2022) turned predictive multiplicity from a theoretical curiosity into an actionable legal standard for disparate-impact compliance.",
    "teachingTakeaway": "Multiplicity creates a duty: if equally accurate models exist, institutions must look for the Less Discriminatory Alternative.",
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
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "Disparities vary widely across the Rashomon set."
      }
    }
  },
  {
    "id": "efo-q137",
    "number": 137,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "disaggregated evaluation",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "Why does \"disaggregated evaluation\" (reporting metrics per subgroup rather than one global F1/accuracy) matter so much in medical AI?",
    "options": [
      "A diagnostic model with 95% overall accuracy can still have 60% sensitivity on an underrepresented demographic or rare disease subtype, masking lethal clinical failure",
      "Because doctors hate single numbers",
      "Because disaggregated evaluation deletes patient names",
      "Because overall accuracy is always 0%"
    ],
    "correctIndex": 0,
    "correctExplanation": "Aggregate accuracy is dominated by majority groups; subgroup disaggregation is essential for clinical safety.",
    "teachingTakeaway": "Aggregate accuracy hides minority failure; clinical safety requires disaggregated subgroup metrics.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Privacy Mixup",
        "whyTempting": "Wrong.",
        "refutation": "That is de-identification."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q138",
    "number": 138,
    "tier": "Intermediate",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "tokenism",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "What is \"tokenism\" in naive demographic parity enforcement (Dwork et al. 2012)?",
    "options": [
      "Selecting unqualified individuals from a disadvantaged group to hit a statistical quota while passing over qualified ones, harming both individuals and reinforcing prejudice",
      "Splitting text into subword BPE tokens",
      "Paying users with crypto tokens",
      "Using 1-hot encoding for categories"
    ],
    "correctIndex": 0,
    "correctExplanation": "Dwork et al. highlighted this exact failure mode of unguided demographic parity to motivate individual Lipschitz fairness.",
    "teachingTakeaway": "Quota-only parity without individual qualification awareness enables harmful tokenism.",
    "distractorAnalysis": {
      "1": {
        "trapName": "NLP Pun",
        "whyTempting": "Wrong.",
        "refutation": "Not BPE tokenization."
      },
      "2": {
        "trapName": "Crypto",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Encoding",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q139",
    "number": 139,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "non-deployment",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "Why is \"non-deployment\" / \"algorithmic abolition\" (Benjamin 2019; Raji et al. 2022) an essential option in the AI fairness toolkit?",
    "options": [
      "Some applications (e.g., automated criminal-propensity face analysis, pseudoscientific emotion hiring, mass biometric surveillance) are fundamentally invalid or structurally oppressive and cannot be fixed by debiasing",
      "Because all computers should be destroyed",
      "Because debiasing is mathematically impossible for every linear model",
      "Because abolitionists oppose mathematics"
    ],
    "correctIndex": 0,
    "correctExplanation": "Both STS scholars (Benjamin) and ML auditors (Raji) emphasize that ethical governance includes saying \"do not build or deploy this system at all.\"",
    "teachingTakeaway": "Refusal / non-deployment is a core ethical outcome when a task is invalid or structurally oppressive.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Caricature",
        "whyTempting": "Wrong.",
        "refutation": "Targeted non-deployment, not Luddism."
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
    "id": "efo-q140",
    "number": 140,
    "tier": "Expert",
    "subfield": "algorithmic-fairness-impossibility",
    "topic": "How do Suite 14's fairness impossibility theorems...",
    "sourceAnchor": "Algorithmic Fairness Literature (Chouldechova / Dwork / Obermeyer / Raji)",
    "stem": "How do Suite 14's fairness impossibility theorems connect to Isaiah Berlin's value pluralism in political philosophy?",
    "options": [
      "Just as Berlin argued liberty and equality can clash irreducibly in human politics, Chouldechova/Kleinberg prove calibration, equalized error rates, and parity encode competing moral values that no single formula can harmonize",
      "Isaiah Berlin invented logistic regression",
      "Value pluralism means all models are equally accurate",
      "Berlin argued math proves morality is an illusion"
    ],
    "correctIndex": 0,
    "correctExplanation": "Algorithmic fairness impossibility is a crisp mathematical instance of moral value pluralism—requiring democratic deliberation over which values govern each institution.",
    "teachingTakeaway": "Fairness impossibility = mathematical value pluralism, requiring democratic choice rather than purely technical optimization.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Anachronism",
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
        "refutation": "Pluralism affirms real values, not nihilism."
      }
    }
  }
];
