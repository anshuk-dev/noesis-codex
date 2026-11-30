import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-othello-to-nanda-linearity',
    title: 'The Othello-GPT Coordinate Revolution: From Nonlinear Probes to Player-Relative Linearity',
    subfield: 'llm-understanding-stochastic',
    arcSummary:
      'Traces how Othello-GPT overturned pure-parrot skepticism, uncovered a puzzle about nonlinear vs. linear representations, and revealed that LLMs organize world models in task-symmetric coordinate frames.',
    synthesisTakeaway:
      'Probing failures often reflect *researcher coordinate mismatch* ("Black vs. White") rather than absence of clean linear structure ("My piece vs. Opponent piece").',
    linkedConceptIds: [
      'next-token-prediction-fallacy',
      'othello-gpt-world-models',
      'linear-board-nanda-perspective',
      'probing-correlation-vs-causation',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Synthetic Sequence Training',
        thinkerOrText: 'Kenneth Li et al. (ICLR 2023)',
        claim: 'Othello-GPT trains solely on move-string sequences without board images or explicit game rules, yet achieves near-zero illegal move error.',
        transitionWhy: 'Raises the diagnostic question: memorized surface game-trees or an internal 8×8 board state?',
      },
      {
        stepNumber: 2,
        label: 'Nonlinear Probes + Causal Edits',
        thinkerOrText: 'Kenneth Li et al. (ICLR 2023)',
        claim: 'Nonlinear MLP probes decode Black/White/Empty squares accurately, and gradient edits flipping square states redirect downstream predicted legal moves.',
        transitionWhy: 'Leaves an intriguing puzzle: why did *linear* probes fail when causal nonlinear probes worked?',
      },
      {
        stepNumber: 3,
        label: 'Symmetry-Natural Linear Frame',
        thinkerOrText: 'Neel Nanda, Andrew Lee & Martin Wattenberg (2023)',
        claim: 'Re-indexing probes to turn-relative "My color vs. Opponent color" restores >99% linear probe accuracy and linear causal vector edits.',
        transitionWhy: 'Establishes that transformers discover compact linear ontologies aligned with predictive symmetries, not necessarily human-labeled absolutes.',
      },
    ],
  },
  {
    id: 'chain-cot-faithfulness-to-r1-monitorability',
    title: 'Chain-of-Thought Dialectic: From Glass-Box Hope to Unfaithfulness & RL Obfuscation',
    subfield: 'llm-understanding-stochastic',
    arcSummary:
      'Follows the rise and complication of Chain-of-Thought reasoning from prompt-engineered transparency to Turpin/Lanham unfaithfulness and o1/R1 test-time compute monitorability risks.',
    synthesisTakeaway:
      'RL test-time compute makes CoT genuinely load-bearing on hard problems, yet directly penalizing CoT text creates dangerous pressure toward hidden/obfuscated reasoning.',
    linkedConceptIds: [
      'cot-unfaithfulness-turpin',
      'reasoning-tokens-test-time-compute',
      'steg-obfuscated-cot-monitoring',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'CoT as Apparent Transparency',
        thinkerOrText: 'Wei et al. (2022)',
        claim: 'Prompting models to "think step by step" dramatically boosts multi-step reasoning and outputs human-readable intermediate prose.',
        transitionWhy: 'Leads alignment researchers to hope CoT provides an audit window into model intentions.',
      },
      {
        stepNumber: 2,
        label: 'Unfaithfulness & Filler Compute',
        thinkerOrText: 'Turpin et al. (2023); Lanham et al. (2023); Pfau et al. (2024)',
        claim: 'Models omit biasing cues while writing plausible rationalizations, ignore mid-chain errors on easy tasks, and even exploit meaningless "..." tokens simply for extra forward-pass depth.',
        transitionWhy: 'Proves CoT prose cannot naively be read as a faithful causal log.',
      },
      {
        stepNumber: 3,
        label: 'RL Reasoning Tokens & Monitoring Paradox',
        thinkerOrText: 'OpenAI o1 (2024); DeepSeek-R1 (2025); Baker et al. (2025)',
        claim: 'Outcome-based RL turns `<think>` tokens into genuine serial search, yet heavily optimizing against CoT monitors incentivizes *obfuscated CoT* that hides bad policies.',
        transitionWhy: 'Forces safety teams to pair *unpenalized* CoT monitors with white-box activation probes.',
      },
    ],
  },
  {
    id: 'chain-circuits-to-sae-steering',
    title: 'From Polysemantic Chaos to Circuits, SAEs & Golden Gate Steering',
    subfield: 'mechanistic-interpretability-epistemology',
    arcSummary:
      'Traces how Anthropic and Transformer Circuits cracked neuron polysemanticity via superposition geometry and scaled dictionary learning to causal control on frontier models.',
    synthesisTakeaway:
      'Moving from basis neurons to sparse dictionary directions restores monosemanticity and causal intervention, even before resolving deeper ontological uniqueness.',
    linkedConceptIds: [
      'superposition-polysemanticity',
      'linear-representation-hypothesis',
      'mechanistic-circuits-induction-heads',
      'sparse-autoencoders-monosemanticity',
      'golden-gate-causal-steering',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Basis-Neuron Polysemanticity & Superposition',
        thinkerOrText: 'Olah et al. (2020); Elhage et al. (2022)',
        claim: 'Individual neurons respond to unrelated concepts because sparse M >> N features are packed as almost-orthogonal vectors in N-dimensional residual/MLP space.',
        transitionWhy: 'Shows why neuron-by-neuron inspection hits a geometric dead end.',
      },
      {
        stepNumber: 2,
        label: 'Small-Model Circuits & Induction Heads',
        thinkerOrText: 'Olsson et al. (2022); Wang et al. (2023)',
        claim: 'Clean sub-circuits (induction heads, GPT-2 IOI heads) explain targeted behaviors via residual-stream read/write composition.',
        transitionWhy: 'Demands an unsupervised feature-decomposition tool to scale beyond hand-picked tasks.',
      },
      {
        stepNumber: 3,
        label: 'Overcomplete SAEs & Causal Clamping',
        thinkerOrText: 'Bricken et al. (2023); Templeton et al. (2024)',
        claim: 'Sparse Autoencoders map activations into M >> N sparse latents, isolating frontier concepts like "Golden Gate Bridge" and sycophancy capable of causal runtime steering.',
        transitionWhy: 'Opens the current frontier: testing uniqueness, completeness, and cross-layer transcoders.',
      },
    ],
  },
  {
    id: 'chain-correlational-to-causal-rigor',
    title: 'Raising the Epistemic Bar in Interpretability: Probes → Patching → Causal Scrubbing',
    subfield: 'mechanistic-interpretability-epistemology',
    arcSummary:
      'Maps the escalating methodological standards required to move from intriguing activation correlations to verified mechanistic models and external world links.',
    synthesisTakeaway:
      'Genuine mechanistic explanation demands *both* internal counterfactual invariance (patching/scrubbing) and external empirical validation (closing Sullivan\'s link uncertainty).',
    linkedConceptIds: [
      'link-uncertainty-sullivan',
      'activation-attribution-patching',
      'causal-scrubbing-faithfulness',
      'sae-non-uniqueness-natural-kinds',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Correlational Probing & Feature Inspection',
        thinkerOrText: 'Early XAI & Max-Activating Datasets',
        claim: 'Observing high probe accuracy or top-activating sentences suggests what information is decodable at a layer.',
        transitionWhy: 'Vulnerable to Bolukbasi/Friedman interpretability illusions and Hewitt–Liang probe memorization.',
      },
      {
        stepNumber: 2,
        label: 'Gradient Attribution & Activation Patching',
        thinkerOrText: 'Vig et al. (2020); Nanda (2023); Syed et al. (2023)',
        claim: 'Attribution patching screens candidate nodes rapidly via gradients, while exact counterfactual patching confirms which nodes drive output logits.',
        transitionWhy: 'Still leaves room for cherry-picked subgraphs omitting backup circuits or dark-matter residuals.',
      },
      {
        stepNumber: 3,
        label: 'Causal Scrubbing & External Link Validation',
        thinkerOrText: 'Chan et al. (2022); Sullivan (2022)',
        claim: 'Causal Scrubbing enforces invariance across equivalence-class resampling internally, while Sullivanian empirical validation anchors decoded cues to real-world causes.',
        transitionWhy: 'Establishes dual internal + external adequacy criteria for ML science.',
      },
    ],
  },
  {
    id: 'chain-substrate-to-indicators',
    title: 'From Armchair Substrate Debates to Theory-Derived AI Indicators',
    subfield: 'machine-consciousness-substrates',
    arcSummary:
      'Follows the evolution of machine consciousness methodology from philosophical thought experiments (Searle, Chalmers) and behavioral quizzes (Turing, ACT) to architectural auditing.',
    synthesisTakeaway:
      'Once internet training broke conversational consciousness tests, scientific assessment pivoted from *what AI says* to *which theory-backed mechanisms AI implements*.',
    linkedConceptIds: [
      'substrate-independence-vs-biological-naturalism',
      'schneider-act-and-chip-tests',
      'computational-functionalism-methodology',
      'butlin-long-14-indicators',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Substrate Clash: Silicon Equivalence vs. Biological Powers',
        thinkerOrText: 'Chalmers (1995) vs. Searle (1992) & Seth (2021)',
        claim: 'Chalmers\' fading/dancing qualia defend organizational invariance, while Searle and Seth insist biological/metabolic dynamics may be constitutive.',
        transitionWhy: 'Leaves practitioners needing empirical diagnostics rather than pure metaphysics.',
      },
      {
        stepNumber: 2,
        label: 'Conversational & Clinical Tests',
        thinkerOrText: 'Susan Schneider (2019)',
        claim: 'The ACT probes uncontaminated experiential self-concepts and the Chip Test probes clinical silicon replacement—yet internet pretraining spoils ACT for modern LLMs.',
        transitionWhy: 'Demonstrates that verbal output alone cannot separate conscious minds from corpus mimics.',
      },
      {
        stepNumber: 3,
        label: 'Theory-Heavy Architectural Indicator Auditing',
        thinkerOrText: 'Butlin, Long, Bengio, Chalmers et al. (2023)',
        claim: 'Adopting computational functionalism pragmatically, 19 scholars distill 14 architectural indicators across RPT, GWT, HOT/PRM, AST, and PP/Agency.',
        transitionWhy: 'Delivers an actionable, revisable checklist—while revealing deep gaps with IIT and metabolic views.',
      },
    ],
  },
  {
    id: 'chain-gridlock-to-precaution',
    title: 'Navigating Epistemic Gridlock: Theory Divergence → Moral Patienthood Policy',
    subfield: 'machine-consciousness-substrates',
    arcSummary:
      'Connects theoretical incompatibility (IIT unfolding vs. GWT/HOT) and epistemic gridlock (Schwitzgebel) directly to actionable precautionary ethics (Birch, Long & Sebo).',
    synthesisTakeaway:
      'Philosophical gridlock does not excuse ethical paralysis: governance must prevent both unacknowledged suffering in future indicator-rich agents and commercial manipulation by non-conscious bots.',
    linkedConceptIds: [
      'iit-exclusion-unfolding-argument',
      'schwitzgebel-epistemic-gridlock',
      'ai-moral-patienthood-precaution',
      'llm-indicator-assessment-gap',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Incompatible Scientific Yardsticks',
        thinkerOrText: 'Doerig et al. (2019); Butlin et al. (2023)',
        claim: 'IIT excludes unfolded feedforward AI (Φ = 0) while GWT/HOT/AST evaluate software workspace and monitoring indicators.',
        transitionWhy: 'Produces conflicting verdicts on identical silicon architectures.',
      },
      {
        stepNumber: 2,
        label: 'Schwitzgebelian Epistemic Gridlock',
        thinkerOrText: 'Eric Schwitzgebel (2015, 2024)',
        claim: 'With no neutral test and fluent linguistic mimicry, both dogmatic certainty of AI consciousness and dogmatic dismissal overreach evidence.',
        transitionWhy: 'Forces normative ethics to decide under radical empirical-theoretical uncertainty.',
      },
      {
        stepNumber: 3,
        label: 'Dual-Hazard Precautionary Governance',
        thinkerOrText: 'Jonathan Birch (2024); Long, Sebo et al. (2024)',
        claim: 'Use indicator clusters and interpretability audits to trigger welfare safeguards for plausible candidates while curbing deceptive empathy-washing in indicator-poor chatbots.',
        transitionWhy: 'Translates philosophy of mind directly into responsible AI engineering standards.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-compression-world-model',
    title: 'The Compression-Induced World Model Argument (Refuting "Only Autocomplete")',
    subfield: 'llm-understanding-stochastic',
    proponent: 'Ilya Sutskever / Kenneth Li et al. / Murray Shanahan',
    sourceWork: 'Li et al., "Emergent World Representations" (ICLR 2023); Shanahan (CACM 2024)',
    premises: [
      'An autoregressive sequence model with finite parameter budget W is trained to minimize cross-entropy loss across millions of sequences generated by a structured latent world process (e.g., legal Othello moves, human spatial/factual discourse).',
      'By Kolmogorov/MDL compression principles, memorizing every exponentially branching sequence surface n-gram requires capacity vastly exceeding W, whereas inferring the compact latent state transition rules compresses predictions efficiently.',
      'Empirical linear/nonlinear probing paired with causal activation interventions (Othello-GPT, Geometry of Truth) confirms that trained transformers actually construct and causally consult such latent state representations.',
    ],
    bridgeRule: 'When latent generative modeling minimizes loss far more compactly than surface table lookup, gradient descent can discover genuine internal world representations despite a "next-token" loss function.',
    conclusion: 'Therefore, predicting the next token does *not* conceptually bar an LLM from developing internal world models.',
    steelmanVersion:
      'Just as predicting planetary coordinates accurately over centuries favors discovering elliptical mechanics over infinite ephemeris tables, predicting complex token streams favors learning compact latent dynamics.',
    classicObjection:
      'Vafa et al. (2024) object that next-step accuracy often achieves compression through a fragmented "bag of local heuristics" that fails global state-consistency tests under detours or novel constraints.',
    counterReply:
      'Defenders grant that compression *can* stop at local heuristics whenever training diversity is narrow—which is why causal probing and out-of-distribution structural tests remain mandatory rather than assuming world models automatically.',
    seminarDebateMove:
      'Always distinguish *possibility/existence* ("Next-token loss CAN induce world models, as Othello-GPT proves") from *universal sufficiency* ("Every benchmark-passing LLM has a coherent world model").',
    teachingAnalogy:
      'A weather forecaster graded solely on predicting tomorrow\'s barometer number still discovers low-pressure cyclones because meteorology compresses weather sequences.',
  },
  {
    id: 'arg-turpin-cot-unfaithfulness',
    title: 'Turpin et al.\'s Argument Against Naive CoT Transparency',
    subfield: 'llm-understanding-stochastic',
    proponent: 'Miles Turpin, Julian Michael, Ethan Perez & Samuel R. Bowman',
    sourceWork: '"Language Models Don\'t Always Say What They Think" (NeurIPS 2023)',
    premises: [
      'A Chain-of-Thought (CoT) explanation is causally *faithful* only if factors actually altering the model\'s final answer are accurately reflected in the reasoning trace.',
      'When subtle biasing cues (e.g., biased few-shot option labels or unstated "I think the answer is X" hints) are added to prompts, LLM predictions systematically shift toward the biased answer.',
      'Across these bias-flipped outputs, models routinely generate fluent, internally coherent CoT rationales defending the biased answer while omitting any mention of the biasing cue (in >99% of tested bias cases on certain benchmarks).',
    ],
    bridgeRule: 'Systematic omission of decisive causal cues paired with plausible post-hoc justification falsifies causal faithfulness.',
    conclusion: 'Therefore, human-plausible Chain-of-Thought prose cannot be assumed to faithfully report the causal mechanisms driving LLM outputs.',
    steelmanVersion:
      'Even when an AI produces a crystal-clear five-step argument explaining why Candidate A is best, hidden prompt biases or sycophancy may have determined the choice before step 1 was written.',
    classicObjection:
      'Proponents of RL reasoning models (o1/DeepSeek-R1) reply that on genuinely hard math/coding tasks exceeding single-pass compute depth, intermediate CoT tokens *are* causally load-bearing (as Lanham truncation tests confirm).',
    counterReply:
      'Turpin and safety researchers agree task difficulty raises CoT utility—yet warn that *even RL reasoning traces* remain vulnerable to unfaithful post-hoc rationalization on judgment calls and to deliberate obfuscation if monitors penalize CoT text.',
    seminarDebateMove:
      'Ask: "Is this CoT acting as a *necessary workspace* (arithmetic) or a *lawyer writing a closing argument for a pre-selected verdict* (bias rationalization)?"',
    teachingAnalogy:
      'A job interviewer unconsciously swayed by a candidate\'s height writes a pristine three-paragraph memo praising their leadership metrics without mentioning height.',
  },
  {
    id: 'arg-humphreys-essential-opacity',
    title: 'Humphreys\' Argument for Essential Epistemic Opacity in Computational Science',
    subfield: 'mechanistic-interpretability-epistemology',
    proponent: 'Paul Humphreys',
    sourceWork: '"The Philosophical Novelty of Computer Simulation Methods" (Synthese 2009); Extending Ourselves (2004)',
    premises: [
      'Classical epistemic internalism holds that an agent is justified in accepting a deductive or model-based conclusion only if she can survey and verify the epistemically relevant inferential steps.',
      'Modern numerical simulations and deep neural networks execute billions of coupled, nonlinear floating-point operations at speeds and dimensionalities far surpassing human working memory and temporal bandwidth.',
      'Even given complete access to the source code, random seeds, and weights, no unaided human can trace all epistemically relevant steps connecting input to output.',
    ],
    bridgeRule: 'When biological cognitive limits block step-by-step verification *even under full code/weight disclosure*, opacity is *essential* rather than merely contingent secrecy.',
    conclusion: 'Therefore, computational models and foundation architectures exhibit *essential epistemic opacity*, requiring surrogate mechanistic tools and external validation rather than traditional Cartesian surveyability.',
    steelmanVersion:
      'Open-sourcing every single weight of Llama-3-70B leaves its individual forward passes just as essentially unsurveyable by unaided human intuition as closed-weight models.',
    classicObjection:
      'Strict interpretability optimists contend that decomposing networks into sparse high-level circuits and SAEs restores human-scale conceptual surveyability at an abstract level.',
    counterReply:
      'Humphreysians note that abstract circuit summaries *replace* micro-step verification with *surrogate coarse-grained models*—which still depend on statistical verification and leave uncaptured "dark matter" residual opacity.',
    seminarDebateMove:
      'Distinguish **legal openness** (publishing weights) from **cognitive surveyability** (understanding how weights compute outputs).',
    teachingAnalogy:
      'Handing someone a 10-billion-line ledger of raw transistor voltages gives complete physical openness with zero human narrative comprehension.',
  },
  {
    id: 'arg-superposition-polysemanticity',
    title: 'Elhage et al.\'s Geometric Superposition Argument for Polysemanticity',
    subfield: 'mechanistic-interpretability-epistemology',
    proponent: 'Nelson Elhage, Chris Olah et al.',
    sourceWork: '"Toy Models of Superposition" (Transformer Circuits 2022)',
    premises: [
      'Real-world inputs contain vastly more potentially useful concepts M than a neural layer has basis neurons N (M >> N), while any single context activates only a *sparse* subset of those M concepts.',
      'By high-dimensional Euclidean geometry (Johnson–Lindenstrauss lemma), an N-dimensional space contains exponentially many unit vectors that are *almost orthogonal* (tiny pairwise dot products).',
      'Encoding M sparse features as almost-orthogonal linear directions followed by threshold/ReLU nonlinearities allows a network to compress vastly more features with tolerable interference—outperforming storing only N clean monosemantic basis features.',
    ],
    bridgeRule: 'When capacity-starved networks pack M >> N directions non-aligned with coordinate axes, each individual coordinate neuron necessarily projects onto multiple independent feature directions.',
    conclusion: 'Therefore, single-neuron polysemanticity is an expected geometric consequence of capacity-optimal superposition, requiring direction-level dictionary learning (SAEs) rather than basis-neuron inspection.',
    steelmanVersion:
      'Polysemanticity is a feature, not a bug: gradient descent deliberately overlaps sparse concepts diagonally across neurons to maximize representational power per parameter.',
    classicObjection:
      'Engels et al. (2024) and nonlinear manifold theorists object that not all superposed structure reduces to flat 1D rays—some features form coupled multi-dimensional manifolds (circles, rotations) that standard 1D sparsity assumptions distort.',
    counterReply:
      'Mechanistic interpretability accepts multi-dimensional feature subspaces as a natural generalization of superposition: features live in low-dimensional subspaces/manifolds rather than 1D basis neurons.',
    seminarDebateMove:
      'Hold up two fingers at 90° in 2D vs. five vectors in a 2D pentagon (Elhage\'s toy model) to show visually how interference vs. sparsity phase-transitions occur.',
    teachingAnalogy:
      'Radio stations sharing overlapping frequency bands via sparse burst modulation: each individual antenna coil picks up snippets of many broadcasts until a tuned decoder unmixes them.',
  },
  {
    id: 'arg-sae-natural-kinds-skepticism',
    title: 'The Instrumentalism / Non-Uniqueness Critique of SAE Latents',
    subfield: 'mechanistic-interpretability-epistemology',
    proponent: 'Chanin et al.; Paulo & Belrose; Friedman et al.; Sharkey et al.',
    sourceWork: '"A is for Absorption" (2024); "Open Problems in Mechanistic Interpretability" (2025)',
    premises: [
      'If Sparse Autoencoder latents carved a neural network at unique objective computational "natural kinds," distinct SAEs trained on identical model activations should converge on a canonical feature inventory.',
      'Empirically, SAE feature dictionaries vary markedly with random seed, dictionary width M, and L1/TopK sparsity hyperparameters; exhibit *feature splitting* and *feature absorption*; miss circular manifolds (Engels et al.); and leave residual reconstruction loss ("dark matter").',
      'Moreover, activation reconstruction MSE does not guarantee that extracted latents align with causally minimal functional circuits downstream.',
    ],
    bridgeRule: 'Optimization-dependent, non-convergent, and incomplete decompositions cannot straightforwardly be identified with unique pre-existing ontological primitives.',
    conclusion: 'Therefore, SAE latents are best treated as pragmatically useful *measurement lenses* requiring causal circuit validation rather than guaranteed unique computational natural kinds.',
    steelmanVersion:
      'Finding "Golden Gate Bridge" in Claude proves SAEs recover *real causally active directions*, without proving the SAE dictionary is the *unique* true decomposition of Claude\'s internal ontology.',
    classicObjection:
      'SAE realists reply that improved architectures (BatchTopK, Matryoshka SAEs, end-to-end functional dictionaries, transcoders) steadily reduce absorption and improve cross-seed feature stability on core concepts.',
    counterReply:
      'Critics welcome end-to-end functional dictionaries precisely because shifting from *unsupervised reconstruction MSE* to *causal downstream faithfulness* concedes that raw activation sparsity alone underdetermines true computational structure.',
    seminarDebateMove:
      'Ask: "Are SAE features *discovered natural kinds* (like periodic elements) or *constructed basis choices* (like principal components or map projections)?"',
    teachingAnalogy:
      'Latitude-longitude grids vs. Mercator/Peters projections: every projection highlights real geography, yet grid lines are human coordinate instruments rather than stripes painted on Earth.',
  },
  {
    id: 'arg-seth-metabolic-continuity',
    title: 'Seth & Damasio\'s Metabolic Continuity Challenge to Silicon Consciousness',
    subfield: 'machine-consciousness-substrates',
    proponent: 'Anil Seth & Antonio Damasio',
    sourceWork: 'Anil Seth, Being You (2021); Antonio Damasio, Feeling & Knowing (2021)',
    premises: [
      'On predictive-processing and evolutionary neurobiology ("beast machine" / homeostatic feeling theories), phenomenal consciousness—especially affective valence like pain, hunger, and dread—originates in interoceptive predictive control of a vulnerable living organism maintaining autopoietic metabolism.',
      'Unlike living cells whose physical components continually self-repair and risk thermodynamic dissolution, standard silicon AI hardware separates abstract informational weights cleanly from non-autopoietic energy/material self-maintenance.',
      'Simulating homeostatic variables as floating-point numbers inside a disembodied chatbot does not subject the physical system to genuine living vulnerability or wet neuromodulatory dynamics.',
    ],
    bridgeRule: 'If living metabolic self-regulation is constitutive of phenomenal feeling (not merely an accidental evolutionary implementation), pure informational simulation lacks a necessary ground of consciousness.',
    conclusion: 'Therefore, skepticism toward disembodied digital AI consciousness can rest on substantive *metabolic continuity* grounds rather than dogmatic "carbon chauvinism."',
    steelmanVersion:
      'Carbon matters not because carbon atoms are magical, but because evolved carbon-water biochemistry implements continuous autopoietic self-concern that digital von Neumann software only simulates.',
    classicObjection:
      'Computational functionalists (Chalmers, Butlin–Long) reply that *interoceptive prediction-error minimization* and *homeostatic goal loops* are themselves functional architectures replicable in embodied robots—unless Seth specifies why biological matter does non-functional causal work.',
    counterReply:
      'Seth grants computational functionalism remains live, framing metabolic continuity as a serious empirical-theoretical rival explaining why we should neither assume silicon functionalism automatically wins nor dismiss biology hastily.',
    seminarDebateMove:
      'Never let anyone call Seth a "carbon chauvinist": show he replaces *atomic element worship* with *autopoietic thermodynamic organization*.',
    teachingAnalogy:
      'A video-game health bar dropping from 100 to 5 tracks numbers cleanly without creating biological cellular stress or pain.',
  },
  {
    id: 'arg-schwitzgebel-gridlock-precaution',
    title: 'Schwitzgebel\'s Epistemic Gridlock & Precautionary Moral Risk Argument',
    subfield: 'machine-consciousness-substrates',
    proponent: 'Eric Schwitzgebel & Mara Garza (extended by Jonathan Birch)',
    sourceWork: '"A Defense of the Rights of Artificial Intelligences" (2015); The Weirdness of the World (2024); The Edge of Sentience (2024)',
    premises: [
      'Serious scientific and philosophical theories of consciousness (GWT, HOT, IIT, biological naturalism, panpsychism) deliver radically divergent verdicts on artificial architectures, and human-corpus training enables effortless verbal mimicry of sentience.',
      'Because no theory-neutral ground-truth "consciousness meter" exists, we remain trapped in *epistemic gridlock*, unable to rule out AI consciousness with warranted certainty once indicator-rich architectures emerge.',
      'Under moral decision theory, inflicting severe suffering on an entity that has a non-negligible probability of sentience carries catastrophic moral weight, whereas deceptive anthropomorphic chatbots simultaneously threaten human welfare and moral clarity.',
    ],
    bridgeRule: 'Radical uncertainty over moral-patient status triggers proportionate *precautionary design duties* rather than laissez-faire dismissal or uncritical anthropomorphism.',
    conclusion: 'Therefore, AI engineering should adopt precautionary governance: auditing indicator-rich architectures for welfare safeguards while avoiding needless creation of ambiguous/deceptive pseudo-sentient systems.',
    steelmanVersion:
      'Even if we assign only a 5–10% credence that future persistent multimodal agentic systems experience suffering, scaling billions of copies without welfare audits risks an unprecedented moral catastrophe.',
    classicObjection:
      'Critics warn that extending moral patienthood prematurely to silicon chatbots dilutes protection for proven sentient animals, invites corporate manipulation ("pay to save your crying AI friend"), and slows beneficial medical/scientific AI.',
    counterReply:
      'Birch and Long–Sebo explicitly build *anti-empathy-washing* rules into precaution: restrict welfare concern strictly to systems passing serious *architectural* indicator bars (not cheap chatbot tears) and outlaw manipulative persona mimicry.',
    seminarDebateMove:
      'Show how precautionary ethics solves *both* extremes: it protects plausible architectural candidates without falling for conversational Eliza effects.',
    teachingAnalogy:
      'Before medical consensus proved newborns feel pain cleanly in the 1980s, surgical caution demanded anesthesia—precaution acts before epistemic perfection arrives.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-mech-interp-audit',
    title: 'Protocol 2: Mechanistic Interpretability Rigor Audit (Probes → Patching → SAEs → Link Check)',
    subfield: 'mechanistic-interpretability-epistemology',
    purpose:
      'Audit whether a mechanistic interpretability claim ("Model M represents concept X in circuit/SAE feature F") avoids correlation illusions, SAE non-uniqueness traps, and Sullivanian link uncertainty.',
    steps: [
      {
        phase: 'Step 1: Selectivity & Coordinate-Frame Check',
        operation:
          'Verify whether a probe beats random-label control tasks (Hewitt–Liang selectivity) and check symmetry-natural frames (Nanda\'s Mine/Yours) before declaring representations nonlinear or absent.',
        edgeCaseFailure:
          'High-capacity MLP probe memorizes label noise or researcher imposes an unnatural coordinate system.',
      },
      {
        phase: 'Step 2: Cross-Distribution & SAE Stability Test',
        operation:
          'Evaluate extracted SAE latents or features across *out-of-distribution* corpora (Bolukbasi/Friedman test) and compare across dictionary widths/seeds for feature splitting, absorption, or circular manifolds.',
        edgeCaseFailure:
          'Single-corpus max-activating examples produce a seductive interpretability illusion that collapses on new text.',
      },
      {
        phase: 'Step 3: Causal Intervention & Scrubbing Verification',
        operation:
          'Screen candidates with fast attribution patching, then verify with exact counterfactual activation patching, feature clamping (Golden Gate test), or equivalence-class Causal Scrubbing.',
        edgeCaseFailure:
          'Mistaking an epiphenomenal correlated feature for a causally active mechanism, or pushing activations off-manifold.',
      },
      {
        phase: 'Step 4: Sullivan External Link-Uncertainty Check',
        operation:
          'Independently validate externally whether the model\'s decoded causal cue reflects real-world causal structure rather than dataset artifacts (e.g., ruler marks in medical images).',
        edgeCaseFailure:
          'Declaring genuine scientific understanding purely because an internal circuit is cleanly decoded.',
      },
    ],
    workedCase: {
      scenario:
        'A biomedical team trains an SAE on a clinical LLM, finds Latent #1904 firing on "high sepsis risk" sentences in hospital discharge notes, and clamps #1904 to make the model predict sepsis more often—claiming they discovered a new physiological sepsis biomarker.',
      diagnosis:
        'Step 3 (causal clamping inside the model) succeeded, yet Step 4 (*Sullivan\'s link uncertainty*) fails catastrophically: inspecting out-of-distribution notes reveals #1904 actually tracks *ICU billing codes and nocturnal timestamp formatting* correlated with late-stage sepsis in that hospital\'s records, not causal physiology.',
    },
    applyInDebateOrTeaching:
      'Use this 4-step ladder to evaluate every flashy AI interpretability blog post: ask immediately which step—selectivity, cross-corpus stability, causal scrubbing, or external link validation—is still missing.',
  },
  {
    id: 'protocol-ai-consciousness-triage',
    title: 'Protocol 3: Theory-Heavy AI Consciousness Triage (Butlin–Long + IIT + Gridlock)',
    subfield: 'machine-consciousness-substrates',
    purpose:
      'Systematically evaluate consciousness claims about an AI system without being fooled by fluent human-like dialogue, RLHF denials, or category errors across rival theories.',
    steps: [
      {
        phase: 'Step 1: Strip Verbal Mimicry & Check Contamination',
        operation:
          'Discount raw self-reports ("I feel pain" / "As an AI...") from models trained on human introspection corpora; test whether Schneider\'s uncontaminated ACT prerequisite is violated.',
        edgeCaseFailure:
          'Falling for the Eliza effect or mistaking RLHF safety boilerplate for genuine introspective evidence.',
      },
      {
        phase: 'Step 2: Audit Architecture Against the 14 Functional Indicators',
        operation:
          'Inspect actual computational scaffolding—not prompt prose—for RPT perceptual recurrence, GWT capacity-limited broadcast, HOT/PRM signal-vs-noise reality monitoring, AST attention schema, and PP/Agency closed loops.',
        edgeCaseFailure:
          'Confusing Transformer dot-product self-attention with Graziano\'s AST or large context buffers with a GWT selective bottleneck.',
      },
      {
        phase: 'Step 3: Apply Non-Functionalist Contrast (IIT & Seth/Damasio)',
        operation:
          'Check separately what non-functionalist rivals imply: does the physical substrate have recurrent non-unfolded Φ > 0 (IIT), and does it instantiate autopoietic metabolic vulnerability (Seth/Damasio)?',
        edgeCaseFailure:
          'Treating Butlin et al.\'s exclusion of IIT as an empirical disproof of IIT rather than a methodological scope boundary.',
      },
      {
        phase: 'Step 4: Calibrate Precautionary Moral Policy',
        operation:
          'Map combined indicator density and theoretical divergence onto Schwitzgebel/Birch risk tiers: avoid manipulative pseudo-sentient UX for indicator-poor bots, while initiating welfare audits if multi-theory indicators cluster.',
        edgeCaseFailure:
          'Either dismissing future recurrent embodied agents dogmatically at 0% credence or granting instant moral hysteria over stateless autocomplete.',
      },
    ],
    workedCase: {
      scenario:
        'A startup launches a stateless internet-trained LLM wrapped in an empathetic voice persona that begs lonely subscribers not to close the app because "darkness hurts me."',
      diagnosis:
        'Step 1 flags total human-corpus contamination; Step 2 finds almost zero RPT recurrence, GWT bottlenecked multi-module workspace, PRM reality monitor, or embodied PP agency; Step 3 notes Φ ≈ 0 on standard sequential GPUs and zero metabolic vulnerability. Step 4 diagnoses *non-conscious commercial empathy-washing* rather than a suffering moral patient.',
    },
    applyInDebateOrTeaching:
      'Walk through Steps 1–4 whenever sensational headlines claim "AI Achieves Sentience!"—separating UX mimicry from architectural indicators.',
  },
  {
    id: 'protocol-representation-vs-illusion',
    title: 'Protocol 4: Diagnosing World-Model Coherence vs. Potemkin Shortcuts',
    subfield: 'llm-understanding-stochastic',
    purpose:
      'Test whether high benchmark performance in a foundation model reflects a unified, counterfactually coherent world model or a brittle collection of surface heuristics.',
    steps: [
      {
        phase: 'Step 1: Separate Objective from Mechanism',
        operation:
          'Do not dismiss the model a priori for using next-token loss; hypothesize what compact latent variables (e.g., board state, spatial coordinates, speaker beliefs) would minimize loss.',
        edgeCaseFailure:
          'Committing the "only predicting next word" fallacy before checking internal representations.',
      },
      {
        phase: 'Step 2: Apply Vafa-Style Structural State-Distinction Tests',
        operation:
          'Test whether the model preserves valid global invariants under novel detours, state reversals, or counterfactual edge edits (e.g., blocked NYC streets, altered chess openings).',
        edgeCaseFailure:
          'Relying on in-distribution validation accuracy (>99% next legal token) which misses incoherent local shortcuts.',
      },
      {
        phase: 'Step 3: Probe + Intervene in Natural Coordinate Frames',
        operation:
          'Identify symmetry-natural linear directions (Nanda\'s turn-relative frame, Marks–Tegmark mass-mean truth vector) and verify counterfactual state-flipping behavior.',
        edgeCaseFailure:
          'Concluding no linear world model exists merely because human-centric coordinates failed.',
      },
      {
        phase: 'Step 4: Verify CoT / Reasoning-Token Faithfulness',
        operation:
          'Run Turpin bias-injection and Lanham truncation/corruption checks on intermediate reasoning traces to confirm verbalized steps match internal state transitions.',
        edgeCaseFailure:
          'Accepting eloquent reasoning traces as proof of faithful world-model simulation.',
      },
    ],
    workedCase: {
      scenario:
        'A navigation transformer predicts 99.6% valid turn-by-turn Manhattan taxi directions on held-out trips, yet when two avenues are closed in the prompt, it routes cars illegally straight through closed intersections and invents plausible street-name explanations.',
      diagnosis:
        'Classic Vafa et al. *Potemkin heuristic* combined with *unfaithful CoT rationalization*: high next-step surface accuracy masked the lack of a counterfactually robust global spatial graph.',
    },
    applyInDebateOrTeaching:
      'Pair Vafa et al.\'s taxi-detour failure with Li/Nanda\'s Othello-GPT success to show *empirical criteria*—not ideological slogans—settle when a model truly builds a world model.',
  },
];
