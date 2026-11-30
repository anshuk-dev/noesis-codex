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
  suiteId: 'cogsci-architecture-concepts',
  addedPrimarySources: [
    'Jerry Fodor, The Mind Doesn’t Work That Way (MIT Press, 2000)',
    'Dan Sperber, "Modularity and Relevance" in Mapping the Mind (1994)',
    'Peter Carruthers, The Architecture of the Mind (Oxford UP, 2006) & The Opacity of Mind (2011)',
    'Susan Carey, The Origin of Concepts (Oxford UP, 2009)',
    'Jesse J. Prinz, Furnishing the Mind: Concepts and Their Perceptual Basis (MIT Press, 2002)',
    'Edouard Machery, Doing Without Concepts (Oxford UP, 2009)',
    'Susanna Siegel, The Rationality of Perception (Oxford UP, 2017) & Fiona Macpherson (2012)',
    'Chaz Firestone & Brian J. Scholl, "Cognition Does Not Affect Perception" (BBS, 2016)',
    'Gerd Gigerenzer & Peter Todd, Simple Heuristics That Make Us Smart (1999); Keith Stanovich (2011)',
    'José Luis Bermúdez, Thinking Without Words (2003); Kristin Andrews (2012, 2020); Joëlle Proust (2013)',
  ],
  subfields: [
    {
      id: 'modularity-nativism',
      name: 'Cognitive Architecture, Modularity & Concept Nativism',
      summary:
        'Examines Jerry Fodor’s 1983 modularity architecture (9 properties, informational encapsulation vs. central isotropy, Quineanism, and Fodor’s First Law), Evolutionary Massive Modularity (Cosmides–Tooby, Sperber’s proper vs. actual domains, Carruthers’s frugal Turing-complete modules and cognitive conception of language), Fodor’s 2000 input-routing critique, and the Nativism vs. Neo-Empiricism developmental debate (Chomsky’s Poverty of the Stimulus, Spelke’s Core Knowledge, Baillargeon’s VoE vs. Piaget, Carey’s Quinian Bootstrapping, and Prinz’s perceptual Proxytypes).',
      coreTension:
        'How can human cognition combine lightning-fast, domain-specific automaticity with open-ended, cross-domain abduction and conceptual novelty—without collapsing into Fodor’s uncomputable Frame Problem, an infinite regress of module routers, or Mad-Dog Concept Nativism?',
      whyOftenOverlooked:
        'Courses routinely reduce Fodor (1983) to "the brain has specialized boxes," conflate domain specificity with informational encapsulation, omit Fodor’s 2000 routing dilemma against massive modularity, and pit caricature blank-slate empiricism against caricature innate-carburetor nativism while missing Carey’s Quinian bootstrapping breakthrough.',
      researchFrontierAndGaps:
        'Three 2023–2026 frontiers dominate: (1) Whether sparse Mixture-of-Experts (MoE) gating routers in frontier LLMs solve or quietly reproduce Fodor’s input-routing problem; (2) Testing whether massive self-supervised video-language models acquire Spelke-style Core Knowledge (IntPhys / Baby Intuitions Benchmark) or show persistent sample-efficiency and object-agency gaps; and (3) Whether transformer in-context learning and symbolic Chain-of-Thought scratchpads instantiate genuine Carey-style Quinian bootstrapping with expressive-power expansion.',
    },
    {
      id: 'concepts-cognitive-penetrability',
      name: 'Theories of Concepts, Pluralism & Cognitive Penetrability',
      summary:
        'Traces the evolution of concept theories from Classical necessary-and-sufficient definitions through Roschian Prototypes, Medin–Schaffer/Nosofsky Exemplars, and Gopnik–Meltzoff/Keil Theory-Theory, to Fodor & Lepore’s Pet Fish compositionality critique, Fodor’s 1998 Informational Atomism (and Mad-Dog Nativism retreat), and Machery’s Heterogeneity/Concept Eliminativism. Connects concepts to perception via Macpherson’s synchronic Cognitive Penetrability criteria, Siegel’s Phenomenal Contrast and Epistemic Downgrade, and Firestone & Scholl’s (2016) six-pitfall and El Greco critique.',
      coreTension:
        'Can any single theory of concepts simultaneously explain graded categorization, causal-essentialist inference, and systematic compositionality—and can top-down beliefs or desires synchronically penetrate perceptual experience without either failing psychophysical controls or hijacking perceptual justification?',
      whyOftenOverlooked:
        'Learners repeatedly mistake Rosch’s typicality effects for disproof of classical/atomistic cores (forgetting Armstrong–Gleitman’s odd numbers), confuse Machery’s taxonomic eliminativism with denying prototypes/theories exist, and lump diachronic perceptual learning, high-level content, and peripheral attention under "cognitive penetrability."',
      researchFrontierAndGaps:
        'Two acute 2023–2026 battlegrounds define the field: (1) Mechanistic interpretability of deep representations asks whether Sparse Autoencoder features behave like Fodorian informational atoms or Machery-style heterogeneous mixtures of exemplars, prototypes, and local causal circuits; (2) Multimodal Vision-Language Models (VLMs) and predictive-coding architectures re-ignite the Firestone–Scholl vs. Lupyan–Macpherson debate over whether cross-attention language conditioning induces genuine *synchronic cognitive penetrability* and Siegel-style *Bayesian wishful hallucination* in visual encoders.',
    },
    {
      id: 'metacognition-rationality-animal',
      name: 'Bounded Rationality, Non-Conceptual Content & Animal Minds',
      summary:
        'Investigates Herbert Simon’s Bounded Rationality and Satisficing, Kahneman–Tversky’s Heuristics & Biases and Dual-Process Theory, Stanovich’s Tripartite Mind (Autonomous, Algorithmic, Reflective + Mindware), and Gerd Gigerenzer’s Ecological Rationality (Fast-and-Frugal heuristics, Bias–Variance Less-is-More). Bridges human rationality to Non-Conceptual Content (Evans’s Generality Constraint, Peacocke’s Scenario Content, McDowell vs. Kelly on Fineness of Grain, Heck/Speaks’s State vs. Content views, Bermúdez’s Proto-Logic & Intentional Ascent) and comparative Animal Minds (Morgan’s Canon vs. Sober’s Cladistic Parsimony, Andrews’s Folk Animal Psychology vs. Povinelli, and Carruthers vs. Proust on Animal Metacognition and Opacity of Mind).',
      coreTension:
        'What separates adaptive, non-conceptual, procedural intelligence—in human heuristics, fine-grained perception, and non-human animals—from reflective, metarepresentational, language-scaffolded rationality and genuine metacognition?',
      whyOftenOverlooked:
        'Pop accounts caricature Dual-Process Theory as "System 1 bad, System 2 good," overlook Gigerenzer’s statistical bias–variance argument, collapse State vs. Content Non-Conceptualism, misread Morgan’s Canon as asymmetric anthropodenial, and assume Carruthers’s *Opacity of Mind* denies introspective access to pain or sensory feelings.',
      researchFrontierAndGaps:
        'At the 2024–2026 comparative AI and animal frontier: (1) Cameron Buckner’s *From Deep Learning to Rational Machines* (2024) maps deep neural feature manifolds onto Bermúdezian/empiricist non-conceptual cognition; (2) Comparative benchmarks test whether LLM verbalized confidence ("I might be wrong") reflects Carruthersian post-hoc *confabulation* or genuine Proustian *procedural uncertainty monitoring*; and (3) Non-verbal animal/AI Theory-of-Mind probes test Andrews’s pluralistic Folk Psychology against Povinelli-style surface behavior-reading.',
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
