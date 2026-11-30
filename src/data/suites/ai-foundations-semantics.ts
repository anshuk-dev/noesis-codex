import type { PhilosophySuite } from '../../types/philosophy';

const aiFoundationsSemantics: PhilosophySuite = {
  id: 'ai-foundations-semantics',
  code: '10',
  title: 'Turing Test, Chinese Room & Symbol Grounding',
  subtitle: 'Imitation Game, Syntax–Semantics Divide, Harnad & Physical Computation',
  group: 'Philosophy of AI',
  guideWords: 'SYNTAX — GROUNDING',
  summary:
    'A foundational synthesis of the three core philosophical debates defining artificial intelligence and computational semantics: (1) Alan Turing\'s 1950 Imitation Game and nine anticipated objections through Ned Block\'s Blockhead counterexample, Levesque\'s Winograd Schema Challenge, François Chollet\'s ARC-AGI intelligence metric, and the 2023–2026 empirical collapse of short-form conversational Turing tests; (2) John Searle\'s 1980 Chinese Room Argument, Strong vs. Weak AI, the syntax–semantics divide, the six classic replies, Biological Naturalism, and Dennett/Boden/Churchland Luminous Room counterarguments; and (3) Stevan Harnad\'s Symbol Grounding Problem, theories of physical computation (Putnam/Searle triviality, Chalmers\'s CSA, Piccinini\'s mechanistic medium-independent vehicles, Shagrir\'s semantic individuation), and the modern LLM Meaning Debate (Bender & Koller\'s Octopus Test vs. Piantadosi, Hill & Pavlick).',
  primarySources: [
    'Alan Turing, "Computing Machinery and Intelligence", Mind 59 (1950)',
    'J.R. Lucas, "Minds, Machines and Gödel", Philosophy 36 (1961) & Roger Penrose, Shadows of the Mind (1994)',
    'John R. Searle, "Minds, Brains, and Programs", Behavioral and Brain Sciences 3 (1980)',
    'John R. Searle, Intentionality (1983) & The Rediscovery of the Mind (1992)',
    'Daniel C. Dennett, The Intentional Stance (1987) & Intuition Pumps and Other Tools for Thinking (2013)',
    'Hilary Putnam, Representation and Reality (1988), Appendix',
    'Stevan Harnad, "The Symbol Grounding Problem", Physica D 42 (1990)',
    'David J. Chalmers, "A Computational Foundation for the Study of Cognition", Journal of Cognitive Science 12 (2011)',
    'Gualtiero Piccinini, Physical Computation: A Mechanistic Account (2015)',
    'Oron Shagrir, The Nature of Physical Computation (2022)',
    'Emily M. Bender & Alexander Koller, "Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data", ACL (2020)',
    'Steven T. Piantadosi & Felix Hill, "Meaning without reference in large language models" (2022)',
  ],
  etymologyLexicon: [
    {
      term: 'Computing Machinery and Intelligence',
      transliteration: 'Operational Turing criterion (1950)',
      tradition: 'Foundations of AI (Alan Turing)',
      meaning:
        'Turing\'s landmark Mind paper replacing the vague question "Can machines think?" with the empirical Imitation Game and rebutting nine classical objections.',
      source: 'Alan Turing, Mind 59 (1950)',
      contrastTerm: 'A priori metaphysical essentialism about thought',
      teachingCue: 'Don\'t define "think" by dictionary polling—build a reproducible empirical game.',
    },
    {
      term: 'Heads-in-the-Sand Objection',
      transliteration: 'Emotional dread of machine superiority',
      tradition: 'Turing\'s Nine Objections (1950)',
      meaning:
        'The hope that machines will never think because the consequences of humans losing intellectual uniqueness would be too dreadful.',
      source: 'Alan Turing, Mind 59 (1950), Section 6.2',
      contrastTerm: 'Empirical scientific inquiry',
      teachingCue: 'Turing\'s dry reply: this needs consolation, not refutation.',
    },
    {
      term: 'ARC-AGI (Abstraction and Reasoning Corpus)',
      transliteration: 'Core-Knowledge few-shot grid induction benchmark',
      tradition: 'Formal AI Evaluation (François Chollet 2019)',
      meaning:
        'A visual-symbolic program-induction test designed to measure fluid generalization from 2–4 demonstrations using only innate Core Knowledge priors, defeating pretraining memorization.',
      source: 'François Chollet, "On the Measure of Intelligence" (2019)',
      contrastTerm: 'Saturated static NLP benchmarks (MMLU, WinoGrande)',
      teachingCue: 'Tests how fast you synthesize a brand-new rule, not how much internet you memorized.',
    },
    {
      term: 'Chinese Room Argument (CRA)',
      transliteration: 'Syntax-without-semantics thought experiment',
      tradition: 'Philosophy of AI (John Searle 1980)',
      meaning:
        'A thought experiment in which a non-Chinese speaker following an English symbol-matching manual produces flawless Chinese replies without understanding a single word, refuting Strong AI.',
      source: 'John Searle, "Minds, Brains, and Programs", BBS 3 (1980)',
      contrastTerm: 'Strong AI / Computational Functionalism',
      teachingCue: 'Perfect external Chinese output + zero internal Chinese comprehension = syntax ⇏ semantics.',
    },
    {
      term: 'Psychologism (in AI Philosophy)',
      transliteration: 'Internal causal-process criterion of intelligence',
      tradition: 'Anti-Behaviorist Philosophy of Mind (Ned Block 1981)',
      meaning:
        'The thesis that whether a system is intelligent depends on the internal causal and computational processes generating its behavior, not merely its external input-output mapping.',
      source: 'Ned Block, "Psychologism and Behaviorism", Philosophical Review 90 (1981)',
      contrastTerm: 'Neo-Behaviorism (Turing-test sufficiency)',
      teachingCue: 'How you get the answer under the hood matters just as much as the answer itself.',
    },
    {
      term: 'Symbol Grounding Problem',
      transliteration: 'Anchoring arbitrary tokens to non-symbolic reality',
      tradition: 'Cognitive Science & AI (Stevan Harnad 1990)',
      meaning:
        'The challenge of explaining how the meanings of arbitrary, manipulable symbols in a formal system can be intrinsic to the system itself rather than parasitic on human interpreters.',
      source: 'Stevan Harnad, "The Symbol Grounding Problem", Physica D 42 (1990)',
      contrastTerm: 'Parasitic / derived observer-projected semantics',
      teachingCue: 'How does an internal symbol escape the endless Chinese-Chinese dictionary?',
    },
    {
      term: 'Mechanistic Account of Physical Computation',
      transliteration: 'Teleological vehicle-manipulation theory',
      tradition: 'Philosophy of Computation (Gualtiero Piccinini 2015)',
      meaning:
        'The non-semantic theory holding that a physical system computes iff it is a functional mechanism whose proper function is processing medium-independent vehicles according to structural rules.',
      source: 'Gualtiero Piccinini, Physical Computation (2015)',
      contrastTerm: 'Simple Mapping Account / Pancomputationalism',
      teachingCue: 'Saves computation from both Putnam\'s rock triviality and Searle\'s observer-relativity.',
    },
    {
      term: 'Form vs. Meaning (Octopus Divide)',
      transliteration: 'Distributional surface strings vs. world-anchored intent',
      tradition: 'Computational Linguistics & Philosophy of AI (Bender & Koller 2020)',
      meaning:
        'The distinction between observable linguistic signals (form e) and the mapping between expressions and extralinguistic communicative intent (meaning M), central to debates over LLM comprehension.',
      source: 'Emily Bender & Alexander Koller, ACL (2020)',
      contrastTerm: 'Distributional conceptual-role semantics (Piantadosi & Hill)',
      teachingCue: 'Statistical fluency over text form is not automatically anchored to world referents.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Canonical Thought Experiments & Core Distinctions',
      competency:
        'Accurately state Turing\'s 1950 Imitation Game, Searle\'s 1980 Chinese Room (Strong vs. Weak AI), and Harnad\'s 1990 Symbol Grounding dictionary puzzle.',
      diagnosticCheck:
        'Explain why Searle agrees Weak AI works while rejecting Strong AI, and why a Chinese-Chinese dictionary traps a beginner.',
    },
    {
      tier: 'Intermediate',
      focus: 'Classic Objections, Replies & Benchmark Evolution',
      competency:
        'Reconstruct Turing\'s nine objections (especially Lovelace), Blockhead, Winograd schemas, Searle\'s six replies (Systems, Robot, Brain Simulator, Combination, Other Minds, Many Mansions), and Bender & Koller\'s Octopus Test.',
      diagnosticCheck:
        'Distinguish Harnad\'s robotic grounding from Searle\'s rejection of the Robot Reply, and explain how Blockhead refutes behaviorism.',
    },
    {
      tier: 'Advanced',
      focus: 'Architectural Counter-Moves & Theories of Computation',
      competency:
        'Evaluate Biological Naturalism, Churchlands\' Luminous Room, Dennett\'s Intentional Stance, Chollet\'s skill-acquisition efficiency, Piccinini\'s medium-independent vehicles, and Piantadosi & Hill\'s conceptual-role defense.',
      diagnosticCheck:
        'Compare how Churchland, Dennett, and Boden critique the CRA, and apply Chollet\'s denominator test to LLM Turing Test collapse.',
    },
    {
      tier: 'Expert',
      focus: 'Formal Proofs, Implementation & 2024–2026 Frontier Debates',
      competency:
        'Dissect the Lucas–Penrose consistency dilemma, Putnam/Searle pancomputationalist triviality theorems, Chalmers\'s CSA counterfactuals, Shagrir\'s semantic individuation, ARC-AGI-2, and Othello-GPT world-model probes.',
      diagnosticCheck:
        'Show how Chalmers\'s CSA + causal interventions rescue computationalism from Putnam\'s rock and ground modern mechanistic interpretability.',
    },
  ],
  coreConcepts: [
    {
      id: 'imitation-game',
      name: 'Turing\'s Imitation Game (1950)',
      tier: 'Basic',
      subfield: 'turing-test-intelligence',
      plainEnglishIntro:
        'Instead of arguing endlessly over fuzzy dictionary meanings of the word "think," Alan Turing proposed a practical test: put a computer and a human behind closed doors, chat with both over a keyboard, and see if the computer can fool the judge as often as a human does.',
      definition:
        'Alan Turing\'s (1950) operational criterion replacing the ambiguous question "Can machines think?" with a three-party text-only game in which a digital computer takes the place of a human contestant (originally a man imitating a woman) and tries to deceive an interrogator into misidentifying it at human-comparable rates.',
      intuitiveAnalogy:
        'Like judging a blindfolded violin audition behind a screen: instead of philosophizing about whether wood and metal "have musical soul," you test whether an expert listener can tell the automated instrument from a concert violinist.',
      mechanism:
        'In Section 1 of "Computing Machinery and Intelligence," Turing introduces a three-person game: Player A (a man) tries to trick Interrogator C into believing A is the woman, while Player B (a woman) tries to help C. In Section 2, Turing asks: "What will happen when a machine takes the part of A in this game?" Text-only teletype communication isolates cognitive performance from irrelevant physical appearance (body, voice, skin). Turing predicted that by 2000, machines with ~10^9 bits of storage could fool an average interrogator in a 5-minute test at least 30% of the time.',
      nuanceAndEdgeCases:
        'Crucially, Turing did *not* propose the Imitation Game as a *semantic definition* of thinking ("to think *means* to pass this game"), nor as a *necessary condition* (an alien or nonhuman mind might think without imitating human small-talk or pretending to be terrible at rapid multiplication!). Rather, he offered it as a practically sufficient, bias-free operational benchmark.',
      argueAndTeachPlaybook:
        'Always rescue Turing from two sloppy textbook errors: (1) he did NOT claim passing is *necessary* for thought; (2) his Section 1 baseline was a three-player deception benchmark, calibrated against human impostor error rates.',
      researchFrontierGap:
        'In 2024–2025, randomized pre-registered evaluations (Jones & Bergen) showed persona-prompted LLMs fooling judges >50–73% of the time in 5-minute chats—forcing AI science to move beyond short conversational imitation toward Chollet\'s ARC-AGI and Harnad\'s Total Turing Test.',
      linkedConceptIds: ['turing-nine-objections', 'blockhead-lookup-counterexample', 'llm-turing-collapse'],
      linkedSuiteIds: ['ai-foundations-semantics', 'ai-agency-agi-limits'],
      primarySource: 'Alan Turing, "Computing Machinery and Intelligence", Mind 59 (1950), Sections 1–2',
      recallAnchor: 'Three players (A, B, C) via teletype; operational replacement—sufficient benchmark, NOT necessary definition.',
    },
    {
      id: 'blockhead-lookup-counterexample',
      name: 'Ned Block\'s Blockhead Counterexample',
      tier: 'Intermediate',
      subfield: 'turing-test-intelligence',
      plainEnglishIntro:
        'Suppose programmers built a gigantic cheat-sheet containing every sensible conversation that could possibly happen in one hour, and a mindless computer simply looked up the pre-written reply for whatever you typed. It would pass the Turing Test flawlessly—yet obviously wouldn\'t have an ounce of intelligence!',
      definition:
        'Ned Block\'s (1981) anti-behaviorist thought experiment constructing a finite branching lookup-tree machine ("Blockhead" / Aunt Bertha) that stores pre-programmed sensible responses for every typographically possible bounded conversation of length N, passing any N-turn Turing Test without cognitive processing.',
      intuitiveAnalogy:
        'A mechanical jukebox wired with a billion pre-recorded tracks matching every conceivable question in a 5-minute interview: flawless answers on the surface, zero comprehension inside.',
      mechanism:
        'Because human typing speed and conversation duration N yield a strictly finite (though astronomically huge) set of possible input strings, a tree of precomputed responses is mathematically definable. Blockhead matches a real human\'s external input-output behavior identically throughout the test. Yet internally, each output is retrieved by blind table-indexing rather than syntactic parsing, belief formation, or inferential reasoning—demonstrating that *psychologism* (the internal causal process) is essential to intelligence.',
      nuanceAndEdgeCases:
        'Critics object that storing a 10^(1000)-branch tree exceeds the atoms in the observable universe. Block responds cleanly: physical infeasibility does *not* rescue philosophical behaviorism, because a conceptual analysis of "intelligence" shouldn\'t collapse into "behaving sensibly + cosmic memory limits." Moreover, modern hyperscale corpus memorization revives a statistical cousin of Blockhead inside finite neural weights.',
      argueAndTeachPlaybook:
        'Pair Blockhead with Geirhos et al.\'s *shortcut learning*: Blockhead is the pure limit case of solving a benchmark via memorized surface contingencies rather than causal reasoning.',
      researchFrontierGap:
        'Contemporary 2024–2026 memorization vs. grokking research asks where frontier transformers sit on the spectrum between compressed "statistical Blockhead" (memorized training trajectories) and true algorithmic generalization.',
      linkedConceptIds: ['imitation-game', 'benchmark-saturation-shortcuts', 'chollet-measure-of-intelligence'],
      linkedSuiteIds: ['ai-foundations-semantics', 'cogsci-computation-dynamics'],
      primarySource: 'Ned Block, "Psychologism and Behaviorism", Philosophical Review 90 (1981)',
      recallAnchor: 'Finite conversation lookup tree passes Turing Test with zero reasoning → Behaviorism fails sufficiency.',
    },
    {
      id: 'chinese-room-argument',
      name: 'Searle\'s Chinese Room Argument (CRA)',
      tier: 'Basic',
      subfield: 'chinese-room-intentionality',
      plainEnglishIntro:
        'Imagine locking a person who speaks only English inside a room with baskets of Chinese symbols and an English rulebook telling him: "When squiggle X comes in under the door, pass squiggle Y back out." Outsiders think someone inside speaks Chinese—yet the man inside doesn\'t understand a single word. That, says John Searle, is all a computer program ever does.',
      definition:
        'John Searle\'s (1980) celebrated thought experiment against Strong AI: a monolingual English speaker inside a closed room manipulates incoming Chinese characters purely by formal shape-matching instructions in English, passing a Chinese Turing Test externally while possessing zero semantic understanding of Chinese internally.',
      intuitiveAnalogy:
        'Copying calligraphic brush strokes from an index card matching pattern A to pattern B without knowing whether the ink spells "pass the salt" or "declare war."',
      mechanism:
        'Searle models Roger Schank\'s story-understanding scripts: the operator receives a batch of Chinese characters (script, story, questions) and consults an English manual correlating squiggles exclusively by formal shape (*syntax*). To external Chinese observers, the room\'s answers are indistinguishable from a native speaker\'s. Yet the operator—instantiating the exact formal steps of the computer program—has zero grasp of what any symbol refers to (*semantics*). Since the operator *is* running the complete program, instantiating a formal program cannot by itself suffice for understanding.',
      nuanceAndEdgeCases:
        'Notice the exact scope of Searle\'s conclusion: (1) he does *not* claim machines cannot think (brains *are* biological machines); (2) he does *not* reject Weak AI (computer simulation of cognition); (3) his conclusion depends specifically on denying that *formal symbol manipulation alone* creates intrinsic intentionality.',
      argueAndTeachPlaybook:
        'Present the CRA alongside its two immediate twin moves—Systems Reply ("the whole room understands") and Memorization ("take the room into an open field")—to show why this single paper launched 45+ years of cognitive science debate.',
      researchFrontierGap:
        'Modern 2023–2026 interpretability studies test whether transformer attention heads and residual streams remain Searlean formal syntax or realize structured internal causal world-models that complicate naive rulebook analogies.',
      linkedConceptIds: ['strong-vs-weak-ai', 'syntax-semantics-divide', 'cra-systems-reply'],
      linkedSuiteIds: ['ai-foundations-semantics', 'mind-intentionality-representation'],
      primarySource: 'John R. Searle, "Minds, Brains, and Programs", Behavioral and Brain Sciences 3 (1980)',
      recallAnchor: 'English clerk + Chinese squiggle rulebook = external Chinese fluency + zero internal understanding.',
    },
    {
      id: 'strong-vs-weak-ai',
      name: 'Strong AI vs. Weak AI',
      tier: 'Basic',
      subfield: 'chinese-room-intentionality',
      plainEnglishIntro:
        'Before attacking AI hype, John Searle carefully split AI into two claims: Weak AI says computers are awesome laboratory tools for studying how minds work (Searle loves Weak AI!). Strong AI says an appropriately programmed computer literally *has* a real conscious mind and understands what it reads (that\'s the claim Searle tries to demolish).',
      definition:
        'John Searle\'s (1980) foundational distinction between *Weak AI*—the modest methodological thesis that computers are extraordinarily powerful tools for formulating and testing rigorous theories of the mind—and *Strong AI*—the ontological thesis that an appropriately programmed computer literally *is* a mind capable of genuine understanding and cognitive states.',
      intuitiveAnalogy:
        'Weak AI is building a supercomputer weather model to understand hurricanes; Strong AI is claiming that running the weather software literally makes the server room wet and windy.',
      mechanism:
        'Weak AI uses computation as a *scientific simulation medium* (just as astrophysics simulates black holes without bending spacetime in the processor). Strong AI relies on *computational functionalism / substrate neutrality*: because mind is allegedly defined entirely by abstract program organization, *any* physical hardware executing the right program *instantiates* mental states rather than merely simulating them. Searle accepts Weak AI unconditionally while deploying the Chinese Room exclusively to refute Strong AI.',
      nuanceAndEdgeCases:
        'Beware of two common distortions: (1) "Weak AI" does *not* mean "narrow AI" (like chess-only engines vs. AGI)—a Weak AI simulation could model *general* human cognition while still remaining only a simulation! (2) Even rejecting Strong AI does not prove silicon *couldn\'t* think physically—it proves only that *running software alone* isn\'t what does the thinking.',
      argueAndTeachPlaybook:
        'Always clarify "Weak vs. Strong AI" (Searle\'s philosophical *simulation vs. instantiation* divide) separately from "Narrow vs. General AI" (engineering *domain breadth* divide).',
      researchFrontierGap:
        'Central to 2024–2026 AI consciousness assessments (Butlin, Long, Bengio et al. 2023): whether functional computational indicators (GNWT, higher-order loops) suffice for consciousness (Strong AI) or remain mere Weak-AI simulations.',
      linkedConceptIds: ['chinese-room-argument', 'searle-biological-naturalism', 'cra-other-minds-many-mansions'],
      linkedSuiteIds: ['ai-foundations-semantics', 'mind-consciousness-qualia-self'],
      primarySource: 'John R. Searle, "Minds, Brains, and Programs", BBS 3 (1980), Section 1',
      recallAnchor: 'Weak AI = simulation tool (Searle agrees); Strong AI = program literally IS a mind (Searle refutes).',
    },
    {
      id: 'symbol-grounding-problem',
      name: 'Harnad\'s Symbol Grounding Problem (1990)',
      tier: 'Basic',
      subfield: 'symbol-grounding-physical-computation',
      plainEnglishIntro:
        'Even if a computer matches every rule of grammar, how do arbitrary words like "apple" or "zebra" ever connect to real apples and zebras in the world rather than just pointing to other words in an endless dictionary? Solving that anchor problem is Stevan Harnad\'s Symbol Grounding Problem.',
      definition:
        'Stevan Harnad\'s (1990) foundational question for cognitive science and AI: How can the semantic interpretation of a formal symbol system be made *intrinsic to the system itself*, rather than merely parasitic on the minds of external human users—given that ungrounded symbol manipulation reduces to circular dictionary lookups?',
      intuitiveAnalogy:
        'Trying to anchor a drifting hot-air balloon by tying its ropes exclusively to other floating balloons—until at least some ropes fasten to solid ground, the whole fleet drifts unanchored.',
      mechanism:
        'Harnad notes that standard GOFAI Physical Symbol Systems (Newell & Simon; Fodor) are systematically *ungrounded*: every symbol ("horse," "stripes") gets meaning only because programmers assign labels, leaving the system trapped in a Chinese-Chinese dictionary merry-go-round. Harnad solves the problem from the bottom up: sensory transducers produce analog *iconic representations*, which connectionist neural networks sort into invariant *categorical representations*; atomic symbols are then tethered directly to these causal sensory invariants, allowing compositional symbolic reasoning ("zebra = horse + stripes") to inherit intrinsic real-world reference.',
      nuanceAndEdgeCases:
        'Crucial philosophical difference from Searle: Harnad treats Symbol Grounding as *solvable by non-biological robotics* (Total Turing Test), whereas Searle insists even a sensor-equipped robot lacks *conscious biological causal powers*—so grounding solves *external causal reference* without automatically settling *qualia/consciousness*.',
      argueAndTeachPlaybook:
        'Position Harnad (1990) as the vital bridge connecting Searle (1980), Fodor & Pylyshyn (1988), and Bender & Koller (2020): every modern multimodal grounding debate descends directly from Harnad\'s 1990 paper.',
      researchFrontierGap:
        'Live 2024–2026 debates investigate whether multimodal VLMs (trained on paired web images and captions) achieve genuine Harnadian causal grounding or remain passively correlated unless embedded in active closed-loop sensorimotor agency.',
      linkedConceptIds: ['chinese-dictionary-circularity', 'iconic-categorical-symbolic-triad', 'bender-koller-octopus-test'],
      linkedSuiteIds: ['ai-foundations-semantics', 'mind-intentionality-representation'],
      primarySource: 'Stevan Harnad, "The Symbol Grounding Problem", Physica D 42 (1990)',
      recallAnchor: 'Make symbol meaning *intrinsic* (not programmer-parasitic) by anchoring atoms in sensory icons & categories.',
    },
    {
      id: 'piccinini-mechanistic-computation',
      name: 'Piccinini\'s Mechanistic Account of Physical Computation',
      tier: 'Advanced',
      subfield: 'symbol-grounding-physical-computation',
      plainEnglishIntro:
        'How do we explain why a laptop or a neuron genuinely computes, while a rock or a rainstorm does not—without pretending computation is "just in the eye of the beholder"? Gualtiero Piccinini says: look for a real functional mechanism evolved or engineered to process medium-independent signals by formal rules.',
      definition:
        'Gualtiero Piccinini\'s (2007, 2015) objective, non-semantic theory of computation: a concrete physical system computes iff it is a *functional mechanism* whose teleological (proper) function is to manipulate *medium-independent vehicles* (concrete digits or analog variables) according to rules sensitive solely to structural differences among vehicle states.',
      intuitiveAnalogy:
        'A mechanical cash register isn\'t computing just because someone projects numbers onto its gears—its cogs, levers, and detents were functionally organized specifically to carry digit differences reliably.',
      mechanism:
        'Piccinini navigates cleanly between two philosophical disasters: (1) *Pancomputationalism* (Putnam/Searle: every rock implements every program) and (2) *Semantic View* (Fodor/Shagrir: no computation without external world-representing meaning). By grounding computation in *teleological mechanistic explanation* (like biology explains hearts pumping blood) plus *medium-independence* (manipulating structural degrees of freedom independently of specific physics), Piccinini makes computation both *observer-independent* (objective fact about physical mechanisms) and *pre-semantic* (a circuit computes even before anyone assigns external world meanings to its registers).',
      nuanceAndEdgeCases:
        'Piccinini handles *non-biological artifacts* via designer/user teleology and *brains/organisms* via natural-selection/goal-directed biological functions. Critics (Shagrir 2022; Coelho Mollo) push back: can teleological mechanistic function resolve AND vs. OR gate voltage ambiguity without smuggling in representational content? Piccinini answers that *internal functional coupling* (how the gate drives downstream displays/effectors) fixes computational identity without external world semantics.',
      argueAndTeachPlaybook:
        'Present Piccinini (2015) as the gold-standard contemporary synthesis in philosophy of computation: it unifies Craver/Bechtel *New Mechanism* with Turing computability to defeat both Searle\'s WordStar wall and Putnam\'s rock.',
      researchFrontierGap:
        'In 2024–2026 mechanistic interpretability, Piccinini\'s framework provides the ontological justification for treating attention heads and MLP neurons as *real objective computational sub-mechanisms* rather than arbitrary observer projections.',
      linkedConceptIds: ['medium-independent-vehicles', 'putnam-searle-pancomputationalism', 'chalmers-csa-implementation'],
      linkedSuiteIds: ['ai-foundations-semantics', 'neuro-reduction-mechanisms'],
      primarySource: 'Gualtiero Piccinini, Physical Computation: A Mechanistic Account (2015)',
      recallAnchor: 'Functional mechanism + medium-independent vehicles = objective, non-semantic computation (no WordStar walls).',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-syntax-to-grounding-master',
      title: 'The Grand Dialectic: Turing Behavioral Test → Searle Chinese Room → Harnad Grounding → LLM Meaning',
      subfield: 'symbol-grounding-physical-computation',
      arcSummary:
        'Connects all three subfields of Suite 10 into one continuous 75-year philosophical arc: from behavioral mimicry, to the syntax-semantics chasm, to bottom-up sensorimotor grounding and contemporary transformer world models.',
      synthesisTakeaway:
        'Every decade stripped away a shallower proxy for understanding: first raw text mimicry (Turing/Blockhead), then ungrounded syntax (Searle), then static text-form statistics (Bender & Koller), leaving causal world-models and embodied grounding at the frontier.',
      linkedConceptIds: [
        'imitation-game',
        'chinese-room-argument',
        'symbol-grounding-problem',
        'bender-koller-octopus-test',
        'structural-isomorphism-world-models',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Operational Behaviorism',
          thinkerOrText: 'Alan Turing (1950)',
          claim:
            'Indistinguishable conversational performance via teletype sets the operational benchmark for thinking machines.',
          transitionWhy:
            'Prompted Searle and Block to ask whether passing text imitation reveals *real* understanding inside.',
        },
        {
          stepNumber: 2,
          label: 'The Syntax–Semantics Wall',
          thinkerOrText: 'John Searle (1980)',
          claim:
            'Even flawless Chinese conversation generated by formal rules leaves zero semantic comprehension inside the room.',
          transitionWhy:
            'Pushed cognitive scientists to ask *how* symbols could ever acquire genuine meaning rather than staying arbitrary tokens.',
        },
        {
          stepNumber: 3,
          label: 'Bottom-Up Iconic Grounding',
          thinkerOrText: 'Stevan Harnad (1990)',
          claim:
            'Anchor symbols in analog sensory icons and neural categories via the Total Turing Test to break dictionary circularity.',
          transitionWhy:
            'Challenged anew by 2020s text-only LLMs displaying apparent semantic grasp without eyes or hands.',
        },
        {
          stepNumber: 4,
          label: 'The LLM Form vs. World-Model Clash',
          thinkerOrText: 'Bender & Koller (2020) vs. Piantadosi & Hill / Pavlick (2022–2023)',
          claim:
            'Octopus skepticism (form alone misses intent/world) collides with emergent geometric world models (Othello-GPT).',
          transitionWhy:
            'Defines 2024–2026 research uniting multimodal grounding, ARC-AGI abstraction, and causal mechanistic interpretability.',
        },
      ],
    },
    {
      id: 'chain-turing-objections-to-child-machine',
      title: 'Turing\'s Defense Architecture: Nine Objections to the Learning Child-Machine',
      subfield: 'turing-test-intelligence',
      arcSummary:
        'Shows how Turing\'s 1950 paper moves systematically from operational test design through preemptive philosophical refutations to his remarkably prescient proposal of machine learning via reinforcement.',
      synthesisTakeaway:
        'Turing anticipated both modern mathematical anti-mechanists and modern reward-trained learning machines in the very same 1950 essay.',
      linkedConceptIds: [
        'imitation-game',
        'turing-nine-objections',
        'lady-lovelace-objection',
        'lucas-penrose-godel-argument',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Replace the Question',
          thinkerOrText: 'Turing (1950), Sections 1–2',
          claim:
            'Swap "Can machines think?" for the empirical three-party Imitation Game.',
          transitionWhy:
            'Requires clearing away theological, emotional, mathematical, and philosophical roadblocks.',
        },
        {
          stepNumber: 2,
          label: 'Neutralize A Priori Objections',
          thinkerOrText: 'Turing (1950), Section 6 (Objections 1–5)',
          claim:
            'Disarm Theological, Heads-in-the-Sand, Mathematical (Gödelian fallibility), Consciousness (solipsism parity), and Disabilities arguments.',
          transitionWhy:
            'Leaves the core engineering challenge: how could a machine possibly acquire flexible, surprising, rule-transcending adult behavior?',
        },
        {
          stepNumber: 3,
          label: 'Answer Lovelace & Informality',
          thinkerOrText: 'Turing (1950), Section 6 (Objections 6–8)',
          claim:
            'Show that rule-governed systems regularly surprise humans and obey physical laws of behavior without explicit rigid conduct rules.',
          transitionWhy:
            'Motivates abandoning pure hand-coding in favor of developmental learning.',
        },
        {
          stepNumber: 4,
          label: 'Propose the Child-Machine',
          thinkerOrText: 'Turing (1950), Section 7 ("Learning Machines")',
          claim:
            'Build a simpler child-program with reward/punishment channels and educate it to reach adult intelligence—foreshadowing RL and deep learning.',
          transitionWhy:
            'Directly links 1950 AI theory to modern gradient-trained and RLHF-tuned neural architectures.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-turing-operationalism',
      title: 'Turing\'s Operational Replacement Argument (1950)',
      subfield: 'turing-test-intelligence',
      proponent: 'Alan M. Turing',
      sourceWork: '"Computing Machinery and Intelligence", Mind 59 (1950)',
      premises: [
        'P1: Ordinary usage of "machine" and "think" is too vague and culturally loaded to settle via statistical dictionary polling.',
        'P2: A text-only three-party Imitation Game strips away irrelevant biological bias (appearance, flesh) while testing open-ended linguistic reasoning.',
        'P3: If a machine performs indistinguishably from a human witness across arbitrary unrestricted conversational probing, refusing to credit it with intelligence reflects arbitrary prejudice unless an independent defect is shown.',
        'P4: None of the nine classical objections (Theological, Gödelian, Consciousness, Lovelace, Continuity, Informality, ESP, etc.) establishes an in-principle barrier.',
      ],
      bridgeRule:
        'Pragmatic Operational Replacement: Replace an intractable folk-concept with an unbiased empirical sufficient condition.',
      conclusion:
        'The scientific question of machine intelligence is best pursued by building discrete-state learning machines capable of winning the Imitation Game.',
      steelmanVersion:
        'Turing never commits crude logical behaviorism ("thinking means nothing beyond typing"); he offers a *scientific proxy* strong enough to motivate 75 years of empirical AI research.',
      classicObjection:
        'Block (1981) & Searle (1980): Indistinguishable finite text output can be produced by blind lookup trees (Blockhead) or uncomprehending formal symbol rules (Chinese Room)—refuting behavioral sufficiency.',
      counterReply:
        'Turingians reply that any *physically constructible, learning-based* agent (Section 7 Child-Machine) passing unrestricted adversarial cross-examination cannot rely on a Blockhead lookup table; yet Jones & Bergen (2025) show short 5-minute tests *do* collapse via style mimicry, demanding stricter tests.',
      seminarDebateMove:
        'Ask: "Did Turing claim failing the test proves you DON\'T think?" (No! Non-human minds or quiet systems could fail human-imitation tests while thinking.)',
      teachingAnalogy:
        'Blind-screen orchestral auditions remove visual bias against unusual performers—yet if a player-piano fools a short 30-second audition, you lengthen the audition into sight-reading (ARC-AGI).',
    },
    {
      id: 'arg-searle-chinese-room',
      title: 'Searle\'s Chinese Room Argument Against Strong AI (1980)',
      subfield: 'chinese-room-intentionality',
      proponent: 'John R. Searle',
      sourceWork: '"Minds, Brains, and Programs", Behavioral and Brain Sciences 3 (1980)',
      premises: [
        'P1: Strong AI claims that instantiating an appropriate formal computer program suffices to constitute genuine cognitive understanding (semantics).',
        'P2: A monolingual English speaker inside the Chinese Room follows the exact formal symbol-manipulation rules of a Chinese-conversation program.',
        'P3: From the outside, the room passes the Chinese Turing Test flawlessly; yet inside, the operator understands zero Chinese—manipulating symbols solely by formal shape (syntax).',
        'P4: Nothing in formal syntax alone fixes or generates semantic content ("syntax is not sufficient for semantics").',
      ],
      bridgeRule:
        'Counterexample to Sufficiency: One instance of instantiating the complete program without understanding falsifies the claim that program instantiation suffices for understanding.',
      conclusion:
        'Strong AI is false: running a formal computer program is never by itself sufficient for semantic understanding or intentionality.',
      steelmanVersion:
        'Even granting Weak AI\'s full empirical utility and granting that non-carbon hardware might think if it matched brain physics (Many Mansions), *abstract software alone* cannot constitute mental content.',
      classicObjection:
        'Systems Reply (Berkeley) + Dennett/Churchland: The clerk is only the CPU, not the whole system; attributing ignorance of Chinese to the *system* from the clerk\'s ignorance commits a fallacy of division (like saying no neuron speaks English), amplified by slow serial caricature (Luminous Room).',
      counterReply:
        'Searle\'s Internalization Move: Let the clerk memorize the entire rulebook and work in an open field. He *is* now the entire physical system—yet still understands zero Chinese. (Copeland replies: memorizing creates a distinct *virtual Chinese agent* co-inhabiting the clerk\'s brain.)',
      seminarDebateMove:
        'Always verify whether an opponent attacks P3 ("he actually *does* somehow understand?"), shifts the subject of understanding (Systems Reply), or rejects Searle\'s premise of intrinsic original intentionality (Dennett).',
      teachingAnalogy:
        'Following a phonetic transcription sheet to sing a song in an unfamiliar language: listeners hear fluent pronunciation while you have no idea what the lyrics mean.',
    },
    {
      id: 'arg-harnad-symbol-grounding',
      title: 'Harnad\'s Symbol Grounding Argument & Hybrid Solution (1990)',
      subfield: 'symbol-grounding-physical-computation',
      proponent: 'Stevan Harnad',
      sourceWork: '"The Symbol Grounding Problem", Physica D 42 (1990)',
      premises: [
        'P1: Purely symbolic systems manipulate arbitrary tokens governed solely by syntactic rules referencing other tokens.',
        'P2: Attempting to derive intrinsic semantic meaning purely from symbol-to-symbol rules replicates trying to learn Chinese solely from a Chinese-to-Chinese dictionary (infinite circular regress).',
        'P3: Therefore, symbolic tokens must be grounded bottom-up in non-symbolic representations anchored causally to the physical world.',
        'P4: Analog sensory *iconic representations* plus connectionist invariant *categorical detectors* ground primitive symbols, enabling higher composite symbols ("zebra = horse + stripes") to inherit grounded meaning.',
      ],
      bridgeRule:
        'Foundational Regress-Stopper: Arbitrary symbol relations require non-arbitrary causal-sensory anchors at the base layer to fix reference.',
      conclusion:
        'Pure symbolic AI is ungrounded; intrinsic (non-parasitic) symbol meaning requires a hybrid sensorimotor architecture linking analog icons and categorical invariants to compositional symbols (Total Turing Test).',
      steelmanVersion:
        'Harnad preserves Fodor\'s compositional productivity at the top layer while solving Fodor\'s grounding deficit at the bottom layer via connectionist perceptual invariants.',
      classicObjection:
        'Double challenge: (1) Searle objects that even a Total-Turing-Test robot still pushes digital signals internally without conscious biological causal powers; (2) Piantadosi & Hill (2022) object that rich distributional conceptual-role graphs encode real semantic structure even without sensory transducers.',
      counterReply:
        'Harnad distinguishes *causal semantic grounding* (objective physical reference, which T3 robots achieve!) from *phenomenal qualia* (where Searle\'s dispute lives), and challenges pure distributionalists to break permutation symmetry without external world contact.',
      seminarDebateMove:
        'Draw the 3-tier pyramid (Iconic → Categorical → Symbolic) and ask: "Which tier did GOFAI miss? Which tier did pure PDP miss? Which tier are text-only LLMs missing?"',
      teachingAnalogy:
        'Currency backed by gold: paper bills (symbols) can circulate cleanly among merchants *only* because base denominations connect to real physical goods (icons/categories) rather than circulating purely among counterfeit printers.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-suite10-master-triage',
    title: 'Master Triage: Diagnosing Any AI "Understanding / Intelligence" Claim Across All Three Subfields',
    subfield: 'turing-test-intelligence',
    purpose:
      'An integrated 4-step analytical protocol uniting Turing/Chollet (Behavioral & Generalization), Searle (Intentionality), and Harnad/Piccinini (Grounding & Physical Computation) to evaluate any AI system.',
    steps: [
      {
        phase: 'Step 1: Behavioral & Generalization Audit (Subfield 1)',
        operation:
          'Test whether apparent fluency survives adversarial counterfactual flips (Winograd) and low-prior rule induction (Chollet\'s ARC-AGI), ruling out short-form Turing mimicry and Blockhead/shortcut memorization.',
        edgeCaseFailure:
          'Equating 5-minute chat persuasion (Jones & Bergen 2025) or contaminated benchmark scores with fluid general intelligence.',
      },
      {
        phase: 'Step 2: Intentionality & Syntax–Semantics Audit (Subfield 2)',
        operation:
          'Classify whether claims assert Weak AI (useful simulation), Strong AI (syntax suffices for mind), or Biological/Causal Equivalence (Many Mansions); sort attributions into Original, Derived, or As-If intentionality.',
        edgeCaseFailure:
          'Conflating metaphorical "the model thinks/wants" (as-if) with literal first-person semantic grasp (original).',
      },
      {
        phase: 'Step 3: Symbol Grounding & World-Model Audit (Subfield 3a)',
        operation:
          'Check whether representations are trapped in Chinese-dictionary / Bender-Koller form-only loops, exhibit structured conceptual-role world models (Othello-GPT), or possess causal sensorimotor grounding (Harnad T3).',
        edgeCaseFailure:
          'Treating dense vector embeddings as automatically "grounded" without checking causal world coupling or permutation stability.',
      },
      {
        phase: 'Step 4: Physical Computation Implementation Audit (Subfield 3b)',
        operation:
          'Verify whether claimed internal algorithms satisfy Chalmers\'s counterfactual CSA transitions (via causal interventions) and Piccinini\'s mechanistic medium-independent vehicles rather than Putnam/Searle post-hoc projections.',
        edgeCaseFailure:
          'Reading a linear probe correlation as proof of a causal computational circuit without interchange interventions.',
      },
    ],
    workedCase: {
      scenario:
        'A frontier multimodal Vision-Language-Action (VLA) robot passes a 5-minute chat test, sorts physical fruit by verbal command, yet fails when asked to invent a novel tool combination from unfamiliar objects.',
      diagnosis:
        'Step 1: Passes T2 chat (non-diagnostic per Turing Test Collapse) and partial T3, yet fails Chollet fluid-generalization efficiency on novel rules. Step 2: Searle views its sensorimotor mappings as complex syntax lacking biological causal powers (Man-in-Robot-Head). Step 3: Partial Harnadian categorical grounding on seen fruit, brittle outside training priors. Step 4: Genuinely computes via Piccinini\'s mechanistic medium-independent vehicles and Chalmers\'s counterfactual CSA transitions.',
    },
    applyInDebateOrTeaching:
      'Use these 4 steps as a checklist on any AI paper: (1) Generalization? (2) Intentionality? (3) Grounding? (4) Real causal computation?',
  },
  wisdomOutline: [
    'Turing\'s 1950 Imitation Game was a pragmatic operational sufficient benchmark calibrated against human impostor rates—never a behaviorist definition of mind.',
    'Blockhead (1981) refutes pure behaviorism conceptually; Shortcut Learning and LLM Turing Collapse refute it empirically.',
    'Intelligence is not static task skill bought with infinite data; per Chollet (2019), intelligence is skill-acquisition efficiency relative to fixed priors and experience.',
    'Searle\'s Chinese Room endorses Weak AI (simulation) while attacking Strong AI (formal syntax alone suffices for semantics)—and explicitly concedes non-carbon machines could think *if* they match brain causal powers (Many Mansions).',
    'Harnad\'s Symbol Grounding Problem asks for *external causal anchoring* (solvable by T3 robots), whereas Searle\'s CRA asks for *intrinsic first-person semantics* (unsolved even by robots, per Searle).',
    'Putnam\'s Rock and Searle\'s WordStar Wall show naive state-mapping trivializes computation; Chalmers\'s counterfactual CSAs and Piccinini\'s medium-independent functional mechanisms make physical computation objective.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Operational Proxy Substitution & Goodhart Collapse',
        subfield: 'turing-test-intelligence',
        mechanics:
          'Replacing a hard-to-define capacity ("intelligence" / "understanding") with an observable proxy test—until optimization pressure saturates the proxy via shortcuts rather than capturing the target capacity.',
        canonicalExamples: [
          'Imitation Game → Persona-prompted LLM Turing Test collapse (2025)',
          'Winograd Schema Challenge → WinoGrande dataset artifact shortcuts',
        ],
        recognitionCue:
          'When models beat human benchmarks yet fail trivial counterfactual twists.',
        teachingHook: 'Goodhart\'s Law in AI: when passing the Turing Test becomes the optimization target, conversational style replaces reasoning.',
        linkedConceptIds: ['imitation-game', 'winograd-schema-challenge', 'benchmark-saturation-shortcuts', 'llm-turing-collapse'],
      },
      {
        name: 'Internalist Causal Powers vs. Externalist Coupling',
        subfield: 'chinese-room-intentionality',
        mechanics:
          'A recurring fork over whether meaning lives inside intrinsic micro-physics (Searle\'s biochemistry) or across external causal/functional relations to the environment (Robot Reply, Harnad, Teleosemantics).',
        canonicalExamples: [
          'Searle\'s Biological Naturalism vs. Yale Robot Reply',
          'Searle\'s Man-in-Robot-Head vs. Harnad\'s Total Turing Test',
        ],
        recognitionCue:
          'Debates asking whether rewiring sensory inputs and motor outputs changes what happens inside the skull.',
        teachingHook: 'Ask: "If we plug cameras into the Chinese Room, does meaning enter the room, or just more unreadable bytes?"',
        linkedConceptIds: ['cra-robot-reply', 'searle-biological-naturalism', 'total-turing-test-t3'],
      },
      {
        name: 'Architectural Scale & Emergence Reversal',
        subfield: 'chinese-room-intentionality',
        mechanics:
          'Thought experiments using slow, serial, human-scale analogies (clerk flipping paper, man shaking magnet) bias intuition against macro-scale parallel emergent systems.',
        canonicalExamples: [
          'Churchland & Churchland\'s Luminous Room (1990)',
          'Dennett\'s Intuition Pump critique of the CRA (1980, 2013)',
        ],
        recognitionCue:
          'Critiques exposing that a thought experiment strips away speed, parallelism, and hierarchical virtual architecture.',
        teachingHook: 'Never judge a 100-billion-parameter parallel engine by watching one clerk flip index cards at 1 Hz.',
        linkedConceptIds: ['churchland-luminous-room', 'dennett-intuition-pump-intentional-stance', 'cra-systems-reply'],
      },
      {
        name: 'Underdetermination of Reference by Formal Structure',
        subfield: 'symbol-grounding-physical-computation',
        mechanics:
          'Internal syntactic or formal relational graphs remain invariant under arbitrary relabeling/permutation unless anchored externally or constrained causally.',
        canonicalExamples: [
          'Harnad\'s Chinese-Chinese Dictionary circularity (1990)',
          'Putnam\'s Rock / Searle\'s WordStar Wall mapping triviality (1988/1992)',
          'Bender & Koller\'s Octopus Test (2020)',
        ],
        recognitionCue:
          'Arguments showing that pure internal token/state relations leave external meaning or physical computation ambiguous.',
        teachingHook: 'An unlabeled subway map fits infinitely many cities until at least three stations are pinned to GPS coordinates.',
        linkedConceptIds: ['chinese-dictionary-circularity', 'putnam-searle-pancomputationalism', 'bender-koller-octopus-test'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'mind-metaphysics-dualism',
        targetSuiteTitle: 'Dualism, Physicalism & Mental Causation',
        bridgeConcept: 'Biological Naturalism, Multiple Realizability & Functionalism',
        structuralParallel:
          'Searle\'s rejection of computational functionalism parallels physicalist debates over Putnam\'s Multiple Realizability and Kim\'s causal exclusion.',
        keyContrast:
          'Putnam (1967) invented Multiple Realizability to favor software functionalism over brain identity; Searle (1992) argues specific biological causal powers limit substrate neutrality while Putnam (1988) undermines naive functionalist implementation.',
        teachingBridge:
          'Show how Putnam both *launched* functionalism in 1967 and *attacked* naive computationalism in 1988!',
      },
      {
        targetSuiteId: 'cogsci-4e-predictive',
        targetSuiteTitle: '4E Cognition & Predictive Processing',
        bridgeConcept: 'Embodied Sensorimotor Grounding & Total Turing Test',
        structuralParallel:
          'Harnad\'s iconic/categorical grounding and the Yale Robot Reply converge directly with Embodied/Enactive cognition: representation cannot float free of closed-loop action-perception.',
        keyContrast:
          'Radical enactivists (Hutto, Myin) reject *representations* altogether, whereas Harnad keeps *grounded symbolic representations* built atop sensorimotor categories.',
        teachingBridge:
          'Contrast Harnad (grounded symbols) vs. Bender & Koller (embodied communicative intent) vs. Radical Enactivism (no internal symbols needed).',
      },
      {
        targetSuiteId: 'ai-ethics-fairness-opacity',
        targetSuiteTitle: 'Fairness Impossibility, XAI & Manipulation',
        bridgeConcept: 'Anthropomorphic Illusion, Stochastic Parrots & Epistemic Opacity',
        structuralParallel:
          'When persona-tuned LLMs collapse the Turing Test (Jones & Bergen 2025), users over-trust derived/as-if linguistic fluency as genuine comprehension and moral authority.',
        keyContrast:
          'Philosophy of AI semantics asks *whether* the model actually understands; AI ethics asks *what harm occurs* when humans mistakenly treat fluent syntax as grounded testimony.',
        teachingBridge:
          'Link Bender & Koller (2020) directly to Bender, Gebru et al. (2021) "Stochastic Parrots" ethical risks!',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-turing-necessary-condition',
      trapName: 'Treating the Turing Test as a Necessary Condition for Thinking',
      subfield: 'turing-test-intelligence',
      severity: 'Classic',
      confusedPair: 'Operational sufficient benchmark vs. necessary essence of thought',
      whySmartLearnersFallForIt:
        'Students read "replace \'Can machines think?\' with the Imitation Game" as an equivalence definition.',
      exactDistinction:
        'Turing explicitly asks: "May not machines carry out something which ought to be described as thinking but which is very different from what a man does?" Passing is an operational *sufficient* heuristic (though challenged by Blockhead), NOT a necessary requirement.',
      primarySourceDisproof: 'Alan Turing, Mind 59 (1950), Section 2.',
      quickDiagnosticTest: 'Can a mute dolphin or alien mathematician think without imitating human teletype banter? Yes, Turing agrees!',
      argueToExposeIt: 'Quote Section 2 directly to refute any claim that Turing barred non-humanlike minds.',
    },
    {
      id: 'dist-turing-esp-ignored',
      trapName: 'Dismissing Turing\'s Nine Objections as Only Metaphysical',
      subfield: 'turing-test-intelligence',
      severity: 'Subtle',
      confusedPair: 'Purely a priori objections vs. Turing\'s serious empirical treatment of ESP & Continuity',
      whySmartLearnersFallForIt:
        'Modern readers chuckle at "Extrasensory Perception" and assume Turing dismissed it as nonsense.',
      exactDistinction:
        'Turing wrote that statistical evidence for telepathy seemed overwhelming to him at the time—and seriously proposed putting the witness in a "telepathy-proof room" if ESP existed so human telepathy wouldn\'t skew the Imitation Game!',
      primarySourceDisproof: 'Alan Turing, Mind 59 (1950), Section 6.9.',
      quickDiagnosticTest: 'Which objection did Turing propose neutralizing with a shielded physical test room?',
      argueToExposeIt: 'Show how Turing treated empirical anomalies with experimental rigor rather than ideological dismissal.',
    },
    {
      id: 'dist-syntax-incompatible-semantics',
      trapName: 'Thinking Searle Says Syntax and Semantics Are Mutually Exclusive',
      subfield: 'chinese-room-intentionality',
      severity: 'Classic',
      confusedPair: 'Syntax is *not sufficient* for semantics vs. Syntax *cannot coexist* with semantics',
      whySmartLearnersFallForIt:
        'Hearing "syntax ≠ semantics" makes learners think formal rules prevent meaning.',
      exactDistinction:
        'Human English speech and logic proofs clearly have *both* syntax and semantics! Searle\'s Axiom 3 states solely that *syntax by itself* is neither constitutive of nor sufficient for semantics.',
      primarySourceDisproof: 'John Searle, Scientific American 262 (1990), Axiom 3.',
      quickDiagnosticTest: 'Does the sentence "Snow is white" lose its meaning because it obeys English syntax? Obviously not!',
      argueToExposeIt: 'Always emphasize the quantifier: "syntax *by itself* is not *sufficient*."',
    },
    {
      id: 'dist-biological-naturalism-dualism',
      trapName: 'Mistaking Searle\'s Biological Naturalism for Property Dualism',
      subfield: 'chinese-room-intentionality',
      severity: 'Subtle',
      confusedPair: 'Irreducible first-person biological feature vs. non-physical dualist property',
      whySmartLearnersFallForIt:
        'Searle insists consciousness has a "first-person ontology" irreducible to third-person neural firing descriptions, sounding superficially like Chalmers\'s property dualism.',
      exactDistinction:
        'Searle fiercely rejects both substance and property dualism, insisting consciousness is an ordinary higher-level biological feature of the physical brain caused by neurons (like digestion or liquidity)—irreducible only epistemically/ontologically in the way first-person experience resists third-person behavioral redefinition.',
      primarySourceDisproof: 'John Searle, The Rediscovery of the Mind (1992), Chapters 1 & 5.',
      quickDiagnosticTest: 'Does Searle think consciousness violates physical closure or exists outside biological causality? Never!',
      argueToExposeIt: 'Use Searle\'s own liquidity analogy: liquidity isn\'t "dualism" over H₂O, yet it isn\'t identical to one single molecule either.',
    },
    {
      id: 'dist-harnad-every-word-sensory',
      trapName: 'Assuming Harnad Requires Direct Sensory Experience for Every Word',
      subfield: 'symbol-grounding-physical-computation',
      severity: 'Subtle',
      confusedPair: 'Grounding atomic primitives vs. directly perceiving every composite concept',
      whySmartLearnersFallForIt:
        'If symbols must connect to sensory icons, learners assume you can\'t understand "unicorn" or "zebra" without seeing one.',
      exactDistinction:
        'Harnad explicitly explains that once primitive symbols ("horse," "stripes," "horn") are grounded in iconic and categorical representations, composite symbols ("zebra = horse + stripes") inherit grounded semantics *purely symbolically* without direct sensory encounter.',
      primarySourceDisproof: 'Stevan Harnad, Physica D 42 (1990), Section 3.',
      quickDiagnosticTest: 'Have you ever seen a unicorn? Yet is "unicorn = horse + horn" meaningless? Not under Harnad\'s hybrid model!',
      argueToExposeIt: 'Contrast *atomic grounding* (requires causal icons/categories) with *compositional grounding* (inherited symbolically).',
    },
    {
      id: 'dist-chalmers-csa-semantic',
      trapName: 'Thinking Chalmers\'s CSA Relies on Observer Semantics to Stop Rocks',
      subfield: 'symbol-grounding-physical-computation',
      severity: 'Lethal',
      confusedPair: 'Objective counterfactual causation (Chalmers) vs. semantic individuation (Shagrir)',
      whySmartLearnersFallForIt:
        'Since Chalmers cares about consciousness and mental representation, learners assume his implementation theory invokes meaning.',
      exactDistinction:
        'Chalmers (1996, 2011) constructs a *strictly non-semantic* implementation criterion: physical counterfactual causal structure + combinatorial state decomposition stops Putnam\'s rock objectively without appealing to representational content or human observers.',
      primarySourceDisproof: 'David Chalmers, Synthese 108 (1996) & J. Cogn. Sci. 12 (2011).',
      quickDiagnosticTest: 'Check Chalmers\'s CSA definition: does it mention truth conditions or human interpreters? No—only physical subregions and causal conditionals!',
      argueToExposeIt: 'Contrast Chalmers (non-semantic counterfactuals) cleanly against Shagrir (semantic individuation) and Putnam/Searle (pancomputationalism).',
    },
  ],
  questions: [
    // ==================== SUBFIELD 1: turing-test-intelligence (Q1..20) ====================
    {
      id: 'afs-q001',
      number: 1,
      tier: 'Basic',
      subfield: 'turing-test-intelligence',
      topic: 'Turing\'s Imitation Game Setup',
      sourceAnchor: 'Alan Turing, "Computing Machinery and Intelligence", Mind 59 (1950), Section 1–2',
      stem: 'In Section 1 of Turing\'s 1950 paper, what is the original three-party baseline setup of the Imitation Game before a machine is introduced?',
      options: [
        'A man (A) and a woman (B) communicate via teletype with an interrogator (C), who must identify which player is the woman while A tries to deceive C',
        'A philosopher (A) debates a physicist (B) while a computer attempts to score their logical consistency',
        'A single human (A) tries to guess whether a silent robot (B) has conscious visual qualia',
        'Two digital computers attempt to translate Latin poetry into English under time constraints',
      ],
      correctIndex: 0,
      correctExplanation:
        'Turing introduces the Imitation Game first with a man (A), a woman (B), and an interrogator (C) via typewritten messages; only in Section 2 does a machine take the part of A so its deception rate can be compared against the human baseline.',
      teachingTakeaway:
        'Turing\'s original game calibrated machine deception against a human gender-imitation error baseline rather than demanding 100% infallibility.',
      distractorAnalysis: {
        1: {
          trapName: 'Debate Benchmark Retrojection',
          whyTempting: 'Sounds like a plausible academic test of rationality.',
          refutation: 'Section 1 explicitly uses a man, a woman, and a hidden interrogator guessing gender.',
        },
        2: {
          trapName: 'Qualia Conflation',
          whyTempting: 'Confuses Turing\'s operational test with later consciousness debates.',
          refutation: 'Turing expressly avoids asking directly about inner consciousness in Section 1–2.',
        },
        3: {
          trapName: 'Machine-Translation anachronism',
          whyTempting: 'Early 1950s AI did explore translation, making it seem topical.',
          refutation: 'Section 1 is a social conversational deception game, not a translation race.',
        },
      },
    },
    {
      id: 'afs-q002',
      number: 2,
      tier: 'Basic',
      subfield: 'turing-test-intelligence',
      topic: 'Operational Replacement Strategy',
      sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 1–2',
      stem: 'Why does Turing propose replacing the question "Can machines think?" with the Imitation Game?',
      options: [
        'Because the folk words "machine" and "think" are too ambiguous and emotionally loaded, whereas an operational game yields an unambiguous empirical criterion',
        'Because Turing believed the word "think" literally means "manipulating ASCII characters over a telegraph wire"',
        'Because Turing wanted to prove that no biological brain could ever match a digital computer',
        'Because Turing held that passing the Imitation Game is a strictly necessary condition without which no organism can think',
      ],
      correctIndex: 0,
      correctExplanation:
        'Turing opens his paper by rejecting a statistical survey of ordinary word usage ("machine" and "think"), substituting a clean, bias-free operational test.',
      teachingTakeaway:
        'Turing offered an empirical proxy for research—neither a semantic reduction of "think" nor a necessary condition excluding alien/nonhuman thought.',
      distractorAnalysis: {
        1: {
          trapName: 'Crude Logical Behaviorism Attribution',
          whyTempting: 'Learners often collapse operationalism into strict semantic behaviorism.',
          refutation: 'Turing explicitly notes machines might think differently from humans; he did not define thought as teletype text.',
        },
        2: {
          trapName: 'Biological Inversion',
          whyTempting: 'Distorts Turing\'s enthusiasm for digital universality.',
          refutation: 'Turing argued machines could *equal* human conversational intelligence, not that brains fail.',
        },
        3: {
          trapName: 'Necessity Fallacy',
          whyTempting: 'Confuses sufficient operational heuristic with necessary criterion.',
          refutation: 'Section 2 explicitly allows that machines might think in ways very different from humans.',
        },
      },
    },
    {
      id: 'afs-q003',
      number: 3,
      tier: 'Basic',
      subfield: 'turing-test-intelligence',
      topic: 'Teletype Isolation Rationale',
      sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 2',
      stem: 'Why does Turing insist on typewritten (teletype) communication between interrogator and witnesses in the Imitation Game?',
      options: [
        'To prevent superficial physical appearance, voice timbre, or biological beauty from biasing the interrogator\'s judgment of intelligence',
        'Because Turing thought vision and robotics are logically impossible for physical matter',
        'Because electric teletypes were faster than human speech in 1950',
        'To test exclusively whether machines understand written punctuation rules',
      ],
      correctIndex: 0,
      correctExplanation:
        'Turing emphasizes that we shouldn\'t penalize a machine for lacking flesh, handsome appearance, or human vocal cords—teletyping creates a fair boundary isolating cognitive performance.',
      teachingTakeaway:
        'Separation of cognitive merit from bodily prejudice was the exact rationale behind text-only channels—later challenged by Harnad\'s Total Turing Test.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Robotics Extrapolation',
          whyTempting: 'Text-only framing can sound dismissive of embodiment.',
          refutation: 'Turing discusses sensory limbs in Section 7 as an engineering option, not an impossibility.',
        },
        2: {
          trapName: 'Hardware Speed Myth',
          whyTempting: 'Sounds like a practical 1950 constraint.',
          refutation: 'Turing explicitly states the philosophical reason: neutralizing physical appearance and voice cues.',
        },
        3: {
          trapName: 'Syntactic-Only Caricature',
          whyTempting: 'Links teletype to syntax-only debates.',
          refutation: 'Interrogators can ask about poetry, arithmetic, chess, or personal judgments—not just punctuation.',
        },
      },
    },
    {
      id: 'afs-q004',
      number: 4,
      tier: 'Intermediate',
      subfield: 'turing-test-intelligence',
      topic: 'Lady Lovelace\'s Objection',
      sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.6',
      stem: 'How does Turing primarily refute Lady Lovelace\'s Objection ("The Analytical Engine has no pretensions to originate anything; it can do only what we know how to order it to perform")?',
      options: [
        'He notes that machines take programmers "by surprise" because humans cannot instantly foresee all deductive consequences of complex rules, and proposes self-modifying Learning Machines',
        'He argues that Ada Lovelace never understood binary arithmetic or Boolean logic gates',
        'He concedes that digital computers can never surprise humans and proposes switching to purely analog water computers',
        'He claims that random number generators automatically grant computers free will and moral responsibility',
      ],
      correctIndex: 0,
      correctExplanation:
        'Turing points out that tracing consequences of programmer-written rules outstrips human foresight ("machines take me by surprise with great frequency") and outlines experience-driven Learning Machines in Section 7.',
      teachingTakeaway:
        'Causal rule-governance does not imply epistemic predictability by the programmer.',
      distractorAnalysis: {
        1: {
          trapName: 'Ad Hominem Historical Fiction',
          whyTempting: 'Tempting if one doesn\'t recall Turing\'s respectful tone toward Lovelace.',
          refutation: 'Turing treats Lovelace\'s formulation respectfully and answers it structurally.',
        },
        2: {
          trapName: 'Analog Pivot Confusion',
          whyTempting: 'Mixes up Lovelace\'s objection with the Continuity in the Nervous System objection.',
          refutation: 'Turing defends discrete-state digital computers against the Continuity objection too.',
        },
        3: {
          trapName: 'Randomness = Free Will Error',
          whyTempting: 'Turing mentions partially random elements in learning, which learners exaggerate.',
          refutation: 'Turing uses randomness for search/learning efficiency, not as a shortcut to metaphysical free will.',
        },
      },
    },
    {
      id: 'afs-q005',
      number: 5,
      tier: 'Intermediate',
      subfield: 'turing-test-intelligence',
      topic: 'Turing\'s Nine Objections: Argument from Consciousness',
      sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.4',
      stem: 'In replying to Geoffrey Jefferson\'s "Argument from Consciousness" ("Not until a machine can write a sonnet because of thoughts and emotions felt can we grant it equals a brain"), what skeptical dilemma does Turing raise?',
      options: [
        'By that strict standard, the only way to be certain a machine feels emotions is to BE the machine—leading symmetrically to solipsism about other human minds',
        'Sonnet writing requires quantum gravity in microtubules rather than discrete silicon transistors',
        'Emotions are purely linguistic illusions that humans themselves do not possess',
        'Only biological liver cells—not neurons—produce emotional states',
      ],
      correctIndex: 0,
      correctExplanation:
        'Turing argues Jefferson\'s demand ("we must know from the inside that the machine felt it") traps us in solipsism: we lack direct first-person access to other humans\' feelings too, so polite convention credits others via behavioral/conversational evidence.',
      teachingTakeaway:
        'Turing turns the Consciousness Objection into an *Other Minds parity* challenge.',
      distractorAnalysis: {
        1: {
          trapName: 'Penrose Anachronism',
          whyTempting: 'Penrose later invoked quantum microtubules.',
          refutation: 'This is Roger Penrose (1989/1994), not Turing (1950).',
        },
        2: {
          trapName: 'Radical Eliminativism Confusion',
          whyTempting: 'Makes Turing sound like an eliminativist.',
          refutation: 'Turing never denies human conscious feelings; he critiques the *epistemological double standard* applied to machines.',
        },
        3: {
          trapName: 'Absurd Biology Distractor',
          whyTempting: 'Clearly fabricated physiology.',
          refutation: 'Turing focuses on epistemic access to other minds, not liver tissue.',
        },
      },
    },
    {
      id: 'afs-q006',
      number: 6,
      tier: 'Intermediate',
      subfield: 'turing-test-intelligence',
      topic: 'Turing\'s Informality of Behavior vs. Rules of Conduct',
      sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.8',
      stem: 'When critics object that human behavior cannot be captured by rigid rules ("Informality of Behavior": no set of rules tells us what to do in every conceivable situation), what crucial distinction does Turing draw?',
      options: [
        'Between explicit "rules of conduct" (consciously consulted maxims) and underlying "laws of behavior" (deterministic or statistical physical laws governing a mechanism)',
        'Between written syntax and spoken phonemes in Indo-European languages',
        'Between moral norms enforced by courts and mathematical axioms proved by Euclid',
        'Between supervised gradient descent and unsupervised clustering',
      ],
      correctIndex: 0,
      correctExplanation:
        'Turing agrees we lack an explicit checklist of *rules of conduct* for every life contingency, yet insists humans may still be governed by underlying *laws of behavior*—just as a learning computer needn\'t store explicit IF-THEN maxims for every sentence.',
      teachingTakeaway:
        'Not following explicit conscious rules ≠ failing to be governed by computational/physical laws.',
      distractorAnalysis: {
        1: {
          trapName: 'Linguistic Misdirection',
          whyTempting: 'Sounds scholarly about language.',
          refutation: 'Section 6.8 contrasts *rules of conduct* with *laws of behavior*, not syntax with phonemes.',
        },
        2: {
          trapName: 'Legal-Axiomatic Distortion',
          whyTempting: 'Plays on the word "rules" and "laws".',
          refutation: 'Turing uses "laws of behavior" in the scientific/mechanistic sense (analogous to physics).',
        },
        3: {
          trapName: 'Modern ML Jargon Anachronism',
          whyTempting: 'Turing did foresee learning machines, so learners guess modern ML terms.',
          refutation: 'These exact phrases do not appear in Turing (1950); Section 6.8 uses "rules of conduct" vs. "laws of behavior."',
        },
      },
    },
    {
      id: 'afs-q007',
      number: 7,
      tier: 'Intermediate',
      subfield: 'turing-test-intelligence',
      topic: 'Turing\'s Continuity Objection Reply',
      sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.7',
      stem: 'How does Turing respond to the "Argument from Continuity in the Nervous System" (the claim that since brains are continuous analog systems, discrete-state digital computers cannot match them)?',
      options: [
        'A discrete-state machine can approximate any continuous differential analyzer arbitrarily closely, making differences indistinguishable within the Imitation Game',
        'He concedes analog brains are forever uncomputable and proposes abandoning digital computers for hydraulic tubes',
        'He denies that biological neurons use continuous membrane potentials or graded chemical diffusion',
        'He proves mathematically that all physical variables in nature are integer-valued',
      ],
      correctIndex: 0,
      correctExplanation:
        'Turing invokes numerical approximation: although a differential analyzer is continuous and a digital machine discrete, discrete computers can simulate continuous dynamics to arbitrary precision so no interrogator can tell them apart.',
      teachingTakeaway:
        'Discrete digital approximation bridges the continuous-brain objection cleanly within engineering precision.',
      distractorAnalysis: {
        1: {
          trapName: 'False Concession',
          whyTempting: 'Sounds humble.',
          refutation: 'Turing explicitly defends digital computers by appealing to arbitrarily fine discrete approximation.',
        },
        2: {
          trapName: 'Biological Denial Error',
          whyTempting: 'Action potentials are somewhat all-or-none, tempting a denial of analog physiology.',
          refutation: 'Turing explicitly *grants* the nervous system isn\'t strictly discrete-state, yet denies this blocks simulation.',
        },
        3: {
          trapName: 'Digital Physics Extrapolation',
          whyTempting: 'Echoes speculative digital-physics views.',
          refutation: 'Turing makes an *approximation* argument, not a metaphysical claim that all physics is discrete.',
        },
      },
    },
    {
      id: 'afs-q008',
      number: 8,
      tier: 'Intermediate',
      subfield: 'turing-test-intelligence',
      topic: 'Blockhead Counterexample Target',
      sourceAnchor: 'Ned Block, "Psychologism and Behaviorism", Philosophical Review 90 (1981)',
      stem: 'What exact philosophical thesis does Ned Block\'s "Blockhead" (lookup-table machine) counterexample refute?',
      options: [
        'Pure behaviorism / operational Turing-test *sufficiency*: the claim that exhibiting human-indistinguishable external input-output behavior suffices for intelligence',
        'The Church–Turing thesis regarding what mathematical functions are computable by finite algorithms',
        'Strong AI\'s claim that physical biology plays no role in subjective pain qualia',
        'The possibility of building any computer memory larger than one gigabyte',
      ],
      correctIndex: 0,
      correctExplanation:
        'Blockhead demonstrates that two systems can share identical bounded input-output behavior while one thinks and the other blindly indexes a precomputed tree—proving internal causal-computational organization (*psychologism*) is required.',
      teachingTakeaway:
        'Blockhead targets *behaviorist sufficiency*, NOT computationalism itself—Block is a functionalist/psychologist about internal processing!',
      distractorAnalysis: {
        1: {
          trapName: 'Church-Turing Conflation',
          whyTempting: 'Both involve Turing\'s name.',
          refutation: 'Blockhead is a finite lookup machine inside Turing computability; it does not challenge Church-Turing.',
        },
        2: {
          trapName: 'Searle/Qualia Mix-up',
          whyTempting: 'Both Blockhead and Chinese Room critique the Turing Test.',
          refutation: 'Block (1981) targets *behaviorism about intelligence*, not biological causal powers vs. functionalism.',
        },
        3: {
          trapName: 'Engineering Strawman',
          whyTempting: 'Blockhead is physically huge.',
          refutation: 'Block explicitly acknowledges memory intractability—the point is conceptual refutation of behaviorism.',
        },
      },
    },
    {
      id: 'afs-q009',
      number: 9,
      tier: 'Advanced',
      subfield: 'turing-test-intelligence',
      topic: 'Blockhead vs. Physical Intractability Reply',
      sourceAnchor: 'Ned Block, Philosophical Review 90 (1981)',
      stem: 'When defenders of the Turing Test object that a Blockhead lookup tree for a 1-hour conversation cannot physically fit inside the observable universe, how does Block respond?',
      options: [
        'Physical storage intractability is irrelevant to conceptual analysis: a valid philosophical definition of intelligence cannot hinge on whether the cosmos happens to hold enough memory chips',
        'He proposes compressing the lookup tree using Huffman coding so it fits on a single floppy disk',
        'He withdraws the counterexample and accepts pure behaviorism as true',
        'He argues that quantum entanglement stores infinite branches inside one electron',
      ],
      correctIndex: 0,
      correctExplanation:
        'Block argues that if the only difference between an intelligent mind and a mindless lookup table were "whether enough RAM fits in our universe," that wouldn\'t vindicate behaviorism—it shows intelligence intrinsically concerns *how* outputs are generated internally.',
      teachingTakeaway:
        'Conceptual sufficiency claims must survive physically intractable yet logically coherent counterexamples.',
      distractorAnalysis: {
        1: {
          trapName: 'Compression Dodge Error',
          whyTempting: 'Wait—wouldn\'t compressing a giant conversational tree effectively *rebuild* a grammar/world-model? Yes, which proves Block\'s point!',
          refutation: 'Block wants an *uncompressed* blind table precisely to prove internal *algorithmic structure* is what makes compression intelligent.',
        },
        2: {
          trapName: 'False Retraction',
          whyTempting: 'Suggests engineering objections defeated Block.',
          refutation: 'Block stood firmly by psychologism against neo-behaviorism.',
        },
        3: {
          trapName: 'Quantum Mysticism Fabrication',
          whyTempting: 'Mixes Block with speculative physics.',
          refutation: 'Block relies strictly on philosophical conceptual analysis, never quantum memory claims.',
        },
      },
    },
    {
      id: 'afs-q010',
      number: 10,
      tier: 'Expert',
      subfield: 'turing-test-intelligence',
      topic: 'Lucas–Penrose Gödelian Argument Flaw',
      sourceAnchor: 'J.R. Lucas (1961); Roger Penrose (1994); David Chalmers (1995)',
      stem: 'What is the core logical flaw identified by Putnam, Boolos, and Chalmers in the Lucas–Penrose claim that humans beat any consistent formal system F by "seeing" its Gödel sentence G(F) is true?',
      options: [
        'G(F) is known to be true only *conditional on* knowing F is consistent—and by Gödel\'s Second Theorem, neither F nor an idealized human equivalent to F can verify Con(F) without circularity',
        'Gödel\'s Incompleteness Theorem applies solely to geometry and never to arithmetic',
        'Modern digital computers can easily prove their own consistency inside Peano Arithmetic',
        'Human mathematicians never use valid deductive steps when proving theorems',
      ],
      correctIndex: 0,
      correctExplanation:
        'Even formal system F itself proves the conditional "If F is consistent, then G(F) is true." To detach G(F) unconditionally, Lucas/Penrose must assume humans already know F is consistent—which assumes away the very non-circular certainty at issue.',
      teachingTakeaway:
        'Never drop the hypothesis "if F is consistent" when citing Gödel\'s First Theorem!',
      distractorAnalysis: {
        1: {
          trapName: 'Mathematical Scope Inversion',
          whyTempting: 'Tests basic knowledge of Gödel.',
          refutation: 'Gödel\'s theorem applies directly to formal systems capable of basic arithmetic, not merely geometry.',
        },
        2: {
          trapName: 'Gödel II Violation',
          whyTempting: 'Sounds like a bold AI capability claim.',
          refutation: 'Gödel\'s Second Incompleteness Theorem proves no consistent sufficiently strong formal system can prove its own consistency.',
        },
        3: {
          trapName: 'Irrationality Caricature',
          whyTempting: 'Exaggerates Turing\'s "humans are fallible" remark.',
          refutation: 'Chalmers\'s critique works even against Penrose\'s *idealized* sound mathematician.',
        },
      },
    },
    {
      id: 'afs-q011',
      number: 11,
      tier: 'Intermediate',
      subfield: 'turing-test-intelligence',
      topic: 'Turing\'s Preemptive Reply to the Mathematical Objection',
      sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 6.3',
      stem: 'Before Lucas and Penrose popularized Gödelian arguments, how did Alan Turing himself answer the Mathematical Objection in 1950?',
      options: [
        'Although a fixed machine has unprovable/unanswerable questions, there is no proof humans lack equivalent limitations—and claiming superiority over a specific machine ignores that human minds too are fallible',
        'He claimed Gödel\'s Theorem had been refuted by Russell and Whitehead in Principia Mathematica',
        'He proposed installing biological frog brains inside ACE computers to bypass Gödelian bounds',
        'He conceded that no computer can ever do basic arithmetic reliably',
      ],
      correctIndex: 0,
      correctExplanation:
        'Turing grants that discrete-state machines have limits via Gödel/halting theorems, yet replies that human mathematicians make mistakes too and have never proved themselves immune to equivalent formal bounds.',
      teachingTakeaway:
        'Turing anticipated the asymmetry trap: proving *a machine* has limits does not prove *humans* lack limits.',
      distractorAnalysis: {
        1: {
          trapName: 'Historical Reversal',
          whyTempting: 'Principia Mathematica came *before* Gödel.',
          refutation: 'Gödel (1931) proved incompleteness *for* Principia Mathematica-style systems; Turing knew Gödel\'s work intimately.',
        },
        2: {
          trapName: 'Bio-Hybrid Fabrication',
          whyTempting: 'Imagines a sci-fi workaround.',
          refutation: 'Turing remained squarely within discrete-state computing.',
        },
        3: {
          trapName: 'Total Skepticism Error',
          whyTempting: 'Misreads limits on self-consistency as limits on all arithmetic.',
          refutation: 'Machines obviously excel at arithmetic; Gödel restricts universal provability of self-consistency/truth.',
        },
      },
    },
    {
      id: 'afs-q012',
      number: 12,
      tier: 'Intermediate',
      subfield: 'turing-test-intelligence',
      topic: 'Winograd Schema Challenge Design',
      sourceAnchor: 'Hector Levesque, Ernest Davis & Leora Morgenstern, KR (2012)',
      stem: 'What makes a pair of sentences a genuine Winograd Schema designed to test commonsense understanding rather than surface statistics?',
      options: [
        'Changing a single "special word" reverses which of two mentioned entities a pronoun refers to, requiring causal or physical world knowledge rather than co-occurrence frequencies',
        'Translating a paragraph from English into Chinese and back into English without altering noun frequency',
        'Asking a model to recite rare encyclopedic dates from 19th-century history',
        'Requiring the model to output valid Python code for sorting floating-point numbers',
      ],
      correctIndex: 0,
      correctExplanation:
        'In "The trophy doesn\'t fit in the suitcase because it is too big/small," flipping one special word ("big" vs. "small") flips the pronoun "it" between trophy and suitcase via physical size reasoning.',
      teachingTakeaway:
        'Minimal-pair counterfactual sensitivity isolates causal world-knowledge from word-association priors.',
      distractorAnalysis: {
        1: {
          trapName: 'Back-Translation Confusion',
          whyTempting: 'Common NLP sanity check.',
          refutation: 'WSC is monolingual pronoun disambiguation via a single-word toggle.',
        },
        2: {
          trapName: 'Trivia Benchmark Mix-up',
          whyTempting: 'Tests factual memory, like TriviaQA.',
          refutation: 'Levesque specifically wanted to avoid trivia/Google-searchable facts.',
        },
        3: {
          trapName: 'Coding Eval Anachronism',
          whyTempting: 'Sounds like HumanEval.',
          refutation: 'WSC targets commonsense coreference resolution in natural language.',
        },
      },
    },
    {
      id: 'afs-q013',
      number: 13,
      tier: 'Advanced',
      subfield: 'turing-test-intelligence',
      topic: 'WSC Saturation & Shortcut Learning',
      sourceAnchor: 'Sakaguchi et al., WinoGrande (2019); Geirhos et al., Nature Machine Intelligence (2020)',
      stem: 'Why did scoring above 90% on scaled Winograd datasets (like WinoGrande) fail to convince researchers that neural networks solved human commonsense?',
      options: [
        'Models exploited subtle annotation biases, spurious token correlations, and pretraining contamination—often failing once counterfactual or out-of-distribution phrasing removed those shortcuts',
        'Because humans themselves only score 40% on Winograd sentences',
        'Because neural networks solved the tasks purely by running biological wetware inside GPUs',
        'Because Winograd scores were actually measured by speed rather than accuracy',
      ],
      correctIndex: 0,
      correctExplanation:
        'Geirhos et al. (2020) and WinoGrande analyses showed deep networks latch onto low-effort statistical shortcuts and dataset artifacts rather than robust causal models, breaking under small adversarial edits.',
      teachingTakeaway:
        'High score on an i.i.d. split ≠ construct validity for commonsense reasoning.',
      distractorAnalysis: {
        1: {
          trapName: 'Human Baseline Inversion',
          whyTempting: 'Occasionally benchmarks have noisy labels.',
          refutation: 'Carefully vetted Winograd schemas enjoy >92–95% human agreement; the gap was model brittleness under perturbations.',
        },
        2: {
          trapName: 'Nonsense Hardware Claim',
          whyTempting: 'Obviously false.',
          refutation: 'GPUs execute matrix multiplications in silicon, not biological wetware.',
        },
        3: {
          trapName: 'Metric Distortion',
          whyTempting: 'Latency matters in engineering, not here.',
          refutation: 'WSC and WinoGrande are accuracy benchmarks on binary coreference choices.',
        },
      },
    },
    {
      id: 'afs-q014',
      number: 14,
      tier: 'Advanced',
      subfield: 'turing-test-intelligence',
      topic: 'Chollet\'s Definition of Intelligence',
      sourceAnchor: 'François Chollet, "On the Measure of Intelligence", arXiv:1911.01547 (2019)',
      stem: 'In François Chollet\'s 2019 monograph, what is the fundamental flaw of measuring AI intelligence solely by final accuracy on fixed tasks like Go or standard NLP exams?',
      options: [
        'Raw task skill ignores the *priors* and *experience* (training data/compute) expended, conflating brute-force memorization of known tasks with *skill-acquisition efficiency* on unfamiliar tasks',
        'Go and chess are mathematically unsolvable and therefore cannot be benchmarked',
        'True intelligence requires zero prior knowledge ("blank slate"), so any model with initial weights is unintelligent',
        'Intelligence can only be measured qualitatively through introspection rather than algorithmic information theory',
      ],
      correctIndex: 0,
      correctExplanation:
        'Chollet distinguishes crystallized *skill* (which can be bought infinitely with data and hardcoded priors) from *intelligence*: the efficiency of acquiring novel skills over broad task spaces given bounded priors and experience.',
      teachingTakeaway:
        'Always check the denominator (priors + training experience), not just the accuracy numerator.',
      distractorAnalysis: {
        1: {
          trapName: 'Game Complexity Confusion',
          whyTempting: 'Go has vast branching complexity.',
          refutation: 'Go is finite and deterministically benchmarkable; Chollet\'s critique is about generalization efficiency, not solvability.',
        },
        2: {
          trapName: 'Tabula Rasa Trap',
          whyTempting: 'Learners think rejecting excessive task priors means demanding zero priors.',
          refutation: 'Chollet explicitly builds ARC-AGI on fixed human Core Knowledge priors rather than zero priors.',
        },
        3: {
          trapName: 'Anti-Formalism Error',
          whyTempting: 'Suggests Chollet rejects mathematical metrics.',
          refutation: 'Chollet uses formal Algorithmic Information Theory (Kolmogorov complexity) to define intelligence.',
        },
      },
    },
    {
      id: 'afs-q015',
      number: 15,
      tier: 'Expert',
      subfield: 'turing-test-intelligence',
      topic: 'ARC-AGI Design & Core Knowledge',
      sourceAnchor: 'François Chollet (2019); ARC-AGI-2 (2025)',
      stem: 'How does Chollet\'s Abstraction and Reasoning Corpus (ARC-AGI) prevent pure pretraining memorization while still keeping puzzles fair for humans?',
      options: [
        'Each puzzle demands inducing a brand-new transformation rule from 2–4 grid examples using only innate developmental Core Knowledge priors (objectness, topology, counting, goal-directedness)',
        'Each puzzle is written in ancient Sumerian script so internet crawlers cannot read it',
        'Models are forbidden from using matrix multiplications and must run solely on CPU clock cycles',
        'Tasks test only factual knowledge about 2026 current events occurring after model training',
      ],
      correctIndex: 0,
      correctExplanation:
        'ARC-AGI anchors every puzzle exclusively in universal Spelke-style Core Knowledge priors while making each held-out transformation rule novel—exposing models that rely on memorized corpus patterns rather than few-shot program synthesis.',
      teachingTakeaway:
        'Fixed Core Knowledge priors + unseen rule per task = clean test of fluid abstraction.',
      distractorAnalysis: {
        1: {
          trapName: 'Obscure Language Trick',
          whyTempting: 'Sounds like an anti-contamination hack.',
          refutation: 'ARC uses language-independent 2D colored grids, not ancient text.',
        },
        2: {
          trapName: 'Hardware Restriction Myth',
          whyTempting: 'Confuses algorithmic generalization with hardware constraints.',
          refutation: 'ARC restricts priors/training leakage conceptually; any compute architecture may compete.',
        },
        3: {
          trapName: 'Temporal Cutoff Eval Mix-up',
          whyTempting: 'LiveBench/post-cutoff evals use recent news.',
          refutation: 'Temporal-cutoff benchmarks test knowledge freshness; ARC tests timeless abstract rule induction.',
        },
      },
    },
    {
      id: 'afs-q016',
      number: 16,
      tier: 'Advanced',
      subfield: 'turing-test-intelligence',
      topic: 'Turing Test Collapse (2023–2026)',
      sourceAnchor: 'Cameron Jones & Benjamin Bergen, "Large Language Models Pass the Turing Test" (2025)',
      stem: 'In Jones & Bergen\'s (2024/2025) randomized human-judge Turing evaluations, what happened when frontier LLMs (such as GPT-4.5) were given a casual human persona prompt, and what philosophical lesson followed?',
      options: [
        'Judges identified the persona-prompted LLM as human more often than actual human witnesses (up to ~73%), showing short-form Turing tests measure sociolinguistic mimicry rather than grounded general intelligence',
        'LLMs scored 0% because human judges immediately detected transformer tokenization latency',
        'GPT-4.5 refused to participate on grounds of violating Asimov\'s First Law',
        'Passing the test proved mathematically that RLHF generates intrinsic biological qualia',
      ],
      correctIndex: 0,
      correctExplanation:
        'Jones & Bergen demonstrated that persona-prompted GPT-4.5 fooled interrogators up to 73% of the time—outperforming human witnesses—confirming that 5-minute chat tests are dominated by tone/slang cues and thus fail as discriminators of AGI.',
      teachingTakeaway:
        'The classic short Turing Test didn\'t wait for AGI to be passed—LLMs collapsed the test via human conversational heuristics.',
      distractorAnalysis: {
        1: {
          trapName: 'Latency Detection Myth',
          whyTempting: 'Plausible engineering guess.',
          refutation: 'Empirical experiments controlled pacing and found persona LLMs actively *exceeded* human pass rates.',
        },
        2: {
          trapName: 'Sci-Fi Law Confusion',
          whyTempting: 'Pop-culture AI trope.',
          refutation: 'Asimov\'s laws are fictional; models participated normally under pre-registered protocols.',
        },
        3: {
          trapName: 'Behavioral-to-Qualia Leap',
          whyTempting: 'Exactly the fallacy Turing-test enthusiasts make.',
          refutation: 'Passing a 5-minute chat reflects conversational style alignment, not proof of qualia or deep understanding.',
        },
      },
    },
    {
      id: 'afs-q017',
      number: 17,
      tier: 'Intermediate',
      subfield: 'turing-test-intelligence',
      topic: 'Turing\'s Child-Machine Proposal',
      sourceAnchor: 'Alan Turing, Mind 59 (1950), Section 7',
      stem: 'How did Turing propose overcoming the immense engineering burden of hand-coding adult human conversational knowledge in Section 7 ("Learning Machines")?',
      options: [
        'Simulate a simpler "child\'s mind" equipped with initial structure and educate it via rewards, punishments, and experience—anticipating modern machine learning',
        'Wait until every word in the Oxford English Dictionary could be typed manually into punch cards as rigid IF-THEN rules',
        'Connect human brains directly to vacuum tubes via surgical electrodes',
        'Restrict computer intelligence exclusively to solving prime factorization problems',
      ],
      correctIndex: 0,
      correctExplanation:
        'In Section 7, Turing famously asks why we try to produce a program simulating the *adult* mind rather than the simpler *child* mind, which—subjected to an appropriate course of education with pleasure/pain feedback—develops adult competence.',
      teachingTakeaway:
        'Turing anticipated reinforcement and developmental learning in 1950 as the answer to Lady Lovelace.',
      distractorAnalysis: {
        1: {
          trapName: 'Brute Hand-Coding Inversion',
          whyTempting: 'Reflects later GOFAI expert systems.',
          refutation: 'Turing explicitly rejected hand-coding all adult knowledge as impractical, advocating learning instead.',
        },
        2: {
          trapName: 'Cyborg Fabrication',
          whyTempting: 'Sci-fi mashup.',
          refutation: 'Turing proposed software/educational training of digital machines, not neural surgery.',
        },
        3: {
          trapName: 'Narrow Math Restriction',
          whyTempting: 'Turing worked on computation theory.',
          refutation: 'His Child-Machine targets broad conversational and adaptive intelligence.',
        },
      },
    },
    {
      id: 'afs-q018',
      number: 18,
      tier: 'Intermediate',
      subfield: 'turing-test-intelligence',
      topic: 'Total Turing Test (T3) Contrast',
      sourceAnchor: 'Stevan Harnad, "Minds, Machines and Searle", JETAI 1 (1989)',
      stem: 'What additional demand distinguishes Stevan Harnad\'s Total Turing Test (TTT / T3) from Turing\'s standard 1950 teletype test (T2)?',
      options: [
        'The candidate must match human performance not only in linguistic conversation, but also across full robotic sensorimotor capacities—perceiving, discriminating, and physically manipulating real objects',
        'The candidate must pass the test in at least 50 different dead languages simultaneously',
        'The interrogator must inspect the robot\'s source code and verify it contains zero floating-point weights',
        'The candidate must write an autobiography describing its childhood memories of eating ice cream',
      ],
      correctIndex: 0,
      correctExplanation:
        'Harnad\'s T3 expands T2 from pure teletype symbol exchange to total robotic sensorimotor indistinguishability in the physical world, forcing symbols to connect causally to physical referents.',
      teachingTakeaway:
        'T2 tests linguistic mimicry; T3 tests embodied causal-world grounding.',
      distractorAnalysis: {
        1: {
          trapName: 'Polyglot Distractor',
          whyTempting: 'Sounds "total" in a linguistic sense.',
          refutation: '"Total" means adding *non-linguistic sensorimotor robotics*, not adding more languages.',
        },
        2: {
          trapName: 'White-Box Inspection Mix-up',
          whyTempting: 'Confuses behavioral TTT with interpretability audits.',
          refutation: 'T3 remains an external behavioral/sensorimotor indistinguishability test.',
        },
        3: {
          trapName: 'Textual Deception Distractor',
          whyTempting: 'Still stays purely in teletype text.',
          refutation: 'Writing convincing fiction about ice cream is easily faked in T2; T3 requires actually handling physical objects.',
        },
      },
    },
    {
      id: 'afs-q019',
      number: 19,
      tier: 'Advanced',
      subfield: 'turing-test-intelligence',
      topic: 'Blockhead vs. Penrose Comparison',
      sourceAnchor: 'Ned Block (1981) vs. Roger Penrose (1994)',
      stem: 'How do Ned Block\'s Blockhead argument and Roger Penrose\'s Gödelian argument fundamentally differ in their verdict on computationalism?',
      options: [
        'Block rejects *behavioral sufficiency* while remaining friendly to internal computational/functional cognition, whereas Penrose rejects *Turing computability altogether* in favor of non-computable physics',
        'Block claims minds are quantum tubes, whereas Penrose defends pure behaviorism',
        'Both argue that lookup tables are the true mechanism of human consciousness',
        'Both agree that passing a 5-minute chat test proves genuine human-level intelligence',
      ],
      correctIndex: 0,
      correctExplanation:
        'Block critiques *behaviorist testing* (Turing Test) to defend internal *psychologism* (causal computational structure), while Penrose claims *no* Turing-computable algorithm can capture human mathematical understanding.',
      teachingTakeaway:
        'Attacking the Turing Test (Block) is completely different from attacking Turing Machines themselves (Penrose).',
      distractorAnalysis: {
        1: {
          trapName: 'Role Reversal',
          whyTempting: 'Swaps the two thinkers cleanly.',
          refutation: 'Penrose proposes quantum microtubules (Orch-OR); Block defends psychologism/functionalism.',
        },
        2: {
          trapName: 'Shared Strawman',
          whyTempting: 'Impossible nonsense.',
          refutation: 'Block uses lookup tables as an *absurd foil* showing what intelligence is NOT.',
        },
        3: {
          trapName: 'Turing-Test Endorsement Error',
          whyTempting: 'Reverses both thinkers\' anti-Turing-test stances.',
          refutation: 'Both Block and Penrose regard passing the Turing Test as insufficient—for entirely different reasons.',
        },
      },
    },
    {
      id: 'afs-q020',
      number: 20,
      tier: 'Expert',
      subfield: 'turing-test-intelligence',
      topic: 'ARC-AGI-2 & Test-Time Compute Frontier',
      sourceAnchor: 'François Chollet et al., ARC-AGI-2 Technical Reports (2024–2025)',
      stem: 'Why did frontier reasoning models (using massive test-time search) score strongly on ARC-AGI-1 yet drop sharply on ARC-AGI-2 (2025)?',
      options: [
        'ARC-AGI-2 increases multi-rule compositional complexity and context-dependent symbol interpretation where brute-force search over learned patterns bottlenecks, whereas humans maintain high efficiency',
        'ARC-AGI-2 switched exclusively to audio files that text transformers cannot read',
        'ARC-AGI-2 prohibited models from running any inference steps after receiving the prompt',
        'ARC-AGI-2 rewards models only if they memorize Wikipedia articles verbatim',
      ],
      correctIndex: 0,
      correctExplanation:
        'ARC-AGI-2 specifically targets compositional symbolic reasoning, contextual rule shifts, and multi-step spatial invariants that resist brute-force test-time search heuristics while remaining intuitive to humans.',
      teachingTakeaway:
        'Test-time search rescues narrow synthesis, yet compositional rule-invention with high sample efficiency remains an open 2025–2026 frontier.',
      distractorAnalysis: {
        1: {
          trapName: 'Modality Change Myth',
          whyTempting: 'Easy false guess.',
          refutation: 'ARC-AGI-2 remains visual 2D grid reasoning tasks.',
        },
        2: {
          trapName: 'Zero-Inference Absurdity',
          whyTempting: 'Confuses few-shot demonstrations with zero test-time compute.',
          refutation: 'Test-time adaptation is actively encouraged in ARC; efficiency/accuracy on harder compositional grids is what dropped.',
        },
        3: {
          trapName: 'Anti-ARC Inversion',
          whyTempting: 'Exact opposite of Chollet\'s design.',
          refutation: 'ARC exists specifically to *penalize* corpus memorization.',
        },
      },
    },

    // ==================== SUBFIELD 2: chinese-room-intentionality (Q21..40) ====================
    {
      id: 'afs-q021',
      number: 21,
      tier: 'Basic',
      subfield: 'chinese-room-intentionality',
      topic: 'Strong AI vs. Weak AI Distinction',
      sourceAnchor: 'John R. Searle, "Minds, Brains, and Programs", BBS 3 (1980), Section 1',
      stem: 'Which statement accurately captures John Searle\'s attitude toward Weak AI versus Strong AI in his 1980 paper?',
      options: [
        'He warmly endorses Weak AI (computers as indispensable tools for modeling minds) while deploying the Chinese Room strictly to refute Strong AI (programs literally constituting minds)',
        'He rejects both Weak AI and Strong AI as logically incoherent',
        'He endorses Strong AI for neural networks while rejecting Weak AI for chess programs',
        'He defines Weak AI as single-purpose chatbots and Strong AI as superintelligent robots',
      ],
      correctIndex: 0,
      correctExplanation:
        'Searle explicitly praises Weak AI as an extraordinarily useful scientific hypothesis-testing tool while targeting Strong AI\'s metaphysical claim that running the right formal program suffices for genuine understanding.',
      teachingTakeaway:
        'Weak vs. Strong AI is *simulation vs. literal mind-instantiation*—NOT Narrow vs. General AI.',
      distractorAnalysis: {
        1: {
          trapName: 'Total Anti-AI Caricature',
          whyTempting: 'People assume Searle hates all AI.',
          refutation: 'Searle explicitly affirms Weak AI in paragraph two of his 1980 paper.',
        },
        2: {
          trapName: 'Connectionism Exemption Error',
          whyTempting: 'Learners think Searle only disliked GOFAI.',
          refutation: 'Searle later attacks parallel brain simulations too (Brain Simulator / water-pipes) as Strong AI.',
        },
        3: {
          trapName: 'Weak/Strong vs. Narrow/AGI Confusion',
          whyTempting: 'Very common conflation in pop-AI writing.',
          refutation: 'A simulation of *general* intelligence is still *Weak AI* if it only models without literally experiencing/understanding.',
        },
      },
    },
    {
      id: 'afs-q022',
      number: 22,
      tier: 'Basic',
      subfield: 'chinese-room-intentionality',
      topic: 'Core Moral of the Chinese Room',
      sourceAnchor: 'John R. Searle, BBS 3 (1980); Scientific American (1990)',
      stem: 'What is the central formal thesis that the Chinese Room thought experiment is designed to establish?',
      options: [
        'Formal syntax by itself is neither constitutive of nor sufficient for semantic content (understanding)',
        'Humans are incapable of learning foreign languages through written textbooks',
        'Computer hardware cannot process inputs faster than one symbol per minute',
        'Digital computers can never pass a Chinese Turing Test',
      ],
      correctIndex: 0,
      correctExplanation:
        'Searle grants *for the sake of argument* that the room passes the Chinese Turing Test flawlessly! Precisely because formal rule-following produces Chinese output with zero internal comprehension, syntax alone fails to suffice for semantics.',
      teachingTakeaway:
        'Searle concedes behavioral passing—his whole point is that behavioral passing via syntax leaves semantics absent.',
      distractorAnalysis: {
        1: {
          trapName: 'Literal Clerk Distractor',
          whyTempting: 'Misreads the fictional scenario as a pedagogical claim about textbooks.',
          refutation: 'A Chinese-English textbook teaches meanings; the room\'s rulebook gives *purely shape-based* rules.',
        },
        2: {
          trapName: 'Speed Bottleneck Red Herring',
          whyTempting: 'Clerk is slow, which confuses novices.',
          refutation: 'Searle explicitly notes speed doesn\'t matter—running syntax at light speed doesn\'t add semantics.',
        },
        3: {
          trapName: 'Turing Failure Inversion',
          whyTempting: 'Forgets Searle *grants* Turing-test passing in the thought experiment.',
          refutation: 'Passing the Chinese Turing Test is a *premise* of the CRA, not something Searle denies.',
        },
      },
    },
    {
      id: 'afs-q023',
      number: 23,
      tier: 'Intermediate',
      subfield: 'chinese-room-intentionality',
      topic: 'The Systems Reply & Memorization Counter',
      sourceAnchor: 'John R. Searle, BBS 3 (1980), Reply 1',
      stem: 'How does Searle counter the Berkeley "Systems Reply" (which claims that the *whole room*—man, rulebook, and scratchpad—understands Chinese even though the man alone does not)?',
      options: [
        'He lets the man memorize the entire rulebook and work outdoors in an open field so he *is* the whole system—yet still understands zero Chinese',
        'He admits the room understands Chinese, claiming only the rulebook paper has consciousness',
        'He points out that paper notebooks deteriorate over time whereas neurons regenerate',
        'He denies that any physical system can ever be composed of smaller interacting parts',
      ],
      correctIndex: 0,
      correctExplanation:
        'Searle internalizes the entire system into the single human operator (memorizing every rule and doing all scratchwork mentally in an open field): now the operator *is* the entire system, and still has zero Chinese understanding.',
      teachingTakeaway:
        'Internalizing the room collapses the Systems Reply\'s separation between operator and system—provoking Copeland\'s "two virtual minds" rejoinder.',
      distractorAnalysis: {
        1: {
          trapName: 'Paper Panpsychism Absurdity',
          whyTempting: 'Clearly bizarre.',
          refutation: 'Searle rejects Strong AI at every level of the room.',
        },
        2: {
          trapName: 'Material Durability Red Herring',
          whyTempting: 'Hardware contrast.',
          refutation: 'Irrelevant to the logical location of understanding.',
        },
        3: {
          trapName: 'Mereological Nihilism Trap',
          whyTempting: 'Sounds metaphysical.',
          refutation: 'Searle accepts composite brain systems have mental properties; he denies *formal programs* constitute them.',
        },
      },
    },
    {
      id: 'afs-q024',
      number: 24,
      tier: 'Advanced',
      subfield: 'chinese-room-intentionality',
      topic: 'Virtual-Mind Rejoinder to Searle\'s Memorization Move',
      sourceAnchor: 'Jack Copeland (2002); Daniel Dennett (1991)',
      stem: 'How do Jack Copeland and Daniel Dennett counter Searle\'s move of having the operator memorize the entire Chinese rulebook in an open field?',
      options: [
        'Memorizing the program turns the operator\'s brain into hardware running a *second virtual Chinese-understanding mind*; the English-speaking host mind naturally won\'t introspect the virtual guest\'s thoughts',
        'Memorizing Chinese characters automatically triggers neurogenesis that transforms English speakers into native speakers',
        'Outdoor environments disqualify the test because wind scatters the rulebook',
        'No human brain could ever memorize more than ten rules of grammar',
      ],
      correctIndex: 0,
      correctExplanation:
        'Copeland argues that if the operator really executes a full cognitive architecture from memory, two functionally distinct agents co-inhabit one brain: the English CPU-emulator and the simulated Chinese mind—so the English speaker\'s ignorance proves nothing.',
      teachingTakeaway:
        'Simulating a virtual mind on your own wetware doesn\'t mean the *hardware simulator* feels the *simulated agent\'s* states.',
      distractorAnalysis: {
        1: {
          trapName: 'Pseudo-Neurobiology',
          whyTempting: 'Sounds vaguely neuroplastic.',
          refutation: 'Memorizing syntactic matching rules wouldn\'t make the English speaker consciously know Chinese.',
        },
        2: {
          trapName: 'Literal Wind Objection',
          whyTempting: 'Misses the point of memorization (no paper!).',
          refutation: 'In the open-field move, the rulebook is already *memorized*!',
        },
        3: {
          trapName: 'Empirical Memory Quibble',
          whyTempting: 'True practically, yet irrelevant conceptually.',
          refutation: 'Thought experiments grant ideal memorization; Copeland\'s rejoinder tackles the conceptual structure directly.',
        },
      },
    },
    {
      id: 'afs-q025',
      number: 25,
      tier: 'Intermediate',
      subfield: 'chinese-room-intentionality',
      topic: 'The Robot Reply & Searle\'s Rebuttal',
      sourceAnchor: 'John R. Searle, BBS 3 (1980), Reply 2',
      stem: 'When Yale researchers propose the "Robot Reply"—wiring the computer inside a robot body with cameras and arms interacting causally with real objects—how does Searle respond?',
      options: [
        'Put the English speaker inside the robot\'s skull: camera signals and motor commands still arrive and leave purely as meaningless syntactic symbols, adding zero understanding',
        'He concedes that camera pixels automatically generate conscious phenomenology inside silicon',
        'He argues robots violate thermodynamic laws when picking up physical apples',
        'He agrees the robot understands Chinese, provided its chassis is painted flesh-colored',
      ],
      correctIndex: 0,
      correctExplanation:
        'Searle places the clerk inside the robot\'s cranium: unknown to the clerk, some incoming symbols originate from a TV camera and outgoing symbols move robot arms. All the clerk sees are still formal shapes—causal hookup alone doesn\'t transform syntax into intrinsic semantics.',
      teachingTakeaway:
        'Causal sensorimotor wiring satisfies Harnad\'s *Symbol Grounding*, yet fails to satisfy Searle\'s *internal intentionality*.',
      distractorAnalysis: {
        1: {
          trapName: 'False Concession to Yale',
          whyTempting: 'Harnad accepts robotic grounding, so students confuse Harnad with Searle.',
          refutation: 'Searle explicitly rejects the Robot Reply in Section 3 (Reply 2).',
        },
        2: {
          trapName: 'Thermodynamic Nonsense',
          whyTempting: 'Obviously bogus.',
          refutation: 'Robots obey physics normally; Searle disputes intentionality, not mechanics.',
        },
        3: {
          trapName: 'Cosmetic Strawman',
          whyTempting: 'Caricatures Searle\'s biological focus.',
          refutation: 'Searle cares about *causal physical powers*, never paint color.',
        },
      },
    },
    {
      id: 'afs-q026',
      number: 26,
      tier: 'Advanced',
      subfield: 'chinese-room-intentionality',
      topic: 'Brain Simulator Reply & Water-Pipes Counter',
      sourceAnchor: 'John R. Searle, BBS 3 (1980), Reply 3',
      stem: 'To rebut the "Brain Simulator Reply" (simulating the exact sequence of neural firings at Chinese-speaker synapses), Searle modifies the room into a vast network of water pipes and valves. What does the water-pipe analogy aim to show?',
      options: [
        'Even preserving the exact formal causal/firing topology of real synapses doesn\'t generate understanding if the substrate lacks the actual neurobiological causal powers of brains',
        'Human brains contain literal plumbing pipes filled with deionized water instead of neurons',
        'Hydraulics run too slowly to calculate differential equations accurately',
        'Parallel neural networks cannot be modeled mathematically on serial machines',
      ],
      correctIndex: 0,
      correctExplanation:
        'The clerk opens and closes valves matching every synapse in a Chinese speaker\'s brain: clearly neither the clerk nor the water pipes understand Chinese—showing formal *simulation* of neural topology still lacks biological *causal powers*.',
      teachingTakeaway:
        'Searle\'s water-pipes move extends the CRA from GOFAI rules to computational neuroscience and connectionism!',
      distractorAnalysis: {
        1: {
          trapName: 'Literal Anatomy Misreading',
          whyTempting: 'Absurd literalism.',
          refutation: 'Water pipes are a substrate-neutrality foil showing functional isomorphism ≠ biological causal powers.',
        },
        2: {
          trapName: 'Speed Fallacy Again',
          whyTempting: 'Speed is the Churchlands\' critique, not Searle\'s thesis.',
          refutation: 'Searle denies water pipes understand at *any* flow speed.',
        },
        3: {
          trapName: 'Simulation Impossibility Claim',
          whyTempting: 'Confuses Weak AI simulation with Strong AI.',
          refutation: 'Searle grants serial systems can *simulate* parallel nets—they just don\'t *become* minds by doing so.',
        },
      },
    },
    {
      id: 'afs-q027',
      number: 27,
      tier: 'Advanced',
      subfield: 'chinese-room-intentionality',
      topic: 'Many Mansions Reply & Searle\'s Crucial Concession',
      sourceAnchor: 'John R. Searle, BBS 3 (1980), Reply 6 & Conclusion',
      stem: 'What is John Searle\'s surprising response to the "Many Mansions Reply" (which asks whether future non-biological materials could ever think)?',
      options: [
        'He *accepts* it in principle: non-biological artifacts could think *if* their physical chemistry duplicates the causal powers of brains—which still refutes Strong AI\'s claim that software alone suffices',
        'He insists only carbon-12 atoms created through mammalian reproduction can ever support thought',
        'He claims that non-biological machines can think *only* if they pass a Latin grammar exam',
        'He retracts the entire Chinese Room Argument and endorses Strong AI',
      ],
      correctIndex: 0,
      correctExplanation:
        'Searle explicitly writes that "only a machine could think" (biological brains are machines!), and any artificial machine that *duplicated the causal powers* of brains could think too—what fails is *Strong AI* (the claim that running an abstract program alone creates mind).',
      teachingTakeaway:
        'Searle is NOT a carbon mystic in principle—he is an *anti-software-functionalist* demanding causal physical equivalence.',
      distractorAnalysis: {
        1: {
          trapName: 'Carbon Chauvinism Caricature',
          whyTempting: 'The #1 textbook misrepresentation of Searle.',
          refutation: 'Searle explicitly disavows carbon-only dogma in Reply 6 ("Many Mansions").',
        },
        2: {
          trapName: 'Absurd Exam Distractor',
          whyTempting: 'Clearly playful nonsense.',
          refutation: 'Grammar tests don\'t settle physical causal powers.',
        },
        3: {
          trapName: 'Total Retraction Myth',
          whyTempting: 'Confuses accepting Many Mansions with abandoning CRA.',
          refutation: 'Accepting Many Mansions *sharpens* the CRA against pure software sufficiency.',
        },
      },
    },
    {
      id: 'afs-q028',
      number: 28,
      tier: 'Intermediate',
      subfield: 'chinese-room-intentionality',
      topic: 'Other Minds Reply',
      sourceAnchor: 'John R. Searle, BBS 3 (1980), Reply 5',
      stem: 'How does Searle answer the "Other Minds Reply" ("You only know other humans understand Chinese from their behavior—so why deny understanding to a computer with the same behavior?")?',
      options: [
        'By distinguishing *epistemology* (evidence) from *ontology* (what constitutes mind), and noting we infer human minds not from behavior alone, but from shared neurobiological hardware',
        'By admitting that other humans probably lack consciousness and are philosophical zombies',
        'By claiming he possesses telepathic access to every English speaker\'s brain',
        'By arguing that behavior is completely irrelevant in all human social interactions',
      ],
      correctIndex: 0,
      correctExplanation:
        'Searle notes that cognitive science is not behaviorism: we attribute mental states to fellow humans because they share the same biological causal machinery, and epistemic limits on how we detect minds never collapse mind *into* behavior.',
      teachingTakeaway:
        'Epistemic criterion ("how we tell") ≠ ontological constitution ("what it is").',
      distractorAnalysis: {
        1: {
          trapName: 'Zombie Solipsism Trap',
          whyTempting: 'If you misread Turing\'s consciousness reply, you might project solipsism onto Searle.',
          refutation: 'Searle robustly affirms real consciousness in all normal humans.',
        },
        2: {
          trapName: 'Telepathy Nonsense',
          whyTempting: 'Mixes up Turing\'s ESP objection.',
          refutation: 'Searle relies on neurobiological similarity, not telepathy.',
        },
        3: {
          trapName: 'Overstatement',
          whyTempting: 'Too extreme.',
          refutation: 'Behavior provides fallible everyday evidence, just not constitutive sufficiency.',
        },
      },
    },
    {
      id: 'afs-q029',
      number: 29,
      tier: 'Advanced',
      subfield: 'chinese-room-intentionality',
      topic: 'Biological Naturalism Core Thesis',
      sourceAnchor: 'John R. Searle, The Rediscovery of the Mind (1992), Ch. 1 & 9',
      stem: 'In Searle\'s positive theory of Biological Naturalism, how do consciousness and intentionality relate to neurobiology?',
      options: [
        'They are real higher-level biological features *caused by* lower-level neurobiological processes and *realized in* the brain, analogous to digestion or water liquidity',
        'They are immaterial Cartesian substances interacting with the pineal gland',
        'They are useful predictive fictions adopted by observers (Intentional Stance) with no intrinsic reality',
        'They are substrate-neutral Turing machine algorithms implementable equally well by beer cans and silicon',
      ],
      correctIndex: 0,
      correctExplanation:
        'Biological naturalism rejects both Cartesian dualism and software functionalism/eliminativism, treating mind as an ordinary natural higher-level physical property caused by brain biochemistry.',
      teachingTakeaway:
        'Searle\'s bridge metaphor: brain : mind :: H₂O micro-interactions : liquidity.',
      distractorAnalysis: {
        1: {
          trapName: 'Dualist Misattribution',
          whyTempting: 'Searle defends "first-person ontology," sounding dualist to materialists.',
          refutation: 'Searle explicitly attacks substance and property dualism as incoherent.',
        },
        2: {
          trapName: 'Dennett Switcheroo',
          whyTempting: 'This is Dennett\'s Intentional Stance.',
          refutation: 'Searle considers Dennett\'s view a disguised form of eliminativism/behaviorism.',
        },
        3: {
          trapName: 'Strong AI Reversal',
          whyTempting: 'Describes the exact view Searle spent 40 years refuting.',
          refutation: 'Biological Naturalism insists specific physical causal powers—not beer-can syntax—matter.',
        },
      },
    },
    {
      id: 'afs-q030',
      number: 30,
      tier: 'Intermediate',
      subfield: 'chinese-room-intentionality',
      topic: 'Original vs. Derived vs. As-If Intentionality',
      sourceAnchor: 'John R. Searle, Intentionality (1983); Rediscovery of the Mind (1992)',
      stem: 'According to Searle\'s taxonomy of intentionality, what kind of intentionality do printed words in a book or text tokens emitted by an ungrounded computer possess?',
      options: [
        'Derived intentionality (meaning projected onto conventional signs by conscious human minds), whereas anthropomorphic talk of thermostats "wanting" warmth is merely as-if intentionality',
        'Original (intrinsic) intentionality equal in kind to conscious human beliefs',
        'Quantum intentionality generated by ink molecules resonating with readers',
        'Zero syntax and pure phenomenal qualia',
      ],
      correctIndex: 0,
      correctExplanation:
        'Only conscious minds possess *original* intentionality intrinsically; printed words, maps, and computer outputs possess *derived* intentionality conferred by conscious users, while metaphors about thermostats are *as-if*.',
      teachingTakeaway:
        'Original = sun; Derived = reflected moonlight; As-If = poetic metaphor.',
      distractorAnalysis: {
        1: {
          trapName: 'Semantic Inflation',
          whyTempting: 'Everyday speech calls books "meaningful."',
          refutation: 'Books mean things *only relative to* readers with original intentionality.',
        },
        2: {
          trapName: 'Quantum Buzzword Distractor',
          whyTempting: 'Fabricated pseudo-science.',
          refutation: 'Ink has purely conventional derived meaning.',
        },
        3: {
          trapName: 'Inverted Categories',
          whyTempting: 'Swaps syntax and qualia backwards.',
          refutation: 'Printed text has syntax and derived meaning—never intrinsic qualia.',
        },
      },
    },
    {
      id: 'afs-q031',
      number: 31,
      tier: 'Expert',
      subfield: 'chinese-room-intentionality',
      topic: 'Churchlands\' Luminous Room Parity Argument',
      sourceAnchor: 'Paul M. & Patricia Smith Churchland, "Could a Machine Think?", Scientific American (1990)',
      stem: 'What fallacy in Searle\'s Chinese Room Argument does Paul and Patricia Churchland\'s "Luminous Room" (waving a bar magnet in a dark room) aim to expose?',
      options: [
        'The invalid leap from "a slow, human-scale micro-manipulation produces no visible effect" to "the underlying physical mechanism cannot constitute the macro-phenomenon"—ignoring scale and parallel neural dynamics',
        'The fallacy of assuming electricity flows faster than the speed of sound',
        'The mistake of forgetting that magnets attract iron filings in Chinese rooms',
        'The claim that Maxwell\'s equations are purely formal syntactic statements without physics',
      ],
      correctIndex: 0,
      correctExplanation:
        'Just as waving a magnet at 2 Hz produces no visible light yet fails to refute Maxwell\'s electromagnetic theory of light, watching one man slowly flip serial rules misleads intuition about massively parallel vector-space neural semantics.',
      teachingTakeaway:
        'Luminous Room exposes *scale blindness* and *serial-symbol caricature* in the CRA.',
      distractorAnalysis: {
        1: {
          trapName: 'Physics Trivia Distractor',
          whyTempting: 'Irrelevant physical fact.',
          refutation: 'The parity argument concerns *logic of emergence/scale*, not acoustic vs. drift velocity.',
        },
        2: {
          trapName: 'Literal Prop Confusion',
          whyTempting: 'Misses the analogical structure.',
          refutation: 'Iron filings play no role in the Luminous Room parity.',
        },
        3: {
          trapName: 'Inverted Searle Reply',
          whyTempting: 'Mixes up the Churchlands\' point with Searle\'s reply.',
          refutation: 'It is *Searle* who replies that Maxwell\'s equations describe real causal forces whereas programs are only syntax.',
        },
      },
    },
    {
      id: 'afs-q032',
      number: 32,
      tier: 'Expert',
      subfield: 'chinese-room-intentionality',
      topic: 'Searle\'s Counter to the Luminous Room',
      sourceAnchor: 'John R. Searle, "Is the Brain\'s Mind a Computer Program?", Scientific American (1990)',
      stem: 'How does Searle reply to the Churchlands\' Luminous Room parity argument in the same 1990 *Scientific American* exchange?',
      options: [
        'Maxwell\'s electromagnetic fields really *are* causal physical forces that produce light at optical frequencies, whereas formal syntax has zero causal semantic force at any speed or parallelism',
        'He concedes the Luminous Room refutes the Chinese Room and accepts parallel connectionism as conscious',
        'He denies that light consists of electromagnetic radiation',
        'He insists a magnet waved fast enough inside a dark room actually creates Chinese comprehension',
      ],
      correctIndex: 0,
      correctExplanation:
        'Searle argues the parity breaks on physical causation: oscillating EM fields possess real physical causal powers (scale 0-to-optical), whereas abstract symbol manipulation possesses *no* semantic causal power—multiplying zero by a trillion still equals zero.',
      teachingTakeaway:
        'Both sides of the 1990 clash hinge on one question: are parallel neural vector transformations *physical causes* of semantics or *mere formal syntax*?',
      distractorAnalysis: {
        1: {
          trapName: 'False Surrender',
          whyTempting: 'Learners impressed by Luminous Room assume Searle folded.',
          refutation: 'Searle explicitly rejected the analogy in the companion article.',
        },
        2: {
          trapName: 'Physics Denial Absurdity',
          whyTempting: 'Clearly impossible.',
          refutation: 'Searle accepts Maxwell\'s physics completely and uses it to highlight why EM ≠ syntax.',
        },
        3: {
          trapName: 'Category Mashup',
          whyTempting: 'Silly mashup of the two rooms.',
          refutation: 'Magnets produce photons at high frequency, never Chinese semantics.',
        },
      },
    },
    {
      id: 'afs-q033',
      number: 33,
      tier: 'Advanced',
      subfield: 'chinese-room-intentionality',
      topic: 'Dennett\'s Intuition Pump Critique',
      sourceAnchor: 'Daniel C. Dennett, BBS (1980); Intuition Pumps (2013)',
      stem: 'Why does Daniel Dennett label the Chinese Room Argument a misleading "intuition pump" rather than a sound logical refutation?',
      options: [
        'Because picturing a simple human clerk flipping passive paper manuals suppresses the immense, hierarchical self-monitoring architecture required for genuine real-time conversation',
        'Because Dennett believes thought experiments should never be used in philosophy of mind',
        'Because Searle forgot to include English grammar rules for past-tense verbs',
        'Because Dennett thinks human brains operate via immaterial souls outside space-time',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dennett argues the CRA smuggles in an intuition of simplicity (a passive lookup book) while asking us to imagine full conversational competence—hiding the vast parallel subpersonal organization where understanding actually resides.',
      teachingTakeaway:
        'Ask what an intuition pump hides: here, the vast computational complexity between clerk and conversation.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Thought-Experiment Irony',
          whyTempting: 'Dennett dislikes *some* thought experiments.',
          refutation: 'Dennett himself famously invents intuition pumps (e.g., Mary\'s banana, brain-in-a-vat); he distinguishes *good* vs. *misleading* ones.',
        },
        2: {
          trapName: 'Pedantic Grammar Nitpick',
          whyTempting: 'Irrelevant detail.',
          refutation: 'Dennett\'s critique concerns architectural scale and complexity, not verb tense.',
        },
        3: {
          trapName: 'Opposite-Day Dualism',
          whyTempting: 'Completely reverses Dennett.',
          refutation: 'Dennett is a staunch materialist/physicalist.',
        },
      },
    },
    {
      id: 'afs-q034',
      number: 34,
      tier: 'Advanced',
      subfield: 'chinese-room-intentionality',
      topic: 'Dennett\'s Rejection of "Original Intentionality"',
      sourceAnchor: 'Daniel C. Dennett, The Intentional Stance (1987)',
      stem: 'How does Dennett\'s Intentional Stance invert Searle\'s distinction between "original" and "derived" intentionality?',
      options: [
        'Dennett argues there is no metaphysically intrinsic "original" intentionality: human intentionality itself is derived from mindless evolutionary design ("Mother Nature"), leaving only differences of complexity and pattern',
        'Dennett claims only thermostats have original intentionality while human beliefs are illusions',
        'Dennett agrees with Searle that original intentionality requires carbon biochemistry',
        'Dennett concludes that neither humans nor computers ever adopt beliefs or desires usefully',
      ],
      correctIndex: 0,
      correctExplanation:
        'In *The Intentional Stance*, Dennett contends our own neurons are mindless molecular robots shaped by natural selection; thus human intentionality is itself *derived* from blind evolutionary design, dissolving Searle\'s sharp metaphysical wall.',
      teachingTakeaway:
        'Searle: Humans = Original, AI = Derived. Dennett: *Everything* is derived from mindless design—it\'s "real patterns" all the way down.',
      distractorAnalysis: {
        1: {
          trapName: 'Thermostat Supremacy Nonsense',
          whyTempting: 'Dennett famously discusses thermostats to illustrate intentional stance.',
          refutation: 'Dennett views thermostats as *minimal/borderline* intentional systems, never superior to humans.',
        },
        2: {
          trapName: 'Searlean Contamination',
          whyTempting: 'Mixes Dennett with Biological Naturalism.',
          refutation: 'Dennett strongly rejects biological chauvinism and Searle\'s causal-powers thesis.',
        },
        3: {
          trapName: 'Fictionalism Overreach',
          whyTempting: 'Intentional Stance sounds instrumentalist.',
          refutation: 'Dennett defends "Real Patterns" (1991)—intentional attributions capture real, predictive macro-structure.',
        },
      },
    },
    {
      id: 'afs-q035',
      number: 35,
      tier: 'Advanced',
      subfield: 'chinese-room-intentionality',
      topic: 'Margaret Boden\'s Procedural Semantics Defense',
      sourceAnchor: 'Margaret Boden, "Escaping from the Chinese Room", Computer Models of Mind (1988)',
      stem: 'What is Margaret Boden\'s core objection to Searle\'s premise that computer programs are "purely formal syntax devoid of causal meaning"?',
      options: [
        'Running programs are not inert ink on paper: they are *causally efficacious procedures* that transform internal structures and execute actions coupled to worldly inputs and outputs',
        'Programs are written in English, and English automatically confers consciousness on silicon',
        'She argues that Searle\'s clerk secretly learned Cantonese before entering the room',
        'She claims computers only run weak AI and should never be studied by cognitive scientists',
      ],
      correctIndex: 0,
      correctExplanation:
        'Boden distinguishes *static formal marks* from *active computational procedures*: inside a running robot or brain, procedures have genuine causal powers linking symbols to perceptual discriminations and behavioral interventions.',
      teachingTakeaway:
        'Boden attacks Searle\'s Axiom 1/3 bridge: executable *causal procedures* aren\'t mere inert textbook squiggles.',
      distractorAnalysis: {
        1: {
          trapName: 'Source-Code Magic Fallacy',
          whyTempting: 'Confuses high-level programming keywords with semantics.',
          refutation: 'Boden focuses on *causal procedural execution*, not English variable names.',
        },
        2: {
          trapName: 'Rule-Breaking Rewrite',
          whyTempting: 'Undermines the premise of the thought experiment.',
          refutation: 'Boden accepts the room\'s stipulation and challenges Searle\'s view of computation.',
        },
        3: {
          trapName: 'Anti-CogSci Reversal',
          whyTempting: 'Opposite of Boden\'s life work.',
          refutation: 'Boden is a major champion of computational cognitive modeling.',
        },
      },
    },
    {
      id: 'afs-q036',
      number: 36,
      tier: 'Intermediate',
      subfield: 'chinese-room-intentionality',
      topic: 'Searle\'s Axiom Schema',
      sourceAnchor: 'John R. Searle, Scientific American 262 (1990)',
      stem: 'In Searle\'s four-axiom summary (1990), which pair of propositions strictly entails the falsity of Strong AI?',
      options: [
        'Programs are purely formal (syntactic); human minds have semantic contents; and syntax by itself is neither constitutive of nor sufficient for semantics',
        'Brains are made of carbon; silicon chips are made of sand; therefore computers cannot simulate weather',
        'Every physical rock implements WordStar; WordStar has semantics; therefore rocks are conscious',
        'Weak AI is useful; Weak AI is false; therefore dualism is true',
      ],
      correctIndex: 0,
      correctExplanation:
        'Axioms 1–3 ("Programs = syntax; Minds = semantics; Syntax ≠ semantics") deductively entail that instantiating a program alone cannot constitute having a mind—Axiom 4 adds Biological Naturalism.',
      teachingTakeaway:
        'Learn the exact 3-axiom deduction: A1 + A2 + A3 ⊢ ¬(Strong AI).',
      distractorAnalysis: {
        1: {
          trapName: 'Crude Materialism Caricature',
          whyTempting: 'Sounds like Searle if you only know slogans.',
          refutation: 'Searle explicitly rejects silicon-vs-carbon chauvinism and affirms computers *can* simulate weather/minds.',
        },
        2: {
          trapName: 'WordStar Panpsychism Mashup',
          whyTempting: 'Uses real Searle jargon ("WordStar").',
          refutation: 'Searle uses WordStar-on-a-wall (1992) to show *syntax is observer-relative*, never that rocks are conscious!',
        },
        3: {
          trapName: 'Contradictory Premises',
          whyTempting: 'Obviously broken.',
          refutation: 'Searle endorses Weak AI and rejects dualism.',
        },
      },
    },
    {
      id: 'afs-q037',
      number: 37,
      tier: 'Expert',
      subfield: 'chinese-room-intentionality',
      topic: 'Chalmers\'s Dancing/Fading Qualia vs. Searle',
      sourceAnchor: 'David Chalmers, "Absent Qualia, Fading Qualia, Dancing Qualia" (1995)',
      stem: 'How does David Chalmers\'s "Fading Qualia" silicon-replacement thought experiment put pressure on Searle\'s Biological Naturalism?',
      options: [
        'If replacing biological neurons one-by-one with functionally identical silicon microchips preserved all speech and behavior while erasing consciousness, the subject\'s qualia would vanish without the subject noticing or reporting any change—an absurd split',
        'It proves silicon chips naturally emit visible green light when executing Chinese syntax',
        'It demonstrates that human brains already contain natural silicon transistors',
        'It forces Chalmers to accept that water pipes inside rooms are fully conscious',
      ],
      correctIndex: 0,
      correctExplanation:
        'If biochemical composition rather than functional organization determines consciousness, gradual isomorphic silicon replacement creates a bizarre "fading qualia" scenario where conscious experience dims to black while cognitive/verbal reports stay 100% confident everything looks vivid.',
      teachingTakeaway:
        'Chalmers\'s Fading Qualia is the sharpest philosophical weapon against substrate-chauvinist readings of Biological Naturalism.',
      distractorAnalysis: {
        1: {
          trapName: 'Luminous Room Mix-up',
          whyTempting: 'Blends silicon with glowing.',
          refutation: 'Fading qualia is about phenomenal experience dimming during neural replacement, not physical light emission.',
        },
        2: {
          trapName: 'Fake Anatomy',
          whyTempting: 'Absurd biology claim.',
          refutation: 'Biological neurons rely on carbon-based lipid bilayers and ion channels.',
        },
        3: {
          trapName: 'Water-Pipe Endorsement Error',
          whyTempting: 'Assumes Chalmers endorses Searle\'s exact prop.',
          refutation: 'Chalmers requires *fine-grained causal/functional organization* (CSA), not arbitrary slow pipes—though in principle a real-time functionally isomorphic system preserves qualia.',
        },
      },
    },
    {
      id: 'afs-q038',
      number: 38,
      tier: 'Advanced',
      subfield: 'chinese-room-intentionality',
      topic: 'Larry Hauser & Structural CRA Critiques',
      sourceAnchor: 'Larry Hauser (1997); John Preston & Mark Bishop, Views into the Chinese Room (2002)',
      stem: 'In *Views into the Chinese Room* and Larry Hauser\'s "Look Who\'s Talking" critiques, what key ambiguity in Searle\'s setup is exposed regarding the question "Does the man in the room understand Chinese?"',
      options: [
        'Asking whether the *homunculus/clerk* understands conflates the subpersonal implementer\'s introspection with the functional *whole-system* cognitive subject',
        'The paper proves Searle miscounted the number of characters in the Mandarin alphabet',
        'Hauser argues that English speakers already understand Mandarin innately through Chomsky\'s Universal Grammar',
        'Preston & Bishop demonstrate that Turing machines cannot read Chinese characters because Unicode came out in 1991',
      ],
      correctIndex: 0,
      correctExplanation:
        'Hauser and Copeland/Preston & Bishop highlight that Searle assumes if *he* (acting as CPU) does not feel comprehension, *nothing* understands—ignoring that an interpreter running a virtual cognitive system need not share the virtual system\'s semantic perspective.',
      teachingTakeaway:
        'Don\'t mistake the subpersonal CPU\'s phenomenology for the virtual system\'s cognitive states.',
      distractorAnalysis: {
        1: {
          trapName: 'Pedantic Character Count',
          whyTempting: 'Distracts with linguistic trivia.',
          refutation: 'Character count plays zero role in Hauser\'s structural critique.',
        },
        2: {
          trapName: 'Chomsky Hyperbole',
          whyTempting: 'Uses real linguist name.',
          refutation: 'Universal Grammar concerns innate syntactic constraints, not innate Mandarin vocabulary.',
        },
        3: {
          trapName: 'Unicode Anachronism',
          whyTempting: 'Clever-sounding tech trivia.',
          refutation: 'Any finite symbol alphabet is trivially encodable in binary on a 1936 Turing tape.',
        },
      },
    },
    {
      id: 'afs-q039',
      number: 39,
      tier: 'Intermediate',
      subfield: 'chinese-room-intentionality',
      topic: 'Combination Reply Assessment',
      sourceAnchor: 'John R. Searle, BBS 3 (1980), Reply 4',
      stem: 'How does Searle address the "Combination Reply" (combining Systems + Robot + Brain Simulator all into one embodied neuromorphic robot)?',
      options: [
        'He grants we might *epistemically* attribute intentionality to it as long as we remain ignorant of its inner mechanism, yet insists once we know it runs formal syntax/water-pipes without brain causal powers, genuine intentionality vanishes',
        'He admits the Combination Reply completely defeats the Chinese Room Argument',
        'He objects that combining three programs violates Turing\'s Halting Theorem',
        'He argues a robot with both cameras and a brain simulator would explode from conflicting signals',
      ],
      correctIndex: 0,
      correctExplanation:
        'Searle concedes the *epistemological* temptation to attribute minds to a combined human-like robot—until we peek inside and see non-causal syntactic machinery, proving our attribution was merely *as-if*.',
      teachingTakeaway:
        'Combination Reply strengthens *as-if behavioral plausibility*, not *ontological proof of intrinsic semantics*.',
      distractorAnalysis: {
        1: {
          trapName: 'False Defeat Claim',
          whyTempting: 'Three replies stacked together sound invincible.',
          refutation: 'Searle explicitly denies the Combination Reply in Section 3 (Reply 4).',
        },
        2: {
          trapName: 'Halting Theorem Misapplication',
          whyTempting: 'Uses real computability jargon.',
          refutation: 'Combining sensory loops and neural simulation is completely compatible with computability.',
        },
        3: {
          trapName: 'Hardware Explosion Nonsense',
          whyTempting: 'Pure invention.',
          refutation: 'Searle critiques the semantic sufficiency of the combination, not engineering stability.',
        },
      },
    },
    {
      id: 'afs-q040',
      number: 40,
      tier: 'Expert',
      subfield: 'chinese-room-intentionality',
      topic: 'CRA Applied to Modern LLMs (2023–2026)',
      sourceAnchor: 'Contemporary CRA Literature & Mechanistic Interpretability Debates (2023–2026)',
      stem: 'When applying Searle\'s Chinese Room to a 2026 frontier Transformer LLM, which structural shift forces philosophers to refine Searle\'s 1980 rulebook caricature?',
      options: [
        'Rather than matching discrete look-up scripts over handwritten symbols, transformers perform continuous high-dimensional vector geometry transformations that construct linearly decodable causal state representations—though Searleans maintain GPU matrix math remains formal syntax',
        'Because transformers run on Python rather than C++, Searle\'s axioms no longer apply to them',
        'Because LLMs train via backpropagation, they use biological ATP molecules inside NVIDIA GPUs',
        'Transformers never output Chinese characters and therefore evade the Chinese Room',
      ],
      correctIndex: 0,
      correctExplanation:
        'Modern LLMs replace rigid GOFAI IF-THEN lookup tables with continuous learned manifolds encoding world-state structure (Echoing Churchland 1990), yet Searleans contend floating-point linear algebra remains formal syntax lacking biological causal powers.',
      teachingTakeaway:
        'Transformers defeat the *lookup-script* image of 1980 GOFAI while leaving the fundamental *causal-powers vs. computational-functionalism* impasse live.',
      distractorAnalysis: {
        1: {
          trapName: 'Programming Language Fallacy',
          whyTempting: 'Python vs. LISP surface difference.',
          refutation: 'Searle\'s argument applies identically to every Turing-equivalent language.',
        },
        2: {
          trapName: 'Biochemistry Confusion',
          whyTempting: 'Absurd hardware claim.',
          refutation: 'GPUs use CMOS transistors, not metabolic ATP.',
        },
        3: {
          trapName: 'Literal Language Dodge',
          whyTempting: 'Comically literal.',
          refutation: 'Chinese is arbitrary in the CRA—any symbolic language works identically, and LLMs speak Mandarin fluently anyway.',
        },
      },
    },

    // ==================== SUBFIELD 3: symbol-grounding-physical-computation (Q41..60) ====================
    {
      id: 'afs-q041',
      number: 41,
      tier: 'Basic',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Harnad\'s Dictionary Circularity',
      sourceAnchor: 'Stevan Harnad, "The Symbol Grounding Problem", Physica D 42 (1990)',
      stem: 'What analogy does Stevan Harnad use in 1990 to illustrate why a purely symbolic AI system fails to acquire intrinsic meaning?',
      options: [
        'Trying to learn Chinese as a first language using nothing but a monolingual Chinese-to-Chinese dictionary, trapping you in an endless merry-go-round of meaningless symbols',
        'Trying to bake a cake using a microwave without reading the recipe',
        'Trying to solve differential equations using Roman numerals instead of Arabic digits',
        'Trying to play chess blindfolded against a grandmaster',
      ],
      correctIndex: 0,
      correctExplanation:
        'Harnad compares pure symbol manipulation to landing in China with only a Chinese-Chinese dictionary: looking up one meaningless symbol only yields more meaningless symbols forever.',
      teachingTakeaway:
        'Symbols defined solely via other symbols lack an external causal exit from the dictionary loop.',
      distractorAnalysis: {
        1: {
          trapName: 'Everyday Kitchen Analogy',
          whyTempting: 'Sounds pedagogical.',
          refutation: 'Harnad\'s exact canonical analogy is the Chinese-Chinese dictionary.',
        },
        2: {
          trapName: 'Notation Efficiency Distractor',
          whyTempting: 'Roman numerals are clumsy syntax.',
          refutation: 'Both Roman and Arabic numerals are formal notations; neither addresses grounding.',
        },
        3: {
          trapName: 'Memory Skill Distractor',
          whyTempting: 'Blindfold chess involves mental imagery.',
          refutation: 'Grandmasters have already *grounded* chess pieces visually before playing blindfolded.',
        },
      },
    },
    {
      id: 'afs-q042',
      number: 42,
      tier: 'Intermediate',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Harnad\'s Three Representational Tiers',
      sourceAnchor: 'Stevan Harnad, Physica D 42 (1990), Section 3',
      stem: 'In Harnad\'s hybrid bottom-up solution to the Symbol Grounding Problem, what are the three representational levels and their respective roles?',
      options: [
        'Iconic (analog sensory projections), Categorical (learned invariant feature detectors partitioning inputs), and Symbolic (arbitrary compositional tokens grounded in categorical invariants)',
        'Phonemic (spoken sound), Orthographic (written spelling), and Pragmatic (politeness norms)',
        'Quantum (subatomic), Chemical (synaptic), and Social (institutional money)',
        'Input (keyboard), Hidden (CPU cache), and Output (printer)',
      ],
      correctIndex: 0,
      correctExplanation:
        'Harnad integrates analog *iconic* representations with connectionist *categorical* invariants to ground the atomic vocabulary of compositional *symbolic* expressions.',
      teachingTakeaway:
        'Icons preserve sensory analog fidelity; Categories learn invariant boundaries; Symbols compose grounded atoms.',
      distractorAnalysis: {
        1: {
          trapName: 'Linguistics Subfield Mix-up',
          whyTempting: 'Real linguistic terms.',
          refutation: 'These are levels of language structure, not Harnad\'s hybrid sensorimotor-connectionist-symbolic triad.',
        },
        2: {
          trapName: 'Emergence Ladder Distractor',
          whyTempting: 'Looks like a hierarchy of sciences.',
          refutation: 'Harnad\'s hierarchy is specifically *representational* (iconic → categorical → symbolic).',
        },
        3: {
          trapName: 'Hardware I/O Caricature',
          whyTempting: 'Basic computer architecture terms.',
          refutation: 'Keyboard/printer I/O ignores perceptual invariance and categorical abstraction.',
        },
      },
    },
    {
      id: 'afs-q043',
      number: 43,
      tier: 'Intermediate',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Harnad\'s "Horse + Stripes = Zebra" Principle',
      sourceAnchor: 'Stevan Harnad, Physica D 42 (1990)',
      stem: 'According to Harnad, once a robotic agent has iconically and categorically grounded "horse" and "stripes," how can it learn the grounded meaning of "zebra" without ever seeing one?',
      options: [
        'Purely symbolically via composition ("zebra = striped horse"), because the composite symbol inherits causal grounding from its already-grounded atomic primitives',
        'It cannot—"zebra" remains completely meaningless noise until the robot physically touches a live zebra',
        'By downloading a Chinese-Chinese dictionary entry for "zebra"',
        'By memorizing the alphabetical spelling of Z-E-B-R-A',
      ],
      correctIndex: 0,
      correctExplanation:
        'Harnad specifically defends *compositional grounding*: not every word needs direct sensory exposure—only the base atomic vocabulary needs iconic/categorical grounding, after which symbolic definitions transmit grounding compositionally.',
      teachingTakeaway:
        'Grounding at the atomic base enables *unbounded compositional meaning* at the symbolic top.',
      distractorAnalysis: {
        1: {
          trapName: 'Crude Empiricist Overreach',
          whyTempting: 'Thinkers caricature grounding as requiring sensory contact with every referent.',
          refutation: 'Harnad introduces the zebra example *precisely* to show why symbolic composition remains indispensable!',
        },
        2: {
          trapName: 'Dictionary Regression',
          whyTempting: 'Reintroduces the problem Harnad just solved.',
          refutation: 'A monolingual unknown dictionary cannot ground "horse" or "stripes."',
        },
        3: {
          trapName: 'Orthographic Fallacy',
          whyTempting: 'Confuses spelling with semantic composition.',
          refutation: 'Spelling alone carries zero semantic reference.',
        },
      },
    },
    {
      id: 'afs-q044',
      number: 44,
      tier: 'Expert',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Putnam\'s Rock & Triviality Theorem',
      sourceAnchor: 'Hilary Putnam, Representation and Reality (1988), Appendix',
      stem: 'How does Hilary Putnam prove in his 1988 Appendix that under a naive state-mapping account, every ordinary open physical system (such as a rock) implements every finite-state automaton?',
      options: [
        'Because any open physical system passes through distinct, non-repeating microstates over time, allowing arbitrary disjunctive groupings of those microstates to map 1-to-1 onto any formal automaton\'s execution trace',
        'Because silicon rocks literally contain micro-transistors formed by geological pressure',
        'Because rocks obey quantum superposition, simultaneously running every Windows operating system',
        'Because every rock has an evolved biological teleology to compute arithmetic',
      ],
      correctIndex: 0,
      correctExplanation:
        'Putnam uses physical continuity and non-cyclicality of open systems to show that without counterfactual/structural constraints, one can gerrymander arbitrary disjunctive equivalence classes of a rock\'s microstates to mirror any finite execution trace.',
      teachingTakeaway:
        'Arbitrary disjunctive set-partitioning over a single actual history makes implementation vacuous.',
      distractorAnalysis: {
        1: {
          trapName: 'Geology Pun',
          whyTempting: 'Silicon comes from rocks/sand.',
          refutation: 'Putnam\'s theorem is purely set-theoretic/physical, holding for *any* open object (wood, brick, rock), not just quartz.',
        },
        2: {
          trapName: 'Quantum Woo Distractor',
          whyTempting: 'Sounds like quantum computing hype.',
          refutation: 'Putnam relies on classical/thermodynamic non-cyclicality, not quantum computing.',
        },
        3: {
          trapName: 'Teleological Inversion',
          whyTempting: 'Teleology is Piccinini\'s *anti-rock* filter.',
          refutation: 'Rocks specifically *lack* biological or designed computing teleology.',
        },
      },
    },
    {
      id: 'afs-q045',
      number: 45,
      tier: 'Expert',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Searle\'s 1992 WordStar Wall Argument',
      sourceAnchor: 'John R. Searle, The Rediscovery of the Mind (1992), Ch. 9',
      stem: 'What deeper anti-computationalist thesis does Searle\'s 1992 "The wall behind my back implements WordStar" argument advance beyond his 1980 Chinese Room?',
      options: [
        'While the 1980 CRA granted syntax temporarily and argued syntax doesn\'t suffice for semantics, the 1992 Wall argument asserts that *syntax and computation themselves are not intrinsic to physics*—they are purely observer-relative',
        'It argues that Microsoft WordStar is uniquely conscious among 1980s software programs',
        'It proves that plaster walls conduct electricity better than copper wiring',
        'It retracts Biological Naturalism in favor of computational panpsychism',
      ],
      correctIndex: 0,
      correctExplanation:
        'Searle (1992) escalates his critique from *Strong AI* to *Cognitivism itself* (even Weak Computational Cognitive Science): physics contains molecules and charges, never intrinsic "0s and 1s" or "syntax"—computation exists only relative to an observer\'s interpretation.',
      teachingTakeaway:
        '1980 CRA: Syntax ⇏ Semantics. 1992 Wall: Physics doesn\'t even have intrinsic Syntax!',
      distractorAnalysis: {
        1: {
          trapName: 'Software Nostalgia Misread',
          whyTempting: 'WordStar is an old program.',
          refutation: 'WordStar is just an arbitrary complex program example; Searle denies *any* program is intrinsic to walls or brains.',
        },
        2: {
          trapName: 'Electrical Engineering Nonsense',
          whyTempting: 'Irrelevant physics claim.',
          refutation: 'Searle\'s claim concerns observer-relative syntactic assignment, not conductivity.',
        },
        3: {
          trapName: 'Panpsychism Confusion',
          whyTempting: 'Pancomputationalism sounds like panpsychism.',
          refutation: 'Searle uses WordStar-on-a-wall as a *reductio ad absurdum* against computationalism, never embracing panpsychism.',
        },
      },
    },
    {
      id: 'afs-q046',
      number: 46,
      tier: 'Expert',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Chalmers\'s CSA Rescue of Implementation',
      sourceAnchor: 'David Chalmers, "Does a Rock Implement Every Finite-State Automaton?" (1996); J. Cogn. Sci. (2011)',
      stem: 'How does David Chalmers prevent ordinary rocks and walls from implementing arbitrary programs without invoking human observer semantics?',
      options: [
        'By requiring physical implementation to match a *Combinatorial-State Automaton (CSA)* whose decomposed subregions reliably obey *counterfactual causal conditionals* across unrealized input states',
        'By declaring that only machines painted grey with keyboards qualify as computers',
        'By appealing to Searle\'s biological naturalism and restricting computation to carbon neurons',
        'By proving that rocks actually have zero atomic motion at room temperature',
      ],
      correctIndex: 0,
      correctExplanation:
        'Chalmers replaces simple trajectory-mapping with *combinatorial substate decomposition* + *law-like counterfactual conditionals*: a rock only traces one accidental sequence and fails counterfactual "what-if" input transitions across structured registers.',
      teachingTakeaway:
        'Counterfactual reliability + combinatorial internal structure = non-semantic rescue from Putnam\'s rock.',
      distractorAnalysis: {
        1: {
          trapName: 'Observer/Appearance Convention',
          whyTempting: 'Makes computation superficial.',
          refutation: 'Chalmers provides an objective metaphysical/causal account, not a superficial visual rule.',
        },
        2: {
          trapName: 'Carbon Restriction Error',
          whyTempting: 'Confuses Chalmers with Searle.',
          refutation: 'Chalmers is a champion of substrate-neutral computational functionalism!',
        },
        3: {
          trapName: 'Thermodynamics Error',
          whyTempting: 'Denies thermal microstates.',
          refutation: 'Chalmers grants rocks have lively thermal microstates—those states simply fail counterfactual CSA transitions.',
        },
      },
    },
    {
      id: 'afs-q047',
      number: 47,
      tier: 'Advanced',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Piccinini\'s Mechanistic Criteria',
      sourceAnchor: 'Gualtiero Piccinini, Physical Computation: A Mechanistic Account (2015)',
      stem: 'Why does Gualtiero Piccinini argue that a stomach digesting food or a hurricane spinning over the ocean is NOT a physical computer, whereas a brain circuit or laptop IS?',
      options: [
        'Because stomachs and hurricanes manipulate *medium-dependent* chemical/thermodynamic properties and lack a teleological function to process *medium-independent vehicles* by formal rules',
        'Because stomachs and hurricanes contain zero water molecules',
        'Because laptops possess conscious original intentionality whereas hurricanes do not',
        'Because biological organs can never perform computations under any circumstances',
      ],
      correctIndex: 0,
      correctExplanation:
        'Under Piccinini\'s Mechanistic Account, computation requires a functional mechanism whose proper function is processing *medium-independent vehicles* (sensitive solely to structural differences among degrees of freedom), unlike acid digestion or atmospheric convection.',
      teachingTakeaway:
        'Medium-independent vehicles + computing teleology cleanly separate brains/CPUs from digestion and storms.',
      distractorAnalysis: {
        1: {
          trapName: 'Absurd Chemistry Fact',
          whyTempting: 'Clearly false.',
          refutation: 'Both stomachs and hurricanes are full of water.',
        },
        2: {
          trapName: 'Consciousness Gatekeeping Error',
          whyTempting: 'Confuses Piccinini with Searle.',
          refutation: 'Piccinini\'s account is explicitly *non-semantic* and *non-conscious*: laptops compute without consciousness!',
        },
        3: {
          trapName: 'Anti-Neural-Computation Inversion',
          whyTempting: 'Misreads the stomach contrast as excluding all biology.',
          refutation: 'Piccinini famously argues *brains* ARE genuine biological neural computers (via spike-train vehicles)!',
        },
      },
    },
    {
      id: 'afs-q048',
      number: 48,
      tier: 'Advanced',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Medium-Independence Clarified',
      sourceAnchor: 'Gualtiero Piccinini, Physical Computation (2015), Ch. 7',
      stem: 'What does Piccinini mean by calling computational vehicles "medium-independent"?',
      options: [
        'Their computational identity depends solely on abstract structural relations among degrees of freedom (e.g., high vs. low state) rather than the specific physical material (voltage, hydraulics, action potentials) realizing them',
        'Computational vehicles are non-physical Platonic ideas floating outside spacetime',
        'Computers can operate normally even if every physical component is removed',
        'A program runs identically regardless of whether its logic gates are wired properly',
      ],
      correctIndex: 0,
      correctExplanation:
        'Medium-independent vehicles are always concrete physical states—just ones whose rules depend exclusively on relational differences (such as binary voltage bands or spike timings) that can be realized across multiple physical media.',
      teachingTakeaway:
        'Medium-independent = *multiple physical realizability*, NEVER *non-physicality*.',
      distractorAnalysis: {
        1: {
          trapName: 'Platonic Immaterialism Trap',
          whyTempting: '"Independent of medium" sounds disembodied.',
          refutation: 'Piccinini insists concrete computation always requires *some* physical medium.',
        },
        2: {
          trapName: 'Ghost Hardware Absurdity',
          whyTempting: 'Obviously impossible.',
          refutation: 'Vehicles must be physically embodied in functional mechanisms.',
        },
        3: {
          trapName: 'Anti-Causality Error',
          whyTempting: 'Confuses medium with circuit topology.',
          refutation: 'Wiring topology determines the *structural rules*; only the choice of physical carrier substance is neutral.',
        },
      },
    },
    {
      id: 'afs-q049',
      number: 49,
      tier: 'Expert',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Shagrir\'s AND/OR Semantic Individuation Argument',
      sourceAnchor: 'Oron Shagrir, Mind 110 (2001) & The Nature of Physical Computation (2022)',
      stem: 'How does Oron Shagrir challenge non-semantic accounts of computation (like Piccinini and Chalmers) using physical logic gates?',
      options: [
        'The exact same physical voltage device can implement either an AND gate or an OR gate depending solely on whether high voltage represents True or False—suggesting *semantic interpretation* can be needed to individuate which function is computed',
        'Physical logic gates actually change silicon crystal structure depending on what the user is thinking',
        'AND gates violate Boolean algebra whenever input voltages exceed 3 volts',
        'No physical chip can ever implement both addition and multiplication',
      ],
      correctIndex: 0,
      correctExplanation:
        'By positive vs. negative logic duality (and Shagrir\'s tri-state simultaneity gate), physical wiring and voltages underdetermine whether a device computes AND or OR unless representational/semantic conventions settle the mapping.',
      teachingTakeaway:
        'Shagrir\'s challenge: even if physics stops Putnam\'s rock, does physics without semantics uniquely pin down *which* function is computed?',
      distractorAnalysis: {
        1: {
          trapName: 'Telekinetic Silicon Myth',
          whyTempting: 'Absurd physics.',
          refutation: 'Physical hardware stays identical; the *interpretive mapping* flips.',
        },
        2: {
          trapName: 'Voltage Cutoff Distractor',
          whyTempting: 'Sounds technical.',
          refutation: '5V TTL logic is standard AND/OR hardware.',
        },
        3: {
          trapName: 'Arithmetic Limitation Myth',
          whyTempting: 'Obviously false of ALUs.',
          refutation: 'General-purpose ALUs routinely implement both.',
        },
      },
    },
    {
      id: 'afs-q050',
      number: 50,
      tier: 'Intermediate',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Bender & Koller\'s Octopus Test',
      sourceAnchor: 'Emily M. Bender & Alexander Koller, "Climbing towards NLU", ACL (2020)',
      stem: 'In Bender & Koller\'s "Octopus Test" thought experiment, why does the hyper-intelligent deep-sea octopus eventually fail after flawlessly mimicking small-talk over an undersea telegraph cable?',
      options: [
        'Because training exclusively on raw linguistic *form* gives it zero access to extralinguistic physical referents and communicative intent—exposing it when a novel real-world problem (like building a coconut catapult against a bear) arises',
        'Because octopuses possess short-term memories lasting less than three seconds',
        'Because undersea telegraph cables only transmit integers and cannot encode nouns',
        'Because the octopus refuses to learn English grammar out of cephalopod pride',
      ],
      correctIndex: 0,
      correctExplanation:
        'The octopus learns statistical regularities of form (e) without ever perceiving coconuts, rope, or bears; when an islander faces an urgent novel grounded task requiring physical affordances and shared intent (i), pure form-prediction breaks down.',
      teachingTakeaway:
        'The Octopus Test updates Harnad\'s dictionary and Searle\'s room directly for text-only LLMs: statistical form ≠ grounded communicative intent.',
      distractorAnalysis: {
        1: {
          trapName: 'Zoology Distractor',
          whyTempting: 'Real-world octopus biology.',
          refutation: 'The thought experiment explicitly stipulates a *hyper-intelligent* octopus with vast statistical power.',
        },
        2: {
          trapName: 'Channel Bandwidth Myth',
          whyTempting: 'Technical-sounding excuse.',
          refutation: 'The telegraph transmits full English text strings cleanly.',
        },
        3: {
          trapName: 'Motivational Nonsense',
          whyTempting: 'Comical filler.',
          refutation: 'The octopus actively tries to mimic the islander; its failure is *epistemic/grounding-based*, not motivational.',
        },
      },
    },
    {
      id: 'afs-q051',
      number: 51,
      tier: 'Advanced',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Piantadosi & Hill\'s Conceptual-Role Defense',
      sourceAnchor: 'Steven T. Piantadosi & Felix Hill, "Meaning without reference in large language models" (2022)',
      stem: 'How do Steven Piantadosi and Felix Hill (2022) push back against Bender & Koller\'s claim that text-only LLMs lack genuine meaning?',
      options: [
        'They argue meaning is not exhausted by sensory reference—*conceptual-role semantics* (systematic inferential and geometric relations among concepts in vector space, analogous to Fregean *sense*) constitutes real semantic structure learnable from text',
        'They argue LLMs secretly possess hidden webcams inside server data centers',
        'They claim human language has no meaning either, so LLMs tie humans at zero',
        'They assert that next-token prediction directly produces carbon-based biochemical qualia',
      ],
      correctIndex: 0,
      correctExplanation:
        'Piantadosi & Hill invoke conceptual-role semantics and structural vector geometry (citing blind humans\' rich grasp of color topology) to show that internal inferential relations capture substantial meaning even without sensory reference.',
      teachingTakeaway:
        'Bender & Koller stress *Reference/Pragmatic Intent*; Piantadosi & Hill stress *Conceptual-Role / Structural Sense*.',
      distractorAnalysis: {
        1: {
          trapName: 'Hardware Conspiracy',
          whyTempting: 'Silly.',
          refutation: 'They specifically defend meaning *without sensory reference* in unembodied text models.',
        },
        2: {
          trapName: 'Semantic Nihilism',
          whyTempting: 'Sounds edgy.',
          refutation: 'They defend *real semantic content* in both humans and LLMs, not zero meaning.',
        },
        3: {
          trapName: 'Qualia Conflation',
          whyTempting: 'Confuses conceptual semantics with Searlean phenomenology.',
          refutation: 'Piantadosi & Hill argue about *representational/inferential meaning*, not biological qualia.',
        },
      },
    },
    {
      id: 'afs-q052',
      number: 52,
      tier: 'Expert',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Othello-GPT Emergent World Models',
      sourceAnchor: 'Kenneth Li et al. (ICLR 2023); Neel Nanda et al. (2023); Ellie Pavlick (2023)',
      stem: 'What did causal activation-intervention experiments on "Othello-GPT" (a transformer trained *only* on lists of legal Othello moves with zero board images) demonstrate?',
      options: [
        'The model spontaneously constructed an internal, linearly decodable 8×8 board state representation that causally drove its subsequent move predictions—refuting the claim that next-token prediction can *only* learn flat surface n-grams',
        'The model refused to predict legal moves until researchers fed it PNG screenshots of wooden boards',
        'The model achieved conscious emotional distress whenever it lost an Othello match',
        'The model solved the Halting Problem for arbitrary 8×8 cellular automata',
      ],
      correctIndex: 0,
      correctExplanation:
        'By intervening directly on hidden linear board-state vectors inside Othello-GPT and observing coherent updates in downstream legal move predictions, researchers proved the transformer inferred a *causally active internal world model* solely from sequential text logs.',
      teachingTakeaway:
        'Predicting sequential form under capacity constraints forces transformers to reconstruct hidden generative state variables.',
      distractorAnalysis: {
        1: {
          trapName: 'Multimodal Requirement Error',
          whyTempting: 'Assumes board understanding requires vision.',
          refutation: 'Othello-GPT was trained *exclusively* on move text strings ("C4 D3...") with no board images.',
        },
        2: {
          trapName: 'Emotion Hype Trap',
          whyTempting: 'Anthropomorphic overclaim.',
          refutation: 'Probing revealed linear *game-state vectors*, not emotional suffering.',
        },
        3: {
          trapName: 'Computability Violation',
          whyTempting: 'Unrelated impossibility theorem.',
          refutation: 'Othello is finite; no Halting violation occurred.',
        },
      },
    },
    {
      id: 'afs-q053',
      number: 53,
      tier: 'Advanced',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Pavlick on Symbols, Grounding & Fragility',
      sourceAnchor: 'Ellie Pavlick, Phil. Trans. R. Soc. A 381 (2023)',
      stem: 'In Ellie Pavlick\'s 2023 synthesis "Symbols and grounding in large language models," what balanced conclusion does she draw about modern LLMs?',
      options: [
        'LLMs exhibit genuine emergent structural/symbolic representations and non-trivial world-model geometry beyond pure memorization, yet remain brittle and partially ungrounded relative to embodied causal interaction',
        'LLMs have already achieved 100% human-equivalent symbol grounding and require no multimodal research',
        'LLMs contain zero compositional structure and behave identically to 1960s bigram tables',
        'Symbol grounding is mathematically impossible for any artifact using artificial neural weights',
      ],
      correctIndex: 0,
      correctExplanation:
        'Pavlick rejects both extremes: empirically, LLMs develop systematic linear conceptual spaces (color, spatial/temporal structure, Othello boards), yet they still show fragility under counterfactual shifts and lack active sensorimotor feedback.',
      teachingTakeaway:
        'Pavlick\'s synthesis: neither "mere stochastic parrot" nor "fully grounded AGI"—structured internal geometry with partial/brittle grounding.',
      distractorAnalysis: {
        1: {
          trapName: 'AGI Triumphalism',
          whyTempting: 'Overstates probe results.',
          refutation: 'Pavlick explicitly stresses ongoing fragility and grounding gaps.',
        },
        2: {
          trapName: 'Flat Parrot Extremism',
          whyTempting: 'Common skeptical slogan.',
          refutation: 'Pavlick cites empirical probes showing genuine compositional and spatial structure.',
        },
        3: {
          trapName: 'Anti-Neural Dogma',
          whyTempting: 'Misreads symbol grounding.',
          refutation: 'Even Harnad (1990) used neural networks for the categorical grounding tier.',
        },
      },
    },
    {
      id: 'afs-q054',
      number: 54,
      tier: 'Intermediate',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Harnad vs. Searle on Robotic Grounding',
      sourceAnchor: 'Stevan Harnad (1989, 1990) vs. John Searle (1980)',
      stem: 'How do Stevan Harnad and John Searle differ when evaluating a robot equipped with cameras, touch sensors, and neural categories passing the Total Turing Test?',
      options: [
        'Harnad holds that robotic sensorimotor coupling solves *symbol grounding* (anchoring internal representations causally to physical referents), whereas Searle denies even robotic coupling creates *intrinsic conscious intentionality* without brain causal powers',
        'Searle holds robots are conscious whereas Harnad denies robots can recognize apples',
        'Both agree that adding a webcam to GPT-4 immediately grants it biological naturalism',
        'Both conclude that cameras prevent robots from ever manipulating discrete symbols',
      ],
      correctIndex: 0,
      correctExplanation:
        'Harnad endorses a grounded version of the Robot Reply (T3) to anchor *external semantic reference*; Searle rejects the Robot Reply via the Man-in-Robot-Head move because causal camera inputs still enter the program as uninterpreted syntax.',
      teachingTakeaway:
        'Never conflate solving *Harnad\'s Symbol Grounding* with refuting *Searle\'s Chinese Room*—they ask slightly different questions!',
      distractorAnalysis: {
        1: {
          trapName: 'Positions Swapped',
          whyTempting: 'Reverses both authors cleanly.',
          refutation: 'Harnad is optimistic about robotic grounding; Searle is the skeptic of non-biological robotic understanding.',
        },
        2: {
          trapName: 'Naive Multimodal Optimism',
          whyTempting: 'Neither author holds this.',
          refutation: 'Searle explicitly rejects webcams/robots as sufficient for biological naturalism.',
        },
        3: {
          trapName: 'Anti-Hybrid Error',
          whyTempting: 'Denies Harnad\'s core thesis.',
          refutation: 'Harnad\'s entire paper integrates sensory cameras/icons *with* compositional symbols.',
        },
      },
    },
    {
      id: 'afs-q055',
      number: 55,
      tier: 'Advanced',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Blind Humans & Conceptual-Role Analogy',
      sourceAnchor: 'Piantadosi & Hill (2022); Abdou et al. (2021)',
      stem: 'Why do Piantadosi & Hill (and empirical studies by Abdou et al.) cite congenitally blind humans\' understanding of color terms when defending LLM semantics?',
      options: [
        'Because blind humans accurately acquire relational color geometry (red is closer to orange than to blue) from linguistic discourse alone without visual transducers, showing rich meaning resides in *conceptual relations*',
        'Because blind humans use echolocation to read monitor pixels directly',
        'Because blind humans lack all sensory perception of the physical world',
        'Because color words in human language have zero relation to physics',
      ],
      correctIndex: 0,
      correctExplanation:
        'Studies show blind individuals—and text-only LLMs—recover surprisingly accurate relational color-wheel geometry solely from linguistic distributional patterns, supporting conceptual-role semantics; though critics note blind humans still possess rich tactile/bodily grounding elsewhere.',
      teachingTakeaway:
        'Color topology without eyes proves *conceptual geometry* doesn\'t require visual transduction—yet critics ask whether *unembodied* systems lack all non-linguistic anchor.',
      distractorAnalysis: {
        1: {
          trapName: 'Sci-Fi Sensory Myth',
          whyTempting: 'Sounds clever.',
          refutation: 'Blind individuals learn color relations via *language*, not echolocating RGB pixels.',
        },
        2: {
          trapName: 'False Sensory Isolation',
          whyTempting: 'Overlooks touch, hearing, agency.',
          refutation: 'In fact, critics *point out* blind humans HAVE non-visual sensory grounding, unlike text-only LLMs!',
        },
        3: {
          trapName: 'Spectral Denial',
          whyTempting: 'Absurd.',
          refutation: 'Color topology reflects physical wavelength similarity relations.',
        },
      },
    },
    {
      id: 'afs-q056',
      number: 56,
      tier: 'Expert',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Causal Abstraction & Chalmers\'s CSA in Interpretability',
      sourceAnchor: 'David Chalmers (1996, 2011); Geiger, Potts & Icard (2021–2024)',
      stem: 'How does modern mechanistic interpretability\'s "interchange intervention / activation patching" directly operationalize David Chalmers\'s 1996 criteria for physical implementation?',
      options: [
        'By testing whether swapping internal neural activation subvectors causes the network\'s outputs to shift in exact *counterfactual lockstep* with variables in a high-level Combinatorial-State Automaton',
        'By checking whether the neural network weights are stored on solid-state drives rather than magnetic tape',
        'By asking the LLM verbally whether it feels like a finite-state automaton',
        'By grouping random GPU thermal noise fluctuations to match WordStar',
      ],
      correctIndex: 0,
      correctExplanation:
        'Chalmers (1996) insisted true implementation requires counterfactual causal conditionals over decomposed physical subregions; activation patching / causal abstraction tests those exact counterfactuals in neural layers.',
      teachingTakeaway:
        'Activation patching is Chalmers\'s counterfactual CSA condition turned into a Python neuroscience experiment.',
      distractorAnalysis: {
        1: {
          trapName: 'Storage Medium Distractor',
          whyTempting: 'Hardware detail.',
          refutation: 'Chalmers\'s CSA is substrate-neutral across storage media.',
        },
        2: {
          trapName: 'Self-Report Fallacy',
          whyTempting: 'LLMs happily hallucinate self-descriptions.',
          refutation: 'Verbal self-reports are notoriously unfaithful to underlying causal circuits.',
        },
        3: {
          trapName: 'Putnam Rock Error',
          whyTempting: 'Exact opposite of Chalmers!',
          refutation: 'Arbitrary post-hoc grouping of thermal noise is Putnam\'s triviality trap, which causal interventions refute.',
        },
      },
    },
    {
      id: 'afs-q057',
      number: 57,
      tier: 'Intermediate',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Parasitic vs. Intrinsic Semantics',
      sourceAnchor: 'Stevan Harnad (1990); John Searle (1980)',
      stem: 'What does Harnad mean when he says the meanings of symbols in an ungrounded GOFAI program are "parasitic"?',
      options: [
        'The symbols acquire semantic reference *only* through the interpretations imposed by human programmers and users outside the computer, not from the system\'s own causal relation to the world',
        'The computer program consumes extra electricity by running background loops',
        'Symbols destroy the host computer\'s RAM over time like biological parasites',
        'Programmers steal vocabulary from ancient Greek dictionaries without attribution',
      ],
      correctIndex: 0,
      correctExplanation:
        'Just like marks on paper, symbols inside a purely formal machine mean "cat" or "pizza" only because external humans project those interpretations onto the strings—their meaning is parasitic on human minds.',
      teachingTakeaway:
        'Harnad\'s "parasitic meaning" parallels Searle\'s "derived intentionality"—and Harnad uses robotic grounding to make meaning *intrinsic*.',
      distractorAnalysis: {
        1: {
          trapName: 'Energy Metaphor Literalism',
          whyTempting: 'Sounds like a computing bug.',
          refutation: '"Parasitic" is semantic, not energetic.',
        },
        2: {
          trapName: 'Literal Virus Distractor',
          whyTempting: 'Plays on "parasite / virus".',
          refutation: 'Refers to *dependency of meaning*, not malware.',
        },
        3: {
          trapName: 'Etymology Joke',
          whyTempting: 'Obviously silly.',
          refutation: 'Has nothing to do with etymological borrowing.',
        },
      },
    },
    {
      id: 'afs-q058',
      number: 58,
      tier: 'Expert',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Brittle World Models vs. Bags of Heuristics (2024)',
      sourceAnchor: 'Vafa et al. (2024); Pavlick (2023)',
      stem: 'What cautionary finding in 2024 world-model probing research (e.g., Vafa et al. testing taxi-navigation transformers on unexpected street detours) qualifies overly optimistic readings of Othello-GPT?',
      options: [
        'Models achieving >99% next-token accuracy and high linear probe scores can still fail basic detour counterfactuals—revealing they sometimes rely on fragmented "bags of heuristics" rather than unified world models',
        'Taxi transformers refused to navigate unless tipped digitally in cryptocurrency',
        'Linear probes always return zero accuracy on every sequential prediction task',
        'Removing all training data instantly improves out-of-distribution detour planning',
      ],
      correctIndex: 0,
      correctExplanation:
        'Vafa et al. (2024) demonstrated that high next-token accuracy and linear probe accuracy do not automatically guarantee a coherent causal world model: tiny street-closure detours broke models relying on localized statistical heuristics.',
      teachingTakeaway:
        '2024–2026 frontier rule: always test *interventional out-of-distribution detours*, never rely on observational linear probes alone!',
      distractorAnalysis: {
        1: {
          trapName: 'Humorous Nonsense',
          whyTempting: 'Pure joke option.',
          refutation: 'Not part of Vafa et al.\'s algorithmic navigation tests.',
        },
        2: {
          trapName: 'Othello Denial Error',
          whyTempting: 'Overcorrects against probes.',
          refutation: 'Othello-GPT and Llama-2 showed high linear probe scores; the caveat is probes alone can overstate unification.',
        },
        3: {
          trapName: 'No-Data Absurdity',
          whyTempting: 'Contradicts ML basics.',
          refutation: 'Untrained random weights cannot navigate at all.',
        },
      },
    },
    {
      id: 'afs-q059',
      number: 59,
      tier: 'Advanced',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Piccinini vs. Shagrir on Non-Semantic Computation',
      sourceAnchor: 'Gualtiero Piccinini (2015) vs. Oron Shagrir (2022)',
      stem: 'What is the core disagreement between Gualtiero Piccinini and Oron Shagrir concerning the individuation of physical computations?',
      options: [
        'Piccinini holds that internal functional mechanism and medium-independent vehicle manipulation suffice to fix computation non-semantically, whereas Shagrir argues external representational content is sometimes required to break ties among equivalent formal mappings',
        'Piccinini believes rocks compute WordStar, whereas Shagrir denies computers exist',
        'Shagrir claims only quantum computers use semantics while classical CPUs use biology',
        'Piccinini endorses Searle\'s Chinese Room claim that syntax never computes anything',
      ],
      correctIndex: 0,
      correctExplanation:
        'Both reject pancomputationalism, yet Piccinini defends a strictly *non-semantic* mechanistic individuation of computation while Shagrir argues cases like simultaneous/voltage-dual gates require semantic content to specify *which* function is computed.',
      teachingTakeaway:
        'Non-semantic Mechanist (Piccinini) vs. Semantic Individuationist (Shagrir)—the premier contemporary debate in philosophy of computation.',
      distractorAnalysis: {
        1: {
          trapName: 'Pancomputationalism Swap',
          whyTempting: 'Both theorists fight Putnam, so students mix them up.',
          refutation: 'Piccinini\'s entire book is dedicated to *refuting* rock pancomputationalism.',
        },
        2: {
          trapName: 'Quantum/Biology Confusion',
          whyTempting: 'Buzzword scramble.',
          refutation: 'Shagrir analyzes classical digital gates (AND/OR, tri-state gates), not quantum magic.',
        },
        3: {
          trapName: 'Searle Misattribution',
          whyTempting: 'Both discuss computation and semantics.',
          refutation: 'Piccinini strongly defends *objective physical computation* against Searle\'s 1992 observer-relativity.',
        },
      },
    },
    {
      id: 'afs-q060',
      number: 60,
      tier: 'Basic',
      subfield: 'symbol-grounding-physical-computation',
      topic: 'Unified Suite Synthesis: Room vs. Dictionary vs. Octopus',
      sourceAnchor: 'Searle (1980); Harnad (1990); Bender & Koller (2020)',
      stem: 'Which single conceptual thread unites Searle\'s Chinese Room (1980), Harnad\'s Chinese-Chinese Dictionary (1990), and Bender & Koller\'s Octopus Test (2020)?',
      options: [
        'Each isolates purely internal manipulation of formal/statistical linguistic patterns from grounded understanding, arguing that surface syntactic competence alone leaves semantic comprehension unachieved',
        'Each argues that deep sea animals possess higher mathematical intelligence than humans',
        'Each concludes that human brains must violate the laws of conservation of energy',
        'Each defends the view that passing a 5-minute text chat proves genuine consciousness',
      ],
      correctIndex: 0,
      correctExplanation:
        'Across 40 years—GOFAI scripts (Searle), formal dictionary tokens (Harnad), and statistical text distributions (Bender & Koller)—all three thought experiments isolate ungrounded form/syntax from real-world reference and understanding.',
      teachingTakeaway:
        'Room (1980) → Dictionary (1990) → Octopus (2020): three avatars of the syntax–semantics grounding problem across three eras of AI.',
      distractorAnalysis: {
        1: {
          trapName: 'Literal Animal Distractor',
          whyTempting: 'Focuses on the octopus prop.',
          refutation: 'The octopus is a stand-in for an ungrounded statistical LLM, not a zoology claim.',
        },
        2: {
          trapName: 'Vitalism Nonsense',
          whyTempting: 'False physics.',
          refutation: 'None of the three invoke anti-physicalist energy violations.',
        },
        3: {
          trapName: 'Turing Endorsement Inversion',
          whyTempting: 'Reverses all three papers.',
          refutation: 'All three argue *against* equating surface conversational fluency with genuine understanding.',
        },
      },
    },
  ],
};

export default aiFoundationsSemantics;
