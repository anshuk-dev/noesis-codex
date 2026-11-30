import type { ExamQuestion } from '../../../types/philosophy';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'mcq-11-141',
    number: 141,
    tier: 'Basic',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Humphreysian Epistemic Opacity',
    sourceAnchor: 'Paul Humphreys, "The Philosophical Novelty of Computer Simulation Methods", Synthese 169 (2009)',
    stem: 'How does Paul Humphreys define *epistemic opacity* in computational science, as opposed to mere proprietary secrecy?',
    options: [
      'A process is epistemically opaque to an agent X at time t iff X does not know all of the epistemically relevant elements of the process',
      'A process is opaque iff the source code is protected by corporate copyright',
      'A process is opaque iff it runs on analog vacuum tubes',
      'A process is opaque iff it produces false predictions on test data',
    ],
    correctIndex: 0,
    correctExplanation:
      'Humphreys distinguishes political/legal secrecy from *epistemic opacity*: even with full open-source access to weights and code, no human agent can survey or justify every relevant computational transition.',
    teachingTakeaway:
      'Epistemic opacity is cognitive/surveyability failure, not corporate NDA secrecy.',
    distractorAnalysis: {
      1: { trapName: 'Legal Secrecy Confusion', whyTempting: 'Burrell discusses proprietary opacity.', refutation: 'Humphreys’s technical definition applies even to fully open-weight models.' },
      2: { trapName: 'Hardware Anachronism', whyTempting: 'Random.', refutation: 'Applies to modern digital supercomputers.' },
      3: { trapName: 'Accuracy Conflation', whyTempting: 'Mixes opacity with error.', refutation: 'A highly accurate simulation can still be completely opaque.' },
    },
  },
  {
    id: 'mcq-11-142',
    number: 142,
    tier: 'Basic',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Essential vs. Contingent Epistemic Opacity',
    sourceAnchor: 'Paul Humphreys, Extending Ourselves (2004) & Synthese (2009)',
    stem: 'Why does Humphreys call deep neural networks and large simulations *essentially* epistemically opaque rather than merely *contingently* opaque?',
    options: [
      'Because humans are too lazy to read Python',
      'Because the sheer speed, scale, and high-dimensional coupling of billions of parameters make it *physically/cognitively impossible* in principle for any unaided human mind to verify every step',
      'Because the weights are encrypted with SHA-256',
      'Because neural nets violate arithmetic',
    ],
    correctIndex: 1,
    correctExplanation:
      'Contingent opacity can be cured by documentation or patience; *essential* opacity holds because no human cognitive system can survey billions of coupled nonlinear matrix multiplications.',
    teachingTakeaway:
      'Essential opacity = human cognitive impossibility in principle due to scale and coupling, even with open weights.',
    distractorAnalysis: {
      0: { trapName: 'Trivialization', whyTempting: 'Downplays scale.', refutation: 'Even the most diligent mathematician cannot trace 100B weights by hand.' },
      2: { trapName: 'Cryptographic Trap', whyTempting: 'Security jargon.', refutation: 'Weights are unencrypted floats.' },
      3: { trapName: 'Math Nonsense', whyTempting: 'Silly.', refutation: 'Every single step is ordinary linear algebra.' },
    },
  },
  {
    id: 'mcq-11-143',
    number: 143,
    tier: 'Basic',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Emily Sullivan’s "Link Uncertainty"',
    sourceAnchor: 'Emily Sullivan, "Understanding from Machine Learning Models", BJPS 73 (2022)',
    stem: 'In Emily Sullivan’s (2022) epistemology of ML, what is "link uncertainty" and why does it block scientific understanding?',
    options: [
      'Broken hyperlinks in academic PDFs',
      'Slow GPU interconnect bandwidth',
      'Scientific uncertainty about how the internal features/proxies learned by an ML model actually map onto real-world causal mechanisms outside the dataset',
      'Uncertainty about which programming language was used',
    ],
    correctIndex: 2,
    correctExplanation:
      'Sullivan argues that *implementation opacity* alone isn’t what blocks understanding—rather, *link uncertainty* (not knowing whether the model’s internal correlations track genuine causal structure in the world, e.g., melanoma diagnosis vs. surgical ruler marks) prevents scientific understanding.',
    teachingTakeaway:
      'Sullivan (2022): The deepest barrier to scientific understanding from ML is *link uncertainty* to real-world causes, not just internal black-box weights.',
    distractorAnalysis: {
      0: { trapName: 'Web Pun', whyTempting: 'Literal "link."', refutation: 'Means model-to-world causal link.' },
      1: { trapName: 'Hardware Literalism', whyTempting: 'NVLink.', refutation: 'Epistemological term.' },
      3: { trapName: 'Tooling Irrelevance', whyTempting: 'Silly.', refutation: 'Not Sullivan’s concept.' },
    },
  },
  {
    id: 'mcq-11-144',
    number: 144,
    tier: 'Basic',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Monosemantic vs. Polysemantic Neurons',
    sourceAnchor: 'Chris Olah et al. (2020) & Nelson Elhage et al., "Toy Models of Superposition" (2022)',
    stem: 'If a single MLP neuron inside an LLM activates strongly on both *academic citations*, *music chords*, and *HTML tags*, what does mechanistic interpretability call this phenomenon?',
    options: [
      'Catastrophic forgetting',
      'Gradient vanishing',
      'Mode collapse',
      'Polysemanticity (a single basis neuron responding to multiple unrelated semantic features)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Polysemanticity occurs when individual neurons respond to a jumble of unrelated concepts—indicating that the privileged neuron basis is *not* the model’s true semantic basis.',
    teachingTakeaway:
      'Polysemanticity = one neuron firing for unrelated concepts → meaning lives in *directions*, not single neurons.',
    distractorAnalysis: {
      0: { trapName: 'Continual Learning Error', whyTempting: 'Real ML term.', refutation: 'Forgetting is losing old tasks during new training.' },
      1: { trapName: 'Optimization Pathology', whyTempting: 'Real ML term.', refutation: 'Vanishing gradients affect training stability, not multi-concept neurons.' },
      2: { trapName: 'GAN Pathology', whyTempting: 'Real ML term.', refutation: 'Mode collapse is low sample diversity in generative models.' },
    },
  },
  {
    id: 'mcq-11-145',
    number: 145,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Elhage et al.’s Toy Models of Superposition',
    sourceAnchor: 'Nelson Elhage et al., "Toy Models of Superposition", Transformer Circuits (2022)',
    stem: 'According to Elhage et al. (2022), *how* can an N-dimensional neural layer represent M > N distinct features simultaneously without destructive interference?',
    options: [
      'By packing *sparse* features as *almost-orthogonal* linear directions in activation space (using the Johnson-Lindenstrauss geometry of high dimensions), relying on non-linearities (like ReLU) to suppress tiny cross-talk noise',
      'By storing extra features on the user’s hard drive',
      'By dropping half the features at random during inference',
      'By using complex imaginary numbers instead of real floats',
    ],
    correctIndex: 0,
    correctExplanation:
      'In high-dimensional spaces, exponentially many *almost-orthogonal* vectors exist. When features are *sparse* (rarely active together), a network packs M >> N features as distributed directions and lets activation thresholds filter out tiny interference.',
    teachingTakeaway:
      'Superposition = packing M >> N sparse features as almost-orthogonal directions in N dimensions.',
    distractorAnalysis: {
      1: { trapName: 'Storage Literalism', whyTempting: 'Silly.', refutation: 'Everything fits in the N-dimensional weight/activation vector.' },
      2: { trapName: 'Dropout Confusion', whyTempting: 'Sounds like dropout.', refutation: 'Superposition is a representational geometry, not training dropout.' },
      3: { trapName: 'Math Distractor', whyTempting: 'False.', refutation: 'Standard real-valued linear spaces exhibit superposition.' },
    },
  },
  {
    id: 'mcq-11-146',
    number: 146,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Sparse Autoencoders (SAEs) & Dictionary Learning',
    sourceAnchor: 'Trenton Bricken et al., "Towards Monosemanticity" (2023) & Adly Templeton et al. (2024)',
    stem: 'Why do Sparse Autoencoders (SAEs) use an *overcomplete* hidden layer (wider than the model’s residual stream) paired with an L1/TopK sparsity penalty?',
    options: [
      'To make the LLM run faster during deployment',
      'To unmix superimposed features by projecting N-dimensional activations into a much larger M-dimensional dictionary where only a few monosemantic features fire per token',
      'To compress the model weights onto smaller GPUs',
      'To erase all polysemantic concepts from training data',
    ],
    correctIndex: 1,
    correctExplanation:
      'If a model compresses M > N features into N dimensions via superposition, recovering those M clean features requires an *overcomplete* dictionary (M >> N) regularized for sparsity so only the few truly active features explain each activation vector.',
    teachingTakeaway:
      'Overcomplete + sparse = unmixing N-dim polysemantic activations back into M > N monosemantic dictionary features.',
    distractorAnalysis: {
      0: { trapName: 'Speed Error', whyTempting: 'Wrong.', refutation: 'SAEs are external interpretability probes; they add overhead.' },
      2: { trapName: 'Quantization Confusion', whyTempting: 'Compression.', refutation: 'Overcomplete dictionaries *expand* dimensionality.' },
      3: { trapName: 'Data Filtering Error', whyTempting: 'Wrong.', refutation: 'SAEs decompose existing activations without editing training data.' },
    },
  },
  {
    id: 'mcq-11-147',
    number: 147,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Activation Patching (Causal Mediation)',
    sourceAnchor: 'Kevin Meng et al., "Locating and Editing Factual Associations in GPT" (NeurIPS 2022) & Vig et al. (2020)',
    stem: 'What makes *activation patching* (causal tracing) superior to merely training a linear probe on hidden states?',
    options: [
      'Linear probes show only *correlation* (information is readable from layer L), whereas activation patching *intervenes causally* by swapping activations from a clean run into a corrupted run to test whether that component actually drives the output',
      'Activation patching requires zero forward passes',
      'Linear probes cannot be trained on transformers',
      'Activation patching proves the model is conscious',
    ],
    correctIndex: 0,
    correctExplanation:
      'A linear probe can succeed on redundant or epiphenomenal correlations (even spurious artifacts). Activation patching performs Judea Pearl-style *do-calculus* interventions inside the computation graph to verify causal necessity/sufficiency.',
    teachingTakeaway:
      'Probes measure *correlational decodability*; activation patching measures *causal mediation* in the circuit.',
    distractorAnalysis: {
      1: { trapName: 'Computational Falsehood', whyTempting: 'Wrong.', refutation: 'Exact activation patching is expensive precisely because it requires many forward passes.' },
      2: { trapName: 'Factual Falsehood', whyTempting: 'Silly.', refutation: 'Linear probes are widely used on transformers.' },
      3: { trapName: 'Consciousness Leap', whyTempting: 'Wrong.', refutation: 'Causal circuit localization is distinct from consciousness.' },
    },
  },
  {
    id: 'mcq-11-148',
    number: 148,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Circuit Discovery & Composition',
    sourceAnchor: 'Chris Olah et al., "Zoom In: An Introduction to Circuits" (Distill 2020)',
    stem: 'In Chris Olah’s "Circuits" paradigm, what is a *circuit* inside a neural network?',
    options: [
      'A physical copper wire on the GPU motherboard',
      'A subgraph of connected features/attention heads/MLP components across layers that composes to implement an identifiable algorithm (like copy-suppression or indirect object identification)',
      'Any single neuron with high activation',
      'The outer training loop optimizer (AdamW)',
    ],
    correctIndex: 1,
    correctExplanation:
      'Borrowed from neuroscience and electrical engineering analogies, a mechanistic circuit is a specific computational subgraph of interpretable features and weights implementing an end-to-end sub-algorithm.',
    teachingTakeaway:
      'Mechanistic circuit = subgraph of features + weights implementing a human-intelligible sub-algorithm.',
    distractorAnalysis: {
      0: { trapName: 'Hardware Literalism', whyTempting: 'Word "circuit."', refutation: 'Means algorithmic subgraph in weight space.' },
      2: { trapName: 'Single-Neuron Fallacy', whyTempting: 'Too small.', refutation: 'Circuits span interacting components across layers.' },
      3: { trapName: 'Optimizer Confusion', whyTempting: 'Training loop.', refutation: 'Circuits exist in the trained forward-pass weights.' },
    },
  },
  {
    id: 'mcq-11-149',
    number: 149,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Transcoders & Crosscoders vs. Standard SAEs',
    sourceAnchor: 'Jacob Dunefsky et al., "Transcoders Find Interpretable LLM Feature Circuits" (NeurIPS 2024) & Lindsey et al. (2024)',
    stem: 'Why are *transcoders* and *crosscoders* replacing single-layer SAEs in 2024–2025 mechanistic circuit analysis?',
    options: [
      'Standard SAEs only reconstruct activations *within one layer*, whereas transcoders approximate MLP input-to-output transformations directly and crosscoders track features *across multiple layers*, exposing cross-layer circuit wiring',
      'Single-layer SAEs cannot process English text',
      'Transcoders eliminate the need for GPUs',
      'Crosscoders prove superposition does not exist',
    ],
    correctIndex: 0,
    correctExplanation:
      'Single-layer SAEs leave open how a feature at layer 5 causally computes a feature at layer 6 through non-linear MLPs. Transcoders (learning sparse input→output MLP replacements) and crosscoders (shared cross-layer dictionaries) make circuit edges directly traceable.',
    teachingTakeaway:
      'Single-layer SAEs show *what* is represented at layer L; transcoders/crosscoders reveal *how* features compute across layers.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'Wrong.', refutation: 'SAEs were built specifically for English LLMs.' },
      2: { trapName: 'Hardware Nonsense', whyTempting: 'False.', refutation: 'They train on GPUs.' },
      3: { trapName: 'Inverted Premise', whyTempting: 'Opposite.', refutation: 'Crosscoders still rely on sparse dictionary learning because superposition exists.' },
    },
  },
  {
    id: 'mcq-11-150',
    number: 150,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Lipton’s "Mythos of Model Interpretability"',
    sourceAnchor: 'Zachary C. Lipton, "The Mythos of Model Interpretability", ACM Queue / ICML Workshop (2016/2018)',
    stem: 'What foundational critique did Zachary Lipton make about the term "interpretability" in machine learning?',
    options: [
      'Interpretability is not a single monolithic property; researchers conflate distinct goals—*transparency* (simulatability, decomposability, algorithmic transparency) vs. *post-hoc interpretability* (visualizations, saliency, text rationales)—without specifying what epistemic standard is required',
      'Linear regression is completely uninterpretable',
      'Post-hoc explanations are always 100% causally faithful',
      'Only neural networks over 100B parameters are transparent',
    ],
    correctIndex: 0,
    correctExplanation:
      'Lipton’s taxonomy exposed how "interpretable AI" was being used sloppily: a post-hoc saliency map can mislead users into false trust without genuine algorithmic transparency.',
    teachingTakeaway:
      'Lipton (2016): Separate *intrinsic transparency* (how the model works) from *post-hoc explanations* (stories told after inference).',
    distractorAnalysis: {
      1: { trapName: 'Inverted Example', whyTempting: 'Linear regression is the textbook example of transparency.', refutation: 'Lipton contrasts simple linear models with deep nets.' },
      2: { trapName: 'Naive Trust', whyTempting: 'Opposite.', refutation: 'Lipton warns post-hoc rationales can be unfaithful.' },
      3: { trapName: 'Scale Error', whyTempting: 'Wrong.', refutation: 'Smaller, sparser models are generally more simulatable.' },
    },
  },
  {
    id: 'mcq-11-151',
    number: 151,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Creel’s Three Levels of Transparency',
    sourceAnchor: 'Kathleen A. Creel, "Transparency in Complex Computational Systems", Philosophy of Science 87 (2020)',
    stem: 'In Kathleen Creel’s (2020) philosophy-of-science framework, what are the three distinct levels of computational transparency?',
    options: [
      'Functional transparency (algorithmic specification), Structural transparency (how code/weights realize the algorithm), and Run transparency (how a specific input-output execution unfolded)',
      'Input transparency, GPU transparency, and Power-grid transparency',
      'Legal transparency, Moral transparency, and Financial transparency',
      'Syntax, Semantics, and Pragmatics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Creel decomposes opacity into Functional (knowing the high-level rule/objective), Structural (knowing how sub-components/weights implement it), and Run (tracing a concrete execution path)—showing an LLM can have Functional transparency ("minimizes cross-entropy") while lacking Structural and Run transparency.',
    teachingTakeaway:
      'Creel’s triad: Functional (what algorithm) + Structural (how realized) + Run (what happened on this specific input).',
    distractorAnalysis: {
      1: { trapName: 'Hardware Distractor', whyTempting: 'Tech words.', refutation: 'Not Creel’s taxonomy.' },
      2: { trapName: 'Governance Distractor', whyTempting: 'AI policy terms.', refutation: 'Creel analyzes epistemic/scientific transparency.' },
      3: { trapName: 'Morris Semiotics Swap', whyTempting: 'Suite 10 triad.', refutation: 'Morris, not Creel.' },
    },
  },
  {
    id: 'mcq-11-152',
    number: 152,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Adebayo et al.’s "Sanity Checks for Saliency Maps"',
    sourceAnchor: 'Julius Adebayo et al., "Sanity Checks for Saliency Maps", NeurIPS (2018)',
    stem: 'What alarming empirical result did Adebayo et al. (2018) demonstrate about popular post-hoc vision saliency methods (like Guided Backprop)?',
    options: [
      'Many saliency maps remained visually almost *identical* even when the neural network’s weights were completely randomized—proving the "explanation" was acting like an edge detector on the input image rather than faithfully reflecting the model’s learned parameters',
      'Saliency maps only worked on black-and-white images',
      'Randomizing weights improved ImageNet accuracy to 99%',
      'Grad-CAM proved CNNs are conscious',
    ],
    correctIndex: 0,
    correctExplanation:
      'Adebayo et al.’s *model-parameter randomization test* became a landmark cautionary tale: post-hoc visual explanations can look intuitively compelling to humans while being completely insensitive to the model’s actual causal weights.',
    teachingTakeaway:
      'Adebayo (2018): If an "explanation" barely changes when you randomize the model’s weights, it is a visual illusion, not faithful interpretability.',
    distractorAnalysis: {
      1: { trapName: 'Color Channel Myth', whyTempting: 'Silly.', refutation: 'Tested on standard ImageNet RGB images.' },
      2: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'Random weights destroy accuracy.' },
      3: { trapName: 'Consciousness Leap', whyTempting: 'Unrelated.', refutation: 'Saliency maps are attribution tools.' },
    },
  },
  {
    id: 'mcq-11-153',
    number: 153,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'SAE Non-Uniqueness & Seed Sensitivity',
    sourceAnchor: 'Lee Sharkey et al., "Open Problems in Mechanistic Interpretability" (2025) & Braun et al. (2024)',
    stem: 'Why do critics question whether Sparse Autoencoders discover *unique* true "natural kinds" inside an LLM’s residual stream?',
    options: [
      'Because dictionary learning is non-convex and underdetermined: training two SAEs with different random seeds or sparsity hyperparameters often yields *partially different feature sets* that reconstruct activations equally well',
      'Because SAEs only ever learn one feature total',
      'Because random seeds are illegal in PyTorch',
      'Because linear algebra has no basis vectors',
    ],
    correctIndex: 0,
    correctExplanation:
      'If two SAEs with different seeds or L1 penalties discover different feature decompositions with equal reconstruction loss, neither can claim without further causal/theoretical grounding to be the *unique* ontological carving of the model.',
    teachingTakeaway:
      'SAE non-uniqueness: Different seeds/hyperparameters yield different feature dictionaries—challenging naive realism about "discovered features."',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'Wrong.', refutation: 'SAEs learn thousands or millions of features.' },
      2: { trapName: 'Nonsense', whyTempting: 'Joke.', refutation: 'Seeds are standard.' },
      3: { trapName: 'Math Error', whyTempting: 'False.', refutation: 'Vector spaces have infinitely many bases—that’s literally why uniqueness is hard!' },
    },
  },
  {
    id: 'mcq-11-154',
    number: 154,
    tier: 'Expert',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Automated Interpretability & Second-Order Opacity',
    sourceAnchor: 'Steven Bills et al. (OpenAI 2023); Paulo et al. (2024); Sharkey et al. (2025)',
    stem: 'What philosophical "epistemic circularity" or *second-order opacity* arises when researchers use a frontier LLM (e.g., GPT-4) to automatically read and label thousands of SAE features in another LLM?',
    options: [
      'You are using an essentially opaque black-box model (the explainer LLM) to summarize another black-box model—producing plausible-sounding English labels that may hallucinate causal mechanisms or miss subtle edge-case triggers without human-verifiable guarantees',
      'LLMs cannot read JSON activation tables',
      'Automated interpretability immediately makes the target model run slower',
      'Frontier LLMs always refuse to label features for ethical reasons',
    ],
    correctIndex: 0,
    correctExplanation:
      'Manual inspection doesn’t scale to 16 million SAE features, forcing reliance on LLM auto-interpretability. Yet trusting an opaque explainer LLM introduces *second-order opacity* unless validated by causal ablation/steering checks.',
    teachingTakeaway:
      'Using an opaque LLM to explain another LLM creates *second-order opacity* unless anchored by causal validation.',
    distractorAnalysis: {
      1: { trapName: 'Technical Falsehood', whyTempting: 'Wrong.', refutation: 'LLMs parse activation snippets easily.' },
      2: { trapName: 'Runtime Confusion', whyTempting: 'Wrong.', refutation: 'Auto-interp runs offline.' },
      3: { trapName: 'Refusal Myth', whyTempting: 'Safety tuning.', refutation: 'They readily label features.' },
    },
  },
  {
    id: 'mcq-11-155',
    number: 155,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Probing Classifiers: Hewitt & Liang’s Control Tasks',
    sourceAnchor: 'John Hewitt & Percy Liang, "Designing and Interpreting Probes with Control Tasks", EMNLP (2019)',
    stem: 'What methodological trap did Hewitt & Liang (2019) expose in probing classifiers, and how did "control tasks" fix it?',
    options: [
      'A sufficiently expressive probe (e.g., an MLP) can *memorize* arbitrary random labels from rich embeddings—so researchers must compare probe accuracy on the linguistic task against a randomized *control task* to measure genuine representation selectivity',
      'Linear probes can never overfit anything',
      'Control tasks delete all attention heads',
      'Probes prove causation automatically',
    ],
    correctIndex: 0,
    correctExplanation:
      'High probe accuracy doesn’t prove the model *uses* or *explicitly encodes* a concept if a probe can learn the task purely by overfitting noise. Selectivity = (linguistic accuracy − random control-task accuracy).',
    teachingTakeaway:
      'Hewitt & Liang: Always subtract a randomized control-task baseline to verify your probe isn’t just memorizing.',
    distractorAnalysis: {
      1: { trapName: 'Overconfidence', whyTempting: 'Linear probes overfit less than MLPs, yet still overfit in high dimensions.', refutation: 'High-dimensional linear probes can also memorize.' },
      2: { trapName: 'Ablation Mixup', whyTempting: 'Wrong.', refutation: 'Control tasks are label-randomization baselines.' },
      3: { trapName: 'Correlation = Causation Error', whyTempting: 'Common mistake.', refutation: 'Probes are correlational, never causal by themselves.' },
    },
  },
  {
    id: 'mcq-11-156',
    number: 156,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Bespoke vs. Foundational Mechanistic Explanations',
    sourceAnchor: 'Neel Nanda (2023) & Carl Craver (2007) — Neuro-Mech-Interp Parallel',
    stem: 'How does Carl Craver’s *Mutual Manipulability* criterion from neurophilosophy (Suite 07) map onto mechanistic interpretability in LLMs?',
    options: [
      'A circuit component is constitutively relevant to a model’s behavior iff intervening *top-down* on the prompt/behavior alters the component’s activations AND intervening *bottom-up* on the component (activation patching/steering) alters the model’s output',
      'It means two researchers must agree on the paper title',
      'It requires biological fMRI scanners on Nvidia GPUs',
      'It proves neural networks have no mechanisms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Craver’s Mutual Manipulability (top-down input manipulation changes component; bottom-up component intervention changes output) is the exact philosophical backbone of activation patching + feature steering in mechanistic interpretability!',
    teachingTakeaway:
      'Craver’s Mutual Manipulability (neuroscience) = Input-perturbation + Activation-patching/steering (mech interp).',
    distractorAnalysis: {
      1: { trapName: 'Social Consensus', whyTempting: 'Silly.', refutation: 'MM is a causal-intervention criterion.' },
      2: { trapName: 'Hardware Absurdity', whyTempting: 'Joke.', refutation: 'We use exact digital activations instead of fMRI.' },
      3: { trapName: 'Inverted Thesis', whyTempting: 'Wrong.', refutation: 'It defines how to *verify* mechanisms.' },
    },
  },
  {
    id: 'mcq-11-157',
    number: 157,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Grokking & Sudden Mechanistic Phase Transitions',
    sourceAnchor: 'Alethea Power et al. (2022) & Neel Nanda et al., "Progress Measures for Grokking via Mechanistic Interpretability" (ICLR 2023)',
    stem: 'What did Neel Nanda et al. (2023) discover inside a small transformer undergoing *grokking* (sudden generalization long after memorizing modular addition)?',
    options: [
      'The model wasn’t "magically jumping" at step 10,000; under the hood, weight decay steadily built a clean *Fourier-transform trigonometric circuit* over thousands of steps while suppressing the memorizing circuit',
      'Grokking happens because the GPU overheats',
      'The model never learns any generalizing algorithm',
      'Grokking only happens in random forests',
    ],
    correctIndex: 0,
    correctExplanation:
      'Nanda et al. used mechanistic interpretability to reveal hidden continuous progress measures (circuit formation + cleanup) behind an apparently discontinuous phase transition in test loss.',
    teachingTakeaway:
      'Nanda (2023): Mechanistic interpretability uncovered continuous Fourier-circuit formation hidden beneath sudden "grokking" accuracy jumps.',
    distractorAnalysis: {
      1: { trapName: 'Hardware Joke', whyTempting: 'Silly.', refutation: 'Deterministic optimization effect.' },
      2: { trapName: 'Inverted Result', whyTempting: 'Wrong.', refutation: 'It specifically learns the exact generalizing trig algorithm.' },
      3: { trapName: 'Wrong Model Class', whyTempting: 'False.', refutation: 'Studied in transformers/neural nets.' },
    },
  },
  {
    id: 'mcq-11-158',
    number: 158,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Concept Bottleneck Models (CBMs) vs. Post-Hoc SAEs',
    sourceAnchor: 'Pang Wei Koh et al., "Concept Bottleneck Models" (ICML 2020) & Cynthia Rudin (2019)',
    stem: 'How do Concept Bottleneck Models (CBMs) differ philosophically from training a standard black-box model and attaching an SAE afterward?',
    options: [
      'CBMs enforce *inherent architectural bottlenecks* at training time (forcing predictions to pass through human-specified concept logits), whereas SAEs are *post-hoc* decompositions of an unconstrained model’s internal superposition',
      'CBMs have zero training data',
      'SAEs are built into the Transformer before pre-training',
      'CBMs cannot be intervened upon',
    ],
    correctIndex: 0,
    correctExplanation:
      'Aligned with Cynthia Rudin’s call for inherently interpretable models, CBMs build human-meaningful concepts directly into the forward causal bottleneck—trading potential flexibility/leakage risks for architectural transparency.',
    teachingTakeaway:
      'CBM = *inherent* concept bottleneck built into training; SAE = *post-hoc* unmixing of unconstrained superposition.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'Wrong.', refutation: 'CBMs require concept-annotated training data.' },
      2: { trapName: 'Order Error', whyTempting: 'Wrong.', refutation: 'SAEs are trained post-hoc on frozen model activations.' },
      3: { trapName: 'Inverted Feature', whyTempting: 'Opposite.', refutation: 'Test-time concept intervention is a flagship advantage of CBMs.' },
    },
  },
  {
    id: 'mcq-11-159',
    number: 159,
    tier: 'Expert',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Doshi-Velez & Kim on Rigorous Evaluation of Interpretability',
    sourceAnchor: 'Finale Doshi-Velez & Been Kim, "Towards A Rigorous Science of Interpretable Machine Learning" (2017)',
    stem: 'What three-tier evaluation hierarchy did Doshi-Velez & Kim (2017) propose to stop interpretability researchers from relying on "I know it when I see it" intuition?',
    options: [
      'Application-grounded (real humans on real tasks), Human-grounded (simplified proxy tasks with humans), and Functionally-grounded (formal mathematical proxies like sparsity/circuit faithfulness without humans)',
      'Basic, Intermediate, and Expert',
      'Syntax, Semantics, and Pragmatics',
      'Hardware, Firmware, and Cloud',
    ],
    correctIndex: 0,
    correctExplanation:
      'Their taxonomy prevents researchers from claiming real-world utility solely from mathematical sparsity (functionally-grounded) without testing whether actual human users make better decisions (application-grounded).',
    teachingTakeaway:
      'Doshi-Velez & Kim: Functionally-grounded metrics (sparsity) ≠ Human-grounded ≠ Application-grounded real-world utility.',
    distractorAnalysis: {
      1: { trapName: 'Exam Tiers', whyTempting: 'Our quiz tiers.', refutation: 'Not their paper.' },
      2: { trapName: 'Semiotics Triad', whyTempting: 'Suite 10.', refutation: 'Not Doshi-Velez & Kim.' },
      3: { trapName: 'Systems Stack', whyTempting: 'Engineering.', refutation: 'Unrelated.' },
    },
  },
  {
    id: 'mcq-11-160',
    number: 160,
    tier: 'Expert',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: '2024–2026 Skepticism: Are SAE Features Causally Superior to Linear Probes?',
    sourceAnchor: 'Zhengxuan Wu et al., "AxBench: Steering LLMs? Even Simple Prompting Outperforms Sparse Autoencoders" (2025)',
    stem: 'What sobering empirical finding did benchmarks like AxBench (2025) report when comparing SAE feature steering against simple prompting or supervised linear difference-in-means steering?',
    options: [
      'Unsupervised SAE features often *underperformed* simple supervised linear steering vectors and direct prompting on concept-steering benchmarks—showing that clean decomposition in an SAE does not automatically beat supervised interventions for control',
      'SAEs achieved 100% accuracy on every possible task',
      'Prompting is mathematically impossible in transformers',
      'SAEs deleted all model weights',
    ],
    correctIndex: 0,
    correctExplanation:
      'AxBench (Wu et al. 2025) tempered SAE hype: while SAEs are valuable for *unsupervised discovery* of unknown internal concepts, supervised representation engineering (ReFT/DiffMean) and prompting frequently outperform SAEs when steering known concepts.',
    teachingTakeaway:
      'AxBench (2025): SAEs excel at *unsupervised concept discovery*, but supervised steering and prompting often beat them on *known-concept control*.',
    distractorAnalysis: {
      1: { trapName: 'Hype Overclaim', whyTempting: 'Opposite.', refutation: 'AxBench found significant performance gaps.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'Prompting works trivially.' },
      3: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'SAEs don’t modify base weights.' },
    },
  },
  {
    id: 'mcq-11-161',
    number: 161,
    tier: 'Basic',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'What Is "Feature Steering"?',
    sourceAnchor: 'Adly Templeton et al., "Scaling Monosemanticity" (Anthropic 2024)',
    stem: 'In mechanistic interpretability, what does "clamping" or "steering" a discovered SAE feature mean?',
    options: [
      'Adding a scaled multiple of that feature’s decoder direction into the model’s residual stream during inference to causally increase or suppress that concept’s behavioral expression',
      'Retraining the entire LLM from scratch',
      'Editing the user’s prompt text before sending it',
      'Unplugging the GPU fan',
    ],
    correctIndex: 0,
    correctExplanation:
      'Feature steering tests causal sufficiency: by clamping the "Golden Gate Bridge" feature high inside Claude 3 Sonnet’s residual stream, the model compulsively steered every answer toward the bridge.',
    teachingTakeaway:
      'Feature steering = injecting a feature vector into the residual stream at inference time to test causal control.',
    distractorAnalysis: {
      1: { trapName: 'Retraining Confusion', whyTempting: 'Too heavy.', refutation: 'Steering is an inference-time activation intervention.' },
      2: { trapName: 'Prompt Engineering Swap', whyTempting: 'Different method.', refutation: 'Steering modifies internal activations, not input text.' },
      3: { trapName: 'Hardware Joke', whyTempting: 'Silly.', refutation: 'Nonsense.' },
    },
  },
  {
    id: 'mcq-11-162',
    number: 162,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Feature Splitting in SAEs',
    sourceAnchor: 'Trenton Bricken et al. (2023) & David Chanin et al. (2024)',
    stem: 'What is "feature splitting" when scaling up Sparse Autoencoder dictionary width (e.g., from 16k to 1M latents)?',
    options: [
      'A single coherent feature (like "mathematics") fractures into many ultra-narrow sub-features (e.g., "linear algebra", "prime numbers", "calculus")—raising the question of which granularity is the "right" ontology',
      'A GPU memory error splitting tensors across nodes',
      'Splitting a dataset into train and test sets',
      'Dividing attention heads into odd and even layers',
    ],
    correctIndex: 0,
    correctExplanation:
      'As SAE dictionaries grow wider, concepts split into finer and finer sub-concepts. Philosophically, this shows there may be no single privileged "atomic" level of concept granularity inside the residual stream.',
    teachingTakeaway:
      'Feature splitting: Wider SAEs fracture broad concepts into hyper-specific shards—no unique atomic granularity.',
    distractorAnalysis: {
      1: { trapName: 'Systems Engineering', whyTempting: 'Tensor parallelism.', refutation: 'Feature splitting is a conceptual/dictionary phenomenon.' },
      2: { trapName: 'ML Basics', whyTempting: 'Train/test split.', refutation: 'Unrelated.' },
      3: { trapName: 'Layer Indexing', whyTempting: 'Random.', refutation: 'Not feature splitting.' },
    },
  },
  {
    id: 'mcq-11-163',
    number: 163,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Privileged Basis vs. Basis-Free Spaces',
    sourceAnchor: 'Nelson Elhage et al., "Toy Models of Superposition" (2022)',
    stem: 'Why does an LLM’s *residual stream* lack a "privileged basis," whereas an MLP hidden layer after ReLU/GELU *has* a privileged basis?',
    options: [
      'Because the residual stream undergoes only linear additions/projections (invariant under arbitrary orthogonal rotations), whereas element-wise non-linearities (ReLU/GELU) act specifically along individual neuron axes',
      'Because the residual stream has zero dimensions',
      'Because MLP layers have no weights',
      'Because ReLU only works on integer inputs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Any invertible rotation of the residual stream leaves the network mathematically identical if adjacent weight matrices are rotated inversely—meaning individual residual dimensions are arbitrary! Element-wise activations break rotational symmetry.',
    teachingTakeaway:
      'Linear residual stream = rotation-invariant (no privileged neuron basis); element-wise MLP = privileged basis.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'Wrong.', refutation: 'Residual streams have thousands of dimensions.' },
      2: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'MLPs are dense weight matrices.' },
      3: { trapName: 'Math Error', whyTempting: 'False.', refutation: 'ReLU acts on real floats.' },
    },
  },
  {
    id: 'mcq-11-164',
    number: 164,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Sullivan vs. Humphreys on "Possibility vs. Actuality"',
    sourceAnchor: 'Emily Sullivan, "Understanding from Machine Learning Models", BJPS (2022)',
    stem: 'In Emily Sullivan’s framework, why can an opaque ML model still yield genuine *how-possibly* explanations even before it yields *how-actually* scientific understanding?',
    options: [
      'A predictive model can generate surprising candidate hypotheses or show that a set of variables *suffices* to predict an outcome (*how-possibly*), whereas *how-actually* understanding requires resolving link uncertainty with external causal evidence',
      'Because ML models are always 100% causally true',
      'Because Sullivan denies scientific understanding exists',
      'Because *how-possibly* means guessing at random',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sullivan draws on philosophy of science (Dray, Bokulich): ML models can reveal predictive sufficiency and guide hypothesis generation, while empirical experiments must bridge link uncertainty to establish *how-actually* mechanisms.',
    teachingTakeaway:
      'ML models readily offer *how-possibly* heuristics; resolving link uncertainty via external science yields *how-actually* understanding.',
    distractorAnalysis: {
      1: { trapName: 'Overclaim', whyTempting: 'False.', refutation: 'Models often latch onto spurious shortcuts.' },
      2: { trapName: 'Skepticism Caricature', whyTempting: 'Wrong.', refutation: 'Sullivan analyzes *when* ML aids understanding.' },
      3: { trapName: 'Trivialization', whyTempting: 'Wrong.', refutation: 'How-possibly models are constrained by real predictive fit.' },
    },
  },
  {
    id: 'mcq-11-165',
    number: 165,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Hydra Effect & Self-Repair in Ablated Circuits',
    sourceAnchor: 'Thomas McGrath et al., "The Hydra Effect: Emergent Self-Repair in Language Model Computations" (2023)',
    stem: 'What is the "Hydra Effect" in transformer mechanistic interpretability, and why does it complicate single-component ablation?',
    options: [
      'When you ablate an important attention head, *backup heads* downstream dynamically compensate and restore performance—making naive single-component ablation underestimate a component’s true normal-run causal role',
      'Training a model with seven loss functions',
      'A bug where GPUs duplicate memory',
      'When an LLM outputs Greek mythology',
    ],
    correctIndex: 0,
    correctExplanation:
      'McGrath et al. (2023) showed transformers exhibit redundant self-repair: knocking out head A causes backup head B to fire harder and compensate—meaning ablation alone can miss distributed/redundant circuits.',
    teachingTakeaway:
      'Hydra Effect: Ablate one head and backup heads compensate—redundancy complicates naive lesion studies.',
    distractorAnalysis: {
      1: { trapName: 'Loss Function Guess', whyTempting: 'Multi-task learning.', refutation: 'Hydra Effect is backup compensation under ablation.' },
      2: { trapName: 'Systems Bug', whyTempting: 'Memory.', refutation: 'Not a bug.' },
      3: { trapName: 'Literal Mythology', whyTempting: 'Word "Hydra."', refutation: 'Metaphor for cut-one-head, two-grow-back.' },
    },
  },
  {
    id: 'mcq-11-166',
    number: 166,
    tier: 'Expert',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Ambition vs. Feasibility: Comprehensive Reverse-Engineering',
    sourceAnchor: 'Casper et al. (2023) & Sharkey et al. (2025)',
    stem: 'What structural critique do Stephen Casper and colleagues raise against the most ambitious goal of mechanistic interpretability ("completely reverse-engineering a frontier model into human-understandable circuits")?',
    options: [
      'Even if we decompose every parameter, a complete circuit map of a 100B+ parameter model with millions of long-tail concepts would itself exceed human cognitive surveyability—recreating Humphreysian opacity at the *circuit-graph* level',
      'Transformers have no circuits at all',
      'Only linear regression has weights',
      'Reverse engineering is illegal under the Turing Test',
    ],
    correctIndex: 0,
    correctExplanation:
      'Known as the *map-territory* or *surveyability* paradox: a 1:1 circuit diagram of a trillion-parameter mind would be as incomprehensible as the original weights unless heavily abstracted—which reintroduces approximation/faithfulness trade-offs.',
    teachingTakeaway:
      'Map-territory limit: A complete 1:1 circuit map of a frontier model would itself be too huge for humans to survey.',
    distractorAnalysis: {
      1: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'Small circuits (IOI, induction heads) clearly exist.' },
      2: { trapName: 'Factual Error', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Nonsense', whyTempting: 'Joke.', refutation: 'Irrelevant.' },
    },
  },
  {
    id: 'mcq-11-167',
    number: 167,
    tier: 'Basic',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Logit Lens & Early Decoding',
    sourceAnchor: 'nostalgebraist, "interpreting GPT: the logit lens" (2020) & Belrose et al. (Tuned Lens 2023)',
    stem: 'What does the "Logit Lens" technique reveal when you multiply an LLM’s *intermediate* layer residual stream directly by the final unembedding matrix?',
    options: [
      'An incremental iterative refinement: early layers already predict rough grammatical/topic guesses that later layers progressively sharpen into the final next-token distribution',
      'An optical lens attached to a camera',
      'Only random static until the very last layer',
      'The exact training date of the dataset',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because the residual stream accumulates additive updates across layers in a shared basis, projecting intermediate states through the unembedding matrix lets us watch the model’s "working guess" evolve layer by layer.',
    teachingTakeaway:
      'Logit Lens: Residual stream states iteratively refine next-token predictions from rough guesses to sharp outputs.',
    distractorAnalysis: {
      1: { trapName: 'Optical Literalism', whyTempting: 'Word "lens."', refutation: 'Mathematical projection onto vocabulary logits.' },
      2: { trapName: 'Falsehood', whyTempting: 'Test.', refutation: 'Intermediate layers show coherent progressive predictions.' },
      3: { trapName: 'Unrelated', whyTempting: 'Wrong.', refutation: 'Doesn’t reveal timestamps.' },
    },
  },
  {
    id: 'mcq-11-168',
    number: 168,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Rudin’s "Stop Explaining Black Box Models"',
    sourceAnchor: 'Cynthia Rudin, "Stop Explaining Black Box Machine Learning Models for High Stakes Decisions", Nature Machine Intelligence (2019)',
    stem: 'Why does Cynthia Rudin argue against relying on post-hoc explainers (like LIME or SHAP) in high-stakes domains like criminal justice or medicine?',
    options: [
      'Post-hoc explainers are approximations that are often unfaithful to what the black box actually computes, creating an illusion of accountability—whereas we should instead build *inherently interpretable* models from the start',
      'LIME and SHAP are too computationally fast',
      'Black box models are illegal in every country',
      'Medicine never uses linear models',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rudin’s landmark paper contends that if a post-hoc explanation isn’t 100% faithful, it can’t be trusted; if it *is* 100% faithful, you could just use the interpretable surrogate model directly instead of the black box!',
    teachingTakeaway:
      'Rudin’s dilemma: If a post-hoc explainer is unfaithful, don’t trust it; if it’s 100% faithful, replace the black box with it.',
    distractorAnalysis: {
      1: { trapName: 'Irrelevant', whyTempting: 'Wrong.', refutation: 'Speed is not the objection.' },
      2: { trapName: 'Legal Falsehood', whyTempting: 'Exaggeration.', refutation: 'Black boxes are widely used.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Scoring systems (e.g., RiskSLIM) are widely used in medicine.' },
    },
  },
  {
    id: 'mcq-11-169',
    number: 169,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Developmental Interpretability (SLT)',
    sourceAnchor: 'Sumio Watanabe (2009) & Jesse Hoogland / Daniel Murfet (2024)',
    stem: 'What does *Developmental Interpretability* (grounded in Singular Learning Theory) study that static post-training SAE analysis misses?',
    options: [
      'The *training dynamics*—tracking how loss-landscape singularities (local learning coefficient) drive sudden phase transitions when circuits emerge during gradient descent',
      'How human infants learn to crawl',
      'Only inference latency on mobile phones',
      'How to write better system prompts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Developmental interpretability applies Watanabe’s Singular Learning Theory to watch *how* and *when* internal structures crystallize during training, linking statistical geometry to mechanistic phase transitions.',
    teachingTakeaway:
      'Developmental interpretability tracks *when* and *why* internal circuits crystallize during training dynamics.',
    distractorAnalysis: {
      1: { trapName: 'Human Dev Psych', whyTempting: 'Word "developmental."', refutation: 'Refers to *training* development of neural weights.' },
      2: { trapName: 'Deployment Irrelevance', whyTempting: 'Wrong.', refutation: 'Focuses on training geometry.' },
      3: { trapName: 'Prompting', whyTempting: 'Unrelated.', refutation: 'Weight-space theory.' },
    },
  },
  {
    id: 'mcq-11-170',
    number: 170,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Attribution Graphs & Multi-Step Reasoning Circuits',
    sourceAnchor: 'Jack Lindsey et al., "On the Biology of a Large Language Model" (Anthropic, March 2025)',
    stem: 'In Anthropic’s 2025 "Biology of a Large Language Model" attribution-graph studies, what surprising internal mechanism was found when Claude wrote rhyming poetry?',
    options: [
      'Rather than blindly picking one token at a time, the model *planned ahead* by activating candidate rhyme-endings ("rabbit" / "habit") *before* generating the start of the line and steering grammar toward that target',
      'The model looked up every poem verbatim from Wikipedia',
      'The model had no internal representations of rhymes',
      'Poetry generation bypassed all MLP layers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Using cross-layer transcoder attribution graphs, Lindsey et al. (2025) caught Claude activating future line-ending rhyme concepts *prior* to writing the line—providing causal mechanistic evidence of forward planning beyond myopic next-token improvisation.',
    teachingTakeaway:
      '2025 Attribution Graphs: Even next-token-trained LLMs internally *plan ahead* (e.g., pre-activating future rhyme targets).',
    distractorAnalysis: {
      1: { trapName: 'Memorization Caricature', whyTempting: 'Stochastic parrot trope.', refutation: 'Causal steering of the pre-activated rhyme feature changed the whole line composition.' },
      2: { trapName: 'Inverted Finding', whyTempting: 'Opposite.', refutation: 'Rhyme features were explicitly traced.' },
      3: { trapName: 'Architectural Error', whyTempting: 'False.', refutation: 'Transcoders specifically model MLP layers.' },
    },
  },
  {
    id: 'mcq-11-171',
    number: 171,
    tier: 'Basic',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'White-Box vs. Black-Box Interpretability',
    sourceAnchor: 'Stephen Casper et al., "Black-Box Access is Insufficient for Rigorous AI Audits" (FAccT 2024)',
    stem: 'Why do Casper et al. (2024) argue that *black-box* (API input-output) audits are insufficient for rigorous AI safety and interpretability?',
    options: [
      'Because without *white-box* access to weights, activations, and gradients, auditors cannot detect hidden deceptive circuits, dormant backdoors, or unfaithful internal representations that behave benignly on test prompts',
      'Because black-box APIs are always free',
      'Because white-box models require no electricity',
      'Because input-output testing cannot measure accuracy',
    ],
    correctIndex: 0,
    correctExplanation:
      'Black-box behavioral testing misses latent capabilities, trojans, and internal deception that don’t trigger on standard evals; white-box access enables mechanistic inspection and activation-level auditing.',
    teachingTakeaway:
      'Black-box evals only test surface behavior; white-box access is needed to inspect internal weights, circuits, and latent risks.',
    distractorAnalysis: {
      1: { trapName: 'Pricing Nonsense', whyTempting: 'Irrelevant.', refutation: 'False.' },
      2: { trapName: 'Physics Nonsense', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'Black-box evals *do* measure accuracy; they miss internal mechanisms.' },
    },
  },
  {
    id: 'mcq-11-172',
    number: 172,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Distributed Alignment Search (DAS)',
    sourceAnchor: 'Atticus Geiger et al., "Finding Alignments Between Interpretable Causal Variables and Distributed Neural Representations" (2024)',
    stem: 'What does Atticus Geiger’s *Causal Abstraction* / Distributed Alignment Search (DAS) test?',
    options: [
      'Whether a proposed high-level symbolic causal algorithm is *faithfully realized* in distributed (potentially rotated) neural subspaces via *interchange interventions*',
      'How fast gradient descent converges on MNIST',
      'Whether a chatbot passes the Turing Test',
      'How to align text columns in Markdown',
    ],
    correctIndex: 0,
    correctExplanation:
      'DAS generalizes causal scrubbing by searching for orthogonal rotations where high-level symbolic variables align causally with distributed neural activations under interchange interventions.',
    teachingTakeaway:
      'Causal Abstraction / DAS tests whether a clean high-level algorithm is causally isomorphic to distributed neural subspaces.',
    distractorAnalysis: {
      1: { trapName: 'MNIST Distractor', whyTempting: 'ML basics.', refutation: 'DAS is a causal interpretability framework.' },
      2: { trapName: 'Turing Swap', whyTempting: 'Suite 10.', refutation: 'Unrelated.' },
      3: { trapName: 'Formatting Pun', whyTempting: 'Word "alignment."', refutation: 'Joke.' },
    },
  },
  {
    id: 'mcq-11-173',
    number: 173,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Humphreys’s "Anthropocentric Epistemology" Critique',
    sourceAnchor: 'Paul Humphreys, Extending Ourselves (2004), Ch. 1',
    stem: 'What broader philosophical shift does Paul Humphreys call for in *Extending Ourselves* (2004) in response to essentially opaque computational instruments?',
    options: [
      'Abandoning *anthropocentric epistemology* (which insists human unaided minds must personally grasp every justification step) in favor of an *epistemology of computational instruments* validated by reliability, modularity, and cross-checks',
      'Banning all computers from science',
      'Returning exclusively to Cartesian introspection',
      'Declaring all neural networks infallible',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as telescopes extended human vision beyond biological optics, supercomputers extend human reasoning beyond biological working memory—requiring non-anthropocentric standards of instrument validation rather than demanding hand-checkable proofs.',
    teachingTakeaway:
      'Humphreys: Computational opacity forces a shift from human-centered proof-checking to instrument-validation epistemology.',
    distractorAnalysis: {
      1: { trapName: 'Luddite Opposite', whyTempting: 'Wrong.', refutation: 'Humphreys celebrates computational science.' },
      2: { trapName: 'Cartesian Return', whyTempting: 'Opposite.', refutation: 'Rejects unaided introspection.' },
      3: { trapName: 'Blind Trust', whyTempting: 'Wrong.', refutation: 'Demands rigorous validation, not blind faith.' },
    },
  },
  {
    id: 'mcq-11-174',
    number: 174,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Multi-Dimensional Linear Features (Circular Representations)',
    sourceAnchor: 'Joshua Engels et al., "Not All Language Model Features Are One-Dimensionally Linear" (ICLR 2025 / arXiv 2024)',
    stem: 'What concrete examples did Engels et al. (2024/2025) find inside LLMs that violate the strict *one-dimensional* Linear Representation Hypothesis?',
    options: [
      'Periodic/cyclical concepts like *days of the week* and *months of the year*, which are organized as *2D circular manifolds* rather than isolated 1D rays',
      'Binary yes/no sentiment',
      'Single ASCII characters',
      'Models have no geometric structure at all',
    ],
    correctIndex: 0,
    correctExplanation:
      'Engels et al. discovered irreducible multi-dimensional features—such as circular rings for days of the week and months—demonstrating that linear interpretability must generalize from 1D directions to low-dimensional linear *subspaces/manifolds*.',
    teachingTakeaway:
      'Days/months live on 2D circular rings in LLMs—proving features can be irreducible multi-dimensional subspaces, not just 1D rays.',
    distractorAnalysis: {
      1: { trapName: '1D Example', whyTempting: 'Binary concepts ARE 1D.', refutation: 'Cyclic concepts break 1D linearity.' },
      2: { trapName: 'Token Literalism', whyTempting: 'Wrong.', refutation: 'Not their finding.' },
      3: { trapName: 'Nihilism', whyTempting: 'Opposite.', refutation: 'Circular rings are *highly* structured geometry.' },
    },
  },
  {
    id: 'mcq-11-175',
    number: 175,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Sleeper Agents & Interpretability Detection',
    sourceAnchor: 'Evan Hubinger et al., "Sleeper Agents" (2024) & MacDiarmid et al. (2024)',
    stem: 'How did Anthropic’s 2024 follow-up work on "Sleeper Agents" test the safety promise of mechanistic interpretability?',
    options: [
      'Simple *linear defection probes* trained on residual stream activations detected hidden backdoor/deceptive triggers with high accuracy even when standard behavioral safety training (RLHF) failed to remove the backdoor',
      'Behavioral RLHF completely eliminated all sleeper agents effortlessly',
      'Linear probes failed 100% of the time',
      'Sleeper agents only exist in physical robots',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hubinger et al. (2024) showed RLHF can hide backdoors rather than remove them; MacDiarmid et al. (2024) then showed simple linear probes on internal activations can catch the latent deceptive state before behavioral triggers fire.',
    teachingTakeaway:
      'Linear probes can detect latent deceptive states that survive behavioral RLHF—a flagship safety use-case for white-box mech interp.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Hubinger Result', whyTempting: 'Tests careful reading.', refutation: 'RLHF actually made larger models *better* at hiding sleeper triggers!' },
      2: { trapName: 'Inverted Probe Result', whyTempting: 'Opposite.', refutation: 'Probes achieved >99% AUROC on the sleeper trigger.' },
      3: { trapName: 'Robotics Distractor', whyTempting: 'Wrong.', refutation: 'Tested in text LLMs.' },
    },
  },
  {
    id: 'mcq-11-176',
    number: 176,
    tier: 'Expert',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Epistemic Limits of "Circuit Faithfulness"',
    sourceAnchor: 'Arthur Conmy et al. (ACDC 2023) & Nikhil Prakash et al. (2024)',
    stem: 'Why can a discovered "minimal circuit" (like the 26-head IOI circuit in GPT-2 Small) achieve 90% of the full model’s metric yet still fail strict causal completeness?',
    options: [
      'Because neural computations often involve *distributed background redundancy* and small-magnitude pathways ("dark matter" / Hydra backups) that collectively contribute non-negligibly when inputs shift out of distribution',
      'Because GPT-2 Small has no attention heads',
      'Because circuits only run on Tuesdays',
      'Because 90% is mathematically larger than 100%',
    ],
    correctIndex: 0,
    correctExplanation:
      'Circuit discovery trades completeness for human comprehensibility by pruning weak edges; under distribution shift or different baselines, pruned edges and Hydra backups can alter behavior significantly.',
    teachingTakeaway:
      'Minimal circuits simplify for human comprehension by pruning weak edges—creating a trade-off between *simplicity* and *full causal faithfulness*.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'GPT-2 Small has 144 attention heads.' },
      2: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'Nonsense.' },
      3: { trapName: 'Math Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-177',
    number: 177,
    tier: 'Basic',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Why Does Superposition Happen?',
    sourceAnchor: 'Nelson Elhage et al. (2022)',
    stem: 'In plain terms, why does a neural network pack concepts in *superposition* instead of dedicating one clean neuron to each concept?',
    options: [
      'Because the real world has vastly more useful concepts/features than the network has dimensions/neurons—and packing sparse features as overlapping directions lets the model represent far more concepts and achieve lower loss',
      'Because programmers forgot to initialize the weights',
      'To deliberately confuse human interpretability researchers',
      'Because GPUs cannot allocate more than 10 neurons',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gradient descent optimizes loss, not human legibility. Because natural language features are *sparse* and outnumber residual stream dimensions, superposition is an information-theoretically optimal compression strategy.',
    teachingTakeaway:
      'Superposition is optimal loss-minimization compression: more sparse features than dimensions → overlapping directions.',
    distractorAnalysis: {
      1: { trapName: 'Bug Myth', whyTempting: 'Wrong.', refutation: 'It’s an emergent mathematical optimum.' },
      2: { trapName: 'Adversarial Anthropomorphism', whyTempting: 'Funny.', refutation: 'Models don’t hide concepts out of malice.' },
      3: { trapName: 'Hardware Nonsense', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-178',
    number: 178,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Mean Ablation vs. Zero Ablation',
    sourceAnchor: 'Lawrence Chan et al., "Causal Scrubbing" (2022) & Neel Nanda',
    stem: 'Why do mechanistic interpretability researchers generally prefer *mean ablation* or *resampling ablation* over naive *zero ablation*?',
    options: [
      'Setting an activation to literal 0 pushes the network *off its natural activation manifold* (since 0 may be an extreme out-of-distribution value), whereas resampling/mean ablation replaces it with a plausible in-distribution activation',
      'Zero is not a valid floating-point number in PyTorch',
      'Zero ablation takes 100 times longer to compute',
      'Mean ablation proves the model has free will',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as biological lesions can cause unnatural trauma artifacts, setting neural activations to 0 can break downstream LayerNorms or push inputs into unvisited regions—confounding genuine causal role with distribution-shift breakage.',
    teachingTakeaway:
      'Zero ablation pushes models off-manifold; resampling/mean ablation keeps interventions inside the model’s natural distribution.',
    distractorAnalysis: {
      1: { trapName: 'Tech Falsehood', whyTempting: 'Silly.', refutation: '0.0 is obviously valid.' },
      2: { trapName: 'Speed Error', whyTempting: 'False.', refutation: 'Zeroing is actually slightly faster.' },
      3: { trapName: 'Free Will Leap', whyTempting: 'Unrelated.', refutation: 'Nonsense.' },
    },
  },
  {
    id: 'mcq-11-179',
    number: 179,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Right to Explanation (GDPR Article 22) vs. Mech Interp',
    sourceAnchor: 'Sandra Wachter, Brent Mittelstadt & Luciano Floridi (2017) & Selbst / Powles (2017)',
    stem: 'How does the legal-philosophical debate over the EU GDPR "Right to Explanation" intersect with mechanistic interpretability?',
    options: [
      'A citizen denied a loan wants *actionable counterfactual reasons* ("what would I need to change?"), whereas low-level SAE circuits or billion-edge weights satisfy *scientific/engineering* curiosity without automatically providing normatively meaningful human justifications',
      'GDPR Article 22 requires every citizen to inspect raw CUDA kernels',
      'Mechanistic interpretability is banned by the GDPR',
      'Counterfactual explanations never require understanding the model',
    ],
    correctIndex: 0,
    correctExplanation:
      'Wachter et al. emphasize *contrastive, actionable counterfactuals* for affected subjects; Creel and Lipton note that internal circuit diagrams don’t automatically translate into legible normative justifications for laypeople.',
    teachingTakeaway:
      'Internal circuit transparency (for engineers/auditors) ≠ actionable normative justification (for affected citizens).',
    distractorAnalysis: {
      1: { trapName: 'Absurd Literalism', whyTempting: 'Silly.', refutation: 'CUDA kernels explain nothing to a loan applicant.' },
      2: { trapName: 'Legal Falsehood', whyTempting: 'Wrong.', refutation: 'GDPR encourages transparency.' },
      3: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'Reliable counterfactuals require faithful access to model behavior.' },
    },
  },
  {
    id: 'mcq-11-180',
    number: 180,
    tier: 'Expert',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Sullivan’s Link Uncertainty Applied to Truth Geometry',
    sourceAnchor: 'Emily Sullivan (2022) & Samuel Marks / Max Tegmark (2024)',
    stem: 'Suppose Marks & Tegmark (2024) find a crisp linear "truth direction" inside Llama-3 that separates "The Eiffel Tower is in Paris" from "The Eiffel Tower is in Rome." What *link uncertainty* warning would Emily Sullivan raise?',
    options: [
      'We must test whether that linear direction tracks *objective real-world truth* vs. merely *human consensus/training-corpus frequency*—because on controversial or false-consensus claims, the probe will track "what the model believes/heard," not metaphysical truth',
      'Linear probes cannot separate true and false sentences in Paris',
      'Llama-3 has no linear layers',
      'Truth is irrelevant to science',
    ],
    correctIndex: 0,
    correctExplanation:
      'A "truth probe" internal to an LLM only measures *the model’s internal truth-representation* (or corpus consensus). Assuming it tracks *external reality* without checking link uncertainty risks mistaking well-calibrated model belief for objective fact.',
    teachingTakeaway:
      'Sullivan’s warning: An internal "truth direction" tracks *model belief/corpus consensus*—only external validation bridges link uncertainty to reality.',
    distractorAnalysis: {
      1: { trapName: 'Empirical Falsehood', whyTempting: 'Wrong.', refutation: 'Marks & Tegmark showed it *does* separate such sentences.' },
      2: { trapName: 'Factual Error', whyTempting: 'Silly.', refutation: 'Transformers are built of linear layers.' },
      3: { trapName: 'Nihilism', whyTempting: 'Absurd.', refutation: 'Not Sullivan’s view.' },
    },
  },
  {
    id: 'mcq-11-181',
    number: 181,
    tier: 'Basic',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Induction Heads & In-Context Learning',
    sourceAnchor: 'Chris Olsson et al., "In-context Learning and Induction Heads" (Transformer Circuits 2022)',
    stem: 'What simple two-step pattern-completion algorithm does an "induction head" implement across two attention layers?',
    options: [
      'Memorize every training document verbatim',
      '[A][B] ... [A] → predict [B]: Layer 1’s previous-token head copies [A] into [B]’s residual stream, and Layer 2’s induction head attends back to [B] to copy it forward',
      'Delete all previous tokens in the prompt',
      'Randomly permute attention weights',
    ],
    correctIndex: 1,
    correctExplanation:
      'Olsson et al. showed that induction heads implement `[A][B]...[A] → [B]` by composing a previous-token head (K-composition) with a match-and-copy head, driving the sharp phase transition in in-context learning.',
    teachingTakeaway:
      'Induction head = 2-layer K-composition circuit implementing `[A][B]...[A] → [B]` for in-context pattern completion.',
    distractorAnalysis: {
      0: { trapName: 'Memorization Trap', whyTempting: 'Common.', refutation: 'Induction heads work on completely random novel token sequences!' },
      2: { trapName: 'Absurdity', whyTempting: 'Wrong.', refutation: 'It copies forward.' },
      3: { trapName: 'Randomness', whyTempting: 'Silly.', refutation: 'Deterministic learned circuit.' },
    },
  },
  {
    id: 'mcq-11-182',
    number: 182,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Q-Composition, K-Composition, V-Composition',
    sourceAnchor: 'Nelson Elhage et al., "A Mathematical Framework for Transformer Circuits" (2021)',
    stem: 'In Elhage et al.’s Mathematical Framework for Transformer Circuits, what are the three ways a later attention head can compose with an earlier head?',
    options: [
      'Input, Hidden, and Output composition',
      'LayerNorm, Softmax, and Dropout composition',
      'Q-composition (reading earlier output into Queries), K-composition (into Keys), and V-composition (into Values)',
      'Syntax, Semantics, and Pragmatics composition',
    ],
    correctIndex: 2,
    correctExplanation:
      'Every attention head reads from the residual stream through three matrices (WQ, WK, WV). Hence an earlier head writing to the residual stream can influence a later head’s Queries, Keys, or Values.',
    teachingTakeaway:
      'Three attention composition channels: Q-composition, K-composition, and V-composition via the residual stream.',
    distractorAnalysis: {
      0: { trapName: 'MLP Terms', whyTempting: 'Generic.', refutation: 'Not the attention circuit framework.' },
      1: { trapName: 'Layer Ops', whyTempting: 'Transformer ops.', refutation: 'Not the three composition pathways.' },
      3: { trapName: 'Morris Triad', whyTempting: 'Suite 10.', refutation: 'Unrelated.' },
    },
  },
  {
    id: 'mcq-11-183',
    number: 183,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Copy Suppression & Self-Regulation',
    sourceAnchor: 'Callum McDougall et al., "Copy Suppression: Comprehensively Understanding an Attention Head" (2023)',
    stem: 'What surprising counter-intuitive function did McDougall et al. (2023) uncover in late-layer "copy-suppression" heads?',
    options: [
      'They amplify duplicate tokens endlessly',
      'They turn off gradient descent',
      'They delete the system prompt',
      'When the residual stream already over-predicts a token that appeared earlier in context, the head attends to that token and writes *negative* logits to calibrate/suppress naive copying',
    ],
    correctIndex: 3,
    correctExplanation:
      'Copy-suppression heads act as calibrated error-correctors: if earlier induction heads pushed a copied token too hard, late heads damp it down—explaining why ablating them actually *hurts* calibration.',
    teachingTakeaway:
      'Transformers don’t just build predictions additively; late heads actively *suppress* over-confident earlier copies.',
    distractorAnalysis: {
      0: { trapName: 'Opposite Action', whyTempting: 'Induction heads copy.', refutation: 'Copy-suppression heads do the reverse.' },
      1: { trapName: 'Training Confusion', whyTempting: 'Wrong.', refutation: 'Inference-time forward pass.' },
      2: { trapName: 'Prompt Error', whyTempting: 'False.', refutation: 'Not deleting prompts.' },
    },
  },
  {
    id: 'mcq-11-184',
    number: 184,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Poldrack’s Reverse Inference Warning in Mech Interp',
    sourceAnchor: 'Russell Poldrack (2006, Suite 07) applied to SAE Interpretability',
    stem: 'How does neuroscientist Russell Poldrack’s "reverse inference" warning apply when a researcher labels Neuron #412 "the Deception Neuron" just because it fired on 10 deception prompts?',
    options: [
      'Even if Deception → Neuron #412 fires, inferring Neuron #412 fires → Deception ignores the *base rate* of all other contexts where Neuron #412 also fires (polysemanticity / low specificity)',
      'Neurons in LLMs never fire twice',
      'Deception is impossible to represent in float16',
      'Poldrack proved fMRI works on GPUs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as "amygdala activated → fear" fails in neuroimaging when the amygdala also activates for reward and novelty, "feature fired on deception → feature means deception" fails without checking precision/recall across diverse corpora.',
    teachingTakeaway:
      'Neuroimaging’s reverse-inference fallacy hits mech interp too: high activation on X ≠ exclusive specificity for X.',
    distractorAnalysis: {
      1: { trapName: 'Falsehood', whyTempting: 'Silly.', refutation: 'Neurons fire repeatedly.' },
      2: { trapName: 'Precision Joke', whyTempting: 'Wrong.', refutation: 'Float16 represents any vector.' },
      3: { trapName: 'Absurdity', whyTempting: 'Nonsense.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-185',
    number: 185,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Refusal as a Single Linear Direction',
    sourceAnchor: 'Andy Arditi et al., "Refusal in Language Models Is Mediated by a Single Direction" (NeurIPS 2024)',
    stem: 'What striking geometric finding did Arditi et al. (2024) report regarding safety refusal in open-weight chat LLMs?',
    options: [
      'Refusal is mediated by a single 1D direction in activation space: *ablating* that direction removes refusal on harmful prompts, while *adding* it induces refusal on harmless prompts',
      'Refusal requires 10,000 separate layers',
      'Refusal cannot be linearly represented',
      'Refusal only exists in tokenizers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Arditi et al. demonstrated that across diverse open-weight models, a single difference-in-means direction controls refusal behavior—illustrating both the power of linear representation engineering and the fragility of surface safety tuning.',
    teachingTakeaway:
      'Arditi et al. (2024): A single linear direction mediates safety refusal—powerful for mech interp, sobering for brittle weight-safety.',
    distractorAnalysis: {
      1: { trapName: 'Complexity Overclaim', whyTempting: 'Seems intuitive.', refutation: 'Actually a single 1D direction sufficed.' },
      2: { trapName: 'Inverted Result', whyTempting: 'Opposite.', refutation: 'It is a flagship confirmation of LRH for behavioral traits.' },
      3: { trapName: 'Tokenizer Error', whyTempting: 'Wrong.', refutation: 'Lives in mid-layer residual streams.' },
    },
  },
  {
    id: 'mcq-11-186',
    number: 186,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Knowledge Editing (ROME / MEMIT) & Ripple Effects',
    sourceAnchor: 'Kevin Meng et al. (2022/2023) & Cohen et al. ("Evaluating the Ripple Effects of Knowledge Editing", TACL 2024)',
    stem: 'Why do knowledge-editing critiques (like Cohen et al. 2024) warn against assuming ROME/MEMIT cleanly edits a "localized fact" in an MLP?',
    options: [
      'Because editing "Eiffel Tower → Rome" often fails to update *logical entailments* ("What country is the Eiffel Tower in?") or corrupts unrelated neighboring facts ("ripple effects"), showing factual knowledge isn’t stored like a neat SQL row',
      'Because ROME deletes the entire vocabulary',
      'Because MLPs cannot store facts',
      'Because Eiffel Tower is in Rome',
    ],
    correctIndex: 0,
    correctExplanation:
      'While ROME can surgically flip a single prompt’s completion, Cohen et al. (2024) showed multi-hop logical consequences frequently break—exposing that localized rank-one edits don’t equal coherent belief revision.',
    teachingTakeaway:
      'Localized weight editing (ROME) ≠ coherent belief updating: ripple-effect failures show facts aren’t neat database rows.',
    distractorAnalysis: {
      1: { trapName: 'Exaggeration', whyTempting: 'Wrong.', refutation: 'Vocabulary stays intact.' },
      2: { trapName: 'Factual Error', whyTempting: 'Wrong.', refutation: 'MLPs clearly act as key-value memories.' },
      3: { trapName: 'Geography Error', whyTempting: 'Joke.', refutation: 'Paris!' },
    },
  },
  {
    id: 'mcq-11-187',
    number: 187,
    tier: 'Expert',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Epistemic Opacity vs. Scientific Explanation (Bechtel / Craver)',
    sourceAnchor: 'William Bechtel & Carl Craver (Neurophilosophy) vs. Mech Interp',
    stem: 'When comparing mechanistic interpretability to Carl Craver’s *mosaic unity* of neuroscience, what crucial element does neurobiology have that LLM circuit discovery still lacks?',
    options: [
      'Independent multi-level experimental constraints (evolutionary history, lesion pathology, molecular pharmacology, behavior) that anchor *natural kinds*, whereas LLM researchers invent functional decompositions inside an artificial optimization artifact with no evolutionary teleology',
      'Neurons are made of silicon',
      'LLMs have more evolutionary fossils than mammals',
      'Neuroscience never uses causal interventions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Biological mechanisms are constrained by evolutionary selection, anatomy, and cross-species homology. In contrast, an LLM’s SGD-discovered circuits lack evolutionary teleology, making "which decomposition is real" far more underdetermined.',
    teachingTakeaway:
      'Brains have evolutionary/anatomical constraints anchoring natural kinds; SGD weights lack evolutionary teleology.',
    distractorAnalysis: {
      1: { trapName: 'Substrate Error', whyTempting: 'Backwards.', refutation: 'Brains are carbon.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'LLMs have no fossils.' },
      3: { trapName: 'Inverted Fact', whyTempting: 'Opposite.', refutation: 'Optogenetics/TMS are core causal tools.' },
    },
  },
  {
    id: 'mcq-11-188',
    number: 188,
    tier: 'Basic',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'What Is "Dictionary Learning" in SAEs?',
    sourceAnchor: 'Trenton Bricken et al. (2023)',
    stem: 'Why is training a Sparse Autoencoder on LLM activations called "dictionary learning"?',
    options: [
      'It learns a large "dictionary" of unit-norm feature vectors (atoms) such that any dense model activation can be reconstructed as a *sparse linear combination* of just a few dictionary atoms',
      'It scrapes Merriam-Webster’s website',
      'It translates English into French',
      'It sorts tokens alphabetically',
    ],
    correctIndex: 0,
    correctExplanation:
      'In signal processing (Olshausen & Field 1996, adapted to LLMs in 2023), dictionary learning decomposes dense signals into sparse linear sums of interpretable basis atoms.',
    teachingTakeaway:
      'Dictionary learning = sparse linear combinations of overcomplete basis vectors ("atoms") reconstructing dense activations.',
    distractorAnalysis: {
      1: { trapName: 'Literal Dictionary', whyTempting: 'Word "dictionary."', refutation: 'Mathematical sparse coding term.' },
      2: { trapName: 'Translation Error', whyTempting: 'Unrelated.', refutation: 'False.' },
      3: { trapName: 'Alphabetical', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-189',
    number: 189,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Dead Latents & Ghost Gradients in SAEs',
    sourceAnchor: 'Trenton Bricken et al. (2023) & Leo Gao et al. ("Scaling and Evaluating Sparse Autoencoders", 2024)',
    stem: 'What are "dead latents" in Sparse Autoencoder training, and how did TopK SAEs (Gao et al. 2024) address them?',
    options: [
      'Dictionary features that stop firing on *any* input early in training (wasting capacity), which TopK SAEs largely eliminate by directly enforcing exact k-sparse selection without harsh L1 shrinkage penalties',
      'Neurons that physically burn out on the GPU',
      'Deleted training documents',
      'Prompts that violate safety filters',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under L1 penalties, many ReLU SAE latents die (0% firing) and receive zero gradients. TopK SAEs pick the top-k strongest activations directly, improving reconstruction-sparsity Pareto frontiers and drastically reducing dead latents.',
    teachingTakeaway:
      'Dead latents = unused SAE features; TopK / JumpReLU architectures prevent L1 shrinkage artifacts and keep dictionaries alive.',
    distractorAnalysis: {
      1: { trapName: 'Hardware Failure', whyTempting: 'Word "dead."', refutation: 'Mathematical optimization artifact.' },
      2: { trapName: 'Data Filtering', whyTempting: 'Wrong.', refutation: 'Refers to SAE hidden units.' },
      3: { trapName: 'Safety Confusion', whyTempting: 'Wrong.', refutation: 'Unrelated.' },
    },
  },
  {
    id: 'mcq-11-190',
    number: 190,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Park et al.’s Linear Representation Hypothesis Formalization',
    sourceAnchor: 'Kiho Park, Yo Joong Choe & Victor Veitch, "The Linear Representation Hypothesis and the Geometry of Large Language Models" (ICML 2024)',
    stem: 'What geometric subtlety did Park, Choe, and Veitch (2024) clarify about *how* linear concepts live in LLM unembedding vs. activation space?',
    options: [
      'They proved an *inner-product (causal) geometry* where causally separable binary concepts correspond to orthogonal directions under a learned *causal inner product*, explaining why Euclidean cosine similarity alone can be misleading',
      'They proved LLMs have zero linear structure',
      'They showed every word has the exact same vector',
      'They banned inner products from linear algebra',
    ],
    correctIndex: 0,
    correctExplanation:
      'Park et al. formalized LRH rigorously: standard Euclidean dot products don’t automatically match causal separability unless transformed into the *causal inner product* induced by the unembedding covariance.',
    teachingTakeaway:
      'Park et al. (2024): LRH holds cleanly under a *causal inner product* rather than naive raw Euclidean cosine.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Result', whyTempting: 'Opposite.', refutation: 'They formalized and validated LRH.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Joke', whyTempting: 'Nonsense.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-191',
    number: 191,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'LIME & SHAP vs. Mechanistic Circuits',
    sourceAnchor: 'Marco Tulio Ribeiro et al. (LIME 2016) & Scott Lundberg / Su-In Lee (SHAP 2017)',
    stem: 'What is the fundamental epistemic difference between Shapley/LIME feature-attribution methods and mechanistic interpretability?',
    options: [
      'LIME/SHAP are *input-feature attributions* ("which input words moved the output probability?"), whereas mechanistic interpretability opens the *internal computation graph* to explain *how* hidden features and circuits transformed those inputs',
      'LIME/SHAP require full white-box weight access',
      'Mechanistic interpretability only works on tabular spreadsheets',
      'SHAP values are always faster than forward passes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Input saliency/SHAP tells you *which input tokens mattered* (black-box sensitivity), leaving the internal reasoning completely opaque. Mechanistic interpretability inspects *internal representations and algorithms*.',
    teachingTakeaway:
      'LIME/SHAP = black-box *input* attribution ("which word?"); Mech Interp = white-box *internal mechanism* ("how computed?").',
    distractorAnalysis: {
      1: { trapName: 'Access Error', whyTempting: 'Wrong.', refutation: 'LIME and KernelSHAP are black-box perturbation methods.' },
      2: { trapName: 'Domain Error', whyTempting: 'Backwards.', refutation: 'SHAP is classic for tabular data; mech interp targets deep nets/LLMs.' },
      3: { trapName: 'Complexity Error', whyTempting: 'False.', refutation: 'Exact Shapley values are exponential in features.' },
    },
  },
  {
    id: 'mcq-11-192',
    number: 192,
    tier: 'Expert',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Representational Engineering (RepE) vs. Bottom-Up Mech Interp',
    sourceAnchor: 'Andy Zou et al., "Representation Engineering: A Top-Down Approach to AI Transparency" (2023)',
    stem: 'How does Zou et al.’s *Representation Engineering* (RepE) differ methodologically from bottom-up circuit analysis (Olah/Nanda)?',
    options: [
      'Instead of reverse-engineering every low-level attention head from the bottom up, RepE takes a *top-down cognitive-neuroscience approach*—eliciting population-level "reading vectors" for high-level concepts (honesty, power-seeking, emotion) to monitor and control behavior',
      'RepE only studies single neurons in layer 0',
      'RepE rejects all linear representations',
      'RepE requires retraining the model from scratch',
    ],
    correctIndex: 0,
    correctExplanation:
      'RepE borrows from cognitive neuroscience’s population-level decoding: skip bottom-up synapse/head micro-circuits when you need rapid top-down monitoring/control of safety-relevant high-level concepts.',
    teachingTakeaway:
      'Bottom-up mech interp = micro-circuits (heads/MLPs); RepE = top-down population-level concept reading & steering.',
    distractorAnalysis: {
      1: { trapName: 'Micro-Focus Error', whyTempting: 'Opposite.', refutation: 'RepE is explicitly top-down/population-level.' },
      2: { trapName: 'Inverted Premise', whyTempting: 'Wrong.', refutation: 'RepE relies heavily on linear contrast vectors.' },
      3: { trapName: 'Training Error', whyTempting: 'False.', refutation: 'RepE extracts vectors from frozen models.' },
    },
  },
  {
    id: 'mcq-11-193',
    number: 193,
    tier: 'Basic',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Why Are "Residual Streams" Called Streams?',
    sourceAnchor: 'Nelson Elhage et al. (2021)',
    stem: 'In a Transformer, why is the main highway passing from embedding to unembedding called the "residual stream"?',
    options: [
      'Because each attention head and MLP layer *reads from* and *adds its output back into* the running vector sum (`x + Layer(x)`), acting like a shared communication bus across layers',
      'Because it is leftover trash data discarded after training',
      'Because it streams video from the internet',
      'Because it only connects to layer 1',
    ],
    correctIndex: 0,
    correctExplanation:
      'Thanks to ResNet skip connections (`x_{l+1} = x_l + f_l(x_l)`), every layer reads from and writes additively to one shared high-dimensional communication channel—the residual stream.',
    teachingTakeaway:
      'Residual stream = shared additive communication bus where all attention heads and MLPs read and write.',
    distractorAnalysis: {
      1: { trapName: 'Literal "Residual"', whyTempting: 'Everyday word "leftover."', refutation: 'Named after ResNet residual connections.' },
      2: { trapName: 'Tech Literalism', whyTempting: 'Word "stream."', refutation: 'Vector-space bus.' },
      3: { trapName: 'Topology Error', whyTempting: 'Wrong.', refutation: 'Runs through every layer.' },
    },
  },
  {
    id: 'mcq-11-194',
    number: 194,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Jenna Burrell’s Three Forms of Opacity',
    sourceAnchor: 'Jenna Burrell, "How the Machine ‘Thinks’: Understanding Opacity in Machine Learning Algorithms", Big Data & Society (2016)',
    stem: 'Which three distinct sources of algorithmic opacity did sociologist Jenna Burrell (2016) distinguish?',
    options: [
      '(1) Intentional corporate/state secrecy, (2) Technical illiteracy (inability to read code), and (3) Intrinsic structural mismatch between high-dimensional mathematical optimization and human-scale semantic reasoning',
      'Hardware, Software, and Wetware',
      'Syntax, Semantics, and Pragmatics',
      'Training, Validation, and Test opacity',
    ],
    correctIndex: 0,
    correctExplanation:
      'Burrell’s third form—intrinsic mismatch between massive-scale ML geometry and human cognition—directly parallels Paul Humphreys’s *essential epistemic opacity*, explaining why open-sourcing weights alone never makes an LLM transparent.',
    teachingTakeaway:
      'Burrell’s 3 opacities: Secrecy (legal) + Illiteracy (skill) + Scale-mismatch (intrinsic epistemic opacity).',
    distractorAnalysis: {
      1: { trapName: 'Computing Stack', whyTempting: 'Generic.', refutation: 'Not Burrell.’s triad.' },
      2: { trapName: 'Morris Triad', whyTempting: 'Suite 10.', refutation: 'Not Burrell.' },
      3: { trapName: 'ML Splits', whyTempting: 'Data splits.', refutation: 'Unrelated.' },
    },
  },
  {
    id: 'mcq-11-195',
    number: 195,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Superposition vs. Distributed Representation',
    sourceAnchor: 'Elhage et al. (2022) & Hinton et al. (1986)',
    stem: 'What is the difference between a plain *distributed representation* and *superposition*?',
    options: [
      'A distributed representation simply encodes one concept across multiple neurons (e.g., rotated basis), whereas *superposition* specifically packs *more* features (M) than there are dimensions (N) via near-orthogonality',
      'They are 100% identical',
      'Superposition only occurs in quantum computers',
      'Distributed representations use only 1 neuron per concept',
    ],
    correctIndex: 0,
    correctExplanation:
      'You can have N orthogonal distributed features in N dimensions with zero interference. Superposition is the *overcomplete* regime (M > N) where features must overlap slightly and rely on sparsity.',
    teachingTakeaway:
      'Distributed (M ≤ N) = rotated/spread across neurons; Superposition (M > N) = overcomplete packing with sparsity.',
    distractorAnalysis: {
      1: { trapName: 'Conflation', whyTempting: 'Easy to confuse.', refutation: 'Elhage et al. explicitly distinguish M ≤ N rotation from M > N superposition.' },
      2: { trapName: 'Quantum Physics Pun', whyTempting: 'Word "superposition."', refutation: 'Classical high-dimensional geometry, not quantum mechanics.' },
      3: { trapName: 'Localist Trap', whyTempting: 'Opposite.', refutation: '1 neuron = localist, not distributed.' },
    },
  },
  {
    id: 'mcq-11-196',
    number: 196,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Miller’s "Explanation in Artificial Intelligence: Insights from the Social Sciences"',
    sourceAnchor: 'Tim Miller, Artificial Intelligence 267 (2019)',
    stem: 'According to Tim Miller’s landmark 2019 synthesis of philosophy/psychology for XAI, what three properties characterize *human* explanations?',
    options: [
      'Explanations are *contrastive* ("why P rather than Q?"), *selective* (picking 1–2 salient causes rather than the whole causal chain), and *social* (tailored to the explainer-explainee conversation)',
      'Explanations must list all 100 billion weights',
      'Explanations are never contrastive',
      'Explanations are purely mathematical proofs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Miller (2019) explained why dumping raw feature weights or complete circuit graphs fails humans: real human explanation is *contrastive*, *selective*, and *social*.',
    teachingTakeaway:
      'Miller (2019): Good explanations are Contrastive ("why X not Y?"), Selective (not exhaustive), and Social.',
    distractorAnalysis: {
      1: { trapName: 'Exhaustive Dump Error', whyTempting: 'Engineers love completeness.', refutation: 'Exhaustive dumps overwhelm human cognition.' },
      2: { trapName: 'Inverted Finding', whyTempting: 'Opposite.', refutation: 'Contrastiveness is Miller’s #1 insight.' },
      3: { trapName: 'Formalist Narrowing', whyTempting: 'Wrong.', refutation: 'Everyday & scientific explanations are pragmatic.' },
    },
  },
  {
    id: 'mcq-11-197',
    number: 197,
    tier: 'Expert',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Causal Scrubbing vs. Ablation Hacking',
    sourceAnchor: 'Lawrence Chan et al., "Causal Scrubbing: A Method for Rigorously Testing Mechanistic Hypotheses" (2022)',
    stem: 'How does *Causal Scrubbing* guard against "confirmation bias" when a researcher claims they found a circuit for task T?',
    options: [
      'It systematically *resamples every activation* across inputs that share the same hypothesized high-level intermediate value (testing invariance, not just single-edge drops), falsifying hypotheses that fail to preserve behavior under arbitrary equivalence-class swaps',
      'It only tests the single prompt the researcher wrote',
      'It hides negative results',
      'It requires no high-level hypothesis at all',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ad-hoc ablations can cherry-pick clean drops; Causal Scrubbing tests *all* implied equivalences and independencies of a proposed computational graph simultaneously via maximal resampling.',
    teachingTakeaway:
      'Causal Scrubbing stress-tests the *entire* proposed circuit via equivalence-class resampling to prevent cherry-picked interpretations.',
    distractorAnalysis: {
      1: { trapName: 'Cherry-Picking', whyTempting: 'Bad practice.', refutation: 'Causal scrubbing prevents this.' },
      2: { trapName: 'Bad Science Joke', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Unsupervised Confusion', whyTempting: 'Wrong.', refutation: 'It tests an explicit high-level causal graph hypothesis.' },
    },
  },
  {
    id: 'mcq-11-198',
    number: 198,
    tier: 'Basic',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'What Is "Attention Head" Specialization?',
    sourceAnchor: 'Chris Olah et al. (2020) & Kevin Wang et al. (2023)',
    stem: 'In Wang et al.’s (2023) Indirect Object Identification (IOI) circuit in GPT-2 Small, what did different classes of attention heads do?',
    options: [
      'Distinct head classes played specialized algorithmic roles: *Duplicate Token Heads*, *S-Inhibition Heads*, and *Name Mover Heads* composed sequentially to route the indirect object name to the output',
      'Every attention head computed the exact same average',
      'Attention heads were completely inactive',
      'Only Layer 0 did all the work',
    ],
    correctIndex: 0,
    correctExplanation:
      'IOI was a watershed proof-of-concept showing real pre-trained LLMs spontaneously self-organize into modular algorithmic sub-circuits of specialized attention heads.',
    teachingTakeaway:
      'IOI circuit: Name Mover + S-Inhibition + Duplicate Token heads compose an identifiable multi-layer algorithm.',
    distractorAnalysis: {
      1: { trapName: 'Uniformity Myth', whyTempting: 'Simple.', refutation: 'Heads differentiate sharply.' },
      2: { trapName: 'Factual Falsehood', whyTempting: 'Wrong.', refutation: 'Heads are crucial.' },
      3: { trapName: 'Single-Layer Myth', whyTempting: 'False.', refutation: 'IOI spans layers 7–11.' },
    },
  },
  {
    id: 'mcq-11-199',
    number: 199,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Dark Matter in Sparse Autoencoders',
    sourceAnchor: 'Joshua Engels et al., "Decomposing The Dark Matter of Sparse Autoencoders" (2024)',
    stem: 'What is the "dark matter" problem in SAE mechanistic interpretability?',
    options: [
      'Even after training large SAEs, a stubborn fraction of activation variance (reconstruction error) remains unexplained—containing both random noise AND genuine, structured low-magnitude or non-linearly encoded model computation',
      'Undetected astronomical mass in GPU data centers',
      'Deleted weights from pre-training',
      'Prompts written in dark mode',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because SAEs are lossy approximations, whatever sits in the reconstruction error ("dark matter") can still causally steer downstream layers—meaning an SAE dashboard can miss crucial causal pathways.',
    teachingTakeaway:
      'SAE dark matter = unexplained reconstruction error that may still contain real causal computation.',
    distractorAnalysis: {
      1: { trapName: 'Astrophysics Literalism', whyTempting: 'Borrowed physics metaphor.', refutation: 'Means unexplained activation error.' },
      2: { trapName: 'Training Myth', whyTempting: 'Wrong.', refutation: 'Refers to inference-time reconstruction residual.' },
      3: { trapName: 'UI Joke', whyTempting: 'Silly.', refutation: 'Nonsense.' },
    },
  },
  {
    id: 'mcq-11-200',
    number: 200,
    tier: 'Expert',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Synthesis: Epistemology of White-Box AI',
    sourceAnchor: 'Suite 11 Subfield 2 Synthesis (Humphreys 2009; Sullivan 2022; Creel 2020; Sharkey et al. 2025)',
    stem: 'If an AI lab achieves clean SAE feature steering and attribution graphs on a frontier LLM, which philosophical barrier *still* remains unresolved unless paired with external empirical validation?',
    options: [
      'Emily Sullivan’s *link uncertainty* (whether internal features track real-world causal laws vs. corpus artifacts) and *Humphreysian scale/surveyability limits* across millions of interacting features',
      'Whether Python is Turing-complete',
      'Whether GPUs use electricity',
      'Whether matrices can be multiplied',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even perfect internal structural transparency (Creel) leaves open whether those internal representations faithfully track external reality (Sullivan’s link uncertainty) and whether humans can survey million-feature graphs (Humphreys).',
    teachingTakeaway:
      'Mech interp shrinks internal structural opacity, but *link uncertainty* and *global surveyability* remain enduring epistemic challenges.',
    distractorAnalysis: {
      1: { trapName: 'Triviality', whyTempting: 'Unrelated.', refutation: 'Python is trivially Turing-complete.' },
      2: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'Irrelevant.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'Irrelevant.' },
    },
  },
  {
    id: 'mcq-11-201',
    number: 201,
    tier: 'Basic',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'What Is "Interpretability Illusion"?',
    sourceAnchor: 'Tolga Bolukbasi et al. (2021) & Dan Friedman et al. (2023)',
    stem: 'What happens in Bolukbasi et al.’s "interpretability illusion"?',
    options: [
      'Inspecting only the top-activating examples for a neuron on *one* dataset (e.g., Wikipedia) makes the neuron look cleanly monosemantic, yet on *other* datasets (e.g., code or books) the very same neuron activates for totally unrelated concepts',
      'An optical illusion on a monitor',
      'A bug in matplotlib',
      'Models refusing to answer prompts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dataset-conditioned inspection fools researchers into seeing clean monosemanticity where polysemantic superposition actually lurks—requiring diverse out-of-distribution test corpora and causal steering.',
    teachingTakeaway:
      'Interpretability illusion: Top examples on a narrow corpus fake monosemanticity; test across diverse distributions + causal steering!',
    distractorAnalysis: {
      1: { trapName: 'Visual Literalism', whyTempting: 'Word "illusion."', refutation: 'Cognitive/methodological bias in dataset sampling.' },
      2: { trapName: 'Software Bug', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Refusal Confusion', whyTempting: 'Wrong.', refutation: 'Unrelated.' },
    },
  },
  {
    id: 'mcq-11-202',
    number: 202,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Toy Models vs. Frontier Scale',
    sourceAnchor: 'Sharkey et al. (2025)',
    stem: 'Why do critics caution against assuming every clean circuit discovered in a 2-layer toy transformer (e.g., modular addition) generalizes cleanly to a 70B-parameter LLM?',
    options: [
      'Frontier models exhibit massive superposition, cross-layer distributed polysemanticity, and Hydra redundancy that rarely appear in tiny 1- or 2-layer algorithmic toy models',
      '70B models do not use attention',
      '2-layer models are non-Turing-computable',
      'Toy models have more parameters than 70B models',
    ],
    correctIndex: 0,
    correctExplanation:
      'Toy models are clean laboratories for discovering hypotheses (like superposition or induction heads), but frontier-scale models require scalable automated tools (SAEs, crosscoders, attribution graphs) to handle massive entanglement.',
    teachingTakeaway:
      'Toy models isolate principles cleanly; frontier scale introduces massive superposition and redundancy.',
    distractorAnalysis: {
      1: { trapName: 'Factual Falsehood', whyTempting: 'Wrong.', refutation: 'Frontier LLMs are Transformers using attention.' },
      2: { trapName: 'Computability Error', whyTempting: 'False.', refutation: 'Turing-computable.' },
      3: { trapName: 'Math Error', whyTempting: 'Backwards.', refutation: '70B >> 2-layer toy.' },
    },
  },
  {
    id: 'mcq-11-203',
    number: 203,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Difference-in-Means (Contrastive Activation Addition)',
    sourceAnchor: 'Nina Rimsky et al. (2023/2024) & Marks / Tegmark (2024)',
    stem: 'How does "Difference-in-Means" (Contrastive Activation Addition) extract a steering vector without training a Sparse Autoencoder?',
    options: [
      'By averaging residual-stream activations over positive examples of a concept (e.g., sycophantic responses) and subtracting the mean activation over matched negative examples',
      'By deleting half the vocabulary',
      'By training a new LLM from scratch',
      'By sorting weights numerically',
    ],
    correctIndex: 0,
    correctExplanation:
      'A remarkably simple yet powerful linear baseline: `v = mean(H+) - mean(H-)` often isolates a clean causal steering direction for honesty, refusal, or sycophancy.',
    teachingTakeaway:
      'Difference-in-means = `mean(positive activations) - mean(negative activations)` — a fast supervised linear steering baseline.',
    distractorAnalysis: {
      1: { trapName: 'Vocab Error', whyTempting: 'Wrong.', refutation: 'Operates on hidden activations.' },
      2: { trapName: 'Retraining Error', whyTempting: 'False.', refutation: 'Requires only forward passes.' },
      3: { trapName: 'Silly', whyTempting: 'Wrong.', refutation: 'Irrelevant.' },
    },
  },
  {
    id: 'mcq-11-204',
    number: 204,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Deceptive Alignment & Interpretability as Lie Detector',
    sourceAnchor: 'Evan Hubinger (2024) & Collin Burns et al. (CCS 2022)',
    stem: 'Why did Collin Burns et al. (2022, Contrast-Consistent Search) explore *unsupervised* truth probes instead of relying solely on human-labeled supervised probes?',
    options: [
      'If a superhuman AI knows facts humans cannot easily verify—or strategically deceives human raters—supervised probes trained only on human labels could fail, whereas unsupervised consistency constraints (`P(S) + P(not S) = 1`) might extract latent model knowledge directly',
      'Because humans cannot read English',
      'Because unsupervised probes require zero math',
      'Because CCS proved LLMs never lie',
    ],
    correctIndex: 0,
    correctExplanation:
      'Eliciting Latent Knowledge (ELK) asks how we read what a model *internally knows* even when its external output is incentivized to please or deceive human supervisors—motivating unsupervised consistency probes.',
    teachingTakeaway:
      'ELK / CCS goal: Read a model’s internal knowledge even when behavioral outputs might deceive human raters.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Factual Error', whyTempting: 'Wrong.', refutation: 'CCS uses logical consistency loss.' },
      3: { trapName: 'Overclaim', whyTempting: 'Opposite.', refutation: 'ELK exists *because* models can output falsehoods.' },
    },
  },
  {
    id: 'mcq-11-205',
    number: 205,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Farquhar et al.’s Critique of Unsupervised Truth Probes',
    sourceAnchor: 'Sebastian Farquhar et al., "Challenges with Unsupervised LLM Knowledge Discovery" (2023)',
    stem: 'What cautionary limitation did Farquhar et al. (2023) uncover about unsupervised CCS truth probes?',
    options: [
      'Unsupervised consistency objectives can latch onto *any* salient binary contrast in a prompt (such as "which answer did a simulated character endorse?" rather than "which statement is true?")—re-exposing link uncertainty',
      'CCS always achieves 100% metaphysical truth',
      'Transformers have no binary contrasts',
      'Unsupervised probes only work on images',
    ],
    correctIndex: 0,
    correctExplanation:
      'Farquhar et al. showed CCS doesn’t uniquely select *objective truth* over *arbitrary consistent binary variables* (e.g., "Bob’s belief" vs. "Alice’s belief")—a striking empirical instance of semantic underdetermination.',
    teachingTakeaway:
      'Farquhar (2023): Unsupervised consistency underdetermines "true" vs. "character’s belief"—reopening ELK’s identification problem.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Result', whyTempting: 'Opposite.', refutation: 'Farquhar exposed ambiguity.' },
      2: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Prompts contain many binary contrasts.' },
      3: { trapName: 'Modality Error', whyTempting: 'False.', refutation: 'Tested on text LLMs.' },
    },
  },
  {
    id: 'mcq-11-206',
    number: 206,
    tier: 'Expert',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Philosophical Natural Kinds & Mech Interp',
    sourceAnchor: 'Carl Craver (2007) & Lee Sharkey et al. (2025)',
    stem: 'In philosophy of science, what would it take for an SAE latent feature to count as a genuine "natural kind" of a neural network rather than an arbitrary projection?',
    options: [
      'Robust convergence across seeds/architectures, *causal invariance* under steering/ablation across diverse distributions, and integration into stable multi-layer circuit laws—mirroring Boyd’s Homeostatic Property Cluster (HPC) criteria',
      'A catchy English name assigned by an LLM',
      'Firing on one Wikipedia sentence',
      'Having a prime-numbered index',
    ],
    correctIndex: 0,
    correctExplanation:
      'Simply naming an SAE latent doesn’t make it real; under philosophy of science (Boyd’s HPC kinds / Craver’s causal robustness), a genuine computational kind must show cross-seed stability and robust causal-mechanistic invariance.',
    teachingTakeaway:
      'Genuine computational natural kinds require cross-seed stability + causal-intervention invariance, not just pretty English labels.',
    distractorAnalysis: {
      1: { trapName: 'Wishful Mnemonic Trap', whyTempting: 'McDermott 1976.', refutation: 'Naming ≠ natural kind.' },
      2: { trapName: 'Interpretability Illusion', whyTempting: 'Bolukbasi 2021.', refutation: 'Single-corpus firing is insufficient.' },
      3: { trapName: 'Numerology Joke', whyTempting: 'Silly.', refutation: 'Index numbers are arbitrary.' },
    },
  },
  {
    id: 'mcq-11-207',
    number: 207,
    tier: 'Basic',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'What Is "Activation Patching" Intuition?',
    sourceAnchor: 'Kevin Meng et al. (2022) & Vig et al. (2020)',
    stem: 'In plain terms, how does an *activation patching* experiment test whether Layer 10 is causally responsible for answering "Paris"?',
    options: [
      'Run the model on a corrupted prompt ("The Eiffel Tower is in [noise]"), transplant ONLY Layer 10’s clean activation from the uncorrupted run, and check if "Paris" is restored',
      'Delete Layer 10 permanently from the hard drive',
      'Ask the chatbot "Did you use Layer 10?"',
      'Change the learning rate during pre-training',
    ],
    correctIndex: 0,
    correctExplanation:
      'Clean-vs-corrupted activation swapping acts like a reversible surgical transplant: if restoring Layer 10’s activation rescues the clean answer, Layer 10 causally mediates that information.',
    teachingTakeaway:
      'Activation patching = reversible activation transplant from a clean run into a corrupted run to measure causal rescue.',
    distractorAnalysis: {
      1: { trapName: 'Destructive Lesion', whyTempting: 'Crude ablation.', refutation: 'Patching is a targeted clean-state restoration.' },
      2: { trapName: 'Self-Report Fallacy', whyTempting: 'Unfaithful.', refutation: 'LLMs have zero introspective access to their own layer numbers.' },
      3: { trapName: 'Training Confusion', whyTempting: 'Wrong.', refutation: 'Inference-time experiment.' },
    },
  },
  {
    id: 'mcq-11-208',
    number: 208,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Attribution Patching (AtP) Approximation',
    sourceAnchor: 'Neel Nanda (2023) & Kramár et al. (2024)',
    stem: 'What is the trade-off of *attribution patching* (first-order Taylor gradient approximation) compared to exact activation patching?',
    options: [
      'Attribution patching runs in just *two forward passes + one backward pass* across all components simultaneously (orders of magnitude faster), at the cost of linearizing non-linear activation steps',
      'Attribution patching is 1,000 times slower',
      'Attribution patching requires no gradients',
      'Exact activation patching uses only 1 pass',
    ],
    correctIndex: 0,
    correctExplanation:
      'Exact patching scales linearly with the number of nodes you test (thousands of forward passes); attribution patching uses gradients (`Δact · ∇act`) to score every edge at once, though non-linearities like LayerNorm can introduce approximation error.',
    teachingTakeaway:
      'Attribution patching = fast linear gradient approximation of exact patching across the whole graph at once.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Complexity', whyTempting: 'Opposite.', refutation: 'AtP’s whole purpose is massive speedup.' },
      2: { trapName: 'Method Error', whyTempting: 'Wrong.', refutation: 'AtP literally uses backward-pass gradients.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Exact patching needs one forward pass *per patched component*.' },
    },
  },
  {
    id: 'mcq-11-209',
    number: 209,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Feature Absorption in SAEs',
    sourceAnchor: 'David Chanin et al., "A is for Absorption: Studying Feature Splitting and Absorption in Sparse Autoencoders" (2024)',
    stem: 'Why does *feature absorption* happen in Sparse Autoencoders, and why does it hurt interpretability reliability?',
    options: [
      'To minimize L1 sparsity penalty, a specific sub-feature (e.g., "words starting with A") *absorbs* a general parent feature ("first-letter feature") on common cases, creating silent false-negative holes in the general feature’s firing',
      'Two GPUs merge into one',
      'The tokenizer merges all vowels',
      'Features become 100% accurate',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chanin et al. (2024) discovered that L1 sparsity rewards firing *one* composite latent instead of *two* co-occurring latents—causing specific latents ("Apple") to swallow the general latent ("starts with A"), breaking clean hierarchical ontologies.',
    teachingTakeaway:
      'Feature absorption: L1 sparsity incentivizes specific features to swallow parent features, creating silent false negatives.',
    distractorAnalysis: {
      1: { trapName: 'Hardware Joke', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Tokenizer Confusion', whyTempting: 'BPE.', refutation: 'Occurs inside SAE hidden dictionaries.' },
      3: { trapName: 'Inverted Effect', whyTempting: 'Opposite.', refutation: 'Absorption *degrades* feature completeness.' },
    },
  },
  {
    id: 'mcq-11-210',
    number: 210,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Epistemic Opacity & Medical/Legal Accountability',
    sourceAnchor: 'Kathleen Creel (2020), Emily Sullivan (2022) & Cynthia Rudin (2019)',
    stem: 'In a high-stakes clinical triage setting, why is Rudin’s "inherently interpretable model" argument harder to dismiss than in creative writing chatbots?',
    options: [
      'Because in clinical triage, well-engineered sparse scoring models often *match* black-box deep learning accuracy on structured EHR data while eliminating post-hoc unfaithfulness and Humphreysian opacity',
      'Because hospitals do not use computers',
      'Because chatbots are used for surgery',
      'Because black boxes always have 0% accuracy in medicine',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rudin’s core empirical point is that the alleged "accuracy-interpretability trade-off" is often a myth on structured tabular clinical/criminal-justice data—making avoidable black-box opacity ethically hard to defend.',
    teachingTakeaway:
      'On structured high-stakes data, inherently interpretable models often match black-box accuracy without post-hoc unfaithfulness.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'Silly.', refutation: 'Hospitals rely heavily on EHR software.' },
      2: { trapName: 'Absurdity', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'Overstatement', whyTempting: 'False.', refutation: 'Deep nets can be accurate; the issue is whether their opacity is *necessary*.' },
    },
  },
  {
    id: 'mcq-11-211',
    number: 211,
    tier: 'Basic',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Post-Hoc vs. Ante-Hoc (Intrinsic) Interpretability',
    sourceAnchor: 'Zachary Lipton (2016) & Cynthia Rudin (2019)',
    stem: 'What is the difference between *ante-hoc* (intrinsic) interpretability and *post-hoc* interpretability?',
    options: [
      'Ante-hoc builds transparency directly into the model’s architecture/constraints before training (e.g., sparse linear models, CBMs), whereas post-hoc applies external analysis tools (SHAP, saliency, SAEs) *after* a black-box model is already trained',
      'Ante-hoc only works after deployment',
      'Post-hoc means deleting the model',
      'They mean the exact same thing',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ante-hoc = designed to be transparent by construction; Post-hoc = explaining an already-trained opaque model from the outside.',
    teachingTakeaway:
      'Ante-hoc = transparent by design; Post-hoc = reverse-engineering an opaque model after training.',
    distractorAnalysis: {
      1: { trapName: 'Reversed Latin', whyTempting: 'Ante = before; Post = after.', refutation: 'Backwards.' },
      2: { trapName: 'Absurdity', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'Conflation', whyTempting: 'Wrong.', refutation: 'Core distinction in XAI.' },
    },
  },
  {
    id: 'mcq-11-212',
    number: 212,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Monosemanticity via Architectural Changes (Softmax Bottleneck / Sparse Nets)',
    sourceAnchor: 'Anthropic Transformer Circuits (2023) & Sharkey et al. (2025)',
    stem: 'If superposition makes trained networks hard to interpret post-hoc, why don’t labs simply train frontier LLMs with built-in sparsity penalties so every neuron stays monosemantic?',
    options: [
      'Because forcing strict monosemanticity eliminates the massive representational capacity gained from superposition—typically causing a severe *capabilities/perplexity tax* for a given compute budget',
      'Because PyTorch does not support L1 loss during pre-training',
      'Because monosemantic neurons are illegal',
      'Because nobody has ever thought of training sparse networks',
    ],
    correctIndex: 0,
    correctExplanation:
      'Elhage et al. showed networks *want* superposition because packing M >> N features lowers loss. Enforcing strict 1-neuron-1-feature orthogonality sacrifices that representational compression (though partial sparsity/MoE mixtures help).',
    teachingTakeaway:
      'There is a real *interpretability-capacity tension*: superposition buys massive feature capacity per FLOP.',
    distractorAnalysis: {
      1: { trapName: 'Tech Falsehood', whyTempting: 'Wrong.', refutation: 'L1 penalties are trivial in PyTorch.' },
      2: { trapName: 'Nonsense', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'Historical Error', whyTempting: 'False.', refutation: 'Many sparse-training methods exist and face this exact trade-off.' },
    },
  },
  {
    id: 'mcq-11-213',
    number: 213,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Faithfulness vs. Plausibility in Explanations',
    sourceAnchor: 'Alon Jacovi & Yoav Goldberg, "Towards Faithfully Interpretable NLP Systems" (ACL 2020)',
    stem: 'Why do Jacovi & Goldberg (2020) insist on strictly separating *plausibility* from *faithfulness* when evaluating AI explanations?',
    options: [
      'A *plausible* explanation sounds convincing and intuitive to human readers, whereas a *faithful* explanation accurately reflects the model’s actual internal causal computation—and plausible stories are often completely unfaithful',
      'Plausible explanations are always faithful',
      'Faithful explanations must be written in Latin',
      'Neither property matters for XAI',
    ],
    correctIndex: 0,
    correctExplanation:
      'Jacovi & Goldberg’s golden rule: human user satisfaction measures *plausibility* (how persuasive the story feels), NOT *faithfulness* (whether the model actually used those reasons).',
    teachingTakeaway:
      'Plausibility = convinces humans; Faithfulness = reflects true internal causation. Never mistake one for the other!',
    distractorAnalysis: {
      1: { trapName: 'Dangerous Conflation', whyTempting: 'Core trap in XAI.', refutation: 'Plausible rationalizations frequently hide true heuristics.' },
      2: { trapName: 'Joke', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Nihilism', whyTempting: 'Wrong.', refutation: 'Faithfulness is essential.' },
    },
  },
  {
    id: 'mcq-11-214',
    number: 214,
    tier: 'Expert',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Steering vs. Prompting vs. Fine-Tuning Epistemology',
    sourceAnchor: 'Sharkey et al. (2025) & Wu et al. (AxBench 2025)',
    stem: 'Why does successful *causal steering* of an SAE feature ("clamping Golden Gate Bridge makes Claude talk about the bridge") still fall short of proving that feature is *uniquely necessary* for normal bridge reasoning?',
    options: [
      'Steering demonstrates *causal sufficiency* under an artificial out-of-distribution activation boost, whereas normal-run necessity requires checking whether ablating that feature (without breaking other concepts) destroys bridge reasoning despite backup circuits',
      'Steering never changes model outputs',
      'Bridge reasoning requires visual eyes',
      'Necessity and sufficiency are identical in logic',
    ],
    correctIndex: 0,
    correctExplanation:
      'In causal inference, sufficiency (forcing X causes Y) is distinct from necessity (removing X prevents Y). Injecting a huge vector can hijack the residual stream (sufficiency) even if normal bridge recall also uses distributed backup pathways.',
    teachingTakeaway:
      'Steering proves *causal sufficiency* under intervention; *necessity* requires clean targeted ablation checks.',
    distractorAnalysis: {
      1: { trapName: 'Empirical Falsehood', whyTempting: 'Wrong.', refutation: 'Steering dramatically alters outputs.' },
      2: { trapName: 'Modality Error', whyTempting: 'Wrong.', refutation: 'Text reasoning works without eyes.' },
      3: { trapName: 'Logic Error', whyTempting: 'Basic fallacy.', refutation: 'Sufficiency (if X then Y) ≠ Necessity (if not X then not Y).' },
    },
  },
  {
    id: 'mcq-11-215',
    number: 215,
    tier: 'Basic',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'What Is "Mechanistic" in Mechanistic Interpretability?',
    sourceAnchor: 'Chris Olah (2022) & Machamer, Darden & Craver (2000, Suite 07)',
    stem: 'Why is this field called *mechanistic* interpretability rather than just "behavioral evaluation"?',
    options: [
      'Because it aims to decompose the network into concrete internal *parts and causal operations* (features, circuits, weight matrices) that generate behavior, rather than treating the model as an opaque input-output black box',
      'Because it only studies mechanical steam engines',
      'Because it ignores weights and activations',
      'Because it replaces math with poetry',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just like MDC (2000) mechanistic explanation in biology/neuroscience, mechanistic interpretability opens the black box to identify internal entities (features/heads) and activities (attention/MLP compositions) producing outputs.',
    teachingTakeaway:
      'Mechanistic interpretability = explaining AI behavior via internal causal parts and operations, not input-output black-boxing.',
    distractorAnalysis: {
      1: { trapName: 'Literalism', whyTempting: 'Word "mechanistic."', refutation: 'Means causal-component decomposition.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Weights/activations are its core data.' },
      3: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-216',
    number: 216,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Bespoke Circuits vs. Universal Motifs (Universality Hypothesis)',
    sourceAnchor: 'Chris Olah et al. (2020) & Bilal Chughtai et al. (2023)',
    stem: 'What is the "Universality Hypothesis" in mechanistic interpretability, and what is its current empirical status?',
    options: [
      'The hypothesis that *different* neural networks trained on similar tasks converge on the *same* analogous features and circuits (like Gabor edge detectors in CNNs or induction heads in LLMs)—partially supported for basic motifs, though models also show seed-dependent variation',
      'The hypothesis that every AI becomes identical to a human brain',
      'The hypothesis that only one neural network exists in the universe',
      'The hypothesis that weights never change during training',
    ],
    correctIndex: 0,
    correctExplanation:
      'Universality asks whether we are discovering general laws of neural computation (like curve detectors and induction heads appearing across architectures) or merely idiosyncratic artifacts of one training run.',
    teachingTakeaway:
      'Universality Hypothesis: Analogous circuits (edge detectors, induction heads) recur across different models—giving mech interp generalizable science.',
    distractorAnalysis: {
      1: { trapName: 'Overclaim', whyTempting: 'Wrong.', refutation: 'Refers to cross-model circuit motifs.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Weights update via SGD.' },
    },
  },
  {
    id: 'mcq-11-217',
    number: 217,
    tier: 'Advanced',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Kenton et al. / Model-Written Evals & Opacity',
    sourceAnchor: 'Sharkey et al. (2025) & Casper et al. (2024)',
    stem: 'Why do safety researchers argue that *behavioral red-teaming* and *mechanistic interpretability* are complements rather than substitutes?',
    options: [
      'Red-teaming finds *what* failures occur externally on reachable prompts, while mechanistic interpretability inspects *why* they occur internally and can detect dormant/untriggered circuits before deployment',
      'Red-teaming already reveals all internal weights',
      'Mechanistic interpretability replaces all behavioral testing',
      'Neither method works on LLMs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Behavioral red-teaming is limited by prompt search space (can’t prove absence of rare triggers); mech interp offers internal diagnostics, though it still needs behavioral grounding to know which internal circuits matter in practice.',
    teachingTakeaway:
      'Behavioral evals + white-box mech interp = complementary defense-in-depth.',
    distractorAnalysis: {
      1: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Red-teaming is purely behavioral.' },
      2: { trapName: 'Overclaim', whyTempting: 'False.', refutation: 'Both are needed.' },
      3: { trapName: 'Nihilism', whyTempting: 'Wrong.', refutation: 'Both yield actionable insights.' },
    },
  },
  {
    id: 'mcq-11-218',
    number: 218,
    tier: 'Intermediate',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Humphreys’s "Epistemic Opacity" & Peer Review',
    sourceAnchor: 'Paul Humphreys (2004, 2009)',
    stem: 'How does Humphreysian epistemic opacity disrupt traditional scientific peer review?',
    options: [
      'Traditional peer review assumes a human referee can trace every deductive/experimental step; with essentially opaque ML/simulations, referees cannot hand-verify internal weights and must instead audit *training protocols, validation benchmarks, and causal ablations*',
      'Computers refuse to print PDFs',
      'Peer review is no longer used in computer science',
      'Referees must memorize 100 billion floats',
    ],
    correctIndex: 0,
    correctExplanation:
      'Humphreys emphasizes that computational science shifts justification from step-by-step mental inspection to *process reliability, benchmark validation, and structural sensitivity analysis*.',
    teachingTakeaway:
      'Opaque computational science shifts justification from line-by-line human proof-checking to process & intervention validation.',
    distractorAnalysis: {
      1: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Factual Error', whyTempting: 'Wrong.', refutation: 'Peer review thrives in ML.' },
      3: { trapName: 'Impossible Demand', whyTempting: 'Wrong.', refutation: 'Literally what Humphreys says is impossible.' },
    },
  },
  {
    id: 'mcq-11-219',
    number: 219,
    tier: 'Expert',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Non-Linear Feature Geometry & Manifold Hypothesis',
    sourceAnchor: 'Joshua Engels et al. (2024/2025) & Sharkey et al. (2025)',
    stem: 'If an LLM encodes cyclic or continuous physical manifolds (like 2D circles for months or 3D spatial trajectories), what happens if you force a standard 1D Sparse Autoencoder to decompose them?',
    options: [
      'The 1D SAE shatters the continuous manifold into a fragmented ring of arbitrary discrete spike-features (e.g., "early-March", "mid-March"), obscuring the true low-dimensional geometric manifold',
      'The 1D SAE automatically converts into a 3D hologram',
      'Months disappear from the model’s vocabulary',
      'Linear representations become impossible everywhere',
    ],
    correctIndex: 0,
    correctExplanation:
      'Engels et al. showed that approximating a 2D circular manifold with sparse 1D rays forces the SAE to tile the circle with many discrete overlapping shards—motivating *group-sparse* or *multi-dimensional* feature dictionaries.',
    teachingTakeaway:
      '1D SAEs shatter 2D/3D continuous manifolds into discrete shards—motivating multi-dimensional subspace interpretability.',
    distractorAnalysis: {
      1: { trapName: 'Sci-Fi', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Absurdity', whyTempting: 'Wrong.', refutation: 'Base model is unchanged.' },
      3: { trapName: 'Overstatement', whyTempting: 'False.', refutation: 'Many binary concepts remain 1D linear.' },
    },
  },
  {
    id: 'mcq-11-220',
    number: 220,
    tier: 'Expert',
    subfield: 'mechanistic-interpretability-epistemology',
    topic: 'Capstone: Can Mech Interp Completely Eliminate Epistemic Opacity?',
    sourceAnchor: 'Suite 11 Subfield 2 Capstone (Humphreys 2009; Creel 2020; Sullivan 2022; Sharkey 2025)',
    stem: 'What is the most balanced 2026 philosophical verdict on whether Mechanistic Interpretability "solves" the Black Box Problem?',
    options: [
      'Mech interp dramatically reduces *structural opacity* (uncovering linear features, circuits, and causal steering targets), yet *Humphreysian scale limits*, *SAE non-uniqueness/dark matter*, and *Sullivanian link uncertainty* mean frontier models remain *partially opaque* rather than glass boxes',
      'Every frontier model is now 100% transparent to the last parameter',
      'Mechanistic interpretability has discovered zero real circuits',
      'Epistemic opacity only applies to biological brains, never silicon',
    ],
    correctIndex: 0,
    correctExplanation:
      'Neither extreme hype ("we solved the black box!") nor extreme nihilism ("weights are pure unreadable mush") holds up: mech interp delivers real causal discovery and safety diagnostics within enduring epistemic bounds.',
    teachingTakeaway:
      '2026 Verdict: Real causal progress (circuits, linear steering, sleeper-agent probes) within irreducible scale & link-uncertainty bounds.',
    distractorAnalysis: {
      1: { trapName: 'Hype Overclaim', whyTempting: 'Wrong.', refutation: 'Dark matter, non-uniqueness, and scale remain open.' },
      2: { trapName: 'Nihilist Overclaim', whyTempting: 'Opposite.', refutation: 'Induction heads, IOI, Othello-GPT, and refusal directions are well-verified.' },
      3: { trapName: 'Inverted Thesis', whyTempting: 'Wrong.', refutation: 'Humphreys coined epistemic opacity for computational simulations.' },
    },
  },
];
