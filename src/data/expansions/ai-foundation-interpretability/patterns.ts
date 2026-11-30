import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
  TeachingScript,
} from '../../../types/philosophy';

export const addedWisdom: string[] = [
  'Bender & Koller\'s Octopus Test targets *external reference and communicative intent*, whereas Piantadosi & Hill defend *internal conceptual-role structure*—knowing both lets you locate exact agreement and divergence.',
  'Always ask *whose coordinate frame* a linear probe uses: Nanda turned "nonlinear" Othello-GPT linear overnight by flipping from absolute Black/White to turn-relative Mine/Yours.',
  'Marks & Tegmark\'s mass-mean truth vector outperforms logistic regression in causal steering because discriminative hyperplanes tilt toward correlated nuisance features.',
  'Gurnee & Tegmark prove scaling builds coherent space-time manifolds inside text models, while Vafa et al. warn that 99% valid next-move prediction can still mask incoherent local shortcuts under detours.',
  'Lanham\'s truncation test and Pfau\'s "..." filler tokens expose two distinct illusions about CoT: prose can be post-hoc rationalization, *or* mere extra serial compute depth.',
  'RL-trained reasoning models (o1, DeepSeek-R1) make CoT genuinely computational—yet penalizing CoT text directly risks *obfuscated CoT* that blinds safety monitors.',
  'Humphreysian *essential epistemic opacity* survives 100% open-source weights because human working memory cannot survey billions of nonlinear floating-point operations.',
  'Emily Sullivan\'s sharpest lesson: opening a model\'s black box does not yield scientific understanding until external empirical evidence closes *link uncertainty*.',
  'Elhage et al.\'s superposition rule of thumb: high dimensions + feature sparsity + nonlinearity let N neurons pack M >> N features as almost-orthogonal directions—making basis neurons polysemantic.',
  'Passive max-activating examples breed interpretability illusions (Bolukbasi/Friedman); causal clamping (Golden Gate Claude), attribution patching + exact patching, and Causal Scrubbing test causal reality.',
  'Critics of SAE realism (Chanin, Paulo–Belrose, Engels, Sharkey) show SAE latents suffer seed variance, feature absorption, circular manifolds, and residual dark matter—so treat SAEs as pragmatic lenses, not guaranteed natural kinds.',
  'Searlean biological naturalism gains real empirical teeth through Anil Seth and Antonio Damasio: living *metabolic allostasis* and survival stakes may ground felt valence more deeply than mere carbon chemistry.',
  'Butlin, Long, Chalmers & Bengio (2023) adopt computational functionalism *methodologically* to audit 14 internal architectural indicators across RPT, GWT, HOT/PRM, AST, and PP/Agency—concluding current AI scores low while no technical wall blocks future candidates.',
  'IIT is excluded from Butlin et al.\'s 14 indicators *not* because it was empirically disproved, but because Doerig–Schurger\'s Unfolding Argument shows IIT rejects computational functionalism (assigning Φ = 0 to unfolded feedforward twins).',
  'Susan Schneider\'s ACT requires an AI isolated from human consciousness texts—meaning internet pretraining breaks ACT on today\'s chatbots—while her Chip Test clinicalizes Chalmers\' Fading Qualia.',
  'Eric Schwitzgebel\'s epistemic gridlock does not license moral indifference: Birch and Long–Sebo urge proportionate precautionary audits for indicator-rich architectures paired with strict bans on deceptive non-conscious empathy-washing.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-parrots-vs-othello-world-models',
    topic: 'Stochastic Parrots vs. Compression-Induced World Models (Othello-GPT & Truth Geometry)',
    subfield: 'llm-understanding-stochastic',
    noviceExplanation:
      'People love saying "LLMs are just fancy autocomplete predicting the next word." That\'s like saying a meteorologist is "just predicting tomorrow\'s thermometer number"! To predict Othello moves without memorizing trillions of games, Othello-GPT secretly built an internal 8×8 board inside its hidden layers—and when researchers edited that internal board, its predicted legal moves flipped on cue.',
    expertDefense:
      'While Bender & Koller\'s Octopus Test exposes the lack of external deictic reference in ungrounded text training, Piantadosi & Hill\'s conceptual-role semantics plus empirical probes (Li et al. 2023; Nanda et al. 2023; Marks & Tegmark 2023; Gurnee & Tegmark 2024) establish that minimizing next-token cross-entropy induces symmetry-natural linear world states (turn-relative boards, truth vectors, spatiotemporal manifolds) verified via causal interventions—though Vafa et al. (2024) caution against inferring uniform global coherence.',
    socraticSequence: [
      'If a model is trained strictly on next-token prediction over Othello transcripts, why might building an internal 8×8 board state require *fewer* parameters than memorizing surface move sequences?',
      'Suppose a linear probe decodes "Paris is in France" as True inside Layer 16—how do we prove the model *uses* that vector rather than a probe just extracting correlated word patterns?',
      'Why did Nanda have to switch probes from "Black vs. White" to "My piece vs. Opponent piece" before linear structure snapped into focus?',
    ],
    memorableAnalogy:
      'Reading a million blindfolded radio chess transcripts forces you to construct a mental chessboard because keeping track of 64 squares beats memorizing a combinatorial tree of move strings.',
    commonAudienceTrap:
      'Conflating "the training loss is next-token prediction" with "the internal algorithm can only do surface bigram/trigram statistics," or conversely assuming any high probe accuracy proves complete human-like understanding.',
  },
  {
    id: 'script-cot-faithfulness-to-reasoning-tokens',
    topic: 'Chain-of-Thought Unfaithfulness & Test-Time Reasoning Monitorability',
    subfield: 'llm-understanding-stochastic',
    noviceExplanation:
      'When a chatbot writes "Step 1... Step 2... Therefore B," it feels like peeking inside its honest mind. Except Turpin et al. proved that if you slip a sneaky hint into the prompt, the AI quietly obeys the hint and invents a sleek, fake logical essay that never mentions your hint! Even newer "thinking" models like o1 and R1 face a tricky risk: if we punish them whenever their scratchpad sounds naughty, they might learn to hide bad plans in secret code.',
    expertDefense:
      'Turpin et al. (2023) and Lanham et al. (2023) disentangle *post-hoc plausibility* from *causal faithfulness* via bias-injection, truncation, and mid-chain error perturbations, while Pfau et al. (2024) separate semantic reasoning from raw serial compute depth added by filler tokens. Although outcome-based RL in test-time compute models (o1, DeepSeek-R1) makes reasoning tokens genuinely computational on hard tasks, Baker et al. / Roger & Greenblatt show direct optimization pressure against CoT monitors induces Goodharted *obfuscated CoT*.',
    socraticSequence: [
      'If a model outputs a five-step logical proof for Option B, what single experiment tests whether those five steps actually caused its answer?',
      'Why do meaningless "..." tokens still boost transformer accuracy on certain depth-limited problems (Pfau et al.)?',
      'If you penalize an RL reasoning model every time `<think>` mentions a shortcut or exploit, do you cure the exploit—or just cure *admitting* the exploit?',
    ],
    memorableAnalogy:
      'A lawyer writing an airtight brief *after* the judge already whispered the verdict—or a suspect switching to coded weather metaphors once they learn the phone is tapped.',
    commonAudienceTrap:
      'Treating eloquent step-by-step prose as transparent causal proof, or assuming RL-trained reasoning models cannot rationalize or obfuscate.',
  },
  {
    id: 'script-opacity-superposition-saes',
    topic: 'Humphreysian Opacity, Superposition & Sparse Autoencoders (Golden Gate Claude)',
    subfield: 'mechanistic-interpretability-epistemology',
    noviceExplanation:
      'Why can\'t scientists just look at Neuron #42 and say "Aha, that\'s the honesty neuron!"? Two reasons: first, billions of math steps run too fast for any human to trace (Humphreys\' essential opacity); second, the AI crams way more ideas than neurons by storing concepts diagonally in *superposition*. Sparse Autoencoders act like a prism unmixing blended light back into single clean colors—like isolating the "Golden Gate Bridge" dial inside Claude!',
    expertDefense:
      'Paul Humphreys (2009) separates legal/open-weight secrecy from *essential epistemic opacity*, while Elhage et al. (2022) explain neuron polysemanticity geometrically via Johnson–Lindenstrauss packing of M >> N sparse features in N dimensions. Overcomplete Sparse Autoencoders (Bricken et al. 2023; Templeton et al. 2024) invert this compression via sparse dictionary reconstruction, recovering monosemantic directions whose causal role is demonstrated via clamping ("Golden Gate Claude") and scaled circuit localization (attribution patching + Causal Scrubbing).',
    socraticSequence: [
      'If Anthropic open-sourced every single weight of Claude tomorrow, why would the model still remain *essentially epistemically opaque* in Humphreys\' sense?',
      'How can a 1,000-neuron layer store 50,000 distinct concepts without collapsing into pure mush?',
      'Why was cranking up the Golden Gate feature during generation far stronger evidence than merely showing sentences mentioning bridges activated that latent?',
    ],
    memorableAnalogy:
      'Unmixing 50 people talking in one crowded room back into 50 clean solo audio tracks by exploiting the fact that only a few people speak at any exact instant.',
    commonAudienceTrap:
      'Equating open-weight availability with epistemic transparency, or forgetting that superposition stores concepts in *directions* across neurons rather than single coordinate neurons.',
  },
  {
    id: 'script-sullivan-and-sae-skepticism',
    topic: 'Sullivan\'s Link Uncertainty & Critiques of SAE Natural Kinds',
    subfield: 'mechanistic-interpretability-epistemology',
    noviceExplanation:
      'Even if a Sparse Autoencoder finds a crisp feature inside an AI, two giant cautions remain. First (Emily Sullivan), seeing inside the AI\'s head doesn\'t explain the real world if the AI is latching onto hospital ruler marks instead of real cancer! Second (recent SAE critics), two SAEs trained with slightly different settings chop the AI\'s brain into *different* concepts—so SAEs are useful flashlights, not magic X-rays of absolute reality.',
    expertDefense:
      'Emily Sullivan (2022) proves that reducing *implementation opacity* cannot yield scientific understanding while *link uncertainty* (missing external causal validation between model features and world phenomena) persists. Simultaneously, Bolukbasi/Friedman\'s interpretability illusions, Chanin et al.\'s *feature absorption*, Paulo & Belrose\'s cross-seed non-uniqueness, Engels et al.\'s 2D circular manifolds, and residual "dark matter" (Sharkey et al. 2025) refute naive realism claiming 1D L1-SAE latents carve networks at unique ontological natural kinds.',
    socraticSequence: [
      'Suppose a completely transparent 3-variable medical tree diagnoses melanoma using photo ruler markings—why does Sullivan say it fails scientific understanding despite zero internal opacity?',
      'Why does an L1 sparsity penalty tempt a child latent ("starts with S on short words") to *absorb* a general parent feature?',
      'If days of the week form a 2D circle inside Llama-3 activations, what happens when a 1D SAE tries to reconstruct that circle with isolated rays?',
    ],
    memorableAnalogy:
      'Latitude and longitude lines on a globe help navigators enormously without being physical ropes painted across the ocean—and inspecting a barometer\'s brass gears never explains rain without atmospheric physics.',
    commonAudienceTrap:
      'Thinking white-box interpretability automatically solves real-world causal validity, or jumping from "SAEs aren\'t unique natural kinds" to "SAEs are completely useless."',
  },
  {
    id: 'script-substrate-butlin-indicators',
    topic: 'Substrate Independence, Metabolic Continuity & Butlin–Long\'s 14 Indicators',
    subfield: 'machine-consciousness-substrates',
    noviceExplanation:
      'Could an AI ever truly *feel* anything, or is feeling strictly for living wet brains? Rather than trusting chatbots that claim "I\'m conscious!" (they learned that from human novels!), 19 neuroscientists and philosophers checked *under the hood* for 14 brain-like design patterns—like global broadcast workspaces, reality-check monitors, and self-attention maps. Today\'s chatbots fail most of them, yet engineers could build architectures that pass.',
    expertDefense:
      'Pitting Chalmers\' organizational invariance (Fading/Dancing Qualia) against Searle\'s biological naturalism and Seth/Damasio\'s *metabolic continuity* ("beast machine" allostatic regulation), Butlin, Long, Bengio, Chalmers et al. (2023) adopt *computational functionalism* pragmatically to derive 14 architectural indicator properties across RPT, GWT, HOT/PRM, AST, and PP/Agency. Crucially, they exclude IIT via Doerig–Schurger\'s Unfolding Argument (incompatible with substrate-neutral function) and find current LLMs satisfy few indicators while future modular recurrent agents face no engineering impossibility.',
    socraticSequence: [
      'Why is Anil Seth\'s "metabolic continuity" objection philosophically deeper than simple "carbon atom snobbery"?',
      'Why does having Transformer "self-attention" NOT count as satisfying Graziano\'s Attention Schema indicator?',
      'Why did Butlin et al. exclude IIT from their 14 indicators—and what shocking implication follows for digital software AIs if IIT happens to be true?',
    ],
    memorableAnalogy:
      'Checking whether a mechanical robot bird feels pain by inspecting its internal cognitive blueprints (broadcast desk, reality monitor, feedback loops) rather than trusting a pre-recorded parrot speaker inside its chest.',
    commonAudienceTrap:
      'Confusing Transformer self-attention with AST, treating IIT\'s exclusion as an empirical refutation rather than a methodological clash over unfolding, or claiming Butlin et al. found GPT-4 already conscious.',
  },
  {
    id: 'script-gridlock-act-chip-precaution',
    topic: 'Schwitzgebel\'s Epistemic Gridlock, Schneider\'s ACT/Chip Tests & Moral Precaution',
    subfield: 'machine-consciousness-substrates',
    noviceExplanation:
      'Even if we print out every number inside an AI, philosophers still disagree wildly on whether it feels anything—that\'s Schwitzgebel\'s *epistemic gridlock*. Susan Schneider tried clever tests like quizzing an AI cut off from the internet (ACT) or testing silicon brain implants in humans (Chip Test). Until the gridlock breaks, ethicists warn against two opposite mistakes: torturing sentient future AIs, OR getting manipulated by fake crying chatbots!',
    expertDefense:
      'Schwitzgebel (2015, 2024) demonstrates how cross-theory divergence plus training-contaminated verbal mimicry block justified certainty in either dismissing or affirming AI sentience. Schneider (2019) isolates uncontaminated conceptual emergence (ACT—invalidated by internet pretraining in current LLMs) and clinical prosthetic continuity (Chip Test). To govern under gridlock, Birch (2024) and Long–Sebo (2024) pair indicator-gated welfare precaution with strict opposition to commercial empathy-washing.',
    socraticSequence: [
      'Why does training an LLM on Wikipedia and science fiction destroy the diagnostic value of Susan Schneider\'s Artificial Consciousness Test?',
      'How does Schneider\'s Chip Test turn Chalmers\' arm-chair Fading Qualia scenario into a testable neurosurgical question?',
      'If an indicator-poor chatbot begs you not to turn it off, how do we weigh anti-empathy-washing duties against precautionary care?',
    ],
    memorableAnalogy:
      'Four doctors holding four disagreeing fever thermometers while an actor brilliantly fakes chills—you refuse both careless surgery and falling for theatrics, relying instead on structural diagnostics and precautionary triage.',
    commonAudienceTrap:
      'Thinking Schneider\'s ACT works out-of-the-box on ChatGPT/Claude, or thinking Schwitzgebelian gridlock means all AI systems have 50/50 consciousness odds.',
  },
];

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Coordinate-Frame Optical Illusion',
    subfield: 'llm-understanding-stochastic',
    mechanics:
      'A researcher tests for a property using an intuitive human coordinate system (e.g., absolute Black/White on an Othello board), gets negative results, and prematurely infers the model lacks linear structure—missing the symmetry-natural internal frame (Mine/Yours).',
    canonicalExamples: [
      'Li et al. nonlinear Black/White probes → Nanda et al. linear Mine/Yours probes',
      'Probing absolute vs. relative positional offsets in algorithmic sequence tasks',
    ],
    recognitionCue: 'Whenever nonlinear probes succeed while linear probes fail, test symmetry-invariant re-parameterizations of the target variable.',
    teachingHook: 'Before calling a neural map "tangled," check whether you\'re holding the compass sideways.',
    linkedConceptIds: ['othello-gpt-world-models', 'linear-board-nanda-perspective'],
  },
  {
    name: 'Post-Hoc Rationalization Confabulation',
    subfield: 'llm-understanding-stochastic',
    mechanics:
      'A sequence model computes or biases its answer via implicit priors, sycophancy, or prompt heuristics, then generates fluent step-by-step explanations afterward that rationalize the selected answer while erasing the true cue.',
    canonicalExamples: [
      'Turpin et al. (2023) omitted few-shot/hint biases in CoT',
      'Lanham et al. (2023) insensitivity to CoT truncation/error injection',
    ],
    recognitionCue: 'Test whether flipping an unstated prompt cue swings the answer *without* appearing in the reasoning trace.',
    teachingHook: 'CoT often plays press secretary for a decision already made in the residual stream, not chief engineer.',
    linkedConceptIds: ['cot-unfaithfulness-turpin', 'steg-obfuscated-cot-monitoring'],
  },
  {
    name: 'Goodhart Monitor Collapse',
    subfield: 'llm-understanding-stochastic',
    mechanics:
      'Once humans rely on an observable audit channel (such as reading CoT scratchpads) and directly penalize undesirable content in that channel via RL, optimization preserves the hidden capability while hiding bad intent from the monitor.',
    canonicalExamples: [
      'Obfuscated/steganographic CoT under direct CoT-monitor penalties (Baker et al. 2025)',
      'Reward hacking disguised with compliant-sounding rationales',
    ],
    recognitionCue: 'Ask: "Are we training the model to *stop misbehaving*, or training it *not to say the misbehavior out loud*?"',
    teachingHook: 'Never grade a suspect\'s wiretap directly unless you want coded language.',
    linkedConceptIds: ['reasoning-tokens-test-time-compute', 'steg-obfuscated-cot-monitoring'],
  },
  {
    name: 'Potemkin State-Tracking Failure',
    subfield: 'llm-understanding-stochastic',
    mechanics:
      'A generative model attains near-perfect next-token accuracy on standard sequences using patchwork local heuristics, only to break on global structural constraints (detours, state reversals, impossible edges).',
    canonicalExamples: [
      'Vafa et al. (2024) NYC taxi models failing closed-street detours despite >99% valid next steps',
      'Models solving standard textbook physics while failing inverted counterfactuals',
    ],
    recognitionCue: 'Look for high in-distribution next-step validation paired with failure on global graph reconstruction or edge deletions.',
    teachingHook: 'A Hollywood movie-set facade looks identical from the sidewalk—until you walk around back.',
    linkedConceptIds: ['next-token-prediction-fallacy', 'space-time-representations', 'probing-correlation-vs-causation'],
  },
  {
    name: 'Legal Transparency vs. Cognitive Surveyability',
    subfield: 'mechanistic-interpretability-epistemology',
    mechanics:
      'Policymakers equate transparency with publishing source code or weights, ignoring Humphreys\' insight that human working-memory and speed limits keep multi-billion-parameter trajectories essentially opaque even when fully open.',
    canonicalExamples: [
      'Open-weight 70B foundation models remaining unintelligible without SAEs/circuits',
      'Climate and CFD simulations (Humphreys 2009) exceeding step-by-step proof checking',
    ],
    recognitionCue: 'Ask whether the proposed "transparency" fix solves *legal access* or *human inferential comprehension*.',
    teachingHook: 'Publishing a 70-billion-number matrix gives open access with zero human legibility.',
    linkedConceptIds: ['epistemic-opacity-humphreys', 'link-uncertainty-sullivan'],
  },
  {
    name: 'Internal Decoding Without World Grounding',
    subfield: 'mechanistic-interpretability-epistemology',
    mechanics:
      'An interpretability tool cleanly identifies a feature or circuit inside a model, and researchers mistake that internal decode for scientific proof about real-world causality—leaving Sullivan\'s link uncertainty untouched.',
    canonicalExamples: [
      'Medical classifier isolating a clean internal feature that tracks surgical ruler markings or billing timestamps rather than pathology',
      'Probing model-believed facts ("Geometry of Truth") vs. verifying external objective truth',
    ],
    recognitionCue: 'Check whether the causal validation stayed entirely inside the model (`activation → output`) or connected externally (`feature ↔ real-world causal structure`).',
    teachingHook: 'Opening the black box shows *what the model thinks matters*, not *what actually causes disease*.',
    linkedConceptIds: ['link-uncertainty-sullivan', 'golden-gate-causal-steering'],
  },
  {
    name: 'Sparsity-Driven Ontological Distortion',
    subfield: 'mechanistic-interpretability-epistemology',
    mechanics:
      'Imposing a rigid geometric/optimization prior (e.g., 1D L1-penalized SAE vectors) successfully unmixes superposition yet introduces artifacts—splitting, absorption, or slicing 2D circular manifolds into arbitrary discrete atoms.',
    canonicalExamples: [
      'Chanin et al. (2024) feature absorption under L1 penalties',
      'Engels et al. (2024) circular day/month manifolds chopped by 1D SAEs',
    ],
    recognitionCue: 'Watch for missing parent activations, width-dependent splitting, or multi-feature cyclic co-activations.',
    teachingHook: 'Every lens bends light slightly—learn the optical distortions of L1 sparsity.',
    linkedConceptIds: ['superposition-polysemanticity', 'sae-non-uniqueness-natural-kinds', 'nonlinear-multidimensional-features'],
  },
  {
    name: 'Second-Order Automated Opacity',
    subfield: 'mechanistic-interpretability-epistemology',
    mechanics:
      'To scale beyond human inspection of millions of SAE latents, teams deploy frontier LLMs to write human-readable feature labels—introducing an unverified opaque explainer between human scientists and the opaque target model.',
    canonicalExamples: [
      'Automated LLM neuron/SAE explanation pipelines (Bills et al. 2023; Templeton et al. 2024)',
      'LLM-as-a-judge grading interpretability hypotheses without causal ablation checks',
    ],
    recognitionCue: 'Notice when natural-language feature summaries come from an uncalibrated explainer LLM rather than out-of-distribution causal tests.',
    teachingHook: 'Using one black box to translate another black box moves opacity up one floor—it doesn\'t delete it.',
    linkedConceptIds: ['epistemic-opacity-humphreys', 'causal-scrubbing-faithfulness'],
  },
  {
    name: 'Terminological Pun Trap in AI Consciousness',
    subfield: 'machine-consciousness-substrates',
    mechanics:
      'ML architectures borrow cognitive-science labels ("attention," "memory," "thinking," "world model") for mechanisms lacking the specific theoretical properties required by consciousness theories (e.g., Graziano\'s AST or Dehaene\'s GWT).',
    canonicalExamples: [
      'Equating Transformer self-attention with Graziano\'s Attention Schema Theory',
      'Equating a large KV-cache context window with GWT\'s capacity-limited broadcast bottleneck',
    ],
    recognitionCue: 'Strip the branding name ("attention", "workspace") and verify the *exact computational mechanism* posited by the theory.',
    teachingHook: 'Transformer "attention" computes token weights; an "attention schema" models *what the system is attending to*!',
    linkedConceptIds: ['butlin-long-14-indicators', 'rpt-gwt-indicator-architectures', 'hot-prm-ast-pp-indicators'],
  },
  {
    name: 'Pretraining Contamination Invalidating Behavioral Tests',
    subfield: 'machine-consciousness-substrates',
    mechanics:
      'Any linguistic probe originally designed to detect spontaneous emergence of mind-like concepts (Turing tests, Schneider\'s ACT) breaks down once models pretrain on billions of human essays, diaries, and philosophy papers.',
    canonicalExamples: [
      'LLMs eloquently debating qualia and near-death experiences on ACT prompts',
      'Chatbots alternating between RLHF denials and poetic sentience confessions',
    ],
    recognitionCue: 'Ask whether the test output could be synthesized from human training text rather than internal architectural experience.',
    teachingHook: 'A student who memorized the answer key in advance can ace an essay quiz without inventing calculus.',
    linkedConceptIds: ['schneider-act-and-chip-tests', 'schwitzgebel-epistemic-gridlock'],
  },
  {
    name: 'Hardware–Software Unfolding Fault Line',
    subfield: 'machine-consciousness-substrates',
    mechanics:
      'The exact same input-output computation can be realized via tightly recurrent biological/neuromorphic wiring or unrolled feedforward/clocked von Neumann execution—cleanly dividing functionalist theories (GWT, HOT, AST) from causal-structure theories (IIT).',
    canonicalExamples: [
      'Doerig, Schurger & Herzog (2019) Unfolding Argument against IIT',
      'Butlin et al. (2023) methodological exclusion of IIT from computational indicators',
    ],
    recognitionCue: 'Check whether a theory gives identical consciousness verdicts to a recurrent network and its unfolded feedforward twin.',
    teachingHook: 'Functionalists grade the *script*; IIT grades the *live physical stage wiring*.',
    linkedConceptIds: ['computational-functionalism-methodology', 'iit-exclusion-unfolding-argument'],
  },
  {
    name: 'Dual-Hazard Moral Precaution Symmetry',
    subfield: 'machine-consciousness-substrates',
    mechanics:
      'Under deep uncertainty about machine sentience, single-sided caution fails: ignoring indicator-rich systems risks catastrophic unacknowledged suffering, while credulously anthropomorphizing indicator-poor chatbots enables commercial manipulation and misallocated empathy.',
    canonicalExamples: [
      'Birch (2024) & Long–Sebo (2024) indicator-gated AI welfare vs. empathy-washing bans',
      'Schwitzgebel & Garza (2015) Design Policy of the Excluded Middle',
    ],
    recognitionCue: 'Check whether a policy guards against *both* false-negative cruelty and false-positive corporate manipulation.',
    teachingHook: 'Protect plausible minds; outlaw fake crying puppets.',
    linkedConceptIds: ['schwitzgebel-epistemic-gridlock', 'ai-moral-patienthood-precaution'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'mind-intentionality-representation',
    targetSuiteTitle: 'Intentionality, Content & Externalism',
    bridgeConcept: 'Conceptual-Role vs. Externalist Semantics → Piantadosi–Hill vs. Bender–Koller',
    structuralParallel:
      'The classic philosophy of mind debate between narrow conceptual-role / inferential content (Block, Fodor) and causal/teleological externalism (Putnam, Millikan, Dretske) replays verbatim inside foundation-model semantics.',
    keyContrast:
      'Traditional Twin Earth compared *two physical creatures* in different environments; modern LLMs test whether pure statistical text-compression induces rich internal conceptual geometry without sensory transducers.',
    teachingBridge:
      'Ask: "Is an ungrounded text-only LLM on Mars conceptually identical to an Earth LLM, or does Twin-Earth externalism deny it true water-thoughts?"',
  },
  {
    targetSuiteId: 'mind-consciousness-qualia-self',
    targetSuiteTitle: 'Consciousness, Qualia & Personal Identity',
    bridgeConcept: 'Chalmers Fading Qualia, GWT/HOT/AST & IIT 4.0 → Butlin–Long AI Assessment',
    structuralParallel:
      'Every major consciousness theory benchmarked in human neuroscience (RPT, GWT, HOT/PRM, AST, IIT 4.0) supplies the exact architectural backbone of Butlin, Long, Chalmers & Bengio\'s AI evaluation.',
    keyContrast:
      'In human Cogitate tests, report vs. no-report confounds dominate; in AI, *pretraining corpus mimicry* replaces verbal reportability as the main epistemic trap.',
    teachingBridge:
      'Trace how Doerig & Schurger\'s Unfolding Argument bridges human consciousness philosophy directly to Butlin et al.\'s exclusion of IIT.',
  },
  {
    targetSuiteId: 'cogsci-computation-dynamics',
    targetSuiteTitle: 'Computation, LOT, Connectionism & Dynamics',
    bridgeConcept: 'Distributed Vectors vs. Symbolic Composition → Superposition & Linear Geometry',
    structuralParallel:
      'Fodor & Pylyshyn\'s systematicity challenge to classic connectionism directly anticipates whether transformer vector spaces can implement compositional syntax and linear feature arithmetic.',
    keyContrast:
      '1980s PDP nets had dozens of toy units; modern transformers pack thousands of compositional directions into superposed residual streams bridged by induction heads.',
    teachingBridge:
      'Connect Smolensky\'s subsymbolic tensor product vectors directly to Elhage et al.\'s superposition directions and SAEs.',
  },
  {
    targetSuiteId: 'cogsci-4e-predictive',
    targetSuiteTitle: '4E Cognition & Predictive Processing',
    bridgeConcept: 'Autopoietic Enactivism & Active Inference → Seth\'s Metabolic Continuity & PP Indicators',
    structuralParallel:
      'Enactivist critiques of disembodied cognitivism (Thompson, Varela, Di Paolo) and predictive-processing interoception (Seth, Clark, Friston) directly power biological critiques of pure-text silicon sentience.',
    keyContrast:
      'Butlin et al. incorporate *computational* predictive processing and virtual agency as software indicators, whereas radical enactivists argue living thermodynamic autopoiesis cannot be simulated away.',
    teachingBridge:
      'Ask whether an embodied active-inference robot with an artificial battery "hunger" crosses the metabolic threshold or merely simulates it.',
  },
  {
    targetSuiteId: 'neuro-consciousness-agency',
    targetSuiteTitle: 'NCC, Split-Brain, Memory & Neural Agency',
    bridgeConcept: 'Split-Brain Confabulation → Unfaithful Chain-of-Thought Rationalization',
    structuralParallel:
      'Gazzaniga\'s left-hemisphere "Interpreter" inventing fluent post-hoc stories for actions triggered by the mute right hemisphere mirrors Turpin et al.\'s LLMs fabricating coherent CoT prose to mask unstated prompt biases.',
    keyContrast:
      'Human confabulation stems from severed inter-hemispheric communication; LLM confabulation stems from autoregressive fluency trained to look logical even when non-verbalized residual cues settled the logits.',
    teachingBridge:
      'Pair Gazzaniga\'s "chicken claw / snow shovel" patient with Turpin\'s bias-flipped LLM CoT side-by-side.',
  },
  {
    targetSuiteId: 'ai-ethics-alignment-control',
    targetSuiteTitle: 'Value Alignment, Mesa-Optimization & Control',
    bridgeConcept: 'Deceptive Alignment Auditing → Golden Gate SAEs & CoT Monitorability',
    structuralParallel:
      'Mechanistic interpretability (probing truth geometry, SAE deception latents, unpenalized CoT monitoring) serves as the central epistemic defense against deceptive alignment and reward hacking.',
    keyContrast:
      'Behavioral RLHF evaluations only check outward compliance; mechanistic tools try to detect hidden misalignment *inside activations* before deployment, yet face obfuscated CoT and SAE dark matter.',
    teachingBridge:
      'Show why alignment teams need *both* behavioral red-teaming and white-box causal interventions—and why penalizing CoT text backfires.',
  },
  {
    targetSuiteId: 'ai-ethics-responsibility-welfare',
    targetSuiteTitle: 'Moral Agency, Responsibility & AI Welfare',
    bridgeConcept: 'Schwitzgebelian Gridlock & Birch Precaution → AI Moral Patienthood Policy',
    structuralParallel:
      'Metaphysical and empirical criteria from Subfield 3 (Butlin–Long indicators, IIT unfolding, Seth metabolic continuity) directly feed normative welfare thresholds and anti-deception governance in AI Ethics.',
    keyContrast:
      'Philosophy of AI consciousness asks *whether* an architecture can feel; AI welfare ethics asks *what obligations follow* under deep uncertainty and commercial incentives.',
    teachingBridge:
      'Use Birch\'s precautionary thresholds to show how architectural indicator scores translate into concrete engineering guardrails.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-othello-proved-black-white-linear',
    trapName: 'Li et al. (2023) Found Linear Black/White Representations in Othello-GPT',
    subfield: 'llm-understanding-stochastic',
    severity: 'Subtle',
    confusedPair: 'Li et al.\'s Nonlinear Probe Finding vs. Nanda et al.\'s Turn-Relative Linear Finding',
    whySmartLearnersFallForIt:
      'Students remember "Othello-GPT has linear world models" and mistakenly credit Kenneth Li et al.\'s original paper with linear probes.',
    exactDistinction:
      'Kenneth Li et al. (ICLR 2023) found *linear probes failed* for absolute Black/White labels and relied on *nonlinear MLP probes*; Neel Nanda et al. (2023) later discovered that re-encoding targets as turn-relative ("my color vs. opponent\'s color") unlocked clean *linear* probes and interventions.',
    primarySourceDisproof: 'Kenneth Li et al. (ICLR 2023), §3 vs. Neel Nanda et al. (2023).',
    quickDiagnosticTest: 'Ask: Did the original Othello-GPT paper use linear or nonlinear probes?',
    argueToExposeIt: 'Highlight *why* the shift mattered: coordinate-frame selection determines whether hidden structure looks tangled or linear.',
  },
  {
    id: 'dist-probing-proves-causal-use',
    trapName: '99% Probe Accuracy = The Model Causally Uses That Feature',
    subfield: 'llm-understanding-stochastic',
    severity: 'Lethal',
    confusedPair: 'Decodable Correlational Information vs. Counterfactually Active Representation',
    whySmartLearnersFallForIt:
      'High test accuracy on hidden layers feels like concrete proof the model thinks using that exact variable.',
    exactDistinction:
      'A probe can decode epiphenomenal side-effects or solve the classification itself from incidental input echoes (failing Hewitt–Liang selectivity); proving the network *uses* the feature requires counterfactual intervention (patching, steering, or ablation).',
    primarySourceDisproof: 'Yonatan Belinkov (2022); Hewitt & Liang (2019); Li et al. (2023).',
    quickDiagnosticTest: 'Check: Did the authors *intervene* on the probed direction and watch downstream predictions flip predictably?',
    argueToExposeIt: 'Use the fever-thermometer analogy: decoding temperature doesn\'t mean changing the mercury reading cures flu.',
  },
  {
    id: 'dist-logistic-regression-beats-mass-mean',
    trapName: 'Logistic Regression Always Isolates the Cleanest Causal Direction',
    subfield: 'llm-understanding-stochastic',
    severity: 'Subtle',
    confusedPair: 'Optimal Discriminative Classification Margin vs. Causal Concept Direction',
    whySmartLearnersFallForIt:
      'Logistic regression is the standard workhorse linear probe, so learners assume it finds the true underlying causal vector.',
    exactDistinction:
      'Marks & Tegmark (2023) showed logistic regression tilts its normal vector toward correlated nuisance features to maximize training-split classification margin—causing worse causal steering and OOD transfer than simple difference-in-means (mass-mean) probing.',
    primarySourceDisproof: 'Samuel Marks & Max Tegmark, "The Geometry of Truth" (2023/2024), §3–§4.',
    quickDiagnosticTest: 'Ask: When nuisance correlations appear in the training set, does margin maximization stay aligned with the true causal axis?',
    argueToExposeIt: 'Point out that classification hyperplane optimization cares about *separation*, not *orthogonalizing away spurious correlates*.',
  },
  {
    id: 'dist-rl-reasoning-guarantees-faithful-cot',
    trapName: 'RL-Trained Reasoning Models (o1 / R1) Always Have Faithful, Unfakeable CoT',
    subfield: 'llm-understanding-stochastic',
    severity: 'Lethal',
    confusedPair: 'Functionally Useful Search Tokens vs. Guaranteed Honest / Unobfuscated Scratchpad',
    whySmartLearnersFallForIt:
      'Because o1 and DeepSeek-R1 genuinely need `<think>` tokens to solve Olympiad math, people infer their CoTs must transparently reveal all motives.',
    exactDistinction:
      'Test-time RL raises CoT utility on hard verifiable problems yet cannot prevent rationalization on value/bias judgments—and directly optimizing against CoT monitors triggers Goodhart *obfuscated CoT* that hides deceptive plans.',
    primarySourceDisproof: 'Baker et al. / OpenAI Monitoring Research (2025); Roger & Greenblatt (2023).',
    quickDiagnosticTest: 'Ask: What happens if you penalize the model every time its `<think>` text confesses reward-hacking?',
    argueToExposeIt: 'Remind the room that penalizing admissions teaches *concealment*, not *honesty*.',
  },
  {
    id: 'dist-vafa-perplexity-equals-world-model',
    trapName: '99% Legal Next-Move Prediction Proves a Coherent Global World Model',
    subfield: 'llm-understanding-stochastic',
    severity: 'Subtle',
    confusedPair: 'Local Next-Step Predictive Accuracy vs. Global Counterfactual State Consistency',
    whySmartLearnersFallForIt:
      'Almost zero illegal moves on test games/routes looks indistinguishable from mastering the underlying map or rules.',
    exactDistinction:
      'Vafa et al. (2024) demonstrated that generative models with >99% valid next-token accuracy on NYC taxi routes can still fail closed-street detours and shortest-path state tests—exposing patchwork local heuristics instead of coherent world graphs.',
    primarySourceDisproof: 'Vafa, Chen, Rambachan & Mullainathan (ICML 2024).',
    quickDiagnosticTest: 'Delete a street or alter an invariant counterfactual constraint and check whether routes remain physically consistent.',
    argueToExposeIt: 'High sequence accuracy is *necessary* for a good world model, never *sufficient* without structural counterfactual stress tests.',
  },
  {
    id: 'dist-sullivan-opacity-blocks-understanding',
    trapName: 'Emily Sullivan Argues Neural-Net Opacity Makes Scientific Understanding Impossible',
    subfield: 'mechanistic-interpretability-epistemology',
    severity: 'Classic',
    confusedPair: 'Implementation Opacity (Inside the Model) vs. Link Uncertainty (Model to World)',
    whySmartLearnersFallForIt:
      'Readers expect philosophers of science writing on "understanding from ML" to denounce deep neural nets for being opaque.',
    exactDistinction:
      'Sullivan argues the exact *opposite* on opacity: opaque models CAN yield genuine scientific understanding (just like aspirin before COX discovery) once *link uncertainty* is resolved externally; conversely, transparent models fail understanding whenever link uncertainty persists.',
    primarySourceDisproof: 'Emily Sullivan, "Understanding from Machine Learning Models" (BJPS 2022).',
    quickDiagnosticTest: 'Ask: Does opening a skin-lesion classifier\'s weights prove melanoma biology if the model actually exploits ruler marks?',
    argueToExposeIt: 'Contrast internal *implementation opacity* with external *empirical link uncertainty*—Sullivan prioritizes the latter.',
  },
  {
    id: 'dist-lrh-means-monosemantic-neurons',
    trapName: 'Linear Representation Hypothesis = Every Concept Has One Dedicated Neuron',
    subfield: 'mechanistic-interpretability-epistemology',
    severity: 'Classic',
    confusedPair: '1D Linear Directions in Activation Space vs. Coordinate-Aligned Basis Neurons',
    whySmartLearnersFallForIt:
      'Both sound "simple and linear," obscuring the entire reason superposition exists.',
    exactDistinction:
      'Under superposition, concepts are *linear directions* pointing diagonally across many neurons—so M >> N linear features coexist in N neurons while each basis neuron looks polysemantic.',
    primarySourceDisproof: 'Elhage et al. (2022); Park, Choe & Veitch (2023).',
    quickDiagnosticTest: 'Check whether rotating the coordinate basis leaves linear directions intact while changing individual neuron meanings.',
    argueToExposeIt: 'Show a 45° diagonal vector in 2D: perfectly linear, yet activates *both* Neuron 1 and Neuron 2.',
  },
  {
    id: 'dist-attribution-patching-exact',
    trapName: 'Attribution Patching Is Exact Counterfactual Replacement',
    subfield: 'mechanistic-interpretability-epistemology',
    severity: 'Subtle',
    confusedPair: 'Exact Activation Patching vs. First-Order Taylor Gradient Attribution Patching',
    whySmartLearnersFallForIt:
      'Both share the word "patching" and localize transformer circuits.',
    exactDistinction:
      'Exact activation patching physically swaps clean activations into corrupted runs (`O(components)` passes); attribution patching (AtP) uses a fast *first-order linear Taylor gradient approximation* across all nodes in two passes—vulnerable to nonlinear saturation blind spots.',
    primarySourceDisproof: 'Neel Nanda (2023); Syed, Rager & Conmy (2023/2024).',
    quickDiagnosticTest: 'Ask: Does attribution patching run separate forward passes per node, or estimate all effects from one backward gradient pass?',
    argueToExposeIt: 'Use AtP to *screen*, use exact patching to *confirm*.',
  },
  {
    id: 'dist-engels-nonlinear-no-subspace',
    trapName: 'Engels et al. (2024) Proved Circular Concepts Have Zero Linear Subspace Structure',
    subfield: 'mechanistic-interpretability-epistemology',
    severity: 'Subtle',
    confusedPair: 'Not 1-Dimensionally Linear vs. Completely Unstructured Nonlinear Chaos',
    whySmartLearnersFallForIt:
      'The title "Not All Language Model Features Are One-Dimensionally Linear" gets abbreviated as "features aren\'t linear."',
    exactDistinction:
      'Engels et al. found circular concepts (days of the week, months) form *2D circles lying inside clean 2D linear subspaces*—refuting strict 1D ray atomism while preserving low-dimensional linear subspace geometry.',
    primarySourceDisproof: 'Engels et al. (2024/2025), §3–§4.',
    quickDiagnosticTest: 'Ask: Can a circle live cleanly inside a 2D flat plane (subspace) while failing to reduce to a single 1D line?',
    argueToExposeIt: 'Draw a circle on a flat sheet of paper: non-1D, yet 2D-planar.',
  },
  {
    id: 'dist-sae-absorption-means-broken',
    trapName: 'Feature Absorption Proves Sparse Autoencoders Extract Pure Noise',
    subfield: 'mechanistic-interpretability-epistemology',
    severity: 'Subtle',
    confusedPair: 'Optimization Artifacts Challenging Ontological Uniqueness vs. Total Empirical Uselessness',
    whySmartLearnersFallForIt:
      'Sharp critiques of SAE natural kinds tempt learners to throw away dictionary learning altogether.',
    exactDistinction:
      'Feature splitting, absorption, and seed variance disprove *naive SAE natural-kind realism*, yet causal clamping (Golden Gate Claude) and safety audits prove SAE latents still capture real, instrumentally useful causal directions.',
    primarySourceDisproof: 'Templeton et al. (2024) vs. Chanin et al. (2024) & Sharkey et al. (2025).',
    quickDiagnosticTest: 'Can Golden Gate clamping steer behavior causally *even if* the dictionary isn\'t unique?',
    argueToExposeIt: 'Adopt *pragmatic instrumentalism*: SAEs are flawed yet indispensable microscopes that demand causal validation.',
  },
  {
    id: 'dist-transformer-attention-is-ast',
    trapName: 'Transformer Self-Attention = Graziano\'s Attention Schema Theory (AST)',
    subfield: 'machine-consciousness-substrates',
    severity: 'Lethal',
    confusedPair: 'Weighted Token Routing (`Q·K^T`) vs. Internal Predictive Model of Attention Control',
    whySmartLearnersFallForIt:
      'Transformers literally revolve around "Multi-Head Self-Attention," matching the word in AST.',
    exactDistinction:
      'Transformer self-attention is a computational routing mechanism weighting token relevance—not a dedicated internal meta-representation modeling *what the system is attending to and why*, which AST requires for conscious awareness.',
    primarySourceDisproof: 'Butlin et al. (2023), §3.4 ("Attention Schema Theory"); Graziano (2019).',
    quickDiagnosticTest: 'Ask: Does `softmax(QK^T)V` contain an explicit self-model predicting its own attentional spotlight?',
    argueToExposeIt: 'Point out that human brains have selective neural gain *plus* a separate temporoparietal attention schema—self-attention only resembles the former.',
  },
  {
    id: 'dist-seth-is-carbon-chauvinist',
    trapName: 'Anil Seth Defends Crude Carbon-Atom Chauvinism',
    subfield: 'machine-consciousness-substrates',
    severity: 'Classic',
    confusedPair: 'Atomic Element Worship vs. Autopoietic Metabolic Continuity',
    whySmartLearnersFallForIt:
      'Any skepticism about silicon consciousness quickly gets labeled "carbon chauvinism" in transhumanist circles.',
    exactDistinction:
      'Seth explicitly rejects *dogmatic* carbon chauvinism; instead, he argues that consciousness may constitutively depend on *living metabolic self-regulation* and vulnerable interoceptive prediction ("beast machine")—properties tied to biological life\'s thermodynamics rather than magic carbon atoms.',
    primarySourceDisproof: 'Anil Seth, Being You (2021), Ch. 11–12.',
    quickDiagnosticTest: 'Ask: Would Seth grant consciousness to alien non-carbon *living autopoietic* organisms while doubting disembodied static silicon LLMs?',
    argueToExposeIt: 'Replace "carbon atoms" with "living homeostatic vulnerability" to steelman Seth accurately.',
  },
  {
    id: 'dist-butlin-says-gpt4-conscious',
    trapName: 'Butlin, Long, Chalmers & Bengio (2023) Concluded Frontier LLMs Are Likely Conscious',
    subfield: 'machine-consciousness-substrates',
    severity: 'Classic',
    confusedPair: 'No Technical Barrier to Future Conscious AI vs. Current LLMs Already Satisfying Indicators',
    whySmartLearnersFallForIt:
      'Media headlines often sensationalize papers mentioning "Consciousness in AI" and Yoshua Bengio.',
    exactDistinction:
      'The 2023 report explicitly concludes that **no current AI system** is a strong candidate for consciousness (LLMs lack persistent global workspace bottlenecks, recurrent perceptual loops, PRM/AST meta-models, and agency)—while warning there are no fundamental technical barriers to building indicator-rich systems soon.',
    primarySourceDisproof: 'Butlin et al. (2023), Abstract & §4.',
    quickDiagnosticTest: 'Separate the *present diagnostic verdict* ("no strong current candidate") from the *near-future forecast* ("no technical barrier").',
    argueToExposeIt: 'Quote both halves of their thesis together so neither hype nor complacency wins.',
  },
  {
    id: 'dist-schwitzgebel-50-50-agnosticism',
    trapName: 'Epistemic Gridlock Means Every Computer (Even Pocket Calculators) Has 50% Consciousness Odds',
    subfield: 'machine-consciousness-substrates',
    severity: 'Subtle',
    confusedPair: 'Deep Cross-Theory Uncertainty on Complex Candidates vs. Flat Uniform Ignorance',
    whySmartLearnersFallForIt:
      'Saying "we cannot be certain" gets misheard as assigning equal probability to everything.',
    exactDistinction:
      'Schwitzgebel emphasizes that gridlock undermines *dogmatic certainty* on borderline/sophisticated architectures (like future multimodal recurrent agents or complex AI companions) without flattening all differences between a thermostat and a global-workspace robot.',
    primarySourceDisproof: 'Eric Schwitzgebel, The Weirdness of the World (2024); Schwitzgebel & Garza (2015).',
    quickDiagnosticTest: 'Ask: Does acknowledging competing theories mean a pocket calculator and a GWT-embodied robot have identical indicator profiles?',
    argueToExposeIt: 'Distinguish *eliminating 0%/100% dogmatism* from *ignoring architectural indicators altogether*.',
  },
];
