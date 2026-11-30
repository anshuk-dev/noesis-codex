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
    id: 'embodied-enactive-cognition',
    name: 'Embodied & Enactive Cognition',
    summary:
      'Varela–Thompson–Rosch autopoiesis and enaction, Gibsonian ecological affordances, O’Regan–Noë sensorimotor contingency theory, Gallagher’s body schema vs. body image, gesture, and situated subsumption robotics.',
    coreTension:
      'Whether living autonomous sense-making and sensorimotor loops replace internal symbolic representations or instead rely on low-level action-oriented neural encodings.',
    whyOftenOverlooked:
      'Standard computational surveys treat bodily effectors and anatomy as replaceable peripheral I/O hardware rather than constitutive participants in perceptual and conceptual grasp.',
    researchFrontierAndGaps:
      'Bridging enactive autopoiesis and developmental robotics with multimodal embodied foundation models (VLAs) while resolving the hard transition from low-level sensorimotor contingencies to offline counterfactual reasoning.',
  },
  {
    id: 'extended-embedded-mind',
    name: 'Extended, Embedded & Scaffolded Mind',
    summary:
      'Clark & Chalmers’ Otto’s Notebook, the Parity Principle and Trust-and-Glue criteria, Kirsh–Maglio epistemic actions, Adams–Aizawa’s coupling–constitution fallacy, Menary’s cognitive integration, Sutton’s exograms, and Sterelny’s scaffolded mind.',
    coreTension:
      'When tight organism–environment causal loops cross from mere external scaffolding (Embedded Mind) into genuine constitutive parts of a mental state (Extended Mind).',
    whyOftenOverlooked:
      'Internalists dismiss notebook or tool cases as trivial speech shortcuts, overlooking how second-wave complementarity arguments ground extension in non-redundant cultural and neural complementarity.',
    researchFrontierAndGaps:
      'Applying parity, complementarity, and cognitive-ownership criteria to real-time human–LLM co-reasoning loops, neural-interface prostheses, and algorithmic memory curation.',
  },
  {
    id: 'predictive-processing-fep',
    name: 'Predictive Processing & Free Energy Principle',
    summary:
      'Rao–Ballard hierarchical predictive coding, Karl Friston’s Free Energy Principle and Active Inference, neuromodulatory precision weighting, Hohwy’s Markov-blanket cranial seclusion vs. Clark’s action-oriented PP, and the Dark Room Problem.',
    coreTension:
      'Does precision-guided prediction-error minimization wall the brain behind an inferential veil (Hohwy) or recruit bodily actions and world-scaffolds to sustain viability (Clark, Bruineberg–Kiverstein)?',
    whyOftenOverlooked:
      'Popular accounts reduce predictive coding to passive Bayesian belief updating, missing active inference (acting to fulfill prior expectations) and the crucial formal ambiguity of Markov blankets as epistemic boundaries.',
    researchFrontierAndGaps:
      'Clarifying whether the Free Energy Principle is a falsifiable empirical neuro-theory or an unfalsifiable tautological variational formalism, and resolving how predictive coding biophysically avoids non-local weight transport.',
  },
];

const addedPrimarySources: string[] = [
  'Ezequiel Di Paolo, Thomas Buhrmann & Xabier Barandiaran, Sensorimotor Life (Oxford UP, 2017)',
  'Richard Menary (ed.), The Extended Mind (MIT Press, 2010)',
  'Kim Sterelny, The Evolved Apprentice (MIT Press, 2012)',
  'Robert D. Rupert, Cognitive Systems and the Extended Mind (Oxford UP, 2009)',
  'Thomas Parr, Giovanni Pezzulo & Karl J. Friston, Active Inference (MIT Press, 2022)',
  'Karl J. Friston et al., "The Free Energy Principle Made Simpler But Not Too Simple" (Physics Reports, 2023)',
];

const expansion: SuiteExpansion = {
  suiteId: 'cogsci-4e-predictive',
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
