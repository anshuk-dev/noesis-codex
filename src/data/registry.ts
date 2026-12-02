import type { PhilosophySuite, SuiteMeta } from '../types/philosophy';
import type { SuiteExpansion } from './expansions/types';

export const SUITE_CATALOG: SuiteMeta[] = [
  {
    id: 'mind-metaphysics-dualism',
    code: '01',
    title: 'Dualism, Physicalism & Mental Causation',
    subtitle: 'Interactionism, Supervenience, Causal Exclusion & Multiple Realizability',
    group: 'Philosophy of Mind',
    guideWords: 'RES COGITANS — SUPERVENIENCE',
    questionCount: 300,
  },
  {
    id: 'mind-intentionality-representation',
    code: '02',
    title: 'Intentionality, Content & Externalism',
    subtitle: 'Brentano’s Mark, Twin Earth, Teleosemantics & First-Person Authority',
    group: 'Philosophy of Mind',
    guideWords: 'ABOUTNESS — TWIN EARTH',
    questionCount: 300,
  },
  {
    id: 'mind-consciousness-qualia-self',
    code: '03',
    title: 'Consciousness, Qualia & Personal Identity',
    subtitle: 'Hard Problem, GNWT vs. IIT 4.0, Illusionism, Parfit & Free Will',
    group: 'Philosophy of Mind',
    guideWords: 'QUALIA — ILLUSIONISM',
    questionCount: 300,
  },
  {
    id: 'cogsci-computation-dynamics',
    code: '04',
    title: 'Computation, LOT, Connectionism & Dynamics',
    subtitle: 'Physical Symbols, Fodorian Systematicity, Neural Vectors & Dynamicists',
    group: 'Philosophy of Cognitive Science',
    guideWords: 'LOT — ATTRACTOR',
    questionCount: 300,
  },
  {
    id: 'cogsci-4e-predictive',
    code: '05',
    title: '4E Cognition & Predictive Processing',
    subtitle: 'Embodied Enactivism, Otto’s Notebook, Precision Weighting & Active Inference',
    group: 'Philosophy of Cognitive Science',
    guideWords: 'ENACTION — FREE ENERGY',
    questionCount: 300,
  },
  {
    id: 'cogsci-architecture-concepts',
    code: '06',
    title: 'Modularity, Concepts & Metacognition',
    subtitle: 'Encapsulation, Nativism, Cognitive Penetrability & Animal Rationality',
    group: 'Philosophy of Cognitive Science',
    guideWords: 'MODULARITY — PENETRABILITY',
    questionCount: 300,
  },
  {
    id: 'neuro-reduction-mechanisms',
    code: '07',
    title: 'Neuroreductionism, Mechanisms & Fallacies',
    subtitle: 'Eliminative Materialism, Craver’s Mutual Manipulability & Mereological Limits',
    group: 'Neurophilosophy',
    guideWords: 'ELIMINATIVISM — MECHANISM',
    questionCount: 300,
  },
  {
    id: 'neuro-consciousness-agency',
    code: '08',
    title: 'NCC, Split-Brain, Memory & Neural Agency',
    subtitle: 'Cogitate Adversarial Collaboration, Libet Noise Models, Engrams & Emotion',
    group: 'Neurophilosophy',
    guideWords: 'NCC — READINESS',
    questionCount: 300,
  },
  {
    id: 'neuro-self-psychiatry',
    code: '09',
    title: 'Self-Model Theory, Psychiatry & Neuroethics',
    subtitle: 'Metzinger’s PSM, Beast Machine, Computational Nosology & Brain Interfaces',
    group: 'Neurophilosophy',
    guideWords: 'PHENOMENAL SELF — RDOC',
    questionCount: 300,
  },
  {
    id: 'ai-foundations-semantics',
    code: '10',
    title: 'Turing Test, Chinese Room & Symbol Grounding',
    subtitle: 'Imitation Game, Syntax–Semantics Divide, Harnad & Physical Computation',
    group: 'Philosophy of AI',
    guideWords: 'SYNTAX — GROUNDING',
    questionCount: 300,
  },
  {
    id: 'ai-foundation-interpretability',
    code: '11',
    title: 'Foundation Models, Interpretability & AI Minds',
    subtitle: 'World Models, Superposition SAEs, Epistemic Opacity & AI Consciousness',
    group: 'Philosophy of AI',
    guideWords: 'SUPERPOSITION — SENTIENCE',
    questionCount: 300,
  },
  {
    id: 'ai-agency-agi-limits',
    code: '12',
    title: 'Artificial Agency, Scaling & AGI Epistemology',
    subtitle: 'Role-Play vs. Goals, Pearl’s Causal Ladder, Bitter Lesson & Orthogonality',
    group: 'Philosophy of AI',
    guideWords: 'INTERVENTION — ORTHOGONALITY',
    questionCount: 300,
  },
  {
    id: 'ai-ethics-alignment-control',
    code: '13',
    title: 'Value Alignment, Mesa-Optimization & Control',
    subtitle: 'Assistance Games, Reward Hacking, Deceptive Alignment & Corrigibility',
    group: 'Philosophy of AI Ethics',
    guideWords: 'ALIGNMENT — CORRIGIBILITY',
    questionCount: 300,
  },
  {
    id: 'ai-ethics-fairness-opacity',
    code: '14',
    title: 'Fairness Impossibility, XAI & Manipulation',
    subtitle: 'Chouldechova–Kleinberg Bounds, XAI Illusions, Sycophancy & Moral Deskilling',
    group: 'Philosophy of AI Ethics',
    guideWords: 'CALIBRATION — AUTONOMY',
    questionCount: 300,
  },
  {
    id: 'ai-ethics-responsibility-welfare',
    code: '15',
    title: 'Responsibility Gaps, LAWS & Digital Minds',
    subtitle: 'Meaningful Human Control, Extractivism, AI Moral Status & Suffering Risk',
    group: 'Philosophy of AI Ethics',
    guideWords: 'ACCOUNTABILITY — MORAL STATUS',
    questionCount: 300,
  },
  {
    id: 'science-methods-realism',
    code: '16',
    title: 'Philosophy of Science: Method, Confirmation & Realism',
    subtitle: 'Demarcation, Quine–Duhem, Bayesianism, Idealized Models & Structural Realism',
    group: 'Philosophy of Science & Explainability',
    guideWords: 'DEMARCATION — REALISM',
    questionCount: 300,
  },
  {
    id: 'science-explanation-causation',
    code: '17',
    title: 'Scientific Explanation, Causation & Explainability',
    subtitle: 'Covering Laws, Interventionism, Mechanisms, Understanding & Epistemic Opacity',
    group: 'Philosophy of Science & Explainability',
    guideWords: 'EXPLANATION — UNDERSTANDING',
    questionCount: 300,
  },
  {
    id: 'xai-epistemology-philosophy',
    code: '18',
    title: 'Philosophy of Explainable AI (XAI) & Opacity',
    subtitle: 'Post-Hoc vs. Intrinsic Fidelity, Link Uncertainty, Pragmatic XAI & Placebos',
    group: 'Philosophy of Science & Explainability',
    guideWords: 'EXPLAINABILITY — RECOURSE',
    questionCount: 300,
  },
];

