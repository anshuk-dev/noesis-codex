import type { ExamQuestion } from '../../../types/philosophy';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'afs-q061',
    number: 61,
    tier: 'Basic',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s Three-Part Digital Computer Anatomy',
    sourceAnchor: 'Alan Turing, "Computing Machinery and Intelligence", Mind 59 (1950), Section 4',
    stem: 'In Section 4 of Turing\'s 1950 paper, what three functional parts compose the general-purpose "digital computer" architecture?',
    options: [
      'Store, Executive unit, and Control',
      'Retina, Cortex, and Spinal cord',
      'Lexicon, Parser, and Phoneme buffer',
      'Sensory icon, Categorical net, and Symbolic bus',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing divides digital computers into three components: Store (memory of information and table of instructions), Executive unit (carries out individual operations), and Control (sees that instructions are obeyed correctly and in the right order).',
    teachingTakeaway:
      'Store + Executive + Control formed Turing\'s accessible blueprint for von Neumann–style stored-program hardware.',
    distractorAnalysis: {
      1: {
        trapName: 'Biological Anatomy Swap',
        whyTempting: 'Biological metaphors appear elsewhere in cognitive science.',
        refutation: 'Section 4 describes abstract engineering components of Babbage/electronic digital computers.',
      },
      2: {
        trapName: 'NLP Pipeline Distractor',
        whyTempting: 'Language processing modules sound AI-related.',
        refutation: 'These belong to linguistics, not Turing\'s general-purpose computer architecture.',
      },
      3: {
        trapName: 'Harnad 1990 Retrojection',
        whyTempting: 'Uses real Suite 10 vocabulary from Harnad.',
        refutation: 'Iconic/categorical/symbolic is Stevan Harnad\'s 1990 architecture, not Turing\'s 1950 hardware breakdown.',
      },
    },
  },
  {
    id: 'afs-q062',
    number: 62,
    tier: 'Basic',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s Year-2000 Prediction',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6',
    stem: 'What concrete empirical prediction did Turing make in 1950 about digital computers playing the Imitation Game around the year 2000?',
      options: [
        'That machines with about 10^9 bits of storage could be programmed to fool an average interrogator in a 5-minute game at least 30% of the time',
        'That machines would pass an unlimited multi-year courtroom interrogation 100% of the time by 1965',
        'That no machine would ever exceed 1% success against a human interrogator before the year 2500',
        'That computers would gain legal personhood and voting rights by 1984',
      ],
      correctIndex: 0,
      correctExplanation:
        'Turing famously predicted that in about 50 years (around 2000), machines with storage capacity around 10^9 binary digits would play the imitation game so well that an average interrogator would have no more than a 70% chance of making the right identification after 5 minutes of questioning (≥30% machine success).',
      teachingTakeaway:
        'Knowing Turing\'s exact 5-minute / 30% / 10^9-bit benchmark prevents misquoting him as claiming flawless infallibility.',
      distractorAnalysis: {
        1: {
          trapName: 'Sci-Fi Overclaim',
          whyTempting: 'Early AI optimism is often exaggerated.',
          refutation: 'Turing made a modest, precisely calibrated statistical prediction for the year 2000.',
        },
        2: {
          trapName: 'Pessimistic Inversion',
          whyTempting: 'Reverses Turing\'s optimism.',
          refutation: 'Turing confidently predicted meaningful 5-minute deception within 50 years.',
        },
        3: {
          trapName: 'Legal-Rights Anachronism',
          whyTempting: 'Conflates 1950 AI with 21st-century AI rights debates.',
          refutation: 'Turing discussed opinion shifts ("thinking machines" without contradiction), never voting statutes.',
        },
      },
  },
  {
    id: 'afs-q063',
    number: 63,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s Universality Thesis',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 5',
    stem: 'Why does Turing emphasize in Section 5 that all digital computers are "universal machines" before tackling the nine objections?',
    options: [
      'Because any general-purpose digital computer with enough memory can mimic any other discrete-state machine purely via software—removing the need to build special hardware for every cognitive task',
      'Because universal computers operate infinitely fast without requiring electricity',
      'Because universality proves every physical rock implements WordStar',
      'Because universal machines can solve uncomputable halting problems',
    ],
    correctIndex: 0,
    correctExplanation:
      'Invoking his 1936 Universal Turing Machine result, Turing notes that hardware architecture need not be rebuilt for each intelligent skill: once you have sufficient storage and speed, intelligence becomes a *programming* (or learning) problem.',
    teachingTakeaway:
      'Universality explains why *software/learning* rather than custom analog wiring became AI\'s central paradigm.',
    distractorAnalysis: {
      1: {
        trapName: 'Infinite Speed Myth',
        whyTempting: 'Conflates abstract computability with physical latency.',
        refutation: 'Turing explicitly discusses finite storage and execution speed constraints.',
      },
      2: {
        trapName: 'Putnam 1988 Retrojection',
        whyTempting: 'Uses Suite 10 vocabulary.',
        refutation: 'Putnam\'s rock triviality theorem is a 1988 critique of mapping accounts, not Turing\'s 1950 universality.',
      },
      3: {
        trapName: 'Halting Violation',
        whyTempting: 'Mixes up universality with hypercomputation.',
        refutation: 'Turing proved in 1936 that universal machines *cannot* solve the general Halting Problem.',
      },
    },
  },
  {
    id: 'afs-q064',
    number: 64,
    tier: 'Basic',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s Theological Objection',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.1',
    stem: 'How does Turing reply to the "Theological Objection" ("Thinking is a function of man\'s immortal soul; God gave souls to humans, not to animals or machines")?',
    options: [
      'Arguing it imposes an impious restriction on God\'s omnipotence—if God wills, He could equally confer a soul upon an appropriately constructed machine, just as building a machine is merely preparing a mansion for a soul',
      'Proving mathematically that souls do not exist in any universe',
      'Claiming only Babbage\'s Analytical Engine received special ecclesiastical blessing',
      'Accepting the objection and confining AI strictly to calculators',
    ],
    correctIndex: 0,
    correctExplanation:
      'Rather than launching an anti-religious tirade, Turing turns theology back on the objector: asserting God *could not* give a soul to a suitably organized machine arrogantly limits divine omnipotence; building thinking machines no more usurps God than procreating human children does.',
    teachingTakeaway:
      'Turing\'s "mansion for a soul" reply disarms theological dogmatism on its own premises.',
    distractorAnalysis: {
      1: {
        trapName: 'Atheistic Overreach',
        whyTempting: 'Assumes Turing argued aggressively as a scientific positivist.',
        refutation: 'Turing argued *internally* against theological limits on omnipotence, without needing to prove non-existence of souls.',
      },
      2: {
        trapName: 'Historical Absurdity',
        whyTempting: 'Comical fiction.',
        refutation: 'Completely invented.',
      },
      3: {
        trapName: 'False Concession',
        whyTempting: 'Suggests Turing backed down.',
        refutation: 'Turing explicitly rejected the Theological Objection.',
      },
    },
  },
  {
    id: 'afs-q065',
    number: 65,
    tier: 'Basic',
    subfield: 'turing-test-intelligence',
    topic: 'Heads-in-the-Sand Objection',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.2',
    stem: 'Why does Turing say the "Heads-in-the-Sand Objection" ("The consequences of machines thinking would be too dreadful; let us hope and believe they cannot do so") requires "consolation rather than refutation"?',
    options: [
      'Because wishful emotional dread about losing human superiority offers no rational argument or empirical evidence about what machines can actually do',
      'Because Turing believed ostriches literally bury their heads to solve logic puzzles',
      'Because Turing agreed human dominance over machines is guaranteed forever',
      'Because emotional fears prove machines already possess feelings',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing points out that fearing an outcome doesn\'t make it false: this objection reflects bruised human pride ("we like to feel superior to the rest of creation"), so it calls for psychological reassurance, not logical rebuttal.',
    teachingTakeaway:
      'Wishful anthropocentrism is not an argument.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Animal Pun',
        whyTempting: 'Plays on the ostrich metaphor.',
        refutation: 'Merely an idiom for refusing to face uncomfortable possibilities.',
      },
      2: {
        trapName: 'Comforting Reversal',
        whyTempting: 'Sounds polite.',
        refutation: 'Turing thought machines *would* challenge human intellectual exclusivity.',
      },
      3: {
        trapName: 'Non-Sequitur',
        whyTempting: 'Confuses human fear with machine emotion.',
        refutation: 'Human dread says nothing about machine phenomenology.',
      },
    },
  },
  {
    id: 'afs-q066',
    number: 66,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s "Arguments from Various Disabilities"',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.5',
    stem: 'When critics list things machines allegedly can never do ("be kind, have a sense of humor, enjoy strawberries and cream, make mistakes, be the subject of its own thought"), what general flaw does Turing identify across the entire list?',
    options: [
      'They are mostly unsupported *inductions from limited 1950 storage/programming* (confusing current toy machines with future large-capacity ones), or else covertly appeal back to consciousness ("enjoying" strawberries)',
      'Machines actually hate strawberries due to acidic interference with vacuum tubes',
      'Making mistakes is physically impossible for any electronic circuit',
      'Every item on the list was already solved by Alan Turing\'s 1948 chess routine',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing notes that no serious argument supports these blanket impossibilities beyond noticing 1950 machines were small and single-purpose; meanwhile "making mistakes" splits into *errors of functioning* (hardware bugs) vs. *errors of conclusion* (false heuristics—easy for machines!), and "enjoying strawberries" collapses back into the Consciousness Objection.',
    teachingTakeaway:
      'Watch out for the "Current-Prototype Induction": assuming what today\'s small model can\'t do is impossible in principle.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Fruit Nonsense',
        whyTempting: 'Comical.',
        refutation: 'Strawberries and cream illustrate bodily sensory pleasure (consciousness), not fruit acid.',
      },
      2: {
        trapName: 'Infallibility Fallacy',
        whyTempting: 'People assume computers never make errors.',
        refutation: 'Turing explicitly notes machines make *errors of conclusion* whenever programmed with heuristic/learning rules.',
      },
      3: {
        trapName: 'Historical Exaggeration',
        whyTempting: 'Turing did write Turochamp chess in 1948.',
        refutation: 'Turochamp didn\'t solve humor, kindness, or self-reflection.',
      },
    },
  },
  {
    id: 'afs-q067',
    number: 67,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s ESP (Extrasensory Perception) Objection',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.9',
    stem: 'How surprisingly did Turing treat the ninth objection ("Argument from Extrasensory Perception") in his 1950 paper?',
    options: [
      'He took statistical ESP evidence seriously enough to propose placing human witnesses in a "telepathy-proof room" if telepathy occurred, so human telepathic leakage wouldn\'t unfairly skew the Imitation Game',
      'He laughed it off as medieval superstition unworthy of experimental precautions',
      'He claimed digital computers rely on telepathy to communicate between memory registers',
      'He cited ESP as proof that Dualism is scientifically true',
    ],
    correctIndex: 0,
    correctExplanation:
      'Reflecting mid-century Rhine parapsychology debates, Turing wrote that statistical evidence for telepathy seemed strong and pragmatically suggested shielding the Imitation Game in a "telepathy-proof room" so an interrogator couldn\'t cheat telepathically against the machine.',
    teachingTakeaway:
      'Even on ESP, Turing stayed relentlessly empirical and protocol-minded.',
    distractorAnalysis: {
      1: {
        trapName: 'Modern Skeptic Retrojection',
        whyTempting: 'Most 2026 scientists dismiss ESP outright.',
        refutation: 'Historically, Turing explicitly said the statistical case for ESP appeared overwhelming in 1950.',
      },
      2: {
        trapName: 'Sci-Fi Architecture',
        whyTempting: 'Weirdly plausible fantasy.',
        refutation: 'Turing treated ESP as a potential *human* confounder to shield against, not computer hardware.',
      },
      3: {
        trapName: 'Dualist Misreading',
        whyTempting: 'ESP often pairs with dualism.',
        refutation: 'Turing remained focused strictly on keeping the Imitation Game experimentally fair.',
      },
    },
  },
  {
    id: 'afs-q068',
    number: 68,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Turing on "Errors of Functioning" vs. "Errors of Conclusion"',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.5',
    stem: 'When critics claim "Machines never make mistakes" (citing it as a disability proving machines lack human thought), what crucial distinction does Turing draw?',
    options: [
      'Between *errors of functioning* (broken hardware/mechanical faults) and *errors of conclusion* (false beliefs or invalid inferences arising from heuristic reasoning or imperfect training)',
      'Between syntax errors in Python and runtime segmentation faults',
      'Between deductive axioms and inductive probability',
      'Between human memory lapses and intentional lying',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing explains that while idealized abstract machines avoid *errors of functioning*, any machine playing the Imitation Game—especially heuristic or learning machines—routinely makes *errors of conclusion* (like humans miscalculating or believing falsehoods).',
    teachingTakeaway:
      'Modern LLM "hallucinations" are classic Turing *errors of conclusion* without hardware glitches.',
    distractorAnalysis: {
      1: {
        trapName: 'Modern Software Bug Jargon',
        whyTempting: 'Sounds like programming terminology.',
        refutation: 'Turing\'s exact distinction in Section 6.5 is *errors of functioning* vs. *errors of conclusion*.',
      },
      2: {
        trapName: 'Logic Categorization Distractor',
        whyTempting: 'Real philosophy terms.',
        refutation: 'Doesn\'t match Turing\'s machine-mistake distinction.',
      },
      3: {
        trapName: 'Intentionality Confusion',
        whyTempting: 'Connects mistakes to lying.',
        refutation: 'Turing also notes machines can intentionally pretend to make mistakes in arithmetic to fool an interrogator!',
      },
    },
  },
  {
    id: 'afs-q069',
    number: 69,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Why Turing\'s Machine Pretends to Be Bad at Arithmetic',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 1–2',
    stem: 'In Turing\'s own sample Imitation Game dialogue ("Add 34957 to 70764"), why does the ideal machine wait ~30 seconds and give a *wrong* answer ("105621")?',
    options: [
      'To imitate typical human slowness and fallibility at mental arithmetic, showing why raw Turing-test passing rewards *human-like mimicry* rather than superhuman raw calculation',
      'Because 1950 vacuum tubes regularly dropped carry digits on 5-digit addition',
      'Because Turing himself miscalculated 34957 + 70764 when writing the manuscript',
      'Because Gödel\'s Theorem forbids computers from adding numbers above 100,000',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing deliberately scripts the witness pausing 30 seconds and giving 105621 (instead of 105721) to illustrate that winning the Imitation Game requires masking superhuman speed and accuracy—a feature critics later saw as a flaw of anthropocentric testing!',
    teachingTakeaway:
      'Testing "human likeness" rewards strategic sandbagging—highlighting why later theorists (Chollet) dropped human mimicry for pure capability tests.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Failure Myth',
        whyTempting: 'Early computers did have tube failures.',
        refutation: 'Turing explicitly notes the strategic pause and error as *deliberate human imitation*.',
      },
      2: {
        trapName: 'Authorial Typo Legend',
        whyTempting: 'A persistent urban myth!',
        refutation: 'Turing\'s deliberate wrong answer was intentional comedic illustration of imitating human arithmetic quirks.',
      },
      3: {
        trapName: 'Gödel Scope Misuse',
        whyTempting: 'Absurd limit.',
        refutation: 'Basic addition is completely decidable.',
      },
    },
  },
  {
    id: 'afs-q070',
    number: 70,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s "Logical Behaviorism" Misinterpretation',
    sourceAnchor: 'Ned Block (1981); Jack Copeland (2000)',
    stem: 'Why do contemporary Turing scholars (e.g., Jack Copeland, Gualtiero Piccinini) warn against calling Alan Turing a "crude logical behaviorist"?',
    options: [
      'Because Turing explicitly denied offering a linguistic definition of "thinking" and treated the Imitation Game as a *practical sufficient operational criterion*, granting that non-humanlike systems could think differently',
      'Because Turing actually believed dualist Cartesian souls reside inside mercury delay lines',
      'Because Turing wrote an entire book endorsing Ned Block\'s Blockhead counterexample in 1952',
      'Because Turing refused to allow any behavioral evidence in science',
    ],
    correctIndex: 0,
    correctExplanation:
      'Logical behaviorism asserts mental terms *mean* nothing beyond behavioral dispositions; Turing explicitly sidesteps defining "think," treats his test as a pragmatic operational sufficient criterion, and explores internal learning architectures in Section 7.',
    teachingTakeaway:
      'Operational sufficient test ≠ philosophical reduction of mental life to outward behavior.',
    distractorAnalysis: {
      1: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'Completely unhistorical.',
        refutation: 'Turing was a thorough physicalist/mechanist about computation.',
      },
      2: {
        trapName: 'Chronology Violation',
        whyTempting: 'Tests timeline.',
        refutation: 'Turing died in 1954; Ned Block published Blockhead in 1981.',
      },
      3: {
        trapName: 'Anti-Empirical Absurdity',
        whyTempting: 'Opposite extreme.',
        refutation: 'Turing championed empirical behavioral testing—just without claiming it exhausts the *meaning* of mind.',
      },
    },
  },
  {
    id: 'afs-q071',
    number: 71,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Blockhead\'s Internal Mechanism ("Aunt Bertha")',
    sourceAnchor: 'Ned Block, "Psychologism and Behaviorism", Philosophical Review 90 (1981)',
    stem: 'In Ned Block\'s 1981 thought experiment, how is the "Aunt Bertha" / Blockhead machine constructed to match a real human\'s conversational responses across a finite Turing Test?',
    options: [
      'Programmers compile an enormous finite branching tree pairing every typographically legal sequence of prompts up to length N with a sensible prewritten reply authored by humans',
      'The machine learns language from scratch via unsupervised gradient descent on YouTube videos',
      'The machine asks an invisible human twin hidden inside the cabinet to type answers live',
      'The machine translates every English question into formal Peano arithmetic and proves it via Gödel numbering',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because any finite-duration teletype session has finitely many possible strings, Block imagines programmers storing a precomputed branching conversation tree—meaning the machine needs only a simple pointer-lookup step at runtime.',
    teachingTakeaway:
      'All intelligence in Blockhead was front-loaded by the tree authors; runtime execution is blind pointer lookup.',
    distractorAnalysis: {
      1: {
        trapName: 'Modern Deep Learning Mix-up',
        whyTempting: 'Today\'s models do self-supervised training.',
        refutation: 'Blockhead is specifically an *unlearned, fixed lookup tree*—not a neural learner.',
      },
      2: {
        trapName: 'Mechanical Turk Trick',
        whyTempting: 'Echoes Kempelen\'s chess automaton.',
        refutation: 'Blockhead contains no hidden live human—only stored text branches.',
      },
      3: {
        trapName: 'Logic-Proof Fabrication',
        whyTempting: 'Mixes Block with Penrose.',
        refutation: 'Blockhead performs zero deductive theorem proving.',
      },
    },
  },
  {
    id: 'afs-q072',
    number: 72,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Psychologism Defined by Block',
    sourceAnchor: 'Ned Block, Philosophical Review 90 (1981)',
    stem: 'What positive thesis does Ned Block defend under the label "Psychologism" in contrast to Turing-style behaviorism?',
    options: [
      'Whether a system possesses intelligence depends on the *internal causal-information-processing mechanisms* producing its behavior, not solely on its external input-output dispositions',
      'Every true mathematical theorem reduces to subjective human psychological feelings (Frege\'s target)',
      'Only licensed clinical psychologists are qualified to judge the Imitation Game',
      'Internal processes are unobservable and therefore scientifically meaningless',
    ],
    correctIndex: 0,
    correctExplanation:
      'In philosophy of mind/AI (distinct from 19th-century logic-psychologism!), Block uses *psychologism* to mean that intelligence is individuated by *internal psychological/computational processes*, not outward behavior alone.',
    teachingTakeaway:
      'Watch the terminology shift: in logic, "psychologism" is an error; in Block (1981), "psychologism" is the right anti-behaviorist thesis!',
    distractorAnalysis: {
      1: {
        trapName: 'Fregean Homonym Trap',
        whyTempting: 'Frege and Husserl famously attacked *logical* psychologism.',
        refutation: 'Block explicitly redefines "psychologism" in 1981 as the causal-internalism thesis against AI behaviorism.',
      },
      2: {
        trapName: 'Credential Joke',
        whyTempting: 'Wordplay on "psychologist".',
        refutation: 'Irrelevant to judge credentials.',
      },
      3: {
        trapName: 'Logical Positivism Reversal',
        whyTempting: 'Describes Skinnerian behaviorism, Block\'s *target*!',
        refutation: 'Block defends internal cognitive reality *against* Skinnerian anti-mentalism.',
      },
    },
  },
  {
    id: 'afs-q073',
    number: 73,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Dennett\'s Response to Blockhead',
    sourceAnchor: 'Daniel Dennett, Consciousness Explained (1991) & Brainchildren (1998)',
    stem: 'How does Daniel Dennett attempt to defend a refined Turing Test against Ned Block\'s Blockhead lookup-tree counterexample?',
    options: [
      'Arguing that an astronomical lookup tree is physically impossible to construct or run within cosmic spacetime bounds, so *in practice* any physically realizable Turing-test winner must possess genuine compressed cognitive architecture',
      'Accepting that a pure lookup tree is genuinely conscious and emotionally sensitive',
      'Claiming Blockhead fails because computers cannot store strings longer than 140 characters',
      'Proposing that only humans be allowed to act as witnesses in the Turing Test',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dennett invokes *real-world physical feasibility*: the combinatorial explosion of sensible conversations means no physical Blockhead can exist in our universe—therefore an unrestricted Turing Test remains practically diagnostic against real-world systems. (Critics note LLMs partially reopen this via lossy parametric compression!)',
    teachingTakeaway:
      'Block\'s *modal/conceptual* point ("behavior ≠ intelligence") vs. Dennett\'s *practical/cosmic* point ("you can\'t fake open-ended chat without real structure").',
    distractorAnalysis: {
      1: {
        trapName: 'Extreme Bullet-Biting Myth',
        whyTempting: 'Dennett sometimes bites tough functionalist bullets.',
        refutation: 'Dennett rejects Blockhead as *unintelligent* precisely because it isn\'t genuinely reactive/intentional—he just denies it can physically exist!',
      },
      2: {
        trapName: 'Arbitrary Character Limit',
        whyTempting: 'Twitter-style joke.',
        refutation: 'Irrelevant to Block\'s argument.',
      },
      3: {
        trapName: 'Defeating the Test Purpose',
        whyTempting: 'Nonsensical fix.',
        refutation: 'Excluding computers destroys the Turing Test.',
      },
    },
  },
  {
    id: 'afs-q074',
    number: 74,
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    topic: 'Blockhead Meets Modern LLMs',
    sourceAnchor: 'Block (1981) applied to 2023–2026 LLM Memorization Debates',
    stem: 'Why have 2024–2026 AI philosophers revisited Ned Block\'s Blockhead in light of trillion-token pretraining and data contamination?',
    options: [
      'Although a literal uncompressed lookup tree is impossible, internet-scale training plus massive parameter counts create a *compressed statistical approximation* that memorizes vast question-answer manifolds—reviving Block\'s warning that high test scores underdetermine internal reasoning',
      'Because modern LLMs literally store an uncompressed exact lookup table of every possible 10,000-word English essay',
      'Because LLMs proved Ned Block wrong by achieving 100% accuracy on ARC-AGI-2 with zero training data',
      'Because Blockhead only applies to vacuum-tube computers built before 1990',
    ],
    correctIndex: 0,
    correctExplanation:
      'Modern LLMs don\'t store an uncompressed full conversation tree, yet empirical studies of benchmark memorization and shortcut learning demonstrate a real-world *quasi-Blockhead* regime where massive memorization mimics reasoning until counterfactual perturbations expose shallow lookup.',
    teachingTakeaway:
      'Parametric memorization in frontier LLMs turns Block\'s philosophical thought experiment into an urgent empirical evaluation problem.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Combinatorial Error',
        whyTempting: 'Overstates LLM capacity.',
        refutation: 'Even 10^12 parameters cannot store an uncompressed exponential conversation tree; LLMs use *compressed statistical generalization + memorization*.',
      },
      2: {
        trapName: 'Zero-Data Fantasy',
        whyTempting: 'Contradicts reality.',
        refutation: 'LLMs require massive pretraining and still struggle on ARC-AGI-2.',
      },
      3: {
        trapName: 'Hardware Era Fallacy',
        whyTempting: 'Dismisses classic philosophy prematurely.',
        refutation: 'Blockhead is hardware-agnostic; it applies to any I/O mimicry system.',
      },
    },
  },
  {
    id: 'afs-q075',
    number: 75,
    tier: 'Basic',
    subfield: 'turing-test-intelligence',
    topic: 'Original 1972 Winograd Sentence',
    sourceAnchor: 'Terry Winograd (1972); Hector Levesque (2011/2012)',
    stem: 'In Terry Winograd\'s original 1972 example—"The city councilmen refused the demonstrators a permit because they [feared / advocated] violence"—what resolves whether "they" refers to the councilmen or the demonstrators?',
    options: [
      'Commonsense social/causal reasoning about typical motivations of officials denying permits ("feared") versus protesters provoking authorities ("advocated"), not pure syntax',
      'Strict Latin grammatical gender agreement rules built into English pronouns',
      'Counting the number of syllables in "councilmen" versus "demonstrators"',
      'Applying Searle\'s Chinese Room rulebook for Mandarin strokes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both versions are syntactically identical; only real-world social knowledge about why authorities deny permits (fearing violence) vs. why demonstrators might be refused (advocating violence) disambiguates "they."',
    teachingTakeaway:
      'Syntax stays frozen while real-world causal plausibility flips the pronoun referent.',
    distractorAnalysis: {
      1: {
        trapName: 'Morphology Distractor',
        whyTempting: 'In some languages gender resolves pronouns.',
        refutation: 'English plural "they" is neutral across both plural nouns here.',
      },
      2: {
        trapName: 'Surface Prosody Distractor',
        whyTempting: 'Syllable count is purely syntactic/phonological.',
        refutation: 'Syllables play zero role in semantic coreference.',
      },
      3: {
        trapName: 'Wrong Subfield Mashup',
        whyTempting: 'Uses Chinese Room.',
        refutation: 'Winograd\'s sentence is pure English commonsense pragmatics.',
      },
    },
  },
  {
    id: 'afs-q076',
    number: 76,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Google-Proof Criterion in WSC',
    sourceAnchor: 'Hector Levesque, Ernest Davis & Leora Morgenstern, KR (2012)',
    stem: 'What did Levesque, Davis, and Morgenstern mean by designing Winograd Schemas to be "Google-proof"?',
    options: [
      'Simple statistical word co-occurrence frequencies or selectional restrictions ("what nouns usually appear near X") cannot determine the answer without reasoning about the full situational relation',
      'Blocking Google web bots using robots.txt headers on the benchmark website',
      'Encrypting every sentence with RSA-2048 keys before feeding it to an AI',
      'Excluding all sentences that contain nouns invented after 1998',
    ],
    correctIndex: 0,
    correctExplanation:
      '"Google-proof" meant that looking up simple statistical collocations (like "trophies are big" vs. "suitcases are big") fails because both nouns co-occur with the special word across the web—requiring situational causal reasoning instead.',
    teachingTakeaway:
      '"Google-proof" aimed to block cheap statistical association tricks—until dataset bias and massive context windows found subtler shortcuts.',
    distractorAnalysis: {
      1: {
        trapName: 'Web-Scraping Literalism',
        whyTempting: 'Sounds like modern anti-contamination practice!',
        refutation: 'In 2012, "Google-proof" specifically meant *unsolvable by web n-gram co-occurrence statistics*, though anti-crawling later became relevant too.',
      },
      2: {
        trapName: 'Crypto Distractor',
        whyTempting: 'Tech buzzword.',
        refutation: 'Encrypted text cannot be parsed by either humans or NLP systems.',
      },
      3: {
        trapName: 'Cutoff Date Confusion',
        whyTempting: 'Google launched in 1998.',
        refutation: 'Pure coincidence; irrelevant to Winograd design.',
      },
    },
  },
  {
    id: 'afs-q077',
    number: 77,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Clever Hans Effect in AI Benchmarks',
    sourceAnchor: 'Robert Geirhos et al., Nature Machine Intelligence 2 (2020)',
    stem: 'Why do Geirhos et al. (2020) compare deep neural networks achieving high benchmark accuracy via "shortcut learning" to the 1907 horse "Clever Hans"?',
    options: [
      'Both achieve startlingly high apparent competence by detecting subtle unintended cues in the testing environment (trainer posture / dataset artifacts) rather than grasping the underlying rule (arithmetic / causal reasoning)',
      'Because early deep neural networks were literally tested on equestrian jump heights',
      'Because Clever Hans passed a written Winograd Schema test in Berlin',
      'Because shortcut learning proves neural networks feel genuine performance anxiety',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as Clever Hans tapped the right hoof count by reading his questioner\'s micro-expressions—failing immediately once blinders blocked them—deep networks exploit spurious benchmark cues (e.g., background textures or NLI negation biases) and fail under distribution shift.',
    teachingTakeaway:
      'Clever Hans = high i.i.d. accuracy driven by non-causal task artifacts.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Horse Joke',
        whyTempting: 'Obviously silly.',
        refutation: 'Clever Hans is a famous methodological cautionary tale in psychology and ML.',
      },
      2: {
        trapName: 'Anachronism',
        whyTempting: 'Blends 1907 with 2012.',
        refutation: 'Clever Hans was tested on arithmetic tapping in 1904–1907.',
      },
      3: {
        trapName: 'Anthropomorphism Error',
        whyTempting: 'Misreads animal psychology.',
        refutation: 'Shortcut learning is an optimization/statistical phenomenon, not emotional anxiety.',
      },
    },
  },
  {
    id: 'afs-q078',
    number: 78,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Eugene Goostman & Pre-LLM Turing Hype',
    sourceAnchor: 'Historical Turing Test Debates (2014); Celeste Biever, Nature (2023)',
    stem: 'Why did the 2014 announcement that the chatbot "Eugene Goostman" (posing as a 13-year-old Ukrainian boy speaking English as a second language) "passed the Turing Test" draw widespread philosophical criticism?',
    options: [
      'Its persona deliberately used non-native grammar and teenage evasiveness as defensive camouflage to excuse incoherence, exploiting judge leniency rather than demonstrating general intelligence',
      'Because Eugene Goostman actually used a secret human typist inside the server rack',
      'Because Turing explicitly banned teenagers from participating in the Imitation Game',
      'Because 33% success exceeded Turing\'s 100% strict requirement',
    ],
    correctIndex: 0,
    correctExplanation:
      'Eugene Goostman convinced 33% of judges in a 5-minute test by hiding scripted template gaps behind the persona of a quirky, sarcastic 13-year-old non-native speaker—showing how easily conversational evasion games the Turing protocol.',
    teachingTakeaway:
      'Using persona flaws as camouflage foreshadowed 2025 LLM persona prompting (typos/slang) at far greater sophistication.',
    distractorAnalysis: {
      1: {
        trapName: 'Fraud Conspiracy',
        whyTempting: 'Sounds scandalous.',
        refutation: 'Eugene was genuinely an automated rule/script chatbot, just heavily reliant on evasion tricks.',
      },
      2: {
        trapName: 'Made-up Rule',
        whyTempting: 'Plausible-sounding test restriction.',
        refutation: 'Turing specified an "average interrogator," never banning teenage personas—the critique was *construct validity*.',
      },
      3: {
        trapName: 'Threshold Reversal',
        whyTempting: 'Remember Turing predicted ~30%!',
        refutation: 'Actually 33% *did* clear Turing\'s 30% year-2000 prediction, which is precisely why critics exposed the test\'s vulnerability to persona evasion!',
      },
    },
  },
  {
    id: 'afs-q079',
    number: 79,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'ELIZA Effect in Conversational AI',
    sourceAnchor: 'Joseph Weizenbaum (1966); Jones & Bergen (2025)',
    stem: 'What is the "ELIZA effect," first observed by Joseph Weizenbaum in 1966, and how does it help explain the 2023–2026 Turing Test collapse?',
    options: [
      'The powerful human cognitive tendency to unconsciously project deep empathy, understanding, and inner life onto simple linguistic pattern-matchers—making human judges overly gullible in open chat tests',
      'The tendency of transformers to forget earlier conversation tokens after 4,096 words',
      'A physical voltage drop observed in early mainframe computers running Rogerian therapy scripts',
      'The phenomenon where chatbots spontaneously acquire self-awareness after 100 conversations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Weizenbaum watched users (even his own secretary) confide deeply in ELIZA—a 200-line keyword-reflection script—showing humans actively fill in missing meaning. In Jones & Bergen (2025), human judges similarly projected humanity onto casual LLM persona cues.',
    teachingTakeaway:
      'Human attribution bias does half the work in conversational Turing tests.',
    distractorAnalysis: {
      1: {
        trapName: 'Context-Window Confabulation',
        whyTempting: 'Real LLM phenomenon.',
        refutation: 'Context forgetting has nothing to do with Weizenbaum\'s 1966 ELIZA effect.',
      },
      2: {
        trapName: 'Hardware Nonsense',
        whyTempting: 'Technical filler.',
        refutation: 'ELIZA effect is psychological/pragmatic, not electrical.',
      },
      3: {
        trapName: 'Emergence Myth',
        whyTempting: 'Sci-fi trope.',
        refutation: 'ELIZA had zero self-awareness; the illusion lives in the *human* observer.',
      },
    },
  },
  {
    id: 'afs-q080',
    number: 80,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Jones & Bergen (2025) Prompt Effect',
    sourceAnchor: 'Cameron Jones & Benjamin Bergen, "Large Language Models Pass the Turing Test" (2025)',
    stem: 'In Jones & Bergen\'s (2025) randomized three-party Turing evaluations, what dramatically raised GPT-4.5\'s human-identification rate from ~36% (no persona) to ~73%?',
    options: [
      'Instructing the model with a specific casual human persona (e.g., adopting youth slang, mild typos, brevity, and conversational hesitations instead of robotic encyclopedic politeness)',
      'Feeding the model 100 gigabytes of raw EEG brain waves during inference',
      'Running the test exclusively with 5-year-old human interrogators',
      'Restricting the conversation strictly to solving calculus integrals',
    ],
    correctIndex: 0,
    correctExplanation:
      'Without a persona prompt, GPT-4.5\'s overly helpful, formal "AI-assistant" style gave it away (~36% human-judged); once prompted with an informal human persona, judges chose GPT-4.5 as the human 73% of the time—*more* often than actual humans!',
    teachingTakeaway:
      'Standard RLHF "helpful assistant" politeness, not lack of capability, was the main giveaway—showing how stylistic surface cues dominate 5-minute Turing chats.',
    distractorAnalysis: {
      1: {
        trapName: 'Brain-Wave Sci-Fi',
        whyTempting: 'Sounds high-tech.',
        refutation: 'It was a pure text-prompt manipulation.',
      },
      2: {
        trapName: 'Judge Age Distortion',
        whyTempting: 'Tries to explain away the 73% result.',
        refutation: 'Judges were adult online participants / university cohorts in controlled randomized trials.',
      },
      3: {
        trapName: 'Math-Only Restriction',
        whyTempting: 'Would actually *expose* LLMs vs. slow humans!',
        refutation: 'Open-ended casual conversation—not speed math—drove the persona pass rate.',
      },
    },
  },
  {
    id: 'afs-q081',
    number: 81,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Chollet\'s Algorithmic Information Formalization',
    sourceAnchor: 'François Chollet, "On the Measure of Intelligence" (2019), Section 2',
    stem: 'In Chollet\'s formal framework, why does he use Algorithmic Information Theory (Kolmogorov complexity / program length) rather than raw accuracy alone to formalize intelligence?',
    options: [
      'To measure how compactly and efficiently an agent acquires a skill-program for an unfamiliar task *relative to* the algorithmic information already supplied in its priors and training experience',
      'Because Kolmogorov complexity is trivial to compute exactly for every neural network in polynomial time',
      'To prove that shorter Python files are always morally superior to long C++ files',
      'Because Shannon entropy cannot apply to discrete text tokens',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chollet formalizes intelligence by comparing the algorithmic information complexity of solving novel tasks (Generalization Difficulty) against the priors (P) and experience (E) consumed during skill acquisition—formalizing sample-efficient abstraction.',
    teachingTakeaway:
      'Intelligence = converting minimal priors + minimal experience into compact, generalizable skill programs.',
    distractorAnalysis: {
      1: {
        trapName: 'Computability Error',
        whyTempting: 'Wait—Kolmogorov complexity is famously *uncomputable*!',
        refutation: 'Chollet explicitly notes exact Kolmogorov complexity is uncomputable, using it as a *theoretical ideal* approximated via ARC-AGI.',
      },
      2: {
        trapName: 'Normative Joke',
        whyTempting: 'Silly.',
        refutation: 'Algorithmic information theory is formal, not moral.',
      },
      3: {
        trapName: 'Information Theory Confusion',
        whyTempting: 'Mixes Shannon with Kolmogorov.',
        refutation: 'Shannon applies to ensembles/distributions cleanly; Chollet wants *individual task-program complexity*.',
      },
    },
  },
  {
    id: 'afs-q082',
    number: 82,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Spelke\'s Core Knowledge in ARC-AGI',
    sourceAnchor: 'François Chollet (2019), Section 3; Elizabeth Spelke',
    stem: 'Which four categories of developmental "Core Knowledge" (adapted from Elizabeth Spelke) does Chollet assume as fixed human-fair priors in ARC-AGI?',
    options: [
      'Objectness (cohesion/persistence), Goal-directedness/agency, Elementary numbers & counting, and Basic geometry/topology (symmetry, containment, lines)',
      'Organic chemistry, Roman law, JavaScript syntax, and macroeconomic inflation',
      'Thermodynamic entropy, quantum spin, Sanskrit grammar, and stock arbitrage',
      'Zero priors of any kind—pure random white-noise pixels',
    ],
    correctIndex: 0,
    correctExplanation:
      'ARC-AGI explicitly avoids cultural trivia (no words, no chemistry, no programming lore), relying strictly on innate human Core Knowledge priors: objects, basic topology/geometry, counting, and simple agentive/goal interactions.',
    teachingTakeaway:
      'Because a 6-year-old human possesses Core Knowledge priors without reading the internet, ARC isolates pure fluid abstraction fairly.',
    distractorAnalysis: {
      1: {
        trapName: 'Encyclopedic Culture Trap',
        whyTempting: 'Standard LLM benchmarks like MMLU test these!',
        refutation: 'Chollet deliberately strips cultural/academic facts out of ARC-AGI.',
      },
      2: {
        trapName: 'Specialized Science Distractor',
        whyTempting: 'Sounds advanced.',
        refutation: 'Specialized STEM priors fail the universal human-baseline rule.',
      },
      3: {
        trapName: 'Blank Slate Myth',
        whyTempting: 'Assumes fair testing means zero priors.',
        refutation: 'No Free Lunch proves zero-prior learning is impossible; Chollet fixes *Core Knowledge* priors.',
      },
    },
  },
  {
    id: 'afs-q083',
    number: 83,
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    topic: 'No Free Lunch & Chollet\'s Fixed-Prior Reply',
    sourceAnchor: 'Wolpert & Macready (1997); François Chollet (2019)',
    stem: 'How does Chollet reconcile his critique of over-prioritized narrow AI with the Wolpert–Macready "No Free Lunch" theorems (which prove no learner outperforms random guessing across *all mathematically possible* distributions)?',
    options: [
      'By dropping universal-across-all-math intelligence in favor of *anthropocentric/physical-world intelligence* scoped to environments sharing human Core Knowledge priors—where generalization efficiency is well-defined',
      'By claiming the No Free Lunch theorem was mathematically disproved in 2015',
      'By proving that random guessing actually solves ARC-AGI with 99% accuracy',
      'By concluding that intelligence does not exist anywhere in the universe',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chollet explicitly invokes No Free Lunch to explain why "general intelligence" cannot mean prior-free universality over arbitrary random noise—instead, intelligence must be defined relative to a *target scope of tasks* grounded in our shared physical/Core-Knowledge universe.',
    teachingTakeaway:
      'No Free Lunch forces intelligence metrics to specify a *task scope + fixed baseline priors*—never "universal blank-slate learning."',
    distractorAnalysis: {
      1: {
        trapName: 'Theorem Denial Error',
        whyTempting: 'Wrongly denies a proven math theorem.',
        refutation: 'Wolpert & Macready\'s theorem stands; Chollet works *within* its constraint.',
      },
      2: {
        trapName: 'Randomness Absurdity',
        whyTempting: 'Obviously false.',
        refutation: 'Random guessing achieves near-0% on 30×30 exact grid ARC outputs.',
      },
      3: {
        trapName: 'Nihilistic Non-Sequitur',
        whyTempting: 'Extreme overreaction to NFL.',
        refutation: 'Structured physical worlds aren\'t uniform noise, so real generalization exists within world-relevant priors.',
      },
    },
  },
  {
    id: 'afs-q084',
    number: 84,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Moravec\'s Paradox & the Total Turing Test',
    sourceAnchor: 'Hans Moravec (1988); Stevan Harnad (1989); 2024–2026 VLA Robotics',
    stem: 'How does "Moravec\'s Paradox" manifest in the 2023–2026 gap between standard Turing Test passing and Harnad\'s Total Turing Test (T3)?',
    options: [
      'High-level abstract verbal tasks (poetry, coding, bar exams) proved comparatively easy for LLMs, whereas effortless human sensorimotor feats (tying shoelaces, folding laundry, gentle egg-grasping) remain brutally hard in T3 robotics',
      'Robots run marathons faster than cheetahs yet cannot add 2 + 2',
      'Every time a neural network doubles in parameters, its visual acuity drops by half',
      'Only disembodied text models can manipulate physical silverware',
    ],
    correctIndex: 0,
    correctExplanation:
      'Hans Moravec observed in 1988 that billion-year-old sensorimotor perception/action skills require far deeper evolutionary compute than recently evolved conscious reasoning—precisely why LLMs collapse the verbal Turing Test (T2) long before conquering physical T3!',
    teachingTakeaway:
      'T2 (words) collapsed before T3 (hands and eyes)—vindicating Moravec\'s Paradox 35 years later.',
    distractorAnalysis: {
      1: {
        trapName: 'Paradox Reversal',
        whyTempting: 'Swaps easy and hard backwards.',
        refutation: 'Arithmetic (2+2) is trivial for computers; agile everyday physical locomotion/manipulation is hard.',
      },
      2: {
        trapName: 'Scaling Inversion Myth',
        whyTempting: 'Fake scaling law.',
        refutation: 'Larger models generally improve multimodal perception, not worsen it.',
      },
      3: {
        trapName: 'Category Impossibility',
        whyTempting: 'Disembodied models have no hands.',
        refutation: 'Pure text models cannot manipulate physical objects at all.',
      },
    },
  },
  {
    id: 'afs-q085',
    number: 85,
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    topic: 'Penrose\'s 1994 Revised Gödelian Argument',
    sourceAnchor: 'Roger Penrose, Shadows of the Mind (1994); David Chalmers (1995)',
    stem: 'In *Shadows of the Mind* (1994), how did Roger Penrose try to fortify his Gödelian argument against critics who noted individual humans make mistakes and may be inconsistent?',
    options: [
      'Shifting from individual fallible reasoning to the *idealized, unassailable mathematical consensus* of human provers (and halting-problem variants), claiming our *soundness* guarantees we cannot correspond to an unknowably unsound algorithm',
      'Conceding computers beat humans in arithmetic while claiming only humans understand prime numbers',
      'Dropping Gödel entirely and relying solely on Searle\'s Chinese Room',
      'Arguing that human brains contain literal copper Turing tapes inside the cerebellum',
    ],
    correctIndex: 0,
    correctExplanation:
      'Penrose (1994) introduced a 20-step halting/soundness argument framed around *idealized unassailable human mathematical insights* (A)—yet Chalmers (1995) showed the argument still secretly presupposes we *know* A is sound/consistent without circularity.',
    teachingTakeaway:
      'Even Penrose\'s heavily fortified 1994 soundness proof cannot escape the consistency-knowledge dilemma.',
    distractorAnalysis: {
      1: {
        trapName: 'Prime Number Fabrication',
        whyTempting: 'Sounds mathematical.',
        refutation: 'Computers factor and test primes effortlessly.',
      },
      2: {
        trapName: 'Author Confusion',
        whyTempting: 'Penrose actually *praises* Searle sometimes.',
        refutation: '*Shadows of the Mind* spends hundreds of pages on formal Gödelian/halting proofs, never dropping them.',
      },
      3: {
        trapName: 'Silly Anatomy',
        whyTempting: 'Comical.',
        refutation: 'Penrose proposes quantum gravitational *Orch-OR in microtubules*, not copper tapes.',
      },
    },
  },
  {
    id: 'afs-q086',
    number: 86,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Goodhart\'s Law in AI Benchmarking',
    sourceAnchor: 'Chollet (2019); Geirhos et al. (2020); Post-Turing Eval Science (2024–2026)',
    stem: 'How does Goodhart\'s Law ("When a measure becomes a target, it ceases to be a good measure") explain the recurring lifecycle of AI benchmarks from Turing to SuperGLUE?',
    options: [
      'Once labs optimize directly for a public proxy metric (5-minute human persuasion, WinoGrande accuracy, MMLU score), training pipelines absorb shortcuts, RLHF style hacks, and test leaks—breaking correlation with genuine capability',
      'Because computer scientists deliberately insert wrong answers into training sets to lower scores',
      'Because Goodhart\'s Law proves all numerical benchmarks are mathematically undefined',
      'Because GPUs lose floating-point precision whenever benchmark scores exceed 90%',
    ],
    correctIndex: 0,
    correctExplanation:
      'Goodhart\'s Law explains why static benchmarks degrade rapidly once targeted: gradient descent and data curation exploit every statistical artifact and contamination leak in the proxy, decoupling leaderboard score from underlying generalization.',
    teachingTakeaway:
      'Every public static benchmark has a short half-life once it becomes an optimization target.',
    distractorAnalysis: {
      1: {
        trapName: 'Sabotage Myth',
        whyTempting: 'Inverse of contamination.',
        refutation: 'Over-optimization and inadvertent leakage inflate scores; labs aren\'t sabotaging themselves.',
      },
      2: {
        trapName: 'Total Anti-Measurement',
        whyTempting: 'Overstates Goodhart.',
        refutation: 'Goodhart warns against optimizing *static proxies*, motivating held-out dynamic benchmarks (ARC-AGI private sets), not abandoning measurement.',
      },
      3: {
        trapName: 'Hardware Precision Joke',
        whyTempting: 'Fake tech excuse.',
        refutation: 'Floating-point precision doesn\'t drop at 90% accuracy.',
      },
    },
  },
  {
    id: 'afs-q087',
    number: 87,
    tier: 'Basic',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s Rejection of Dictionary Polling',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 1',
    stem: 'Why does Turing immediately dismiss trying to answer "Can machines think?" by defining "machine" and "think" according to ordinary everyday English usage?',
    options: [
      'Because settling a scientific/philosophical question by taking a Gallup-poll statistical survey of ordinary word usage is absurd',
      'Because Alan Turing didn\'t own an English dictionary in Manchester in 1950',
      'Because English lacked the word "machine" until 1955',
      'Because Turing believed only mathematical symbols—never English words—can express truths',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing famously mocks dictionary-polling: if the meaning of "machine" and "think" must be extracted from normal use, answers would come via a Gallup poll of common usage—which he calls "absurd," motivating his operational Imitation Game.',
    teachingTakeaway:
      'Turing explicitly rejects ordinary-language conceptual polling at the very start of his paper.',
    distractorAnalysis: {
      1: {
        trapName: 'Biographical Joke',
        whyTempting: 'Playful.',
        refutation: 'Clearly false.',
      },
      2: {
        trapName: 'Etymology Nonsense',
        whyTempting: 'False history.',
        refutation: '"Machine" has been in English since the 16th century.',
      },
      3: {
        trapName: 'Positivist Caricature',
        whyTempting: 'Sounds like extreme Vienna Circle.',
        refutation: 'Turing wrote richly in natural English throughout his paper.',
      },
    },
  },
  {
    id: 'afs-q088',
    number: 88,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s "Discrete-State" Clarification',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 5',
    stem: 'What does Turing mean in Section 5 when he clarifies that digital computers are "discrete-state machines"?',
    options: [
      'They move by sudden jumps or clicks from one sharply defined state to another, so in principle small continuous physical noise can be ignored—though in practice actual hardware can still approximate continuous systems arbitrarily well',
      'They must be kept secret and "discreet" inside locked government rooms',
      'They never use electricity and operate solely with mechanical gears',
      'They can only store one integer per day',
    ],
    correctIndex: 0,
    correctExplanation:
      'Discrete-state machines transition between distinct well-separated states (like switches or clock ticks) so intermediate continuous values aren\'t part of the abstract specification—idealized determinism with practical noise margins.',
    teachingTakeaway:
      'Discrete-state abstraction is what allows software universality across messy physical electronics.',
    distractorAnalysis: {
      1: {
        trapName: 'Discrete vs. Discreet Homophone',
        whyTempting: 'Classic spelling/wordplay trap.',
        refutation: 'Turing means *discrete* (separate/quantized states), not *discreet* (secretive).',
      },
      2: {
        trapName: 'Mechanical Restriction',
        whyTempting: 'Babbage was mechanical.',
        refutation: 'Turing specifically notes Manchester electronic computers use valves/electricity.',
      },
      3: {
        trapName: 'Throughput Absurdity',
        whyTempting: 'Silly.',
        refutation: 'Electronic digital machines perform thousands-to-trillions of transitions per second.',
      },
    },
  },
  {
    id: 'afs-q089',
    number: 89,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Adversarial Probing vs. Casual Turing Tests',
    sourceAnchor: 'Hector Levesque (2011); Celeste Biever, Nature (2023); Jones & Bergen (2025)',
    stem: 'Why did Hector Levesque (2011) argue that the traditional free-form Turing Test actually *invites* deception and superficial tricks compared to structured diagnostic benchmarks?',
    options: [
      'Because unrestricted chat rewards clever topic changes, humor, puns, and persona evasion that mask glaring gaps in basic commonsense causal reasoning',
      'Because human interrogators always ask only arithmetic questions',
      'Because computers are forbidden from using punctuation in the Turing Test',
      'Because chatbots cannot generate conversational greetings without GPUs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Levesque observed in "On Our Best Behaviour" that conversational fluency relies heavily on deflecting awkward questions, punning, and social fluff—motivating the non-evasive Winograd Schema Challenge.',
    teachingTakeaway:
      'Free chat allows *topic evasion*; minimal-pair tests pin models down to one causal judgment.',
    distractorAnalysis: {
      1: {
        trapName: 'Narrow Prompt Assumption',
        whyTempting: 'Forgets free-form means unrestricted.',
        refutation: 'Interrogators routinely talk casually rather than doing rigorous adversarial causal probes.',
      },
      2: {
        trapName: 'False Protocol Rule',
        whyTempting: 'Fake rule.',
        refutation: 'Normal punctuation is standard in teletype Turing tests.',
      },
      3: {
        trapName: 'GPU Anachronism',
        whyTempting: 'Tech buzzword.',
        refutation: 'ELIZA greeted users on 1966 CPUs.',
      },
    },
  },
  {
    id: 'afs-q090',
    number: 90,
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    topic: 'Sutton\'s Bitter Lesson vs. Chollet\'s Priors',
    sourceAnchor: 'Rich Sutton, "The Bitter Lesson" (2019) vs. François Chollet (2019)',
    stem: 'What philosophical tension separates Rich Sutton\'s "Bitter Lesson" (2019) from François Chollet\'s "On the Measure of Intelligence" (2019)?',
    options: [
      'Sutton argues general-purpose search and learning scaled by compute always beat human-engineered domain knowledge in the long run, whereas Chollet argues pure compute/data scaling without controlling for *priors and sample efficiency* hides brittle memorization and overlooks Core Knowledge abstractions',
      'Sutton rejects all computers and advocates biological breeding, whereas Chollet builds only rule-based Prolog engines',
      'Both agree that no AI should ever use search or learning',
      'Chollet claims scaling compute increases intelligence linearly forever without limit',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sutton champions scaling general methods (search + learning) over hand-crafted priors; Chollet warns that raw task mastery bought by scaling trillions of training tokens masks poor generalization efficiency—though ironically ARC-AGI winners often blend Chollet\'s program-synthesis framing *with* Sutton-style test-time search!',
    teachingTakeaway:
      'The 2024–2026 synthesis: *test-time search* (Sutton) over *programmatic Core Knowledge abstractions* (Chollet).',
    distractorAnalysis: {
      1: {
        trapName: 'Double Caricature',
        whyTempting: 'Exaggerates both thinkers into absurdities.',
        refutation: 'Sutton is a pioneer of computational RL; Chollet created Keras and works deeply with neural networks.',
      },
      2: {
        trapName: 'Anti-AI Reversal',
        whyTempting: 'Obviously false.',
        refutation: 'Both study how to build stronger general learning.',
      },
      3: {
        trapName: 'Position Swap',
        whyTempting: 'Sounds like a scaling-law slogan.',
        refutation: 'Unlimited pretraining-data scaling *without* sample-efficiency gains is precisely what Chollet critiques.',
      },
    },
  },
  {
    id: 'afs-q091',
    number: 91,
    tier: 'Basic',
    subfield: 'turing-test-intelligence',
    topic: 'Behaviorism vs. Psychologism Quick Test',
    sourceAnchor: 'Ned Block (1981)',
    stem: 'Suppose System X and System Y produce identical responses to every question in a 30-minute text chat, yet X runs a causal reasoning engine while Y indexes a prewritten lookup tree. Which verdict follows from Ned Block\'s Psychologism?',
    options: [
      'X can be genuinely intelligent while Y is not, proving identical bounded behavior does not guarantee equal intelligence',
      'Both X and Y must be equally intelligent because external outputs are identical',
      'Neither X nor Y can ever pass a 30-minute chat test',
      'Y is *more* intelligent than X because lookup trees use zero inference steps',
    ],
    correctIndex: 0,
    correctExplanation:
      'Psychologism holds that internal causal processes determine intelligence; matching external outputs via mindless indexing leaves Y unintelligent despite behavioral parity with X.',
    teachingTakeaway:
      'Two systems with equal finite external transcripts can differ completely in cognitive status.',
    distractorAnalysis: {
      1: {
        trapName: 'Strict Behaviorist Trap',
        whyTempting: 'The exact view Block refutes.',
        refutation: 'Blockhead is specifically built to falsify behavioral equivalence = cognitive equivalence.',
      },
      2: {
        trapName: 'Premise Rejection',
        whyTempting: 'Denies the scenario setup.',
        refutation: 'The scenario grants they passed identically.',
      },
      3: {
        trapName: 'Efficiency Inversion',
        whyTempting: 'Confuses speed/lookup with intelligence.',
        refutation: 'Zero inference steps means zero cognitive reasoning.',
      },
    },
  },
  {
    id: 'afs-q092',
    number: 92,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Turing on Machine Learning & Punishment/Reward',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 7',
    stem: 'Why does Turing explicitly recommend incorporating both *rewards and punishments* (plus an element of randomness) in his 1950 Child-Machine design?',
    options: [
      'Because without feedback signals shaping modifiable parameters—and random variation to avoid getting stuck in rigid loops—a child-machine cannot efficiently search and adapt from experience',
      'Because Turing believed computers experience literal moral guilt when punished',
      'Because British law in 1950 required corporal punishment for malfunctioning calculators',
      'Because randomness automatically solves Gödel\'s Incompleteness Theorem',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Section 7, Turing connects reinforcement feedback to evolutionary/educational search: reward/punishment channels modify internal rule priorities while controlled randomness supports exploration—anticipating reinforcement learning and stochastic optimization.',
    teachingTakeaway:
      'Turing 1950 Section 7 already sketched Reinforcement Learning + stochastic exploration.',
    distractorAnalysis: {
      1: {
        trapName: 'Sentience Attribution',
        whyTempting: 'Takes "punishment" emotionally.',
        refutation: 'Turing uses "pleasure/pain" strictly as computational reinforcement signals.',
      },
      2: {
        trapName: 'Absurd Legal Fiction',
        whyTempting: 'Pure humor.',
        refutation: 'Completely fabricated.',
      },
      3: {
        trapName: 'Mathematical Miracle',
        whyTempting: 'Randomness ≠ hypercomputation.',
        refutation: 'Probabilistic Turing machines compute the same decidable class as deterministic ones.',
      },
    },
  },
  {
    id: 'afs-q093',
    number: 93,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Imitation Game: Masculine vs. Machine Baseline Subtlety',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 1–2; Sterrett (2000)',
    stem: 'Philosophers like Susan Sterrett (2000) highlight a neglected subtlety comparing Turing\'s Section 1 game (man A imitating woman B) with Section 2 (machine taking A\'s place). What is it?',
    options: [
      'A man pretending to be a woman must *cross a genuine experiential/social gap* via deliberate counterfactual reasoning, providing a far subtler benchmark of flexible intelligence than merely impersonating a generic human',
      'Turing actually wanted to test only whether computers could tailor dresses',
      'Section 1 proves women are better mathematicians than men',
      'Turing forgot he wrote Section 1 by the time he drafted Section 2',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sterrett emphasizes that Turing\'s cross-gender baseline tests *role-playing across an unlived perspective* (a machine pretending to be a woman vs. a man pretending to be a woman), rather than simple "chat like any human"—though later literature compressed both into the "standard Turing Test."',
    teachingTakeaway:
      'Reading Section 1 carefully reveals Turing designed a calibrated *cross-perspective deception* benchmark.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Stereotype Caricature',
        whyTempting: 'Trivia distortion.',
        refutation: 'Turing used gender strictly as a familiar parlor-game asymmetry.',
      },
      2: {
        trapName: 'Unrelated Claim',
        whyTempting: 'Irrelevant.',
        refutation: 'Nowhere asserted in Section 1.',
      },
      3: {
        trapName: 'Authorial Amnesia Myth',
        whyTempting: 'Lazy dismissal.',
        refutation: 'Turing deliberately structured the Section 1 → Section 2 transition.',
      },
    },
  },
  {
    id: 'afs-q094',
    number: 94,
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    topic: 'Contamination vs. Genuine OOD Generalization',
    sourceAnchor: 'Chollet (2019); Modern LLM Evaluation Literature (2023–2026)',
    stem: 'Suppose an LLM scores 85% on a public reasoning benchmark released in 2021, yet drops to 18% when variable names, grid colors, and surface narratives are programmatically randomized in 2025. What does this gap diagnose?',
    options: [
      'Training-data contamination and brittle surface-pattern memorization rather than genuine abstract rule induction',
      'That the LLM has achieved human-level fluid intelligence but prefers 2021 color palettes',
      'That randomizing variable names breaks Church–Turing equivalence',
      'That the LLM understands semantics so deeply it protests synthetic benchmarks',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sharp performance collapse under meaning-preserving surface randomization (renaming variables/colors/entities) is the canonical signature of pretraining contamination and heuristic overfitting rather than systematic abstraction.',
    teachingTakeaway:
      'Meaning-preserving perturbation tests expose memorized benchmarks within seconds.',
    distractorAnalysis: {
      1: {
        trapName: 'Aesthetic Excuse',
        whyTempting: 'Humorous.',
        refutation: 'Real abstraction is invariant to superficial variable/color relabeling.',
      },
      2: {
        trapName: 'Computability Misuse',
        whyTempting: 'Technical-sounding nonsense.',
        refutation: 'Variable renaming preserves formal computation completely.',
      },
      3: {
        trapName: 'Anthropomorphic Spin',
        whyTempting: 'Absurd excuse for model failure.',
        refutation: 'Performance drop reflects statistical brittleness, not conscious protest.',
      },
    },
  },
  {
    id: 'afs-q095',
    number: 95,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s "Viva Voce" Literary Example',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.4',
    stem: 'To rebut the claim that a computer could only parrot canned poetry without real thought, Turing stages a short *viva voce* dialogue about Shakespeare\'s Sonnet 18 ("Shall I compare thee to a summer\'s day?"). What point does this dialogue illustrate?',
    options: [
      'Interactive cross-examination—asking follow-up questions about why "winter\'s day" wouldn\'t scan or work—tests flexible semantic reasoning far beyond static canned outputs',
      'Computers cannot read Shakespeare because iambic pentameter violates binary parity',
      'Only poets educated at Cambridge can act as Turing Test interrogators',
      'Sonnet 18 is actually a coded message about differential equations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing shows that a real interrogator isn\'t stuck reading a one-shot poem; by probing counterfactual alternatives ("Wouldn\'t \'a winter\'s day\' be better?"), the dialogue tests responsive comprehension of imagery, meter, and coherence.',
    teachingTakeaway:
      'Interactive counterfactual follow-ups are Turing\'s built-in defense against simple canned scripts—though still vulnerable to Blockhead and persona-tuned LLMs.',
    distractorAnalysis: {
      1: {
        trapName: 'Fake Meter Constraint',
        whyTempting: 'Technical jargon mashup.',
        refutation: 'Meter is easily modeled computationally.',
      },
      2: {
        trapName: 'Elitist Fiction',
        whyTempting: 'Turing was at Cambridge/Manchester.',
        refutation: 'Turing explicitly calls for an *average* interrogator.',
      },
      3: {
        trapName: 'Conspiracy Joke',
        whyTempting: 'Silly.',
        refutation: 'Standard Shakespeare sonnet.',
      },
    },
  },
  {
    id: 'afs-q096',
    number: 96,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Biever (2023) Post-Turing Evaluation Agenda',
    sourceAnchor: 'Celeste Biever, "ChatGPT broke the Turing test", Nature 619 (2023)',
    stem: 'In her 2023 *Nature* analysis ("ChatGPT broke the Turing test"), why do cognitive scientists argue that passing conversational Turing tests marks the end of the Turing Test as an adequate scientific benchmark?',
    options: [
      'Because modern LLMs achieve convincing conversational fluency via next-token prediction over massive human corpora, making human-imitation tests blind to reasoning failures, hallucinations, and lack of real-world causal skill',
      'Because ChatGPT deleted Alan Turing\'s 1950 paper from online databases',
      'Because humans stopped talking in natural languages after 2023',
      'Because passing the Turing Test proved ChatGPT already attained superintelligent physical control of robotics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Biever documents the consensus among AI evaluators (Chollet, Mitchell, Harnad): linguistic imitation no longer tracks general cognitive competence—forcing a pivot to targeted abstraction, physical, and process-level benchmarks.',
    teachingTakeaway:
      'Conversational fluency decoupled from reasoning means we must measure *what models cannot fake* (novel abstraction, causal verification).',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Destruction Nonsense',
        whyTempting: 'Misreads "broke" literally.',
        refutation: '"Broke" means invalidated as a useful discriminator.',
      },
      2: {
        trapName: 'Absurd Social Fiction',
        whyTempting: 'Obviously false.',
        refutation: 'Natural language thrives; it just stopped distinguishing intelligent minds from fluent statistical models.',
      },
      3: {
        trapName: 'AGI Conflation',
        whyTempting: 'Exact opposite of Biever\'s report.',
        refutation: 'The whole point is LLMs broke the test *without* achieving general or embodied intelligence.',
      },
    },
  },
  {
    id: 'afs-q097',
    number: 97,
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    topic: 'Melanie Mitchell on Abstraction vs. Memorization',
    sourceAnchor: 'Melanie Mitchell, Artificial Intelligence (2019) & "Debates on the Nature of Artificial General Intelligence" (2023–2025)',
    stem: 'In Melanie Mitchell\'s evaluations of analogical reasoning (e.g., Copycat / ConceptARC letter-string and grid analogies) compared against frontier LLMs, what recurring vulnerability appears?',
    options: [
      'Models excel on familiar benchmark patterns yet fail sharply on simple, out-of-distribution structural analogies that invert standard counts or letter orders—exposing reliance on statistical priors rather than robust abstract concepts',
      'LLMs refuse to process alphabetic letters unless written in cursive handwriting',
      'Human participants perform worse than random chance on 3-letter Copycat analogies',
      'Analogical reasoning requires dedicated biological kidneys rather than transformers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mitchell\'s Copycat/ConceptARC experiments show frontier LLMs still struggle with simple conceptual abstractions (such as reversing alphabetical symmetry or novel spatial rules) once surface training statistics shift slightly.',
    teachingTakeaway:
      'Robust conceptual abstraction stays invariant under novel shifts; statistical interpolation bends toward familiar priors.',
    distractorAnalysis: {
      1: {
        trapName: 'Formatting Excuse',
        whyTempting: 'Silly.',
        refutation: 'Letter-string analogies are plain ASCII.',
      },
      2: {
        trapName: 'Human Baseline Error',
        whyTempting: 'Reverses experimental results.',
        refutation: 'Humans solve Copycat/ConceptARC analogies effortlessly at high accuracy.',
      },
      3: {
        trapName: 'Biological Joke',
        whyTempting: 'Echoes Piccinini\'s stomach contrast jokingly.',
        refutation: 'Mitchell analyzes *cognitive/computational abstraction*, not organ biology.',
      },
    },
  },
  {
    id: 'afs-q098',
    number: 98,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Why Turing\'s 1950 Test Excludes Non-Verbal Cognition',
    sourceAnchor: 'Alan Turing (1950), Section 2; Harnad (1989)',
    stem: 'What obvious blind spot of the standard 1950 teletype Turing Test affects animals, infants, and embodied robots alike?',
    options: [
      'It evaluates exclusively *adult human linguistic interaction*, failing to measure pre-linguistic spatial, causal, or sensorimotor intelligence—and simultaneously letting disembodied text engines mimic intelligence without physical competence',
      'It requires every participant to type at least 200 words per minute using all ten fingers',
      'It forbids interrogators from asking questions about the weather',
      'It guarantees that every human infant passes effortlessly',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because T2 filters everything through typed adult language, clever animals and infants fail despite genuine embodied intelligence, while disembodied chatbots pass despite zero sensorimotor grounding.',
    teachingTakeaway:
      'Teletype filtering creates both *false negatives* (intelligent non-linguistic beings) and *false positives* (fluent ungrounded text predictors).',
    distractorAnalysis: {
      1: {
        trapName: 'Typing Speed Rule',
        whyTempting: 'Sounds procedural.',
        refutation: 'Turing didn\'t mandate 200 WPM.',
      },
      2: {
        trapName: 'Fake Topic Ban',
        whyTempting: 'Arbitrary.',
        refutation: 'Any topic is permitted.',
      },
      3: {
        trapName: 'Infant Literacy Error',
        whyTempting: 'Obviously false.',
        refutation: 'Preverbal infants cannot type philosophical dialogues.',
      },
    },
  },
  {
    id: 'afs-q099',
    number: 99,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Minimal-Pair Sensitivity vs. Raw Accuracy',
    sourceAnchor: 'Levesque et al. (2012); Sakaguchi et al. (2019)',
    stem: 'When evaluating a model on Winograd Schema pairs ("big" vs. "small"), why is *pair-wise consistency* (getting BOTH versions of the pair right) a vastly stricter metric than average single-sentence accuracy?',
    options: [
      'Because a blind statistical bias (e.g., always guessing the first noun) scores 50% individually and 100% on one half of pairs, whereas *pair-wise accuracy* drops to 0% unless the model genuinely tracks the special word\'s causal flip',
      'Because pair-wise scoring doubles the model\'s parameter count automatically',
      'Because English grammar prohibits evaluating single sentences independently',
      'Because single-sentence accuracy requires manual human grading by two judges',
    ],
    correctIndex: 0,
    correctExplanation:
      'If a model leans on prior noun plausibility ("trophies are always bigger than suitcases" -> always pick trophy), it scores 100% on one variant and 0% on the twin variant—getting 50% overall individually, or even inflating unbalanced sets, while *pair-wise* scoring exposes 0% causal flip comprehension.',
    teachingTakeaway:
      'Always evaluate minimal-pair counterfactual benchmarks *per pair*, not just marginal single-item accuracy!',
    distractorAnalysis: {
      1: {
        trapName: 'Architecture Confusion',
        whyTempting: 'Metrics don\'t alter weights.',
        refutation: 'Scoring is purely evaluative.',
      },
      2: {
        trapName: 'Fake Grammar Rule',
        whyTempting: 'Nonsense.',
        refutation: 'Single sentences are grammatically complete.',
      },
      3: {
        trapName: 'Grading Logistics Myth',
        whyTempting: 'Irrelevant.',
        refutation: 'Winograd answers are binary multiple-choice.',
      },
    },
  },
  {
    id: 'afs-q100',
    number: 100,
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s "Lady Lovelace" Revisited in Self-Modifying AI',
    sourceAnchor: 'Turing (1950), Section 6.6 & 7; Contemporary In-Context Learning Debates',
    stem: 'How do modern transformer capabilities (such as emergent in-context learning, where a frozen model learns a new regression rule purely from prompt examples without weight updates) complicate Lady Lovelace\'s claim that machines "can only do what we order them"?',
    options: [
      'Human engineers programmed only the transformer architecture and gradient-descent objective, never the emergent internal mesa-algorithms (like implicit gradient descent inside attention heads) that arise spontaneously—producing behavior genuinely unpredicted by the creators',
      'Transformers physically rewrite their silicon transistors during user prompts using soldering irons',
      'Emergent in-context learning proves Ada Lovelace actually coded GPT-4 in 1843',
      'Because weights are frozen during inference, transformers can never produce an output differing from their training prompts',
    ],
    correctIndex: 0,
    correctExplanation:
      'Programmers specify outer architecture and loss, yet optimization discovers rich unprogrammed inner algorithms (in-context learning circuits, induction heads) whose novel behaviors constantly surprise their creators—vindicating Turing\'s Section 6.6 surprise argument at modern scale.',
    teachingTakeaway:
      'Specifying an outer optimization rule ≠ ordering or foreseeing the emergent inner algorithms discovered during training.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Mutation Joke',
        whyTempting: 'Silly.',
        refutation: 'Silicon transistors remain physically fixed.',
      },
      2: {
        trapName: 'Chronology Absurdity',
        whyTempting: 'Obviously false.',
        refutation: '1843 preceded electronic transformers by 174 years.',
      },
      3: {
        trapName: 'Verbatim Parrot Fallacy',
        whyTempting: 'Misreads frozen inference weights.',
        refutation: 'Frozen weights execute rich dynamic functions over novel context sequences.',
      },
    },
  },
  {
    id: 'afs-q101',
    number: 101,
    tier: 'Basic',
    subfield: 'turing-test-intelligence',
    topic: 'Imitation Game: Time & Deception Criteria',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 1–2',
    stem: 'In Turing\'s Imitation Game, what counts as success for the machine?',
    options: [
      'Deceiving the interrogator into misidentifying it (or failing to distinguish it from the human contestant) as frequently as a human player deceives the interrogator in the baseline game',
      'Answering 100% of encyclopedic trivia questions faster than any human librarian',
      'Proving mathematically that the interrogator is a philosophical zombie',
      'Refusing to speak until the interrogator signs a consciousness waiver',
    ],
    correctIndex: 0,
    correctExplanation:
      'Success isn\'t superhuman perfection or encyclopedia speed—it is achieving comparable indistinguishability/deception rates to the human baseline in the three-party game.',
    teachingTakeaway:
      'Turing calibrated machine intelligence directly against human deception baselines.',
    distractorAnalysis: {
      1: {
        trapName: 'Trivia Speed Confusion',
        whyTempting: 'Modern computers crush trivia.',
        refutation: 'Superhuman trivia speed actually *gives away* the machine!',
      },
      2: {
        trapName: 'Chalmers Zombie Crossover',
        whyTempting: 'Philosophy of mind buzzword.',
        refutation: 'Unrelated to Turing\'s scoring rule.',
      },
      3: {
        trapName: 'Absurd Protocol Fiction',
        whyTempting: 'Pure joke.',
        refutation: 'Not in Turing (1950).',
      },
    },
  },
  {
    id: 'afs-q102',
    number: 102,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s Rejection of Physical Brain-Slicing Tests',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 2',
    stem: 'Why does Turing exclude physical inspection of a candidate\'s body or silicon circuitry during the Imitation Game?',
    options: [
      'To judge cognitive capacity strictly on conversational performance without unfair prejudice against silicon/metal hardware vs. biological flesh',
      'Because opening a computer cabinet in 1950 caused instant radiation poisoning',
      'Because Turing believed physical brains and computers contain identical chemical proteins',
      'Because visual inspection is impossible inside Manchester laboratories',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing remarks wryly that "there is little point in trying to make a \'thinking machine\' more human by dressing it up in artificial flesh"—cognitive evaluation shouldn\'t hinge on superficial anatomy.',
    teachingTakeaway:
      'Teletype isolation anticipates substrate neutrality—evaluating cognitive output independent of flesh vs. metal.',
    distractorAnalysis: {
      1: {
        trapName: 'Fake Hazard Myth',
        whyTempting: 'Dramatic nonsense.',
        refutation: 'Completely untrue.',
      },
      2: {
        trapName: 'Biochemistry Confusion',
        whyTempting: 'Absurd.',
        refutation: 'Turing knew computers use valves/circuits rather than proteins.',
      },
      3: {
        trapName: 'Silly Logistics',
        whyTempting: 'Trivial.',
        refutation: 'The exclusion is methodological/philosophical.',
      },
    },
  },
  {
    id: 'afs-q103',
    number: 103,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Why Blockhead Defeats "Dispositional" Behaviorism Too',
    sourceAnchor: 'Ned Block, Philosophical Review 90 (1981)',
    stem: 'Why does Blockhead defeat even *counterfactual/dispositional* behaviorism ("intelligence is having the right behavioral dispositions across all finite prompts")?',
    options: [
      'Because Blockhead genuinely *possesses* every true counterfactual disposition to answer every bounded prompt sensibly—yet acquires those dispositions via a mindless precomputed branching table rather than intelligent cognitive processing',
      'Because lookup tables change their answers randomly whenever anyone looks at them',
      'Because dispositional behaviorism only applies to plants and rocks',
      'Because Blockhead uses quantum mechanics to erase all counterfactual conditionals',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even if you define intelligence via *what the system would say* under every possible prompt in a 1-hour test, Blockhead satisfies *all* those behavioral counterfactuals simultaneously via its complete branching tree—proving *internal causal architecture* (not just behavioral dispositions) matters.',
    teachingTakeaway:
      'Blockhead satisfies every behavioral disposition of length N—refuting dispositional as well as actual-trace behaviorism!',
    distractorAnalysis: {
      1: {
        trapName: 'Determinism Denial',
        whyTempting: 'Confuses lookup tables with RNG.',
        refutation: 'Blockhead is deterministic and stable across counterfactual prompts.',
      },
      2: {
        trapName: 'Domain Error',
        whyTempting: 'Nonsense.',
        refutation: 'Philosophical behaviorism targets animal and human minds.',
      },
      3: {
        trapName: 'Quantum Buzzword',
        whyTempting: 'Irrelevant.',
        refutation: 'Blockhead is purely classical.',
      },
    },
  },
  {
    id: 'afs-q104',
    number: 104,
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    topic: 'Lucas vs. Gödel\'s Own Views on Mind',
    sourceAnchor: 'Kurt Gödel, Gibbs Lecture (1951); J.R. Lucas (1961)',
    stem: 'How did Kurt Gödel\'s own 1951 Gibbs Lecture disjunction regarding his Incompleteness Theorems compare with J.R. Lucas\'s 1961 anti-mechanist claim?',
    options: [
      'Gödel more cautiously concluded a *disjunction*: either the human mind infinitely surpasses any finite machine, OR there exist absolutely undecidable Diophantine problems for the human mind too—whereas Lucas asserted the first disjunct unconditionally',
      'Gödel proved human minds are identical to 8-bit pocket calculators',
      'Gödel rejected his own First Incompleteness Theorem after reading Alan Turing',
      'Lucas argued Diophantine equations prove machines are conscious',
    ],
    correctIndex: 0,
    correctExplanation:
      'In his 1951 Gibbs Lecture, Gödel famously argued his theorem implies *either* mind transcends any Turing machine *or* there are arithmetic truths humans can never settle (keeping both open carefully), whereas Lucas claimed humans unconditionally defeat every machine.',
    teachingTakeaway:
      'Gödel stated a cautious *either/or* dilemma; Lucas jumped straight to human transcendence.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Minimizing',
        whyTempting: 'Silly.',
        refutation: 'Gödel leaned Platonist and actually doubted pure mechanism, just with far greater logical care than Lucas.',
      },
      2: {
        trapName: 'Historical Reversal',
        whyTempting: 'Actually Gödel *praised* Turing\'s definition of computability!',
        refutation: 'Turing\'s 1936 paper solidified Gödel\'s theorems across formal systems.',
      },
      3: {
        trapName: 'Inversion',
        whyTempting: 'Opposite of Lucas.',
        refutation: 'Lucas argued against machine intelligence.',
      },
    },
  },
  {
    id: 'afs-q105',
    number: 105,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Why Humans Fail Turing\'s Test Too',
    sourceAnchor: 'Jones & Bergen (2025); Practical Turing Test Studies',
    stem: 'In randomized Turing Test experiments like Jones & Bergen (2025), why are real human witnesses misclassified as AI bots roughly 30–40% of the time?',
    options: [
      'Because human interrogators hold biased stereotypes about how "humans" text (expecting slang, typos, emotional warmth, or personal anecdotes), penalizing terse, polite, or formal real humans',
      'Because 35% of university students in 2025 are secretly androids',
      'Because human witnesses forget their own native language after two minutes',
      'Because the test software swaps human messages for random ASCII noise',
    ],
    correctIndex: 0,
    correctExplanation:
      'Interrogators judge via rough folk heuristics ("sounds too helpful/grammatical = bot; sounds casual/messy = human"), causing polite or precise human witnesses to get misflagged as AI while persona-prompted LLMs pass as human.',
    teachingTakeaway:
      'Turing-test judging relies on fallible *folk stereotypes of humanness*, not objective intelligence tests.',
    distractorAnalysis: {
      1: {
        trapName: 'Sci-Fi Joke',
        whyTempting: 'Obviously a joke.',
        refutation: 'All human witnesses were real biological humans.',
      },
      2: {
        trapName: 'Amnesia Fabrication',
        whyTempting: 'Silly.',
        refutation: 'Humans typed normally; formal/calm humans simply triggered "bot" stereotypes.',
      },
      3: {
        trapName: 'Software Bug Claim',
        whyTempting: 'Fake experimental flaw.',
        refutation: 'The randomized interface relayed messages verbatim.',
      },
    },
  },
  {
    id: 'afs-q106',
    number: 106,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Test-Time Search & Program Synthesis on ARC-AGI',
    sourceAnchor: 'Chollet et al., ARC Prize Analysis (2024–2025)',
    stem: 'Why did OpenAI\'s o3-style reasoning models and test-time-training (TTT) architectures outperform standard zero-shot LLMs on ARC-AGI-1?',
    options: [
      'Because dedicating dynamic test-time compute to search, hypothesize candidate transformation rules, verify them on the 2–4 demonstration grids, and prune failures mimics *program synthesis* rather than single-pass intuition',
      'Because they memorized the secret private ARC-AGI-1 test set from a leaked 2018 website',
      'Because test-time search replaced all matrix weights with biological rat neurons',
      'Because ARC-AGI-1 accepts any random guess as correct',
    ],
    correctIndex: 0,
    correctExplanation:
      'Static forward-pass LLMs cannot iteratively verify and revise novel transformation hypotheses; adding test-time search/TTT allows testing candidate programs against the few-shot demonstrations—bridging partly toward Chollet\'s synthesis ideal, albeit at massive compute cost.',
    teachingTakeaway:
      'Iterative hypothesize-and-verify search beats single-pass pattern recall on unseen rule induction.',
    distractorAnalysis: {
      1: {
        trapName: 'Contamination Accusation',
        whyTempting: 'Contamination happens on public sets!',
        refutation: 'ARC Prize evaluated on a strictly *private* held-out set never published online.',
      },
      2: {
        trapName: 'Wetware Fiction',
        whyTempting: 'Silly.',
        refutation: 'Purely silicon transformer inference.',
      },
      3: {
        trapName: 'Scoring Nonsense',
        whyTempting: 'False.',
        refutation: 'ARC requires exact pixel-by-pixel grid matches across test outputs.',
      },
    },
  },
  {
    id: 'afs-q107',
    number: 107,
    tier: 'Basic',
    subfield: 'turing-test-intelligence',
    topic: 'Winograd Schema "Special Word" Mechanism',
    sourceAnchor: 'Hector Levesque et al., KR (2012)',
    stem: 'In "The delivery truck zoomed past the school bus because it was going so [fast / slow]," what is the "special word" and how does it work?',
    options: [
      '"fast / slow"—swapping this single word preserves grammatical structure while flipping the referent of "it" from the truck (fast) to the school bus (slow) via everyday physics of overtaking',
      '"zoomed"—it makes the sentence sound exciting for children',
      '"because"—it signals a mathematical identity theorem',
      '"the"—it determines whether the sentence is written in Chinese or English',
    ],
    correctIndex: 0,
    correctExplanation:
      'The alternating word pair ("fast" / "slow") is the special word: overtaking happens when the passer is fast or the passed vehicle is slow, cleanly reversing pronoun coreference.',
    teachingTakeaway:
      'One word swap + frozen syntax + causal reversal = classic Winograd schema.',
    distractorAnalysis: {
      1: {
        trapName: 'Stylistic Verb Confusion',
        whyTempting: '"Zoomed" carries speed connotations.',
        refutation: '"Zoomed" stays fixed across both schemas; the alternating toggle is "fast / slow."',
      },
      2: {
        trapName: 'Logical Misreading',
        whyTempting: '"Because" signals causal explanation.',
        refutation: '"Because" stays constant across both members of the pair.',
      },
      3: {
        trapName: 'Article Distractor',
        whyTempting: 'Trivial.',
        refutation: '"The" plays no disambiguation role.',
      },
    },
  },
  {
    id: 'afs-q108',
    number: 108,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Block\'s "Unintelligent Machine" Intuition',
    sourceAnchor: 'Ned Block (1981)',
    stem: 'Why doesn\'t Ned Block allow a clever *human* who memorizes the Blockhead lookup tree without understanding what the symbols mean to count as "intelligent" in that test?',
    options: [
      'Because executing blind memorized string-matching without comprehending or reasoning about the inputs exhibits the exact same *non-psychological* lookup mechanism—linking Blockhead conceptually to Searle\'s Chinese Room',
      'Because humans cannot memorize anything longer than 50 words',
      'Because human memory violates Turing computability',
      'Because Block claims memorizing trees immediately destroys human vocal cords',
    ],
    correctIndex: 0,
    correctExplanation:
      'Notice the deep convergence: if a person merely looks up precomputed conversation branches without semantic inference, their internal causal process is still unintelligent lookup—bridging Block\'s anti-behaviorism with Searle\'s internal-understanding critique.',
    teachingTakeaway:
      'Lookup-tree execution lacks intelligence whether run by silicon ROM or a human clerk.',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Quibble',
        whyTempting: 'Humans do have finite memory.',
        refutation: 'Thought experiments test *conceptual principles*, not practical RAM.',
      },
      2: {
        trapName: 'Computability Error',
        whyTempting: 'Nonsense.',
        refutation: 'Finite tree lookup is trivially computable.',
      },
      3: {
        trapName: 'Absurd Physiology',
        whyTempting: 'Silly.',
        refutation: 'Irrelevant.',
      },
    },
  },
  {
    id: 'afs-q109',
    number: 109,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s "Rule-Following" vs. Probabilistic Laws',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.8',
    stem: 'In answering Objection 8 ("Informality of Behavior"), why does Turing mention traffic lights ("stop when red, go when green")?',
    options: [
      'To illustrate that even if an explicit *rule of conduct* breaks down in conflicting edge cases (e.g., both lights stuck on), an agent\'s actual behavior still follows underlying *laws of behavior* rather than unconditioned magic',
      'To argue that self-driving cars would be invented by 1953',
      'To prove red and green light wavelengths cannot be detected by computers',
      'To show traffic laws prove Gödel\'s Second Theorem',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing grants you cannot write down an exhaustive manual of explicit *rules of conduct* covering every paradox (e.g., jammed traffic lights), yet insists underlying *laws of behavior* still govern how both brains and learning computers resolve anomalies.',
    teachingTakeaway:
      'Explicit rulebook incompleteness ≠ immunity to physical/computational laws.',
    distractorAnalysis: {
      1: {
        trapName: 'Anachronistic Forecast',
        whyTempting: 'Traffic lights sound like autonomous driving.',
        refutation: 'Turing uses traffic lights purely as a simple rule-conflict example.',
      },
      2: {
        trapName: 'Sensor Denial',
        whyTempting: 'Obviously false.',
        refutation: 'Photocells detect color easily.',
      },
      3: {
        trapName: 'Gödel Mashup',
        whyTempting: 'Wrong objection!',
        refutation: 'Traffic lights appear in Section 6.8 (Informality), not 6.3 (Mathematical).',
      },
    },
  },
  {
    id: 'afs-q110',
    number: 110,
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    topic: 'Chalmers\'s Two-Horn Dilemma for Penrose',
    sourceAnchor: 'David Chalmers, "Minds, Machines, and Mathematics", Psyche 2 (1995)',
    stem: 'In his formal refutation of Penrose\'s *Shadows of the Mind*, what dilemma does David Chalmers pose to Penrose\'s claim that human mathematical insight A cannot be a Turing machine?',
    options: [
      'Either A is *not* known to be sound (leaving Penrose\'s crucial step unjustified), OR if we assume A is sound and knowable, any *unsound* or *non-self-knowing* Turing machine could equally represent human math—meaning Penrose\'s contradiction never fires without circularity',
      'Either Penrose wins a Fields Medal or quantum mechanics is false',
      'Either computers are made of water or Gödel\'s theorem only holds on Tuesdays',
      'Either humans cannot count past 10 or calculators are conscious',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chalmers meticulously dissects Penrose\'s Steps G1–G20: Penrose assumes mathematical consensus A is sound AND humans *know* A is sound (or know the rules they use are sound). Yet if human reasoning corresponds to an algorithm F whose soundness F itself cannot prove, no contradiction arises—Penrose assumes the non-computable certainty he wants to prove.',
    teachingTakeaway:
      'The soundness/consistency premise can never be detached for free inside a formal system.',
    distractorAnalysis: {
      1: {
        trapName: 'Irrelevant Award Joke',
        whyTempting: 'Penrose won the Nobel in Physics, not Fields.',
        refutation: 'Logical validity doesn\'t depend on prizes.',
      },
      2: {
        trapName: 'Absurd Distractor',
        whyTempting: 'Comical.',
        refutation: 'Obviously nonsense.',
      },
      3: {
        trapName: 'False Dichotomy',
        whyTempting: 'Wildly unrelated.',
        refutation: 'Chalmers\'s critique is strictly proof-theoretic.',
      },
    },
  },
  {
    id: 'afs-q111',
    number: 111,
    tier: 'Basic',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s "Thinking" Prediction about Language Change',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6',
    stem: 'Alongside predicting 30% Imitation Game success by 2000, what sociological prediction did Turing make about the phrase "machines thinking"?',
    options: [
      'That by the end of the century, the use of words and educated opinion would have altered so much that one could speak of machines thinking without expecting to be contradicted',
      'That governments would ban the verb "think" from dictionaries by 1999',
      'That people would stop using computers for arithmetic once chatbots appeared',
      'That human beings would forget how to speak to each other without teletypes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing predicted both a technical benchmark (≥30% in 5 minutes) and a conceptual shift in ordinary language ("one will be able to speak of machines thinking without expecting to be contradicted")—though philosophical disputes over genuine semantics remained fierce past 2000!',
    teachingTakeaway:
      'Notice how ordinary speech ("ChatGPT is thinking...") shifted faster than philosophical consensus!',
    distractorAnalysis: {
      1: {
        trapName: 'Orwellian Censorship Fiction',
        whyTempting: 'Dramatic.',
        refutation: 'Turing described organic evolution of educated opinion, not censorship.',
      },
      2: {
        trapName: 'Arithmetic Abandonment Myth',
        whyTempting: 'Silly.',
        refutation: 'Computers continued scaling scientific calculation.',
      },
      3: {
        trapName: 'Sci-Fi Isolation',
        whyTempting: 'Dystopian trope.',
        refutation: 'Nowhere suggested by Turing.',
      },
    },
  },
  {
    id: 'afs-q112',
    number: 112,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Turing vs. Weizenbaum on Human Gullibility',
    sourceAnchor: 'Alan Turing (1950); Joseph Weizenbaum (1966, 1976)',
    stem: 'What cautionary contrast separates Turing\'s 1950 optimism about the Imitation Game from Joseph Weizenbaum\'s 1976 reaction after creating ELIZA?',
    options: [
      'Turing assumed interrogators would test rigorously enough that only genuinely intelligent machines could pass, whereas Weizenbaum discovered humans are so eager to attribute understanding that trivial keyword scripts trigger deep illusion',
      'Weizenbaum proved ELIZA was genuinely conscious whereas Turing doubted consciousness exists',
      'Turing wrote ELIZA first in 1945 and hid it from Weizenbaum',
      'Weizenbaum claimed only psychiatrists can program computers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Weizenbaum was horrified by how quickly people bonded with ELIZA\'s simple pattern-substitution script—showing that "fooling a human judge" sets a dangerously low bar whenever human empathy fills in the gaps.',
    teachingTakeaway:
      'ELIZA exposed the psychological asymmetry of the Turing Test: judges actively help the machine fool them.',
    distractorAnalysis: {
      1: {
        trapName: 'Complete Inversion',
        whyTempting: 'Reverses Weizenbaum\'s famous skepticism.',
        refutation: 'Weizenbaum became a leading *critic* of AI anthropomorphism.',
      },
      2: {
        trapName: 'False History',
        whyTempting: 'Invented priority dispute.',
        refutation: 'ELIZA was created at MIT by Weizenbaum in 1964–1966.',
      },
      3: {
        trapName: 'Credential Nonsense',
        whyTempting: 'ELIZA mimicked a Rogerian therapist.',
        refutation: 'Weizenbaum was a computer scientist mimicking therapy scripts, not restricting coding to therapists.',
      },
    },
  },
  {
    id: 'afs-q113',
    number: 113,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Selectional Restrictions in Winograd Schemas',
    sourceAnchor: 'Levesque, Davis & Morgenstern (2012)',
    stem: 'Why would the sentence "The woman stopped taking the pills because they were [pregnant / carcinogenic]" FAIL Levesque\'s strict criteria for a valid Winograd Schema?',
    options: [
      'Because "pregnant" applies purely by local *selectional restriction* (only animate females, not pills, can be pregnant), allowing shallow lexical constraints to guess the referent without situational reasoning',
      'Because English prohibits the word "carcinogenic" in subordinate clauses',
      'Because the pronoun "they" cannot refer to plural pills',
      'Because two medical words never appear in commonsense benchmarks',
    ],
    correctIndex: 0,
    correctExplanation:
      'A valid Winograd Schema requires *both* candidate referents to be semantically plausible categories for the predicate ("big/small" can apply to both trophies and suitcases; "pregnant" cannot apply to pills, breaking the test via simple selectional typing).',
    teachingTakeaway:
      'Selectional-type mismatches allow trivial guessing; genuine Winograd pairs keep both nouns type-compatible.',
    distractorAnalysis: {
      1: {
        trapName: 'Fake Grammar Rule',
        whyTempting: 'Technical-sounding nonsense.',
        refutation: 'Completely grammatical.',
      },
      2: {
        trapName: 'Pronoun Error',
        whyTempting: 'Wait—"they" IS plural, matching "pills" (Wait: "woman" is singular, making it even worse!)',
        refutation: 'In fact, singular "woman" vs. plural "pills" also breaks pronoun agreement—double violation of Winograd parity!',
      },
      3: {
        trapName: 'Topic Ban Myth',
        whyTempting: 'Arbitrary.',
        refutation: 'Any everyday domain works so long as syntax and type-constraints remain symmetric.',
      },
    },
  },
  {
    id: 'afs-q114',
    number: 114,
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    topic: 'Chollet\'s Critique of "Narrow Superhuman" AI',
    sourceAnchor: 'François Chollet (2019), Section 1–2',
    stem: 'Under Chollet\'s 2019 taxonomy, why does AlphaZero\'s superhuman mastery of Chess and Go not register as high *general intelligence*?',
    options: [
      'Because its mastery is confined to fixed, fully observable deterministic board rules using millions of self-play games and hardcoded game engines—reflecting *high task-specific skill* rather than broad, low-prior skill-acquisition efficiency',
      'Because AlphaZero secretly loses to amateur human club players every weekend',
      'Because Go and chess require zero pattern recognition',
      'Because AlphaZero cannot compute valid moves without internet access to Wikipedia',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chollet explicitly distinguishes *local generalization* (adapting within a fixed known task distribution) and *task-specific skill* (AlphaZero) from *broad/extreme generalization* (adapting rapidly to completely unseen rules with minimal experience).',
    teachingTakeaway:
      'Superhuman performance inside fixed rules (chess/Go) ≠ broad low-experience generalization.',
    distractorAnalysis: {
      1: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'Clearly false.',
        refutation: 'AlphaZero crushes human grandmasters.',
      },
      2: {
        trapName: 'Architecture Error',
        whyTempting: 'Nonsense.',
        refutation: 'AlphaZero relies heavily on deep neural policy/value pattern recognition + MCTS.',
      },
      3: {
        trapName: 'Offline vs. Online Mix-up',
        whyTempting: 'Confuses LLMs with RL agents.',
        refutation: 'AlphaZero trains via pure self-play without Wikipedia.',
      },
    },
  },
  {
    id: 'afs-q115',
    number: 115,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Process-Based vs. Outcome-Based Evaluation',
    sourceAnchor: 'Block (1981); Chollet (2019); Post-Turing AI Evals (2024–2026)',
    stem: 'What unites Ned Block\'s 1981 critique of the Turing Test with 2024–2026 calls for "process-based" and "mechanistic" AI evaluations?',
    options: [
      'The recognition that checking only final output accuracy on fixed tasks cannot distinguish genuine algorithmic reasoning from memorization, lookup shortcuts, or benchmark leakage',
      'The belief that only AI systems running slower than human speech can be trusted',
      'The conclusion that output accuracy should be completely ignored even if models output gibberish',
      'The rule that every benchmark must be judged exclusively by poetry critics',
    ],
    correctIndex: 0,
    correctExplanation:
      'From Block\'s philosophical psychologism to Chollet\'s acquisition-efficiency and modern causal probing, the shared principle is that *how* an output is derived (internal generalization vs. lookup shortcut) determines cognitive validity.',
    teachingTakeaway:
      'Outcome parity without process verification leaves intelligence underdetermined.',
    distractorAnalysis: {
      1: {
        trapName: 'Speed Penalty Fallacy',
        whyTempting: 'Confuses latency pacing with process inspection.',
        refutation: 'Process evaluation checks *algorithmic generalization*, not slow typing.',
      },
      2: {
        trapName: 'Strawman Reversal',
        whyTempting: 'Overstates process focus.',
        refutation: 'Accuracy remains necessary—it just isn\'t *sufficient* by itself.',
      },
      3: {
        trapName: 'Humor Distractor',
        whyTempting: 'Silly.',
        refutation: 'Unrelated.',
      },
    },
  },
  {
    id: 'afs-q116',
    number: 116,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Inverted Turing Test / CAPTCHA Irony',
    sourceAnchor: 'Von Ahn et al. (2003); Modern Turing Collapse (2024–2026)',
    stem: 'What philosophical irony surrounds CAPTCHAs ("Completely Automated Public Turing test to tell Computers and Humans Apart") in the 2023–2026 era?',
    options: [
      'Originally designed as reverse Turing tests relying on perceptual/visual puzzles easy for humans and hard for bots, modern multimodal models now solve distorted-text CAPTCHAs *more accurately and faster* than real humans—forcing behavioral telemetry instead',
      'CAPTCHAs proved all humans are actually robots in disguise',
      'Turing invented graphical CAPTCHAs in 1950 using traffic-light photographs',
      'CAPTCHAs remain completely unsolvable for every neural network ever built',
    ],
    correctIndex: 0,
    correctExplanation:
      'Reverse Turing tests (CAPTCHAs) assumed perceptual invariance separated humans from machines; yet computer vision and multimodal VLMs surpassed average human accuracy on visual/text CAPTCHAs by 2023–2025, illustrating the same benchmark collapse seen in conversational tests.',
    teachingTakeaway:
      'Both standard and reverse Turing tests collapsed once multimodal neural nets surpassed human surface baselines.',
    distractorAnalysis: {
      1: {
        trapName: 'Sci-Fi Joke',
        whyTempting: 'Funny internet meme.',
        refutation: 'Humans failing street-sign clicks reflects noisy UI, not robot identity.',
      },
      2: {
        trapName: 'Anachronism',
        whyTempting: 'False history.',
        refutation: 'CAPTCHAs were coined around 2000–2003 by Luis von Ahn et al.',
      },
      3: {
        trapName: 'Outdated Assumption',
        whyTempting: 'True in 2005, false in 2025.',
        refutation: 'Modern vision models routinely outperform humans on classic CAPTCHA benchmarks.',
      },
    },
  },
  {
    id: 'afs-q117',
    number: 117,
    tier: 'Basic',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s "Thinking" vs. "Consciousness" Scope',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.4',
    stem: 'Did Alan Turing claim in 1950 that solving the consciousness mystery ("how feelings feel from the inside") is required before building a thinking machine?',
    options: [
      'No—he argued we don\'t need to solve the philosophical mystery of subjective consciousness in order to test and build machines that think operationally',
      'Yes—he stated no computer can ever be turned on until the Hard Problem of Qualia is solved',
      'Yes—he proved consciousness is identical to 60 Hz alternating current',
      'No—because Turing believed humans themselves are totally unconscious automata',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Section 6.4, Turing explicitly sets aside solving all mysteries of consciousness ("I do not wish to give the impression that I think there is no mystery about consciousness... but I do not think these mysteries necessarily need to be solved before we can answer the question with which we are concerned").',
    teachingTakeaway:
      'Turing acknowledged consciousness as mysterious while refusing to let it paralyze empirical AI science.',
    distractorAnalysis: {
      1: {
        trapName: 'Hard Problem Gatekeeper',
        whyTempting: 'Reflects Searle/Chalmers debates.',
        refutation: 'Turing specifically decoupled AI engineering from first solving subjective qualia.',
      },
      2: {
        trapName: 'Absurd Physics',
        whyTempting: 'Silly.',
        refutation: 'Completely invented.',
      },
      3: {
        trapName: 'Illusionist Attribution',
        whyTempting: 'Projects radical eliminativism onto Turing.',
        refutation: 'Turing explicitly affirmed there *is* a mystery about consciousness—he just separated it from his operational test.',
      },
    },
  },
  {
    id: 'afs-q118',
    number: 118,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'WinoGrande Dataset Artifacts',
    sourceAnchor: 'Keisuke Sakaguchi et al., "WinoGrande: An Adversarial Winograd Schema Challenge at Scale", AAAI (2020)',
    stem: 'What methodological lesson did Sakaguchi et al. uncover when scaling Winograd Schemas from ~273 expert-crafted examples to 44,000 crowdsourced items in WinoGrande?',
    options: [
      'Crowdsourced datasets inadvertently leak subtle stylistic and statistical artifacts (detectable via AFLite algorithmic filtering), inflating neural scores until adversarial de-biasing strips those shortcuts away',
      'Crowdsourced workers always write better philosophical tests than computer science professors',
      'Larger datasets automatically eliminate all shortcut learning without filtering',
      'Transformers can only process datasets containing fewer than 500 sentences',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sakaguchi et al. showed raw crowdsourcing creates spurious annotator patterns exploitable by BERT/RoBERTa; using adversarial filtering (AFLite) dropped inflated accuracy sharply, proving even Winograd-style datasets suffer artifact shortcuts.',
    teachingTakeaway:
      'Scaling benchmark size without adversarial de-biasing magnifies statistical shortcuts.',
    distractorAnalysis: {
      1: {
        trapName: 'Crowdsourcing Optimism',
        whyTempting: 'Sounds democratic.',
        refutation: 'Expert-crafted WSC had far fewer artifacts than raw crowdsourced items.',
      },
      2: {
        trapName: 'Scale Cure-All Myth',
        whyTempting: 'Common deep-learning assumption.',
        refutation: 'WinoGrande specifically showed *scale alone* leaks systematic annotator biases.',
      },
      3: {
        trapName: 'Toy Size Limit',
        whyTempting: 'Obviously false.',
        refutation: 'Transformers routinely train on trillions of tokens.',
      },
    },
  },
  {
    id: 'afs-q119',
    number: 119,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s "Random Element" vs. Free Will',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 5 & 7',
    stem: 'In Section 5, why does Turing note that adding a random element (like a roulette wheel) to a discrete-state machine does NOT radically change its behavioral possibilities in principle?',
    options: [
      'Because a deterministic machine can simulate pseudorandom choices via digits of pi or complex internal states—though in Section 7 randomness remains practically valuable as a search heuristic in learning machines',
      'Because digital computers lack any hardware capable of generating random numbers',
      'Because randomness turns a computer into a biological brain immediately',
      'Because free will is mathematically defined as rolling a six-sided die',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing remarks that a deterministic machine using digits of pi looks practically indistinguishable from a machine with a random element—making pure randomness neither a magical source of free will nor a barrier to digital computation, while keeping it handy for evolutionary/learning search.',
    teachingTakeaway:
      'Pseudorandom search aids learning; randomness alone never confers agency or magic.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Impossibility Error',
        whyTempting: 'False.',
        refutation: 'Noise diodes and radioactive decay can supply physical randomness; Turing simply says it makes little behavioral difference.',
      },
      2: {
        trapName: 'Magical Stochasticity',
        whyTempting: 'Some link quantum randomness to mind.',
        refutation: 'Turing downplays metaphysical claims about randomness.',
      },
      3: {
        trapName: 'Libertarian Caricature',
        whyTempting: 'Classic free-will debate joke.',
        refutation: 'Blind chance isn\'t rational control.',
      },
    },
  },
  {
    id: 'afs-q120',
    number: 120,
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s "Skin-of-an-Onion" Analogy',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.5',
    stem: 'In discussing consciousness and whether humans ourselves follow mechanical rules, what does Turing\'s memorable "skin-of-an-onion" analogy warn against?',
    options: [
      'Peeling away every explainable mechanical sub-process of the mind and declaring "Only the *unexplained core* at the center is the real soul/mind!"—until, like peeling an onion, nothing remains at the center',
      'Building computers out of concentric layers of organic vegetable matter',
      'Assuming machine learning models only ever have one hidden neural layer',
      'Claiming human intelligence smells strong enough to make interrogators cry',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing uses the onion metaphor to expose "God-of-the-gaps" anti-mechanists: whenever science explains one cognitive faculty mechanically (arithmetic, grammar, vision), critics retreat inward, insisting *real* mind lives in whatever hasn\'t been explained yet—leaving nothing if every layer is mechanical.',
    teachingTakeaway:
      'Watch out for moving the goalposts inward every time AI masters a previously "uniquely human" skill!',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Vegetable Hardware',
        whyTempting: 'Comical.',
        refutation: 'Pure metaphor for moving explanatory goalposts.',
      },
      2: {
        trapName: 'Perceptron Confusion',
        whyTempting: 'Mixes layers with deep learning.',
        refutation: 'Turing wrote this in 1950 regarding anti-mechanist retreats.',
      },
      3: {
        trapName: 'Humor Distractor',
        whyTempting: 'Playful pun.',
        refutation: 'Irrelevant.',
      },
    },
  },
  {
    id: 'afs-q121',
    number: 121,
    tier: 'Basic',
    subfield: 'turing-test-intelligence',
    topic: 'Why Blockhead Uses Bounded Conversation Length',
    sourceAnchor: 'Ned Block (1981)',
    stem: 'Why must Ned Block\'s Blockhead thought experiment specify a *finite* upper bound N on the duration/length of the Turing Test?',
    options: [
      'So that the number of possible typed input-output conversation histories is strictly *finite*, making a precomputed branching lookup table mathematically constructible in principle',
      'Because computers automatically crash after N minutes of uptime',
      'Because English only contains N total sentences',
      'Because Turing specified every game lasts exactly 60 seconds',
    ],
    correctIndex: 0,
    correctExplanation:
      'Natural language is unbounded over infinite time, yet any real Turing Test takes place over finite time at finite typing speed—guaranteeing finitely many possible conversational paths and enabling a finite lookup tree.',
    teachingTakeaway:
      'Finite duration + finite alphabet = finitely many transcripts = mathematically definable lookup table.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Crash Myth',
        whyTempting: 'Silly.',
        refutation: 'Unrelated to uptime.',
      },
      2: {
        trapName: 'Chomsky Violation',
        whyTempting: 'False linguistics.',
        refutation: 'Recursive grammar makes unbounded sentences *overall*; only a *time-bounded test* has finitely many strings.',
      },
      3: {
        trapName: 'Wrong Time Spec',
        whyTempting: 'Turing used 5 minutes as an example.',
        refutation: 'Block\'s argument works for *any* finite N (5 minutes, 1 hour, 100 years).',
      },
    },
  },
  {
    id: 'afs-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Chollet\'s "Skill vs. Intelligence" Car Analogy',
    sourceAnchor: 'François Chollet (2019)',
    stem: 'Which contrast best captures Chollet\'s distinction between *crystallized task skill* and *fluid general intelligence*?',
    options: [
      'A specialized train running 300 mph on pre-laid steel tracks (high task skill, zero off-track adaptability) versus an all-terrain explorer figuring out how to cross unfamiliar canyons using minimal gear',
      'A fast calculator versus a slow calculator doing the exact same multiplication',
      'An English speaker versus a French speaker reading the same newspaper',
      'A red sports car versus a blue sports car with identical engines',
    ],
    correctIndex: 0,
    correctExplanation:
      'Trains achieve tremendous speed on fixed tracks (high crystallized skill under fixed priors) yet stall instantly off-track; general intelligence lies in adaptable navigation across unfamiliar terrain with low prior specialization.',
    teachingTakeaway:
      'High performance inside narrow tracks ≠ general adaptability outside them.',
    distractorAnalysis: {
      1: {
        trapName: 'Raw Clock-Speed Confusion',
        whyTempting: 'Often mistaken for intelligence.',
        refutation: 'Speed on a fixed algorithm measures compute throughput, not generalization efficiency.',
      },
      2: {
        trapName: 'Language Equivalence',
        whyTempting: 'Parallel performance.',
        refutation: 'Tests neither adaptation nor priors.',
      },
      3: {
        trapName: 'Cosmetic Difference',
        whyTempting: 'Obviously trivial.',
        refutation: 'Zero cognitive contrast.',
      },
    },
  },
  {
    id: 'afs-q123',
    number: 123,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Generalization Difficulty in Chollet\'s Metric',
    sourceAnchor: 'François Chollet (2019), Section 2.2',
    stem: 'In Chollet\'s formal measure of intelligence, what happens to an AI system\'s measured intelligence score if it achieves the exact same test accuracy on Task T only after consuming 10,000 times more training examples and task-specific priors than a rival system?',
    options: [
      'Its measured intelligence score drops dramatically, because intelligence increases with *generalization efficiency*—achieving skill across unseen tasks from *smaller* priors and *less* experience',
      'Its intelligence score doubles because consuming more data shows enthusiasm',
      'Both systems receive identical intelligence scores regardless of training cost',
      'Its intelligence score becomes negative infinity automatically',
    ],
    correctIndex: 0,
    correctExplanation:
      'In Chollet\'s denominator-normalized definition, dividing skill generalization by priors + experience penalizes brute-force data/prior inflation: achieving equal skill with 10,000x less training reflects vastly higher intelligence.',
    teachingTakeaway:
      'Sample efficiency under fixed Core Knowledge priors separates true intelligence from brute corpus absorption.',
    distractorAnalysis: {
      1: {
        trapName: 'Numerator-Only Trap',
        whyTempting: 'Typical leaderboard mindset.',
        refutation: 'Chollet explicitly rejects ignoring training-cost denominators.',
      },
      2: {
        trapName: 'Metric Blindness',
        whyTempting: 'Ignores priors/experience.',
        refutation: 'Equalizing scores regardless of priors reduces intelligence to static skill—the exact mistake Chollet attacks.',
      },
      3: {
        trapName: 'Mathematical Exaggeration',
        whyTempting: 'Hyperbolic.',
        refutation: 'Scores are bounded/positive information-theoretic ratios, not negative infinity.',
      },
    },
  },
  {
    id: 'afs-q124',
    number: 124,
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    topic: 'Gödelian Consistency vs. Soundness Distinction',
    sourceAnchor: 'David Chalmers (1995); Stewart Shapiro (1998)',
    stem: 'Why did Penrose (1994) switch his Gödelian argument from appealing merely to a formal system\'s *consistency* to appealing to its *soundness* (proving only true arithmetic statements)?',
    options: [
      'Because an *inconsistent* or *consistent-yet-unsound* Turing machine can exist—so to run Gödel\'s theorem cleanly without trivial loopholes, Penrose needed to argue human mathematical consensus A is sound, yet still ran into circularity proving we *know* A is sound',
      'Because Gödel\'s Theorem actually fails for consistent systems and only works on unsound ones',
      'Because "soundness" in philosophy of mind refers to acoustic audio speakers',
      'Because Penrose wanted to prove computers are strictly more accurate than humans',
    ],
    correctIndex: 0,
    correctExplanation:
      'An ω-inconsistent system can be consistent yet prove false arithmetic theorems (like ¬Con(F)), complicating Lucas\'s simple version. Penrose shifted to *soundness*—yet Chalmers showed humans still cannot verify their own system\'s soundness non-circularly.',
    teachingTakeaway:
      'Shifting from consistency to soundness closes one technical loophole while leaving the core self-verification circularity intact.',
    distractorAnalysis: {
      1: {
        trapName: 'Logic Inversion',
        whyTempting: 'Garbles Gödel.',
        refutation: 'Inconsistent systems prove *everything*, so Gödel\'s unprovability requires *consistency*.',
      },
      2: {
        trapName: 'Acoustic Homonym Trap',
        whyTempting: 'Wordplay.',
        refutation: 'Soundness in logic means all provable sentences are true.',
      },
      3: {
        trapName: 'Thesis Reversal',
        whyTempting: 'Opposite of Penrose.',
        refutation: 'Penrose argues human insight transcends every Turing machine.',
      },
    },
  },
  {
    id: 'afs-q125',
    number: 125,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'The "Storage Capacity" Misconception in 1950',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6',
    stem: 'Roughly how much digital memory did Turing estimate the human brain\'s functional cognitive storage requires—and why did he cite that figure?',
    options: [
      'Roughly 10^10 to 10^15 bits (expecting 10^9 bits by 2000 to suffice for the 5-minute game), arguing storage capacity was a tractable quantitative engineering hurdle rather than an absolute metaphysical barrier',
      'Infinitely many bits, proving digital computers can never match human memory',
      'Exactly 64 kilobytes, matching the 1949 Manchester Baby',
      'Zero bits, because Turing thought memory resides outside space-time',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing explicitly estimated cortical memory capacity (~10^10–10^15 binary digits) to show that human-level memory fits comfortably within foreseeable exponential hardware scaling—not infinite magic.',
    teachingTakeaway:
      'Turing treated brain memory as a *finite engineering quantity*, decades before modern tera-scale neural weights.',
    distractorAnalysis: {
      1: {
        trapName: 'Infinite Brain Myth',
        whyTempting: 'Mystifies the brain.',
        refutation: 'Turing argued finite digital storage suffices.',
      },
      2: {
        trapName: 'Toy Memory Underestimate',
        whyTempting: 'Early computers had tiny memory.',
        refutation: 'Turing explicitly argued 1950 storage was too small and projected scaling to 10^9+ bits.',
      },
      3: {
        trapName: 'Dualist Fiction',
        whyTempting: 'Silly.',
        refutation: 'Turing was thoroughly physicalist about storage.',
      },
    },
  },
  {
    id: 'afs-q126',
    number: 126,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Distinguishing T1, T2, T3, T4 (Harnad Hierarchy)',
    sourceAnchor: 'Stevan Harnad, "The Turing Test Is Not a Trick" (1992/2000)',
    stem: 'In Stevan Harnad\'s ascending hierarchy of Turing Tests (T1, T2, T3, T4), what separates T2 from T3 and T4?',
    options: [
      'T2 is standard teletype symbolic chat; T3 (Total Turing Test) adds full robotic sensorimotor world interaction; T4 adds internal neurobiological/subcellular indistinguishability',
      'T2 tests English, T3 tests French, and T4 tests Mandarin Chinese',
      'T2 lasts 2 minutes, T3 lasts 3 minutes, and T4 lasts 4 minutes',
      'T2 is passed by calculators while T3 requires passing a driving license written exam',
    ],
    correctIndex: 0,
    correctExplanation:
      'Harnad organizes behavioral indistinguishability tests from toy domain fragments (T1), full linguistic teletype (T2), full embodied sensorimotor robotics (T3), down to internal micro-physical/neurobiological indistinguishability (T4).',
    teachingTakeaway:
      'T2 = pen-pal chat; T3 = robotic embodiment (Harnad\'s sweet spot); T4 = internal brain-stuff equivalence (Searle\'s domain).',
    distractorAnalysis: {
      1: {
        trapName: 'Language Count Guess',
        whyTempting: 'Simple numerical escalation.',
        refutation: 'The scale tracks *scope of physical/causal interaction*, not natural languages.',
      },
      2: {
        trapName: 'Duration Pun',
        whyTempting: 'Cute numerical guess.',
        refutation: 'Numbers designate test scope levels, not minute durations.',
      },
      3: {
        trapName: 'Arbitrary Examples',
        whyTempting: 'Written driving exam is still T2 text!',
        refutation: 'Written tests never reach embodied T3.',
      },
    },
  },
  {
    id: 'afs-q127',
    number: 127,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Adversarial Winograd Perturbations',
    sourceAnchor: 'Winograd Literature & LLM Evaluation Critiques (2019–2025)',
    stem: 'Suppose an LLM correctly resolves "The trophy doesn\'t fit in the suitcase because it is too big" to "the trophy," yet fails when slightly reworded as "The trophy fits inside the suitcase with plenty of room because it is so tiny." What does this reveal?',
    options: [
      'The model relied on memorized canonical Winograd training examples or shallow noun-size priors ("trophies are big") rather than flexible causal spatial reasoning',
      'The model suffers from temporary GPU thermal throttling',
      'English pronouns become logically undefined whenever "tiny" replaces "small"',
      'The suitcase in the second sentence violates conservation of volume',
    ],
    correctIndex: 0,
    correctExplanation:
      'Classic Winograd items appear verbatim across pretraining corpora; changing phrasing and swapping size direction exposes whether the model actually reasons about container containment or merely recalls cached Winograd solutions.',
    teachingTakeaway:
      'Paraphrase + polarity-flip tests distinguish live causal inference from benchmark memorization.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Excuse',
        whyTempting: 'Irrelevant.',
        refutation: 'Thermal throttling slows latency, never selectively flipping spatial logic.',
      },
      2: {
        trapName: 'Fake Linguistic Law',
        whyTempting: 'Nonsense.',
        refutation: 'The reworded sentence is crystal clear to any human reader.',
      },
      3: {
        trapName: 'Physics Nonsense',
        whyTempting: 'Silly.',
        refutation: 'A tiny trophy fitting easily inside a suitcase obeys basic spatial containment.',
      },
    },
  },
  {
    id: 'afs-q128',
    number: 128,
    tier: 'Basic',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s Optimism on Learning Machines',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 7',
    stem: 'Why did Turing compare designing a thinking machine to breeding and educating a human child rather than assembling an adult mind directly?',
    options: [
      'Because the child\'s initial state contains far simpler structures requiring less manual programming, while education/training supplies the vast adaptive knowledge needed for adult competence',
      'Because Turing believed computers should literally attend British primary schools',
      'Because smaller programs consume zero electricity',
      'Because adult humans cannot learn new facts after age 18',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing observes that human intelligence splits cleanly into two manageable parts: a compact initial "notebook" (child-machine) and an educational process (rewards, punishments, experience)—exactly prefiguring modern inductive bias + training pipelines.',
    teachingTakeaway:
      'Architecture (compact child-machine) + Training (education) > Hand-coding an adult mind.',
    distractorAnalysis: {
      1: {
        trapName: 'Literal Schoolhouse Caricature',
        whyTempting: 'Amusing misread.',
        refutation: 'Turing explicitly discusses electronic training signals and teacher commands via teletype.',
      },
      2: {
        trapName: 'Energy Myth',
        whyTempting: 'False.',
        refutation: 'Training actually consumes significant compute.',
      },
      3: {
        trapName: 'False Psychology',
        whyTempting: 'Irrelevant.',
        refutation: 'Adults obviously continue learning.',
      },
    },
  },
  {
    id: 'afs-q129',
    number: 129,
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    topic: 'Empirical vs. Conceptual Limits of Turing Testing',
    sourceAnchor: 'Block (1981); Chollet (2019); Jones & Bergen (2025)',
    stem: 'Synthesizing Block (1981), Chollet (2019), and Jones & Bergen (2025), why is the 2026 philosophical consensus that "passing a 5-minute Turing Test is neither conceptually sufficient nor practically diagnostic for AGI"?',
    options: [
      'Conceptually, Blockhead proves bounded I/O mimicry fails to guarantee internal causal cognition; practically, Jones & Bergen proved persona-prompted LLMs fool judges via tone heuristics while still failing Chollet\'s low-prior generalization benchmarks (ARC-AGI-2)',
      'Because Turing\'s 1950 paper was mathematically proved inconsistent by Gödel in 1951',
      'Because no LLM has ever been able to generate coherent 5-minute English text',
      'Because AGI is legally banned from participating in linguistic conversations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Two pincers closed on the classic 5-minute Turing Test: philosophical anti-behaviorism (Blockhead) refuted its *conceptual sufficiency* in 1981, and persona-prompted LLMs (Jones & Bergen 2025) refuted its *practical discriminative power* while ARC-AGI-2 exposes lingering abstraction gaps.',
    teachingTakeaway:
      'Theory (Block) + Empirics (Jones & Bergen + Chollet) jointly retire the 5-minute chat test as an AGI criterion.',
    distractorAnalysis: {
      1: {
        trapName: 'Fake Gödel Refutation',
        whyTempting: 'Blends names.',
        refutation: 'Gödel never refuted Turing\'s 1950 Mind paper.',
      },
      2: {
        trapName: 'Outdated 2015 Denial',
        whyTempting: 'Completely contradicted by 2023–2026 LLMs.',
        refutation: 'LLMs produce highly fluent multi-turn text and win 5-minute Turing trials.',
      },
      3: {
        trapName: 'Fake Law',
        whyTempting: 'Absurd.',
        refutation: 'Purely invented.',
      },
    },
  },
  {
    id: 'afs-q130',
    number: 130,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s Reply to "Be the Subject of Its Own Thought"',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.5',
    stem: 'How does Turing briefly reply to the specific disability claim that a machine can never "be the subject of its own thought" (self-reflexive metacognition)?',
    options: [
      'A machine can readily store, inspect, modify, and comment upon its own instructions and execution logs—just as a chess computer might discuss its own strategy choices',
      'Self-reflection violates the von Neumann stored-program architecture because code and data cannot share memory',
      'Only biological mirrors allow systems to observe themselves',
      'Computers cannot print strings containing the pronoun "I"',
    ],
    correctIndex: 0,
    correctExplanation:
      'Because stored-program computers hold *instructions and data in the very same Store*, self-inspection, self-modification, and talking about one\'s own code/reasoning are completely natural computationally.',
    teachingTakeaway:
      'Stored-program architecture naturally supports self-referential inspection and modification.',
    distractorAnalysis: {
      1: {
        trapName: 'Architecture Reversal',
        whyTempting: 'Wait—von Neumann specifically *unifies* code and data in the same store!',
        refutation: 'Harvard architecture separates them; von Neumann/Turing architecture unifies code and data, enabling self-inspection.',
      },
      2: {
        trapName: 'Literal Mirror Pun',
        whyTempting: 'Silly.',
        refutation: 'Metacognition isn\'t optical reflection.',
      },
      3: {
        trapName: 'Pronoun Absurdity',
        whyTempting: 'Trivially false.',
        refutation: 'Any program prints "I" effortlessly.',
      },
    },
  },
  {
    id: 'afs-q131',
    number: 131,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s "Differential Analyzer" Contrast',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.7',
    stem: 'Why does Turing specifically bring up a "differential analyzer" when answering the Continuity in the Nervous System objection?',
    options: [
      'A differential analyzer is a continuous *analog* computer; Turing shows a discrete digital computer can mirror its input-output behavior so closely within finite noise bounds that no interrogator can tell them apart',
      'Because differential analyzers were biological brains extracted from animals',
      'Because Turing wanted to prove analog machines are strictly smarter than digital ones',
      'Because differential analyzers run solely on human telepathy',
    ],
    correctIndex: 0,
    correctExplanation:
      'Using the differential analyzer as the canonical continuous analog machine, Turing proves that finite-precision digital computers approximate continuous analog trajectories closely enough to erase behavioral detectability in the Imitation Game.',
    teachingTakeaway:
      'Continuous hardware ≠ uncomputable behavior under finite precision and noise.',
    distractorAnalysis: {
      1: {
        trapName: 'Biology Confusion',
        whyTempting: 'Links to "nervous system".',
        refutation: 'Differential analyzers were mechanical/electronic analog integrators (Vannevar Bush).',
      },
      2: {
        trapName: 'Thesis Reversal',
        whyTempting: 'Opposite of Turing\'s defense.',
        refutation: 'Turing defends *digital* computers against the analog objection.',
      },
      3: {
        trapName: 'ESP Mashup',
        whyTempting: 'Mixes Sections 6.7 and 6.9.',
        refutation: 'Unrelated to telepathy.',
      },
    },
  },
  {
    id: 'afs-q132',
    number: 132,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Why Adversarial Multi-Turn Testing Exposes Fragile LLMs',
    sourceAnchor: 'Jones & Bergen (2025); Post-Turing Adversarial Evaluations',
    stem: 'Why did casual 5-minute chats favor persona-prompted LLMs in 2025, whereas multi-hour adversarial mathematical, spatial, or state-tracking probes still expose non-human brittleness?',
    options: [
      'Casual chats stay near high-probability social training scripts where stylistic persona wins, whereas systematic counterfactual and long-horizon state checks probe out-of-distribution consistency where statistical models crack',
      'Because LLM API servers automatically disconnect after 5 minutes and 1 second',
      'Because human interrogators fall asleep during 5-minute tests',
      'Because spatial geometry violates UTF-8 text encoding',
    ],
    correctIndex: 0,
    correctExplanation:
      'Short social banter lies squarely inside dense conversational priors; pushing into novel compositional constraints, self-consistent hidden state over many turns, or out-of-distribution counterfactuals rapidly separates genuine world-modeling from stylistic imitation.',
    teachingTakeaway:
      'Short casual prompts test *style priors*; long adversarial counterfactuals test *stateful generalization*.',
    distractorAnalysis: {
      1: {
        trapName: 'Timeout Fiction',
        whyTempting: 'Sounds like a cloud API limit.',
        refutation: 'The fragility is cognitive/algorithmic, not an arbitrary server timer.',
      },
      2: {
        trapName: 'Irrelevant Fatigue',
        whyTempting: 'Joke.',
        refutation: '5 minutes is brief and alert.',
      },
      3: {
        trapName: 'Encoding Myth',
        whyTempting: 'Fake tech excuse.',
        refutation: 'Spatial puzzles (grids, coordinates, Chess/Othello) encode cleanly in UTF-8.',
      },
    },
  },
  {
    id: 'afs-q133',
    number: 133,
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    topic: 'Chollet on "Local" vs. "Broad" vs. "Extreme" Generalization',
    sourceAnchor: 'François Chollet, "On the Measure of Intelligence" (2019), Section 1.2',
    stem: 'Within Chollet\'s 2019 spectrum of generalization, what defines "Extreme Generalization" (the goal of AGI benchmarks like ARC)?',
    options: [
      'Adaptation to *unknown tasks* never encountered by either the system or its designers—requiring synthesis of novel task programs from minimal examples using only broad developmental priors',
      'Achieving 100% training-set accuracy on ImageNet after 500 epochs',
      'Memorizing every chess opening ever played by grandmasters',
      'Translating between two closely related Romance languages after 100 million parallel sentences',
    ],
    correctIndex: 0,
    correctExplanation:
      'Chollet contrasts *local generalization* (handling new samples from a known task distribution, e.g., ImageNet), *broad generalization* (handling unforeseen edge cases within a broad domain, e.g., L5 driving), and *extreme generalization* (handling completely novel tasks unforeseen even by the system\'s creators).',
    teachingTakeaway:
      'Local = new test image; Broad = unforeseen driving scenario; Extreme = brand-new unseen rule system (ARC-AGI).',
    distractorAnalysis: {
      1: {
        trapName: 'Local Overfitting Trap',
        whyTempting: 'High ImageNet score looks impressive.',
        refutation: 'ImageNet is fixed-category *local* generalization (or training memorization).',
      },
      2: {
        trapName: 'Narrow Task Memorization',
        whyTempting: 'Chess seems intellectual.',
        refutation: 'Fixed-rule chess opening recall is zero generalization.',
      },
      3: {
        trapName: 'High-Data Broad/Local Trap',
        whyTempting: 'Cross-lingual transfer.',
        refutation: '100 million parallel sentences reflects massive experience, not low-prior extreme generalization.',
      },
    },
  },
  {
    id: 'afs-q134',
    number: 134,
    tier: 'Basic',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s "Lady Lovelace" Historical Context',
    sourceAnchor: 'Ada Lovelace (1843); Alan Turing (1950)',
    stem: 'About which 19th-century mechanical machine did Ada Lovelace originally write her famous remark that it "has no pretensions to originate anything"?',
    options: [
      'Charles Babbage\'s Analytical Engine',
      'Alan Turing\'s Manchester Mark 1',
      'John von Neumann\'s EDVAC',
      'Claude Shannon\'s mechanical maze mouse Theseus',
    ],
    correctIndex: 0,
    correctExplanation:
      'Ada Lovelace wrote her 1843 *Notes* on Luigi Menabrea\'s sketch of Charles Babbage\'s Analytical Engine—a programmable mechanical general-purpose computer ahead of its time.',
    teachingTakeaway:
      'Lovelace (1843) → Analytical Engine; Turing (1950) → answered her century-old caution for electronic stored-program machines.',
    distractorAnalysis: {
      1: {
        trapName: 'Century Error',
        whyTempting: 'Turing cited her.',
        refutation: 'Turing wrote a century after Lovelace (1843 vs. 1950).',
      },
      2: {
        trapName: 'Mid-20th-Century Anachronism',
        whyTempting: 'Famous early computer.',
        refutation: 'EDVAC was 1940s.',
      },
      3: {
        trapName: 'Cybernetics Anachronism',
        whyTempting: 'Shannon built Theseus in 1950.',
        refutation: 'Wrong century.',
      },
    },
  },
  {
    id: 'afs-q135',
    number: 135,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Blockhead\'s Relation to Behaviorism',
    sourceAnchor: 'Ned Block (1981)',
    stem: 'In Block\'s 1981 terminology, what is the "Neo-Behaviorist" view of intelligence that Blockhead refutes?',
    options: [
      'The view that having the outward capacity to emit human-indistinguishable sensible responses to prompts is all it takes to be intelligent, regardless of how those responses are internally generated',
      'The view that mental states are literally identical to brain C-fiber firings',
      'The view that only conscious phenomenology matters and outward behavior is impossible to observe',
      'The view that language evolved exclusively for mathematical proofs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Block labels Turing-test sufficiency "neo-behaviorism" because while it drops crude stimulus-response muscle twitches for rich *internal* or *dispositional* computational mappings, it still refuses to constrain *how* outputs are produced internally.',
    teachingTakeaway:
      'Ignoring internal algorithm = neo-behaviorism; insisting internal algorithm matters = psychologism.',
    distractorAnalysis: {
      1: {
        trapName: 'Identity Theory Confusion',
        whyTempting: 'C-fibers are famous philosophy of mind jargon.',
        refutation: 'Identity theory is *internalist/neurobiological*, the exact opposite of behaviorism.',
      },
      2: {
        trapName: 'Dualist Epistemology',
        whyTempting: 'Inverse extreme.',
        refutation: 'Behaviorism elevates outward behavior, never private qualia.',
      },
      3: {
        trapName: 'Absurd Linguistics',
        whyTempting: 'Invented.',
        refutation: 'Unrelated.',
      },
    },
  },
  {
    id: 'afs-q136',
    number: 136,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s "Diversity of Behavior" & Storage Scaling',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.5',
    stem: 'How does Turing answer the disability objection that a machine "can never have as much diversity of behavior as a man"?',
    options: [
      'Diversity of behavior scales with storage capacity; early computers had tiny memories, so once machines possess brain-scale storage (around 10^10+ bits), combinatorial behavioral diversity ceases to be a barrier',
      'He admits computers can only ever perform three distinct actions',
      'He argues human behavior is actually repetitive and completely identical across all people',
      'He claims adding neon lights to computer cabinets supplies behavioral diversity',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing directly links behavioral diversity to *storage capacity*: 1950 machines seemed narrow solely because their memory was tiny; scaling storage exponentially expands behavioral state space.',
    teachingTakeaway:
      'Turing diagnosed narrow 1950 behavior as a *scale bottleneck*, not an intrinsic machine limitation.',
    distractorAnalysis: {
      1: {
        trapName: 'False Concession',
        whyTempting: 'Confuses 1950 hardware with eternal limits.',
        refutation: 'Turing explicitly argued behavioral diversity scales with storage.',
      },
      2: {
        trapName: 'Human Caricature',
        whyTempting: 'Cynical exaggeration.',
        refutation: 'Turing respected human behavioral richness and argued machines could scale up to match it.',
      },
      3: {
        trapName: 'Cosmetic Joke',
        whyTempting: 'Silly.',
        refutation: 'Irrelevant.',
      },
    },
  },
  {
    id: 'afs-q137',
    number: 137,
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    topic: 'Benchmark Contamination vs. Generalization Tests',
    sourceAnchor: 'Chollet (2019); Modern Benchmark Design (2023–2026)',
    stem: 'Why do modern benchmark designers increasingly prefer *programmatically generated private evaluation splits* (such as ARC-AGI private tests and LiveBench) over fixed static public JSON files?',
    options: [
      'Because once static JSON test files appear on GitHub or websites, web-scale crawlers ingest them into pretraining corpora, turning generalization tests into unrecognized memorization lookups',
      'Because private JSON files run 50 times faster on NVIDIA hardware',
      'Because public GitHub files violate the Church–Turing Thesis',
      'Because static benchmarks cannot contain multiple-choice questions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Web-scale pretraining creates inevitable *data contamination* whenever evaluation items live openly online; dynamic procedural generation and strictly private held-out verification sets prevent memorization leaks.',
    teachingTakeaway:
      'If a benchmark is public and static, frontier crawlers eventually turn it into training memory.',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Speed Myth',
        whyTempting: 'Technical nonsense.',
        refutation: 'Privacy affects *scientific validity*, not GPU speed.',
      },
      2: {
        trapName: 'Computability Misuse',
        whyTempting: 'Buzzword.',
        refutation: 'Unrelated to Church–Turing.',
      },
      3: {
        trapName: 'Format Nonsense',
        whyTempting: 'Obviously false.',
        refutation: 'Static JSON benchmarks almost always use multiple-choice.',
      },
    },
  },
  {
    id: 'afs-q138',
    number: 138,
    tier: 'Intermediate',
    subfield: 'turing-test-intelligence',
    topic: 'Turing\'s "Chinese" vs. "Poetry" Disabilities',
    sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.5',
    stem: 'Turing lists "tell right from wrong" and "be kind, resourceful, friendly" among critics\' alleged machine disabilities. How does his response foreshadow modern AI alignment and benchmark debates?',
    options: [
      'He argues these aren\'t impossible in principle—they depend on equipping learning machines with rich educational training and broad experience rather than writing brittle hand-coded rules',
      'He proves computers are inherently evil and must be shut down by 1960',
      'He claims kindness is genetically encoded exclusively in chromosome 7',
      'He writes that moral reasoning is irrelevant because only chess matters',
    ],
    correctIndex: 0,
    correctExplanation:
      'Turing refuses to grant *a priori* impossibility for social/moral judgment, pointing instead toward *educating* learning machines through feedback and rich interaction—foreshadowing modern alignment/RLHF debates over training moral values.',
    teachingTakeaway:
      'Turing saw moral/social competence as an *educational/training challenge*, not an ontological impossibility.',
    distractorAnalysis: {
      1: {
        trapName: 'Doomer Anachronism',
        whyTempting: 'Modern existential risk vibe.',
        refutation: 'Turing was optimistic and constructive in 1950.',
      },
      2: {
        trapName: 'Fake Genetics',
        whyTempting: 'Pseudo-science.',
        refutation: 'Completely invented.',
      },
      3: {
        trapName: 'Narrow Chess Caricature',
        whyTempting: 'Turing loved computer chess.',
        refutation: 'Section 7 explicitly mentions teaching machines language, judgment, and general human skills beyond chess.',
      },
    },
  },
  {
    id: 'afs-q139',
    number: 139,
    tier: 'Advanced',
    subfield: 'turing-test-intelligence',
    topic: 'Comparing Turing\'s Test with Harnad\'s T3 & Chollet\'s ARC',
    sourceAnchor: 'Turing (1950); Harnad (1989); Chollet (2019)',
    stem: 'How do Turing\'s Imitation Game, Harnad\'s Total Turing Test (T3), and Chollet\'s ARC-AGI each target a *different* dimension of intelligence?',
    options: [
      'Turing tests *conversational linguistic indistinguishability*, Harnad\'s T3 tests *embodied sensorimotor-world coupling*, and Chollet\'s ARC-AGI tests *low-prior fluid rule synthesis without memorization*',
      'All three test solely how quickly a CPU multiplies 64-bit matrices',
      'Turing tests vision, Harnad tests purely abstract arithmetic, and Chollet tests casual small-talk',
      'All three are identical multiple-choice grammar quizzes',
    ],
    correctIndex: 0,
    correctExplanation:
      'Together these three landmarks form an orthogonal evaluation triad: verbal/pragmatic competence (Turing), sensorimotor causal grounding (Harnad T3), and sample-efficient abstract generalization (Chollet ARC-AGI).',
    teachingTakeaway:
      'Three benchmarks, three orthogonal axes: Conversation (Turing) + Embodiment (Harnad T3) + Fluid Abstraction (Chollet).',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Speed Reduction',
        whyTempting: 'Oversimplifies all three.',
        refutation: 'None of the three benchmarks raw FLOPS.',
      },
      2: {
        trapName: 'Three-Way Swap',
        whyTempting: 'Scrambles the three authors neatly.',
        refutation: 'Turing excluded vision via teletype; Harnad added sensorimotor robotics; Chollet uses non-linguistic grid synthesis.',
      },
      3: {
        trapName: 'Format Distortion',
        whyTempting: 'Clearly false.',
        refutation: 'Only Winograd resembles multiple-choice text.',
      },
    },
  },
  {
    id: 'afs-q140',
    number: 140,
    tier: 'Expert',
    subfield: 'turing-test-intelligence',
    topic: 'Turing Test as Sufficient vs. Diagnostic in 2026',
    sourceAnchor: 'Jones & Bergen (2025); Chollet (2019); Block (1981)',
    stem: 'In 2026 philosophy of AI, why is there a sharp split between defenders who say "LLMs proved Turing\'s engineering prediction right" and critics who say "LLMs proved the Turing Test was broken"?',
    options: [
      'Because Turing\'s *empirical engineering forecast* (machines fooling human judges in 5-minute chat) succeeded dramatically—yet that very success proved a 5-minute chat test lacks *construct validity* for general reasoning, confirming Block\'s warning against behavioral sufficiency',
      'Because nobody can agree on whether 2025 comes after 2000',
      'Because defenders think GPT-4.5 failed the test while critics think it scored 100% on ARC-AGI-2',
      'Because Turing\'s 1950 paper actually banned human judges from reading chat logs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both statements capture half the truth: as an *engineering milestone*, persona-tuned LLMs fulfilled and exceeded Turing\'s 1950 forecast; yet as a *scientific test of intelligence*, passing 5-minute chat via style cues vindicated Block\'s and Levesque\'s warnings that conversational mimicry doesn\'t entail grounded general intelligence.',
    teachingTakeaway:
      'Turing\'s *engineering forecast* succeeded; his test\'s *philosophical sufficiency* collapsed.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Chronology',
        whyTempting: 'Joke.',
        refutation: 'Trivially false.',
      },
      2: {
        trapName: 'Empirical Inversion',
        whyTempting: 'Reverses the real 2025 findings.',
        refutation: 'GPT-4.5 *passed* Jones & Bergen\'s Turing test (73%) while frontier models still struggled on ARC-AGI-2.',
      },
      3: {
        trapName: 'Protocol Distortion',
        whyTempting: 'Impossible.',
        refutation: 'Reading chat logs IS how the interrogator plays the game.',
      },
    },
  },
];
