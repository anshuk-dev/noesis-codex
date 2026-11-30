import type { ExamQuestion } from '../../../types/philosophy';

export const questionsPart3: ExamQuestion[] = [
  {
    id: 'afs-q221',
    number: 221,
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Harnad’s Symbol Grounding Problem',
    sourceAnchor: 'Stevan Harnad, "The Symbol Grounding Problem", Physica D 42 (1990), p. 335',
    stem: 'What analogy does Stevan Harnad use to state the core dilemma of the "Symbol Grounding Problem"?',
    options: [
      'Trying to learn Chinese solely from a Chinese-to-Chinese dictionary, where every symbol is defined only in terms of other meaningless symbols',
      'Trying to navigate an ocean without a compass',
      'Trying to build a perpetual motion machine using frictionless gears',
      'Trying to read a book while blindfolded',
    ],
    correctIndex: 0,
    correctExplanation:
      'Harnad asks how the meanings of symbols in a formal system can ever be grounded in anything other than more meaningless symbols—comparing ungrounded symbolic AI to looking up a Chinese word in a Chinese-only dictionary forever in an unbreakable circle.',
    teachingTakeaway:
      'Symbol Grounding Problem = escaping the Chinese-Chinese dictionary circle so symbols connect to the world.',
    distractorAnalysis: {
      1: {
        trapName: 'Generic Metaphor',
        whyTempting: 'Sounds plausible.',
        refutation: 'Harnad’s canonical analogy is the Chinese-Chinese dictionary.',
      },
      2: {
        trapName: 'Thermodynamics Metaphor',
        whyTempting: 'Unrelated.',
        refutation: 'Not Harnad’s analogy.',
      },
      3: {
        trapName: 'Sensory Deprivation Literalism',
        whyTempting: 'Close to the idea of no perception.',
        refutation: 'The dictionary circle specifically captures intra-symbolic circularity.',
      },
    },
  },
  {
    id: 'afs-q222',
    number: 222,
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Harnad’s Three-Tier Hybrid Architecture',
    sourceAnchor: 'Stevan Harnad, "The Symbol Grounding Problem", Physica D 42 (1990), pp. 342-344',
    stem: 'In Harnad’s proposed solution to the Symbol Grounding Problem, what three types of representations work together from bottom to top?',
    options: [
      'Iconic representations (analog sensory projections), Categorical representations (invariant neural feature detectors), and Symbolic representations (combinatorial names grounded in categories)',
      'Id, Ego, and Superego',
      'Store, Executive unit, and Control',
      'Pixels, Tokens, and Hyperparameters',
    ],
    correctIndex: 0,
    correctExplanation:
      'Harnad proposes a hybrid sensorimotor-symbolic architecture: (1) Iconic representations (analog copies of sensory projections), (2) Categorical representations (learned connectionist detectors picking out invariant features), and (3) Elementary symbols grounded in those categories and combined compositionally.',
    teachingTakeaway:
      'Harnad’s ladder: Iconic (raw analog) → Categorical (invariant detectors) → Symbolic (grounded compositional names).',
    distractorAnalysis: {
      1: {
        trapName: 'Freudian Swap',
        whyTempting: 'Famous triad.',
        refutation: 'Freud, not Harnad.',
      },
      2: {
        trapName: 'Turing 1950 Swap',
        whyTempting: 'Appears in Subfield 1.',
        refutation: 'Store/Executive/Control is Turing’s digital computer anatomy.',
      },
      3: {
        trapName: 'Modern ML Jargon',
        whyTempting: 'Sounds contemporary.',
        refutation: 'Harnad’s 1990 paper uses Iconic, Categorical, and Symbolic.',
      },
    },
  },
  {
    id: 'afs-q223',
    number: 223,
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Total Turing Test (TTT)',
    sourceAnchor: 'Stevan Harnad, "Minds, Machines and Searle", Journal of Experimental & Theoretical AI 1 (1989) & Physica D (1990)',
    stem: 'How does Harnad’s "Total Turing Test" (TTT) differ from Turing’s 1950 standard Turing Test?',
    options: [
      'The TTT requires a candidate to pass not just pure text-only conversation, but full robotic sensorimotor capacities—perceiving, discriminating, and interacting with real-world objects indistinguishably from a human',
      'The TTT tests all 100 human languages simultaneously',
      'The TTT is conducted only via email over 10 years',
      'The TTT asks the machine to prove Fermat’s Last Theorem',
    ],
    correctIndex: 0,
    correctExplanation:
      'Harnad argues that a disembodied text-only Turing Test leaves symbols ungrounded; passing the Total Turing Test demands embodied robotic interaction with the physical world so symbols are causally anchored to distal objects.',
    teachingTakeaway:
      'Standard Turing Test = text only; Total Turing Test = full embodied sensorimotor capacity.',
    distractorAnalysis: {
      1: {
        trapName: 'Polyglot Literalism',
        whyTempting: '"Total" could sound like all languages.',
        refutation: '"Total" means full behavioral + sensorimotor repertoire, not just verbal output.',
      },
      2: {
        trapName: 'Duration Distractor',
        whyTempting: 'Email is still text-only.',
        refutation: 'Email remains purely symbolic/verbal.',
      },
      3: {
        trapName: 'Math Benchmark',
        whyTempting: 'Penrose/math.',
        refutation: 'Proving theorems is still formal symbol manipulation.',
      },
    },
  },
  {
    id: 'afs-q224',
    number: 224,
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Bender & Koller’s Octopus Test',
    sourceAnchor: 'Emily M. Bender & Alexander Koller, "Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data", ACL (2020)',
    stem: 'In Bender & Koller’s "Octopus Test," why does the hyper-intelligent octopus tapping an undersea telegraph cable fail to understand what "coconut" or "bear" means?',
    options: [
      'Because it has access only to statistical patterns of linguistic *form* (the signals on the cable), without ever having perceived coconuts, bears, or shared communicative intent in the islanders’ physical world',
      'Because octopuses have eight arms instead of two hands',
      'Because the undersea cable transmits Morse code too slowly',
      'Because English is incompatible with marine acoustics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bender & Koller separate *form* (observable linguistic strings) from *meaning* (the relation between form and communicative intent/external world). Like an LLM trained solely on text, the octopus learns statistical correlations of form without grounding in reference.',
    teachingTakeaway:
      'Octopus Test: Training on text-only form—even with superhuman pattern recognition—cannot cross into world-grounded meaning.',
    distractorAnalysis: {
      1: {
        trapName: 'Biological Irrelevance',
        whyTempting: 'Literal octopus trait.',
        refutation: 'The octopus is a metaphor for a pure statistical text-learner.',
      },
      2: {
        trapName: 'Bandwidth Distractor',
        whyTempting: 'Engineering detail.',
        refutation: 'Even infinite bandwidth of pure text still lacks external reference.',
      },
      3: {
        trapName: 'Acoustic Literalism',
        whyTempting: 'Silly.',
        refutation: 'The test is about form vs. meaning, not underwater sound.',
      },
    },
  },
  {
    id: 'afs-q225',
    number: 225,
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Pancomputationalism (Triviality)',
    sourceAnchor: 'Hilary Putnam, Representation and Reality (1988), Appendix & John Searle (1992)',
    stem: 'What is "unconstrained pancomputationalism" (or the triviality problem), famously raised by Hilary Putnam and John Searle?',
    options: [
      'The claim that *every* sufficiently complex physical system (even a rock or a wall) implements *every* finite-state automaton or computer program, making "the brain is a computer" vacuous',
      'The claim that all computers are made of silicon',
      'The claim that every computer will eventually become conscious',
      'The claim that only quantum computers can compute anything',
    ],
    correctIndex: 0,
    correctExplanation:
      'Putnam (1988) proved mathematically that if physical implementation only requires mapping arbitrary physical time-slices/states to formal automaton states, then any open physical system implements every finite-state machine—so Searle quipped "my wall is implementing WordStar right now."',
    teachingTakeaway:
      'If implementation is just arbitrary state-mapping, every rock computes every program—rendering computationalism trivial.',
    distractorAnalysis: {
      1: {
        trapName: 'Material Misreading',
        whyTempting: 'Simple.',
        refutation: 'Pancomputationalism means "everything computes everything," not "everything is silicon."',
      },
      2: {
        trapName: 'Panpsychism Confusion',
        whyTempting: 'Sounds like panpsychism.',
        refutation: 'Pancomputationalism is about computation, not consciousness (though combining them yields wild consequences).',
      },
      3: {
        trapName: 'Quantum Exclusivism',
        whyTempting: 'Opposite.',
        refutation: 'Unconstrained pancomputationalism makes computation maximally cheap, not quantum-restricted.',
      },
    },
  },
  {
    id: 'afs-q226',
    number: 226,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Chalmers’s CSA Response to Triviality',
    sourceAnchor: 'David J. Chalmers, "Does a Rock Implement Every Finite-State Automaton?", Synthese 108 (1996)',
    stem: 'How does David Chalmers block Putnam’s triviality theorem in his 1996 paper?',
    options: [
      'By replacing simple Finite-State Automata (FSAs) with Combinatorial-State Automata (CSAs) AND requiring *counterfactual causal structure* between physical sub-states, not merely an arbitrary post-hoc mapping of realized states',
      'By agreeing that rocks actually think and run WordStar',
      'By claiming only biological carbon can implement automata',
      'By banning all abstract state-mappings from cognitive science',
    ],
    correctIndex: 0,
    correctExplanation:
      'Putnam only matched a single actual trajectory of states. Chalmers requires that the physical system’s internal sub-components stand in *reliable counterfactual causal transitions* matching every possible state transition of a Combinatorial-State Automaton—which rocks fail.',
    teachingTakeaway:
      'Chalmers’s fix: implementation requires counterfactual causal structure across combinatorial sub-states, ruling out rocks.',
    distractorAnalysis: {
      1: {
        trapName: 'Panpsychist Confusion',
        whyTempting: 'Chalmers is sympathetic to panpsychism elsewhere.',
        refutation: 'In his 1996 paper, Chalmers explicitly defends computationalism *against* the rock-triviality objection.',
      },
      2: {
        trapName: 'Carbon Chauvinism',
        whyTempting: 'Searlean stereotype.',
        refutation: 'Chalmers defends substrate-independent computationalism.',
      },
      3: {
        trapName: 'Eliminativism',
        whyTempting: 'Too extreme.',
        refutation: 'Chalmers refines state-mapping with counterfactuals rather than abandoning it.',
      },
    },
  },
  {
    id: 'afs-q227',
    number: 227,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Piccinini’s Mechanistic Account of Physical Computation',
    sourceAnchor: 'Gualtiero Piccinini, Physical Computation: A Mechanistic Account (Oxford UP, 2015)',
    stem: 'According to Gualtiero Piccinini’s mechanistic account, what makes a physical system a genuine computer rather than a rock or a storm?',
    options: [
      'It is a functional mechanism whose teleological function is to manipulate *medium-independent vehicles* according to rules sensitive only to differences among portions of the vehicles',
      'It must have a human programmer who explicitly assigns meanings to every bit',
      'It must possess phenomenal consciousness',
      'It must execute Python code on a silicon CPU',
    ],
    correctIndex: 0,
    correctExplanation:
      'Piccinini defines physical computation non-semantically: a computing system is a mechanism with the function of manipulating medium-independent vehicles (degrees of freedom like voltage pulses or neural spike rates) according to rules defined solely over their structural/combinatorial differences.',
    teachingTakeaway:
      'Piccinini: Physical computation = mechanistic manipulation of medium-independent vehicles (no semantic/observer magic needed).',
    distractorAnalysis: {
      1: {
        trapName: 'Semantic/Observer Trap',
        whyTempting: 'Searle and Shagrir emphasize semantics/observers.',
        refutation: 'Piccinini’s core innovation is a *non-semantic* mechanistic account that works even before semantics is assigned.',
      },
      2: {
        trapName: 'Consciousness Requirement',
        whyTempting: 'Searle’s Connection Principle.',
        refutation: 'Pocket calculators compute without consciousness.',
      },
      3: {
        trapName: 'Silicon Chauvinism',
        whyTempting: 'Overly narrow.',
        refutation: '"Medium-independent" explicitly allows brains, silicon, or mechanical gears.',
      },
    },
  },
  {
    id: 'afs-q228',
    number: 228,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Shagrir’s Semantic Individuation',
    sourceAnchor: 'Oron Shagrir, The Nature of Physical Computation (Oxford UP, 2022)',
    stem: 'Where does Oron Shagrir disagree with Piccinini’s purely non-semantic mechanistic account of physical computation?',
    options: [
      'Shagrir argues that without semantic/representational content, a physical mechanism’s input-output behavior is often computationally ambiguous (e.g., an AND-gate vs. an OR-gate depending on how voltages are interpreted as 0/1)',
      'Shagrir claims rocks compute WordStar just like Putnam said',
      'Shagrir argues computers are immaterial Cartesian minds',
      'Shagrir denies that brains perform any computations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Shagrir’s "simultaneous implementation" argument shows that a single physical logic gate (e.g., mapping high/low voltages) implements AND under positive logic and OR under negative logic—so *which* computation a mechanism performs depends on semantic/representational individuation.',
    teachingTakeaway:
      'Shagrir: Physical gates underdetermine AND vs. OR unless semantic/representational content individuates the computation.',
    distractorAnalysis: {
      1: {
        trapName: 'Triviality Conflation',
        whyTempting: 'Both involve multiple mappings.',
        refutation: 'Shagrir restricts computation to genuine mechanisms; he only argues semantic individuation resolves AND/OR ambiguity.',
      },
      2: {
        trapName: 'Dualist Distortion',
        whyTempting: 'Irrelevant.',
        refutation: 'Shagrir is a naturalistic philosopher of cognitive science.',
      },
      3: {
        trapName: 'Anti-Computationalist Shift',
        whyTempting: 'Opposite.',
        refutation: 'Shagrir defends computational neuroscience using semantic individuation.',
      },
    },
  },
  {
    id: 'afs-q229',
    number: 229,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Piantadosi & Hill’s Conceptual-Role Reply',
    sourceAnchor: 'Steven T. Piantadosi & Felix Hill, "Meaning without Reference in Large Language Models" (2022)',
    stem: 'How do Steven Piantadosi and Felix Hill challenge Bender & Koller’s claim that LLMs trained only on text cannot grasp meaning?',
    options: [
      'They argue that meaning is not exhausted by external physical reference (extension); much of human conceptual meaning resides in *inferential/conceptual-role relations* among concepts, which rich distributional text models can capture',
      'They claim LLMs secretly have cameras built into data centers',
      'They argue that Bender & Koller’s octopus actually understands English if it reads fast enough',
      'They deny that humans have any perceptual grounding either',
    ],
    correctIndex: 0,
    correctExplanation:
      'Drawing on Frege, Sellars, and conceptual-role semantics, Piantadosi & Hill argue that concepts like "justice," "electron," or "prime number" are largely constituted by their relational geometry with other concepts—not simple pointing at apples—so distributional compression captures real structural meaning.',
    teachingTakeaway:
      'Piantadosi & Hill: Meaning = conceptual-role geometry + reference; text-only LLMs can learn genuine conceptual roles even without direct pointing.',
    distractorAnalysis: {
      1: {
        trapName: 'Factual Absurdity',
        whyTempting: 'Multimodal models exist now.',
        refutation: 'Their 2022 paper specifically defends *text-only* models via conceptual-role semantics.',
      },
      2: {
        trapName: 'Speed Fallacy',
        whyTempting: 'Common distractor.',
        refutation: 'Their argument is about conceptual-role structure, not reading speed.',
      },
      3: {
        trapName: 'Overstatement',
        whyTempting: 'Too extreme.',
        refutation: 'They grant humans have sensorimotor grounding while arguing conceptual-role structure doesn’t strictly require it.',
      },
    },
  },
  {
    id: 'afs-q230',
    number: 230,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Ellie Pavlick’s "Distributional Grounding" Position',
    sourceAnchor: 'Ellie Pavlick, "Symbols and Grounding in Large Language Models", Phil. Trans. R. Soc. A 381 (2023)',
    stem: 'What empirical evidence does Ellie Pavlick cite to argue that LLMs sit in a nuanced middle ground rather than being pure "stochastic parrots"?',
    options: [
      'Linear probing and causal interventions show LLMs induce internal conceptual structures (like color wheels, spatial relations, and syntax-to-meaning abstractions) isomorphic to human perceptual spaces, even without pixel inputs',
      'LLMs always score 100% on every human IQ test',
      'LLMs cannot predict next tokens without memorization',
      'Pavlick proves that LLMs are biologically alive',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pavlick shows that text-trained models recover surprisingly faithful structural isomorphisms to physical domains (like color-space geometry or cardinal directions), while still cautioning that missing causal/embodied grounding limits them on novel physical interventions.',
    teachingTakeaway:
      'Pavlick’s middle path: LLMs learn genuine structural/conceptual isomorphisms, though structural isomorphism ≠ full causal grounding.',
    distractorAnalysis: {
      1: {
        trapName: 'Exaggerated Benchmark Claim',
        whyTempting: 'Sounds pro-LLM.',
        refutation: 'Pavlick emphasizes nuanced structural probing, not 100% IQ scores.',
      },
      2: {
        trapName: 'Inverted Thesis',
        whyTempting: 'Opposite.',
        refutation: 'She specifically argues against the "pure memorization" caricature.',
      },
      3: {
        trapName: 'Biological Absurdity',
        whyTempting: 'Nonsense.',
        refutation: 'Pavlick is a computational linguist/cognitive scientist.',
      },
    },
  },
  {
    id: 'afs-q231',
    number: 231,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Barsalou’s Perceptual Symbol Systems (PSS)',
    sourceAnchor: 'Lawrence W. Barsalou, "Perceptual Symbol Systems", BBS 22 (1999)',
    stem: 'How does Lawrence Barsalou’s Perceptual Symbol Systems theory solve Harnad’s Symbol Grounding Problem in human cognition?',
    options: [
      'Concepts are not amodal abstract tokens; they are *modal simulations* re-enacting schematic perceptual, motor, and introspective states stored in sensory-motor brain areas',
      'Concepts are stored as ASCII text strings in Broca’s area',
      'Concepts are innate Platonic forms accessed via pure deduction',
      'Concepts exist only in external dictionaries',
    ],
    correctIndex: 0,
    correctExplanation:
      'Against Fodorian amodal Mentalese, Barsalou argues concepts are grounded from the start because conceptual thought reactivates modal perceptual-motor simulators in sensorimotor cortex.',
    teachingTakeaway:
      'Barsalou (PSS): Cognition = grounded modal simulation, never ungrounded amodal arbitrary tokens.',
    distractorAnalysis: {
      1: {
        trapName: 'Amodal Strawman',
        whyTempting: 'Classic GOFAI view.',
        refutation: 'Barsalou explicitly rejects amodal symbolic storage.',
      },
      2: {
        trapName: 'Platonism',
        whyTempting: 'Historical philosophy.',
        refutation: 'Barsalou is an embodied cognitive psychologist.',
      },
      3: {
        trapName: 'Externalism Caricature',
        whyTempting: 'Play on dictionaries.',
        refutation: 'PSS is an internalist-embodied simulation theory.',
      },
    },
  },
  {
    id: 'afs-q232',
    number: 232,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Vector Embeddings vs. Grounded Symbols',
    sourceAnchor: 'Contemporary NLP Philosophy; cf. Harnad (1990) & Bender/Koller (2020)',
    stem: 'Why do philosophers of cognitive science warn against equating "dense vector embeddings" (like Word2Vec or Transformer residual streams) with "grounded symbols"?',
    options: [
      'Because a vector’s position is still determined solely by statistical co-occurrence with *other words* (distributional circularity), unless anchored to non-linguistic sensorimotor or causal world-states',
      'Because vectors only contain whole integers, not decimals',
      'Because vector embeddings cannot represent synonyms',
      'Because computers cannot multiply matrices',
    ],
    correctIndex: 0,
    correctExplanation:
      'Replacing discrete strings ("cat") with 4,096-dimensional vectors doesn’t automatically escape Harnad’s Chinese-Chinese dictionary if those vectors are trained only on text-to-text co-occurrence—the circle just becomes continuous geometry rather than discrete words.',
    teachingTakeaway:
      'Continuous vectors ≠ grounded symbols: text-only embeddings still live inside a continuous Chinese-Chinese dictionary.',
    distractorAnalysis: {
      1: {
        trapName: 'Math Falsehood',
        whyTempting: 'Technical sounding.',
        refutation: 'Embeddings are floating-point vectors.',
      },
      2: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'Opposite of reality.',
        refutation: 'Embeddings excel precisely at representing synonymy via cosine similarity.',
      },
      3: {
        trapName: 'Hardware Absurdity',
        whyTempting: 'Nonsense.',
        refutation: 'GPUs exist specifically to multiply matrices.',
      },
    },
  },
  {
    id: 'afs-q233',
    number: 233,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Grounding Transfer (Social/Testimonial Grounding)',
    sourceAnchor: 'Stevan Harnad (2002) & Contemporary LLM Philosophy (e.g., Molly Kao / Raphaël Millière)',
    stem: 'What is "grounding transfer" (or parasitic/testimonial grounding), and why is it central to current debates about LLMs?',
    options: [
      'Once some symbols are directly grounded via sensorimotor interaction, new symbols can be *derivatively grounded* via linguistic definition (e.g., learning "zebra" as "horse with stripes")—raising the question whether LLMs inherit indirect grounding from human-authored text or remain ungrounded',
      'Transferring weights from a Python model to a C++ engine',
      'Copying data from an SD card to a hard drive',
      'Teaching a robot to walk by watching YouTube videos',
    ],
    correctIndex: 0,
    correctExplanation:
      'Harnad himself noted humans don’t perceive every concept directly (nobody perceives "electron" with bare eyes); we ground "zebra" via grounded "horse" + "stripes." The live debate is whether LLMs inherit this grounding through human corpora, or fail because *none* of their base tokens are sensorimotor-grounded.',
    teachingTakeaway:
      'Grounding transfer lets grounded minds learn via definitions—but without *any* sensorimotor base layer, can pure text inherit grounding?',
    distractorAnalysis: {
      1: {
        trapName: 'Engineering Literalism',
        whyTempting: 'Sounds like model porting.',
        refutation: 'Grounding transfer is a semantic/epistemic concept from Harnad.',
      },
      2: {
        trapName: 'Storage Literalism',
        whyTempting: 'Play on "transfer."',
        refutation: 'Unrelated.',
      },
      3: {
        trapName: 'Video Imitation',
        whyTempting: 'Visual learning.',
        refutation: 'Video watching involves vision, not purely linguistic grounding transfer.',
      },
    },
  },
  {
    id: 'afs-q234',
    number: 234,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Glenberg’s Indexical Hypothesis',
    sourceAnchor: 'Arthur M. Glenberg & David A. Robertson, "Symbol Grounding and Meaning: A Comparison of High-Dimensional and Embodied Theories of Meaning", JML 43 (2000)',
    stem: 'In Arthur Glenberg’s empirical studies comparing embodied comprehension against distributional models (like LSA), what did the "Indexical Hypothesis" show?',
    options: [
      'Humans judge sentence sensibility ("fill a sweater with leaves for a pillow" vs. "fill a sweater with water") by simulating physical *affordances* of objects, whereas purely distributional co-occurrence models fail to distinguish possible from impossible physical affordances',
      'Humans index words alphabetically in working memory',
      'Latent Semantic Analysis (LSA) already solves all physical affordance reasoning',
      'Words have no meaning unless spoken aloud',
    ],
    correctIndex: 0,
    correctExplanation:
      'Glenberg & Robertson (2000) showed humans comprehend language by indexing words to perceived/simulated objects and meshing their physical *affordances* (leaves can cushion; water leaks through knit wool)—a task where pure text co-occurrence faltered.',
    teachingTakeaway:
      'Indexical Hypothesis: Comprehension meshes physical affordances, not just word-association statistics.',
    distractorAnalysis: {
      1: {
        trapName: 'Alphabetical Literalism',
        whyTempting: 'Play on "indexical."',
        refutation: 'Indexical here means pointing/anchoring words to physical referents and affordances.',
      },
      2: {
        trapName: 'Inverted Result',
        whyTempting: 'LSA is in the study.',
        refutation: 'Glenberg showed LSA *failed* the affordance distinction.',
      },
      3: {
        trapName: 'Phonological Chauvinism',
        whyTempting: 'Absurd.',
        refutation: 'Silent reading and sign language both engage affordance meshing.',
      },
    },
  },
  {
    id: 'afs-q235',
    number: 235,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Searle’s "Wall Implements WordStar" Objection',
    sourceAnchor: 'John R. Searle, The Rediscovery of the Mind (1992), pp. 208-210',
    stem: 'Why does Searle claim that "the wall behind me is implementing the WordStar program right now"?',
    options: [
      'To reduce unconstrained computationalism to absurdity: if computation is just an observer-imposed formal mapping onto physical state transitions, any physical object with rich thermal/molecular states can be mapped onto any program',
      'To endorse panpsychism for architectural materials',
      'To argue that smart-walls will replace laptops',
      'To prove that WordStar was written in biological neurons',
    ],
    correctIndex: 0,
    correctExplanation:
      'Searle uses the wall example as a reductio ad absurdum: if "implementing a program" requires no intrinsic physical/teleological constraint, then any complex physical object (like thermal vibrations in a wall) can be interpreted as running any program.',
    teachingTakeaway:
      'Searle’s wall: Without non-arbitrary implementation constraints, computation is in the eye of the beholder, not in nature.',
    distractorAnalysis: {
      1: {
        trapName: 'Panpsychist Confusion',
        whyTempting: 'Sounds wild.',
        refutation: 'Searle is mocking pancomputationalism, not endorsing panpsychism.',
      },
      2: {
        trapName: 'Smart-Home Joke',
        whyTempting: 'Literalism.',
        refutation: 'It’s an ordinary plaster wall.',
      },
      3: {
        trapName: 'Anachronism',
        whyTempting: 'Absurd.',
        refutation: 'WordStar was a 1980s CP/M word processor.',
      },
    },
  },
  {
    id: 'afs-q236',
    number: 236,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Sprevak on Triviality & Neural Networks',
    sourceAnchor: 'Mark Sprevak, "Computation, Individuation, and the Received View on Representation", Studies in History and Philosophy of Science (2010)',
    stem: 'Why does Mark Sprevak argue that even Chalmers’s and Piccinini’s anti-triviality accounts struggle when applied to messy biological brains or continuous neural networks?',
    options: [
      'Because assigning discrete digital states or clean mechanistic boundaries to continuous biological voltage/chemical dynamics often still requires pragmatic idealizations and explanatory choices by scientists',
      'Because brains do not contain electricity',
      'Because Sprevak proves that only abacuses truly compute',
      'Because Chalmers forgot to include counterfactuals in his 1996 paper',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sprevak highlights that while silicon gates are engineered for clean discrete thresholds, biological neural tissue is continuous, noisy, and multi-scale—so individuating *which* computation a cortical circuit implements inevitably involves observer-relative idealization or representational assumptions.',
    teachingTakeaway:
      'Sprevak: Clean digital hardware hides how messy it is to individuate computations in continuous biological brains.',
    distractorAnalysis: {
      1: {
        trapName: 'Factual Falsehood',
        whyTempting: 'Silly.',
        refutation: 'Neurons obviously operate via bioelectric potentials.',
      },
      2: {
        trapName: 'Over-Restriction',
        whyTempting: 'Absurd.',
        refutation: 'Sprevak analyzes modern computational neuroscience.',
      },
      3: {
        trapName: 'Misremembered Chalmers',
        whyTempting: 'Tests careful reading.',
        refutation: 'Chalmers explicitly *did* rely on counterfactuals.',
      },
    },
  },
  {
    id: 'afs-q237',
    number: 237,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Taddeo & Floridi’s Zero Semantic Commitment Condition',
    sourceAnchor: 'Mariarosaria Taddeo & Luciano Floridi, "Solving the Symbol Grounding Problem: A Critical Review", Journal of Experimental & Theoretical AI 17 (2005)',
    stem: 'What is Taddeo & Floridi’s "Zero Semantic Commitment Condition" for any genuine solution to the Symbol Grounding Problem?',
    options: [
      'A solution must not smuggle in pre-existing semantic meanings, innate concepts, or an external human interpreter at the start—semantics must emerge *de novo* from non-semantic interactions',
      'AI systems must never commit to any moral values',
      'Researchers must not use any programming language with English keywords',
      'Symbols must have zero mathematical dimensions',
    ],
    correctIndex: 0,
    correctExplanation:
      'Taddeo & Floridi argue most purported solutions cheat by smuggling semantics into hand-labeled categories or human-designed ontologies. A true solution must satisfy Zero Semantic Commitment: starting with zero pre-given meaning and generating grounded semantics from sensorimotor/praxic interaction.',
    teachingTakeaway:
      'Zero Semantic Commitment: Don’t smuggle pre-labeled meanings into your model and claim you solved symbol grounding!',
    distractorAnalysis: {
      1: {
        trapName: 'AI Ethics Shift',
        whyTempting: 'Floridi also writes on AI ethics.',
        refutation: 'Here "semantic commitment" is technical philosophy of language/AI, not moral values.',
      },
      2: {
        trapName: 'Coding Syntax Literalism',
        whyTempting: 'Play on "semantic."',
        refutation: 'Python keywords don’t matter; pre-loaded conceptual ontologies do.',
      },
      3: {
        trapName: 'Dimension Nonsense',
        whyTempting: 'Technical jargon.',
        refutation: 'Zero Semantic Commitment is an anti-circularity condition.',
      },
    },
  },
  {
    id: 'afs-q238',
    number: 238,
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Multimodal VLMs & Grounding',
    sourceAnchor: 'Contemporary AI Philosophy (2023–2026); cf. Dove (2024), Pavlick (2023)',
    stem: 'When a Vision-Language Model (VLM) is trained contrastively on millions of paired images and captions (e.g., CLIP), does it automatically solve Harnad’s Symbol Grounding Problem?',
    options: [
      'Debated: critics argue static image-caption pairing still lacks *enactive sensorimotor agency* (real-time action-perception feedback loops and biological normativity), whereas defenders argue cross-modal alignment anchors linguistic tokens to non-linguistic perceptual manifolds',
      'Yes, universally—every philosopher agrees CLIP solved consciousness and grounding in 2021',
      'No, because images are mathematically incapable of carrying information',
      'Only if the images are black-and-white rather than RGB',
    ],
    correctIndex: 0,
    correctExplanation:
      'Static image-caption VLMs break out of pure text-to-text circularity by linking text to visual features, satisfying one part of Harnad’s iconic-categorical-symbolic chain. However, enactivists and Harnad-style theorists note that passive datasets still lack active intervention, affordance testing, and agentive stakes.',
    teachingTakeaway:
      'VLMs bridge text-to-pixels (breaking pure text circularity), yet passive datasets still lack active enactive sensorimotor loops.',
    distractorAnalysis: {
      1: {
        trapName: 'False Consensus',
        whyTempting: 'Overstates agreement.',
        refutation: 'Grounding in passive VLMs remains fiercely contested.',
      },
      2: {
        trapName: 'Information Denial',
        whyTempting: 'Absurd.',
        refutation: 'Images obviously carry rich visual information.',
      },
      3: {
        trapName: 'Color Channel Irrelevance',
        whyTempting: 'Silly.',
        refutation: 'RGB vs. grayscale is irrelevant to philosophical grounding.',
      },
    },
  },
  {
    id: 'afs-q239',
    number: 239,
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Rescorla vs. Egan on Computational Content',
    sourceAnchor: 'Frances Egan, "Function-Theoretic Explanation and the Search for Neural Mechanisms" (2014) vs. Michael Rescorla (2015)',
    stem: 'In philosophy of computational cognitive science, how does Frances Egan’s "deflationary" view of mathematical/computational content differ from Michael Rescorla’s "realist" view?',
    options: [
      'Egan argues that computational models compute bare *mathematical functions* (e.g., integration or convolution) with cognitive/environmental content added only as an informal "explanatory gloss," whereas Rescorla holds that genuine representational content is essential to individuating the computation itself',
      'Egan claims computers cannot compute math, only emotions',
      'Rescorla denies that the visual system represents edges or depth',
      'Both agree that computation requires immaterial souls',
    ],
    correctIndex: 0,
    correctExplanation:
      'Egan treats cognitive/distal semantics ("edges", "depth") as an intentional gloss on an underlying domain-general mathematical computation. Rescorla (and Shagrir) contend that environmental representational content is built right into the computational theory’s explanatory laws.',
    teachingTakeaway:
      'Egan: Computation = pure math + explanatory gloss; Rescorla: Representational content is constitutive of computational explanation.',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Inversion',
        whyTempting: 'Nonsense.',
        refutation: 'Egan emphasizes mathematical function computation.',
      },
      2: {
        trapName: 'Inverted Rescorla',
        whyTempting: 'Tests who holds which view.',
        refutation: 'Rescorla is the *realist* about representational content in computational vision.',
      },
      3: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'Nonsense.',
        refutation: 'Both are naturalistic philosophers of cognitive science.',
      },
    },
  },
  {
    id: 'afs-q240',
    number: 240,
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Synthesis: Turing, Searle, Harnad, and Physical Computation',
    sourceAnchor: 'Suite 10 Integrative Synthesis (Turing 1950; Searle 1980/1992; Harnad 1990; Piccinini 2015)',
    stem: 'How do the three subfields of Suite 10 form a single logical dependency chain in the philosophy of AI?',
    options: [
      'Turing asks whether behavioral competence suffices for intelligence; Searle objects that formal program execution lacks intrinsic semantics; and Harnad + theories of physical computation ask what non-trivial physical implementation and world-grounding would be needed to bridge syntax to genuine meaning',
      'Turing refuted Searle in 1950, so Harnad abandoned symbol grounding in 1990',
      'Piccinini proved that physical computation is impossible without biological digestion',
      'Bender & Koller proved that Turing’s Imitation Game was actually a chess tournament',
    ],
    correctIndex: 0,
    correctExplanation:
      'Suite 10 traces a coherent dialectical arc: (1) Operational behaviorism (Turing → Blockhead → ARC-AGI); (2) The syntax-semantics barrier (Searle’s CRA → Replies → Biological Naturalism); (3) Escaping the barrier via physical implementation criteria (Chalmers/Piccinini/Shagrir) and sensorimotor/distributional grounding (Harnad → Bender & Koller vs. Piantadosi/Pavlick).',
    teachingTakeaway:
      'Suite 10 arc: Behavior (Turing) → Syntax/Semantics gap (Searle) → Physical implementation & Grounding (Piccinini/Harnad/LLM debate).',
    distractorAnalysis: {
      1: {
        trapName: 'Anachronism',
        whyTempting: 'Reverse timeline.',
        refutation: 'Turing wrote in 1950, thirty years before Searle’s 1980 CRA.',
      },
      2: {
        trapName: 'Biological Mixup',
        whyTempting: 'Digestion is Searle.',
        refutation: 'Piccinini defends medium-independent mechanistic computation.',
      },
      3: {
        trapName: 'Historical Distortion',
        whyTempting: 'Turing did write about chess.',
        refutation: 'The Imitation Game is a conversational test, not chess.',
      },
    },
  },
  {
    id: 'afs-q241',
    number: 241,
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Harnad’s "Iconic Representations"',
    sourceAnchor: 'Stevan Harnad, "The Symbol Grounding Problem", Physica D 42 (1990)',
    stem: 'In Harnad’s 1990 architecture, what is the role of "iconic representations"?',
    options: [
      'They are discrete English words stored in a dictionary',
      'They are internal analog transforms of proximal sensory projections (e.g., retinal images) that preserve rough physical similarity to objects',
      'They are abstract mathematical axioms',
      'They are binary machine instructions',
    ],
    correctIndex: 1,
    correctExplanation:
      'Iconic representations are bottom-up analog sensory copies/transforms (like raw visual or auditory contours) before categorization.',
    teachingTakeaway:
      'Iconic representations = analog sensory projections at the base of Harnad’s grounding ladder.',
    distractorAnalysis: {
      0: { trapName: 'Symbolic Level Error', whyTempting: 'English words are symbolic.', refutation: 'Words sit at the top symbolic tier, not the iconic tier.' },
      2: { trapName: 'Axiomatic Swap', whyTempting: 'Formal logic.', refutation: 'Iconic representations are analog sensory projections.' },
      3: { trapName: 'Hardware Literalism', whyTempting: 'Tech.', refutation: 'Not binary instructions.' },
    },
  },
  {
    id: 'afs-q242',
    number: 242,
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Harnad’s "Categorical Representations"',
    sourceAnchor: 'Stevan Harnad, "The Symbol Grounding Problem", Physica D 42 (1990)',
    stem: 'How do "categorical representations" bridge raw sensory icons and compositional symbols in Harnad’s model?',
    options: [
      'They erase all sensory input',
      'They memorize an English dictionary',
      'They filter raw icons through learned invariant feature detectors (e.g., neural nets) that sort variable inputs into stable categories like "horse" vs. "zebra"',
      'They assign arbitrary random numbers to pixels',
    ],
    correctIndex: 2,
    correctExplanation:
      'Categorical representations compress noisy, infinitely varying sensory icons into invariant equivalence classes ("horse" regardless of lighting or angle), providing the non-arbitrary anchor for elementary symbols.',
    teachingTakeaway:
      'Categorical representations = invariant feature-detectors connecting raw icons to discrete symbols.',
    distractorAnalysis: {
      0: { trapName: 'Absurdity', whyTempting: 'Wrong.', refutation: 'They compress, not erase, sensory input.' },
      1: { trapName: 'Circularity Return', whyTempting: 'Chinese dictionary.', refutation: 'Dictionaries stay purely symbolic.' },
      3: { trapName: 'Randomness Error', whyTempting: 'Wrong.', refutation: 'Categories track invariant real-world features.' },
    },
  },
  {
    id: 'afs-q243',
    number: 243,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Compositional Grounding ("Zebra = Horse + Stripes")',
    sourceAnchor: 'Stevan Harnad, "The Symbol Grounding Problem", Physica D 42 (1990)',
    stem: 'Once "horse" and "stripes" are grounded sensorimotorically, how does Harnad explain learning "zebra" without ever seeing one?',
    options: [
      'It is impossible—every word must be seen directly',
      'Only humans with Cartesian souls can understand "zebra"',
      'By syntactic composition ("zebra = horse & stripes"): grounded elementary symbols transmit grounding upward to Boolean/propositional compounds',
      'By memorizing random token probabilities',
    ],
    correctIndex: 2,
    correctExplanation:
      'Harnad’s hybrid system combines bottom-up connectionist grounding (for elementary categories) with top-down symbolic compositionality—so new concepts inherit grounding from already-grounded primitives.',
    teachingTakeaway:
      'Bottom-up grounding (primitives) + top-down compositionality ("horse + stripes") = grounded productivity.',
    distractorAnalysis: {
      0: { trapName: 'Naive Empiricism', whyTempting: 'Overstates grounding.', refutation: 'Harnad explicitly allows compositional grounding.' },
      1: { trapName: 'Dualism', whyTempting: 'Unrelated.', refutation: 'Harnad is a physicalist cognitive scientist.' },
      3: { trapName: 'Pure Distributionalism', whyTempting: 'LLM trope.', refutation: 'Random probabilities without grounded base tokens fail Harnad’s criterion.' },
    },
  },
  {
    id: 'afs-q244',
    number: 244,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Putnam’s 1988 Implementation Theorem',
    sourceAnchor: 'Hilary Putnam, Representation and Reality (1988), Appendix',
    stem: 'What mathematical assumption allowed Hilary Putnam (1988) to prove that any ordinary physical object (like a rock) implements any input-less Finite-State Automaton?',
    options: [
      'Every rock contains silicon microchips',
      'Physical states can be grouped into *arbitrary disjunctive equivalence classes* over a time interval without requiring counterfactual causal transitions',
      'Quantum gravity makes rocks conscious',
      'Finite-state automata have zero states',
    ],
    correctIndex: 1,
    correctExplanation:
      'Putnam used the *Principle of Continuity* and unrestricted disjunctive grouping of physical micro-states across time slices—showing that without counterfactual causal constraints, any non-static object maps onto any FSA trace.',
    teachingTakeaway:
      'Putnam’s trick: unrestricted disjunctive state-grouping + no counterfactuals = trivial pancomputationalism.',
    distractorAnalysis: {
      0: { trapName: 'Factual Absurdity', whyTempting: 'Joke.', refutation: 'Rocks lack microchips.' },
      2: { trapName: 'Panpsychism Mixup', whyTempting: 'Unrelated.', refutation: 'Putnam’s proof is pure mathematical-state mapping.' },
      3: { trapName: 'Math Error', whyTempting: 'False.', refutation: 'FSAs have non-empty state sets.' },
    },
  },
  {
    id: 'afs-q245',
    number: 245,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Piccinini on Medium Independence & Multiple Realizability',
    sourceAnchor: 'Gualtiero Piccinini, Physical Computation: A Mechanistic Account (2015), Ch. 7',
    stem: 'How does Piccinini’s concept of "medium independence" explain why the exact same algorithm can run on silicon transistors, biological neurons, or mechanical gears?',
    options: [
      'They exist outside physical spacetime',
      'The computational rules depend only on *abstract degrees of freedom* (e.g., high vs. low, 0 vs. 1, spike vs. rest) rather than the specific material substrate (silicon voltage, neural ion flux, or mechanical gears)',
      'They require psychic mediums to read',
      'They only work in a vacuum',
    ],
    correctIndex: 1,
    correctExplanation:
      'Medium independence explains *multiple realizability* in computing: a logic gate’s rule cares only about discrete/continuous differences along a state variable, whether realized in CMOS transistors, optical pulses, or biological neurons.',
    teachingTakeaway:
      'Medium-independent = rules depend on abstract state-differences, not the specific physical stuff realizing them.',
    distractorAnalysis: {
      0: { trapName: 'Platonism Error', whyTempting: 'Abstract.', refutation: 'Vehicles are concrete physical states; only the *rule-sensitivity* is medium-independent.' },
      2: { trapName: 'Pun Trap', whyTempting: 'Wordplay.', refutation: 'Medium means physical substrate.' },
      3: { trapName: 'Physics Nonsense', whyTempting: 'Silly.', refutation: 'Unrelated.' },
    },
  },
  {
    id: 'afs-q246',
    number: 246,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Piccinini vs. Searle on Intrinsic Computation',
    sourceAnchor: 'Gualtiero Piccinini, Physical Computation (2015)',
    stem: 'How does Piccinini’s mechanistic account refute Searle’s claim that "computation is in the eye of the beholder"?',
    options: [
      'By showing that teleological functional organization (e.g., designed/evolved mechanisms processing medium-independent vehicles) is an *objective* biological/engineering fact, not an arbitrary observer projection',
      'By agreeing that walls compute WordStar',
      'By proving all computation requires human consciousness',
      'By rejecting mechanistic neuroscience',
    ],
    correctIndex: 0,
    correctExplanation:
      'Unlike rocks or plaster walls, real computers and nervous systems have *intrinsic functional organization* (mechanistic components with teleological functions to manipulate vehicles)—so computation is objective even without semantics.',
    teachingTakeaway:
      'Piccinini: Functional mechanisms objectively compute; plaster walls lack computational mechanisms.',
    distractorAnalysis: {
      1: { trapName: 'Triviality Trap', whyTempting: 'Opposite.', refutation: 'Piccinini explicitly blocks wall-WordStar triviality.' },
      2: { trapName: 'Searlean Drift', whyTempting: 'Consciousness.', refutation: 'Piccinini’s account is non-conscious and non-semantic.' },
      3: { trapName: 'Self-Contradiction', whyTempting: 'Wrong.', refutation: 'Piccinini is a champion of mechanistic neuroscience.' },
    },
  },
  {
    id: 'afs-q247',
    number: 247,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Shagrir’s Simultaneous Implementation Argument',
    sourceAnchor: 'Oron Shagrir, "Why We View the Brain as a Computer", Synthese 153 (2006) & The Nature of Physical Computation (2022)',
    stem: 'In Shagrir’s famous logic-gate example, why does a single physical gate with voltage thresholds (0–2V vs. 5–10V) show that non-semantic mechanistic accounts are incomplete?',
    options: [
      'Because the gate has no physical parts',
      'Because the gate’s voltage table simultaneously satisfies *both* an AND-gate (if 5–10V = 1) and an OR-gate (if 0–2V = 1)—so only semantic/representational content tells us which Boolean function it computes',
      'Because voltage cannot be measured',
      'Because AND-gates and OR-gates are logically identical',
    ],
    correctIndex: 1,
    correctExplanation:
      'A physical threshold device (output high iff both inputs high) is an AND gate under positive logic and an OR gate under negative logic. Shagrir argues representational/semantic mapping (what voltages stand for) is therefore needed to individuate the computation.',
    teachingTakeaway:
      'Shagrir’s gate: Same physical voltages = AND (positive logic) OR OR (negative logic) → computation needs semantic individuation.',
    distractorAnalysis: {
      0: { trapName: 'Falsehood', whyTempting: 'Nonsense.', refutation: 'It is a physical silicon gate.' },
      2: { trapName: 'Measurement Denial', whyTempting: 'Silly.', refutation: 'Voltages are trivially measurable.' },
      3: { trapName: 'Logic Error', whyTempting: 'De Morgan’s laws relate them via negation, they aren’t identical.', refutation: 'AND and OR are distinct truth functions.' },
    },
  },
  {
    id: 'afs-q248',
    number: 248,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Bender & Koller’s Formal Definition of "Meaning"',
    sourceAnchor: 'Emily M. Bender & Alexander Koller, "Climbing towards NLU", ACL (2020)',
    stem: 'In Bender & Koller (2020), how do they formally define *meaning* (M) as a relation involving linguistic form (E)?',
    options: [
      'M = the conditional probability P(next_token | context)',
      'M = the number of parameters in a neural network',
      'M ⊆ E × I — a relation between linguistic expressions (E) and *communicative intents* (I) anchored in a shared external world',
      'M = cosine similarity between Word2Vec embeddings',
    ],
    correctIndex: 2,
    correctExplanation:
      'Bender & Koller formalize meaning as the relation between expressions (E) and speakers’ communicative intents (I) grounded in shared world-context—arguing that a learner observing only E (form) cannot uniquely recover M.',
    teachingTakeaway:
      'Bender & Koller: Form (E) alone cannot recover Meaning (E × I relation to communicative intent & world).',
    distractorAnalysis: {
      0: { trapName: 'Form-Only Confusion', whyTempting: 'LLM training objective.', refutation: 'Next-token probability models pure form E, not E × I.' },
      1: { trapName: 'Scale Fallacy', whyTempting: 'Parameter count.', refutation: 'Scale doesn’t define meaning.' },
      3: { trapName: 'Distributional Trap', whyTempting: 'Word2Vec.', refutation: 'Cosine similarity is intra-form geometry.' },
    },
  },
  {
    id: 'afs-q249',
    number: 249,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Stochastic Parrots (Bender, Gebru, McMillan-Major, Shmitchell)',
    sourceAnchor: 'Bender, Gebru, McMillan-Major & Shmitchell, "On the Dangers of Stochastic Parrots", FAccT (2021)',
    stem: 'Why do Bender et al. (2021) warn that human tendency to attribute meaning to fluent LLM text is dangerous?',
    options: [
      'Because humans project *coherence and communicative intent* onto probabilistic text stitching ("stochastic parrots"), risking over-trust in fabricated, biased, or ungrounded outputs',
      'Because LLMs actually feel offended when called parrots',
      'Because LLMs cannot generate grammatical English sentences',
      'Because training data contains no human biases',
    ],
    correctIndex: 0,
    correctExplanation:
      'Humans naturally interpret fluent language as coming from a mind with communicative intent. When an ungrounded statistical model stitches plausible-sounding prose, users mistake surface fluency for verified truth or genuine understanding.',
    teachingTakeaway:
      'Stochastic Parrot risk: Human listeners supply the meaning, over-trusting fluent statistical form.',
    distractorAnalysis: {
      1: { trapName: 'Anthropomorphism', whyTempting: 'Joke.', refutation: 'Stochastic parrots have no feelings.' },
      2: { trapName: 'Empirical Falsehood', whyTempting: 'Wrong.', refutation: 'LLMs excel at grammatical fluency—that’s the very source of the illusion!' },
      3: { trapName: 'Inverted Thesis', whyTempting: 'Opposite.', refutation: 'The paper specifically highlights encoded social biases.' },
    },
  },
  {
    id: 'afs-q250',
    number: 250,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Piantadosi & Hill: Conceptual-Role vs. Reference',
    sourceAnchor: 'Steven T. Piantadosi & Felix Hill, "Meaning without Reference in Large Language Models" (2022)',
    stem: 'Which classical philosophical tradition do Piantadosi & Hill invoke to argue that LLMs can possess *meaning without external reference*?',
    options: [
      'Cartesian substance dualism',
      'Inferential / Conceptual-Role Semantics (and Fregean *sense* vs. *reference*): concepts gain meaning from their systematic inferential relations to other concepts',
      'Strict Skinnerian behaviorism',
      'Naive Lockean pictographs',
    ],
    correctIndex: 1,
    correctExplanation:
      'Piantadosi & Hill distinguish *sense/conceptual role* from *external reference*: many concepts (e.g., "democracy," "imaginary number") are understood via their inferential web, which distributional LLMs capture in activation geometry.',
    teachingTakeaway:
      'Piantadosi & Hill lean on Conceptual-Role Semantics: rich internal inferential structure IS a real kind of meaning.',
    distractorAnalysis: {
      0: { trapName: 'Dualism', whyTempting: 'Unrelated.', refutation: 'They are computational cognitive scientists.' },
      2: { trapName: 'Behaviorism', whyTempting: 'Wrong.', refutation: 'Conceptual-role semantics is internalist/structural, not Skinnerian stimulus-response.' },
      3: { trapName: 'Empiricist Caricature', whyTempting: 'Wrong.', refutation: 'Not Lockean pictographs.' },
    },
  },
  {
    id: 'afs-q251',
    number: 251,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Lakoff & Johnson’s Conceptual Metaphor Theory',
    sourceAnchor: 'George Lakoff & Mark Johnson, Metaphors We Live By (1980) & Philosophy in the Flesh (1999)',
    stem: 'How does Lakoff & Johnson’s embodied semantics support Harnad’s Symbol Grounding skepticism about disembodied abstract AI?',
    options: [
      'It claims even abstract concepts ("time is money", "affection is warmth", "more is up") are grounded in *bodily image-schemas* and sensorimotor experience rather than disembodied logic',
      'It claims metaphors are purely decorative poetry with no cognitive role',
      'It argues only mathematicians understand metaphors',
      'It proves symbolic GOFAI rules explain all metaphors easily',
    ],
    correctIndex: 0,
    correctExplanation:
      'Lakoff & Johnson argue human abstract reasoning is scaffolded by embodied sensorimotor image-schemas (container, path, balance), suggesting disembodied text systems lack the bodily anchors underlying human conceptual structure.',
    teachingTakeaway:
      'Embodied semantics: Even abstract thought is built from bodily sensorimotor schemas.',
    distractorAnalysis: {
      1: { trapName: 'Classical Rhetoric Error', whyTempting: 'Traditional view.', refutation: 'Lakoff & Johnson revolutionized linguistics by showing metaphor is *conceptual*, not mere ornament.' },
      2: { trapName: 'Elitist Distortion', whyTempting: 'Absurd.', refutation: 'Everyday speakers use conceptual metaphors constantly.' },
      3: { trapName: 'GOFAI Reversal', whyTempting: 'Opposite.', refutation: 'Lakoff & Johnson strongly critique disembodied GOFAI.' },
    },
  },
  {
    id: 'afs-q252',
    number: 252,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Gärdenfors’s Conceptual Spaces',
    sourceAnchor: 'Peter Gärdenfors, Conceptual Spaces: The Geometry of Thought (2000)',
    stem: 'Where does Peter Gärdenfors’s "Conceptual Spaces" framework sit between Harnad’s connectionist detectors and symbolic AI?',
    options: [
      'It models concepts as *convex geometric regions* in quality dimensions (color, taste, spatial shape), bridging sub-conceptual neural signals and discrete symbolic labels',
      'It eliminates geometry in favor of English prose',
      'It proves neural networks cannot represent colors',
      'It equates concepts with Cartesian souls',
    ],
    correctIndex: 0,
    correctExplanation:
      'Gärdenfors proposes three cognitive levels—subconceptual (connectionist), conceptual (geometric quality spaces with convex regions for natural kinds), and symbolic—providing a mathematical bridge for symbol grounding.',
    teachingTakeaway:
      'Gärdenfors: Convex regions in geometric quality spaces bridge raw neural activation and discrete symbols.',
    distractorAnalysis: {
      1: { trapName: 'Inverted Method', whyTempting: 'Opposite.', refutation: 'Geometry IS Gärdenfors’s core tool.' },
      2: { trapName: 'Empirical Falsehood', whyTempting: 'Wrong.', refutation: 'Color space is his flagship example.' },
      3: { trapName: 'Dualism', whyTempting: 'Unrelated.', refutation: 'Strictly naturalistic.' },
    },
  },
  {
    id: 'afs-q253',
    number: 253,
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Othello-GPT & Internal World Models',
    sourceAnchor: 'Kenneth Li et al., ICLR (2023) & Neel Nanda et al. (2023)',
    stem: 'Why did the "Othello-GPT" findings (Li et al. 2023; Nanda et al. 2023) become a major flashpoint in the Symbol Grounding / LLM Meaning debate?',
    options: [
      'A transformer trained *only* on legal move transcripts (pure sequential form, never shown a board) spontaneously formed an internal linear representation of the 8×8 board state that causally governed its move predictions',
      'Othello-GPT grew physical arms to move plastic tiles',
      'Othello-GPT failed to learn legal moves without camera inputs',
      'Nanda proved Othello-GPT only memorized the entire game tree as a lookup table',
    ],
    correctIndex: 0,
    correctExplanation:
      'Othello-GPT challenged strict Bender-Koller skepticism by showing next-token prediction over pure symbolic sequences can compress into an emergent, causally efficacious internal *world model* (the hidden board state)—though skeptics note a closed deterministic board game is far simpler than open physical reality.',
    teachingTakeaway:
      'Othello-GPT: Pure sequence prediction CAN induce causal internal world-models—though closed games ≠ open physical grounding.',
    distractorAnalysis: {
      1: { trapName: 'Robotics Fiction', whyTempting: 'Silly.', refutation: 'It is a pure sequence transformer.' },
      2: { trapName: 'Empirical Falsehood', whyTempting: 'Opposite.', refutation: 'It achieved near-100% legal move accuracy from text moves alone.' },
      3: { trapName: 'Inverted Finding', whyTempting: 'Nanda’s result.', refutation: 'Nanda actually found clean *linear* representations of "mine vs. yours" board states, refuting pure memorization.' },
    },
  },
  {
    id: 'afs-q254',
    number: 254,
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Molnar & Chalmers on World-Modeling vs. Grounding',
    sourceAnchor: 'Contemporary AI Philosophy (2023–2026); cf. Chalmers (2023) & Raphaël Millière',
    stem: 'If an LLM builds an accurate internal structural model of spatial or temporal relations from text alone (e.g., Gurnee & Tegmark 2024 world maps), what still separates *structural isomorphism* from *referential grounding*?',
    options: [
      'Structural isomorphism captures *relations among nodes* (relative distances between cities), whereas referential grounding requires *causal/perceptual anchoring* fixing which real-world entities those nodes actually denote (avoiding Twin-Earth/permuted-map ambiguity)',
      'Nothing—structural isomorphism is logically identical to consciousness',
      'Space and time cannot be represented in vectors',
      'Only GPS satellites can ground spatial maps',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even a perfect relational map inside a black box is invariant under global rotations/permutations (Newman’s problem / Putnam’s model-theoretic argument) until causally anchored to actual external objects via perception or human interpreters.',
    teachingTakeaway:
      'Structural isomorphism fixes internal geometry; referential grounding fixes *which real world* the map points to.',
    distractorAnalysis: {
      1: { trapName: 'Conflation', whyTempting: 'Overstates.', refutation: 'Isomorphism doesn’t entail consciousness or reference.' },
      2: { trapName: 'Empirical Falsehood', whyTempting: 'Wrong.', refutation: 'Gurnee & Tegmark (2024) showed LLMs do encode linear space/time probes.' },
      3: { trapName: 'Hardware Literalism', whyTempting: 'Silly.', refutation: 'Biological vision grounds spatial maps without GPS.' },
    },
  },
  {
    id: 'afs-q255',
    number: 255,
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Transduction vs. Computation',
    sourceAnchor: 'Zenon Pylyshyn (1984) & Stevan Harnad (1990)',
    stem: 'In cognitive science, why is a *transducer* (like a retina or microphone) essential for escaping pure intra-symbolic circularity?',
    options: [
      'A transducer converts continuous non-symbolic physical energy (photons, pressure waves) into internal neural/computational signals, anchoring symbols to causal world contact',
      'A transducer deletes all sensory information',
      'A transducer translates English into French',
      'A transducer is a type of infinite Turing tape',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pylyshyn and Harnad highlight transduction as the boundary where analog physical energy from the environment is causally converted into internal informational vehicles.',
    teachingTakeaway:
      'Transduction = physical energy → internal signal; the causal bridge from world to mind.',
    distractorAnalysis: {
      1: { trapName: 'Opposite', whyTempting: 'Wrong.', refutation: 'It captures and converts energy.' },
      2: { trapName: 'Translation Mixup', whyTempting: 'Similar prefix "trans-."', refutation: 'Translation stays within language.' },
      3: { trapName: 'Math Confusion', whyTempting: 'Turing.', refutation: 'Transducers are physical input devices.' },
    },
  },
  {
    id: 'afs-q256',
    number: 256,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Analog vs. Digital Computation',
    sourceAnchor: 'Gualtiero Piccinini (2015) & Corey Maley (2011)',
    stem: 'How does Piccinini distinguish *digital* computation from *analog* computation?',
    options: [
      'Digital computation manipulates discrete digits/letters with finite precision, whereas analog computation manipulates continuous real-valued physical variables whose dynamics directly mirror mathematical differential equations',
      'Digital computers use electricity, whereas analog computers use water',
      'Analog computation is impossible in physics',
      'Digital computation cannot approximate differential equations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Digital vs. analog is about *discrete digits* vs. *continuous physical magnitudes*, not electricity vs. water (electronic analog computers exist, and hydraulic digital computers exist!).',
    teachingTakeaway:
      'Digital = discrete digits; Analog = continuous magnitudes—independent of whether the medium is electric or hydraulic.',
    distractorAnalysis: {
      1: { trapName: 'Substrate Fallacy', whyTempting: 'Common intuition.', refutation: 'Both can be electronic or mechanical.' },
      2: { trapName: 'Factual Error', whyTempting: 'Absurd.', refutation: 'Slide rules and op-amp integrators are real analog computers.' },
      3: { trapName: 'Numerical Methods Error', whyTempting: 'False.', refutation: 'Digital computers routinely approximate ODEs/PDEs.' },
    },
  },
  {
    id: 'afs-q257',
    number: 257,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Neural Computation: Digital, Analog, or Sui Generis?',
    sourceAnchor: 'Gualtiero Piccinini & Sonya Bahar, "Neural Computation and the Computational Theory of Cognition", Cognitive Science (2013)',
    stem: 'According to Piccinini & Bahar (2013), what kind of computation do biological neural spike trains perform?',
    options: [
      'Purely binary digital computation identical to x86 CPUs',
      'Purely continuous analog computation with zero discrete events',
      '*Sui generis* neural computation: neither purely digital nor purely analog, because spike timing combines all-or-none discrete action potentials with continuous firing rates and analog dendritic integration',
      'No computation of any kind',
    ],
    correctIndex: 2,
    correctExplanation:
      'Piccinini & Bahar argue neural spike trains are *sui generis* (hybrid): action potentials are discrete all-or-none events (unlike pure analog), yet they lack fixed clock-cycles or symbolic digital alphabets (unlike standard digital computers).',
    teachingTakeaway:
      'Piccinini & Bahar: Neural computation is *sui generis*—mixing discrete spikes with continuous timing/rates.',
    distractorAnalysis: {
      0: { trapName: 'CPU Metaphor Trap', whyTempting: 'Common oversimplification.', refutation: 'Neurons lack digital clocks and Boolean registers.' },
      1: { trapName: 'Pure Analog Trap', whyTempting: 'Ignores spikes.', refutation: 'Action potentials are thresholded discrete events.' },
      3: { trapName: 'Anti-Computationalism', whyTempting: 'Gibson/extreme enactivism.', refutation: 'Piccinini defends neural computation.' },
    },
  },
  {
    id: 'afs-q258',
    number: 258,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Putnam’s Model-Theoretic Argument & Grounding',
    sourceAnchor: 'Hilary Putnam, Reason, Truth and History (1981), Ch. 2',
    stem: 'How does Putnam’s "Permutation / Model-Theoretic Argument" reinforce the Symbol Grounding Problem?',
    options: [
      'Any formal theory or language whose constraints are purely internal/theoretical admits infinitely many unintended reference mappings ("cat" mapped to "cherry"), proving internal formal coherence alone cannot pin down external reference',
      'It proves that cats are actually cherries',
      'It shows English has no grammar',
      'It proves Turing machines can solve the Halting Problem',
    ],
    correctIndex: 0,
    correctExplanation:
      'Putnam’s permutation theorem demonstrates that truth-values of all sentences can be preserved while permuting what words refer to—showing *non-formal causal/operational constraints* are required to fix reference.',
    teachingTakeaway:
      'Putnam’s permutation theorem: Formal constraints alone never uniquely fix what symbols refer to.',
    distractorAnalysis: {
      1: { trapName: 'Literal Absurdity', whyTempting: 'Uses Putnam’s example.', refutation: 'Putnam uses cat/cherry to show formal constraints fail to rule out absurd interpretations.' },
      2: { trapName: 'Linguistic Nonsense', whyTempting: 'Wrong.', refutation: 'Irrelevant.' },
      3: { trapName: 'Computability Falsehood', whyTempting: 'Halting Problem is undecidable.', refutation: 'Unrelated.' },
    },
  },
  {
    id: 'afs-q259',
    number: 259,
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Grounding in Tool-Using / Agentic LLMs',
    sourceAnchor: 'Contemporary AI Philosophy (2024–2026); cf. Schick et al. / Millière',
    stem: 'When an LLM agent executes real Python code in a sandbox, queries live web APIs, and observes error tracebacks to revise its plan, how does this affect the Symbol Grounding debate?',
    options: [
      'It introduces *active causal feedback loops* with an external environment (closing part of Harnad’s action-perception loop in digital/software space), though critics debate whether digital API environments confer genuine physical-world grounding or biological normativity',
      'It immediately gives the LLM human pain qualia',
      'It makes the LLM a pure lookup table',
      'It proves Searle’s Chinese Room was about web browsers',
    ],
    correctIndex: 0,
    correctExplanation:
      'Tool-using agents move beyond static text prediction into closed-loop action-observation cycles (acting on an interpreter/environment and receiving causal feedback). Whether digital feedback suffices for semantic grounding without physical embodiment remains a live 2024–2026 frontier.',
    teachingTakeaway:
      'Agentic tool-use adds genuine causal action-feedback loops, shifting the grounding debate from static text to digital vs. physical embodiment.',
    distractorAnalysis: {
      1: { trapName: 'Sentience Leap', whyTempting: 'Conflates agency with qualia.', refutation: 'Tool use does not imply phenomenal pain.' },
      2: { trapName: 'Backward Regression', whyTempting: 'Wrong.', refutation: 'Closed-loop tool execution is the opposite of a static lookup table.' },
      3: { trapName: 'Anachronism', whyTempting: '1980 had no web browsers.', refutation: 'Anachronistic.' },
    },
  },
  {
    id: 'afs-q260',
    number: 260,
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Amodal vs. Modal Symbols',
    sourceAnchor: 'Lawrence Barsalou (1999) & Jerry Fodor (1975)',
    stem: 'What makes Fodor’s Mentalese symbols "amodal" compared to Barsalou’s "modal" perceptual symbols?',
    options: [
      'Amodal symbols are arbitrary, abstract tokens stripped of sensory format (like the word "dog" looking nothing like a dog), whereas modal symbols retain analog traces of visual, auditory, or motor cortical states',
      'Amodal symbols are always spoken aloud',
      'Modal symbols only exist in logic textbooks',
      'Amodal symbols cannot be combined in sentences',
    ],
    correctIndex: 0,
    correctExplanation:
      'Amodal = arbitrary format independent of sensory modality; Modal = grounded in sensory-motor brain modalities.',
    teachingTakeaway:
      'Amodal = arbitrary abstract token (Fodor); Modal = sensory-motor simulation (Barsalou).',
    distractorAnalysis: {
      1: { trapName: 'Speech Trap', whyTempting: 'Spoken words are auditory.', refutation: 'Spoken words are still arbitrary/amodal signs relative to meaning.' },
      2: { trapName: 'Modal Logic Confusion', whyTempting: '"Modal" appears in modal logic (necessity/possibility).', refutation: 'In cognitive science, "modal" means sensory modality (vision, touch, motor).' },
      3: { trapName: 'Compositionality Error', whyTempting: 'Opposite.', refutation: 'Fodor champions amodal symbols *precisely* for compositionality.' },
    },
  },
  {
    id: 'afs-q261',
    number: 261,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Quine’s "Gavagai" & Indeterminacy of Reference',
    sourceAnchor: 'W. V. O. Quine, Word and Object (1960), Ch. 2',
    stem: 'How does Quine’s "Gavagai" thought experiment challenge naive causal-pointing solutions to the Symbol Grounding Problem?',
    options: [
      'Even when a speaker points at a passing rabbit and says "Gavagai," sensory stimulation underdetermines whether the term means "rabbit," "undetached rabbit part," or "rabbit-stage"—showing even embodied pointing leaves reference partially indeterminate without rich conceptual/behavioral holism',
      'It proves rabbits do not exist',
      'It shows cameras instantly fix exact metaphysical reference',
      'It defends Cartesian innate ideas',
    ],
    correctIndex: 0,
    correctExplanation:
      'Quine’s *inscrutability of reference* shows that even *with* physical sensors and pointing (the Robot Reply), raw stimulus-response pairs underdetermine ontology—reinforcing why grounding requires structured conceptual/action frameworks.',
    teachingTakeaway:
      'Quine’s Gavagai: Even pointing at a real rabbit underdetermines reference without structured behavioral/conceptual apparatus.',
    distractorAnalysis: {
      1: { trapName: 'Anti-Realism Caricature', whyTempting: 'Silly.', refutation: 'Quine is a naturalist realist.' },
      2: { trapName: 'Inverted Thesis', whyTempting: 'Opposite of Quine.', refutation: 'Cameras only record proximal stimuli, which is Quine’s exact problem.' },
      3: { trapName: 'Rationalist Swap', whyTempting: 'Chomsky, not Quine.', refutation: 'Quine is an empiricist/naturalist.' },
    },
  },
  {
    id: 'afs-q262',
    number: 262,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Fodor & Pylyshyn’s Systematicity Argument',
    sourceAnchor: 'Jerry Fodor & Zenon Pylyshyn, "Connectionism and Cognitive Architecture", Cognition 28 (1988)',
    stem: 'Why did Fodor & Pylyshyn argue that classical combinatorial symbols (not pure unstructured neural nets) are needed for *systematicity* of thought?',
    options: [
      'Any cognitive system that can understand "John loves Mary" can systematically understand "Mary loves John"—which follows naturally from *constituent syntactic structure* (combinatorial symbols), unlike ungrounded atomic associations',
      'Because neural networks cannot store numbers',
      'Because humans only think in alphabetical order',
      'Because systematicity means never making errors',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor & Pylyshyn’s classic challenge: productivity and systematicity require compositional constituent structure—motivating Harnad’s *hybrid* (connectionist grounding + symbolic composition) rather than pure connectionism.',
    teachingTakeaway:
      'Systematicity ("John loves Mary" ↔ "Mary loves John") motivates compositional symbolic structure atop grounded primitives.',
    distractorAnalysis: {
      1: { trapName: 'Factual Error', whyTempting: 'Wrong.', refutation: 'Neural nets obviously store numerical weights.' },
      2: { trapName: 'Literalism', whyTempting: 'Silly.', refutation: 'Unrelated.' },
      3: { trapName: 'Perfectionism Error', whyTempting: 'Wordplay.', refutation: 'Systematicity means structural symmetry of thought capacities.' },
    },
  },
  {
    id: 'afs-q263',
    number: 263,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Lake & Baroni on Compositional Generalization in Neural Nets',
    sourceAnchor: 'Brenden Lake & Marco Baroni, "Generalization without Systematicity" (ICML 2018) & Nature (2023)',
    stem: 'What did Lake & Baroni’s SCAN benchmark (2018) and subsequent meta-learning work (2023) reveal about Fodor & Pylyshyn’s systematicity challenge in modern deep learning?',
    options: [
      'Standard seq2seq neural networks often failed zero-shot compositional generalization (e.g., knowing "jump" and "walk twice" yet failing "jump twice"), though meta-learning for compositionality (MLC, 2023) showed neural architectures *can* acquire human-like systematicity with the right inductive training',
      'Neural networks always had 100% systematicity in 2018',
      'Transformers can never combine two words',
      'Lake & Baroni proved connectionism is physically impossible',
    ],
    correctIndex: 0,
    correctExplanation:
      'SCAN exposed brittle out-of-distribution compositionality in vanilla neural nets; Lake & Baroni (Nature 2023) later demonstrated that meta-learning compositional priors enables neural networks to generalize systematically.',
    teachingTakeaway:
      '2018 SCAN showed brittle neural compositionality; 2023 MLC showed meta-learned priors can induce systematicity in neural nets.',
    distractorAnalysis: {
      1: { trapName: 'Inverted 2018 Result', whyTempting: 'Tests careful reading.', refutation: '2018 SCAN showed dramatic *failures*.' },
      2: { trapName: 'Absurd Exaggeration', whyTempting: 'False.', refutation: 'Transformers routinely combine words.' },
      3: { trapName: 'Inverted Conclusion', whyTempting: 'Opposite of 2023 Nature paper.', refutation: 'They showed *how* neural nets can achieve systematicity.' },
    },
  },
  {
    id: 'afs-q264',
    number: 264,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Fresko & Wolf on Epistemic vs. Ontic Computation',
    sourceAnchor: 'Nir Fresco, Physical Computation and Cognitive Science (2014)',
    stem: 'In debates over physical computation, what is the difference between an *ontic* (realist) account and an *epistemic/perspectivalist* account?',
    options: [
      'Ontic accounts (Chalmers, Piccinini) hold that whether a system computes X is an observer-independent fact about its physical causal/mechanistic structure, whereas perspectivalist accounts hold computation depends at least partly on an observer’s explanatory model',
      'Ontic accounts claim only gods compute',
      'Epistemic accounts deny physics exists',
      'Both agree rocks compute WordStar',
    ],
    correctIndex: 0,
    correctExplanation:
      'This taxonomy structures modern philosophy of computation: ontic realists ground computation in objective physical/mechanistic properties; perspectivalists (e.g., Dewhurst, Coelho Mollo, or Searle’s strong version) tie computational individuation to scientific modeling practices.',
    teachingTakeaway:
      'Ontic = computation is objectively in the hardware; Perspectivalist = computation partly depends on explanatory framing.',
    distractorAnalysis: {
      1: { trapName: 'Theological Nonsense', whyTempting: 'Unrelated.', refutation: '"Ontic" means "pertaining to real physical existence."' },
      2: { trapName: 'Anti-Realism Caricature', whyTempting: 'Wrong.', refutation: 'Perspectivalists are scientific realists about physical hardware.' },
      3: { trapName: 'Triviality Collapse', whyTempting: 'Wrong.', refutation: 'Ontic accounts specifically defeat rock-WordStar triviality.' },
    },
  },
  {
    id: 'afs-q265',
    number: 265,
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Coelho Mollo & Millière on Vector Grounding in LLMs',
    sourceAnchor: 'Dimitri Coelho Mollo & Raphaël Millière, "The Vector Grounding Problem" (arXiv 2023 / Phil. Studies 2025)',
    stem: 'How do Dimitri Coelho Mollo and Raphaël Millière reframe Harnad’s 1990 problem as the "Vector Grounding Problem" for deep learning?',
    options: [
      'They distinguish *referential grounding* (world-directed aboutness), *sensorimotor grounding*, *communicative grounding*, and *epistemic grounding*—arguing RLHF and multimodal alignment can establish partial *world-directed* grounding in continuous vector spaces without classical GOFAI symbols',
      'They prove vectors have zero mathematical meaning',
      'They argue RLHF gives LLMs biological stomachs',
      'They claim only LISP symbols can ever be grounded',
    ],
    correctIndex: 0,
    correctExplanation:
      'Coelho Mollo & Millière’s *Vector Grounding Problem* updates Harnad for transformers: instead of discrete amodal symbols, we must ask how continuous activation vectors acquire *world-directed* (referential/truth-tracking) grounding—and they argue world-involving training signals (RLHF, multimodal sensors) can supply partial grounding.',
    teachingTakeaway:
      'Vector Grounding Problem (Coelho Mollo & Millière): Breaks "grounding" into 5 distinct dimensions for continuous neural architectures.',
    distractorAnalysis: {
      1: { trapName: 'Math Denial', whyTempting: 'Silly.', refutation: 'Obviously false.' },
      2: { trapName: 'Searlean Joke', whyTempting: 'Absurd.', refutation: 'Digestion is Searle’s metaphor.' },
      3: { trapName: 'GOFAI Nostalgia', whyTempting: 'Opposite.', refutation: 'They analyze continuous vector spaces.' },
    },
  },
  {
    id: 'afs-q266',
    number: 266,
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Why Dictionaries Are Circular',
    sourceAnchor: 'Stevan Harnad (1990)',
    stem: 'Why can’t a monolingual English speaker learn what "apple" means solely by looking up words in a dictionary of a completely unknown alien language?',
    options: [
      'Because every definition just points to *more* uninterpreted symbols in the same closed system—never breaking out to sensory experience of apples',
      'Because alien dictionaries are printed too small',
      'Because apples have no physical shape',
      'Because dictionaries only contain verbs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Without at least some terms anchored outside the symbol system (via sensory/causal experience), symbolic definitions form a closed, ungrounded loop.',
    teachingTakeaway:
      'Symbol-to-symbol definitions are circular unless anchored at the bottom by non-symbolic world contact.',
    distractorAnalysis: {
      1: { trapName: 'Physical Quibble', whyTempting: 'Joke.', refutation: 'Irrelevant.' },
      2: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'False.' },
      3: { trapName: 'Grammar Falsehood', whyTempting: 'Wrong.', refutation: 'Dictionaries contain all parts of speech.' },
    },
  },
  {
    id: 'afs-q267',
    number: 267,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Cangelosi & Harnad on Robotic Symbol Grounding',
    sourceAnchor: 'Angelo Cangelosi & Stevan Harnad, "The Adaptive Advantage of Symbolic Theft over Sensorimotor Toil", Evolution of Communication (2001)',
    stem: 'What do Angelo Cangelosi and Stevan Harnad mean by "symbolic theft" vs. "sensorimotor toil"?',
    options: [
      'Stealing copyrighted AI weights from competitors',
      'Sensorimotor toil is slow trial-and-error learning directly from the environment, whereas *symbolic theft* lets agents rapidly acquire new grounded categories via linguistic combination once basic primitives are grounded',
      'Sensorimotor toil means manual factory labor',
      'Symbolic theft proves grounding is impossible',
    ],
    correctIndex: 1,
    correctExplanation:
      'In simulated evolutionary robotics, Cangelosi & Harnad showed that agents who first ground basic categories via *sensorimotor toil* can then exploit *symbolic theft* (learning from others’ descriptions) to massively outperform pure trial-and-error learners.',
    teachingTakeaway:
      'Sensorimotor toil grounds the base vocabulary; symbolic theft rapidly scales knowledge through language.',
    distractorAnalysis: {
      0: { trapName: 'IP Law Literalism', whyTempting: 'Modern AI copyright news.', refutation: '2001 cognitive science term for linguistic learning.' },
      2: { trapName: 'Economics Literalism', whyTempting: 'Play on "toil."', refutation: 'Means embodied trial-and-error learning.' },
      3: { trapName: 'Inverted Result', whyTempting: 'Opposite.', refutation: 'Symbolic theft *relies* on grounded primitives.' },
    },
  },
  {
    id: 'afs-q268',
    number: 268,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Church-Turing Thesis vs. Physical Church-Turing Thesis',
    sourceAnchor: 'Gualtiero Piccinini (2015) & B. Jack Copeland',
    stem: 'What crucial distinction separates the mathematical *Church-Turing Thesis* from the *Physical Church-Turing Thesis* (PCTT)?',
    options: [
      'The mathematical thesis defines *effective human-calculable functions* (captured by Turing machines), whereas the PCTT is a bold empirical claim that *no physical process in our universe* can compute a function non-Turing-computably (hypercomputation)',
      'Alan Turing rejected both theses',
      'The PCTT claims only biological brains can compute arithmetic',
      'They are identical theorems of pure set theory',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mathematical Church-Turing is about formal human algorithmics; the Physical Church-Turing Thesis is an empirical physical conjecture about what physical nature can compute—contested by speculative hypercomputation proposals.',
    teachingTakeaway:
      'Math Church-Turing = algorithmic calculability; Physical Church-Turing = no physical hypercomputers exist in nature.',
    distractorAnalysis: {
      1: { trapName: 'Historical Error', whyTempting: 'Wrong.', refutation: 'Turing co-founded the thesis.' },
      2: { trapName: 'Biological Chauvinism', whyTempting: 'False.', refutation: 'PCTT applies to all physical systems.' },
      3: { trapName: 'Conflation', whyTempting: 'Easy trap.', refutation: 'The physical thesis is empirical, not a theorem of set theory.' },
    },
  },
  {
    id: 'afs-q269',
    number: 269,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Searle’s "Syntax Is Not Intrinsic" vs. Piccinini',
    sourceAnchor: 'John Searle (1992) vs. Gualtiero Piccinini (2015)',
    stem: 'If Piccinini’s mechanistic vehicles are *non-semantic*, why doesn’t Searle’s "wall implements WordStar" objection defeat Piccinini?',
    options: [
      'Because Piccinini requires *functional mechanisms* whose parts have objective teleological functions to process medium-independent vehicles—something a plaster wall lacks, even without bringing in semantic meaning',
      'Because Piccinini agrees walls run WordStar',
      'Because Piccinini relies on Cartesian souls',
      'Because walls have no atoms',
    ],
    correctIndex: 0,
    correctExplanation:
      'Piccinini shows you don’t need semantic content to block triviality: mechanistic *teleological function* (organized components working together to transform medium-independent vehicles) objectively separates a CPU or cortex from a plaster wall.',
    teachingTakeaway:
      'Piccinini blocks Searle’s wall via objective *mechanistic teleology*, without needing semantic meanings first.',
    distractorAnalysis: {
      1: { trapName: 'Inverted View', whyTempting: 'Wrong.', refutation: 'Piccinini rejects pancomputationalism.' },
      2: { trapName: 'Dualism', whyTempting: 'Absurd.', refutation: 'Strictly physicalist.' },
      3: { trapName: 'Physics Absurdity', whyTempting: 'Silly.', refutation: 'Walls have atoms.' },
    },
  },
  {
    id: 'afs-q270',
    number: 270,
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Dennett’s "Real Patterns" & Physical Computation',
    sourceAnchor: 'Daniel C. Dennett, "Real Patterns", Journal of Philosophy 88 (1991)',
    stem: 'How does Dennett’s ontology of "Real Patterns" offer an intermediate stance between strict ontic computational realism and Searlean observer-relativity?',
    options: [
      'A computational description is real whenever it achieves *dramatic data compression* (predictive gain above noise) over micro-physical description—so a laptop running WordStar exhibits an objective real pattern, whereas a wall’s thermal noise does not',
      'All physical patterns are purely imaginary hallucinations',
      'Only patterns visible under a microscope are real',
      'Data compression proves panpsychism',
    ],
    correctIndex: 0,
    correctExplanation:
      'Using algorithmic information theory (Kolmogorov compression), Dennett argues real patterns exist objectively whenever higher-level descriptions compress physical behavior better than bit-by-bit microphysics—ruling out arbitrary rock-mappings while avoiding metaphysical essentialism.',
    teachingTakeaway:
      'Dennett’s Real Patterns: Compression-based realism separates genuine computation (high predictive compression) from trivial wall-mappings.',
    distractorAnalysis: {
      1: { trapName: 'Anti-Realist Caricature', whyTempting: 'Critics call Dennett instrumentalist.', refutation: 'Dennett calls his view "mild realism" via objective compression.' },
      2: { trapName: 'Scale Chauvinism', whyTempting: 'Wrong.', refutation: 'Real patterns exist at macro-behavioral levels.' },
      3: { trapName: 'Panpsychism Mixup', whyTempting: 'Unrelated.', refutation: 'Compression has nothing to do with panpsychism.' },
    },
  },
  {
    id: 'afs-q271',
    number: 271,
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Distributional Hypothesis (Firth / Harris)',
    sourceAnchor: 'J. R. Firth (1957) & Zellig Harris (1954)',
    stem: 'What is the classical "Distributional Hypothesis" in linguistics that underlies modern word embeddings and LLMs?',
    options: [
      'Words are learned only by pointing at objects',
      '"You shall know a word by the company it keeps"—words occurring in similar linguistic contexts tend to have similar meanings',
      'Meaning is determined solely by word length',
      'Every word has exactly one literal physical referent',
    ],
    correctIndex: 1,
    correctExplanation:
      'Firth (1957) and Harris (1954) formulated the distributional hypothesis: contextual co-occurrence statistics encode rich semantic similarity.',
    teachingTakeaway:
      'Distributional Hypothesis: Similar contexts → similar meanings ("the company a word keeps").',
    distractorAnalysis: {
      0: { trapName: 'Ostensive Learning', whyTempting: 'Augustinian view.', refutation: 'Distributionalism focuses on linguistic context, not ostension.' },
      2: { trapName: 'Orthographic Silliness', whyTempting: 'False.', refutation: 'Word length is irrelevant.' },
      3: { trapName: 'Naive Referentialism', whyTempting: 'Wrong.', refutation: 'Abstract/function words lack single physical referents.' },
    },
  },
  {
    id: 'afs-q272',
    number: 272,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Distributional Semantics vs. Embodied Grounding',
    sourceAnchor: 'Max Louwerse (2011) — Symbol Interdependency Hypothesis',
    stem: 'How does Max Louwerse’s "Symbol Interdependency Hypothesis" mediate between pure distributionalism and pure embodied simulation?',
    options: [
      'Language is purely ungrounded',
      'Only gestures carry meaning',
      'Language encodes rich statistical shortcuts reflecting perceptual relations in the world, so humans (and models) use *both* fast linguistic symbol-interdependency and slower embodied simulation',
      'Distributional models cannot capture any color or spatial relations',
    ],
    correctIndex: 2,
    correctExplanation:
      'Louwerse showed that because human speakers talk about an embodied world, linguistic distributions *reflect* physical/spatial structure—allowing symbol interdependency to act as a fast proxy alongside embodied grounding.',
    teachingTakeaway:
      'Symbol Interdependency: Language statistics mirror physical world structure, acting as a partial proxy for embodied grounding.',
    distractorAnalysis: {
      0: { trapName: 'Overstatement', whyTempting: 'Wrong.', refutation: 'Louwerse integrates embodied grounding.' },
      1: { trapName: 'Modality Error', whyTempting: 'False.', refutation: 'Not Louwerse’s view.' },
      3: { trapName: 'Empirical Falsehood', whyTempting: 'Wrong.', refutation: 'Louwerse empirically showed language statistics *do* encode spatial/iconicity signals.' },
    },
  },
  {
    id: 'afs-q273',
    number: 273,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Clark’s Extended Mind & External Symbols',
    sourceAnchor: 'Andy Clark & David Chalmers, "The Extended Mind", Analysis 58 (1998)',
    stem: 'How does Clark & Chalmers’s "Extended Mind" thesis relate external symbols (like Otto’s notebook or an AI tool) to cognitive grounding?',
    options: [
      'External artifacts cannot be part of cognition',
      'Only neurons inside the skull can hold beliefs',
      'External symbols are never grounded',
      'When an external artifact (e.g., a notebook) is reliably coupled, accessible, and automatically endorsed in guiding action, it can function as part of the agent’s cognitive system',
    ],
    correctIndex: 3,
    correctExplanation:
      'Under Clark & Chalmers’s *parity principle*, external symbolic media integrated into an agent’s sensorimotor-action loop can constitute genuine extended cognitive states—bridging internal biology and external symbols.',
    teachingTakeaway:
      'Extended Mind: Reliably coupled external symbols can become genuine parts of an agent’s grounded cognitive loop.',
    distractorAnalysis: {
      0: { trapName: 'Internalist Dogma', whyTempting: 'Adams & Aizawa’s critique.', refutation: 'Opposite of Clark & Chalmers.' },
      1: { trapName: 'Skull Chauvinism', whyTempting: 'Traditional view.', refutation: 'Extended Mind explicitly rejects skull boundaries.' },
      2: { trapName: 'Over-Skepticism', whyTempting: 'Wrong.', refutation: 'Coupled symbols are grounded through the agent’s action loops.' },
    },
  },
  {
    id: 'afs-q274',
    number: 274,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Bender & Koller vs. "The Universe of Discourse"',
    sourceAnchor: 'Bender & Koller (2020) & Christopher Potts (2020)',
    stem: 'What counter-argument did computational linguist Christopher Potts and others raise against Bender & Koller’s Octopus Test?',
    options: [
      'Even human learners acquire vast stretches of language (history, math, abstract science) purely through *linguistic testimony* without direct sensorimotor contact—so "pure text" is not as semantically barren as the Octopus Test implies',
      'Octopuses cannot read English',
      'Meaning is purely acoustic',
      'There is no difference between form and meaning',
    ],
    correctIndex: 0,
    correctExplanation:
      'Potts notes that in practice, humans learn concepts like "quasar" or "Napoleon" solely via text/discourse, and rich distributional corpora implicitly encode communicative pragmatics—softening Bender & Koller’s sharp dichotomy.',
    teachingTakeaway:
      'Potts: Humans learn countless abstract/historical concepts via pure text testimony, narrowing the gap with distributional models.',
    distractorAnalysis: {
      1: { trapName: 'Literalism', whyTempting: 'Funny.', refutation: 'Irrelevant to the philosophical point.' },
      2: { trapName: 'Modality Error', whyTempting: 'Wrong.', refutation: 'Not Potts’s argument.' },
      3: { trapName: 'Conflation', whyTempting: 'Wrong.', refutation: 'Potts accepts the form/meaning distinction while arguing form carries rich clues to meaning.' },
    },
  },
  {
    id: 'afs-q275',
    number: 275,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Dewhurst on Perspectival Physical Computation',
    sourceAnchor: 'Joe Dewhurst, "Individuation without Representation", BJPS 69 (2018)',
    stem: 'How does Joe Dewhurst’s non-representational mechanistic account respond to Shagrir’s AND/OR gate ambiguity?',
    options: [
      'By claiming gates are conscious',
      'By biting the bullet: physically, the gate performs one objective voltage-thresholding mechanism; calling it "AND" vs. "OR" is merely a pragmatic/perspectival label, not a deep metaphysical split',
      'By agreeing rocks compute WordStar',
      'By rejecting physics',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dewhurst defends Piccinini’s non-semantic mechanism by treating Boolean labels ("AND" vs. "OR") as perspectival glosses over a single unambiguous physical causal structure (e.g., high-voltage conjunction).',
    teachingTakeaway:
      'Dewhurst: Voltage physics is objective; calling the threshold "AND" or "OR" is a harmless perspectival label.',
    distractorAnalysis: {
      0: { trapName: 'Panpsychism', whyTempting: 'Wrong.', refutation: 'Dewhurst is a strict mechanist.' },
      2: { trapName: 'Triviality Trap', whyTempting: 'Wrong.', refutation: 'Mechanistic constraints still block rocks.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'Relies on physical causality.' },
    },
  },
  {
    id: 'afs-q276',
    number: 276,
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Bickhard’s Interactivism & Anti-Encodingism',
    sourceAnchor: 'Mark H. Bickhard, "The Interactivist Model", New Ideas in Psychology (2009)',
    stem: 'How does Mark Bickhard’s "interactivist" critique target *both* classic GOFAI symbol grounding and standard representationalism?',
    options: [
      'It claims static "encoding" models (treating internal states as passive pictures/symbols standing for things) always presuppose an external homunculus to read them; genuine representation must emerge from *normative action-anticipation* in far-from-equilibrium autonomous agents',
      'It endorses Cartesian dualism',
      'It claims only static lookup tables are grounded',
      'It denies organisms interact with environments',
    ],
    correctIndex: 0,
    correctExplanation:
      'Bickhard argues passive correspondence encodings ("symbol X = horse") only work for observers; real autonomous agents ground content in *implicit anticipation of interactive outcomes* (what will happen if I act this way), tied to biological normativity.',
    teachingTakeaway:
      'Bickhard: Escape "encodingism" via interactive action-anticipation grounded in agentive survival/normativity.',
    distractorAnalysis: {
      1: { trapName: 'Dualism', whyTempting: 'Unrelated.', refutation: 'Interactivism is deeply naturalistic.' },
      2: { trapName: 'Inverted Thesis', whyTempting: 'Opposite.', refutation: 'Bickhard attacks static encodings.' },
      3: { trapName: 'Contradiction', whyTempting: 'Name is "interactivism."', refutation: 'Interaction is the core.' },
    },
  },
  {
    id: 'afs-q277',
    number: 277,
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Syntax vs. Semantics vs. Pragmatics',
    sourceAnchor: 'Charles Morris (1938) & Bender/Koller (2020)',
    stem: 'In Charles Morris’s classic semiotic triad (widely used in AI philosophy), how do syntax, semantics, and pragmatics differ?',
    options: [
      'Syntax = only punctuation; Semantics = only nouns; Pragmatics = only verbs',
      'Syntax = sign-to-sign formal relations; Semantics = sign-to-world reference/truth conditions; Pragmatics = sign-to-user communicative intent and context',
      'They are three names for the same thing',
      'Pragmatics means avoiding philosophy',
    ],
    correctIndex: 1,
    correctExplanation:
      'Morris’s triad cleanly organizes AI debates: pure text models clearly master syntax, fight over semantics (reference/truth), and face deep questions about pragmatics (shared communicative intent).',
    teachingTakeaway:
      'Syntax (sign-sign) → Semantics (sign-world) → Pragmatics (sign-speaker/context).',
    distractorAnalysis: {
      0: { trapName: 'Grammar Narrowing', whyTempting: 'School grammar.', refutation: 'Semiotic distinctions apply to whole utterances/systems.' },
      2: { trapName: 'Collapse', whyTempting: 'Wrong.', refutation: 'Distinct dimensions of meaning.' },
      3: { trapName: 'Everyday Word Trap', whyTempting: '"Pragmatic" = practical.', refutation: 'In linguistics/philosophy, pragmatics is contextual use & speaker intent.' },
    },
  },
  {
    id: 'afs-q278',
    number: 278,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Ziemke & Sharkey on Robotic Grounding',
    sourceAnchor: 'Tom Ziemke & Noel Sharkey, "A Stroll Through the Worlds of Robots and Animals", Semiotica (2001)',
    stem: 'Why do embodied AI theorists like Tom Ziemke distinguish "physical grounding" in a metal-and-silicon robot from "organismic grounding" in living systems?',
    options: [
      'Robots lack wheels',
      'A robot’s sensors and batteries serve *engineer-assigned* tasks without intrinsic metabolic self-maintenance (autopoiesis), whereas living organisms’ representations are grounded in self-generated survival normativity',
      'Robots cannot use cameras',
      'Living organisms do not process information',
    ],
    correctIndex: 1,
    correctExplanation:
      'Even an embodied robot with cameras may lack *intrinsic biological normativity* (nothing matters *to the robot itself* in terms of autopoietic self-preservation), marking a divide between mere sensorimotor coupling and organismic grounding.',
    teachingTakeaway:
      'Sensorimotor robot coupling ≠ organismic autopoiesis: living agents have intrinsic survival stakes.',
    distractorAnalysis: {
      0: { trapName: 'Silly Literalism', whyTempting: 'Joke.', refutation: 'Irrelevant.' },
      2: { trapName: 'Factual Falsehood', whyTempting: 'Wrong.', refutation: 'Robots obviously use cameras.' },
      3: { trapName: 'Anti-Info Error', whyTempting: 'False.', refutation: 'Organisms continuously process sensory information.' },
    },
  },
  {
    id: 'afs-q279',
    number: 279,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Copeland’s "Implementation" Criteria',
    sourceAnchor: 'B. Jack Copeland, "What is Computation?", Synthese 108 (1996)',
    stem: 'Why did Jack Copeland (1996) introduce the distinction between *honest* and *non-standard (gerrymandered)* interpretations of physical systems?',
    options: [
      'To prove rocks run Windows 95',
      'To defend Searle’s Chinese Room',
      'To block Putnam/Searle triviality by requiring that any genuine implementation must respect an architecture’s *natural causal-mechanistic decomposition* rather than arbitrary disjunctive state-slicing',
      'To ban computer science',
    ],
    correctIndex: 2,
    correctExplanation:
      'Copeland (like Chalmers and Piccinini) showed Putnam’s rock-triviality relies on gerrymandered, ad-hoc groupings of physical states; *honest* models align computational primitives with real causal sub-mechanisms.',
    teachingTakeaway:
      'Copeland: Genuine computation requires honest causal-architectural alignment, blocking gerrymandered rock-mappings.',
    distractorAnalysis: {
      0: { trapName: 'Triviality Trap', whyTempting: 'Opposite.', refutation: 'Copeland blocks triviality.' },
      1: { trapName: 'Inverted Role', whyTempting: 'Wrong.', refutation: 'Copeland is a prominent *critic* of Searle’s CRA.' },
      3: { trapName: 'Absurdity', whyTempting: 'Silly.', refutation: 'He is a pioneer of Turing/computing history.' },
    },
  },
  {
    id: 'afs-q280',
    number: 280,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Subsymbolic Grounding in Vision-Language-Action (VLA) Models',
    sourceAnchor: 'Contemporary Embodied AI (2023–2026); cf. Brohan et al. RT-2',
    stem: 'How do modern Vision-Language-Action (VLA) models (which tokenize visual patches, language prompts, and continuous robot joint actions in one transformer) bear on Harnad’s 1990 hybrid proposal?',
    options: [
      'They replace Harnad’s separate hand-wired modules with a unified end-to-end multimodal transformer mapping visual perceptions directly to physical robot actions and language—testing whether end-to-end action grounding closes the symbol loop',
      'They prove text-only models are always better than robots',
      'They eliminate the need for physical sensors',
      'They rely on Cartesian pineal glands',
    ],
    correctIndex: 0,
    correctExplanation:
      'VLAs operationalize an end-to-end version of Harnad’s vision: uniting iconic/visual perception, categorical feature spaces, and motor actions with linguistic symbols inside one physical-robot loop.',
    teachingTakeaway:
      'VLAs unify vision, language, and physical action—testing Harnad’s grounded-symbol loop in modern transformer robotics.',
    distractorAnalysis: {
      1: { trapName: 'Text Chauvinism', whyTempting: 'Opposite.', refutation: 'VLAs explicitly add vision and action.' },
      2: { trapName: 'Sensor Denial', whyTempting: 'False.', refutation: 'VLAs depend directly on camera/proprioceptive sensors.' },
      3: { trapName: 'Dualist Joke', whyTempting: 'Silly.', refutation: 'Nonsense.' },
    },
  },
  {
    id: 'afs-q281',
    number: 281,
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Ostensive Definition & Grounding',
    sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953) & Harnad (1990)',
    stem: 'What is "ostensive definition" in the context of symbol grounding?',
    options: [
      'Defining a word purely via synonyms in a dictionary',
      'Pointing to or presenting a physical instance of a category ("that is a horse") so a learner links the symbol to perceptual experience',
      'Deleting a word from a vocabulary',
      'Speaking in a foreign accent',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ostensive grounding anchors elementary symbols to perceptible objects/events (though Wittgenstein famously cautioned that pointing alone still needs shared background practices).',
    teachingTakeaway:
      'Ostensive definition = grounding a word by pointing at/experiencing real instances.',
    distractorAnalysis: {
      0: { trapName: 'Dictionary Trap', whyTempting: 'Verbal definition.', refutation: 'Verbal definition is intra-symbolic, not ostensive.' },
      2: { trapName: 'Unrelated', whyTempting: 'Wrong.', refutation: 'Nonsense.' },
      3: { trapName: 'Phonetics', whyTempting: 'Silly.', refutation: 'Irrelevant.' },
    },
  },
  {
    id: 'afs-q282',
    number: 282,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Causal-Historical Reference (Kripke / Putnam) vs. LLMs',
    sourceAnchor: 'Saul Kripke, Naming and Necessity (1980) & Hilary Putnam (1975)',
    stem: 'Under Kripke and Putnam’s causal-historical theory of reference, can a text-only LLM refer to "water" or "Barack Obama"?',
    options: [
      'Impossible—only living humans can ever use names',
      'Arguably YES in a *parasitic/deferential* sense: because the LLM’s token occurrences are causally linked through human-written training corpora back to the original naming/baptism events, it may inherit externalist reference chains—even without internal understanding',
      'Only if the LLM drinks water',
      'Causal-historical theory says words refer only to private mental pictures',
    ],
    correctIndex: 1,
    correctExplanation:
      'Externalists (like Cappelen & Dever or Mallory) note that human speakers often refer via *causal-historical chains* ("Feynman" without knowing physics); similarly, LLM tokens stand at the end of causal chains originating in human speakers—creating a gap between *inherited reference* and *autonomous comprehension*.',
    teachingTakeaway:
      'Causal-historical chains allow *parasitic externalist reference* via human corpora even without autonomous understanding.',
    distractorAnalysis: {
      0: { trapName: 'Over-Restriction', whyTempting: 'Too quick.', refutation: 'Even a tape recording or book stands in causal chains.' },
      2: { trapName: 'Literalism', whyTempting: 'Joke.', refutation: 'Irrelevant.' },
      3: { trapName: 'Descriptivist/Internalist Error', whyTempting: 'Opposite of Kripke/Putnam.', refutation: 'Kripke/Putnam *refuted* private-picture/descriptivist reference.' },
    },
  },
  {
    id: 'afs-q283',
    number: 283,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Marr’s Three Levels of Analysis',
    sourceAnchor: 'David Marr, Vision (1982)',
    stem: 'In David Marr’s three-level framework for information-processing systems, which level specifies *what* function is computed and *why* (the ecological problem), rather than the algorithm or hardware?',
    options: [
      'The Implementation (Hardware) level',
      'The Algorithmic/Representational level',
      'The Computational Theory level',
      'The Phenomenal Qualia level',
    ],
    correctIndex: 2,
    correctExplanation:
      'Marr’s three levels: (1) Computational theory (what is being computed and why—task/environment constraints), (2) Representation & Algorithm (how it is represented and transformed), (3) Hardware Implementation (physical realization).',
    teachingTakeaway:
      'Marr’s 3 levels: Computational (what/why) → Algorithmic (representations/steps) → Implementation (physical substrate).',
    distractorAnalysis: {
      0: { trapName: 'Level 3 Swap', whyTempting: 'Part of Marr.', refutation: 'Implementation is *where/what material* realizes it.' },
      1: { trapName: 'Level 2 Swap', whyTempting: 'Part of Marr.', refutation: 'Algorithmic is *how* representations are manipulated.' },
      3: { trapName: 'Chalmers Mixup', whyTempting: 'Consciousness.', refutation: 'Not one of Marr’s three levels.' },
    },
  },
  {
    id: 'afs-q284',
    number: 284,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Polger & Shapiro on Multiple Realizability & Computation',
    sourceAnchor: 'Thomas W. Polger & Lawrence A. Shapiro, The Multiple Realization Book (2016)',
    stem: 'How do Polger & Shapiro caution philosophers of AI against invoking "multiple realizability" too loosely?',
    options: [
      'True multiple realizability requires two systems to perform the *same* cognitive/computational function via *genuinely different* causal mechanisms—not merely superficial differences in color, size, or irrelevant material details',
      'Multiple realizability is logically impossible',
      'Only silicon chips are multiply realizable',
      'Brains and rocks perform the exact same computations',
    ],
    correctIndex: 0,
    correctExplanation:
      'Polger & Shapiro argue many alleged cases of multiple realizability (like corkscrews or different neural strains) either perform *different* fine-grained functions or use the *same* causal mechanism—setting a rigorous bar for comparing brains and AI.',
    teachingTakeaway:
      'Polger & Shapiro: Multiple realizability requires *same function* + *relevantly different causal mechanism*.',
    distractorAnalysis: {
      1: { trapName: 'Overstatement', whyTempting: 'They are skeptics of widespread MR.', refutation: 'They define strict criteria, not logical impossibility.' },
      2: { trapName: 'Substrate Bias', whyTempting: 'Silly.', refutation: 'Opposite of MR.' },
      3: { trapName: 'Triviality Trap', whyTempting: 'Wrong.', refutation: 'Polger & Shapiro reject pancomputationalism.' },
    },
  },
  {
    id: 'afs-q285',
    number: 285,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Shannon Information vs. Semantic Content',
    sourceAnchor: 'Claude Shannon (1948) & Fred Dretske (1981)',
    stem: 'Why can’t Claude Shannon’s mathematical Information Theory alone solve the Symbol Grounding Problem?',
    options: [
      'Because Shannon information measures *statistical surprise / uncertainty reduction* (bits of entropy) among syntactic signals, completely independent of what those signals *mean* or whether they are true',
      'Because Shannon information only works on analog radios',
      'Because Claude Shannon denied computers could use binary',
      'Because bits cannot be transmitted over fiber optics',
    ],
    correctIndex: 0,
    correctExplanation:
      'Shannon himself explicitly stressed that semantic aspects of communication are irrelevant to his engineering metric: a gibberish string and a poem of equal entropy carry the same Shannon bits.',
    teachingTakeaway:
      'Shannon bits measure statistical surprise, NOT semantic meaning or truth.',
    distractorAnalysis: {
      1: { trapName: 'Tech Error', whyTempting: 'Wrong.', refutation: 'Shannon founded digital information theory.' },
      2: { trapName: 'Historical Error', whyTempting: 'Opposite.', refutation: 'Shannon popularized the "bit" and Boolean circuit design.' },
      3: { trapName: 'Physics Nonsense', whyTempting: 'False.', refutation: 'Fiber optics carry Shannon bits daily.' },
    },
  },
  {
    id: 'afs-q286',
    number: 286,
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    topic: '2024–2026 Mechanistic World-Models vs. "Potemkin" Understanding',
    sourceAnchor: 'Keyon Vafa et al., "Evaluating the World Model Implicit in a Generative Model" (NeurIPS 2024 / ICML 2025)',
    stem: 'What cautionary finding did Vafa et al. (2024) uncover when testing whether sequence models that achieve near-perfect next-token accuracy (e.g., on NYC taxi navigation) have truly learned a coherent world model?',
    options: [
      'Models can score near-100% on standard next-token and linear-probe tests while possessing fractured, inconsistent "Potemkin" heuristics that collapse under minor detours or structural state-recovery tests (Myhill-Nerode equivalence)',
      'Every sequence model automatically discovers Newton’s laws',
      'Taxi drivers use LLMs for navigation',
      'Othello-GPT cannot play Othello at all',
    ],
    correctIndex: 0,
    correctExplanation:
      'Vafa et al. showed high next-token accuracy and even positive linear probes can mask brittle "bags of heuristics" that violate deterministic state equivalence (Myhill-Nerode tests)—warning philosophers not to infer full causal world-models too hastily from surface benchmarks.',
    teachingTakeaway:
      'Vafa et al. (2024): High next-token accuracy can hide brittle "Potemkin" heuristics rather than coherent causal world models.',
    distractorAnalysis: {
      1: { trapName: 'Hyperbolic Optimism', whyTempting: 'Opposite.', refutation: 'They found models *failed* true physical/spatial coherence under perturbation.' },
      2: { trapName: 'Literalism', whyTempting: 'Taxi dataset.', refutation: 'NYC taxi trips were the synthetic sequence benchmark.' },
      3: { trapName: 'Over-Generalization', whyTempting: 'Othello-GPT did pass many checks.', refutation: 'Vafa et al. showed even strong sequence models fail stricter structural Myhill-Nerode diagnostics.' },
    },
  },
  {
    id: 'afs-q287',
    number: 287,
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'What Is "Grounding" in Multimodal AI?',
    sourceAnchor: 'Stevan Harnad (1990) & Contemporary AI (2023–2026)',
    stem: 'In everyday AI engineering vs. philosophy of AI, what is the risk when engineers use the word "grounding" solely to mean "RAG (Retrieval-Augmented Generation) from a Wikipedia PDF"?',
    options: [
      'RAG still only links text tokens to *more text tokens* in external documents—improving factual citation without solving Harnad’s *philosophical* Symbol Grounding Problem of connecting symbols to non-linguistic reality',
      'RAG makes models slower',
      'PDFs cannot contain numbers',
      'Wikipedia is written in Chinese',
    ],
    correctIndex: 0,
    correctExplanation:
      'A classic conceptual trap: "grounding in a database/PDF" (RAG) reduces hallucinations by checking text against trusted text, but from Harnad’s perspective, text-to-text retrieval still stays inside the symbolic dictionary loop.',
    teachingTakeaway:
      'RAG ("grounding in documents") ≠ Harnad’s Symbol Grounding ("grounding symbols in non-symbolic world perception/action").',
    distractorAnalysis: {
      1: { trapName: 'Engineering Quibble', whyTempting: 'True but trivial.', refutation: 'Latency is not the philosophical distinction.' },
      2: { trapName: 'Factual Nonsense', whyTempting: 'False.', refutation: 'PDFs contain numbers.' },
      3: { trapName: 'Silly', whyTempting: 'Chinese dictionary echo.', refutation: 'Irrelevant.' },
    },
  },
  {
    id: 'afs-q288',
    number: 288,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Searle vs. Putnam on Triviality',
    sourceAnchor: 'Hilary Putnam (1988) & John Searle (1992)',
    stem: 'Although Putnam (1988) and Searle (1992) both proved triviality theorems ("any complex object implements any automaton/program"), what radically different conclusions did they draw?',
    options: [
      'Putnam concluded *naive computational functionalism* is false (requiring richer externalist/causal constraints), whereas Searle concluded *computationalism itself* is observer-relative and cannot be an intrinsic science of mind',
      'Both concluded rocks are conscious',
      'Putnam became a Cartesian dualist',
      'Searle concluded silicon computers think',
    ],
    correctIndex: 0,
    correctExplanation:
      'Putnam used triviality to push toward semantic externalism and richer causal/functional realism; Searle used triviality to argue syntax/computation isn’t intrinsic to nature at all.',
    teachingTakeaway:
      'Same triviality math, opposite morals: Putnam sought stronger causal/external constraints; Searle rejected intrinsic computation altogether.',
    distractorAnalysis: {
      1: { trapName: 'Panpsychism Mixup', whyTempting: 'Wrong.', refutation: 'Neither believes rocks are conscious.' },
      2: { trapName: 'Dualism Error', whyTempting: 'Wrong.', refutation: 'Putnam remained an anti-dualist.' },
      3: { trapName: 'Inverted Searle', whyTempting: 'Opposite.', refutation: 'Searle rejects Strong AI.' },
    },
  },
  {
    id: 'afs-q289',
    number: 289,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Grounding Abstract Concepts ("Justice", "Seven")',
    sourceAnchor: 'Anna Borghi et al. (2017) & Steven Piantadosi / Felix Hill (2022)',
    stem: 'Why do abstract concepts like "justice," "democracy," or "prime number" pose a challenge for *purely* sensorimotor theories of symbol grounding?',
    options: [
      'Because abstract concepts lack simple, uniform visual shapes or physical textures—suggesting grounding must combine sensorimotor experience with *social, linguistic, emotional, and inferential* relations',
      'Because abstract words do not exist in dictionaries',
      'Because humans cannot think about prime numbers',
      'Because only robots understand justice',
    ],
    correctIndex: 0,
    correctExplanation:
      'Borghi’s WAT ("Words As Social Tools") and Piantadosi & Hill emphasize that you can’t point to "justice" like a banana; abstract concepts rely heavily on social/linguistic scaffolding alongside embodied affect.',
    teachingTakeaway:
      'Abstract concepts ("justice") challenge naive pointing-based grounding, highlighting social & inferential scaffolding.',
    distractorAnalysis: {
      1: { trapName: 'Falsehood', whyTempting: 'Silly.', refutation: 'Obviously false.' },
      2: { trapName: 'Absurdity', whyTempting: 'Wrong.', refutation: 'Mathematicians obviously think about primes.' },
      3: { trapName: 'Joke', whyTempting: 'Nonsense.', refutation: 'Irrelevant.' },
    },
  },
  {
    id: 'afs-q290',
    number: 290,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Hypercomputation & Physical Limits',
    sourceAnchor: 'B. Jack Copeland (2002) & Gualtiero Piccinini (2015)',
    stem: 'What is "hypercomputation," and why do mainstream philosophers of physical computation (like Piccinini) remain skeptical of it?',
    options: [
      'Using GPUs in parallel clusters',
      'Hypothetical models of computation that supposedly compute non-Turing-computable functions (e.g., solving the Halting Problem via infinite-precision analog reals or Malament-Hogarth spacetimes)—widely doubted because physical noise, quantum limits, and finite energy block infinite precision',
      'Quantum computing factoring integers faster (Shor’s algorithm)',
      'Writing code in assembly language',
    ],
    correctIndex: 1,
    correctExplanation:
      'Note the crucial distinction: quantum computers (Shor’s algorithm) only achieve *speedups* within Turing computability; *hypercomputation* would break the Turing limit itself, which physical noise and thermodynamic bounds appear to prohibit.',
    teachingTakeaway:
      'Quantum speedup ≠ hypercomputation; hypercomputation breaks Turing computability itself and faces severe physical skepticism.',
    distractorAnalysis: {
      0: { trapName: 'HPC Confusion', whyTempting: '"Hyper-" sounds like supercomputing.', refutation: 'Parallel GPUs are strictly Turing-equivalent.' },
      2: { trapName: 'Quantum Speedup Trap', whyTempting: 'Very common misconception.', refutation: 'Quantum computers compute only Turing-computable functions (BQP ⊆ PSPACE).' },
      3: { trapName: 'Low-Level Code', whyTempting: 'Unrelated.', refutation: 'Assembly is Turing-equivalent.' },
    },
  },
  {
    id: 'afs-q291',
    number: 291,
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Compositionality & Grounding',
    sourceAnchor: 'Stevan Harnad (1990) & Gottlob Frege',
    stem: 'What is the "Principle of Compositionality" that Harnad preserves even while rejecting pure ungrounded symbolic AI?',
    options: [
      'The meaning of a complex expression is determined by the meanings of its constituent parts and the syntactic rules combining them',
      'Words have random meanings every day',
      'Only single words can have meaning',
      'Sentences are memorized as unbreakable audio files',
    ],
    correctIndex: 0,
    correctExplanation:
      'Compositionality lets grounded minds understand infinitely many novel sentences ("purple zebra riding a bicycle") from finite grounded primitives.',
    teachingTakeaway:
      'Compositionality: Complex meanings derive systematically from grounded parts + combination rules.',
    distractorAnalysis: {
      1: { trapName: 'Chaos Error', whyTempting: 'Wrong.', refutation: 'Compositionality is systematic.' },
      2: { trapName: 'Atomism Error', whyTempting: 'Opposite.', refutation: 'Whole sentences have meaning via parts.' },
      3: { trapName: 'Holistic Audio', whyTempting: 'False.', refutation: 'Cannot explain productivity.' },
    },
  },
  {
    id: 'afs-q292',
    number: 292,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Dreyfus’s Embodied Critique of Symbolic AI',
    sourceAnchor: 'Hubert Dreyfus, What Computers Can’t Do (1972) & What Computers Still Can’t Do (1992)',
    stem: 'How did Hubert Dreyfus’s phenomenological critique anticipate the Symbol Grounding Problem two decades before Harnad (1990)?',
    options: [
      'Drawing on Heidegger and Merleau-Ponty, Dreyfus argued disembodied symbolic rules fail because human intelligence is rooted in *being-in-the-world*—bodily, context-sensitive, non-propositional coping with physical affordances',
      'Dreyfus argued computers needed faster clock speeds',
      'Dreyfus defended GOFAI rules',
      'Dreyfus claimed chess masters use explicit logic trees for every move',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dreyfus accurately predicted GOFAI’s collapse on common-sense reasoning: disembodied symbol lists cannot capture our pre-reflective bodily know-how and context-relevance.',
    teachingTakeaway:
      'Dreyfus (1972): Disembodied rules fail without bodily "being-in-the-world"—anticipating embodied grounding.',
    distractorAnalysis: {
      1: { trapName: 'Hardware Excuse', whyTempting: 'Early AI rebuttal.', refutation: 'Dreyfus argued hardware speed wouldn’t fix missing embodiment.' },
      2: { trapName: 'Inverted Position', whyTempting: 'Opposite.', refutation: 'Dreyfus was GOFAI’s fiercest critic.' },
      3: { trapName: 'Expert System Myth', whyTempting: 'Dreyfus famously lost one chess bet to MacHack, then refined his skill model.', refutation: 'Dreyfus’s skill model explicitly denies masters rely on explicit rule trees.' },
    },
  },
  {
    id: 'afs-q293',
    number: 293,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Implementation & Counterfactuals (Lewis / Chalmers)',
    sourceAnchor: 'David Chalmers (1996) & Gualtiero Piccinini (2015)',
    stem: 'Why can’t an *already-executed* trace (like a movie recording of a computer running, or a static lookup of one run) count as genuinely implementing a cognitive computation?',
    options: [
      'Because genuine computation requires *counterfactual robustness*—had the inputs differed, the physical causal mechanism would have transitioned to the corresponding different states',
      'Because movies have no sound',
      'Because recordings cannot be played twice',
      'Because Turing machines have no inputs',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both Maudlin (1989) and Chalmers (1996) show that a pre-recorded playback has the exact same actual state sequence as a live computer, yet lacks the counterfactual causal dependencies that constitute real computation.',
    teachingTakeaway:
      'Real computation is counterfactual: a mere playback movie lacks causal sensitivity to unactualized inputs.',
    distractorAnalysis: {
      1: { trapName: 'Literalism', whyTempting: 'Silly.', refutation: 'Irrelevant.' },
      2: { trapName: 'Factual Error', whyTempting: 'False.', refutation: 'Recordings replay easily.' },
      3: { trapName: 'Math Error', whyTempting: 'False.', refutation: 'Turing machines read arbitrary input tapes.' },
    },
  },
  {
    id: 'afs-q294',
    number: 294,
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Mollo’s Functional-Mechanistic Synthesis',
    sourceAnchor: 'Dimitri Coelho Mollo, "Defending Computationalism" / Physical Computation Literature (2018–2024)',
    stem: 'How do contemporary "pragmatic-mechanistic" theorists resolve the clash between Piccinini (non-semantic computation) and Shagrir (semantic individuation)?',
    options: [
      'By distinguishing *whether* a physical system computes (settled objectively by Piccinini’s medium-independent mechanistic functions) from *which* mathematical/semantic function it computes for a given scientific explanation (where Shagrir’s environmental/representational mapping enters)',
      'By declaring both Piccinini and Shagrir wrong and endorsing astrology',
      'By proving AND-gates are conscious',
      'By banning mathematical functions from neuroscience',
    ],
    correctIndex: 0,
    correctExplanation:
      'A clean two-tier synthesis separates *computational status* (non-semantic mechanistic vehicle manipulation) from *content-bearing computational individuation* (mapping vehicles to task-relevant world representations).',
    teachingTakeaway:
      'Synthesis: Mechanism fixes *that* a system computes (Piccinini); representational mapping fixes *what* task-level function it computes (Shagrir).',
    distractorAnalysis: {
      1: { trapName: 'Absurdity', whyTempting: 'Joke.', refutation: 'Nonsense.' },
      2: { trapName: 'Panpsychism', whyTempting: 'Wrong.', refutation: 'Irrelevant.' },
      3: { trapName: 'Anti-Math', whyTempting: 'Silly.', refutation: 'Neuroscience relies on math.' },
    },
  },
  {
    id: 'afs-q295',
    number: 295,
    tier: 'Basic',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Physical Symbol System Hypothesis (Newell & Simon)',
    sourceAnchor: 'Allen Newell & Herbert A. Simon, "Computer Science as Empirical Inquiry: Symbols and Search", CACM (1976)',
    stem: 'What did Allen Newell and Herbert Simon’s famous "Physical Symbol System Hypothesis" (1976) claim?',
    options: [
      'A physical symbol system (manipulating physical symbol patterns via composition and search) has the *necessary and sufficient means* for general intelligent action',
      'Symbols must be carved in stone',
      'Only neural networks without symbols can be intelligent',
      'General intelligence is physically impossible',
    ],
    correctIndex: 0,
    correctExplanation:
      'Newell & Simon’s 1976 Turing Award lecture articulated GOFAI’s founding credo: physical symbol manipulation is both necessary and sufficient for general intelligence—a claim directly challenged by connectionism, Dreyfus, Searle, and Harnad.',
    teachingTakeaway:
      'Physical Symbol System Hypothesis (Newell & Simon 1976): Symbol manipulation = necessary & sufficient for general intelligence.',
    distractorAnalysis: {
      1: { trapName: 'Literal "Physical"', whyTempting: 'Wordplay.', refutation: '"Physical" means realized in physical hardware (silicon or neurons), not stone.' },
      2: { trapName: 'Connectionist Opposite', whyTempting: 'Later rival.', refutation: 'Newell & Simon championed symbolic AI.' },
      3: { trapName: 'Skepticism', whyTempting: 'Wrong.', refutation: 'They were optimistic pioneers of AGI.' },
    },
  },
  {
    id: 'afs-q296',
    number: 296,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Brooks’s "Elephants Don’t Play Chess"',
    sourceAnchor: 'Rodney A. Brooks, "Intelligence without Representation", AI Journal 47 (1991)',
    stem: 'What radical alternative to classical symbolic AI did roboticist Rodney Brooks advocate in "Intelligence without Representation" (1991)?',
    options: [
      'Subsumption architecture: building embodied robots using tightly coupled sensor-to-actuator behavior layers directly anchored in the physical world, bypassing centralized symbolic world-models ("the world is its own best model")',
      'Giving elephants chess boards',
      'Building larger symbolic LISP ontologies',
      'Training text-only chatbots on Wikipedia',
    ],
    correctIndex: 0,
    correctExplanation:
      'Brooks argued that intelligence evolved from situated insect-level physical coping, not abstract chess theorem-proving; reactive embodied layers avoid the symbol grounding problem by using the physical world directly.',
    teachingTakeaway:
      'Rodney Brooks: "The world is its own best model"—embodied sensorimotor layers bypass fragile central symbol stores.',
    distractorAnalysis: {
      1: { trapName: 'Literal Title', whyTempting: 'Paper title.', refutation: 'Metaphor for embodied survival vs. disembodied games.' },
      2: { trapName: 'GOFAI Return', whyTempting: 'Opposite.', refutation: 'Brooks attacked GOFAI.' },
      3: { trapName: 'Anachronism', whyTempting: 'Modern LLMs.', refutation: '1991 robotics.' },
    },
  },
  {
    id: 'afs-q297',
    number: 297,
    tier: 'Advanced',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Why Pure Brooksian Anti-Representationalism Struggles with High-Level Thought',
    sourceAnchor: 'Andy Clark, Being There (1997) & Andy Clark / Josefa Toribio (1994)',
    stem: 'What "representation-hungry" problem did Andy Clark and Josefa Toribio identify as the limit of Brooks’s non-representational robotics?',
    options: [
      'Planning about *absent, counterfactual, or abstract* states of affairs ("what will happen next Tuesday if it rains?") requires internal decoupled representations—because the absent future cannot be sensed directly in the immediate environment',
      'Robots run out of battery',
      'Insects cannot play chess',
      'Sensors only work in daylight',
    ],
    correctIndex: 0,
    correctExplanation:
      'Clark & Toribio showed "the world is its own best model" fails when thinking about *absent*, *hypothetical*, or *abstract* targets—forcing even embodied AI back toward decoupled internal representations grounded in sensorimotor roots.',
    teachingTakeaway:
      'Representation-hungry tasks (absent, counterfactual, abstract planning) force embodied agents to use decoupled internal models.',
    distractorAnalysis: {
      1: { trapName: 'Hardware Quibble', whyTempting: 'Irrelevant.', refutation: 'Not a philosophical limit.' },
      2: { trapName: 'Missed Point', whyTempting: 'True.', refutation: 'Clark’s point is about *human-level planning* about absent objects.' },
      3: { trapName: 'Engineering Detail', whyTempting: 'Wrong.', refutation: 'Infrared/lidar work in the dark.' },
    },
  },
  {
    id: 'afs-q298',
    number: 298,
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    topic: '2025–2026 Synthesis: Conceptual Role + Causal World Models + Embodiment',
    sourceAnchor: 'Suite 10 Subfield 3 Synthesis (Harnad 1990; Bender/Koller 2020; Piantadosi/Hill 2022; Mollo/Millière 2023)',
    stem: 'In 2025–2026 philosophy of AI, what is the emerging pluralist consensus on "symbol/vector grounding" in foundation models?',
    options: [
      'Grounding is not all-or-nothing: text-only LLMs acquire rich *inferential/conceptual-role* structure and limited structural world-models, while full *referential and praxic grounding* requires cross-modal perception, causal intervention, and embodied/tool-mediated feedback loops',
      'Only ASCII characters can be grounded',
      'Text-only LLMs already have 100% human biological grounding',
      'No physical system can ever implement a computation',
    ],
    correctIndex: 0,
    correctExplanation:
      'Moving past binary "stochastic parrot vs. AGI" slogans, contemporary philosophy dissects grounding into *inferential/distributional*, *structural/world-model*, *referential/causal*, and *enactive/embodied* dimensions.',
    teachingTakeaway:
      'Pluralist 2026 consensus: Grounding is multi-dimensional (inferential + structural + causal-perceptual + enactive), not binary.',
    distractorAnalysis: {
      1: { trapName: 'Silly Restriction', whyTempting: 'Wrong.', refutation: 'Unrelated.' },
      2: { trapName: 'Over-Claim', whyTempting: 'False.', refutation: 'Text-only LLMs lack sensorimotor/biological grounding.' },
      3: { trapName: 'Nihilism', whyTempting: 'Wrong.', refutation: 'Mechanistic & counterfactual theories cleanly account for physical computation.' },
    },
  },
  {
    id: 'afs-q299',
    number: 299,
    tier: 'Intermediate',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Dennett’s "Semantic Engine vs. Syntactic Engine"',
    sourceAnchor: 'Daniel C. Dennett, Brainstorms (1978) & The Intentional Stance (1987)',
    stem: 'How does Dennett describe the relationship between syntax and semantics in a physical computer or brain?',
    options: [
      'A brain/computer is a *syntactic engine* (operating physically on formal/causal shapes) that *mimics/tracks* a *semantic engine* (tracking truth and meaning) by virtue of its design and environmental embedding',
      'Brains are immaterial semantic engines with zero syntax',
      'Syntax and semantics never interact',
      'Computers are pure semantic engines',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dennett’s classic formula: because physical causality cannot respond directly to abstract "truth" or "meaning" except via physical proxies, both brains and computers are *syntactic engines* engineered (by evolution or programmers) to reliably track semantic norms.',
    teachingTakeaway:
      'Dennett: Both brains and AI are physical *syntactic engines* designed to reliably track semantic truth.',
    distractorAnalysis: {
      1: { trapName: 'Dualism', whyTempting: 'Wrong.', refutation: 'Dennett is a physicalist.' },
      2: { trapName: 'Disconnection', whyTempting: 'Opposite.', refutation: 'Syntax is literally *how* physical systems track semantics.' },
      3: { trapName: 'Magical Semantics', whyTempting: 'Wrong.', refutation: 'Even human brains need physical/syntactic mechanisms.' },
    },
  },
  {
    id: 'afs-q300',
    number: 300,
    tier: 'Expert',
    subfield: 'symbol-grounding-physical-computation',
    topic: 'Capstone: Why Physical Implementation & Grounding Are Twin Pillars',
    sourceAnchor: 'Suite 10 Capstone Synthesis (Piccinini 2015; Shagrir 2022; Harnad 1990)',
    stem: 'Why must a complete philosophical foundation for AI solve *both* the Physical Implementation Problem (Chalmers/Piccinini) and the Symbol Grounding Problem (Harnad/Bender)?',
    options: [
      'Because without Physical Implementation criteria, "this system runs a mind program" collapses into trivial wall-WordStar pancomputationalism; and without Symbol Grounding, even a non-trivial physical computer remains trapped in an ungrounded formal dictionary disconnected from the world',
      'Because both problems were invented by Alan Turing in 1950',
      'Because solving one automatically proves Cartesian dualism',
      'Because neither problem applies to neural networks',
    ],
    correctIndex: 0,
    correctExplanation:
      'Physical Implementation answers "What makes a physical chunk of matter genuinely compute?" (blocking triviality); Symbol Grounding answers "What connects those internal computations to external objects and meanings?" (blocking ungrounded formalism). Together they anchor all of AI philosophy.',
    teachingTakeaway:
      'Implementation (matter → genuine computation) + Grounding (computation → real-world meaning) = the twin foundations of AI.',
    distractorAnalysis: {
      1: { trapName: 'Historical Collapse', whyTempting: 'Turing is famous.', refutation: 'Putnam (1988), Harnad (1990), and Piccinini (2015) developed these decades later.' },
      2: { trapName: 'Dualist Leap', whyTempting: 'Wrong.', refutation: 'Both are naturalistic physicalist frameworks.' },
      3: { trapName: 'Neural Net Exemption Myth', whyTempting: 'Common ML misconception.', refutation: 'Continuous neural nets face *both* implementation individuation and vector grounding challenges.' },
    },
  },
];
