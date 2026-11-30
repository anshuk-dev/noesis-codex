import type { PhilosophySuite } from '../../types/philosophy.ts';

const suite: PhilosophySuite = {
  id: 'mind-intentionality-representation',
  code: '02',
  title: 'Intentionality, Content & Externalism',
  subtitle: 'Brentano’s Mark, Twin Earth, Teleosemantics & First-Person Authority',
  group: 'Philosophy of Mind',
  guideWords: 'ABOUTNESS — TWIN EARTH',
  summary:
    'How can physical states inside a skull—or tokens inside a silicon network—be *about* water, unicorns, or the future? This suite traces the architecture of mental representation from Franz Brentano’s *Mark of the Mental*, Quine’s referential opacity, Dennett’s Intentional Stance, and Searle’s original vs. derived intentionality to Phenomenal Intentionality Theory; reconstructs the externalist and naturalist revolution through Putnam’s Twin Earth, Burge’s social anti-individualism, Dretske’s indicator semantics, Fodor’s asymmetric causal dependence, and Millikan’s consumer-based teleosemantics; and resolves the paradoxes of self-knowledge—from Ryle and Shoemaker’s self-blindness to Moran’s deliberative transparency, Williamson’s anti-luminosity, McKinsey’s paradox, Stanley–Williamson intellectualism, and the Phenomenal Concepts Strategy.',
  primarySources: [
    'Franz Brentano, Psychology from an Empirical Standpoint (1874)',
    'W.V.O. Quine, Word and Object (1960); "Quantifiers and Propositional Attitudes" (1956)',
    'Daniel C. Dennett, The Intentional Stance (1987); "Real Patterns" (1991)',
    'John R. Searle, Intentionality: An Essay in the Philosophy of Mind (1983)',
    'Jerry A. Fodor, Psychosemantics (1987); A Theory of Content and Other Essays (1990)',
    'Hilary Putnam, "The Meaning of ‘Meaning’" (1975)',
    'Tyler Burge, "Individualism and the Mental" (1979); Origins of Objectivity (2010)',
    'Fred Dretske, Knowledge and the Flow of Information (1981); Explaining Behavior (1988)',
    'Ruth Garrett Millikan, Language, Thought, and Other Biological Categories (1984); "Biosemantics" (1989)',
    'Richard Moran, Authority and Estrangement: An Essay on Self-Knowledge (2001)',
    'Timothy Williamson, Knowledge and Its Limits (2000), Ch. 4 ("Anti-Luminosity")',
    'Jason Stanley & Timothy Williamson, "Knowing How" (2001)',
  ],
  etymologyLexicon: [
    {
      term: 'Intentionality (Intentio)',
      transliteration: 'Latin intentio ("stretching toward / aiming")',
      tradition: 'Scholasticism / Brentano (1874)',
      meaning:
        'The directedness or "aboutness" of mental states—their capacity to represent, refer to, or be directed upon objects or states of affairs, whether existent or non-existent.',
      source: 'Brentano, Psychology from an Empirical Standpoint (1874)',
      contrastTerm: 'Intensionality (with an "s")',
      teachingCue:
        'Intentionality with a "t" is mind-to-world aboutness; intensionality with an "s" is a logical property of linguistic contexts where co-referring terms cannot be freely substituted.',
    },
    {
      term: 'Intentional Inexistence',
      transliteration: 'German intentionale Inexistenz',
      tradition: 'Brentano / Early Phenomenology',
      meaning:
        'The status of an object as existing *within* ("in-existence") a mental act as its immanent target—explaining how one can think about Pegasus or a golden mountain without those objects existing physically.',
      source: 'Brentano (1874), Book II, Ch. 1',
      contrastTerm: 'Real Physical Existence',
      teachingCue:
        '"In-existence" does NOT mean "non-existence"—the Latin *in-* means "dwelling inside" the mental act.',
    },
    {
      term: 'Referential Opacity',
      tradition: 'Analytic Philosophy of Language & Mind',
      meaning:
        'A linguistic feature of attitude contexts ("Lois believes that ___") where substituting co-referential expressions ("Superman" / "Clark Kent") can change the truth value of the whole sentence.',
      source: 'Quine, Word and Object (1960), §30',
      contrastTerm: 'Referential Transparency (Extensionality)',
      teachingCue:
        'Opacity blocks *salva veritate* substitution and existential generalization.',
    },
    {
      term: 'Propositional Attitude',
      tradition: 'Russell / Contemporary Philosophy of Mind',
      meaning:
        'A mental state consisting of a psychological stance or mode (believing, desiring, fearing, hoping) directed toward a propositional content (that P).',
      source: 'Bertrand Russell, The Philosophy of Logical Atomism (1918)',
      contrastTerm: 'Non-propositional / Objectual Attitude',
      teachingCue:
        'Same proposition ("the train is late"), different attitude modes: believing it, fearing it, or hoping it.',
    },
    {
      term: 'Wide vs. Narrow Content',
      tradition: 'Semantic Externalism / Fodor',
      meaning:
        'Wide content individuates a mental state partly by external physical or social environments (Twin-Earth H₂O vs. XYZ); narrow content depends solely on intrinsic, internal ("in-the-head") properties.',
      source: 'Putnam (1975); Fodor, Psychosemantics (1987)',
      contrastTerm: 'Truth-conditional (Referential) Content',
      teachingCue:
        'Twin Oscar and Earth Oscar share narrow content, yet their beliefs have different wide truth-conditions.',
    },
    {
      term: 'Proper Function',
      transliteration: 'Etiological / Selected-Effects Function',
      tradition: 'Millikan’s Teleosemantics',
      meaning:
        'What a biological or representational trait is *supposed* to do because ancestral tokens of that trait were naturally selected for doing it—distinct from what it currently tends or is disposed to do.',
      source: 'Millikan, Language, Thought, and Other Biological Categories (1984)',
      contrastTerm: 'Cummins (Systemic/Dispositional) Function',
      teachingCue:
        'A defective heart still has the *proper function* of pumping blood even if it currently fails to pump.',
    },
    {
      term: 'Epistemic Transparency (Moran)',
      tradition: 'Agential Self-Knowledge',
      meaning:
        'The phenomenon whereby answering the inward question "Do I believe that P?" is settled by looking outward to the world-directed question "Is P true?"',
      source: 'Gareth Evans (1982); Richard Moran, Authority and Estrangement (2001)',
      contrastTerm: 'Empirical / Observational Self-Attribution',
      teachingCue:
        'Do not confuse Moran’s *deliberative transparency* ("Is P true?") with Descartes’ *epistemic luminosity* ("nothing in my mind is hidden from me").',
    },
    {
      term: 'Luminosity',
      tradition: 'Epistemology / Philosophy of Mind',
      meaning:
        'A condition C is luminous iff whenever C obtains, the subject is in a position to know that C obtains—a Cartesian ideal Williamson rejects via sorites margin-of-error cases.',
      source: 'Timothy Williamson, Knowledge and Its Limits (2000), Ch. 4',
      contrastTerm: 'Anti-Luminosity / Fallibilist Self-Access',
      teachingCue:
        'If you cannot distinguish feeling slightly colder at t₁ from t₂, knowledge of feeling cold cannot track the exact boundary of C.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Foundational Distinctions: Aboutness, Twin Earth & First-Person Authority',
      competency:
        'Distinguish intentionality from intensionality, articulate why Twin Earth challenges internalism, and state the asymmetry between first-person avowals and third-person observation.',
      diagnosticCheck:
        'Can explain why thinking of a unicorn does not entail unicorns exist, and why Oscar and Twin Oscar have different water-beliefs despite identical internal states.',
    },
    {
      tier: 'Intermediate',
      focus: 'Architectural Theories: Stance, Indicator Semantics, Teleosemantics & Agency',
      competency:
        'Compare Dennett’s Intentional Stance with Fodorian realism, trace how Dretske and Millikan naturalize misrepresentation, and contrast Moran’s deliberative transparency with Rylean self-observation.',
      diagnosticCheck:
        'Can diagnose why bare causal covariation triggers the Disjunction Problem and how Millikan’s consumer-side proper functions avoid it.',
    },
    {
      tier: 'Advanced',
      focus: 'Paradoxes & Formal Repairs: Opacity, Asymmetric Dependence, McKinsey & Intellectualism',
      competency:
        'Reconstruct Quine’s *de re*/*de dicto* scopal ambiguity, test Fodor’s asymmetric causal dependence against counterexamples, resolve McKinsey’s paradox via transmission failure, and evaluate Stanley–Williamson intellectualism.',
      diagnosticCheck:
        'Can explain why warrant fails to transmit from "I think water is wet" + Externalism to "H₂O exists a priori", and why Williamson’s margin-of-error principle refutes luminosity.',
    },
    {
      tier: 'Expert',
      focus: 'Research Frontiers: Phenomenal Intentionality, Swampman, PCS & LLM Grounding',
      competency:
        'Evaluate Strong vs. Weak Phenomenal Intentionality on unconscious attitudes, adjudicate Chalmers’ Master Argument against the Phenomenal Concepts Strategy, and test whether LLMs possess derived or world-grounded representational content.',
      diagnosticCheck:
        'Can formulate a research-grade defense or critique of whether next-token prediction in deep neural networks satisfies varitel/consumer teleosemantics or merely instantiates derived as-if intentionality.',
    },
  ],
  coreConcepts: [
    {
      id: 'brentano-intentional-inexistence',
      name: 'Brentano’s Thesis & Intentional Inexistence',
      tier: 'Basic',
      subfield: 'intentionality-propositional-attitudes',
      plainEnglishIntro:
        'Start Here: Every rock or electron just sits there—it is never *about* anything else. A belief, fear, or memory is different: it points beyond itself to something else, even something imaginary like Sherlock Holmes. Franz Brentano argued that this "pointing-at-something" (intentionality) is the unique signature separating minds from non-mental matter.',
      definition:
        'Brentano’s Thesis holds that intentionality—the directedness of mental acts toward an immanent object ("intentional inexistence")—is both necessary and sufficient for mentality, forming the irreducible *Mark of the Mental*.',
      intuitiveAnalogy:
        'Think of a mental state as an arrow in flight: physical things are merely targets or stones, whereas a thought is essentially an aiming-arrow, even when the target it aims at (like El Dorado) does not exist in physical space.',
      mechanism:
        '1. Every mental phenomenon contains an object intentionally within itself (immanent objectivity).\n2. Unlike ordinary physical relations (e.g., kicking a ball), which require both relata to exist, intentional directedness can take non-existent or impossible objects (Pegasus, round squares).\n3. Chisholm (1957) later translated this psychological thesis into three linguistic criteria for intentional sentences: failure of existential generalization, non-truth-functionality of embedded clauses, and failure of substitutivity *salva veritate*.',
      nuanceAndEdgeCases:
        'Does *every* mental state have intentionality? Undirected moods (free-floating anxiety, generalized euphoria) and raw bodily sensations (a dull ache, orgasm) appear to be conscious yet lack a clear object. Conversely, some non-mental signs (thermometers, sentences, LLM weights) appear "about" things, forcing later theorists to distinguish *original* vs. *derived* intentionality.',
      argueAndTeachPlaybook:
        'When introducing Brentano, immediately contrast "intentional" (aboutness) with "intended/voluntary" (acting on purpose). Emphasize that an involuntary hallucination or sudden panic is still *intentional* in Brentano’s technical sense if it represents something.',
      researchFrontierGap:
        'Contemporary Phenomenal Intentionality Theory (Kriegel 2011; Mendelovici 2018) revives a neo-Brentanian thesis—that phenomenal consciousness is the sole source of original intentionality—while Neo-Russellian and tracking theorists dispute whether consciousness or biological function is fundamental.',
      linkedConceptIds: [
        'intensionality-vs-intentionality',
        'original-vs-derived-intentionality',
        'phenomenal-intentionality-theory',
      ],
      linkedSuiteIds: ['mind-metaphysics-dualism', 'mind-consciousness-qualia-self'],
      primarySource: 'Franz Brentano, Psychology from an Empirical Standpoint (1874), Book II, Ch. 1',
      recallAnchor: 'Arrow without a physical target: *in-existence* = dwelling inside the act, not non-existence.',
    },
    {
      id: 'intentional-stance-patterns',
      name: 'Dennett’s Intentional Stance & Real Patterns',
      tier: 'Intermediate',
      subfield: 'intentionality-propositional-attitudes',
      plainEnglishIntro:
        'Start Here: How do you predict what a chess computer or a stray dog will do next? Calculating every atom (physics) or every circuit/neuron (design) is impossibly slow. Instead, you treat it *as if* it were a rational agent with beliefs and goals. Daniel Dennett says having beliefs just *is* being profitably predictable from this predictive angle.',
      definition:
        'Dennett’s Intentional Stance is an explanatory strategy that predicts a system’s behavior by attributing to it the beliefs it ought to have and the desires it ought to have given its environment and ideal rationality; beliefs and desires are objective *real patterns* (mild realism) visible only at this stance rather than discrete inner sentences.',
      intuitiveAnalogy:
        'Like a glider moving across Conway’s Game of Life grid: at the pixel level there are only individual cells flipping on and off, yet a higher-level observer sees a real, compressible pattern ("a glider moving southeast") that yields vastly cheaper predictions than tracking every bit.',
      mechanism:
        '1. **Physical Stance**: Predict behavior using laws of physics and material constitution (works for falling rocks).\n2. **Design Stance**: Predict behavior assuming the system works as engineered or evolved (works for thermostats and hearts).\n3. **Intentional Stance**: Treat the system as a rational agent maximizing goals given its informational position; attribute *true* beliefs and rational desires.\n4. **Real Patterns Criterion**: Any system whose behavior exhibits statistically compressible regularities under intentional attribution genuinely has beliefs (even thermostats in a minimal sense, though richer systems have richer patterns).',
      nuanceAndEdgeCases:
        'Critics (Fodor, Baker, Searle) object that Dennett collapses real mental causation into *instrumentalism* or *as-if* attribution: surely a thermostat does not literally believe the room is cold, and surely humans can hold systematically *irrational* beliefs that violate Dennett’s rationality constraint. Dennett replies with "mild realism": patterns are real if they offer non-redundant data compression over noise.',
      argueAndTeachPlaybook:
        'To test a student’s grasp, ask: "If a thermostat is predictable from the Intentional Stance, does Dennett say it literally has beliefs?" Correct answer: Dennett bites a graded bullet—yes, minimally, because there is no sharp metaphysical line separating simple intentional systems from complex ones, only richer vs. sparser real patterns.',
      researchFrontierGap:
        'In 2023–2026 AI debates, Dennett’s framework is hotly invoked to ask whether attributing "beliefs" and "goals" to frontier LLMs (Shanahan 2024; Goldstein & Levinstein 2024) captures genuine behavioral compression or induces anthropomorphic illusion.',
      linkedConceptIds: [
        'propositional-attitudes-rtm',
        'original-vs-derived-intentionality',
        'llm-derived-vs-original-aboutness',
      ],
      linkedSuiteIds: ['ai-foundations-semantics', 'ai-agency-agi-limits'],
      primarySource: 'Daniel C. Dennett, The Intentional Stance (1987); "Real Patterns" (1991)',
      recallAnchor: 'Three stances (Physical → Design → Intentional): beliefs are compressible real patterns.',
    },
    {
      id: 'putnam-twin-earth-externalism',
      name: 'Putnam’s Twin Earth & Semantic Externalism',
      tier: 'Basic',
      subfield: 'semantic-externalism-naturalism',
      plainEnglishIntro:
        'Start Here: Imagine an exact duplicate of Earth where everything looks, tastes, and boils like water—except its chemical formula isn’t H₂O, it’s XYZ. If you and your atom-for-atom twin on Twin Earth both think "Water is wet," are you thinking the same thought? Hilary Putnam argued NO: what your words and thoughts mean depends on what stuff actually exists outside your skin.',
      definition:
        'Semantic Externalism (Natural-Kind Anti-Individualism) is the thesis that the semantic content of natural-kind terms and thoughts does not supervene solely on the internal physical or phenomenological states of the thinker, because reference is fixed in part by causal-historical relations to external kinds ("meanings just ain’t in the head").',
      intuitiveAnalogy:
        'Like a photograph or a fingerprint: two internally identical cameras in front of two different people produce two internally indistinguishable images, yet one image is *of* Alice and the other is *of* Alice’s twin.',
      mechanism:
        '1. **Assumption A (Internalism)**: Knowing the meaning of a term is being in a certain psychological state (narrowly construed).\n2. **Assumption B (Intension determines Extension)**: Two terms with the same psychological meaning must pick out the same set of objects in the world.\n3. **Twin Earth Counterexample (1750, pre-chemistry)**: Oscar on Earth and Twin Oscar on Twin Earth are atom-for-atom duplicates in narrow psychology, yet Oscar’s word "water" refers to H₂O and Twin Oscar’s refers to XYZ.\n4. **Conclusion**: Narrow psychological state cannot determine extension; either meanings are not narrow psychological states ("meanings just ain’t in the head"), or mental content itself is wide.',
      nuanceAndEdgeCases:
        'Notice a critical subtlety: Putnam originally focused on *linguistic meaning* and was reluctant to make *narrow psychological states* external, whereas McGinn (1977) and Burge (1979) pushed the result into *mental content* itself (wide belief). Also note the "water in the body" fix: since human bodies are ~60% H₂O, Ned Block and others replace water with *aluminum vs. molybdenum* or *elm vs. beech* so Oscar and Twin Oscar remain molecule-for-molecule duplicates.',
      argueAndTeachPlaybook:
        'Always mention the year **1750** in Putnam’s thought experiment! Why 1750? Because neither Oscar nor Twin Oscar knows chemistry, ruling out the excuse that they have different descriptive chemical beliefs in their heads.',
      researchFrontierGap:
        'In 2022–2026 philosophy of AI, Twin-Earth arguments are adapted to disembodied LLMs ("Twin-LLM" trained on synthetic/disconnected text vs. embodied agents): do purely text-trained models lack causal-historical anchoring to H₂O or exhibit a novel form of *parasitic linguistic externalism* via human corpora?',
      linkedConceptIds: [
        'division-of-linguistic-labor',
        'burge-social-externalism',
        'narrow-vs-wide-content',
        'mckinsey-paradox-compatibilism',
      ],
      linkedSuiteIds: ['mind-metaphysics-dualism', 'ai-foundations-semantics'],
      primarySource: 'Hilary Putnam, "The Meaning of ‘Meaning’" (1975)',
      recallAnchor: '1750 Oscar (H₂O) vs. Twin Oscar (XYZ): identical skulls, different extensions.',
    },
    {
      id: 'millikan-teleosemantics-proper-function',
      name: 'Millikan’s Teleosemantics & Proper Functions',
      tier: 'Intermediate',
      subfield: 'semantic-externalism-naturalism',
      plainEnglishIntro:
        'Start Here: How can a frog’s brain state mean "fly" if the frog snaps at a passing BB pellet? If "fly" just meant "whatever triggers the neuron," then snapping at a BB pellet wouldn’t be an *error*—it would just mean "fly-or-BB." Ruth Millikan solved this using Darwin: the neuron’s job isn’t whatever triggers it now; its job is what it was *evolved* to respond to so the frog could eat.',
      definition:
        'Teleosemantics is a naturalistic theory of mental content according to which the intentional content and truth-conditions of a representation are determined by the evolutionary *proper functions* of the biological systems that produce and especially *consume* that representation.',
      intuitiveAnalogy:
        'Think of a honeybee’s waggle dance: even if a clever experimenter fools a bee with artificial sugar traps, the dance still *means* "nectar at location L" because ancestral bee dances survived and reproduced *only when* sister-bee consumers flew to location L and found nectar.',
      mechanism:
        '1. **Proper Function (Etiological)**: Token `R` has proper function `F` if `R` belongs to a reproductively established family whose ancestors survived because prior tokens performed `F`.\n2. **Consumer Priority**: Content is fixed not merely by what triggers the producer (which might be noisy), but by the *Normal conditions* under which the **consumer** mechanism (e.g., frog tongue-snap, worker bee flight) successfully executes its proper function.\n3. **Misrepresentation Solved**: If a frog snaps at a black BB pellet, the neural state still represents *nutritious fly* (because that is what the consumer system requires for its selected effect to succeed), making the BB snap a genuine *false representation*.',
      nuanceAndEdgeCases:
        'Two notorious puzzles haunt teleosemantics: (1) **Indeterminacy** (does the frog represent *fly*, *small dark moving thing*, or *frog food*? Neander favors causal-informational producer constraints; Millikan bites consumer-relevant distal kinds); (2) **Swampman** (a lightning-created molecular duplicate of Donald Davidson has no evolutionary history, so strict etiological teleosemantics implies Swampman initially has *no* mental content!).',
      argueAndTeachPlaybook:
        'Make sure students see why Millikan doesn’t require *statistical frequency*: a sperm cell’s proper function is to fertilize an egg even though 99.9999% fail! Proper function is historical-explanatory, not statistical.',
      researchFrontierGap:
        'Recent naturalistic accounts (Shea 2018 *Representation in Cognitive Science*; Cao 2022; Coelho Mollo & Millière 2023) generalize teleosemantics beyond Darwinian selection to **ontogenetic reinforcement learning** and **gradient-descent selection**, asking whether reward-trained AI policies earn authentic proper functions.',
      linkedConceptIds: [
        'disjunction-problem-misrepresentation',
        'producer-vs-consumer-teleosemantics',
        'swampman-etiological-objection',
        'varitel-deep-learning-grounding',
      ],
      linkedSuiteIds: ['cogsci-4e-predictive', 'ai-foundations-semantics'],
      primarySource: 'Ruth Garrett Millikan, "Biosemantics" (1989); Language, Thought, and Other Biological Categories (1984)',
      recallAnchor: 'Consumer needs + Darwinian history = objective error without magic.',
    },
    {
      id: 'first-person-authority-asymmetry',
      name: 'First-Person Authority & Epistemic Asymmetry',
      tier: 'Basic',
      subfield: 'mental-causation-first-person',
      plainEnglishIntro:
        'Start Here: To know whether your friend believes it’s raining, you have to watch what they say or whether they grab an umbrella. To know whether *you* believe it’s raining, you don’t watch yourself in a mirror—you just speak your mind directly, and others usually take your word for it. Explaining *why* this first-person/third-person gap exists is the central puzzle of self-knowledge.',
      definition:
        'First-Person Authority is the distinctive epistemic status of a subject’s sincere present-tense avowals of their own intentional and phenomenal states ("I believe P", "I feel pain"), characterized by immediacy, non-observational/non-inferential justification, and default deference over third-person attributions.',
      intuitiveAnalogy:
        'Contrast a ship’s captain announcing a turn (issuing an authoritative order from the helm) with a harbor observer guessing the ship’s heading by watching its wake (third-person inference from evidence).',
      mechanism:
        '1. **Groundlessness / Non-inferentiality**: First-person belief avowals do not normally rest on behavioral evidence or inner-sense observation.\n2. **Epistemic Asymmetry**: The subject enjoys a standing presumption of accuracy regarding their own current attitudes that third parties lack.\n3. **Competing Explanations**:\n   - *Cartesian Inner Sense*: Direct infallible perception of private mental objects.\n   - *Rylean Expressivism*: Avowals aren’t knowledge reports at all, just behavioral expressions.\n   - *Constitutive/Agential (Shoemaker, Moran, Burge)*: Rational agency constitutively links first-order attitudes to second-order self-ascriptions.',
      nuanceAndEdgeCases:
        'First-person authority is *not* absolute Cartesian infallibility! Psychological research on confabulation, implicit bias, split-brain patients, and self-deception shows we regularly misattribute our motives and even our standing attitudes. Modern theories must explain *why* authority holds robustly for conscious, occurrent judgments without claiming omniscience.',
      argueAndTeachPlaybook:
        'Draw a 2×2 grid on the board: (Direct vs. Inferential) × (Infallible vs. Fallible). Cartesianism sits at Direct+Infallible; Ryle/Carruthers sit at Inferential+Fallible; Burge, Shoemaker, and Moran defend Direct+Fallible authority.',
      researchFrontierGap:
        'In 2020–2026 cognitive science and AI, researchers probe whether LLM "introspective" self-reports (e.g., models claiming they feel uncertain or explaining their reasoning) mimic third-person confabulation rather than authoritative self-access (Binder et al. 2024; Schwitzgebel & Schwitzgebel).',
      linkedConceptIds: [
        'moran-deliberative-transparency',
        'rylean-anti-cartesianism-behavior',
        'shoemaker-self-blindness-argument',
        'isa-confabulation-vs-agential-avowal',
      ],
      linkedSuiteIds: ['neuro-self-psychiatry', 'mind-consciousness-qualia-self'],
      primarySource: 'Donald Davidson, "First Person Authority" (1984); Sydney Shoemaker, "Self-Knowledge and ‘Inner Sense’" (1994)',
      recallAnchor: 'Direct + non-observational ≠ infallible; authority without Cartesian omniscience.',
    },
    {
      id: 'moran-deliberative-transparency',
      name: 'Moran’s Deliberative Transparency Model',
      tier: 'Intermediate',
      subfield: 'mental-causation-first-person',
      plainEnglishIntro:
        'Start Here: If a therapist asks, "Do you believe your brother is trustworthy?", you don’t close your eyes and scan your brain for a "trust file." Instead, you think about *your brother* and his track record. Richard Moran argues that true self-knowledge isn’t passive self-spying—it’s taking responsibility for what you have reason to believe or intend.',
      definition:
        'Moran’s Deliberative Transparency Account holds that authoritative first-person self-knowledge arises not from introspective perception of inner mental states, but from the agent’s capacity to settle questions about their own attitudes by deliberating directly on world-directed reasons ("Do I believe P?" is transparent to "Is P true?").',
      intuitiveAnalogy:
        'Like declaring a verdict as a judge rather than predicting the verdict as a journalist: a judge doesn’t guess what the court will decide by reading past transcripts—she *makes up* the court’s mind by weighing the evidence.',
      mechanism:
        '1. **Transparency Condition (Evans 1982)**: A rational agent answers "Do I believe P?" by considering the reasons for and against P itself.\n2. **Theoretical vs. Deliberative Stance**: Looking inward at oneself as a psychological specimen ("Why do I always snap at my brother?") is a *theoretical/alienated* third-person stance; avowing a belief based on reasons is a *deliberative* first-person stance.\n3. **Agential Authority**: Because a rational agent’s attitudes ought to conform to her own judgment of the reasons, forming the judgment "P is true" directly constitutes and commits her to believing P.',
      nuanceAndEdgeCases:
        'Major objections: (1) **Non-deliberative states**: How does transparency explain self-knowledge of sensations (pains), perceptual experiences, or idle memories that aren’t settled by reasons? (2) **Akrasia & Unconscious Bias**: Sometimes you sincerely judge "Flying is safe" yet still *fear* or *behave as if* it’s dangerous—showing a gap between deliberative avowal and empirical psychological reality (Gertler 2011; Schwitzgebel 2012).',
      argueAndTeachPlaybook:
        'Contrast Moran’s "alienated empirical self-discovery" (e.g., discovering via therapy that you resent your father) with "first-person avowal." Both can yield true self-beliefs, but only the latter manifests *first-person authority* and rational agency.',
      researchFrontierGap:
        '2021–2026 scholarship debates "hybrid" or pluralist models of self-knowledge (Cassam 2014; Coliva 2016; Fernández 2013) that integrate Moran’s agential transparency for judgments with inferential/sensory-access mechanisms for emotions and implicit attitudes.',
      linkedConceptIds: [
        'first-person-authority-asymmetry',
        'shoemaker-self-blindness-argument',
        'williamson-anti-luminosity',
        'isa-confabulation-vs-agential-avowal',
      ],
      linkedSuiteIds: ['neuro-consciousness-agency', 'neuro-self-psychiatry'],
      primarySource: 'Richard Moran, Authority and Estrangement (2001); Gareth Evans, The Varieties of Reference (1982)',
      recallAnchor: 'Inward question ("Do I believe P?") answered outward ("Is P true?") via rational commitment.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-brentano-to-phenomenal-intentionality',
      title: 'From Brentano’s Mark to Phenomenal Intentionality',
      subfield: 'intentionality-propositional-attitudes',
      arcSummary:
        'Traces how Brentano’s puzzle of directedness toward non-existent objects evolved through linguistic opacity and computational realism into the 21st-century thesis that consciousness itself grounds original aboutness.',
      synthesisTakeaway:
        'Either intentionality is naturalized via external causal-teleological relations (Fodor/Millikan), treated as an interpretive pattern (Dennett), or anchored internally in phenomenal consciousness (Horgan–Tienson/Mendelovici).',
      linkedConceptIds: [
        'brentano-intentional-inexistence',
        'intensionality-vs-intentionality',
        'propositional-attitudes-rtm',
        'phenomenal-intentionality-theory',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Immanent Directedness',
          thinkerOrText: 'Franz Brentano (1874)',
          claim: 'Intentional inexistence separates every mental act from purely physical phenomena.',
          transitionWhy: 'Raises the ontological problem: how can a real brain state relate to an unreal unicorn?',
        },
        {
          stepNumber: 2,
          label: 'Linguistic Opacity',
          thinkerOrText: 'Chisholm (1957) & Quine (1960)',
          claim: 'Intentional idioms resist existential generalization and *salva veritate* substitution.',
          transitionWhy: 'Quine concludes intentionality is second-class; Fodor replies by positing an inner syntax.',
        },
        {
          stepNumber: 3,
          label: 'Representational Realism vs. Stance',
          thinkerOrText: 'Fodor (1975) vs. Dennett (1987)',
          claim: 'Attitudes are either causal-syntactic tokens in Mentalese or real behavioral patterns under rationality.',
          transitionWhy: 'Searle objects that pure syntax lacks intrinsic semantics—provoking the search for *original* intentionality.',
        },
        {
          stepNumber: 4,
          label: 'Phenomenal Grounding',
          thinkerOrText: 'Horgan & Tienson (2002); Kriegel (2011); Mendelovici (2018)',
          claim: 'Phenomenal consciousness possesses intrinsic, narrow intentionality from which all unconscious and linguistic content derives.',
          transitionWhy: 'Reverses tracking theories—leaving unconscious standing beliefs as the primary explanatory challenge.',
        },
      ],
    },
    {
      id: 'chain-twin-earth-to-teleosemantics',
      title: 'From Twin Earth to Consumer Teleosemantics',
      subfield: 'semantic-externalism-naturalism',
      arcSummary:
        'Follows how externalism broke internalist semantics and forced naturalizers of content to escalate from bare causal covariation to asymmetric dependence and Darwinian proper functions.',
      synthesisTakeaway:
        'Causation alone cannot explain misrepresentation; normativity enters semantic naturalism either via asymmetric counterfactual dependence or evolutionary consumer functions.',
      linkedConceptIds: [
        'putnam-twin-earth-externalism',
        'dretske-informational-semantics',
        'disjunction-problem-misrepresentation',
        'millikan-teleosemantics-proper-function',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Externalizing Meaning',
          thinkerOrText: 'Putnam (1975) & Burge (1979)',
          claim: 'Natural kinds (H₂O vs. XYZ) and social deference fix content outside the skull.',
          transitionWhy: 'If content is wide, naturalism must explain how physical organisms latch onto external properties.',
        },
        {
          stepNumber: 2,
          label: 'Nomic Indication',
          thinkerOrText: 'Fred Dretske (1981)',
          claim: 'A state represents F if it carries natural information (`P(F|R) = 1`) like tree rings indicate age.',
          transitionWhy: 'Fatal flaw: if R is caused by both cows and dark-night horses, covariation says R means COW-OR-HORSE (no error possible!).',
        },
        {
          stepNumber: 3,
          label: 'Asymmetric Dependence',
          thinkerOrText: 'Jerry Fodor (1987, 1990)',
          claim: 'Error-tokens depend asymmetrically on true-tokens without needing evolutionary history.',
          transitionWhy: 'Struggles with Swampman counterfactuals, uninstantiated kinds, and whether laws alone capture biological error.',
        },
        {
          stepNumber: 4,
          label: 'Consumer Teleosemantics',
          thinkerOrText: 'Ruth Millikan (1984, 1989)',
          claim: 'Content is fixed by the conditions a downstream consumer system needs to fulfill its selected proper function.',
          transitionWhy: 'Solves misrepresentation cleanly—while incurring the Swampman counterexample.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-chisholm-opacity-irreducibility',
      title: 'The Linguistic Irreducibility of Intentionality',
      subfield: 'intentionality-propositional-attitudes',
      proponent: 'Roderick Chisholm (following Brentano)',
      sourceWork: 'Perceiving: A Philosophical Study (1957), Ch. 11',
      premises: [
        'P1: Any genuine psychological attitude report ("S believes that Fa") exhibits referential opacity: neither existential generalization (`∃x(S believes Fx)`) nor *salva veritate* substitution of co-referring terms is truth-preserving.',
        'P2: All purely physicalistic, behavioristic, and extensional descriptions of physical bodies obey extensional logic (allowing substitution and existential generalization).',
        'P3: No set of purely extensional sentences is logically equivalent to, or sufficient to translate without loss, an intensional psychological sentence.',
      ],
      bridgeRule: 'Semantic/Logical Non-Translatability → Ontological/Explanatory Irreducibility (challenged by physicalists).',
      conclusion:
        'Therefore, intentional descriptions cannot be reduced to or eliminated in favor of purely extensional physical/behavioral idioms.',
      steelmanVersion:
        'Even if brain states are physical tokens, the *intentional characterization* of those states imposes rational, opaque individuation criteria that cannot be captured in purely extensional microphysics.',
      classicObjection:
        'Quine (1960) accepts P1–P3 yet flips the conclusion (*modus tollens*): because intentional idioms resist extensional regimentation, we should *reject* intentional entities as scientifically defective ("double standard" or eliminativism) rather than elevate them as irreducible.',
      counterReply:
        'Fodor (1987) rejects Quine’s eliminativism by arguing that intentional generalizations ("if you want water and believe the tap has water, you turn the tap") are indispensable causal-explanatory laws whose opacity is explained by distinct *syntactic* vehicles in Mentalese.',
      seminarDebateMove:
        'Ask your opponent: "Are you taking Chisholm’s *modus ponens* (mental realism) or Quine’s *modus tollens* (extensional austerity)?" Both agree that intensionality cannot be translated into extensional physics.',
      teachingAnalogy:
        'Try translating a legal contract’s obligations ("intending to defraud") solely into sentences about ink coordinates on paper: you can describe every molecule of ink without capturing what makes the contract binding.',
    },
    {
      id: 'arg-putnam-twin-earth',
      title: 'The Twin Earth Argument Against Internalism',
      subfield: 'semantic-externalism-naturalism',
      proponent: 'Hilary Putnam (extended to mental content by McGinn & Burge)',
      sourceWork: '"The Meaning of ‘Meaning’" (1975)',
      premises: [
        'P1: In 1750 (before modern chemistry), Oscar on Earth and his atom-for-atom physical duplicate Twin Oscar on Twin Earth have identical internal brain states, phenomenology, and dispositions.',
        'P2: On Earth, the liquid called "water" has the microstructure H₂O; on Twin Earth, the qualitatively identical liquid called "water" has the completely different microstructure XYZ.',
        'P3: Natural-kind terms like "water" are indexical/rigidly linked to the actual microstructure in the speaker’s environment, so Oscar’s "water" has extension H₂O while Twin Oscar’s "water" has extension XYZ.',
        'P4: Truth-conditional mental content determines extension (if two thoughts have different truth-conditions / extensions, they have different contents).',
      ],
      bridgeRule: 'Identical Internal States (P1) + Distinct Extensions/Truth-Conditions (P2–P4) → Non-Supervenience of Content on Internal States.',
      conclusion:
        'Therefore, mental/semantic content does not supervene on internal physical or psychological states ("meanings just ain’t in the head").',
      steelmanVersion:
        'Even holding fixed every neuron, functional transition, and phenomenological quale inside the cranium, varying the external causal environment alters what a subject’s thought is true of.',
      classicObjection:
        'Internalists (Searle 1983; Fodor 1980; Segal 2000) reply that Oscar and Twin Oscar share the *same* narrow content ("whatever watery stuff I am causally acquainted with") and that only the external *reference/truth-value* differs, just as "I am hungry" has the same character for two speakers despite picking out different people.',
      counterReply:
        'Burge (1982) and externalists reply that "narrow content" constructed as an indexical function from context to truth-conditions is either semantically incomplete (not truth-evaluable, hence not a genuine belief content) or collapses into a purely metalinguistic description ("stuff called ‘water’") that ordinary thinkers do not actually entertain.',
      seminarDebateMove:
        'Never let an internalist dodge Twin Earth by saying "they mean *liquid that tastes like this*"—ask whether Twin Oscar’s belief "Water is wet" is *true* of H₂O. If it is false of H₂O and true only of XYZ, the truth-conditional content itself differs.',
      teachingAnalogy:
        'Two identical keys cut in two different cities open two completely different houses: the physical shape of the key (internal state) doesn’t fix which house it unlocks (wide content).',
    },
    {
      id: 'arg-williamson-anti-luminosity',
      title: 'The Anti-Luminosity Margin-of-Error Argument',
      subfield: 'mental-causation-first-person',
      proponent: 'Timothy Williamson',
      sourceWork: 'Knowledge and Its Limits (2000), Ch. 4',
      premises: [
        'P1 (Luminosity Assumption for Reductio): Suppose feeling cold (C) is luminous—whenever you feel cold at time tᵢ, you are in a position to know that you feel cold (`C(tᵢ) → K(C(tᵢ))`).',
        'P2 (Gradual Sorites Series): Consider a slow, imperceptible warming from dawn (`t₀`, clearly cold) to noon (`tₙ`, clearly not cold) across millisecond steps `t₀, t₁, ..., tₙ`.',
        'P3 (Safety / Margin of Error): Knowing at `tᵢ` that `C(tᵢ)` requires reliability across nearly indistinguishable states: if you know `C` obtains at `tᵢ`, then `C` must still obtain at `tᵢ₊₁` (`K(C(tᵢ)) → C(tᵢ₊₁)`), because your discriminatory capacity cannot detect a 1-millisecond change.',
      ],
      bridgeRule: 'By repeated application of P1 (`C(tᵢ) → K(C(tᵢ))`) and P3 (`K(C(tᵢ)) → C(tᵢ₊₁)`), `C(t₀)` entails `C(t₁), C(t₂), ..., C(tₙ)`.',
      conclusion:
        'Contradiction: you would still feel cold at blazing noon (`C(tₙ)`), which is false; hence no non-trivial condition C—not even pain or belief—is luminous.',
      steelmanVersion:
        'Any finite epistemic agent whose knowledge requires safety from nearby error cannot simultaneously satisfy perfect self-transparency across continuous phenomenal or attitudinal transitions.',
      classicObjection:
        'Berker (2008) and phenomenal internalists argue that P3 (the margin-of-error principle) fails for *constitutive* phenomenal beliefs: when you judge you are in pain, the phenomenal state itself serves as a constitutive reason rather than an external signal subject to noisy perceptual discrimination.',
      counterReply:
        'Williamsonians reply that even judgment-formation takes physical/neural processing time and relies on conceptual categorization; near a fuzzy threshold of feeling "cold" vs. "cool," confident self-attribution can easily overshoot into an adjacent non-cold moment, violating safety.',
      seminarDebateMove:
        'Notice that Williamson’s argument uses *classical logic* without assuming vague boundaries—the contradiction arises strictly from chaining Safety (`K(Cᵢ) → Cᵢ₊₁`) with Luminosity (`Cᵢ → K(Cᵢ)`).',
      teachingAnalogy:
        'If a thermometer cannot distinguish temperatures less than 0.1° apart, it cannot reliably sound an alarm *at the exact instant* the water crosses 0.0°C and stay silent at +0.01°C.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-content-diagnosis',
    title: 'Diagnostic Protocol: Identifying What Determines a State’s Intentional Content',
    subfield: 'semantic-externalism-naturalism',
    purpose:
      'Step-by-step analytical triage for determining whether a mental, neural, or artificial state has original vs. derived content, wide vs. narrow individuation, and which naturalizing theory succeeds or fails.',
    steps: [
      {
        phase: '1. Intensionality & Direction of Fit Check',
        operation:
          'Test whether the state can take non-existent targets, fails *salva veritate* substitution, and has mind-to-world (cognitive) vs. world-to-mind (conative) direction of fit.',
        edgeCaseFailure:
          'Confusing linguistic opacity in a human report with genuine mental representation in a non-linguistic system (e.g., mistaking our description of a thermostat for the thermostat’s own intentionality).',
      },
      {
        phase: '2. Intrinsic vs. Derived Triage',
        operation:
          'Ask: would the state still be about X if all external interpreters or human conventions vanished? If no, test whether it inherits content from evolutionary/learning consumers (teleosemantics) or only from human users (Searlean derived intentionality).',
        edgeCaseFailure:
          'Treating "as-if" predictability under Dennett’s Intentional Stance as sufficient for Searlean intrinsic semantics without noting the underlying metaphysical disagreement.',
      },
      {
        phase: '3. Twin-Earth & Social-Deference Test',
        operation:
          'Vary the physical microstructure (H₂O → XYZ) or community expert usage (arthritis → tharthritis) while holding internal neurobiology fixed. Check whether truth-conditions shift.',
        edgeCaseFailure:
          'Concluding that because *narrow* functional roles stay identical, *truth-conditional belief content* stays identical.',
      },
      {
        phase: '4. Error / Misrepresentation Audit',
        operation:
          'Test whether the candidate theory of content distinguishes true activation (cow → `COW`) from false activation (horse-in-fog → `COW`).',
        edgeCaseFailure:
          'Falling into the Disjunction Problem by defining content solely in terms of actual or dispositional causal triggers.',
      },
    ],
    workedCase: {
      scenario:
        'A coastal bacterium has an internal magnetosome that aligns with Earth’s magnetic north, guiding it downward into oxygen-free mud. An experimenter flips the magnetic field with a bar magnet, and the bacterium swims upward into fatal oxygen.',
      diagnosis:
        '1. **Indication fails alone**: The magnetosome reliably co-varies with *local magnetic north*, not oxygen-free water when tricked.\n2. **Teleosemantics diagnosis**: The magnetosome’s *consumer* (flagellar propulsion) only succeeded in ancestral oceans when local magnetic north coincided with deeper anaerobic water; thus the magnetosome represents *anaerobic water / downward safety* (Dretske/Millikan), and swimming toward the bar magnet is genuine **biological misrepresentation**.',
    },
    applyInDebateOrTeaching:
      'Use the magnetosome case in seminars whenever a student conflates "what causes the sensor to fire" (magnetic field) with "what the representation is *for* and *about*" (anaerobic habitat).',
  },
  wisdomOutline: [
    'Intentionality (with a "t") is mind-to-world directedness; intensionality (with an "s") is a logical property of sentences that block substitution *salva veritate*.',
    'Brentano’s *intentional inexistence* means the object dwells *inside* the mental act as its target—not that the object fails to exist.',
    'Quine and Chisholm agree that intentional idioms resist extensional reduction; they disagree only on whether to take *modus ponens* (realism) or *modus tollens* (elimination).',
    'Putnam’s Twin Earth runs in **1750** to strip away chemical knowledge inside the head, proving extension doesn’t supervene on narrow psychology.',
    'Bare causal covariation kills misrepresentation: if horse-in-fog causes `COW`, covariation makes `COW` mean COW-OR-HORSE-IN-FOG, so you can never be wrong.',
    'Moran’s *deliberative transparency* asks "Is P true?" to settle "Do I believe P?"—completely distinct from Cartesian *luminosity*, which Williamson refutes via sorites safety.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'The Misrepresentation / Error Trap',
        subfield: 'semantic-externalism-naturalism',
        mechanics:
          'Any naturalistic theory that defines mental content solely via *actual causal triggers* or *current dispositions* inadvertently turns every mistake into a disjunctive truth, making false belief impossible.',
        canonicalExamples: [
          'Dretske’s Disjunction Problem (cow vs. horse on dark night)',
          'Frog snapping at BB pellets instead of flies',
          'Kripke’s Wittgenstein rule-following / plus vs. quus paradox',
        ],
        recognitionCue: 'Look for a theory equating "R means F" with "F causes R".',
        teachingHook: 'Ask: "On your theory, how can this brain state ever get anything *wrong*?"',
        linkedConceptIds: [
          'dretske-informational-semantics',
          'disjunction-problem-misrepresentation',
          'millikan-teleosemantics-proper-function',
        ],
      },
      {
        name: 'Internal Symmetry, External Asymmetry (Duplication Arguments)',
        subfield: 'semantic-externalism-naturalism',
        mechanics:
          'Hold every intrinsic microphysical property of two agents identical while altering either physical microstructure (Putnam), linguistic community (Burge), or evolutionary history (Davidson’s Swampman) to test whether a mental property supervenes locally.',
        canonicalExamples: [
          'Putnam’s Oscar vs. Twin Oscar (1750 H₂O/XYZ)',
          'Burge’s "Arthritis" vs. Counterfactual "Tharthritis" patient',
          'Davidson’s Swampman vs. Donald Davidson',
        ],
        recognitionCue: 'Two molecule-for-molecule twins placed in different external worlds or histories.',
        teachingHook: 'If the twins differ in content despite physical identity, content is *wide* (non-supervenient on the brain).',
        linkedConceptIds: [
          'putnam-twin-earth-externalism',
          'burge-social-externalism',
          'swampman-etiological-objection',
        ],
      },
      {
        name: 'Stance vs. Mechanism Dichotomy',
        subfield: 'intentionality-propositional-attitudes',
        mechanics:
          'Splits philosophy of mind into theorists who treat beliefs as interpretive data-compression patterns visible at the whole-agent level (Dennett, Davidson) versus those who posit discrete causal-syntactic representations inside the head (Fodor).',
        canonicalExamples: [
          'Dennett’s Intentional Stance vs. Fodor’s Mentalese LOT',
          'Instrumentalist LLM attribution vs. mechanistic interpretability circuits',
        ],
        recognitionCue: 'Debate over whether belief attribution describes a *real internal vehicle* or an *abstract behavioral pattern*.',
        teachingHook: 'Compare a thermostat’s "belief" (pattern) to a compiler’s symbol table (discrete inner vehicle).',
        linkedConceptIds: ['intentional-stance-patterns', 'propositional-attitudes-rtm'],
      },
      {
        name: 'Observational vs. Agential Self-Access Split',
        subfield: 'mental-causation-first-person',
        mechanics:
          'Contrasts passive "inner perception" models (Cartesian theater, Locke’s inner sense, Carruthers’ ISA) with constitutive/agential models where judging P *commits* you to believing P (Shoemaker, Moran, Burge).',
        canonicalExamples: [
          'Shoemaker’s Self-Blindness argument against Inner Sense',
          'Moran’s Transparency ("Is P true?") vs. empirical self-observation',
        ],
        recognitionCue: 'Question asks whether first-person knowledge relies on inner observation/evidence or rational endorsement.',
        teachingHook: 'You don’t observe your own belief like a weather vane; you avow it like a promise.',
        linkedConceptIds: [
          'first-person-authority-asymmetry',
          'moran-deliberative-transparency',
          'shoemaker-self-blindness-argument',
        ],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'mind-metaphysics-dualism',
        targetSuiteTitle: 'Dualism, Physicalism & Mental Causation',
        bridgeConcept: 'Mental Causation of Wide Content vs. Causal Exclusion',
        structuralParallel:
          'If wide mental content depends on distant H₂O or social experts, how can wide content be causally relevant to local bodily movements that supervene only on local neurobiology (Kim’s Exclusion & Fodor’s Twin-Earth causal puzzle)?',
        keyContrast:
          'Suite 01 asks whether mental properties are excluded by microphysics; Suite 02 asks whether *extrinsic* wide contents are excluded by *intrinsic* brain physiology.',
        teachingBridge:
          'Use Dretske’s distinction between *triggering causes* (local spikes) and *structuring causes* (historical learning that wired the circuit).',
      },
      {
        targetSuiteId: 'ai-foundations-semantics',
        targetSuiteTitle: 'Turing Test, Chinese Room & Symbol Grounding',
        bridgeConcept: 'Original vs. Derived Intentionality & Symbol Grounding',
        structuralParallel:
          'Searle’s Chinese Room directly extends his distinction between *original* (intrinsic, biological) intentionality and *derived* (observer-relative) intentionality to formal symbol manipulation.',
        keyContrast:
          'In Suite 02 the divide separates minds from books/thermostats; in Suite 10 it tests whether syntax alone in AI can ever bootstrap semantics.',
        teachingBridge:
          'Connect Harnad’s Symbol Grounding Problem to Putnam’s Twin Earth and Millikan’s consumer teleosemantics.',
      },
      {
        targetSuiteId: 'mind-consciousness-qualia-self',
        targetSuiteTitle: 'Consciousness, Qualia & Personal Identity',
        bridgeConcept: 'Phenomenal Intentionality & Phenomenal Concepts Strategy',
        structuralParallel:
          'Phenomenal Intentionality Theory (Suite 02) grounds *aboutness* in *qualia*, whereas the Phenomenal Concepts Strategy (Suite 02/03) tries to explain *qualia’s* epistemic gap using special *concepts*.',
        keyContrast:
          'Suite 03 focuses on the Hard Problem of raw feels; Suite 02 focuses on how concepts and phenomenal character mutually constitute reference and self-access.',
        teachingBridge:
          'Show how Chalmers’ Master Argument directly links the metaphysics of consciousness to the semantics of phenomenal concepts.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-intentional-vs-intensional',
      trapName: 'Intentionality / Intensionality Conflation',
      subfield: 'intentionality-propositional-attitudes',
      severity: 'Classic',
      confusedPair: 'Intentionality (with a "t") vs. Intensionality (with an "s")',
      whySmartLearnersFallForIt:
        'Chisholm used intensionality (linguistic opacity) as a criterion for intentionality, making the two words sound interchangeable.',
      exactDistinction:
        'Intentionality ("t") is the *metaphysical/mental* property of aboutness or directedness; intensionality ("s") is a *logical/linguistic* property of non-extensional contexts (including modal operators like "Necessarily..." that are not mental at all!).',
      primarySourceDisproof: 'Searle, Intentionality (1983), Ch. 1; Quine, Word and Object (1960), §30.',
      quickDiagnosticTest: 'Ask: Is "Necessarily 9 > 7" intensional (blocks substitution of "the number of planets")? Yes! Is it a mental state? No!',
      argueToExposeIt:
        'Point out that necessity ("Necessarily the evening star = the evening star") is intensional-with-an-s without having any mental intentionality-with-a-t.',
    },
    {
      id: 'dist-inexistence-nonexistence',
      trapName: 'Misreading "Intentional Inexistence" as Non-Existence',
      subfield: 'intentionality-propositional-attitudes',
      severity: 'Classic',
      confusedPair: 'Intentional *in-existence* (dwelling inside) vs. *non-existence*',
      whySmartLearnersFallForIt:
        'In modern English, "inexistence" looks like "in-existent" (absent/unreal), and Brentano is famous for puzzles about Pegasus.',
      exactDistinction:
        'Brentano used Scholastic Latin *in-existentia* meaning "existence *within* the mental act as an immanent object"—whether the external object exists (London) or not (Pegasus).',
      primarySourceDisproof: 'Brentano, Psychology from an Empirical Standpoint (1874), Book II, Ch. 1.',
      quickDiagnosticTest: 'Does a belief about your own real mother also exhibit "intentional inexistence" for Brentano? Yes—the object dwells intentionally in the act.',
      argueToExposeIt:
        'Remind interlocutors that Brentano was echoing Aquinas’s *esse intentionale*—the prefix *in-* means *in* the mind, not *un-* real.',
    },
    {
      id: 'dist-putnam-1750-chemistry',
      trapName: 'Assuming Oscar Knows Water Is H₂O',
      subfield: 'semantic-externalism-naturalism',
      severity: 'Classic',
      confusedPair: 'Expert chemical knowledge vs. pre-scientific Twin-Earth intuition',
      whySmartLearnersFallForIt:
        'Modern speakers know "water = H₂O", tempting learners to explain Twin Earth via different chemical descriptions in the two Oscars’ heads.',
      exactDistinction:
        'Putnam deliberately set Twin Earth in **1750**, before Daltonian chemistry, precisely so Oscar and Twin Oscar have *identical* internal descriptions ("clear, odorless, thirst-quenching liquid") yet still refer to distinct substances.',
      primarySourceDisproof: 'Putnam, "The Meaning of ‘Meaning’" (1975), p. 224.',
      quickDiagnosticTest: 'If Oscar didn’t know H₂O in 1750, what fixed his reference? The actual liquid in Earth’s lakes and rivers plus the division of linguistic labor.',
      argueToExposeIt:
        'Point out that if chemical knowledge inside the head were required, Putnam’s thought experiment would prove nothing against internalism.',
    },
    {
      id: 'dist-proper-vs-statistical-function',
      trapName: 'Equating Proper Function with Current Disposition or Average Behavior',
      subfield: 'semantic-externalism-naturalism',
      severity: 'Subtle',
      confusedPair: 'Millikan’s Etiological Proper Function vs. Statistical Norm / Current Causal Disposition',
      whySmartLearnersFallForIt:
        'In everyday biology, "normal function" often means "what the organ usually does right now."',
      exactDistinction:
        'A trait’s *proper function* is what ancestral tokens were *selected* for doing—even if most current tokens fail (sperm cells, broken hearts, or malformed frog detectors).',
      primarySourceDisproof: 'Millikan, "In Defense of Proper Functions" (1989); "Biosemantics" (1989).',
      quickDiagnosticTest: 'Can a trait have a proper function that it fails to perform 99% of the time? Under Millikan’s etiological account, yes!',
      argueToExposeIt:
        'Cite Millikan’s canonical example: a sperm’s proper function is to fertilize an egg despite massive statistical failure, and a defective heart’s proper function remains pumping blood.',
    },
    {
      id: 'dist-transparency-vs-luminosity',
      trapName: 'Conflating Moran’s Transparency with Cartesian Luminosity',
      subfield: 'mental-causation-first-person',
      severity: 'Lethal',
      confusedPair: 'Moran’s *Deliberative Transparency* vs. Williamson’s target *Epistemic Luminosity*',
      whySmartLearnersFallForIt:
        'Both use optical metaphors ("transparent" / "luminous") for self-knowledge, tempting students to think Williamson’s Anti-Luminosity refutes Moran.',
      exactDistinction:
        'Cartesian *luminosity* claims that whenever mental state C obtains, you are in a position to know C obtains (`C → K(C)`). Moran’s *transparency* is a *deliberative method* for forming/avowing beliefs ("Do I believe P?" → "Is P true?"), which neither implies infallibility nor covers non-deliberative states like gradual coldness.',
      primarySourceDisproof: 'Moran, Authority and Estrangement (2001), Ch. 2–3; Williamson, Knowledge and Its Limits (2000), Ch. 4.',
      quickDiagnosticTest: 'Does Moran claim you can always detect an unconscious bias or an imperceptible 0.1° drop in feeling cold? No!',
      argueToExposeIt:
        'State the direction explicitly: Luminosity is an *epistemic guarantee* (`C → K(C)`); Transparency is a *rational-agential procedure* linking self-ascription to world-directed reasons.',
    },
    {
      id: 'dist-mckinsey-strawman',
      trapName: 'Treating McKinsey’s Paradox as Denying Empirical Twin-Earth Testing',
      subfield: 'mental-causation-first-person',
      severity: 'Subtle',
      confusedPair: 'A priori armchair deduction of external world vs. empirical discovery of H₂O',
      whySmartLearnersFallForIt:
        'Externalism itself depends on empirical facts about water, so learners miss why McKinsey’s reductio specifically threatens *a priori* armchair knowledge.',
      exactDistinction:
        'McKinsey pairs (1) *a priori* privileged access ("I know from the armchair I am thinking that water is wet") with (2) *a priori* philosophical knowledge of Externalism ("Thinking water-thoughts entails an external natural environment exists") to derive *a priori* knowledge of the external world—without claiming we know water’s *chemical formula* H₂O a priori.',
      primarySourceDisproof: 'Michael McKinsey, "Anti-Individualism and Privileged Access" (1991).',
      quickDiagnosticTest: 'Does McKinsey’s paradox claim you know *H₂O* a priori, or merely that *some external natural kind / social environment exists* a priori? Even the weaker existential conclusion looks absurd if derived from the armchair!',
      argueToExposeIt:
        'Clarify that even deriving "water exists outside my mind" *a priori* clashes with Kantian/Cartesian limits on armchair knowledge—which is why Wright and Davies invoke *transmission failure*.',
    },
  ],
  questions: [
    {
      id: 'q001',
      number: 1,
      tier: 'Basic',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Brentano’s Thesis & Mark of the Mental',
      sourceAnchor: 'Brentano, Psychology from an Empirical Standpoint (1874), Book II, Ch. 1',
      stem: 'What did Franz Brentano mean by characterizing mental phenomena through "intentional inexistence"?',
      options: [
        'That every mental act contains an object directedly within itself ("in-existence"), whether or not that object exists externally.',
        'That mental states always refer to objects that fail to exist in physical reality, such as unicorns or square circles.',
        'That mental phenomena are exclusively voluntary intentions aimed at future actions.',
        'That physical brain states cannot exist inside conscious awareness.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Drawing on Scholastic Latin *in-existentia* ("existence within"), Brentano argued that every mental phenomenon is directed toward an immanent object inside the mental act—accounting seamlessly for thoughts about real cities and mythical beasts alike.',
      teachingTakeaway:
        'Always read the prefix in Brentano’s *in-existence* locatively ("in"), not privatively ("non-").',
      distractorAnalysis: {
        1: {
          trapName: 'Inexistence / Non-Existence Conflation',
          whyTempting: 'Modern English "inexistent" sounds like "non-existent", and Brentano uses fictional examples.',
          refutation: 'Thoughts about real objects like Paris also possess intentional inexistence for Brentano.',
        },
        2: {
          trapName: 'Ordinary-Language Equivocation',
          whyTempting: 'In everyday speech, "intentional" means deliberate or on purpose.',
          refutation: 'Involuntary perceptions, sudden fears, and passive memories are all intentional in Brentano’s technical sense of aboutness.',
        },
        3: {
          trapName: 'Cartesian Inverted Claim',
          whyTempting: 'Brentano distinguishes mental from physical phenomena.',
          refutation: 'Brentano’s point is about the immanent object of thought, not the physical exclusion of neural tissue from consciousness.',
        },
      },
    },
    {
      id: 'q002',
      number: 2,
      tier: 'Basic',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Intentionality vs. Intensionality',
      sourceAnchor: 'Quine, Word and Object (1960), §30; Searle, Intentionality (1983), Ch. 1',
      stem: 'Which example cleanly demonstrates *intensionality* (with an "s") WITHOUT involving mental *intentionality* (with a "t")?',
      options: [
        '"Necessarily, 9 is greater than 7" failing truth-preservation when "9" is replaced by "the number of major planets".',
        '"Lois Lane believes that Superman can fly" while doubting that Clark Kent can fly.',
        '"The cat is hunting a mouse in the cellar."',
        '"The word ‘chien’ in French means dog."',
      ],
      correctIndex: 0,
      correctExplanation:
        'Modal contexts like "Necessarily, 9 > 7" are *intensional-with-an-s* because substituting a contingently co-referring description ("the number of planets") turns a truth into a falsehood—yet necessity is a logical/metaphysical operator, not a mental state.',
      teachingTakeaway:
        'Intensionality is a property of linguistic/logical contexts; intentionality is a property of minds (or derived symbols).',
      distractorAnalysis: {
        1: {
          trapName: 'Both Present Trap',
          whyTempting: '"Lois believes..." is the textbook example of referential opacity.',
          refutation: 'Belief reports exhibit *both* linguistic intensionality and mental intentionality, whereas the question asks for intensionality *without* mental intentionality.',
        },
        2: {
          trapName: 'Mental Action Confusion',
          whyTempting: 'The verb "hunting" is an intentional action-concept.',
          refutation: 'This involves animal intentionality rather than a purely non-mental intensional context.',
        },
        3: {
          trapName: 'Derived Linguistic Semantics',
          whyTempting: 'Quotation and meaning reports can be opaque.',
          refutation: 'Linguistic meaning is conventionally classified as derived intentionality rather than a pure modal/logical intensionality without mentality.',
        },
      },
    },
    {
      id: 'q003',
      number: 3,
      tier: 'Basic',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Chisholm’s Criteria of Intentionality',
      sourceAnchor: 'Roderick Chisholm, Perceiving (1957), Ch. 11',
      stem: 'Which logical failure did Roderick Chisholm identify as a diagnostic mark of intentional belief sentences such as "Oedipus sought the killer of Laius"?',
      options: [
        'Failure of *salva veritate* substitution: replacing a coreferential term ("his own father" or "the Morning Star" for "the Evening Star") can alter the truth value of the whole sentence.',
        'Violation of the Law of Non-Contradiction inside the embedded clause.',
        'Inability to negate the main psychological verb.',
        'Requirement that every sentence contain an explicit modal operator.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Chisholm’s third criterion (referential opacity) notes that co-designating expressions cannot be freely substituted inside intentional attitude reports without risking a change in truth value—e.g., Oedipus wanted to marry Jocasta, not his mother, even though Jocasta = his mother.',
      teachingTakeaway:
        'Chisholm’s three marks: (1) existential generalization fails, (2) embedded clause truth-value doesn’t determine whole sentence truth-value, (3) substitution *salva veritate* fails.',
      distractorAnalysis: {
        1: {
          trapName: 'Logical Explosion Confusion',
          whyTempting: 'People can hold contradictory beliefs.',
          refutation: 'Belief sentences do not violate classical logic’s Law of Non-Contradiction; rather, embedded clauses are insulated from extensional inference rules.',
        },
        2: {
          trapName: 'Syntactic Fabrication',
          whyTempting: 'Sounds like a grammatical restriction on attitude verbs.',
          refutation: '"Oedipus did not seek his mother" is perfectly grammatical and true.',
        },
        3: {
          trapName: 'Modal Overgeneralization',
          whyTempting: 'Modal operators are also intensional.',
          refutation: 'Simple psychological reports ("S fears ghosts") require no modal operator like "necessarily" or "possibly".',
        },
      },
    },
    {
      id: 'q004',
      number: 4,
      tier: 'Intermediate',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Dennett’s Three Stances',
      sourceAnchor: 'Daniel Dennett, The Intentional Stance (1987), Ch. 2',
      stem: 'According to Daniel Dennett, how does the Intentional Stance differ from the Design Stance when predicting a complex system’s behavior?',
      options: [
        'The Intentional Stance assumes the system is a rational agent acting on the beliefs and desires it ought to have, whereas the Design Stance predicts from engineered or evolved functional structure without attributing rationality.',
        'The Intentional Stance inspects inner C++ code or neural wiring, while the Design Stance invokes quantum mechanics.',
        'The Intentional Stance applies exclusively to conscious biological organisms, never to computers or thermostats.',
        'The Intentional Stance denies that any physical laws govern the system.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dennett defines the Intentional Stance as treating a system as a *rational agent* optimizing goals given its informational circumstances, whereas the Design Stance predicts from how parts are designed or selected to function (e.g., knowing a clock’s gear ratio or a heart’s valve mechanics).',
      teachingTakeaway:
        'Physical Stance = physics; Design Stance = functional parts; Intentional Stance = rationality + beliefs/desires.',
      distractorAnalysis: {
        1: {
          trapName: 'Stance Inversion',
          whyTempting: 'Uses technical terms like code and wiring.',
          refutation: 'Inspecting code or wiring belongs to the *Design* Stance (or Physical Stance), not the Intentional Stance.',
        },
        2: {
          trapName: 'Biological Chauvinism Trap',
          whyTempting: 'Commonsense restricts beliefs to humans and higher animals.',
          refutation: 'Dennett explicitly applies the Intentional Stance to chess computers and even minimally to thermostats whenever the strategy pays predictive dividends.',
        },
        3: {
          trapName: 'Anti-Physicalist Misreading',
          whyTempting: 'Confuses explanatory autonomy with physical indeterminism.',
          refutation: 'Dennett is a thoroughgoing physicalist; all three stances describe the same physical system at different levels of abstraction.',
        },
      },
    },
    {
      id: 'q005',
      number: 5,
      tier: 'Intermediate',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Dennett’s Real Patterns vs. Fodorian Realism',
      sourceAnchor: 'Daniel Dennett, "Real Patterns" (1991); Jerry Fodor, Psychosemantics (1987)',
      stem: 'How does Dennett’s "mild realism" ("Real Patterns") contrast with Jerry Fodor’s "industrial-strength" realism about propositional attitudes?',
      options: [
        'Dennett holds beliefs are objective, compressible behavioral patterns visible from the Intentional Stance without requiring discrete Mentalese tokens in the brain, whereas Fodor requires beliefs to be causal relations to inner syntactic representations.',
        'Dennett denies that belief attributions can ever be objectively true, whereas Fodor holds beliefs are purely social fictions.',
        'Fodor rejects the Language of Thought, whereas Dennett defends an innate Mentalese syntax.',
        'Both agree that thermostats possess discrete inner sentences representing room temperature.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dennett’s "mild realism" argues that intentional patterns are objectively real if they allow non-redundant predictive compression (like gliders in Conway’s Life), without needing one-to-one localized brain structures; Fodor insists real mental causation requires internal syntactic tokens in a Language of Thought.',
      teachingTakeaway:
        'Dennett: pattern realism (holistic, behavioral compression). Fodor: architectural realism (inner Mentalese tokens).',
      distractorAnalysis: {
        1: {
          trapName: 'Pure Fictionalism Caricature',
          whyTempting: 'Early critics accused Dennett of pure instrumentalism.',
          refutation: 'In "Real Patterns" (1991), Dennett explicitly rejects pure fictionalism: patterns exist objectively in the data, not merely in the observer’s eye.',
        },
        2: {
          trapName: 'Position Reversal',
          whyTempting: 'Pairs the right names with swapped doctrines.',
          refutation: 'Fodor is the champion of the Language of Thought (Mentalese), while Dennett opposes discrete Mentalese realism.',
        },
        3: {
          trapName: 'Absurd Consensus',
          whyTempting: 'Mentions thermostats, a classic Dennett example.',
          refutation: 'Neither theorist claims thermostats have discrete inner Mentalese sentences.',
        },
      },
    },
    {
      id: 'q006',
      number: 6,
      tier: 'Intermediate',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Searle’s Original vs. Derived Intentionality',
      sourceAnchor: 'John Searle, Intentionality (1983); "Minds, Brains, and Programs" (1980)',
      stem: 'According to John Searle, what distinguishes *original (intrinsic)* intentionality from *derived* and *as-if* intentionality?',
      options: [
        'Original intentionality belongs intrinsically to conscious mental states independently of outside observers, whereas derived intentionality (e.g., words on a page) is conferred by minds, and as-if intentionality (e.g., a river "seeking" the sea) is mere metaphor.',
        'Original intentionality belongs only to written sentences, while brain states have derived intentionality.',
        'Derived intentionality is possessed only by evolutionary adaptations, whereas original intentionality is created by AI training.',
        'There is no real distinction; all intentionality is equally observer-relative.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Searle divides intentional phenomena into (1) *intrinsic/original* (your belief about rain—about rain regardless of anyone else’s interpretation), (2) *derived* (the ink marks "It is raining"—about rain only because English speakers interpret them so), and (3) *as-if* (non-intentional processes described metaphorically, like water "wanting" to go downhill).',
      teachingTakeaway:
        'Searle’s hierarchy: Intrinsic (minds) → Derived (maps, sentences, programs) → As-if (metaphors like "my car doesn’t want to start").',
      distractorAnalysis: {
        1: {
          trapName: 'Direction Reversal',
          whyTempting: 'Uses the exact terms "written sentences" and "brain states".',
          refutation: 'Written sentences are Searle’s paradigm of *derived* intentionality, whereas biological minds carry *original* intentionality.',
        },
        2: {
          trapName: 'Teleological Swap',
          whyTempting: 'Connects evolutionary adaptation with "derived" history.',
          refutation: 'Searle explicitly rejects Millikan’s evolutionary reduction and insists AI programs have at most derived/as-if intentionality.',
        },
        3: {
          trapName: 'Dennettian Collapse',
          whyTempting: 'Dennett argues all intentionality is in a sense stance-dependent or derived from Darwinian selection.',
          refutation: 'This is Dennett’s view, directly opposed to Searle’s insistence on observer-independent original intentionality.',
        },
      },
    },
    {
      id: 'q007',
      number: 7,
      tier: 'Intermediate',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Direction of Fit',
      sourceAnchor: 'G.E.M. Anscombe, Intention (1957); John Searle, Intentionality (1983), Ch. 1',
      stem: 'Using Anscombe and Searle’s "Direction of Fit" taxonomy, how do beliefs and desires differ when a mismatch occurs between mind and world?',
      options: [
        'Beliefs have mind-to-world direction of fit (the belief is faulty and should change if the world differs); desires have world-to-mind direction of fit (the world must change to satisfy them).',
        'Beliefs have world-to-mind direction of fit (the world must change to match them); desires have mind-to-world direction of fit.',
        'Both beliefs and desires have mind-to-world direction of fit; only perceptions lack direction of fit.',
        'Direction of fit applies solely to speech acts, never to mental states.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Like Anscombe’s shopper’s list vs. detective’s list: if the detective writes "butter" when there is bacon in the cart, the *list* (belief) is wrong (mind-to-world fit). If the shopper puts bacon in the cart when the shopping list says "butter", the *cart* (world) fails to match the list (world-to-mind fit).',
      teachingTakeaway:
        'Belief = mind-to-world (truth); Desire/Intention = world-to-mind (fulfillment); Perception/Memory = mind-to-world with causal self-referentiality.',
      distractorAnalysis: {
        1: {
          trapName: 'Fit Inversion',
          whyTempting: 'Easy to confuse which side of "X-to-Y" must adapt.',
          refutation: 'Read "X-to-Y" as "X must conform to Y": belief (mind) must conform to world; world must conform to desire (mind).',
        },
        2: {
          trapName: 'Cognitive Homogenization',
          whyTempting: 'Both are propositional attitudes.',
          refutation: 'Desires are not falsified when the world doesn’t yet match them; they remain unsatisfied.',
        },
        3: {
          trapName: 'Speech-Act Restriction',
          whyTempting: 'Searle originally popularized direction of fit in speech act theory (assertives vs. directives).',
          refutation: 'In *Intentionality* (1983), Searle explicitly transfers direction of fit to mental states as the foundation for speech acts.',
        },
      },
    },
    {
      id: 'q008',
      number: 8,
      tier: 'Intermediate',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Searle’s Background',
      sourceAnchor: 'John Searle, Intentionality (1983), Ch. 5; The Rediscovery of the Mind (1992)',
      stem: 'In Searle’s theory of intentionality, what role does "the Background" play?',
      options: [
        'It is a set of non-intentional, pre-intentional capacities, skills, and biological know-how that enables intentional states to have determinate conditions of satisfaction.',
        'It is a library of unconscious propositional beliefs stored in Mentalese.',
        'It refers to the sensory periphery of the visual field outside focal attention.',
        'It is the external social community that fixes natural-kind reference.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Searle argues that rules and beliefs cannot interpret themselves without infinite regress; therefore, intentional states like "cut the cake" vs. "cut the grass" depend on a *non-intentional Background* of embodied capacities and habits.',
      teachingTakeaway:
        'Why doesn’t "cut the cake" mean run a lawnmower over it? Because the non-intentional Background constrains how literal meaning applies.',
      distractorAnalysis: {
        1: {
          trapName: 'Intellectualist Regression',
          whyTempting: 'Many theorists model background knowledge as tacit propositions.',
          refutation: 'Searle explicitly argues the Background is *non-representational* precisely to stop the regress of needing more rules to apply rules.',
        },
        2: {
          trapName: 'Visual Metaphor Trap',
          whyTempting: '"Background" sounds like figure-ground perception.',
          refutation: 'Searle’s Background is functional/motor/biological know-how, not peripheral vision.',
        },
        3: {
          trapName: 'Burgean Confusion',
          whyTempting: 'Social context also shapes meaning.',
          refutation: 'Searle is largely an *internalist* about intentional content; the social community is Burge’s externalist emphasis, not Searle’s Background.',
        },
      },
    },
    {
      id: 'q009',
      number: 9,
      tier: 'Basic',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Fodor’s Representational Theory of Mind',
      sourceAnchor: 'Jerry Fodor, Psychosemantics (1987), Ch. 1',
      stem: 'According to Jerry Fodor’s Representational Theory of Mind (RTM), what is a propositional attitude like *believing that snow is white*?',
      options: [
        'A computational, functional relation between a thinker and an internal mental representation (a Mentalese token) whose semantic value is that snow is white.',
        'A purely behavioral disposition to utter "Snow is white" when prompted by a linguist.',
        'A non-physical spiritual acquaintance with Platonic propositions.',
        'A brain-wide electromagnetic field lacking syntactic compositionality.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Fodor’s RTM decomposes attitudes into two elements: (1) a functional/computational box ("belief box" vs. "desire box") and (2) an internal syntactic token in the Language of Thought (Mentalese) bearing semantic content.',
      teachingTakeaway:
        'RTM = functional attitude relation ("box") + structured internal representation (Mentalese sentence).',
      distractorAnalysis: {
        1: {
          trapName: 'Logical Behaviorism',
          whyTempting: 'Behaviorists also analyze beliefs without inner states.',
          refutation: 'Fodor explicitly attacked behaviorism by insisting internal mental tokens are genuine causes of behavior.',
        },
        2: {
          trapName: 'Platonist Caricature',
          whyTempting: '"Propositional" sounds like abstract Platonic propositions.',
          refutation: 'Fodor naturalizes the relation via *physical, causal tokens* inside the head, not mystical contact with abstracta.',
        },
        3: {
          trapName: 'Anti-Syntactic Connectionism',
          whyTempting: 'Holistic connectionist networks lack classical syntax.',
          refutation: 'Fodor famously demanded *systematicity and compositionality* via discrete constituent syntax.',
        },
      },
    },
    {
      id: 'q010',
      number: 10,
      tier: 'Advanced',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'De Dicto vs. De Re Belief Reports',
      sourceAnchor: 'W.V.O. Quine, "Quantifiers and Propositional Attitudes" (1956)',
      stem: 'In Quine’s classic case of Ralph, who sees a man in a brown hat at the beach and suspects him of being a spy, yet knows Bernard J. Ortcutt as a pillar of the community (not realizing they are the same person), how do *de re* and *de dicto* analyses differ?',
      options: [
        'The *de dicto* reading ("Ralph believes [that the man in the brown hat is a spy]") attributes acceptance of a specific description/mode of presentation, whereas the *de re* reading ("Of Ortcutt, Ralph believes him to be a spy") quantifies into the attitude context about the actual object.',
        'Both *de re* and *de dicto* readings make Ralph logically inconsistent and irrational.',
        'The *de re* reading blocks existential generalization, whereas the *de dicto* reading permits substituting any co-referential name.',
        'Quine argues *de re* beliefs are uniquely conscious, while *de dicto* beliefs are always unconscious.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Under a *de dicto* reading, Ralph’s belief is tied to the specific guise ("the man in the brown hat" vs. "Ortcutt"), so he does not believe *that Ortcutt is a spy*. Under a *de re* (relational) reading, there *is* an individual (`∃x`) of whom Ralph believes `x is a spy`—creating the puzzle of how Ralph can both believe of Ortcutt that he is a spy and that he isn’t.',
      teachingTakeaway:
        '*De dicto* = belief in a dictum/proposition under a specific guise (opaque); *De re* = belief directly *of* a thing (`∃x`, transparent position).',
      distractorAnalysis: {
        1: {
          trapName: 'Irrationality Misdiagnosis',
          whyTempting: 'Ralph ends up believing both "he is a spy" and "he is not a spy" *of* the same man.',
          refutation: 'Ralph is *not* irrational—he merely lacks the empirical identity fact that the man in the brown hat = Ortcutt.',
        },
        2: {
          trapName: 'Transparency/Opacity Swap',
          whyTempting: 'Uses the exact logical tests for opacity.',
          refutation: 'It is *de dicto* contexts that block existential generalization and substitution, while *de re* positions are transparent to quantification and substitution.',
        },
        3: {
          trapName: 'Consciousness Conflation',
          whyTempting: 'Adds a familiar philosophy-of-mind distinction.',
          refutation: 'The *de re*/*de dicto* distinction concerns semantic scope and referential transparency, not consciousness.',
        },
      },
    },
    {
      id: 'q011',
      number: 11,
      tier: 'Advanced',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Quine’s Flight from Intension',
      sourceAnchor: 'W.V.O. Quine, Word and Object (1960), §45',
      stem: 'Why did Quine advocate "the flight from intension" and view Brentano’s Thesis as an argument for eliminating intentional idioms from fundamental science?',
      options: [
        'Because Quine held that genuine scientific ontology requires clear extensional identity criteria ("no entity without identity"), whereas intensional meanings and mental contents lack sharp individuation conditions.',
        'Because Quine believed propositions and meanings have rigorous, crystal-clear identity conditions.',
        'Because Quine thought Cartesian dualism had already solved the mind–body problem.',
        'Because Quine argued teleosemantics successfully reduced all belief reports to physics.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Quine turned Brentano upside down: accepting Chisholm’s claim that intentionality cannot be reduced to extensional physical language, Quine concluded that intentional idioms form a "dramatic" practical idiom rather than a *limning of the true and ultimate structure of reality*.',
      teachingTakeaway:
        'Brentano/Chisholm: Intentionality is irreducible → it’s a real mark of the mental. Quine: Intentionality is irreducible → banish it from canonical ontology!',
      distractorAnalysis: {
        1: {
          trapName: 'Quinean Opposite',
          whyTempting: 'Quine is famous for writing about identity conditions.',
          refutation: 'Quine famously attacked meanings and propositions *precisely because* they lack clear identity criteria ("no entity without identity").',
        },
        2: {
          trapName: 'Dualist Attribution',
          whyTempting: 'Brentano’s thesis is sometimes associated with dualism.',
          refutation: 'Quine was a staunch physicalist and behaviorist.',
        },
        3: {
          trapName: 'Anachronism',
          whyTempting: 'Teleosemantics is a naturalist project.',
          refutation: 'Millikan’s teleosemantics emerged in 1984, decades after Quine’s *Word and Object* (1960).',
        },
      },
    },
    {
      id: 'q012',
      number: 12,
      tier: 'Advanced',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Phenomenal Intentionality Theory (PIT)',
      sourceAnchor: 'Terence Horgan & John Tienson, "The Intentionality of Phenomenology and the Phenomenology of Intentionality" (2002); Angela Mendelovici (2018)',
      stem: 'What is the core thesis of Phenomenal Intentionality Theory (PIT) as championed by Horgan & Tienson, Kriegel, and Mendelovici?',
      options: [
        'There is a fundamental, intrinsic form of intentionality grounded solely in phenomenal consciousness ("what it is like"), which suffices for narrow content even in an envatted brain.',
        'Mental representation is exclusively fixed by external Darwinian selection and has no relation to consciousness.',
        'Only perceptual states have phenomenology; thoughts and beliefs have zero phenomenal character.',
        'Phenomenal consciousness is an illusion generated by derived linguistic symbols.',
      ],
      correctIndex: 0,
      correctExplanation:
        'PIT reverses naturalistic tracking orthodoxy: rather than explaining consciousness in terms of external representation, PIT holds that phenomenal character constitutively grounds *original intentionality*, meaning a Brain-in-a-Vat phenomenally identical to you shares your original phenomenal intentional content.',
      teachingTakeaway:
        'Tracking theories: External world → Representation → Consciousness. PIT: Phenomenal Consciousness → Original Intentionality → Derived Content.',
      distractorAnalysis: {
        1: {
          trapName: 'Teleosemantic Inversion',
          whyTempting: 'Describes Millikan’s naturalistic rival.',
          refutation: 'PIT explicitly argues against externalist tracking/teleological primacy for original intentionality.',
        },
        2: {
          trapName: 'Anti-Cognitive Phenomenology View',
          whyTempting: 'That is the standard empiricist view (e.g., Tye, Carruthers).',
          refutation: 'PIT theorists typically defend *cognitive phenomenology*—that conscious thinking itself has proprietary what-it-is-likeness that grounds conceptual content.',
        },
        3: {
          trapName: 'Illusionist Swap',
          whyTempting: 'Keith Frankish and Dennett flirt with illusionism about qualia.',
          refutation: 'PIT treats phenomenal consciousness as *real and foundational*, the bedrock of aboutness.',
        },
      },
    },
    {
      id: 'q013',
      number: 13,
      tier: 'Expert',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Weak vs. Strong Phenomenal Intentionality',
      sourceAnchor: 'Angela Mendelovici, The Phenomenal Basis of Intentionality (2018); Uriah Kriegel (2011)',
      stem: 'How do *Strong* Phenomenal Intentionality Theory (e.g., Mendelovici’s) and *Weak/Moderate* PIT (e.g., Horgan–Tienson, Kriegel) differ regarding unconscious mental states?',
      options: [
        'Weak PIT allows non-conscious states to possess derived intentionality via functional/dispositional ties to conscious states (or tracking), whereas Strong PIT holds that *all* genuine intentionality is conscious phenomenal intentionality (treating standing beliefs as mere dispositions or non-intentional).',
        'Strong PIT admits that non-conscious brain modules have original intentionality, while Weak PIT denies unconscious states exist.',
        'Both theories accept Searle’s biological naturalism without invoking phenomenology.',
        'Strong PIT embraces Putnam’s Twin Earth externalism for phenomenal content.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Strong PIT insists *only* conscious states have genuine original intentionality; standing unconscious beliefs are either *derived* (dispositions to produce conscious judgments, as in Kriegel’s interpretivism/dispositionalism) or not genuinely intentional at all ("aspectualism/eliminativism" about non-phenomenal content in Mendelovici 2018).',
      teachingTakeaway:
        'The hardest problem for PIT is sleeping beliefs ("Does a sleeping mathematician still believe 2+2=4?"). Weak vs. Strong PIT diverge right here.',
      distractorAnalysis: {
        1: {
          trapName: 'Label Swap',
          whyTempting: 'Reverses "Weak" and "Strong".',
          refutation: 'Strong PIT makes the stronger claim that *all* real intentionality is phenomenal (none is purely unconscious/tracking).',
        },
        2: {
          trapName: 'Theory Conflation',
          whyTempting: 'Searle’s Connection Principle resembles PIT.',
          refutation: 'While Searle’s Connection Principle links unconscious states to consciousness, PIT specifically grounds content in *phenomenal character* rather than Searlean biological causal powers.',
        },
        3: {
          trapName: 'Externalist Paradox',
          whyTempting: 'Some theorists try to combine phenomenal and wide content.',
          refutation: 'PIT characteristically treats phenomenal intentionality as *narrow* (supervening on internal phenomenology), contrasting with Putnamian externalism.',
        },
      },
    },
    {
      id: 'q014',
      number: 14,
      tier: 'Expert',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Searle’s Connection Principle',
      sourceAnchor: 'John Searle, The Rediscovery of the Mind (1992), Ch. 7',
      stem: 'What does Searle’s "Connection Principle" assert about deep unconscious mental states (such as Chomsky’s universal grammar rules or subpersonal cognitive states)?',
      options: [
        'All genuinely *intentional* unconscious states must in principle be accessible to consciousness; putative "deep unconscious" rules that are inaccessible in principle are merely non-intentional neurophysiological hardware.',
        'Every unconscious mental state must be directly observable through fMRI BOLD signals.',
        'Unconscious states are connected to external objects solely via evolutionary selection.',
        'Consciousness is entirely epiphenomenal and disconnected from intentionality.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Searle argues that an unconscious belief has aspectual shape ("the Morning Star" vs. "the Evening Star"), and since neurophysiology alone cannot distinguish aspectual shapes except via its capacity to generate conscious experiences, any *truly* intentional unconscious state must be at least *in principle* bringable to consciousness.',
      teachingTakeaway:
        'Connection Principle: Unconscious intentionality exists only as a disposition of the brain to produce conscious intentionality with determinate aspectual shape.',
      distractorAnalysis: {
        1: {
          trapName: 'Neuroimaging Conflation',
          whyTempting: 'Mentions physiological observability.',
          refutation: 'Searle’s principle is about first-person *conscious accessibility*, not third-person fMRI scanning.',
        },
        2: {
          trapName: 'Teleological Misattribution',
          whyTempting: 'Uses the word "connected".',
          refutation: 'Searle is arguing against cognitive science’s "deep unconscious" rules, not defending evolutionary teleosemantics.',
        },
        3: {
          trapName: 'Epiphenomenalist Inversion',
          whyTempting: 'A familiar position in philosophy of mind.',
          refutation: 'Searle makes consciousness *essential* to intentionality—the exact opposite of epiphenomenalism.',
        },
      },
    },
    {
      id: 'q015',
      number: 15,
      tier: 'Intermediate',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Causal Self-Referentiality of Perception & Intention',
      sourceAnchor: 'John Searle, Intentionality (1983), Ch. 2 & 3',
      stem: 'Why does Searle classify the Conditions of Satisfaction of visual perception and intention-in-action as "causally self-referential"?',
      options: [
        'Because every belief causes itself to be true regardless of the world.',
        'Because humans can only perceive their own brains.',
        'Because a visual experience (or intention) is only satisfied if the state of affairs it represents *itself causes* (or in intention, is *caused by*) that very mental experience.',
        'Because linguistic sentences refer causally to the ink they are printed with.',
      ],
      correctIndex: 2,
      correctExplanation:
        'If you hallucinate a yellow station wagon while one happens to be parked outside, your visual experience is *veridical* only if the station wagon outside **causes this very visual experience**—meaning the experience’s own causal link is built into its conditions of satisfaction.',
      teachingTakeaway:
        'Veridical perception requires the object to cause *this very experience*; successful action requires *this very intention-in-action* to cause the movement.',
      distractorAnalysis: {
        0: {
          trapName: 'Wishful Thinking Trap',
          whyTempting: 'Sounds like a self-fulfilling state.',
          refutation: 'Beliefs are NOT causally self-referential (you can believe Paris is in France regardless of what caused your belief).',
        },
        1: {
          trapName: 'Solipsistic Literalism',
          whyTempting: 'Misreads "self-referential" as "pointing at the brain".',
          refutation: 'The content refers to an *external object* plus the causal relation between that object and the experience.',
        },
        3: {
          trapName: 'Derived Token Confusion',
          whyTempting: 'Mentions physical tokens of words.',
          refutation: 'Searle restricts causal self-referentiality to intrinsic mental states like perception, memory, and intention-in-action.',
        },
      },
    },
    {
      id: 'q016',
      number: 16,
      tier: 'Expert',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Cognitive Phenomenology & Intentionality',
      sourceAnchor: 'David Pitt, "The Phenomenology of Cognition" (2004); Bayne & Montague (2011)',
      stem: 'How does David Pitt’s epistemic argument for *cognitive phenomenology* support Phenomenal Intentionality Theory?',
      options: [
        'He argues that understanding two different meanings of an ambiguous sentence ("Visiting relatives can be boring") produces identical sensory imagery and zero phenomenal difference.',
        'He claims cognitive phenomenology reduces entirely to inner speech (phonological rehearsal).',
        'He argues we can immediately, non-inferentially distinguish what we are consciously thinking—and two homophonic readings of an ambiguous sentence feel phenomenally different even when sensory imagery is held fixed—showing thought has proprietary cognitive phenomenology that individuates its content.',
        'He concludes that unconscious neural networks have richer phenomenology than human conscious thoughts.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Compare hearing "Flying planes can be dangerous" under its two meanings, or experiencing the sudden "aha!" of grasping a French sentence you previously only heard as phonemes (Strawson 1994; Pitt 2004). Since acoustic/visual imagery is identical yet conscious experience shifts, thinking possesses proprietary *cognitive phenomenology* that distinguishes intentional contents from the inside.',
      teachingTakeaway:
        'Strawson/Pitt test: hold outer sounds and mental images constant while switching the grasped meaning—the remaining felt shift is cognitive phenomenology.',
      distractorAnalysis: {
        0: {
          trapName: 'Conclusion Inversion',
          whyTempting: 'Uses the exact ambiguous-sentence example.',
          refutation: 'Pitt argues the two readings produce a *felt phenomenal difference*, not zero difference.',
        },
        1: {
          trapName: 'Inner-Speech Reductionism',
          whyTempting: 'Defended by Jesse Prinz and Peter Carruthers against cognitive phenomenology.',
          refutation: 'Inner-speech reductionism is the *opposition* Pitt is trying to refute using homophonic ambiguity!',
        },
        3: {
          trapName: 'Pan-Neural Fabrication',
          whyTempting: 'Sounds sophisticated.',
          refutation: 'Pitt’s argument turns strictly on first-person conscious acquaintance with one’s own occurrent thoughts.',
        },
      },
    },
    {
      id: 'q017',
      number: 17,
      tier: 'Expert',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'LLM Intentionality: Derived vs. Original Aboutness',
      sourceAnchor: 'Raphaël Millière & Cameron Buckner (2024); Murray Shanahan (2024); Coelho Mollo & Millière (2023)',
      stem: 'In 2023–2026 debates on whether Large Language Models (LLMs) possess intentionality, what is the central conceptual dividing line between Dennettian/functionalist interpreters and Searlean/PIT skeptics?',
      options: [
        'Dennettian theorists claim LLMs use biological neurotransmitters, while Searleans deny LLMs compute next-token probabilities.',
        'Both sides agree that pre-training on text automatically generates Phenomenal Intentionality.',
        'Dennettian/functionalist views argue that rich, context-sensitive predictive regularities and emergent world-models can ground genuine or quasi-original intentional patterns, whereas Searlean and PIT skeptics argue that without biological/phenomenal consciousness, LLM outputs remain purely *derived* (or *as-if*) intentionality.',
        'Both sides agree that LLMs satisfy Brentano’s Thesis only when deployed with a web browser.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Frontier philosophy of mind and AI splits sharply on LLM aboutness: Searlean/PIT frameworks deny original intentionality absent biological causal powers or phenomenal consciousness (reducing LLM tokens to derived artifacts of human corpora), while functionalist, Dennettian, and representationalist theories (e.g., Coelho Mollo & Millière 2023) examine whether RLHF, world-model circuits, and external causal grounding confer a form of *world-grounded* representation.',
      teachingTakeaway:
        'Three stances on LLM aboutness: (1) Mere derived/as-if (Searle/Bender–Koller), (2) Real-pattern intentional stance (Dennett/Shanahan), (3) Emergent world-grounded/varitel representation (Millière/Shea).',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Fabrication',
          whyTempting: 'Mentions neurotransmitters.',
          refutation: 'Neither Dennett nor Searle disputes the silicon/probabilistic architecture of LLMs.',
        },
        1: {
          trapName: 'False Consensus on PIT',
          whyTempting: 'Sounds like a bold AI thesis.',
          refutation: 'PIT skeptics typically deny that current transformer architectures possess phenomenal consciousness, hence denying PIT-based intentionality.',
        },
        3: {
          trapName: 'Tool-Use Oversimplification',
          whyTempting: 'Tool use and retrieval grounding are indeed discussed in AI grounding.',
          refutation: 'Attaching a browser alone does not settle Searlean biological or PIT phenomenal criteria.',
        },
      },
    },
    {
      id: 'q018',
      number: 18,
      tier: 'Basic',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Propositional vs. Objectual Attitudes',
      sourceAnchor: 'Bertrand Russell (1918); Tim Crane, The Objects of Thought (2013)',
      stem: 'Which mental report exemplifies a *non-propositional (objectual)* intentional attitude rather than a *propositional* attitude?',
      options: [
        'Maya believes that Mount Everest is in the Himalayas.',
        'Maya hopes that it will snow tomorrow.',
        'Maya fears spiders (or loves Anna Karenina).',
        'Maya doubts whether the bridge will hold.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Propositional attitudes take a *that*-clause ("believes *that* P", "hopes *that* P"); objectual intentional states ("fears spiders", "admires Anna Karenina", "seeks the Holy Grail") take a direct noun-phrase object rather than an explicit proposition—raising the debate over whether all intentionality reduces to propositional form (Searle, Russell) or includes irreducible object-directedness (Brentano, Crane).',
      teachingTakeaway:
        'Propositional = "S V-s *that* P"; Objectual = "S V-s O" (where O can be fictional or non-existent).',
      distractorAnalysis: {
        0: {
          trapName: 'Paradigm Belief Case',
          whyTempting: 'Names a concrete mountain.',
          refutation: '"Believes *that* Mount Everest is in the Himalayas" is a textbook *that*-clause propositional attitude.',
        },
        1: {
          trapName: 'Future Proposition Trap',
          whyTempting: 'Hope feels emotional rather than purely cognitive.',
          refutation: '"Hopes *that* it will snow tomorrow" still takes a full propositional *that*-clause.',
        },
        3: {
          trapName: 'Interrogative Clause Trap',
          whyTempting: 'Uses "whether" instead of "that".',
          refutation: '"Doubts whether P" is still propositional (taking the proposition P or ¬P as its content).',
        },
      },
    },
    {
      id: 'q019',
      number: 19,
      tier: 'Intermediate',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Modes of Presentation (Fregean Senses) in Mind',
      sourceAnchor: 'Gottlob Frege, "On Sense and Reference" (1892); Jerry Fodor, Psychosemantics (1987)',
      stem: 'Why does Philosophy of Mind require *modes of presentation* (or distinct Mentalese syntactic guises) in addition to external referents when explaining behavior?',
      options: [
        'Because Hesperus and Phosphorus are two distinct planets in different orbits.',
        'Because external referents have no causal interaction with human retinas.',
        'Because a rational agent can believe that Hesperus is visible at dusk while doubting that Phosphorus is visible at dusk—meaning psychological explanation must track *how* the referent is represented, not just the referent itself.',
        'Because modes of presentation guarantee that every belief is true.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Even though `Hesperus = Phosphorus = Venus`, an agent unaware of the astronomical identity acts differently under the guise "morning star" vs. "evening star". Psychological laws must therefore individuate thoughts more finely than bare referents (coarse-grained Russellian propositions)—either via Fregean senses or Fodorian Mentalese syntax.',
      teachingTakeaway:
        'Same referent (Venus), different cognitive significance → fine-grained modes of presentation needed to explain action.',
      distractorAnalysis: {
        0: {
          trapName: 'Astronomical Error',
          whyTempting: 'They have different appearances at dawn and dusk.',
          refutation: 'Hesperus and Phosphorus are *one and the same* planet, Venus.',
        },
        1: {
          trapName: 'Causal Isolation Claim',
          whyTempting: 'Focuses on internal mental representations.',
          refutation: 'Venus reflects sunlight that directly stimulates human retinas; the puzzle concerns *cognitive individuation*, not lack of retinal contact.',
        },
        3: {
          trapName: 'Infallibility Illusion',
          whyTempting: 'Fregean senses determine reference.',
          refutation: 'Senses can be empty ("Pegasus") or attached to false beliefs ("Hesperus is a star").',
        },
      },
    },
    {
      id: 'q020',
      number: 20,
      tier: 'Advanced',
      subfield: 'intentionality-propositional-attitudes',
      topic: 'Undirected Moods & Brentano’s Thesis',
      sourceAnchor: 'Tim Crane, "Intentionality as the Mark of the Mental" (1998); Amy Kind (2013)',
      stem: 'Why are undirected moods (such as free-floating anxiety or mild elation) and raw bodily sensations (like a dull ache) considered the toughest counterexamples to Brentano’s Thesis?',
      options: [
        'Because moods are entirely unconscious and non-phenomenal.',
        'Because moods violate *salva veritate* substitution in physics.',
        'Because they appear undeniably *mental* and conscious, yet lack a specific external or propositional object that they are clearly "about"—forcing Brentanians either to deny they are purely undirected or to widen intentionality.',
        'Because moods exist only in non-human animals.',
      ],
      correctIndex: 2,
      correctExplanation:
        'If Brentano claims *all* mental phenomena are intentional, a state of generalized anxiety *about nothing in particular* threatens necessity. Neo-Brentanians respond either by arguing moods are intentional *toward the world as a whole* (Crane, Heidegger, Mendelovici) or by restricting Brentano’s thesis to cognitive/perceptual states.',
      teachingTakeaway:
        'Counterexamples to Brentano’s *necessity*: moods/pains (mental without obvious aboutness?). Counterexamples to *sufficiency*: thermometers/sentences (aboutness without mentality?).',
      distractorAnalysis: {
        0: {
          trapName: 'Unconscious Mood Fabrication',
          whyTempting: 'Some moods are subtle.',
          refutation: 'Free-floating anxiety and elation are paradigmatically *conscious* phenomenal states.',
        },
        1: {
          trapName: 'Category Mistake',
          whyTempting: 'Mixes Chisholm’s linguistic test with moods.',
          refutation: 'Physics sentences are extensional; moods challenge Brentano’s *necessity* claim directly via phenomenology.',
        },
        3: {
          trapName: 'Taxonomic Error',
          whyTempting: 'Animal emotion is a real topic.',
          refutation: 'Moods are ubiquitous in human phenomenology.',
        },
      },
    },
    {
      id: 'q021',
      number: 21,
      tier: 'Basic',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Putnam’s Twin Earth (1750)',
      sourceAnchor: 'Hilary Putnam, "The Meaning of ‘Meaning’" (1975), pp. 223–227',
      stem: 'Why does Hilary Putnam explicitly set his Twin Earth thought experiment in the year **1750** rather than the late twentieth century?',
      options: [
        'Because water on Earth was chemically pure XYZ prior to the Industrial Revolution.',
        'Because 1750 predated the invention of natural language.',
        'Because in 1750 neither Oscar nor Twin Oscar knew modern chemistry, ensuring their internal mental descriptions ("clear, thirst-quenching liquid") were identical—eliminating internal knowledge differences as an explanation of their different referents.',
        'Because in 1750 there was no division of linguistic labor.',
      ],
      correctIndex: 2,
      correctExplanation:
        'If Twin Earth took place today, a chemist on Earth would think "H₂O" while a Twin chemist thought "XYZ", giving them *different* internal descriptions. Setting the story in **1750** guarantees that Oscar and Twin Oscar are identical in narrow psychology, isolating the external substance as the sole difference-maker.',
      teachingTakeaway:
        '1750 = pre-Daltonian parity inside the skull, proving external chemistry fixes extension even when thinkers are ignorant of it.',
      distractorAnalysis: {
        0: {
          trapName: 'Chemistry Fabrication',
          whyTempting: 'Mentions XYZ and 1750.',
          refutation: 'Earth’s water has always been H₂O.',
        },
        1: {
          trapName: 'Historical Absurdity',
          whyTempting: 'Links 1750 to language.',
          refutation: 'Oscar and Twin Oscar speak English in 1750.',
        },
        3: {
          trapName: 'Sociolinguistic Error',
          whyTempting: 'Putnam also discusses the division of linguistic labor.',
          refutation: 'While chemical experts didn’t yet exist for H₂O in 1750, Putnam’s 1750 setup specifically targets *internal psychological identity* for natural kinds, not the absence of all social labor.',
        },
      },
    },
    {
      id: 'q022',
      number: 22,
      tier: 'Basic',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Division of Linguistic Labor',
      sourceAnchor: 'Hilary Putnam, "The Meaning of ‘Meaning’" (1975), pp. 227–229',
      stem: 'What does Putnam’s "Division of Linguistic Labor" demonstrate using his personal ignorance of the difference between elm and beech trees?',
      options: [
        'That speakers who cannot tell elms from beeches fail to refer to anything at all when using the word "elm".',
        'That every citizen must memorize biological taxonomy before uttering natural-kind nouns.',
        'That a speaker’s individual mental stereotype need not suffice to pick out a kind’s extension, because the linguistic community relies on experts (e.g., botanists) to fix the reference on everyone’s behalf.',
        'That elm and beech trees belong to the same botanical species.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Putnam admits he cannot tell an elm from a beech—his internal stereotype for both is identical—yet his word "elm" still refers exclusively to elms because a cooperative linguistic community delegates criteria of identification to botanical experts.',
      teachingTakeaway:
        'Social cooperation lets non-experts refer accurately without carrying expert recognition criteria in their own heads.',
      distractorAnalysis: {
        0: {
          trapName: 'Reference-Failure Skepticism',
          whyTempting: 'Internalism implies that without discriminating knowledge, reference fails.',
          refutation: 'Putnam’s point is precisely that reference *succeeds* via social deference!',
        },
        1: {
          trapName: 'Epistemic Over-Demandingness',
          whyTempting: 'Sounds like strict internalist semantics.',
          refutation: 'Putnam’s hypothesis directly refutes the idea that every speaker must personally possess necessary and sufficient identification criteria.',
        },
        3: {
          trapName: 'Botanical Error',
          whyTempting: 'Explains why Putnam’s internal concepts feel identical.',
          refutation: 'Elms and beeches are distinct genera; Putnam’s concepts differ in extension despite identical personal stereotypes.',
        },
      },
    },
    {
      id: 'q023',
      number: 23,
      tier: 'Intermediate',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Burge’s Social (Arthritis) Externalism',
      sourceAnchor: 'Tyler Burge, "Individualism and the Mental" (1979)',
      stem: 'In Tyler Burge’s "arthritis" thought experiment, a patient worries he has arthritis in his *thigh*, and his doctor informs him arthritis only affects joints. What happens in the counterfactual community where everything inside the patient’s physical body and history up to that moment is identical, except doctors use "arthritis" to include rheumatoid ailments of the thigh?',
      options: [
        'The counterfactual patient still falsely believes he has joint-only arthritis in his thigh.',
        'The counterfactual patient undergoes a sudden change in his visual qualia.',
        'The counterfactual patient has a *different* belief (one involving the concept *tharthritis*, which is true of his thigh) solely because the social linguistic norms of his community differ—proving even non-natural-kind mental contents are socially individuated.',
        'Burge concludes that the patient had no thoughts at all prior to visiting the doctor.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Unlike Putnam’s natural-kind externalism (H₂O vs. XYZ), Burge’s anti-individualism targets *social/conceptual deference*: even when internal neurobiology and non-intentional personal history are held fixed, changing the community’s expert norms changes the patient’s concept from *arthritis* (false of his thigh) to *tharthritis* (true of his thigh).',
      teachingTakeaway:
        'Putnam = physical-environment externalism (H₂O/XYZ). Burge = social-norm externalism (arthritis/tharthritis, even with incomplete understanding).',
      distractorAnalysis: {
        0: {
          trapName: 'Individualist Refusal',
          whyTempting: 'Internalists insist both patients have the same concept in their heads.',
          refutation: 'Burge explicitly argues that holding internal phenomenology and physical states constant, the counterfactual patient’s belief is *true* of his thigh, hence a *different* content.',
        },
        1: {
          trapName: 'Phenomenal Shift Fabrication',
          whyTempting: 'Links content to phenomenology.',
          refutation: 'By stipulation of the thought experiment, all internal non-intentional physical and experiential states are identical.',
        },
        3: {
          trapName: 'Pre-Expert Eliminativism',
          whyTempting: 'The patient has an incomplete grasp of the word.',
          refutation: 'Incomplete understanding does *not* strip the patient of thoughts; it merely makes the content of those thoughts partially dependent on communal experts.',
        },
      },
    },
    {
      id: 'q024',
      number: 24,
      tier: 'Intermediate',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Narrow vs. Wide Content',
      sourceAnchor: 'Jerry Fodor, Psychosemantics (1987), Ch. 2; Gabriel Segal (2000)',
      stem: 'How did Jerry Fodor (1987) propose to capture the "narrow content" shared by Oscar on Earth and Twin Oscar on Twin Earth?',
      options: [
        'As a local neural frequency measured in Hertz.',
        'As the chemical structure H₂O.',
        'As a *function* (in the mathematical/Kaplanian sense) from external contexts to wide truth-conditional contents—not itself truth-evaluable until plugged into an environment.',
        'As an infallible Cartesian clear and distinct idea.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Seeking to preserve Fodor’s *Methodological Solipsism* (psychology should explain behavior via supervenient internal states), Fodor (1987) modeled narrow content like David Kaplan’s *character* for indexicals: an in-the-head function mapping Earth-context → H₂O-content and Twin-Earth-context → XYZ-content.',
      teachingTakeaway:
        'Fodor 1987 narrow content = `Context → Wide Content` (just as "I am tired" maps Speaker → Proposition). Fodor later abandoned narrow content in *The Elm and the Expert* (1994).',
      distractorAnalysis: {
        0: {
          trapName: 'Hardware Conflation',
          whyTempting: 'Supervenes on the brain.',
          refutation: 'A neural frequency has no semantic mapping to environmental truth-conditions.',
        },
        1: {
          trapName: 'Wide-for-Narrow Confusion',
          whyTempting: 'H₂O is central to the Twin Earth case.',
          refutation: 'H₂O is precisely what makes Oscar’s content *wide* and distinct from Twin Oscar’s XYZ!',
        },
        3: {
          trapName: 'Cartesian Drift',
          whyTempting: 'Narrow content is "in the head".',
          refutation: 'Fodor’s narrow content is functional/computational and need not even be conscious or infallible.',
        },
      },
    },
    {
      id: 'q025',
      number: 25,
      tier: 'Intermediate',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Dretske’s Informational Indicator Semantics',
      sourceAnchor: 'Fred Dretske, Knowledge and the Flow of Information (1981); Explaining Behavior (1988)',
      stem: 'In Fred Dretske’s indicator semantics, what is the foundational requirement for a signal `r` to carry *natural information* that source `s` is `F`?',
      options: [
        'A human linguist must conventionally assign meaning `F` to signal `r`.',
        'The signal `r` must be accompanied by conscious visual qualia.',
        'A nomic/lawful conditional probability `P(s is F | r) = 1` (given background channel conditions): `r` reliably indicates `F` in the way tree rings indicate a tree’s age.',
        'The consumer of `r` must act irrationally.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Dretske grounded representation in Gricean *natural meaning* (smoke means fire; tree rings mean age): an indicator carries information that `s` is `F` when, given stable channel conditions, the conditional probability that `s` is `F` given `r` is 1.',
      teachingTakeaway:
        'Natural indication = lawful covariation (`P(F|r) = 1`)—which immediately creates the *Disjunction Problem* when errors occur!',
      distractorAnalysis: {
        0: {
          trapName: 'Non-Natural Meaning Confusion',
          whyTempting: 'Describes linguistic/conventional meaning.',
          refutation: 'Dretske explicitly contrasts Gricean *non-natural* (conventional) meaning with *natural* informational indication.',
        },
        1: {
          trapName: 'PIT Substitution',
          whyTempting: 'Consciousness theories link meaning to qualia.',
          refutation: 'Dretske’s naturalistic project derives content from objective information flow, even in simple thermostats or bacteria.',
        },
        3: {
          trapName: 'Dennettian Distortion',
          whyTempting: 'Echoes rationality assumptions negatively.',
          refutation: 'Dretske’s indicator semantics relies on nomic covariation and biological recruitment, not irrationality.',
        },
      },
    },
    {
      id: 'q026',
      number: 26,
      tier: 'Advanced',
      subfield: 'semantic-externalism-naturalism',
      topic: 'The Disjunction Problem',
      sourceAnchor: 'Jerry Fodor, Psychosemantics (1987), Ch. 4; Fred Dretske, "Misrepresentation" (1986)',
      stem: 'Why does the "Disjunction Problem" threaten purely causal-covariational or bare indicator theories of mental representation?',
      options: [
        'Because human brains cannot process logical OR-gates.',
        'Because external objects never cause internal neural firing.',
        'Because if a mental symbol `COW` is caused reliably by cows *and* occasionally by horses on dark nights, pure covariation implies `COW` carries information about—and hence means—the disjunction `COW OR HORSE-ON-A-DARK-NIGHT`, making false belief impossible.',
        'Because disjunctive concepts are impossible to learn in childhood.',
      ],
      correctIndex: 2,
      correctExplanation:
        'For misrepresentation to be possible, a token of `COW` caused by a dark-night horse must be *false*. Yet on a bare causal-covariational theory, a token means whatever reliably/nomically causes it—forcing the token’s meaning to expand into `COW ∨ HORSE-ON-DARK-NIGHT`, so every dark-night horse triggers a *true* token!',
      teachingTakeaway:
        'If `Content(R) = set of all reliable causes of R`, then error collapses into disjunctive truth. Naturalism MUST break the symmetry between true causes and false causes.',
      distractorAnalysis: {
        0: {
          trapName: 'Logic-Gate Literalism',
          whyTempting: 'Mentions "disjunction" and brains.',
          refutation: 'The Disjunction Problem is a semantic puzzle about misrepresentation, not a claim about neural logic gates.',
        },
        1: {
          trapName: 'Anti-Causal Claim',
          whyTempting: 'Rejects causation outright.',
          refutation: 'The problem arises *precisely because* both true objects and misleading lookalikes cause internal tokens.',
        },
        3: {
          trapName: 'Developmental Irrelevance',
          whyTempting: 'Sounds plausible in cognitive development.',
          refutation: 'The problem is metaphysical/semantic: distinguishing error from broad disjunctive truth.',
        },
      },
    },
    {
      id: 'q027',
      number: 27,
      tier: 'Advanced',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Dretske’s Learning Period & Structuring Causes',
      sourceAnchor: 'Fred Dretske, Explaining Behavior (1988), Ch. 3–4',
      stem: 'How did Fred Dretske attempt to solve the Disjunction Problem and explain the causal efficacy of content using *learning periods* and *structuring vs. triggering causes*?',
      options: [
        'By claiming that after a critical learning period, neurons lose all causal connections to the external world.',
        'By invoking Cartesian pineal-gland interaction to override physical covariation.',
        'By anchoring content to the *type* of condition that originally recruited the indicator during a past learning period (or evolutionary selection), making later misfirings genuine errors while distinguishing the *structuring cause* (why `R` causes behavior `M`) from the *triggering cause* (the present firing of `R`).',
        'By restricting natural indication strictly to adult linguistic utterances.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Dretske (1988) adds a teleological-historical element: if state `R` was recruited during learning/selection *because* it indicated `F` (e.g., poisonous vs. nutritious berries), `R` acquires the *function* of indicating `F`. Later, if a lookalike triggers `R`, `R` misrepresents `F`—and `R`’s content acts as a *structuring cause* explaining *why* `R` is wired to motor output `M`.',
      teachingTakeaway:
        'Triggering cause = flicking the light switch (current spike). Structuring cause = wiring the switch to the bulb (why `R` moves the hand).',
      distractorAnalysis: {
        0: {
          trapName: 'Decoupling Distortion',
          whyTempting: 'Misreads the boundary between learning and post-learning.',
          refutation: 'After learning, `R` remains causally sensitive to stimuli; only its *semantic function* is anchored by the recruitment history.',
        },
        1: {
          trapName: 'Cartesian Absurdity',
          whyTempting: 'Dretske’s goal is solving mental causation.',
          refutation: 'Dretske is a strict naturalist who explains mental causation via physical structuring causes, never dualism.',
        },
        3: {
          trapName: 'Linguistic Chauvinism',
          whyTempting: 'Dretske discusses learning.',
          refutation: 'Dretske’s prime examples include non-linguistic animals, marine bacteria, and operant conditioning.',
        },
      },
    },
    {
      id: 'q028',
      number: 28,
      tier: 'Advanced',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Fodor’s Asymmetric Causal Dependence',
      sourceAnchor: 'Jerry Fodor, Psychosemantics (1987), Ch. 4; A Theory of Content (1990)',
      stem: 'Why does Jerry Fodor’s *Asymmetric Causal Dependence* theory claim that `COW`-tokens mean *cow* rather than *cow-or-horse-on-a-dark-night*, WITHOUT appealing to Darwinian evolution?',
      options: [
        'Because cows are statistically heavier than horses.',
        'Because horses never appear at night in natural habitats.',
        'Because the causal law linking horses-on-dark-nights to `COW`-tokens depends *asymmetrically* on the law linking cows to `COW`-tokens: if cows stopped causing `COW`-tokens, dark-night horses would stop too, whereas breaking the horse → `COW` link leaves the cow → `COW` link intact.',
        'Because Fodor adopts Millikan’s consumer teleosemantics under a different name.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Fodor keeps semantics purely synchronic/nomic (avoiding historical teleology): false causes ("wild" horse → `COW` tokens) are *parasitic* on true causes (cow → `COW`). Counterfactually, the horse→`COW` law depends on the cow→`COW` law, not vice versa.',
      teachingTakeaway:
        'Asymmetry test: Turn off `Cows → COW` and `Horses → COW` collapses too. Turn off `Horses → COW` (bright streetlights!) and `Cows → COW` keeps running.',
      distractorAnalysis: {
        0: {
          trapName: 'Irrelevant Property',
          whyTempting: 'Mentions cows and horses.',
          refutation: 'Mass has nothing to do with counterfactual dependence of semantic laws.',
        },
        1: {
          trapName: 'Empirical Denial',
          whyTempting: 'Would dissolve the example.',
          refutation: 'Fodor’s whole point is to accept that horses *do* sometimes cause `COW` tokens and explain why they are errors.',
        },
        3: {
          trapName: 'Naturalist Conflation',
          whyTempting: 'Both Fodor and Millikan solve the Disjunction Problem.',
          refutation: 'Fodor *fiercely opposed* Millikan’s historical teleosemantics (see Fodor 1990, Ch. 3), insisting content must be ahistorical so Swampman can have thoughts.',
        },
      },
    },
    {
      id: 'q029',
      number: 29,
      tier: 'Expert',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Objections to Asymmetric Causal Dependence',
      sourceAnchor: 'Jerry Fodor, A Theory of Content (1990); Robert Cummins (1989); Adams & Aizawa (1994)',
      stem: 'Which problem represents a classic technical challenge to Fodor’s Asymmetric Causal Dependence theory?',
      options: [
        'It fails to apply to any mammal larger than a frog.',
        'It guarantees that every Swampman is born completely unconscious.',
        'How to distinguish a "real" causal dependence from *necessary/nomic co-extensiveness* (the Qua Problem / frog-fly vs. small-black-dot indistinguishability) and how to account for thoughts about uninstantiated kinds (like *unicorn* or *phlogiston*) that lack current causal-nomic laws.',
        'It proves that narrow content is identical to wide reference.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Critics raise two deep objections to Fodor (1987/1990): (1) **Co-extensiveness / Qua Problem**: in the frog’s habitat, *fly* and *ambient black dot* or *nutritious fly* may covary symmetrically under local laws; (2) **Uninstantiated properties**: how can there be a synchronic causal law from non-existent *unicorns* to `UNICORN` tokens? (Fodor responds via compositional syntax + construction from instantiated primitives).',
      teachingTakeaway:
        'Fodor saves Swampman from historical dependence—at the cost of struggling with co-extensive properties and non-existent kinds.',
      distractorAnalysis: {
        0: {
          trapName: 'Size Absurdity',
          whyTempting: 'Fodor often discusses frogs and cows.',
          refutation: 'The theory makes no arbitrary size restriction.',
        },
        1: {
          trapName: 'Swampman Inversion',
          whyTempting: 'Swampman is a famous objection in this subfield.',
          refutation: 'Swampman threatens *Millikan’s historical teleosemantics*, whereas Fodor’s ahistorical theory is specifically designed to *grant* Swampman content!',
        },
        3: {
          trapName: 'Narrow/Wide Collapse',
          whyTempting: 'Fodor also wrote about narrow content.',
          refutation: 'Asymmetric causal dependence is a theory of *wide* denotational content, not an identification of narrow and wide content.',
        },
      },
    },
    {
      id: 'q030',
      number: 30,
      tier: 'Intermediate',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Producer vs. Consumer Teleosemantics',
      sourceAnchor: 'Ruth Millikan, "Biosemantics" (1989); Karen Neander, A Mark of the Mental (2017)',
      stem: 'In the debate between Ruth Millikan’s *consumer-based* teleosemantics and Karen Neander’s *informational/producer-based* teleosemantics, how do they disagree over what a frog’s optic-tectum bug-detector represents?',
      options: [
        'Millikan says it represents *electrical spikes*; Neander says it represents *unicorns*.',
        'Millikan holds that consumer systems have no proper functions.',
        'Neander denies that evolutionary selection plays any role in mental content.',
        'Millikan holds content is fixed by what the *consumer* (the digestive/motor system) needs for survival—namely *nutritious frog food*—whereas Neander argues content is fixed by the *producer’s* proper function to respond to *small dark moving objects* (causal-informational specificity).',
      ],
      correctIndex: 3,
      correctExplanation:
        'A notorious divide inside teleosemantics: Millikan prioritizes the **consumer** (what condition the world must satisfy for the bee flight or frog tongue-snap to yield reproductive payoff: *nectar* or *frog food*). Neander (*A Mark of the Mental*, 2017) prioritizes the **producer** (what the sensory receptor was selected to *carry information about*, e.g., *small dark moving object*, arguing frogs cannot even distinguish flies from moving pebbles perceptually).',
      teachingTakeaway:
        'Millikan (Consumer) = "frog food / fly". Neander (Producer/Informational) = "small dark moving thing" (respecting the limits of sensory processing).',
      distractorAnalysis: {
        0: {
          trapName: 'Absurd Referents',
          whyTempting: 'Uses the right names.',
          refutation: 'Neither theorist attributes *electrical spikes* or *unicorns* as the frog’s representational content.',
        },
        1: {
          trapName: 'Internal Contradiction',
          whyTempting: 'Mentions consumer systems.',
          refutation: 'Consumer proper functions are the very centerpiece of Millikan’s biosemantics.',
        },
        2: {
          trapName: 'Anti-Evolutionary Misattribution',
          whyTempting: 'Neander critiques Millikan.',
          refutation: 'Neander is herself a leading teleosemanticist whose *informational teleosemantics* is thoroughly Darwinian!',
        },
      },
    },
    {
      id: 'q031',
      number: 31,
      tier: 'Expert',
      subfield: 'semantic-externalism-naturalism',
      topic: 'The Swampman Objection to Teleosemantics',
      sourceAnchor: 'Donald Davidson, "Knowing One’s Own Mind" (1987); Ruth Millikan (1996); Karen Neander (1996)',
      stem: 'What does Donald Davidson’s "Swampman" thought experiment aim to show against historical/etiological theories of content like Millikan’s teleosemantics?',
      options: [
        'That lightning strikes in swamps regularly create conscious biological organisms.',
        'That proper functions are strictly determined by future reproductive success rather than past history.',
        'That Swampman would immediately understand Twin-Earth XYZ better than Earth H₂O.',
        'That an accidental, lightning-formed molecule-for-molecule duplicate of Davidson lacks any evolutionary or learning history—meaning historical teleosemantics must counterintuitively deny Swampman has *any* beliefs or meanings the moment he steps out of the swamp.',
      ],
      correctIndex: 3,
      correctExplanation:
        'If lightning vaporizes Davidson and instantaneously assembles an atom-for-atom duplicate from swamp molecules, Swampman walks, talks, and reacts identically to Davidson—yet has zero evolutionary selection or personal learning history. Strict etiological teleosemantics must deny Swampman has *proper functions* or mental content at `t₀`—a bullet Millikan famously bites while critics take it as a *reductio*.',
      teachingTakeaway:
        'Swampman tests historical vs. ahistorical naturalism: Millikan bites the bullet (Swampman has no content at `t₀`), whereas Fodor and PIT reject historical requirements.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Probability Confusion',
          whyTempting: 'Swampman is physically near-impossible.',
          refutation: 'Thought experiments test *metaphysical/conceptual necessity* (conceptual possibilities), not empirical probability.',
        },
        1: {
          trapName: 'Reverse-Teleology Error',
          whyTempting: 'Teleology sounds future-directed.',
          refutation: 'Etiological proper functions are backward-looking (past selection), not determined by future outcomes.',
        },
        2: {
          trapName: 'Twin-Earth Mix-Up',
          whyTempting: 'Both involve physical duplicates.',
          refutation: 'Twin Earth varies *spatial/environmental chemistry* (H₂O vs. XYZ); Swampman varies *causal-historical etiology*.',
        },
      },
    },
    {
      id: 'q032',
      number: 32,
      tier: 'Intermediate',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Fodor’s Methodological Solipsism',
      sourceAnchor: 'Jerry Fodor, "Methodological Solipsism Considered as a Research Strategy in Cognitive Psychology" (1980)',
      stem: 'What did Jerry Fodor advocate under the label "Methodological Solipsism" for cognitive psychology?',
      options: [
        'The metaphysical claim that the external world does not exist and only one’s own mind is real.',
        'The thesis that all mental content supervenes on social experts.',
        'The view that psychologists should study only solitary hermits who never speak to anyone.',
        'The research strategy that computational psychology should individuate mental states strictly by their internal syntactic/formal properties—ignoring wide external truth-conditions—because the brain only "sees" local syntax.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Fodor (1980) separated *metaphysical* solipsism (absurd!) from *methodological* solipsism: since computers and brains are syntactic engines whose causal transitions depend strictly on formal shape rather than external H₂O/XYZ referents, computational psychology should classify states narrowly ("formality condition").',
      teachingTakeaway:
        'Methodological Solipsism = "psychology cares about local causal/syntactic roles, not distant external referents" (which Burge 1986 later contested!).',
      distractorAnalysis: {
        0: {
          trapName: 'Metaphysical vs. Methodological Trap',
          whyTempting: 'The word "solipsism" usually names skepticism about the external world.',
          refutation: 'Fodor explicitly affirms the external world; he only restricts *psychological taxonomy* to internal syntactic/functional states.',
        },
        1: {
          trapName: 'Burgean Opposite',
          whyTempting: 'This is the main rival position.',
          refutation: 'Supervenience on social experts is *Tyler Burge’s anti-individualism*, which directly opposes Fodor’s methodological solipsism.',
        },
        2: {
          trapName: 'Sociological Literalism',
          whyTempting: 'Pun on "solipsism".',
          refutation: 'Social interaction still triggers internal computations; the thesis is about computational individuation.',
        },
      },
    },
    {
      id: 'q033',
      number: 33,
      tier: 'Advanced',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Burge’s Perceptual Anti-Individualism',
      sourceAnchor: 'Tyler Burge, "Individualism and Psychology" (1986); Origins of Objectivity (2010)',
      stem: 'How did Tyler Burge (1986, 2010) challenge Fodor’s Methodological Solipsism using empirical vision science (such as David Marr’s theory of vision)?',
      options: [
        'He argued that vision science ignores external physical light and studies only retinal voltage.',
        'He agreed with Fodor that Twin-Earth visual systems have identical perceptual contents.',
        'He claimed Marr’s theory proves visual perception is purely linguistic.',
        'He showed that computational vision science individuates perceptual states *externally* via environmental invariants and perceptual constancies (edges, surface depths, shadows in the organism’s normal ecological niche)—meaning even scientific psychology is anti-individualistic.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Against Fodor’s claim that scientific psychology must be narrow/individualistic, Burge examined Marr’s computational vision and showed that perceptual states (e.g., representing a 3D *edge* vs. a *crack* vs. a *shadow*) are scientifically individuated by the environmental regularities of the animal’s distal world.',
      teachingTakeaway:
        'Burge 1979 attacked individualism via *language/society*; Burge 1986/2010 attacked individualism via *empirical vision science and perceptual constancies*.',
      distractorAnalysis: {
        0: {
          trapName: 'Retinal Solipsism Trap',
          whyTempting: 'Vision begins at the retina.',
          refutation: 'Marr and Burge emphasize solving the *inverse optics problem* to recover *distal 3D surfaces*, not merely cataloguing retinal stimuli.',
        },
        1: {
          trapName: 'Internalist Concession',
          whyTempting: 'Fodor expects Twin-Earth vision to be identical.',
          refutation: 'Burge famously constructed a perceptual Twin Earth (shadows vs. cracks) where identical retinal arrays represent *different* distal features across distinct evolutionary niches.',
        },
        2: {
          trapName: 'Linguistic Reduction',
          whyTempting: 'Burge 1979 focused on words like "arthritis".',
          refutation: 'In *Origins of Objectivity* (2010), Burge argues *perceptual* representation is pre-linguistic and phylogenetically ancient.',
        },
      },
    },
    {
      id: 'q034',
      number: 34,
      tier: 'Basic',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Kripke-Putnam Rigid Designation',
      sourceAnchor: 'Saul Kripke, Naming and Necessity (1980); Hilary Putnam, "The Meaning of ‘Meaning’" (1975)',
      stem: 'Why does saying "water" is a *rigid designator* support Twin Earth externalism?',
      options: [
        'Because "water" changes its referent in every counterfactual world to whatever looks clear and wet.',
        'Because speakers rigidly refuse to revise any false empirical beliefs.',
        'Because rigid designators can only refer to abstract mathematical objects.',
        'Because "water" picks out the *same* underlying essence (H₂O) in every possible world where it exists—so even if XYZ looks watery on Twin Earth, XYZ is not water.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Unlike a non-rigid description ("the clear thirst-quenching liquid in lakes"), a *rigid designator* (Kripke 1980; Putnam 1975) tracks the actual essence (H₂O) across all counterfactual scenarios: Twin Earth’s XYZ satisfies the superficial stereotype, yet it is *not water*.',
      teachingTakeaway:
        'Non-rigid description = "whatever fills lakes here". Rigid natural-kind term = "that very stuff (H₂O)" in every possible world.',
      distractorAnalysis: {
        0: {
          trapName: 'Definition of Non-Rigid Designator',
          whyTempting: 'Describes a semantic role accurately—just the *opposite* one!',
          refutation: 'Changing referent across counterfactual worlds to whatever fills a superficial role is *non-rigid* (flaccid) designation.',
        },
        1: {
          trapName: 'Psychological Pun on "Rigid"',
          whyTempting: 'Everyday meaning of "rigid" = stubborn.',
          refutation: 'In modal semantics, "rigid" means *constant reference across possible worlds*, not cognitive stubbornness.',
        },
        2: {
          trapName: 'Mathematical Restriction',
          whyTempting: 'Numbers are rigid designators too.',
          refutation: 'Proper names ("Aristotle") and natural kind terms ("gold", "water") are paradigm rigid designators.',
        },
      },
    },
    {
      id: 'q035',
      number: 35,
      tier: 'Advanced',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Two-Dimensional Semantics & Narrow Content',
      sourceAnchor: 'David Chalmers, "The Components of Content" (2002); Frank Jackson (1998)',
      stem: 'How does Two-Dimensional (2D) Semantics preserve a notion of *narrow* mental content alongside Twin-Earth *wide* content?',
      options: [
        'By claiming Twin Earth is metaphysically impossible.',
        'By asserting that H₂O is identical to XYZ in primary intension.',
        'By eliminating reference entirely in favor of behavioral dispositions.',
        'By distinguishing a concept’s *primary (epistemic) intension*—a narrow function evaluating worlds considered *as actual* (capturing what Earth and Twin Oscar share: "the watery stuff of my acquaintance")—from its *secondary (subjunctive) intension* fixed by the actual world’s essence (H₂O vs. XYZ).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Chalmers’ 2D semantics assigns every thought two dimensions: (1) the *primary intension* (what "water" would refer to if *this* world turned out to be actual—shared by Oscar and Twin Oscar!), and (2) the *secondary intension* (evaluating counterfactual worlds keeping actual H₂O fixed—where Oscar and Twin Oscar diverge).',
      teachingTakeaway:
        '1D (Primary/Epistemic) = Narrow cognitive significance ("watery stuff around here"). 2D (Secondary/Subjunctive) = Wide metaphysical essence (H₂O vs. XYZ).',
      distractorAnalysis: {
        0: {
          trapName: 'Modal Denial',
          whyTempting: 'Could avoid the puzzle.',
          refutation: '2D semantics explicitly affirms Twin Earth’s conceivability and epistemic coherence.',
        },
        1: {
          trapName: 'Chemical Confusion',
          whyTempting: 'Primary intension groups H₂O and XYZ together.',
          refutation: 'H₂O and XYZ are *distinct* chemical kinds; what they share is satisfying the *watery-role* under the primary intension.',
        },
        2: {
          trapName: 'Behaviorist Drift',
          whyTempting: 'Eliminates wide reference.',
          refutation: '2D semantics retains full referential wide content in the secondary intension.',
        },
      },
    },
    {
      id: 'q036',
      number: 36,
      tier: 'Expert',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Shea’s Varitel Semantics & AI Representation',
      sourceAnchor: 'Nicholas Shea, Representation in Cognitive Science (2018); Coelho Mollo & Millière (2023)',
      stem: 'How does Nicholas Shea’s *Varitel Semantics* (2018) generalize Millikan’s teleosemantics so it can apply to subpersonal neural circuits and reinforcement-learning AI systems?',
      options: [
        'It requires every system to possess human phenomenal consciousness before having representations.',
        'It adopts Fodor’s asymmetric causal dependence without any functional consumers.',
        'It defines representation solely via human user interpretation.',
        'It replaces exclusive reliance on Darwinian natural selection with a pluralistic set of stabilizing processes—including evolutionary selection, individual learning/reinforcement, and persistence of functional design—that explain why exploitable causal/correlational relations between vehicle and world stabilize task performance.',
      ],
      correctIndex: 3,
      correctExplanation:
        'In *Representation in Cognitive Science* (2018), Shea’s *varitel* ("variety of teleological") semantics retains consumer-side task functions and *exploitable relations* (correlational or structural) while broadening the stabilizing history from strict Darwinian evolution to **learning (RL/reward feedback)** and **system persistence**—enabling rigorous assessment of representations in neural networks and AI agents.',
      teachingTakeaway:
        'Varitel = *varied* teleology (Darwin + ontogenetic learning + feedback) + *exploitable* world-vehicle relations.',
      distractorAnalysis: {
        0: {
          trapName: 'PIT Confusion',
          whyTempting: 'Some philosophers ground AI representation in consciousness.',
          refutation: 'Shea’s framework is deliberately *non-phenomenal*, targeting subpersonal cognitive science and neural computation.',
        },
        1: {
          trapName: 'Fodorian Misattribution',
          whyTempting: 'Shea also invokes causal relations.',
          refutation: 'Shea explicitly preserves *task functions* and *consumer exploitation*, opposing Fodor’s purely ahistorical asymmetric dependence.',
        },
        2: {
          trapName: 'Searlean Observer-Relativity',
          whyTempting: 'AI is often treated as observer-relative.',
          refutation: 'Varitel semantics seeks *naturalized, observer-independent* representational explanations of system behavior.',
        },
      },
    },
    {
      id: 'q037',
      number: 37,
      tier: 'Expert',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Grounding Problem in Next-Token Prediction vs. RLHF',
      sourceAnchor: 'Raphaël Millière & Cameron Buckner (2024); Dimitri Coelho Mollo & Raphaël Millière (2023)',
      stem: 'According to recent (2023–2026) naturalistic work on AI intentionality, why might a purely text-pretrained next-token predictor lack *world-grounded* representation compared to an agent trained via multimodal interaction or RLHF?',
      options: [
        'Because transformers lack matrix multiplication.',
        'Because next-token predictors always output random gibberish.',
        'Because RLHF grants transformers biological DNA.',
        'Because next-token prediction optimizes purely *intralinguistic* statistical fit over human text (potentially yielding structural/relational models of language), whereas genuine *world-groundedness* requires stabilizing causal-teleological feedback loops tying internal activations to distal environmental objects and success conditions.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Coelho Mollo & Millière (2023) analyze whether LLMs achieve *world-groundedness*: pure next-token prediction is tethered directly to token distribution (creating a "vector grounding" puzzle akin to the Symbol Grounding Problem), whereas multimodal grounding, tool-use feedback, or historical human-alignment loops provide partial causal-functional anchors to external states of affairs.',
      teachingTakeaway:
        'Intralinguistic predictive fit ≠ distal environmental feedback; however, human-curated corpora and RLHF introduce debate over whether LLMs have *parasitic/historical* externalism.',
      distractorAnalysis: {
        0: {
          trapName: 'Architectural Nonsense',
          whyTempting: 'Uses technical jargon.',
          refutation: 'Transformers are built entirely out of matrix multiplications.',
        },
        1: {
          trapName: 'Empirical Falsehood',
          whyTempting: 'Skeptics downplay LLM coherence.',
          refutation: 'Pure next-token predictors produce remarkably coherent, structured text—which is precisely why distinguishing surface fluency from grounded aboutness is hard!',
        },
        2: {
          trapName: 'Biological Absurdity',
          whyTempting: 'Teleosemantics often uses biological examples.',
          refutation: 'RLHF supplies *reinforcement-based functional selection*, not biological DNA.',
        },
      },
    },
    {
      id: 'q038',
      number: 38,
      tier: 'Basic',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Internalism vs. Externalism (Supervenience Definition)',
      sourceAnchor: 'Robert Stalnaker (1989); Tyler Burge (1979); Hilary Putnam (1975)',
      stem: 'Precisely stated in terms of *supervenience*, what does Semantic Externalism (Content Anti-Individualism) assert?',
      options: [
        'Mental states do not supervene on anything physical anywhere in the universe.',
        'External objects directly enter the human skull during perception.',
        'Every mental state supervenes exclusively on the firing rate of primary visual cortex.',
        'A subject’s intentional mental contents do NOT supervene solely on the subject’s intrinsic physical properties (from the skin in): two microphysically identical individuals can differ in mental content.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Semantic Externalism denies *local/intrinsic supervenience* of mental content: fixing every atom inside a thinker’s body leaves open whether their thought refers to H₂O or XYZ, or *arthritis* vs. *tharthritis*. Mental content supervenes only *widely* on brain + physical/social environment.',
      teachingTakeaway:
        'Externalism ≠ anti-physicalism! Content still supervenes on the physical—just *widely* (brain + world/history), not *locally* (brain alone).',
      distractorAnalysis: {
        0: {
          trapName: 'Dualist Conflation',
          whyTempting: 'Confuses denial of *local* supervenience with denial of *global* physical supervenience.',
          refutation: 'Most externalists (Putnam, Dretske, Fodor, Millikan) are physicalists who accept global supervenience on brain + world.',
        },
        1: {
          trapName: 'Naive Literalism',
          whyTempting: 'Play on "meanings ain’t in the head".',
          refutation: 'Externalism is about *individuation conditions* (what makes a thought the thought it is), not physical objects teleporting into the skull.',
        },
        2: {
          trapName: 'Neural Hyper-Localism',
          whyTempting: 'Sounds neuroscientific.',
          refutation: 'Restricting supervenience to V1 is an extreme form of *internalism*, the opposite of externalism.',
        },
      },
    },
    {
      id: 'q039',
      number: 39,
      tier: 'Intermediate',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Mental Fictionalism vs. Content Naturalism',
      sourceAnchor: 'Daniel Dennett (1987); Jerry Fodor (1987)',
      stem: 'Why did Jerry Fodor declare in *Psychosemantics* (1987) that if intentionality cannot be naturalized ("if aboutness is really so-and-so, it’s got to be made of something else"), that would be "the greatest intellectual catastrophe in the history of our species"?',
      options: [
        'Because Fodor wanted to defend Cartesian substance dualism.',
        'Because naturalism requires proving Twin Earth does not exist.',
        'Because Fodor believed eliminative materialism had already replaced belief talk in physics.',
        'Because commonsense belief-desire psychology ("folk psychology") is extraordinarily successful in predicting human behavior; if its core property—aboutness—cannot fit into a physicalistic natural order, then either physicalism fails or human agency is an illusion.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Fodor’s famous remark captures the high stakes of the *naturalization program*: folk psychology works brilliantly, yet physicalism cannot tolerate irreducible, primitive "aboutness". Hence physicalists urgently need a naturalistically respectable reduction of intentionality (via covariation, asymmetric dependence, or teleosemantics) to avoid Churchland-style eliminativism.',
      teachingTakeaway:
        'Fodor’s Trilemma: (1) Dualism (unacceptable), (2) Eliminativism ("catastrophe"), or (3) Naturalize intentionality in non-intentional physical/causal/teleological terms.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Naturalist Flip',
          whyTempting: 'Fodor emphasizes the difficulty of naturalizing content.',
          refutation: 'Fodor was a committed physicalist; he called the *failure* of intentionality a catastrophe, motivating him to build asymmetric causal dependence.',
        },
        1: {
          trapName: 'Misplaced Target',
          whyTempting: 'Fodor debated Twin Earth extensively.',
          refutation: 'Fodor’s "catastrophe" remark specifically concerns *whether folk psychology and intentional realism can survive naturalization*.',
        },
        2: {
          trapName: 'Eliminativist Endorsement',
          whyTempting: 'Mentions Churchland’s eliminative materialism.',
          refutation: 'Eliminative materialism *was* the catastrophe Fodor wanted to avoid!',
        },
      },
    },
    {
      id: 'q040',
      number: 40,
      tier: 'Advanced',
      subfield: 'semantic-externalism-naturalism',
      topic: 'Millikan’s Normal Conditions vs. Statistical Frequency',
      sourceAnchor: 'Ruth Millikan, Language, Thought, and Other Biological Categories (1984), Ch. 1–2',
      stem: 'In Millikan’s teleosemantics, why is a **Normal condition** (capital "N") NOT equivalent to a statistically average or frequent condition?',
      options: [
        'Because "Normal" means culturally fashionable.',
        'Because Millikan restricts Normal conditions to logically necessary tautologies.',
        'Because Normal conditions occur only inside artificial laboratories.',
        'Because a Normal condition is the specific historical circumstance under which ancestral tokens actually succeeded in performing their proper function—even if statistically most current tokens fail (like sperm cells failing to fertilize an egg, or a bee dance fooled by an experimenter).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Millikan capitalizes *Normal* to mark a *historical-explanatory* concept, not a statistical average: 99.9% of camouflage patterns or sperm cells may never yield survival/fertilization, yet the *Normal* condition for their proper function remains the rare historical scenario that explains why those genes persisted.',
      teachingTakeaway:
        'Normal (statistical) ≠ Normal (Millikanian etiological): rare historical success can fix a trait’s proper function.',
      distractorAnalysis: {
        0: {
          trapName: 'Social-Norm Equivocation',
          whyTempting: 'Everyday use of "normal".',
          refutation: 'Millikan’s *Normal* is strictly biological/etiological, applying to non-cultural animals and cells.',
        },
        1: {
          trapName: 'A Priori Trap',
          whyTempting: 'Uses logical terminology.',
          refutation: 'Normal conditions (e.g., presence of nectar at a certain solar angle) are contingent empirical ecology, never logical tautologies.',
        },
        2: {
          trapName: 'Ecological Inversion',
          whyTempting: 'Experiments disrupt Normal conditions.',
          refutation: 'Artificial laboratories typically *break* Normal evolutionary conditions rather than defining them.',
        },
      },
    },
    {
      id: 'q041',
      number: 41,
      tier: 'Basic',
      subfield: 'mental-causation-first-person',
      topic: 'Epistemic Asymmetry of Self-Knowledge',
      sourceAnchor: 'Donald Davidson, "First Person Authority" (1984); Brie Gertler, Self-Knowledge (2011)',
      stem: 'What are the two core features of *Epistemic Asymmetry* between first-person self-knowledge and third-person knowledge of another’s mind?',
      options: [
        'First-person knowledge is always inferred from watching one’s reflection, while third-person knowledge is direct telepathy.',
        'First-person authority guarantees that humans never suffer from self-deception or implicit bias.',
        'Third-person observers are always more accurate about your conscious pains than you are.',
        'A subject normally knows her own occurrent mental states *non-inferentially/non-observationally* and with a *presumption of authority*, whereas others must infer her states from behavioral or verbal evidence.',
      ],
      correctIndex: 3,
      correctExplanation:
        'First-person authority exhibits *immediacy* (you don’t observe your tone of voice to learn you think it’s Tuesday) and *authoritativeness* (your sincere avowal outweighs an observer’s behavioral guess)—without claiming Cartesian infallibility against self-deception.',
      teachingTakeaway:
        'Immediacy (no behavioral evidence needed) + Authority (default presumption over third-person guesses) = Epistemic Asymmetry.',
      distractorAnalysis: {
        0: {
          trapName: 'Complete Reversal',
          whyTempting: 'Uses the exact contrast terms.',
          refutation: 'Reverses both sides and invents telepathy.',
        },
        1: {
          trapName: 'Cartesian Infallibility Trap',
          whyTempting: 'Conflates authority with absolute perfection.',
          refutation: 'Modern accounts explicitly reject infallibility and accommodate self-deception and implicit bias.',
        },
        2: {
          trapName: 'Radical Behaviorist Overreach',
          whyTempting: 'Third parties can sometimes spot our hidden biases.',
          refutation: 'While observers can outperform us on *unconscious biases*, they are not routinely more accurate about our occurrent conscious pains and beliefs.',
        },
      },
    },
    {
      id: 'q042',
      number: 42,
      tier: 'Basic',
      subfield: 'mental-causation-first-person',
      topic: 'Ryle’s Anti-Cartesian Critique of Self-Knowledge',
      sourceAnchor: 'Gilbert Ryle, The Concept of Mind (1949), Ch. 6 ("Self-Knowledge")',
      stem: 'In *The Concept of Mind* (1949), how did Gilbert Ryle explain self-knowledge while rejecting the Cartesian "privileged access / inner theater" model?',
      options: [
        'He claimed that we possess a sixth perceptual organ ("inner eye") tuned exclusively to immaterial substances.',
        'He adopted Moran’s deliberative transparency account verbatim.',
        'He denied that humans can ever know what they themselves believe.',
        'He argued that the methods we use to know our own minds are fundamentally of the *same observational and inferential kind* we use to know others’ minds—paying heed to our own public talk, actions, and behavioral dispositions.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Ryle attacked the Cartesian "Ghost in the Machine" by defending *parity* (or near-parity) between self-knowledge and other-knowledge: you discover your own vanity, competence, or beliefs by observing your own overt actions and unspoken verbal rehearsal—you simply have a much bigger dataset on yourself than anyone else does.',
      teachingTakeaway:
        'Ryle’s parity thesis: No private inner theater! Self-knowledge = better-sampled behavioral self-observation (the direct target of Shoemaker’s Self-Blindness critique).',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian Target Confusion',
          whyTempting: 'Ryle discusses the "inner eye" extensively.',
          refutation: 'Ryle discusses the inner eye *only to ridicule and dismantle it* as the "Ghost in the Machine".',
        },
        1: {
          trapName: 'Anachronism & Doctrinal Conflict',
          whyTempting: 'Both Ryle and Moran reject Cartesian inner perception.',
          refutation: 'Moran (2001) rejects Ryle’s *observational parity* just as sharply as he rejects Cartesian inner sense, insisting self-knowledge is *agential/deliberative*.',
        },
        2: {
          trapName: 'Skeptical Caricature',
          whyTempting: 'Critics accuse behaviorists of ignoring inner life.',
          refutation: 'Ryle insists we have rich self-knowledge—just obtained via behavioral/dispositional observation rather than private introspection.',
        },
      },
    },
    {
      id: 'q043',
      number: 43,
      tier: 'Intermediate',
      subfield: 'mental-causation-first-person',
      topic: 'Shoemaker’s Self-Blindness Argument',
      sourceAnchor: 'Sydney Shoemaker, "Self-Knowledge and ‘Inner Sense’" (1994)',
      stem: 'What is the logical punchline of Sydney Shoemaker’s "Self-Blindness" argument against the Inner Sense (perceptual) model of self-knowledge?',
      options: [
        'Self-blindness is empirically common, proving humans have a weak inner eye.',
        'Inner perception is infallible even in self-blind subjects.',
        'Blind people cannot form perceptual beliefs about the external world.',
        'If self-knowledge worked like vision (an "inner eye"), a rational, conceptually competent agent could lose that inner faculty and become *self-blind* while remaining fully rational—yet any rational agent who can use "I believe P" and reason about P can already simulate/possess self-knowledge, proving self-blindness is impossible and the Inner Sense model is false.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Shoemaker argues: for any perceptual sense (sight, hearing), we can imagine an otherwise rational person lacking that sense (color-blind, deaf). Yet if George has the concept of belief and is fully rational, then whenever George believes P, he is disposed to answer "Is P true?" with "Yes", behave accordingly, and avoid Moore-paradoxical assertions ("P, but I don’t believe P"). Thus rationality itself *constitutively excludes* self-blindness, refuting the inner-perception model.',
      teachingTakeaway:
        'Perceptual faculties can fail independently of rationality; self-knowledge *cannot* fail independently of rationality → self-knowledge is constitutive of rational agency, not inner perception.',
      distractorAnalysis: {
        0: {
          trapName: 'Direction Reversal',
          whyTempting: 'Focuses on "self-blindness".',
          refutation: 'Shoemaker argues genuine self-blindness in a fully rational, conceptually competent agent is *conceptually impossible*.',
        },
        1: {
          trapName: 'Self-Contradictory Option',
          whyTempting: 'Contains key buzzwords.',
          refutation: 'By definition, a self-blind agent would lack direct self-knowledge.',
        },
        2: {
          trapName: 'Literal Blindness Equivocation',
          whyTempting: 'Pun on "blindness".',
          refutation: 'Shoemaker is modeling "blindness" to one’s own *beliefs*, not physical optic-nerve blindness.',
        },
      },
    },
    {
      id: 'q044',
      number: 44,
      tier: 'Intermediate',
      subfield: 'mental-causation-first-person',
      topic: 'Moore’s Paradox & Agential Self-Knowledge',
      sourceAnchor: 'G.E. Moore (1942); Sydney Shoemaker (1994); Richard Moran (2001)',
      stem: 'Why is an utterance of Moore’s Paradox—"It is raining, but I do not believe that it is raining"—rationally absurd despite being logically consistent (it *could* be true)?',
      options: [
        'Because meteorology proves it can never rain while someone is ignorant of it.',
        'Because it violates *salva veritate* substitution in Twin Earth.',
        'Because the word "believe" is grammatically ungrammatical in the negative.',
        'Because asserting "It is raining" expresses/commits the speaker to believing it is raining, which directly clashes with simultaneously disclaiming that commitment—showing first-person belief avowal is constitutively tied to first-order judgment.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Notice that "It is raining, but *Mary* doesn’t believe it" is completely fine, and "It *was* raining, but I didn’t believe it" is fine! The absurdity is uniquely *first-person present-tense*: asserting P puts your epistemic authority behind P, contradicting your simultaneous denial of that belief—which Shoemaker and Moran take as proof of transparency/constitutive self-knowledge.',
      teachingTakeaway:
        'Moore’s Paradox is *logically possible* (it can rain without my believing it) yet *pragmatically/rationally self-defeating* to avow.',
      distractorAnalysis: {
        0: {
          trapName: 'Logical-Empirical Confusion',
          whyTempting: 'Treats the paradox as a literal contradiction.',
          refutation: 'The two conjuncts can clearly both be true—for example, when I am locked in a windowless basement.',
        },
        1: {
          trapName: 'Subfield Mismatch',
          whyTempting: 'Combines two famous puzzles from the suite.',
          refutation: 'Moore’s Paradox has nothing to do with Twin Earth substitution.',
        },
        2: {
          trapName: 'Syntactic Fabrication',
          whyTempting: 'Blames grammar.',
          refutation: '"I do not believe it is raining" is completely grammatical.',
        },
      },
    },
    {
      id: 'q045',
      number: 45,
      tier: 'Intermediate',
      subfield: 'mental-causation-first-person',
      topic: 'Moran’s Theoretical vs. Deliberative Stance',
      sourceAnchor: 'Richard Moran, Authority and Estrangement (2001), Ch. 2–3',
      stem: 'Suppose someone says, "Looking back at my therapist’s notes and my past behavior, I suppose I must resent my brother—even though I honestly see no reason to resent him." How does Richard Moran diagnose this case?',
      options: [
        'As the gold standard of first-person deliberative authority.',
        'As an *alienated/theoretical* third-person self-attribution: the speaker takes an empirical spectator’s stance toward her own psychology rather than expressing a *deliberative avowal* grounded in reasons.',
        'As proof of Cartesian infallibility.',
        'As an impossible state that human beings never experience.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Moran contrasts *theoretical/empirical self-knowledge* (treating one’s own mind as an opaque empirical object inferred from behavioral evidence, resulting in *estrangement*) with *deliberative avowal* (deciding what to feel/believe by evaluating reasons). You can genuinely learn truths about yourself empirically, yet doing so lacks the *first-person authority* of rational agency.',
      teachingTakeaway:
        'Therapy discovery ("I must unconsciously resent him") = third-person empirical self-knowledge. Avowal ("He betrayed me, so I resent him") = Moran’s deliberative agency.',
      distractorAnalysis: {
        0: {
          trapName: 'Target Inversion',
          whyTempting: 'The speaker genuinely acquires true self-knowledge here.',
          refutation: 'Moran’s whole book *Authority and Estrangement* warns against treating this spectator’s stance as the primary model of first-person authority.',
        },
        2: {
          trapName: 'Cartesian Drift',
          whyTempting: 'Uses introspection terminology.',
          refutation: 'Infallible introspection would never require reading therapist’s notes!',
        },
        3: {
          trapName: 'Psychological Denial',
          whyTempting: 'Calls it alienated.',
          refutation: 'Moran explicitly analyzes this kind of alienated empirical self-discovery as a real, familiar human phenomenon.',
        },
      },
    },
    {
      id: 'q046',
      number: 46,
      tier: 'Advanced',
      subfield: 'mental-causation-first-person',
      topic: 'McKinsey’s Paradox',
      sourceAnchor: 'Michael McKinsey, "Anti-Individualism and Privileged Access" (1991)',
      stem: 'How does Michael McKinsey construct his apparent *reductio* (paradox) showing that Semantic Externalism is incompatible with *a priori* Privileged Access?',
      options: [
        'By arguing that Oscar knows *a priori* that water’s atomic number is H₂O.',
        'By combining (1) *a priori* armchair knowledge that "I am thinking that water is wet" with (2) *a priori* philosophical knowledge of Externalism ("thinking water-thoughts entails an external natural/social environment exists") to deduce *a priori* knowledge of contingent external reality.',
        'By claiming externalists reject all forms of perception.',
        'By arguing Twin Oscar lacks conscious visual experiences.',
      ],
      correctIndex: 1,
      correctExplanation:
        'McKinsey’s Triad: (1) Privileged access gives *a priori* warrant for "I think water is wet"; (2) Externalism gives *a priori* conceptual warrant for "If I think water is wet, then H₂O (or water/water-users) exists externally"; (3) Closure transmits warrant to "External water exists" *a priori*—an absurd armchair proof of the external world!',
      teachingTakeaway:
        'McKinsey Paradox = Armchair Self-Knowledge + Armchair Externalism → Absurd Armchair Proof of External World.',
      distractorAnalysis: {
        0: {
          trapName: 'Formula Strawman',
          whyTempting: 'H₂O is famous from Twin Earth.',
          refutation: 'McKinsey doesn’t need you to deduce the chemical formula *H₂O*—even deducing *a priori* that *some external water/community exists* is paradoxical enough.',
        },
        2: {
          trapName: 'Skeptical Distortion',
          whyTempting: 'Mentions external world skepticism.',
          refutation: 'Externalists embrace perception; the paradox is that they seem to get external knowledge *without* perception.',
        },
        3: {
          trapName: 'Zombie Drift',
          whyTempting: 'Conflates Twin Earth with philosophical zombies.',
          refutation: 'Twin Oscar has full conscious phenomenology.',
        },
      },
    },
    {
      id: 'q047',
      number: 47,
      tier: 'Advanced',
      subfield: 'mental-causation-first-person',
      topic: 'Resolving McKinsey: Transmission Failure & Burge',
      sourceAnchor: 'Crispin Wright (2000); Martin Davies (2000); Tyler Burge, "Individualism and Self-Knowledge" (1988)',
      stem: 'How do Crispin Wright and Martin Davies use **epistemic transmission failure** to reconcile Semantic Externalism with Privileged Access against McKinsey’s Paradox?',
      options: [
        'They deny that Modus Ponens is a valid rule of deductive logic.',
        'They argue that although you have warrant for `P` ("I think water is wet") and `P → Q` ("that entails external water exists"), warrant fails to *transmit* across the inference to `Q` because your ability to entertain `P` rationally presupposes `Q` already.',
        'They abandon semantic externalism and return to Cartesian internalism.',
        'They argue we have no privileged access even to our own current thoughts.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Wright and Davies diagnose McKinsey’s argument as *epistemically circular / transmission-failing* (just like G.E. Moore’s "Here is a hand → there is an external world"): an inference `P, P → Q ⊢ Q` is deductively valid yet fails to *generate* first-time justification for `Q` whenever `Q` is already a precondition for the justification of `P`.',
      teachingTakeaway:
        'Validity ≠ Warrant Transmission! Just as "I see a hand" presupposes the external world, "I think water is wet" presupposes external grounding—blocking McKinsey’s armchair shortcut.',
      distractorAnalysis: {
        0: {
          trapName: 'Logical Heresy Trap',
          whyTempting: 'Sounds like a bold logical move.',
          refutation: 'Wright and Davies accept Modus Ponens as deductively valid; the failure is *epistemic* (justification transmission), not *logical*.',
        },
        2: {
          trapName: 'Incompatibilist Surrender',
          whyTempting: 'One response to McKinsey is indeed dropping externalism.',
          refutation: 'Wright, Davies, and Burge are *compatibilists* who preserve *both* externalism and privileged access.',
        },
        3: {
          trapName: 'Skeptical Surrender',
          whyTempting: 'Another way to break the triad.',
          refutation: 'That drops Privileged Access rather than solving the paradox via transmission failure.',
        },
      },
    },
    {
      id: 'q048',
      number: 48,
      tier: 'Advanced',
      subfield: 'mental-causation-first-person',
      topic: 'Burge’s Cogito Solution to Self-Knowledge',
      sourceAnchor: 'Tyler Burge, "Individualism and Self-Knowledge" (1988)',
      stem: 'How does Tyler Burge (1988) argue that externalism does NOT undermine authoritative self-knowledge in basic self-ascriptions like "I am thinking that water is wet"?',
      options: [
        'Because to self-ascribe a thought, you must first run a chemical lab test on your local rivers.',
        'Because the second-order judgment ("I judge/think that [water is wet]") is *self-verifying* and automatically inherits whatever wide content the embedded first-order thought ("water is wet") possesses from the environment—whether Earth or Twin Earth.',
        'Because second-order thoughts are purely narrow and meaningless.',
        'Because Burge restricts self-knowledge to non-conceptual sensations.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Burge’s *cogito*-like model, even if a sleeper is secretly whisked to Twin Earth and eventually acquires XYZ-concepts ("twater"), her second-order thought "I am thinking that *twater* is wet" still gets its content right automatically—because the meta-thought *embeds and inherits* the exact same environmental content as the object-thought!',
      teachingTakeaway:
        'Slow-switching doesn’t break self-knowledge: the container thought ("I think that [P]") shares the very same wide context as the embedded thought `[P]`.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Burden Strawman',
          whyTempting: 'Sounds like what externalism *might* entail.',
          refutation: 'Burge specifically invented his argument to show you do *not* need empirical lab tests to know what you are thinking right now.',
        },
        2: {
          trapName: 'Narrow Escape Trap',
          whyTempting: 'Some internalists try this.',
          refutation: 'Burge holds that second-order self-ascriptions are *just as wide* as first-order thoughts, which is precisely why they stay matched!',
        },
        3: {
          trapName: 'Non-Conceptual Restriction',
          whyTempting: 'Pain is easier to defend than propositional attitudes.',
          refutation: 'Burge explicitly defends authoritative self-knowledge for *conceptual, propositional* thoughts.',
        },
      },
    },
    {
      id: 'q049',
      number: 49,
      tier: 'Advanced',
      subfield: 'mental-causation-first-person',
      topic: 'Williamson’s Anti-Luminosity',
      sourceAnchor: 'Timothy Williamson, Knowledge and Its Limits (2000), Ch. 4',
      stem: 'What are the two crucial premises whose joint acceptance forces a contradiction in Timothy Williamson’s Anti-Luminosity argument (e.g., gradual warming from cold to warm)?',
      options: [
        'Externalism and Phenomenal Intentionality.',
        'Luminosity (`C(tᵢ) → K(C(tᵢ))`: whenever you feel cold, you are in a position to know you feel cold) AND a safety / margin-of-error principle (`K(C(tᵢ)) → C(tᵢ₊₁)`: knowing you feel cold at `tᵢ` requires still feeling cold one imperceptible step later at `tᵢ₊₁`).',
        'Rylean behaviorism and Brentano’s intentional inexistence.',
        'Infallibility of memory and skepticism about perception.',
      ],
      correctIndex: 1,
      correctExplanation:
        'By chaining `C(tᵢ) → K(C(tᵢ))` (Luminosity) with `K(C(tᵢ)) → C(tᵢ₊₁)` (Margin of Error / Safety across imperceptible millisecond changes), feeling cold at dawn logically forces feeling cold at blazing noon—refuting Luminosity.',
      teachingTakeaway:
        'Luminosity + Safety across a gradual sorites gradient = contradiction. Since Safety is essential to genuine knowledge, *Luminosity fails*.',
      distractorAnalysis: {
        0: {
          trapName: 'Wrong Subfield Pairing',
          whyTempting: 'Real theories in this suite.',
          refutation: 'Neither Externalism nor PIT appears in Williamson’s Ch. 4 margin-of-error proof.',
        },
        2: {
          trapName: 'Irrelevant Canon',
          whyTempting: 'Famous doctrines from Subfields 1 and 3.',
          refutation: 'Williamson targets *Cartesian luminosity* using epistemic safety, not Ryle or Brentano.',
        },
        3: {
          trapName: 'Memory Diversion',
          whyTempting: 'Temporal steps `tᵢ` to `tᵢ₊₁` might look like memory.',
          refutation: 'Williamson explicitly designs the argument using *present-tense* knowledge at each step `tᵢ`, avoiding reliance on cross-time memory.',
        },
      },
    },
    {
      id: 'q050',
      number: 50,
      tier: 'Intermediate',
      subfield: 'mental-causation-first-person',
      topic: 'Know-How vs. Know-That (Ryle’s Anti-Intellectualism)',
      sourceAnchor: 'Gilbert Ryle, The Concept of Mind (1949), Ch. 2',
      stem: 'What is Gilbert Ryle’s famous "Infinite Regress Argument" against Intellectualism (the view that every skilled *knowing-how* is guided by first contemplating a *knowing-that* proposition)?',
      options: [
        'That cyclists cannot speak English while riding.',
        'If intelligent action `A` always required first mentally consulting a rule-proposition `P`, then intelligently selecting and applying `P` would itself be an intelligent mental action requiring consultation of a meta-rule `P′`, generating a vicious infinite regress.',
        'That propositional knowledge does not exist anywhere in human cognition.',
        'That learning to swim takes infinitely many years.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Ryle argued that applying a theoretical proposition intelligently is *itself* a piece of know-how! Hence if *all* know-how required prior contemplation of a rule (*knowing-that*), one could never even begin to apply the very first rule without falling into an infinite regress of meta-rules.',
      teachingTakeaway:
        'Ryle’s Regress: If action requires rule-consultation, and consulting a rule intelligently is an action, you need a rule for applying the rule ad infinitum.',
      distractorAnalysis: {
        0: {
          trapName: 'Verbalization Trap',
          whyTempting: 'Articulating balance physics is indeed hard for cyclists.',
          refutation: 'Ryle’s regress is a *logical-conceptual* argument about rule-application, not merely about verbal articulation.',
        },
        2: {
          trapName: 'Anti-Propositional Extremism',
          whyTempting: 'Ryle stresses know-how.',
          refutation: 'Ryle fully accepts *knowing-that* (e.g., knowing historical facts); he denies only that *knowing-how* reduces to it.',
        },
        3: {
          trapName: 'Literal Time Confusion',
          whyTempting: 'Misreads "infinite regress" temporally.',
          refutation: 'The regress is explanatory/structural, showing an action could never initiate under strict contemplative intellectualism.',
        },
      },
    },
    {
      id: 'q051',
      number: 51,
      tier: 'Advanced',
      subfield: 'mental-causation-first-person',
      topic: 'Stanley–Williamson Intellectualism',
      sourceAnchor: 'Jason Stanley & Timothy Williamson, "Knowing How" (2001); Stanley, Know How (2011)',
      stem: 'How do Jason Stanley and Timothy Williamson (2001) use linguistics and philosophy of mind to defend *Intellectualism* ("knowing-how is a species of knowing-that") against Ryle’s regress?',
      options: [
        'They claim cyclists must consciously recite Newtonian torque equations aloud before turning.',
        'They argue that semantically, "Hannah knows how to ride a bicycle" means there is some way `w` such that Hannah knows *that* `w` is a way for her to ride a bicycle—entertained under a *practical mode of presentation*, which does not require conscious rule-contemplation.',
        'They argue that know-how is purely a physical muscle reflex unrelated to knowledge.',
        'They endorse Ryle’s distinction between multi-track dispositions and propositional knowledge.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Drawing on compositional semantics of embedded wh-questions ("knows where/when/how to φ"), Stanley & Williamson analyze `S knows how to φ` as propositional knowledge `∃w (S knows that w is a way for S to φ)` under a **practical mode of presentation**—bypassing Ryle’s regress because knowing a proposition under a practical mode doesn’t require explicit prior contemplation of a rule.',
      teachingTakeaway:
        'Stanley–Williamson formula: `Knows how to φ` = `Knows that w is a way to φ` (via *practical mode of presentation*, analogous to indexical *de se* modes).',
      distractorAnalysis: {
        0: {
          trapName: 'Rylean Strawman',
          whyTempting: 'That is the naive intellectualism Ryle successfully refuted.',
          refutation: 'Stanley & Williamson explicitly reject conscious rule-recitation and use *practical modes of presentation* precisely to dodge Ryle’s regress.',
        },
        2: {
          trapName: 'Anti-Intellectualist Reduction',
          whyTempting: 'Emphasizes muscle memory.',
          refutation: 'That reduces know-how to non-epistemic habit—the opposite of Intellectualism.',
        },
        3: {
          trapName: 'Opposition View',
          whyTempting: 'Names Ryle’s own terminology.',
          refutation: 'Multi-track dispositions belong to Ryle’s *Anti-Intellectualism*, which Stanley & Williamson reject.',
        },
      },
    },
    {
      id: 'q052',
      number: 52,
      tier: 'Expert',
      subfield: 'mental-causation-first-person',
      topic: 'Counterexamples to Stanley–Williamson Intellectualism',
      sourceAnchor: 'Alva Noë (2005); Yuri Cath (2011); Bengson & Moffett (2011)',
      stem: 'What does the "injured/disabled concert pianist" counterexample (e.g., Alva Noë, Yuri Cath) aim to show against equating *knowing-how* with *ability*—and conversely against Stanley–Williamson Intellectualism?',
      options: [
        'It proves injured pianists forget what a piano looks like.',
        'A world-class pianist who loses her hands still *knows how* to play Chopin despite losing the *physical ability* (refuting bare ability-identification), while critics argue a novice who watches an expert and knows *that w is a way to play* still lacks *know-how*, putting pressure on Intellectualism’s practical mode of presentation.',
        'It shows that musical talent is genetically impossible to teach.',
        'It proves all propositional knowledge is illusory.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Notice the double-edged dialectic: (1) Against Rylean "know-how = ability" accounts, the injured pianist (or Snowdon’s ski instructor) *knows how* without current *ability*. (2) Against Stanley–Williamson, critics ask whether someone who merely watches and grasps a "way" demonstratively can have `know-that` without `know-how`, forcing Intellectualists to pack motor/dispositional content into the *practical mode of presentation* (raising circularity worries!).',
      teachingTakeaway:
        'Injured pianist separates *know-how* from *ability*; demonstrative-observer cases challenge Intellectualists not to smuggle *know-how* back inside "practical mode of presentation".',
      distractorAnalysis: {
        0: {
          trapName: 'Amnesia Confusion',
          whyTempting: 'Refers to forgetting.',
          refutation: 'The pianist’s memory is completely intact; only her peripheral motor effector (hands) is lost.',
        },
        2: {
          trapName: 'Nativist Non-Sequitur',
          whyTempting: 'Mentions talent.',
          refutation: 'The debate concerns the *metaphysical/epistemic nature* of know-how, not pedagogical genetics.',
        },
        3: {
          trapName: 'Global Skepticism',
          whyTempting: 'Overstates the conclusion.',
          refutation: 'The debate targets the relation between *know-how* and *know-that*, not skepticism about all propositions.',
        },
      },
    },
    {
      id: 'q053',
      number: 53,
      tier: 'Advanced',
      subfield: 'mental-causation-first-person',
      topic: 'Phenomenal Concepts Strategy (PCS)',
      sourceAnchor: 'Brian Loar, "Phenomenal States" (1990/1997); David Papineau (2002); Katalin Balog (2012)',
      stem: 'What is the core physicalist maneuver of the **Phenomenal Concepts Strategy (PCS)** when responding to Mary’s Room and Zombie conceivability arguments?',
      options: [
        'PCS concedes that qualia are non-physical properties distinct from brain states.',
        'PCS holds that the Explanatory Gap and Mary’s "new knowledge" arise from *conceptual/representational dualism*—unique first-person *phenomenal concepts* that pick out ordinary physical brain states directly without descriptive functional content—rather than ontological dualism.',
        'PCS eliminates consciousness altogether as an illusion.',
        'PCS claims Mary learns nothing at all when she leaves her black-and-white room.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Loar, Papineau, Tye, and Balog defend Type-B Physicalism via PCS: Mary already knew *every physical/functional fact* under neuroscientific concepts, yet upon seeing red she acquires a new **phenomenal concept** (often modeled as quotational or recognitional) referring to the *very same* physical brain state—explaining why physical and phenomenal concepts feel cognitively disconnected despite sharing one physical referent.',
      teachingTakeaway:
        'PCS = Two *concepts* (neuroscientific vs. first-person phenomenal), ONE *physical referent*. Epistemic gap ≠ Metaphysical gap.',
      distractorAnalysis: {
        0: {
          trapName: 'Property Dualism Surrender',
          whyTempting: 'PCS grants an *explanatory/epistemic* gap.',
          refutation: 'PCS is specifically engineered to *refute* property dualism while honoring our dualistic intuitions.',
        },
        2: {
          trapName: 'Eliminativist Confusion',
          whyTempting: 'Eliminativists also resist dualism.',
          refutation: 'Unlike eliminativists, PCS theorists affirm that phenomenal states and experiences genuinely exist (as physical states).',
        },
        3: {
          trapName: 'Hard-Line Type-A Error',
          whyTempting: 'Type-A physicalists (Dennett) deny Mary learns new facts.',
          refutation: 'PCS (Type-B physicalism) grants that Mary gains *genuinely new epistemic/conceptual knowledge*—just new *concepts* of old physical facts.',
        },
      },
    },
    {
      id: 'q054',
      number: 54,
      tier: 'Expert',
      subfield: 'mental-causation-first-person',
      topic: 'Chalmers’ Master Argument Against PCS',
      sourceAnchor: 'David Chalmers, "Phenomenal Concepts and the Explanatory Gap" (2007)',
      stem: 'How does David Chalmers’ "Master Argument" (2007) attack the Phenomenal Concepts Strategy (PCS)?',
      options: [
        'By denying that humans possess any concepts of color.',
        'By arguing a dilemma: let `C` be the physicalist’s psychological/functional account of phenomenal concepts. Either `P ∧ ¬C` (a zombie having all physical facts `P` without genuine phenomenal concepts `C`) is conceivable—in which case `C` isn’t physically explicable—or `P ∧ ¬C` is *not* conceivable, in which case `C` cannot explain our deep epistemic gap (why Mary or zombies leave out consciousness).',
        'By proving that Brian Loar’s quotational model violates Twin Earth.',
        'By arguing that phenomenal concepts are strictly third-person scientific terms.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Chalmers constructs a sharp dilemma for any physicalist theory `C` of phenomenal concepts: (1) If `C` is functionally/physically explainable, then a physical duplicate (zombie) has `C` just as we do—so `C` fails to explain why *phenomenal* concepts yield an epistemic gap zombies lack; (2) If a zombie *lacks* `C` (`P ∧ ¬C` conceivable), then phenomenal concepts themselves are not physically entailed!',
      teachingTakeaway:
        'Chalmers’ Fork on `C` (phenomenal concepts): Physically entailed → fails to explain our unique epistemic gap; Not physically entailed → fails physicalism!',
      distractorAnalysis: {
        0: {
          trapName: 'Concept Denial',
          whyTempting: 'Chalmers argues against *physicalist* accounts of phenomenal concepts.',
          refutation: 'Chalmers fully affirms phenomenal concepts—he just denies they can be physicalistically explained.',
        },
        2: {
          trapName: 'Subfield Mislink',
          whyTempting: 'Loar and Twin Earth are both in this suite.',
          refutation: 'Chalmers’ Master Argument uses conceivability/entailment (`P ∧ ¬C`), not Twin Earth reference shifts.',
        },
        3: {
          trapName: 'Definition Reversal',
          whyTempting: 'Mentions third-person science.',
          refutation: 'Phenomenal concepts are essentially *first-person*, experiential concepts.',
        },
      },
    },
    {
      id: 'q055',
      number: 55,
      tier: 'Expert',
      subfield: 'mental-causation-first-person',
      topic: 'Carruthers’ Interpretive Sensory-Access (ISA) Theory',
      sourceAnchor: 'Peter Carruthers, The Opacity of Mind (2011)',
      stem: 'How does Peter Carruthers’ **Interpretive Sensory-Access (ISA)** theory challenge Moran’s agential model and traditional inner-sense views of self-knowledge?',
      options: [
        'ISA claims humans have infallible Cartesian access to their propositional beliefs.',
        'ISA argues that there is NO direct inner access to propositional attitudes at all: we know our own beliefs and desires only by using the *same sensory-anchored Mindreading faculty* that interprets other people—turning sensory cues (inner speech, imagery, behavior) into self-attributions that are frequently confabulated.',
        'ISA holds that only non-human primates have first-person authority.',
        'ISA reduces all self-knowledge to Moran’s deliberative transparency.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Grounded in empirical confabulation studies (Nisbett & Wilson 1977; split-brain interpreter), Carruthers (2011) defends an extreme parity thesis: only *sensory* working-memory contents are globally broadcast, while our own non-sensory *attitudes* are opaque—so our mindreading system infers our beliefs from inner speech and behavior just as it reads others.',
      teachingTakeaway:
        'Moran: Deliberative agency yields direct authority. Carruthers (ISA): Attitudes are *opaque*; we self-mindread via sensory inner speech and often confabulate!',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian Opposite',
          whyTempting: 'Uses "access" in ISA.',
          refutation: 'ISA limits direct access strictly to *sensory* states and treats *propositional attitudes* as epistemically opaque.',
        },
        2: {
          trapName: 'Taxonomic Error',
          whyTempting: 'Mindreading is studied in primates.',
          refutation: 'ISA is specifically a theory of *human* metacognition and self-interpretation.',
        },
        3: {
          trapName: 'Rival Conflation',
          whyTempting: 'Both reject Cartesian inner perception of beliefs.',
          refutation: 'Carruthers explicitly attacks Moran’s transparency/agential account, claiming even apparent transparency relies on sensory inner-speech interpretation.',
        },
      },
    },
    {
      id: 'q056',
      number: 56,
      tier: 'Intermediate',
      subfield: 'mental-causation-first-person',
      topic: 'Evans’ Transparency Condition',
      sourceAnchor: 'Gareth Evans, The Varieties of Reference (1982), p. 225',
      stem: 'According to Gareth Evans’ original formulation of the Transparency Condition, how does an agent normally determine whether she believes that there will be a third world war?',
      options: [
        'By scanning her hippocampus for stored memory traces of anxiety.',
        'By attending to the very same outward considerations she would evaluate to answer whether there will *actually be* a third world war—and then prefixing "I believe that..." to the verdict.',
        'By asking a third-party psychologist to observe her facial expressions.',
        'By verifying that the belief is genetically innate.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Evans famously observed: "In making a self-ascription of belief, one’s eyes are, so to speak, or occasionally literally, directed outward—upon the world." Answering "Do I believe P?" proceeds by evaluating "Is P true?", not by peering inward at a mental state.',
      teachingTakeaway:
        'Evans’ Golden Rule: Outward-looking world evaluation + semantic ascent ("I believe that...") = non-observational self-ascription.',
      distractorAnalysis: {
        0: {
          trapName: 'Neuro-Introspective Trap',
          whyTempting: 'Sounds scientific and internal.',
          refutation: 'We cannot directly perceive our hippocampal memory traces, and Evans insists the procedure is *outward-directed*.',
        },
        2: {
          trapName: 'Third-Person Inversion',
          whyTempting: 'Reflects behavioral observation.',
          refutation: 'Evans specifically contrasts outward-looking transparency with third-person behavioral inference.',
        },
        3: {
          trapName: 'Nativist Non-Sequitur',
          whyTempting: 'Irrelevant criterion.',
          refutation: 'Geopolitical beliefs are obviously empirical, not genetically innate.',
        },
      },
    },
    {
      id: 'q057',
      number: 57,
      tier: 'Advanced',
      subfield: 'mental-causation-first-person',
      topic: 'Critiques of Moran’s Transparency (Non-Deliberative States)',
      sourceAnchor: 'Brie Gertler, "Self-Knowledge and the Transparency of Belief" (2011); Eric Schwitzgebel (2012)',
      stem: 'Which criticism poses the sharpest challenge to Moran’s attempt to ground self-knowledge universally in *deliberative transparency*?',
      options: [
        'Transparency cannot account for mathematical beliefs.',
        'Transparency struggles to explain authoritative self-knowledge of non-deliberative mental states (pains, sensations, passing imaginings, and unreasoned preferences) AND can mislead us when our explicit deliberative endorsement ("I judge P true") diverges from our deeply held implicit attitudes or biases.',
        'Transparency implies that humans are incapable of speaking in the first person.',
        'Transparency entails substance dualism.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Critics (Gertler 2011; Schwitzgebel 2012; Cassam 2014) highlight two blind spots: (1) You don’t answer "Am I in pain?" or "Am I imagining a dragon?" by asking world-directed rational questions; (2) An explicit racist or arachnophobe might sincerely conclude "Spiders are harmless" via outward evidence while still *implicitly believing/acting* as if spiders are dangerous—so outward judgment misreports the actual standing attitude!',
      teachingTakeaway:
        'Moran’s blind spots: (1) non-rational states (pain, imagination), (2) belief–avowal mismatch in implicit bias / akrasia.',
      distractorAnalysis: {
        0: {
          trapName: 'Wrong Domain',
          whyTempting: 'Mathematics is abstract.',
          refutation: 'Evaluating "Is 17 × 3 = 51?" outward is actually an *ideal* case for transparency!',
        },
        2: {
          trapName: 'Linguistic Absurdity',
          whyTempting: 'Irrelevant.',
          refutation: 'Transparency explicitly uses first-person avowals ("I believe P").',
        },
        3: {
          trapName: 'Metaphysical Drift',
          whyTempting: 'Associates first-person authority with Descartes.',
          refutation: 'Moran’s agential model is thoroughly compatible with physicalism.',
        },
      },
    },
    {
      id: 'q058',
      number: 58,
      tier: 'Expert',
      subfield: 'mental-causation-first-person',
      topic: 'Mental Causation of Wide Content',
      sourceAnchor: 'Jerry Fodor (1987); Fred Dretske (1988); Jaegwon Kim (1998)',
      stem: 'Why does Semantic Externalism create a specific **causal-efficacy puzzle** for mental content beyond general mind–body physicalism?',
      options: [
        'Because externalists deny that brains have neurons.',
        'Because local bodily movements appear to depend exclusively on local neurobiological causes from the skin in, raising the worry that *wide* relations to distant H₂O or social experts are causally inert (epiphenomenal) with respect to behavior.',
        'Because Twin Oscar is unable to walk or talk.',
        'Because wide content violates the law of gravity.',
      ],
      correctIndex: 1,
      correctExplanation:
        'If Oscar and Twin Oscar are microphysical duplicates, their muscles contract identically when reaching for a glass—so how can the *difference* between believing *water* (H₂O) vs. *twater* (XYZ) make any causal difference to behavior? Dretske (structuring causes), Burge (explanatory relevance), and Yablo (proportionality) offer distinct rescues.',
      teachingTakeaway:
        'Local motor outputs match between twins → threat that *wide* content is causally epiphenomenal unless causation is evaluated via distal/historical/proportionality explanations.',
      distractorAnalysis: {
        0: {
          trapName: 'Absurd Denial',
          whyTempting: 'Oversimplifies externalism.',
          refutation: 'Externalists fully recognize neural hardware.',
        },
        2: {
          trapName: 'Twin-Paralysis Fabrication',
          whyTempting: 'Twin Oscar differs semantically.',
          refutation: 'Twin Oscar walks, talks, and reaches identically to Oscar.',
        },
        3: {
          trapName: 'Physical Law Nonsense',
          whyTempting: 'Mentions physics.',
          refutation: 'The puzzle concerns *causal relevance and screening-off* between intrinsic brain states and extrinsic relations, not gravity.',
        },
      },
    },
    {
      id: 'q059',
      number: 59,
      tier: 'Intermediate',
      subfield: 'mental-causation-first-person',
      topic: 'The Transparency of Experience vs. Transparency of Belief',
      sourceAnchor: 'Gilbert Harman (1990); Michael Tye (1995); Richard Moran (2001)',
      stem: 'Why must philosophers carefully distinguish Gilbert Harman’s *perceptual transparency* from Richard Moran’s *deliberative transparency*?',
      options: [
        'Harman’s perceptual transparency holds that introspecting a visual experience reveals only represented external properties (e.g., redness of an apple) rather than intrinsic mental paint, whereas Moran’s deliberative transparency holds that settling "Do I believe P?" proceeds by evaluating whether P is true.',
        'Harman claims beliefs are invisible, whereas Moran claims visual objects are invisible.',
        'Both terms refer exclusively to Timothy Williamson’s Anti-Luminosity theorem.',
        'Harman’s transparency proves Cartesian dualism, whereas Moran’s disproves it.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Two famous, completely distinct "transparencies" in Philosophy of Mind: (1) **Perceptual Transparency** (G.E. Moore, Harman, Tye): when you try to inspect your experience of a blue sky, you seem to look *right through* the experience at the blueness of the sky (supporting representationalism about qualia). (2) **Deliberative Transparency** (Evans, Moran): you answer "Do I believe P?" by looking through your belief to the truth of P.',
      teachingTakeaway:
        'Harman/Tye Transparency = phenomenal/perceptual (no "mental paint" spotted). Evans/Moran Transparency = epistemic/agential ("Do I believe P?" → "Is P true?").',
      distractorAnalysis: {
        1: {
          trapName: 'Garbled Paraphrase',
          whyTempting: 'Uses "invisible" as a loose metaphor for transparent.',
          refutation: 'Neither theorist claims beliefs or physical objects are literally invisible.',
        },
        2: {
          trapName: 'Williamson Conflation',
          whyTempting: 'All three topics live in Philosophy of Mind.',
          refutation: 'Williamson’s target is epistemic *luminosity*, distinct from both Harman’s perceptual transparency and Moran’s deliberative transparency.',
        },
        3: {
          trapName: 'Metaphysical Reversal',
          whyTempting: 'Dualism is often linked with qualia.',
          refutation: 'Harman and Tye actually use perceptual transparency to *defend physicalist representationalism* against dualist qualia!',
        },
      },
    },
    {
      id: 'q060',
      number: 60,
      tier: 'Expert',
      subfield: 'mental-causation-first-person',
      topic: 'Anti-Luminosity & Epistemic Warrant for Introspection',
      sourceAnchor: 'Selim Berker, "Luminosity Regained" (2008); Amia Srinivasan, "Are We Luminous?" (2015)',
      stem: 'How does Selim Berker (2008) attempt to block Timothy Williamson’s Anti-Luminosity argument for conscious phenomenal states like pain or feeling cold?',
      options: [
        'By denying that pain can ever change gradually.',
        'By rejecting Williamson’s universal *margin-of-error principle* (`K(Cᵢ) → Cᵢ₊₁`) for *constitutive/phenomenal* beliefs: arguing that knowledge grounded directly in the phenomenal state itself (rather than external perceptual discrimination) does not require safety against imperceptible temporal shifts.',
        'By claiming that everyone feels freezing cold at noon.',
        'By conceding that consciousness does not exist.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Berker (2008) concedes Williamson’s proof is valid *if* Safety (`K(Cᵢ) → Cᵢ₊₁`) holds universally, yet argues that Safety is motivated by *external perceptual* cases (estimating tree height), whereas direct phenomenal acquaintance has a *constitutive* epistemic link that doesn’t fail merely because an adjacent future millisecond lacks the state.',
      teachingTakeaway:
        'To save Luminosity from Williamson, you must either reject Safety for direct phenomenal acquaintance (Berker) or accept non-classical/fuzzy thresholds—Srinivasan (2015) argues even internalists cannot escape non-luminosity under norm-guidance.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Denial',
          whyTempting: 'Would block the sorites gradient.',
          refutation: 'Obviously pains and thermal sensations can fade gradually over time.',
        },
        2: {
          trapName: 'Accepting the Absurd Conclusion',
          whyTempting: 'Mocks the end of the sorites chain.',
          refutation: 'Obviously nobody is trying to save luminosity by claiming noon feels freezing!',
        },
        3: {
          trapName: 'Illusionist Retreat',
          whyTempting: 'Removes the target state.',
          refutation: 'Berker is defending *phenomenal luminosity*, not eliminating consciousness.',
        },
      },
    },
  ],
};

export default suite;
