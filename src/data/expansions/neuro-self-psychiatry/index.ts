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
    id: 'self-model-predictive-neuro',
    name: 'Phenomenal Self-Models, Interoception & Bodily Agency',
    summary:
      'Thomas Metzinger’s Self-Model Theory of Subjectivity (PSM, Phenomenal Transparency vs. Opacity in lucid dreaming, PMIR, EAM, and 2024 Minimal Phenomenal Experience MPE), Botvinick–Cohen’s Rubber-Hand Illusion, Lenggenhager/Blanke/Ehrsson Full-Body Illusions and TPJ self-location, Anil Seth’s Beast Machine predictive interoception and allostatic selfhood, and Frith/Hohwy/Friston/Synofzik accounts of sensory attenuation and agency vs. passivity.',
    coreTension:
      'Whether felt selfhood is an internal transparent neural simulation (Metzinger/Hohwy) or constitutively anchored in living allostatic visceral control (Seth), and how pure wakeful awareness (MPE) persists once egoic subject–object modeling dissolves.',
    whyOftenOverlooked:
      'Classical philosophy of mind jumps straight to reflective Cartesian egos or personal-identity thought experiments, overlooking subpersonal multisensory binding (RHI/FBI), visceral allostasis, and motor sensory attenuation.',
    researchFrontierAndGaps:
      'Separating genuine Bayesian multisensory integration from trait suggestibility in RHI (Lush et al. debates), establishing neural complexity (PCI) biomarkers for non-dual Minimal Phenomenal Experience (MPE, 2024–2026), and testing whether non-living silicon self-models lack Beast-Machine sentience.',
  },
  {
    id: 'computational-psychiatry-nosology',
    name: 'Psychiatric Nosology, Delusions & Computational Psychiatry',
    summary:
      'DSM polythetic syndrome checklists vs. NIMH RDoC neuro-circuit dimensions and HiTOP, Christopher Boorse’s Biostatistical Theory vs. Jerome Wakefield’s Harmful Dysfunction, Szasz vs. Nordenfelt, Dominic Murphy’s two-stage neuropsychiatry, Rachel Cooper and Ian Hacking’s interactive looping effects, Zachar’s Practical Kinds & Kendler’s Mechanistic Property Clusters (MPC), Davies–Coltheart’s Two-Factor delusion theory vs. Maher, and Kapur/Fletcher/Corlett/Jardri Bayesian computational psychiatry.',
    coreTension:
      'How psychiatry can carve real causal mechanisms (RDoC, MPC, Bayesian precision) without reifying messy clinical checklists or abandoning normative boundaries between normal distress and harmful dysfunction.',
    whyOftenOverlooked:
      'Neuroscience surveys often treat DSM labels as settled natural facts, missing both the reliability–validity trade-off and the deep explanatory clash between modular Two-Factor neuropsychiatry and unified hierarchical predictive coding.',
    researchFrontierAndGaps:
      'Resolving single-patient parameter-identifiability limits in computational phenotyping (Huys et al.), replicating fMRI circuit biotypes across clinical sites (2024–2026 precision psychiatry), and auditing algorithmic looping in digital phenotyping and LLM mental-health tools.',
  },
  {
    id: 'neuroethics-enhancement-bci',
    name: 'Neuroethics, Enhancement, Neurorights, BCIs & Neurolaw',
    summary:
      'Adina Roskies’ Ethics of Neuroscience vs. Neuroscience of Ethics, cognitive and moral enhancement (Parens, Sandel, Bostrom–Sandberg, Persson–Savulescu, Harris, and Neil Levy’s Parity Principle), Ienca–Andorno and Yuste Morningside neurorights (cognitive liberty, mental privacy, mental integrity, psychological continuity), closed-loop BCIs, DBS authenticity and Gilbert’s Burden of Normality, and criminal neurolaw (Morse’s Brain Overclaim Syndrome vs. Greene–Cohen’s consequentialism, Pardo–Patterson, and G2i evidence).',
    coreTension:
      'Preserving mental sovereignty, authentic agency, and reasons-responsive legal accountability as neural decoders, enhancement drugs, and co-adapting closed-loop BCIs blur traditional boundaries between brain, algorithm, and person.',
    whyOftenOverlooked:
      'Sensationalized headlines either leap straight from an fMRI blob to "free will is dead and every criminal is excused" (BOS), or ignore non-invasive consumer neuro-wearables falling outside medical regulation.',
    researchFrontierAndGaps:
      'Closing cross-subject decoding privacy gaps posed by multimodal neural foundation models (2024–2026), resolving post-trial implanted BCI abandonment liability, and operationalizing UNESCO/constitutional neurorights (post-*Girardi v. Emotiv*) without triggering Bublitz’s rights inflation.',
  },
];

const addedPrimarySources: string[] = [
  'Anil Seth & Karl J. Friston, "Active Interoceptive Inference and the Emotional Brain" (Phil. Trans. R. Soc. B, 2016)',
  'Rachel Cooper, Classifying Madness: A Philosophical Examination of the Diagnostic and Statistical Manual of Mental Disorders (Springer, 2005)',
  'Peter Zachar, A Metaphysics of Psychopathology (MIT Press, 2014)',
  'Shitij Kapur, "Psychosis as a State of Aberrant Salience" (American Journal of Psychiatry, 2003)',
  'Paul C. Fletcher & Chris D. Frith, "Perceiving Is Believing: A Bayesian Approach to Explaining the Positive Symptoms of Schizophrenia" (Nature Reviews Neuroscience, 2009)',
  'Neil Levy, Neuroethics: Challenges for the 21st Century (Cambridge UP, 2007)',
  'Marcello Ienca & Roberto Andorno, "Towards New Human Rights in the Age of Neuroscience and Neurotechnology" (Life Sciences, Society and Policy, 2017)',
  'Joshua D. Greene & Jonathan Cohen, "For the Law, Neuroscience Changes Nothing and Everything" (Phil. Trans. R. Soc. B, 2004)',
];

const expansion: SuiteExpansion = {
  suiteId: 'neuro-self-psychiatry',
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
