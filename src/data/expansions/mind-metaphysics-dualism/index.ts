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

const expansion: SuiteExpansion = {
  suiteId: 'mind-metaphysics-dualism',
  addedPrimarySources: [
    'Baruch Spinoza, Ethics, Part II (1677) & G. W. Leibniz, Monadology / New System (1695, 1714)',
    'Saul Kripke, Naming and Necessity (Harvard UP, 1980)',
    'David Chalmers, The Conscious Mind (Oxford UP, 1996) & "The Combination Problem for Panpsychism" (2016)',
    'William Jaworski, Structure and the Metaphysics of Mind (Oxford UP, 2016)',
    'Martine Nida-Rümelin, "The Non-Descriptive Individual Nature of Conscious Subjects" (2018)',
    'Jessica Wilson, Metaphysical Emergence (Oxford UP, 2021) & Philip Goff, Consciousness and Fundamental Reality (2017)',
  ],
  subfields: [
    {
      id: 'dualism-interaction',
      name: 'Cartesian Dualism, Interaction & Contemporary Neo-Dualisms',
      summary:
        'Examines Descartes’ Meditation VI Real Distinction and Divisibility arguments alongside Princess Elisabeth of Bohemia’s mechanistic contact challenge, Malebranche’s occasionalism, Leibniz’s pre-established harmony, Jackson/Campbell epiphenomenalism, Kim’s Pairing Problem, contemporary Neo-Cartesianism (Nida-Rümelin, Swinburne), and Neo-Aristotelian Hylomorphism (Jaworski).',
      coreTension:
        'How can an immaterial or non-reducible mind/subject exercise genuine causal agency over physical matter without violating spatial pairing, conservation laws, or collapsing into self-stultifying epiphenomenalism?',
      whyOftenOverlooked:
        'Introductory courses caricaturize Descartes via Meditation II doubt (Masked Man Fallacy) and ignore Elisabeth’s 1643 anticipation of Kim’s Pairing Problem as well as modern Neo-Cartesian and Hylomorphic alternatives.',
      researchFrontierAndGaps:
        'Live 2020–2026 debates test whether Nida-Rümelin’s non-descriptive subjecthood and Swinburne’s informative designators resist de se indexical physicalism, whether Bailey/Rasmussen-style primitive causal pairings answer Kim’s Pairing Problem, and whether Jaworski’s hylomorphic structural constraints break Standard Model microphysical closure or collapse into Subset/Weak Emergence.',
    },
    {
      id: 'physicalism-supervenience',
      name: 'Physicalism, Supervenience & Causal Exclusion',
      summary:
        'Traces Mind-Brain Type Identity (Place, Feigl, Smart’s topic-neutral translations), Donald Davidson’s Anomalous Monism (Token Identity without strict mental laws), Kim’s modal supervenience taxonomy (Weak, Strong, Local, Global), Hempel’s Dilemma, Kim’s Supervenience/Causal Exclusion Argument (CDP + anti-overdetermination), and Non-Reductive Physicalist escapes (Yablo’s Proportionality, Shoemaker–Wilson Subset Realization, Bennett’s counterfactual test, Woodward/List–Menzies interventionism, and Grounding).',
      coreTension:
        'If every physical bodily movement already has a sufficient physical neural cause (Causal Closure) and mental states supervene on neural states, how can irreducible mental properties do genuine non-redundant causal work without systematic overdetermination?',
      whyOftenOverlooked:
        'Learners frequently treat bare Supervenience as equivalent to Physicalism (missing Weak vs. Strong and Fine’s {Socrates} grounding critique) and conflate Davidson’s Token Identity with Type Identity or miss why Causal Closure permits epiphenomenalism.',
      researchFrontierAndGaps:
        'Contemporary 2020–2026 metaphysics debates whether Subset Realization (Wilson 2021) and information-theoretic Causal Emergence (Hoel 2017; Woodwardian causal abstraction in AI) rescue genuine ontic macro-causation or merely pragmatic explanatory relevance (Ney 2010), alongside whether Grounding Physicalism (Dasgupta 2014) eliminates all brute psychophysical necessities.',
    },
    {
      id: 'functionalism-multiple-realizability',
      name: 'Functionalism, Multiple Realizability & Russellian Monism',
      summary:
        'Covers Putnam’s Turing-Machine Functionalism, Armstrong–Lewis Causal-Role / Analytic Functionalism (Ramsey sentences & Role vs. Realizer split), Psychofunctionalism, Fodor’s Special Sciences & Multiple Realizability, Polger & Shapiro’s Official Recipe audit (2016), Ned Block’s China Brain (1978) and Blockhead (1981), Chalmers’ counterfactual computation fix, and Russellian Monism / Constitutive Panpsychism vs. the Combination & Decombination Problems.',
      coreTension:
        'Does abstracting mind to substrate-neutral computational roles capture real cognition and consciousness—or does it swing between chauvinistic Type Identity, China-Brain liberalism, Blockhead lookup illusions, and panpsychism’s Combination crisis?',
      whyOftenOverlooked:
        'Textbooks collapse Lewis’s Realizer Functionalism into Putnam’s anti-identity Role Functionalism, conflate Block’s 1978 anti-functionalist China Brain with his 1981 pro-computational Blockhead, and repeat sloppy Multiple Realizability tropes that fail Polger & Shapiro’s grain-size audit.',
      researchFrontierAndGaps:
        'Two explosive 2023–2026 battlegrounds define the frontier: (1) Computational Functionalism vs. Biological/Blockian Naturalism in evaluating LLM consciousness indicators (Butlin, Long, Bengio et al. 2023) and mechanistic interpretability vs. "stochastic Blockheads"; (2) whether Phenomenal Powers, Panqualityism, or Priority Cosmopsychism resolve Chalmers’ tripartite Combination Problem without reopening a zombie explanatory gap (Papineau 2020; Goff 2023).',
    },
  ],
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
