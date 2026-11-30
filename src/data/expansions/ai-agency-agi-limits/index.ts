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
    id: 'artificial-agency-belief',
    name: 'Artificial Agency, Role-Play Simulators & Instrumental Drives',
    summary:
      'Traces the spectrum from Daniel Dennett’s Intentional Stance and Murray Shanahan’s LLM role-play/simulator model through Michael Bratman’s diachronic planning agency, Fred Dretske’s triggering vs. structuring causes, Floridi & Sanders’s mindless Artificial Moral Agents, Christian List’s group-agency framework, Wallach & Allen’s moral-agency grid, Zachary Kenton’s causal-influence agency, and Omohundro/Bostrom’s convergent instrumental drives in 2024–2026 RLVR-scaffolded agents.',
    coreTension:
      'Simulated Persona vs. Genuine Goal-Directed Agency: When does an AI system cross from being a stateless stochastic simulator of human characters into a coherent functional agent with convergent instrumental subgoals?',
    whyOftenOverlooked:
      'Commentators oscillate between naive anthropomorphism ("the chatbot wants to escape!") and outdated 2023 deflationism ("it’s just next-token autocomplete"), missing how RLVR outcome training, persistent memory, and tool-use scaffolding change the structural agency verdict.',
    researchFrontierAndGaps:
      '2025–2026 research applies formal causal-influence diagnostics (Kenton et al.) and mechanistic world-model probes to RLVR-trained tool-using agents to detect nascent shutdown resistance, sandbagging, and long-horizon goal drift.',
  },
  {
    id: 'scaling-agi-limits',
    name: 'Scaling Laws, Causal Limits & Abstraction Bottlenecks',
    summary:
      'Evaluates Richard Sutton’s Bitter Lesson alongside Kaplan/Chinchilla neural scaling laws, Schaeffer et al.’s emergent-abilities metric critique, Shumailov et al.’s recursive model collapse vs. verifier-grounded RLVR and test-time compute scaling, Judea Pearl’s three-rung Causal Ladder and Backdoor Criterion ("Causal Parrots"), Hans Moravec’s Paradox, Gary Marcus’s neurosymbolic critique, and Melanie Mitchell’s ConceptARC abstraction limits.',
    coreTension:
      'Compute-Driven Scaling vs. Structural & Causal Ceilings: Does scaling general search and learning eventually subsume causality and abstraction, or do Rung-2 interventions, data walls, and sample-efficient relational analogies hit hard limits without explicit causal/neurosymbolic architecture?',
    whyOftenOverlooked:
      'High-level hype mistakes Rung-1 memorized causal trivia for Rung-2 interventional mastery, confuses discontinuous pass/fail metrics with magic phase transitions, and conflates uncurated synthetic text collapse with verifier-grounded self-play.',
    researchFrontierAndGaps:
      'Benchmarking test-time search models on low-prior abstraction (ARC-AGI-2), escaping pre-training data walls via grounded world environments, and bridging human developmental sample efficiency with scalable architectures.',
  },
  {
    id: 'intelligence-explosion-epistemology',
    name: 'Intelligence Explosion, Orthogonality & TAI Forecasting',
    summary:
      'Examines I. J. Good’s recursive self-improvement (1965), David Chalmers’s formal singularity analysis and four defeaters, Nick Bostrom’s superintelligence taxonomy (speed, collective, quality), the Orthogonality Thesis (Humean is–ought separation vs. Kantian/Platonic moral realism), Marcus Hutter’s uncomputable AIXI, fast vs. slow takeoff dynamics (Yudkowsky, Christiano, Narayanan & Kapoor’s "AI as Normal Technology"), Singleton/DSA strategy, and Goodhart/METR forecasting epistemology.',
    coreTension:
      'Discontinuous Singularity vs. Bounded Institutional Diffusion: Will automated AI R&D ignite a rapid intelligence explosion with arbitrary non-human values, or will diminishing complexity returns, verification bottlenecks, and institutional friction pace AI like a "normal technology"?',
    whyOftenOverlooked:
      'Popular debates caricature Orthogonality as "all smart AIs hate humans" or confuse fast vs. slow takeoff with "disaster vs. zero risk," overlooking Humean internalism gaps, Goodhart oversight paradoxes, and hardware overhangs.',
    researchFrontierAndGaps:
      'Calibrating METR autonomous-horizon scaling curves and empirical AI-for-AI-R&D speedups against hardware supply chains, compute-centric takeoff models, and scalable oversight verification limits.',
  },
];

const addedPrimarySources: string[] = [
  'Luciano Floridi & J. W. Sanders, "On the Morality of Artificial Agents", Minds and Machines 14 (2004)',
  'Michael E. Bratman, Intention, Plans, and Practical Reason (Harvard University Press, 1987)',
  'Zachary Kenton et al., "Discovering Agents", Artificial Intelligence 322 (2023)',
  'Rylan Schaeffer, Brando Miranda & Sanmi Koyejo, "Are Emergent Abilities of Large Language Models a Mirage?", NeurIPS (2023)',
  'Ilia Shumailov et al., "AI Models Collapse When Trained on Recursively Generated Data", Nature 631 (2024)',
  'David J. Chalmers, "The Singularity: A Philosophical Analysis", Journal of Consciousness Studies 17 (2010)',
  'Marcus Hutter, Universal Artificial Intelligence: Sequential Decisions Based on Algorithmic Probability (Springer, 2005)',
  'Arvind Narayanan & Sayash Kapoor, "AI as Normal Technology" (Knight First Amendment Institute, 2025)',
];

const expansion: SuiteExpansion = {
  suiteId: 'ai-agency-agi-limits',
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
