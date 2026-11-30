import type { PhilosophySuite } from '../../types/philosophy.ts';

const suite: PhilosophySuite = {
  id: 'cogsci-architecture-concepts',
  code: '06',
  title: 'Modularity, Concepts & Metacognition',
  subtitle: 'Encapsulation, Nativism, Cognitive Penetrability & Animal Rationality',
  group: 'Philosophy of Cognitive Science',
  guideWords: 'MODULARITY — PENETRABILITY',
  summary:
    'This suite investigates the structural architecture of intelligent minds—human, non-human animal, and artificial. Beginning with Jerry Fodor’s classic modularity thesis (nine properties, informational encapsulation, central isotropy/Quineanism, and Fodor’s First Law), we evaluate Evolutionary Massive Modularity (Cosmides–Tooby, Sperber, Carruthers’s frugal modules) and the Nativism vs. Neo-Empiricism clash (Spelke’s Core Knowledge, Baillargeon vs. Piaget, Carey’s Quinian Bootstrapping, and Prinz’s Proxytypes). We then trace the fifty-year crisis in Theories of Concepts (Classical definitions, Roschian Prototypes, Exemplars, Theory-Theory, Fodor’s Pet Fish compositionality critique and Informational Atomism, and Machery’s Concept Eliminativism) alongside Philosophy of Perception (Macpherson’s cognitive penetrability criteria, Siegel’s Epistemic Downgrade, and Firestone & Scholl’s six-pitfall and El Greco audit). Finally, we examine Bounded and Ecological Rationality (Simon, Kahneman–Tversky, Stanovich, Gigerenzer), Non-Conceptual Content (Evans, Peacocke, McDowell vs. Kelly, Heck/Speaks, Bermúdez), and Comparative Animal Minds (Morgan’s Canon vs. Sober’s Cladistic Parsimony, Andrews’s Folk Animal Psychology, and Carruthers vs. Proust on Animal Metacognition).',
  primarySources: [
    'Jerry A. Fodor, The Modularity of Mind (MIT Press, 1983)',
    'Jerry A. Fodor, Concepts: Where Cognitive Science Went Wrong (Oxford UP, 1998)',
    'Jerry A. Fodor & Ernest Lepore, "The Red Herring and the Pet Fish" (Cognition, 1996)',
    'Leda Cosmides & John Tooby, "Cognitive Adaptations for Social Exchange" in The Adapted Mind (1992)',
    'Elizabeth S. Spelke & Katherine D. Kinzler, "Core Knowledge" (Developmental Science, 2007)',
    'Renée Baillargeon, Elizabeth S. Spelke & Stanley Wasserman, "Object Permanence in Five-Month-Old Infants" (Cognition, 1985)',
    'Eleanor Rosch, "Cognitive Representations of Semantic Categories" (Journal of Experimental Psychology, 1975)',
    'Douglas L. Medin & Marguerite M. Schaffer, "Context Theory of Classification Learning" (Psychological Review, 1978)',
    'Alison Gopnik & Andrew N. Meltzoff, Words, Thoughts, and Theories (MIT Press, 1997)',
    'Susanna Siegel, "Cognitive Penetrability and Perceptual Justification" (Noûs, 2012) & The Contents of Visual Experience (2010)',
    'Herbert A. Simon, "A Behavioral Model of Rational Choice" (Quarterly Journal of Economics, 1955)',
    'Amos Tversky & Daniel Kahneman, "Judgment under Uncertainty: Heuristics and Biases" (Science, 1974)',
    'Gareth Evans, The Varieties of Reference (Oxford UP, 1982) & Christopher Peacocke, A Study of Concepts (1992)',
    'John McDowell, Mind and World (Harvard UP, 1994) & Sean D. Kelly, "Demonstrative Concepts and Experience" (2001)',
    'C. Lloyd Morgan, An Introduction to Comparative Psychology (1894) & Elliott Sober, "Morgan’s Canon and Cladistic Parsimony" (2005)',
  ],
  etymologyLexicon: [
    {
      term: 'Module (Fodorian Input System)',
      transliteration: 'Latin: modulus (small measure)',
      tradition: 'Classical Cognitive Architecture',
      meaning:
        'A domain-specific, mandatory, fast, informationally encapsulated psychological subsystem with shallow outputs, fixed neural architecture, and characteristic ontogenetic/breakdown profiles bridging sensory transducers and central cognition.',
      source: 'Jerry Fodor, The Modularity of Mind (1983)',
      contrastTerm: 'Isotropic Central System',
      teachingCue: 'Think of a locked mailroom scanner: fast, automatic, and deaf to memos from upstairs.',
    },
    {
      term: 'Informational Encapsulation',
      tradition: 'Fodorian Philosophy of Mind',
      meaning:
        'The hallmark property of a cognitive module whereby its internal computation cannot access or draw upon beliefs, expectations, or knowledge stored outside the module (e.g., in central memory).',
      source: 'Jerry Fodor (1983), pp. 64–86',
      contrastTerm: 'Cognitive Penetrability',
      teachingCue: 'Knowing the Müller-Lyer lines are equal never cures the visual illusion—the eye-computer refuses to read your belief.',
    },
    {
      term: 'Core Knowledge',
      tradition: 'Developmental Cognitive Science',
      meaning:
        'A small set of evolutionarily ancient, innate, domain-specific, encapsulated representational systems (objects, agents, number, geometry, social partners) present in early infancy and shared across vertebrates.',
      source: 'Elizabeth Spelke & Katherine Kinzler (2007); Spelke (2022)',
      contrastTerm: 'Sensorimotor Constructivism / Radical Nativism',
      teachingCue: 'Starter kernels, NOT innate dictionary words like CARBURETOR.',
    },
    {
      term: 'Prototype',
      transliteration: 'Greek: prototypon (first/original impression)',
      tradition: 'Cognitive Psychology of Categorization',
      meaning:
        'A statistical summary representation encoding weighted typical features (or central tendency) of a category, producing graded membership and faster verification for typical members (*robin* > *ostrich*).',
      source: 'Eleanor Rosch (1973, 1975)',
      contrastTerm: 'Classical Necessary-and-Sufficient Definition',
      teachingCue: 'One summary composite photo of a category, contrasting with Exemplar Theory’s stack of individual Polaroids.',
    },
    {
      term: 'Cognitive Penetrability (CP)',
      tradition: 'Philosophy of Perception',
      meaning:
        'The thesis that higher-level cognitive states (beliefs, desires, expectations, emotions) can synchronically, non-inferentially, and semantically alter the phenomenal character or representational content of perceptual experience, holding fixed external stimuli and attention.',
      source: 'Zenon Pylyshyn (1999); Fiona Macpherson (2012)',
      contrastTerm: 'Perceptual Encapsulation / Diachronic Learning',
      teachingCue: 'Moving your eyes or training for years isn’t CP—beliefs must bend *online* perception with eyes and attention locked.',
    },
    {
      term: 'Bounded Rationality',
      tradition: 'Decision Theory & Cognitive Science',
      meaning:
        'Herbert Simon’s framework modeling real-world reasoning under strict limits of time, working memory, and computation—operating like a two-blade scissors combining cognitive limits and environmental structure.',
      source: 'Herbert A. Simon (1955, 1990)',
      contrastTerm: 'Unbounded Bayesian / Expected-Utility Optimization',
      teachingCue: 'Real agents satisfice rather than computing infinite decision trees.',
    },
    {
      term: 'Non-Conceptual Content',
      tradition: 'Analytic Philosophy of Perception & Mind',
      meaning:
        'Representational content possessed by a perceptual or sub-personal state whose accuracy conditions do not require the subject to possess the concepts used by theorists to specify those conditions (or whose structure is analog/spatial rather than propositional).',
      source: 'Gareth Evans (1982); Christopher Peacocke (1992); Richard Heck (2000)',
      contrastTerm: 'Conceptualism (McDowell)',
      teachingCue: 'Seeing red-41 vs. red-42 without owning vocabulary concepts for every micro-shade.',
    },
    {
      term: 'Anthropodenial',
      tradition: 'Comparative Psychology & Primatology',
      meaning:
        'Frans de Waal’s term for the a priori refusal to recognize shared psychological, emotional, or cognitive traits between humans and closely related non-human animals out of fear of anthropomorphism.',
      source: 'Frans de Waal, "Anthropomorphism and Anthropodenial" (1999)',
      contrastTerm: 'Naive Anthropomorphism',
      teachingCue: 'Over-correcting against sentimental pet stories by blinding ourselves to evolutionary continuity.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Core Architectural Partitions & Foundational Paradigms',
      competency:
        'Distinguish Fodorian input modules from central systems, Classical Definitions from Prototypes, Satisficing/System 1–2 from optimization, and state Morgan’s Canon and Spelke’s Core Knowledge.',
      diagnosticCheck:
        'Can explain in plain language why knowing an optical illusion is a trick does not turn it off, and why Baillargeon’s infants pass looking-time physics before manual reaching.',
    },
    {
      tier: 'Intermediate',
      focus: 'Encapsulation, Concept Rivals, CP Criteria & Ecological Heuristics',
      competency:
        'Contrast domain specificity with encapsulation, Exemplars with Theory-Theory, Macpherson’s synchronic CP with attention/perceptual learning, Gigerenzer’s heuristics with Kahneman’s biases, and Andrews’s Folk Animal Psychology with behavior-reading.',
      diagnosticCheck:
        'Can diagnose why Keil’s painted raccoon stays a raccoon, why shifting gaze isn’t cognitive penetration, and why natural frequencies rescue base-rate accuracy.',
    },
    {
      tier: 'Advanced',
      focus: 'Formal Objections, Epistemic Stakes & Non-Linguistic Inference',
      competency:
        'Reconstruct Fodor’s Isotropy/Quineanism & First Law, Carey’s Quinian Bootstrapping, Pet Fish compositionality, Machery’s Heterogeneity Eliminativism, Siegel’s Epistemic Downgrade, Firestone & Scholl’s 6 pitfalls, Stanovich’s Tripartite Mind, and Bermúdez’s Proto-Logic vs. Intentional Ascent.',
      diagnosticCheck:
        'Can pinpoint why the El Greco Fallacy invalidates visual-matching slant effects and how Quinian placeholder bootstrapping breaks Fodor’s concept-learning paradox.',
    },
    {
      tier: 'Expert',
      focus: 'Cutting-Edge Architectural Deadlocks & 2023–2026 AI/Cognitive Frontiers',
      competency:
        'Evaluate Fodor’s 2000 input-routing dilemma vs. Carruthers’s frugal inner-speech modules, Fodor’s 1998 Doorknob locking problem, Macpherson’s two-step imagery CP, Kelly vs. McDowell on demonstrative concepts, Heck/Speaks’s State vs. Content NCC, and Carruthers’s Opacity/Type-1 skepticism vs. Proust’s procedural metacognition—connecting all to MoE routing, VLMs, and LLM reasoning/ToM benchmarks.',
      diagnosticCheck:
        'Can arbitrate whether an LLM’s verbalized uncertainty or Sally-Anne score reflects genuine metacognition/ToM or Carruthersian confabulation and Povinelli-style pattern reading.',
    },
  ],
  coreConcepts: [
    // 3 base concepts for Subfield 1
    {
      id: 'fodorian-modularity',
      name: 'Fodorian Modularity (1983 Nine-Property Syndrome)',
      tier: 'Basic',
      subfield: 'modularity-nativism',
      plainEnglishIntro:
        'Start Here: Does your brain work like one giant general-purpose soup, or does it have fast, specialized, automatic "gadgets" for sight, hearing, and grammar? Jerry Fodor argued that your sensory input systems are specialized gadgets—*modules*—while your higher reasoning is a wide-open central workspace.',
      definition:
        'Jerry Fodor’s tripartite cognitive architecture (*The Modularity of Mind*, 1983) dividing the mind into *sensory transducers*, *input systems (modules)*, and *central systems*. Input modules tend to exhibit nine correlated properties: domain specificity, mandatory operation, limited central access to intermediate steps, speed, informational encapsulation, shallow outputs, fixed neural architecture, characteristic breakdown patterns, and characteristic ontogeny.',
      intuitiveAnalogy:
        'A subway turnstile vs. an open town-hall debate: the turnstile automatically scans tickets in milliseconds without caring about politics (input module); the town hall weighs anything anyone brings up (central system).',
      mechanism:
        'Transducers convert physical energy (photons, air pressure) into neural signals preserving stimulus geometry. Modules transform those raw codes into *shallow perceptual representations* (basic-level object layouts, parsed sentences) rapidly and mandatorily, then hand the result upward to slow, non-modular central systems for belief fixation.',
      nuanceAndEdgeCases:
        'Fodor explicitly insists modularity is a *matter of degree* ("to some interesting extent") across the 9 properties—NOT an all-or-nothing checklist! Crucially, Fodor thinks *central belief fixation* is **non-modular**—the exact opposite of later Evolutionary Massive Modularity theorists.',
      argueAndTeachPlaybook:
        'Always clarify Fodor’s three-layer map (*Transducers → Modules → Central Systems*) and stress that Fodor is a *modest/peripheral* modularist who is *anti-modular* about higher reasoning!',
      researchFrontierGap:
        'Contemporary 2023–2026 foundation-model neuroscience asks whether multimodal encoders naturally self-organize into Fodorian encapsulated perceptual front-ends or whether end-to-end gradient training erases strict encapsulation boundaries.',
      linkedConceptIds: ['informational-encapsulation', 'isotropy-quineanism-frame', 'massive-modularity'],
      linkedSuiteIds: ['cogsci-computation-dynamics', 'neuro-reduction-mechanisms'],
      primarySource: 'Jerry A. Fodor, The Modularity of Mind (MIT Press, 1983), Parts I–III',
      recallAnchor: 'Transducers → 9-property Modules (fast, dumb, walled) → Open Central Systems.',
    },
    {
      id: 'informational-encapsulation',
      name: 'Informational Encapsulation vs. Penetrability',
      tier: 'Intermediate',
      subfield: 'modularity-nativism',
      plainEnglishIntro:
        'Start Here: Measure the two horizontal lines of the Müller-Lyer arrow illusion with a steel ruler so you know 100% they’re identical. Now look again—one STILL looks longer! Why doesn’t your knowledge fix what your eyes see? Because your visual module is *walled off* from your beliefs.',
      definition:
        'The core defining criterion of Fodorian modularity (1983): a cognitive mechanism is *informationally encapsulated* iff, during its internal computation, it cannot access information stored outside its own proprietary database (such as conscious beliefs, expectations, or desires in central memory).',
      intuitiveAnalogy:
        'A submarine crew locked underwater without radio contact to headquarters: no matter what the admirals upstairs believe, the crew steers solely by local sonar readings.',
      mechanism:
        'Even when central cognition explicitly holds the belief "these two lines are physically identical," there are no top-down informational channels allowing that propositional belief to alter the early depth/edge-scaling computations inside the visual module. Consequently, modules deliver fast, bias-free, *stubbornly persistent* perceptual representations even when beliefs contradict them—a crucial survival advantage when a camouflaged predator moves.',
      nuanceAndEdgeCases:
        'Do NOT confuse *informational encapsulation* (can’t read outside beliefs while running) with *domain specificity* (only processes a narrow input class) or *limited central access* (central consciousness can’t peek inside the module’s intermediate edge-detection steps—encapsulation is "top-down blocked," limited access is "bottom-up intermediate steps hidden"!).',
      argueAndTeachPlaybook:
        'Draw two one-way doors: *No beliefs getting IN* = Informational Encapsulation; *No intermediate drafts leaking OUT* = Limited Central Access. Students mix these up constantly!',
      researchFrontierGap:
        'Under intense debate between 2020–2026 Predictive Processing theorists (who claim descending predictions continuously revise early sensory cortex) and Firestone–Scholl/Fodorian defenders arguing descending signals reflect attention or intra-visual expectations rather than cognitive belief penetration.',
      linkedConceptIds: ['fodorian-modularity', 'cognitive-penetrability-macpherson', 'firestone-scholl-six-pitfalls'],
      linkedSuiteIds: ['cogsci-4e-predictive', 'mind-consciousness-qualia-self'],
      primarySource: 'Jerry A. Fodor, The Modularity of Mind (1983), pp. 64–86',
      recallAnchor: 'Top-down beliefs blocked = Encapsulation (Müller-Lyer persists); Intermediate steps hidden = Limited Access.',
    },
    {
      id: 'massive-modularity',
      name: 'Evolutionary Massive Modularity',
      tier: 'Intermediate',
      subfield: 'modularity-nativism',
      plainEnglishIntro:
        'Start Here: Fodor thought only eyes and ears were modular, while the thinking brain was one big generalist. Evolutionary psychologists Cosmides and Tooby flipped that upside down: what if the *entire* mind—social exchange, mate choice, fear, theory of mind—is a Swiss Army knife of hundreds of evolved modules?',
      definition:
        'The architectural thesis (Cosmides & Tooby 1992; Pinker 1997; Sperber 1994; Carruthers 2006) that human cognition as a whole—including high-level reasoning and social judgment—consists predominantly or entirely of domain-specific, evolutionarily adapted modules selected to solve recurrent ancestral adaptive problems, rather than a domain-general reasoning engine.',
      intuitiveAnalogy:
        'A Swiss Army knife packed with specialized tools (corkscrew, scissors, blade, tweezers) outperforms a single flat piece of metal because every blade is tailored to a specific recurring job.',
      mechanism:
        'Evolutionary psychologists argue natural selection cannot engineer an "all-purpose problem solver" due to combinatorial explosion (Fodor’s own Frame Problem!) and conflicting fitness criteria across domains (what optimizes predator evasion fails at kin altruism or mate selection). Using the *Wason Selection Task*, Cosmides & Tooby showed subjects perform poorly (~25%) on abstract conditional logic ("If P then Q") yet excel (~75%) on isomorphic *social-contract cheater-detection* scenarios ("If you take the benefit, you must pay the cost")—arguing for an evolved cheater-detection module.',
      nuanceAndEdgeCases:
        'Crucial divergence! Strict Fodorian encapsulation fails for central evolutionary modules—so Massive Modularists like Sperber, Barrett, and Carruthers drop Fodor’s strict input-encapsulation and redefine modules around *functional specialization* and *frugal task-bounded computation*. Meanwhile, critics (Fodor 2000; Buller 2005) challenge both the Wason evidence (attributing gains to deontic pragmatics/relevance) and the *input-routing problem*.',
      argueAndTeachPlaybook:
        'Contrast *Peripheral Modularity* (Fodor 1983: ~6–10 input modules + general central mind) vs. *Massive Modularity* (Cosmides–Tooby/Carruthers: hundreds of central adaptations, minimal/no domain-general optimizer).',
      researchFrontierGap:
        'Parallels 2023–2026 modular AI debates: whether scaling monolithic general-purpose dense transformers defeats specialized architectures, or whether sparse Mixture-of-Experts (MoE) and tool-calling multi-agent scaffolds rediscover massive modularity in silicon.',
      linkedConceptIds: ['fodorian-modularity', 'fodor-input-routing-problem', 'carruthers-frugal-modules', 'sperber-proper-actual-domains'],
      linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-agency-agi-limits'],
      primarySource: 'Leda Cosmides & John Tooby, "Cognitive Adaptations for Social Exchange" in Barkow, Cosmides & Tooby (eds.), The Adapted Mind (1992)',
      recallAnchor: 'Swiss Army knife mind: Wason Cheater Detection beats abstract logic → entire mind is evolved modules.',
    },
    // 3 base concepts for Subfield 2
    {
      id: 'classical-vs-prototype-concepts',
      name: 'Classical Definitional Theory vs. Roschian Prototypes',
      tier: 'Basic',
      subfield: 'concepts-cognitive-penetrability',
      plainEnglishIntro:
        'Start Here: What makes something a *bird* or a *game*? Old-school philosophy said every concept is a strict dictionary checklist (necessary and sufficient conditions). Then Eleanor Rosch noticed people instantly agree a *robin* is a "better" bird than a *penguin*—showing everyday concepts act like graded averages (*prototypes*), not crisp binary checkboxes!',
      definition:
        'The foundational debate contrasting the *Classical Theory* (concepts encode sets of individually necessary and jointly sufficient defining features, yielding sharp all-or-none boundaries) with Eleanor Rosch’s *Prototype Theory* (1973, 1975, 1978: natural categories exhibit *family resemblance*, *graded typicality*, fuzzy boundaries, and *basic-level* taxonomic superiority organized around statistical summary prototypes).',
      intuitiveAnalogy:
        'The Classical Theory treats concepts like an airport security checklist (every box checked = pass; one missed = fail); Prototype Theory treats concepts like a composite "typical suspect" sketch where closer matches verify faster.',
      mechanism:
        'Rosch demonstrated empirically that (1) subjects verify typical members (*robin is a bird*) significantly faster than atypical ones (*ostrich/penguin is a bird*), (2) typical items prime faster and anchor inductive generalizations ("robins have disease X → all birds have it" beats "ducks → all birds"), and (3) *basic-level categories* (*chair, dog*) maximize cue validity and within-group perceptual similarity compared to superordinate (*furniture*) or subordinate (*rocking chair*) levels.',
      nuanceAndEdgeCases:
        'Fatal trap exposed by Armstrong, Gleitman & Gleitman (1983): subjects ALSO rate *3* a more typical odd number than *447*, and *mother* a more typical female than *waitress*, even though *ODD NUMBER* has an exact classical mathematical definition! Thus typicality effects prove people maintain heuristic *identification prototypes*, NOT that concepts lack classical or atomistic cores.',
      argueAndTeachPlaybook:
        'Walk through the three strikes against Classical Definitions: (1) Wittgenstein’s *game* counterexample (no common essence); (2) failure of analytic definitions in empirical linguistics/philosophy (try defining *sandwich* or *chair* cleanly!); (3) Rosch’s typicality & unclear boundaries—then introduce Armstrong–Gleitman to block overreaching!',
      researchFrontierGap:
        'Directly informs 2023–2026 vector-space semantics and CLIP/VLM classification: dense embedding centroids naturally capture Roschian typicality gradients yet struggle with classical crisp logical negation and boundary-sharp legal/mathematical definitions.',
      linkedConceptIds: ['exemplar-theory', 'theory-theory-concepts', 'pet-fish-compositionality', 'machery-concept-eliminativism'],
      linkedSuiteIds: ['mind-intentionality-representation', 'ai-foundations-semantics'],
      primarySource: 'Eleanor Rosch, "Cognitive Representations of Semantic Categories" (Journal of Experimental Psychology: General, 1975)',
      recallAnchor: 'Checklist (Classical) vs. Graded Composite (Prototype) — but remember typicality even hits *odd numbers*!',
    },
    {
      id: 'cognitive-penetrability-macpherson',
      name: 'Cognitive Penetrability (Macpherson’s Synchronic Criterion)',
      tier: 'Intermediate',
      subfield: 'concepts-cognitive-penetrability',
      plainEnglishIntro:
        'Start Here: "Seeing is believing"—but can *believing* literally change *seeing*? Not by moving your eyes to look somewhere else, and not by years of training. *Cognitive penetrability* asks whether what you currently believe, fear, or want can reach inside perception right now and change how the world looks to you.',
      definition:
        'Fiona Macpherson’s rigorous criterion (2012, 2017): perceptual experience is *cognitively penetrable* iff it is possible for two subjects (or one subject at two times) to have perceptual experiences with different phenomenal character/content *solely because* of differences in their cognitive states (beliefs, desires, concepts, emotions), while holding fixed (1) external stimulus, (2) sensory organ state, and (3) spatial and featural attention—via a *synchronic, non-inferential, semantically intelligible* causal link.',
      intuitiveAnalogy:
        'Turning your head to read a warning sign is *not* cognitive penetration (you changed the light hitting your eyes). Cognitive penetration is your belief reaching *through the glass* of your visual system and tinting the exact same incoming image.',
      mechanism:
        'Why do all those conditions matter? Holding fixed the *external stimulus* and *sensory receptors* rules out behaviorally changing your input (squinting, turning your head). Holding fixed *spatial/featural attention* rules out merely highlighting one part of a Necker cube or searching for Waldo (*input selection*). Requiring *synchronicity* separates online CP from long-term *perceptual learning*; and *semantic intelligibility* excludes brute non-rational headaches or migraines caused by stress.',
      nuanceAndEdgeCases:
        'Note Macpherson’s subtle distinction between *direct CP* (cognitive content directly alters visual computation) and *indirect two-step CP* (belief triggers mental imagery which then fuses with online vision, e.g. Delk & Fillenbaum’s red heart). Also distinguish *cognitive penetration* from *post-perceptual judgment* ("it looks gray, I just *guess* it’s red because it’s a heart").',
      argueAndTeachPlaybook:
        'Give students the **4 Exclusion Gates** of Macpherson’s test: (1) Same stimulus/eyes? (2) Same spatial/feature attention? (3) Synchronic (not slow practice)? (4) Perceptual experience altered (not post-perceptual guessing)?',
      researchFrontierGap:
        'Crucial benchmark for 2024–2026 Vision-Language Models (VLMs) and predictive coding: when text-prompt cross-attention alters early visual-encoder representations on an identical image, does it satisfy Macpherson’s synchronic, non-attentional criterion?',
      linkedConceptIds: ['informational-encapsulation', 'firestone-scholl-six-pitfalls', 'siegel-epistemic-downgrade', 'two-step-imagery-penetration', 'perceptual-learning-vs-cp'],
      linkedSuiteIds: ['cogsci-4e-predictive', 'neuro-consciousness-agency'],
      primarySource: 'Fiona Macpherson, "Cognitive Penetration of Colour Experience" (Philosophy and Phenomenological Research, 2012)',
      recallAnchor: 'Fixed light + fixed eyes + fixed attention + synchronic intelligible shift in perception = Cognitive Penetrability.',
    },
    {
      id: 'firestone-scholl-six-pitfalls',
      name: 'Firestone & Scholl’s Six Pitfalls & El Greco Fallacy',
      tier: 'Advanced',
      subfield: 'concepts-cognitive-penetrability',
      plainEnglishIntro:
        'Start Here: Hundreds of psychology papers claim wearing a heavy backpack makes hills look steeper, thinking of soap makes rooms look brighter, or racial stereotypes make faces look darker. Chaz Firestone and Brian Scholl dropped a methodological bombshell in 2016: *none of it changes vision*—every study tripped over six sneaky experimental traps!',
      definition:
        'Chaz Firestone and Brian J. Scholl’s landmark methodological critique (*Behavioral and Brain Sciences*, 2016) concluding that *cognition does not affect perception* because purported empirical demonstrations of top-down cognitive penetration systematically fall prey to one or more of **six pitfalls**: (1) overly confirmatory research strategy, (2) conflating perception with post-perceptual judgment, (3) demand and response bias, (4) uncontrolled low-level stimulus differences, (5) peripheral attention shifts, and (6) memory and recognition artifacts—highlighted by the *El Greco fallacy*.',
      intuitiveAnalogy:
        'A magician claims mind-reading bends spoons—until an investigator notices swapped spoons (low-level differences), audience pressure (demand bias), and guessing after the trick (judgment vs. perception).',
      mechanism:
        'Consider the **El Greco Fallacy** (Firestone & Scholl 2014): Bhalla & Proffitt (1999) claimed wearing a heavy backpack makes a hill *visually look steeper* even when measured via adjusting a visual tilting board. Firestone & Scholl realized: *if* heaviness truly warped visual slant perception globally, it would warp *both* the hill *and* the visual matching board identically—so the participant should align the board at the *exact true angle* (canceling out)! The fact that participants tilted the board steeper proves the effect occurred in *post-perceptual judgment/action*, NOT in visual perception!',
      nuanceAndEdgeCases:
        'Careful! Critics (Lupyan 2017; Clark 2016; Macpherson 2017) push back on two fronts: (1) *Object-specific* top-down priors (e.g., yellow memory color for a *banana*, NOT for an adjacent matching gray patch!) escape the El Greco cancellation objection because they don’t warp the entire visual field uniformly; (2) Treating *feature-based attention* (Pitfall 5) as "non-cognitive" is contested by predictive-coding theorists who view attention as precision-weighting driven by top-down expectations.',
      argueAndTeachPlaybook:
        'Drill all **six pitfalls** plus the **El Greco invariance check**! When reviewing *any* new top-down claim in class (even in VLM/AI papers), make students run Pitfalls 1–6 as a checklist.',
      researchFrontierGap:
        'Currently serves as the gold-standard audit for 2023–2026 predictive-coding fMRI studies (e.g., feedback to V1 during occlusion) and VLM multimodal probing, distinguishing genuine early sensory modulation from late decision-head bias.',
      linkedConceptIds: ['cognitive-penetrability-macpherson', 'informational-encapsulation', 'siegel-epistemic-downgrade'],
      linkedSuiteIds: ['cogsci-4e-predictive', 'neuro-reduction-mechanisms'],
      primarySource: 'Chaz Firestone & Brian J. Scholl, "Cognition Does Not Affect Perception: Evaluating the Evidence for ‘Top-Down’ Effects" (BBS, 2016)',
      recallAnchor: '6 Pitfalls (Confirmatory, Judgment, Demand, Low-level, Attention, Memory) + El Greco double-warp cancellation!',
    },
    // 3 base concepts for Subfield 3
    {
      id: 'bounded-rationality-satisficing',
      name: 'Herbert Simon’s Bounded Rationality & Satisficing',
      tier: 'Basic',
      subfield: 'metacognition-rationality-animal',
      plainEnglishIntro:
        'Start Here: Economics textbooks used to imagine "Homo economicus"—a mythical supercomputer who calculates every possible future outcome before buying groceries. Herbert Simon pointed out real humans have finite time, memory, and compute, so we *satisfice*: search until we find an option that is *good enough*, then stop.',
      definition:
        'Herbert A. Simon’s theory of real-world decision-making (1955, 1956, 1990): because cognitive agents operate under strict bounds of information, time, and computational power, rationality cannot mean unbounded global optimization; instead, agents *satisfice* (search sequentially until meeting a dynamic *aspiration threshold*) using cognitive architectures shaped like a "two-blade scissors"—one blade cognitive limits, the other environmental structure.',
      intuitiveAnalogy:
        'Searching a haystack for a needle sharp enough to sew with (*satisficing*) instead of turning over every single straw in the field to prove you found the single mathematically sharpest needle (*maximizing*).',
      mechanism:
        'Satisficing replaces exhaustive optimization over all alternatives with a sequential stopping rule: evaluate options one by one against an aspiration level *A*; accept the first option ≥ *A*. If no acceptable options appear after prolonged search, *A* adjusts downward; if options exceed expectations effortlessly, *A* rises. Because environmental cues and cognitive constraints co-determine success (*Simon’s Scissors*), cutting either blade destroys explanation of adaptive behavior.',
      nuanceAndEdgeCases:
        'Important clarification: *Satisficing is NOT mere laziness or "settled mediocrity"*, nor is it "constrained optimization" (computing optimal search-stopping costs globally, which ironically reintroduces an infinite regress of meta-optimization!). Simon insisted bounded rationality uses genuinely *non-optimizing* stopping heuristics.',
      argueAndTeachPlaybook:
        'Show how Simon is the common ancestor of *both* Kahneman–Tversky (who stressed the cognitive-limit blade producing systematic biases) and Gerd Gigerenzer (who stressed the environmental-structure blade making simple heuristics ecologically smart!).',
      researchFrontierGap:
        'Foundational to 2023–2026 *compute-bounded AI agency* and *bounded-rationality alignment*: inferring human values from suboptimal human choices (inverse reinforcement learning under bounded compute) and designing test-time compute budgets.',
      linkedConceptIds: ['heuristics-biases-dual-process', 'ecological-rationality-gigerenzer', 'stanovich-tripartite-mindware'],
      linkedSuiteIds: ['ai-agency-agi-limits', 'ai-ethics-alignment-control'],
      primarySource: 'Herbert A. Simon, "A Behavioral Model of Rational Choice" (Quarterly Journal of Economics, 1955) & "Invariants of Human Behavior" (1990)',
      recallAnchor: 'Two-blade scissors (mind limits + environment) + Satisficing = stop at "good enough" aspiration threshold.',
    },
    {
      id: 'non-conceptual-content',
      name: 'Non-Conceptual Content (Evans & Peacocke’s Scenario Content)',
      tier: 'Intermediate',
      subfield: 'metacognition-rationality-animal',
      plainEnglishIntro:
        'Start Here: Before you learn geometry words like "dodecahedron" or paint names like "crimson-42," you can still *see* subtle colors and 3D room shapes accurately—and so can a baby or a dog! Philosophers call this rich, pre-word perceptual mapping *non-conceptual content*.',
      definition:
        'The thesis (Gareth Evans 1982; Christopher Peacocke 1992; José Luis Bermúdez 2003) that perceptual experiences possess representational accuracy conditions *without* requiring the perceiver to possess the concepts that articulate those conditions—exemplified by Peacocke’s *Scenario Content* (positioned ways of filling space around an egocentric origin/axes) and contrasted with *conceptual states* governed by Evans’s *Generality Constraint*.',
      intuitiveAnalogy:
        'A high-resolution aerial photograph vs. a written police report: the photo accurately represents every crack in the pavement and curve of the coastline without needing vocabulary words for "basalt" or "arc length."',
      mechanism:
        'Evans (1982) defined conceptual thought via the *Generality Constraint*: grasping concept *a* and predicate *F* requires being able to recombine them across arbitrary thoughts (*Fa, Ga, Fb*). Perceptual states lack this discrete, recombinable predication; they carry unit-free, fine-grained, continuous *informational* content. Peacocke (1992) formalizes this via *Scenario Content* (assigning surface, color, and texture values to coordinates relative to bodily origin/axes) and *Protopropositional Content* (directly perceived geometric symmetries like diamond vs. square before conceptual labeling).',
      nuanceAndEdgeCases:
        'Do NOT assume "non-conceptual" means "non-representational" or "pure qualia"! Non-conceptual content STILL has *accuracy/correctness conditions* (a dog’s visual map can misrepresent a stick as bent in water)—it is genuinely intentional/semantic, just not structured out of concepts!',
      argueAndTeachPlaybook:
        'Check off the 4 classic arguments for NCC: (1) *Fineness of Grain* (more shades than concepts), (2) *Infant & Animal Perception* (sharing visual precision without concepts), (3) *Concept Acquisition* (need non-conceptual input to learn observational concepts non-circularly), and (4) *Belief-Independent Illusions* (seeing Müller-Lyer unequally while judging equal).',
      researchFrontierGap:
        'Cameron Buckner (*From Deep Learning to Rational Machines*, 2024) links deep convolutional/transformer perceptual feature spaces directly to Peacockean/Bermúdezian non-conceptual representations—arguing modern AI achieves rich analog abstraction prior to discrete linguistic tokenization.',
      linkedConceptIds: ['fineness-of-grain-mcdowell-kelly', 'state-vs-content-nonconceptualism', 'bermudez-thinking-without-words'],
      linkedSuiteIds: ['mind-intentionality-representation', 'ai-foundations-semantics'],
      primarySource: 'Gareth Evans, The Varieties of Reference (1982), Ch. 5–6; Christopher Peacocke, A Study of Concepts (MIT Press, 1992), Ch. 3',
      recallAnchor: 'Accurate without owning concepts: Evans’s Generality Constraint + Peacocke’s egocentric 3D Scenario Content.',
    },
    {
      id: 'animal-metacognition-carruthers-proust',
      name: 'Animal Metacognition: Carruthers (Type-1) vs. Proust (Procedural)',
      tier: 'Advanced',
      subfield: 'metacognition-rationality-animal',
      plainEnglishIntro:
        'Start Here: Rhesus monkeys learn to press an "I’m unsure—skip!" button on blurry hard tests to get a small guaranteed treat instead of risking nothing. Does the monkey know *its own mind* ("I don’t know")? Peter Carruthers says no—it’s just reacting to a blurry cue—while Joëlle Proust says *felt uncertainty* IS genuine non-conceptual metacognition!',
      definition:
        'The core comparative-cognition clash over uncertainty monitoring in non-human animals (Smith, Hampton): *Peter Carruthers* (2008, 2011) argues animal opt-out behavior reflects *first-order Type-1 uncertainty/risk sensitivity* (competing action strengths plus world-directed cues) rather than true *metarepresentational metacognition* (which requires Mindreading); *Joëlle Proust* (2013) counters that animals possess genuine non-conceptual *procedural metacognition* mediated by *epistemic feelings* tracking internal predictive-control feasibility.',
      intuitiveAnalogy:
        'Carruthers says the monkey is like a hiker seeing thick fog ahead and taking the safe side-trail ("foggy path = risky!"—world-directed, zero self-reflection). Proust says the monkey is like feeling a word on the *tip of your tongue*—an internal *epistemic feeling* monitoring your own memory signal without needing philosophy-class concepts of "belief."',
      mechanism:
        'Smith/Hampton tested monkeys on delayed match-to-sample and perceptual discrimination with an escape key. Carruthers (2008) showed a simple first-order Bayesian/drift-diffusion decision model—where low perceptual evidence reduces *Left* and *Right* action values below the safe *Opt-Out* reward value—replicates opt-out behavior without representing "my belief has low confidence." Proust (2013) distinguishes *metarepresentational (analytic) metacognition* (yes, requires mental concepts!) from *procedural metacognition* (predictive forward models evaluating fluency, effort, and diagnosticity via affective *epistemic feelings* that steer cognitive actions like searching memory or declining trials).',
      nuanceAndEdgeCases:
        'Critical empirical test: *Hampton’s (2001) Delayed Match-to-Sample Retrospective Decline*! When the monkey *first* decides whether to take or decline a memory test *during the delay after the sample vanished*, external stimulus ambiguity is gone—forcing any signal to come from *internal memory trace strength*. Even there, Carruthers argues tracking *fading visual imagery* is still first-order world-directed ("how blurry is the remembered object?") rather than second-order ("how weak is my mental representation?").',
      argueAndTeachPlaybook:
        'Present this as a **three-level ladder**: (1) Blind associative conditioning (pure trial-and-error); (2) *Carruthers’s Type-1 / World-Directed Risk Sensitivity*; (3) *Proust’s Non-Conceptual Procedural Epistemic Feelings*; (4) *Full Metarepresentational Metacognition* ("I believe that I am uncertain"). Both Carruthers and Proust reject Level 1, yet draw the *meta*-cognition border between Levels 2/3 and Level 4!',
      researchFrontierGap:
        'Directly guides 2024–2026 LLM calibration and abstention research: distinguishing mere token-probability entropy or surface RLHF hedging ("I am not sure") from genuine causal self-monitoring loops that trigger tool-use, verification, or principled abstention.',
      linkedConceptIds: ['mindreading-is-prior-opacity', 'andrews-folk-animal-psychology', 'morgans-canon-cladistic-parsimony', 'bermudez-thinking-without-words'],
      linkedSuiteIds: ['ai-agency-agi-limits', 'ai-ethics-responsibility-welfare', 'neuro-consciousness-agency'],
      primarySource: 'Peter Carruthers, "Meta-cognition in Animals: A Skeptical Look" (Mind & Language, 2008); Joëlle Proust, The Philosophy of Metacognition (2013)',
      recallAnchor: 'Carruthers = Type-1 world risk/blur sensitivity (Mindreading is Prior); Proust = Procedural *epistemic feelings* regulate cognitive action.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-base-fodor-architecture',
      title: 'Fodor’s Tripartite Mind: Transducers → Encapsulated Modules → Isotropic Central Systems',
      subfield: 'modularity-nativism',
      arcSummary:
        'Traces information flow in Fodor’s 1983 architecture from geometry-preserving transducers through 9-property encapsulated input modules up to uncomputable isotropic/Quinean central belief fixation.',
      synthesisTakeaway:
        'Cognitive science thrives where encapsulation holds (vision, syntax) and hits *Fodor’s First Law* where global relevance reigns.',
      linkedConceptIds: ['fodorian-modularity', 'informational-encapsulation', 'isotropy-quineanism-frame'],
      steps: [
        {
          stepNumber: 1,
          label: 'Sensory Transducers',
          thinkerOrText: 'Jerry Fodor, The Modularity of Mind (1983), Part II',
          claim: 'Convert physical energy patterns into neural signals non-inferentially and analogically without interpreting distal objects.',
          transitionWhy: 'Raw retinal luminance cannot guide action without recovering 3D objects and parsed words.',
        },
        {
          stepNumber: 2,
          label: 'Encapsulated Input Modules',
          thinkerOrText: 'Fodor (1983), Part III',
          claim: 'Fast, mandatory, domain-specific processors convert transducer codes into shallow outputs while blocking top-down central beliefs.',
          transitionWhy: 'Provides reliable, illusion-stubborn sensory facts to central reasoning—yet leaves belief evaluation unfinished.',
        },
        {
          stepNumber: 3,
          label: 'Isotropic & Quinean Central Fixation',
          thinkerOrText: 'Fodor (1983), Part IV',
          claim: 'Central reasoning integrates shallow outputs with the whole web of belief (isotropy/Quineanism), encountering the Frame Problem and Fodor’s First Law.',
          transitionWhy: 'Provokes Massive Modularists and connectionist/Bayesian modelers to try modularizing or approximating central thought.',
        },
      ],
    },
    {
      id: 'chain-base-cp-methodology',
      title: 'From New Look Top-Down Claims to Macpherson’s Criteria & Firestone–Scholl’s Audit',
      subfield: 'concepts-cognitive-penetrability',
      arcSummary:
        'Follows how bold claims that wishes, language, and fears reshape vision forced philosophers to define Cognitive Penetrability strictly and psychologists to uncover six pervasive confounds.',
      synthesisTakeaway:
        'Almost all apparent "top-down" perception effects collapse into attention, diachronic learning, or post-perceptual judgment once audited.',
      linkedConceptIds: ['cognitive-penetrability-macpherson', 'firestone-scholl-six-pitfalls', 'siegel-epistemic-downgrade'],
      steps: [
        {
          stepNumber: 1,
          label: 'New Look & Top-Down Enthusiasm',
          thinkerOrText: 'Bruner & Goodman (1947); Bhalla & Proffitt (1999)',
          claim: 'Needs, backpacks, emotions, and stereotypes allegedly distort perceived coin size, hill steepness, and face brightness.',
          transitionWhy: 'Philosophers noticed conceptual sloppiness conflating looking elsewhere with altering perception itself.',
        },
        {
          stepNumber: 2,
          label: 'Precision Criteria & Epistemic Stakes',
          thinkerOrText: 'Pylyshyn (1999); Macpherson (2012); Siegel (2012, 2017)',
          claim: 'Macpherson isolates synchronic, attention-fixed, intelligible effects; Siegel proves wishful penetration causes *Epistemic Downgrade*.',
          transitionWhy: 'Raises the stakes for empirical psychology: do any claimed CP experiments actually survive tight controls?',
        },
        {
          stepNumber: 3,
          label: 'Six Pitfalls & El Greco Demolition',
          thinkerOrText: 'Firestone & Scholl (2014, 2016)',
          claim: 'Demonstrates that visual-matching tools cancel out global slant claims (El Greco) and audits top-down studies across 6 systematic confounds.',
          transitionWhy: 'Shifts the 2020–2026 frontier onto object-specific predictive priors and multimodal VLM conditioning.',
        },
      ],
    },
    {
      id: 'chain-base-comparative-rationality',
      title: 'From Satisficing Humans to Non-Conceptual Animals & Procedural Metacognition',
      subfield: 'metacognition-rationality-animal',
      arcSummary:
        'Connects bounded, non-optimizing rationality in humans to non-conceptual perception, non-linguistic proto-logic, and procedural metacognition in non-human animals.',
      synthesisTakeaway:
        'Rational self-regulation does not require unbounded probability calculus or English sentences—it runs across layered non-conceptual and procedural mechanisms.',
      linkedConceptIds: ['bounded-rationality-satisficing', 'non-conceptual-content', 'animal-metacognition-carruthers-proust'],
      steps: [
        {
          stepNumber: 1,
          label: 'Bounded & Ecological Heuristics',
          thinkerOrText: 'Simon (1955) → Gigerenzer (1999)',
          claim: 'Intelligence thrives via satisficing and fast-and-frugal heuristics matched to environmental structure rather than infinite Bayesian calculation.',
          transitionWhy: 'Opens the door to recognizing genuine rationality in creatures lacking explicit mathematical or linguistic symbols.',
        },
        {
          stepNumber: 2,
          label: 'Non-Conceptual Perception & Proto-Logic',
          thinkerOrText: 'Evans (1982); Peacocke (1992); Bermúdez (2003)',
          claim: 'Fine-grained scenario content and practical proto-logic enable animals to track objects, contraries, and causal affordances without words.',
          transitionWhy: 'Raises the highest comparative bar: can non-linguistic minds monitor their own uncertainty?',
        },
        {
          stepNumber: 3,
          label: 'Type-1 Sensitivity vs. Procedural Metacognition',
          thinkerOrText: 'Carruthers (2008) vs. Proust (2013)',
          claim: 'Debates whether opt-out monkeys merely respond to world-directed signal conflict (Carruthers) or regulate cognitive action via non-conceptual epistemic feelings (Proust).',
          transitionWhy: 'Provides the exact framework for testing uncertainty and self-monitoring in today’s AI agents.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-base-muller-lyer-encapsulation',
      title: 'The Illusion Persistence Argument for Informational Encapsulation',
      subfield: 'modularity-nativism',
      proponent: 'Jerry Fodor',
      sourceWork: 'The Modularity of Mind (1983), pp. 66–68',
      premises: [
        'P1: If early visual depth/length computation had access to a subject’s conscious central beliefs (*cognitive penetrability*), then holding the explicit, certain belief "these two Müller-Lyer lines are equal" would eliminate or update the visual appearance of unequal length.',
        'P2: Even after measuring both lines personally—and across decades of familiarity—a perceiver continues to visually experience the inward-fin line as longer than the outward-fin line.',
      ],
      bridgeRule: 'Modus Tollens against Unencapsulated Access',
      conclusion:
        'Therefore, early visual processing is *informationally encapsulated* from central beliefs.',
      steelmanVersion:
        'Visual illusions demonstrate a principled architectural firewall: evolution prioritized *fast, incorruptible sensory testimony* over making perception agree with whatever wishful or skeptical beliefs you currently hold.',
      classicObjection:
        'Predictive-processing and CP theorists argue that *some* visual circuits (e.g., ambiguous figures, memory color, or top-down semantic priming) show graded penetration even if hardwired geometric Müller-Lyer disparity detectors are encapsulated.',
      counterReply:
        'Fodor concedes modularity comes in degrees yet maintains that the *core* perceptual input analyzers remain shielded from central propositional belief revision—supported by Firestone & Scholl’s critique of alleged CP exceptions.',
      seminarDebateMove:
        'Ask: "Why did evolution keep your eyes stubbornly tricked by the Müller-Lyer arrows? Because if believing ‘no tiger is there’ erased visual edges, skeptics would get eaten!"',
      teachingAnalogy:
        'Even when you know the movie monster is CGI pixels, your visual and startle modules still register a looming threat.',
    },
    {
      id: 'arg-base-classical-failure',
      title: 'Rosch & Wittgenstein’s Critique of the Classical Definitional Theory',
      subfield: 'concepts-cognitive-penetrability',
      proponent: 'Ludwig Wittgenstein & Eleanor Rosch',
      sourceWork: 'Philosophical Investigations (1953) §66; Rosch (1975)',
      premises: [
        'P1 (Definitional Demand): Under the Classical Theory, every lexical concept C corresponds to a set of individually necessary and jointly sufficient features defining crisp all-or-none category membership.',
        'P2 (Failure of Necessary/Sufficient Conditions): Outside formal math and stipulative law, virtually no candidate definitions survive counterexamples (Wittgenstein’s *game*: no single feature—rules, competition, fun, skill—unifies solitaire, Olympics, and ring-around-the-rosy).',
        'P3 (Graded Typicality & Fuzzy Boundaries): Empirical categorization displays systematic graded typicality (*robin* verified faster than *ostrich*), unclear borderline cases (*carpet* as furniture?), and *family resemblance* clusters.',
      ],
      bridgeRule: 'Empirical & Analytic Falsification',
      conclusion:
        'Therefore, natural human concepts are not stored or processed as classical necessary-and-sufficient definitions (motivating Prototypes, Exemplars, or Atomism).',
      steelmanVersion:
        'Even if experts invent technical definitions (*H2O*, *avian theropod*), everyday psychological categorization relies on statistical typicality clusters rather than hidden analytic checklists.',
      classicObjection:
        'Armstrong, Gleitman & Gleitman (1983): Subjects also produce graded typicality ratings for *ODD NUMBER* (3 > 447), proving typicality gradients reflect *identification heuristics* compatible with strict classical definitions!',
      counterReply:
        'Roschians reply that while *odd number* has a formal core, everyday concepts like *game, fruit, chair,* and *vegetable* still lack any non-circular necessary-and-sufficient core even after centuries of philosophy.',
      seminarDebateMove:
        'Challenge any Classical defender in the room to write necessary and sufficient conditions for *SANDWICH* or *CHAIR* that survive a 60-second counterexample blitz!',
      teachingAnalogy:
        'A family photo: no single nose, eyebrow, or hair color appears in *every* relative, yet overlapping similarities weave the whole clan together (*family resemblance*).',
    },
    {
      id: 'arg-base-fineness-of-grain',
      title: 'Peacocke & Evans’s Fineness-of-Grain Argument for Non-Conceptual Content',
      subfield: 'metacognition-rationality-animal',
      proponent: 'Gareth Evans & Christopher Peacocke',
      sourceWork: 'Evans (1982), Ch. 7; Peacocke, A Study of Concepts (1992), Ch. 3',
      premises: [
        'P1 (Perceptual Precision): Normal human observers perceptually discriminate tens of thousands of distinct hues, shapes, and spatial angles (e.g., *red-41* vs. *red-42*) simultaneously in visual experience.',
        'P2 (Conceptual Scarcity): Subjects lack enduring, recombinable concepts (satisfying Evans’s Generality and re-identification constraints) for each of these hyper-fine determinate shades and micro-orientations.',
        'P3 (Representational Richness): The perceptual difference between seeing *red-41* and *red-42* is a genuine difference in how the world is represented as being (accuracy conditions).',
      ],
      bridgeRule: 'Content Excess Inference',
      conclusion:
        'Therefore, perceptual experience carries *non-conceptual representational content* that outstrips the perceiver’s conceptual repertoire.',
      steelmanVersion:
        'You don’t need a Pantone dictionary inside your head to see the difference between two subtly different scarlet tiles; perception resolves the world at continuous analog resolution.',
      classicObjection:
        'John McDowell (*Mind and World*, 1994): While viewing the tile, the perceiver deploys an experience-dependent demonstrative concept (*"that shade"*), keeping perceptual content inside the conceptual space of reasons.',
      counterReply:
        'Sean Kelly (2001): Genuine concepts require short-term re-identification stability across intervals; psychophysical memory data shows subjects cannot re-identify exact fine shades seconds after removal, refuting demonstrative conceptualism.',
      seminarDebateMove:
        'Also note Heck (2000): Fineness-of-Grain proves *State Non-Conceptualism* directly; pairing it with analog/iconic geometry (Peacocke’s Scenario Content) extends it to *Content Non-Conceptualism*!',
      teachingAnalogy:
        'An analog vinyl groove captures continuous acoustic micro-waves that no finite list of musical note names can fully transcribe.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-base-cogsci-architecture-triage',
    title: 'Master Cognitive Architecture & Concept Triage Protocol',
    purpose:
      'Rapidly classify any behavioral, developmental, perceptual, or AI phenomenon along the three axes of Suite 06: (1) Modular vs. Isotropic Central, (2) Concept Structure vs. Cognitive Penetrability, and (3) Non-Conceptual / Ecological vs. Metarepresentational.',
    steps: [
      {
        phase: 'Axis 1: Architectural Partition & Acquisition Check',
        operation:
          'Test whether the mechanism resists explicit counter-beliefs (*encapsulated module*) or updates globally (*isotropic/Quinean central*), and whether acquisition reflects Core Knowledge, Quinian placeholder bootstrapping, or perceptual proxytypes.',
        edgeCaseFailure:
          'Equating domain-narrow expertise with Fodorian encapsulation, or treating VoE looking-time competence as full adult conceptual mastery.',
      },
      {
        phase: 'Axis 2: Concept & Perception Boundary Check',
        operation:
          'Separate fast identification heuristics (prototypes/exemplars) from compositional cores/causal essences, and run Macpherson’s synchronic attention-fixed test + Firestone–Scholl’s 6 pitfalls + El Greco check on any alleged top-down perception shift.',
        edgeCaseFailure:
          'Mistaking Armstrong–Gleitman typicality ratings for concept structure, or labeling attention shifts and post-perceptual judgments as cognitive penetration.',
      },
      {
        phase: 'Axis 3: Rationality, Content & Metacognition Ladder',
        operation:
          'Audit decision tasks for bias–variance ecological fit vs. Stanovich mindware gaps; separate State vs. Content non-conceptualism; and distinguish Type-1 risk sensitivity (Carruthers) from procedural epistemic feelings (Proust) and language-scaffolded metarepresentation (Bermúdez).',
        edgeCaseFailure:
          'Villainizing System 1 unconditionally, or projecting human propositional beliefs onto animal/LLM outputs without behavior-reading and confabulation controls.',
      },
    ],
    workedCase: {
      scenario:
        'A multimodal Vision-Language AI system sees an ambiguous medical scan differently when prompted "Look for a dangerous fracture," refuses when uncertain on out-of-distribution images, and produces confident explanations of why it noticed the fracture.',
      diagnosis:
        'Axis 1: Cross-attention breaks strict Fodorian encapsulation, resembling porous routing. Axis 2: Requires a Firestone–Scholl pitfall + attention check (did the prompt merely shift spatial/feature attention in the cross-attention map, or alter early visual features—plus risk of Siegel-style *Bayesian wishful hallucination*!). Axis 3: Abstention may reflect Type-1 logit threshold sensitivity (Carruthers) or procedural control (Proust), whereas its verbal explanation is likely post-hoc self-interpretation/confabulation (*Opacity of Mind*).',
    },
    applyInDebateOrTeaching:
      'Use this 3-axis triage table to unify modularity, concepts, perception, rationality, and comparative minds in a single diagnostic workflow.',
  },
  wisdomOutline: [
    'Fodor (1983) splits the mind into *encapsulated input modules* (fast, dumb, tractable) and *isotropic/Quinean central systems* (smart, global, intractable—*Fodor’s First Law*).',
    'Massive Modularity replaces Fodor’s lonely generalist with hundreds of evolved modules—provoking Fodor’s 2000 *Input Problem* ("who routes inputs without a smart boss?") and Carruthers’s *frugal modules + inner speech* fix.',
    'Spelke’s Core Knowledge (4–5 starter systems) + Carey’s Quinian Bootstrapping (empty placeholders + analogy) solve how genuinely new concepts arise without Fodor’s Mad-Dog Nativism.',
    'Classical definitions break on family resemblance (*game*); Prototypes break on *Pet Fish* compositionality; Atomism faces the *Doorknob* locking gap; Machery says split "concept" into Prototypes + Exemplars + Theories.',
    'Macpherson’s Cognitive Penetrability demands synchronic, attention-fixed, intelligible cognitive influence on perception—while Firestone & Scholl’s 6 pitfalls and El Greco invariance challenge nearly every alleged lab case.',
    'Siegel’s *Epistemic Downgrade* proves that when fear or bias hijacks perception, "I saw it with my own eyes!" suffers circularity and loses justificatory authority.',
    'Simon’s *Satisficing* fathers both Kahneman–Tversky’s Type 1/2 biases (refined by Stanovich’s Reflective Mind + Mindware) and Gigerenzer’s *Ecological Rationality* (Less-is-More bias–variance advantage).',
    'Non-Conceptual Content (Peacocke’s Scenarios + Kelly’s re-identification strike against McDowell), Andrews’s Folk Animal Psychology, and Proust’s Procedural Epistemic Feelings rescue animal intelligence without violating Sober’s Cladistic Parsimony.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Fodorian Encapsulation vs. Porous Interaction',
        subfield: 'modularity-nativism',
        mechanics:
          'A persistent architectural fork between insulating fast specialist subsystems from top-down beliefs (gain: speed, incorruptibility, tractability; cost: illusions, routing puzzle) vs. allowing continuous top-down contextual penetration (gain: abductive flexibility; cost: Frame Problem, wishful hallucination).',
        canonicalExamples: [
          'Fodor (1983) Input Modules vs. Central Systems',
          'Firestone & Scholl (2016) vs. Predictive Processing / Lupyan',
          'Modular AI tool pipelines vs. end-to-end multimodal cross-attention',
        ],
        recognitionCue: 'Look for a clash between *illusion-stubborn speed* and *context-sensitive flexibility*.',
        teachingHook: 'Locked room = fast, safe, stubbornly fooled; Open floor = brilliant abduction, vulnerable to Frame freeze and bias.',
        linkedConceptIds: ['fodorian-modularity', 'informational-encapsulation', 'cognitive-penetrability-macpherson'],
      },
      {
        name: 'Nativist Starters vs. Constructive Scaffolding',
        subfield: 'modularity-nativism',
        mechanics:
          'Extreme *blank-slate empiricism* fails Poverty of the Stimulus and early infant VoE physics, while *radical concept nativism* collapses on cultural inventions (CARBURETOR, SEVEN). Productive theories combine modest innate constraints with external symbolic or environmental scaffolding.',
        canonicalExamples: [
          'Spelke Core Knowledge + Carey Quinian Bootstrapping',
          'Chomsky UG biases vs. distributional learning',
          'Prinz multimodal Proxytypes + Fodorian nomic locking',
        ],
        recognitionCue: 'Spot an unresolvable nativism/empiricism deadlock broken by *modest starters + cultural placeholder tools*.',
        teachingHook: 'Neither 100% preloaded software nor 100% blank hard drive—innate kernels + cultural bootstrapping!',
        linkedConceptIds: ['core-knowledge-spelke', 'quinian-bootstrapping-carey', 'concept-empiricism-prinz'],
      },
      {
        name: 'Compositional Semantics vs. Graded Similarity',
        subfield: 'concepts-cognitive-penetrability',
        mechanics:
          'Psychological similarity models (Prototypes, Exemplars) excel at explaining reaction times and graded typicality, yet fail logical productivity (*pet fish*, *not a cat*). Symbolic/Atomist models nail compositionality yet struggle with graded categorization and acquisition.',
        canonicalExamples: [
          'Rosch Prototypes vs. Fodor & Lepore’s Pet Fish',
          'Classical Odd Numbers vs. Armstrong–Gleitman typicality ratings',
          'Machery’s Heterogeneity split into distinct non-unifiable structures',
        ],
        recognitionCue: 'Watch for an experimental strength in *typicality/categorization* colliding with a logical demand for *compositionality*.',
        teachingHook: 'Typicality measures *how fast you spot a bird*; compositionality measures *how thoughts build infinite meanings*.',
        linkedConceptIds: ['classical-vs-prototype-concepts', 'pet-fish-compositionality', 'conceptual-atomism-mad-dog'],
      },
      {
        name: 'Perceptual Purity vs. Post-Perceptual Confounds',
        subfield: 'concepts-cognitive-penetrability',
        mechanics:
          'Empirical claims that cognition shapes perception repeatedly fail to isolate genuine early sensory alteration from post-perceptual judgment, experimental demand, response bias, peripheral attention shifts, or El Greco self-cancellation.',
        canonicalExamples: [
          'Firestone & Scholl (2016) Six Pitfalls',
          'Bhalla & Proffitt heavy-backpack hill slant vs. El Greco matching board',
          'Levin & Banaji race-lightness vs. luminance & response controls',
        ],
        recognitionCue: 'Check whether the experimenter measured *perception directly* or *verbal judgment/memory after the fact*.',
        teachingHook: 'Don’t blame the camera lens when the caption writer added the distortion afterward!',
        linkedConceptIds: ['firestone-scholl-six-pitfalls', 'cognitive-penetrability-macpherson'],
      },
      {
        name: 'First-Order Adaptive Sensitivity vs. Second-Order Metarepresentation',
        subfield: 'metacognition-rationality-animal',
        mechanics:
          'Across rationality, perception, and comparative cognition, complex smart behavior often arises from first-order ecological heuristics, non-conceptual contents, or procedural epistemic feelings—challenging theories that assume propositional, second-order reflection is required.',
        canonicalExamples: [
          'Gigerenzer’s gaze heuristic vs. trajectory calculus',
          'Proust’s procedural epistemic feelings vs. Carruthers’s mindreading-dependent metacognition',
          'Andrews’s Folk Animal Psychology vs. propositional Sally-Anne syllogisms',
        ],
        recognitionCue: 'Ask: "Does the agent need explicit *concepts of beliefs/equations* to act smartly here, or does first-order/procedural control suffice?"',
        teachingHook: 'Outfielders catch fly balls without differential equations; macaques opt out without writing essays on epistemology.',
        linkedConceptIds: ['bounded-rationality-satisficing', 'non-conceptual-content', 'animal-metacognition-carruthers-proust'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'mind-consciousness-qualia-self',
        targetSuiteTitle: 'Consciousness, Qualia, Attention & the Self',
        bridgeConcept: 'Phenomenal Character, Cognitive Phenomenology & First-Person Transparency',
        structuralParallel:
          'Siegel’s Phenomenal Contrast Method asks whether high-level concepts enter *what-it’s-likeness* (Suite 03’s Cognitive Phenomenology debate), while Carruthers’s *Opacity of Mind* directly challenges Cartesian first-person self-knowledge of propositional attitudes.',
        keyContrast:
          'Suite 03 examines whether qualia are physical or higher-order; Suite 06 examines how modular encapsulation, concept possession, and inward mindreading structure perceptual and self-knowledge architectures.',
        teachingBridge: 'Show how *Opacity of Mind* turns Suite 03’s Higher-Order Thought mechanism inward as an *interpretive* reader of inner speech!',
      },
      {
        targetSuiteId: 'cogsci-4e-predictive',
        targetSuiteTitle: '4E Cognition, Enactivism & Predictive Processing',
        bridgeConcept: 'Bayesian Predictive Coding vs. Fodorian Encapsulation',
        structuralParallel:
          'Predictive Processing posits ubiquitous top-down generative priors flowing down cortical hierarchies—clashing head-on with Fodorian encapsulation and Firestone–Scholl’s defense of encapsulated perception.',
        keyContrast:
          'Predictive Processing treats top-down precision weighting as the universal engine of mind; Suite 06 enforces strict diagnostic boundaries between *attention/diachronic tuning* and genuine *synchronic cognitive penetration*.',
        teachingBridge: 'Use Macpherson’s 4 gates to test Andy Clark’s claim that predictive processing dissolves the perception-cognition border!',
      },
      {
        targetSuiteId: 'ai-ethics-fairness-opacity',
        targetSuiteTitle: 'AI Fairness, Algorithmic Bias & Opacity',
        bridgeConcept: 'Epistemic Downgrade, Stereotype Hijacking & Heuristic Discrimination',
        structuralParallel:
          'Siegel’s *Epistemic Downgrade* of bias-hijacked perception models the exact circular feedback loop in algorithmic policing and medical VLM diagnostics—where biased training priors manufacture confirmatory "evidence" that looks objective.',
        keyContrast:
          'Suite 14 analyzes statistical fairness metrics (calibration vs. equalized odds) and institutional opacity; Suite 06 exposes the *cognitive-epistemological* mechanism of circular perceptual/heuristic bias.',
        teachingBridge: 'Explain predictive-policing feedback loops as institutional *Bayesian Wishful Seeing*!',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-base-fodor-massive-modularist',
      trapName: 'Fodor = Massive Modularity Father Fallacy',
      subfield: 'modularity-nativism',
      severity: 'Lethal',
      confusedPair: 'Fodor’s Peripheral Input Modularity vs. Evolutionary Massive Modularity',
      whySmartLearnersFallForIt:
        'Jerry Fodor wrote the foundational book *The Modularity of Mind* (1983), so novices assume he championed modularity everywhere.',
      exactDistinction:
        'Fodor (1983, 2000) argues ONLY *input systems* (vision, language parsing) are modular—and is one of the fiercest critics of Cosmides–Tooby/Pinker *Massive Modularity* (*The Mind Doesn’t Work That Way*, 2000)!',
      primarySourceDisproof:
        'Jerry Fodor, The Modularity of Mind (1983), Part IV; The Mind Doesn’t Work That Way (2000), Ch. 4.',
      quickDiagnosticTest:
        'Ask: "Who wrote *The Mind Doesn’t Work That Way* attacking evolutionary psychology’s Swiss Army knife?" Jerry Fodor!',
      argueToExposeIt:
        'Fodor’s whole 1983 climax is *pessimism* about central cognition precisely because central belief fixation is *non-modular* (isotropic & Quinean)!',
    },
    {
      id: 'dist-base-encapsulation-vs-limited-access',
      trapName: 'Encapsulation vs. Limited Central Access Swap',
      subfield: 'modularity-nativism',
      severity: 'Subtle',
      confusedPair: 'Informational Encapsulation vs. Limited Central Access',
      whySmartLearnersFallForIt:
        'Both describe information barriers around a Fodorian module.',
      exactDistinction:
        '*Informational encapsulation* blocks **top-down** access (the module cannot read your central beliefs while processing); *limited central access* blocks **bottom-up** inspection of intermediate stages (you see the final 3D chair, not the intermediate 2.5D retinal edge-maps).',
      primarySourceDisproof:
        'Jerry Fodor, The Modularity of Mind (1983), pp. 55–57 & 64–66.',
      quickDiagnosticTest:
        'Check arrow direction: Beliefs → Module blocked = Encapsulation; Module internals → Conscious introspection blocked = Limited Access.',
      argueToExposeIt:
        'You can’t consciously inspect the intermediate Fourier/edge stages of early vision (limited access), AND your conscious geometry beliefs can’t undo the Müller-Lyer illusion (encapsulation).',
    },
    {
      id: 'dist-base-prototypes-vs-exemplars',
      trapName: 'Prototype vs. Exemplar Storage Conflation',
      subfield: 'concepts-cognitive-penetrability',
      severity: 'Classic',
      confusedPair: 'Prototype Theory (Summary Average) vs. Exemplar Theory (Stored Instances)',
      whySmartLearnersFallForIt:
        'Both predict graded typicality effects and beat strict Classical Definitions on reaction time.',
      exactDistinction:
        '*Prototype Theory* (Rosch) abstracts a *single statistical summary representation* (central tendency / weighted features) discarding individual memories; *Exemplar Theory* (Medin–Schaffer, Nosofsky) stores *individual encountered instances* and classifies by summed similarity to stored exemplars, preserving bimodal clusters and feature correlations.',
      primarySourceDisproof:
        'Medin & Schaffer (1978); Gregory Murphy, The Big Book of Concepts (2002), Ch. 3.',
      quickDiagnosticTest:
        'Test a *bimodal category* (only tiny-white or huge-black items, zero medium-gray items): Prototype prefers the unseen medium-gray average; Exemplar rejects it!',
      argueToExposeIt:
        'One composite sketch (Prototype) vs. a whole album of individual Polaroids (Exemplar)!',
    },
    {
      id: 'dist-base-el-greco-literal',
      trapName: 'El Greco Fallacy Misunderstood as Astigmatism Defense',
      subfield: 'concepts-cognitive-penetrability',
      severity: 'Subtle',
      confusedPair: 'Firestone & Scholl’s El Greco Logic vs. Historical Art Theory',
      whySmartLearnersFallForIt:
        'Students recognize the famous painter’s name and guess it means "artists really have astigmatism illusions."',
      exactDistinction:
        'The *El Greco Fallacy* names the *error* in that myth: if El Greco’s eyes warped the world vertically, his eyes would warp his *canvas* equally, canceling out the distortion when painting from life! In perception labs, any global visual distortion should cancel out on a live visual matching tool—exposing post-perceptual judgment artifacts.',
      primarySourceDisproof:
        'Chaz Firestone (2013); Firestone & Scholl (2014, *Psychological Science*; 2016, *BBS*).',
      quickDiagnosticTest:
        'Double-warp check: does the distortion hit *both* the target (hill/person) *and* the visible comparison tool (matching ramp/canvas)?',
      argueToExposeIt:
        'If wearing a heavy backpack changed visual hill-matching angles, perception wasn’t globally warped—otherwise the matching board would look equally warped and match at the true angle!',
    },
    {
      id: 'dist-base-satisficing-vs-constrained-opt',
      trapName: 'Satisficing = Constrained Optimization Trap',
      subfield: 'metacognition-rationality-animal',
      severity: 'Lethal',
      confusedPair: 'Simon’s Satisficing vs. Neoclassical Constrained Optimization',
      whySmartLearnersFallForIt:
        'Economists often try to absorb Simon into expected-utility theory by adding "search/compute costs" to the utility equation.',
      exactDistinction:
        'Adding "compute cost" into a global optimization formula *still requires unbounded meta-optimization* (computing the exact marginal benefit of one more second of computing—creating an infinite regress!). Simon’s *Satisficing* abandons optimization altogether in favor of aspiration-threshold heuristic search.',
      primarySourceDisproof:
        'Herbert A. Simon (1955, 1990); Gerd Gigerenzer & Reinhard Selten (2001), Bounded Rationality: The Adaptive Toolbox.',
      quickDiagnosticTest:
        'Does the agent compute optimal search-stopping math (constrained optimization), or stop at the first option ≥ aspiration threshold *A* (satisficing)?',
      argueToExposeIt:
        'Computing the optimal time to stop computing is *harder* than the original problem—which is why real minds use genuine heuristics instead!',
    },
    {
      id: 'dist-base-ncc-equals-nonrepresentational',
      trapName: 'Non-Conceptual = Non-Representational / Pure Qualia Trap',
      subfield: 'metacognition-rationality-animal',
      severity: 'Classic',
      confusedPair: 'Non-Conceptual Representational Content vs. Pure Non-Intentional Qualia',
      whySmartLearnersFallForIt:
        'Students equate "non-conceptual" with "raw meaningless sensory noise" or pure Blockian phenomenal feel.',
      exactDistinction:
        'Evans, Peacocke, and Bermúdez insist *non-conceptual content* IS **genuinely representational and truth/accuracy-evaluable** (e.g., Scenario Content accurately or inaccurately maps 3D surface positions around your body!)—it simply achieves representation *without* requiring concept possession or propositional predication.',
      primarySourceDisproof:
        'Christopher Peacocke, A Study of Concepts (1992), Ch. 3; José Luis Bermúdez (2003).',
      quickDiagnosticTest:
        'Can a non-conceptual perceptual state be *accurate* or *illusory* (misrepresenting depth)? YES—so it has genuine semantic accuracy conditions!',
      argueToExposeIt:
        'An aerial photo has no words/concepts inside it, yet it can still be an *accurate* or *photoshopped/inaccurate* map of a city!',
    },
  ],
  questions: [
    // =========================================================================
    // SUBFIELD 1: modularity-nativism (Questions 1..20)
    // =========================================================================
    {
      id: 'cac-q001',
      number: 1,
      tier: 'Basic',
      subfield: 'modularity-nativism',
      topic: 'Fodor’s Tripartite Cognitive Architecture',
      sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), Parts I–III',
      stem: 'In Jerry Fodor’s *The Modularity of Mind* (1983), which architectural component sits *between* raw sensory transducers and open-ended central belief-fixation systems?',
      options: [
        'Domain-specific, informationally encapsulated *input systems (modules)* that rapidly map transducer outputs to shallow representations.',
        'Unbounded, Quinean evolutionary heuristics that scan the entire long-term belief store before any retinal processing begins.',
        'Linguistic inner-speech scratchpads that resolve the Frame Problem prior to perceptual edge detection.',
        'Non-physical Cartesian pineal transducers that bypass physical causation altogether.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Fodor (1983) proposes a three-tier functional taxonomy: *Transducers* convert physical energy into neural signals; *Input Systems (Modules)* perform fast, mandatory, encapsulated domain-specific computations delivering shallow representations (e.g., 3D object layout, parsed phonemes); and *Central Systems* integrate those outputs with background beliefs.',
      teachingTakeaway:
        'Remember Fodor’s 3-layer stack: Transducers → Input Modules → Central Systems.',
      distractorAnalysis: {
        1: {
          trapName: 'Top-Down Inversion',
          whyTempting: 'Uses Fodorian vocabulary (*Quinean*, *belief store*).',
          refutation: 'Quinean global belief-scanning characterizes *central systems* (Part IV), NOT the intermediate modular layer.',
        },
        2: {
          trapName: 'Carruthers Swap',
          whyTempting: 'Inner speech integration is a real cognitive theory.',
          refutation: 'Natural-language cross-modular integration is Peter Carruthers’s (2006) Massive Modularity proposal, not Fodor (1983).',
        },
        3: {
          trapName: 'Dualist Caricature',
          whyTempting: 'Mentioning transducers sounds quasi-Cartesian.',
          refutation: 'Fodor is a physicalist representationalist; transducers are purely biological sensory receptors.',
        },
      },
    },
    {
      id: 'cac-q002',
      number: 2,
      tier: 'Intermediate',
      subfield: 'modularity-nativism',
      topic: 'Informational Encapsulation vs. Domain Specificity',
      sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), pp. 64–71',
      stem: 'Why does Jerry Fodor treat *informational encapsulation*—rather than *domain specificity* alone—as the diagnostic heart of modularity?',
      options: [
        'Because domain specificity means only that a system processes a narrow topic/input class, whereas informational encapsulation guarantees it cannot consult external central beliefs while computing—explaining stubborn illusions like Müller-Lyer.',
        'Because informational encapsulation means a system processes *every* conceivable topic in the universe without any input restrictions.',
        'Because domain specificity entails Cartesian substance dualism while encapsulation implies behaviorism.',
        'Because only central belief-fixation systems are informationally encapsulated in Fodor’s 1983 book.',
      ],
      correctIndex: 0,
      correctExplanation:
        'A system can be *domain specific* (caring only about chess endgames or astronomy) while freely consulting any outside belief (*unencapsulated*). *Informational encapsulation* is stronger: it walls off central memory so top-down knowledge ("these lines are equal!") cannot alter module computation—making encapsulation the heart of Fodorian modularity.',
      teachingTakeaway:
        'Domain specificity narrows *inputs*; informational encapsulation blocks *top-down beliefs*!',
      distractorAnalysis: {
        1: {
          trapName: 'Definition Reversal',
          whyTempting: 'Confuses encapsulation with domain-generality.',
          refutation: 'Encapsulated input modules are *also* domain-specific—processing *every* topic describes central systems, not encapsulation.',
        },
        2: {
          trapName: 'Metaphysical Non-Sequitur',
          whyTempting: 'Drops big philosophy-of-mind labels.',
          refutation: 'Both concepts are computational/architectural distinctions inside representational cognitive science.',
        },
        3: {
          trapName: 'Central-Module Swap',
          whyTempting: 'Reverses Fodor’s entire thesis.',
          refutation: 'Fodor explicitly argues central belief-fixation systems are *unencapsulated* (isotropic and Quinean).',
        },
      },
    },
    {
      id: 'cac-q003',
      number: 3,
      tier: 'Basic',
      subfield: 'modularity-nativism',
      topic: 'Limited Central Access vs. Informational Encapsulation',
      sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), pp. 55–57',
      stem: 'In Fodor’s list of nine modular properties, how does *limited central access* differ from *informational encapsulation*?',
      options: [
        'They are two names for the exact same property: blocking memory from touching vision.',
        'Limited central access restricts *bottom-up* conscious inspection of a module’s intermediate computational steps; informational encapsulation restricts *top-down* central beliefs from entering the module’s computation.',
        'Limited central access applies only to motor output; informational encapsulation applies only to long-term episodic memory.',
        'Limited central access means central cognition can rewrite retinal receptors voluntarily.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Think of two one-way information barriers: *Informational encapsulation* blocks top-down flow (your central beliefs can’t enter the module to fix Müller-Lyer); *limited central access* blocks bottom-up transparency (you have conscious access to the final shallow output—a parsed sentence or 3D table—without being able to introspect intermediate edge-detection or syntactic tree steps).',
      teachingTakeaway:
        'Encapsulation = top-down beliefs locked OUT; Limited Central Access = intermediate steps locked IN.',
      distractorAnalysis: {
        0: {
          trapName: 'Barrier Conflation',
          whyTempting: 'Both properties involve architectural boundaries between modules and central cognition.',
          refutation: 'Fodor explicitly separates *central access to intermediate representations* (Property 3) from *encapsulation* (Property 5)—they block opposite directions of information flow.',
        },
        2: {
          trapName: 'Wrong Subsystem Assignment',
          whyTempting: 'Sounds plausible as a rough split.',
          refutation: 'Both properties describe Fodorian *input systems* (perception/language parsing), not episodic memory.',
        },
        3: {
          trapName: 'Total Inversion',
          whyTempting: 'Mentions central cognition and receptors.',
          refutation: 'Rewriting early visual processing from central cognition would be *cognitive penetrability*, the exact opposite of both properties.',
        },
      },
    },
    {
      id: 'cac-q004',
      number: 4,
      tier: 'Intermediate',
      subfield: 'modularity-nativism',
      topic: 'Shallow Outputs of Fodorian Modules',
      sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), pp. 86–97',
      stem: 'Why does Fodor characterize the outputs of perceptual input modules as *"shallow"*?',
      options: [
        'Because modules output meaningless analog voltage noise with zero representational content.',
        'Because modules compute only computationally cheap, basic-level object/phonetic descriptions (e.g., *dog* or *chair* silhouettes), leaving deep theoretical, historical, and causal classifications (*poodle belonging to Alice*, *proton*) to central systems.',
        'Because modules systematically get 50% of perceptual discriminations wrong.',
        'Because Fodorian modules operate only in amphibians and reptiles, never in adult humans.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Because modules are informationally encapsulated (unable to read your encyclopedia of chemistry, biography, or law), they cannot output deep conceptual identifications like *"the 19th-century forged Rembrandt."* Instead, Fodor draws on Roschian *basic-level categories* and Marr’s 2.5D/3D sketches to argue modules output phenotypically grounded *shallow* representations.',
      teachingTakeaway:
        'Shallow output = what an encapsulated box can compute from local cues alone (basic-level object/word form, not encyclopedic biography).',
      distractorAnalysis: {
        0: {
          trapName: 'Transducer Confusion',
          whyTempting: 'Transducers are closer to raw physical signals.',
          refutation: 'Input modules produce *structured perceptual representations* (e.g., 3D surfaces, basic-level categories), not raw voltage noise.',
        },
        2: {
          trapName: 'Accuracy Error',
          whyTempting: 'Reads "shallow" pejoratively as "inaccurate."',
          refutation: 'Modular outputs are remarkably *reliable* and fast precisely because they don’t overreach into encyclopedic guesswork.',
        },
        3: {
          trapName: 'Phylogenetic Blunder',
          whyTempting: 'Nonsense restriction.',
          refutation: 'Human vision and language parsing are Fodor’s prime examples of input modules.',
        },
      },
    },
    {
      id: 'cac-q005',
      number: 5,
      tier: 'Advanced',
      subfield: 'modularity-nativism',
      topic: 'Isotropy vs. Quineanism in Central Cognition',
      sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), Part IV',
      stem: 'In Part IV of *The Modularity of Mind*, how does Fodor distinguish the **isotropy** of central belief fixation from its **Quineanism**?',
      options: [
        '*Isotropy* means any belief anywhere in the system is potentially relevant as evidence for any target hypothesis; *Quineanism* means hypothesis acceptance depends on global properties of the whole belief network (e.g., overall simplicity and conservatism).',
        '*Isotropy* means vision works identically in all directions of space; *Quineanism* means infants are born knowing natural numbers.',
        '*Isotropy* describes encapsulated modules; *Quineanism* describes sensory transducers.',
        '*Isotropy* forbids cross-domain analogies; *Quineanism* requires strict dictionary definitions for every concept.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Fodor distinguishes two aspects of central confirmation: *Isotropy* ("everything is potentially relevant to everything else"—e.g., a botanical fact suddenly confirming a physics or detective hypothesis) and *Quineanism* (after Quine’s "Two Dogmas," confirmation evaluates global web properties like total system simplicity and minimal revision). Both make central cognition resist local syntactic encapsulation.',
      teachingTakeaway:
        'Isotropy = *where* evidence can come from (anywhere); Quineanism = *global norm* judging fit (whole web simplicity).',
      distractorAnalysis: {
        1: {
          trapName: 'Etymology Distractor',
          whyTempting: '"Isotropic" in physics literally means uniform in all spatial directions.',
          refutation: 'Fodor borrows the physics term metaphorically for *evidential relevance* across the entire belief store, not visual field direction.',
        },
        2: {
          trapName: 'Layer Mismatch',
          whyTempting: 'Uses Fodorian terms.',
          refutation: 'Both isotropy and Quineanism characterize *non-modular central systems*, the antithesis of modules and transducers.',
        },
        3: {
          trapName: 'Total Reversal',
          whyTempting: 'Quine is famous for *rejecting* analytic definitions!',
          refutation: 'Quineanism explicitly rejects isolated analytic definitions in favor of holistic web confirmation; isotropy is *what makes* cross-domain analogies possible.',
        },
      },
    },
    {
      id: 'cac-q006',
      number: 6,
      tier: 'Advanced',
      subfield: 'modularity-nativism',
      topic: 'Fodor’s First Law of the Nonexistence of Cognitive Science',
      sourceAnchor: 'Jerry Fodor, The Modularity of Mind (1983), p. 107',
      stem: 'What does *"Fodor’s First Law of the Nonexistence of Cognitive Science"* actually assert?',
      options: [
        'That neuroscience proves consciousness does not exist anywhere in the physical universe.',
        'That the more global (isotropic and Quinean) a cognitive process is, the less anybody understands how to model it computationally.',
        'That computational psychology successfully explains central abduction while failing completely on early vision.',
        'That all cognitive processes are reducible to stimulus-response Skinnerian conditioning.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fodor’s famous tongue-in-cheek "First Law" states: *"the more global ... a cognitive process is, the less anybody understands it."* Because classical Turing computation relies on local syntactic rules over bounded inputs, encapsulated peripheral modules are tractable, whereas global, isotropic central reasoning triggers the Frame Problem and stalls computational explanation.',
      teachingTakeaway:
        'Fodor’s First Law = inverse relation between *global holism* and *computational tractability*.',
      distractorAnalysis: {
        0: {
          trapName: 'Eliminativist Confusion',
          whyTempting: 'Sounds dramatic like "Nonexistence."',
          refutation: 'Fodor is a realist about mental representations (Mentalese), not a Churchland eliminativist.',
        },
        2: {
          trapName: 'Exact Inversion',
          whyTempting: 'Reverses Fodor’s empirical assessment.',
          refutation: 'Fodor says cognitive science succeeds brilliantly on *early vision and parsing* (modular) and stalls on *central abduction*.',
        },
        3: {
          trapName: 'Behaviorist Slip',
          whyTempting: 'No connection to Fodor.',
          refutation: 'Fodor led the anti-behaviorist cognitive revolution alongside Chomsky.',
        },
      },
    },
    {
      id: 'cac-q007',
      number: 7,
      tier: 'Intermediate',
      subfield: 'modularity-nativism',
      topic: 'Cosmides & Tooby’s Wason Cheater-Detection Evidence',
      sourceAnchor: 'Cosmides & Tooby, "Cognitive Adaptations for Social Exchange" (1992)',
      stem: 'How do Leda Cosmides and John Tooby interpret the dramatic asymmetry in human performance on the *Wason Selection Task*?',
      options: [
        'Subjects solve abstract logic problems ("If P then Q") at 95% accuracy yet fail social-exchange problems, proving humans lack social modules.',
        'Subjects struggle (~25%) with isomorphic abstract conditional rules ("If a card has a vowel on one side, it has an even number on the other") yet succeed (~75%) when framed as detecting *cheaters in a social contract* ("If you take the benefit, you must pay the cost")—supporting an evolved domain-specific cheater-detection module.',
        'Subjects succeed equally across all Wason versions once given coffee, proving domain-general intelligence.',
        'The Wason task proves Fodorian visual illusions are caused by social norms.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Cosmides & Tooby (1992) showed that logically identical modus-tollens falsification checks ("Check P and not-Q") collapse in abstract form yet jump dramatically when framed as spotting someone taking a benefit without paying the required cost—even in unfamiliar cultural scenarios—arguing for an evolved Darwinian algorithm for social exchange.',
      teachingTakeaway:
        'Same logical truth-table, massive accuracy jump under *benefit-without-cost* framing → Evolutionary Psychology’s flagship signature for Massive Modularity.',
      distractorAnalysis: {
        0: {
          trapName: 'Score Inversion',
          whyTempting: 'Tests whether you know which condition passes and which fails.',
          refutation: 'It is the *abstract* version that yields ~20–25% accuracy and the *cheater-detection* version that jumps to ~70–75%!',
        },
        2: {
          trapName: 'Null Result Invention',
          whyTempting: 'Dismisses the famous experimental dissociation.',
          refutation: 'The robust domain-content effect across isomorphic rules is one of the best-replicated findings in reasoning psychology (though its *modular* interpretation is debated by Sperber/Oaksford).',
        },
        3: {
          trapName: 'Wrong Task',
          whyTempting: 'Mixes visual illusions with reasoning.',
          refutation: 'The Wason Selection Task tests *conditional reasoning* (`If P then Q`), not visual geometry illusions.',
        },
      },
    },
    {
      id: 'cac-q008',
      number: 8,
      tier: 'Expert',
      subfield: 'modularity-nativism',
      topic: 'Fodor’s Input/Routing Objection to Massive Modularity',
      sourceAnchor: 'Jerry Fodor, The Mind Doesn’t Work That Way (2000), Ch. 4',
      stem: 'In *The Mind Doesn’t Work That Way* (2000), what fatal architectural dilemma does Jerry Fodor pose against Evolutionary Massive Modularity?',
      options: [
        'The *Input/Routing Problem*: to route a novel real-world input only to the appropriate domain-specific module, an upstream selector must first classify what domain the input belongs to—either reintroducing an unmodular *domain-general intelligence* or triggering an infinite regress of selectors.',
        'The *Pineal Gland Problem*: modules cannot weigh anything in grams.',
        'The *Compositionality Problem*: massive modules cannot pronounce English vowels.',
        'The *Over-Determinism Problem*: having more than three modules violates Causal Closure of the Physical.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Fodor argues Massive Modularists cheat: if the mind has hundreds of specialized central modules (cheater detection, mate choice, predator evasion) and NO generalist, *who decides* which module gets a messy new situation? Either a smart generalist triage system routes inputs (contradicting massive modularity!) or routing modules require meta-routers ad infinitum.',
      teachingTakeaway:
        'Fodor’s 2000 kill-shot: "Who’s working the front triage desk in your massively modular hospital?!"',
      distractorAnalysis: {
        1: {
          trapName: 'Descartes Crossover',
          whyTempting: 'Familiar philosophy-of-mind phrase.',
          refutation: 'Descartes’ pineal interaction problem concerns immaterial substance dualism, not computational module routing.',
        },
        2: {
          trapName: 'Wrong Fodor Objection',
          whyTempting: 'Fodor *is* famous for the Compositionality objection!',
          refutation: 'Compositionality is Fodor’s critique of *Prototype Theory and Connectionism*, not his input-routing dilemma against Massive Modularity.',
        },
        3: {
          trapName: 'Kim Exclusion Crossover',
          whyTempting: 'Uses metaphysical causation vocabulary.',
          refutation: 'Causal Closure/overdetermination belongs to Kim’s physicalism debate, not Fodor’s routing problem.',
        },
      },
    },
    {
      id: 'cac-q009',
      number: 9,
      tier: 'Expert',
      subfield: 'modularity-nativism',
      topic: 'Carruthers’s Frugal Modules & Cognitive Conception of Language',
      sourceAnchor: 'Peter Carruthers, The Architecture of the Mind (2006)',
      stem: 'How does Peter Carruthers (2006) defend Massive Modularity against Fodor’s central-system isotropy and input-routing critiques?',
      options: [
        'By insisting every central module satisfies all nine Fodorian perceptual criteria, including shallow basic-level visual outputs.',
        'By redefining central modules as *frugal, processing-encapsulated* (not strictly input-encapsulated) Turing-complete heuristics that query bounded databases, combined cross-modularly via *natural language sentences (inner speech)*.',
        'By eliminating all modules and adopting Skinnerian radical behaviorism.',
        'By conceding Fodor’s First Law and concluding humans lack central reasoning altogether.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Carruthers (*The Architecture of the Mind*, 2006) drops Fodor’s demand for *complete input encapsulation* in central modules while keeping *wide-scope / processing frugality* (heuristics query only select relevant databases via fast stopping rules). Crucially, the *Language Faculty* translates outputs from disparate modules into shared logical-form / inner-speech sentences—explaining flexible, cross-domain human thought.',
      teachingTakeaway:
        'Carruthers’s two upgrades: (1) *Frugal* central modules (not sensory-walled); (2) *Inner speech* as the universal cross-module connector!',
      distractorAnalysis: {
        0: {
          trapName: 'Unreconstructed Fodorianism',
          whyTempting: 'Sounds loyal to Fodor.',
          refutation: 'Carruthers explicitly argues Fodor’s 9-property *input-module* checklist is the wrong model for central modular adaptations.',
        },
        2: {
          trapName: 'Absurd Elimination',
          whyTempting: 'Opposite extreme.',
          refutation: 'Carruthers is the foremost philosophical champion of Massive Modularity.',
        },
        3: {
          trapName: 'Pessimistic Surrender',
          whyTempting: 'Sounds humble.',
          refutation: 'Carruthers’s entire 2006 monograph is a constructive architecture explaining *how* human central reasoning works.',
        },
      },
    },
    {
      id: 'cac-q010',
      number: 10,
      tier: 'Advanced',
      subfield: 'modularity-nativism',
      topic: 'Sperber’s Proper vs. Actual Domains',
      sourceAnchor: 'Dan Sperber, "Modularity and Relevance" (1994)',
      stem: 'According to Dan Sperber (1994), why do human face-recognition modules fire automatically on simple smiley emojis `:-)` or faces in clouds?',
      options: [
        'Because the face module’s evolutionary *proper domain* is real human faces, whereas cheap perceptual trigger cues make emojis and cloud patterns fall inside its broader *actual domain*.',
        'Because natural selection explicitly evolved human brains in the Pleistocene to read smartphones.',
        'Because face perception is completely unencapsulated and controlled by conscious literary interpretation.',
        'Because emojis belong to the module’s *proper domain* while real human faces belong only to its *actual domain*.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Sperber distinguishes a module’s *proper domain* (the ancestral class of objects—real conspecific faces—for which processing conferred reproductive fitness) from its *actual domain* (every stimulus in the current environment satisfying its fast trigger heuristics). Cultural artifacts deliberately exploit *actual* domains.',
      teachingTakeaway:
        'Proper = ancestral fitness reason; Actual = everything that triggers the alarm today.',
      distractorAnalysis: {
        1: {
          trapName: 'Anachronistic Adaptationism',
          whyTempting: 'Caricatures evolutionary psychology.',
          refutation: 'Emojis are cultural inventions exploiting ancestral trigger heuristics, not ancestral selection pressures.',
        },
        2: {
          trapName: 'Encapsulation Denial',
          whyTempting: 'Ignores automaticity.',
          refutation: 'Automatic pareidolia (seeing faces in clouds/outlets despite knowing they aren’t faces) *confirms* fast encapsulated triggering!',
        },
        3: {
          trapName: 'Term Inversion',
          whyTempting: 'Swaps *proper* and *actual*.',
          refutation: 'Real faces are the *proper* (evolutionary) domain; emojis are inside the *actual* (current-trigger) domain.',
        },
      },
    },
    {
      id: 'cac-q011',
      number: 11,
      tier: 'Basic',
      subfield: 'modularity-nativism',
      topic: 'Spelke’s Core Knowledge Systems',
      sourceAnchor: 'Elizabeth Spelke & Katherine Kinzler, "Core Knowledge" (2007)',
      stem: 'Which combination accurately reflects Elizabeth Spelke’s *Core Knowledge* thesis regarding human cognitive architecture?',
      options: [
        'Infants are pure blank slates who learn object solidity only after walking at 14 months.',
        'Humans possess a small set of innate, domain-specific, evolutionarily ancient core systems (objects, goal-directed agents, number/ANS, geometry, social partners) that persist into adulthood and are shared with non-human animals.',
        'Infants are born with innate Mentalese concepts for *carburetor*, *prime integer*, and *stock market*.',
        'Core Knowledge disappears permanently by age two once children acquire English grammar.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Spelke & Kinzler (2007) argue human cognition builds on 4–5 innate, encapsulated, phylogenetically shared Core Knowledge systems—with clear signature limits (e.g., exact tracking up to 3 objects; approximate Weber-ratio discrimination for large sets)—which *persist* throughout adulthood alongside later cultural concepts.',
      teachingTakeaway:
        'Core Knowledge = 4–5 ancient, lifelong, animal-shared starter kernels (modest nativism, NOT innate carburetors!).',
      distractorAnalysis: {
        0: {
          trapName: 'Blank-Slate Empiricism',
          whyTempting: 'Extreme Piagetian caricature.',
          refutation: 'Violation-of-Expectation studies show object continuity and cohesion months before crawling or walking.',
        },
        2: {
          trapName: 'Fodorian Radical Nativism',
          whyTempting: 'Confuses Spelke with Fodor (1975/1981).',
          refutation: 'Spelke explicitly denies that cultural/mathematical concepts like *carburetor* or *exact large integers* are innate.',
        },
        3: {
          trapName: 'Disappearance Myth',
          whyTempting: 'Assumes higher concepts erase earlier systems.',
          refutation: 'Adults continue using Core Knowledge (e.g., Approximate Number System ratio estimation) under speeded non-counting conditions!',
        },
      },
    },
    {
      id: 'cac-q012',
      number: 12,
      tier: 'Basic',
      subfield: 'modularity-nativism',
      topic: 'Piaget vs. Baillargeon’s Violation-of-Expectation (VoE)',
      sourceAnchor: 'Renée Baillargeon, Elizabeth Spelke & Stanley Wasserman (1985)',
      stem: 'In Baillargeon’s classic 1985 *drawbridge* Violation-of-Expectation experiment, why did 5-month-old infants look significantly longer at the 180-degree rotation event—and what did this show against Piaget?',
      options: [
        'Infants simply liked fast-moving 180-degree screens better regardless of whether a hidden block was present.',
        'Infants represented the hidden block’s continued existence and solidity behind the screen (looking longer when the screen seemed to pass impossibly through it), proving Piaget’s 8–9-month manual-search failure reflected *motor/planning limits*, not absent object permanence.',
        'Infants already possessed the verbal concept *geometry* and explained the trick to experimenters.',
        'It confirmed Piaget’s claim that infants have zero mental representation of occluded objects before 9 months.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Control infants who habituated without the hidden block did *not* show a preference for the 180-degree rotation—ruling out raw motion preference. Looking longer specifically when a solid block was hidden behind the screen demonstrated competence in *object permanence and solidity* months before infants succeed at Piagetian manual cloth-removal (A-not-B).',
      teachingTakeaway:
        'Competence vs. Performance: VoE looking-time bypasses immature manual reaching to reveal 3.5–5-month object permanence!',
      distractorAnalysis: {
        0: {
          trapName: 'Missing Control Fallacy',
          whyTempting: 'Raises a standard methodological objection.',
          refutation: 'Baillargeon specifically ran the *no-block control group*—without the hidden block, infants looked longer at the *shorter* 112-degree familiar stopping angle, the exact opposite!',
        },
        2: {
          trapName: 'Verbal Over-Attribution',
          whyTempting: 'Exaggerates infant skills.',
          refutation: '5-month-olds are pre-verbal and rely on implicit Core Knowledge, not explicit geometric vocabulary.',
        },
        3: {
          trapName: 'Conclusion Inversion',
          whyTempting: 'Swaps the winner.',
          refutation: 'Baillargeon’s drawbridge study is the landmark *refutation* of Piaget’s timeline for object permanence.',
        },
      },
    },
    {
      id: 'cac-q013',
      number: 13,
      tier: 'Advanced',
      subfield: 'modularity-nativism',
      topic: 'Carey’s Quinian Bootstrapping & Expressive Power',
      sourceAnchor: 'Susan Carey, The Origin of Concepts (2009), Ch. 8 & 11',
      stem: 'How does Susan Carey’s *Quinian Bootstrapping* explain how children acquire natural-number concepts (like SEVEN) that exceed the expressive power of innate Core Knowledge?',
      options: [
        'Children are born with an innate Mentalese symbol for every natural number from 1 to infinity.',
        'Children memorize an initially uninterpreted external placeholder list ("one, two, three, four..."), anchor 1–3 to Core Parallel Individuation, and use analogical mapping and inductive inference to induce the *Cardinal Principle* (+1 successor rule).',
        'Children extract exact integer arithmetic purely by running unsupervised pixel-clustering over raw retinal images without language.',
        'Children learn numbers strictly by testing explicit hypotheses already formulated in terms of SEVEN.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Carey shows *subset-knowers* (1-, 2-, and 3-knowers) map initial count-list words onto Core Knowledge object files (max 3), while treating higher words ("four, five, six") as uninterpreted placeholders. Around age 3.5, children inductively leap to the *Cardinal Principle*—connecting serial order in the count list to adding one individual—creating genuinely new expressive power.',
      teachingTakeaway:
        'Empty verbal placeholders + Core Knowledge anchors (1–3) + inductive leap = brand-new expressive power!',
      distractorAnalysis: {
        0: {
          trapName: 'Fodorian Nativism',
          whyTempting: 'Explains expressive power by denying learning.',
          refutation: 'Empirical subset-knower stages (children know *two* for months before *three* or *four*) disconfirm simultaneous innate integers.',
        },
        2: {
          trapName: 'Pure Empiricism',
          whyTempting: 'Sounds like modern ML.',
          refutation: 'Anumeric adults (e.g., Pirahã) with normal vision yet no linguistic count list fail exact large-set matching—showing symbolic scaffolding is essential.',
        },
        3: {
          trapName: 'Fodor’s Circularity Trap',
          whyTempting: 'Misses why Carey invented bootstrapping!',
          refutation: 'Testing hypotheses *framed in SEVEN* presupposes already having SEVEN—Carey’s whole point is bootstrapping *without* hypothesis-testing in the target concept.',
        },
      },
    },
    {
      id: 'cac-q014',
      number: 14,
      tier: 'Intermediate',
      subfield: 'modularity-nativism',
      topic: 'Prinz’s Concept Neo-Empiricism (Proxytypes)',
      sourceAnchor: 'Jesse Prinz, Furnishing the Mind (2002)',
      stem: 'In Jesse Prinz’s *Proxytype Theory* (*Furnishing the Mind*, 2002), what *is* a concept, and what is the sharpest challenge facing his Neo-Empiricism?',
      options: [
        'A concept is an amodal Mentalese symbol wholly disconnected from sensory cortex; its main challenge is sensory overload.',
        'A concept is a context-specific perceptual representation (*proxytype*) recruited into working memory from modality-specific sensory/motor stores; its sharpest challenge is accounting for *abstract concepts* (like JUSTICE, NEGATION, or ENTROPY) without sneaking in amodal symbols.',
        'A concept is an unlearned Platonic Form recalled from a disembodied soul; its main challenge is Kim’s Pairing Problem.',
        'A concept is identical to an English dictionary entry; its main challenge is translation.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Building on Barsalou’s *Perceptual Symbol Systems*, Prinz argues thinking recruits context-tailored *perceptual proxytypes* (sights, sounds, motor schemas) plus Fodorian causal covariation for reference. Critics (Machery, Dove, Mahon & Caramazza) object that abstract/logical concepts (*democracy, prime number, not*) lack perceptual feature profiles and may require amodal machinery.',
      teachingTakeaway:
        'Prinz: Concepts = context-recruited *perceptual proxytypes*. Achilles’ heel = abstract & logical concepts!',
      distractorAnalysis: {
        0: {
          trapName: 'Amodal Rationalism Swap',
          whyTempting: 'Describes Fodor’s LoT, Prinz’s main opponent.',
          refutation: 'Prinz explicitly *rejects* amodal Mentalese symbols in favor of modality-specific perceptual grounding.',
        },
        2: {
          trapName: 'Wrong Tradition',
          whyTempting: 'Uses philosophical terms.',
          refutation: 'Prinz is a naturalistic cognitive neuroscientist/empiricist, not a Platonic dualist.',
        },
        3: {
          trapName: 'Linguistic Reduction',
          whyTempting: 'Confuses public words with mental concepts.',
          refutation: 'Prinz attributes perceptual proxytypes to pre-linguistic infants and animals too.',
        },
      },
    },
    {
      id: 'cac-q015',
      number: 15,
      tier: 'Intermediate',
      subfield: 'modularity-nativism',
      topic: 'Poverty of the Stimulus & Structure Dependence',
      sourceAnchor: 'Noam Chomsky (1965); Jerry Fodor, The Language of Thought (1975)',
      stem: 'How does Chomsky’s auxiliary-fronting test ("Is the boy who *is* tall happy?" vs. "*Is* the boy who tall is happy?") support the *Poverty of the Stimulus* argument?',
      options: [
        'Children frequently make linear-order errors ("Is the boy who tall is happy?") until age twelve when corrected by grammar teachers.',
        'Even though nested relative-clause questions are rare in child-directed speech, children never entertain the simpler *linear* rule ("move the first ‘is’")—pointing to an innate bias toward *hierarchical structure-dependence*.',
        'It proves children learn syntax exclusively by memorizing exact word-for-word sentences.',
        'It shows English grammar violates Evans’s Generality Constraint.',
      ],
      correctIndex: 1,
      correctExplanation:
        'A purely unbiased statistical learner exposed mostly to simple sentences ("The boy is tall → Is the boy tall?") has far simpler evidence for the linear rule "move the leftmost auxiliary" than for hierarchical tree-movement. Yet children never produce *"Is the boy who tall is happy?"*, motivating innate structure-dependent biases.',
      teachingTakeaway:
        'Rare complex evidence + zero linear-rule mistakes = innate bias toward *hierarchical syntactic trees*.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Falsehood',
          whyTempting: 'Sounds plausible that kids make silly mistakes.',
          refutation: 'Crain & Nakayama (1987) famously tested children and found *zero* linear-fronting errors of that kind!',
        },
        2: {
          trapName: 'Rote-Memory Myth',
          whyTempting: 'Ignores linguistic productivity.',
          refutation: 'Children immediately generalize to novel words and sentences never previously heard.',
        },
        3: {
          trapName: 'Irrelevant Constraint',
          whyTempting: 'Imports an unrelated concept.',
          refutation: 'Syntax structure-dependence *supports* systematic recombination, aligning with rather than violating Generality.',
        },
      },
    },
    {
      id: 'cac-q016',
      number: 16,
      tier: 'Expert',
      subfield: 'modularity-nativism',
      topic: 'Barrett & Kurzban on Functional Specialization vs. Fodorian Encapsulation',
      sourceAnchor: 'H. Clark Barrett & Robert Kurzban, "Modularity in Cognition: Framing the Debate" (Psychological Review, 2006)',
      stem: 'How do H. Clark Barrett and Robert Kurzban (2006) reframe evolutionary modularity to deflect critiques aimed at Fodor’s 1983 checklist?',
      options: [
        'They define modularity strictly as *functional specialization* (informationally segregated computational processes shaped by selection for specific input criteria) rather than requiring Fodor’s peripheral properties like *shallow outputs* or *absolute encapsulation*.',
        'They claim evolutionary modules have no input criteria and process random noise identically.',
        'They abandon modularity completely and endorse Fodor’s First Law.',
        'They argue only visual edge detection in V1 counts as modular in evolutionary psychology.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Barrett & Kurzban (2006) argue critics attack a strawman by holding evolutionary psychology to Fodor’s 1983 *peripheral* checklist (fixed local anatomy, zero central access, strict encapsulation). In biology, *functional specialization* with enzymatic-like access criteria—not Fodor’s full 9-item list—captures genuine evolved modularity.',
      teachingTakeaway:
        'Barrett & Kurzban: Evolutionary modularity = *functional specialization*, NOT Fodor’s rigid 1983 sensory checklist.',
      distractorAnalysis: {
        1: {
          trapName: 'Self-Contradiction',
          whyTempting: 'Uses technical jargon.',
          refutation: 'Functional specialization *depends* on specific formal input conditions.',
        },
        2: {
          trapName: 'Side Swap',
          whyTempting: 'Confuses critics with defenders.',
          refutation: 'Barrett & Kurzban are leading *defenders* of evolutionary Massive Modularity.',
        },
        3: {
          trapName: 'Peripheral Restriction',
          whyTempting: 'Describes Fodor, not Barrett–Kurzban.',
          refutation: 'Restricting modularity to V1 is the *anti-massive-modularity* stance.',
        },
      },
    },
    {
      id: 'cac-q017',
      number: 17,
      tier: 'Expert',
      subfield: 'modularity-nativism',
      topic: '2023–2026 Frontier: Mixture-of-Experts (MoE) AI & Fodor’s Input Problem',
      sourceAnchor: 'Fodor (2000); Contemporary Sparse MoE Transformer Architectures (2023–2026)',
      stem: 'Why does Fodor’s (2000) *Input/Routing Objection* to Massive Modularity map directly onto the architecture of modern sparse *Mixture-of-Experts (MoE)* LLMs?',
      options: [
        'Because MoE models rely on a learned *gating/routing network* that inspects every incoming token representation and dispatches it to specialized expert subnetworks—raising the exact Fodorian question of whether global domain intelligence already resides in the *router* rather than purely inside isolated experts.',
        'Because MoE models contain biological hippocampal place cells wired to human eyeballs.',
        'Because MoE models execute zero matrix multiplications during inference.',
        'Because Fodor invented Mixture-of-Experts transformers in 1983.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Sparse MoE architectures split computation across specialized expert FFNs—resembling modular specialists—yet require a global *router/gating network* sitting upstream on every token’s hidden state. Like Fodor’s hospital triage nurse, if the learned router already encodes cross-domain relevance, modularity wasn’t achieved *without* a central generalist layer!',
      teachingTakeaway:
        'MoE gating router = exact silicon twin of Fodor’s 2000 *Triage/Input Routing* dilemma!',
      distractorAnalysis: {
        1: {
          trapName: 'Biological Fabrication',
          whyTempting: 'Mentions real brain areas.',
          refutation: 'MoE transformers are artificial neural networks, not biological wetware.',
        },
        2: {
          trapName: 'Technical Falsehood',
          whyTempting: 'Nonsense.',
          refutation: 'Both the router and selected experts perform dense matrix multiplications.',
        },
        3: {
          trapName: 'Chronology Blunder',
          whyTempting: 'Fodor wrote in 1983/2000.',
          refutation: 'Mixture-of-Experts originated with Jacobs, Jordan, Nowlan & Hinton (1991) and scaled in modern transformers (Shazeer et al. 2017; Fedus et al. 2022).',
        },
      },
    },
    {
      id: 'cac-q018',
      number: 18,
      tier: 'Advanced',
      subfield: 'modularity-nativism',
      topic: '2022–2026 Frontier: Spelke Core Knowledge vs. Video Foundation Models',
      sourceAnchor: 'Spelke (2022); IntPhys / Baby Intuitions Benchmark (BIB) Studies',
      stem: 'What striking divergence has emerged in 2022–2026 benchmarks comparing human infants (Spelke Core Knowledge) against self-supervised Vision-Language/Video Models on *IntPhys* and *Baby Intuitions Benchmark (BIB)*?',
      options: [
        'Passive video models master infant-level goal-directed agency and occluded-object solidity effortlessly after watching 10 minutes of video.',
        'While video models excel at surface visual texture prediction, models trained without Core-Knowledge-like architectural priors struggle on *object permanence through long occlusion* and *efficient goal-directed agency*—highlighting a massive sample-efficiency and inductive-bias gap.',
        'Human infants fail BIB completely until they learn Python programming.',
        'Video models automatically invent Carey’s Cardinal Principle for integers without language tokens.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Studies comparing infants against deep generative/predictive video networks (e.g., Piloto et al., Gandhi et al. *BIB*, *IntPhys*) find that humans acquire robust object cohesion, solidity, and agent rationality within months on minimal data, whereas passive pixel-prediction models routinely struggle with multi-step invisible occlusion and *rational-goal inference* unless equipped with object-centric/relational inductive biases.',
      teachingTakeaway:
        'Core Knowledge benchmarks (*BIB*, *IntPhys*) expose the *inductive-bias & sample-efficiency gap* between infants and passive video models.',
      distractorAnalysis: {
        0: {
          trapName: 'Hype Overstatement',
          whyTempting: 'Assumes modern video AI solves everything.',
          refutation: 'Goal-directed agency rationality (*BIB*) and long-occlusion physics remain acute failure modes for ungrounded video models.',
        },
        2: {
          trapName: 'Absurd Timeline',
          whyTempting: 'Joke option.',
          refutation: 'Infants pass looking-time BIB tasks at 11 months of age!',
        },
        3: {
          trapName: 'Bootstrapping Misattribution',
          whyTempting: 'Mixes Carey’s math learning with passive video.',
          refutation: 'Even humans require symbolic count-list placeholders for Carey’s Cardinal Principle.',
        },
      },
    },
    {
      id: 'cac-q019',
      number: 19,
      tier: 'Intermediate',
      subfield: 'modularity-nativism',
      topic: 'Fodorian Systematicity & Language of Thought',
      sourceAnchor: 'Jerry Fodor & Zenon Pylyshyn, "Connectionism and Cognitive Architecture" (Cognition, 1988)',
      stem: 'How does the *Systematicity* of thought support Fodor’s *Language of Thought (LoT)* hypothesis?',
      options: [
        'Because if a thinker can entertain *"The dog chases the cat,"* she can intrinsically entertain *"The cat chases the dog"*—best explained by *combinatorial syntactic symbols* swapped across grammatical slots rather than unstructured holistic states.',
        'Because human thoughts follow strict alphabetical order in long-term memory.',
        'Because infants always speak grammatically perfect Latin before English.',
        'Because systematicity proves informational encapsulation fails in early vision.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Fodor & Pylyshyn (1988) argue cognitive capacities come in symmetric clusters: nobody can understand *John loves Mary* without being architecturally able to understand *Mary loves John*. Combinatorial Mentalese syntax—constituent symbols (*John, Mary, loves*) placed in structural roles—explains systematicity as a built-in architectural necessity.',
      teachingTakeaway:
        'Think "John loves Mary" → guaranteed ability to think "Mary loves John" = combinatorial Mentalese syntax!',
      distractorAnalysis: {
        1: {
          trapName: 'Literalism Error',
          whyTempting: 'Sounds "systematic."',
          refutation: 'Systematicity concerns *recombinatorial structural relations*, not alphabetical filing.',
        },
        2: {
          trapName: 'Absurd Linguistics',
          whyTempting: 'Nonsense.',
          refutation: 'Mentalese is an internal neural representational language, not Latin.',
        },
        3: {
          trapName: 'Wrong Target',
          whyTempting: 'Mixes LoT with encapsulation.',
          refutation: 'Systematicity supports *combinatorial symbol structure*, compatible with modular input systems.',
        },
      },
    },
    {
      id: 'cac-q020',
      number: 20,
      tier: 'Advanced',
      subfield: 'modularity-nativism',
      topic: 'A-not-B Error: Piaget vs. Dynamic Systems & Inhibitory Control',
      sourceAnchor: 'Jean Piaget (1954); Adele Diamond (1985); Esther Thelen & Linda Smith (1994)',
      stem: 'In Piaget’s famous *A-not-B* task, a 9-month-old watches a toy hidden repeatedly at location A (and retrieves it), then clearly watches it hidden at location B—yet *still* reaches back to A! How do modern developmentalists (Diamond; Baillargeon) interpret this error against Piaget?',
      options: [
        'Infants suffer from a total absence of object permanence until age two.',
        'Infants often *look* straight at location B while their hand reaches to A—showing they *know* the toy is at B, yet immature prefrontal *inhibitory motor control* fails to override the prepotent reaching habit to A.',
        'Infants want to trick the experimenter as part of early Machiavellian deception.',
        'Location B triggers Fodor’s Input-Routing Problem in the visual cortex.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Adele Diamond and Baillargeon showed that infants frequently *stare directly at B* even as their hand habitually reaches to A! Thus A-not-B exposes a dissociation between intact *spatial/object representation* and immature *prefrontal inhibitory executive control* (plus motor-memory attractors emphasized by Thelen & Smith).',
      teachingTakeaway:
        'Eyes look at B, hand reaches to A → intact object representation + immature prefrontal motor inhibition!',
      distractorAnalysis: {
        0: {
          trapName: 'Piagetian Overreach',
          whyTempting: 'That’s Piaget’s original inference!',
          refutation: 'Looking-at-B dissociation and VoE studies refute the "zero object permanence" reading.',
        },
        2: {
          trapName: 'Premature ToM',
          whyTempting: 'Playful alternative.',
          refutation: '9-month-olds are not performing deliberate deceptive feints in A-not-B.',
        },
        3: {
          trapName: 'Wrong Concept',
          whyTempting: 'Drops a Fodor buzzword.',
          refutation: 'A-not-B is an executive motor-inhibition / habit-perseveration bottleneck, not a module-routing regress.',
        },
      },
    },

    // =========================================================================
    // SUBFIELD 2: concepts-cognitive-penetrability (Questions 21..40)
    // =========================================================================
    {
      id: 'cac-q021',
      number: 21,
      tier: 'Basic',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Rosch’s Prototype Theory & Basic-Level Advantage',
      sourceAnchor: 'Eleanor Rosch et al., "Basic Objects in Natural Categories" (1976)',
      stem: 'In Eleanor Rosch’s taxonomy of natural categories (*furniture → chair → rocking chair*, *animal → dog → beagle*), what characterizes the **basic level** (*chair*, *dog*)?',
      options: [
        'It is the highest, most abstract superordinate level (*furniture*, *animal*), learned first by toddlers.',
        'It is the intermediate level maximizing within-category feature overlap and between-category distinctiveness—named earliest by children, verified fastest, and sharing a unified perceptual silhouette.',
        'It is the narrowest subordinate level (*rocking chair*, *beagle*) containing the fewest shared features.',
        'It is defined strictly by classical necessary-and-sufficient Latin taxonomic rules.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Rosch et al. (1976) showed that *basic-level* categories (*dog, chair, car, hammer*) sit at the informational sweet spot: superordinates (*furniture*) share too few visual/motor features to draw a composite silhouette, while subordinates (*rocking chair*) add minimal extra distinctiveness over *chair*. Hence basic-level terms are acquired first and verified fastest.',
      teachingTakeaway:
        'Basic level (*chair*, *dog*) = Goldilocks sweet spot of visual silhouette, motor affordance, and early word learning.',
      distractorAnalysis: {
        0: {
          trapName: 'Superordinate Trap',
          whyTempting: 'Mistakes "basic" for "most fundamental/broad."',
          refutation: 'Superordinates (*furniture*) actually lack a common shape and are learned *later* than basic-level words (*chair*).',
        },
        2: {
          trapName: 'Subordinate Confusion',
          whyTempting: 'Confuses specificity with salience.',
          refutation: 'Subordinates (*beagle*) actually share *more* features internally, yet low between-category contrast vs. other dogs makes them less efficient than *dog*.',
        },
        3: {
          trapName: 'Classical Reversal',
          whyTempting: 'Reverts to Classical Theory.',
          refutation: 'Rosch’s basic level is an empirical *prototype/cue-validity* finding, not classical Aristotelian definitions.',
        },
      },
    },
    {
      id: 'cac-q022',
      number: 22,
      tier: 'Intermediate',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Armstrong, Gleitman & Gleitman on Typicality vs. Definitions',
      sourceAnchor: 'Sharon L. Armstrong, Lila R. Gleitman & Henry Gleitman, "What Some Concepts Might Not Be" (Cognition, 1983)',
      stem: 'Why did Armstrong, Gleitman & Gleitman’s (1983) discovery that subjects rate *3* as a "better/more typical odd number" than *447* shake Prototype Theory?',
      options: [
        'Because it proved 447 is mathematically even.',
        'Because *ODD NUMBER* unambiguously has a crisp classical definition (`2n + 1` with zero graded boundaries)—proving typicality ratings reflect *heuristic identification/familiarity*, NOT that concepts lack exact non-graded cores!',
        'Because it proved children learn *447* via Quinian bootstrapping before *3*.',
        'Because it showed *odd number* is an innate perceptual proxytype.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Roschians initially inferred from typicality gradients (*robin > penguin*) that categories have fuzzy, non-definitional prototype cores. Armstrong, Gleitman & Gleitman demolished that inference by showing subjects give *identical* graded typicality and RT curves for *even number*, *odd number*, *square*, and *female*—all of which subjects *simultaneously endorse* as all-or-none definitions!',
      teachingTakeaway:
        'Typicality of *3 > 447* for ODD NUMBER proves *prototypes = identification heuristics*, NOT *concept cores*!',
      distractorAnalysis: {
        0: {
          trapName: 'Absurd Math',
          whyTempting: 'Nonsense.',
          refutation: 'Every participant knew 447 is strictly 100% odd—that’s the whole paradox!',
        },
        2: {
          trapName: 'Developmental Detour',
          whyTempting: 'References Carey.',
          refutation: 'The 1983 study tested adults’ typicality judgments on well-defined concepts.',
        },
        3: {
          trapName: 'Empiricist Stretch',
          whyTempting: 'Uses Prinz’s term.',
          refutation: 'Armstrong et al. support *dual/definitional cores*, opposing pure similarity empiricism.',
        },
      },
    },
    {
      id: 'cac-q023',
      number: 23,
      tier: 'Intermediate',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Prototype vs. Exemplar Theory on Bimodal Categories',
      sourceAnchor: 'Douglas Medin & Marguerite Schaffer (1978); Robert Nosofsky (1986)',
      stem: 'Suppose Category X consists exclusively of items that are either *tiny & white* OR *huge & black* (never medium & gray). How do *Prototype Theory* and *Exemplar Theory* diverge when shown a *medium & gray* probe item?',
      options: [
        'Both theories immediately classify medium-gray as the single best member of Category X.',
        'Prototype Theory averages the features into a *medium-gray* summary prototype and falsely rates the unseen probe highly typical; Exemplar Theory computes similarity to stored individual instances and rightly rejects medium-gray as dissimilar to every stored exemplar.',
        'Exemplar Theory averages all items into medium-gray; Prototype Theory remembers every single tiny-white item individually.',
        'Neither theory makes any categorization prediction about visual features.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Because simple additive prototypes compute a single *central tendency* across all instances, bimodal or correlated clusters collapse into a nonexistent "average" middle! Exemplar Theory stores actual encountered items, preserving within-category feature correlations (*tiny ↔ white*, *huge ↔ black*) and rejecting non-matching hybrids.',
      teachingTakeaway:
        'Bimodal test: Prototype averages to an unseen middle (*medium-gray*); Exemplars preserve correlations (*tiny-white* vs. *huge-black*)!',
      distractorAnalysis: {
        0: {
          trapName: 'Over-Generalization',
          whyTempting: 'Treats Prototype and Exemplar as behaviorally identical.',
          refutation: 'Preserving correlated bimodal clusters is the classic empirical advantage of Exemplar models over linear Prototypes.',
        },
        2: {
          trapName: 'Theory Swap',
          whyTempting: 'Swaps the definitions of Prototype and Exemplar.',
          refutation: 'Summary central-tendency = *Prototype*; stored individual instances = *Exemplar*.',
        },
        3: {
          trapName: 'Total Denial',
          whyTempting: 'Wrong.',
          refutation: 'Both are mathematical feature-similarity models of categorization.',
        },
      },
    },
    {
      id: 'cac-q024',
      number: 24,
      tier: 'Intermediate',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Theory-Theory & Keil’s Transformation Studies',
      sourceAnchor: 'Frank Keil, Concepts, Kinds, and Cognitive Development (1989); Gopnik & Meltzoff (1997)',
      stem: 'In Frank Keil’s (1989) transformation experiments, why do children say a raccoon painted with a white stripe and given smelly glands is *still a raccoon*, whereas a coffeepot melted and reshaped to hold birdseed *becomes a birdfeeder*?',
      options: [
        'Because children use pure perceptual similarity for animals and pure biological DNA for coffeepots.',
        'Because concepts are embedded in domain-specific *causal theories* (*Theory-Theory*): biological kinds are governed by hidden internal essence/origin, whereas artifacts are governed by intended functional design.',
        'Because children have stronger prototypes for coffeepots than for raccoons.',
        'Because Fodorian modules block children from seeing white paint.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Keil’s transformation studies directly refuted pure surface-similarity theories (Prototypes/Exemplars): the painted animal is 100% perceptually identical to a skunk, yet children above ~6–7 insist it remains a *raccoon* because folk biology embeds a causal-essentialist theory (internal heritage/offspring). Conversely, folk artifact theory defines tools by *human intended function*, so functional remodeling changes kind!',
      teachingTakeaway:
        'Painted raccoon = still raccoon (biological essence); remodeled coffeepot = now birdfeeder (artifact function) → Theory-Theory!',
      distractorAnalysis: {
        0: {
          trapName: 'Domain Inversion',
          whyTempting: 'Reverses the two results.',
          refutation: 'Biological essence governs natural kinds (raccoon), while intended function governs artifacts (birdfeeder).',
        },
        2: {
          trapName: 'Similarity Reduction',
          whyTempting: 'Tries to force Prototype explanations.',
          refutation: 'Perceptual similarity *favors skunk* over raccoon after the makeover—yet children *override* perceptual similarity!',
        },
        3: {
          trapName: 'Irrelevant Modularity',
          whyTempting: 'Mixes subfields.',
          refutation: 'The children *clearly see* it looks like a skunk; their conceptual theory overrides appearance.',
        },
      },
    },
    {
      id: 'cac-q025',
      number: 25,
      tier: 'Advanced',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Fodor & Lepore’s "Pet Fish" Compositionality Objection',
      sourceAnchor: 'Jerry Fodor & Ernest Lepore, "The Red Herring and the Pet Fish" (Cognition, 1996)',
      stem: 'What exactly does Fodor & Lepore’s *"Pet Fish"* argument prove against identifying concepts with prototypes?',
      options: [
        'That guppies are not genuinely fish.',
        'That prototypes fail **compositionality**: the prototype of *PET FISH* (a small, bright-orange guppy/goldfish) cannot be constructed compositionally from the prototypes of *PET* (furry mammal) and *FISH* (large silver trout)—so prototypes are non-compositional heuristic beliefs, not concepts.',
        'That humans cannot combine adjective and noun concepts at all.',
        'That *PET* and *FISH* are classical definitions without any typicality effects.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Because human thought is productive and systematic, concepts must compose so that the content of *AB* derives systematically from *A* and *B*. Yet intersecting or averaging the prototypes of *PET* (dog) and *FISH* (trout) never yields *guppy*—you only know guppies are typical *pet fish* by consulting open-ended background world knowledge *after* grasping *pet + fish* compositionally.',
      teachingTakeaway:
        'Pet Fish = Guppy ≠ avg(Dog, Trout) → Prototypes don’t compose → Prototypes ≠ Concepts!',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Nonsense',
          whyTempting: 'Joke distractor.',
          refutation: 'Guppies are obviously fish; the point is *prototypicality* doesn’t compose.',
        },
        2: {
          trapName: 'Scope Confusion',
          whyTempting: 'Misreads *modus tollens*.',
          refutation: 'Fodor & Lepore start *from the premise* that humans DO compose concepts effortlessly—proving concepts can’t be prototypes!',
        },
        3: {
          trapName: 'Theory Swap',
          whyTempting: 'Assumes rejecting prototypes restores Classical definitions.',
          refutation: 'Fodor rejects *both* prototypes and classical definitions in favor of *Informational Atomism*.',
        },
      },
    },
    {
      id: 'cac-q026',
      number: 26,
      tier: 'Expert',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Fodor’s Informational Atomism & the 1998 Locking Retreat',
      sourceAnchor: 'Jerry Fodor, Concepts: Where Cognitive Science Went Wrong (1998), Ch. 6',
      stem: 'How did Jerry Fodor try to escape *Mad-Dog Nativism* (that even CARBURETOR is innate) in *Concepts* (1998), and why do critics like Laurence & Margolis (2002) find his escape incomplete?',
      options: [
        'Fodor adopted Roschian prototypes in 1998; critics complained prototypes don’t compose.',
        'Fodor replaced innate concepts with brute *causal mind–world locking* triggered by stereotypical experiences (*carburetor* isn’t innate, it’s *non-rationally locked*); critics reply that *the Doorknob/DOORKNOB Problem* leaves completely mysterious why stereotypical cues lock onto *doorknobhood* rather than *brass* or *door-part*.',
        'Fodor concluded concepts are socially constructed in public English dictionaries; critics objected to behaviorism.',
        'Fodor conceded Carey’s Quinian bootstrapping solves all concept acquisition; critics disagreed about infants.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In 1975/1981, Fodor held primitive lexical concepts can’t be learned via hypothesis-testing, implying *Mad-Dog Nativism* (CARBURETOR is innate). In *Concepts* (1998), Fodor distinguished *innate* from *non-rationally acquired*: experiencing stereotypical doorknobs causally *locks* an empty neural symbol onto doorknobhood. Yet Laurence & Margolis (and Carey) expose the *Doorknob/DOORKNOB gap*: without mediating theories or prototypes, how does the brain select the right property to lock onto?',
      teachingTakeaway:
        '1981: Innate CARBURETOR → 1998: Brute Causal Locking → Critic’s Counter: How do you lock onto *doorknob* instead of *shiny brass*?!',
      distractorAnalysis: {
        0: {
          trapName: 'Position Reversal',
          whyTempting: 'Fodor mentions stereotypes in 1998!',
          refutation: 'Fodor admits stereotypical experiences *causally trigger* locking, while fiercely denying concepts *are* prototypes.',
        },
        2: {
          trapName: 'Anti-Fodorian Shift',
          whyTempting: 'Externalism sounds social.',
          refutation: 'Fodor’s informational atomism is *nomological mind–world causal covariation* inside Mentalese, not dictionary social conventionalism.',
        },
        3: {
          trapName: 'Anachronism',
          whyTempting: 'Carey & Fodor debated extensively.',
          refutation: 'Carey’s *Origin of Concepts* (2009) came *after* Fodor (1998) and argued *against* Fodor’s atomism!',
        },
      },
    },
    {
      id: 'cac-q027',
      number: 27,
      tier: 'Advanced',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Edouard Machery’s Concept Eliminativism vs. Pluralism',
      sourceAnchor: 'Edouard Machery, Doing Without Concepts (2009)',
      stem: 'What does Edouard Machery’s *Concept Eliminativism* in *Doing Without Concepts* (2009) actually propose?',
      options: [
        'Humans have zero thoughts, categories, or semantic memories in the brain.',
        'The umbrella term *concept* lumps together three functionally distinct, non-unifiable default memory structures—*prototypes*, *exemplars*, and *causal theories*—that fail to form a scientific natural kind (like *jade*), so psychology should eliminate *concept* in favor of those specific terms.',
        'All concepts are Fodorian unstructured atoms encoded directly in DNA.',
        'Only prototypes exist in human memory; exemplars and theories are experimental illusions.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Machery’s *Heterogeneity Hypothesis* argues prototypes, exemplars, and theories all exist and run distinct cognitive algorithms—so little generalizes across all three that *concept* lacks natural-kind unity (analogous to *jade* splitting into jadeite and nephrite). *Concept Pluralists* (Weiskopf 2009) counter that shared functional/architectural roles preserve natural-kind unity.',
      teachingTakeaway:
        'Machery doesn’t deny thoughts exist—he says *concept* is like *jade*: split it into Prototypes, Exemplars, and Theories!',
      distractorAnalysis: {
        0: {
          trapName: 'Strawman Eliminativism',
          whyTempting: 'Confuses taxonomic eliminativism with radical mind-denial.',
          refutation: 'Machery explicitly affirms prototypes, exemplars, and theories are real psychological bodies of knowledge.',
        },
        2: {
          trapName: 'Fodorian Conflation',
          whyTempting: 'Fodor is another radical concept theorist.',
          refutation: 'Fodor defends unified *Atomism*; Machery defends *Heterogeneous Eliminativism*.',
        },
        3: {
          trapName: 'Single-Structure Bias',
          whyTempting: 'Typical textbook view.',
          refutation: 'Machery’s core claim is that *all three* distinct representations coexist.',
        },
      },
    },
    {
      id: 'cac-q028',
      number: 28,
      tier: 'Intermediate',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Macpherson’s Criterion: Excluding Attention & Diachronic Learning',
      sourceAnchor: 'Fiona Macpherson, "Cognitive Penetration of Colour Experience" (2012)',
      stem: 'Suppose believing a predator hides behind the left bush causes you to shift your eyes and spatial attention leftward, enabling you to spot a camouflaged leopard you otherwise would have missed. Why does Fiona Macpherson *exclude* this from genuine **cognitive penetrability**?',
      options: [
        'Because spatial attention and eye-movement redirection merely change *which physical inputs* enter early vision, whereas genuine CP requires cognitive states to alter perceptual processing *synchronically given fixed stimulus, eyes, and attention*.',
        'Because believing a leopard is hiding is an emotion rather than a cognitive state.',
        'Because seeing a leopard counts as high-level content, which can never exist in human vision.',
        'Because cognitive penetrability can only occur when the perceiver’s eyes are completely closed.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Macpherson (2012) and Pylyshyn (1999) insist on holding fixed *external input, sensory organ orientation, and spatial/featural attention*. If beliefs only steer *where the spotlight of attention points*—like pointing a camera at a different tree—early visual processing itself remains completely encapsulated!',
      teachingTakeaway:
        'Pointing the telescope (attention) ≠ bending the glass inside the telescope (Cognitive Penetrability)!',
      distractorAnalysis: {
        1: {
          trapName: 'State Exclusion Error',
          whyTempting: 'Splits emotion from cognition.',
          refutation: 'Believing a leopard is hiding *is* a paradigmatic cognitive belief—the reason it fails CP is the *attentional mediation*, not the state type.',
        },
        2: {
          trapName: 'Content Confusion',
          whyTempting: 'Mixes Siegel’s high-level content debate.',
          refutation: 'Even if you only saw low-level orange-black spots, shifting gaze/attention still isn’t CP.',
        },
        3: {
          trapName: 'Absurd Constraint',
          whyTempting: 'Confuses perception with pure mental imagery.',
          refutation: 'CP concerns *online perceptual experience* while perceiving external stimuli.',
        },
      },
    },
    {
      id: 'cac-q029',
      number: 29,
      tier: 'Advanced',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Siegel’s Phenomenal Contrast vs. Cognitive Penetrability',
      sourceAnchor: 'Susanna Siegel, The Contents of Visual Experience (2010) & The Rationality of Perception (2017)',
      stem: 'Why can a forester *visually experience* pine trees differently from a novice (Siegel’s *Phenomenal Contrast*), yet early vision remain *synchronically cognitively impenetrable*?',
      options: [
        'Because long-term training can induce *diachronic perceptual learning*—rewiring modular pattern detectors inside early vision so they fire automatically on pine textures without consulting current beliefs online.',
        'Because foresters memorize dictionary definitions of pine trees that block retinal photoreceptors.',
        'Because phenomenal contrast proves visual experience contains zero spatial or color information.',
        'Because Siegel claims novices are completely blind to green colors.',
      ],
      correctIndex: 0,
      correctExplanation:
        'A critical boundary in perception philosophy: *high-level content* (via slow *diachronic perceptual learning*) is fully compatible with *synchronic encapsulation*! Once months of practice retune visual feature-detectors inside the module, even telling the forester "these trees are holographic plastic fakes" won’t undo the pine-Gestalt pop-out.',
      teachingTakeaway:
        'Diachronic perceptual learning rewires the module slowly; synchronic cognitive penetrability requires *online beliefs* bending perception right now.',
      distractorAnalysis: {
        1: {
          trapName: 'Absurd Physiology',
          whyTempting: 'Mentions definitions.',
          refutation: 'Dictionary definitions don’t block retinal photoreceptors.',
        },
        2: {
          trapName: 'Total Inversion',
          whyTempting: 'Misreads *high-level content*.',
          refutation: 'High-level perceptual content *adds* kind/causal representation *on top of* color and shape—it doesn’t erase them.',
        },
        3: {
          trapName: 'Caricature',
          whyTempting: 'Exaggerates novice experience.',
          refutation: 'Novices see the exact same low-level colors and needles; Siegel argues the *phenomenal Gestalt/kind* differs.',
        },
      },
    },
    {
      id: 'cac-q030',
      number: 30,
      tier: 'Advanced',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Susanna Siegel on Hijacked Experience & Epistemic Downgrade',
      sourceAnchor: 'Susanna Siegel, "Cognitive Penetrability and Perceptual Justification" (Noûs, 2012)',
      stem: 'In Susanna Siegel’s famous *Jack and Jill* case (Jack irrationally fears Jill is angry, and that fear penetrates his vision so Jill’s neutral face *looks* angry to him), why does Jack suffer **epistemic downgrade**?',
      options: [
        'Because Jill is secretly wearing an optical-illusion mask.',
        'Because Jack’s ill-founded prior belief/fear *manufactured* the very visual appearance he now cites to confirm Jill is angry—creating circular epistemic hijacking that undermines naive Phenomenal Conservatism.',
        'Because Siegel holds that *no* visual experience can ever justify any empirical belief whatsoever.',
        'Because visual facial expressions cannot be perceived without speaking English.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Under naive Phenomenal Conservatism ("if it visually seems that p, you gain prima facie justification for p"), Jack would magically bootstrap irrational paranoia into justified knowledge! Siegel argues perceptual *etiology* matters: when an ill-founded cognitive state illicitly penetrates perception, the experience loses rational standing (*epistemic downgrade*).',
      teachingTakeaway:
        'Circular hijacking: if fear paints the face angry, seeing the angry face cannot validate the fear!',
      distractorAnalysis: {
        0: {
          trapName: 'External Trick Distractor',
          whyTempting: 'Changes the etiology to external world.',
          refutation: 'Jill’s face is physically neutral; the distortion comes from Jack’s *internal* penetrating fear.',
        },
        2: {
          trapName: 'Global Skepticism Leap',
          whyTempting: 'Overstates Siegel’s conclusion.',
          refutation: 'Siegel explicitly endorses perceptual justification from unhijacked—and even reliably truth-tracking Bayesian—experiences!',
        },
        3: {
          trapName: 'Linguistic Overreach',
          whyTempting: 'Irrelevant.',
          refutation: 'Emotion recognition does not depend on English.',
        },
      },
    },
    {
      id: 'cac-q031',
      number: 31,
      tier: 'Advanced',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Firestone & Scholl’s El Greco Fallacy',
      sourceAnchor: 'Chaz Firestone & Brian J. Scholl (2014, 2016)',
      stem: 'Why does Firestone & Scholl’s **El Greco Fallacy** undermine experiments claiming wearing a heavy backpack makes hills *visually look steeper* even when subjects adjust a visible matching ramp?',
      options: [
        'Because heavy backpacks only alter auditory perception, never vision.',
        'Because if weight genuinely warped visual slant perception across the visual field, it would equally warp the *visible matching ramp* by the same angle—so the two distortions would cancel out and match at the true angle!',
        'Because participants in heavy-backpack studies actually wore astigmatic Renaissance eyeglasses.',
        'Because El Greco painted perfectly horizontal landscapes with zero human figures.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Just as astigmatism stretching El Greco’s visual world vertically would stretch his *canvas* by the exact same ratio (leaving finished portraits normal to us), a global visual slant distortion should warp *both* the hill *and* the comparison ramp. Seeing an exaggerated ramp adjustment exposes *post-perceptual judgment/response bias*, not warped visual perception!',
      teachingTakeaway:
        'Global visual warp hits *both* target and matching tool → cancels out! Residual shift = *judgment*, not *vision*.',
      distractorAnalysis: {
        0: {
          trapName: 'Wrong Modality',
          whyTempting: 'Irrelevant.',
          refutation: 'The experiments explicitly test visual hill-slant estimation.',
        },
        2: {
          trapName: 'Literal Historical Confusion',
          whyTempting: 'Takes the El Greco name literally.',
          refutation: '"El Greco" is Firestone & Scholl’s metaphor for the self-cancellation fallacy in visual matching.',
        },
        3: {
          trapName: 'Art Fact Error',
          whyTempting: 'Opposite of El Greco’s famous elongated saints.',
          refutation: 'El Greco’s figures famously *are* vertically elongated—the fallacy was claiming astigmatism explained it.',
        },
      },
    },
    {
      id: 'cac-q032',
      number: 32,
      tier: 'Intermediate',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Firestone & Scholl’s Six Pitfalls: Perception vs. Judgment',
      sourceAnchor: 'Firestone & Scholl, "Cognition Does Not Affect Perception" (BBS, 2016)',
      stem: 'In Firestone & Scholl’s (2016) critique of Delk & Fillenbaum (1965)—where participants adjusted a heart cutout against an orange-red background until it matched—which pitfall best explains why subjects matched hearts to redder backgrounds without genuinely *seeing* redder hearts?',
      options: [
        'Uncontrolled retinal cone damage from looking at heart shapes.',
        'Conflating *Perception vs. Judgment / Memory & Response Bias*: subjects’ semantic association ("hearts are red") biased their explicit matching judgment or memory-guided adjustments rather than altering online early color perception.',
        'The El Greco cancellation of heart shape against background luminance.',
        'Radial optic-nerve encapsulation failure.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Firestone & Scholl dissect classic memory-color and social-value studies under *Perception vs. Judgment* (Pitfall 2), *Demand/Response Bias* (Pitfall 3), and *Memory* (Pitfall 6): when an ambiguous color adjustment requires recalling/matching or guessing under semantic cues ("hearts = red"), post-perceptual response bias mimics perceptual tinting.',
      teachingTakeaway:
        'Always separate *how the color looks* from *what the semantic label nudges the participant’s adjustment dial to report*!',
      distractorAnalysis: {
        0: {
          trapName: 'Physiological Absurdity',
          whyTempting: 'Sounds medical.',
          refutation: 'Heart silhouettes don’t damage retinal cones.',
        },
        2: {
          trapName: 'Wrong Pitfall Application',
          whyTempting: 'Uses Firestone’s most famous term.',
          refutation: 'El Greco applies when a *uniform global visual distortion* would hit an identical comparison gauge—if *only* the heart (object-specific) turned redder while a neutral disk didn’t, El Greco cancellation wouldn’t apply (which is why Macpherson cites Delk & Fillenbaum!).',
        },
        3: {
          trapName: 'Jargon Salad',
          whyTempting: 'Sounds technical.',
          refutation: 'Not a real phenomenon in Firestone & Scholl.',
        },
      },
    },
    {
      id: 'cac-q033',
      number: 33,
      tier: 'Expert',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Macpherson’s Two-Step Indirect Cognitive Penetration',
      sourceAnchor: 'Fiona Macpherson (2012), "Cognitive Penetration of Colour Experience"',
      stem: 'How does Fiona Macpherson’s proposed **two-step (indirect) cognitive penetration** work to bypass strict direct cognitive impenetrability?',
      options: [
        'Beliefs directly reprogram V1 retinal ganglion cells during fetal development.',
        'Step 1: A cognitive belief ("bananas are yellow") activates non-perceptual *mental imagery* of yellow; Step 2: That yellow mental imagery interacts with and blends into online bottom-up visual processing of a gray banana silhouette, altering phenomenal color experience without moving the eyes.',
        'Step 1: The perceiver reads a label; Step 2: The perceiver closes both eyes and sleeps.',
        'Step 1: Spatial attention moves left; Step 2: The stimulus physically changes color.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Macpherson concedes direct belief-to-V1 pathways might not exist, yet proposes an indirect *two-step* mechanism: belief triggers sensory-format *mental imagery*, and since mental imagery shares early visual cortical machinery (Kosslyn; Pearson), it fuses synchronically with incoming perception—yielding genuine cognitive penetration!',
      teachingTakeaway:
        'Two-Step CP: Belief → Sensory Imagery → Fuses with bottom-up vision!',
      distractorAnalysis: {
        0: {
          trapName: 'Developmental Confusion',
          whyTempting: 'Confuses synchronic CP with fetal wiring.',
          refutation: 'Fetal wiring would be innate/diachronic, not synchronic two-step CP.',
        },
        2: {
          trapName: 'Offline Imagery',
          whyTempting: 'Connects imagery.',
          refutation: 'Closed-eye imagery isn’t *perceptual* fusion with an external visual stimulus.',
        },
        3: {
          trapName: 'Attention/Stimulus Violation',
          whyTempting: 'Mentions attention.',
          refutation: 'Macpherson explicitly holds *both* stimulus and attention fixed.',
        },
      },
    },
    {
      id: 'cac-q034',
      number: 34,
      tier: 'Intermediate',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Perceptual Organization: The Dalmatian Dog & Pylyshyn’s Unsee Test',
      sourceAnchor: 'Zenon Pylyshyn, "Is Vision Continuous with Cognition?" (BBS, 1999)',
      stem: 'Once someone tells you "there’s a Dalmatian dog sniffing leaves in the black-and-white blotches," the dog suddenly snaps into view—and afterward you *cannot unsee it* even if told it’s random noise. Why does Zenon Pylyshyn say this does NOT refute modular encapsulation?',
      options: [
        'Because verbal hints merely redirected *spatial/feature attention* to trigger a one-shot *bottom-up perceptual reorganization* inside early vision—proved by the fact that your beliefs cannot turn the dog *off* afterward.',
        'Because the Dalmatian illusion only works on actual dogs, never humans.',
        'Because once you see the dog, you forget the English word *Dalmatian*.',
        'Because Pylyshyn denies humans ever experience Gestalt perceptual grouping.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Pylyshyn (1999) introduces a sharp diagnostic: if cognition freely penetrated perception’s internal rules, then knowing "those spots are actually random noise" should dissolve the Dalmatian—or believing a duck-rabbit is *both* should let you see both simultaneously! Instead, cognition only nudges attentional scanpaths until early vision locks onto a stable Gestalt on its own modular terms.',
      teachingTakeaway:
        'Pylyshyn’s Unsee Test: Hint nudges attention → early vision locks Gestalt → explicit counter-belief can’t unsee it!',
      distractorAnalysis: {
        1: {
          trapName: 'Joke Option',
          whyTempting: 'Playful.',
          refutation: 'Gregory’s famous hidden Dalmatian photo is a classic human Gestalt test.',
        },
        2: {
          trapName: 'Memory Myth',
          whyTempting: 'Nonsense.',
          refutation: 'Verbal memory stays completely intact.',
        },
        3: {
          trapName: 'Gestalt Denial',
          whyTempting: 'Misreads Pylyshyn.',
          refutation: 'Pylyshyn accepts Gestalt grouping wholeheartedly—he places it *inside* the encapsulated visual module!',
        },
      },
    },
    {
      id: 'cac-q035',
      number: 35,
      tier: 'Advanced',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Concept Pluralism vs. Machery’s Eliminativism',
      sourceAnchor: 'Daniel Weiskopf, "The Plurality of Concepts" (Synthese, 2009); Edouard Machery (2009)',
      stem: 'How does Daniel Weiskopf’s **Concept Pluralism** push back against Edouard Machery’s call to eliminate the word *concept* from cognitive science?',
      options: [
        'Weiskopf agrees prototypes, exemplars, and theories are distinct computational formats, yet argues they still constitute *one legitimate functional/taxonomic kind* (concepts) because they play a unified causal role in higher cognition and coordinate systematically—just like *memory* remains a valid science despite episodic, semantic, and procedural subsystems.',
        'Weiskopf claims prototypes, exemplars, and theories are literally identical brain circuits.',
        'Weiskopf defends Cartesian substance dualism for concepts.',
        'Weiskopf agrees we should eliminate *concept* and replace it with *quark*.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Weiskopf (2009) accepts Machery’s empirical *heterogeneity* data while rejecting his *eliminativist* conclusion: scientific kinds don’t require uniform internal micro-algorithms! Just as *memory* and *gene* encompass heterogeneous sub-mechanisms unified by shared functional roles in categorization, inference, and linguistic combination, *concept* remains indispensable.',
      teachingTakeaway:
        'Heterogeneity ≠ Eliminativism! *Memory* splits into episodic/semantic/procedural without abolishing *memory*—same for *Concept Pluralism*.',
      distractorAnalysis: {
        1: {
          trapName: 'Monism Error',
          whyTempting: 'Would reject Machery’s data.',
          refutation: 'Pluralism explicitly *accepts* distinct prototype/exemplar/theory formats.',
        },
        2: {
          trapName: 'Dualist Detour',
          whyTempting: 'Unrelated.',
          refutation: 'Weiskopf works strictly within naturalistic cognitive science.',
        },
        3: {
          trapName: 'Side Swap',
          whyTempting: 'Concedes eliminativism.',
          refutation: 'Pluralism defends *retaining* the scientific category *concept*.',
        },
      },
    },
    {
      id: 'cac-q036',
      number: 36,
      tier: 'Expert',
      subfield: 'concepts-cognitive-penetrability',
      topic: '2023–2026 Frontier: VLM Cross-Attention & Bayesian Wishful Seeing',
      sourceAnchor: 'Siegel (2017); Firestone & Scholl (2016); Contemporary Multimodal VLM Research (2023–2026)',
      stem: 'When a Vision-Language Model (VLM) hallucinates a nonexistent weapon in an ambiguous photograph after receiving a leading text prompt ("Describe the threat in her hand"), which pair of philosophical frameworks best diagnoses the failure?',
      options: [
        'Spelke’s Core Knowledge + Carey’s Subset-Knowers.',
        'Macpherson’s *synchronic cognitive penetrability* (text-conditioning biasing visual cross-attention features given fixed pixel input) combined with Siegel’s *Bayesian Wishful Seeing / Epistemic Downgrade* (biased prior manufacturing confirming "visual" output).',
        'Firestone & Scholl’s El Greco cancellation + Rosch’s Basic-Level superiority.',
        'Chomsky’s Auxiliary Fronting + Morgan’s Canon.',
      ],
      correctIndex: 1,
      correctExplanation:
        'When a leading text prompt synchronically modulates multimodal attention/visual-feature readout on fixed image pixels—producing confident visual descriptions of an object that isn’t there—the VLM exhibits computational *cognitive penetration* coupled with Siegel’s *epistemic hijacking*: the prompt’s prior biases visual interpretation and returns pseudo-observational confirmation.',
      teachingTakeaway:
        'VLM prompt-induced visual hallucination = artificial *cognitive penetration* triggering Siegel’s *Epistemic Downgrade*!',
      distractorAnalysis: {
        0: {
          trapName: 'Developmental Mismatch',
          whyTempting: 'Uses real terms from Subfield 1.',
          refutation: 'Core knowledge and count-lists don’t diagnose prompt-biased visual hallucination.',
        },
        2: {
          trapName: 'Mechanism Mismatch',
          whyTempting: 'Firestone & Scholl do study perception failures.',
          refutation: 'El Greco refers to *cancellation* on visual matching tools, not text-prompt weapon hallucination.',
        },
        3: {
          trapName: 'Cross-Subfield Salad',
          whyTempting: 'Random jargon.',
          refutation: 'Neither syntax fronting nor Morgan’s Canon analyzes VLM visual bias.',
        },
      },
    },
    {
      id: 'cac-q037',
      number: 37,
      tier: 'Intermediate',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Gopnik & Meltzoff’s "Child as Scientist" Theory-Theory',
      sourceAnchor: 'Alison Gopnik & Andrew N. Meltzoff, Words, Thoughts, and Theories (1997)',
      stem: 'What central claim defines Gopnik & Meltzoff’s *"Child as Scientist"* version of Theory-Theory?',
      options: [
        'Children only memorize isolated perceptual prototypes until high school.',
        'Cognitive development uses the same causal-explanatory, evidence-driven *theory formation and revision* mechanisms as scientific revolutions—where counterevidence accumulates until children restructure core domain concepts.',
        'Children possess zero concepts before age seven.',
        'Every scientific concept is strictly innate at birth and never revises.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Gopnik & Meltzoff (1997) draw a deep continuity between infants/children and working scientists: concepts live inside causal-explanatory theories (folk physics, biology, psychology), make defeasible predictions, and undergo structural revision when anomalous experimental/play evidence accumulates.',
      teachingTakeaway:
        'Child as Scientist: Causal theories + anomaly accumulation → conceptual paradigm shifts (not mere static prototypes)!',
      distractorAnalysis: {
        0: {
          trapName: 'Prototype Reduction',
          whyTempting: 'Ignores causal theory revision.',
          refutation: 'Gopnik & Meltzoff explicitly argue prototypes cannot explain causal counterfactuals and developmental conceptual shifts.',
        },
        2: {
          trapName: 'Extreme Piagetian Caricature',
          whyTempting: 'Exaggerates.',
          refutation: 'Gopnik emphasizes toddlers already test causal hypotheses in crib play!',
        },
        3: {
          trapName: 'Rigid Fodorian Nativism',
          whyTempting: 'Gopnik contrasts her view directly against Fodor.',
          refutation: 'Static innate atoms cannot undergo genuine *theory revision*.',
        },
      },
    },
    {
      id: 'cac-q038',
      number: 38,
      tier: 'Basic',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Wittgenstein’s Family Resemblance & "Game"',
      sourceAnchor: 'Ludwig Wittgenstein, Philosophical Investigations (1953), §§66–67',
      stem: 'Why did Wittgenstein’s analysis of the concept **GAME** become the philosophical launching pad against the Classical Theory of Concepts?',
      options: [
        'Because he proved all games share exactly three necessary physical rules: a ball, a net, and two teams.',
        'Because inspecting board games, card games, ball games, and solo solitaire reveals no single essence common to all—only *"a complicated network of similarities overlapping and criss-crossing"* (*family resemblance*).',
        'Because he argued the word *game* is meaningless and should be banned from English.',
        'Because he claimed *game* is a Fodorian encapsulated input module.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In *Philosophical Investigations* §66, Wittgenstein challenges anyone to find one property shared by all games (chess, ring-around-the-rosy, Olympic tennis, solitaire): competition disappears in solitaire, skill vanishes in dice luck, amusement vanishes in grim professional matches. Instead, overlapping threads form a *family resemblance*—directly inspiring Rosch’s prototype psychology.',
      teachingTakeaway:
        'Wittgenstein’s *game*: overlapping strands like fibers in a rope—no single thread runs the whole length!',
      distractorAnalysis: {
        0: {
          trapName: 'Classical Reversal',
          whyTempting: 'Tests the exact opposite of §66.',
          refutation: 'Solitaire lacks two teams; chess lacks a ball or net.',
        },
        2: {
          trapName: 'Semantic Nihilism',
          whyTempting: 'Misreads anti-essentialism as meaninglessness.',
          refutation: 'Wittgenstein insists *game* works flawlessly in ordinary language *precisely without* crisp rigid boundaries.',
        },
        3: {
          trapName: 'Anachronism',
          whyTempting: 'Fodor wrote 30 years later.',
          refutation: 'Wittgenstein was analyzing ordinary language semantics, not neural modularity.',
        },
      },
    },
    {
      id: 'cac-q039',
      number: 39,
      tier: 'Advanced',
      subfield: 'concepts-cognitive-penetrability',
      topic: 'Gary Lupyan vs. Firestone & Scholl on Language-Modulated Vision',
      sourceAnchor: 'Gary Lupyan (2012, 2017) vs. Firestone & Scholl (2016)',
      stem: 'How does Gary Lupyan’s defense of top-down language effects on vision (e.g., hearing the word *"chair"* speeding up visual detection of chairs) clash with Firestone & Scholl’s (2016) critique?',
      options: [
        'Lupyan argues verbal labels dynamically set predictive *category-specific expectations/feature priors* that sharpen early visual sensitivity; Firestone & Scholl counter that verbal labels merely cue *feature-based attention* (Pitfall 5) or post-perceptual *recognition/judgment* (Pitfalls 2 & 6) rather than altering encapsulated visual computation.',
        'Lupyan claims blindfolding participants makes them see words; Firestone & Scholl claim words physically change light wavelengths.',
        'Both agree verbal labels have zero effect on reaction time in any psychology experiment.',
        'Lupyan defends Fodorian informational encapsulation while Firestone & Scholl defend unlimited cognitive penetrability.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Lupyan’s "label-feedback hypothesis" fits predictive coding: naming activates predictive visual feature templates reaching early perception. Firestone & Scholl counter that pre-cuing visual features ("look for chair-like contours") is textbook *feature-based attention* (input selection) or late category matching—keeping early vision’s internal mechanics strictly encapsulated.',
      teachingTakeaway:
        'Lupyan (predictive label feedback = top-down penetration) vs. Firestone–Scholl (merely feature-based attention + recognition)!',
      distractorAnalysis: {
        1: {
          trapName: 'Absurd Claims',
          whyTempting: 'Nonsense.',
          refutation: 'Neither theorist makes physically impossible claims about light wavelengths.',
        },
        2: {
          trapName: 'Data Denial',
          whyTempting: 'Confuses interpreting RT data with denying RT data.',
          refutation: 'Firestone & Scholl accept the *reaction-time speedup* data—they contest whether it proves *perceptual penetration* rather than attention/recognition!',
        },
        3: {
          trapName: 'Position Swap',
          whyTempting: 'Inverts both scholars.',
          refutation: 'Firestone & Scholl defend encapsulation; Lupyan champions top-down cognitive penetration.',
        },
      },
    },
    {
      id: 'cac-q040',
      number: 40,
      tier: 'Expert',
      subfield: 'concepts-cognitive-penetrability',
      topic: '2023–2026 Frontier: Sparse Autoencoder Features vs. Fodor vs. Machery',
      sourceAnchor: 'Fodor (1998); Machery (2009); Mechanistic Interpretability Sparse Autoencoders (2023–2026)',
      stem: 'In 2023–2026 LLM mechanistic interpretability, researchers use *Sparse Autoencoders (SAEs)* to decompose messy polysemantic neurons into monosemantic interpretable features (e.g., *"Golden Gate Bridge"*). How do Fodor (1998) and Machery (2009) frame competing interpretations of SAE features?',
      options: [
        'Fodorians note atomic monosemantic directions locked to external categories resemble *Informational Atoms*, whereas Macheryians caution that whether a network relies on memorized training *exemplars*, centroid *prototypes*, or *causal subcircuits* still reveals *heterogeneous computational kinds* rather than one uniform "concept" mechanism.',
        'Both Fodor and Machery agree Sparse Autoencoders prove human brains are made of silicon transistors.',
        'SAEs prove that concepts are classical necessary-and-sufficient English definitions.',
        'SAEs eliminate the need for any empirical testing because weights never superpose.',
      ],
      correctIndex: 0,
      correctExplanation:
        'This exact philosophical tension illuminates mechanistic interpretability: discovering clean monosemantic linear directions ("Golden Gate Bridge") excites an atomistic picture (Fodorian Mentalese symbols locked to referents), yet deeper circuit tracing reveals networks blend memorized specific examples, statistical feature averages, and local causal pathways—echoing Machery’s *Heterogeneity Hypothesis*!',
      teachingTakeaway:
        'Monosemantic SAE features echo Fodorian *atoms*; mixed exemplar/prototype/circuit computations echo Machery’s *heterogeneity*!',
      distractorAnalysis: {
        1: {
          trapName: 'Substrate Nonsense',
          whyTempting: 'Joke distractor.',
          refutation: 'Human brains are biological wetware.',
        },
        2: {
          trapName: 'Classical Projection',
          whyTempting: 'Assumes clean features = classical definitions.',
          refutation: 'SAE activations are continuous, graded scalar magnitudes, not crisp binary necessary-and-sufficient checklists.',
        },
        3: {
          trapName: 'Superposition Denial',
          whyTempting: 'Reverses why SAEs exist!',
          refutation: 'SAEs were invented *precisely because* neural weights exhibit massive polysemantic superposition.',
        },
      },
    },

    // =========================================================================
    // SUBFIELD 3: metacognition-rationality-animal (Questions 41..60)
    // =========================================================================
    {
      id: 'cac-q041',
      number: 41,
      tier: 'Basic',
      subfield: 'metacognition-rationality-animal',
      topic: 'Herbert Simon’s Satisficing & Two-Blade Scissors',
      sourceAnchor: 'Herbert A. Simon (1955, 1990)',
      stem: 'In Herbert Simon’s famous metaphor, human rational behavior is *"shaped by a scissors whose two blades are..."*—what are the two blades?',
      options: [
        'Cartesian soul and physical pineal gland.',
        'The structure of the *task environment* AND the *computational capabilities/limits* of the actor.',
        'Logical behaviorism and classical necessary-and-sufficient definitions.',
        'Type-1 visual illusions and moral disgust.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Simon (1990) wrote: *"Human rational behavior is shaped by a scissors whose two blades are the structure of task environments and the computational capabilities of the actor."* Studying either the mind’s bounds alone or abstract environment optimization alone misses how bounded agents achieve success by exploiting environmental structure.',
      teachingTakeaway:
        'Simon’s Scissors = Blade 1 (computational limits) + Blade 2 (environment structure).',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian Crossover',
          whyTempting: 'Classic dualist pair.',
          refutation: 'Simon is analyzing bounded computational decision-making, not substance dualism.',
        },
        2: {
          trapName: 'Wrong Philosophy Terms',
          whyTempting: 'Recognizable concepts from other suites.',
          refutation: 'Neither behaviorism nor definitional concepts are Simon’s scissors blades.',
        },
        3: {
          trapName: 'Arbitrary Pair',
          whyTempting: 'Random Subfield 2 terms.',
          refutation: 'Unrelated to Simon’s bounded-rationality formulation.',
        },
      },
    },
    {
      id: 'cac-q042',
      number: 42,
      tier: 'Basic',
      subfield: 'metacognition-rationality-animal',
      topic: 'Kahneman & Tversky’s Linda Conjunction Fallacy',
      sourceAnchor: 'Amos Tversky & Daniel Kahneman, "Extensional versus Intuitive Reasoning" (Psychological Review, 1983)',
      stem: 'Why do roughly 85% of participants judge *"Linda is a bank teller and is active in the feminist movement"* MORE probable than *"Linda is a bank teller,"* and which heuristic drives the error?',
      options: [
        'The *Representativeness Heuristic*: Linda’s progressive biography resembles the feminist-bank-teller stereotype more than the generic bank-teller stereotype, causing *attribute substitution* that violates the probability axiom P(A ∧ B) ≤ P(B).',
        'The *Recognition Heuristic*: participants only recognize the word *bank* and ignore *feminist*.',
        'The *El Greco Fallacy*: participants’ visual perception of the printed page stretches the second sentence.',
        'Ecological Rationality: feminist bank tellers strictly outnumber all bank tellers in reality.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Every feminist bank teller *is* a bank teller, so the conjunction cannot mathematically exceed its single constituent: P(Bank Teller ∧ Feminist) ≤ P(Bank Teller). Yet Type 1 *Representativeness* substitutes "how closely does Linda’s bio match this description?" for extensional set inclusion—producing the *Conjunction Fallacy*.',
      teachingTakeaway:
        'Linda = *Representativeness* overriding subset logic (`A ∧ B` can never be likelier than `A` alone!).',
      distractorAnalysis: {
        1: {
          trapName: 'Wrong Heuristic',
          whyTempting: 'Gigerenzer’s Recognition Heuristic is famous.',
          refutation: 'Recognition Heuristic picks whichever of two alternatives is recognized; Linda is driven by stereotype similarity (*Representativeness*).',
        },
        2: {
          trapName: 'Subfield 2 Intrusion',
          whyTempting: 'Tests cross-subfield discrimination.',
          refutation: 'El Greco applies to global visual distortions vs. matching gauges, not probability word problems.',
        },
        3: {
          trapName: 'Set-Theory Contradiction',
          whyTempting: 'Impossible.',
          refutation: 'A subset can never have more members than its superset.',
        },
      },
    },
    {
      id: 'cac-q043',
      number: 43,
      tier: 'Intermediate',
      subfield: 'metacognition-rationality-animal',
      topic: 'Gigerenzer’s Natural Frequencies vs. Base-Rate Neglect',
      sourceAnchor: 'Gerd Gigerenzer & Ulrich Hoffrage (1995); Gigerenzer & Gaissmaier (2011)',
      stem: 'How does Gerd Gigerenzer show that *base-rate neglect* in medical diagnostic problems largely vanishes without changing the underlying Bayesian math?',
      options: [
        'By replacing normalized *single-event conditional probabilities* ("5% probability...") with *natural frequencies* ("10 out of 1,000 women have cancer; 8 of those 10 test positive; 95 of the 990 healthy women test positive")—which matches evolved human frequency-counting formats.',
        'By removing false positives from the hospital problem completely.',
        'By asking participants to guess solely using the Availability Heuristic.',
        'By forcing participants to memorize Bayes’ Theorem in Latin.',
      ],
      correctIndex: 0,
      correctExplanation:
        'When physicians receive conditional percentages (1% base rate, 80% sensitivity, 9.6% false positive), ~85% fail the Bayesian posterior (~7.8%). When given identical data in *natural frequency* counts (8 true positives out of 8 + 95 total positives = 8/103), accuracy leaps dramatically because natural frequencies keep the base rate naturally built into the subgroup counts!',
      teachingTakeaway:
        'Same Bayes math, different format: *normalized percentages* hide base rates; *natural frequencies* make `8 / (8 + 95)` transparent!',
      distractorAnalysis: {
        1: {
          trapName: 'Changing the Math',
          whyTempting: 'Removing false positives would make it trivial.',
          refutation: 'The false positives remain identical (`95/990 ≈ 9.6%`); only the *representational format* changes.',
        },
        2: {
          trapName: 'Heuristic Misattribution',
          whyTempting: 'Wrong program.',
          refutation: 'Availability often worsens base-rate neglect; natural frequencies facilitate exact Bayesian computation.',
        },
        3: {
          trapName: 'Absurdity',
          whyTempting: 'Joke option.',
          refutation: 'Gigerenzer demonstrates naive adults solve natural-frequency problems *without* memorizing Bayes’ formula.',
        },
      },
    },
    {
      id: 'cac-q044',
      number: 44,
      tier: 'Intermediate',
      subfield: 'metacognition-rationality-animal',
      topic: 'Gigerenzer’s Recognition Heuristic & Less-Is-More',
      sourceAnchor: 'Daniel G. Goldstein & Gerd Gigerenzer, "Models of Ecological Rationality: The Recognition Heuristic" (Psychological Review, 2002)',
      stem: 'Why did American college students outperform German students on *"Which German city has a larger population: Munich or Bielefeld?"* in Goldstein & Gigerenzer’s study?',
      options: [
        'Because American students had higher fluid IQ scores on the Algorithmic Mind test.',
        'A *Less-is-More* effect of the **Recognition Heuristic**: Americans recognized *Munich* and did not recognize *Bielefeld*, cleanly picking the recognized city—whereas Germans recognized *both* and got tripped up by noisy, imperfectly valid extra facts!',
        'Because Americans used full multiple regression across 25 demographic variables.',
        'Because Bielefeld is actually larger than Munich and Germans forgot.',
      ],
      correctIndex: 1,
      correctExplanation:
        'When recognition correlates strongly with the criterion (larger cities appear in news more often) and an agent recognizes *only one* of two options, the **Recognition Heuristic** picks the recognized one effortlessly. Paradoxically, knowing *more* (recognizing *both* Munich and Bielefeld) disables the heuristic and forces reliance on noisier secondary cues (*Less-is-More*)!',
      teachingTakeaway:
        'Partial ignorance lets the *Recognition Heuristic* shine (*Munich* recognized, *Bielefeld* unknown → pick *Munich*)!',
      distractorAnalysis: {
        0: {
          trapName: 'IQ Misattribution',
          whyTempting: 'Tries to explain performance via intelligence.',
          refutation: 'The effect specifically reverses on *American* city pairs, where *German* students beat Americans!',
        },
        2: {
          trapName: 'Mechanism Inversion',
          whyTempting: 'Reverses Gigerenzer’s point.',
          refutation: 'Americans knew *zero* extra variables about Bielefeld—that *ignorance* drove the accuracy!',
        },
        3: {
          trapName: 'Factual Error',
          whyTempting: 'Tests city trivia.',
          refutation: 'Munich (~1.5M) is far larger than Bielefeld (~330k).',
        },
      },
    },
    {
      id: 'cac-q045',
      number: 45,
      tier: 'Advanced',
      subfield: 'metacognition-rationality-animal',
      topic: 'Stanovich’s Tripartite Mind: Autonomous vs. Algorithmic vs. Reflective',
      sourceAnchor: 'Keith E. Stanovich, Rationality and the Reflective Mind (2011)',
      stem: 'Why does Keith Stanovich split classic "System 2" into an **Algorithmic Mind** and a **Reflective Mind**?',
      options: [
        'Because standard IQ tests measure *Algorithmic* processing horsepower when instructed to solve a puzzle, yet barely correlate with *Reflective* epistemic dispositions (spontaneously noticing cognitive traps and resisting myside bias).',
        'Because the Algorithmic Mind runs exclusively on Type-1 reflexes while the Reflective Mind is located in the spinal cord.',
        'Because Stanovich claims high-IQ individuals are completely immune to cognitive biases.',
        'Because the Reflective Mind stores only rosier prototypes without concepts.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Stanovich (2011) solves *dysrationalia* ("why smart people think foolishly"): high IQ reflects *Algorithmic* efficiency (decoupling capacity once cued), whereas real-world rationality demands *Reflective Mind* dispositions (detecting the need to override Type 1, avoiding cognitive miserliness) plus accurate *Mindware* (probability/logic rules).',
      teachingTakeaway:
        'Algorithmic Mind = Engine horsepower (IQ); Reflective Mind = Driver deciding to check the gauges!',
      distractorAnalysis: {
        1: {
          trapName: 'Anatomical Nonsense',
          whyTempting: 'Mixes Type 1 autonomy.',
          refutation: 'Both Algorithmic and Reflective Minds belong to Type-2 analytic cognition; *Autonomous* is Type 1.',
        },
        2: {
          trapName: 'Exact Inversion',
          whyTempting: 'Assumes smart = rational.',
          refutation: 'Stanovich’s empirical headline is that high-IQ thinkers exhibit *just as much* myside bias and framing failure when uncued!',
        },
        3: {
          trapName: 'Subfield 2 Scramble',
          whyTempting: 'Imports prototypes.',
          refutation: 'Unrelated to Stanovich’s tripartite rationality model.',
        },
      },
    },
    {
      id: 'cac-q046',
      number: 46,
      tier: 'Intermediate',
      subfield: 'metacognition-rationality-animal',
      topic: 'Gareth Evans’s Generality Constraint',
      sourceAnchor: 'Gareth Evans, The Varieties of Reference (1982), p. 104',
      stem: 'What does Gareth Evans’s **Generality Constraint** require for a creature to possess genuine *concepts* rather than rigid sub-conceptual responses?',
      options: [
        'A creature must speak at least two human natural languages fluently.',
        'If a subject can think *a is F* and *b is G*, she must have the structural capacity to entertain every well-formed recombination (*a is G*, *b is F*) across her conceptual repertoire.',
        'Every concept must be completely immune to revision by any new empirical evidence.',
        'Perceptual states must lack spatial coordinate accuracy conditions.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Evans (1982) formalized conceptual thought as structurally recombinable: genuinely grasping the object-concept *a* and predicate-concept *F* means understanding *a* independently of *F* and *F* independently of *a*, enabling arbitrary recombinations (*Fa, Ga, Fb*). Fixed context-bound reactions fail this constraint and belong to *non-conceptual* states.',
      teachingTakeaway:
        'Generality Constraint = if you can think `Fa` and `Gb`, you can recombine them into `Ga` and `Fb`!',
      distractorAnalysis: {
        0: {
          trapName: 'Over-Linguistic Requirement',
          whyTempting: 'Conflates conceptual structure with bilingual human speech.',
          refutation: 'Evans ties conceptuality to *systematic recombinability of thought*, not fluency in two public languages.',
        },
        2: {
          trapName: 'Dogmatism Error',
          whyTempting: 'Unrelated.',
          refutation: 'Concepts can be revised empirically while remaining recombinable.',
        },
        3: {
          trapName: 'NCC Error',
          whyTempting: 'Distorts Peacocke’s Scenario Content.',
          refutation: 'Even non-conceptual perceptual scenarios possess clear spatial accuracy conditions!',
        },
      },
    },
    {
      id: 'cac-q047',
      number: 47,
      tier: 'Intermediate',
      subfield: 'metacognition-rationality-animal',
      topic: 'Peacocke’s Scenario Content',
      sourceAnchor: 'Christopher Peacocke, A Study of Concepts (1992), Ch. 3',
      stem: 'In Christopher Peacocke’s account of perception, how does **Scenario Content** represent the world without requiring concept possession?',
      options: [
        'By outputting silent English sentences into the Global Workspace.',
        'By specifying a *positioned way of filling out space* around an egocentric origin and directional axes (specifying surfaces, orientations, colors, and textures at spatial points) that is accurate or inaccurate relative to the real environment.',
        'By recording raw non-representational sensations that cannot be true, false, accurate, or illusory.',
        'By deploying McDowellian demonstrative concepts *"that shade"* for every pixel.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Peacocke (1992) models perceptual non-conceptual content via a *positioned scenario*: anchored to a bodily origin (e.g., center of chest/eyes) and axes (up/down, forward/back, left/right), every point/region in surrounding 3D space is assigned surface, color, and texture properties. If the physical room matches that spatial layout, the experience is *accurate*—no concepts needed!',
      teachingTakeaway:
        'Scenario Content = egocentric 3D spatial map with *accuracy conditions* prior to concepts!',
      distractorAnalysis: {
        0: {
          trapName: 'Carruthers/Language Swap',
          whyTempting: 'Uses inner-speech imagery.',
          refutation: 'English sentences are linguistic/conceptual, the exact opposite of Scenario Content.',
        },
        2: {
          trapName: 'Non-Intentional Qualia Trap',
          whyTempting: 'Commonly confuses "non-conceptual" with "non-representational."',
          refutation: 'Peacocke explicitly defines Scenario Content as having *objective spatial correctness/accuracy conditions*.',
        },
        3: {
          trapName: 'Conceptualist Swap',
          whyTempting: 'Mentions McDowell’s famous reply.',
          refutation: 'McDowell’s *"that shade"* is the *anti-Peacocke conceptualist* counterproposal!',
        },
      },
    },
    {
      id: 'cac-q048',
      number: 48,
      tier: 'Expert',
      subfield: 'metacognition-rationality-animal',
      topic: 'McDowell vs. Kelly on Demonstrative Concepts ("That Shade")',
      sourceAnchor: 'John McDowell (1994), Lecture III; Sean D. Kelly (2001), "Demonstrative Concepts and Experience"',
      stem: 'How does Sean Kelly (2001) dismantle John McDowell’s claim that *"that shade"* demonstrative concepts preserve conceptualism against the Fineness-of-Grain objection?',
      options: [
        'Kelly shows that genuine concepts require *re-identification stability* across time and contexts, whereas psychophysical tests prove subjects cannot re-identify exact fine-grained shades seconds after viewing—and perceived shade varies inextricably with surrounding lighting context.',
        'Kelly argues human retinas are completely colorblind.',
        'Kelly proves McDowell never read Gareth Evans.',
        'Kelly accepts *"that shade"* as a genuine concept and concludes non-conceptual content does not exist.',
      ],
      correctIndex: 0,
      correctExplanation:
        'McDowell (1994) attempted to rescue conceptualism by saying while looking at red-41 you possess the demonstrative concept *"that shade"*. Kelly (2001) applied two decisive tests: (1) *Re-identification*: wait a few seconds and humans fail to re-identify *red-41* from *red-42*, violating minimal concept persistence; (2) *Context dependence*: perceived shade shifts with surround contrast, preventing stable cross-context predication.',
      teachingTakeaway:
        'Kelly’s knockout on McDowell: If you can’t *re-identify* "that shade" 5 seconds later, it was never a real *concept*!',
      distractorAnalysis: {
        1: {
          trapName: 'Absurd Biology',
          whyTempting: 'Nonsense.',
          refutation: 'Kelly builds directly on rich human color discrimination!',
        },
        2: {
          trapName: 'Ad Hominem Nonsense',
          whyTempting: 'False.',
          refutation: 'McDowell was literally Evans’s Oxford colleague and edited *The Varieties of Reference* (1982)!',
        },
        3: {
          trapName: 'Position Inversion',
          whyTempting: 'Reverses winner.',
          refutation: 'Kelly is a leading *defender* of Non-Conceptual Content against McDowell.',
        },
      },
    },
    {
      id: 'cac-q049',
      number: 49,
      tier: 'Expert',
      subfield: 'metacognition-rationality-animal',
      topic: 'Heck & Speaks: State vs. Content Non-Conceptualism',
      sourceAnchor: 'Richard G. Heck (2000); Jeff Speaks (2005)',
      stem: 'What crucial distinction did Richard Heck (2000) and Jeff Speaks (2005) introduce between **State Non-Conceptualism** and **Content Non-Conceptualism**?',
      options: [
        '*Content Non-Conceptualism* holds that perceptual experience has a *different kind of non-propositional content* (e.g., analog spatial scenarios); *State Non-Conceptualism* holds only that a subject can *be in* a perceptual state without *possessing* the concepts that specify its correctness conditions (even if the content itself is propositional/Russellian).',
        '*State Non-Conceptualism* applies only to citizens of sovereign nation-states; *Content Non-Conceptualism* applies to books.',
        '*Content Non-Conceptualism* denies perception has any accuracy conditions; *State Non-Conceptualism* endorses McDowell’s *"that shade"*.',
        'Both terms mean exactly the same thing and were invented by Jerry Fodor.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Heck (2000) pointed out that classic arguments (infant perception, fineness of grain) directly establish only the **State View**: a baby sees a red ball without owning concepts RED or BALL. Proving the **Content View**—that perception’s semantic structure is inherently *iconic/analog* rather than propositional—requires a separate structural argument (such as lacking predicative syntax).',
      teachingTakeaway:
        'State View = don’t need to *possess* the concepts; Content View = perception uses a *non-conceptual content format*!',
      distractorAnalysis: {
        1: {
          trapName: 'Pun Distractor',
          whyTempting: 'Wordplay on "state."',
          refutation: '"State" refers to a mental/psychological state (belief vs. perception).',
        },
        2: {
          trapName: 'Double Error',
          whyTempting: 'Distorts both halves.',
          refutation: 'Content Non-Conceptualism *affirms* accuracy conditions (Scenario Content), and State Non-Conceptualism *opposes* McDowell’s conceptualist possession requirement.',
        },
        3: {
          trapName: 'Attribution Blunder',
          whyTempting: 'Fodor looms large in Suite 06.',
          refutation: 'The State vs. Content distinction was formulated by Richard Heck (2000) and Jeff Speaks (2005).',
        },
      },
    },
    {
      id: 'cac-q050',
      number: 50,
      tier: 'Advanced',
      subfield: 'metacognition-rationality-animal',
      topic: 'Bermúdez’s Thinking Without Words: Proto-Logic vs. Intentional Ascent',
      sourceAnchor: 'José Luis Bermúdez, Thinking Without Words (2003)',
      stem: 'Where does José Luis Bermúdez (2003) draw the boundary between what non-linguistic animals *CAN* think and what strictly requires *public natural language*?',
      options: [
        'Animals cannot perform any inferences whatsoever; even basic navigation requires English syntax.',
        'Non-linguistic animals perform genuine *first-order practical and proto-logical reasoning* over world affordances (via *contraries*, *proto-conditionals*, and *success semantics*), whereas **intentional ascent**—thinking *about thoughts* as truth-evaluable representations—requires public language.',
        'Animals routinely perform *intentional ascent* and critique their own syllogisms, while failing basic foraging conditionals.',
        'Only dolphins perform *intentional ascent*, whereas humans rely strictly on non-conceptual proto-logic.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Bermúdez threads a middle path: animals aren’t blind reflex machines—they reason over non-conceptual contents using perceptual *contraries* ("not here → there") and causal *proto-conditionals* ("if alarm call, climb tree"). However, *higher-order / metarepresentational* reasoning about beliefs and truth-relations (*intentional ascent*) requires holding propositional thoughts before the mind via public linguistic vehicles.',
      teachingTakeaway:
        'World-directed *proto-logic* = no words needed; Thought-directed *intentional ascent* = needs public language!',
      distractorAnalysis: {
        0: {
          trapName: 'Davidson/Descartes Extreme',
          whyTempting: 'Donald Davidson argued all thought requires language!',
          refutation: 'Bermúdez wrote *Thinking Without Words* explicitly to *refute* Davidson’s claim that non-linguistic animals cannot think or infer.',
        },
        2: {
          trapName: 'Boundary Inversion',
          whyTempting: 'Swaps the easy and hard capacities.',
          refutation: 'First-order foraging conditionals are vastly *easier* than second-order metarepresentation (*intentional ascent*).',
        },
        3: {
          trapName: 'Absurd Reversal',
          whyTempting: 'Nonsense.',
          refutation: 'Humans obviously possess public language enabling intentional ascent.',
        },
      },
    },
    {
      id: 'cac-q051',
      number: 51,
      tier: 'Intermediate',
      subfield: 'metacognition-rationality-animal',
      topic: 'Morgan’s Canon vs. Sober’s Cladistic Parsimony',
      sourceAnchor: 'C. Lloyd Morgan (1894); Elliott Sober, "Comparative Psychology Meets Evolutionary Biology" (2005)',
      stem: 'How does Elliott Sober (2005) use **cladistic parsimony** to challenge dogmatic applications of **Morgan’s Canon**?',
      options: [
        'Sober argues evolutionary trees prove humans and chimps share zero common ancestors.',
        'When humans and a closely related primate share an identical behavioral/cognitive capacity, attributing *one shared ancestral cognitive mechanism* (even a higher one) is evolutionarily *more parsimonious* (1 evolutionary change) than denying it in chimps and positing an independent ad-hoc lower associative proxy (2 evolutionary changes).',
        'Sober argues comparative psychologists should prefer the *least* plausible psychological theory on principle.',
        'Sober concludes Morgan’s Canon mandates attributing human-level calculus to sea sponges.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Traditional psychologists treated "lower associative mechanism = always more parsimonious." Sober (2005) shows *evolutionary cladistic parsimony* counts phylogenetic character transitions, not folk simplicity: given a shared human-chimp ancestor, assuming a homologous higher cognitive mechanism requires fewer evolutionary innovations than inventing a separate lower mimic just to deny chimp minds!',
      teachingTakeaway:
        '1 shared ancestral mechanism (cladistic parsimony) beats 2 independent lower/higher mechanisms—reversing blind Morgan’s Canon!',
      distractorAnalysis: {
        0: {
          trapName: 'Biology Denial',
          whyTempting: 'Contradicts evolutionary biology.',
          refutation: 'Sober’s entire argument *rests on* shared phylogenetic common ancestry.',
        },
        2: {
          trapName: 'Methodological Caricature',
          whyTempting: 'Nonsense.',
          refutation: 'Sober defends disciplined *evolutionary* parsimony, not implausibility.',
        },
        3: {
          trapName: 'Phylogenetic Neglect',
          whyTempting: 'Ignores cladistic distance.',
          refutation: 'Sea sponges diverged >600 million years ago with no nervous system—homology arguments apply to *closely related* clades (like apes), not sponges!',
        },
      },
    },
    {
      id: 'cac-q052',
      number: 52,
      tier: 'Intermediate',
      subfield: 'metacognition-rationality-animal',
      topic: 'Kristin Andrews’s Folk Animal Psychology vs. Povinelli’s Behavior-Reading',
      sourceAnchor: 'Kristin Andrews, Do Apes Read Minds? (2012) & The Animal Mind (2020); Povinelli & Vonk (2004)',
      stem: 'How does Kristin Andrews’s **Folk Animal Psychology** dissolve the stalemate between propositional *Mindreading* and Daniel Povinelli’s *Behavior-Reading* challenge?',
      options: [
        'By rejecting a false dichotomy: social prediction in both humans and non-human animals relies pluralistically on attributing *emotions, personality traits, social norms, and teleological goals*—genuinely mentalistic social cognition that does not require formal belief-desire syllogisms.',
        'By proving chimpanzees read printed human minds via telepathy.',
        'By agreeing with Povinelli that apes never represent any mental or emotional states whatsoever.',
        'By restricting social cognition strictly to verbal false-belief Sally-Anne tests.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Povinelli & Vonk (2004) argued gaze/food-competition tasks can’t distinguish belief-attribution from learned surface behavioral rules ("approach food when eyes unobstructed"). Andrews responds that *even humans* rarely predict behavior by computing propositional belief-desire axioms—we read *traits ("he’s a bully"), emotions ("she’s furious"), and norms*, breaking the all-or-nothing belief-vs.-robot trap!',
      teachingTakeaway:
        'Andrews’s third way: *Traits, emotions, goals, and norms*—real social mentalizing without requiring formal belief syllogisms!',
      distractorAnalysis: {
        1: {
          trapName: 'Sci-Fi Absurdity',
          whyTempting: 'Joke option.',
          refutation: 'Andrews is an empirical philosopher of comparative cognition.',
        },
        2: {
          trapName: 'Concession Error',
          whyTempting: 'Mistakes Andrews for Povinelli.',
          refutation: 'Andrews explicitly *critiques* Povinelli’s restrictive behavior-reading dichotomy.',
        },
        3: {
          trapName: 'Verbal-Test Trap',
          whyTempting: 'Sally-Anne is famous in ToM.',
          refutation: 'Andrews argues verbal false-belief tasks *underestimate* pluralistic social cognition in both apes and human toddlers.',
        },
      },
    },
    {
      id: 'cac-q053',
      number: 53,
      tier: 'Advanced',
      subfield: 'metacognition-rationality-animal',
      topic: 'Carruthers vs. Proust on Macaque Opt-Out Uncertainty Paradigms',
      sourceAnchor: 'Peter Carruthers (2008) vs. Joëlle Proust (2013)',
      stem: 'When a rhesus macaque presses an "uncertain / opt-out" key on hard perceptual trials for a small guaranteed reward, how do **Peter Carruthers** and **Joëlle Proust** disagree?',
      options: [
        'Carruthers argues opt-out reflects *first-order world-uncertainty/risk sensitivity* (weak visual signal + competing action values, no metarepresentation), whereas Proust argues internal *epistemic feelings* (felt uncertainty/fluency) regulating cognitive action constitute genuine *non-conceptual procedural metacognition*.',
        'Carruthers claims monkeys possess full human propositional Mindreading; Proust claims monkeys are unconscious Skinnerian automata.',
        'Both agree the opt-out key proves monkeys speak silent English Mentalese sentences like "My belief is probably false."',
        'Proust denies the existence of epistemic feelings, while Carruthers makes epistemic feelings the basis of animal Mindreading.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Carruthers (2008) treats metacognition strictly as *second-order representation of one’s own mental state* (requiring Mindreading), reducing monkey opt-out to first-order conflict over world-directed cues. Proust (2013) splits metacognition into *analytic/metarepresentational* vs. *procedural*: non-conceptual *epistemic feelings* monitoring internal memory/perceptual feasibility already count as genuine metacognition!',
      teachingTakeaway:
        'Carruthers: Monkey feels *world cue is weak* (Type 1, not meta); Proust: Monkey feels *internal epistemic uncertainty* (procedural metacognition)!',
      distractorAnalysis: {
        1: {
          trapName: 'Total Position Swap',
          whyTempting: 'Swaps the two philosophers.',
          refutation: 'Carruthers is the *skeptic* about animal metacognition; Proust *defends* animal procedural metacognition!',
        },
        2: {
          trapName: 'Over-Attribution',
          whyTempting: 'Exaggerates both views.',
          refutation: '*Neither* attributes explicit propositional "my belief is false" sentences to macaques.',
        },
        3: {
          trapName: 'Term Inversion',
          whyTempting: 'Jumbles key terms.',
          refutation: '*Epistemic feelings* (fluency, tip-of-the-tongue, felt uncertainty) are Joëlle Proust’s signature theoretical construct.',
        },
      },
    },
    {
      id: 'cac-q054',
      number: 54,
      tier: 'Expert',
      subfield: 'metacognition-rationality-animal',
      topic: 'Carruthers’s Opacity of Mind (Interpretive Sensory-Access)',
      sourceAnchor: 'Peter Carruthers, The Opacity of Mind (Oxford UP, 2011)',
      stem: 'Under Peter Carruthers’s *Interpretive Sensory-Access (ISA)* theory in *The Opacity of Mind* (2011), which mental states ARE directly accessible to us, and which are *opaque* (known only by inward self-interpretation)?',
      options: [
        'Propositional attitudes (beliefs, desires, decisions) are directly transparent, while sensory pains and visual redness are wholly opaque.',
        '*Sensory and affective states* (visual experiences, pain, emotional arousal, inner speech) are directly accessible via Global Workspace broadcasting, whereas *non-sensory propositional attitudes* (beliefs, desires, judgments) are opaque and inferred via the Mindreading faculty interpreting behavior and sensory/inner-speech cues.',
        'Every single mental state—including pain, color experience, and inner speech—is completely invisible and inferred only by looking in a mirror.',
        'Only unconscious Type-1 reflexes are directly introspectible.',
      ],
      correctIndex: 1,
      correctExplanation:
        'A notorious exam trap! *Opacity of Mind* does NOT deny direct access to *qualia/sensory states*—in fact, global broadcasting of *sensory* experiences (visual images, feelings, inner phonological speech) supplies the very **sensory evidence** that the Mindreading faculty turns inward to *interpret* your opaque propositional attitudes ("What did I just decide and why?")!',
      teachingTakeaway:
        'Sensory/affective/inner speech = *Transparent input*; Beliefs/desires/intentions = *Opaque*, inferred via inward Mindreading!',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Inversion',
          whyTempting: 'Cartesian intuition says beliefs/thoughts are clearest.',
          refutation: 'Carruthers *inverts* Descartes: sensory states enter global broadcast; non-sensory attitudes are opaque!',
        },
        2: {
          trapName: 'Over-Extension Trap',
          whyTempting: 'Misled by the book’s title *The Opacity of Mind*.',
          refutation: 'ISA literally stands for *Interpretive SENSORY-Access*—sensory access is transparent!',
        },
        3: {
          trapName: 'Consciousness Confusion',
          whyTempting: 'Contradictory.',
          refutation: 'Unconscious reflexes are by definition outside conscious access.',
        },
      },
    },
    {
      id: 'cac-q055',
      number: 55,
      tier: 'Advanced',
      subfield: 'metacognition-rationality-animal',
      topic: 'Gigerenzer’s Bias–Variance Tradeoff ("Less-Is-More")',
      sourceAnchor: 'Gerd Gigerenzer & Henry Brighton, "Homo Heuristicus" (Topics in Cognitive Science, 2009)',
      stem: 'Mathematically, how can a simple *fast-and-frugal* heuristic (like *Take-the-Best* or *1/N* equal weighting) beat a complex multiple-regression optimizer on out-of-sample prediction?',
      options: [
        'Because simple heuristics achieve zero bias by memorizing every noise fluctuation in past data.',
        'In the **bias–variance decomposition** of prediction error, complex models with many free weights suffer huge estimation *variance* (overfitting) on small/noisy samples, whereas zero-parameter frugal heuristics accept modest *bias* while slashing *variance* dramatically.',
        'Because multiple regression violates the laws of arithmetic when sample sizes drop below 1,000.',
        'Because heuristics alter the true external world to match their predictions.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Total Out-of-Sample Error = Bias² + Variance + Noise. On training data, complex regression fits noise (low bias, high variance out-of-sample). By ignoring low-validity cues and skipping weight estimation, *Take-the-Best* or `1/N` eliminates free-parameter variance—outperforming optimization when samples are small or environments shift.',
      teachingTakeaway:
        'Complex regression = low bias, *high overfitting variance*; Frugal heuristic = slight bias, *tiny variance* → wins out-of-sample!',
      distractorAnalysis: {
        0: {
          trapName: 'Component Swap',
          whyTempting: 'Confuses bias and variance.',
          refutation: 'Memorizing past noise fluctuations is *high variance* (done by complex models), NOT zero-bias heuristics!',
        },
        2: {
          trapName: 'Math Fabrication',
          whyTempting: 'Sounds technical.',
          refutation: 'Regression is mathematically legal on small samples—it simply *overfits* out-of-sample.',
        },
        3: {
          trapName: 'Magical Realism',
          whyTempting: 'Nonsense.',
          refutation: 'Heuristics predict the world; they don’t telekinetically alter it.',
        },
      },
    },
    {
      id: 'cac-q056',
      number: 56,
      tier: 'Basic',
      subfield: 'metacognition-rationality-animal',
      topic: 'Evans & Stanovich on Defining Type 1 vs. Type 2 Processes',
      sourceAnchor: 'Jonathan Evans & Keith Stanovich, "Dual-Process Theories of Higher Cognition" (2013)',
      stem: 'In contemporary Dual-Process Theory (Evans & Stanovich 2013), what is the **true defining distinction** between Type 1 and Type 2 processing?',
      options: [
        'Type 1 is always emotionally irrational and wrong; Type 2 is always coldly logical and right.',
        'Type 1 processing is *autonomous* (runs automatically upon trigger without needing working memory); Type 2 processing requires *working-memory resources* and *cognitive decoupling* for hypothetical simulation.',
        'Type 1 runs only in the left hemisphere; Type 2 runs only in the cerebellum.',
        'Type 1 is strictly learned in university statistics classes; Type 2 is innate at birth.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Evans & Stanovich (2013) explicitly warn against conflating *architectural features* with *normative outcomes*. The defining signature of Type 1 is **autonomy** (independent of central working memory); Type 2’s signature is **cognitive decoupling** consuming finite working memory. Type 1 can be brilliantly accurate (expert skill), and Type 2 can spin elaborate rationalizations!',
      teachingTakeaway:
        'Type 1 = *Autonomous*, low WM load; Type 2 = *Cognitive decoupling*, heavy WM load (NOT "dumb vs. smart")!',
      distractorAnalysis: {
        0: {
          trapName: 'Normative Fallacy',
          whyTempting: 'Most widespread pop-science caricature of *Thinking, Fast and Slow*.',
          refutation: 'Both Type 1 and Type 2 can succeed or fail normatively.',
        },
        2: {
          trapName: 'Phrenological Myth',
          whyTempting: 'Left-brain/right-brain pop myth.',
          refutation: 'Both processing types recruit distributed bilateral cortical-subcortical networks.',
        },
        3: {
          trapName: 'Origin Inversion',
          whyTempting: 'Swaps learned vs. innate.',
          refutation: 'Type 1 includes both innate reflexes and deeply overlearned skills; Type 2 supports deliberate learning of new statistical rules.',
        },
      },
    },
    {
      id: 'cac-q057',
      number: 57,
      tier: 'Intermediate',
      subfield: 'metacognition-rationality-animal',
      topic: 'Frans de Waal’s Anthropodenial vs. Anthropomorphism',
      sourceAnchor: 'Frans de Waal, "Anthropomorphism and Anthropodenial" (Philosophical Topics, 1999)',
      stem: 'What danger does primatologist Frans de Waal diagnose with the term **anthropodenial**?',
      options: [
        'The blind, a priori refusal to recognize shared emotional or cognitive traits between humans and closely related animals, treating evolutionary continuity as unscientific.',
        'Giving names like "Coco" or "Washoe" to laboratory apes.',
        'Assuming oak trees feel moral guilt when dropping acorns.',
        'Using evolutionary biology to study chimpanzee social hierarchy.',
      ],
      correctIndex: 0,
      correctExplanation:
        'While naive *anthropomorphism* projects uniquely human cultural quirks onto animals without evidence, *anthropodenial* commits the opposite error—assuming humans sit on an evolutionary pedestal with totally unique mental mechanisms despite shared primate brains and behaviors.',
      teachingTakeaway:
        'Anthropomorphism = falsely projecting human-only traits; Anthropodenial = blindly denying shared evolutionary traits!',
      distractorAnalysis: {
        1: {
          trapName: 'Trivial Practice',
          whyTempting: 'Minor methodological convention.',
          refutation: 'Naming study animals is neither anthropodenial nor the core philosophical issue.',
        },
        2: {
          trapName: 'Hyper-Anthropomorphism',
          whyTempting: 'Describes *anthropomorphism*, the opposite error.',
          refutation: 'Projecting moral guilt onto trees is extreme *anthropomorphism*, not anthropodenial.',
        },
        3: {
          trapName: 'Methodological Soundness',
          whyTempting: 'De Waal *advocates* this.',
          refutation: 'Using evolutionary continuity in primate research is the antidote *to* anthropodenial.',
        },
      },
    },
    {
      id: 'cac-q058',
      number: 58,
      tier: 'Expert',
      subfield: 'metacognition-rationality-animal',
      topic: '2024–2026 Frontier: Buckner’s Deep Learning Empiricism & Non-Conceptual Content',
      sourceAnchor: 'Cameron Buckner, From Deep Learning to Rational Machines (Oxford UP, 2024)',
      stem: 'How does Cameron Buckner’s *From Deep Learning to Rational Machines* (2024) connect modern deep neural networks to Suite 06’s debates over **Non-Conceptual Content** and **Concept Empiricism**?',
      options: [
        'Buckner argues deep convolutional and transformer feature manifolds instantiate *domain-general, empiricist transformational abstractions* akin to Bermúdezian/Peacockean non-conceptual representations—bridging perceptual experience and rational generalization without classical innate Mentalese.',
        'Buckner argues deep networks are strictly Cartesian substance dualists implementing Fodor’s 1975 innate CARBURETOR atoms.',
        'Buckner claims neural networks cannot classify images unless programmed with explicit Aristotelian definitions.',
        'Buckner proves human vision obeys the El Greco Fallacy.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Buckner (2024) draws on philosophical empiricism (Locke, Hume, Prinz) and *Non-Conceptual Content* (Peacocke, Bermúdez) to argue deep learning’s stacked non-linear vector transformations (*transformational abstraction*) explain how continuous perceptual manifolds yield flexible categorical and quasi-rational generalization prior to explicit language.',
      teachingTakeaway:
        'Buckner (2024): Deep neural feature manifolds = computational model of empiricist *non-conceptual transformational abstraction*!',
      distractorAnalysis: {
        1: {
          trapName: 'Total Tradition Inversion',
          whyTempting: 'Uses Fodor and Descartes.',
          refutation: 'Buckner champions *Empiricism* against Fodorian radical rationalist nativism!',
        },
        2: {
          trapName: 'Classical AI Confusion',
          whyTempting: 'Describes GOFAI.',
          refutation: 'Deep neural nets famously avoid hand-coded classical definitions.',
        },
        3: {
          trapName: 'Wrong Topic',
          whyTempting: 'Drops El Greco.',
          refutation: 'El Greco is Firestone & Scholl’s perception-bias diagnostic.',
        },
      },
    },
    {
      id: 'cac-q059',
      number: 59,
      tier: 'Expert',
      subfield: 'metacognition-rationality-animal',
      topic: '2024–2026 Frontier: LLM Confidence vs. Carruthers & Proust',
      sourceAnchor: 'Carruthers (2011); Proust (2013); Contemporary LLM Calibration & Metacognition Benchmarks (2023–2026)',
      stem: 'When evaluating whether a frontier LLM exhibits genuine **metacognition** (knowing what it doesn’t know), how do **Carruthers’s Opacity/Confabulation** and **Proust’s Procedural Epistemic Feelings** separate two distinct LLM failure/success modes?',
      options: [
        'Verbalized self-reports ("I am 90% sure") frequently reflect *Carruthersian post-hoc confabulation* learned from human-preference text, whereas routing internal token-entropy/calibration signals to trigger abstention or tool verification parallels *Proustian procedural monitoring*.',
        'Both Carruthers and Proust predict LLMs have infallible Cartesian introspection over all hidden transformer weights.',
        'Verbalized LLM confidence proves LLMs share cladistic homology with rhesus macaques.',
        'LLM abstention proves Fodor’s First Law only applies to biological insects.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Empirical LLM calibration studies consistently find *verbalized confidence* is poorly calibrated and sycophantically confabulated (mirroring Carruthers’s *Opacity of Mind*—generating plausible-sounding self-interpretations from surface tokens without direct weight access!). By contrast, coupling *internal logit/hidden-state uncertainty signals* directly to cognitive control (search, tool check, abstain) implements functional *Proustian procedural monitoring*.',
      teachingTakeaway:
        'Chatty "I’m 95% confident!" = Carruthersian confabulation; Internal entropy steering verification/abstention = Proustian procedural control!',
      distractorAnalysis: {
        1: {
          trapName: 'Cartesian Fantasy',
          whyTempting: 'Assumes AI reads its own weights cleanly.',
          refutation: 'LLMs have zero privileged introspective access to their own weight matrices during forward token generation.',
        },
        2: {
          trapName: 'Cladistic Category Error',
          whyTempting: 'Invokes Sober’s concept wrongly.',
          refutation: 'Silicon AI lacks shared biological ancestry (*cladistic homology*) with primates.',
        },
        3: {
          trapName: 'Non-Sequitur',
          whyTempting: 'Random.',
          refutation: 'Fodor’s First Law concerns global central abduction.',
        },
      },
    },
    {
      id: 'cac-q060',
      number: 60,
      tier: 'Advanced',
      subfield: 'metacognition-rationality-animal',
      topic: 'Hampton’s Memory-Decline Paradigm vs. Concurrent Stimulus Conflict',
      sourceAnchor: 'Robert R. Hampton, "Rhesus Monkeys Know When They Remember" (PNAS, 2001)',
      stem: 'Why was Robert Hampton’s (2001) **delayed match-to-sample memory-decline** paradigm a critical upgrade over simple concurrent blurry-stimulus opt-out tasks in the animal metacognition debate?',
      options: [
        'Because monkeys had to choose whether to take or decline the memory test *after* the sample vanished and *before* the test choices appeared—ruling out immediate external stimulus ambiguity and isolating monitoring of *internal memory strength*.',
        'Because monkeys wrote written essays explaining why they forgot the image.',
        'Because it eliminated the guaranteed small-reward opt-out button.',
        'Because it proved monkeys possess public English syntax.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In concurrent perceptual tasks, a monkey might opt out simply because the *on-screen blurry stimulus* directly evokes a conditioned avoidance reflex. By introducing a variable delay and presenting the opt-out choice *with nothing on screen* before the test array appears, Hampton ruled out concurrent external cue conflict—forcing decisions to track internal trace strength (though Carruthers still debates whether that trace feels *world-blurry* rather than *meta-mental*).',
      teachingTakeaway:
        'Deciding to skip *before* seeing the test choices kills concurrent stimulus-conflict explanations—isolating *internal memory monitoring*!',
      distractorAnalysis: {
        1: {
          trapName: 'Absurd Fabrication',
          whyTempting: 'Joke option.',
          refutation: 'Monkeys obviously pressed touchscreen icons, not essays.',
        },
        2: {
          trapName: 'Design Error',
          whyTempting: 'Misremembers the paradigm.',
          refutation: 'The guaranteed small-reward decline icon *is* the core diagnostic probe!',
        },
        3: {
          trapName: 'Linguistic Leap',
          whyTempting: 'Conflates memory monitoring with language.',
          refutation: 'Non-verbal touchscreen memory monitoring requires zero English syntax.',
        },
      },
    },
  ],
};

export default suite;
