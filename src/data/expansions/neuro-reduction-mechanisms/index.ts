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
    id: 'intertheoretic-reduction-eliminativism',
    name: 'Intertheoretic Reduction & Eliminative Materialism',
    summary:
      'Classical Nagel bridge-law reduction (1961), Schaffner and Hooker–Churchland New-Wave continuum reduction, Patricia Churchland’s co-evolution of levels, Paul Churchland’s eliminative materialism and neurocomputational state-space kinematics, John Bickle’s ruthless molecular intervene-and-track reductionism, Putnam/Fodor multiple realizability, and Lynne Rudder Baker’s Cognitive Suicide reply.',
    coreTension:
      'Whether cognitive and folk-psychological categories smoothly reduce, mutually co-evolve, enjoy special-science autonomy via multiple realizability, or face bumpy eliminative replacement by neurobiology.',
    whyOftenOverlooked:
      'Introductory surveys flatten the debate into "reductionism vs. dualism," overlooking the crucial gulf between Nagel’s deductive bridge laws, Hooker’s image spectrum, Bickle’s molecular bypass, and Churchland’s positive vector-manifold semantics.',
    researchFrontierAndGaps:
      'Testing whether neural population manifolds, optogenetic engram engineering, and deep-learning linear probing vindicate smooth New-Wave co-evolution or reveal network degeneracy that defeats single-molecule reductionism.',
  },
  {
    id: 'mechanistic-explanation-levels',
    name: 'Mechanistic Explanation, Levels & Topological Limits',
    summary:
      'Machamer–Darden–Craver (MDC 2000) entities-and-activities dualism, Carl Craver’s Explaining the Brain (2007) constitutive relevance, Mutual Manipulability, local levels of mechanisms, and mosaic unity, William Bechtel & Linnea Huang’s Dynamic Mechanistic Explanation and recomposition, Baumgartner–Gebharter’s fat-handedness challenge, and Philippe Huneman / Lauren Ross’s topological network explanations.',
    coreTension:
      'When organized physical parts and causal activities suffice to explain neural phenomena—versus when non-linear cyclic feedback requires differential-equation recomposition or global graph topology screens off mechanistic detail altogether.',
    whyOftenOverlooked:
      'Students routinely import global Oppenheim–Putnam spatial size layers into Craver, miss the non-causal simultaneous character of constitutive relevance, or mistake Bechtel’s dynamical recomposition for anti-mechanistic dynamicism.',
    researchFrontierAndGaps:
      'Resolving Baumgartner–Gebharter fat-handedness inside constitutive causal graphs (MM′) while reconciling structural connectomes (FlyWire Drosophila) with neuromodulatory degeneracy and whole-brain dynamical attractor models.',
  },
  {
    id: 'mereological-fallacy-measurement',
    name: 'Mereological Fallacy, Subpersonal Attribution & Neuroimaging Inference',
    summary:
      'M. R. Bennett & P. M. S. Hacker’s Philosophical Foundations of Neuroscience (2003) Mereological Fallacy and criteria/symptoms grammar, Daniel Dennett’s homuncular functionalism and personal/subpersonal distinction, John Searle’s biological-locus reply, Russell Poldrack’s Bayesian reverse inference, Logothetis’s BOLD/LFP hemodynamic limits, Friston’s pure-insertion critique, MVPA/RSA Decoder’s Dictum, and TMS/optogenetic causal perturbation.',
    coreTension:
      'Separating legitimate subpersonal functional decomposition and biological spatial localization from conceptual part–whole confusion, hemodynamic proxy illusions, and inverse-probability leaps in neuroimaging.',
    whyOftenOverlooked:
      'Pop neuroscience and even peer-reviewed imaging papers seamlessly blend personal agency verbs ("the amygdala decides"), univariate subtraction illusions, and promiscuous reverse inference ("insula = disgust") into persuasive visual brain maps.',
    researchFrontierAndGaps:
      'Auditing generative LLM brain-decoding claims (e.g., Tang et al. 2023) against Bayesian base-rate priors and Decoder’s Dictum traps, alongside 7T laminar VASO imaging and closed-loop causal perturbation.',
  },
];

const addedPrimarySources: string[] = [
  'Kenneth F. Schaffner, Discovery and Explanation in Biology and Medicine (University of Chicago Press, 1993)',
  'Jaegwon Kim, "Multiple Realization and the Metaphysics of Reduction" (Philosophy and Phenomenological Research, 1992)',
  'Thomas W. Polger & Lawrence A. Shapiro, The Multiple Realization Book (Oxford UP, 2016)',
  'Paul M. Churchland, A Neurocomputational Perspective (MIT Press, 1989) & Plato’s Camera (MIT Press, 2012)',
  'Michael Baumgartner & Alexander Gebharter, "Constitutive Relevance, Mutual Manipulability, and Fat-Handedness" (BJPS, 2016)',
  'William Bechtel & Linnea C. Huang, Philosophy of Neuroscience (Cambridge UP, 2022)',
  'Lauren N. Ross, "Distinguishing Topological and Causal Explanation" (Synthese / Philosophy of Science, 2021)',
  'J. B. Ritchie, D. M. Kaplan & C. Klein, "Decoding the Brain: Neural Representation and the Limits of Multivariate Pattern Analysis in Cognitive Neuroscience" (Synthese, 2019)',
];

const expansion: SuiteExpansion = {
  suiteId: 'neuro-reduction-mechanisms',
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