const suiteModules: Record<string, () => Promise<{ default: PhilosophySuite }>> = {
  'mind-metaphysics-dualism': () => import('./suites/mind-metaphysics-dualism'),
  'mind-intentionality-representation': () => import('./suites/mind-intentionality-representation'),
  'mind-consciousness-qualia-self': () => import('./suites/mind-consciousness-qualia-self'),
  'cogsci-computation-dynamics': () => import('./suites/cogsci-computation-dynamics'),
  'cogsci-4e-predictive': () => import('./suites/cogsci-4e-predictive'),
  'cogsci-architecture-concepts': () => import('./suites/cogsci-architecture-concepts'),
  'neuro-reduction-mechanisms': () => import('./suites/neuro-reduction-mechanisms'),
  'neuro-consciousness-agency': () => import('./suites/neuro-consciousness-agency'),
  'neuro-self-psychiatry': () => import('./suites/neuro-self-psychiatry'),
  'ai-foundations-semantics': () => import('./suites/ai-foundations-semantics'),
  'ai-foundation-interpretability': () => import('./suites/ai-foundation-interpretability'),
  'ai-agency-agi-limits': () => import('./suites/ai-agency-agi-limits'),
  'ai-ethics-alignment-control': () => import('./suites/ai-ethics-alignment-control'),
  'ai-ethics-fairness-opacity': () => import('./suites/ai-ethics-fairness-opacity'),
  'ai-ethics-responsibility-welfare': () => import('./suites/ai-ethics-responsibility-welfare'),
  'science-methods-realism': () => import('./suites/science-methods-realism'),
  'science-explanation-causation': () => import('./suites/science-explanation-causation'),
  'xai-epistemology-philosophy': () => import('./suites/xai-epistemology-philosophy'),
};

const expansionModules = import.meta.glob<{ default: SuiteExpansion }>(
  './expansions/*/index.ts',
);

function mergeSuiteExpansion(
  base: PhilosophySuite,
  exp: SuiteExpansion,
): PhilosophySuite {
  const seenSources = new Set(base.primarySources);
  const mergedSources = [...base.primarySources];
  for (const s of exp.addedPrimarySources ?? []) {
    if (!seenSources.has(s)) {
      seenSources.add(s);
      mergedSources.push(s);
    }
  }

  return {
    ...base,
    primarySources: mergedSources,
    subfields: exp.subfields,
    etymologyLexicon: [...base.etymologyLexicon, ...exp.addedLexicon],
    coreConcepts: [...base.coreConcepts, ...exp.addedConcepts],
    conceptualChains: [...base.conceptualChains, ...exp.addedChains],
    argumentReconstructions: [
      ...base.argumentReconstructions,
      ...exp.addedArguments,
    ],
    additionalProtocols: exp.addedProtocols,
    wisdomOutline: [...base.wisdomOutline, ...exp.addedWisdom],
    teachingScripts: exp.teachingScripts,
    connectionsAndPatterns: {
      recurringPatterns: [
        ...base.connectionsAndPatterns.recurringPatterns,
        ...exp.addedPatterns,
      ],
      crossConnections: [
        ...base.connectionsAndPatterns.crossConnections,
        ...exp.addedCrossConnections,
      ],
    },
    keyDistractors: [...base.keyDistractors, ...exp.addedDistractors],
    questions: [...base.questions, ...exp.addedQuestions],
  };
}

const suiteCache = new Map<string, PhilosophySuite>();

export async function loadSuite(id: string): Promise<PhilosophySuite> {
  const cached = suiteCache.get(id);
  if (cached) return cached;
  const loader = suiteModules[id];
  if (!loader) {
    throw new Error(`Unknown suite ID: ${id}`);
  }
  const expansionLoader = expansionModules[`./expansions/${id}/index.ts`];
  const [mod, expMod] = await Promise.all([
    loader(),
    expansionLoader ? expansionLoader() : Promise.resolve(null),
  ]);
  const merged = expMod ? mergeSuiteExpansion(mod.default, expMod.default) : mod.default;
  suiteCache.set(id, merged);
  return merged;
}
