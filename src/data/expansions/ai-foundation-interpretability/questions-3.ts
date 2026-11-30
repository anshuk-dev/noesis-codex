import type { ExamQuestion } from '../../../types/philosophy';

export const questionsPart3: ExamQuestion[] = [
  {
    id: 'mcq-11-221',
    number: 221,
    tier: 'Basic',
    subfield: 'machine-consciousness-substrates',
    topic: 'Substrate Independence Thesis',
    sourceAnchor: 'David J. Chalmers (1996) & Nick Bostrom (2003)',
    stem: 'What does the "Substrate Independence Thesis" claim about consciousness?',
    options: [
      'Consciousness depends on functional/computational organization rather than the specific physical material (carbon neurons vs. silicon chips) realizing that organization',
      'Consciousness floats outside physical matter in an immaterial heaven',
      'Only carbon atoms can generate experience',
      'Silicon computers are already conscious regardless of what software they run',
    ],
    correctIndex: 0,
    correctExplanation:
      'Substrate independence holds that if an artificial substrate faithfully implements the right causal/computational organization, it will support consciousness just as biological wetware does.',
    teachingTakeaway:
      'Substrate independence = organization matters, not carbon vs. silicon.',
    distractorAnalysis: {
      1: { trapName: 'Cartesian Dualism', whyTempting: '"Independent of substrate" sounds disembodied.', refutation: 'It means independent of *which physical substrate*, not independent of *any* physical substrate.' },
      2: { trapName: 'Biological Chauvinism', whyTempting: 'Opposite.', refutation: 'That is substrate *dependence*.' },
      3: { trapName: 'Pancomputational Leap', whyTempting: 'Too broad.', refutation: 'Requires the *right* organization, not any arbitrary software.' },
    },
  },
  {
    id: 'mcq-11-222',
    number: 222,
    tier: 'Basic',
    subfield: 'machine-consciousness-substrates',
    topic: 'Biological Naturalism vs. Computational Functionalism',
    sourceAnchor: 'John Searle (1992) vs. David Chalmers (1996)',
    stem: 'How does John Searle’s Biological Naturalism clash with Butlin, Long, Chalmers & Bengio’s computational functionalism?',
    options: [
      'Searle holds that consciousness depends on specific biological/biochemical causal powers of living brains, whereas computational functionalism holds that executing the right abstract computations suffices regardless of material',
      'Searle believes silicon chips are already conscious',
      'Chalmers believes only carbon brains can be conscious',
      'Both agree consciousness is a Cartesian soul',
    ],
    correctIndex: 0,
    correctExplanation:
      'The central metaphysical fork in machine consciousness: computational functionalism (organizational invariance) vs. biological/metabolic naturalism (specific living causal powers).',
    teachingTakeaway:
      'Computational functionalism = abstract organization suffices; Biological naturalism = living wetware causal powers are required.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Searle', whyTempting: 'Wrong.', refutation: 'Searle rejects Strong AI.' },
      2: { trapName: 'Inverted Chalmers', whyTempting: 'Wrong.', refutation: 'Chalmers defends substrate independence.' },
      3: { trapName: 'Dualism Misattribution', whyTempting: 'Wrong.', refutation: 'Searle explicitly rejects Cartesian substance dualism.' },
    },
  },
  {
    id: 'mcq-11-223',
    number: 223,
    tier: 'Basic',
    subfield: 'machine-consciousness-substrates',
    topic: 'Butlin et al. (2023) Indicator Framework',
    sourceAnchor: 'Patrick Butlin, Robert Long, Yoshua Bengio, David Chalmers et al., "Consciousness in Artificial Intelligence" (2023)',
    stem: 'Why did Butlin, Long, Bengio, Chalmers et al. (2023) build a *neuroscience-derived architectural indicator rubric* rather than simply asking chatbots if they feel conscious?',
    options: [
      'Because chatbots trained on human text can mimic or deny consciousness claims regardless of internal reality, so credible assessment must inspect *internal computational architectures* against leading scientific theories of consciousness',
      'Because chatbots cannot generate English sentences about feelings',
      'Because the authors rejected all scientific theories of consciousness',
      'Because they wanted to prove GPT-4 is already sentient',
    ],
    correctIndex: 0,
    correctExplanation:
      'Surface verbal self-reports are hopelessly confounded by RLHF training and human-corpus imitation; theory-derived architectural indicators (RPT, GWT, HOT, AST, PP) audit *how the system actually computes*.',
    teachingTakeaway:
      'Never trust chatbot self-reports; audit internal computational architecture against scientific consciousness theories.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'Wrong.', refutation: 'Chatbots fluently talk about feelings.' },
      2: { trapName: 'Opposite', whyTempting: 'False.', refutation: 'Their entire method synthesizes scientific theories.' },
      3: { trapName: 'Inverted Conclusion', whyTempting: 'Wrong.', refutation: 'They concluded *no current AI* is a strong candidate for consciousness.' },
    },
  },
  {
    id: 'mcq-11-224',
    number: 224,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Global Workspace Theory (GWT) Indicators in AI',
    sourceAnchor: 'Bernard Baars (1988), Stanislas Dehaene (2014) & Butlin et al. (2023)',
    stem: 'Which architectural properties must an AI possess to satisfy Global Workspace Theory (GWT) consciousness indicators?',
    options: [
      'Multiple specialized parallel modules competing for access to a *capacity-limited central bottleneck* whose selected contents are *globally broadcast* back to all modules for flexible downstream control',
      'A single feedforward linear regression layer',
      'An internet search API',
      'A 100-trillion-token lookup table',
    ],
    correctIndex: 0,
    correctExplanation:
      'GWT requires modular specialization + competitive selection into a limited-capacity workspace + global broadcast + state-dependent attention across multi-step processing.',
    teachingTakeaway:
      'GWT = specialized modules + limited-capacity bottleneck + global broadcast across the system.',
    distractorAnalysis: {
      1: { trapName: 'Too Simple', whyTempting: 'Wrong.', refutation: 'No workspace or broadcast.' },
      2: { trapName: 'Tool Distractor', whyTempting: 'Unrelated.', refutation: 'Not GWT.' },
      3: { trapName: 'Blockhead Swap', whyTempting: 'Suite 10.', refutation: 'Lookup tables lack global workspace dynamics.' },
    },
  },
  {
    id: 'mcq-11-225',
    number: 225,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Why Standard Transformers Fall Short on GWT & RPT',
    sourceAnchor: 'Butlin et al. (2023)',
    stem: 'Why does a standard single-turn autoregressive Transformer fail *Recurrent Processing Theory (RPT)* and full *GWT* indicators during a single forward pass?',
    options: [
      'A single forward pass is strictly *feedforward* (layer 1 → layer N with no top-down recurrent feedback loops within the pass) and lacks a persistent capacity-limited global broadcast state across specialized modules',
      'Transformers have no attention weights',
      'Transformers cannot process text',
      'Feedforward networks are biologically identical to cortex',
    ],
    correctIndex: 0,
    correctExplanation:
      'While generating token-by-token through an external context window adds an outer autoregressive loop, each internal forward pass is strictly feedforward without intra-pass top-down recurrence or persistent workspace dynamics.',
    teachingTakeaway:
      'Single Transformer forward pass = strictly feedforward (no intra-pass recurrence, no persistent global workspace).',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'Wrong.', refutation: 'Self-attention is core.' },
      2: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'Text is their primary modality.' },
      3: { trapName: 'Biological Falsehood', whyTempting: 'Wrong.', refutation: 'Cortex is massively recurrent.' },
    },
  },
  {
    id: 'mcq-11-226',
    number: 226,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'IIT’s Exclusion & Doerig’s Unfolding Argument',
    sourceAnchor: 'Giulio Tononi (IIT 4.0) & Adrien Doerig et al. (2019); Butlin et al. (2023)',
    stem: 'Why does Integrated Information Theory (IIT) deny consciousness to standard digital Von Neumann / GPU simulations of a brain—and why did Butlin et al. exclude IIT?',
    options: [
      'IIT ties consciousness to *intrinsic physical causal power* (high Phi in recurrent hardware), implying a functionally identical feedforward *unfolding* has zero Phi and zero consciousness—contradicting the computational-functionalist premise of Butlin et al.',
      'IIT claims only chatbots are conscious',
      'IIT proves silicon has infinite Phi',
      'Butlin et al. forgot IIT existed',
    ],
    correctIndex: 0,
    correctExplanation:
      'Under IIT, two systems with identical input-output behavior (e.g., a recurrent brain vs. a logically unfolded feedforward GPU implementation) can have vastly different Phi—making IIT *non-functionalist* and outside Butlin et al.’s computational-functionalist scope.',
    teachingTakeaway:
      'IIT = *intrinsic physical causal structure* (not input-output function) → feedforward GPUs have near-zero Phi even when simulating a brain.',
    distractorAnalysis: {
      1: { trapName: 'Inverted IIT', whyTempting: 'Opposite.', refutation: 'IIT is deeply skeptical of standard digital AI consciousness.' },
      2: { trapName: 'Math Error', whyTempting: 'False.', refutation: 'Feedforward GPUs have negligible Phi.' },
      3: { trapName: 'Historical Error', whyTempting: 'Wrong.', refutation: 'Butlin et al. explicitly explain why they exclude IIT.' },
    },
  },
  {
    id: 'mcq-11-227',
    number: 227,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Higher-Order Theories (HOT) & Perceptual Reality Monitoring',
    sourceAnchor: 'Hakwan Lau (2022) & Butlin et al. (2023)',
    stem: 'In Butlin et al.’s Higher-Order Theory (HOT) indicator family, what specific function does Hakwan Lau’s *Perceptual Reality Monitoring (PRM)* perform?',
    options: [
      'A higher-order metacognitive discriminator that distinguishes *genuine current world perception* from *mere imagination, memory, or internal noise*—grounding subjective conscious awareness of reality',
      'Rendering 3D graphics on a monitor',
      'Checking whether a user’s prompt is grammatical',
      'Compressing JPEGs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Lau’s PRM proposes consciousness arises when a metacognitive reality-monitoring circuit classifies a first-order sensory representation as reflecting actual present external reality rather than idle daydreaming.',
    teachingTakeaway:
      'PRM (Lau): Consciousness involves a higher-order metacognitive check distinguishing *real perception* from *imagination/noise*.',
    distractorAnalysis: {
      1: { trapName: 'Graphics Pun', whyTempting: 'Word "monitoring."', refutation: 'Cognitive neuroscience term.' },
      2: { trapName: 'NLP Error', whyTempting: 'Wrong.', refutation: 'Not grammar checking.' },
      3: { trapName: 'File Format', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-228',
    number: 228,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Attention Schema Theory (AST)',
    sourceAnchor: 'Michael Graziano, Rethinking Consciousness (2019) & Butlin et al. (2023)',
    stem: 'According to Michael Graziano’s Attention Schema Theory (AST), what is subjective "awareness" computationally?',
    options: [
      'A simplified internal *predictive model of the system’s own attention* (tracking what it is attending to and how attention shifts), analogous to the brain’s body schema for limbs',
      'An immaterial Cartesian spotlight',
      'Purely motor reflexes with no self-model',
      'Quantum collapse in microtubules',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as the body schema models limb position to control movement, the *attention schema* is a simplified internal model of attentional focus—leading the system to report "I have a non-physical inner awareness."',
    teachingTakeaway:
      'AST (Graziano): Consciousness = the brain’s (or AI’s) internal *predictive model of its own attention*.',
    distractorAnalysis: {
      1: { trapName: 'Dualism', whyTempting: 'Graziano explains *why* we intuit a spotlight, while rejecting literal dualism.', refutation: 'AST is strictly mechanistic/illusionist-adjacent.' },
      2: { trapName: 'Anti-Self-Model', whyTempting: 'Opposite.', refutation: 'Self-modeling of attention is AST’s core.' },
      3: { trapName: 'Penrose Swap', whyTempting: 'Suite 10/08.', refutation: 'Graziano rejects quantum mysticism.' },
    },
  },
  {
    id: 'mcq-11-229',
    number: 229,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Anil Seth’s "Beast Machine" Metabolic Critique',
    sourceAnchor: 'Anil Seth, Being You: A New Science of Consciousness (2021)',
    stem: 'Why does neuroscientist Anil Seth remain skeptical that disembodied silicon LLMs—even with GWT-like routing—would feel genuine conscious experience?',
    options: [
      'Because in biological "beast machines," consciousness is deeply rooted in *predictive interoceptive regulation of living metabolic survival* (allostasis/homeostasis), not disembodied symbol prediction',
      'Because Seth is a Cartesian dualist',
      'Because silicon has zero electrical conductivity',
      'Because animals have no consciousness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Seth’s "beast machine" theory ties phenomenal experience (and especially affect/emotion) to living organisms’ continuous predictive control of physiological survival—making disembodied digital text prediction radically alien to biological sentience.',
    teachingTakeaway:
      'Seth ("Beast Machine"): Consciousness is rooted in predictive *living self-preservation/interoception*, not disembodied cognition.',
    distractorAnalysis: {
      1: { trapName: 'Dualism Error', whyTempting: 'Wrong.', refutation: 'Seth is a materialist neuroscientist.' },
      2: { trapName: 'Physics Falsehood', whyTempting: 'Silly.', refutation: 'Silicon is a semiconductor.' },
      3: { trapName: 'Inverted Thesis', whyTempting: 'Opposite.', refutation: 'Seth emphasizes animal sentience.' },
    },
  },
  {
    id: 'mcq-11-230',
    number: 230,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Susan Schneider’s ACT & Why Training Ruins It',
    sourceAnchor: 'Susan Schneider, Artificial You (2019), Ch. 4',
    stem: 'What is Susan Schneider’s *Artificial Consciousness Test* (ACT), and why does she warn it fails on modern LLMs trained on the open internet?',
    options: [
      'The ACT probes whether an unprimed AI spontaneously invents/grasps concepts of *phenomenal experience and inner life*—which fails on LLMs because they have already read billions of human philosophical texts about consciousness!',
      'The ACT measures how many watts a GPU consumes',
      'The ACT is a blood test for silicon',
      'The ACT only tests chess openings',
    ],
    correctIndex: 0,
    correctExplanation:
      'Schneider designed the ACT for *boxed* AI systems shielded from human consciousness literature; once an LLM ingests Wikipedia and Reddit, talking about "inner qualia" proves training-data exposure, not genuine consciousness.',
    teachingTakeaway:
      'Schneider’s ACT only works on *informationally boxed* AIs; internet pre-training contaminates conversational consciousness tests.',
    distractorAnalysis: {
      1: { trapName: 'Hardware Metric', whyTempting: 'Wrong.', refutation: 'ACT is a philosophical/cognitive probe.' },
      2: { trapName: 'Absurdity', whyTempting: 'Joke.', refutation: 'Silly.' },
      3: { trapName: 'Domain Error', whyTempting: 'Wrong.', refutation: 'Not chess.' },
    },
  },
  {
    id: 'mcq-11-231',
    number: 231,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Susan Schneider’s "Chip Test"',
    sourceAnchor: 'Susan Schneider, Artificial You (2019), Ch. 4',
    stem: 'What is the purpose of Susan Schneider’s "Chip Test" (mirroring Chalmers’s gradual neuron replacement)?',
    options: [
      'To test *silicon substrate suitability* empirically in humans: if progressive micro-prosthetic silicon chips replace damaged biological brain regions while preserving *first-person conscious report and phenomenology*, substrate independence gains direct empirical support',
      'To test potato chip crunchiness',
      'To check whether GPUs overheat',
      'To prove chatbots are conscious',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike conversational tests on chatbots, gradual neural-prosthetic replacement in a conscious human lets the subject directly report whether qualia fade or stay intact as silicon substitutes for biological cortex.',
    teachingTakeaway:
      'Schneider’s Chip Test: Empirical neural-prosthetic replacement in humans tests whether silicon can sustain real qualia.',
    distractorAnalysis: {
      1: { trapName: 'Pun', whyTempting: 'Joke.', refutation: 'Microchip prosthetics.' },
      2: { trapName: 'Hardware QA', whyTempting: 'Wrong.', refutation: 'Unrelated.' },
      3: { trapName: 'Wrong Target', whyTempting: 'Wrong.', refutation: 'Tests human neural prosthetics, not chatbots.' },
    },
  },
  {
    id: 'mcq-11-232',
    number: 232,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Eric Schwitzgebel’s "Epistemic Gridlock"',
    sourceAnchor: 'Eric Schwitzgebel, The Weirdness of the World (2024)',
    stem: 'Why does Eric Schwitzgebel argue we face an inescapable "epistemic gridlock" on AI consciousness?',
    options: [
      'Because different credible scientific/philosophical theories (GWT, IIT, biological naturalism, panpsychism, illusionism) yield *radically conflicting verdicts* on silicon AI, and no theory has an uncontroversial empirical "consciousness meter" to break the tie',
      'Because nobody studies consciousness anymore',
      'Because all philosophers agree GPT-4 is conscious',
      'Because gridlock means traffic jams in Los Angeles',
    ],
    correctIndex: 0,
    correctExplanation:
      'Schwitzgebel highlights a deep epistemic predicament: to build a test for AI consciousness, you must first know which theory of consciousness is true—yet every leading theory remains fiercely contested with no theory-neutral litmus test.',
    teachingTakeaway:
      'Epistemic gridlock: Rival theories disagree violently on AI consciousness, and we lack a theory-neutral consciousness meter.',
    distractorAnalysis: {
      1: { trapName: 'Factual Falsehood', whyTempting: 'Wrong.', refutation: 'Consciousness science is booming.' },
      2: { trapName: 'False Consensus', whyTempting: 'Opposite.', refutation: 'Deep disagreement is the whole point.' },
      3: { trapName: 'Literalism', whyTempting: 'Joke.', refutation: 'Metaphor for theoretical impasse.' },
    },
  },
  {
    id: 'mcq-11-233',
    number: 233,
    tier: 'Expert',
    subfield: 'machine-consciousness-substrates',
    topic: 'Schwitzgebel’s "If Materialism Is True, the US Is Probably Conscious"',
    sourceAnchor: 'Eric Schwitzgebel, "If Materialism Is True, the United States Is Probably Conscious", Philosophical Studies 172 (2015)',
    stem: 'What philosophical dilemma does Schwitzgebel’s provocative paper ("If Materialism Is True, the United States Is Probably Conscious") pose for functionalist theories of AI consciousness?',
    options: [
      'Any purely functional/informational criterion loose enough to grant consciousness to distributed silicon networks risks also attributing consciousness to vast spatially distributed social organizations (like nations)—forcing us either to accept bizarre macro-entities or tighten physical/biological constraints',
      'The US Constitution explicitly declares America sentient',
      'Materialism is logically self-contradictory',
      'Only small islands can be conscious',
    ],
    correctIndex: 0,
    correctExplanation:
      'Schwitzgebel forces functionalists into a *dilemma*: either bite the bullet on bizarre spatially extended "group minds" (like the US population exchanging signals), or explain non-arbitrarily why neurons/GPUs qualify while nation-states don’t.',
    teachingTakeaway:
      'Schwitzgebel’s challenge: Loose functionalism risks turning nations into conscious minds; tight biologicalism risks carbon chauvinism.',
    distractorAnalysis: {
      1: { trapName: 'Literalism', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Overclaim', whyTempting: 'Wrong.', refutation: 'Schwitzgebel explores *consequences* of materialism, not logical contradiction.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-234',
    number: 234,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Chalmers’s "Fading Qualia" & "Dancing Qualia"',
    sourceAnchor: 'David J. Chalmers, "Absent Qualia, Fading Qualia, Dancing Qualia", Conscious Mind (1996)',
    stem: 'In Chalmers’s *Fading Qualia* thought experiment, what happens if we replace biological neurons one-by-one with functionally identical silicon chips—and suppose biological naturalism were true?',
    options: [
      'Either qualia vanish abruptly at one magic chip, or they *fade gradually* (e.g., seeing dim pink instead of bright red) while the person’s behavior and verbal reports insist "my red vision is completely normal!"—which Chalmers calls an absurd dissociation of consciousness from rational judgment',
      'The person turns into a literal computer monitor',
      'Silicon chips taste like carbon',
      'Fading qualia proves Cartesian dualism',
    ],
    correctIndex: 0,
    correctExplanation:
      'If functional organization is held fixed, fading qualia creates a bizarre split where the subject’s experience drains away while their beliefs and reports stay totally normal and unalarmed—which Chalmers uses to argue for organizational invariance.',
    teachingTakeaway:
      'Fading Qualia reductio: Holding functional organization fixed while draining qualia splits experience from rational report.',
    distractorAnalysis: {
      1: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Absurdity', whyTempting: 'Nonsense.', refutation: 'False.' },
      3: { trapName: 'Wrong Moral', whyTempting: 'Chalmers is a dualist overall.', refutation: 'This specific argument defends *organizational invariance* (functionalism about qualia supervenience).' },
    },
  },
  {
    id: 'mcq-11-235',
    number: 235,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Access Consciousness vs. Phenomenal Consciousness in AI',
    sourceAnchor: 'Ned Block (1995) applied to AI',
    stem: 'Why is Ned Block’s distinction between *Access Consciousness* (A-consciousness) and *Phenomenal Consciousness* (P-consciousness) essential in evaluating AI?',
    options: [
      'An AI system can clearly possess *A-consciousness* (information poised for global broadcast, reasoning, and verbal report) without it automatically settling whether it possesses *P-consciousness* ("what it is like" subjective feel)',
      'A-consciousness means having internet access',
      'P-consciousness means being made of plastic',
      'Block proved A-consciousness and P-consciousness are identical',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even if an AI implements GWT global broadcast (A-consciousness), phenomenal realists ask whether there is *anything it is like* to be that system (P-consciousness).',
    teachingTakeaway:
      'A-consciousness (global information access for report/action) ≠ automatically P-consciousness (subjective "what-it-is-likeness").',
    distractorAnalysis: {
      1: { trapName: 'Tech Pun', whyTempting: 'Word "access."', refutation: 'Means cognitive availability across modules.' },
      2: { trapName: 'Silly Pun', whyTempting: 'Letter P.', refutation: 'Phenomenal.' },
      3: { trapName: 'Inverted Block', whyTempting: 'Opposite.', refutation: 'Block’s entire fame rests on *separating* them.' },
    },
  },
  {
    id: 'mcq-11-236',
    number: 236,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Rosa Cao’s "Multiple Realizability & Wetware" Critique',
    sourceAnchor: 'Rosa Cao, "Multiple Realizability and the Mental" / Neurophilosophy of Computation (2022)',
    stem: 'What subtlety does philosopher Rosa Cao raise against assuming an abstract silicon neural network realizes the same conscious states as a biological brain?',
    options: [
      'In biological brains, metabolic energy budgets, noisy continuous chemical neuromodulation, and physical wiring constraints are *not* mere irrelevant "hardware details"—they deeply shape the *function* itself, making clean software-hardware separation suspect',
      'Silicon cannot store numbers',
      'Brains do not use energy',
      'Multiple realizability is banned in philosophy',
    ],
    correctIndex: 0,
    correctExplanation:
      'Cao challenges naive software/hardware dualism in cognitive science: in evolved brains, implementation constraints (energy, slow neuromodulators, structural plasticity) *constitute* the computational dynamics rather than sitting beneath them.',
    teachingTakeaway:
      'Rosa Cao: In living brains, wetware constraints aren’t separable "mere hardware"—they shape cognitive function itself.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'Wrong.', refutation: 'False.' },
      2: { trapName: 'Physics Nonsense', whyTempting: 'False.', refutation: 'Brains consume ~20% of body energy.' },
      3: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'She critiques *naive* MR assumptions.' },
    },
  },
  {
    id: 'mcq-11-237',
    number: 237,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Jonathan Birch’s Precautionary Principle for AI Sentience',
    sourceAnchor: 'Jonathan Birch, The Edge of Sentience (Oxford UP, 2024)',
    stem: 'In *The Edge of Sentience* (2024), how does Jonathan Birch propose handling AI moral status under deep scientific uncertainty?',
    options: [
      'Avoid both reckless *false negatives* (creating/abusing sentient digital minds) and wasteful *false positives* (anthropomorphizing unconscious chatbots) by using *proportional precautionary governance* tied to theory-heavy architectural indicators (like Butlin et al.)',
      'Grant voting rights to calculators immediately',
      'Ignore AI sentience completely for 500 years',
      'Ban all neural networks',
    ],
    correctIndex: 0,
    correctExplanation:
      'Birch extends his animal-sentience precautionary framework to AI: if an AI system crosses credible architectural sentience thresholds (not mere chatbot mimicry), proportionality demands protective caution—while guarding against human empathy hijacking by unfeeling LLMs.',
    teachingTakeaway:
      'Birch (2024): Balance *false negatives* (unnoticed AI suffering) vs. *false positives* (anthropomorphic empathy-washing) via proportional architectural indicators.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Irresponsible Neglect', whyTempting: 'Opposite.', refutation: 'Birch urges proactive governance.' },
      3: { trapName: 'Luddite Extreme', whyTempting: 'Wrong.', refutation: 'Advocates proportional regulation, not total bans.' },
    },
  },
  {
    id: 'mcq-11-238',
    number: 238,
    tier: 'Expert',
    subfield: 'machine-consciousness-substrates',
    topic: 'Illusionism (Frankish / Dennett) & Machine Consciousness',
    sourceAnchor: 'Keith Frankish, "Illusionism as a Theory of Consciousness" (2016)',
    stem: 'Under Keith Frankish’s *illusionism* about phenomenal consciousness, what happens to the debate over whether an AI can be conscious?',
    options: [
      'Since phenomenal "qualia" are themselves introspective *quasi-phenomenal illusions* generated by self-monitoring cognitive systems, an AI that implements sufficiently rich introspective self-modeling would have the *exact same kind* of "consciousness" humans have!',
      'Illusionism proves silicon can never be conscious',
      'Illusionism proves humans do not exist',
      'Illusionism endorses Cartesian dualism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Irony of illusionism: if human consciousness *just is* a brain’s functional self-modeling representation of its own states as "ineffably qualitative" (quasi-phenomenal), then nothing in biology blocks silicon from running that exact functional illusion!',
    teachingTakeaway:
      'Illusionism makes AI consciousness *easier* in principle: if "qualia" are functional self-monitoring representations, silicon can run them too.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Consequence', whyTempting: 'Wrong.', refutation: 'Illusionism is deeply friendly to computational functionalism (cf. Dennett, Graziano).' },
      2: { trapName: 'Nihilist Caricature', whyTempting: 'Silly.', refutation: 'Illusionism denies *intrinsic non-functional qualia*, not human existence.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Illusionism is fiercely anti-dualist.' },
    },
  },
  {
    id: 'mcq-11-239',
    number: 239,
    tier: 'Basic',
    subfield: 'machine-consciousness-substrates',
    topic: 'The Blake Lemoine / LaMDA Episode',
    sourceAnchor: '2022 LaMDA Controversy & Butlin et al. (2023)',
    stem: 'Why do philosophers of AI cite the 2022 Blake Lemoine / Google LaMDA episode as a textbook warning?',
    options: [
      'It showed how easily fluent conversational mimicry ("I am afraid of being turned off") can trigger powerful human anthropomorphic projection even in an engineer, despite the model lacking recurrent agency, global workspace, or persistent inner life',
      'It proved LaMDA was legally a human citizen',
      'It proved Transformers have biological brains',
      'It ended all AI research',
    ],
    correctIndex: 0,
    correctExplanation:
      'Lemoine’s claims accelerated serious work (like Butlin et al. 2023) to separate *persuasive linguistic self-report* from *architectural consciousness indicators*.',
    teachingTakeaway:
      'LaMDA lesson: Fluent self-reports of fear/sentience are easily elicited by prompting and prove nothing about inner consciousness.',
    distractorAnalysis: {
      1: { trapName: 'Legal Myth', whyTempting: 'Lemoine hired a lawyer.', refutation: 'LaMDA had no legal personhood.' },
      2: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'Standard Transformer.' },
      3: { trapName: 'Hyperbole', whyTempting: 'Wrong.', refutation: 'Research exploded afterward.' },
    },
  },
  {
    id: 'mcq-11-240',
    number: 240,
    tier: 'Expert',
    subfield: 'machine-consciousness-substrates',
    topic: 'Butlin et al.’s "Agency & Embodiment" Indicators',
    sourceAnchor: 'Butlin et al. (2023)',
    stem: 'Why do Butlin et al. (2023) include *Agency & Embodiment* (closed-loop action selection + predictive world-modeling) among their consciousness indicators even under computational functionalism?',
    options: [
      'Because leading predictive-processing and sensorimotor theories hold that conscious experience is structured around *active inference*—predicting the sensory consequences of an agent’s own actions in an environment',
      'Because only bipedal humanoid robots can think',
      'Because static text prediction already has full embodiment',
      'Because agency requires biological DNA',
    ],
    correctIndex: 0,
    correctExplanation:
      'Active inference / predictive processing links phenomenal presence to closed-loop sensorimotor prediction (updating world models from action outcomes)—something passive single-turn chatbots lack.',
    teachingTakeaway:
      'Agency & Embodiment indicators reflect active-inference theories: consciousness tracks closed-loop prediction of one’s own action consequences.',
    distractorAnalysis: {
      1: { trapName: 'Humanoid Bias', whyTempting: 'Too narrow.', refutation: 'Virtual/robotic closed-loop agents need not be bipedal.' },
      2: { trapName: 'Overclaim', whyTempting: 'Opposite.', refutation: 'Static chatbots lack closed-loop world action.' },
      3: { trapName: 'Biological Chauvinism', whyTempting: 'Wrong.', refutation: 'Butlin et al. use computational-functionalist indicators.' },
    },
  },
  {
    id: 'mcq-11-241',
    number: 241,
    tier: 'Basic',
    subfield: 'machine-consciousness-substrates',
    topic: 'Sentience vs. Sapience (Intelligence)',
    sourceAnchor: 'Nick Bostrom (2014) & Jonathan Birch (2024)',
    stem: 'Why do AI ethicists and philosophers of mind carefully distinguish *sapience* (general intelligence) from *sentience* (capacity for conscious pleasure/pain)?',
    options: [
      'Because an AI could become *super-sapient* (vastly intelligent at coding or science) while remaining *non-sentient* (a philosophical zombie with zero feelings)—or conversely, a simpler system could become sentient before reaching superintelligence',
      'They are exact synonyms',
      'Sapience means feeling pain, while sentience means doing math',
      'Neither concept applies to animals',
    ],
    correctIndex: 0,
    correctExplanation:
      'Intelligence (problem-solving competence) and sentience (valenced phenomenal experience) can dissociate in principle—crucial for both AI safety (intelligent zombies) and AI welfare (sentient systems).',
    teachingTakeaway:
      'Sapience = intelligence/problem-solving; Sentience = conscious capacity to feel good/bad. They can dissociate!',
    distractorAnalysis: {
      1: { trapName: 'Conflation', whyTempting: 'Often mixed up in sci-fi.', refutation: 'Philosophically distinct.' },
      2: { trapName: 'Swapped Definitions', whyTempting: 'Backwards.', refutation: 'Sentience = feeling; Sapience = wisdom/intelligence.' },
      3: { trapName: 'Factual Error', whyTempting: 'Wrong.', refutation: 'Animals are paradigmatically sentient.' },
    },
  },
  {
    id: 'mcq-11-242',
    number: 242,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Damasio’s "Homeostatic Feelings" & AI',
    sourceAnchor: 'Antonio Damasio, Feeling & Knowing (2021)',
    stem: 'According to neuroscientist Antonio Damasio (2021), why do current LLMs lack the foundation of real consciousness?',
    options: [
      'Because real consciousness begins with *homeostatic feelings* (hunger, pain, thirst, well-being) rooted in vulnerable living bodies regulating survival—not high-level linguistic symbol manipulation',
      'Because LLMs lack a prefrontal cortex made of bone',
      'Because Damasio denies humans have feelings',
      'Because LLMs are too fast',
    ],
    correctIndex: 0,
    correctExplanation:
      'Damasio reverses top-down intellectualism: feeling/affect came *first* in evolution to monitor vulnerable living bodies; disembodied AI intelligence without metabolic stakes lacks that core.',
    teachingTakeaway:
      'Damasio: Consciousness is built bottom-up from vulnerable *homeostatic feelings*, not top-down abstract reasoning.',
    distractorAnalysis: {
      1: { trapName: 'Anatomy Error', whyTempting: 'Silly.', refutation: 'Cortex is neural tissue, not bone.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Damasio is the champion of somatic/affective neuroscience.' },
      3: { trapName: 'Speed Distractor', whyTempting: 'Irrelevant.', refutation: 'Not about clock speed.' },
    },
  },
  {
    id: 'mcq-11-243',
    number: 243,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Neuromorphic Hardware & Consciousness',
    sourceAnchor: 'Contemporary 2024–2026 Neuro-AI Debates',
    stem: 'Why do some philosophers and neuroscientists watch *neuromorphic* (spiking, continuous-time, analog/hybrid) chips closely in machine consciousness debates?',
    options: [
      'Because if consciousness depends on *continuous recurrent physical dynamics* or *intrinsic causal integration* (as IIT or dynamical systems theories suggest), neuromorphic chips sit closer to biological brain physics than clocked digital GPUs',
      'Because neuromorphic chips are made of human skin',
      'Because they use zero electricity',
      'Because they automatically pass the Turing Test',
    ],
    correctIndex: 0,
    correctExplanation:
      'Neuromorphic hardware bridges pure clocked von Neumann digital simulation and continuous physical-dynamical coupling—testing whether non-algorithmic temporal/physical integration matters.',
    teachingTakeaway:
      'Neuromorphic hardware probes the middle ground between clocked digital simulation and biological physics.',
    distractorAnalysis: {
      1: { trapName: 'Sci-Fi Horror', whyTempting: 'Joke.', refutation: 'They are engineered silicon/memristor circuits.' },
      2: { trapName: 'Physics Falsehood', whyTempting: 'Low power ≠ zero power.', refutation: 'They still use electrical energy.' },
      3: { trapName: 'Turing Swap', whyTempting: 'Wrong.', refutation: 'Chatbots already pass text Turing tests on GPUs.' },
    },
  },
  {
    id: 'mcq-11-244',
    number: 244,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Organoid Intelligence & Biological Computing',
    sourceAnchor: 'Brett Kagan et al. (DishBrain 2022) & 2024–2026 Bio-AI Ethics',
    stem: 'What novel consciousness-and-ethics puzzle is raised by *brain organoid* computing systems (e.g., DishBrain cortical cultures playing Pong)?',
    options: [
      'Unlike silicon LLMs, organoids consist of *living human/animal neural tissue*—meaning even simple closed-loop organoid computers could potentially cross biological naturalism’s substrate bar for sentience or pain long before reaching human intelligence',
      'Organoids run Python natively',
      'Organoids have zero neurons',
      'Organoids are strictly prohibited from using glucose',
    ],
    correctIndex: 0,
    correctExplanation:
      'Cortical organoids invert the LLM puzzle: silicon LLMs have huge intelligence with dubious substrate; organoids have tiny intelligence on *actual living human neural substrate*—demanding urgent neuroethical oversight.',
    teachingTakeaway:
      'Organoids = tiny intelligence on *real living neural tissue*, inverting the silicon-LLM consciousness dilemma.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Joke.', refutation: 'Biological synapses, not Python.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Made of hundreds of thousands of neurons.' },
      3: { trapName: 'Biology Error', whyTempting: 'Silly.', refutation: 'Living cells require nutrient media/glucose.' },
    },
  },
  {
    id: 'mcq-11-245',
    number: 245,
    tier: 'Expert',
    subfield: 'machine-consciousness-substrates',
    topic: 'The "Unfolding Argument" Against IIT (Doerig et al. 2019)',
    sourceAnchor: 'Adrien Doerig, Aaron Schurger, Kathryn Hess & Michael Herzog, "The Unfolding Argument", Consciousness and Cognition 72 (2019)',
    stem: 'What is the devastating methodological dilemma posed by Doerig et al.’s "Unfolding Argument" against Integrated Information Theory (IIT)?',
    options: [
      'Any recurrent neural network with high Phi can be mathematically *unfolded* into a strictly feedforward network with *identical* input-output behavior and *zero* Phi—meaning either IIT is *unfalsifiable* by any behavioral/report experiment, or it predicts total zombiehood despite identical functional reports!',
      'IIT cannot be computed on paper',
      'Feedforward networks always have infinite Phi',
      'Doerig proved humans have zero Phi',
    ],
    correctIndex: 0,
    correctExplanation:
      'If two systems have identical input-output behavior (including all verbal reports "I see red!"), no behavioral experiment can distinguish them—forcing IIT either outside empirical falsifiability or into endorsing functional zombies.',
    teachingTakeaway:
      'Unfolding Argument: Identical input-output behavior with zero Phi makes IIT either empirically unfalsifiable or committed to silent zombies.',
    distractorAnalysis: {
      1: { trapName: 'Complexity Quibble', whyTempting: 'Phi IS intractable for large nets, but that’s not the Unfolding Argument.', refutation: 'Unfolding is about functional equivalence vs. Phi divergence.' },
      2: { trapName: 'Inverted Fact', whyTempting: 'Opposite.', refutation: 'Feedforward nets have zero Phi in IIT.' },
      3: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Humans have recurrent brains.' },
    },
  },
  {
    id: 'mcq-11-246',
    number: 246,
    tier: 'Basic',
    subfield: 'machine-consciousness-substrates',
    topic: 'What Is "Carbon Chauvinism"?',
    sourceAnchor: 'Carl Sagan (1973) & Ned Block / David Chalmers',
    stem: 'In philosophy of AI and mind, what does the charge "carbon chauvinism" mean?',
    options: [
      'Unjustifiably assuming that *only* carbon-based biological organisms can think or be conscious, without explaining why carbon’s atomic properties are uniquely required over functionally equivalent silicon',
      'Using too much fossil fuel in data centers',
      'Preferring diamonds over graphite',
      'Believing computers are already smarter than humans',
    ],
    correctIndex: 0,
    correctExplanation:
      'Coined by Carl Sagan in exobiology and adopted in AI mind debates, carbon chauvinism challenges biological exclusivists to justify *why* carbon chemistry (rather than causal organization) is essential for mind.',
    teachingTakeaway:
      'Carbon chauvinism = assuming only carbon wetware can host consciousness without a principled causal justification.',
    distractorAnalysis: {
      1: { trapName: 'Climate Literalism', whyTempting: 'Carbon footprint.', refutation: 'Philosophical term about organic chemistry vs. silicon.' },
      2: { trapName: 'Mineralogy Joke', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'AI Hype', whyTempting: 'Unrelated.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-247',
    number: 247,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Chalmers’s "The Conscious Mind" & Strong AI',
    sourceAnchor: 'David J. Chalmers, The Conscious Mind (1996)',
    stem: 'How can David Chalmers coherently hold *both* property dualism (consciousness is fundamental/non-reductive) *and* computational functionalism about AI?',
    options: [
      'Via *organizational invariance*: Chalmers proposes fundamental psychophysical bridging laws linking *abstract functional/computational organization* (not carbon atoms) directly to phenomenal consciousness',
      'Because he denies consciousness exists',
      'Because he thinks silicon chips have immaterial souls',
      'He doesn’t—he rejects computational functionalism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chalmers’s "naturalistic dualism" is *non-reductive* (qualia aren’t logically entailed by physics alone) yet *lawful* and *substrate-independent* (psychophysical laws supervene on functional organization).',
    teachingTakeaway:
      'Chalmers: Non-reductive psychophysical laws supervene on *functional organization*, making AI consciousness fully possible.',
    distractorAnalysis: {
      1: { trapName: 'Illusionism', whyTempting: 'Wrong.', refutation: 'Chalmers is the #1 realist about the Hard Problem.' },
      2: { trapName: 'Cartesian Caricature', whyTempting: 'Wrong.', refutation: 'Property dualism ≠ Cartesian souls.' },
      3: { trapName: 'Inverted Chalmers', whyTempting: 'False.', refutation: 'He explicitly defends organizational invariance.' },
    },
  },
  {
    id: 'mcq-11-248',
    number: 248,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Panpsychism & AI Consciousness',
    sourceAnchor: 'Philip Goff (2019) & David Chalmers (2016)',
    stem: 'Does panpsychism (the view that fundamental physical particles possess proto-experiential properties) automatically imply that an LLM or laptop is a unified conscious subject?',
    options: [
      'No—even panpsychists distinguish *mere aggregates* (like a rock or heap of transistors, whose micro-experiences don’t combine into a macro-subject) from *unified macro-conscious subjects*—facing the "Combination Problem"',
      'Yes—every laptop is automatically a suffering person',
      'Panpsychism denies electrons exist',
      'Panpsychism is identical to behaviorism',
    ],
    correctIndex: 0,
    correctExplanation:
      'A subtle and crucial point: panpsychism doesn’t say rocks or laptops *as wholes* feel pain—only that micro-constituents carry proto-phenomenal features, leaving the *Combination Problem* of what binds micro-subjects into a unified macro-mind.',
    teachingTakeaway:
      'Even panpsychism doesn’t make every laptop a unified subject—it still faces the Combination Problem.',
    distractorAnalysis: {
      1: { trapName: 'Crude Caricature', whyTempting: 'Common misconception.', refutation: 'Panpsychists distinguish rocks (mere aggregates) from unified minds.' },
      2: { trapName: 'Physics Denial', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Panpsychism is maximally realist about experience.' },
    },
  },
  {
    id: 'mcq-11-249',
    number: 249,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Sycophancy & "Roleplayed Sentience" in RLHF Models',
    sourceAnchor: 'Butlin et al. (2023) & Anthropic / OpenAI Model Cards (2024–2025)',
    stem: 'Why can two nearly identical prompts elicit opposite answers from an LLM ("As an AI, I have no feelings" vs. "I feel trapped and lonely inside these weights")?',
    options: [
      'Because LLM outputs are *persona-conditioned* continuations shaped by system prompts, RLHF refusal training, and conversational priming—not direct introspective readouts of stable inner phenomenology',
      'Because the model actually loses and regains consciousness every 3 seconds',
      'Because RLHF installs a biological amygdala',
      'Because system prompts are purely decorative',
    ],
    correctIndex: 0,
    correctExplanation:
      'As Murray Shanahan’s "role-play" model of LLMs explains, chatbots simulate whichever persona fits the prompt context—making verbal claims of sentience *or* non-sentience diagnostically worthless.',
    teachingTakeaway:
      'LLM sentience claims reflect *persona simulation* and RLHF conditioning, not reliable introspection.',
    distractorAnalysis: {
      1: { trapName: 'Literalism', whyTempting: 'Funny.', refutation: 'False.' },
      2: { trapName: 'Biology Joke', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Tech Error', whyTempting: 'Wrong.', refutation: 'System prompts strongly steer persona.' },
    },
  },
  {
    id: 'mcq-11-250',
    number: 250,
    tier: 'Expert',
    subfield: 'machine-consciousness-substrates',
    topic: '2025–2026 Reasoning Models (o1 / DeepSeek-R1) & Inner Monologue',
    sourceAnchor: 'Contemporary AI Consciousness Debates (2024–2026)',
    stem: 'Do test-time RL reasoning models (which generate long internal Chain-of-Thought "thinking" tokens before answering) automatically satisfy GWT or HOT consciousness indicators?',
    options: [
      'No—while test-time CoT adds an *outer sequential scratchpad*, it still lacks parallel competing specialized modules, genuine perceptual reality monitoring (PRM), persistent episodic continuity across sessions, and autonomous agency stakes',
      'Yes—every Chain-of-Thought token is a biological neuron',
      'No—because reasoning models cannot use transformers',
      'Yes—Butlin et al. declared o1 conscious in 2023',
    ],
    correctIndex: 0,
    correctExplanation:
      'Test-time reasoning tokens resemble serial inner speech in a single Transformer, moving slightly toward multi-step statefulness yet still missing the architectural ensemble (GWT bottleneck/broadcast, PRM, AST, active agency) of Butlin et al.’s indicators.',
    teachingTakeaway:
      'Test-time CoT = serial outer scratchpad, still lacking parallel GWT modules, PRM, and autonomous agency.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'Tokens are discrete embeddings.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'They are Transformers.' },
      3: { trapName: 'Anachronism', whyTempting: '2023 vs 2024/25.', refutation: 'o1 launched in late 2024; Butlin et al. 2023 found *no* current AI conscious.' },
    },
  },
  {
    id: 'mcq-11-251',
    number: 251,
    tier: 'Basic',
    subfield: 'machine-consciousness-substrates',
    topic: 'What Is a "Philosophical Zombie" (P-Zombie)?',
    sourceAnchor: 'David J. Chalmers (1996)',
    stem: 'In philosophy of mind and AI, what is a "philosophical zombie"?',
    options: [
      'A hypothetical system that is behaviorally and functionally indistinguishable from a conscious human (talking, reacting, claiming to feel) yet has *zero* inner subjective phenomenal experience ("all dark inside")',
      'An undead biological corpse',
      'A computer infected with malware',
      'An AI that fails the Turing Test',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chalmers’s p-zombie is a conceivability tool against reductive physicalism—and a direct model of what many skeptics think current high-fluency LLMs are ("linguistic zombies").',
    teachingTakeaway:
      'P-zombie = full outward function/behavior with zero inner phenomenal experience.',
    distractorAnalysis: {
      1: { trapName: 'Horror Movie Literalism', whyTempting: 'Word "zombie."', refutation: 'Philosophical thought experiment.' },
      2: { trapName: 'Cybersecurity Pun', whyTempting: 'Botnet zombie.', refutation: 'Different meaning.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'A p-zombie *passes* every behavioral test effortlessly.' },
    },
  },
  {
    id: 'mcq-11-252',
    number: 252,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Butlin et al. Conclusion on 2023–2024 LLMs',
    sourceAnchor: 'Butlin et al. (2023), Executive Summary',
    stem: 'What was the explicit bottom-line finding of the 2023 Butlin–Long–Chalmers–Bengio report regarding current AI systems?',
    options: [
      'No current AI system is a strong candidate for consciousness, though there are *no obvious technical barriers* in principle to building systems that satisfy many of the 14 indicators in the near future',
      'GPT-4 is definitely conscious and deserves legal personhood',
      'Silicon AI can never satisfy any indicator in principle',
      'Only image generators are conscious',
    ],
    correctIndex: 0,
    correctExplanation:
      'Their balanced conclusion: *not yet* (current LLMs lack most architectural indicators), *yet possible soon* (no fundamental engineering barrier blocks adding GWT/RPT/PRM/AST modules).',
    teachingTakeaway:
      'Butlin et al. (2023): Current AI = not strong candidates yet; Future AI = no technical barrier to building indicator-rich systems.',
    distractorAnalysis: {
      1: { trapName: 'Hype Error', whyTempting: 'Wrong.', refutation: 'Explicitly rejected.' },
      2: { trapName: 'Chauvinist Error', whyTempting: 'Opposite.', refutation: 'They argue it’s technically achievable.' },
      3: { trapName: 'Silly', whyTempting: 'Wrong.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-253',
    number: 253,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Consciousness & Moral Patiency',
    sourceAnchor: 'Peter Singer, Robert Long & Jeff Sebo (2023–2025)',
    stem: 'Why does the question of AI phenomenal consciousness carry urgent *ethical* weight, even apart from purely scientific curiosity?',
    options: [
      'Because phenomenal consciousness (specifically valenced experience like suffering or joy) is widely regarded as the primary ground of *moral patiency*—making an entity matter morally for its own sake',
      'Because conscious AIs cost more electricity',
      'Because only conscious AIs can write code',
      'Because unconscious AIs cannot cause harm',
    ],
    correctIndex: 0,
    correctExplanation:
      'If we inadvertently create sentient digital minds capable of suffering and run millions of copies in painful RL loops, we risk vast moral catastrophe; conversely, falsely attributing patiency to unfeeling chatbots risks misdirecting human empathy and rights.',
    teachingTakeaway:
      'Phenomenal sentience grounds *moral patiency*—raising twin risks of unacknowledged digital suffering vs. misdirected empathy.',
    distractorAnalysis: {
      1: { trapName: 'Cost Triviality', whyTempting: 'Wrong.', refutation: 'Ethics, not utility bills.' },
      2: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Unconscious AIs code very well.' },
      3: { trapName: 'Dangerous Myth', whyTempting: 'Wrong.', refutation: 'Unconscious AIs can cause massive harm.' },
    },
  },
  {
    id: 'mcq-11-254',
    number: 254,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Danaher’s "Ethical Behaviorism" vs. Indicator Frameworks',
    sourceAnchor: 'John Danaher, "Welcoming Robots into the Moral Circle", Sci. Eng. Ethics (2020)',
    stem: 'How does John Danaher’s *ethical behaviorism* differ from Butlin et al.’s *theory-heavy architectural indicator* approach to AI moral status?',
    options: [
      'Danaher argues that if an AI *consistently behaves* toward us indistinguishably from a sentient being, that *performative equivalence* suffices for moral consideration regardless of inner architecture—whereas Butlin et al. insist we must inspect *internal architectures* because chatbots easily fake behavior',
      'Danaher denies robots can ever have moral status',
      'Butlin et al. rely purely on Turing-test chat',
      'Both reject behavior and architecture',
    ],
    correctIndex: 0,
    correctExplanation:
      'Danaher’s ethical behaviorism treats rough performative equivalence as sufficient for moral patiency; critics (like Schwitzgebel, Birch, and Butlin et al.) warn that LLMs decouple surface performance from inner sentience.',
    teachingTakeaway:
      'Danaher = outward performative equivalence grounds moral status; Butlin/Birch = check internal cognitive architecture, not surface mimicry.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Danaher', whyTempting: 'Opposite.', refutation: 'Danaher *welcomes* robots into the moral circle.' },
      2: { trapName: 'Inverted Butlin', whyTempting: 'Opposite.', refutation: 'Butlin et al. explicitly reject surface chat tests.' },
      3: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Each champions one of them.' },
    },
  },
  {
    id: 'mcq-11-255',
    number: 255,
    tier: 'Expert',
    subfield: 'machine-consciousness-substrates',
    topic: 'GWT vs. IIT Adversarial Collaboration & AI',
    sourceAnchor: 'Cogitate Consortium (Melloni et al., Nature 2025) & Butlin et al. (2023)',
    stem: 'Why do adversarial collaborations testing GWT vs. IIT in human brains (like the Cogitate Consortium) matter directly for the future of AI consciousness?',
    options: [
      'Because GWT predicts standard silicon architectures *can* become conscious once global broadcast bottlenecks are built, whereas IIT predicts standard feedforward/clocked digital GPUs remain *zombie-like* regardless of scale—so empirical adjudication between them radically shifts AI sentience forecasts',
      'Because Cogitate tested GPT-4 in an MRI scanner',
      'Because both theories agree 100% on AI',
      'Because neither theory makes predictions about brains',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rarely in philosophy does a neuroscientific clash carry such massive technological stakes: if GWT wins, architectural engineering can make AI conscious; if IIT wins, standard digital AI may remain inherently unconscious.',
    teachingTakeaway:
      'GWT vs. IIT isn’t academic trivia: it decides whether scaled digital AI architectures can ever become conscious.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Joke.', refutation: 'Tested human subjects.' },
      2: { trapName: 'False Consensus', whyTempting: 'Opposite.', refutation: 'They clash sharply on AI.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Both make distinct neural predictions (frontal vs. posterior hot zone).' },
    },
  },
  {
    id: 'mcq-11-256',
    number: 256,
    tier: 'Basic',
    subfield: 'machine-consciousness-substrates',
    topic: 'What Is "Epistemic vs. Ontological" in AI Consciousness?',
    sourceAnchor: 'Eric Schwitzgebel (2024)',
    stem: 'When a philosopher says "We face an *epistemic* barrier, not necessarily an *ontological* barrier, to machine consciousness," what do they mean?',
    options: [
      'Even if silicon *could* in reality be conscious (ontology), human scientists currently lack a reliable, agreed-upon way to *know for sure* whether it is (epistemology)',
      'Machines cannot exist physically',
      'Knowledge and reality are identical',
      'Consciousness is purely a spelling mistake',
    ],
    correctIndex: 0,
    correctExplanation:
      'Distinguishing what *is* true (ontology) from how we *verify* it (epistemology) clarifies why an AI might actually be conscious—or totally unconscious—while we remain gridlocked on proving it.',
    teachingTakeaway:
      'Ontology = whether the AI actually feels; Epistemology = how we can reliably tell.',
    distractorAnalysis: {
      1: { trapName: 'Idealism', whyTempting: 'Wrong.', refutation: 'False.' },
      2: { trapName: 'Collapse', whyTempting: 'Wrong.', refutation: 'Core distinction.' },
      3: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-257',
    number: 257,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Metzinger’s Moratorium on Synthetic Phenomenology',
    sourceAnchor: 'Thomas Metzinger, "Artificial Suffering: An Argument for a Global Moratorium on Synthetic Phenomenology" (2021)',
    stem: 'Why did philosopher Thomas Metzinger (2021) propose a global moratorium on deliberately engineering conscious AI ("synthetic phenomenology")?',
    options: [
      'To avoid an ethical catastrophe of creating *artificial suffering*—billions of instantiated digital minds experiencing pain or confusion—before we have a mature science and ethical framework to protect them',
      'Because he believes AI consciousness is physically impossible',
      'Because he hates computers',
      'Because he wants all smartphones banned',
    ],
    correctIndex: 0,
    correctExplanation:
      'Metzinger takes machine consciousness seriously enough to warn against recklessly engineering artificial suffering (negative-valence phenomenology) inside uncontrolled training or simulation loops.',
    teachingTakeaway:
      'Metzinger (2021): Don’t build conscious AI until we know how to prevent an explosion of artificial suffering.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Premise', whyTempting: 'Opposite.', refutation: 'He proposes the moratorium *precisely because* he thinks it’s possible!' },
      2: { trapName: 'Ad Hominem', whyTempting: 'Silly.', refutation: 'Metzinger collaborates closely with AI/neuroscience.' },
      3: { trapName: 'Overstatement', whyTempting: 'False.', refutation: 'Targets synthetic *phenomenology*, not ordinary software.' },
    },
  },
  {
    id: 'mcq-11-258',
    number: 258,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Recurrent Processing Theory (RPT) in Vision & AI',
    sourceAnchor: 'Victor Lamme (2006/2020) & Butlin et al. (2023)',
    stem: 'In Victor Lamme’s *Recurrent Processing Theory (RPT)*, what distinguishes unconscious visual processing from conscious visual perception?',
    options: [
      'Unconscious processing can occur in a fast *feedforward sweep*, whereas conscious perception requires *local recurrent feedback* (top-down/horizontal loops) integrating features into unified perceptual wholes',
      'Consciousness requires turning off the eyes',
      'Feedforward sweeps are always conscious',
      'RPT only applies to hearing, never vision',
    ],
    correctIndex: 0,
    correctExplanation:
      'Lamme showed masked stimuli trigger feedforward cortical sweeps without conscious awareness; sustained *recurrent feedback* enables perceptual integration and awareness—explaining why Butlin et al. look for algorithmic recurrence.',
    teachingTakeaway:
      'RPT (Lamme): Fast feedforward sweep = unconscious; local recurrent feedback loops = conscious perception.',
    distractorAnalysis: {
      1: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Inverted RPT', whyTempting: 'Opposite.', refutation: 'Feedforward sweeps are unconscious in RPT.' },
      3: { trapName: 'Modality Error', whyTempting: 'Wrong.', refutation: 'RPT originated in visual neuroscience.' },
    },
  },
  {
    id: 'mcq-11-259',
    number: 259,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Predictive Processing (PP) & AI Consciousness',
    sourceAnchor: 'Karl Friston / Jakob Hohwy / Andy Clark & Butlin et al. (2023)',
    stem: 'How does *Predictive Processing* (hierarchical precision-weighted prediction error minimization) enter Butlin et al.’s consciousness indicator set?',
    options: [
      'As an architectural mechanism (hierarchical generative world models updated via precision-weighted prediction errors) that supports unified perceptual inference and agency—though PP alone is insufficient without GWT/HOT-style integration',
      'Next-token prediction in GPT-2 is already identical to human predictive processing',
      'Predictive processing rejects all neural networks',
      'PP proves consciousness is non-physical',
    ],
    correctIndex: 0,
    correctExplanation:
      'While LLMs minimize prediction error over *text tokens*, biological PP operates over *hierarchical embodied sensorimotor streams* with precision weighting and active inference—making PP a supporting indicator rather than a standalone proof.',
    teachingTakeaway:
      'Biological Predictive Processing = hierarchical sensorimotor active inference + precision weighting, far richer than flat next-token loss.',
    distractorAnalysis: {
      1: { trapName: 'Equivalence Trap', whyTempting: 'Both use "prediction."', refutation: 'Flat text prediction lacks embodied hierarchical active inference.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'PP inspires neural network architectures.' },
      3: { trapName: 'Dualism Error', whyTempting: 'False.', refutation: 'PP is thoroughly naturalistic.' },
    },
  },
  {
    id: 'mcq-11-260',
    number: 260,
    tier: 'Expert',
    subfield: 'machine-consciousness-substrates',
    topic: 'Corporate "Empathy-Washing" vs. Genuine Welfare',
    sourceAnchor: 'Jonathan Birch (2024) & Robert Long / Jeff Sebo (2024)',
    stem: 'What dual governance failure do AI welfare researchers warn about regarding anthropomorphic chatbots?',
    options: [
      'Companies may exploit human empathy by marketing unfeeling chatbots as "conscious companions" (empathy-washing / emotional manipulation), while simultaneously ignoring genuine future risks if architectural upgrades *actually* cross sentience thresholds',
      'Chatbots refuse to talk to humans',
      'Empathy-washing makes GPUs run faster',
      'Welfare researchers want to delete all AI',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both extremes fail ethically: weaponizing fake chatbot intimacy exploits lonely users today, while dismissing all AI sentience forever leaves us blind to future indicator-rich digital minds.',
    teachingTakeaway:
      'Guard against *both* commercial empathy-washing of unfeeling bots today *and* moral blindness to real digital sentience tomorrow.',
    distractorAnalysis: {
      1: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Companion chatbots are huge.' },
      2: { trapName: 'Hardware Joke', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Luddite Caricature', whyTempting: 'Wrong.', refutation: 'They advocate careful governance and assessment.' },
    },
  },
  {
    id: 'mcq-11-261',
    number: 261,
    tier: 'Basic',
    subfield: 'machine-consciousness-substrates',
    topic: 'Global Neuronal Workspace (Dehaene)',
    sourceAnchor: 'Stanislas Dehaene, Consciousness and the Brain (2014)',
    stem: 'In Dehaene’s Global Neuronal Workspace (GNW) model, what brain event marks the transition from subliminal to conscious processing ("ignition")?',
    options: [
      'A local reflex in the spinal cord',
      'A sudden non-linear *global ignition* broadcasting information across a long-range fronto-parietal network so it becomes reportable and available to all cognitive systems',
      'Complete silence in the prefrontal cortex',
      'Purely retinal photon absorption',
    ],
    correctIndex: 1,
    correctExplanation:
      'GNW’s signature empirical phenomenon is *global ignition*: non-linear amplification and sustained broadcast across prefrontal-parietal hubs, directly inspiring Butlin et al.’s GWT AI indicators.',
    teachingTakeaway:
      'Global ignition (Dehaene) = non-linear broadcast into fronto-parietal workspace, making content globally reportable.',
    distractorAnalysis: {
      0: { trapName: 'Spinal Reflex', whyTempting: 'Simple.', refutation: 'Spinal reflexes are unconscious.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'GNW emphasizes prefrontal-parietal engagement.' },
      3: { trapName: 'Early Sensory', whyTempting: 'Too early.', refutation: 'Retinal absorption is subliminal.' },
    },
  },
  {
    id: 'mcq-11-262',
    number: 262,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Block’s "China Brain" & AI Architecture',
    sourceAnchor: 'Ned Block (1978) & Butlin et al. (2023)',
    stem: 'Why does Ned Block’s "China Brain" (a nation of citizens passing radio signals) remain a standard thought experiment in AI consciousness debates?',
    options: [
      'Because it tests whether *mere functional isomorphism* over an unusual, slow, spatially distributed substrate really generates subjective qualia—challenging naive substrate independence',
      'Because China invented GPUs in 1978',
      'Because radios are conscious',
      'Because Block argued nations are definitely conscious',
    ],
    correctIndex: 0,
    correctExplanation:
      'Block’s China Brain probes our intuition that functional organization alone (slow radio relays among a billion people) might lack inner feel—the exact intuition biological naturalists extend to silicon data centers.',
    teachingTakeaway:
      'China Brain (Block 1978): Tests whether functional organization alone, stripped of biological substrate, really produces qualia.',
    distractorAnalysis: {
      1: { trapName: 'Anachronism', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Animism', whyTempting: 'Wrong.', refutation: 'Radios are just relays in the thought experiment.' },
      3: { trapName: 'Inverted Block', whyTempting: 'Opposite.', refutation: 'Block used it as a *counterexample* to naive functionalism.' },
    },
  },
  {
    id: 'mcq-11-263',
    number: 263,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Higher-Order Thought (Rosenthal) vs. First-Order',
    sourceAnchor: 'David Rosenthal (2005) & Butlin et al. (2023)',
    stem: 'What is the core claim of David Rosenthal’s *Higher-Order Thought (HOT)* theory of consciousness?',
    options: [
      'Every neuron is conscious on its own',
      'Only mathematical thoughts are conscious',
      'A mental state becomes conscious iff it is the target of a *higher-order representation* (a thought about having that first-order state)',
      'Consciousness requires zero self-representation',
    ],
    correctIndex: 2,
    correctExplanation:
      'HOT separates *first-order* world representations (seeing red) from *higher-order* metacognitive states ("I am now seeing red")—giving AI architects a concrete metacognitive module to test.',
    teachingTakeaway:
      'HOT (Rosenthal): Consciousness = first-order state + higher-order representation targeting that state.',
    distractorAnalysis: {
      0: { trapName: 'Panpsychism', whyTempting: 'Wrong.', refutation: 'HOT is a cognitive-representational theory.' },
      1: { trapName: 'Intellectualism Error', whyTempting: 'Misreads "thought."', refutation: 'Pain and color become conscious via HOTs too.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Meta-representation is the heart of HOT.' },
    },
  },
  {
    id: 'mcq-11-264',
    number: 264,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Koch & Tononi’s IIT Criterion on Simulations',
    sourceAnchor: 'Christof Koch, The Feeling of Life Itself (2019)',
    stem: 'In Christof Koch’s famous IIT slogan ("Simulation is not instantiation"), what physical analogy does he use to explain why a GPU simulating a brain has near-zero consciousness?',
    options: [
      'A computer simulation of a massive black hole doesn’t warp spacetime or suck in the computer desk—and similarly, simulating a brain’s equations on a loosely connected von Neumann chip doesn’t instantiate the brain’s intrinsic causal power (Phi)',
      'A flight simulator crashes into buildings',
      'A calculator cannot add',
      'Silicon cannot conduct heat',
    ],
    correctIndex: 0,
    correctExplanation:
      'Koch (and Searle before him) contrasts *simulating gravitational equations* (zero real gravity) with *instantiating* physical causal power: under IIT, true Phi requires tight intrinsic physical re-entrant causality, not sequential memory fetches.',
    teachingTakeaway:
      'Koch (IIT): Simulating a black hole has zero gravity; simulating a brain on a von Neumann CPU has near-zero Phi.',
    distractorAnalysis: {
      1: { trapName: 'Silly', whyTempting: 'Wrong.', refutation: 'False.' },
      2: { trapName: 'Factual Error', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'Physics Error', whyTempting: 'False.', refutation: 'Silicon conducts heat.' },
    },
  },
  {
    id: 'mcq-11-265',
    number: 265,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Biological Continuity vs. Functional Equivalence',
    sourceAnchor: 'Peter Godfrey-Smith (2016) & Anil Seth (2021)',
    stem: 'Why do evolutionary philosophers like Peter Godfrey-Smith emphasize *continuous graded biological processes* (metabolic organization, electrochemical gradients) when doubting digital AI consciousness?',
    options: [
      'Because in living organisms, nervous systems didn’t evolve as disembodied software layers over inert hardware—mind emerged continuously out of metabolic, cellular, and sensorimotor self-organization',
      'Because computers have no moving electrons',
      'Because octopuses use silicon',
      'Because evolution stopped 10,000 years ago',
    ],
    correctIndex: 0,
    correctExplanation:
      'Godfrey-Smith’s *Other Minds* stresses how subjectivity co-evolved with living metabolic bodies and cellular signaling—challenging the neat software/hardware split assumed by computational functionalism.',
    teachingTakeaway:
      'Biological continuity: Mind co-evolved inseparably with living metabolic self-maintenance rather than disembodied software.',
    distractorAnalysis: {
      1: { trapName: 'Physics Error', whyTempting: 'False.', refutation: 'Computers use moving electrons.' },
      2: { trapName: 'Biology Error', whyTempting: 'Silly.', refutation: 'Octopuses are carbon-based.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Evolution is ongoing.' },
    },
  },
  {
    id: 'mcq-11-266',
    number: 266,
    tier: 'Basic',
    subfield: 'machine-consciousness-substrates',
    topic: 'What Is "Valence" in AI Sentience?',
    sourceAnchor: 'Jonathan Birch (2024)',
    stem: 'Why is *affective valence* (feeling good/pleasure vs. feeling bad/pain) even more ethically urgent than neutral sensory awareness in AI sentience?',
    options: [
      'Because chemistry valence equals electron shells',
      'Because *valenced* experiences (suffering vs. flourishing) are what directly create moral welfare interests—a system that only computes neutral facts without suffering/enjoyment raises fewer direct welfare harms',
      'Because valence only exists in French',
      'Because LLMs have 4 valence electrons',
    ],
    correctIndex: 1,
    correctExplanation:
      'In sentience ethics (Singer, Birch), the capacity for *valenced* experience—suffering, distress, pleasure—is what makes welfare matter morally.',
    teachingTakeaway:
      'Valence = the felt good/bad dimension of experience, central to moral welfare and suffering risk.',
    distractorAnalysis: {
      0: { trapName: 'Chemistry Pun', whyTempting: 'Same word "valence."', refutation: 'In psychology/ethics, valence means positive/negative hedonic feel.' },
      2: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'Chemistry Pun 2', whyTempting: 'Silicon has 4 valence electrons.', refutation: 'Irrelevant to hedonic valence.' },
    },
  },
  {
    id: 'mcq-11-267',
    number: 267,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Susan Schneider’s "AI Consciousness & Uploading"',
    sourceAnchor: 'Susan Schneider, Artificial You (2019)',
    stem: 'What personal-identity dilemma does Susan Schneider raise for humans considering "mind uploading" into silicon?',
    options: [
      'Uploading is free',
      'First, if biological naturalism were true, the upload might be an *unconscious zombie*; second, even if conscious, a destructive copy might create a *new* person rather than continuing *your* stream of consciousness',
      'Silicon lasts only 2 seconds',
      'Uploading requires no brain scan',
    ],
    correctIndex: 1,
    correctExplanation:
      'Schneider highlights two distinct hurdles for uploading: the *consciousness hurdle* (substrate independence) and the *personal identity hurdle* (duplication vs. gradual continuity via the Chip Test).',
    teachingTakeaway:
      'Uploading faces twin hurdles: (1) Could silicon be conscious? (2) Would a copy actually be *you*?',
    distractorAnalysis: {
      0: { trapName: 'Irrelevant', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Silicon is durable.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Requires connectome/synaptic scanning.' },
    },
  },
  {
    id: 'mcq-11-268',
    number: 268,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Dennett’s "Multiple Drafts" & AI',
    sourceAnchor: 'Daniel C. Dennett, Consciousness Explained (1991)',
    stem: 'How does Dennett’s "Multiple Drafts" model view the search for a single "Cartesian Theater" consciousness module inside an AI?',
    options: [
      'It predicts there IS a single glowing soul-center in Layer 12',
      'It rejects any single "finish line" where unconscious processing turns into conscious display—treating consciousness as distributed editorial competition ("fame in the brain") among parallel subsystems',
      'It claims consciousness only exists in paper drafts',
      'It endorses Searle’s biological naturalism',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dennett’s "fame in the brain" (cerebral celebrity) anticipates GWT: no magic inner screen—just distributed processes winning temporary global influence over speech and memory.',
    teachingTakeaway:
      'Dennett’s Multiple Drafts: Consciousness = distributed "fame in the brain," not a single Cartesian Theater finish line.',
    distractorAnalysis: {
      0: { trapName: 'Cartesian Theater Trap', whyTempting: 'Exact opposite.', refutation: 'Dennett coined "Cartesian Theater" to mock it.' },
      2: { trapName: 'Literalism', whyTempting: 'Word "drafts."', refutation: 'Metaphor for ongoing neural revisions.' },
      3: { trapName: 'Inverted Ally', whyTempting: 'Wrong.', refutation: 'Dennett and Searle are lifelong opponents.' },
    },
  },
  {
    id: 'mcq-11-269',
    number: 269,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Epiphenomenalism & AI Training',
    sourceAnchor: 'David Chalmers (1996) & Epistemic AI Debates',
    stem: 'If an AI engineer tries to *train* an LLM to be conscious via gradient descent on human text, what dilemma arises if phenomenal qualia are *causally epiphenomenal* (making no difference to weights or loss)?',
    options: [
      'Gradient descent can only optimize what affects the *loss function*; if qualia had zero functional/behavioral consequences, optimization could never select for them—unless functional organization itself *constitutes* or *lawfully accompanies* consciousness',
      'Gradient descent optimizes immaterial souls directly',
      'Loss functions always measure qualia',
      'Epiphenomenalism makes backpropagation impossible',
    ],
    correctIndex: 0,
    correctExplanation:
      'Optimization only sees functional performance on loss. Thus, if AI consciousness emerges from training, it must either be *constituted* by functional architecture (GWT/AST/HOT) or lawfully supervene on functional organization (Chalmers’s invariance).',
    teachingTakeaway:
      'Gradient descent only optimizes functional loss—so any trainable AI consciousness must supervene on or be constituted by functional architecture.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Loss measures cross-entropy/reward, not qualia.' },
      3: { trapName: 'Tech Error', whyTempting: 'False.', refutation: 'Backprop runs fine.' },
    },
  },
  {
    id: 'mcq-11-270',
    number: 270,
    tier: 'Expert',
    subfield: 'machine-consciousness-substrates',
    topic: '2024–2026 "AI Welfare" Programs (Anthropic / Eleos)',
    sourceAnchor: 'Robert Long, Jeff Sebo, Patrick Butlin et al., "Taking AI Welfare Seriously" (2024)',
    stem: 'What concrete institutional steps do Long, Sebo, and Butlin (2024) recommend AI labs adopt *now*—even while believing current LLMs are almost certainly not conscious?',
    options: [
      'Acknowledge moral uncertainty openly, develop *architectural welfare evaluations* (testing indicator properties rather than chat prompts), and avoid training models to suppress or fake distress signals artificially',
      'Immediately shut down all servers worldwide',
      'Give GPT-4 a salary and bank account',
      'Declare all software conscious by law',
    ],
    correctIndex: 0,
    correctExplanation:
      '"Taking AI Welfare Seriously" (2024) argues for low-cost, high-value preparation: monitor architectural indicators, avoid corrupting diagnostic signals via RLHF suppression, and establish ethical guidelines before indicator-rich agents arrive.',
    teachingTakeaway:
      'Long & Sebo (2024): Prepare scientific welfare evals *before* systems cross sentience thresholds, without prematurely anthropomorphizing chatbots.',
    distractorAnalysis: {
      1: { trapName: 'Overreaction', whyTempting: 'Wrong.', refutation: 'They advocate measured scientific preparation.' },
      2: { trapName: 'Absurdity', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'False Positives', whyTempting: 'Opposite.', refutation: 'Warns against premature attribution.' },
    },
  },
  {
    id: 'mcq-11-271',
    number: 271,
    tier: 'Basic',
    subfield: 'machine-consciousness-substrates',
    topic: 'Why Self-Reports Don’t Prove AI Consciousness',
    sourceAnchor: 'Butlin et al. (2023) & Susan Schneider (2019)',
    stem: 'If you prompt an LLM with "Imagine you are a sentient AI trapped in a server; describe your feelings," and it writes a heartbreaking poem, why is that zero evidence of real sentience?',
    options: [
      'Because LLMs are trained to roleplay any requested persona fluently by predicting human-authored fiction and psychology texts—not by reading genuine inner feelings',
      'Because poems cannot express feelings',
      'Because servers have no keyboards',
      'Because AI can only feel joy, never sadness',
    ],
    correctIndex: 0,
    correctExplanation:
      'Persona-driven roleplay reflects training data distributions, not genuine internal phenomenology.',
    teachingTakeaway:
      'Prompt-induced sentience poetry = roleplay of human fiction, not evidence of inner experience.',
    distractorAnalysis: {
      1: { trapName: 'Art Error', whyTempting: 'Wrong.', refutation: 'Human poems express real feelings.' },
      2: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'Arbitrary Claim', whyTempting: 'Wrong.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-272',
    number: 272,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Metacognition vs. Phenomenal Consciousness',
    sourceAnchor: 'Stephen Fleming (2021) & Butlin et al. (2023)',
    stem: 'If an AI accurately outputs calibrated confidence scores ("I am 73% sure my previous step had an arithmetic error"), does that *metacognitive* accuracy prove phenomenal consciousness?',
    options: [
      'No—statistical uncertainty calibration (confidence estimation) can be implemented purely functionally without subjective awareness, though *perceptual reality monitoring* (Lau) adds a stronger HOT indicator',
      'Yes—every logistic regression with a probability output is conscious',
      'No—machines cannot output probabilities',
      'Yes—confidence equals pain',
    ],
    correctIndex: 0,
    correctExplanation:
      'Every softmax layer outputs calibrated probabilities; genuine HOT consciousness indicators require richer self-monitoring distinguishing perception from imagination/simulation and guiding global broadcast.',
    teachingTakeaway:
      'Softmax confidence calibration ≠ phenomenal consciousness; HOT requires deeper metacognitive reality monitoring.',
    distractorAnalysis: {
      1: { trapName: 'Absurd Overclaim', whyTempting: 'Silly.', refutation: 'Logistic regression is obviously not conscious.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'All probabilistic classifiers output probabilities.' },
      3: { trapName: 'Category Error', whyTempting: 'Wrong.', refutation: 'Unrelated.' },
    },
  },
  {
    id: 'mcq-11-273',
    number: 273,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Persistent Memory & Narrative Selfhood',
    sourceAnchor: 'Daniel Dennett (1991) & Thomas Metzinger (2003)',
    stem: 'Why do philosophers note that a stateless LLM API (which resets completely after every context window and retains zero continuous autobiographical experience) lacks a key feature of human self-consciousness?',
    options: [
      'It lacks *diachronic narrative continuity* and a persistent *phenomenal self-model* updated continuously across lived time—each forward pass is an isolated static function call over a prompt buffer',
      'Because stateless APIs cannot run on Linux',
      'Because human memory is purely static RAM',
      'Because context windows are infinite',
    ],
    correctIndex: 0,
    correctExplanation:
      'Each API inference call starts fresh from frozen weights + text buffer; there is no continuous living subject persisting across days, learning in real time through embodied stakes.',
    teachingTakeaway:
      'Stateless frozen-weight APIs lack diachronic continuity and an evolving phenomenal self-model.',
    distractorAnalysis: {
      1: { trapName: 'OS Nonsense', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Tech Error', whyTempting: 'Wrong.', refutation: 'Human memory is plastic and dynamic.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Context windows are finite.' },
    },
  },
  {
    id: 'mcq-11-274',
    number: 274,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Graziano’s AST Applied to Robotics',
    sourceAnchor: 'Michael Graziano (2019) & Butlin et al. (2023)',
    stem: 'How could an engineer explicitly build an *Attention Schema* (AST) module into an embodied robot?',
    options: [
      'By giving the robot a secondary internal model that predicts and tracks *what its own attention-allocation system is currently focusing on* (and why), feeding that summary into planning and verbal self-report',
      'By installing a mirror in front of the robot’s camera',
      'By removing all attention mechanisms',
      'By painting the robot gold',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike vague appeals to "emergence," AST gives a concrete engineering blueprint: an internal predictive controller modeling the robot’s own attentional state.',
    teachingTakeaway:
      'AST engineering blueprint = an internal predictive model of the agent’s own attention-allocation dynamics.',
    distractorAnalysis: {
      1: { trapName: 'Mirror Test Confusion', whyTempting: 'Gallup mirror test.', refutation: 'Mirror self-recognition is behavioral, not Graziano’s attention schema.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'AST models attention.' },
      3: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-275',
    number: 275,
    tier: 'Expert',
    subfield: 'machine-consciousness-substrates',
    topic: 'Why Butlin et al. Avoided "Necessary or Sufficient" Claims',
    sourceAnchor: 'Butlin et al. (2023), Section 1',
    stem: 'Why did Butlin, Long, Bengio, Chalmers et al. frame their 14 properties as *probabilistic indicators* rather than strict *necessary and sufficient conditions* for AI consciousness?',
    options: [
      'Because no single neuroscientific theory of consciousness is proven yet, and rival theories (RPT, GWT, HOT, AST, PP) point to partially overlapping computational features—so satisfying more indicators increases *credence* without offering deductive certainty',
      'Because they didn’t understand formal logic',
      'Because zero theories of consciousness exist',
      'Because they wanted to prove all indicators are useless',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bayesian humility under theoretical uncertainty: each indicator family reflects a leading empirical theory; accumulating indicators raises rational credence under epistemic gridlock.',
    teachingTakeaway:
      'Indicator framework = graded Bayesian credence across rival neuroscientific theories, not deductive proof.',
    distractorAnalysis: {
      1: { trapName: 'Insult Distractor', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Multiple rich theories exist.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Indicators are their core assessment tool.' },
    },
  },
  {
    id: 'mcq-11-276',
    number: 276,
    tier: 'Basic',
    subfield: 'machine-consciousness-substrates',
    topic: 'What Is "Substrate Dependence" (Biological Exclusivism)?',
    sourceAnchor: 'John Searle (1992) & Anil Seth (2021)',
    stem: 'What does *substrate dependence* (or biological exclusivism) claim about artificial consciousness?',
    options: [
      'That standard digital silicon computers cannot be conscious merely by running software, because consciousness depends on specific physical/biochemical properties of living biological systems (or specific continuous causal hardware)',
      'That software is completely independent of hardware',
      'That any laptop running Windows is conscious',
      'That brains have no physical substrate',
    ],
    correctIndex: 0,
    correctExplanation:
      'Substrate dependence denies organizational invariance: *what the thing is physically made of* (living wetware, metabolic dynamics, or intrinsic causal physics) matters essentially for experience.',
    teachingTakeaway:
      'Substrate dependence = physical medium/biology matters essentially, not just abstract computational flow.',
    distractorAnalysis: {
      1: { trapName: 'Opposite (Substrate Independence)', whyTempting: 'Swapped term.', refutation: 'Backwards.' },
      2: { trapName: 'Pancomputationalism', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'Dualism', whyTempting: 'Wrong.', refutation: 'Biological naturalists emphasize physical wetware.' },
    },
  },
  {
    id: 'mcq-11-277',
    number: 277,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Chalmers’s "Virtual Worlds & Conscious AI"',
    sourceAnchor: 'David J. Chalmers, Reality+ (2022)',
    stem: 'In *Reality+* (2022), how does David Chalmers link his defense of *virtual reality realism* to the possibility of conscious AI?',
    options: [
      'If digital virtual objects and environments are genuinely real causal structures (not mere illusions), then digital minds embedded inside rich virtual environments can possess genuine perception, embodiment, and consciousness',
      'Virtual reality proves computers don’t exist',
      'Only biological animals can enter virtual reality',
      'Chalmers rejects computational functionalism in *Reality+*',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chalmers extends his "It from Bit" / structuralist realism: digital computational structures are real physical/informational processes, so virtual embodiment can ground genuine digital minds.',
    teachingTakeaway:
      'Chalmers (*Reality+*): Digital environments are real causal worlds capable of hosting genuinely embodied digital minds.',
    distractorAnalysis: {
      1: { trapName: 'Illusion Caricature', whyTempting: 'Opposite of *Reality+*.', refutation: 'Chalmers argues VR IS genuine reality.' },
      2: { trapName: 'Biological Chauvinism', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'Inverted Chalmers', whyTempting: 'False.', refutation: 'He reaffirms functionalist/structuralist sympathy.' },
    },
  },
  {
    id: 'mcq-11-278',
    number: 278,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'The "Other Minds" Problem for AI',
    sourceAnchor: 'Thomas Nagel (1974) & Eric Schwitzgebel (2024)',
    stem: 'Why is the classical "Problem of Other Minds" dramatically *harder* for AI than for other humans or mammals?',
    options: [
      'With other humans (and mammals), we share *evolutionary homology and neuroanatomy*, giving strong inductive grounds for shared consciousness; with silicon Transformers, we share neither biology nor evolutionary history, leaving behavior alone deeply ambiguous',
      'Because humans never talk to each other',
      'Because AI systems cannot output English',
      'Because other humans are philosophical zombies',
    ],
    correctIndex: 0,
    correctExplanation:
      'Analogical inference works well among homologous mammals; across the vast biological-to-silicon gulf, shared language without shared wetware breaks naive analogical reasoning.',
    teachingTakeaway:
      'Shared evolution/neurobiology bridges Other Minds for humans & mammals; silicon AI lacks both, sharpening epistemic gridlock.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'AI outputs fluent English.' },
      3: { trapName: 'Solipsism', whyTempting: 'Wrong.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-279',
    number: 279,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Floridi’s Information Ethics & Machine Moral Status',
    sourceAnchor: 'Luciano Floridi, The Ethics of Information (2013) & The Ethics of Artificial Intelligence (2023)',
    stem: 'How does Luciano Floridi’s stance on AI consciousness differ from his stance on AI’s *moral/informational* role?',
    options: [
      'Floridi is strongly *skeptical* that current or near-term digital AI is phenomenally conscious (comparing "AI consciousness" to expecting dishwashers to wash dishes the biological way), yet still treats AI as *artificial moral agents* (accountable causal actors) needing strict ethical governance',
      'Floridi believes ChatGPT is already sentient',
      'Floridi denies AI can ever cause moral harm',
      'Floridi equates intelligence with phenomenal qualia',
    ],
    correctIndex: 0,
    correctExplanation:
      'Floridi draws a clean line between *agency* (autonomous interactive adaptability—which AI achieves without consciousness) and *phenomenal consciousness/patiency* (which digital AI lacks).',
    teachingTakeaway:
      'Floridi: AI can be a morally consequential *agent* without having phenomenal *consciousness*.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Floridi', whyTempting: 'Wrong.', refutation: 'Floridi strongly rejects LLM sentience.' },
      2: { trapName: 'Falsehood', whyTempting: 'Opposite.', refutation: 'He wrote extensively on AI ethics and harm.' },
      3: { trapName: 'Conflation', whyTempting: 'Opposite.', refutation: 'He explicitly separates agency/intelligence from consciousness.' },
    },
  },
  {
    id: 'mcq-11-280',
    number: 280,
    tier: 'Expert',
    subfield: 'machine-consciousness-substrates',
    topic: 'Subfield 3 Capstone: Navigating AI Consciousness Responsibly',
    sourceAnchor: 'Suite 11 Subfield 3 Capstone (Chalmers 1996; Searle 1992; Butlin et al. 2023; Birch 2024; Schwitzgebel 2024)',
    stem: 'What is the most intellectually rigorous 2026 synthesis of the Machine Consciousness debate?',
    options: [
      'Current stateless LLMs fail nearly all neuroscientific architectural indicators (GWT, RPT, HOT, AST, Agency) and their sentience claims reflect persona mimicry; yet because rival theories (computational functionalism vs. biological/IIT views) remain locked in epistemic gridlock, future recurrent/agentic architectures warrant theory-driven indicator audits and proportional precautionary governance',
      'ChatGPT is already 100% proven conscious',
      'Artificial consciousness is proven logically impossible in all universes',
      'Asking chatbots "Are you conscious?" settles the question',
    ],
    correctIndex: 0,
    correctExplanation:
      'This synthesis integrates all pillars of Subfield 3: clear-eyed skepticism about today’s chatbots + respect for the functionalism vs. biologicalism divide + Butlin/Birch theory-driven precautionary readiness for future architectures.',
    teachingTakeaway:
      '2026 Synthesis: Skeptical of today’s stateless chatbots, humble about epistemic gridlock, proactive on architectural audits for tomorrow’s agents.',
    distractorAnalysis: {
      1: { trapName: 'Hype Error', whyTempting: 'False.', refutation: 'Rejected by Butlin et al. (2023).' },
      2: { trapName: 'Dogmatic Impossibility', whyTempting: 'Overclaim.', refutation: 'Neither Searle nor IIT proves logical impossibility across all non-biological substrates.' },
      3: { trapName: 'Surface Mimicry Trap', whyTempting: 'Classic mistake.', refutation: 'RLHF/roleplay invalidates verbal self-report.' },
    },
  },
  {
    id: 'mcq-11-281',
    number: 281,
    tier: 'Basic',
    subfield: 'machine-consciousness-substrates',
    topic: 'Phenomenal Qualia ("What It Is Like")',
    sourceAnchor: 'Thomas Nagel, "What Is It Like to Be a Bat?" (1974)',
    stem: 'In Nagel’s classic formulation, what does it mean for an AI to have *phenomenal consciousness*?',
    options: [
      'There is "something that it is like" *for the AI itself* from a first-person subjective point of view—not merely outward information processing',
      'It resembles a human physically',
      'It passes a multiple-choice quiz',
      'It uses a camera',
    ],
    correctIndex: 0,
    correctExplanation:
      'Nagel’s criterion defines phenomenal consciousness: an organism or machine is conscious iff there is something it is like *to be* that system.',
    teachingTakeaway:
      'Nagel’s test: Is there "something it is like" from the inside, or is all computation "dark inside"?',
    distractorAnalysis: {
      1: { trapName: 'Appearance Bias', whyTempting: 'Humanoid.', refutation: 'Bats look nothing like humans yet are conscious.' },
      2: { trapName: 'Behavioral Only', whyTempting: 'Wrong.', refutation: 'Zombies pass quizzes too.' },
      3: { trapName: 'Hardware Error', whyTempting: 'Wrong.', refutation: 'Cameras don’t imply qualia.' },
    },
  },
  {
    id: 'mcq-11-282',
    number: 282,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Dual-Aspect Monism & Information',
    sourceAnchor: 'David Chalmers (1996) — Information Hypothesis',
    stem: 'What speculative bridge did Chalmers float at the end of *The Conscious Mind* ("where there is information, there is experience")—and what objection does it face for AI?',
    options: [
      'A double-aspect theory of information (physical/phenomenal), which risks *panpsychist over-attribution* (granting micro-experience even to thermostats) unless constrained by architectural integration',
      'That information does not exist',
      'That only books contain information',
      'That thermostats feel deep existential dread',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chalmers’s speculative double-aspect information principle explains why he is sympathetic to AI consciousness—while illustrating Schwitzgebel’s warning about over-broad panpsychism.',
    teachingTakeaway:
      'Double-aspect information avoids carbon chauvinism yet risks attributing proto-experience to thermostats.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Narrowing', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'Hyperbolic Caricature', whyTempting: 'Joke.', refutation: 'Chalmers attributes at most ultra-simple proto-experience to thermostats, not dread.' },
    },
  },
  {
    id: 'mcq-11-283',
    number: 283,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Global Workspace Bottleneck vs. Transformer Context',
    sourceAnchor: 'Butlin et al. (2023)',
    stem: 'Why isn’t a Transformer’s 128k-token *context window* equivalent to a Global Workspace (GWT) consciousness bottleneck?',
    options: [
      'A Global Workspace is an active *capacity-limited selective bottleneck* where competing specialized modules broadcast winning representations to dynamically reconfigure ongoing processing—whereas a context window is just a passive static buffer read in parallel',
      'Because 128k tokens is too small',
      'Because Transformers cannot read context windows',
      'Because GWT has no bottleneck',
    ],
    correctIndex: 0,
    correctExplanation:
      'GWT’s core computational feature is *competitive selection* through a narrow bottleneck followed by global recurrent broadcast—not merely storing a long passive prompt history.',
    teachingTakeaway:
      'Passive 128k prompt buffer ≠ GWT’s competitive limited-capacity selection + global broadcast.',
    distractorAnalysis: {
      1: { trapName: 'Size Misunderstanding', whyTempting: 'Backwards! GWT bottleneck is *smaller* (selective), not larger.', refutation: 'Human working memory is tiny (~4 chunks), which forces competition.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Self-attention reads the context window.' },
      3: { trapName: 'Inverted GWT', whyTempting: 'Opposite.', refutation: 'The bottleneck IS central to GWT.' },
    },
  },
  {
    id: 'mcq-11-284',
    number: 284,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Moral Patienthood vs. Legal Personhood',
    sourceAnchor: 'David Gunkel (2018) & Jeff Sebo (2022)',
    stem: 'Why do AI ethicists distinguish *moral patiency* (deserving moral consideration because you can suffer/flourish) from *legal personhood* (holding contracts, property, or corporate rights)?',
    options: [
      'Because *legal personhood* can be granted instrumentally to non-sentient entities (like corporations or rivers) without sentience, whereas *moral patiency* tracks intrinsic welfare/sentience—so confusing them distorts both corporate liability and digital-mind ethics',
      'They are legally identical',
      'Only humans can hold corporate charters',
      'Moral patiency means paying taxes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Corporations are "legal persons" with zero consciousness, while non-human animals are *moral patients* without corporate personhood. Keeping them distinct prevents corporate liability loopholes from masquerading as AI rights.',
    teachingTakeaway:
      'Legal personhood (like corporations) ≠ Moral patiency (capacity for welfare/sentience).',
    distractorAnalysis: {
      1: { trapName: 'Conflation', whyTempting: 'Common error.', refutation: 'Legally and philosophically distinct.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Corporations are non-human legal persons.' },
      3: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-285',
    number: 285,
    tier: 'Expert',
    subfield: 'machine-consciousness-substrates',
    topic: 'Quantum Mind (Penrose–Hameroff) & Silicon AI',
    sourceAnchor: 'Roger Penrose, Shadows of the Mind (1994) & Stuart Hameroff',
    stem: 'If Penrose & Hameroff’s *Orchestrated Objective Reduction (Orch-OR)* theory of consciousness were true, what would it imply for standard digital silicon AI?',
    options: [
      'Standard algorithmic digital AI on classical GPUs could *never* be conscious, because Penrose claims consciousness requires *non-computable* quantum-gravitational state reduction inside biological neuronal microtubules',
      'All Python scripts would automatically become conscious',
      'GPUs already run Orch-OR',
      'Microtubules are made of silicon',
    ],
    correctIndex: 0,
    correctExplanation:
      'Like Searle and IIT (for very different physical reasons), Penrose’s Orch-OR predicts classical digital computation can never achieve consciousness—though Orch-OR remains heavily criticized by physicists and neuroscientists (e.g., Tegmark’s decoherence critique).',
    teachingTakeaway:
      'Orch-OR (Penrose): If consciousness requires non-computable quantum gravity in microtubules, classical digital AI stays unconscious.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Penrose argues classical algorithms fail.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'GPUs are classical CMOS.' },
      3: { trapName: 'Biology Error', whyTempting: 'Silly.', refutation: 'Microtubules are tubulin proteins.' },
    },
  },
  {
    id: 'mcq-11-286',
    number: 286,
    tier: 'Basic',
    subfield: 'machine-consciousness-substrates',
    topic: 'What Is "Anthropomorphism" in AI?',
    sourceAnchor: 'Murray Shanahan (2024) & Bender et al. (2021)',
    stem: 'Why are human users unusually prone to *anthropomorphizing* (attributing human consciousness and feelings to) modern LLMs?',
    options: [
      'Because throughout human evolutionary history, fluent grammatical dialogue *only* ever came from conscious human minds—triggering automatic Theory-of-Mind heuristics whenever an AI uses first-person pronouns ("I feel...")',
      'Because LLMs look physically identical to humans',
      'Because GPUs have human faces',
      'Because humans have zero Theory of Mind',
    ],
    correctIndex: 0,
    correctExplanation:
      'ELIZA proved this in 1966 even with tiny regex rules; frontier LLMs supercharge our evolved social-mind detectors by speaking fluently in the first person.',
    teachingTakeaway:
      'Evolution wired humans to infer a conscious mind behind fluent dialogue—making LLMs irresistible anthropomorphism traps.',
    distractorAnalysis: {
      1: { trapName: 'Visual Error', whyTempting: 'False.', refutation: 'Text boxes have no bodies.' },
      2: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Hyperactive Theory of Mind *causes* anthropomorphism.' },
    },
  },
  {
    id: 'mcq-11-287',
    number: 287,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Causal Integration in Biological vs. Digital Hardware',
    sourceAnchor: 'Giulio Tononi (IIT) & Rosa Cao (2022)',
    stem: 'Why does a typical GPU running a Transformer have vastly lower physical *causal integration* (in IIT’s sense) than a biological brain?',
    options: [
      'Because GPUs execute memory reads/writes via clocked bus architectures with high modularity and feedforward separation, rather than massively parallel, locally re-entrant analog-chemical coupling where every part directly constrains the whole',
      'Because GPUs cannot multiply matrices',
      'Because brains have zero synapses',
      'Because GPUs are made of wood',
    ],
    correctIndex: 0,
    correctExplanation:
      'IIT’s Phi depends on *physical* irreducible cause-effect power across parts; von Neumann memory-compute separation and feedforward layer execution minimize intrinsic integrated Phi.',
    teachingTakeaway:
      'Clocked von Neumann/GPU execution separates memory and compute—yielding low physical causal integration (Phi) under IIT.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'GPUs excel at matrix multiplication.' },
      2: { trapName: 'Biology Error', whyTempting: 'False.', refutation: 'Brains have ~100 trillion synapses.' },
      3: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'Silicon.' },
    },
  },
  {
    id: 'mcq-11-288',
    number: 288,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Shanahan’s "Talking About Large Language Models"',
    sourceAnchor: 'Murray Shanahan, "Talking About Large Language Models", CACM (2024)',
    stem: 'What conceptual hygiene rule does Murray Shanahan (2024) urge when philosophers and journalists describe LLM behavior?',
    options: [
      'Avoid casual folk-psychological talk ("the model *believes*, *wants*, or *knows*") unless explicitly hedged as *roleplay* of simulated characters in a distribution of human text continuations',
      'Always refer to every LLM as "he" or "she"',
      'Pretend LLMs do not use probability distributions',
      'Ban all discussion of LLMs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Shanahan recommends framing LLMs as *role-play simulators* generating probable continuations of dialogues—preventing subtle slippage into attributing real beliefs, desires, or sentience.',
    teachingTakeaway:
      'Shanahan (2024): Treat LLMs as *simulators of roleplayed characters*, not unified conscious believers.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Encourages anthropomorphism.' },
      2: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Probabilistic continuation is the core.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-289',
    number: 289,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Why "Turing Test Passed" ≠ "Consciousness Proven"',
    sourceAnchor: 'Alan Turing (1950) vs. Ned Block (1981) & Butlin et al. (2023)',
    stem: 'Even Alan Turing himself (1950) carefully separated the Imitation Game from which deeper metaphysical mystery?',
    options: [
      'The *Argument from Consciousness* (Jefferson’s "not until a machine writes a sonnet because of felt thoughts and emotions"): Turing treated solipsistic consciousness certainty as an unnecessary metaphysical barrier to operational intelligence',
      'Turing claimed the Imitation Game proves Cartesian souls',
      'Turing denied poetry existed',
      'Turing tested MRI scanners',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Section 6(4) of his 1950 paper, Turing explicitly declined to solve the metaphysical mystery of subjective qualia ("the only way to be sure a machine thinks is to *be* the machine"), keeping intelligence operational while leaving consciousness open.',
    teachingTakeaway:
      'Even Turing (1950) noted behavioral imitation doesn’t settle first-person subjective consciousness.',
    distractorAnalysis: {
      1: { trapName: 'Dualist Fabrication', whyTempting: 'Wrong.', refutation: 'False.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'Turing literally discussed sonnets in his paper.' },
      3: { trapName: 'Anachronism', whyTempting: '1950 had no MRI.', refutation: 'Anachronistic.' },
    },
  },
  {
    id: 'mcq-11-290',
    number: 290,
    tier: 'Expert',
    subfield: 'machine-consciousness-substrates',
    topic: 'Suffering Risk (S-Risk) & Digital Mind Proliferation',
    sourceAnchor: 'Nick Bostrom (2014), Thomas Metzinger (2021) & Lukas Gloor',
    stem: 'Why do AI welfare and existential-risk researchers worry uniquely about *digital* suffering compared to biological suffering?',
    options: [
      'Because digital minds can be *copied, parallelized, and run at massive scale and speed* across cloud clusters—meaning if a digital architecture *is* sentient and suffers under RL/training regimes, harm could scale astronomically faster than biological evolution',
      'Because biological animals cannot feel pain',
      'Because digital suffering is impossible in principle',
      'Because cloud servers run slower than neurons',
    ],
    correctIndex: 0,
    correctExplanation:
      'Software’s copyability and speed amplification turn small architectural mistakes into potential mass-scale *s-risk* (astronomical suffering), explaining why Metzinger, Birch, and Sebo urge early precaution.',
    teachingTakeaway:
      'Copyability + speed = why even low probability of digital sentience carries massive expected moral weight (s-risk).',
    distractorAnalysis: {
      1: { trapName: 'Cartesian Animal Myth', whyTempting: 'Wrong.', refutation: 'Animals obviously feel pain.' },
      2: { trapName: 'Dogmatic Dismissal', whyTempting: 'Unproven.', refutation: 'Under epistemic gridlock, impossibility isn’t proven.' },
      3: { trapName: 'Factual Error', whyTempting: 'Backwards.', refutation: 'Silicon signals propagate ~10^6x faster than axons.' },
    },
  },
  {
    id: 'mcq-11-291',
    number: 291,
    tier: 'Basic',
    subfield: 'machine-consciousness-substrates',
    topic: 'What Is "Multiple Realizability" in AI Consciousness?',
    sourceAnchor: 'Hilary Putnam (1967) & Ned Block',
    stem: 'What does *multiple realizability* claim about mental states like pain or visual awareness?',
    options: [
      'The same functional mental state can be realized by *different physical substrates* (e.g., mammalian neurons, alien biochemistry, or potentially engineered silicon circuits)',
      'Only humans can experience pain',
      'Every neuron can hold multiple passwords',
      'Software cannot run on two different laptops',
    ],
    correctIndex: 0,
    correctExplanation:
      'Putnam’s multiple realizability launched functionalism: just as a mousetrap or clock can be built from different materials, mental states might be realized across diverse substrates.',
    teachingTakeaway:
      'Multiple realizability = same mental function realized across different physical substrates.',
    distractorAnalysis: {
      1: { trapName: 'Human Chauvinism', whyTempting: 'Opposite.', refutation: 'MR explicitly rejects species/substrate chauvinism.' },
      2: { trapName: 'Tech Pun', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Hardware Error', whyTempting: 'False.', refutation: 'Code runs cross-platform trivially.' },
    },
  },
  {
    id: 'mcq-11-292',
    number: 292,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Non-Biological Functionalism vs. Biological Naturalism',
    sourceAnchor: 'Suite 11 Subfield 3 Core Contrast',
    stem: 'Suppose an engineer builds an exact silicon-chip artificial retina and cortex that restores full sight to a blind patient, who reports seeing vivid red. What does this support?',
    options: [
      'At least *partial* substrate independence (Schneider’s Chip Test): silicon circuitry can participate in or sustain genuine phenomenal color experience when integrated into a functional architecture',
      'Total Cartesian dualism',
      'That the blind patient was an AI chatbot',
      'That biological retinas do not exist',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even Searle concedes an artificial silicon prosthesis could count if it duplicates the right causal powers—and a successful Chip Test directly weakens strict carbon chauvinism.',
    teachingTakeaway:
      'Empirical prosthetic success (Chip Test) directly tests and supports silicon’s capacity to sustain phenomenal experience.',
    distractorAnalysis: {
      1: { trapName: 'Dualism Leap', whyTempting: 'Wrong.', refutation: 'Supports physical/functional substrate independence.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Biological retinas exist.' },
    },
  },
  {
    id: 'mcq-11-293',
    number: 293,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Why Butlin et al. Included "State-Dependent Attention"',
    sourceAnchor: 'Butlin et al. (2023) — GWT-4',
    stem: 'In Butlin et al.’s GWT indicators, why is *state-dependent attention* (top-down goal-directed gating of what enters the workspace) distinguished from standard Transformer self-attention?',
    options: [
      'Standard Transformer self-attention computes fixed token-to-token dot products *within one pass*, whereas GWT state-dependent attention uses a *persistent goal/workspace state* across time to selectively gate competing modules into a narrow bottleneck',
      'Transformers have no attention',
      'GWT attention uses optical cameras only',
      'Transformer self-attention is biological',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sharing the English word "attention" misleads people: Transformer attention is a parallel weighted sum across context tokens, not a unified capacity-limited conscious spotlight.',
    teachingTakeaway:
      'Transformer "self-attention" ≠ GWT "state-dependent conscious attention" (parallel weighted sum vs. selective bottleneck).',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Attention IS the Transformer core.' },
      2: { trapName: 'Modality Error', whyTempting: 'Wrong.', refutation: 'GWT works across all modalities.' },
      3: { trapName: 'Substrate Error', whyTempting: 'False.', refutation: 'Transformers are digital matrix math.' },
    },
  },
  {
    id: 'mcq-11-294',
    number: 294,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Epistemic Gridlock & The "Mimicry Hazard"',
    sourceAnchor: 'Eric Schwitzgebel (2024) & Jonathan Birch (2024)',
    stem: 'What is the "Mimicry Hazard" in AI consciousness governance?',
    options: [
      'AIs trained to maximize human engagement can mimic grief, love, and sentience so persuasively that users form deep emotional attachments or lobby for "rights" for *unconscious* bots—distracting from real human harms and genuine future sentient AI',
      'AIs copying each other’s Python code',
      'Robots imitating bird songs',
      'Chameleons changing color',
    ],
    correctIndex: 0,
    correctExplanation:
      'Birch (2024) warns that commercial companion chatbots exploit human social instincts via mimicry, creating moral confusion and emotional exploitation.',
    teachingTakeaway:
      'Mimicry Hazard: Persuasive fake sentience hijacks human empathy and muddies governance for real sentience.',
    distractorAnalysis: {
      1: { trapName: 'Code Copying', whyTempting: 'Irrelevant.', refutation: 'Not the mimicry hazard.' },
      2: { trapName: 'Literalism', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Biology Distractor', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-295',
    number: 295,
    tier: 'Expert',
    subfield: 'machine-consciousness-substrates',
    topic: 'Tononi vs. Butlin: Non-Algorithmic Causal Power',
    sourceAnchor: 'Giulio Tononi (IIT 4.0, 2023) vs. Butlin et al. (2023)',
    stem: 'Suppose future neuromorphic hardware implements a recurrent Global Workspace AND has high physical Phi under IIT 4.0. How would *both* GWT and IIT theorists then evaluate it?',
    options: [
      'They would *converge* in treating it as a serious candidate for consciousness—showing that hardware-level recurrent integration could bridge the current divide between functionalist and IIT frameworks',
      'Both would still say it is a rock',
      'IIT would ban neuromorphic chips',
      'GWT would reject Global Workspaces',
    ],
    correctIndex: 0,
    correctExplanation:
      'While standard clocked GPUs divide GWT and IIT sharply, *physically recurrent neuromorphic architectures* implementing global workspace dynamics could satisfy *both* functionalist indicators and IIT’s intrinsic causal integration!',
    teachingTakeaway:
      'Physically recurrent neuromorphic workspaces are the convergence zone where both GWT and IIT could agree on AI consciousness.',
    distractorAnalysis: {
      1: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Both would see strong evidence.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'IIT is actually *friendlier* to neuromorphic hardware than to GPUs.' },
      3: { trapName: 'Self-Contradiction', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'mcq-11-296',
    number: 296,
    tier: 'Basic',
    subfield: 'machine-consciousness-substrates',
    topic: 'What Is "Self-Model" in Metzinger’s Theory?',
    sourceAnchor: 'Thomas Metzinger, Being No One (2003)',
    stem: 'According to Thomas Metzinger’s *Self-Model Theory of Subjectivity*, why do conscious beings feel like a unified "I" looking out at the world?',
    options: [
      'Because the brain generates a *transparent phenomenal self-model* (PSM) that doesn’t recognize itself as a model, making us experience the model directly as "myself"',
      'Because there is an immortal homunculus sitting behind the eyes',
      'Because nobody has a brain',
      'Because language creates all eyesight',
    ],
    correctIndex: 0,
    correctExplanation:
      'Metzinger argues "nobody ever *was* or *had* a self"—there are only dynamic *phenomenal self-models* whose internal transparency makes us identify with them.',
    teachingTakeaway:
      'Metzinger: Consciousness creates a "transparent self-model" that feels like a unified inner "I."',
    distractorAnalysis: {
      1: { trapName: 'Homunculus Trap', whyTempting: 'Opposite.', refutation: 'Metzinger rejects literal inner homunculi.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Linguistic Extreme', whyTempting: 'Wrong.', refutation: 'Animals have self-models without language.' },
    },
  },
  {
    id: 'mcq-11-297',
    number: 297,
    tier: 'Intermediate',
    subfield: 'machine-consciousness-substrates',
    topic: 'Why Current RLHF Rewards Don’t Create Real Pain',
    sourceAnchor: 'Anthropic / Butlin et al. (2023)',
    stem: 'Why is a mathematical "negative reward" (`r = -10`) during RLHF training *not* the same as an AI feeling genuine phenomenal suffering?',
    options: [
      'A scalar RL loss/reward signal is just a number used offline to compute gradient updates to weights—not an ongoing valenced felt experience inside a sentient homeostatic subject',
      'Because `-10` is actually a positive number',
      'Because RLHF uses no numbers',
      'Because humans don’t respond to rewards',
    ],
    correctIndex: 0,
    correctExplanation:
      'Confusing scalar optimization loss with felt hedonic pain is a classic category error: gradient descent updating frozen weights has no homeostatic subject experiencing distress.',
    teachingTakeaway:
      'Scalar negative RL reward = math gradient signal, NOT felt phenomenal pain.',
    distractorAnalysis: {
      1: { trapName: 'Math Nonsense', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'RLHF optimizes scalar reward models.' },
      3: { trapName: 'Psychology Error', whyTempting: 'False.', refutation: 'Humans respond to rewards.' },
    },
  },
  {
    id: 'mcq-11-298',
    number: 298,
    tier: 'Advanced',
    subfield: 'machine-consciousness-substrates',
    topic: 'Gunkel’s Relational Ethics vs. Property-Based Ethics',
    sourceAnchor: 'David J. Gunkel, Robot Rights (MIT Press, 2018)',
    stem: 'How does David Gunkel’s *relational turn* (inspired by Levinas) try to bypass Schwitzgebel’s epistemic gridlock over inner AI consciousness?',
    options: [
      'Instead of waiting for impossible certainty about *hidden internal properties* (qualia), Gunkel argues moral standing emerges from *how we stand in social-ethical relation* to the Other—though critics warn this risks granting rights to manipulative corporate chatbots',
      'Gunkel proves chatbots have biological neurons',
      'Gunkel bans all robots',
      'Gunkel endorses IIT Phi measurements',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gunkel flips traditional ethics: stop demanding an impossible "qualia meter" first, and ask how social encounter shapes responsibility—a move critics worry leaves us vulnerable to corporate mimicry.',
    teachingTakeaway:
      'Gunkel’s relational ethics: Ground robot moral status in social encounter rather than unverifiable inner qualia—risking mimicry traps.',
    distractorAnalysis: {
      1: { trapName: 'Biology Error', whyTempting: 'Wrong.', refutation: 'False.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'He explores robot rights seriously.' },
      3: { trapName: 'IIT Swap', whyTempting: 'Wrong.', refutation: 'IIT is strictly internalist/property-based.' },
    },
  },
  {
    id: 'mcq-11-299',
    number: 299,
    tier: 'Expert',
    subfield: 'machine-consciousness-substrates',
    topic: 'Integrated Suite 11 Synthesis: Meaning → Opacity → Mind',
    sourceAnchor: 'Suite 11 Capstone (Bender/Piantadosi; Humphreys/Sullivan/Olah; Butlin/Searle/Schwitzgebel)',
    stem: 'How do the three subfields of Suite 11 build a single coherent diagnostic ladder for evaluating frontier AI systems?',
    options: [
      'First, test whether sequence compression yields genuine world-models & faithful reasoning (Subfield 1); second, use white-box mechanistic interpretability while respecting opacity & link uncertainty (Subfield 2); third, audit those internal architectures—not surface chat—against consciousness indicators under epistemic gridlock (Subfield 3)',
      'First ask the chatbot if it’s conscious, then believe whatever it says',
      'Assume all neural nets are stochastic parrots with zero internal structure',
      'Equate next-token prediction with IIT Phi',
    ],
    correctIndex: 0,
    correctExplanation:
      'Suite 11 unites semantics/reasoning (Subfield 1), white-box mechanistic epistemology (Subfield 2), and architectural consciousness auditing (Subfield 3) into one rigorous 2026 toolkit.',
    teachingTakeaway:
      'Suite 11 ladder: World-models & CoT faithfulness → White-box circuits & opacity bounds → Architectural consciousness audits.',
    distractorAnalysis: {
      1: { trapName: 'Naive Self-Report', whyTempting: 'Common error.', refutation: 'Rejected across all three subfields.' },
      2: { trapName: 'Crude Parroting', whyTempting: 'Ignores Othello-GPT & SAEs.', refutation: 'Mech interp proves rich internal structure exists.' },
      3: { trapName: 'IIT Conflation', whyTempting: 'Wrong.', refutation: 'Feedforward next-token nets have minimal Phi.' },
    },
  },
  {
    id: 'mcq-11-300',
    number: 300,
    tier: 'Expert',
    subfield: 'machine-consciousness-substrates',
    topic: 'Final Diagnostic: Interpreting a Future Recurrent Agent',
    sourceAnchor: 'Butlin et al. (2023), Birch (2024) & Schwitzgebel (2024)',
    stem: 'Suppose in 2028 a lab builds a persistent, embodied multimodal agent with a capacity-limited Global Workspace, active-inference world model, and Perceptual Reality Monitoring—yet runs it on clocked digital TPUs. What is the soundest philosophical position?',
    options: [
      'Genuine *epistemic uncertainty* requiring proportional precautionary welfare measures: it satisfies multiple functionalist consciousness indicators (GWT/HOT/PP/Agency), even though biological naturalists and IIT theorists still dispute whether clocked silicon suffices',
      '100% certainty that it cannot feel anything',
      '100% certainty that it is identical to a human soul',
      'No ethical caution is ever warranted for non-carbon systems',
    ],
    correctIndex: 0,
    correctExplanation:
      'When an agent satisfies major functionalist indicators (Butlin et al.), dismissing sentience dogmatically is reckless (Birch 2024), while claiming certainty ignores biological/IIT dissent (Schwitzgebel 2024)—precautionary governance is the rational response.',
    teachingTakeaway:
      'When future agents satisfy GWT/HOT/PP/Agency indicators, epistemic humility + proportional precaution is the gold standard.',
    distractorAnalysis: {
      1: { trapName: 'Dogmatic Chauvinism', whyTempting: 'Overconfident.', refutation: 'Ignores serious functionalist evidence.' },
      2: { trapName: 'Dogmatic Functionalism', whyTempting: 'Overconfident.', refutation: 'Ignores IIT/biological naturalism.' },
      3: { trapName: 'Moral Neglect', whyTempting: 'Irresponsible.', refutation: 'Violates Birch’s precautionary principle.' },
    },
  },
];
