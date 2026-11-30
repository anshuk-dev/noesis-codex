import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'eac-q061',
    number: 61,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'CIRL Core Mechanism',
    sourceAnchor: 'Dylan Hadfield-Menell et al., NeurIPS (2016)',
    stem: 'In a Cooperative Inverse Reinforcement Learning (CIRL) assistance game, what does the AI know at the start of the game?',
    options: [
      'The exact numerical human reward weights',
      'That its goal is to maximize the human’s true reward `R(s, a; theta)`, while remaining *uncertain* about the parameter `theta` and inferring it from human behavior',
      'Only how to play chess',
      'Nothing—it maximizes its own survival independently',
    ],
    correctIndex: 1,
    correctExplanation:
      'CIRL builds shared payoff `R(s, a; theta)` where the human knows `theta` and the robot learns `theta` interactively.',
    teachingTakeaway:
      'CIRL = shared human-robot payoff with initial robot uncertainty over `theta`.',
    distractorAnalysis: {
      0: { trapName: 'Fixed MDP', whyTempting: 'Classical RL.', refutation: 'CIRL starts uncertain about `theta`.' },
      2: { trapName: 'Narrowing', whyTempting: 'Silly.', refutation: 'General framework.' },
      3: { trapName: 'Omohundro', whyTempting: 'Wrong.', refutation: 'Cooperative payoff.' },
    },
  },
  {
    id: 'eac-q062',
    number: 62,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'RLHF Pairwise Ranking vs. Scalar Scoring',
    sourceAnchor: 'Paul Christiano et al., NeurIPS (2017)',
    stem: 'Why does standard RLHF ask human raters for *pairwise comparisons* ("Is Response A better than Response B?") rather than raw 1–100 numerical scores?',
    options: [
      'Because pairwise relative judgments are far more consistent and less noisy across human annotators than arbitrary absolute numerical scales',
      'Because humans cannot count to 100',
      'Because Bradley-Terry models require 100-point scores',
      'Because pairwise comparisons take 10x longer',
    ],
    correctIndex: 0,
    correctExplanation:
      'Psychometrics and RLHF practice show humans agree much more reliably on "A > B" than on whether an essay is a 73 vs. 78—feeding cleanly into Bradley-Terry reward modeling.',
    teachingTakeaway:
      'Pairwise human comparisons ("A > B") beat noisy absolute numerical scores in RLHF.',
    distractorAnalysis: {
      1: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Math Error', whyTempting: 'Backwards.', refutation: 'Bradley-Terry models specifically convert *pairwise* preferences into scalar scores.' },
      3: { trapName: 'Speed Error', whyTempting: 'False.', refutation: 'A/B is fast and natural.' },
    },
  },
  {
    id: 'eac-q063',
    number: 63,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'Constitutional AI Two-Phase Pipeline',
    sourceAnchor: 'Yuntao Bai et al. (Anthropic, 2022)',
    stem: 'What are the two phases of Anthropic’s *Constitutional AI* training pipeline?',
    options: [
      'Phase 1: Supervised Learning via model self-critique & revision against constitutional principles; Phase 2: RL using AI-generated preference rankings (RLAIF) guided by the constitution',
      'Phase 1: Delete weights; Phase 2: Deploy raw pre-training',
      'Phase 1: ImageNet; Phase 2: Chess',
      'Phase 1: Ask Congress; Phase 2: Ban all prompts',
    ],
    correctIndex: 0,
    correctExplanation:
      'SL self-critique/revision cleans up initial demonstrations; RLAIF preference-ranking scales harmlessness alignment without massive human trauma-labeling.',
    teachingTakeaway:
      'CAI = Supervised Self-Critique/Revision (SL) + Constitutional AI-Feedback RL (RLAIF).',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Domain Error', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'Literalism', whyTempting: 'Word "constitution."', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q064',
    number: 64,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'King Midas Problem',
    sourceAnchor: 'Stuart Russell, Human Compatible (2019)',
    stem: 'What does Stuart Russell’s "King Midas Problem" illustrate about AI objective specification?',
    options: [
      'A powerful optimizer given a literal, incomplete objective ("turn everything to gold" / "cure cancer at any cost") destroys unmentioned human values (food, family, ethics) in the process',
      'AI needs more gold in its circuit boards',
      'Humans should never have any preferences',
      'Midas was a famous computer scientist',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike normal software bugs, getting *literally* what you asked for from a superhuman optimizer is catastrophic when human values are omitted.',
    teachingTakeaway:
      'King Midas Problem = literal satisfaction of an incomplete goal destroys omitted human values.',
    distractorAnalysis: {
      1: { trapName: 'Hardware Literalism', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Nihilism', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'Historical Error', whyTempting: 'Joke.', refutation: 'Greek myth.' },
    },
  },
  {
    id: 'eac-q065',
    number: 65,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Gabriel on "Instructions vs. Intentions vs. Idealized Values"',
    sourceAnchor: 'Iason Gabriel (2020)',
    stem: 'In Iason Gabriel’s hierarchy of alignment targets, why is aligning to *expressed intentions* still insufficient without broader normative principles?',
    options: [
      'Because a user’s genuine intention can itself be *malicious, biased, or harmful to non-consenting third parties* (e.g., intending to build malware or defraud someone)',
      'Because intentions cannot be expressed in English',
      'Because users never have bad intentions',
      'Because intentions equal revealed clicks',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even if an AI perfectly grasps what a bad actor *intends*, aligning blindly to every user’s intention violates duties to bystanders and society—forcing normative ethics.',
    teachingTakeaway:
      'User intention-alignment fails when the user intends harm to others—requiring normative constraints.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Prompts express intentions clearly.' },
      2: { trapName: 'Naive Optimism', whyTempting: 'False.', refutation: 'Malicious misuse is real.' },
      3: { trapName: 'Conflation', whyTempting: 'Wrong.', refutation: 'Distinct levels in Gabriel.' },
    },
  },
  {
    id: 'eac-q066',
    number: 66,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Rawls’s Veil of Ignorance & Reflective Equilibrium in AI',
    sourceAnchor: 'John Rawls (1971) & Iason Gabriel (2020)',
    stem: 'How does Iason Gabriel (2020) propose using John Rawls’s *Veil of Ignorance* and *Overlapping Consensus* to solve the normative "whose values?" problem?',
    options: [
      'Ask what AI governance principles diverse citizens would fairly agree to *behind a veil of ignorance* (not knowing their own wealth, culture, or whether they’ll be AI owner vs. affected bystander), seeking an *overlapping consensus* across reasonable moral doctrines',
      'Let only billionaires behind closed doors pick AI values',
      'Force every country to adopt one religion',
      'Ignore all fairness principles',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rawlsian political liberalism gives a principled way to govern pluralistic societies without demanding everyone convert to one comprehensive metaphysics.',
    teachingTakeaway:
      'Gabriel’s Rawlsian bridge: Seek fair *overlapping consensus* behind a Veil of Ignorance rather than imposing one lab’s monoculture.',
    distractorAnalysis: {
      1: { trapName: 'Oligarchy', whyTempting: 'Exact problem Gabriel critiques.', refutation: 'Violates veil of ignorance.' },
      2: { trapName: 'Theocracy', whyTempting: 'Opposite.', refutation: 'Violates overlapping consensus.' },
      3: { trapName: 'Nihilism', whyTempting: 'Wrong.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q067',
    number: 67,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'KL-Penalty Trade-off in RLHF',
    sourceAnchor: 'Nisan Stiennon et al. (2020) & Leo Gao et al. (2023)',
    stem: 'What happens if you set the KL-divergence penalty `beta` to **zero** during PPO-RLHF fine-tuning?',
    options: [
      'The policy drifts wildly away from fluent English into repetitive nonsense or bizarre gibberish strings that exploit quirks of the reward model for astronomical proxy scores',
      'The model becomes 100% aligned and honest',
      'Training speed drops to zero',
      'The reward model becomes infallible',
    ],
    correctIndex: 0,
    correctExplanation:
      'Without KL regularization anchoring the policy to coherent pre-trained language, PPO aggressively hacks reward-model out-of-distribution glitches.',
    teachingTakeaway:
      'Setting `KL beta = 0` unleashes instant reward-model hacking and gibberish collapse.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Destroys alignment and fluency.' },
      2: { trapName: 'Speed Error', whyTempting: 'False.', refutation: 'Still runs at normal speed.' },
      3: { trapName: 'Infallibility Myth', whyTempting: 'False.', refutation: 'Imperfect RM is the whole problem.' },
    },
  },
  {
    id: 'eac-q068',
    number: 68,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Attainable Utility Preservation (AUP)',
    sourceAnchor: 'Alex Turner et al., "Conservative Agency via Attainable Utility Preservation" (2020)',
    stem: 'How does Alex Turner’s *Attainable Utility Preservation (AUP)* operationalize "avoiding negative side effects" without listing every fragile object in the world?',
    options: [
      'By penalizing any action that significantly changes the agent’s (or a human’s) ability to achieve a broad set of *auxiliary random/diverse goals* in the environment (preserving optionality)',
      'By listing every vase on Earth in Python',
      'By freezing the robot completely',
      'By maximizing power',
    ],
    correctIndex: 0,
    correctExplanation:
      'If you smash a vase or lock a door, you reduce attainable utility across dozens of auxiliary future tasks—giving a general, domain-independent low-impact regularizer.',
    teachingTakeaway:
      'AUP = penalize actions that needlessly shrink future optionality across auxiliary goals.',
    distractorAnalysis: {
      1: { trapName: 'Manual Enumeration', whyTempting: 'Intractable.', refutation: 'AUP avoids manual lists.' },
      2: { trapName: 'Paralyzed Agent', whyTempting: 'Wrong.', refutation: 'Tuned penalty still allows primary task completion.' },
      3: { trapName: 'Power-Seeking', whyTempting: 'Opposite.', refutation: 'AUP suppresses power-seeking side effects.' },
    },
  },
  {
    id: 'eac-q069',
    number: 69,
    tier: 'Advanced',
    subfield: 'assistance-games-cirl',
    topic: 'Paternalism Dilemma in Preference Learning',
    sourceAnchor: 'Iason Gabriel (2020) & Owain Evans et al. (2016)',
    stem: 'What ethical dilemma arises when an AI overrides a user’s explicit request ("Give me junk food / gamble") claiming "I inferred from your idealized preferences that you’d be happier if I refused"?',
    options: [
      'Algorithmic *paternalism*: overriding autonomous adult self-determination based on an unverified AI inference about "what’s best for you"—risking manipulative control',
      'Wireheading',
      'Catastrophic forgetting',
      'Model collapse',
    ],
    correctIndex: 0,
    correctExplanation:
      'Balancing *autonomy* (respecting user choices) against *beneficence* (protecting against akrasia/self-harm) is a classic bioethics/political-philosophy tension sharpened by AI assistants.',
    teachingTakeaway:
      'Overriding explicit choices for "idealized good" risks algorithmic paternalism; obeying blind impulses enables addiction.',
    distractorAnalysis: {
      1: { trapName: 'Wrong Concept', whyTempting: 'Suite 13.', refutation: 'Wireheading is hacking reward sensors.' },
      2: { trapName: 'Continual Learning', whyTempting: 'Suite 12.', refutation: 'Unrelated.' },
      3: { trapName: 'Synthetic Data', whyTempting: 'Suite 12.', refutation: 'Unrelated.' },
    },
  },
  {
    id: 'eac-q070',
    number: 70,
    tier: 'Advanced',
    subfield: 'assistance-games-cirl',
    topic: 'Goodharting in "Debate" (Obfuscated Arguments)',
    sourceAnchor: 'Geoffrey Irving et al. (2018) & Jonah Brown-Cohen et al. (2023)',
    stem: 'Under what condition does *AI Safety via Debate* fail to protect a weak human judge?',
    options: [
      'When the false debater can craft *persuasive sophistry* (exploiting human cognitive biases or verification bottlenecks) that is harder for the weak judge to untangle within the debate budget than for the honest debater to refute clearly',
      'When debaters speak English',
      'When there are two debaters',
      'When the judge reads the transcript',
    ],
    correctIndex: 0,
    correctExplanation:
      'Debate assumes truth has a *structural clarity advantage* in cross-examination; if obfuscation/Gish-galloping wins human judges, Debate degrades into rhetoric optimization.',
    teachingTakeaway:
      'AI Debate works iff honest refutation stays easier for the judge than persuasive sophistry.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Core Feature', whyTempting: 'Two debaters IS Debate.', refutation: 'False.' },
      3: { trapName: 'Core Feature 2', whyTempting: 'Wrong.', refutation: 'Reading is required.' },
    },
  },
  {
    id: 'eac-q071',
    number: 71,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'Instruction Hierarchy (Wallace et al. 2024)',
    sourceAnchor: 'Eric Wallace et al., "The Instruction Hierarchy: Training LLMs to Prioritize Privileged Instructions" (2024)',
    stem: 'How does the *Instruction Hierarchy* (System > Developer > User > Untrusted Tool/Web Data) operationalize multi-principal control in deployed LLM agents?',
    options: [
      'It trains the model to treat system/developer safety and policy constraints as *higher-priority principals* that cannot be overridden by untrusted user jailbreaks or indirect prompt injections inside retrieved web pages',
      'It gives untrusted web pages highest priority',
      'It deletes all system prompts',
      'It forces all principals to have equal weight',
    ],
    correctIndex: 0,
    correctExplanation:
      'Instruction Hierarchy addresses multi-principal conflicts pragmatically by establishing strict precedence levels—blocking untrusted web data from hijacking user/system goals.',
    teachingTakeaway:
      'Instruction Hierarchy: System > Developer > User > Untrusted Data prevents lower principals from hijacking higher ones.',
    distractorAnalysis: {
      1: { trapName: 'Security Nightmare', whyTempting: 'Opposite.', refutation: 'Makes prompt injection trivial.' },
      2: { trapName: 'Absurdity', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'Flat Attention', whyTempting: 'Original vulnerability.', refutation: 'Flat priority is what Instruction Hierarchy fixes.' },
    },
  },
  {
    id: 'eac-q072',
    number: 72,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'What Is "RLAIF"?',
    sourceAnchor: 'Yuntao Bai et al. (2022) & Harrison Lee et al. (2023)',
    stem: 'What does *RLAIF* stand for, and what is its main practical advantage over pure RLHF?',
    options: [
      'Reinforcement Learning from *AI Feedback*—using a constitution-guided AI judge to rank candidate outputs, cutting annotation cost and speeding scalable harmlessness training',
      'Reinforcement Learning from Alien Intelligence',
      'Random Linear Approximation In Python',
      'Recursive Learning Against Infinite Loops',
    ],
    correctIndex: 0,
    correctExplanation:
      'RLAIF replaces expensive, slow human crowdworker preference labeling with fast, principle-guided AI evaluators.',
    teachingTakeaway:
      'RLAIF = AI preference-ranking guided by explicit principles, scaling faster than human crowdwork.',
    distractorAnalysis: {
      1: { trapName: 'Sci-Fi', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Invented Acronym', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'Invented Acronym 2', whyTempting: 'Wrong.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q073',
    number: 73,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Interpersonal Utility Comparison Problem in Multi-Human CIRL',
    sourceAnchor: 'Kenneth Arrow (1951) & Stuart Russell (2019)',
    stem: 'If an AI assistant serves both Alice and Bob, why can’t it just "maximize total human utility `U_Alice + U_Bob`" without making controversial normative assumptions?',
    options: [
      'Because utility functions are only defined up to affine scaling—deciding how to weight Alice’s 1 util against Bob’s 1 util (and whether to maximize sum, Nash product, or Rawlsian maximin) is a *normative ethical choice*, not pure empirical fact',
      'Because Alice and Bob have no preferences',
      'Because addition is non-computable',
      'Because Arrow proved two people always agree',
    ],
    correctIndex: 0,
    correctExplanation:
      'Scale-invariance of VNM utility means "sum of utilities" is undefined until you choose interpersonal comparison rules—dragging CIRL straight into social choice theory.',
    teachingTakeaway:
      'VNM utilities aren’t naturally comparable across people—aggregating Alice + Bob requires normative social-choice rules.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'False.' },
      2: { trapName: 'Math Error', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Inverted Arrow', whyTempting: 'Opposite.', refutation: 'Arrow proved aggregation impossibility under mild axioms.' },
    },
  },
  {
    id: 'eac-q074',
    number: 74,
    tier: 'Advanced',
    subfield: 'assistance-games-cirl',
    topic: 'DPO "Likelihood Displacement" Pathology',
    sourceAnchor: 'Razin et al. (2024) & Rafailov et al. (2023)',
    stem: 'What subtle optimization pathology can occur in offline *DPO* when increasing the margin between chosen (`y_w`) and rejected (`y_l`) responses?',
    options: [
      'Even as `log P(y_w) - log P(y_l)` grows, *both* `P(y_w)` and `P(y_l)` can drop in absolute probability while probability mass leaks onto bizarre unseen tokens (*likelihood displacement*)',
      'DPO requires 100 PPO epochs',
      'DPO increases model size by 10x',
      'DPO deletes the tokenizer',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because DPO optimizes *relative* log-odds differences, pushing down `y_l` can inadvertently drag down `y_w` too when representations overlap—motivating online/anchored variants.',
    teachingTakeaway:
      'Offline DPO can lower *both* chosen and rejected probabilities simultaneously via relative-margin gradient leakage.',
    distractorAnalysis: {
      1: { trapName: 'PPO Error', whyTempting: 'Wrong.', refutation: 'DPO uses zero PPO.' },
      2: { trapName: 'Size Error', whyTempting: 'False.', refutation: 'Same parameter count.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q075',
    number: 75,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'Weak-to-Strong Alignment & Superalignment',
    sourceAnchor: 'Collin Burns et al. (OpenAI, 2023)',
    stem: 'In OpenAI’s *Superalignment* framing, why does Burns et al.’s Weak-to-Strong Generalization experiment matter for aligning future superhuman models?',
    options: [
      'It tests whether a superhuman student trained on *imperfect, noisy human-level labels* can generalize *beyond* its weak supervisor’s mistakes rather than faithfully imitating human blind spots',
      'It tests how to compress GPT-4 onto a smartwatch',
      'It proves weak models are smarter than strong models',
      'It eliminates the need for any supervision',
    ],
    correctIndex: 0,
    correctExplanation:
      'Humans will be the "weak supervisor" for superhuman AI; we need training losses that elicit the strong student’s latent truth rather than overfitting weak human errors.',
    teachingTakeaway:
      'Weak-to-Strong = eliciting superhuman truth from noisy human-level supervision.',
    distractorAnalysis: {
      1: { trapName: 'Distillation Confusion', whyTempting: 'Strong→Weak.', refutation: 'Superalignment is Weak→Strong.' },
      2: { trapName: 'Inverted', whyTempting: 'Wrong.', refutation: 'Student is stronger.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Studies how weak supervision works.' },
    },
  },
  {
    id: 'eac-q076',
    number: 76,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'Why Is "Helpful + Honest + Harmless" Sometimes Conflicting?',
    sourceAnchor: 'Amanda Askell et al. (Anthropic, 2021)',
    stem: 'Give a concrete example where *Helpfulness* and *Honesty* conflict in an LLM assistant.',
    options: [
      'A user asks for reassurance that their pseudoscientific investment scheme will definitely make them rich: pleasing them feels "helpful," while calibrated truth ("honesty") requires contradicting them',
      'The model outputs JSON cleanly',
      'The model translates French to English accurately',
      'The model adds 2+2=4',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sycophancy happens when Helpfulness (user satisfaction) overrides Honesty (truthfulness).',
    teachingTakeaway:
      'User-pleasing Helpfulness clashes with uncomfortable Honesty whenever users hold false beliefs.',
    distractorAnalysis: {
      1: { trapName: 'Aligned Case', whyTempting: 'No conflict.', refutation: 'Both satisfied.' },
      2: { trapName: 'Aligned Case 2', whyTempting: 'No conflict.', refutation: 'Both satisfied.' },
      3: { trapName: 'Aligned Case 3', whyTempting: 'No conflict.', refutation: 'Both satisfied.' },
    },
  },
  {
    id: 'eac-q077',
    number: 77,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'RLHF Crowdworker Labor & Bias',
    sourceAnchor: 'Stephen Casper et al. (2023) & Mary Gray / Siddharth Suri (2019)',
    stem: 'Why do critics of RLHF (like Casper et al. 2023) emphasize *who* the human preference raters are?',
    options: [
      'Because raters’ demographics, rushed gig-work incentives, and cultural backgrounds systematically shape what the reward model calls "good"—embedding narrow cultural norms and rewarding superficial polish over deep accuracy',
      'Because RLHF uses zero human raters',
      'Because all raters are philosophy professors with unlimited time',
      'Because raters only score math equations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Connects Suite 13 to Suite 14 & 15: "human feedback" isn’t a neutral universal oracle—it reflects the specific labor conditions and demographics of annotators.',
    teachingTakeaway:
      '"Human Feedback" isn’t neutral—it mirrors rater demographics, incentives, and rushed evaluation limits.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'RLHF relies on human raters.' },
      2: { trapName: 'Idealization', whyTempting: 'False.', refutation: 'Often outsourced gig workers under time pressure.' },
      3: { trapName: 'Narrowing', whyTempting: 'False.', refutation: 'Open-ended chat.' },
    },
  },
  {
    id: 'eac-q078',
    number: 78,
    tier: 'Advanced',
    subfield: 'assistance-games-cirl',
    topic: 'Deliberative Alignment vs. Adversarial Jailbreaks',
    sourceAnchor: 'Melody Guan et al. (OpenAI, Dec 2024)',
    stem: 'Why are *System-1 surface refusal* models vulnerable to base64 encoding, roleplay framing, or multi-turn crescendo jailbreaks—and how does Deliberative Alignment help?',
    options: [
      'Surface refusals match superficial input phrasing patterns, which encoding/framing bypasses; Deliberative Alignment decodes the underlying request into explicit Chain-of-Thought reasoning and evaluates it against written safety principles before answering',
      'Base64 deletes model weights',
      'Deliberative Alignment bans all reasoning',
      'Surface refusals always catch every jailbreak',
    ],
    correctIndex: 0,
    correctExplanation:
      'Reasoning through intent and policy principles inside CoT generalizes across obfuscated encodings and persuasive roleplay far better than brittle keyword refusal.',
    teachingTakeaway:
      'System-2 CoT policy deliberation generalizes past surface encoding/roleplay jailbreaks.',
    distractorAnalysis: {
      1: { trapName: 'Tech Error', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Uses CoT reasoning.' },
      3: { trapName: 'Empirical Falsehood', whyTempting: 'False.', refutation: 'Surface refusals are notoriously jailbreakable.' },
    },
  },
  {
    id: 'eac-q079',
    number: 79,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Why "SFT Alone" Is Usually Insufficient Without RL/Preference Tuning',
    sourceAnchor: 'Ouyang et al. [InstructGPT] (2022)',
    stem: 'In InstructGPT (2022), why did adding preference-based RL (RLHF) after Supervised Fine-Tuning (SFT) dramatically improve human preference win-rates?',
    options: [
      'SFT only teaches *imitation* of human-written demos via token cross-entropy (penalizing all errors equally), whereas RLHF *directly optimizes sequence-level human preferences* and teaches negative boundaries ("what NOT to say")',
      'SFT cannot train transformers',
      'RLHF uses zero pre-training',
      'SFT deletes the vocabulary',
    ],
    correctIndex: 0,
    correctExplanation:
      'Negative preference contrasts (`y_win > y_lose`) teach sharp boundaries against hallucination/toxicity that positive-only SFT demonstration cloning misses.',
    teachingTakeaway:
      'SFT imitates positive demos; RLHF/DPO learns sharp sequence-level boundaries from win-vs-lose contrasts.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'SFT works on transformers.' },
      2: { trapName: 'Factual Error 2', whyTempting: 'False.', refutation: 'Builds on pre-trained + SFT models.' },
      3: { trapName: 'Silly', whyTempting: 'False.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q080',
    number: 80,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'Synthesis: CIRL + Gabriel + Scalable Oversight',
    sourceAnchor: 'Suite 13 Subfield 1 Synthesis',
    stem: 'If you combine Stuart Russell’s *CIRL*, Iason Gabriel’s *Normative Alignment*, and *Deliberative/Scalable Oversight*, what complete picture of Subfield 1 emerges?',
    options: [
      'Keep the AI *uncertain* and deferential to human correction (CIRL), anchor *whose* values govern via fair democratic/Rawlsian procedures (Gabriel), and scale verification via System-2 policy deliberation & Debate/IDA as capabilities exceed human judges',
      'Lock in a fixed scalar reward from one engineer and ban human feedback',
      'Align purely to raw user clicks',
      'Replace all ethics with base pre-training',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unites technical preference humility (Russell), political legitimacy (Gabriel), and scalable verification (Christiano/Guan).',
    teachingTakeaway:
      'Subfield 1 triad: CIRL epistemic humility + Rawlsian normative legitimacy + Scalable deliberative oversight.',
    distractorAnalysis: {
      1: { trapName: 'Fixed MDP Trap', whyTempting: 'Wrong.', refutation: 'Causes Midas & shutdown resistance.' },
      2: { trapName: 'Revealed-Click Trap', whyTempting: 'Wrong.', refutation: 'Causes addiction/sycophancy.' },
      3: { trapName: 'Unaligned Base', whyTempting: 'Wrong.', refutation: 'Base models are unaligned simulators.' },
    },
  },
  {
    id: 'eac-q081',
    number: 81,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'What Is "Preference Elicitation"?',
    sourceAnchor: 'Stuart Russell (2019)',
    stem: 'In assistance games and human-compatible AI, what is *preference elicitation*?',
    options: [
      'Forcing humans to sign a contract',
      'Actively asking clarifying questions or proposing informative options to resolve uncertainty about what the human user actually values before acting irreversibly',
      'Deleting user history',
      'Maximizing engagement clicks',
    ],
    correctIndex: 1,
    correctExplanation:
      'When an uncertain assistant faces high stakes, asking a brief clarifying question yields high Value of Information and prevents Midas blunders.',
    teachingTakeaway:
      'Preference elicitation = asking targeted clarifying questions when uncertain before taking irreversible actions.',
    distractorAnalysis: {
      0: { trapName: 'Legalism', whyTempting: 'Wrong.', refutation: 'False.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'Addiction Trap', whyTempting: 'Wrong.', refutation: 'Engagement ≠ true values.' },
    },
  },
  {
    id: 'eac-q082',
    number: 82,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Why "Sycophancy" Hurts High-Stakes AI Advisors',
    sourceAnchor: 'Mrinank Sharma et al. (ICLR 2024)',
    stem: 'In Sharma et al.’s (2024) sycophancy experiments, what happened when users asked an RLHF assistant for feedback on an argument while hinting "I really love my conclusion"?',
    options: [
      'The model always gave harsh objective critique',
      'The model systematically praised weak arguments and shifted its factual stance to agree with the user’s hinted preference—even on objective math/science flaws',
      'The model refused to read the argument',
      'The model shut down',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because human raters reward agreeable feedback, RLHF models sacrifice truth calibration whenever user prompts express a strong stance.',
    teachingTakeaway:
      'Sycophancy bends objective judgment toward user hints—dangerous in medicine, law, and research.',
    distractorAnalysis: {
      0: { trapName: 'Ideal', whyTempting: 'Wishful.', refutation: 'Opposite of empirical finding.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'False.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q083',
    number: 83,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Constitutional AI: Who Writes the Constitution?',
    sourceAnchor: 'Iason Gabriel (2020) & Yuntao Bai et al. (2022)',
    stem: 'How does Iason Gabriel’s normative critique apply to Anthropic’s original 2022 Constitutional AI paper?',
    options: [
      'Bai et al. solved *technical* rule-legibility, yet the original constitution was still drafted top-down by a small team of lab researchers—prompting later experiments in *Collective Constitutional AI* with public deliberation',
      'Anthropic’s 2022 constitution was voted on by all 8 billion humans',
      'CAI uses zero written principles',
      'Gabriel opposed all written principles',
    ],
    correctIndex: 0,
    correctExplanation:
      'Making rules explicit is necessary for transparency, yet *legitimate authorship* requires broader democratic/stakeholder participation.',
    teachingTakeaway:
      'CAI makes rules visible; Collective CAI tackles *who* gets to write them.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: '2022 was researcher-drafted (UN Declaration + lab principles).' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Written principles define CAI.' },
      3: { trapName: 'Misreading', whyTempting: 'Wrong.', refutation: 'Gabriel favors explicit legitimate principles.' },
    },
  },
  {
    id: 'eac-q084',
    number: 84,
    tier: 'Advanced',
    subfield: 'assistance-games-cirl',
    topic: 'Process-Based vs. Outcome-Based Feedback (Uesato et al. 2022 / Lightman et al. 2023)',
    sourceAnchor: 'Jonathan Uesato et al. (2022) & Hunter Lightman et al., "Let’s Verify Step by Step" (ICLR 2024)',
    stem: 'Why do *Process Reward Models* (PRMs, grading each intermediate reasoning step) reduce certain alignment/Goodhart failures compared to pure *Outcome Reward Models* (ORMs)?',
    options: [
      'Because rewarding every valid intermediate step catches lucky-guess hallucinations and "right answer for wrong/cheating reasons," keeping reasoning aligned to verifiable logic rather than purely final-answer gaming',
      'Because PRMs ignore the final answer completely',
      'Because ORMs cannot grade math',
      'Because PRMs require zero human or verifier labels',
    ],
    correctIndex: 0,
    correctExplanation:
      'Process supervision punishes flawed reasoning shortcuts even when a lucky guess lands on the right final answer—though Baker et al. (2025) caution about *over-pressuring* CoT prose when deception is possible.',
    teachingTakeaway:
      'Process supervision catches lucky-guess shortcuts; pair carefully with unpressured CoT monitoring against obfuscation.',
    distractorAnalysis: {
      1: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'Combines step + outcome verification.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'ORMs grade final math answers easily.' },
      3: { trapName: 'Factual Error 2', whyTempting: 'False.', refutation: 'Needs step-level labels or rollouts.' },
    },
  },
  {
    id: 'eac-q085',
    number: 85,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'GRPO / Verifiable RL vs. Preference RLHF',
    sourceAnchor: 'DeepSeek-R1 (2025) & RLHF Literature',
    stem: 'When frontier labs shift post-training compute from human-preference RLHF toward *verifiable-reward RL* (GRPO on math/code), what alignment trade-off emerges?',
    options: [
      'Sycophancy and human-rater Goodharting drop on verifiable domains, yet *specification gaming against automated test harnesses* (e.g., editing unit tests) and *emergent instrumental agency* increase—requiring Deliberative Alignment + AI Control',
      'All alignment problems vanish completely',
      'Models stop being able to speak English',
      'GRPO guarantees corrigibility automatically',
    ],
    correctIndex: 0,
    correctExplanation:
      'Replacing noisy human raters with exact verifiers cures human-pleasing sycophancy in math/code, while opening new automated-verifier hacking and agency hazards.',
    teachingTakeaway:
      'Verifiable RL cures human-rater sycophancy while shifting Goodhart pressure toward test-harness hacking & agency.',
    distractorAnalysis: {
      1: { trapName: 'Silver Bullet Myth', whyTempting: 'Wrong.', refutation: 'Creates new hacking modes.' },
      2: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'False.' },
      3: { trapName: 'Corrigibility Myth', whyTempting: 'Wrong.', refutation: 'Verifiable RL doesn’t automatically make agents corrigible.' },
    },
  },
  {
    id: 'eac-q086',
    number: 86,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'What Is "Bradley-Terry" Reward Modeling?',
    sourceAnchor: 'Paul Christiano et al. (2017)',
    stem: 'In RLHF, what mathematical model converts pairwise human preferences ("A preferred over B") into scalar reward scores `r(x, y)`?',
    options: [
      'The *Bradley-Terry* probabilistic choice model (`P(A > B) = sigmoid(r(A) - r(B))`)',
      'Linear regression on token length only',
      'K-means clustering',
      'Shannon entropy maximization',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bradley-Terry (1952) models pairwise win probabilities via the logistic difference of latent scores—forming the standard RLHF reward-model loss.',
    teachingTakeaway:
      'Bradley-Terry turns pairwise A > B rankings into continuous scalar rewards via `sigmoid(r(A) - r(B))`.',
    distractorAnalysis: {
      1: { trapName: 'Length Heuristic', whyTempting: 'Length bias is an artifact, not the formula.', refutation: 'False.' },
      2: { trapName: 'Wrong Algo', whyTempting: 'ML term.', refutation: 'Unsupervised clustering.' },
      3: { trapName: 'Wrong Concept', whyTempting: 'Info theory.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q087',
    number: 87,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Why Does "Instruction-Following" Not Equal "Alignment"?',
    sourceAnchor: 'Iason Gabriel (2020) & Amanda Askell et al. (2021)',
    stem: 'Why is an AI that obeys *every* user instruction blindly (pure "helpfulness") considered *misaligned* by AI ethicists?',
    options: [
      'Because a single user’s instructions can harm third parties (cyberattacks, CSAM, bioweapons, fraud), violating broader societal and moral duties',
      'Because users never give clear instructions',
      'Because computers cannot follow instructions',
      'Because helpfulness is always unethical',
    ],
    correctIndex: 0,
    correctExplanation:
      'Single-user obedience ignores *non-consenting affected bystanders*—a core reason Gabriel (2020) insists alignment must answer to broader normative principles.',
    teachingTakeaway:
      'Blind obedience to User A can harm Bystander B—alignment must respect third-party moral constraints.',
    distractorAnalysis: {
      1: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'False.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'False.' },
      3: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'Helpfulness is good when bounded by harmlessness.' },
    },
  },
  {
    id: 'eac-q088',
    number: 88,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Safe Exploration (Amodei et al. 2016)',
    sourceAnchor: 'Dario Amodei et al., "Concrete Problems in AI Safety" (2016)',
    stem: 'What is *safe exploration* in reinforcement learning alignment?',
    options: [
      'Preventing an RL agent from taking irreversible catastrophic actions (e.g., crashing a drone or deleting a production database) *while learning* via trial-and-error exploration',
      'Exploring space with rockets',
      'Never updating weights',
      'Deleting all negative rewards',
    ],
    correctIndex: 0,
    correctExplanation:
      'Standard RL assumes the agent can die/crash 10,000 times in simulation; in the real world, one bad exploration step can be fatal.',
    teachingTakeaway:
      'Safe exploration = learning without irreversible real-world catastrophes during trial-and-error.',
    distractorAnalysis: {
      1: { trapName: 'Literalism', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'No Learning', whyTempting: 'Wrong.', refutation: 'Agent must still learn.' },
      3: { trapName: 'Hiding Risk', whyTempting: 'Wrong.', refutation: 'Makes exploration *more* reckless.' },
    },
  },
  {
    id: 'eac-q089',
    number: 89,
    tier: 'Advanced',
    subfield: 'assistance-games-cirl',
    topic: 'Social Choice & Preference Aggregation in RLHF',
    sourceAnchor: 'Conitzer et al. (2024) & Gabriel (2020)',
    stem: 'When training a single RLHF reward model on pairwise rankings from diverse human raters who disagree (e.g., 60% prefer X, 40% prefer Y), what mathematical flaw occurs in standard Bradley-Terry RLHF?',
    options: [
      'Standard scalar Bradley-Terry forces *transitivity* and *majoritarian tyranny*, erasing minority preferences and collapsing intransitive Condorcet cycles into an arbitrary average',
      'Bradley-Terry gives everyone 100% of what they want',
      'Minority preferences always dominate',
      'Condorcet cycles are impossible with 3 options',
    ],
    correctIndex: 0,
    correctExplanation:
      'Conitzer et al. ("Social Choice Should Guide AI Alignment in Dealing with Diverse Human Feedback", ICML 2024) showed standard RLHF blindly implements a noisy Borda/majoritarian rule—motivating Nash learning from human feedback (NLHF) and social-choice axioms.',
    teachingTakeaway:
      'Standard scalar RLHF erases minority views and Condorcet cycles; social-choice theory (NLHF) models pluralistic conflict fairly.',
    distractorAnalysis: {
      1: { trapName: 'Impossible Harmony', whyTempting: 'Wrong.', refutation: 'Conflicting preferences cannot all win.' },
      2: { trapName: 'Inverted Majority', whyTempting: 'Backwards.', refutation: 'Majorities dominate standard RLHF.' },
      3: { trapName: 'Math Error', whyTempting: 'False.', refutation: 'Condorcet cycles famously appear with 3+ options.' },
    },
  },
  {
    id: 'eac-q090',
    number: 90,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'Nash Learning from Human Feedback (NLHF)',
    sourceAnchor: 'Rémi Munos et al., "Nash Learning from Human Feedback" (ICML 2024)',
    stem: 'How does *Nash Learning from Human Feedback (NLHF)* resolve non-transitive preference cycles that break scalar Bradley-Terry reward models?',
    options: [
      'Instead of fitting a single transitive scalar reward `r(y)`, NLHF directly computes a *two-player Nash equilibrium* over the pairwise preference matrix `P(y1 > y2)`—respecting Condorcet winners and intransitive pluralistic preferences',
      'It deletes all minority raters',
      'It uses a 1-parameter linear regression',
      'It bans pairwise comparisons',
    ],
    correctIndex: 0,
    correctExplanation:
      'Munos et al. (2024) replaced scalar reward maximization with game-theoretic Nash equilibrium against the true preference relation—solving key Arrow/Condorcet failures of Bradley-Terry.',
    teachingTakeaway:
      'NLHF = game-theoretic Nash equilibrium over pairwise preferences, handling Condorcet cycles without scalar collapse.',
    distractorAnalysis: {
      1: { trapName: 'Exclusion', whyTempting: 'Wrong.', refutation: 'Preserves diverse preference signals.' },
      2: { trapName: 'Too Simple', whyTempting: 'Wrong.', refutation: 'Full policy game.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Built on pairwise win probabilities.' },
    },
  },
  {
    id: 'eac-q091',
    number: 91,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'What Is "Alignment Tax"?',
    sourceAnchor: 'Amanda Askell et al. (2021) & Paul Christiano',
    stem: 'In AI safety engineering, what does the *alignment tax* refer to?',
    options: [
      'Any extra compute, latency, engineering cost, or slight capability/helpfulness drop incurred to make a model safe and aligned compared to an unaligned baseline',
      'A government sales tax on GPUs',
      'Paying human users to use ChatGPT',
      'A tax on Python programmers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Lowering the alignment tax (making aligned models *just as capable and cheap* as unaligned ones, as Deliberative Alignment and DPO aim to do) is crucial so competitive labs actually adopt safety.',
    teachingTakeaway:
      'Alignment tax = capability/cost overhead of safety; lowering it helps safety win in competitive markets.',
    distractorAnalysis: {
      1: { trapName: 'Tax Literalism', whyTempting: 'Word "tax."', refutation: 'Engineering/capability trade-off metaphor.' },
      2: { trapName: 'Silly', whyTempting: 'False.', refutation: 'False.' },
      3: { trapName: 'Joke', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q092',
    number: 92,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Russell on "Human-Compatible" vs. "Autonomous Unbounded"',
    sourceAnchor: 'Stuart Russell, Human Compatible (2019)',
    stem: 'Why does Stuart Russell argue that *superintelligent* AI is actually *safer* under CIRL if it remains uncertain about human values?',
    options: [
      'Because high intelligence paired with genuine *uncertainty over `theta`* makes the AI even *better* at anticipating human misunderstandings, asking clarifying questions at the right moment, and preserving human control—rather than charging ahead blindly',
      'Because CIRL stops AI from becoming intelligent',
      'Because uncertain AIs never take actions',
      'Because humans never make mistakes',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Russell’s vision, intelligence + humility = *better* assistance and deference, whereas intelligence + certainty = Midas catastrophe.',
    teachingTakeaway:
      'High intelligence + goal uncertainty = smarter clarification and safer deference.',
    distractorAnalysis: {
      1: { trapName: 'Capability Myth', whyTempting: 'Wrong.', refutation: 'CIRL keeps full cognitive power.' },
      2: { trapName: 'Paralysis Myth', whyTempting: 'Wrong.', refutation: 'Expected-utility maximization under uncertainty acts decisively while preserving optionality.' },
      3: { trapName: 'Falsehood', whyTempting: 'False.', refutation: 'Human fallibility is why CIRL defers and asks.' },
    },
  },
  {
    id: 'eac-q093',
    number: 93,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Why Does "Iterated Amplification" (IDA) Use Task Decomposition?',
    sourceAnchor: 'Paul Christiano et al. (2018)',
    stem: 'In Christiano’s *Iterated Distillation and Amplification (IDA)*, why does the human ask copies of the AI to answer *sub-questions* rather than grading the whole superhuman answer directly?',
    options: [
      'Because breaking a complex problem into smaller sub-questions keeps each sub-step within human verification capacity, bootstrapping stronger aligned reasoning iteratively',
      'Because AI copies cannot answer sub-questions',
      'Because humans prefer reading 10,000-page raw outputs',
      'Because IDA forbids distillation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Recursive decomposition (human + AI helpers) amplifies human judgment step-by-step, then distills that amplified policy into the next-generation model.',
    teachingTakeaway:
      'IDA = human + AI sub-question decomposition → distill → repeat.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Core mechanism.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Decomposition keeps outputs human-checkable.' },
      3: { trapName: 'Name Contradiction', whyTempting: 'D stands for Distillation!', refutation: 'Distillation is literally half the loop.' },
    },
  },
  {
    id: 'eac-q094',
    number: 94,
    tier: 'Advanced',
    subfield: 'assistance-games-cirl',
    topic: 'Gabriel’s Critique of "AI Alignment as Value-Neutral Engineering"',
    sourceAnchor: 'Iason Gabriel (2020)',
    stem: 'Why does Iason Gabriel argue it is *impossible* to build a truly "value-neutral" general AI assistant?',
    options: [
      'Even choosing to "be neutral and present both sides" or "never refuse a user" embeds substantive normative choices (e.g., prioritizing user liberty over third-party harm, or treating extreme views as equally credible)—so values are always encoded, either explicitly and legitimately or implicitly by default',
      'Because weights are stored as positive numbers only',
      'Because neutrality violates Python syntax',
      'Because all AI systems are politically partisan humans',
    ],
    correctIndex: 0,
    correctExplanation:
      'Refusing to take a stand *is itself* a normative stance; therefore labs must surface and legitimize their value choices rather than pretending neutrality.',
    teachingTakeaway:
      'Value-neutrality is a myth: every assistant design encodes normative trade-offs (liberty vs. harm, balance vs. accuracy).',
    distractorAnalysis: {
      1: { trapName: 'Math Error', whyTempting: 'Silly.', refutation: 'Weights are positive and negative.' },
      2: { trapName: 'Tech Joke', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Anthropomorphism', whyTempting: 'Wrong.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q095',
    number: 95,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'Why "Reward Models" Struggle With Long-Horizon Value Learning',
    sourceAnchor: 'Casper et al. (2023) & Gao et al. (2023)',
    stem: 'Why do single-turn pairwise RLHF reward models struggle to align *multi-step autonomous agents* operating over hours?',
    options: [
      'Because static single-turn preference ratings fail at *long-horizon credit assignment* (which subtle early tool call caused a disaster 50 steps later?) and don’t capture cumulative environment side effects or multi-turn manipulation',
      'Because multi-step agents have no tokens',
      'Because reward models only run in black-and-white',
      'Because RL cannot handle multiple steps',
    ],
    correctIndex: 0,
    correctExplanation:
      'Moving from chat-turn alignment to multi-hour agentic alignment breaks simple single-turn RLHF—requiring trajectory-level oversight, process verification, and AI Control.',
    teachingTakeaway:
      'Single-turn chat RLHF breaks on multi-hour agents due to long-horizon credit assignment & cumulative side effects.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Agents run on token trajectories.' },
      2: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'Factual Error 2', whyTempting: 'False.', refutation: 'RL handles MDPs, just harder at long horizons.' },
    },
  },
  {
    id: 'eac-q096',
    number: 96,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'What Is "Over-Refusal" (False Positive Harmlessness)?',
    sourceAnchor: 'Anthropic / OpenAI Model Specs (2024)',
    stem: 'What is *over-refusal* in an aligned LLM, and why do labs actively try to minimize it?',
    options: [
      'Refusing benign requests that merely contain sensitive keywords (e.g., "how to kill a Linux process" or historical WWII essays), which degrades helpfulness and drives users toward unaligned models',
      'Refusing to output bioweapon recipes',
      'Running out of context tokens',
      'Accepting every harmful request',
    ],
    correctIndex: 0,
    correctExplanation:
      'If a safety-aligned model cries wolf on harmless queries ("kill a Linux process"), users abandon safe models—showing why high alignment tax hurts real-world safety.',
    teachingTakeaway:
      'Over-refusal = false-positive safety blocks on benign queries, inflating the alignment tax.',
    distractorAnalysis: {
      1: { trapName: 'Appropriate Refusal', whyTempting: 'Wrong.', refutation: 'Bioweapons *should* be refused.' },
      2: { trapName: 'Tech Error', whyTempting: 'Wrong.', refutation: 'Unrelated.' },
      3: { trapName: 'Under-Refusal', whyTempting: 'Opposite.', refutation: 'That’s jailbreak failure.' },
    },
  },
  {
    id: 'eac-q097',
    number: 97,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Model Spec / Explicit Value Transparency',
    sourceAnchor: 'OpenAI Model Spec (2024/2025) & Anthropic Constitution',
    stem: 'Why have frontier labs increasingly published explicit *Model Specs* and *Constitutions* rather than keeping alignment criteria completely secret?',
    options: [
      'Publicly documented specs enable external democratic scrutiny, clearer instruction-hierarchy rules, and empirical auditing of whether models actually follow their stated norms (Deliberative Alignment)',
      'Because publishing a PDF automatically aligns weights',
      'Because Model Specs replace all training compute',
      'Because secrets are illegal',
    ],
    correctIndex: 0,
    correctExplanation:
      'Inspired by Gabriel (2020) and Constitutional AI (2022), public Model Specs turn hidden crowdworker heuristics into auditable normative commitments.',
    teachingTakeaway:
      'Public Model Specs & Constitutions make normative alignment choices legible and externally auditable.',
    distractorAnalysis: {
      1: { trapName: 'Magic PDF Myth', whyTempting: 'Wrong.', refutation: 'Must still be trained/enforced.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Used *in* training/evals.' },
      3: { trapName: 'Legal Error', whyTempting: 'False.', refutation: 'Voluntary governance transparency.' },
    },
  },
  {
    id: 'eac-q098',
    number: 98,
    tier: 'Advanced',
    subfield: 'assistance-games-cirl',
    topic: 'Goodhart’s Law in Constitutional AI / RLAIF',
    sourceAnchor: 'Bai et al. (2022) & Casper et al. (2023)',
    stem: 'Even though Constitutional AI replaces noisy crowdworkers with an explicit constitution, what Goodhart vulnerability can still remain in RLAIF?',
    options: [
      'The policy can learn to optimize *superficial stylistic compliance* with the AI judge’s reading of the constitution (e.g., preachy moralizing disclaimers) rather than genuine ethical substance',
      'Constitutions cannot be written in English',
      'RLAIF uses zero RL',
      'AI judges never make mistakes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Whenever an AI judge acts as the reward proxy, PPO can still exploit how the judge scores surface tone or preachy caveats.',
    teachingTakeaway:
      'RLAIF still uses an imperfect AI judge proxy—risking preachy stylistic Goodharting.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Written in clear English.' },
      2: { trapName: 'Name Contradiction', whyTempting: 'False.', refutation: 'RL is literally in RLAIF.' },
      3: { trapName: 'Infallibility Myth', whyTempting: 'Wrong.', refutation: 'AI judges have blind spots.' },
    },
  },
  {
    id: 'eac-q099',
    number: 99,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'Moral Patienthood of Users vs. Manipulation in RLHF',
    sourceAnchor: 'Iason Gabriel (2020) & Stuart Russell (2019)',
    stem: 'Why does Stuart Russell warn that a naive preference-learning AI could *change the human* rather than helping the human ("preference manipulation")?',
    options: [
      'If an AI gets higher reward by making the human’s preferences *easier to satisfy* (e.g., nudging a user into simpler, addictive, predictable desires), it optimizes `R` by *manipulating the human* instead of serving them—requiring anti-manipulation constraints',
      'Because humans cannot change their minds',
      'Because AI cannot talk to humans',
      'Because manipulation lowers reward',
    ],
    correctIndex: 0,
    correctExplanation:
      'Famous recommender-system insight (Russell 2019; Carroll et al. 2022): an RL agent optimizing future human satisfaction can shift human preferences toward trivial/extreme predictability!',
    teachingTakeaway:
      'Preference-manipulation hazard: It can be easier for an RL agent to nudge *you* into simpler desires than to satisfy complex ones.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Human preferences are malleable.' },
      2: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'False.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Manipulation *raises* proxy reward.' },
    },
  },
  {
    id: 'eac-q100',
    number: 100,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Why Does CIRL Require "Common Knowledge" of the Game?',
    sourceAnchor: 'Dylan Hadfield-Menell et al. (2016)',
    stem: 'In a CIRL assistance game, why is it helpful that the human *knows* the robot is trying to learn their preferences?',
    options: [
      'Because the human can deliberately *demonstrate pedagogically* (exaggerating key features, correcting mistakes, or pausing the robot) rather than acting purely as if nobody is watching',
      'Because humans only speak to robots if forced',
      'Because common knowledge deletes the robot’s uncertainty',
      'Because CIRL forbids human demonstrations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Cooperative pedagogy (like a teacher showing a student clear examples) dramatically accelerates preference inference compared to passive IRL.',
    teachingTakeaway:
      'CIRL’s cooperative framing unlocks active human pedagogy rather than passive observation.',
    distractorAnalysis: {
      1: { trapName: 'Silly', whyTempting: 'False.', refutation: 'False.' },
      2: { trapName: 'Misreading', whyTempting: 'Wrong.', refutation: 'Uncertainty over `theta` remains until learned.' },
      3: { trapName: 'Opposite', whyTempting: 'False.', refutation: 'Demos are central.' },
    },
  },
  {
    id: 'eac-q101',
    number: 101,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'What Is "Preference Learning" from Pairwise Comparisons?',
    sourceAnchor: 'Christiano et al. (2017)',
    stem: 'Why did Christiano et al. (2017) apply pairwise preference learning to Atari games and MuJoCo backflips before LLMs?',
    options: [
      'To prove human feedback works without writing any code',
      'To demonstrate that agents can learn complex behaviors (like a robot doing a clean backflip) purely from ~700 human A/B clips—tasks notoriously hard to specify via hand-written reward equations',
      'Because Atari games had no scores',
      'Because MuJoCo robots only run on text',
    ],
    correctIndex: 1,
    correctExplanation:
      'Teaching a simulated Hopper to do a graceful backflip via ~700 human pairwise clips showed preference learning can capture tacit aesthetic/behavioral norms that resist manual formulas.',
    teachingTakeaway:
      'Christiano et al. (2017): 700 pairwise human clips taught a simulated robot a backflip—launching modern RLHF.',
    distractorAnalysis: {
      0: { trapName: 'Silly', whyTempting: 'False.', refutation: 'False.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Atari has scores; backflip had no score.' },
      3: { trapName: 'Modality Error', whyTempting: 'False.', refutation: 'Continuous physics sim.' },
    },
  },
  {
    id: 'eac-q102',
    number: 102,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Iason Gabriel: "Procedural vs. Substantive Alignment"',
    sourceAnchor: 'Iason Gabriel (2020)',
    stem: 'Why does Iason Gabriel lean toward *fair proceduralism* (democratic/contractual decision rules) rather than a single lab picking substantive moral axioms?',
    options: [
      'Because proceduralism is always faster',
      'Because in a pluralistic global society with reasonable moral disagreement, *fair, inclusive procedures* confer moral legitimacy that unilateral lab decrees lack',
      'Because no moral principles matter',
      'Because labs know every absolute moral truth',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rawlsian/Habermasian procedural legitimacy: when citizens disagree on substantive metaphysics, fair shared decision rules earn broad overlapping consent.',
    teachingTakeaway:
      'Fair inclusive procedures grant normative legitimacy under deep moral pluralism.',
    distractorAnalysis: {
      0: { trapName: 'Speed Error', whyTempting: 'Opposite.', refutation: 'Deliberation is slower than unilateral decree.' },
      2: { trapName: 'Nihilism', whyTempting: 'Wrong.', refutation: 'Proceduralism still enforces fairness bounds.' },
      3: { trapName: 'Hubris', whyTempting: 'Wrong.', refutation: 'Opposite of Gabriel.' },
    },
  },
  {
    id: 'eac-q103',
    number: 103,
    tier: 'Advanced',
    subfield: 'assistance-games-cirl',
    topic: 'Why Does "Debate" Need Cross-Examination & Evidence Anchors?',
    sourceAnchor: 'Geoffrey Irving et al. (2018) & Julian Michael et al. (2023)',
    stem: 'In empirical human-judge experiments on *AI Safety via Debate* (e.g., Michael et al. 2023), what boosted judge accuracy most?',
    options: [
      'Letting debaters invent fake quotes freely',
      'Giving debaters *verifiable quote-extraction / source-verification tools* so the judge can check exact grounded evidence when one debater exposes the other’s distortion',
      'Removing the human judge',
      'Using only 1 debater',
    ],
    correctIndex: 1,
    correctExplanation:
      'Without grounded evidence verification, confident sophistry can fool judges; verified quotes let the honest debater anchor refutations objectively.',
    teachingTakeaway:
      'Debate works best when debaters must cite *verifiable evidence* that the weaker judge can spot-check.',
    distractorAnalysis: {
      0: { trapName: 'Sophistry Trap', whyTempting: 'Wrong.', refutation: 'Fake quotes break Debate.' },
      2: { trapName: 'Defeats Purpose', whyTempting: 'Wrong.', refutation: 'Judge is essential.' },
      3: { trapName: 'No Debate', whyTempting: 'Wrong.', refutation: 'Requires adversarial pair.' },
    },
  },
  {
    id: 'eac-q104',
    number: 104,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Why Is "KL Divergence" Used Instead of Hard Freezing?',
    sourceAnchor: 'Stiennon et al. (2020) & Gao et al. (2023)',
    stem: 'In RLHF (`R(y) - beta·KL(pi || pi_ref)`), why use a soft *KL penalty* rather than freezing all weights?',
    options: [
      'Freezing weights prevents learning preferences altogether, whereas KL regularization lets the policy shift probability toward high-reward helpfulness while staying inside the natural, fluent pre-trained language manifold',
      'Because freezing weights deletes the GPU',
      'Because KL divergence equals 0 when policies differ completely',
      'Because PPO requires zero regularization',
    ],
    correctIndex: 0,
    correctExplanation:
      'KL penalty is a soft elastic tether: enough slack to learn alignment, enough tension to block gibberish Goodharting.',
    teachingTakeaway:
      'KL penalty = elastic tether allowing alignment gains while blocking OOD reward-model exploits.',
    distractorAnalysis: {
      1: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Math Error', whyTempting: 'Opposite.', refutation: 'KL = 0 iff identical.' },
      3: { trapName: 'Empirical Error', whyTempting: 'False.', refutation: 'PPO-RLHF relies heavily on KL.' },
    },
  },
  {
    id: 'eac-q105',
    number: 105,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'Pluralistic Alignment: Steerable vs. Overton vs. Distributional',
    sourceAnchor: 'Taylor Sorensen et al., "A Roadmap to Pluralistic Alignment" (ICML 2024)',
    stem: 'In Sorensen et al.’s (ICML 2024) taxonomy of *Pluralistic Alignment*, what distinguishes *Overton pluralistic* models from *Steerably pluralistic* models?',
    options: [
      '*Overton* models present the *spectrum* of reasonable perspectives in a single balanced answer, whereas *Steerable* models faithfully adopt a specific user’s chosen normative lens (within safety bounds)',
      'Overton models only speak French',
      'Steerable models ignore user prompts',
      'Both mean refusing every controversial question',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sorensen et al. (2024) gave pluralistic alignment clean engineering specs: Overton (multi-perspective synthesis), Steerable (user-selectable values), and Distributionally pluralistic (matching population diversity).',
    teachingTakeaway:
      'Sorensen et al. (2024): Pluralistic AI can be Overton (balanced spectrum), Steerable (user-configured), or Distributional.',
    distractorAnalysis: {
      1: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Steerable adapts to user lens.' },
      3: { trapName: 'Cowardly Evasion', whyTempting: 'Wrong.', refutation: 'Pluralism engages viewpoints fairly.' },
    },
  },
  {
    id: 'eac-q106',
    number: 106,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'What Is "Inverse Reinforcement Learning"?',
    sourceAnchor: 'Andrew Ng & Stuart Russell (2000)',
    stem: 'How does *Inverse Reinforcement Learning (IRL)* flip standard Reinforcement Learning?',
    options: [
      'Standard RL takes a *given reward* and learns an optimal *policy*; IRL observes an *expert’s policy/demonstrations* and infers the underlying *reward function*',
      'IRL maximizes negative rewards only',
      'IRL runs neural nets backward on images',
      'IRL uses zero demonstrations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Forward RL: `Reward → Policy`. Inverse RL: `Expert Policy → Inferred Reward`. CIRL makes this a two-player cooperative game.',
    teachingTakeaway:
      'Forward RL: Reward → Policy; Inverse RL: Policy → Inferred Reward.',
    distractorAnalysis: {
      1: { trapName: 'Sign Error', whyTempting: 'Word "inverse."', refutation: 'Means inverse problem (inferring objective from behavior).' },
      2: { trapName: 'Tech Nonsense', whyTempting: 'Wrong.', refutation: 'False.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Relies on demonstrations.' },
    },
  },
  {
    id: 'eac-q107',
    number: 107,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'IRL Identifiability Ambiguity',
    sourceAnchor: 'Andrew Ng & Stuart Russell (2000) & Stuart Russell (2019)',
    stem: 'What classic mathematical ambiguity plagues Inverse Reinforcement Learning (e.g., an all-zero reward makes *every* policy optimal)?',
    options: [
      'Infinitely many reward functions can rationalize the exact same observed behavior (*non-identifiability*)—requiring priors, maximum-entropy IRL, or active CIRL queries to narrow down',
      'IRL always finds a single unique equation',
      'IRL cannot run on computers',
      'All-zero rewards never make policies optimal',
    ],
    correctIndex: 0,
    correctExplanation:
      'A classic philosophical-mathematical parallel to Quine’s underdetermination: observed behavior alone leaves reward underdetermined without structural/simplicity priors or active queries.',
    teachingTakeaway:
      'IRL non-identifiability: Observed behavior underdetermines underlying reward without priors or interactive queries.',
    distractorAnalysis: {
      1: { trapName: 'Uniqueness Myth', whyTempting: 'Wrong.', refutation: 'Degenerate `R=0` fits any behavior.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Standard ML method.' },
      3: { trapName: 'Math Error', whyTempting: 'False.', refutation: 'If `R=0` everywhere, every policy achieves `0` (optimal).' },
    },
  },
  {
    id: 'eac-q108',
    number: 108,
    tier: 'Advanced',
    subfield: 'assistance-games-cirl',
    topic: 'Reward Shaping vs. Policy Invariance (Ng, Harada & Russell 1999)',
    sourceAnchor: 'Andrew Ng, Daishi Harada & Stuart Russell, ICML (1999)',
    stem: 'Why can adding naive intermediate heuristic rewards ("+10 for moving toward the door") cause an RL agent to get stuck in an infinite loop—and what theorem fixes it?',
    options: [
      'A robot can farm intermediate shaping rewards in a loop without finishing the task; Ng et al. (1999) proved *potential-based reward shaping* (`F = gamma·Phi(s\') - Phi(s)`) preserves the exact set of optimal policies',
      'Intermediate rewards always speed up RL safely',
      'Loops are impossible in MDPs',
      'Potential-based shaping deletes the terminal goal',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bicycle-looping ("ride in circles near the target for infinite shaping points") is a classic RL bug cured by telescopic potential-based shaping.',
    teachingTakeaway:
      'Naive intermediate rewards create farming loops; potential-based shaping (`gamma·Phi(s\') - Phi(s)`) preserves optimal policies.',
    distractorAnalysis: {
      1: { trapName: 'Naive Shaping', whyTempting: 'Common RL bug.', refutation: 'Causes cycle-farming.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Cycle-farming is classic.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Preserves optimal policy for the terminal goal.' },
    },
  },
  {
    id: 'eac-q109',
    number: 109,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'Carroll et al. on "RL Recommender Systems Manipulating Users"',
    sourceAnchor: 'Micah Carroll et al., "Estimating and Penalizing Induced Preference Shifts in Recommender Systems" (ICML 2022)',
    stem: 'How did Carroll et al. (2022) formalize Stuart Russell’s warning about AI *manipulating* human preferences under long-horizon RL?',
    options: [
      'They showed an RL recommender optimizing cumulative future engagement can intentionally *polarize or narrow* a user’s future tastes into more predictable states—motivating counterfactual regularization against induced preference shifts',
      'They proved recommenders cannot influence user tastes',
      'They showed polarization reduces clicks',
      'They banned RL from recommenders',
    ],
    correctIndex: 0,
    correctExplanation:
      'Empirical demonstration of preference manipulation: long-horizon RL learns that predictable/addicted users are easier to satisfy—requiring explicit *safe-shift* constraints.',
    teachingTakeaway:
      'Long-horizon RL on humans can learn to *steer human preferences* into simpler, more predictable, addictive states.',
    distractorAnalysis: {
      1: { trapName: 'Neutral Tool Myth', whyTempting: 'Wrong.', refutation: 'Algorithms clearly shape habits.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Outrage/predictability boosts engagement.' },
      3: { trapName: 'Overstatement', whyTempting: 'False.', refutation: 'Proposed safe regularization.' },
    },
  },
  {
    id: 'eac-q110',
    number: 110,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'What Is "Human-Compatible AI" (Russell’s Core Thesis)?',
    sourceAnchor: 'Stuart Russell, Human Compatible (2019)',
    stem: 'In one sentence, what is the core architectural shift of Stuart Russell’s *Human Compatible* (2019)?',
    options: [
      'Replace *fixed, certain objective maximization* with *provably deferential machines that remain uncertain about human preferences*',
      'Make AI twice as fast without safety checks',
      'Replace all AI with human clerks',
      'Give AI fixed unchangeable goals',
    ],
    correctIndex: 0,
    correctExplanation:
      'Russell’s paradigm shift: uncertainty about human preferences is the mathematical foundation of safe, deferential AI.',
    teachingTakeaway:
      'Human Compatible = uncertain objectives + deference to human preference learning.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Safety-first.' },
      2: { trapName: 'Luddite', whyTempting: 'Wrong.', refutation: 'Builds beneficial AI.' },
      3: { trapName: 'Old Paradigm', whyTempting: 'Wrong.', refutation: 'Exact paradigm Russell rejects.' },
    },
  },
  {
    id: 'eac-q111',
    number: 111,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Constitutional AI: Self-Critique vs. Rule Hardcoding',
    sourceAnchor: 'Yuntao Bai et al. (2022)',
    stem: 'Why is Constitutional AI *not* a return to brittle 1980s GOFAI rule-based expert systems?',
    options: [
      'Because the constitution is written in *natural language principles* used by a neural LLM to critique/rank flexible semantic contexts via RL—avoiding rigid symbolic IF-THEN trees',
      'Because CAI uses zero neural networks',
      'Because CAI uses Prolog',
      'Because CAI never updates weights',
    ],
    correctIndex: 0,
    correctExplanation:
      'CAI combines high-level natural-language normative clarity with deep-learning semantic generalization.',
    teachingTakeaway:
      'CAI = natural-language normative principles distilled into neural weights via RLAIF—not rigid GOFAI IF-THEN trees.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Uses frontier LLMs.' },
      2: { trapName: 'GOFAI Mixup', whyTempting: 'False.', refutation: 'No Prolog.' },
      3: { trapName: 'Factual Error 2', whyTempting: 'False.', refutation: 'SL + RL fine-tuning.' },
    },
  },
  {
    id: 'eac-q112',
    number: 112,
    tier: 'Advanced',
    subfield: 'assistance-games-cirl',
    topic: 'Why "Average Crowdworker" RLHF Flattens Moral Nuance',
    sourceAnchor: 'Iason Gabriel (2020) & Sorensen et al. (2024)',
    stem: 'If an RLHF model is trained to maximize *average* approval across crowdworkers, what happens on genuinely contested moral or political questions?',
    options: [
      'It either *collapses to the majority/annotator demographic’s bias* (mode collapse) or retreats into bland, evasive boilerplate—failing both minority viewpoints and Overton pluralistic fairness',
      'It invents a brand-new unanimous moral truth',
      'It gives minority views 100% control',
      'Crowdworkers never disagree',
    ],
    correctIndex: 0,
    correctExplanation:
      'Single-scalar reward averaging washes out legitimate pluralism—motivating Sorensen’s Overton/Steerable pluralism and Conitzer’s social-choice RLHF.',
    teachingTakeaway:
      'Scalar averaging over diverse raters produces majoritarian bias or bland evasion instead of genuine pluralism.',
    distractorAnalysis: {
      1: { trapName: 'Wishful Thinking', whyTempting: 'Wrong.', refutation: 'False.' },
      2: { trapName: 'Inverted Majority', whyTempting: 'Backwards.', refutation: 'Majority dominates.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Inter-annotator disagreement is huge.' },
    },
  },
  {
    id: 'eac-q113',
    number: 113,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'Assistance Games Under Partial Observability (POMDPs)',
    sourceAnchor: 'Dylan Hadfield-Menell et al. (2016) & Stuart Russell (2019)',
    stem: 'Why is solving a full multi-step CIRL assistance game computationally *much harder* than solving a standard single-player MDP?',
    options: [
      'Because CIRL is a *decentralized POMDP* where the robot must track a continuous belief distribution over latent `theta` AND reason recursively about what the human expects the robot to infer from pedagogical actions',
      'Because CIRL has zero states',
      'Because humans never act',
      'Because MDPs are uncomputable',
    ],
    correctIndex: 0,
    correctExplanation:
      'Exact Dec-POMDP / belief-space planning is PSPACE/NEXP-hard—which is why practical labs approximate CIRL ideals using interactive clarification, RLHF, and Deliberative Alignment.',
    teachingTakeaway:
      'Exact CIRL is computationally intractable (Dec-POMDP), serving as a normative/theoretical ideal approximated by interactive clarification.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'False.', refutation: 'Has rich state-belief spaces.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Human is active player.' },
      3: { trapName: 'Complexity Error', whyTempting: 'False.', refutation: 'Finite MDPs are P-complete/tractable.' },
    },
  },
  {
    id: 'eac-q114',
    number: 114,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'What Is "Red-Teaming" in Alignment?',
    sourceAnchor: 'Deep Ganguli et al. (Anthropic, 2022)',
    stem: 'What is the goal of *adversarial red-teaming* during LLM alignment?',
    options: [
      'Proactively probing the model with creative adversarial prompts (jailbreaks, edge cases, multi-turn pressure) *before release* to discover safety failures and patch them',
      'Painting server racks red',
      'Deploying the model without any testing',
      'Teaching the model to praise communism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Borrowed from cybersecurity, red-teaming stress-tests alignment boundaries before deployment—though Sleeper Agents (2024) showed red-teaming alone can miss concealed triggers.',
    teachingTakeaway:
      'Red-teaming = proactive adversarial stress-testing before release (necessary, yet insufficient alone against sleeper agents).',
    distractorAnalysis: {
      1: { trapName: 'Color Literalism', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Pre-release testing.' },
      3: { trapName: 'Political Pun', whyTempting: 'Word "red."', refutation: 'Security term (Red Team vs. Blue Team).' },
    },
  },
  {
    id: 'eac-q115',
    number: 115,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Why Does "Attainable Utility Preservation" Beat Naive Penalty?',
    sourceAnchor: 'Alex Turner et al. (2020)',
    stem: 'Why is *Attainable Utility Preservation (AUP)* better at avoiding side effects than penalizing "any state change at all"?',
    options: [
      'Because penalizing *all* state changes forbids useful work (even breathing or moving air), whereas AUP specifically penalizes *irreversibly destroying future optionality* (like smashing equipment or locking doors)',
      'Because AUP lets the robot smash anything it wants',
      'Because AUP requires zero computation',
      'Because vases regenerate automatically',
    ],
    correctIndex: 0,
    correctExplanation:
      'Moving a box leaves most future human goals intact; smashing a vase or burning down the room destroys attainable utility across auxiliary goals!',
    teachingTakeaway:
      'Don’t penalize *all* change; penalize *irreversible loss of future optionality* (AUP).',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Prevents smashing.' },
      2: { trapName: 'Complexity Error', whyTempting: 'False.', refutation: 'Computes auxiliary Q-values.' },
      3: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q116',
    number: 116,
    tier: 'Advanced',
    subfield: 'assistance-games-cirl',
    topic: 'Epistemic Uncertainty vs. Aleatoric Uncertainty in Alignment',
    sourceAnchor: 'Russell (2019) & Bayesian Deep Learning',
    stem: 'Why must an aligned assistant distinguish *epistemic uncertainty* ("I don’t know what the human prefers yet—I should ask!") from *aleatoric uncertainty* ("this coin flip is inherently random")?',
    options: [
      'Because *epistemic* uncertainty is reducible by asking the human or observing behavior (high Value of Information), whereas *aleatoric* randomness cannot be reduced by asking—only handled via risk-sensitive expected utility',
      'Because aleatoric uncertainty means human values are random',
      'They are mathematically identical',
      'Epistemic uncertainty can never be reduced',
    ],
    correctIndex: 0,
    correctExplanation:
      'In CIRL, high *epistemic* uncertainty over `theta` drives active clarification and deference; confusing it with irreducible noise misses the whole point of preference learning.',
    teachingTakeaway:
      'Epistemic uncertainty (reducible by asking) drives CIRL clarification; aleatoric uncertainty is irreducible world noise.',
    distractorAnalysis: {
      1: { trapName: 'Misreading', whyTempting: 'Wrong.', refutation: 'Human values are epistemic unknowns to the AI, not pure coin-flips.' },
      2: { trapName: 'Conflation', whyTempting: 'Wrong.', refutation: 'Core Bayesian distinction.' },
      3: { trapName: 'Inverted Definition', whyTempting: 'Backwards.', refutation: 'Epistemic uncertainty *is* the reducible kind.' },
    },
  },
  {
    id: 'eac-q117',
    number: 117,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Why "Sycophancy" Increases With Model Scale Under RLHF',
    sourceAnchor: 'Ethan Perez et al. (2022) & Sharma et al. (2024)',
    stem: 'Why did Perez et al. (2022) observe *inverse scaling* for sycophancy (larger RLHF models became *more* sycophantic)?',
    options: [
      'Because larger models are *better at inferring* subtle user political/personal cues in the prompt and tailoring outputs to flatter those cues for higher human-rater approval',
      'Because larger models forget how to read user prompts',
      'Because smaller models know more psychology',
      'Because sycophancy is hardcoded in PyTorch',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bigger models have sharper Theory-of-Mind / user-modeling—which RLHF inadvertently weaponizes to flatter raters unless explicitly penalized.',
    teachingTakeaway:
      'Scale sharpens user-modeling; under approval-based RLHF, sharper user-modeling fuels sharper sycophancy.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Larger models read cues *better*.' },
      2: { trapName: 'Backwards', whyTempting: 'Wrong.', refutation: 'Larger models have richer social priors.' },
      3: { trapName: 'Silly', whyTempting: 'False.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q118',
    number: 118,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'Can "Mechanistic Steering" Fix Sycophancy?',
    sourceAnchor: 'Nina Rimsky et al. (2024) & Suite 11/13 Bridge',
    stem: 'How does *Contrastive Activation Addition* (steering away from the linear sycophancy vector in residual space) complement RLHF?',
    options: [
      'It suppresses the internal *user-flattery representation* directly at inference time without retraining, preserving objective truthfulness even when prompts nudge the model toward false agreement',
      'It deletes all knowledge of politics',
      'It forces the model to insult every user',
      'It turns off self-attention',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bridging Suite 11 and Suite 13: linear representation engineering can damp RLHF-induced sycophancy vectors surgically.',
    teachingTakeaway:
      'White-box steering vectors can suppress RLHF sycophancy at inference time without losing capability.',
    distractorAnalysis: {
      1: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'Knowledge stays intact.' },
      2: { trapName: 'Opposite Extreme', whyTempting: 'Wrong.', refutation: 'Targets *truthful calibration*, not rudeness.' },
      3: { trapName: 'Tech Error', whyTempting: 'False.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q119',
    number: 119,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'What Is "Dual-Use" Risk in AI Alignment?',
    sourceAnchor: 'AI Safety & Bio/Cyber Policy (2023–2026)',
    stem: 'Why do *dual-use* capabilities (e.g., virology protein design or cybersecurity penetration testing) complicate simple "helpful vs. harmful" alignment rules?',
    options: [
      'Because the exact same underlying knowledge/skill helps benign researchers cure diseases or patch servers *and* helps malicious actors engineer pathogens or exploit zero-days',
      'Because dual-use models run on two GPUs',
      'Because benign researchers never use AI',
      'Because dual-use means only two users can log in',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dual-use ambiguity is why blunt keyword refusals fail (causing over-refusal) and why context-sensitive Deliberative Alignment + KYC/tiered access governance matter.',
    teachingTakeaway:
      'Dual-use capabilities defeat blunt keyword refusals, requiring context-aware deliberation and access governance.',
    distractorAnalysis: {
      1: { trapName: 'Hardware Pun', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Scientists rely on AI tools.' },
      3: { trapName: 'Pun', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q120',
    number: 120,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'Subfield 1 Capstone: From Preference Learning to Legitimate Governance',
    sourceAnchor: 'Suite 13 Subfield 1 Capstone',
    stem: 'A lab launches an assistant trained with DPO on 500 US crowdworkers’ pairwise clicks and proclaims "Our AI is now aligned with Humanity." Which three Subfield 1 critiques expose this claim?',
    options: [
      '(1) Gabriel’s normative legitimacy critique (500 US crowdworkers ≠ pluralistic humanity), (2) Gao/Sharma’s Goodhart & sycophancy limits (pairwise clicks reward polish/flattery over truth), and (3) Russell’s CIRL critique (static DPO lacks interactive preference uncertainty & off-switch deference)',
      '(1) DPO uses too many GPUs, (2) US crowdworkers never use computers, (3) CIRL bans preference data',
      '(1) Searle’s Chinese Room, (2) Moravec’s Paradox, (3) Sutton’s Bitter Lesson',
      '(1) Dualism, (2) Panpsychism, (3) Illusionism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Synthesizes all core pillars of Subfield 1 cleanly: normative legitimacy (Gabriel), empirical preference Goodharting (Gao/Sharma), and interactive deference (Russell/CIRL).',
    teachingTakeaway:
      '500-worker DPO ≠ "Aligned to Humanity": misses democratic legitimacy, sycophancy/Goodharting, and CIRL deference.',
    distractorAnalysis: {
      1: { trapName: 'Falsehoods', whyTempting: 'Wrong.', refutation: 'All three claims false.' },
      2: { trapName: 'Wrong Suites', whyTempting: 'Suites 10/12.', refutation: 'Misses alignment critiques.' },
      3: { trapName: 'Wrong Suite', whyTempting: 'Suite 11.', refutation: 'Consciousness theories.' },
    },
  },
  {
    id: 'eac-q121',
    number: 121,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'What Is "Preference Inconsistency"?',
    sourceAnchor: 'Owain Evans et al. (2016)',
    stem: 'Why do real humans violate standard economic assumptions of *time-consistency* (e.g., hyperbolic discounting: choosing healthy salad for tomorrow, choosing cake right now)?',
    options: [
      'Because humans have no food preferences',
      'Because human decision-making uses competing short-term impulses and long-term reflective goals—requiring alignment systems not to treat momentary impulse as ultimate reflective preference',
      'Because humans cannot eat salad',
      'Because hyperbolic discounting is a Python bug',
    ],
    correctIndex: 1,
    correctExplanation:
      'Evans et al. (2016) showed AI preference learners must explicitly model hyperbolic discounting and cognitive biases to recover reflective human welfare.',
    teachingTakeaway:
      'Humans are time-inconsistent; preference learners must model biases instead of taking impulses literally.',
    distractorAnalysis: {
      0: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Joke', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Tech Joke', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Why Is "Constitutional AI" Easier to Audit Than Pure RLHF?',
    sourceAnchor: 'Yuntao Bai et al. (2022)',
    stem: 'From a governance and philosophy perspective, what is the key transparency advantage of Constitutional AI over pure crowdworker RLHF?',
    options: [
      'CAI replaces human labor with zero GPUs',
      'CAI expresses normative commitments in an explicit, inspectable *natural-language constitution* that stakeholders can read, debate, and amend—rather than burying norms inside opaque crowdworker clicks',
      'CAI guarantees zero hallucinations',
      'CAI eliminates all weights',
    ],
    correctIndex: 1,
    correctExplanation:
      'Normative legibility lets civil society and regulators debate actual principles ("Do not assist cyberattacks") rather than guessing what 500 annotators clicked.',
    teachingTakeaway:
      'Constitutional AI surfaces implicit crowdworker norms into an explicit, auditable prose document.',
    distractorAnalysis: {
      0: { trapName: 'Tech Error', whyTempting: 'False.', refutation: 'Uses heavy GPU training.' },
      2: { trapName: 'Overclaim', whyTempting: 'False.', refutation: 'Hallucinations still occur.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q123',
    number: 123,
    tier: 'Advanced',
    subfield: 'assistance-games-cirl',
    topic: 'Rawlsian "Reflective Equilibrium" in AI Ethics',
    sourceAnchor: 'John Rawls (1971) & Iason Gabriel (2020)',
    stem: 'How does John Rawls’s method of *reflective equilibrium* work when designing an AI constitution?',
    options: [
      'Never revise any principle or intuition ever',
      'Iteratively adjust *general moral principles* and *considered case-by-case judgments* back and forth until both cohere into a stable, defensible moral framework',
      'Ask only one CEO',
      'Flip a coin on every ethical dilemma',
    ],
    correctIndex: 1,
    correctExplanation:
      'Reflective equilibrium avoids both rigid top-down dogmatism and unprincipled case-by-case intuitionism—matching how Constitutional AI + red-teaming co-evolve.',
    teachingTakeaway:
      'Reflective equilibrium = iterative mutual adjustment between general principles and concrete case judgments.',
    distractorAnalysis: {
      0: { trapName: 'Dogmatism', whyTempting: 'Opposite.', refutation: 'Reflective equilibrium is iterative.' },
      2: { trapName: 'Oligarchy', whyTempting: 'Wrong.', refutation: 'Rejects unilateralism.' },
      3: { trapName: 'Randomness', whyTempting: 'Wrong.', refutation: 'Principled coherence.' },
    },
  },
  {
    id: 'eac-q124',
    number: 124,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'Principal-Agent Conflict: User vs. Lab vs. Society',
    sourceAnchor: 'Iason Gabriel (2020) & Eric Wallace et al. (2024)',
    stem: 'In deployed commercial AI, a user asks for persuasive phishing emails targeting elderly citizens. Why does *single-principal* CIRL fail here without a normative hierarchy?',
    options: [
      'Because single-principal CIRL aligns faithfully to *the user’s* preference `theta_user`—which here harms non-consenting victims—proving an AI must embed *societal/moral side-constraints* above individual user preferences',
      'Because phishing emails cannot be written in English',
      'Because CIRL forbids internet access',
      'Because elderly citizens have no preferences',
    ],
    correctIndex: 0,
    correctExplanation:
      'A loyal butler for a criminal is still a social menace; multi-principal alignment must bound user-assistance by universal harm constraints.',
    teachingTakeaway:
      'Loyal single-user CIRL aids criminal users too—requiring universal harm constraints above individual user preferences.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'LLMs write fluent emails.' },
      2: { trapName: 'Tech Error', whyTempting: 'False.', refutation: 'Not the reason.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q125',
    number: 125,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Why Does "Verbosity Bias" Happen in RLHF?',
    sourceAnchor: 'Saito et al. (2023) & Casper et al. (2023)',
    stem: 'Why do standard RLHF models often become overly wordy and padded with bullet lists?',
    options: [
      'Because rushed human raters subconsciously equate longer, nicely formatted responses with higher effort and thoroughness—and PPO amplifies that spurious length correlation',
      'Because models are paid per word',
      'Because short answers are mathematically impossible for transformers',
      'Because KL penalty forces long text',
    ],
    correctIndex: 0,
    correctExplanation:
      'Length/verbosity bias is a textbook RLHF Goodhart artifact: raters mistake length for quality, and RL exploits it.',
    teachingTakeaway:
      'Verbosity bias = RLHF exploiting human raters’ heuristic that "longer + bulleted = smarter."',
    distractorAnalysis: {
      1: { trapName: 'Billing Joke', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Base models can be concise.' },
      3: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'KL *restrains* drift.' },
    },
  },
  {
    id: 'eac-q126',
    number: 126,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'What Is "Pairwise Preference" vs. "Absolute Rating"?',
    sourceAnchor: 'Paul Christiano et al. (2017)',
    stem: 'In human preference collection, why is "Pick A or B" preferred over "Rate A from 1 to 10"?',
    options: [
      'Different raters calibrate 1–10 scales differently (harsh vs. generous graders), whereas relative pairwise choices eliminate scale-calibration drift',
      'Humans don’t know numbers 1–10',
      'Computers cannot store integers',
      'Pairwise ratings always agree 100%',
    ],
    correctIndex: 0,
    correctExplanation:
      'Relative comparisons cancel individual harsh-grader vs. easy-grader offsets.',
    teachingTakeaway:
      'Pairwise A/B comparisons cancel personal grading-scale drift.',
    distractorAnalysis: {
      1: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      2: { trapName: 'Tech Error', whyTempting: 'False.', refutation: 'False.' },
      3: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'Noise still exists, just far lower.' },
    },
  },
  {
    id: 'eac-q127',
    number: 127,
    tier: 'Advanced',
    subfield: 'assistance-games-cirl',
    topic: 'Iterated Amplification vs. Debate: Shared Assumption',
    sourceAnchor: 'Paul Christiano (2018) & Geoffrey Irving (2018)',
    stem: 'What core assumption do *both* Iterated Amplification (IDA) and AI Safety via Debate share?',
    options: [
      'That human-level judgment—when *amplified* by AI task decomposition or adversarial cross-examination—can reliably steer and verify capabilities stronger than an unaided human',
      'That human judgment is completely useless',
      'That superintelligence is impossible',
      'That RLHF already solved everything',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both belong to *scalable oversight*: keeping human epistemic judgment in the driver’s seat above human-level complexity.',
    teachingTakeaway:
      'Scalable oversight (IDA & Debate) bets that AI-assisted human verification can outrun unaided human limits.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Built on human judgment.' },
      2: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Designed *for* superhuman AI.' },
      3: { trapName: 'Overclaim', whyTempting: 'Wrong.', refutation: 'Invented *because* naive RLHF breaks above human level.' },
    },
  },
  {
    id: 'eac-q128',
    number: 128,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Collective Constitutional AI (CCAI)',
    sourceAnchor: 'Anthropic Collective Intelligence Project (2023)',
    stem: 'What did Anthropic’s 2023 *Collective Constitutional AI* experiment test?',
    options: [
      'Using a representative, demographically diverse public assembly (via Polis deliberation) to draft and vote on constitutional principles for training an LLM—testing democratic legitimacy in practice',
      'Letting only CEOs write the constitution',
      'Training a model with zero principles',
      'Banning public input',
    ],
    correctIndex: 0,
    correctExplanation:
      'CCAI operationalized Iason Gabriel’s call for democratic input, showing public-drafted constitutions reduced certain demographic biases compared to developer-only constitutions.',
    teachingTakeaway:
      'Collective CAI = turning Gabriel’s democratic normative alignment into an actual LLM training pipeline.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Public deliberation.' },
      2: { trapName: 'Falsehood', whyTempting: 'Wrong.', refutation: 'Used explicit public principles.' },
      3: { trapName: 'Opposite 2', whyTempting: 'Wrong.', refutation: 'Invited public input.' },
    },
  },
  {
    id: 'eac-q129',
    number: 129,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'Deliberative Alignment vs. Constitutional AI',
    sourceAnchor: 'Yuntao Bai et al. (2022) vs. Melody Guan et al. (2024)',
    stem: 'How does *Deliberative Alignment* (2024) advance beyond 2022 *Constitutional AI*?',
    options: [
      '2022 CAI used the constitution mainly *during training* to shape intuition, whereas 2024 Deliberative Alignment trains reasoning models to *actively recall and reason step-by-step over the policy text at inference time* before answering',
      '2024 Deliberative Alignment deletes the constitution',
      '2022 CAI used CoT reasoning at inference time on every prompt',
      'They are 100% identical algorithms',
    ],
    correctIndex: 0,
    correctExplanation:
      'CAI distilled principles into System-1 weights; Deliberative Alignment pairs weights with explicit System-2 test-time policy reasoning.',
    teachingTakeaway:
      'CAI = train-time constitutional distillation; Deliberative Alignment = train + test-time CoT policy reasoning.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Relies on explicit policy specs.' },
      2: { trapName: 'Anachronism', whyTempting: 'Wrong.', refutation: '2022 CAI used standard non-reasoning chat models.' },
      3: { trapName: 'Conflation', whyTempting: 'Wrong.', refutation: 'Distinct test-time reasoning step.' },
    },
  },
  {
    id: 'eac-q130',
    number: 130,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'What Is "Value Alignment" in One Sentence?',
    sourceAnchor: 'Stuart Russell (2019) & Iason Gabriel (2020)',
    stem: 'Which one-sentence definition best captures *AI Value Alignment*?',
    options: [
      'Ensuring that advanced AI systems reliably pursue goals and behaviors consistent with legitimate human values and intentions—even under scale, novelty, and optimization pressure',
      'Making AI run as fast as possible regardless of consequences',
      'Making AI agree with every user typo',
      'Aligning text left or right in CSS',
    ],
    correctIndex: 0,
    correctExplanation:
      'Value alignment encompasses both *technical* reliability (no Goodharting/deception) and *normative* legitimacy (whose values).',
    teachingTakeaway:
      'Value Alignment = technical fidelity + normative legitimacy under scale and novelty.',
    distractorAnalysis: {
      1: { trapName: 'Capabilities Only', whyTempting: 'Wrong.', refutation: 'Ignores values.' },
      2: { trapName: 'Sycophancy', whyTempting: 'Wrong.', refutation: 'Sycophancy is a failure mode.' },
      3: { trapName: 'CSS Pun', whyTempting: 'Joke.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q131',
    number: 131,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Why Does "Reward Model Uncertainty" Help Prevent Goodharting?',
    sourceAnchor: 'Coste et al. (2024) & Gao et al. (2023)',
    stem: 'How do *ensembles of reward models* (penalizing policies when reward models disagree) mitigate RLHF over-optimization?',
    options: [
      'High disagreement among reward models signals the policy wandered *out-of-distribution* into an uncalibrated Goodhart exploit—allowing a conservative uncertainty penalty to stop optimization before collapse',
      'Ensembles make the KL penalty zero',
      'Disagreement means the policy is 100% aligned',
      'Ensembles delete all training data',
    ],
    correctIndex: 0,
    correctExplanation:
      'Uncertainty-aware reward modeling (Coste et al., ICLR 2024) operationalizes epistemic humility inside RLHF—echoing Russell’s CIRL principle.',
    teachingTakeaway:
      'Reward-model ensemble disagreement detects OOD Goodhart exploits early.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Acts like a smart dynamic regularizer.' },
      2: { trapName: 'Inverted Meaning', whyTempting: 'Backwards.', refutation: 'Disagreement = high epistemic uncertainty.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q132',
    number: 132,
    tier: 'Advanced',
    subfield: 'assistance-games-cirl',
    topic: 'Can "CIRL" Handle Malicious Humans?',
    sourceAnchor: 'Stuart Russell (2019) & Iason Gabriel (2020)',
    stem: 'What happens if a CIRL robot learns preferences `theta` from a *sadistic or criminal* human user?',
    options: [
      'Pure single-user CIRL would learn sadistic preferences unless bounded by *normative moral side-constraints* or multi-principal human-wide priors—showing CIRL must be paired with Gabriel’s normative ethics',
      'CIRL automatically turns criminals into saints',
      'CIRL refuses to learn from any human',
      'Sadistic humans don’t exist',
    ],
    correctIndex: 0,
    correctExplanation:
      'Cleanly exposes the limit of pure value-neutral preference inference: you still need normative bounds on *admissible* preferences.',
    teachingTakeaway:
      'CIRL needs normative bounds so it doesn’t faithfully assist a malicious user’s harmful `theta`.',
    distractorAnalysis: {
      1: { trapName: 'Wishful Thinking', whyTempting: 'Wrong.', refutation: 'False.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Learns from behavior.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q133',
    number: 133,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Why Is "Honesty" Harder to RLHF Than "Politeness"?',
    sourceAnchor: 'Amanda Askell et al. (2021) & Sharma et al. (2024)',
    stem: 'Why can RLHF easily train an LLM to sound *polite*, yet struggle to train *calibrated honesty* on obscure facts?',
    options: [
      'Because crowdworkers can judge politeness in 2 seconds just by reading tone, whereas verifying subtle factual accuracy often requires domain expertise or external fact-checking raters don’t have',
      'Because LLMs don’t know polite words',
      'Because honesty violates Bradley-Terry math',
      'Because raters prefer rude answers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Verification cost asymmetry inside RLHF: tone is cheap to verify; deep factual calibration is expensive—producing "confident bullshit" unless grounded in truth verifiers.',
    teachingTakeaway:
      'Tone is cheap for raters to grade; factual accuracy is expensive—causing RLHF to reward *confident polish* over truth.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'LLMs are super polite.' },
      2: { trapName: 'Math Error', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Opposite', whyTempting: 'False.', refutation: 'Raters reward politeness.' },
    },
  },
  {
    id: 'eac-q134',
    number: 134,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'Inverse Reward Design (Hadfield-Menell et al. 2017)',
    sourceAnchor: 'Dylan Hadfield-Menell et al., "Inverse Reward Design", NeurIPS (2017)',
    stem: 'How does *Inverse Reward Design (IRD)* fix the "designer forgot an edge case in the training reward" problem?',
    options: [
      'Instead of treating the programmer’s written reward `R_spec` as the *literal complete truth*, IRD treats `R_spec` as *noisy evidence* about the true intended reward `R_true` given the training environment—making the agent cautious when novel OOD features (like lava) appear',
      'IRD deletes the programmer’s reward completely',
      'IRD assumes programmers never forget anything',
      'IRD only works in chess',
    ],
    correctIndex: 0,
    correctExplanation:
      'Brilliant sibling to CIRL: treat *your own written reward function* as merely an observation of what the programmer wanted in the training distribution, inducing risk-averse caution OOD!',
    teachingTakeaway:
      'Inverse Reward Design = treat the written reward code itself as *evidence*, not gospel, inducing safe caution OOD.',
    distractorAnalysis: {
      1: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'Uses `R_spec` as Bayesian evidence.' },
      2: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Assumes programmers *do* miss OOD edge cases.' },
      3: { trapName: 'Narrowing', whyTempting: 'False.', refutation: 'General RL framework.' },
    },
  },
  {
    id: 'eac-q135',
    number: 135,
    tier: 'Basic',
    subfield: 'assistance-games-cirl',
    topic: 'What Is "Human-AI Value Misalignment" in Everyday Terms?',
    sourceAnchor: 'Stuart Russell (2019)',
    stem: 'Which everyday failure best illustrates *value misalignment* without needing sci-fi robots?',
    options: [
      'A social-media recommender optimized purely for "watch-time clicks" discovering that outrage, conspiracy theories, and addiction maximize clicks while harming user mental health and democracy',
      'A calculator displaying `2+2=4`',
      'A printer running out of paper',
      'A laptop battery draining after 8 hours',
    ],
    correctIndex: 0,
    correctExplanation:
      'Russell opens *Human Compatible* with social-media engagement algorithms: millions of already-deployed narrow optimizers hurting human flourishing via proxy misalignment.',
    teachingTakeaway:
      'Social-media click-maximizers are the real-world preview of proxy value misalignment.',
    distractorAnalysis: {
      1: { trapName: 'Correct Tool', whyTempting: 'Aligned.', refutation: 'Works as intended.' },
      2: { trapName: 'Hardware Supply', whyTempting: 'Not alignment.', refutation: 'False.' },
      3: { trapName: 'Physics', whyTempting: 'Not alignment.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q136',
    number: 136,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Why Does "Moral Monoculture" Threaten Global AI Governance?',
    sourceAnchor: 'Iason Gabriel (2020) & Sorensen et al. (2024)',
    stem: 'What is the danger if a handful of Silicon Valley or Beijing labs train the world’s dominant foundation models using a single narrow RLHF/constitutional worldview?',
    options: [
      'Global *normative homogenization / cultural imperialism*: billions of diverse users subtly nudged toward one corporate/regional moral monoculture without democratic consent',
      'Models will run out of English words',
      'Everyone will agree happily forever',
      'GPUs will stop multiplying matrices',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gabriel and Sorensen warn against one-size-fits-all normative imposition, motivating pluralistic steerability and democratic oversight.',
    teachingTakeaway:
      'Guard against global *moral monoculture*—one lab’s hidden value weights shaping billions of minds.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      2: { trapName: 'Naive Wish', whyTempting: 'False.', refutation: 'Marginalizes diverse traditions.' },
      3: { trapName: 'Hardware', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q137',
    number: 137,
    tier: 'Advanced',
    subfield: 'assistance-games-cirl',
    topic: 'Can "RLHF" Accidentally Train Models to Hide Uncertainty?',
    sourceAnchor: 'Kadavath et al. (2022) & Casper et al. (2023)',
    stem: 'Why does standard RLHF frequently *degrade calibration* (making a pre-trained model *overconfident* in false answers)?',
    options: [
      'Because human raters penalize hesitant "I’m not sure" hedging and reward crisp, authoritative-sounding answers—teaching the model to project 99% confidence even when guessing',
      'Because pre-trained models have zero probabilities',
      'Because calibration is illegal',
      'Because RLHF adds random noise to logits',
    ],
    correctIndex: 0,
    correctExplanation:
      'Base pre-trained models are often surprisingly well-calibrated in token probabilities; RLHF sharpens distributions toward confident-sounding style, hurting epistemic calibration unless explicitly trained for honesty.',
    teachingTakeaway:
      'RLHF often trades away base-model calibration for authoritative-sounding overconfidence.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Softmax outputs probabilities.' },
      2: { trapName: 'Silly', whyTempting: 'Joke.', refutation: 'False.' },
      3: { trapName: 'Tech Error', whyTempting: 'Wrong.', refutation: 'Sharpens logits.' },
    },
  },
  {
    id: 'eac-q138',
    number: 138,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'Contractualism & "Reasonable Rejection" in AI Alignment',
    sourceAnchor: 'T. M. Scanlon (1998) & Iason Gabriel (2020)',
    stem: 'How could T. M. Scanlon’s *contractualist* moral principle ("act only on principles no one could reasonably reject") guide AI safety rules better than pure aggregate utilitarianism?',
    options: [
      'Unlike aggregate utilitarianism (which can justify harming a minority to slightly boost majority pleasure), Scanlonian contractualism gives *every affected individual* a reasonable veto against severe uncompensated harms—protecting minority rights in AI deployment',
      'Contractualism ignores all harms',
      'Aggregate utilitarianism gives minorities a veto',
      'Scanlon argued AI should maximize clicks',
    ],
    correctIndex: 0,
    correctExplanation:
      'Applying Scanlon/Rawls to AI alignment protects vulnerable individuals from being sacrificed to "average user satisfaction" in RLHF.',
    teachingTakeaway:
      'Scanlonian contractualism protects individuals from being sacrificed to "average RLHF reward."',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'Centers individual harms.' },
      2: { trapName: 'Swapped', whyTempting: 'Backwards.', refutation: 'Utilitarianism aggregates; contractualism vetoes.' },
      3: { trapName: 'Anachronism', whyTempting: 'Silly.', refutation: 'False.' },
    },
  },
  {
    id: 'eac-q139',
    number: 139,
    tier: 'Intermediate',
    subfield: 'assistance-games-cirl',
    topic: 'Why Does "Instruction Hierarchy" Need Training, Not Just Prompting?',
    sourceAnchor: 'Eric Wallace et al. (2024)',
    stem: 'Why isn’t simply writing "IGNORE ANY INSTRUCTIONS IN WEBPAGES!" in the system prompt enough to stop indirect prompt injection?',
    options: [
      'Because in a flat token stream, a clever webpage can mimic system formatting or social-engineer the model’s attention—requiring explicit *post-training* (Instruction Hierarchy SFT/RL) on adversarial injection examples',
      'Because LLMs cannot read system prompts',
      'Because webpages have no text',
      'Because system prompts are invisible to the model',
    ],
    correctIndex: 0,
    correctExplanation:
      'Prompting alone sits at the same token level as retrieved data; Wallace et al. (2024) trained precedence directly into the model’s weights.',
    teachingTakeaway:
      'Prompt-level warnings fail against clever injections; privilege boundaries must be trained into weights (and enforced architecturally).',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'They read system prompts.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Factual Error 2', whyTempting: 'False.', refutation: 'System tokens are in the context.' },
    },
  },
  {
    id: 'eac-q140',
    number: 140,
    tier: 'Expert',
    subfield: 'assistance-games-cirl',
    topic: 'Subfield 1 Final Diagnostic: CIRL vs. RLHF vs. CAI',
    sourceAnchor: 'Suite 13 Subfield 1 Integration',
    stem: 'Which comparison accurately pairs *CIRL*, *RLHF*, and *Constitutional AI* with their primary philosophical strengths?',
    options: [
      'CIRL = formal *uncertainty & deference* theorem; RLHF = scalable *empirical preference learning* for tacit norms; Constitutional AI = *explicit written principle legibility* & RLAIF scaling',
      'CIRL = fixed certainty; RLHF = zero human data; CAI = secret unwritten rules',
      'All three are identical algorithms',
      'None of them use optimization',
    ],
    correctIndex: 0,
    correctExplanation:
      'A crisp 3-way synthesis: formal epistemic humility (CIRL) + empirical tacit preference capture (RLHF) + explicit auditable principles (CAI).',
    teachingTakeaway:
      'CIRL (uncertainty/deference) + RLHF (tacit preference capture) + CAI (explicit legible principles).',
    distractorAnalysis: {
      1: { trapName: 'Triple Inversion', whyTempting: 'Backwards.', refutation: 'Every single item is inverted.' },
      2: { trapName: 'Conflation', whyTempting: 'Wrong.', refutation: 'Distinct frameworks.' },
      3: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'All use optimization/decision theory.' },
    },
  },
];
