import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'aag-q141',
    number: 141,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'Sutton’s Bitter Lesson Core Claim',
    sourceAnchor: 'Richard S. Sutton, "The Bitter Lesson" (2019)',
    stem: 'Why does Richard Sutton call the history of AI a "bitter lesson" for researchers?',
    options: [
      'Because domain experts repeatedly invest years encoding human intuition into AI, only to be surpassed in the long run by general-purpose *search and learning* methods scaling with massive compute',
      'Because computers cannot learn chess or Go',
      'Because hand-crafted GOFAI rules always win at scale',
      'Because GPUs are expensive',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sutton’s essay surveys chess (Deep Blue), Go (AlphaGo/AlphaZero), speech, and vision: human-knowledge engineering gives short-term gains, then gets crushed by general compute-scaling methods.',
    teachingTakeaway:
      'Bitter Lesson: General search + learning + compute beat hand-crafted human domain priors over time.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'Wrong.', refutation: 'AI crushed chess and Go.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Sutton argues GOFAI priors lose at scale.' },
      3: { trapName: 'Cost Triviality', whyTempting: 'True.', refutation: 'Not the philosophical lesson.' },
    },
  },
  {
    id: 'aag-q142',
    number: 142,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'Kaplan vs. Chinchilla Scaling Laws',
    sourceAnchor: 'Jared Kaplan et al. (2020) & Jordan Hoffmann et al. (2022)',
    stem: 'What major correction did DeepMind’s *Chinchilla* (Hoffmann et al. 2022) make to Kaplan et al.’s (2020) neural scaling laws?',
    options: [
      'Parameters and training tokens should scale *equally* (~20 tokens per parameter) for compute-optimal pre-training, showing earlier models like Gopher and GPT-3 were severely *under-trained* on tokens',
      'Models should train on zero tokens',
      'Only 1-million-parameter models work',
      'Loss increases as compute increases',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kaplan et al. recommended scaling parameters much faster than data; Chinchilla fixed a learning-rate-schedule confound and proved 70B parameters on 1.4T tokens beat 280B Gopher on 300B tokens at the same compute.',
    teachingTakeaway:
      'Chinchilla rule: Scale parameters N and data tokens D in lockstep (~20 tokens/param) for training-compute optimality.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Scale Error', whyTempting: 'False.', refutation: 'False.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Loss drops smoothly as a power law.' },
    },
  },
  {
    id: 'aag-q143',
    number: 143,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'Pearl’s Three-Rung Causal Ladder',
    sourceAnchor: 'Judea Pearl & Dana Mackenzie, The Book of Why (2018), Ch. 1',
    stem: 'Which ordering correctly lists Judea Pearl’s *Ladder of Causation* from lowest to highest epistemic power?',
    options: [
      'Rung 1: Association (seeing `P(y|x)`), Rung 2: Intervention (doing `P(y|do(x))`), Rung 3: Counterfactuals (imagining `P(y_x | x′, y′)`)',
      'Rung 1: Counterfactuals, Rung 2: Association, Rung 3: Intervention',
      'Rung 1: Syntax, Rung 2: Semantics, Rung 3: Pragmatics',
      'Rung 1: Hardware, Rung 2: Software, Rung 3: Wetware',
    ],
    correctIndex: 0,
    correctExplanation:
      'Seeing (correlation) → Doing (active manipulation) → Imagining (retrospective "what if I had acted differently?"). Each rung strictly subsumes the previous one mathematically.',
    teachingTakeaway:
      'Pearl’s Ladder: Rung 1 Seeing (`P(y|x)`) < Rung 2 Doing (`do(x)`) < Rung 3 Imagining (Counterfactuals).',
    distractorAnalysis: {
      1: { trapName: 'Scrambled Order', whyTempting: 'Uses real terms.', refutation: 'Wrong hierarchy.' },
      2: { trapName: 'Morris Semiotics', whyTempting: 'Suite 10.', refutation: 'Not Pearl.' },
      3: { trapName: 'Generic Stack', whyTempting: 'Wrong.', refutation: 'Not Pearl.' },
    },
  },
  {
    id: 'aag-q144',
    number: 144,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'Moravec’s Paradox',
    sourceAnchor: 'Hans Moravec, Mind Children (1988)',
    stem: 'What surprising reversal in AI difficulty does *Moravec’s Paradox* capture?',
    options: [
      'Abstract adult reasoning (chess, symbolic calculus) is computationally cheap for AI, whereas unconscious sensorimotor perception and physical dexterity (walking on uneven terrain, folding clothes) are enormously hard',
      'Chess is harder than folding laundry',
      'Robots cannot compute addition',
      'Humans cannot walk',
    ],
    correctIndex: 0,
    correctExplanation:
      'Evolution spent hundreds of millions of years optimizing sensory-motor cortex; conscious symbolic reasoning is a recent evolutionary thin veneer—explaining why LLMs write poetry while humanoid robotics still lags.',
    teachingTakeaway:
      'Moravec’s Paradox: High-level abstract thought is easy; sensorimotor physical coping is hard.',
    distractorAnalysis: {
      1: { trapName: 'Pre-AI Intuition', whyTempting: 'Exact opposite of Moravec.', refutation: 'Deep Blue beat Kasparov in 1997; laundry still challenges robots.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Trivial.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q145',
    number: 145,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'What Is "Inference-Compute / Over-Training" Beyond Chinchilla?',
    sourceAnchor: 'Llama-3 / Gemma Technical Reports (2024)',
    stem: 'Why did 2024–2025 open-weight labs deliberately *violate* Chinchilla’s 20-tokens-per-parameter ratio by training 8B models on 15 trillion tokens (~1,800 tokens/param)?',
    options: [
      'Because Chinchilla optimizes *training* compute only; once a model is served to millions of users, *over-training a smaller model* yields far cheaper, faster *inference* at equal quality',
      'Because Chinchilla proved data doesn’t matter',
      'Because 8B models cannot read more than 100 tokens',
      'Because training GPUs are free',
    ],
    correctIndex: 0,
    correctExplanation:
      'If you train once and run inference billions of times, minimizing inference FLOPs beats minimizing training FLOPs—explaining the shift to heavily over-trained compact models.',
    teachingTakeaway:
      'Chinchilla optimizes *training* FLOPs; modern over-training optimizes *inference* cost at deployment.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Over-training uses *massive* data.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: '15T tokens.' },
      3: { trapName: 'Silly', whyTempting: 'False.', refutation: 'Training is very expensive.' },
    },
  },
  {
    id: 'aag-q146',
    number: 146,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Schaeffer et al.’s Metric Artifact Analysis',
    sourceAnchor: 'Rylan Schaeffer, Brando Miranda & Sanmi Koyejo, NeurIPS (2023)',
    stem: 'According to Schaeffer et al. (2023), why does multi-digit arithmetic appear to "emerge suddenly" at 100B parameters on exact-match accuracy?',
    options: [
      'Because per-digit token accuracy improves *smoothly* with scale, and raising a smooth curve to the power of sequence length (`p^k`) mathematically creates a sharp non-linear cliff on exact-match pass/fail scoring',
      'Because 10B models have zero math weights',
      'Because exact-match metrics are linear',
      'Because transformers memorize all 20-digit numbers',
    ],
    correctIndex: 0,
    correctExplanation:
      'If a model gets each digit right with probability 0.5 → 0.7 → 0.9, then 5-digit exact-match accuracy jumps `0.03 → 0.17 → 0.59`—looking like sudden magic emergence when underlying loss improved smoothly.',
    teachingTakeaway:
      'Discontinuous metrics (`p^k`, all-or-nothing exact match) turn smooth underlying scaling into apparent sudden cliffs.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Smaller models get partial digits right.' },
      2: { trapName: 'Math Error', whyTempting: 'Wrong.', refutation: 'Exact-match over strings is steeply non-linear.' },
      3: { trapName: 'Memorization Myth', whyTempting: 'False.', refutation: 'There are 10^20 combinations.' },
    },
  },
  {
    id: 'aag-q147',
    number: 147,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Shumailov et al.’s Model Collapse vs. AlphaZero Self-Play',
    sourceAnchor: 'Ilia Shumailov et al., Nature (2024) & David Silver et al. (2017)',
    stem: 'Why did AlphaZero *improve* to superhuman Go mastery via 100% synthetic self-play without suffering Shumailov’s *Model Collapse*?',
    options: [
      'Because AlphaZero’s self-play was grounded by an *exact external ground-truth verifier* (the deterministic rules and win/loss outcomes of Go), whereas uncurated generative text self-training lacks a truth filter and amplifies sampling drift',
      'Because Go has no rules',
      'Because AlphaZero scraped Twitter',
      'Because Model Collapse only affects images',
    ],
    correctIndex: 0,
    correctExplanation:
      'The decisive dividing line for synthetic data: *unfiltered* recursive imitation collapses tails; *verifier-grounded* RL self-play (Go, chess, unit-tested code, formal math) prunes errors and climbs beyond human data.',
    teachingTakeaway:
      'Uncurated synthetic imitation → Model Collapse; Verifier-grounded synthetic search → Superhuman ascent.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'Go has exact rules.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'AlphaZero used zero human games.' },
      3: { trapName: 'Modality Error', whyTempting: 'False.', refutation: 'Shumailov et al. proved it for LLMs, VAEs, and GMMs.' },
    },
  },
  {
    id: 'aag-q148',
    number: 148,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Pearl’s Backdoor Criterion & Collider Bias',
    sourceAnchor: 'Judea Pearl, Causality (2009) & The Book of Why (2018)',
    stem: 'In Judea Pearl’s causal DAG framework, why is "just control for every available variable in the regression" a dangerous statistical mistake?',
    options: [
      'Because conditioning on a *collider* (a common effect `X → Z ← Y`) or a *mediator* (`X → Z → Y`) opens spurious non-causal bias or blocks the true causal effect—only a valid *Backdoor* set should be adjusted',
      'Because regressions cannot handle more than 2 variables',
      'Because colliders never exist in nature',
      'Because correlation always equals causation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Classic Berkson’s paradox / collider bias: if talent and looks both cause Hollywood fame, conditioning on "famous actors" induces a fake negative correlation between talent and looks!',
    teachingTakeaway:
      'Don’t control for everything blindly: conditioning on a *collider* (`X → Z ← Y`) *creates* fake correlation!',
    distractorAnalysis: {
      1: { trapName: 'Math Error', whyTempting: 'False.', refutation: 'Computers regress thousands of variables easily.' },
      2: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Colliders are ubiquitous.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Pearl’s life work refutes this.' },
    },
  },
  {
    id: 'aag-q149',
    number: 149,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Gary Marcus’s Critique of Pure Deep Learning',
    sourceAnchor: 'Gary Marcus, "Deep Learning: A Critical Appraisal" (2018) & "Next Decade in AI" (2020)',
    stem: 'Which four cognitive capacities does Gary Marcus argue pure statistical deep learning lacks without neurosymbolic integration?',
    options: [
      'Data efficiency, out-of-distribution causal/compositional generalization, explicit variable-binding rules, and structured persistent world knowledge',
      'Matrix multiplication, GPU parallelization, backpropagation, and softmax',
      'Tokenization, BPE, dropout, and AdamW',
      'Color vision, audio playback, and HTML rendering',
    ],
    correctIndex: 0,
    correctExplanation:
      'Marcus concedes deep learning’s prowess at perceptual pattern-matching while pressing its weakness on sample efficiency, OOD extrapolation, variable binding, and explicit causal world models.',
    teachingTakeaway:
      'Marcus’s critique targets OOD extrapolation, variable binding, sample efficiency, and structured world models.',
    distractorAnalysis: {
      1: { trapName: 'DL Mechanics', whyTempting: 'Deep learning components.', refutation: 'DL obviously has these.' },
      2: { trapName: 'NLP Mechanics', whyTempting: 'DL components.', refutation: 'Standard DL tools.' },
      3: { trapName: 'UI/Media', whyTempting: 'Irrelevant.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q150',
    number: 150,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Melanie Mitchell’s ConceptARC & Fluid Abstraction',
    sourceAnchor: 'Arsenii Moskvichev, Victor Vikram Odouard & Melanie Mitchell (2023)',
    stem: 'What did Moskvichev, Odouard, and Mitchell’s *ConceptARC* benchmark reveal when comparing human participants to frontier LLMs?',
    options: [
      'Humans effortlessly abstracted simple spatial/relational concepts ("above/below", "inside/outside", "complete symmetry") from 2–3 grid examples (~90%+ accuracy), whereas pure LLMs struggled dramatically on novel topological abstractions',
      'LLMs scored 100% while humans scored 10%',
      'ConceptARC tests memorized historical dates',
      'Humans need 10,000 examples to learn "inside"',
    ],
    correctIndex: 0,
    correctExplanation:
      'ConceptARC isolated clean elementary relational concepts so memorization couldn’t hide gaps—exposing how far human few-shot conceptual abstraction still leads pure next-token prediction.',
    teachingTakeaway:
      'ConceptARC: 2-shot visual relational concepts ("inside", "symmetry") are trivial for humans, tough for pure pattern-matching LLMs.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Result', whyTempting: 'Opposite.', refutation: 'Humans crushed pure LLMs.' },
      2: { trapName: 'Factual Error', whyTempting: 'Wrong.', refutation: 'ConceptARC uses 2D colored grid puzzles.' },
      3: { trapName: 'Sample-Efficiency Inversion', whyTempting: 'False.', refutation: '2–3 examples suffice for humans.' },
    },
  },
  {
    id: 'aag-q151',
    number: 151,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'Zečević et al.’s "Causal Parrots"',
    sourceAnchor: 'Matej Zečević et al., "Causal Parrots: Large Language Models May Talk Causality But Are Not Causal", TMLR (2023)',
    stem: 'Why do Zečević et al. (2023) call LLMs "Causal Parrots" even when they score high on standard causal-reasoning benchmarks?',
    options: [
      'Because LLMs memorize known causal relationships written in human text (Rung 1 correlation of causal statements) rather than running genuine *do-calculus* over novel, counter-factualized structural causal graphs',
      'Because LLMs literally squawk like birds',
      'Because causal graphs have no text descriptions',
      'Because Pearl proved causality doesn’t exist',
    ],
    correctIndex: 0,
    correctExplanation:
      'When you rename variables or flip edge directions in a fictional causal DAG (breaking corpus priors), LLMs often revert to memorized real-world correlations—revealing Rung-1 parroting rather than Rung-2 computation.',
    teachingTakeaway:
      'Test causal reasoning by *perturbing priors* in novel DAGs—memorized science facts ≠ Rung-2 causal inference.',
    distractorAnalysis: {
      1: { trapName: 'Literalism', whyTempting: 'Joke.', refutation: 'Echoes Bender’s "Stochastic Parrots."' },
      2: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Textbooks describe causal graphs in prose.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Pearl formalized causality.' },
    },
  },
  {
    id: 'aag-q152',
    number: 152,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'Test-Time Compute & The Bitter Lesson',
    sourceAnchor: 'Charlie Snell et al. (2024) & OpenAI o1/o3 (2024–2025)',
    stem: 'Why does *test-time compute scaling* (allocating variable RL-trained search/thought tokens per query) represent a direct continuation of Richard Sutton’s Bitter Lesson?',
    options: [
      'Because instead of hand-coding domain-specific reasoning heuristics, it scales *general-purpose search and learned value/policy networks* dynamically at inference time',
      'Because it abandons compute completely',
      'Because it relies strictly on hand-written Prolog rules',
      'Because it eliminates all neural weights',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sutton explicitly named *search* and *learning* as the twin Bitter-Lesson engines; AlphaGo combined neural learning with MCTS search, and o1/R1/test-time scaling brings general search into LLM reasoning.',
    teachingTakeaway:
      'Test-time reasoning scaling = Bitter Lesson’s *general search + learning* moved from board games into language/code.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Uses *more* inference compute.' },
      2: { trapName: 'GOFAI Return', whyTempting: 'Wrong.', refutation: 'Learned RL search, not hand-coded Prolog.' },
      3: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'Runs on neural transformer weights.' },
    },
  },
  {
    id: 'aag-q153',
    number: 153,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'AlphaGeometry & AlphaProof as Neurosymbolic Hybrids',
    sourceAnchor: 'Trieu Trinh et al., Nature (2024) & Google DeepMind (2024)',
    stem: 'Why do both deep-learning fans and Gary Marcus’s neurosymbolic camp claim DeepMind’s *AlphaGeometry / AlphaProof* as a victory?',
    options: [
      'Because it paired a *neural language model* (proposing creative auxiliary constructions/proof steps) with a *formal symbolic deduction engine / Lean proof checker* (guaranteeing exact soundness)—vindicating hybrid synergy',
      'Because it used zero neural networks',
      'Because it used zero symbolic verification',
      'Because it failed every Olympiad problem',
    ],
    correctIndex: 0,
    correctExplanation:
      'Neural intuition tames the combinatorial explosion of symbolic search, while the formal symbolic engine eliminates neural hallucination—a textbook neurosymbolic triumph.',
    teachingTakeaway:
      'AlphaGeometry/AlphaProof = neural intuition + formal symbolic proof-checking, combining the strengths of both camps.',
    distractorAnalysis: {
      1: { trapName: 'Pure GOFAI Myth', whyTempting: 'Wrong.', refutation: 'Relied crucially on a transformer LM.' },
      2: { trapName: 'Pure Neural Myth', whyTempting: 'Wrong.', refutation: 'Relied on DD+AR symbolic engine / Lean.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Achieved IMO Silver-medal level.' },
    },
  },
  {
    id: 'aag-q154',
    number: 154,
    tier: 'Expert',
    subfield: 'scaling-agi-limits',
    topic: 'ARC-AGI-1 vs. ARC-AGI-2 & Efficiency',
    sourceAnchor: 'François Chollet (2019, 2025) & ARC Prize',
    stem: 'When test-time search systems (like o3 in Dec 2024) scored ~87% on ARC-AGI-1 by spending thousands of dollars of compute per puzzle, why did François Chollet argue ARC-AGI was still not "AGI solved"?',
    options: [
      'Because intelligence in Chollet’s 2019 definition is *skill-acquisition efficiency* (generalization per unit prior and compute)—so brute-forcing thousands of candidate programs at huge cost fails human-like low-compute abstraction, motivating ARC-AGI-2',
      'Because Chollet banned computers from using electricity',
      'Because o3 scored 0% on ARC-AGI-1',
      'Because ARC-AGI only tests memorized history trivia',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chollet’s *On the Measure of Intelligence* explicitly defines intelligence as *conversion efficiency* from priors + experience to skill—not raw brute-force compute expenditure at test time.',
    teachingTakeaway:
      'Chollet: High score via massive test-time search compute ≠ human-like sample/compute-efficient fluid intelligence.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'o3 high-compute scored ~87%.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'ARC-AGI avoids trivia completely.' },
    },
  },
  {
    id: 'aag-q155',
    number: 155,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'Pre-Training Data Wall',
    sourceAnchor: 'Pablo Villalobos et al. (Epoch AI, 2022/2024)',
    stem: 'What is the "pre-training data wall" identified by Epoch AI and scaling researchers?',
    options: [
      'The looming exhaustion of high-quality public human-written internet text (~10^13 tokens) relative to rapidly growing Chinchilla-optimal training compute budgets',
      'A physical concrete wall around server rooms',
      'A bug preventing Python from reading CSV files',
      'Running out of electricity worldwide in 2020',
    ],
    correctIndex: 0,
    correctExplanation:
      'Compute grows ~4x/year while human public text grows slowly—forcing frontier AI toward synthetic RLVR data, multimodal video/sensor streams, and test-time compute.',
    teachingTakeaway:
      'Public human text is finite (~10^13 tokens), pushing scaling from corpus ingestion to synthetic RL and test-time search.',
    distractorAnalysis: {
      1: { trapName: 'Literalism', whyTempting: 'Word "wall."', refutation: 'Data supply bottleneck.' },
      2: { trapName: 'Tech Error', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Wrong Bottleneck', whyTempting: 'Power is a constraint, not the data wall.', refutation: 'Specifically about token supply.' },
    },
  },
  {
    id: 'aag-q156',
    number: 156,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Lake, Ullman, Tenenbaum & Gershman (2017) Core Knowledge',
    sourceAnchor: 'Brenden Lake et al., "Building Machines That Learn and Think Like People", BBS (2017)',
    stem: 'What "core knowledge" priors do Lake, Tenenbaum, and colleagues argue enable human infants to learn vastly faster than tabula-rasa neural networks?',
    options: [
      'Innate developmental priors for *intuitive physics* (object permanence, solidity, gravity) and *intuitive psychology* (goal-directed agents), combined with compositional causal world-models',
      'Pre-loaded English dictionaries at birth',
      'Infinite RAM',
      'Zero evolutionary priors',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on Elizabeth Spelke’s developmental psychology, Lake et al. argue infants start with structured intuitive physics and agency priors—supporting rapid model-building from tiny data.',
    teachingTakeaway:
      'Human sample efficiency relies on evolved *intuitive physics & psychology* priors + compositional causal modeling.',
    distractorAnalysis: {
      1: { trapName: 'Extreme Nativism', whyTempting: 'Wrong.', refutation: 'Words are learned, not innate.' },
      2: { trapName: 'Tech Metaphor', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Tabula Rasa', whyTempting: 'Opposite.', refutation: 'They argue *for* strong innate priors.' },
    },
  },
  {
    id: 'aag-q157',
    number: 157,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Rung 1 → Rung 2 Fallacy (Confounding)',
    sourceAnchor: 'Judea Pearl, The Book of Why (2018)',
    stem: 'Observational records show patients who carry cigarette lighters in their pockets have much higher lung cancer rates. Concluding "banning lighters prevents lung cancer" commits which Pearlian error?',
    options: [
      'A Rung 1 → Rung 2 error: mistaking passive association (`P(cancer | lighter)`) for an interventional causal effect (`P(cancer | do(no lighter))`) while ignoring the common confounder (*smoking*)',
      'A Rung 3 counterfactual success',
      'A Backdoor Criterion triumph',
      'Moravec’s Paradox',
    ],
    correctIndex: 0,
    correctExplanation:
      'Smoking causes both carrying a lighter AND lung cancer. Intervening on the lighter (`do(no lighter)`) leaves smoking untouched and saves zero lives!',
    teachingTakeaway:
      'Confounder trap: Intervening on a side-effect (lighter) leaves the common cause (smoking) intact.',
    distractorAnalysis: {
      1: { trapName: 'Wrong Rung', whyTempting: 'Wrong.', refutation: 'It’s a Rung 1→2 failure.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Backdoor adjustment for smoking removes the spurious link.' },
      3: { trapName: 'Wrong Concept', whyTempting: 'Different subfield.', refutation: 'Moravec is sensorimotor vs. abstract.' },
    },
  },
  {
    id: 'aag-q158',
    number: 158,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'Pearl’s Rung 3 (Counterfactuals) vs. Rung 2 (Interventions)',
    sourceAnchor: 'Judea Pearl, The Book of Why (2018)',
    stem: 'Why does Pearl place *Counterfactuals* (Rung 3) strictly *above* *Interventions / RCTs* (Rung 2)?',
    options: [
      'A Randomized Controlled Trial (Rung 2) measures population-average causal effects (`do(X)`), whereas a *retrospective counterfactual* ("Given that Joe took the drug and died, would *Joe* have lived had he not taken it?") requires individual-level structural equations (`SCM`)',
      'RCTs are impossible in medicine',
      'Counterfactuals require no causal model at all',
      'Rung 3 is purely correlational',
    ],
    correctIndex: 0,
    correctExplanation:
      'You can’t re-run Joe’s exact past life with an RCT; counterfactuals evaluate parallel worlds sharing Joe’s actual noise/context variables (`U`), requiring a full Structural Causal Model.',
    teachingTakeaway:
      'Rung 2 (RCTs) = population average `do(X)`; Rung 3 (Counterfactuals) = retrospective individual "what if?" requiring an SCM.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'RCTs are the gold standard for Rung 2.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Rung 3 requires the *most* detailed causal model.' },
      3: { trapName: 'Rung 1 Confusion', whyTempting: 'Backwards.', refutation: 'Rung 1 is correlational.' },
    },
  },
  {
    id: 'aag-q159',
    number: 159,
    tier: 'Expert',
    subfield: 'scaling-agi-limits',
    topic: 'Bitter Lesson vs. "In-Context Learning as Implicit Search"',
    sourceAnchor: 'Von Oswald et al. (2023) & Sutton (2019)',
    stem: 'How do recent mechanistic findings—showing Transformers implement *implicit gradient descent* inside their forward-pass attention layers during in-context learning—reconcile scaling with algorithmic learning?',
    options: [
      'They show scaled Transformers don’t merely memorize static tables; outer pre-training *discovers general inner learning algorithms* (mesa-optimization / in-context gradient descent) inside the weights, fulfilling the Bitter Lesson recursively',
      'They prove Transformers cannot learn from examples',
      'They eliminate backpropagation during pre-training',
      'They vindicate hand-coded 1980s expert systems',
    ],
    correctIndex: 0,
    correctExplanation:
      'Meta-learning inside the forward pass shows outer compute scaling can synthesize flexible inner learning algorithms automatically—bridging Sutton’s scaling thesis with Suite 13’s mesa-optimization risks.',
    teachingTakeaway:
      'Scaled pre-training can synthesize *inner learning algorithms* (in-context SGD) inside the weights.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'In-context learning is a hallmark of Transformers.' },
      2: { trapName: 'Training Error', whyTempting: 'Wrong.', refutation: 'Pre-training still uses backprop.' },
      3: { trapName: 'GOFAI Reversal', whyTempting: 'Opposite.', refutation: 'No hand-coded rules.' },
    },
  },
  {
    id: 'aag-q160',
    number: 160,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'What Is "Extrapolation vs. Interpolation" in Scaling?',
    sourceAnchor: 'Gary Marcus (2020) & Chollet (2019)',
    stem: 'Why do critics say huge neural scaling mainly improves *interpolation* inside the convex hull of training data rather than guaranteed *out-of-distribution (OOD) extrapolation*?',
    options: [
      'Because statistical function approximators fit dense training manifolds smoothly yet can fail unpredictably on novel structural rules or edge cases outside training support—unless equipped with general search or symbolic invariants',
      'Because neural networks cannot process unseen prompts',
      'Because training datasets already contain the future',
      'Because interpolation is mathematically impossible in high dimensions',
    ],
    correctIndex: 0,
    correctExplanation:
      'While high-dimensional manifolds make almost *everything* look like interpolation near massive corpora, genuinely novel rules (e.g., flipped chess physics or ConceptARC twists) still expose OOD brittleness.',
    teachingTakeaway:
      'Massive corpora turn many tasks into dense interpolation, leaving true OOD structural extrapolation as the harder test.',
    distractorAnalysis: {
      1: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'They handle unseen prompts within-distribution easily.' },
      2: { trapName: 'Absurdity', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'Math Error', whyTempting: 'Wrong.', refutation: 'Actually, in high dimensions everything is near the boundary—making extrapolation subtler.' },
    },
  },
  {
    id: 'aag-q161',
    number: 161,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'What Is "Power-Law Scaling"?',
    sourceAnchor: 'Jared Kaplan et al. (2020)',
    stem: 'What does it mean that LLM pre-training cross-entropy loss follows a *power law* with compute `C` (`L ∝ C^(-α)`)?',
    options: [
      'Loss drops instantly to zero at 10B parameters',
      'On a log-log plot, loss decreases linearly across many orders of magnitude of compute—meaning each fixed percentage reduction in loss requires multiplying compute by a constant factor',
      'Loss oscillates randomly up and down',
      'Only electrical power plants follow scaling laws',
    ],
    correctIndex: 1,
    correctExplanation:
      'Power laws look like straight lines on log-log graphs: predictable, smooth, and demanding exponentially more compute for each successive linear gain in perplexity.',
    teachingTakeaway:
      'Power-law scaling = straight line on log-log plot: predictable progress, yet exponentially rising compute cost per unit loss drop.',
    distractorAnalysis: {
      0: { trapName: 'Cliff Myth', whyTempting: 'Wrong.', refutation: 'Smooth decay, not instant zero.' },
      2: { trapName: 'Chaos Error', whyTempting: 'False.', refutation: 'Remarkably smooth.' },
      3: { trapName: 'Pun', whyTempting: 'Word "power."', refutation: 'Mathematical power-law function.' },
    },
  },
  {
    id: 'aag-q162',
    number: 162,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Why Test-Time Compute Has Diminishing Returns Without Verifiers',
    sourceAnchor: 'Charlie Snell et al. (2024) & Kambhampati et al. (2024)',
    stem: 'Why does spending 100x more test-time thinking tokens yield huge gains on Olympiad math or coding, yet much smaller gains on open-ended philosophical essays or novel medical diagnosis?',
    options: [
      'Because transformers cannot generate long essays',
      'Because math and code provide *cheap, exact verifiers* (unit tests, algebraic checks) to prune bad branches during search, whereas unverified open-ended reasoning lacks a reliable ground-truth filter',
      'Because medical diagnosis is already 100% solved',
      'Because essays use zero tokens',
    ],
    correctIndex: 1,
    correctExplanation:
      'Search without an accurate value function/verifier just generates longer plausible hallucinations; verification–generation asymmetry determines where test-time scaling shines.',
    teachingTakeaway:
      'Test-time compute scales cleanly *when* a reliable verifier/value-function can prune wrong search branches.',
    distractorAnalysis: {
      0: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'They generate essays easily.' },
      2: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'Obviously false.' },
      3: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q163',
    number: 163,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Subbarao Kambhampati on "LLM-Modulo" Planning',
    sourceAnchor: 'Subbarao Kambhampati et al., "LLMs Can’t Plan, But Can Help Planning in LLM-Modulo Frameworks" (ICML 2024)',
    stem: 'What empirical result did Subbarao Kambhampati et al. (2024) emphasize regarding pure autoregressive LLMs on classical Blocksworld planning?',
    options: [
      'Pure LLMs solved 100% of arbitrary-depth Blocksworld plans zero-shot',
      'Pure LLMs cannot even multiply two 2-digit numbers',
      'Pure LLMs exhibit brittle *approximate retrieval* rather than sound algorithmic planning—yet pairing LLMs as *idea generators* with external formal *verifiers/solvers* ("LLM-Modulo") achieves robust planning',
      'Planning is impossible in computer science',
    ],
    correctIndex: 2,
    correctExplanation:
      'Kambhampati’s "LLM-Modulo" paradigm echoes Marcus’s hybrid call: let LLMs propose candidate plans/heuristics, while external sound verifiers catch errors and steer search.',
    teachingTakeaway:
      'LLM-Modulo (Kambhampati 2024): LLM = approximate heuristic generator; External sound verifier = guarantee of valid planning.',
    distractorAnalysis: {
      0: { trapName: 'Inverted Result', whyTempting: 'Opposite.', refutation: 'Blocksworld accuracy collapsed as plan length grew.' },
      1: { trapName: 'Exaggeration', whyTempting: 'False.', refutation: '2-digit multiplication works.' },
      3: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'Classical planners solve Blocksworld trivially.' },
    },
  },
  {
    id: 'aag-q164',
    number: 164,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'Algorithmic Efficiency Scaling vs. Raw Hardware FLOPs',
    sourceAnchor: 'Epoch AI (Hernandez & Brown 2020; Ho et al. 2024)',
    stem: 'Empirical studies by Epoch AI (2024) found that *algorithmic efficiency* in vision and language models doubles roughly every ~8–9 months. How does this complicate pure hardware-centric scaling limits?',
    options: [
      'Because software/architectural improvements (Transformers, FlashAttention, Chinchilla ratios, MoE) act as an *effective compute multiplier*—driving capability growth even if physical GPU FLOPs slow down',
      'Because algorithms run with zero hardware',
      'Because Transformers were invented in 1950',
      'Because algorithmic progress stopped after AlexNet',
    ],
    correctIndex: 0,
    correctExplanation:
      'Effective compute = `Physical FLOPs × Algorithmic Efficiency`. Both physical scaling and algorithmic breakthroughs compound together.',
    teachingTakeaway:
      'Effective compute = Hardware FLOPs × Algorithmic Efficiency; software gains keep pushing capability even against hardware plateaus.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Anachronism', whyTempting: 'False.', refutation: 'Transformers = 2017.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Massive progress since 2012.' },
    },
  },
  {
    id: 'aag-q165',
    number: 165,
    tier: 'Expert',
    subfield: 'scaling-agi-limits',
    topic: 'Causal Representation Learning (Schölkopf)',
    sourceAnchor: 'Bernhard Schölkopf et al., "Toward Causal Representation Learning", Proc. IEEE (2021)',
    stem: 'How does Bernhard Schölkopf’s *Causal Representation Learning* bridge Sutton’s Bitter Lesson and Pearl’s Causal Ladder?',
    options: [
      'Instead of hand-coding symbolic causal variables by hand (GOFAI), it aims to *learn* latent causal variables and invariant mechanisms directly from high-dimensional observations and interventions',
      'It bans neural networks completely',
      'It proves correlation equals causation',
      'It replaces all data with random noise',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pearl’s classic SCMs assumed you already had clean human-defined variables ("smoking", "cancer"). Schölkopf’s program asks how deep learning can *discover* causal variables directly from raw pixels/tokens via invariance across interventions.',
    teachingTakeaway:
      'Causal Representation Learning = discovering Pearlian causal variables from raw high-dimensional data rather than hand-coding them.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Uses deep learning.' },
      2: { trapName: 'Pearl Violation', whyTempting: 'False.', refutation: 'Builds on Pearl.' },
      3: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q166',
    number: 166,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'What Is "OOD (Out-of-Distribution) Generalization"?',
    sourceAnchor: 'Gary Marcus (2020) & Melanie Mitchell (2021)',
    stem: 'What does it mean when an AI model fails *out-of-distribution (OOD)* generalization?',
    options: [
      'It performs well on test inputs drawn from the same statistical distribution as its training data, yet fails sharply when underlying rules, styles, or contexts shift outside training support',
      'It runs out of disk space',
      'It cannot be distributed over multiple GPUs',
      'It scores 0% on training data',
    ],
    correctIndex: 0,
    correctExplanation:
      'IID (independent and identically distributed) test sets flatter memorizers; OOD stress-tests reveal whether a model learned genuine invariant structure.',
    teachingTakeaway:
      'IID accuracy tests interpolation; OOD testing exposes whether the model truly grasped invariant rules.',
    distractorAnalysis: {
      1: { trapName: 'Systems Error', whyTempting: 'Wrong.', refutation: 'Statistical generalization term.' },
      2: { trapName: 'Distributed Systems Pun', whyTempting: 'Word "distribution."', refutation: 'Probability distribution.' },
      3: { trapName: 'Underfitting', whyTempting: 'Opposite.', refutation: 'OOD failures often happen alongside 100% training accuracy.' },
    },
  },
  {
    id: 'aag-q167',
    number: 167,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Pearl’s "Do-Operator" (`do(X=x)`) vs. Conditioning (`X=x`)',
    sourceAnchor: 'Judea Pearl (2009, 2018)',
    stem: 'Mathematically and graphically, what happens in a Structural Causal Model when we apply Pearl’s *do-operator* `do(X = x)` rather than ordinary Bayesian conditioning `| X = x`?',
    options: [
      'We perform *graph surgery*: deleting all incoming causal arrows into X and clamping X to value x, while keeping downstream mechanisms intact—preventing spurious backdoor flow from X’s causes',
      'Nothing—they are mathematically identical',
      'We delete the target variable Y',
      'We reverse all arrows in the graph',
    ],
    correctIndex: 0,
    correctExplanation:
      'Observing `X=x` informs us about X’s causes (like smoking behind a lighter); intervening `do(X=x)` breaks X’s dependence on its natural causes via graph mutilation.',
    teachingTakeaway:
      'Conditioning `| X=x` = passive observation (flows backward to causes); `do(X=x)` = surgical intervention (cuts incoming arrows to X).',
    distractorAnalysis: {
      1: { trapName: 'Rung 1 = Rung 2 Fallacy', whyTempting: 'Core error Pearl fights.', refutation: 'Only equal when there is zero confounding.' },
      2: { trapName: 'Wrong Surgery', whyTempting: 'Wrong.', refutation: 'Only incoming arrows to X are cut.' },
      3: { trapName: 'Arrow Reversal', whyTempting: 'Wrong.', refutation: 'Downstream arrows remain.' },
    },
  },
  {
    id: 'aag-q168',
    number: 168,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Why Does Sutton’s Bitter Lesson Warn Against "Human-Knowledge Traps"?',
    sourceAnchor: 'Richard S. Sutton, "The Bitter Lesson" (2019)',
    stem: 'According to Sutton, why do hand-crafted human domain heuristics often *hurt* AI systems in the long run?',
    options: [
      'They lock the system into human conceptual bottlenecks and complex special-case code that block cleaner, more scalable general search and learning algorithms from exploiting 1000x more compute',
      'Because human experts always lie',
      'Because search algorithms cannot run on CPUs',
      'Because GOFAI was too fast',
    ],
    correctIndex: 0,
    correctExplanation:
      'Human-designed features (e.g., SIFT in vision, phonemes in speech, opening books in chess) gave quick early boosts, then became dead-weight replaced by end-to-end learned representations.',
    teachingTakeaway:
      'Human priors speed up small-compute prototypes, then bottleneck massive-compute scaling.',
    distractorAnalysis: {
      1: { trapName: 'Ad Hominem', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Tech Error', whyTempting: 'False.', refutation: 'Search runs on CPUs/GPUs.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'GOFAI hit combinatorial walls.' },
    },
  },
  {
    id: 'aag-q169',
    number: 169,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'Mitchell on "Shortcut Learning" vs. Genuine Concepts',
    sourceAnchor: 'Melanie Mitchell (2021) & Robert Geirhos et al. (2020)',
    stem: 'What is "shortcut learning" in deep neural networks, and how does it relate to Melanie Mitchell’s critique of AI benchmarks?',
    options: [
      'Models achieve high benchmark accuracy by exploiting superficial statistical artifacts (e.g., classifying cows by green grass backgrounds or solving NLI by negation words) rather than grasping the intended underlying concept',
      'Using keyboard shortcuts in PyCharm',
      'Skipping layers with ResNet skip connections',
      'Training with a higher learning rate',
    ],
    correctIndex: 0,
    correctExplanation:
      'Shortcut learning (Clever Hans effects) fools researchers into over-crediting models with human-like conceptual understanding until OOD shifts (cow on a beach) shatter accuracy.',
    teachingTakeaway:
      'Shortcut learning = Clever Hans heuristics that ace IID benchmarks while missing the true concept.',
    distractorAnalysis: {
      1: { trapName: 'UI Pun', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'ResNet Literalism', whyTempting: 'Word "shortcut."', refutation: 'Geirhos/Mitchell mean spurious statistical shortcuts.' },
      3: { trapName: 'Hyperparameter', whyTempting: 'Wrong.', refutation: 'Unrelated.' },
    },
  },
  {
    id: 'aag-q170',
    number: 170,
    tier: 'Expert',
    subfield: 'scaling-agi-limits',
    topic: '2025–2026 Embodied Scaling (VLA) vs. Moravec’s Paradox',
    sourceAnchor: 'Hans Moravec (1988) & Contemporary Robotics (RT-2 / π0, 2024–2025)',
    stem: 'Why haven’t robotic Vision-Language-Action (VLA) foundation models dissolved Moravec’s Paradox as rapidly as LLMs mastered coding and math?',
    options: [
      'Because physical robotics lacks an internet-scale corpus of trillions of tactile/force-feedback trajectories, faces real-time safety/latency constraints, and must generalize across messy continuous contact physics (sim-to-real gap)',
      'Because robots cannot run transformers',
      'Because coding is harder than tying shoelaces',
      'Because physics has no causal laws',
    ],
    correctIndex: 0,
    correctExplanation:
      'Language and code already existed in trillions of digital tokens on the open web; physical dexterity data (proprioception, deformable cloth, friction) must be painfully collected or simulated—keeping Moravec’s Paradox alive in 2026.',
    teachingTakeaway:
      'Text/code had an internet-scale pre-training corpus; physical dexterity lacks trillions of tactile trajectories, preserving Moravec’s gap.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'VLAs literally run transformers.' },
      2: { trapName: 'Opposite of Moravec', whyTempting: 'Wrong.', refutation: 'Tying shoelaces in unstructured scenes is still far harder for robots.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q171',
    number: 171,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'What Is "Variable Binding" in Marcus’s Critique?',
    sourceAnchor: 'Gary Marcus, The Algebraic Mind (2001) & (2020)',
    stem: 'In Gary Marcus’s critique of neural networks, what is *variable binding*?',
    options: [
      'The ability to represent abstract roles/variables independently of specific filler values (e.g., learning `f(X) = X` for *any* arbitrary unseen symbol X, not just memorized training values)',
      'Declaring `const x = 5` in JavaScript only',
      'Tying physical cables together',
      'Memorizing fixed word pairs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Marcus showed classical MLPs struggled to extrapolate the identity function `f(x) = x` to binary values outside their training set—motivating explicit symbolic/register-like variable binding.',
    teachingTakeaway:
      'Variable binding = separating abstract slots from specific fillers so rules generalize universally.',
    distractorAnalysis: {
      1: { trapName: 'Syntax Narrowing', whyTempting: 'Coding term.', refutation: 'Cognitive/computational principle.' },
      2: { trapName: 'Hardware Joke', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Binding avoids brute memorization.' },
    },
  },
  {
    id: 'aag-q172',
    number: 172,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Mixture of Experts (MoE) & Scaling Efficiency',
    sourceAnchor: 'Shazeer et al. (2017) & Mixtral / DeepSeek-V3 (2024)',
    stem: 'How do sparse *Mixture-of-Experts* (MoE) architectures bend the compute-parameter trade-off in neural scaling?',
    options: [
      'By routing each token through only a small fraction of specialized MLP experts—allowing *total parameter capacity* (knowledge storage) to scale hugely while keeping *active FLOPs per token* low',
      'By asking human experts to answer every query manually',
      'By deleting 90% of the training data',
      'By eliminating attention layers',
    ],
    correctIndex: 0,
    correctExplanation:
      'MoE decouples total parameter count (memory capacity) from inference FLOPs—a major algorithmic efficiency multiplier driving 2024–2026 frontier models.',
    teachingTakeaway:
      'Sparse MoE = huge total knowledge capacity with small active per-token compute.',
    distractorAnalysis: {
      1: { trapName: 'Literalism', whyTempting: 'Word "experts."', refutation: 'Learned sub-network MLP blocks.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Uses full training data.' },
      3: { trapName: 'Architectural Error', whyTempting: 'False.', refutation: 'Keeps attention layers.' },
    },
  },
  {
    id: 'aag-q173',
    number: 173,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Pearl’s "Simpson’s Paradox" & Data Scaling',
    sourceAnchor: 'Judea Pearl, The Book of Why (2018)',
    stem: 'Why does Judea Pearl cite *Simpson’s Paradox* (where a drug looks harmful in aggregate data yet helpful within *every* subgroup) to prove "big data alone cannot replace causal models"?',
    options: [
      'Because whether you should use the aggregated or stratified statistic depends *entirely on the causal DAG* (whether the third variable is a confounder or a mediator)—no amount of extra observational rows (`N → ∞`) resolves that without causal structure',
      'Because big data always has zero bias',
      'Because Simpson’s Paradox only occurs in small datasets under 10 rows',
      'Because subgroup averages are always wrong',
    ],
    correctIndex: 0,
    correctExplanation:
      'Infinite sample size (`N → ∞`) gives exact Rung-1 correlations—yet two opposite causal graphs can produce identical data tables while prescribing opposite decisions!',
    teachingTakeaway:
      'Simpson’s Paradox: Even infinite observational data (`N → ∞`) cannot tell you whether to stratify without a causal graph!',
    distractorAnalysis: {
      1: { trapName: 'Big Data Myth', whyTempting: 'Wrong.', refutation: 'More rows just make confounding bias more precise!' },
      2: { trapName: 'Sample Size Error', whyTempting: 'False.', refutation: 'Persists at infinite N.' },
      3: { trapName: 'Blanket Rule Error', whyTempting: 'Wrong.', refutation: 'If Z is a mediator, aggregate is right; if Z is a confounder, stratified is right.' },
    },
  },
  {
    id: 'aag-q174',
    number: 174,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'Contamination vs. Generalization in LLM Benchmarks',
    sourceAnchor: 'Melanie Mitchell (2023) & Magar / Schwartz (2022)',
    stem: 'Why does *benchmark contamination* (test questions leaking into internet pre-training corpora) pose a severe epistemic trap for scaling laws?',
    options: [
      'Larger models have greater memorization capacity, so if benchmark items appear in pre-training data, scaling curves can show impressive benchmark gains that reflect *memorized recall* rather than genuine reasoning generalization',
      'Contamination makes models score 0% on tests',
      'Smaller models memorize more than larger models',
      'Public benchmarks are never uploaded to GitHub',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because larger models memorize rare strings better, contaminated benchmarks artificially exaggerate scaling slopes—motivating private held-out evaluations (ARC-AGI, Epoch FrontierMath).',
    teachingTakeaway:
      'Bigger models memorize better → leaked benchmarks fake reasoning gains, demanding private held-out evals.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Inflates scores.' },
      2: { trapName: 'Inverted Capacity', whyTempting: 'Backwards.', refutation: 'Larger models memorize more.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Almost all public benchmarks leak onto web scrapes.' },
    },
  },
  {
    id: 'aag-q175',
    number: 175,
    tier: 'Expert',
    subfield: 'scaling-agi-limits',
    topic: 'Bitter Lesson vs. Inductive Bias: Is "No Inductive Bias" Possible?',
    sourceAnchor: 'David Wolpert (No Free Lunch Theorems, 1997) & Richard Sutton (2019)',
    stem: 'By Wolpert’s *No Free Lunch Theorem*, no learning algorithm outperforms random guessing averaged over *all* mathematically possible functions. How then does Sutton’s Bitter Lesson work?',
    options: [
      'Transformers and SGD *do* carry broad, scalable *structural inductive biases* (smoothness, hierarchy, attention over sequences, spatial translation) matched to our physical universe—Sutton only rejects *narrow human domain-specific heuristics*, not universal architectural priors',
      'No Free Lunch only applies to linear regression',
      'Transformers have literally zero inductive bias',
      'Sutton proved all functions are identical',
    ],
    correctIndex: 0,
    correctExplanation:
      'Crucial philosophical precision: "general methods" are never literally bias-free (which NFL forbids); they rely on *broad, universe-matched computational priors* (locality, attention, hierarchical composition) rather than brittle human-crafted rules.',
    teachingTakeaway:
      'Bitter Lesson doesn’t mean "zero inductive bias" (NFL forbids that)—it means *broad architectural priors* beat *narrow hand-coded domain rules*.',
    distractorAnalysis: {
      1: { trapName: 'Scope Error', whyTempting: 'Wrong.', refutation: 'NFL applies universally.' },
      2: { trapName: 'Myth', whyTempting: 'Common exaggeration.', refutation: 'Attention, residual streams, and SGD have strong biases.' },
      3: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'Nonsense.' },
    },
  },
  {
    id: 'aag-q176',
    number: 176,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'What Is "ARC-AGI" Designed to Test?',
    sourceAnchor: 'François Chollet, "On the Measure of Intelligence" (2019)',
    stem: 'What makes Chollet’s *Abstraction and Reasoning Corpus (ARC-AGI)* philosophically different from trivia or coding benchmarks?',
    options: [
      'Each puzzle tests *few-shot novel rule induction* from 2–4 colored grid examples using only minimal Core Knowledge priors (objects, counting, geometry), minimizing reliance on memorized encyclopedic facts',
      'It tests how many Wikipedia dates a model memorized',
      'It requires 10 million training examples per puzzle',
      'It only tests English grammar',
    ],
    correctIndex: 0,
    correctExplanation:
      'ARC-AGI isolates *fluid intelligence* (adapting to brand-new rules on the fly) from *crystallized knowledge* (memorized facts).',
    teachingTakeaway:
      'ARC-AGI measures *fluid novel-rule induction* from tiny examples, not crystallized trivia.',
    distractorAnalysis: {
      1: { trapName: 'Crystallized Trivia', whyTempting: 'MMLU.', refutation: 'ARC-AGI avoids trivia.' },
      2: { trapName: 'Sample-Size Error', whyTempting: 'Opposite.', refutation: 'Uses 2–4 examples.' },
      3: { trapName: 'Modality Error', whyTempting: 'False.', refutation: '2D visual grids.' },
    },
  },
  {
    id: 'aag-q177',
    number: 177,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Why Does "Self-Correction" Without Feedback Fail in LLMs?',
    sourceAnchor: 'Jie Huang et al., "Large Language Models Cannot Self-Correct Reasoning Yet" (ICLR 2024)',
    stem: 'What key limitation did Huang et al. (ICLR 2024) find when asking standard LLMs to "double-check and self-correct your answer" *without* external oracle/verifier feedback?',
    options: [
      'Without an external verifier (code interpreter, unit test, or RLVR-trained critique), intrinsic self-correction often *degraded* accuracy by second-guessing right answers into wrong ones',
      'Models always improved to 100% accuracy',
      'Models refused to output a second response',
      'Self-correction doubled the parameter count',
    ],
    correctIndex: 0,
    correctExplanation:
      'Simply asking an ungrounded LLM "Are you sure?" often triggers sycophantic self-doubt unless paired with an external verifier or RLVR-trained verification circuits.',
    teachingTakeaway:
      'Self-correction without external verifiers or RLVR search often hurts accuracy; external grounding/verification is key.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Result', whyTempting: 'Wishful.', refutation: 'Accuracy often dropped.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'They happily revise.' },
      3: { trapName: 'Tech Nonsense', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q178',
    number: 178,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'Model Collapse: "Early" vs. "Late" Collapse',
    sourceAnchor: 'Ilia Shumailov et al., Nature (2024)',
    stem: 'In Shumailov et al.’s (2024) mathematical analysis of *Model Collapse*, what happens *first* in early generations before full catastrophic gibberish?',
    options: [
      'Early model collapse silently erases *rare minority data tails* while average/common outputs still look fluent and normal—making the degradation hard to spot on standard mean perplexity metrics',
      'The model immediately outputs random emojis',
      'Training loss drops to zero',
      'Parameters double in count',
    ],
    correctIndex: 0,
    correctExplanation:
      'Early collapse is deceptive: common boilerplate stays clean while rare facts, minority dialects, and edge-case knowledge vanish—long before late-stage collapse turns outputs repetitive.',
    teachingTakeaway:
      'Early model collapse silently erases *rare tails* while common outputs still look deceptively fine.',
    distractorAnalysis: {
      1: { trapName: 'Late Collapse Only', whyTempting: 'Confuses stages.', refutation: 'Gibberish/repetition is *late* collapse.' },
      2: { trapName: 'Inverted Effect', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'Tech Nonsense', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q179',
    number: 179,
    tier: 'Expert',
    subfield: 'scaling-agi-limits',
    topic: 'Causal Direction Discovery & Reichenbach’s Common Cause',
    sourceAnchor: 'Judea Pearl (2009) & Hans Reichenbach (1956)',
    stem: 'Even with infinite observational samples of two correlated variables X and Y, why can’t `P(X, Y)` alone distinguish `X → Y`, `Y → X`, and `X ← Z → Y` (Markov equivalence)?',
    options: [
      'Because any observational joint distribution `P(X, Y)` can be factorized identically as `P(X)P(Y|X)` or `P(Y)P(X|Y)`—so without causal interventions (`do`), time-order, or non-Gaussian structural asymmetries, the causal arrow is observationally unidentifiable',
      'Because probabilities cannot be multiplied',
      'Because `X → Y` has zero correlation',
      'Because Reichenbach rejected probability',
    ],
    correctIndex: 0,
    correctExplanation:
      'Markov equivalence classes prove that distinct causal DAGs produce identical observational distributions—mathematically cementing Pearl’s Rung 1 vs. Rung 2 boundary.',
    teachingTakeaway:
      'Markov equivalence (`P(X)P(Y|X) = P(Y)P(X|Y)`): Pure observation underdetermines causal direction without interventions or structural priors.',
    distractorAnalysis: {
      1: { trapName: 'Math Error', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Causes correlate with effects.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Reichenbach pioneered probabilistic causality.' },
    },
  },
  {
    id: 'aag-q180',
    number: 180,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Why Does "World Modeling" Matter for Scaling?',
    sourceAnchor: 'Yann LeCun (JEPA 2022) & Richard Sutton',
    stem: 'Why do researchers like Yann LeCun argue that *next-token text prediction* will hit a scaling ceiling for physical AGI unless replaced or supplemented by *latent world models* (e.g., JEPA) trained on video/action?',
    options: [
      'Because text is a low-bandwidth lossy human summary of reality; predicting every pixel is wasted noise, whereas predicting *abstract latent world-states* from video and physical interaction learns intuitive physics directly',
      'Because text contains no information',
      'Because video files are smaller than text files',
      'Because LeCun rejects all neural networks',
    ],
    correctIndex: 0,
    correctExplanation:
      'LeCun’s Joint Embedding Predictive Architecture (JEPA) targets *latent physical world-modeling* rather than token-by-token text or pixel-by-pixel generation—addressing Moravec’s Paradox and the text data wall.',
    teachingTakeaway:
      'JEPA / Latent World Models: Predict abstract physical state transitions rather than noisy pixels or text-only tokens.',
    distractorAnalysis: {
      1: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'Text is dense, just incomplete for physics.' },
      2: { trapName: 'Factual Error', whyTempting: 'Backwards.', refutation: 'Video is vastly larger.' },
      3: { trapName: 'Absurdity', whyTempting: 'LeCun is a Turing-Award deep learning pioneer!', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q181',
    number: 181,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'What Is "Crystallized vs. Fluid Intelligence" in AI Scaling?',
    sourceAnchor: 'Raymond Cattell (1963) & François Chollet (2019)',
    stem: 'How does Chollet apply Cattell’s distinction between *crystallized* and *fluid* intelligence to evaluate scaled LLMs?',
    options: [
      'Crystallized intelligence is stored encyclopedic knowledge (where massive pre-training excels), whereas fluid intelligence is *sample-efficient adaptation to brand-new rules* (where scaling alone struggles without search/abstraction)',
      'Crystallized means silicon chips; fluid means liquid cooling',
      'They are identical',
      'LLMs only have fluid intelligence and zero memorized facts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Memorizing Wikipedia and StackOverflow boosts crystallized intelligence effortlessly; genuine AGI demands fluid generalization on unseen structural problems.',
    teachingTakeaway:
      'Crystallized = memorized knowledge; Fluid = sample-efficient novel rule adaptation.',
    distractorAnalysis: {
      1: { trapName: 'Material Pun', whyTempting: 'Joke.', refutation: 'Cognitive psychology terms.' },
      2: { trapName: 'Conflation', whyTempting: 'Wrong.', refutation: 'Distinct.' },
      3: { trapName: 'Opposite', whyTempting: 'Backwards.', refutation: 'LLMs have massive crystallized knowledge.' },
    },
  },
  {
    id: 'aag-q182',
    number: 182,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Bitter Lesson in AlphaGo vs. AlphaZero',
    sourceAnchor: 'Richard S. Sutton (2019) & David Silver et al. (2017)',
    stem: 'Why does Sutton cite the transition from *AlphaGo* (2016) to *AlphaZero* (2017) as a textbook Bitter Lesson victory?',
    options: [
      'AlphaGo still used human expert game records and Go-specific symmetry heuristics, whereas *AlphaZero* stripped out all human game knowledge and surpassed it purely via general-purpose self-play RL + MCTS search',
      'AlphaGo beat AlphaZero 100–0',
      'AlphaZero used hand-coded Go proverbs',
      'AlphaZero used less compute than a pocket calculator',
    ],
    correctIndex: 0,
    correctExplanation:
      'Removing human-curated openings and expert games actually made AlphaZero *stronger*—demonstrating Sutton’s thesis that human priors limit ceiling performance when scaled search/learning is available.',
    teachingTakeaway:
      'AlphaGo (human games) → AlphaZero (pure self-play + MCTS): dropping human priors raised the ceiling.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Result', whyTempting: 'Wrong.', refutation: 'AlphaZero crushed AlphaGo Lee 100–0.' },
      2: { trapName: 'GOFAI Return', whyTempting: 'Opposite.', refutation: 'Zero human proverbs.' },
      3: { trapName: 'Tech Error', whyTempting: 'False.', refutation: 'Used massive TPU clusters.' },
    },
  },
  {
    id: 'aag-q183',
    number: 183,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Pearl’s "Front-Door Criterion"',
    sourceAnchor: 'Judea Pearl, Causality (2009)',
    stem: 'Even when an *unobserved* confounder `U` (e.g., genetics) affects both `X` (smoking) and `Y` (cancer) so the Backdoor Criterion fails, how can Pearl’s *Front-Door Criterion* still identify `P(Y | do(X))` observationally?',
    options: [
      'By using an observed *mediator* `M` (e.g., tar deposits in lungs) lying purely between `X → M → Y` that is unconfounded by `U`, chaining `X → M` and `M → Y` causally',
      'By guessing randomly',
      'By deleting the variable Y',
      'It is mathematically impossible under any DAG',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pearl’s Front-Door Criterion shows graphical causal calculus has genuine mathematical power beyond naive regression: even with unmeasured confounding `U`, an unconfounded mediator `M` identifies `do(X)`.',
    teachingTakeaway:
      'Backdoor fails with unmeasured confounders; Front-Door rescues `do(X)` via an unconfounded mediator `X → M → Y`.',
    distractorAnalysis: {
      1: { trapName: 'Silly', whyTempting: 'Wrong.', refutation: 'Exact algebraic formula.' },
      2: { trapName: 'Wrong', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Over-Skepticism', whyTempting: 'Wrong.', refutation: 'Front-Door is a celebrated theorem of *do*-calculus.' },
    },
  },
  {
    id: 'aag-q184',
    number: 184,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'Test-Time Compute vs. Pre-Training Compute Trade-off',
    sourceAnchor: 'Charlie Snell et al. (2024)',
    stem: 'What striking scaling equivalence did Snell et al. (2024) report on MATH benchmarks when comparing model size against test-time search compute?',
    options: [
      'On many reasoning queries, a *14x smaller* model equipped with optimal test-time search/verification outperformed a much larger base model spending a single pass—showing inference compute can substitute for parameters up to a point',
      'Small models never benefit from test-time compute',
      'Test-time compute works without any pre-training',
      'Larger models cannot use test-time search',
    ],
    correctIndex: 0,
    correctExplanation:
      'Snell et al. mapped the Pareto frontier between pre-training FLOPs and inference FLOPs, proving that adaptive test-time compute allocation dramatically shifts capability per parameter.',
    teachingTakeaway:
      'Test-time search lets smaller models beat much larger single-pass models on verifiable reasoning.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Result', whyTempting: 'Wrong.', refutation: 'Small models gained huge boosts.' },
      2: { trapName: 'Absurdity', whyTempting: 'Wrong.', refutation: 'Needs a pre-trained base prior.' },
      3: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Large models benefit too.' },
    },
  },
  {
    id: 'aag-q185',
    number: 185,
    tier: 'Expert',
    subfield: 'scaling-agi-limits',
    topic: 'Grokking vs. Schaeffer’s Mirage: Reconciling the Two',
    sourceAnchor: 'Rylan Schaeffer et al. (2023) & Neel Nanda et al. (2023)',
    stem: 'How do *Schaeffer et al. (2023)* (emergent abilities are metric mirages) and *Nanda et al. (2023)* (real mechanistic phase transitions in grokking) fit together without contradicting each other?',
    options: [
      'Schaeffer et al. show most *benchmark-scale* cliffs disappear under smooth metrics, while Nanda et al. show *internal weight dynamics* can still undergo genuine qualitative circuit formation (like Fourier circuits) when regularization/scale crosses structural thresholds',
      'One of them must be completely fabricated',
      'Both deny neural networks exist',
      'Grokking only happens in linear regression',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even inside grokking, Nanda found *progress measures* (circuit norm) grew smoothly before the test-loss cliff—so both insights align: smooth underlying optimization can occasionally cross real mechanistic thresholds while naive metrics exaggerate cliffs.',
    teachingTakeaway:
      'Reconciled: Check smooth metrics first (Schaeffer), then use mech interp progress measures (Nanda) to verify real circuit transitions.',
    distractorAnalysis: {
      1: { trapName: 'False Dichotomy', whyTempting: 'Wrong.', refutation: 'Both are empirically sound.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Wrong Model', whyTempting: 'False.', refutation: 'Studied in transformers/MLPs.' },
    },
  },
  {
    id: 'aag-q186',
    number: 186,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'What Is "Inverse Scaling"?',
    sourceAnchor: 'Ian McKenzie et al., "Inverse Scaling: When Bigger Isn’t Better", TMLR (2023)',
    stem: 'What is *inverse scaling* in LLM evaluation?',
    options: [
      'Tasks where *larger* models perform *worse* than smaller models (e.g., repeating memorized misinformation, sycophancy, or following misleading prompt traps rather than logical instructions)',
      'Training a model backward in time',
      'Shrinking a model via quantization',
      'Running a model on CPUs instead of GPUs',
    ],
    correctIndex: 0,
    correctExplanation:
      'McKenzie et al.’s Inverse Scaling Prize showed bigger pre-trained models can become *more* susceptible to strong prior memorization (overriding novel instructions) and RLHF sycophancy—though test-time reasoning often turns some inverse curves U-shaped.',
    teachingTakeaway:
      'Inverse scaling = bigger models score *worse* when strong memorized priors or sycophancy override task instructions.',
    distractorAnalysis: {
      1: { trapName: 'Sci-Fi', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Compression Error', whyTempting: 'Wrong.', refutation: 'Quantization is model compression.' },
      3: { trapName: 'Hardware Error', whyTempting: 'Wrong.', refutation: 'Unrelated.' },
    },
  },
  {
    id: 'aag-q187',
    number: 187,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Melanie Mitchell on "Brittle Robustness" & Edge Cases',
    sourceAnchor: 'Melanie Mitchell, Artificial Intelligence: A Guide for Thinking Humans (2019)',
    stem: 'Why does Melanie Mitchell warn that human-like performance on average benchmarks can hide *catastrophic brittleness* in self-driving cars or vision systems?',
    options: [
      'Because without genuine causal/conceptual understanding ("what a stop sign or bicycle *is*"), systems fail bizarrely on rare edge cases—like stickers on stop signs or an overturned white truck against a bright sky',
      'Because cameras cannot see red',
      'Because self-driving cars have no wheels',
      'Because humans never make driving mistakes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Statistical pattern matching excels at common cases and breaks abruptly on adversarial or long-tail physical anomalies where conceptual common sense is needed.',
    teachingTakeaway:
      'Average accuracy hides *long-tail conceptual brittleness* on novel edge cases.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'RGB cameras see red.' },
      2: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'Irrelevant', whyTempting: 'Wrong.', refutation: 'Humans err differently (fatigue vs. conceptual blindness).' },
    },
  },
  {
    id: 'aag-q188',
    number: 188,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'Neurosymbolic AI: System 1 vs. System 2 Analogy',
    sourceAnchor: 'Daniel Kahneman (2011), Yoshua Bengio (2019) & Gary Marcus (2020)',
    stem: 'How do AI researchers map Daniel Kahneman’s *System 1 / System 2* distinction onto deep learning vs. neurosymbolic / test-time search?',
    options: [
      'Standard single-pass neural nets act like fast intuitive *System 1* pattern recognizers, whereas iterative test-time search, working memory, and symbolic verifiers act like slow deliberate *System 2* reasoning',
      'System 1 means Python; System 2 means C++',
      'Transformers only do System 2',
      'Kahneman invented backpropagation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bengio, Marcus, and modern o1/R1 researchers all invoke Kahneman’s dual-process framework: System-1 neural priors propose candidates rapidly; System-2 search/verification checks logical consistency.',
    teachingTakeaway:
      'Single-pass LLM = System 1 intuition; Test-time search + formal verification = System 2 deliberation.',
    distractorAnalysis: {
      1: { trapName: 'Language Pun', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Inverted Mapping', whyTempting: 'Backwards.', refutation: 'Single forward pass is fast System 1.' },
      3: { trapName: 'Historical Error', whyTempting: 'False.', refutation: 'Kahneman is a behavioral psychologist.' },
    },
  },
  {
    id: 'aag-q189',
    number: 189,
    tier: 'Expert',
    subfield: 'scaling-agi-limits',
    topic: 'Chinchilla vs. Scaling Limits of Energy & Landauer’s Principle',
    sourceAnchor: 'Rolf Landauer (1961) & Epoch AI Compute Projections',
    stem: 'In the ultimate long-run physics of scaling laws, what fundamental thermodynamic bound (Landauer’s Principle) constrains physical computation—even before reaching AGI?',
    options: [
      'Erasing one bit of information irreversibly dissipates at least `k_B T ln(2)` of heat—though current CMOS GPUs operate orders of magnitude above Landauer’s limit, meaning massive hardware efficiency gains remain physically possible',
      'Computation requires zero energy',
      'Silicon melts at 0 Kelvin',
      'Landauer proved scaling stops at 70B parameters',
    ],
    correctIndex: 0,
    correctExplanation:
      'Physical limits (power grids, chip cooling, Landauer’s thermodynamic bound) matter for long-term scaling, yet current transistors are ~10^4–10^6x above Landauer’s floor—leaving huge physical headroom for neuromorphic/reversible computing.',
    teachingTakeaway:
      'Landauer’s limit sets a hard thermodynamic floor on irreversible bit erasure, far below current GPU energy use.',
    distractorAnalysis: {
      1: { trapName: 'Physics Violation', whyTempting: 'False.', refutation: 'Irreversible computing dissipates heat.' },
      2: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'Melts at ~1687 K.' },
      3: { trapName: 'Anachronism', whyTempting: 'False.', refutation: '1961 physics paper.' },
    },
  },
  {
    id: 'aag-q190',
    number: 190,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'What Is "Catastrophic Forgetting"?',
    sourceAnchor: 'Michael McCloskey & Neal Cohen (1989) & Gary Marcus (2020)',
    stem: 'What continual-learning limitation in standard neural networks is called *catastrophic forgetting*?',
    options: [
      'When a neural network trained sequentially on Task B overwrites shared weights needed for Task A, abruptly losing prior competence—unlike humans who learn continuously',
      'Forgetting to save a Python file',
      'Deleting the training dataset from disk',
      'Running out of context window tokens',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because knowledge in dense neural nets is superposed across shared weights, naive gradient updates on new tasks interfere destructively with old tasks—a key limit Gary Marcus and continual-learning researchers highlight.',
    teachingTakeaway:
      'Catastrophic forgetting = new gradient updates overwrite shared weights, erasing old skills.',
    distractorAnalysis: {
      1: { trapName: 'User Error', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Disk Error', whyTempting: 'Wrong.', refutation: 'Weight interference phenomenon.' },
      3: { trapName: 'Inference Confusion', whyTempting: 'Context truncation.', refutation: 'Forgetting is a *weight-update* problem.' },
    },
  },
  {
    id: 'aag-q191',
    number: 191,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Sutton’s "Oak Tree" / Continual Learning Vision',
    sourceAnchor: 'Richard S. Sutton (2019) & Alberta Plan (2022)',
    stem: 'Even though Richard Sutton championed scaling in *The Bitter Lesson*, what major flaw does *Sutton himself* say modern pre-trained LLMs still have?',
    options: [
      'Static pre-trained LLMs lack *continual online experiential learning*—they freeze weights after training and imitate human text rather than learning continuously from their own real-time interaction with the world',
      'LLMs use too much search',
      'LLMs are too good at robotics',
      'Sutton thinks pre-trained LLMs are already final AGI',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ironically, Sutton himself critiques static LLM pre-training! True Bitter-Lesson intelligence, in Sutton’s "Alberta Plan," requires an agent continuously learning from its own stream of experience, not frozen imitation.',
    teachingTakeaway:
      'Even Sutton critiques static pre-trained LLMs: true intelligence requires *continual experiential RL*, not frozen text imitation.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Sutton wants *more* online learning/search.' },
      2: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Moravec’s Paradox.' },
      3: { trapName: 'Misattributed Hype', whyTempting: 'Wrong.', refutation: 'Sutton is famously skeptical of pure static LLM hype.' },
    },
  },
  {
    id: 'aag-q192',
    number: 192,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'Pearl’s Counterfactuals & Algorithmic Fairness',
    sourceAnchor: 'Judea Pearl (2018) & Kusner et al. ("Counterfactual Fairness", NeurIPS 2017)',
    stem: 'How does Pearl’s *Rung 3 Counterfactual* framework redefine fairness in machine learning beyond simple statistical correlations?',
    options: [
      'A decision is *counterfactually fair* if the model’s output for an individual would remain identical in a counterfactual world where only that individual’s protected attribute (e.g., race or sex) had been different, holding causal background factors fixed',
      'Counterfactual fairness ignores all causal arrows',
      'Rung 1 demographic parity equals counterfactual fairness',
      'Counterfactuals only apply to weather forecasting',
    ],
    correctIndex: 0,
    correctExplanation:
      'Kusner et al. (2017) used Pearl’s Rung-3 SCMs to define individual counterfactual fairness—directly bridging Suite 12’s Causal Ladder to Suite 14’s Fairness Impossibility theorems.',
    teachingTakeaway:
      'Counterfactual fairness (Rung 3): Would *this individual* get the same decision had their protected attribute differed?',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Requires full causal DAG.' },
      2: { trapName: 'Rung 1 Collapse', whyTempting: 'Wrong.', refutation: 'Demographic parity is pure Rung-1 association.' },
      3: { trapName: 'Domain Error', whyTempting: 'False.', refutation: 'Used in lending, hiring, and criminal justice.' },
    },
  },
  {
    id: 'aag-q193',
    number: 193,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Why "More Data" Doesn’t Fix Systematic Selection Bias',
    sourceAnchor: 'Judea Pearl (2018) & Meng (2018) Big Data Paradox',
    stem: 'Why does Xiao-Li Meng’s "Big Data Paradox" (and Pearl’s causal lens) warn against thinking "trillions of web tokens eliminate bias"?',
    options: [
      'Because when sampling is biased (e.g., internet text over-represents young Western male voices or survivorship bias), increasing sample size `N` shrinks random variance to zero while locking in *systematic bias* with 100% false confidence',
      'Because larger datasets have higher random noise',
      'Because web text represents every human equally',
      'Because probability fails above 1 million samples',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bigger biased data doesn’t cancel bias—it just makes your biased estimate hyper-confident! Only structural causal/sampling correction addresses selection bias.',
    teachingTakeaway:
      'Big Data Paradox: Huge N kills random variance while amplifying confidence in systematic sampling bias.',
    distractorAnalysis: {
      1: { trapName: 'Variance Error', whyTempting: 'Backwards.', refutation: 'Larger N *reduces* random variance.' },
      2: { trapName: 'Factual Falsehood', whyTempting: 'Wrong.', refutation: 'Internet corpora are heavily skewed.' },
      3: { trapName: 'Math Error', whyTempting: 'False.', refutation: 'Law of Large Numbers still holds—it just converges to the *biased* mean.' },
    },
  },
  {
    id: 'aag-q194',
    number: 194,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'Bitter Lesson vs. Domain-Specific Safety Guardrails',
    sourceAnchor: 'Richard Sutton (2019) & AI Safety Engineering',
    stem: 'What unsettling implication does Sutton’s Bitter Lesson have for *hand-crafted safety filters* (e.g., hardcoded regex blocks or manual rule lists)?',
    options: [
      'Hand-crafted safety patches tend to be brittle against scaled adversarial search/optimization—suggesting safety itself must scale with compute (e.g., scalable oversight, RL-trained alignment, automated red-teaming) rather than static human keyword rules',
      'Safety filters never need updating',
      'Regex blocks defeat superintelligence',
      'Sutton proved safety is impossible',
    ],
    correctIndex: 0,
    correctExplanation:
      'If general search/optimization always outsmarts static human-coded heuristics, then static keyword filters will always be bypassed by scaled jailbreaks—pushing safety toward compute-scalable alignment.',
    teachingTakeaway:
      'Bitter Lesson of Safety: Static hand-coded rules lose to scaled optimization; safety mechanisms must scale with compute too.',
    distractorAnalysis: {
      1: { trapName: 'Complacency', whyTempting: 'Wrong.', refutation: 'Jailbreaks break static rules daily.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Nihilism', whyTempting: 'Wrong.', refutation: 'Argues for *scalable* safety, not despair.' },
    },
  },
  {
    id: 'aag-q195',
    number: 195,
    tier: 'Expert',
    subfield: 'scaling-agi-limits',
    topic: 'Vafa et al. (2024) & Myhill–Nerode World-Model Diagnostics',
    sourceAnchor: 'Keyon Vafa et al., NeurIPS (2024)',
    stem: 'How did Vafa et al. (2024) use formal automata theory (Myhill–Nerode equivalence) to expose limits of scaling next-token predictors?',
    options: [
      'By testing whether two distinct histories leading to the *exact same* underlying world-state (e.g., same board/street intersection) produce identical legal continuation distributions—finding scaled models often retain spurious history-dependent "Potemkin" heuristics',
      'By proving automata cannot process strings',
      'By showing 100% of models passed Myhill–Nerode tests effortlessly',
      'By deleting all attention heads',
    ],
    correctIndex: 0,
    correctExplanation:
      'In a true world-state model, two paths reaching the exact same state are Markov-equivalent (Myhill–Nerode); Vafa et al. showed sequence models often violate this structural equivalence despite high next-token scores.',
    teachingTakeaway:
      'Myhill–Nerode equivalence test: True world models treat identical states identically regardless of path history; heuristic models fail.',
    distractorAnalysis: {
      1: { trapName: 'Math Error', whyTempting: 'False.', refutation: 'Automata literally process strings.' },
      2: { trapName: 'Inverted Result', whyTempting: 'Opposite.', refutation: 'Models failed significantly on structural state tests.' },
      3: { trapName: 'Tech Nonsense', whyTempting: 'Wrong.', refutation: 'Behavioral/structural evaluation.' },
    },
  },
  {
    id: 'aag-q196',
    number: 196,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'What Is "Zero-Shot" vs. "Few-Shot" Generalization?',
    sourceAnchor: 'Tom Brown et al., "Language Models Are Few-Shot Learners" [GPT-3] (2020)',
    stem: 'In scaling benchmarks, what is the difference between *zero-shot* and *few-shot* (in-context) learning?',
    options: [
      'Zero-shot gives only the task instruction with zero worked examples; few-shot provides a handful of input-output demonstrations in the prompt without updating model weights',
      'Zero-shot uses zero parameters',
      'Few-shot retrains the entire model via backpropagation',
      'Zero-shot means guessing randomly',
    ],
    correctIndex: 0,
    correctExplanation:
      'GPT-3 (2020) famously revealed that scaling enables *in-context few-shot learning* purely from prompt demonstrations without gradient weight updates.',
    teachingTakeaway:
      'Zero-shot = instruction only; Few-shot = prompt demonstrations without weight updates.',
    distractorAnalysis: {
      1: { trapName: 'Param Confusion', whyTempting: 'Silly.', refutation: 'Full model weights are used.' },
      2: { trapName: 'Fine-Tuning Confusion', whyTempting: 'Common error.', refutation: 'Few-shot prompting keeps weights frozen.' },
      3: { trapName: 'Absurdity', whyTempting: 'Wrong.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q197',
    number: 197,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Why Does "Compositional Generalization" Matter for AGI?',
    sourceAnchor: 'Gary Marcus (2020) & Brenden Lake / Marco Baroni (2023)',
    stem: 'Why is *systematic compositional generalization* ("knowing A, B, and rule R lets you understand R(A, B) reliably") considered a litmus test for AGI?',
    options: [
      'Because real-world combinatorics is infinite—no finite dataset can include every combination of objects, actions, and constraints, so an intelligent agent must compose known parts systematically',
      'Because compositionality makes datasets smaller',
      'Because humans cannot combine words',
      'Because scaling laws forbid compositionality',
    ],
    correctIndex: 0,
    correctExplanation:
      'Humboldt’s "infinite use of finite means": without systematic compositionality, intelligence collapses whenever novel combinations appear outside training.',
    teachingTakeaway:
      'Infinite real-world combinations demand systematic compositionality—no dataset can cover every combination.',
    distractorAnalysis: {
      1: { trapName: 'Triviality', whyTempting: 'Wrong.', refutation: 'Not about file compression.' },
      2: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'Humans compose effortlessly.' },
      3: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Scaling *helps* compositionality when paired with right training.' },
    },
  },
  {
    id: 'aag-q198',
    number: 198,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'Synthetic Data + Formal Verifiers vs. Open-Ended Domains',
    sourceAnchor: '2024–2026 Scaling Frontier (Shumailov 2024; DeepSeek-R1 2025)',
    stem: 'What is the biggest open bottleneck in extending AlphaZero/RLVR-style verifier-grounded synthetic scaling from math/code to *all* of human knowledge?',
    options: [
      'Most real-world domains (law, medicine, social strategy, scientific hypothesis design) lack fast, cheap, unambiguous *automatic ground-truth verifiers*—re-exposing Goodhart proxy gaming and Shumailov drift when learned reward models replace exact verifiers',
      'Math and code have no verifiers',
      'GPUs cannot run RL on text',
      'Human knowledge is already 100% formal',
    ],
    correctIndex: 0,
    correctExplanation:
      'Compiler unit tests and Lean proof checkers give exact `0/1` truth signals; using a learned imperfect LLM judge as a proxy verifier for open-ended domains reintroduces reward hacking and drift.',
    teachingTakeaway:
      'Scaling bottleneck 2026: Exact verifiers power math/code RLVR; open-ended domains lack exact verifiers and risk Goodhart gaming.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'Opposite.', refutation: 'Math/code have exact compilers/proofs.' },
      2: { trapName: 'Tech Error', whyTempting: 'False.', refutation: 'RLVR runs on GPUs.' },
      3: { trapName: 'Overstatement', whyTempting: 'False.', refutation: 'Law, ethics, and science are full of ambiguity.' },
    },
  },
  {
    id: 'aag-q199',
    number: 199,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Pearl vs. Pure Deep Learning: "Curve Fitting"?',
    sourceAnchor: 'Judea Pearl, The Book of Why (2018)',
    stem: 'Why did Judea Pearl provocatively call standard supervised deep learning "glorified curve fitting" on Rung 1?',
    options: [
      'Because optimizing predictive fit `P(Y|X)` over observational data—no matter how many layers deep—remains mathematically confined to *associational* patterns unless augmented with interventional/structural causal mechanisms',
      'Because neural networks only fit straight lines',
      'Because Pearl denied deep learning works on ImageNet',
      'Because curve fitting is illegal',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pearl didn’t deny ImageNet accuracy; he pointed out that *associational* accuracy `P(Y|X)` cannot answer `do(X)` or counterfactual questions without causal graph structure.',
    teachingTakeaway:
      'Pearl’s critique: Deep non-linear associative fit is still Rung 1 without interventional `do`-structure.',
    distractorAnalysis: {
      1: { trapName: 'Linearity Error', whyTempting: 'Simple.', refutation: 'Deep nets fit hugely non-linear manifolds.' },
      2: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'Pearl acknowledges Rung-1 pattern mastery.' },
      3: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q200',
    number: 200,
    tier: 'Expert',
    subfield: 'scaling-agi-limits',
    topic: 'Subfield 2 Capstone: The 2026 Scaling Synthesis',
    sourceAnchor: 'Suite 12 Subfield 2 Capstone (Sutton, Chinchilla, Snell, Pearl, Marcus, Mitchell, Shumailov)',
    stem: 'Which synthesis most accurately characterizes the 2026 state of the *Scaling Laws vs. AGI Limits* debate?',
    options: [
      'Compute scaling pivoted from saturated pre-training text (data wall / Model Collapse) into *test-time search & RLVR* (extending Sutton’s Bitter Lesson), yet true AGI still confronts *verification ceilings*, *Rung-2/3 causal limits* (Pearl), *Moravec’s physical dexterity gap*, and *sample-efficient abstraction* (Mitchell/ARC-AGI-2)',
      'Pre-training text alone already solved physical robotics and causal counterfactuals',
      'Scaling laws completely failed after 2020',
      'Hand-coded 1980s expert systems beat AlphaZero',
    ],
    correctIndex: 0,
    correctExplanation:
      'Captures the full 2026 picture: neither naive "just add more web text" nor "scaling hit a dead end"—instead, scaling mutated into test-time search + RLVR while hitting deeper structural/causal/physical frontiers.',
    teachingTakeaway:
      '2026 Synthesis: Pre-training text hit data walls; Bitter Lesson lives on via RLVR/test-time search, yet causal/physical/abstraction gaps persist.',
    distractorAnalysis: {
      1: { trapName: 'Hype Overclaim', whyTempting: 'False.', refutation: 'Robotics and OOD causal reasoning remain open.' },
      2: { trapName: 'Anti-Scaling Overclaim', whyTempting: 'False.', refutation: 'Massive gains 2020–2026.' },
      3: { trapName: 'Historical Error', whyTempting: 'False.', refutation: 'GOFAI lost.' },
    },
  },
  {
    id: 'aag-q201',
    number: 201,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'What Is "Compute-Optimal" Training?',
    sourceAnchor: 'Jordan Hoffmann et al. [Chinchilla] (2022)',
    stem: 'Given a fixed FLOP budget `C`, what does "compute-optimal" pre-training mean?',
    options: [
      'Choosing the exact balance of model parameter count `N` and training tokens `D` (with `C ≈ 6ND`) that achieves the *lowest possible pre-training loss* for that fixed compute budget',
      'Using the oldest possible GPU',
      'Maximizing parameters while using only 1,000 tokens',
      'Running training without electricity',
    ],
    correctIndex: 0,
    correctExplanation:
      'With `C ≈ 6ND`, Chinchilla showed you get the lowest loss per FLOP by scaling N and D roughly proportionally.',
    teachingTakeaway:
      'Compute-optimal = best `(N, D)` split minimizing loss for a fixed FLOP budget.',
    distractorAnalysis: {
      1: { trapName: 'Hardware Error', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Kaplan Extreme', whyTempting: 'Under-trained.', refutation: 'Wastes FLOPs.' },
      3: { trapName: 'Absurdity', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q202',
    number: 202,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Why Does "Verification–Generation Asymmetry" Shape AI Progress?',
    sourceAnchor: 'Computational Complexity & 2025 RLVR Scaling',
    stem: 'In complexity theory and modern AI scaling, why is *verification–generation asymmetry* (e.g., NP problems: hard to find a proof, fast to check it) such a powerful lever?',
    options: [
      'Because whenever checking a candidate answer is vastly cheaper and exact compared to finding it, an AI can run massive parallel test-time search or RLVR self-play and reliably keep only verified winners',
      'Because checking a math proof is always harder than inventing it',
      'Because asymmetry slows down computers',
      'Because verification requires human consciousness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as factoring large primes is hard to find and trivial to multiply-check, coding unit tests and formal math checkers let AI convert raw search compute into verified intelligence.',
    teachingTakeaway:
      'Hard-to-generate + cheap-to-verify = rocket fuel for RLVR and test-time compute scaling.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Complexity', whyTempting: 'Backwards.', refutation: 'Verification is cheaper in NP.' },
      2: { trapName: 'Wrong Effect', whyTempting: 'False.', refutation: 'It accelerates AI progress.' },
      3: { trapName: 'Consciousness Error', whyTempting: 'Wrong.', refutation: 'Compilers and Lean verify mechanically.' },
    },
  },
  {
    id: 'aag-q203',
    number: 203,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Melanie Mitchell’s "Copycat" Roots of Abstraction',
    sourceAnchor: 'Melanie Mitchell, Analogy-Making as Perception (1993) & (2021)',
    stem: 'In Melanie Mitchell’s work (originating with Hofstadter’s *Copycat* architecture), what cognitive process is *analogy-making* fundamentally tied to?',
    options: [
      '*High-level perception*: dynamically constructing fluid conceptual representations of a situation’s relational essence rather than applying rigid pre-defined symbol rules or static pixel templates',
      'Memorizing every dictionary word',
      'Running brute-force alpha-beta chess search',
      'Copying text with Ctrl+C',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mitchell argues analogy isn’t a late add-on to cognition; it *is* the core of conceptual perception, allowing humans to see two visually totally different grids as "the same inversion rule."',
    teachingTakeaway:
      'Mitchell: Analogy is fluid high-level perception—seeing shared relational structure across surface differences.',
    distractorAnalysis: {
      1: { trapName: 'Memorization', whyTempting: 'Wrong.', refutation: 'Analogy handles novel pairs.' },
      2: { trapName: 'GOFAI Search', whyTempting: 'Wrong.', refutation: 'Copycat contrasted with brute-force search.' },
      3: { trapName: 'Pun', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q204',
    number: 204,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'Bitter Lesson vs. Evolutionary Core Knowledge',
    sourceAnchor: 'Richard Sutton (2019) vs. Joshua Tenenbaum / Brenden Lake (2017)',
    stem: 'How would a defender of Sutton’s Bitter Lesson reply to Tenenbaum’s observation that human babies need far less data than GPT-4?',
    options: [
      'Evolution itself spent ~10^40+ biological compute operations over 500 million years searching over genomes—so human infants *are* the product of massive Bitter-Lesson compute scaling, just amortized prior to birth!',
      'Babies actually read 10 trillion web tokens in the womb',
      'Evolution used hand-coded Python priors',
      'Babies cannot learn physics',
    ],
    correctIndex: 0,
    correctExplanation:
      'A brilliant reply: biological evolution wasn’t a small-data shortcut—it was an astronomical parallel search over organisms, whose output (the infant genome) is simply pre-loaded compute!',
    teachingTakeaway:
      'Suttonian reply to baby sample efficiency: Evolution’s 500M-year search WAS the pre-training compute!',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Silly', whyTempting: 'False.', refutation: 'False.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Infants grasp intuitive physics very early.' },
    },
  },
  {
    id: 'aag-q205',
    number: 205,
    tier: 'Expert',
    subfield: 'scaling-agi-limits',
    topic: 'Pearl’s Causal Hierarchy Theorem (Bareinboim et al. 2022)',
    sourceAnchor: 'Elias Bareinboim, Juan Correa, Duligur Ibeling & Thomas Icard (2022)',
    stem: 'What did Bareinboim, Ibeling, and Icard’s *Causal Hierarchy Theorem* prove rigorously about Judea Pearl’s three rungs?',
    options: [
      'Almost everywhere (measure-1 in the space of Structural Causal Models), Rung 1 observational distributions *strictly underdetermine* Rung 2 interventions, and Rung 2 *strictly underdetermines* Rung 3 counterfactuals—collapsing rungs is mathematically impossible without extra causal assumptions',
      'Rung 1 is mathematically sufficient to compute all Rung 3 counterfactuals',
      'All three rungs are identical',
      'SCMs violate probability axioms',
    ],
    correctIndex: 0,
    correctExplanation:
      'The Causal Hierarchy Theorem turns Pearl’s intuitive ladder into a measure-theoretic proof: lower rungs cannot uniquely identify higher rungs except on measure-zero degenerate cases.',
    teachingTakeaway:
      'Causal Hierarchy Theorem (2022): Measure-1 proof that lower rungs strictly underdetermine higher rungs.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Theorem', whyTempting: 'Opposite.', refutation: 'Directly refuted by the theorem.' },
      2: { trapName: 'Collapse Error', whyTempting: 'Wrong.', refutation: 'Strictly separated.' },
      3: { trapName: 'Math Error', whyTempting: 'False.', refutation: 'SCMs generalize Kolmogorov probability cleanly.' },
    },
  },
  {
    id: 'aag-q206',
    number: 206,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'What Is "Compute" (FLOPs) in Scaling Laws?',
    sourceAnchor: 'Kaplan et al. (2020)',
    stem: 'In neural scaling laws, what does the `C` axis (measured in FLOPs) quantify?',
    options: [
      'Total floating-point arithmetic operations (multiplies and adds) executed during training or inference',
      'Number of lines of Python code',
      'Number of researchers on the paper',
      'Physical weight of the server rack in kilograms',
    ],
    correctIndex: 0,
    correctExplanation:
      'FLOPs = Floating-Point Operations—the universal hardware-agnostic currency of computational work in scaling laws.',
    teachingTakeaway:
      'FLOPs = total floating-point operations, the standard compute metric in scaling laws.',
    distractorAnalysis: {
      1: { trapName: 'Code Metric', whyTempting: 'Wrong.', refutation: 'Irrelevant.' },
      2: { trapName: 'Authorship', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Mass Literalism', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q207',
    number: 207,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Why Do Scaling Laws Break Down Under "Data Repetition"?',
    sourceAnchor: 'Niklas Muennighoff et al., "Scaling Data-Constrained Language Models" (NeurIPS 2023)',
    stem: 'According to Muennighoff et al. (2023), what happens when you hit a data ceiling and simply repeat the *same* internet tokens for 10+ epochs?',
    options: [
      'Diminishing returns set in rapidly after ~4 epochs of repetition: repeating identical tokens yields far less loss reduction than fresh unique tokens, capping pure pre-training scaling',
      'Repeating the same token 100 times gives infinite intelligence',
      'Models forget how to read English after 2 epochs',
      'Data repetition turns text into video',
    ],
    correctIndex: 0,
    correctExplanation:
      'You can’t bypass the data wall merely by looping the same dataset 50 times; after ~4 epochs, marginal value collapses—driving interest in synthetic RLVR and multimodal data.',
    teachingTakeaway:
      'Data-constrained scaling: Repeating identical tokens saturates after ~4 epochs.',
    distractorAnalysis: {
      1: { trapName: 'Overclaim', whyTempting: 'Wrong.', refutation: 'Diminishing returns hit fast.' },
      2: { trapName: 'Exaggeration', whyTempting: 'False.', refutation: 'Just overfits.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q208',
    number: 208,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Symbolic AI vs. Connectionism: The Frame Problem',
    sourceAnchor: 'John McCarthy & Patrick Hayes (1969) & Gary Marcus (2020)',
    stem: 'What classic difficulty of symbolic GOFAI—updating only the relevant facts after an action without checking every irrelevant fact in the universe—was called the *Frame Problem*?',
    options: [
      'Determining efficiently which world-facts *stay unchanged* when an action occurs (e.g., painting a room doesn’t change the color of Mars) without writing infinite "nothing-changed" axioms',
      'Fitting a monitor into a wooden frame',
      'Choosing video frame rates',
      'Drawing bounding boxes in YOLO',
    ],
    correctIndex: 0,
    correctExplanation:
      'The Frame Problem crippled rigid logic-based planners and shows why pure symbolic GOFAI needed neural/statistical relevance heuristics—leading to modern neurosymbolic hybrids rather than returning to 1980s logic alone.',
    teachingTakeaway:
      'Frame Problem: Pure symbolic logic struggles to track what *doesn’t* change without combinatorial explosion.',
    distractorAnalysis: {
      1: { trapName: 'Literalism', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Video FPS', whyTempting: 'Word "frame."', refutation: '1969 AI planning problem.' },
      3: { trapName: 'Vision', whyTempting: 'Wrong.', refutation: 'Unrelated.' },
    },
  },
  {
    id: 'aag-q209',
    number: 209,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'Causal Confusion in Imitation Learning',
    sourceAnchor: 'Pim de Haan, Dinesh Jayaraman & Sergey Levine (NeurIPS 2019)',
    stem: 'In robotics/autonomous driving, what is *causal confusion* in behavioral cloning (and why does scaling observational imitation data sometimes make it *worse*)?',
    options: [
      'A purely observational imitator latches onto a correlated *effect* (like a dashboard brake-light turning on) rather than the *true cause* (the pedestrian ahead)—and *more* observational data can reinforce that spurious shortcut',
      'Cars confuse left and right tires',
      'Imitation learning requires zero training data',
      'Causal confusion only happens in text',
    ],
    correctIndex: 0,
    correctExplanation:
      'De Haan et al. showed a classic Rung-1 trap: if you give an imitator access to the dashboard brake indicator, it learns "hit brakes when brake light is on," failing catastrophically on intervention! Only interventional RL or causal regularization cures it.',
    teachingTakeaway:
      'Causal confusion: Observational imitators latch onto correlated *effects* (brake lights) instead of *causes* (pedestrians).',
    distractorAnalysis: {
      1: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Needs expert demonstrations.' },
      3: { trapName: 'Modality Error', whyTempting: 'False.', refutation: 'Famous in autonomous driving/control.' },
    },
  },
  {
    id: 'aag-q210',
    number: 210,
    tier: 'Expert',
    subfield: 'scaling-agi-limits',
    topic: 'Scaling Laws vs. "Grokking" & Representation Compression',
    sourceAnchor: 'Kaplan et al. (2020) & Power et al. (2022)',
    stem: 'Philosophically, why do neural scaling laws work at all across wildly different domains (text, vision, code, proteins)?',
    options: [
      'Because real-world data distributions lie on low-dimensional *hierarchical compositional manifolds* with power-law Zipfian feature frequencies—so larger models progressively resolve rarer tail-features along the power-law spectrum',
      'Because every dataset is completely random white noise',
      'Because cross-entropy loss is always zero',
      'Because GPUs force data into straight lines',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sharma & Kaplan (2022) and Michaud et al. (2023, "Quantization Model of Neural Scaling") showed smooth power laws emerge naturally when the world consists of discrete skills/quanta ordered by Zipfian frequency.',
    teachingTakeaway:
      'Scaling laws reflect the *quantized Zipfian hierarchy* of real-world concepts: bigger compute resolves progressively rarer skills.',
    distractorAnalysis: {
      1: { trapName: 'Noise Myth', whyTempting: 'Opposite.', refutation: 'White noise has zero scaling gain!' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Loss > irreducible entropy.' },
      3: { trapName: 'Hardware Myth', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q211',
    number: 211,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'What Is "Multimodal Scaling"?',
    sourceAnchor: 'Chameleon / Gemini / GPT-4o Paradigm (2024–2025)',
    stem: 'How does *multimodal scaling* (training jointly on text, audio, images, and video) help address *both* the text data wall and Moravec’s Paradox?',
    options: [
      'It taps vast non-textual perceptual data (video, audio, spatial trajectories) while anchoring abstract words to visual/acoustic patterns—though physical tactile/motor interaction remains harder',
      'It deletes all text from training',
      'It proves text models never existed',
      'It makes models use zero compute',
    ],
    correctIndex: 0,
    correctExplanation:
      'Joint multimodal pre-training expands data supply beyond pure web prose and grounds perceptual concepts, though active physical robotics still requires embodied interaction.',
    teachingTakeaway:
      'Multimodal scaling unlocks video/audio data and perceptual grounding, partially easing text saturation.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Keeps text.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Tech Error', whyTempting: 'Opposite.', refutation: 'Video/image tokenization uses *more* compute.' },
    },
  },
  {
    id: 'aag-q212',
    number: 212,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Why Does "Sim-to-Real" Remain Hard in Robotics?',
    sourceAnchor: 'Hans Moravec (1988) & Modern Robotics',
    stem: 'If AlphaZero conquered Go via simulated self-play, why can’t roboticists conquer Moravec’s Paradox overnight via pure physics-engine simulation?',
    options: [
      'Because Go’s rules are 100% exact, whereas real-world friction, deformable fabrics, sensor noise, and contact dynamics exhibit *sim-to-real gaps* where policies overfit simulator quirks',
      'Because physics engines cannot draw 3D cubes',
      'Because robots don’t need friction',
      'Because Go has infinite continuous states',
    ],
    correctIndex: 0,
    correctExplanation:
      'Discrete board games have zero sim-to-real gap; messy continuous physical contact defies exact simulation, making physical robot data collection slow and expensive.',
    teachingTakeaway:
      'Go has zero sim-to-real gap; messy physical contact & friction keep sim-to-real transfer hard.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: '3D rendering is easy; exact contact physics is hard.' },
      2: { trapName: 'Physics Nonsense', whyTempting: 'Silly.', refutation: 'Walking/grasping depends critically on friction.' },
      3: { trapName: 'Game Error', whyTempting: 'False.', refutation: 'Go is discrete 19×19.' },
    },
  },
  {
    id: 'aag-q213',
    number: 213,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'Goodhart’s Law in Benchmark Saturation',
    sourceAnchor: 'Melanie Mitchell (2023) & Charles Goodhart (1975)',
    stem: 'Why do famous AI benchmarks (GLUE, SuperGLUE, GSM8K, MMLU) repeatedly saturate within 2–3 years even when frontier models still fail simple common-sense twists?',
    options: [
      'Because once a benchmark becomes an industry optimization target (Goodhart’s Law), labs intentionally or unintentionally optimize training mixtures, synthetic data, and prompts around benchmark distributions without solving general underlying competence',
      'Because every benchmark is actually harder than AGI',
      'Because MMLU tests physical robotics',
      'Because models stopped improving in 2021',
    ],
    correctIndex: 0,
    correctExplanation:
      'Benchmark Goodharting turns diagnostic tests into training targets—requiring constantly refreshed, private, adversarial, and process-grounded evaluations.',
    teachingTakeaway:
      'Benchmark Goodharting: Once a test becomes an optimization target, high scores stop measuring true general competence.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Difficulty', whyTempting: 'Wrong.', refutation: 'Saturation shows they were *easier* than AGI.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'MMLU is text multiple-choice.' },
      3: { trapName: 'Factual Error 2', whyTempting: 'False.', refutation: 'Massive real gains occurred too.' },
    },
  },
  {
    id: 'aag-q214',
    number: 214,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Pearl’s "Confident Confounder" Warning for Healthcare AI',
    sourceAnchor: 'Judea Pearl (2018) & Caruana et al. (2015)',
    stem: 'In Rich Caruana’s famous pneumonia-triage ML study, a neural net learned that *asthma lowers pneumonia death risk*. Why was deploying that correlation dangerous—and how does Pearl diagnose it?',
    options: [
      'Asthmatic pneumonia patients actually receive *immediate aggressive ICU care* (hidden treatment intervention), so intervening to send asthmatics home ("do(no ICU)") based on Rung-1 mortality correlation would be fatal!',
      'Asthma actually cures pneumonia biologically',
      'The dataset had only 3 patients',
      'Neural networks cannot read hospital charts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Caruana’s pneumonia-asthma example is the gold-standard real-world cautionary tale for Pearl’s Rung 1 → Rung 2 danger: historical human treatment policies confound observational outcomes.',
    teachingTakeaway:
      'Caruana’s asthma trap: Historical treatment policies confound observational data—Rung-1 correlations kill if used for Rung-2 triage.',
    distractorAnalysis: {
      1: { trapName: 'Medical Falsehood', whyTempting: 'What the naive model implied!', refutation: 'Clinically false and dangerous.' },
      2: { trapName: 'Sample Size Error', whyTempting: 'False.', refutation: 'Large clinical dataset.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'It read the EHR features cleanly.' },
    },
  },
  {
    id: 'aag-q215',
    number: 215,
    tier: 'Expert',
    subfield: 'scaling-agi-limits',
    topic: 'Quantization Model of Neural Scaling (Michaud et al.)',
    sourceAnchor: 'Eric Michaud, Ziming Liu, Uzay Girit & Max Tegmark (NeurIPS 2023)',
    stem: 'How does Michaud et al.’s "Quantization Model" explain *both* smooth global scaling curves AND sudden discrete task capabilities?',
    options: [
      'If knowledge consists of millions of discrete "quanta" (sub-skills) ordered by Zipfian power-law frequency, each individual quantum snaps into competence sharply at a scale threshold, while averaging over millions of quanta produces a smooth macro power law',
      'It claims weights are 1-bit integers only',
      'It denies scaling laws exist',
      'It says quantum physics runs inside Transformers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as thermodynamics averages discrete atomic transitions into smooth macroscopic curves, averaging millions of discrete learned skills yields smooth Kaplan/Chinchilla power laws.',
    teachingTakeaway:
      'Micro-quanta snap in sharply; averaging millions of Zipfian skills produces smooth macro scaling laws.',
    distractorAnalysis: {
      1: { trapName: 'Bit-Width Pun', whyTempting: 'Word "quantization."', refutation: 'Means discrete skill-quanta, not 4-bit weight compression.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Derives scaling laws mathematically.' },
      3: { trapName: 'Physics Pun', whyTempting: 'Word "quantum."', refutation: 'Classical skill-frequency model.' },
    },
  },
  {
    id: 'aag-q216',
    number: 216,
    tier: 'Basic',
    subfield: 'scaling-agi-limits',
    topic: 'What Is "Bitter Lesson" Advice for AI Engineers?',
    sourceAnchor: 'Richard S. Sutton (2019)',
    stem: 'What practical architectural lesson does Sutton urge AI researchers to draw from the Bitter Lesson?',
    options: [
      'Build general-purpose algorithms that *discover* representations and heuristics automatically via search and learning as compute grows, rather than hard-coding human domain knowledge',
      'Stop using GPUs and return to 1980s LISP rules',
      'Never use search algorithms',
      'Always hard-code grammar trees by hand',
    ],
    correctIndex: 0,
    correctExplanation:
      'Design systems that scale gracefully with 100x more compute—leveraging meta-learning, search, and end-to-end learning.',
    teachingTakeaway:
      'Engineer for *scalability with compute* (search + learning), not brittle human-coded heuristics.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Sutton critiques GOFAI.' },
      2: { trapName: 'Opposite 2', whyTempting: 'Wrong.', refutation: 'Search is one of Sutton’s two core pillars.' },
      3: { trapName: 'Opposite 3', whyTempting: 'Wrong.', refutation: 'Hand-coded trees lost.' },
    },
  },
  {
    id: 'aag-q217',
    number: 217,
    tier: 'Intermediate',
    subfield: 'scaling-agi-limits',
    topic: 'Marcus vs. Sutton: Where Do They Actually Agree?',
    sourceAnchor: 'Gary Marcus (2020) & Richard Sutton (2019)',
    stem: 'Despite their fierce disagreements, what major limitation of pure 2020–2023 next-token pre-training do *both* Gary Marcus and Richard Sutton agree on?',
    options: [
      'Passive static imitation of human text corpora is *not* enough for genuine general intelligence—Marcus calls for explicit causal/symbolic world models, while Sutton calls for continual experiential RL and search',
      'Both think GPT-3 was already full AGI',
      'Both reject all neural networks',
      'Both endorse 1970s Eliza regex scripts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Neither Marcus nor Sutton thinks static text-corpus mimicry is the end of AI! They disagree on *what replaces or augments it* (structured neurosymbolic priors vs. continual online RL + search).',
    teachingTakeaway:
      'Both Marcus and Sutton find static text imitation insufficient—splitting over neurosymbolic structure vs. continual RL/search.',
    distractorAnalysis: {
      1: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Both critique static LLMs.' },
      2: { trapName: 'Silly', whyTempting: 'Wrong.', refutation: 'Sutton is a deep RL pioneer; Marcus favors *hybrid* nets.' },
      3: { trapName: 'Absurdity', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q218',
    number: 218,
    tier: 'Advanced',
    subfield: 'scaling-agi-limits',
    topic: 'Melanie Mitchell: "Understanding" vs. "Superhuman Narrow Skill"',
    sourceAnchor: 'Melanie Mitchell (2021, 2023)',
    stem: 'Why does Melanie Mitchell warn that beating grandmasters at Go or acing bar exams does not automatically imply *general conceptual understanding*?',
    options: [
      'Because narrow superhuman optimization can exploit deep statistical regularities within bounded game/exam rules while failing simple common-sense transfer outside those boundaries',
      'Because Go has no rules',
      'Because bar exams are easier than tic-tac-toe',
      'Because humans never take bar exams',
    ],
    correctIndex: 0,
    correctExplanation:
      'Transferability across novel contexts—not peak score inside one bounded domain—is the true signature of general conceptual understanding.',
    teachingTakeaway:
      'Peak bounded performance ≠ broad conceptual transferability.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Go has strict rules.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q219',
    number: 219,
    tier: 'Expert',
    subfield: 'scaling-agi-limits',
    topic: '2025–2026 "Scaling Paradigms Triad"',
    sourceAnchor: '2025–2026 Frontier AI Scaling Literature',
    stem: 'What are the *three distinct scaling laws* now recognized in frontier AI (replacing the single pre-training curve of 2020)?',
    options: [
      '(1) Pre-training scaling (parameters × tokens), (2) Post-training / RLVR scaling (verifiable outcome search & self-play), and (3) Test-time compute scaling (inference-time thinking & verifier search)',
      'RAM, Hard Drive, and Monitor Resolution',
      'Syntax, Semantics, and Pragmatics',
      'Physical, Design, and Intentional Stances',
    ],
    correctIndex: 0,
    correctExplanation:
      'Modern AI scaling is three-dimensional: pre-training builds broad world priors, RLVR post-training shapes goal-directed search, and test-time compute scales deliberation per query.',
    teachingTakeaway:
      'Three 2026 scaling axes: Pre-training (priors) + Post-training RLVR (search policy) + Test-time compute (inference deliberation).',
    distractorAnalysis: {
      1: { trapName: 'PC Specs', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Morris Triad', whyTempting: 'Suite 10.', refutation: 'False.' },
      3: { trapName: 'Dennett Triad', whyTempting: 'Subfield 1.', refutation: 'False.' },
    },
  },
  {
    id: 'aag-q220',
    number: 220,
    tier: 'Expert',
    subfield: 'scaling-agi-limits',
    topic: 'Capstone: Will Scaling Alone Reach Causal & Embodied AGI?',
    sourceAnchor: 'Suite 12 Subfield 2 Capstone',
    stem: 'Synthesizing Sutton, Pearl, Marcus, Mitchell, and Moravec, what is the sharpest open empirical question about reaching *full* AGI?',
    options: [
      'Whether scaling general RLVR search + multimodal world-models + test-time compute can autonomously induce Rung-2/3 causal reasoning, fluid ConceptARC abstraction, and physical dexterity—or whether explicit causal/neurosymbolic inductive architectures are indispensable',
      'Whether computers can multiply two integers',
      'Whether Chinchilla used 20 tokens per parameter',
      'Whether AlphaGo played chess',
    ],
    correctIndex: 0,
    correctExplanation:
      'This exact empirical-philosophical bet defines the frontier of AI research in 2026.',
    teachingTakeaway:
      'The 2026 AGI bet: Can scaled RLVR + multimodal world models conquer causality, abstraction, and Moravec dexterity without explicit neurosymbolic structure?',
    distractorAnalysis: {
      1: { trapName: 'Triviality', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Settled Fact', whyTempting: 'Already known.', refutation: 'Not an open frontier question.' },
      3: { trapName: 'Factual Error', whyTempting: 'AlphaZero played both; AlphaGo played Go.', refutation: 'False.' },
    },
  },
];
