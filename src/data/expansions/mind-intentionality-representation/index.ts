import type { SuiteExpansion } from '../types.ts';
import {
  addedConcepts,
  addedLexicon,
  addedPrimarySources,
  subfields,
} from './concepts.ts';
import {
  addedArguments,
  addedChains,
  addedProtocols,
  addedWisdom,
  teachingScripts,
} from './dialectics.ts';
import {
  addedCrossConnections,
  addedDistractors,
  addedPatterns,
} from './patterns.ts';
import { questionsPart1 } from './questions-1.ts';
import { questionsPart2 } from './questions-2.ts';
import { questionsPart3 } from './questions-3.ts';

const expansion: SuiteExpansion = {
  suiteId: 'mind-intentionality-representation',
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
