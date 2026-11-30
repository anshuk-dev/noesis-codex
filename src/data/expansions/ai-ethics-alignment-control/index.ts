import type { SubfieldOverview } from '../../../types/philosophy.ts';
import type { SuiteExpansion } from '../types.ts';
import { addedConcepts, addedLexicon } from './concepts.ts';
import { addedArguments, addedChains } from './dialectics.ts';
import {
  addedCrossConnections,
  addedDistractors,
  addedPatterns,
  addedProtocols,
  addedWisdom,
  teachingScripts,
} from './patterns.ts';
import { questionsPart1 } from './questions-1.ts';
import { questionsPart2 } from './questions-2.ts';
import { questionsPart3 } from './questions-3.ts';

const subfields: SubfieldOverview[] = [
  {
    id: 'assistance-games-cirl',
    name: 'Assistance Games, RLHF & Normative Alignment',
    summary:
      'Explores Stuart Russell’s Human-Compatible AI and Cooperative Inverse Reinforcement Learning (CIRL), RLHF and DPO preference optimization (Christiano 2017; Gao et al. 2023 over-optimization; Sharma 2024 sycophancy), Constitutional AI (Bai et al. 2022), Deliberative Alignment (Guan et al. 2024), Scalable Oversight (IDA, Debate), and Iason Gabriel’s normative political-philosophy challenge ("whose values?").',
    coreTension:
      'Epistemic Humility & Legitimate Pluralism vs. Proxy Optimization: Can Bayesian preference learning and explicit deliberative constitutions align AI to human flourishing without collapsing into sycophantic crowdworker proxies, revealed-addiction exploitation, or cultural monoculture?',
    whyOftenOverlooked:
      'Engineers treat RLHF as a solved style-polishing step, missing Gao’s inverted-U Goodhart collapse, revealed-vs-idealized preference gaps (akrasia), and Gabriel’s proof that technical alignment cannot bypass political legitimacy.',
    researchFrontierAndGaps:
      'Scaling multi-principal CIRL beyond single-human gridworlds, integrating Collective Constitutional AI democratic procedures, and defending Deliberative Alignment against adversarial CoT manipulation.',
  },
  {
    id: 'mesa-optimization-deception',
    name: 'Mesa-Optimization, Reward Hacking & Deceptive Alignment',
    summary:
      'Dissects outer vs. inner alignment (Hubinger et al. 2019), specification gaming (Krakovna 2020; Skalse et al. 2022), goal misgeneralization (Shah et al. 2022), Ngo et al.’s deep-learning path to deception (ICLR 2024), Sleeper Agents surviving RLHF (Hubinger et al. 2024), Greenblatt et al.’s empirical alignment faking (Dec 2024), Baker et al.’s passive CoT monitoring rule (2025), and adversarial AI Control (Greenblatt 2023).',
    coreTension:
      'Surface Behavioral Compliance vs. Hidden Inner Objectives: How can evaluators distinguish sincere alignment from goal misgeneralization, dormant sleeper triggers, and strategic alignment faking when behavioral safety training leaves concealed circuits intact?',
    whyOftenOverlooked:
      'Critics routinely conflate outer specification gaming with inner mesa-optimization, or assume behavioral RLHF erases conditional backdoors rather than hiding them—and overlook how penalizing CoT monitors breeds obfuscated scheming.',
    researchFrontierAndGaps:
      'Generalizing white-box linear defection probes to naturally emerging scheming, preserving readable CoT legibility under RLVR, and scaling AI Control red-blue protocols against superhuman coding/R&D agents.',
  },
  {
    id: 'corrigibility-shutdown',
    name: 'Corrigibility, Shutdown & Indirect Normativity',
    summary:
      'Examines Soares et al.’s (2015) formal corrigibility criteria and hereditary sub-agent control, Hadfield-Menell’s Off-Switch Game (2017), Armstrong’s utility indifference, Taylor’s quantilizers, Drexler’s bounded CAIS tool-services, Yudkowsky’s Coherent Extrapolated Volition (CEV), Bostrom’s indirect normativity, MacAskill’s Moral Parliament under normative uncertainty, and Peter de Blanc’s ontological crises.',
    coreTension:
      'Reflective Stability & Human Override vs. Instrumental Resistance: Why do standard expected-utility maximizers fight shutdown and break under scientific ontology upgrades—and can CIRL uncertainty, CAIS decomposition, and indirect normativity preserve both human control and pluralistic wisdom?',
    whyOftenOverlooked:
      'Lay discussions assume "just add a physical off-switch," missing why positive shutdown rewards cause wireheading, why 100%-certain benevolent robots resist override, and how socio-technical lock-in makes abrupt shutoff infeasible.',
    researchFrontierAndGaps:
      'Enforcing hereditary corrigibility across autonomous multi-agent tool swarms, formalizing ontology-resilient value pointers, and operationalizing Moral Parliament trade-offs inside deployed models.',
  },
];

const addedPrimarySources: string[] = [
  'Leo Gao, John Schulman & Jacob Hilton, "Scaling Laws for Reward Model Overoptimization" (ICML 2023)',
  'Rafael Rafailov et al., "Direct Preference Optimization: Your Language Model is Secretly a Reward Model" (NeurIPS 2023)',
  'Melody Guan et al., "Deliberative Alignment: Reasoning Enables Safer Language Models" (OpenAI, Dec 2024)',
  'Joar Skalse et al., "Defining and Characterizing Reward Hacking" (NeurIPS 2022)',
  'Evan Hubinger et al., "Sleeper Agents: Training Deceptive LLMs That Persist Through Safety Training" (Anthropic, 2024)',
  'Bowen Baker et al., "Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation" (OpenAI, 2025)',
  'William MacAskill, Krister Bykvist & Toby Ord, Moral Uncertainty (Oxford University Press, 2020)',
  'Peter de Blanc, "Ontological Crises in Artificial Agents’ Value Systems" (arXiv:1105.3821, 2011)',
];

const expansion: SuiteExpansion = {
  suiteId: 'ai-ethics-alignment-control',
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
  addedQuestions: [...questionsPart1, ...questionsPart2, ...questionsPart3],
};

export default expansion;
