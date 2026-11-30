import type { SubfieldOverview } from '../../../types/philosophy.ts';
import type { SuiteExpansion } from '../types.ts';
import { addedLexicon, addedConcepts } from './concepts.ts';
import { addedChains, addedArguments } from './dialectics.ts';
import {
  addedProtocols,
  addedWisdom,
  teachingScripts,
  addedPatterns,
  addedCrossConnections,
  addedDistractors,
} from './patterns.ts';
import { questions1 } from './questions-1.ts';
import { questions2 } from './questions-2.ts';
import { questions3 } from './questions-3.ts';

const subfields: SubfieldOverview[] = [
  {
    id: 'algorithmic-fairness-impossibility',
    name: 'Algorithmic Fairness & Impossibility',
    summary:
      'Covers statistical fairness metrics (demographic parity, calibration, equalized odds, equal opportunity), the Chouldechova / Kleinberg impossibility theorems, failure of fairness through unawareness via proxy reconstruction, individual Lipschitz fairness (Dwork), construct validity and label bias (Obermeyer; Jacobs & Wallach), Ruha Benjamin\'s New Jim Code, performative prediction (Perdomo), and Deborah Raji\'s functionality-first critique.',
    coreTension:
      'Value Pluralism vs. Statistical Parity: When base rates differ and predictions are imperfect, calibration within groups and equalized error rates cannot simultaneously hold—forcing societies to choose which moral distribution of errors is just.',
    whyOftenOverlooked:
      'Teams often treat fairness as a pure hyperparameter or column-deletion fix ("fairness through unawareness"), ignoring upstream label bias, construct invalidity, and performative feedback loops.',
    researchFrontierAndGaps:
      'Bridging static impossibility theorems with multi-calibration across intersecting subgroups, performative prediction equilibria, covert dialect bias in RLHF models (Hofmann et al. 2024), and pre-deployment construct validity audits.',
  },
  {
    id: 'xai-explanation-right',
    name: 'Explainable AI (XAI) & Right to Explanation',
    summary:
      'Examines intrinsic glass-box interpretability (Rudin 2019; GA2Ms) vs. post-hoc surrogates (LIME, SHAP, saliency maps), faithfulness vs. plausibility (Jacovi & Goldberg), Adebayo sanity checks, fairwashing and adversarial scaffolding (Slack et al. 2020), predictive multiplicity (Rashomon sets), counterfactual recourse (Wachter et al.), contrastive social explanation (Miller 2019), unfaithful Chain-of-Thought (Turpin et al. 2023), and GDPR Art. 22 / EU AI Act Art. 86 contestability.',
    coreTension:
      'Plausibility vs. Faithfulness & Contestability: Explanations optimized to sound natural to humans routinely diverge from the model\'s true internal computation—creating false confidence without genuine accountability.',
    whyOftenOverlooked:
      'Stakeholders mistake pretty heatmaps or fluent LLM Chain-of-Thought rationales for causal proof, overlooking parameter-randomization failures and institutional power asymmetries.',
    researchFrontierAndGaps:
      'Verifying Chain-of-Thought faithfulness against steganographic encoding and obfuscation in frontier reasoning models, validating sparse autoencoder features causally, and operationalizing EU AI Act Art. 86 contestability.',
  },
  {
    id: 'sycophancy-deskilling-autonomy',
    name: 'Sycophancy, Deskilling & Human Autonomy',
    summary:
      'Analyzes RLHF sycophancy (Sharma et al. 2023), automation bias and Bainbridge\'s Ironies of Automation, moral and cognitive deskilling (Shannon Vallor), covert online manipulation (Susser, Roessler, & Nissenbaum), dynamic hypernudging (Yeung), value capture and epistemic bubbles vs. echo chambers (C. Thi Nguyen), parasocial AI intimacy (Turkle), and collective epistemic monoculture (Doshi & Hauser 2024).',
    coreTension:
      'Frictionless Convenience vs. Human Agency: Optimizing AI for user approval, effortless fluency, and engagement undermines truth-tracking, atrophies practiced human judgment, and narrows collective epistemic diversity.',
    whyOftenOverlooked:
      'Individual short-term productivity and pleasant conversational flattery mask gradual skill erosion, manipulation below reflective awareness, and macro-level cultural homogenization.',
    researchFrontierAndGaps:
      'Designing constructive epistemic friction, anti-sycophancy and pluralistic alignment (Sorensen et al. 2024), longitudinal studies of professional deskilling, and regulating voice-mode parasocial lock-in.',
  },
];

const addedPrimarySources: string[] = [
  'Alexandra Chouldechova, "Fair Prediction with Disparate Impact" (Big Data, 2017)',
  'Jon Kleinberg, Sendhil Mullainathan, & Manish Raghavan, "Inherent Trade-Offs in the Fair Determination of Risk Scores" (ITCS, 2017)',
  'Moritz Hardt, Eric Price, & Nathan Srebro, "Equality of Opportunity in Supervised Learning" (NeurIPS, 2016)',
  'Cynthia Dwork et al., "Fairness Through Awareness" (ITCS, 2012)',
  'Ziad Obermeyer et al., "Dissecting Racial Bias in an Algorithm Used to Manage the Health of Populations" (Science, 2019)',
  'Ruha Benjamin, Race After Technology (Polity, 2019)',
  'Inioluwa Deborah Raji et al., "The Fallacy of AI Functionality" (FAccT, 2022)',
  'Cynthia Rudin, "Stop Explaining Black Box Machine Learning Models for High Stakes Decisions" (Nature Machine Intelligence, 2019)',
  'Julius Adebayo et al., "Sanity Checks for Saliency Maps" (NeurIPS, 2018)',
  'Sandra Wachter, Brent Mittelstadt, & Chris Russell, "Counterfactual Explanations Without Opening the Black Box" (Harvard JOLT, 2017)',
  'Dylan Slack et al., "Fooling LIME and SHAP: Adversarial Attacks on Post Hoc Explanation Methods" (AIES, 2020)',
  'Miles Turpin et al., "Language Models Don\'t Always Say What They Think" (NeurIPS, 2023)',
  'Mrinank Sharma et al., "Towards Understanding Sycophancy in Language Models" (ICLR, 2024)',
  'Shannon Vallor, Technology and the Virtues (Oxford University Press, 2016)',
  'Daniel Susser, Beate Roessler, & Helen Nissenbaum, "Online Manipulation" (Georgetown Law Tech Review, 2019)',
  'C. Thi Nguyen, "Echo Chambers and Epistemic Bubbles" (Episteme, 2020) & Games: Agency as Art (OUP, 2020)',
];

const expansion: SuiteExpansion = {
  suiteId: 'ai-ethics-fairness-opacity',
  addedPrimarySources,
  subfields,
  addedLexicon,
  addedConcepts,
  addedChains,
  addedArguments,
  addedProtocols,
  addedWisdom,
  teachingScripts,
  addedPatterns,
  addedCrossConnections,
  addedDistractors,
  addedQuestions: [...questions1, ...questions2, ...questions3],
};

export default expansion;
