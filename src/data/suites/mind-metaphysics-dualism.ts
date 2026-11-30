import type { PhilosophySuite } from '../../types/philosophy.ts';

const suite: PhilosophySuite = {
  id: 'mind-metaphysics-dualism',
  code: '01',
  title: 'Dualism, Physicalism & Mental Causation',
  subtitle: 'Interactionism, Supervenience, Causal Exclusion & Multiple Realizability',
  group: 'Philosophy of Mind',
  guideWords: 'RES COGITANS — SUPERVENIENCE',
  summary:
    'This suite investigates the foundational metaphysics of mind: What kind of thing is a mind, how does it relate to physical matter, and how can mental states causally move physical bodies? Beginning with Descartes’ Real Distinction, Elisabeth of Bohemia’s conservation/contact challenge, and Jaegwon Kim’s Pairing Problem, we trace how dissatisfaction with dualism birthed Place–Feigl–Smart Identity Theory and Davidson’s Anomalous Monism, only to collide with Kim’s Causal Exclusion Argument. We then evaluate non-reductive defenses (Yablo’s proportionality, Shoemaker–Wilson subset realization), functionalism and Polger–Shapiro’s skeptical audit of multiple realizability, Block’s China Brain and Blockhead arguments, and contemporary Russellian monism / constitutive panpsychism confronting the Combination Problem.',
  primarySources: [
    'René Descartes, Meditations on First Philosophy (1641, esp. Meditations II & VI)',
    'Princess Elisabeth of Bohemia & René Descartes, Correspondence (1643)',
    'U. T. Place, "Is Consciousness a Brain Process?" (British Journal of Psychology, 1956)',
    'Herbert Feigl, "The \'Mental\' and the \'Physical\'" (Minnesota Studies, 1958)',
    'J. J. C. Smart, "Sensations and Brain Processes" (Philosophical Review, 1959)',
    'Hilary Putnam, "Minds and Machines" (1960) & "Psychological Predicates" (1967)',
    'David K. Lewis, "An Argument for the Identity Theory" (1966) & "Psychophysical and Theoretical Identifications" (1972)',
    'Donald Davidson, "Mental Events" (1970)',
    'Jerry Fodor, "Special Sciences (or: The Disunity of Science as a Working Hypothesis)" (Synthese, 1974)',
    'Ned Block, "Troubles with Functionalism" (1978) & "Psychologism and Behaviorism" (1981)',
    'Frank Jackson, "Epiphenomenal Qualia" (Philosophical Quarterly, 1982)',
    'Stephen Yablo, "Mental Causation" (Philosophical Review, 1992)',
    'Jaegwon Kim, Mind in a Physical World (1998) & Physicalism, or Something Near Enough (2005)',
    'Thomas W. Polger & Lawrence A. Shapiro, The Multiple Realization Book (Oxford UP, 2016)',
  ],
  etymologyLexicon: [
    {
      term: 'Res Cogitans / Res Extensa',
      transliteration: 'Latin: thinking thing / extended thing',
      tradition: 'Cartesian Rationalism',
      meaning:
        'Descartes’ two mutually exclusive created substances: mind whose principal attribute is thought (non-spatial) and body whose principal attribute is spatial extension.',
      source: 'Descartes, Meditations II & VI; Principles of Philosophy I.53',
      contrastTerm: 'Neutral Monism / Hylomorphism',
      teachingCue: 'Non-spatial vs. spatial is what creates Elisabeth’s geometry problem, not just "spiritual vs. material".',
    },
    {
      term: 'Real Distinction (Distinctio Realis)',
      transliteration: 'Latin: distinctness between substances',
      tradition: 'Scholastic & Cartesian Metaphysics',
      meaning:
        'Two things are really distinct iff each can exist independently of the other (at least by divine power), as opposed to modal or conceptual distinction.',
      source: 'Descartes, Meditations VI & Replies to Objections I/IV',
      contrastTerm: 'Modal Distinction',
      teachingCue: 'Conceivability of separation → God can separate → really distinct substances.',
    },
    {
      term: 'Topic-Neutral Translation',
      tradition: 'Australian Materialism',
      meaning:
        'A paraphrase of a mental report (e.g., "There is something going on in me which is like what goes on when I see an orange") that neither presupposes physicalism nor dualism, leaving neuroscience free to identify the state with a brain process.',
      source: 'J. J. C. Smart, "Sensations and Brain Processes" (1959)',
      contrastTerm: 'Analytic Behaviorism',
      teachingCue: 'Topic-neutrality removes dualist-loaded vocabulary without collapsing into mere behavior.',
    },
    {
      term: 'Nomological Dangler',
      tradition: 'Mid-Century Physicalism',
      meaning:
        'A supposed non-physical mental property or law that "dangles" outside the unified causal-explanatory net of physics via brute psychophysical bridge laws.',
      source: 'Herbert Feigl (1958); J. J. C. Smart (1959)',
      contrastTerm: 'Ontological Identity',
      teachingCue: 'Smart’s Occam’s Razor punchline: why posit dangling correlations when identity explains them for free?',
    },
    {
      term: 'Anomalism of the Mental',
      tradition: 'Davidsonic Non-Reductive Physicalism',
      meaning:
        'The thesis that there are no strict, exceptionless psychophysical or psychological laws because mental attribution is governed by holistic norms of rationality rather than closed physical law.',
      source: 'Donald Davidson, "Mental Events" (1970)',
      contrastTerm: 'Bridge-Law Reduction',
      teachingCue: 'No strict laws ≠ no causation; causation holds between individual events regardless of how we describe them.',
    },
    {
      term: 'Supervenience',
      transliteration: 'Latin: supervenire (to come upon / follow after)',
      tradition: 'Analytic Metaphysics of Mind',
      meaning:
        'Asymmetric covariance relation: A-properties supervene on B-properties iff there can be no A-difference without a B-difference.',
      source: 'Jaegwon Kim, "Concepts of Supervenience" (1984)',
      contrastTerm: 'Metaphysical Grounding',
      teachingCue: 'Supervenience is a modal pattern ("no A-difference without B-difference"), NOT yet an explanation of why A tracks B.',
    },
    {
      term: 'Causal Closure of the Physical (CDP)',
      tradition: 'Physicalist Metaphysics',
      meaning:
        'Every physical effect that has a cause at time t has a sufficient physical cause at time t (or, probabilistically, its objective chances are fixed solely by prior physical conditions).',
      source: 'Jaegwon Kim (1998, 2005); David Papineau (2002)',
      contrastTerm: 'Interactionist Dualism',
      teachingCue: 'Notice CDP does NOT say "only physical things exist"—it says physics never needs to leave the physical world to find sufficient causes.',
    },
    {
      term: 'Quiddity',
      transliteration: 'Latin: quidditas ("whatness")',
      tradition: 'Scholasticism / Contemporary Russellian Monism',
      meaning:
        'The intrinsic, non-relational categorical nature of a fundamental physical entity that grounds its dispositional or structural profile described by physics.',
      source: 'Bertrand Russell (1927); David Chalmers (2015)',
      contrastTerm: 'Pure Dispositionalism / Structuralism',
      teachingCue: 'Physics tells us what mass and charge DO; quiddities are what mass and charge ARE in themselves.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Core Taxonomy & Foundational Arguments',
      competency:
        'Distinguish substance dualism, property dualism, type/token identity, functionalism, and panpsychism; reconstruct Descartes’ Real Distinction, Elisabeth’s objection, and Smart’s Occam’s Razor.',
      diagnosticCheck:
        'Can explain in plain language why "no mental difference without a physical difference" does not automatically mean "mental = physical".',
    },
    {
      tier: 'Intermediate',
      focus: 'Modal, Semantic & Structural Mechanics',
      competency:
        'Master topic-neutral translations, weak vs. strong vs. global supervenience, Davidson’s three principles, Putnam’s machine tables, and Block’s China Brain.',
      diagnosticCheck:
        'Can diagnose why Weak Supervenience fails to rule out cross-world zombie variation and why Davidson’s anomalism risks property epiphenomenalism.',
    },
    {
      tier: 'Advanced',
      focus: 'Exclusion, Multiple Realization Audits & Neo-Dualisms',
      competency:
        'Trace Kim’s Supervenience/Exclusion Argument and Pairing Problem, assess Hempel’s Dilemma, Blockhead psychologism, Nida-Rümelin’s Neo-Cartesianism, and Jaworski’s hylomorphism.',
      diagnosticCheck:
        'Can pinpoint exactly which premise of Kim’s Exclusion Argument is denied by Yablo’s proportionality vs. Shoemaker’s subset realization.',
    },
    {
      tier: 'Expert',
      focus: '2016–2026 Research Frontiers & Formal Metaphysics',
      competency:
        'Evaluate Polger & Shapiro’s Official Recipe against neuroplasticity, grounding vs. supervenience formulations of physicalism, and Russellian panpsychism’s Combination Problem.',
      diagnosticCheck:
        'Can adjudicate whether subset realization collapses into type-level fragmentation or whether constitutive panpsychism resolves the Combination Problem without strong emergence.',
    },
  ],
  coreConcepts: [
    {
      id: 'cartesian-real-distinction',
      name: 'Cartesian Real Distinction & Conceivability Argument',
      tier: 'Basic',
      subfield: 'dualism-interaction',
      plainEnglishIntro:
        'Start Here: Before technical definitions, think of Descartes asking whether mind and body are like two sides of one coin (inseparable in reality even if you think about one side at a time) or like a driver and a car (two genuinely separate things that can exist apart). Descartes argues that because you can clearly and coherently imagine existing as a thinking mind without any physical body at all, mind and body must be genuinely distinct substances.',
      definition:
        'In Meditation VI, Descartes argues that because he has a clear and distinct idea of himself solely as a thinking, non-extended thing (res cogitans) and a clear and distinct idea of body solely as an extended, non-thinking thing (res extensa), God can bring about whatever is clearly and distinctly conceived; therefore mind and body can exist apart and are really distinct substances.',
      intuitiveAnalogy:
        'Think of a software simulation versus the laptop hardware—except Descartes goes further: unlike ordinary software that needs silicon to run, he claims a pure thinking thing is completely intelligible with zero spatial parts, whereas a body is completely intelligible as pure geometry with zero thought.',
      mechanism:
        '1) Epistemic premise: I clearly and distinctly understand mind as wholly thinking/unextended and body as wholly extended/unthinking. 2) Modal-theological bridge: Whatever I clearly and distinctly conceive as separate, God can make exist separately (so separate existence is metaphysically possible). 3) Metaphysical criterion (Real Distinction): If X can exist without Y, X and Y are non-identical substances. Conclusion: Mind ≠ Body.',
      nuanceAndEdgeCases:
        'Arnauld (Fourth Objections) immediately flagged a crucial trap: perhaps my clear idea of mind without body only reflects *ignorance* of a hidden physical nature (like knowing a right triangle has a 90-degree angle without yet noticing Pythagoras’ theorem). Descartes replied that unlike a triangle whose definition is incomplete without all geometric properties, his concepts of thought and extension are *complete* (adequate as substance-concepts), each excluding the other’s principal attribute. Also note: Descartes is NOT merely saying "I can doubt my body exists" (that is the Masked Man Fallacy in Meditation II!); Meditation VI upgrades doubt to *clear and distinct conceivability of complete essences*.',
      argueAndTeachPlaybook:
        'In seminar, block the cheap textbook refutation ("Descartes commits the Masked Man Fallacy!") by showing that Descartes explicitly rejects that inference in the Preface/Replies and relies instead on *complete essence exclusion* in Meditation VI. Then press the real weak point: how do we know introspection reveals the *complete* essence of thought?',
      researchFrontierGap:
        'Contemporary modal dualists (Chalmers 1996/2010; Nida-Rümelin 2007) replace Descartes’ divine omnipotence bridge with two-dimensional semantics (primary vs. secondary intensions) or non-descriptive subject-awareness, while physicalist critics (Papineau, Balog) defend Phenomenal Concept Strategy to explain why conceivability fails to entail metaphysical possibility.',
      linkedConceptIds: ['divisibility-argument', 'conceivability-vs-metaphysical-possibility', 'property-vs-substance-dualism'],
      linkedSuiteIds: ['mind-consciousness-qualia-self', 'mind-intentionality-representation'],
      primarySource: 'Descartes, Meditations on First Philosophy (1641), Meditation VI & Fourth Replies',
      recallAnchor: 'Complete essence + Divine separability → Real Distinction (not mere Meditation II doubt!).',
    },
    {
      id: 'elisabeth-interaction-problem',
      name: 'Elisabeth of Bohemia’s Interaction Objection',
      tier: 'Intermediate',
      subfield: 'dualism-interaction',
      plainEnglishIntro:
        'Start Here: Imagine a ghost trying to push a coffee mug across a table. Under 17th-century physics, moving an object requires surface contact and pushing—things that only spatial, solid bodies can do. Princess Elisabeth asked Descartes a devastatingly simple question: if your mind has zero size, zero shape, and zero location, how on earth can it shove physical particles inside your brain?',
      definition:
        'In her May–June 1643 letters to Descartes, Princess Elisabeth of Bohemia challenges Cartesian interactionism by noting that on Descartes’ own mechanistic physics, motion requires physical contact and extension; an unextended, immaterial mind cannot exert push, impulse, or directional guidance on an extended body (the pineal gland).',
      intuitiveAnalogy:
        'Asking how an unextended soul steers a physical brain is like asking how the number 7 can dent a steel bumper: there is no shared spatial interface where force or contact can get a grip.',
      mechanism:
        '1) Mechanistic premise: Physical motion changes only via contact and impact between extended surfaces (res extensa). 2) Dualist premise: Mind (res cogitans) lacks extension, surface, and spatial boundary. 3) Therefore, mind cannot make contact with or impart motion to animal spirits in the pineal gland. 4) Moreover, any alteration in physical momentum or energy by an immaterial agent violates physical conservation laws (later sharpened by Leibniz into conservation of vis viva / linear momentum).',
      nuanceAndEdgeCases:
        'Descartes’ reply (comparing soul-body action to scholastic "heaviness" or gravity acting across space without surface contact) actually *backfired* philosophically: Elisabeth rightly countered that treating gravity as an immaterial quality was an obscure scholastic relic Descartes himself rejected in physics! Also note: contemporary physics allows non-contact fields, so modern descendants of Elisabeth’s problem shift from "literal surface contact" to (a) Causal Closure / conservation laws and (b) Jaegwon Kim’s *Pairing Problem* (without spatial location, what pairs Mind A with Body A rather than Body B?).',
      argueAndTeachPlaybook:
        'Teach Elisabeth as the *originator* of the modern causal-exclusion literature, not a mere historical footnote. Contrast two versions of the objection: (1) Mechanical-contact objection (historical, tied to Cartesian physics) and (2) Conservation + Pairing objection (live today against non-spatial souls).',
      researchFrontierGap:
        'Quantum interactionists (e.g., Beck & Eccles 1992; Schwartz, Stapp & Beauregard 2005) argue mind biases quantum collapse probabilities without adding energy, but face both decoherence timescales in warm wet brains (Tegmark 2000) and the question of whether altering collapse probabilities still violates Born-rule closure.',
      linkedConceptIds: ['kims-pairing-problem', 'parallelism-occasionalism', 'causal-closure-physical'],
      linkedSuiteIds: ['neuro-consciousness-agency', 'cogsci-computation-dynamics'],
      primarySource: 'Princess Elisabeth of Bohemia & Descartes, Correspondence (May–July 1643)',
      recallAnchor: 'No extension → no contact/impulse → how does an unextended mind steer the pineal gland?',
    },
    {
      id: 'mind-brain-identity-theory',
      name: 'Mind-Brain Identity Theory (Type Physicalism)',
      tier: 'Basic',
      subfield: 'physicalism-supervenience',
      plainEnglishIntro:
        'Start Here: Lightning used to look like a mysterious sky-fire distinct from electricity, until scientists discovered lightning IS an electrical discharge—not two things running side by side, but one single thing seen in two ways. Mind-Brain Identity Theory says the exact same thing about sensations: pain is not *caused by* C-fiber firing; pain literally IS a brain process, just described in everyday feeling-language rather than neuroscience.',
      definition:
        'Developed by U. T. Place (1956), Herbert Feigl (1958), and J. J. C. Smart (1959), Mind-Brain Identity Theory (Type Physicalism) holds that each type of mental state or sensation (e.g., pain) is contingently—or, post-Kripke, necessarily a posteriori—identical to a specific type of neurophysiological brain state, analogously to "water = H2O" or "lightning = electrical discharge".',
      intuitiveAnalogy:
        'The Morning Star and the Evening Star are two different ways humans spot the exact same planet, Venus. Identity theorists say "feeling a sharp sting" and "nociceptive neural pattern N firing" are two modes of access to the exact same brain event.',
      mechanism:
        '1) Semantic clearance (Smart): Use *topic-neutral translations* ("Something is going on in me like what goes on when...") so phenomenal reports do not smuggle in non-physical properties by definition. 2) Empirical correlation: Neuroscience correlates sensation-type M with brain-process-type B. 3) Parsimony (Occam’s Razor): Positing M = B eliminates brute psychophysical bridge laws ("nomological danglers") with no loss of explanatory power.',
      nuanceAndEdgeCases:
        'Crucial distinction: Identity theorists mean *identity* ("is" of identity, like "Clark Kent is Superman"), NOT *composition* or *causation*. If brain process B *causes* sensation M, then B and M are still two distinct things! Also distinguish *Type* Identity (every pain across all creatures = neural type B) from *Token* Identity (this specific pain event = this specific brain event). Putnam’s Multiple Realizability objection targets *Type* Identity, leaving *Token* Identity intact—though Polger & Shapiro (2016) argue Type Identity is far less dead than textbook orthodoxy claims.',
      argueAndTeachPlaybook:
        'Always test students with Smart’s "Objection 4" (the afterimage objection): "Even if the brain isn’t yellow-orange, my afterimage IS yellow-orange!" Answer: there is no yellow-orange object in the brain; rather, *having a yellow-orange afterimage* (the experience-event) is identical to a brain process.',
      researchFrontierGap:
        'Modern Type-Identity / "Phenomenal Realism + Identity" revivals (Polger & Shapiro 2016; Papineau 2002; Goff’s critiques) debate whether fine-grained neural functional taxonomy undermines Multiple Realizability enough to rehabilitate local or species-specific type identities (e.g., "pain-in-humans = neural mechanism M").',
      linkedConceptIds: ['topic-neutral-translations', 'multiple-realizability', 'polger-shapiro-mr-critique'],
      linkedSuiteIds: ['neuro-reduction-mechanisms', 'mind-consciousness-qualia-self'],
      primarySource: 'Place (1956); Feigl (1958); Smart, "Sensations and Brain Processes" (1959)',
      recallAnchor: 'Identity kills nomological danglers: sensation = brain process (like lightning = electrical discharge).',
    },
    {
      id: 'kims-causal-exclusion',
      name: 'Jaegwon Kim’s Causal Exclusion (Supervenience) Argument',
      tier: 'Advanced',
      subfield: 'physicalism-supervenience',
      plainEnglishIntro:
        'Start Here: Suppose your headache (M) makes you reach for aspirin, and your headache completely depends on a brain state (P). If your brain state P is ALREADY 100% sufficient by itself to trigger the motor neurons that move your arm, what causal work is left for the headache M to do? Unless your arm-reach gets magically "double-caused" twice over like two independent firing-squad bullets hitting at once, either M IS P (reduction) or M does nothing at all (epiphenomenalism).',
      definition:
        'Jaegwon Kim’s Supervenience/Exclusion Argument (1998, 2005) shows that Non-Reductive Physicalism (NRP)—which affirms mental-physical distinctness, mental causation, physical causal closure, and supervenience—is unstable: because any mental cause M supervenes on a physical base P that is already causally sufficient for the physical effect P′ (and thus for any mental effect M′), M is causally excluded unless M = P.',
      intuitiveAnalogy:
        'Imagine a high-level "weather icon" on your phone screen (M) hovering over a live atmospheric pressure sensor chip (P). Every physical consequence of the storm is already driven by the underlying physics; if the icon isn’t literally identical to the underlying physical circuitry, the icon is just a passive display—unless we accept absurd systematic overdetermination.',
      mechanism:
        '1) Mind-Body Supervenience: Any M at t has a physical supervenience base P at t. 2) M causes M′ (mental-to-mental causation). 3) Because M′ itself requires a physical base P′, M causes M′ only by causing P′ (downward causation). 4) Causal Closure of the Physical (CDP): P at t is already a sufficient physical cause of P′. 5) Exclusion Principle: No single event has two distinct sufficient causes at the same time (barring genuine overdetermination, which cannot be systematic for every mental act). 6) Conclusion: Either M = P (reductive physicalism) or M is causally inert (epiphenomenalism).',
      nuanceAndEdgeCases:
        'Wait—why can’t M cause P′ *through* P, or why isn’t M + P like two people lifting a heavy sofa together? Because M and P are at *different metaphysical levels* (synchronic supervenience), NOT two partial co-causes! And if M ≠ P yet both are individually sufficient for P′, that creates systematic overdetermination on every single voluntary blink or thought. Notice Kim’s deep irony: Supervenience was invented by non-reductive physicalists (Davidson, Fodor) to avoid reduction, yet Kim uses Supervenience *itself* to drive downward causation straight into Causal Closure!',
      argueAndTeachPlaybook:
        'Draw Kim’s famous "diamond diagram" (M → M′ above P → P′, with vertical determination arrows P ↑ M and P′ ↑ M′). Ask the class: "Which of the four pillars—Distinctness, Supervenience, Closure, or Exclusion—do you sacrifice?" This maps every contemporary physicalist position cleanly onto one corner of the diagram.',
      researchFrontierGap:
        'Current debate (2015–2026) splits over whether Exclusion presupposes a contested "oomph/production" view of causation rather than interventionist difference-making (Woodward 2015; List & Menzies 2009), and whether grounding/metaphysical-dependence removes the competition between M and P (Bennett 2003/2017; Wilson 2018).',
      linkedConceptIds: ['causal-closure-physical', 'yablo-proportionality', 'subset-realization', 'explanatory-overdetermination'],
      linkedSuiteIds: ['neuro-reduction-mechanisms', 'cogsci-computation-dynamics'],
      primarySource: 'Jaegwon Kim, Mind in a Physical World (1998) & Physicalism, or Something Near Enough (2005)',
      recallAnchor: 'Supervenience + Closure + Exclusion = M must reduce to P or go epiphenomenal.',
    },
    {
      id: 'machine-functionalism',
      name: 'Turing-Machine Functionalism',
      tier: 'Basic',
      subfield: 'functionalism-multiple-realizability',
      plainEnglishIntro:
        'Start Here: What makes a piece of plastic and metal a "mousetrap" or a "carburetor"? Not the specific atoms it’s made of—you can build a mousetrap out of wood, brass, or 3D-printed nylon—but what it DOES: its input-output role. Machine functionalism says mental states are like software states in a Turing machine: pain isn’t a biological tissue type; pain is the functional state wired between tissue-damage inputs, distress-outputs, and transitions to other mental states.',
      definition:
        'Introduced by Hilary Putnam (1960, 1967), Machine Functionalism identifies a mental state type not with a physical hardware type, but with a probabilistic Turing-machine table state defined solely by its causal-transition relations to sensory inputs, behavioral outputs, and other internal states.',
      intuitiveAnalogy:
        'A chess game can be played on carved oak pieces, magnetic travel discs, or pixel arrays in RAM. What makes a state "being in check" is its rule-governed relation to other board positions and legal moves—not oak vs. silicon.',
      mechanism:
        '1) Model a cognitive agent as a probabilistic automaton specified by a machine table mapping (Current State S_i, Sensory Input I_j) → (Next State S_k, Motor Output O_m, with probability p). 2) Any physical system (human brain, octopus nervous system, alien silicon circuit) whose physical states isomorphically realize that machine table has those mental states. 3) Thus, psychology is autonomous from neurobiology: hardware is merely the *realizer*, while the *functional organization* is the mental state.',
      nuanceAndEdgeCases:
        'Putnam himself later *abandoned* strict Machine Functionalism (in *Representation and Reality*, 1988)! Why? Two lethal flaws: (1) A classic Turing machine can only be in *one* global total state at a time, whereas humans are simultaneously in thousands of beliefs, desires, and pains (requiring compositional/sub-systemic functionalism instead of one monolithic machine table); (2) *Triviality arguments* (Putnam 1988, Searle 1990) argue almost any open physical rock can be mapped onto a finite-state automaton unless causal counterfactuals constrain state transitions.',
      argueAndTeachPlaybook:
        'Distinguish clearly between (a) Putnam’s *Machine* Functionalism (automaton table states) and (b) Lewis/Armstrong’s *Causal-Role* Functionalism (folk-psychological Ramsey sentences). Showing *why* Putnam abandoned his own brainchild gives students instant mastery over post-1988 philosophy of mind.',
      researchFrontierGap:
        'In 2023–2026 AI consciousness debates (Butlin, Long, Bengio et al. 2023), computational functionalism returns in operationalized form as "computational functionalist indicators" for LLMs and artificial agents, clashing directly with biological/substrate views (Seth, Godfrey-Smith) and Block-style absent-qualia critiques.',
      linkedConceptIds: ['multiple-realizability', 'causal-role-analytic-functionalism', 'block-china-brain'],
      linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-foundations-semantics', 'ai-agency-agi-limits'],
      primarySource: 'Hilary Putnam, "Minds and Machines" (1960) & "Psychological Predicates" / "The Nature of Mental States" (1967)',
      recallAnchor: 'Mind = probabilistic machine-table state (inputs + other states → outputs + next states), hardware-independent.',
    },
    {
      id: 'multiple-realizability',
      name: 'Multiple Realizability (MR)',
      tier: 'Intermediate',
      subfield: 'functionalism-multiple-realizability',
      plainEnglishIntro:
        'Start Here: Think of a clock. One clock uses swinging brass pendulums, another uses vibrating quartz crystals, and another uses cesium atoms—yet all three tell time accurately. If minds work like clocks, then humans, octopuses, and hypothetical Martians might all feel "pain" or "hunger" using completely different physical hardware, meaning "pain" cannot be identical to any single brain chemical or neuron type.',
      definition:
        'Formulated by Putnam (1967) and generalized to all special sciences by Jerry Fodor (1974), Multiple Realizability is the thesis that a single mental or higher-level functional kind M can be implemented by radically heterogeneous lower-level physical mechanisms P_1, P_2, ..., P_n that share no unified physical kind, thereby refuting Type Identity Theory and classical bridge-law reduction.',
      intuitiveAnalogy:
        'Economics’ concept of "monetary exchange" can be realized by gold coins, paper notes, tally sticks, or cryptographic ledgers. Trying to reduce "money" to a single metallurgical equation misses the real cross-hardware generalization.',
      mechanism:
        '1) Suppose psychological kind M (e.g., pain) occurs in mammals (C-fibers/nociceptive cortex), cephalopods (radically different neural organization), and hypothetical silicon Martians. 2) If Type Identity held (M = P_human), then octopuses lacking P_human could not feel pain—false. 3) If you try identifying M with the *disjunction* (P_1 ∨ P_2 ∨ ... ∨ P_n), Fodor (1974) argues wild disjunctions are not natural scientific kinds and fail to appear in unified physical laws. 4) Therefore, psychological kinds cannot be type-reduced to physical kinds.',
      nuanceAndEdgeCases:
        'Wait: two huge caveats often skipped in introductory classes! First, Kim (1992, *Multiple Realization and the Metaphysics of Reduction*) countered with the *Disjunctive Dilemma*: if P_1, P_2, P_3 are genuinely causally heterogeneous, then by the *Causal Inheritance Principle*, M cannot be a single unified causal kind either—so psychology fractures into *species-specific* ("local") reductions (pain-in-humans = P_1, pain-in-octopuses = P_2). Second, Polger & Shapiro (2016) argue many textbook cases (eyes, corkscrews, neural plasticity) fail to show *different mechanisms performing the same function* once grain-size is matched!',
      argueAndTeachPlaybook:
        'Use the "Grain-Size Matching Test": before cheering for Multiple Realizability, check whether you described the mental function coarsely ("memory") while describing the brain finely ("exact ion channels")! Matching coarse-to-coarse or fine-to-fine often makes apparent MR vanish.',
      researchFrontierGap:
        'Active neurophilosophy and AI debates (Polger & Shapiro 2016; Aizawa & Gillett 2009; Cao 2022) test whether Transformer attention circuits vs. biological cortical circuits genuinely multiply realize cognitive kinds or perform subtly *different* functions at the algorithmic level.',
      linkedConceptIds: ['machine-functionalism', 'polger-shapiro-mr-critique', 'mind-brain-identity-theory'],
      linkedSuiteIds: ['cogsci-computation-dynamics', 'neuro-reduction-mechanisms', 'ai-foundation-interpretability'],
      primarySource: 'Putnam (1967); Jerry Fodor, "Special Sciences" (Synthese, 1974)',
      recallAnchor: 'Same mental kind M, heterogeneous physical realizers P_1, P_2 → Type Identity fails (unless Kim/Polger-Shapiro strike back).',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-cartesian-to-exclusion',
      title: 'From Cartesian Interactionism to Kim’s Exclusion Crisis',
      subfield: 'dualism-interaction',
      arcSummary:
        'Tracks how the difficulty of explaining mind-to-body causation drove philosophy from substance dualism to identity theory, then non-reductive physicalism, and right back into a structural exclusion crisis.',
      synthesisTakeaway:
        'Whether you start as a Cartesian dualist or a non-reductive physicalist, affirming BOTH mental-physical distinctness AND physical causal sufficiency creates an acute causal bottleneck.',
      linkedConceptIds: ['cartesian-real-distinction', 'elisabeth-interaction-problem', 'kims-pairing-problem', 'kims-causal-exclusion'],
      steps: [
        {
          stepNumber: 1,
          label: 'Cartesian Real Distinction',
          thinkerOrText: 'Descartes, Meditations VI (1641)',
          claim: 'Mind (unextended thought) and body (extended matter) are distinct substances capable of separate existence.',
          transitionWhy: 'Separating their essences completely raises the immediate question of how two totally heterogeneous substances can interact.',
        },
        {
          stepNumber: 2,
          label: 'Elisabeth’s Contact & Conservation Challenge',
          thinkerOrText: 'Princess Elisabeth of Bohemia, Letters (1643)',
          claim: 'An unextended substance cannot exert spatial push or contact on bodily particles without violating physical mechanics.',
          transitionWhy: 'Even if we abandon 17th-century contact mechanics, the modern problem survives in spatial/causal pairing.',
        },
        {
          stepNumber: 3,
          label: 'Kim’s Pairing Problem',
          thinkerOrText: 'Jaegwon Kim, Physicalism, or Something Near Enough (2005)',
          claim: 'Without spatial location, nothing can pair Soul A causally with Body A rather than an identical Body B.',
          transitionWhy: 'To guarantee localized mental causation, philosophers turned to physicalism—either reducing mind to brain or making mind supervene on brain.',
        },
        {
          stepNumber: 4,
          label: 'Non-Reductive Physicalism & Causal Exclusion',
          thinkerOrText: 'Davidson (1970) → Kim (1998/2005)',
          claim: 'Supervenient non-physical mental properties get elbowed out by their already-sufficient physical bases under Causal Closure.',
          transitionWhy: 'Thus, the very causal problem that sank Cartesian dualism reappears inside non-reductive physicalism!',
        },
      ],
    },
    {
      id: 'chain-identity-functionalism-mr',
      title: 'Identity Theory → Functionalism → Multiple Realizability Critique',
      subfield: 'functionalism-multiple-realizability',
      arcSummary:
        'Follows the rise of mid-century Type Physicalism, its overthrow by Putnam/Fodor’s Multiple Realizability argument, and the contemporary neo-identity counterattack by Kim and Polger–Shapiro.',
      synthesisTakeaway:
        'Neither naive Type Identity nor sloppy Multiple Realizability wins by default; rigor demands matching functional and mechanistic grain sizes.',
      linkedConceptIds: ['mind-brain-identity-theory', 'machine-functionalism', 'multiple-realizability', 'polger-shapiro-mr-critique'],
      steps: [
        {
          stepNumber: 1,
          label: 'Type Identity Theory',
          thinkerOrText: 'Place (1956), Feigl (1958), Smart (1959)',
          claim: 'Mental state types (like pain) are empirically identical to brain state types via topic-neutral phrasing and Occam’s Razor.',
          transitionWhy: 'Too chauvinistic: ties mental kinds rigidly to mammalian neuroanatomy.',
        },
        {
          stepNumber: 2,
          label: 'Functionalism & Multiple Realizability',
          thinkerOrText: 'Putnam (1967), Fodor (1974)',
          claim: 'Mental kinds are functional roles multiply realized across diverse biological or silicon substrates.',
          transitionWhy: 'Seemed to refute Type Identity permanently—until critics examined what MR actually requires.',
        },
        {
          stepNumber: 3,
          label: 'Local Reduction & Causal Inheritance',
          thinkerOrText: 'Jaegwon Kim (1992)',
          claim: 'If realizers differ causally, the higher-level kind splinters into species-specific type identities.',
          transitionWhy: 'Paved the way for empirical audits of alleged MR examples in biology and neuroscience.',
        },
        {
          stepNumber: 4,
          label: 'The Official Recipe Audit',
          thinkerOrText: 'Polger & Shapiro, The Multiple Realization Book (2016)',
          claim: 'Genuine MR requires the SAME higher-level function implemented by DIFFERENT relevantly-typed mechanisms; most cases fail grain-matching.',
          transitionWhy: 'Restores Type Identity as a live empirical hypothesis for specific psychological kinds.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-descartes-real-distinction',
      title: 'Descartes’ Real Distinction (Conceivability) Argument',
      subfield: 'dualism-interaction',
      proponent: 'René Descartes',
      sourceWork: 'Meditations on First Philosophy, Meditation VI (1641)',
      premises: [
        'P1: I have a clear and distinct idea of myself solely as a thinking, non-extended thing (res cogitans), and a clear and distinct idea of body solely as an extended, non-thinking thing (res extensa).',
        'P2: Whatever I can clearly and distinctly understand apart from one another can be created apart by God (so their separate existence is metaphysically possible).',
        'P3: By Leibniz’s Law (Indiscernibility of Identicals), if X can exist without Y, then X is not identical to Y.',
      ],
      bridgeRule: 'Modal Bridge: Clear & distinct complete-concept separability → Metaphysical possibility of separate existence.',
      conclusion: 'My mind (soul) is really distinct from my body and can exist without it.',
      steelmanVersion:
        'Read through Fourth Replies: Descartes does not claim mere ignorance of bodily dependence; he claims to grasp the *complete substance-essence* of thought and extension such that neither conceptually requires the other, grounding genuine metaphysical separability.',
      classicObjection:
        'Arnauld (Fourth Objections) & Kripkean a posteriori necessity: Just as "Water exists without H2O" seemed conceivable before chemistry yet is metaphysically impossible, conceiving thought without neural activity may only track an epistemic gap, not complete essence.',
      counterReply:
        'Descartes (and modern Chalmers/Nida-Rümelin) replies that water’s superficial appearance does not reveal water’s essence, whereas in consciousness/thought the essence is directly revealed ("no appearance/reality gap for phenomenal thought").',
      seminarDebateMove:
        'Ask your opponent: "Do you deny that phenomenal consciousness reveals its essence directly, or do you deny that clear conceivability tracks metaphysical possibility?"',
      teachingAnalogy:
        'You can imagine a triangle without remembering Pythagoras’ theorem (incomplete grasp), vs. grasping "pure thought" completely without extension.',
    },
    {
      id: 'arg-kim-exclusion',
      title: 'Kim’s Causal Exclusion (Supervenience) Argument',
      subfield: 'physicalism-supervenience',
      proponent: 'Jaegwon Kim',
      sourceWork: 'Mind in a Physical World (1998) & Physicalism, or Something Near Enough (2005)',
      premises: [
        'P1 (Supervenience): Every mental property instance M at t has a physical supervenience base P at t that necessitates M.',
        'P2 (Mental Causation): M causes another mental instance M′ at t+1 (or physical behavior B).',
        'P3 (Downward Causation): To cause M′, M must cause M′’s physical supervenience base P′ (since P′ necessitates M′).',
        'P4 (Causal Closure of the Physical): P at t is already a sufficient physical cause of P′ at t+1.',
        'P5 (Exclusion): No effect has two distinct sufficient simultaneous causes unless it is a genuine, non-accidental case of overdetermination.',
      ],
      bridgeRule: 'Supervenience + Closure + Anti-Overdetermination forces Reduction (M = P) or Epiphenomenalism (M inert).',
      conclusion: 'Either M is identical to (reducible to) P, or M is causally epiphenomenal; Non-Reductive Physicalism cannot preserve genuine irreducible mental causation.',
      steelmanVersion:
        'Kim’s argument does NOT depend on treating causation as billiard-ball "oomph" alone; even on counterfactual/nomic sufficiency, once P guarantees P′, any independent causal relevance of non-identical M renders P′ systematically double-guaranteed.',
      classicObjection:
        'Yablo (1992) & Bennett (2003): Exclusion only applies to *independent* rival causes. Because M is *metaphysically grounded/realized by* P (determinable vs. determinate, like scarlet vs. red), M and P do not compete like two firing-squad riflemen!',
      counterReply:
        'Kim (1998/2005) replies that calling M a "determinable" (red) merely renames the problem: only the *determinate* physical micro-states possess real causal powers—higher-level determinables are conceptual abstractions unless reduced to disjunctive/subset micro-powers.',
      seminarDebateMove:
        'Force the non-reductive physicalist to commit: "Is the mental property M adding a brand-new causal power P lacks (violating Closure), or only a subset of P’s powers (Shoemaker/Wilson)?"',
      teachingAnalogy:
        'A pigeon is trained to peck at crimson (P) or at red (M). Which property is *proportional* to the pecking—crimson or red? Yablo uses this to rescue M!',
    },
    {
      id: 'arg-block-china-brain',
      title: 'Ned Block’s China Brain (Homunculi-Headed System) Argument',
      subfield: 'functionalism-multiple-realizability',
      proponent: 'Ned Block',
      sourceWork: '"Troubles with Functionalism" (Minnesota Studies, 1978)',
      premises: [
        'P1: If Machine/Causal Functionalism is true, any physical system realizing the exact functional organization of a human mind for an hour possesses the exact same mental states—including conscious pain and qualia.',
        'P2: Suppose all ~1 billion citizens of China are given two-way radios and mimic the exact input-output firing topology of each neuron in a human brain controlling a mechanical body for one hour.',
        'P3: It is deeply doubtful (implausible / intuitively false) that this nation-wide radio network as a whole possesses qualitative conscious experiences (qualia), even though it is functionally isomorphic to a conscious brain.',
      ],
      bridgeRule: 'Functional Isomorphism without Phenomenal Consciousness → Functionalism is too liberal (fails sufficiency for qualia).',
      conclusion: 'Functionalism fails as a complete theory of consciousness/mental states because it leaves out the qualitative nature of experience (Absent Qualia).',
      steelmanVersion:
        'Block does not merely rely on "bizarre scale" intuition! His deeper point is that functionalism treats *organizational isomorphism* as *metaphysically sufficient* for phenomenology without offering any principled reason why billion-person signal-passing should feel like tasting strawberries.',
      classicObjection:
        'Dennett & Lycan ("intuition pump" / "brain chauvinism"): Why shouldn’t the China Brain be conscious if each neuron in your own skull is just as non-conscious as a person holding a radio? Size and speed don’t negate functional reality.',
      counterReply:
        'Block distinguishes *empirical* doubts from *burden of proof*: functionalists claimed functional organization *alone* guarantees consciousness, yet cannot explain why radio-relays generate a single unified phenomenal subject rather than mere information routing.',
      seminarDebateMove:
        'Turn the mirror on AI: "If you reject Block’s China Brain intuition and say the China Brain IS conscious, you are committed to saying a sufficiently large, slow, distributed human spreadsheet running a brain simulation feels real agony!"',
      teachingAnalogy:
        'A billion stadium spectators passing colored index cards according to a lookup chart can simulate a brain’s wiring—does the *stadium itself* feel a toothache?',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-mind-body-diagnostic',
    title: 'Mind-Body Position & Causation Diagnostic Flowchart',
    subfield: 'physicalism-supervenience',
    purpose:
      'Step-by-step protocol to classify any philosophical, neuroscientific, or AI-mind theory across Substance Dualism, Property Dualism, Identity Theory, Functionalism, Non-Reductive Physicalism, and Russellian Monism.',
    steps: [
      {
        phase: 'Step 1: Substance & Property Ontology Audit',
        operation:
          'Ask: Does the theory posit non-physical *substances* (res cogitans) or only non-physical *properties* anchored in physical substrates, or strictly physical properties?',
        edgeCaseFailure:
          'Confusing Property Dualism (Chalmers/Jackson) with Cartesian Substance Dualism—Chalmers denies ghost-substances while affirming irreducible phenomenal properties.',
      },
      {
        phase: 'Step 2: Modal & Supervenience Check',
        operation:
          'Ask: Can two worlds be physically identical in every micro-detail yet differ mentally (zombies conceivable AND metaphysically possible)?',
        edgeCaseFailure:
          'Equating Weak Supervenience (holds within a single world) with Physicalism—epiphenomenalists and emergentists can accept Weak or Nomological Supervenience while rejecting Physicalism!',
      },
      {
        phase: 'Step 3: Causal Closure & Exclusion Stress-Test',
        operation:
          'Ask: Do mental states make a non-redundant causal difference to physical movements? If yes, reconcile with CDP (Causal Closure) + Exclusion.',
        edgeCaseFailure:
          'Claiming "mental events cause physical events via token identity" (Davidson) without explaining how *mental properties* as such do causal work (Kim’s property-epiphenomenalism trap).',
      },
      {
        phase: 'Step 4: Substrate & Realizer Test',
        operation:
          'Ask: Can the exact same mental kind be realized in silicon/alien substrates (MR), or does mechanism determine kind identity (Polger–Shapiro)?',
        edgeCaseFailure:
          'Assuming "silicon can compute the same function" automatically settles "silicon feels pain" without answering Block’s China Brain / Absent Qualia challenge.',
      },
    ],
    workedCase: {
      scenario:
        'A theorist asserts: "Consciousness supervenes on brain activity with nomological necessity, cannot exist without a brain, is non-identical to any neural state, and actively causes speech reports via downward difference-making without violating physics."',
      diagnosis:
        'Wait—notice two tension points! (1) *Nomological* supervenience only (allowing metaphysical zombies) makes this *Non-Reductive Property Dualism*, NOT Physicalism (unless upgraded to metaphysical supervenience/grounding). (2) Claiming irreducible downward causation without violating CDP commits them either to Yablo’s Proportionality / Shoemaker’s Subset Realization (if physicalist) or to abandoning Exclusion/Closure (if interactionist property dualist).',
    },
    applyInDebateOrTeaching:
      'Run every newly encountered paper (from 1641 to 2026) through these 4 gates in order: Ontology → Modality → Causation → Realizability.',
  },
  wisdomOutline: [
    'Descartes’ Meditation VI argument depends on *complete essence exclusion* + divine separability, NOT Meditation II’s "I can doubt my body" (which would commit the Masked Man Fallacy).',
    'Princess Elisabeth (1643) invented the core interaction objection: non-spatial mind has no point of mechanical contact or physical conservation pathway into the brain.',
    'Topic-neutral translations (Smart 1959) don’t define pain behaviorally—they strip dualist baggage so neuroscience can empirically identify pain with brain processes.',
    'Supervenience ("no A-difference without B-difference") is purely a modal covariance pattern, NOT an explanatory or metaphysical grounding relation.',
    'Kim’s Exclusion Argument flips Non-Reductive Physicalism’s own weapon (Supervenience) against it: if P already fixes M and P suffices for P′, M either reduces to P or goes epiphenomenal.',
    'Putnam’s Machine Functionalism killed naive Type Identity via Multiple Realizability, yet Putnam himself later abandoned single-state machine tables.',
    'Always match grain sizes before claiming Multiple Realizability (Polger & Shapiro 2016): coarse-level psychology vs. fine-level chemistry manufactures fake MR.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'The Trilemma of Mental Causation (Exclusion Pattern)',
        subfield: 'physicalism-supervenience',
        mechanics:
          'Whenever you hold (1) Mental-Physical Distinctness, (2) Mental Causation, and (3) Physical Causal Closure + Anti-Overdetermination, one of the three must yield—forcing Reduction, Epiphenomenalism, or Interactionist Dualism.',
        canonicalExamples: ['Kim’s Supervenience Argument', 'Davidson’s Anomalous Monism critique', 'Elisabeth’s pineal-gland objection'],
        recognitionCue: 'Look for two distinct things (mental M and physical P) both claiming causal credit for the same physical bodily motion.',
        teachingHook: 'Draw a triangle: pick any two corners, and the third corner snaps.',
        linkedConceptIds: ['kims-causal-exclusion', 'causal-closure-physical', 'epiphenomenalism'],
      },
      {
        name: 'The Epistemic-to-Metaphysical Gap Leap',
        subfield: 'dualism-interaction',
        mechanics:
          'Inferring metaphysical distinctness or impossibility ("M ≠ P", "zombies are possible") directly from conceptual or epistemic separability ("I can conceive M without P").',
        canonicalExamples: ['Descartes’ Conceivability Argument', 'Chalmers’ 2D Zombie Argument', 'Smart’s Morning Star / Evening Star reply'],
        recognitionCue: 'Watch for transitions from "is conceivable / not entailed a priori" to "is metaphysically possible / non-identical".',
        teachingHook: 'Ask: "Are we looking at a genuine gap in reality, or just two ways of looking at one thing (Venus)?"',
        linkedConceptIds: ['cartesian-real-distinction', 'conceivability-vs-metaphysical-possibility', 'mind-brain-identity-theory'],
      },
      {
        name: 'The Grain-Size Mismatch Illusion',
        subfield: 'functionalism-multiple-realizability',
        mechanics:
          'Comparing a coarsely individuated higher-level functional role against finely individuated lower-level physical parts to manufacture apparent Multiple Realizability or irreducibility.',
        canonicalExamples: ['Polger & Shapiro (2016) critique of corkscrews/cameras', 'Bechtel & Mundale (1999) neurobiological homology critique'],
        recognitionCue: 'Check whether the "same function" actually varies subtly once inspected at the same precision as the mechanism.',
        teachingHook: 'Compare two "clocks" or "corkscrews": do a winged corkscrew and a waiter’s lever really execute the exact same mechanical function?',
        linkedConceptIds: ['multiple-realizability', 'polger-shapiro-mr-critique'],
      },
      {
        name: 'Liberalism vs. Chauvinism Seesaw',
        subfield: 'functionalism-multiple-realizability',
        mechanics:
          'Theories of mind oscillate between being too *chauvinistic* (excluding octopuses, aliens, or AI by tying mind to human neurons) and too *liberal* (attributing consciousness to lookup tables, nations with radios, or rocks).',
        canonicalExamples: ['Type Identity (chauvinism) vs. Machine Functionalism (China Brain liberalism)', 'Blockhead (behavioral liberalism)'],
        recognitionCue: 'Whenever a fix expands eligibility beyond human brains, test whether absurd non-minds sneak in.',
        teachingHook: 'Block (1978) showed that avoiding biological chauvinism often lands functionalism straight into China-Brain liberalism.',
        linkedConceptIds: ['block-china-brain', 'blockhead-psychologism-behaviorism', 'mind-brain-identity-theory'],
      },
      {
        name: 'The Hidden-Intrinsic (Quiddity) Plug-In',
        subfield: 'functionalism-multiple-realizability',
        mechanics:
          'Because physics characterizes matter solely by mathematical/structural dispositions ("what mass does"), theorists plug consciousness or proto-experience into the *intrinsic nature* left blank by physics—escaping physical causal closure violation while spawning the Combination Problem.',
        canonicalExamples: ['Russell’s Analysis of Matter (1927)', 'Strawson (2006)', 'Chalmers (2015)', 'Goff (2017)'],
        recognitionCue: 'Look for the distinction between *structural/relational physics* and *intrinsic categorical grounds*.',
        teachingHook: 'Physics writes the rulebook of relationships; Russellian monists ask what the chess pieces themselves are carved out of.',
        linkedConceptIds: ['russellian-monism', 'constitutive-panpsychism', 'combination-problem'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'mind-consciousness-qualia-self',
        targetSuiteTitle: 'Consciousness, Qualia & Personal Identity',
        bridgeConcept: 'Conceivability & Knowledge Arguments vs. Dualism',
        structuralParallel:
          'Descartes’ Real Distinction and Jackson’s Knowledge Argument / Chalmers’ Zombie Argument all deploy epistemic-to-metaphysical conceivability bridges to block reductive physicalism.',
        keyContrast:
          'Descartes argues for *substance* dualism (res cogitans); Jackson (1982) and Chalmers (1996) argue primarily for *property* dualism or Russellian monism.',
        teachingBridge: 'Trace the lineage: Descartes’ Med VI → Jackson’s Mary → Chalmers’ Zombies.',
      },
      {
        targetSuiteId: 'neuro-reduction-mechanisms',
        targetSuiteTitle: 'Neuroreductionism, Mechanisms & Fallacies',
        bridgeConcept: 'Multiple Realizability vs. Mechanistic Decomposition',
        structuralParallel:
          'Polger & Shapiro’s critique of cheap Multiple Realizability converges directly with Craver & Bechtel’s new mechanist account of cross-level neural constraints.',
        keyContrast:
          'Traditional Type Identity asks for flat bridge-law identity, whereas New Mechanism asks how constitutive spatial-temporal parts *realize* phenomena.',
        teachingBridge: 'Show how Polger–Shapiro and Craver–Bechtel both demand mechanistic grain-matching.',
      },
      {
        targetSuiteId: 'ai-agency-agi-limits',
        targetSuiteTitle: 'AI Agency, Consciousness & AGI Limits',
        bridgeConcept: 'Functionalism, Blockhead & AI Consciousness',
        structuralParallel:
          'Block’s China Brain and Blockhead lookup-tree objections directly underpin 2023–2026 debates over whether LLMs exhibit mere behavioral competence vs. genuine computational-functional consciousness.',
        keyContrast:
          'Classical functionalism used simple finite-state machines; modern AI debates evaluate global workspace, recurrent processing, and higher-order indicators.',
        teachingBridge: 'Use Blockhead (Aunt Bertha’s lookup tree) to ask what separates next-token statistical lookup from cognitive understanding.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-med2-vs-med6',
      trapName: 'Conflating Meditation II Doubt with Meditation VI Real Distinction',
      subfield: 'dualism-interaction',
      severity: 'Lethal',
      confusedPair: '"I can doubt my body exists, therefore my mind ≠ my body" vs. "I have a complete clear & distinct idea of mind without extension"',
      whySmartLearnersFallForIt:
        'Meditation II contains the famous Cogito ("I am a thinking thing") right alongside doubting the body, making it look like Descartes’ dualism argument.',
      exactDistinction:
        'Inferring non-identity from mere *doubt* commits the Masked Man Fallacy (I can doubt Batman is Bruce Wayne). Descartes explicitly waits until Meditation VI—armed with divine veracity and complete clear-and-distinct essence concepts—to deduce Real Distinction.',
      primarySourceDisproof: 'Descartes, Meditations II (epistemic priority) vs. Meditation VI & Preface to the Reader.',
      quickDiagnosticTest: 'Does the premise rely on "I can *doubt*" (invalid) or "I *clearly and distinctly perceive complete essence exclusion*" (Med VI)?',
      argueToExposeIt: 'Point out that Descartes himself explicitly warns in Meditation II that he is NOT yet claiming mind is non-bodily!',
    },
    {
      id: 'dist-supervenience-physicalism',
      trapName: 'Treating Supervenience as Equivalent to Physicalism',
      subfield: 'physicalism-supervenience',
      severity: 'Lethal',
      confusedPair: 'Mental properties supervene on physical properties vs. Physicalism is true',
      whySmartLearnersFallForIt:
        'Almost every physicalist endorses supervenience, so learners treat "mental supervenes on physical" as the definition of physicalism.',
      exactDistinction:
        'Supervenience is a bare modal covariance claim ("no M-difference without P-difference"). Even *emergentist dualists* (accepting brute nomological Weak Supervenience) and *panpsychists* or *brute property dualists* (with metaphysically necessary brute bridge laws, violating Hume’s dictum) can endorse supervenience without being physicalists! Physicalism requires *metaphysical* supervenience *plus* grounding/explanation without brute non-physical necessities.',
      primarySourceDisproof: 'Jaegwon Kim, "Concepts of Supervenience" (1984); Jessica Wilson (2005); Terence Horgan (1993, "Superdupervenience").',
      quickDiagnosticTest: 'Ask: "Does supervenience explain *why* M tracks P?" Answer: No—it only states the tracking pattern!',
      argueToExposeIt: 'Cite Horgan’s "superdupervenience": brute necessary co-variation is compatible with non-physical emergent properties.',
    },
    {
      id: 'dist-davidson-type-token',
      trapName: 'Thinking Davidson’s Anomalous Monism Endorses Type Identity',
      subfield: 'physicalism-supervenience',
      severity: 'Classic',
      confusedPair: 'Token Identity (every mental event token = a physical event token) vs. Type Identity (mental properties = physical properties)',
      whySmartLearnersFallForIt:
        'Davidson calls himself a "monist" and says mental events are identical to physical events.',
      exactDistinction:
        'Davidson’s Anomalous Monism affirms **Token Identity** (each individual dated mental event-token is identical to a physical event-token) while strictly *denying* **Type Identity** and strict psychophysical bridge laws (Anomalism of the Mental).',
      primarySourceDisproof: 'Donald Davidson, "Mental Events" (1970).',
      quickDiagnosticTest: 'Does the theory identify *types/properties* (Smart) or only *individual event-tokens* (Davidson)?',
      argueToExposeIt: 'Show that denying strict psychophysical laws is literally what makes Davidson’s monism "anomalous".',
    },
    {
      id: 'dist-causal-closure-physicalism',
      trapName: 'Conflating Causal Closure (CDP) with Ontological Physicalism',
      subfield: 'physicalism-supervenience',
      severity: 'Subtle',
      confusedPair: 'Causal Closure of the Physical ("every physical effect has a sufficient physical cause") vs. "Only physical things exist"',
      whySmartLearnersFallForIt:
        'CDP is used inside Kim’s Exclusion Argument to defend physicalism, so people think CDP *already says* there are no non-physical things.',
      exactDistinction:
        'CDP is strictly a claim about *causation within the physical domain*: it is formally compatible with *epiphenomenal* non-physical qualia (which exist without causing physical effects) and even *pre-established harmony*! You need Exclusion + Mental Causation *in addition to* CDP to rule out non-physical mental causes.',
      primarySourceDisproof: 'Jaegwon Kim, Mind in a Physical World (1998); David Papineau, Thinking about Consciousness (2002).',
      quickDiagnosticTest: 'Ask: "Could an epiphenomenalist accept Causal Closure?" Answer: Yes—happily!',
      argueToExposeIt: 'Point out that Frank Jackson (1982) accepts Causal Closure while defending non-physical epiphenomenal qualia.',
    },
    {
      id: 'dist-topic-neutral-behaviorism',
      trapName: 'Mistaking Smart’s Topic-Neutral Translations for Analytic Behaviorism',
      subfield: 'physicalism-supervenience',
      severity: 'Classic',
      confusedPair: 'Topic-neutral inner-state placeholder ("something going on in me like...") vs. Behaviorist reduction to overt dispositions',
      whySmartLearnersFallForIt:
        'Smart appeals to public stimuli ("what goes on when I see an orange") to paraphrase inner experiences.',
      exactDistinction:
        'Analytic behaviorists deny or translate away internal states into behavioral dispositions; Smart’s topic-neutral phrasing preserves a genuine *internal occurrence* ("something going on in me"), carefully leaving open whether that internal occurrence is neural or ectoplasmic so empirical science can settle the identity.',
      primarySourceDisproof: 'J. J. C. Smart, "Sensations and Brain Processes" (1959).',
      quickDiagnosticTest: 'Does the paraphrase still refer to an *internal occurrence* ("something going on in me")? If yes, it is topic-neutral, not behaviorist.',
      argueToExposeIt: 'Quote Smart’s explicit formula: "There is *something going on in me* which is like what goes on when..."',
    },
    {
      id: 'dist-panpsychism-micro-agency',
      trapName: 'Caricaturing Constitutive Panpsychism as "Electrons Have Thoughts and Beliefs"',
      subfield: 'functionalism-multiple-realizability',
      severity: 'Classic',
      confusedPair: 'High-level cognitive attitudes (beliefs, desires, human anxiety) vs. Minimal phenomenal/proto-phenomenal intrinsic properties',
      whySmartLearnersFallForIt:
        'The word "panpsychism" literally sounds like "everything has a psyche/mind".',
      exactDistinction:
        'Contemporary Russellian / constitutive panpsychists (Strawson, Chalmers, Goff) emphatically deny that electrons have beliefs, desires, self-awareness, or emotions. They posit only unimaginably simple micro-experiential or proto-phenomenal qualities serving as the intrinsic categorical natures of fundamental physical entities—which then somehow compose macro-consciousness (creating the Combination Problem).',
      primarySourceDisproof: 'Galen Strawson, "Realistic Monism" (2006); Philip Goff, Consciousness and Fundamental Reality (2017).',
      quickDiagnosticTest: 'Ask: "Is the panpsychist attributing *cognition/beliefs* to quarks, or *minimal experientiality/quiddities*?"',
      argueToExposeIt: 'Clarify that human beliefs require complex neural representation; micro-quiddities carry at most elementary phenomenal character.',
    },
  ],
  questions: [
    {
      "id": "mmd-q001",
      "number": 1,
      "tier": "Basic",
      "subfield": "dualism-interaction",
      "topic": "Descartes’ Real Distinction",
      "sourceAnchor": "Descartes, Meditations on First Philosophy, Meditations II & VI (1641)",
      "stem": "Why does Descartes NOT treat his Meditation II observation—\"I can doubt that my body exists, yet I cannot doubt that I am thinking\"—as a valid proof of substance dualism?",
      "options": [
        "Because Descartes adopts neutral monism by Meditation V, abandoning any distinction between res cogitans and res extensa.",
        "Because mere epistemic doubt about X does not prove X is metaphysically distinct from Y (the Masked Man Fallacy); Meditation VI relies instead on clear and distinct perception of complete, mutually exclusive essences plus divine separability.",
        "Because Descartes discovers in Meditation III that bodies are actually illusory mental ideas with no external reality.",
        "Because Descartes holds in Meditation II that thinking is a subtle physical vibration inside the pineal gland."
      ],
      "correctIndex": 1,
      "correctExplanation": "In the Preface and Replies (especially to Arnauld), Descartes clarifies that inferring non-identity from mere doubt is invalid (one can doubt that Batman is Bruce Wayne). Meditation VI upgrades the argument: we have complete clear and distinct ideas of thought (non-extended) and extension (non-thinking), and God can separate whatever is clearly and distinctly conceived apart.",
      "teachingTakeaway": "Never reduce Descartes’ dualism to \"I can doubt my body\"; the load-bearing argument lives in Meditation VI’s complete-essence conceivability.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Anachronistic Attribution",
          "whyTempting": "Neutral monism appears later in Spinoza/James/Russell.",
          "refutation": "Descartes retains strict substance dualism throughout the Meditations and Principles."
        },
        "2": {
          "trapName": "Idealist Misreading",
          "whyTempting": "Descartes temporarily doubts external bodies via the Evil Demon.",
          "refutation": "In Meditation VI Descartes explicitly proves external material bodies exist; he is a substance dualist, not a Berkeleyan idealist."
        },
        "3": {
          "trapName": "Materialist Projection",
          "whyTempting": "The pineal gland is Descartes’ famous locus of interaction.",
          "refutation": "The pineal gland is purely physical matter where soul and body *interact*, not the substance of thought itself."
        }
      }
    },
    {
      "id": "mmd-q002",
      "number": 2,
      "tier": "Intermediate",
      "subfield": "dualism-interaction",
      "topic": "Elisabeth of Bohemia’s Interaction Objection",
      "sourceAnchor": "Princess Elisabeth & Descartes, Letters (May–June 1643)",
      "stem": "What is the precise core of Princess Elisabeth of Bohemia’s May 1643 objection to Descartes’ interactionist dualism?",
      "options": [
        "Mental states supervene with metaphysical necessity on neural states, rendering soul-causation redundant.",
        "Introspection reveals that humans actually have no conscious free choices at all.",
        "An immaterial soul would possess infinite physical mass and crush the pineal gland upon contact.",
        "Under Descartes’ own mechanistic physics, altering bodily motion requires surface contact and spatial extension, so an unextended mind lacks any coherent interface to push or steer animal spirits in the brain."
      ],
      "correctIndex": 3,
      "correctExplanation": "Elisabeth asks how the soul—defined purely as thinking and non-extended—can determine bodily spirits to perform voluntary actions, given that all determination of motion requires impulsion, contact, and extension in the mover.",
      "teachingTakeaway": "Elisabeth turns Descartes’ own mechanistic physics against his metaphysics of mind.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Anachronistic Exclusion",
          "whyTempting": "Supervenience exclusion is the modern cousin of Elisabeth’s problem.",
          "refutation": "Supervenience and physical causal closure as formulated by Kim belong to 20th-century debates, not Elisabeth’s 1643 contact mechanics."
        },
        "1": {
          "trapName": "Eliminative Denial",
          "whyTempting": "Epiphenomenalism denies mental causal efficacy.",
          "refutation": "Elisabeth takes mental agency seriously and demands to know how Descartes’ dualism can accommodate it."
        },
        "2": {
          "trapName": "Physicalized Ghost Error",
          "whyTempting": "Sounds like a physical force objection.",
          "refutation": "By definition res cogitans has zero mass and zero extension—that absence of spatial properties is the exact problem."
        }
      }
    },
    {
      "id": "mmd-q003",
      "number": 3,
      "tier": "Intermediate",
      "subfield": "dualism-interaction",
      "topic": "Descartes’ Gravity Analogy Reply",
      "sourceAnchor": "Descartes to Elisabeth (21 May 1643) & Elisabeth to Descartes (10/20 June 1643)",
      "stem": "How did Descartes attempt to answer Elisabeth’s contact objection using \"heaviness\" (gravity), and why did Elisabeth reject his reply?",
      "options": [
        "Descartes conceded that minds do not cause bodily motion at all; Elisabeth praised his shift to parallelism.",
        "Descartes claimed souls possess tiny spatial diameters inside the ventricles; Elisabeth proved mathematically that ventricles are too small.",
        "Descartes argued that gravity is an electromagnetic wave generated by the pineal gland; Elisabeth objected that electromagnetism had not been measured.",
        "Descartes compared soul-body action to scholastic heaviness moving a stone without surface contact; Elisabeth replied that Descartes himself banished such obscure non-mechanical qualities from physics, so the analogy explains nothing."
      ],
      "correctIndex": 3,
      "correctExplanation": "In May 1643, Descartes analogized soul-body union to the scholastic notion of heaviness (\"real quality\" acting throughout a body without impact). Elisabeth incisively pointed out that using a discredited, unintelligible scholastic occult quality to explain mind-body causation violates Descartes’ own standards of clear and distinct mechanical explanation.",
      "teachingTakeaway": "Elisabeth spotted Descartes contradicting his own physics to rescue his dualism.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Conflation with Leibniz",
          "whyTempting": "Parallelism is one response to the interaction problem.",
          "refutation": "Descartes never abandoned interactionism; Leibniz later proposed pre-established harmony."
        },
        "1": {
          "trapName": "Spatial Soul Confusion",
          "whyTempting": "Some later dualists (like Henry More) held souls are extended.",
          "refutation": "Descartes insisted res cogitans is strictly non-extended; only its *union* operates at the pineal gland."
        },
        "2": {
          "trapName": "Scientific Anachronism",
          "whyTempting": "Modern students associate fields with electromagnetism.",
          "refutation": "Maxwellian electromagnetism is 19th-century physics; Descartes used scholastic \"heaviness\" (pesanteur)."
        }
      }
    },
    {
      "id": "mmd-q004",
      "number": 4,
      "tier": "Basic",
      "subfield": "dualism-interaction",
      "topic": "Substance vs. Property Dualism",
      "sourceAnchor": "Chalmers, The Conscious Mind (1996); Kim, Philosophy of Mind (2011)",
      "stem": "What fundamentally distinguishes Property Dualism from Cartesian Substance Dualism?",
      "options": [
        "Property dualism claims minds are made of subtle ectoplasmic atoms, whereas substance dualism claims minds are purely mathematical.",
        "Property dualism entails that souls survive bodily death automatically, whereas substance dualism denies immortality.",
        "Property dualism holds there is only one kind of fundamental substance (physical matter), which nonetheless possesses irreducibly non-physical mental properties; substance dualism posits two distinct kinds of substances capable of separate existence.",
        "Property dualism denies that conscious experiences exist, whereas substance dualism accepts them."
      ],
      "correctIndex": 2,
      "correctExplanation": "Substance dualists posit an independent non-physical bearer/substance (res cogitans) capable of existing without matter. Property dualists reject separate immaterial substances—only physical brains/systems exist—but argue phenomenal properties (qualia) are irreducible to physical properties.",
      "teachingTakeaway": "One kind of thing (brain) with two irreducible kinds of properties = Property Dualism.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Subtle-Matter Fallacy",
          "whyTempting": "Popular culture depicts souls as wispy matter.",
          "refutation": "Neither Cartesian res cogitans nor property dualism treats mind as made of spatial \"ectoplasmic atoms\"."
        },
        "1": {
          "trapName": "Inverted Survival Implication",
          "whyTempting": "Both terms contain \"dualism\".",
          "refutation": "It is *substance* dualism that provides a natural vehicle for disembodied survival; property dualism typically ties mental properties to physical bearers."
        },
        "3": {
          "trapName": "Eliminativist Confusion",
          "whyTempting": "Physicalist alternatives sometimes eliminate qualia.",
          "refutation": "Property dualists (like Chalmers or Jackson 1982) are staunch realists about conscious experience."
        }
      }
    },
    {
      "id": "mmd-q005",
      "number": 5,
      "tier": "Expert",
      "subfield": "dualism-interaction",
      "topic": "Jaegwon Kim’s Pairing Problem",
      "sourceAnchor": "Jaegwon Kim, \"Lonely Souls\" (2001) & Physicalism, or Something Near Enough (2005)",
      "stem": "In Jaegwon Kim’s \"Pairing Problem\" against non-spatial substance dualism, why can Soul A NOT causally interact specifically with Body A rather than an identically structured Body B?",
      "options": [
        "Because Body A and Body B must share the exact same DNA for mental causation to succeed.",
        "Because causal relations require a pairing relation (like spatial proximity/orientation or physical causal chains) linking cause and effect; two non-spatial souls lack spatial coordinates, so nothing grounds why Soul A pairs with Body A rather than Body B—or even why Soul A interacts with another Soul B.",
        "Because two souls would physically collide inside the pineal gland and cancel out their momentum.",
        "Because non-spatial souls cannot experience time and therefore cannot precede physical effects."
      ],
      "correctIndex": 1,
      "correctExplanation": "Kim considers two guns firing simultaneously at two targets: what makes Gun 1 the cause of Target 1’s shatter is their spatial-causal alignment. Because Cartesian souls have no spatial location or orientation, nothing in reality can ground the asymmetric pairing between Soul A and Body A over an intrinsic duplicate Body B (or between two immaterial souls).",
      "teachingTakeaway": "Even if we drop 17th-century \"surface contact\", non-spatiality still destroys causal pairing.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Biological Irrelevance",
          "whyTempting": "Biological identity plays roles in personal identity discussions.",
          "refutation": "Kim’s pairing problem is a metaphysical problem about spatial/causal coordinates, not genetics."
        },
        "2": {
          "trapName": "Spatial Collision Error",
          "whyTempting": "Sounds physical and vivid.",
          "refutation": "Non-spatial souls cannot physically collide; their *lack* of spatial relations is the root problem."
        },
        "3": {
          "trapName": "Timelessness Misattribution",
          "whyTempting": "Boethian/theological attributes sometimes place God outside time.",
          "refutation": "Descartes explicitly holds human minds undergo temporal succession of thoughts."
        }
      }
    },
    {
      "id": "mmd-q006",
      "number": 6,
      "tier": "Intermediate",
      "subfield": "dualism-interaction",
      "topic": "Epiphenomenalism",
      "sourceAnchor": "T. H. Huxley (1874); Frank Jackson, \"Epiphenomenal Qualia\" (1982)",
      "stem": "According to Epiphenomenalism, what is the causal relationship between physical brain processes and conscious mental states?",
      "options": [
        "Physical brain processes cause conscious mental states, but conscious mental states have zero causal power over physical brain processes, behavior, or subsequent mental states.",
        "Mental states and physical states mutually interact via non-conserved spiritual forces.",
        "Mental states cause physical motions, while physical brain events never influence conscious states.",
        "Conscious mental states are non-existent fictions invented by folk psychology."
      ],
      "correctIndex": 0,
      "correctExplanation": "Epiphenomenalism (championed by Huxley’s \"steam-whistle\" metaphor and defended by Jackson in 1982) treats physical states as causally primary: brain activity generates qualia as causally inert by-products, like smoke from a locomotive or a shadow cast by a runner.",
      "teachingTakeaway": "One-way causal street: Brain → Qualia, never Qualia → Brain (or Qualia → Qualia).",
      "distractorAnalysis": {
        "1": {
          "trapName": "Interactionism Confusion",
          "whyTempting": "Both are forms of dualism.",
          "refutation": "Interactionism posits two-way causation; epiphenomenalism specifically *denies* mental-to-physical causation to respect Causal Closure."
        },
        "2": {
          "trapName": "Reversed Arrow",
          "whyTempting": "Sounds like a dualist asymmetry.",
          "refutation": "Reversing the arrow would make physical states epiphenomenal, which contradicts neurobiology and Jackson’s view."
        },
        "3": {
          "trapName": "Eliminativism Confusion",
          "whyTempting": "Both deny mental causation.",
          "refutation": "Eliminativists deny qualia *exist*; epiphenomenalists insist qualia *really exist*—they just don’t *cause* anything."
        }
      }
    },
    {
      "id": "mmd-q007",
      "number": 7,
      "tier": "Advanced",
      "subfield": "dualism-interaction",
      "topic": "Self-Stultification Objection to Epiphenomenalism",
      "sourceAnchor": "Jackson (1982); Chalmers (1996); Robinson (2019)",
      "stem": "Why is the \"Self-Stultification (Epistemic) Objection\" widely considered a major threat to Epiphenomenalism?",
      "options": [
        "Epiphenomenalism implies that plants and rocks must possess Cartesian immortal souls.",
        "Epiphenomenalism forces us to adopt Type Identity Theory between C-fibers and pain.",
        "Epiphenomenalism violates the Second Law of Thermodynamics by adding excess heat to neural tissue.",
        "If my phenomenal pain itself has zero causal effect on my brain or vocal cords, then my belief and statement \"I am in pain!\" are caused solely by physical neural states—meaning I would report pain identically even if my qualia vanished, severing knowledge of my own qualia."
      ],
      "correctIndex": 3,
      "correctExplanation": "If knowledge or verbal reference to X requires X to play some causal role in producing your belief/utterance about X, then inert epiphenomenal qualia cannot explain how we know, remember, or discuss them—our speech about qualia would occur identically in a zombie world!",
      "teachingTakeaway": "If pain doesn’t cause you to say \"ouch\" or even *believe* you’re in pain, how did you ever learn you have qualia?",
      "distractorAnalysis": {
        "0": {
          "trapName": "Panpsychism Confusion",
          "whyTempting": "Both are non-reductive positions.",
          "refutation": "Epiphenomenalism ties qualia to complex physical brain processes, not rocks or plants."
        },
        "1": {
          "trapName": "Identity Misreading",
          "whyTempting": "Brain states cause behavior in both views.",
          "refutation": "Identity theory says pain = brain state (so pain causes behavior); epiphenomenalism says pain ≠ brain state and is inert."
        },
        "2": {
          "trapName": "Conservation Misapplication",
          "whyTempting": "Interactionism often faces thermodynamic/conservation worries.",
          "refutation": "Epiphenomenalism is specifically designed to *preserve* physical conservation and Causal Closure!"
        }
      }
    },
    {
      "id": "mmd-q008",
      "number": 8,
      "tier": "Basic",
      "subfield": "dualism-interaction",
      "topic": "Descartes’ Divisibility Argument",
      "sourceAnchor": "Descartes, Meditations VI (AT VII 85–86)",
      "stem": "How does Descartes’ Divisibility Argument in Meditation VI attempt to show mind and body are distinct?",
      "options": [
        "Memories can be surgically divided while consciousness stays attached to the left ear.",
        "Body weight fluctuates daily while the soul’s weight remains invariant at 21 grams.",
        "The brain consists of two cerebral hemispheres, whereas the soul has three Platonic parts.",
        "Every extended body is by nature divisible into parts, whereas the thinking mind is strictly indivisible (I cannot conceive of half a mind); by Leibniz’s Law, an indivisible thing cannot be identical to a divisible thing."
      ],
      "correctIndex": 3,
      "correctExplanation": "Descartes argues: \"There is a great difference between the mind and the body, inasmuch as the body is by its very nature always divisible, while the mind is utterly indivisible.\" Even if an arm or leg is amputated, nothing is taken away from the mind; faculties like willing and understanding are aspects of one single thing, not spatial parts.",
      "teachingTakeaway": "Body = spatially divisible; Mind = indivisible unity → by Indiscernibility of Identicals, Mind ≠ Body.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Split-Brain Anachronism",
          "whyTempting": "Modern split-brain studies (Sperry/Gazzaniga) actually challenge Descartes’ premise!",
          "refutation": "Split-brain evidence is a 20th-century *objection* to Descartes’ premise that the mind is utterly indivisible."
        },
        "1": {
          "trapName": "Pseudo-Science Myth",
          "whyTempting": "Popular urban legend (Duncan MacDougall, 1907).",
          "refutation": "Cartesian souls are non-physical and weightless; 21 grams is non-Cartesian folklore."
        },
        "2": {
          "trapName": "Platonic Tripartition Mix-up",
          "whyTempting": "Plato’s Republic divides the soul into reason, spirit, and appetite.",
          "refutation": "Descartes explicitly rejects dividing the mind into spatial or separable parts."
        }
      }
    },
    {
      "id": "mmd-q009",
      "number": 9,
      "tier": "Intermediate",
      "subfield": "dualism-interaction",
      "topic": "Occasionalism vs. Pre-Established Harmony",
      "sourceAnchor": "Malebranche, Dialogues on Metaphysics (1688); Leibniz, New System (1695)",
      "stem": "Both Nicolas Malebranche and G. W. Leibniz abandoned Cartesian mind-body interactionism while remaining dualists. How do their solutions differ?",
      "options": [
        "Malebranche holds souls reside in the heart, while Leibniz moves them to the prefrontal cortex.",
        "Malebranche’s Occasionalism holds that God directly intervenes on every particular occasion to produce bodily motion or mental sensation; Leibniz’s Pre-Established Harmony holds that God pre-synchronized mind and body at creation like two perfectly matched clocks requiring no ongoing intervention.",
        "Malebranche claims brains cause minds directly, while Leibniz denies God exists.",
        "Malebranche adopts eliminative materialism, while Leibniz defends epiphenomenal quantum collapse."
      ],
      "correctIndex": 1,
      "correctExplanation": "Malebranche denies all finite causal efficacy: your willing to raise your arm is merely the *occasion* on which God directly moves your arm. Leibniz rejects ongoing \"miraculous\" interventions; instead, God engineered the soul-monad and body-aggregates at creation to unfold in synchronous harmony like two independent clocks.",
      "teachingTakeaway": "Occasionalism = continuous divine orchestration; Pre-established harmony = one-time cosmic clockwork synchronization.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Anatomical Guesswork",
          "whyTempting": "Sounds like a tweak to Descartes’ pineal gland.",
          "refutation": "Both rejected spatial *interaction* altogether, not merely its anatomical address."
        },
        "2": {
          "trapName": "Theological Inversion",
          "whyTempting": "Swaps causal stories clumsily.",
          "refutation": "Leibniz’s entire system depends on God’s maximal wisdom at creation; Malebranche denies brain-to-mind finite causation."
        },
        "3": {
          "trapName": "Anachronistic Terms",
          "whyTempting": "Uses contemporary philosophy-of-mind jargon.",
          "refutation": "Neither 17th-century rationalist held eliminativism or quantum collapse theories."
        }
      }
    },
    {
      "id": "mmd-q010",
      "number": 10,
      "tier": "Advanced",
      "subfield": "dualism-interaction",
      "topic": "Contemporary Neo-Cartesianism (Nida-Rümelin)",
      "sourceAnchor": "Martine Nida-Rümelin, \"Dualist Emergentism\" / \"Non-Reductive Subjecthood\" (2007, 2018)",
      "stem": "How does Martine Nida-Rümelin’s contemporary Neo-Cartesian argument update Descartes against physicalism without relying on 17th-century theology?",
      "options": [
        "She revives Malebranche’s occasionalism using modern server-client network architectures.",
        "She contends that all concepts are behaviorist dispositions with zero inner phenomenology.",
        "She argues that we grasp experiencing subjects non-descriptively (\"who it is\" having an experience—subject-identity across swapped bodies/brains) in a way that reveals the irreducibility of persisting subjects of experience to physical bodies or functional organizations.",
        "She argues that EEG recordings show ghostly electromagnetic spikes leaving the skull at clinical death."
      ],
      "correctIndex": 2,
      "correctExplanation": "Nida-Rümelin argues via thought experiments (e.g., partial brain transplants or qualitative duplication) that facts about *which* subject undergoes a future experience are irreducible, non-descriptive facts—meaning subjects of experience cannot simply be identified with biological organisms or physical functional systems.",
      "teachingTakeaway": "Neo-Cartesianism focuses on *whose* experience it is (subject-identity), not just *what* the experience feels like (qualia).",
      "distractorAnalysis": {
        "0": {
          "trapName": "False Historical Revival",
          "whyTempting": "Sounds clever as a metaphor.",
          "refutation": "Nida-Rümelin defends non-reductive subjecthood/emergent dualism, not occasionalism."
        },
        "1": {
          "trapName": "Opposite Extreme",
          "whyTempting": "Mixes up anti-Cartesianism with Neo-Cartesianism.",
          "refutation": "Behaviorism is the direct antithesis of Neo-Cartesianism."
        },
        "3": {
          "trapName": "Parapsychology Trap",
          "whyTempting": "Conflates dualism with empirical ghost-hunting.",
          "refutation": "Nida-Rümelin’s arguments are rigorously analytic and phenomenological, not parapsychological claims."
        }
      }
    },
    {
      "id": "mmd-q011",
      "number": 11,
      "tier": "Advanced",
      "subfield": "dualism-interaction",
      "topic": "Swinburne’s Modal Soul Argument",
      "sourceAnchor": "Richard Swinburne, The Evolution of the Soul (1997) & Mind, Brain, and Free Will (2013)",
      "stem": "What is the core structure of Richard Swinburne’s contemporary modal argument for substance dualism?",
      "options": [
        "Because brains cannot compute non-computable Gödel sentences, souls must perform infinite Turing steps.",
        "Using \"informative designators\" (concepts whose essence is fully revealed by their application), it is logically coherent to conceive of surviving full brain destruction or swapping bodies—showing a person has an immaterial soul-part distinct from bodily matter.",
        "Because language is socially external, every speaker shares one collective World Soul.",
        "Because quantum mechanics is indeterministic, neurons literally contain miniature non-physical souls inside microtubules."
      ],
      "correctIndex": 1,
      "correctExplanation": "Swinburne argues that personal terms (\"I\") and mental states act as *informative designators* (unlike \"water\", whose essence is hidden until chemistry). Since I can coherently conceive surviving the cessation of my body or waking up in another brain, survival requires an essential non-physical component (the soul) whose persistence is distinct from bodily matter.",
      "teachingTakeaway": "Swinburne’s move: \"Water ≠ H2O\" is impossible because \"water\" is an *uninformative* designator; \"I\" is informative, so conceivability tracks possibility.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Lucas-Penrose Confusion",
          "whyTempting": "Gödelian anti-mechanism is also an anti-physicalist argument.",
          "refutation": "Swinburne argues via personal identity and informative designators, not Gödel’s incompleteness theorem."
        },
        "2": {
          "trapName": "Averroism / Externalism Mix-up",
          "whyTempting": "Externalism mentions social linguistic communities.",
          "refutation": "Swinburne defends *individual* immaterial souls, the opposite of a single collective World Soul."
        },
        "3": {
          "trapName": "Penrose-Hameroff Mix-up",
          "whyTempting": "Microtubules + consciousness is famous in pop neuroscience.",
          "refutation": "Swinburne’s argument is modal-conceptual via informative designators, not Orch-OR microtubule physics."
        }
      }
    },
    {
      "id": "mmd-q012",
      "number": 12,
      "tier": "Advanced",
      "subfield": "dualism-interaction",
      "topic": "Neo-Aristotelian Hylomorphism",
      "sourceAnchor": "William Jaworski, Structure and the Metaphysics of Mind (Oxford UP, 2016)",
      "stem": "How does William Jaworski’s Neo-Aristotelian Hylomorphism position itself as a rival to BOTH Cartesian Dualism and Reductive Physicalism?",
      "options": [
        "It treats biological and psychological phenomena as real, irreducible *organizational structures (forms)* that configure physical materials (matter), enabling organisms to possess emergent structured causal powers without positing ghostly immaterial substances.",
        "It claims each human body is piloted by a non-spatial immortal soul attached via pineal synapses.",
        "It denies that biological matter exists, arguing only abstract Platonic forms are real.",
        "It reduces all psychological organization completely to microphysical quantum wavefunctions with zero emergent powers."
      ],
      "correctIndex": 0,
      "correctExplanation": "Jaworski argues that *structure* (form) is a real ontological principle—not an extra ghostly stuff, nor an epiphenomenal summary of micro-particles. Just as an organism’s metabolic or neural organization configures lower-level materials into unified living agents, mind is embodied structured activity.",
      "teachingTakeaway": "Hylomorphism = Form (irreducible organization) + Matter (physical stuff), refusing both Cartesian ghost-stuff and microphysical reduction.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Cartesian Collapse",
          "whyTempting": "Both reject reductive physicalism.",
          "refutation": "Jaworski explicitly rejects Cartesian substance dualism and pineal-style ghost-piloting."
        },
        "2": {
          "trapName": "Platonism Confusion",
          "whyTempting": "Uses the word \"form\".",
          "refutation": "Aristotelian forms are immanent in matter (hyle + morphe), not transcendent disembodied Platonic forms."
        },
        "3": {
          "trapName": "Microphysical Reductionism",
          "whyTempting": "Hylomorphism accepts microphysical matter.",
          "refutation": "Jaworski treats structure/organization as ontologically basic and causally irreducible to microphysics alone."
        }
      }
    },
    {
      "id": "mmd-q013",
      "number": 13,
      "tier": "Expert",
      "subfield": "dualism-interaction",
      "topic": "Conceivability vs. Metaphysical Possibility (Post-Kripke)",
      "sourceAnchor": "Saul Kripke, Naming and Necessity (1980); Chalmers (2002, 2010)",
      "stem": "After Saul Kripke’s *Naming and Necessity*, why can a physicalist no longer concede \"Pain ≠ C-fiber firing is *possible* even if contingently identical in the actual world\"?",
      "options": [
        "Because Kripke showed that brain states do not exist in any possible world.",
        "Because Kripke proved that all rigid designators are known completely a priori without empirical science.",
        "Because identity statements between rigid designators (\"pain\" and \"C-fiber firing\") are *necessarily* true if true at all; therefore, if it is even metaphysically possible for C-fibers to fire without pain, pain cannot be identical to C-fiber firing.",
        "Because Kripke endorsed Cartesian substance dualism based on divine omnipotence."
      ],
      "correctIndex": 2,
      "correctExplanation": "Place and Smart thought \"pain = C-fibers\" could be *contingently* true (like \"the President = the tallest person\"). Kripke proved that rigid designators pick out the same referent in every possible world: \"Water = H2O\" is *necessary a posteriori*. Moreover, unlike \"water\", \"pain\" picks out its referent via an *essential phenomenal feel*—so you cannot explain away the illusion of contingency by saying \"maybe something just *felt* like pain without being pain\"!",
      "teachingTakeaway": "Kripke’s killer twist: For water, \"fool’s water\" feels watery without being H2O; for pain, *feeling* like pain IS pain!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Absurd Eliminativism",
          "whyTempting": "Nonsense option.",
          "refutation": "Kripke never denied brains exist."
        },
        "1": {
          "trapName": "A Priori / Necessity Conflation",
          "whyTempting": "Pre-Kripke philosophy routinely equated necessity with a priority.",
          "refutation": "Kripke’s central breakthrough was proving *necessary a posteriori* truths exist (\"Hesperus = Phosphorus\", \"Water = H2O\")."
        },
        "3": {
          "trapName": "Cartesian Attribution",
          "whyTempting": "Kripke does criticize physicalist identity theory.",
          "refutation": "Kripke’s argument targets physicalist identity via modal semantics, without endorsing Descartes’ theological proof."
        }
      }
    },
    {
      "id": "mmd-q014",
      "number": 14,
      "tier": "Intermediate",
      "subfield": "dualism-interaction",
      "topic": "Conservation Laws & Dualism",
      "sourceAnchor": "Leibniz, Theodicy (1710); Papineau, Thinking about Consciousness (2002)",
      "stem": "Why did Leibniz argue that Cartesian interactionism violates physical conservation laws even more sharply than Descartes realized?",
      "options": [
        "Leibniz showed that the pineal gland is made of bone rather than neural tissue.",
        "Descartes thought the soul could redirect the *direction* of bodily motion without changing total *quantity of motion* (speed × size); Leibniz showed that momentum is directional (vectorial) and *vis viva* is conserved, so even changing direction alters conserved physical vectors.",
        "Leibniz proved that mental thoughts consume caloric energy measured in joules.",
        "Descartes claimed souls create brand-new atoms out of nothing whenever humans speak."
      ],
      "correctIndex": 1,
      "correctExplanation": "Descartes tried to sneak interaction past conservation by saying total scalar \"quantity of motion\" stays constant while the soul merely steers direction. Leibniz pointed out that directional velocity (momentum) is itself a conserved vector quantity—re-aiming animal spirits alters physical momentum vectors without physical force!",
      "teachingTakeaway": "You can’t \"steer for free\": changing *direction* changes *momentum*, violating Newtonian/Leibnizian vector conservation.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Anatomical Detour",
          "whyTempting": "Empirical detail distraction.",
          "refutation": "The pineal gland’s tissue composition is irrelevant to vector momentum conservation."
        },
        "2": {
          "trapName": "Metabolic Confusion",
          "whyTempting": "Brains certainly burn glucose/ATP!",
          "refutation": "Neurons burn physical glucose via biochemical laws; Leibniz’s critique concerned non-physical soul-vectors violating mechanics."
        },
        "3": {
          "trapName": "Matter Creation Error",
          "whyTempting": "Exaggerates dualist violation.",
          "refutation": "Descartes denied souls create matter; he only claimed they redirect existing animal spirits."
        }
      }
    },
    {
      "id": "mmd-q015",
      "number": 15,
      "tier": "Basic",
      "subfield": "dualism-interaction",
      "topic": "Keith Campbell’s New Epiphenomenalist Dilemma",
      "sourceAnchor": "Keith Campbell, Body and Mind (1970)",
      "stem": "What makes Keith Campbell’s \"New Epiphenomenalism\" distinct as a dualist-leaning response to the mind-body problem?",
      "options": [
        "Accepting that all physical brain-to-behavior causation is physically closed (so spiritual/mental causation is excluded from moving matter), Campbell holds that phenomenal properties are non-physical \"spiritual\" side-effects generated by physical brains without feeding back into physical events.",
        "Campbell defends Cartesian interactionism by adding a sixth physical force.",
        "Campbell argues minds are identical to computer punch-cards.",
        "Campbell denies that physical brains exist outside human perception."
      ],
      "correctIndex": 0,
      "correctExplanation": "Keith Campbell formulated a clean trilemma (mind is immaterial, spirit cannot act on matter, spirit acts on matter—incompatible with physical closure) and concluded that epiphenomenalism of phenomenal properties is the least bad compromise if qualia cannot be reduced to physical mechanics.",
      "teachingTakeaway": "Campbell shows epiphenomenalism isn’t an oversight—it is a deliberate surrender of mental causation to preserve BOTH qualia-distinctness and physical closure.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Interactionist Projection",
          "whyTempting": "Sounds like a bold dualist move.",
          "refutation": "Campbell explicitly rejects spiritual-to-physical interaction."
        },
        "2": {
          "trapName": "Functionalism Mix-up",
          "whyTempting": "Punch-cards evoke early Turing functionalism.",
          "refutation": "Campbell’s epiphenomenalism rejects functionalist reduction of phenomenal qualia."
        },
        "3": {
          "trapName": "Idealism Confusion",
          "whyTempting": "Denying matter resolves interaction differently.",
          "refutation": "Epiphenomenalism treats physical matter as causally sovereign!"
        }
      }
    },
    {
      "id": "mmd-q016",
      "number": 16,
      "tier": "Expert",
      "subfield": "dualism-interaction",
      "topic": "Emergent Dualism vs. Cartesian Substance Dualism",
      "sourceAnchor": "William Hasker, The Emergent Self (1999); Nida-Rümelin (2007)",
      "stem": "How does William Hasker’s \"Emergent Dualism\" differ from traditional Cartesian Substance Dualism regarding the origin and spatiality of the mind?",
      "options": [
        "Unlike Descartes (for whom souls are unextended and specially created independently of matter), Hasker holds that a conscious field/soul emerges naturally from the functioning physical brain—often construed as spatially located with the brain—yet once emerged exerts downward causal influence.",
        "Emergent dualism claims the soul existed eternally before the Big Bang and enters neurons via mitosis.",
        "Emergent dualism reduces the mind entirely to behavioral reinforcement histories.",
        "Emergent dualism denies that the soul has any causal effects on the brain."
      ],
      "correctIndex": 0,
      "correctExplanation": "Hasker analogizes the conscious self to a magnetic field generated by a solenoid: the brain generates an emergent, unified non-physical substance/field (solving evolutionary continuity and spatial pairing!), which then interacts causally back upon the brain (violating strict microphysical closure).",
      "teachingTakeaway": "Emergent Dualism keeps interactionism and a distinct unified subject while dropping Descartes’ \"unextended external ghost\" picture.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Pre-Existence Myth",
          "whyTempting": "Platonic/Cartesian traditions sometimes posit pre-existence.",
          "refutation": "The core point of *emergent* dualism is biological emergence from neural complexity, not eternal pre-existence."
        },
        "2": {
          "trapName": "Behaviorist Flip",
          "whyTempting": "Radical opposite.",
          "refutation": "Behaviorism rejects both dualism and irreducible inner fields."
        },
        "3": {
          "trapName": "Epiphenomenalist Confusion",
          "whyTempting": "Emergence is sometimes coupled with epiphenomenalism.",
          "refutation": "Hasker explicitly defends robust downward libertarian agency of the emergent self."
        }
      }
    },
    {
      "id": "mmd-q017",
      "number": 17,
      "tier": "Intermediate",
      "subfield": "dualism-interaction",
      "topic": "Cartesian Mind-Body Union",
      "sourceAnchor": "Descartes, Meditation VI (AT VII 81) & Passions of the Soul (1649)",
      "stem": "Why does Descartes reject the \"pilot in a ship\" metaphor in Meditation VI when describing his relation to his own body?",
      "options": [
        "Because Descartes thinks the mind IS physically identical to the heart muscle.",
        "Because a ship moves via steam engines whereas humans move via pre-established harmony.",
        "A pilot merely *observes* damage to a ship intellectually without feeling pain; by contrast, sensations like hunger, thirst, and pain reveal an intimate \"intermingling\" (substantial union) between mind and body rather than detached remote control.",
        "Because Descartes denies that pilots or ships exist in the external material world."
      ],
      "correctIndex": 2,
      "correctExplanation": "Descartes explicitly states nature teaches via pain and hunger that I am not lodged in my body merely as a sailor in a ship; if a ship breaks, the sailor *sees* it with eyes, whereas when my body is hurt I *feel* pain immediately—forming one functional unit (\"quasi-unum\") through mind-body union.",
      "teachingTakeaway": "Stop calling Descartes’ view \"a ghost driving a meat-ship\"—Descartes himself explicitly rejects the pilot-in-a-ship image!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Aristotelian/Materialist Error",
          "whyTempting": "Ancient thinkers sometimes centered mind in the heart.",
          "refutation": "Descartes maintains strict Real Distinction while insisting on intimate union."
        },
        "1": {
          "trapName": "Leibnizian Mix-up",
          "whyTempting": "Mixes up rationalist solutions.",
          "refutation": "Descartes defends genuine interaction via the union, not Leibnizian harmony."
        },
        "3": {
          "trapName": "Skepticism Freeze",
          "whyTempting": "Applies Med I doubt to Med VI.",
          "refutation": "By Med VI Descartes has already restored confidence in external bodies."
        }
      }
    },
    {
      "id": "mmd-q018",
      "number": 18,
      "tier": "Expert",
      "subfield": "dualism-interaction",
      "topic": "Arnauld’s Right-Triangle Objection",
      "sourceAnchor": "Antoine Arnauld, Fourth Objections to Descartes’ Meditations (1641)",
      "stem": "What was Antoine Arnauld’s \"Pythagorean Triangle\" objection to Descartes’ Real Distinction argument, and how did Descartes answer it?",
      "options": [
        "Arnauld argued geometry proves souls are triangular; Descartes agreed and placed the triangular soul inside the cerebellum.",
        "Arnauld denied God exists; Descartes proved triangles depend on human convention.",
        "Arnauld claimed triangles exist only in four-dimensional space; Descartes replied that res extensa is two-dimensional.",
        "Arnauld argued one can clearly perceive a right triangle without realizing a²+b²=c², so perceiving mind without body might reflect incomplete knowledge rather than real separability; Descartes replied that triangle properties are merely *attributes* of one essence, whereas thought and extension are *complete substance-concepts* excluding each other."
      ],
      "correctIndex": 3,
      "correctExplanation": "Arnauld gave Descartes his sharpest contemporary test: conceiving X without Y proves nothing if your concept of X is *incomplete* (like grasping right-angledness without yet knowing the Pythagorean property). Descartes responded in Fourth Replies that we have *complete* (adequate-for-substancehood) concepts of mind and body such that neither needs the other’s principal attribute to be a substance.",
      "teachingTakeaway": "Arnauld forced Descartes to invent the \"complete substance-concept\" defense—the direct ancestor of modern debates over whether introspection reveals complete phenomenal essences.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Comical Caricature",
          "whyTempting": "Matches words superficially.",
          "refutation": "Neither Arnauld nor Descartes thought souls are geometric triangles."
        },
        "1": {
          "trapName": "Factual Falsehood",
          "whyTempting": "Theological distraction.",
          "refutation": "Arnauld was a devout Jansenist theologian and philosopher, not an atheist."
        },
        "2": {
          "trapName": "Dimensional Nonsense",
          "whyTempting": "Uses geometric vocabulary.",
          "refutation": "Res extensa is 3D spatial extension; dimensionality was not Arnauld’s objection."
        }
      }
    },
    {
      "id": "mmd-q019",
      "number": 19,
      "tier": "Advanced",
      "subfield": "dualism-interaction",
      "topic": "Quantum Interactionism & Decoherence Critique",
      "sourceAnchor": "Beck & Eccles (1992); Max Tegmark (Physical Review E, 2000); Stapp (2005)",
      "stem": "Contemporary interactionist dualists sometimes propose that immaterial mind alters outcomes of quantum indeterminacy in synapses without adding energy. What are the two sharpest objections to this strategy?",
      "options": [
        "(1) Quantum indeterminacy only applies to dead stars, and (2) Descartes already refuted Planck’s constant.",
        "(1) Quantum mechanics proves nothing is ever extended in space, and (2) neurons operate exclusively at absolute zero.",
        "(1) Warm, wet neural tissue undergoes thermal decoherence orders of magnitude faster than synaptic/cognitive timescales (Tegmark), and (2) systematically biasing quantum probabilities still violates the Born-rule statistical closure of physics.",
        "(1) Biasing collapse turns substance dualism automatically into logical behaviorism."
      ],
      "correctIndex": 2,
      "correctExplanation": "Even if shifting quantum probabilities avoids violating *energy* conservation (Beck & Eccles), critics point out two severe hurdles: thermal decoherence in biological synapses rapidly washes out macroscopic quantum superpositions (Tegmark 2000), and systematically skewing Born-rule probabilities still breaks probabilistic *Causal Closure of the Physical*.",
      "teachingTakeaway": "Energy conservation isn’t the only closure law—skewing quantum *probabilities* still violates physical statistical laws!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Timeline Absurdity",
          "whyTempting": "Historical scramble.",
          "refutation": "Descartes lived 250+ years before Planck and quantum theory."
        },
        "1": {
          "trapName": "Factual Inversion",
          "whyTempting": "Sounds technical.",
          "refutation": "Brains are ~310 K, far from absolute zero—which is precisely why decoherence is so fast."
        },
        "3": {
          "trapName": "Category Mistake",
          "whyTempting": "Mixes unrelated views.",
          "refutation": "Quantum interactionism is an anti-physicalist dualist proposal, miles away from logical behaviorism."
        }
      }
    },
    {
      "id": "mmd-q020",
      "number": 20,
      "tier": "Basic",
      "subfield": "dualism-interaction",
      "topic": "Dualism vs. Idealism vs. Materialism",
      "sourceAnchor": "Descartes (1641); Berkeley (1710); Smart (1959)",
      "stem": "A student says: \"If you reject Descartes’ immaterial soul, the only alternative is that consciousness is an illusion.\" Why is this false dichotomy mistaken across the metaphysics of mind?",
      "options": [
        "Rejecting immaterial *substances* leaves open Property Dualism (real non-physical qualia on physical brains), Identity Theory (real consciousness IS brain activity), Non-Reductive Physicalism, Hylomorphism, and Russellian Panpsychism—all of which affirm consciousness is real.",
        "Because rejecting immaterial souls strictly forces one to accept Berkeleyan idealism.",
        "Because eliminativism and substance dualism are logically equivalent.",
        "Because Descartes himself held that consciousness is an illusion."
      ],
      "correctIndex": 0,
      "correctExplanation": "Denying a separable ghost-substance does not mean denying experience! Identity theorists, functionalists, hylomorphists, property dualists, and panpsychists all agree consciousness is thoroughly real; they disagree on *what metaphysical kind* consciousness is.",
      "teachingTakeaway": "\"No ghostly substance\" ≠ \"No consciousness\": most physicalists are realists about experience.",
      "distractorAnalysis": {
        "1": {
          "trapName": "False Binary",
          "whyTempting": "Idealism also rejects materialist-only ontology.",
          "refutation": "Physicalism, hylomorphism, and property dualism all reject Cartesian souls without becoming idealist."
        },
        "2": {
          "trapName": "Opposite Equivalence",
          "whyTempting": "Confuses extreme rivals.",
          "refutation": "Eliminativism and substance dualism are polar opposites on the reality of folk-mental ontology."
        },
        "3": {
          "trapName": "Cogito Contradiction",
          "whyTempting": "Absurd claim.",
          "refutation": "The Cogito makes conscious thought the most indubitable reality for Descartes."
        }
      }
    },
    {
      "id": "mmd-q021",
      "number": 21,
      "tier": "Basic",
      "subfield": "physicalism-supervenience",
      "topic": "Smart’s Topic-Neutral Translations",
      "sourceAnchor": "J. J. C. Smart, \"Sensations and Brain Processes\" (Philosophical Review, 1959)",
      "stem": "Why did J. J. C. Smart introduce \"topic-neutral\" paraphrases (e.g., \"There is something going on in me which is like what goes on when I see an orange\") to defend Mind-Brain Identity Theory?",
      "options": [
        "To show that everyday sensation reports do not logically entail non-physical properties, leaving it cleanly open for empirical science to discover that the \"something going on in me\" is a physical brain process.",
        "To prove that inner experiences are nothing more than observable muscle twitches and vocalizations.",
        "To accept Feigl’s \"nomological danglers\" as permanent irreducible laws of nature.",
        "To demonstrate that brain scans can already translate raw English sentences directly into neural spikes a priori."
      ],
      "correctIndex": 0,
      "correctExplanation": "Critics argued that \"yellowish-orange afterimage\" couldn’t mean \"brain process\" because the speaker isn’t talking about gray matter. Smart replied that while the *meanings* differ, sensation reports are *topic-neutral*—they pick out an internal state via similarity to stimulus contexts without specifying whether the state’s intrinsic nature is neural or spiritual.",
      "teachingTakeaway": "Topic-neutrality ≠ behaviorism: it keeps the *inner* state and drops the *dualist commitment*.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Behaviorist Trap",
          "whyTempting": "Classic confusion because Smart mentions behavioral stimulus situations.",
          "refutation": "Smart explicitly preserves \"something going on *in me*\", rejecting analytical behaviorism."
        },
        "2": {
          "trapName": "Dangler Reversal",
          "whyTempting": "Uses Smart’s own terminology against him.",
          "refutation": "Smart and Feigl used \"nomological danglers\" as a *critique* of dualism, motivated by Occam’s Razor."
        },
        "3": {
          "trapName": "A Priori Reduction Fallacy",
          "whyTempting": "Mixes conceptual analysis with empirical neuroscience.",
          "refutation": "Smart insists identity is an *empirical* discovery, not an a priori semantic translation."
        }
      }
    },
    {
      "id": "mmd-q022",
      "number": 22,
      "tier": "Intermediate",
      "subfield": "physicalism-supervenience",
      "topic": "Identity vs. Correlation (\"Nomological Danglers\")",
      "sourceAnchor": "U. T. Place (1956); Smart (1959)",
      "stem": "Why does Smart invoke Occam’s Razor against dualist \"psychophysical correlation laws\" in favor of strict Mind-Brain Identity?",
      "options": [
        "Because Occam’s Razor requires eliminating brains and keeping only immaterial sensations.",
        "Because brain processes occur in space whereas correlations occur outside of time.",
        "If pain and C-fiber firing are two distinct things correlated by brute laws, physics must carry extra fundamental \"nomological danglers\" that explain nothing extra; identifying pain WITH the brain process eliminates the danglers altogether.",
        "Because dualist correlation laws violate standard Bayesian probability calculus."
      ],
      "correctIndex": 2,
      "correctExplanation": "Correlating two distinct entities (M and B) leaves us asking *why* B is always accompanied by non-physical M—adding unexplained \"nomological danglers\" outside physics. Identity (\"M IS B\") needs no bridge law, just as \"lightning IS electrical discharge\" needs no law connecting lightning to electricity.",
      "teachingTakeaway": "You don’t need a causal law linking Clark Kent to Superman—identity dissolves the correlation mystery for free.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Idealist Flip",
          "whyTempting": "Parsimony could theoretically favor Berkeleyan idealism.",
          "refutation": "Smart’s parsimony argues within physical science, identifying sensations with brain processes."
        },
        "1": {
          "trapName": "Modal Nonsense",
          "whyTempting": "Sounds abstractly metaphysical.",
          "refutation": "Laws of correlation in science are temporal regularities, not timeless entities."
        },
        "3": {
          "trapName": "Probability Misdirection",
          "whyTempting": "Sounds mathematical.",
          "refutation": "Brute correlation laws are consistent with probability theory; their flaw is ontological extravagance."
        }
      }
    },
    {
      "id": "mmd-q023",
      "number": 23,
      "tier": "Advanced",
      "subfield": "physicalism-supervenience",
      "topic": "Davidson’s Anomalous Monism",
      "sourceAnchor": "Donald Davidson, \"Mental Events\" (1970)",
      "stem": "How does Donald Davidson reconcile his three seemingly conflicting principles in \"Mental Events\"—(1) Mental-physical causal interaction, (2) Nomological character of causality, and (3) Anomalism of the mental?",
      "options": [
        "He denies Principle (1), accepting epiphenomenalism.",
        "He identifies mental *types/properties* directly with physical *types/properties* via topic-neutral bridge laws.",
        "Causation is an extensional relation between individual *event-tokens* regardless of how they are described, whereas strict laws hold only under *physical descriptions*; because every causally interacting mental event-token IS identical to a physical event-token, it falls under strict physical laws without strict psychophysical laws.",
        "He claims psychology actually has stricter mathematical laws than quantum physics."
      ],
      "correctIndex": 2,
      "correctExplanation": "Davidson draws a sharp distinction between *events* (particular dated occurrences) and *descriptions/predicates*. Every mental event-token that interacts causally with a physical event is *token-identical* to a physical event. Thus it instantiates a strict physical law *under its physical description*, while remaining *anomalous* (lawless) under mental descriptions governed by holistic norms of rationality.",
      "teachingTakeaway": "Causation links *events* (extensional); laws govern *descriptions* (intensional). That loophole lets Token Identity stand without Type Reduction!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Epiphenomenalist Collapse",
          "whyTempting": "Kim accuses Davidson of *resulting* in epiphenomenalism.",
          "refutation": "Davidson explicitly affirms Principle (1) (genuine mental-physical interaction) as a premise!"
        },
        "1": {
          "trapName": "Type vs. Token Confusion",
          "whyTempting": "Both are called \"monism\" or \"identity\".",
          "refutation": "Davidson rejects bridge laws and type identity; his monism is strictly *token* identity."
        },
        "3": {
          "trapName": "Principle Reversal",
          "whyTempting": "Directly contradicts Principle (3).",
          "refutation": "Anomalism of the mental literally means *no strict psychological or psychophysical laws*."
        }
      }
    },
    {
      "id": "mmd-q024",
      "number": 24,
      "tier": "Expert",
      "subfield": "physicalism-supervenience",
      "topic": "Kim’s Property-Epiphenomenalism Critique of Davidson",
      "sourceAnchor": "Jaegwon Kim, \"Can Supervenience Save Anomalous Monism?\" (1993)",
      "stem": "Why do Jaegwon Kim and Louise Antony argue that Davidson’s Anomalous Monism collapses into \"property epiphenomenalism\"?",
      "options": [
        "Because Davidson denies that mental events are identical to physical events.",
        "Because on Davidson’s account, event c causes event e strictly in virtue of instantiating a *physical* law under physical descriptions; the event’s *mental* properties play zero causal-explanatory role in bringing about e.",
        "Because Davidson’s token identity entails Cartesian substance dualism.",
        "Because Davidson rejects the nomological character of physics."
      ],
      "correctIndex": 1,
      "correctExplanation": "Even if event-token c (= p) causes bodily movement e, we want to know whether my desire for coffee caused my reach *qua* desire (in virtue of its mental property), or solely *qua* neural spike! Since Davidson denies mental properties enter strict causal laws, the mental property looks causally idle—like a painted sign on a brick hitting a window.",
      "teachingTakeaway": "Saving *token-event* causation while leaving *mental properties* causally irrelevant is a hollow victory (\"brick-with-paint\" causation).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Premise Misreading",
          "whyTempting": "Sounds like a straightforward rejection.",
          "refutation": "Davidson *affirms* mental tokens = physical tokens; Kim’s objection targets *property* relevance."
        },
        "2": {
          "trapName": "Dualist Misattribution",
          "whyTempting": "Anomalous monism is anti-reductionist.",
          "refutation": "Token identity is explicitly monistic (\"one ontology, two vocabularies\"), not substance dualism."
        },
        "3": {
          "trapName": "Principle Mix-up",
          "whyTempting": "Misreads \"anomalous\".",
          "refutation": "Davidson holds that *physical* events obey strict deterministic/physical laws."
        }
      }
    },
    {
      "id": "mmd-q025",
      "number": 25,
      "tier": "Intermediate",
      "subfield": "physicalism-supervenience",
      "topic": "Weak vs. Strong vs. Global Supervenience",
      "sourceAnchor": "Jaegwon Kim, \"Concepts of Supervenience\" (1984) & Supervenience and Mind (1993)",
      "stem": "Why is *Weak Supervenience* (\"within any single possible world, two individuals physically alike cannot differ mentally\") too weak to define Physicalism?",
      "options": [
        "Because Weak Supervenience compares individuals only *within* the same world; it permits a world W2 physically identical to ours atom-for-atom in which nobody is conscious (a zombie world) or where everyone’s pain-bases swap with joy!",
        "Because Weak Supervenience implies that mental properties can exist without physical brains in our world.",
        "Because Weak Supervenience prohibits multiple realizability across different species.",
        "Because Weak Supervenience logically entails Cartesian substance dualism."
      ],
      "correctIndex": 0,
      "correctExplanation": "Weak Supervenience says: inside W1, physical duplicates are mental duplicates; inside W2, physical duplicates are mental duplicates. But it imposes *zero cross-world constraint*: W2 could be physically identical to W1 yet contain zero consciousness (everybody equally zombie-like) and still satisfy Weak Supervenience!",
      "teachingTakeaway": "Weak = intraworld only (zombies still pass!); Strong = cross-world individual covariance; Global = cross-world total-world covariance.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Wrong Failure Mode",
          "whyTempting": "Sounds like a flaw of dualism.",
          "refutation": "Actually, Weak Supervenience *allows* physical indiscernibility to fail across worlds, not disembodied minds within one world."
        },
        "2": {
          "trapName": "MR Confusion",
          "whyTempting": "Supervenience is asymmetric (\"no mental diff without physical diff\").",
          "refutation": "Multiple realizability (different physical bases → same mental state) is fully compatible with Weak AND Strong supervenience!"
        },
        "3": {
          "trapName": "Overstatement",
          "whyTempting": "Weak supervenience is compatible with dualism.",
          "refutation": "Compatible with dualism ≠ *entails* Cartesian dualism."
        }
      }
    },
    {
      "id": "mmd-q026",
      "number": 26,
      "tier": "Advanced",
      "subfield": "physicalism-supervenience",
      "topic": "Local vs. Global Supervenience",
      "sourceAnchor": "Kim (1987); Chalmers (1996); Jackson (1998)",
      "stem": "Suppose semantic externalism is true: my Twin-Earth doppelgänger has the exact same internal brain microphysics as me, yet thinks about *twater* (XYZ) rather than *water* (H2O). Which supervenience thesis survives this externalist result?",
      "options": [
        "*Local* individual-brain Supervenience survives, while *Global* Supervenience is refuted.",
        "Weak Supervenience proves Twin Earth is physically identical to Earth globally.",
        "Both Local and Global Supervenience fail, proving Cartesian dualism.",
        "*Global* Supervenience (no two *worlds* alike in total global physical distribution—including external H2O vs. XYZ—can differ mentally), whereas *Local* (internal-brain) Supervenience fails for wide content."
      ],
      "correctIndex": 3,
      "correctExplanation": "Putnam’s Twin Earth shows that two physically identical *bodies/brains* embedded in different physical environments (H2O vs. XYZ) can have different *wide* mental contents—refuting *local* brain supervenience for broad beliefs. However, the two *worlds as a whole* differ physically (H2O vs. XYZ), so *Global* Physical Supervenience remains intact!",
      "teachingTakeaway": "Twin Earth kills *local* (skin-in) supervenience of wide content, NOT *global* physical supervenience.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Inverted Scope",
          "whyTempting": "Mixes up local vs. global terms.",
          "refutation": "Local fails precisely because identical brains in different environments differ in wide thoughts."
        },
        "1": {
          "trapName": "Twin-Earth Misreading",
          "whyTempting": "Twin Earth duplicates local appearances.",
          "refutation": "Earth and Twin Earth explicitly differ chemically (H2O vs. XYZ), so they are NOT globally physically identical."
        },
        "2": {
          "trapName": "Premature Anti-Physicalism",
          "whyTempting": "Seeing one supervenience fail seems fatal.",
          "refutation": "Externalism is thoroughly physicalistic once environmental physics is included via Global Supervenience."
        }
      }
    },
    {
      "id": "mmd-q027",
      "number": 27,
      "tier": "Intermediate",
      "subfield": "physicalism-supervenience",
      "topic": "Causal Closure of the Physical (CDP)",
      "sourceAnchor": "Jaegwon Kim (2005); David Papineau (2002)",
      "stem": "Which precise statement captures the Causal Closure (Completeness) of the Physical (CDP) as used in Kim’s Exclusion Argument?",
      "options": [
        "Every physical event is caused strictly by conscious human intentions.",
        "Psychology and economics can never make true predictive generalizations.",
        "If a physical event e has a cause at time t, it has a sufficient physical cause at time t (or its objective chances are fixed solely by prior physical conditions and physical laws).",
        "Nothing non-physical can exist anywhere in the universe, even as an inert by-product."
      ],
      "correctIndex": 2,
      "correctExplanation": "CDP is a principle about *causal sufficiency inside the physical domain*: tracing the causal history of any physical occurrence never forces physics to step outside physical causes/laws. Note that CDP alone permits epiphenomenal qualia; it becomes fatal to irreducible mental causes only when paired with Exclusion and mental efficacy.",
      "teachingTakeaway": "CDP does NOT say \"no mental things exist\"—it says \"physics never needs non-physical help to explain physical effects\".",
      "distractorAnalysis": {
        "0": {
          "trapName": "Idealistic Inversion",
          "whyTempting": "Flips the direction completely.",
          "refutation": "That describes mentalistic idealism or voluntarism, the opposite of CDP."
        },
        "1": {
          "trapName": "Special-Science Denial",
          "whyTempting": "Confuses causal closure with epistemic irrelevance.",
          "refutation": "CDP is fully compatible with useful higher-level predictive generalizations in psychology and economics."
        },
        "3": {
          "trapName": "CDP vs. Physicalism Conflation",
          "whyTempting": "Lethal trap: treating CDP as full ontological physicalism.",
          "refutation": "Epiphenomenalists accept CDP while positing inert non-physical qualia!"
        }
      }
    },
    {
      "id": "mmd-q028",
      "number": 28,
      "tier": "Advanced",
      "subfield": "physicalism-supervenience",
      "topic": "Hempel’s Dilemma",
      "sourceAnchor": "Carl Hempel (1969, 1980); Tim Crane & D. H. Mellor (1990); Daniel Stoljar (2010)",
      "stem": "What is \"Hempel’s Dilemma\" regarding how physicalists define \"the physical\"?",
      "options": [
        "If physics uses mathematics, physicalism turns into Pythagorean dualism; if it avoids math, it becomes behaviorism.",
        "If physics studies atoms, brains vanish; if physics studies brains, atoms vanish.",
        "If \"physical\" means what *current* physics recognizes, physicalism is almost certainly false (current physics is incomplete); if \"physical\" means *ideal future* physics, the thesis is empty or risks smuggling mental/experiential primitives into future physics.",
        "Hempel proved that physicalism is logically contradictory according to Gödel’s theorem."
      ],
      "correctIndex": 2,
      "correctExplanation": "Hempel pointed out a crisp dilemma: anchoring \"physical\" to *today’s* physics (e.g., Standard Model + GR, lacking dark energy/quantum gravity) makes physicalism plainly false; anchoring it to *ideal future* physics leaves \"physical\" contentless—what if ideal physics ends up adding basic phenomenal properties (like Russellian panpsychism) to explain consciousness?",
      "teachingTakeaway": "Via Negativa reply (Crook & Gillett; Papineau; Wilson): define \"physical\" negatively as *non-fundamental-mental* (\"no basic experiential primitives\"), avoiding both horns of Hempel’s Dilemma!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Mathematical Realism Detour",
          "whyTempting": "Platonism about math is a real puzzle in metaphysics.",
          "refutation": "Hempel’s Dilemma specifically contrasts *current* vs. *future/completed* physics."
        },
        "1": {
          "trapName": "Mereological Nonsense",
          "whyTempting": "Sounds like a reduction paradox.",
          "refutation": "Not Hempel’s Dilemma."
        },
        "3": {
          "trapName": "Gödelian Conflation",
          "whyTempting": "Gödel is famous for formal dilemmas.",
          "refutation": "Hempel’s Dilemma is a semantic/methodological problem about defining \"physical\", not a formal Gödelian proof."
        }
      }
    },
    {
      "id": "mmd-q029",
      "number": 29,
      "tier": "Expert",
      "subfield": "physicalism-supervenience",
      "topic": "Stephen Yablo’s Proportionality Reply",
      "sourceAnchor": "Stephen Yablo, \"Mental Causation\" (Philosophical Review, 1992)",
      "stem": "Using his famous pigeon trained to peck at crimson (and any shade of red), how does Stephen Yablo’s *Proportionality* criterion defend non-reductive mental causation against Kim’s Exclusion Argument?",
      "options": [
        "A cause must be *proportional* to its effect—neither too broad nor overly specific. Just as \"being red\" (determinable) rather than \"being crimson\" (determinate) is the proportional cause when a pigeon pecks at *all* red targets, mental states can outcompete hyper-specific neural realizers as better difference-makers without competing as independent rivals.",
        "Yablo proves that crimson and red are two completely separate physical objects occupying different spatial coordinates.",
        "Yablo argues that pigeons lack brains and therefore refute Causal Closure.",
        "Yablo abandons mental causation entirely and endorses Jackson’s epiphenomenalism."
      ],
      "correctIndex": 0,
      "correctExplanation": "If Sophie the pigeon is trained to peck at *any* red triangle, citing \"crimson\" violates Proportionality: had the triangle been scarlet instead of crimson, Sophie still would have pecked! Thus \"red\" (analogous to mental intention M) is *required* and *enough* for the effect, whereas the hyper-specific microphysical base P includes irrelevant micro-details—defeating Kim’s claim that P always excludes M.",
      "teachingTakeaway": "Determinate (crimson / brain micro-state P) vs. Determinable (red / mental state M) don’t compete like two bullets—and often the *higher* level is more proportional!",
      "distractorAnalysis": {
        "1": {
          "trapName": "Rival-Cause Misreading",
          "whyTempting": "Treats determinable/determinate as independent substances.",
          "refutation": "Yablo’s entire point is that determinates and determinables are *not* distinct competing entities."
        },
        "2": {
          "trapName": "Absurd Empirical Claim",
          "whyTempting": "Nonsense.",
          "refutation": "Yablo respects physicalism and Causal Closure."
        },
        "3": {
          "trapName": "Opponent Swap",
          "whyTempting": "Kim threatens epiphenomenalism.",
          "refutation": "Yablo’s 1992 paper is one of the most influential *defenses* of non-reductive mental causation."
        }
      }
    },
    {
      "id": "mmd-q030",
      "number": 30,
      "tier": "Expert",
      "subfield": "physicalism-supervenience",
      "topic": "Shoemaker & Wilson’s Subset Realization",
      "sourceAnchor": "Sydney Shoemaker (2001, 2007); Jessica Wilson, \"How Superduper Does a Physicalist Supervenience Need to Be?\" (1999) & (2011)",
      "stem": "How does the *Subset Realization* model (Shoemaker, Wilson) dissolve Kim’s Exclusion dilemma without reducing mental properties to single physical realizers?",
      "options": [
        "Mental property M adds brand-new non-physical powers outside P’s power set, overturning Causal Closure.",
        "Every mental property has *more* causal powers than its physical realizer (superset realization).",
        "M and P have completely disjoint causal power sets so they never interact.",
        "A realized mental property M is constituted by a *proper subset* of the conditional causal powers of its physical realizer P; because M’s causal powers are literally *part of* P’s powers (not extra powers added alongside P), M and P do not overdetermine the effect any more than a part and whole overdetermine it."
      ],
      "correctIndex": 3,
      "correctExplanation": "In Subset Realization, every token causal power of M belongs to the causal power profile of its physical realizer P (Proper Subset Condition: Powers(M) ⊂ Powers(P)). Just as \"weighing at least 5 lbs\" (a subset of the causal powers of \"weighing 10 lbs\") doesn’t compete with or double-cause a scale reading 10 lbs, M doesn’t compete with P, yet remains distinct from P because P has extra micro-powers M lacks (allowing Multiple Realizability)!",
      "teachingTakeaway": "Proper Subset of Powers: Powers(M) ⊂ Powers(P) → No new non-physical powers (Closure safe!) + No double-counting (Exclusion safe!) + Distinctness/MR safe!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Strong Emergence Confusion",
          "whyTempting": "Describes non-physical emergentism.",
          "refutation": "Adding non-physical powers outside P defines *Strong Emergence*, the exact opposite of Wilson’s physicalist Subset condition!"
        },
        "1": {
          "trapName": "Reversed Subset Direction",
          "whyTempting": "Swaps subset for superset.",
          "refutation": "If M had powers *outside* P, M would violate physical Causal Closure."
        },
        "2": {
          "trapName": "Disjoint Dualism",
          "whyTempting": "Makes them non-competing in a wrong way.",
          "refutation": "Disjoint causal powers would leave M either epiphenomenal or violating physical closure."
        }
      }
    },
    {
      "id": "mmd-q031",
      "number": 31,
      "tier": "Advanced",
      "subfield": "physicalism-supervenience",
      "topic": "Grounding vs. Supervenience in Contemporary Physicalism",
      "sourceAnchor": "Jonathan Schaffer (2009); Kit Fine (2012); Shamik Dasgupta (2014)",
      "stem": "Why have contemporary metaphysicians (2010–2026) largely shifted from defining physicalism via *Supervenience* to defining physicalism via *Metaphysical Grounding*?",
      "options": [
        "Supervenience is purely modal and non-explanatory (even symmetric when necessity is mutual, like mathematical truths or Fine’s Socrates/{Socrates} example), whereas Grounding is asymmetric and explanatory (\"the mental obtains *in virtue of* the physical\").",
        "Because grounding allows mental states to exist without any physical substrate at all.",
        "Because supervenience was mathematically disproven by Bell’s inequality.",
        "Because grounding proves Cartesian substance dualism is empirically confirmed."
      ],
      "correctIndex": 0,
      "correctExplanation": "Kit Fine’s classic example: Socrates necessarily co-varies with his singleton set {Socrates}—they mutually supervene! Yet {Socrates} exists *in virtue of* Socrates, not vice versa. Similarly, a dualist could accept brute necessary co-variation (supervenience), whereas physicalism demands an asymmetric \"in virtue of\" dependence relation (Grounding).",
      "teachingTakeaway": "Supervenience = bare tracking (\"no A-change without B-change\"); Grounding = asymmetric metaphysical explanation (\"A obtains *because of* B\").",
      "distractorAnalysis": {
        "1": {
          "trapName": "Independence Confusion",
          "whyTempting": "Misses what grounding means.",
          "refutation": "Grounding ties the grounded entity strictly to its grounds."
        },
        "2": {
          "trapName": "Physics Buzzword Mix-up",
          "whyTempting": "Bell’s theorem involves non-local correlations.",
          "refutation": "Supervenience is a logical-modal relation, not a local hidden-variable theorem."
        },
        "3": {
          "trapName": "Opposite Thesis",
          "whyTempting": "Misreads grounding.",
          "refutation": "Physicalist grounding says the mental is grounded in the *physical*, rejecting dualism."
        }
      }
    },
    {
      "id": "mmd-q032",
      "number": 32,
      "tier": "Basic",
      "subfield": "physicalism-supervenience",
      "topic": "Type vs. Token Physicalism",
      "sourceAnchor": "Fodor (1974); Kim (1998)",
      "stem": "How does Token Physicalism differ from Type Physicalism?",
      "options": [
        "Token Physicalism claims minds are made of physical arcade tokens, whereas Type Physicalism uses paper currency.",
        "Token Physicalism holds that each individual dated mental event-token is identical to a physical event-token, without requiring all tokens of a given mental type (like \"believing Paris is in France\") to share the same physical type.",
        "Token Physicalism entails that mental states can exist independently without physical brains.",
        "Token Physicalism denies that individual brains contain physical neurons."
      ],
      "correctIndex": 1,
      "correctExplanation": "A \"token\" is a particular dated occurrence (my headache at 3:05 PM Tuesday); a \"type\" is a general kind (Headaches-in-general). Token Physicalism (like Davidson’s and Fodor’s) says every token mental state is a physical token, even if different creatures or moments implement that mental type with totally different physical hardware.",
      "teachingTakeaway": "Every dollar bill (token) is made of cotton-linen or digital bits, even if \"money\" (type) isn’t one chemical substance!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Literal Wordplay",
          "whyTempting": "Comical misinterpretation.",
          "refutation": "Type/token is Peirce’s philosophical distinction between kinds and particular instances."
        },
        "2": {
          "trapName": "Dualist Inversion",
          "whyTempting": "Confuses anti-reductionism with disembodiment.",
          "refutation": "If every mental token IS a physical token, no disembodied mental token can exist."
        },
        "3": {
          "trapName": "Absurd Claim",
          "whyTempting": "Nonsense.",
          "refutation": "Token physicalism identifies mental tokens with *physical* neural/bodily tokens."
        }
      }
    },
    {
      "id": "mmd-q033",
      "number": 33,
      "tier": "Intermediate",
      "subfield": "physicalism-supervenience",
      "topic": "Genuine Overdetermination vs. Exclusion",
      "sourceAnchor": "Kim (2005); Karen Bennett (2003, 2008)",
      "stem": "Why can a non-reductive physicalist NOT easily escape Kim’s Exclusion Argument simply by saying \"Mental M and Physical P jointly overdetermine behavior B, just like two firing-squad bullets hitting a target simultaneously\"?",
      "options": [
        "Firing-squad overdetermination is a rare *coincidence* between two independent causal chains (if one bullet hadn’t fired, the other still would have), whereas M supervenes on P necessarily—making systematic mental/physical double-causation on every single human act metaphysically bizarre and redundant.",
        "Because firing squads violate physical conservation of mass.",
        "Because Karen Bennett proved firing squads are impossible in deterministic worlds.",
        "Because overdetermination requires three simultaneous causes rather than two."
      ],
      "correctIndex": 0,
      "correctExplanation": "Two independent assassins firing simultaneously is contingent coincidence—remove Assassin 1, and Assassin 2 still kills the target. In mind-brain cases, M isn’t an independent assassin; M *depends on P*, and it happens on *every single voluntary movement in history*! That systematic dependency is why Kim insists M and P aren’t ordinary co-overdeterminers (and Bennett argues counterfactual tests distinguish genuine overdetermination from realization).",
      "teachingTakeaway": "Contingent coincidence (two bullets) ≠ systematic metaphysical dependence (M on P).",
      "distractorAnalysis": {
        "1": {
          "trapName": "Physics Nonsense",
          "whyTempting": "Sounds scientific.",
          "refutation": "Two simultaneous bullets easily conserve mass and momentum."
        },
        "2": {
          "trapName": "Misattributed Argument",
          "whyTempting": "Bennett writes extensively on overdetermination and mental causation.",
          "refutation": "Bennett (2003, *Why the Exclusion Problem Seems Intractable*) uses counterfactuals to show compatibilism between M and P differs from firing squads, not to ban firing squads!"
        },
        "3": {
          "trapName": "Arbitrary Number",
          "whyTempting": "Pure invention.",
          "refutation": "Overdetermination merely requires two or more independently sufficient causes."
        }
      }
    },
    {
      "id": "mmd-q034",
      "number": 34,
      "tier": "Expert",
      "subfield": "physicalism-supervenience",
      "topic": "Kim’s Drainage Problem (Causal Exclusion Generalized)",
      "sourceAnchor": "Ned Block, \"Do Causal Powers Drain Away?\" (Philosophy and Phenomenological Research, 2003); Kim (2003)",
      "stem": "What is Ned Block’s \"Causal Drainage\" objection against Kim’s Causal Exclusion Argument?",
      "options": [
        "Supervenience fails whenever water drains down a bathtub vortex.",
        "If higher-level mental states are causally excluded by neural states, then by the exact same logic neural states are excluded by molecular states, molecules by quarks, and—if physics has an infinite descent of ever-smaller levels (\"bottomless physics\")—*all* causal power drains away into nothingness!",
        "Multiple realizability drains functionalism of all semantic meaning.",
        "Neural fluid drains out of the ventricles whenever a person sleeps, causing epiphenomenalism."
      ],
      "correctIndex": 1,
      "correctExplanation": "Block (2003) turned Kim’s Exclusion razor against Kim’s own physicalist levels: if the lower level always excludes the higher level, then *psychology* is excluded by *neurobiology*, *neurobiology* by *chemistry*, *chemistry* by *fundamental physics*—and if physics has no bottom fundamental level (infinite decomposition, \"gunk\"), causal power drains away entirely unless higher levels can retain causal efficacy!",
      "teachingTakeaway": "Block’s Drainage boomerang: If Exclusion kills mental causation, it also kills *biological*, *chemical*, and *geological* causation—and if physics is bottomless, *all* causation!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Everyday Literalism",
          "whyTempting": "Pure wordplay.",
          "refutation": "Unrelated to metaphysical levels of causation."
        },
        "2": {
          "trapName": "Term Swap",
          "whyTempting": "Uses Block’s other concerns.",
          "refutation": "Block’s 2003 \"drainage\" paper specifically targets Kim’s Exclusion Argument."
        },
        "3": {
          "trapName": "Literal Anatomy Joke",
          "whyTempting": "Plays on \"drainage\" and brain ventricles.",
          "refutation": "Causal drainage is a metaphysical argument about downward reduction across scientific levels."
        }
      }
    },
    {
      "id": "mmd-q035",
      "number": 35,
      "tier": "Advanced",
      "subfield": "physicalism-supervenience",
      "topic": "Interventionist Reply to Exclusion",
      "sourceAnchor": "James Woodward (2008, 2015); Christian List & Peter Menzies (2009)",
      "stem": "How do interventionist theories of causation (Woodward; List & Menzies) answer Kim’s Exclusion Argument?",
      "options": [
        "Interventionists claim causation exists only in pure mathematics.",
        "Interventionists replace physical Causal Closure with Cartesian pineal-gland intervention.",
        "Interventionists deny that any interventions can ever be performed on physical brains.",
        "Causation is difference-making under ideal interventions; because a mental state M can be *realization-insensitive* (the same behavioral effect follows across varying physical realizers of M), M makes a genuine difference that a hyper-specific realizer P fails to track."
      ],
      "correctIndex": 3,
      "correctExplanation": "Under Woodward’s interventionism (and List & Menzies’ *realization-insensitivity* theorem), M counts as a cause of B iff intervening to change M changes B. In cases of multiple realization, intervening on whether *M* holds tracks B cleanly, whereas intervening to swap realizer P1 for alternative realizer P2 (both realizing M) leaves B unchanged—making M a genuine, non-excluded difference-maker!",
      "teachingTakeaway": "If changing P1 → P2 (keeping M constant) leaves the behavior unchanged, while changing M → ¬M flips the behavior, M is a *better* causal variable than P1.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Math Diversion",
          "whyTempting": "Irrelevant.",
          "refutation": "Interventionism analyzes empirical causal inference in biology, psychology, and physics."
        },
        "1": {
          "trapName": "Dualist Projection",
          "whyTempting": "Play on the word \"intervention\".",
          "refutation": "Causal interventionism is a secular philosophy-of-science framework, not Cartesian soul intervention."
        },
        "2": {
          "trapName": "Methodological Absurdity",
          "whyTempting": "Misreads \"ideal intervention\".",
          "refutation": "Neuroscience performs brain interventions (TMS, optogenetics, lesions) constantly."
        }
      }
    },
    {
      "id": "mmd-q036",
      "number": 36,
      "tier": "Basic",
      "subfield": "physicalism-supervenience",
      "topic": "Place’s \"Is\" of Composition vs. \"Is\" of Definition",
      "sourceAnchor": "U. T. Place, \"Is Consciousness a Brain Process?\" (1956)",
      "stem": "In his landmark 1956 paper, how did U. T. Place defuse the objection that \"consciousness\" and \"brain process\" do not mean the same thing?",
      "options": [
        "By rejecting all empirical neuroscience as irrelevant to philosophy of mind.",
        "By distinguishing the \"is\" of *definition* (\"a square is an equilateral rectangle\") from the empirical \"is\" of *composition/identity* (\"his table is an old packing case\" / \"lightning is a motion of electric charges\"), arguing mind-brain identity is an empirical scientific discovery rather than a semantic equivalence.",
        "By conceding that consciousness is non-physical and only correlated with brains.",
        "By proving from Webster’s Dictionary that \"pain\" literally translates as \"synaptic cleft\"."
      ],
      "correctIndex": 1,
      "correctExplanation": "Place showed that non-synonymy never blocks empirical identity! \"Cloud\" doesn’t mean \"mass of water droplets in suspension\" in everyday English, yet clouds ARE masses of water droplets. Demanding synonymy before accepting identity would make all scientific discoveries impossible.",
      "teachingTakeaway": "Meaning difference ≠ ontological difference: \"cloud\" and \"water droplets\" have different dictionary definitions yet are the same physical reality.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Anti-Science Inversion",
          "whyTempting": "Opposite of Place’s core argument.",
          "refutation": "Place explicitly treats consciousness = brain process as a *reasonable scientific hypothesis*."
        },
        "2": {
          "trapName": "Dualist Concession",
          "whyTempting": "Misstates Place’s thesis.",
          "refutation": "Place defends physical identity, not dualist correlation."
        },
        "3": {
          "trapName": "Semantic Identity Fallacy",
          "whyTempting": "Confuses the \"is\" of definition with empirical identity.",
          "refutation": "Place explicitly *denies* that \"pain\" and \"brain process\" share a linguistic definition."
        }
      }
    },
    {
      "id": "mmd-q037",
      "number": 37,
      "tier": "Intermediate",
      "subfield": "physicalism-supervenience",
      "topic": "A Priori vs. A Posteriori Physicalism",
      "sourceAnchor": "Chalmers & Jackson (2001); Ned Block & Robert Stalnaker (1999)",
      "stem": "What separates *A Posteriori Physicalists* (e.g., Block & Stalnaker, Loar, Papineau) from *A Priori Physicalists* (e.g., Frank Jackson post-1998, David Lewis)?",
      "options": [
        "A Priori physicalists reject supervenience altogether.",
        "A Posteriori physicalists hold that Cartesian souls are discovered via MRI scans.",
        "A Priori physicalists hold that complete physical micro-truths *conceptually entail* all phenomenal truths via functional analyses, whereas A Posteriori physicalists deny any a priori entailment while insisting phenomenal truths are nonetheless *metaphysically necessitated* by physical truths (via opaque phenomenal concepts).",
        "A Priori physicalists deny that physical brains exist until proven mathematically."
      ],
      "correctIndex": 2,
      "correctExplanation": "A Priori physicalists (Canberra Plan: Lewis, Jackson) argue that if you knew every physical fact and understood our concepts fully, you could deduce conscious truths *a priori*—meaning explanatory gaps vanish in principle. A Posteriori physicalists (Block & Stalnaker, Papineau) grant an unclosable *epistemic/explanatory* gap due to distinct phenomenal concepts, while holding an *ontological* identity/necessity holds a posteriori.",
      "teachingTakeaway": "Both affirm Physicalism! They split over whether complete physics + reason *deduces* qualia a priori (Canberra Plan) or leaves an *epistemic gap* (Phenomenal Concept Strategy).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Supervenience Denial Error",
          "whyTempting": "Wrong direction.",
          "refutation": "A Priori physicalists endorse the *strongest* link—logical/conceptual supervenience!"
        },
        "1": {
          "trapName": "Dualist Confusion",
          "whyTempting": "Mixes up empirical discovery.",
          "refutation": "A Posteriori physicalists are *physicalists*, rejecting Cartesian souls."
        },
        "3": {
          "trapName": "Skeptical Nonsense",
          "whyTempting": "Misunderstands \"a priori\".",
          "refutation": "\"A priori physicalism\" concerns the *entailment* from physical facts to mental facts, not doubting physical brains."
        }
      }
    },
    {
      "id": "mmd-q038",
      "number": 38,
      "tier": "Expert",
      "subfield": "physicalism-supervenience",
      "topic": "Kim’s Local/Species-Specific Reduction",
      "sourceAnchor": "Jaegwon Kim, \"Multiple Realization and the Metaphysics of Reduction\" (1992)",
      "stem": "How does Jaegwon Kim turn Multiple Realizability into an argument for *local (species-specific) reduction* rather than non-reductive physicalism?",
      "options": [
        "By proving that octopuses actually possess identical human cortical neurons.",
        "By claiming Fodor’s special sciences are purely fictional illusions.",
        "By rejecting Causal Closure so reptile pain can operate without neural tissue.",
        "By the *Causal Inheritance Principle*: a mental token’s causal powers are identical to those of its physical realizer; if human pain-realizer P_h and reptile pain-realizer P_r are genuinely causally heterogeneous, then \"pain\" is not one unified scientific kind—splitting into species-specific type identities (Pain-in-humans = P_h; Pain-in-reptiles = P_r)."
      ],
      "correctIndex": 3,
      "correctExplanation": "Kim grants Fodor that heterogeneous realizers P_1, P_2 don’t form one unified physical kind—but asks: *how could M have unified scientific causal laws if every single token of M inherits all its causal powers from heterogeneous realizers?* Either P_1 and P_2 share deep causal similarity (allowing uniform reduction), or they don’t—in which case \"M\" is merely a nominal disjunction and splits into local species-specific reductions!",
      "teachingTakeaway": "Kim’s dilemma for Fodor: If realizers truly differ causally, how can the higher-level kind stay scientifically unified?",
      "distractorAnalysis": {
        "0": {
          "trapName": "Biological Falsehood",
          "whyTempting": "Simpler physicalist shortcut.",
          "refutation": "Kim accepts that cephalopods and humans differ anatomically; his point is metaphysical."
        },
        "1": {
          "trapName": "Eliminativist Exaggeration",
          "whyTempting": "Kim doubts irreducible autonomy of special sciences.",
          "refutation": "Kim argues for *local reduction* of special-science kinds, not outright elimination of psychology."
        },
        "2": {
          "trapName": "Anti-Closure Error",
          "whyTempting": "Misreads Kim.",
          "refutation": "Causal Closure is one of Kim’s core foundational commitments."
        }
      }
    },
    {
      "id": "mmd-q039",
      "number": 39,
      "tier": "Intermediate",
      "subfield": "physicalism-supervenience",
      "topic": "Realization vs. Causation",
      "sourceAnchor": "Kim (1998); Bennett (2003); Shoemaker (2007)",
      "stem": "Why is it a fatal conceptual error to say \"My neural C-fiber firing *causes* my pain\" if you are an Identity Theorist or Subset Physicalist?",
      "options": [
        "Because pain is an abstract mathematical theorem outside space-time.",
        "Because causation never occurs inside living biological skulls.",
        "Because neurons only cause muscle twitches, never sensations.",
        "Causation requires two distinct events separated or related causally (often diachronically), whereas Identity Theory says pain *is* the neural firing, and Subset Realization/Grounding says the neural firing *synchronically realizes/constitutes* the pain—a thing cannot cause itself."
      ],
      "correctIndex": 3,
      "correctExplanation": "Look closely at how philosophers talk: *epiphenomenalists* and *interactionist dualists* say \"brain firing *causes* pain\" (two distinct events!). Identity theorists say \"brain firing *is* pain\", and realization/grounding theorists say \"brain firing *synchronically realizes/grounds* pain\"—constitutive metaphysical dependence, not efficient causation!",
      "teachingTakeaway": "Brain → Pain: Causation (Dualism/Epiphenomenalism) vs. Synchronic Realization/Identity (Physicalism). Never muddle \"causes\" with \"constitutes\"!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Platonism Error",
          "whyTempting": "Misstates mental ontology.",
          "refutation": "Physicalists view pain as concrete spatio-temporal biological activity."
        },
        "1": {
          "trapName": "Absurd Claim",
          "whyTempting": "Nonsense.",
          "refutation": "Neurobiology is saturated with intra-cranial causal mechanisms."
        },
        "2": {
          "trapName": "Behaviorist Slip",
          "whyTempting": "Focuses on motor output.",
          "refutation": "Sensations involve sensory cortical and subcortical brain dynamics."
        }
      }
    },
    {
      "id": "mmd-q040",
      "number": 40,
      "tier": "Basic",
      "subfield": "physicalism-supervenience",
      "topic": "Supervenience Asymmetry",
      "sourceAnchor": "Kim, \"Concepts of Supervenience\" (1984)",
      "stem": "If mental states supervene on physical brain states, which of the following scenarios is strictly IMPOSSIBLE (assuming the relevant modality), and which is ALLOWED?",
      "options": [
        "IMPOSSIBLE: Multiple realizability. ALLOWED: Two identical physical states differing mentally.",
        "IMPOSSIBLE: Two identical physical states having different mental states. ALLOWED: Two different physical states realizing the exact same mental state (multiple realizability).",
        "IMPOSSIBLE: Physical states changing at all. ALLOWED: Mental states changing with zero physical change.",
        "IMPOSSIBLE: Mental states existing in humans. ALLOWED: Mental states causing brain states without physical laws."
      ],
      "correctIndex": 1,
      "correctExplanation": "Memorize the golden rule of supervenience: \"No mental difference without a physical difference.\" That rules out physical-identity-with-mental-difference, while happily permitting *one* mental state to sit atop *many* different physical states (many-to-one mapping = multiple realizability).",
      "teachingTakeaway": "Supervenience = Many-to-One allowed (different brains → same thought); One-to-Many forbidden (same brain → different thoughts).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Reversed Polarity",
          "whyTempting": "Classic 50/50 inversion under exam pressure.",
          "refutation": "Flips both \"impossible\" and \"allowed\" backwards!"
        },
        "2": {
          "trapName": "Total Flip",
          "whyTempting": "Nonsense.",
          "refutation": "Permitting mental change without physical change literally contradicts supervenience."
        },
        "3": {
          "trapName": "Irrelevant Distractor",
          "whyTempting": "Random mental causation claim.",
          "refutation": "Unrelated to the modal covariance definition of supervenience."
        }
      }
    },
    {
      "id": "mmd-q041",
      "number": 41,
      "tier": "Basic",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Machine Functionalism Core Thesis",
      "sourceAnchor": "Hilary Putnam, \"Psychological Predicates\" / \"The Nature of Mental States\" (1967)",
      "stem": "According to Putnam’s Machine Functionalism, what makes an internal state count as *pain*?",
      "options": [
        "Its being a non-extended Cartesian modification of an immaterial soul.",
        "Its being a pure behavioral disposition with zero internal mediating states.",
        "Its consisting exclusively of mammalian unmyelinated C-fibers.",
        "Its occupying a characteristic node in a probabilistic automaton’s machine table—mediating between tissue-damage sensory inputs, other internal states, and avoidance/wincing outputs."
      ],
      "correctIndex": 3,
      "correctExplanation": "Putnam defines mental states by their *functional/computational role* in a probabilistic Turing-machine table: what matters is how the state transitions from inputs and current states to outputs and next states—NOT the biological or metallic hardware realizing the table.",
      "teachingTakeaway": "Functionalism defines mind by *causal/computational role*, sitting right between Type Identity (too biological) and Behaviorism (denies inner states).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Cartesian Trap",
          "whyTempting": "Both avoid C-fiber chauvinism.",
          "refutation": "Machine functionalism models minds as realized computational organizations in physical systems, not immaterial souls."
        },
        "1": {
          "trapName": "Behaviorist Trap",
          "whyTempting": "Both care about stimulus inputs and behavioral outputs.",
          "refutation": "Functionalism crucially includes causal interactions *among internal mental states*, avoiding behaviorist reduction."
        },
        "2": {
          "trapName": "Type Identity Trap",
          "whyTempting": "C-fibers are the canonical philosophy-of-mind pain example.",
          "refutation": "Putnam introduced functionalism specifically to *refute* Type Identity!"
        }
      }
    },
    {
      "id": "mmd-q042",
      "number": 42,
      "tier": "Intermediate",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Lewis–Armstrong Causal-Role Functionalism & Ramsey Sentences",
      "sourceAnchor": "David Lewis, \"An Argument for the Identity Theory\" (1966) & \"Psychophysical and Theoretical Identifications\" (1972)",
      "stem": "How does David Lewis’s *Analytic / Causal-Role Functionalism* use a Ramsey sentence—and why did Lewis ironically use functionalism to defend *Identity Theory* rather than reject it?",
      "options": [
        "Lewis argued that functional roles are identical to the China Brain’s two-way radios.",
        "A Ramsey sentence replaces all mental terms (\"pain\", \"belief\") with existentially quantified variables specifying their folk-psychological causal roles; Lewis then argues that whatever physical brain state actually *plays* that role in humans IS pain (\"realizer-functionalism\" = contingent/species-relative identity).",
        "A Ramsey sentence proves that mental variables cannot be quantified over in physical worlds.",
        "Lewis used Ramsey sentences to prove Cartesian souls exist inside Turing machines."
      ],
      "correctIndex": 1,
      "correctExplanation": "Crucial distinction! *Role-functionalists* (Putnam/Block often) identify pain with the abstract *second-order functional role* itself (so pain ≠ brain state). *Realizer-functionalists* (Lewis & Armstrong) analyze \"pain\" analytically as \"the state that plays causal role R\" (via a Ramsey sentence of folk psychology)—and then empirically identify pain *with the first-order brain state occupying role R* in us!",
      "teachingTakeaway": "Putnam = Role Functionalism (anti-identity); Lewis/Armstrong = Realizer Functionalism (\"Pain\" means the role-filler → brain state B fills it → Pain = B!).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Opponent Mix-up",
          "whyTempting": "China Brain is famous in functionalism debates.",
          "refutation": "China Brain is *Ned Block’s* critique of functionalism, and Lewis later addressed Martian/mad-pain edge cases differently."
        },
        "2": {
          "trapName": "Formal Logic Error",
          "whyTempting": "Ramsey sentences do eliminate mental predicates.",
          "refutation": "Eliminating the predicate by replacing it with an *existential variable* (∃x) explicitly affirms such states exist!"
        },
        "3": {
          "trapName": "Dualist Misreading",
          "whyTempting": "Ramsey sentences are topic-neutral at the conceptual stage.",
          "refutation": "Lewis argues empirically that physical neural states, not Cartesian souls, occupy the causal roles."
        }
      }
    },
    {
      "id": "mmd-q043",
      "number": 43,
      "tier": "Advanced",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Analytic Functionalism vs. Psychofunctionalism",
      "sourceAnchor": "Ned Block, \"Troubles with Functionalism\" (1978)",
      "stem": "What distinguishes *Analytic (Commonsense) Functionalism* (Lewis, Armstrong) from *Psychofunctionalism* (Fodor, Putnam, Block)?",
      "options": [
        "Psychofunctionalism defines mental states purely by dictionary etymology.",
        "Analytic functionalism accepts silicon minds, whereas psychofunctionalism is strictly Cartesian.",
        "Analytic functionalism rejects all causal relations between mental states.",
        "Analytic functionalism defines mental states via *a priori* folk-psychological platitudes (\"pain is caused by injury and causes wincing\"), whereas psychofunctionalism identifies mental states via the empirical laws discovered by *cognitive psychology and neuroscience*."
      ],
      "correctIndex": 3,
      "correctExplanation": "Analytic functionalists treat our ordinary commonsense generalizations (folk psychology) as *definitional* of mental terms via Ramsey sentences. Psychofunctionalists treat mental kinds as empirical natural kinds whose true functional architecture (e.g., working-memory buffers, saccadic suppression, predictive error units) must be discovered empirically by scientific psychology.",
      "teachingTakeaway": "Source of the causal-role script: *Folk platitudes* (Analytic Functionalism) vs. *Empirical cognitive science* (Psychofunctionalism).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Etymology Confusion",
          "whyTempting": "Conflates conceptual analysis with science.",
          "refutation": "Dictionary etymology belongs to neither; psychofunctionalism looks to empirical psychology."
        },
        "1": {
          "trapName": "Dualist Misattribution",
          "whyTempting": "Misreads \"psycho-\".",
          "refutation": "Psychofunctionalism is a naturalistic empirical cognitive-science framework, not Cartesianism."
        },
        "2": {
          "trapName": "Anti-Causal Error",
          "whyTempting": "Nonsense.",
          "refutation": "Causal roles are the very essence of Lewis–Armstrong analytic functionalism."
        }
      }
    },
    {
      "id": "mmd-q044",
      "number": 44,
      "tier": "Expert",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Polger & Shapiro’s Official Recipe for Multiple Realization",
      "sourceAnchor": "Thomas W. Polger & Lawrence A. Shapiro, The Multiple Realization Book (2016)",
      "stem": "According to Polger & Shapiro’s *Official Recipe* (2016), what FOUR conditions must all hold for two systems A and B to genuinely *multiply realize* kind M?",
      "options": [
        "(i) A and B perform *different* functions; (ii) both share identical micro-chemistry; (iii) neither causes behavior; (iv) M is Cartesian.",
        "(i) As and Bs are of the *same* higher-level kind M; (ii) As and Bs are of *different* lower-level kinds; (iii) the lower-level differences between A and B are *relevant* to realizing M; and (iv) those differences are *greater than typical variation* within a single realization kind.",
        "(i) A is biological and B is digital; (ii) A feels qualia and B does not; (iii) B passes the Turing Test; (iv) both are made of carbon.",
        "(i) Only humans realize M; (ii) octopuses lack nervous systems; (iii) bridge laws connect M to quarks; (iv) M is epiphenomenal."
      ],
      "correctIndex": 1,
      "correctExplanation": "Polger & Shapiro’s Official Recipe tightens sloppy MR claims! Look at all four clauses: (i) *Same* higher-level function/kind (a waiter’s corkscrew and a winged corkscrew actually execute *different* mechanical functions/lever-roles—not MR!); (ii) *Different* lower-level kinds; (iii) *Relevantly* different (painting one brain scan blue doesn’t count as MR!); and (iv) *More different* than ordinary intraspecific variation (like two slightly different human brains).",
      "teachingTakeaway": "MR isn’t \"two different objects do roughly similar stuff\"—it requires *identical* higher function + *relevantly, significantly* different realizing mechanisms!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Inverted Recipe",
          "whyTempting": "Flips \"same function / different mechanism\".",
          "refutation": "Performing *different* functions with *identical* micro-chemistry is the exact opposite of Multiple Realization!"
        },
        "2": {
          "trapName": "AI-Only Caricature",
          "whyTempting": "Biological vs. digital is the popular debate.",
          "refutation": "Polger & Shapiro’s criteria apply across all special sciences (biology, mechanics, neuroscience) and make no mention of Turing tests or carbon requirements."
        },
        "3": {
          "trapName": "Chauvinist Error",
          "whyTempting": "Random anti-MR phrases.",
          "refutation": "Contradicts biological facts (octopuses have rich nervous systems) and misstates the Official Recipe."
        }
      }
    },
    {
      "id": "mmd-q045",
      "number": 45,
      "tier": "Expert",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Polger & Shapiro’s Audit of Neural Plasticity & Eyes",
      "sourceAnchor": "Polger & Shapiro, The Multiple Realization Book (2016), Ch. 4–6",
      "stem": "How do Polger & Shapiro respond to neuroscientists who cite *cortical plasticity* (e.g., Sur et al.’s rewiring of ferret auditory cortex to process vision) or *camera vs. compound eyes* as slam-dunk proofs of Multiple Realizability?",
      "options": [
        "Once grain sizes are matched carefully, either the mechanisms share deep underlying cortical/computational homologies (so not genuinely different kinds—merely variation within one kind), OR the resulting functions differ markedly (ferrets with rewired auditory cortex have degraded spatial acuity; compound vs. camera eyes compute different optical tasks).",
        "They conclude that ferrets possess Cartesian immaterial minds.",
        "They argue that camera eyes and compound eyes have identical photoreceptors and lenses.",
        "They deny Sur et al.’s ferret experiments ever took place."
      ],
      "correctIndex": 0,
      "correctExplanation": "Polger & Shapiro’s devastating \"two-way squeeze\": examine an alleged case of MR closely and it usually dissolves on one of two horns: (1) *Same mechanism* (rewired ferret cortex still relies on generic cortical canonical microcircuits—universal cortical plasticity!), or (2) *Different function* (compound eyes lack high-acuity lens focusing; rewired auditory cortex gives lower spatial resolution than normal V1).",
      "teachingTakeaway": "The MR Squeeze: Either the mechanisms are *not really different* at the relevant causal grain, OR the functions are *not really the same*!",
      "distractorAnalysis": {
        "1": {
          "trapName": "Dualist Leap",
          "whyTempting": "Random anti-physicalist option.",
          "refutation": "Polger & Shapiro defend *Identity Theory*, the strongest form of physicalism."
        },
        "2": {
          "trapName": "Anatomical Falsehood",
          "whyTempting": "Would force false identity.",
          "refutation": "Camera eyes and compound eyes obviously differ anatomically—which is why Polger & Shapiro analyze *functional divergence* instead!"
        },
        "3": {
          "trapName": "Empirical Denialism",
          "whyTempting": "Simplistic dismissal.",
          "refutation": "Polger & Shapiro analyze Sur’s ferret experiments in painstaking neuroscientific detail."
        }
      }
    },
    {
      "id": "mmd-q046",
      "number": 46,
      "tier": "Intermediate",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Block’s China Brain vs. Inverted Qualia",
      "sourceAnchor": "Ned Block, \"Troubles with Functionalism\" (1978)",
      "stem": "What are the two classic qualia counterexamples against Functionalism—and how does Ned Block’s China Brain target a *different* thesis from Inverted Spectrum?",
      "options": [
        "The *China Brain* targets sufficiency via *Absent Qualia* (same functional organization, zero consciousness), whereas *Inverted Spectrum* targets identity via *Qualitative Inversion* (same functional organization, systematically swapped color qualia).",
        "Both arguments claim that humans have zero conscious experiences.",
        "China Brain targets behaviorism, whereas Inverted Spectrum proves Cartesian substance dualism.",
        "China Brain claims radios create *more* qualia than neurons, whereas Inverted Spectrum claims colorblindness is impossible."
      ],
      "correctIndex": 0,
      "correctExplanation": "Functionalism holds that mental states are *exhausted* by functional roles. Two lines of attack hit this claim: (1) *Absent Qualia* (China Brain): functionally identical to a human for an hour, yet plausibly has *no* qualia at all; (2) *Inverted Qualia* (Inverted Spectrum): functionally identical behavioral/computational roles for \"red\" and \"green\", yet your phenomenal red feels like my phenomenal green!",
      "teachingTakeaway": "Absent Qualia (China Brain) = functional twins, one conscious, one blank; Inverted Qualia = functional twins, swapped phenomenal colors.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Illusionist Swap",
          "whyTempting": "Confuses counterexample with eliminativism.",
          "refutation": "Block insists humans *do* have real qualia—that’s why functionalism’s inability to capture them is fatal!"
        },
        "2": {
          "trapName": "Wrong Target Pairing",
          "whyTempting": "Blockhead (1981) targets behaviorism; China Brain (1978) targets functionalism.",
          "refutation": "Inverted Spectrum doesn’t require Cartesian substance dualism (property dualists use it too), and China Brain specifically targets *functionalism*."
        },
        "3": {
          "trapName": "Inverted Intuition",
          "whyTempting": "Reverses Absent Qualia.",
          "refutation": "China Brain relies on the intuition that the radio network *lacks* unified qualia."
        }
      }
    },
    {
      "id": "mmd-q047",
      "number": 47,
      "tier": "Advanced",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Blockhead (Psychologism vs. Behaviorism)",
      "sourceAnchor": "Ned Block, \"Psychologism and Behaviorism\" (Philosophical Review, 1981)",
      "stem": "In Ned Block’s 1981 \"Blockhead\" (Aunt Bertha’s finite conversation lookup tree) thought experiment, what fatal flaw does he expose in the Turing Test / Behavioral criteria for intelligence?",
      "options": [
        "The Turing Test fails solely because computers cannot feel physical pain.",
        "A mindless machine pre-programmed with a massive lookup table storing sensible responses for every finite conversation up to N characters could pass the Turing Test with zero genuine cognitive processing—showing intelligence depends on *how internal information is processed* (psychologism), not mere input-output behavior.",
        "A lookup table would be faster than human neurons and therefore *more* conscious than humans.",
        "Human brains themselves are finite lookup tables with zero grammatical rules."
      ],
      "correctIndex": 1,
      "correctExplanation": "Block’s Aunt Bertha lookup tree matches every finite input string with a pre-written clever output string—passing a 1-hour Turing Test without reasoning, memory integration, or understanding! Therefore, intelligence/understanding is NOT merely behavioral input-output capacity; *internal computational architecture* matters (*Psychologism*).",
      "teachingTakeaway": "Notice the irony: Block *attacks* Functionalism in 1978 (China Brain) for ignoring qualia, yet *defends* inner computational Psychologism in 1981 (Blockhead) against pure Behaviorism!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Qualia Mix-up",
          "whyTempting": "Conflates China Brain (1978, qualia) with Blockhead (1981, intelligence).",
          "refutation": "Blockhead targets *intelligence/understanding* (behaviorism), not pain qualia."
        },
        "2": {
          "trapName": "Speed Worship",
          "whyTempting": "Confuses speed with cognition.",
          "refutation": "Block argues the lookup machine has *zero* intelligence regardless of speed."
        },
        "3": {
          "trapName": "Brute Lookup Claim",
          "whyTempting": "Some extreme empiricists downplay internal structure.",
          "refutation": "Combinatorial explosion makes human conversational competence impossible via pure lookup—and Block’s point is conceptual anyway."
        }
      }
    },
    {
      "id": "mmd-q048",
      "number": 48,
      "tier": "Advanced",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Russellian Monism",
      "sourceAnchor": "Bertrand Russell, The Analysis of Matter (1927); David Chalmers, \"Panpsychism and Panprotopsychism\" (2015)",
      "stem": "What is the defining philosophical insight of *Russellian Monism*?",
      "options": [
        "Fundamental physics characterizes matter purely by its *extrinsic, structural/dispositional* relations (how mass and charge interact), leaving the *intrinsic categorical natures (quiddities)* of matter unspecified—and those quiddities are experiential or proto-experiential, grounding consciousness without violating physical Causal Closure.",
        "Mental states reduce completely to Turing-machine lookup tables.",
        "Physics has already discovered that quarks feel existential dread via linear accelerators.",
        "Physical matter does not exist at all; only Bertrand Russell’s sense-data exist."
      ],
      "correctIndex": 0,
      "correctExplanation": "Russell (1927) noted physics tells us the mathematical *structure* and *causal dispositions* of electrons and spacetime—not what electrons are *in themselves*. Russellian Monism slots phenomenal or proto-phenomenal properties into those intrinsic *quiddities* that carry physical dispositions—preserving physical laws while rejecting physicalist exclusion of consciousness!",
      "teachingTakeaway": "Physics describes the *rules of the dance* (dispositions); Russellian Monism identifies *the dancers* (intrinsic phenomenal/proto-phenomenal quiddities).",
      "distractorAnalysis": {
        "1": {
          "trapName": "Functionalism Flip",
          "whyTempting": "Random alternative.",
          "refutation": "Russellian Monism directly opposes pure functionalism/structuralism by insisting on *intrinsic* non-structural natures."
        },
        "2": {
          "trapName": "Caricature Trap",
          "whyTempting": "Mocking panpsychism.",
          "refutation": "Russellian monists emphatically deny elementary particles have human emotions like dread."
        },
        "3": {
          "trapName": "Berkeleyan Idealism Swap",
          "whyTempting": "Russell did earlier write on sense-data.",
          "refutation": "Russellian Monism (1927) treats physical structures as fully real and grounded in intrinsic neutral/experiential natures, not solipsistic sense-data."
        }
      }
    },
    {
      "id": "mmd-q049",
      "number": 49,
      "tier": "Advanced",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Constitutive Panpsychism vs. Emergent Panpsychism",
      "sourceAnchor": "Galen Strawson (2006); David Chalmers (2015); Philip Goff (2017)",
      "stem": "How does *Constitutive Panpsychism* solve the Dualist Causal Exclusion problem—and what new price does it pay?",
      "options": [
        "It eliminates human consciousness as an illusion so nothing needs explaining.",
        "It relies on Type Identity Theory without any intrinsic quiddities.",
        "It denies physical Causal Closure entirely and revives Cartesian miracles.",
        "Because macro-consciousness is *constituted* by the intrinsic micro-experiential quiddities that themselves realize fundamental physical dispositions, consciousness IS the intrinsic face of physical causation (no exclusion!); however, it pays the steep price of the *Combination Problem*."
      ],
      "correctIndex": 3,
      "correctExplanation": "In Constitutive Panpsychism, micro-experiences aren’t dangling epiphenomena *added* on top of physics—they ARE the categorical ground of physical dispositions (mass, charge)! Therefore mental causation doesn’t compete with physics; it is integrated into the intrinsic nature of physical causation. The massive unpaid debt is explaining how billions of micro-subjects or micro-qualia *combine* into one unified human consciousness.",
      "teachingTakeaway": "Constitutive Panpsychism trades *Descartes’ Interaction Problem* and *Kim’s Exclusion Problem* for *James’s Combination Problem*.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Illusionism Confusion",
          "whyTempting": "Opposite extreme.",
          "refutation": "Galen Strawson calls denial of experience \"the silliest claim ever made\"."
        },
        "1": {
          "trapName": "Type Physicalism Mix-up",
          "whyTempting": "Both avoid dualist exclusion.",
          "refutation": "Traditional Type Physicalism posits no fundamental micro-experiential quiddities."
        },
        "2": {
          "trapName": "Cartesian Collapse",
          "whyTempting": "Both reject physicalism.",
          "refutation": "Constitutive panpsychists brag specifically about *respecting* physical Causal Closure!"
        }
      }
    },
    {
      "id": "mmd-q050",
      "number": 50,
      "tier": "Expert",
      "subfield": "functionalism-multiple-realizability",
      "topic": "The Combination Problem (Subject-Summing)",
      "sourceAnchor": "William James, Principles of Psychology (1890); Sam Coleman (2014); Philip Goff (2017)",
      "stem": "In William James’s and Sam Coleman’s formulation of the *Subject-Summing Combination Problem*, why can’t 100 billion micro-conscious subjects simply add up to produce one macro-conscious subject (you)?",
      "options": [
        "Because William James proved that consciousness cannot persist for longer than one millisecond.",
        "Because panpsychists claim micro-subjects only exist inside silicon chips.",
        "Experiences do not logically aggregate on their own across distinct boundaries: 100 people each feeling a tiny ache in one room do not magically fuse into a single super-subject feeling a mega-ache; similarly, micro-subjects seem logically incapable of combining into a brand-new single macro-subject without brute emergence.",
        "Because human brains contain fewer than 100 neurons total."
      ],
      "correctIndex": 2,
      "correctExplanation": "James’s famous \"mind-dust\" objection (1890), sharpened by Goff (2009) and Coleman (2014): you can pack 12 minds into an elevator and they don’t merge into a 13th meta-mind! Conceiving micro-subjects A, B, C having their own subjective perspectives leaves it completely intelligible that no single unified macro-subject M exists—threatening to collapse *constitutive* panpsychism back into *brute emergence*.",
      "teachingTakeaway": "If micro-subjects can exist side-by-side *without* forming a macro-subject (just like people in a room), micro-subjects don’t *constitutively necessitate* macro-subjects!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Specious Present Misreading",
          "whyTempting": "James wrote famously about the \"specious present\".",
          "refutation": "James’s specious present lasts seconds, and his Combination Problem targets *subject aggregation*, not duration."
        },
        "1": {
          "trapName": "Substrate Nonsense",
          "whyTempting": "Confuses AI debates with panpsychism.",
          "refutation": "Panpsychism applies to fundamental physical entities universally."
        },
        "3": {
          "trapName": "Absurd Anatomy",
          "whyTempting": "Nonsense.",
          "refutation": "The human brain has ~86 billion neurons and vastly more subatomic particles."
        }
      }
    },
    {
      "id": "mmd-q051",
      "number": 51,
      "tier": "Expert",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Panprotopsychism & Palette/Quality Combination",
      "sourceAnchor": "Chalmers, \"The Combination Problem for Panpsychism\" (2016); Sam Coleman (2014)",
      "stem": "How does *Panqualityism / Panprotopsychism* attempt to bypass the Subject-Summing Combination Problem, and what residual obstacle remains?",
      "options": [
        "By arguing that structural physics already solves the Hard Problem directly.",
        "By proving that every quark is literally a fully rational adult human.",
        "By positing non-conscious *proto-phenomenal qualities* (unsensed phenomenal qualities without individual micro-subjects) at the micro-level so no micro-subjects need to fuse; however, critics object that it still must explain *how* non-experiential qualities combine to generate a conscious *subject* (the \"Palette\" and \"Quality-to-Subject\" gap).",
        "By adopting Davidson’s Anomalous Monism without quiddities."
      ],
      "correctIndex": 2,
      "correctExplanation": "Coleman (2014) and Chalmers (2015/2016) explore *Panqualityism*: micro-entities carry unexperienced qualitative properties (\"phenomenal qualities without subjects\"), eliminating pesky micro-subjects! Yet critics ask: (1) How do just a few micro-qualities mix to span all rich human qualia (Palette Problem)? and (2) Doesn’t moving from *non-conscious* proto-qualities to *conscious experience* re-open a mini-Hard Problem?",
      "teachingTakeaway": "Dropping micro-subjects avoids *subject-summing*, but risks recreating the *physical-to-phenomenal gap* between proto-qualities and real experience!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Physicalist Denial",
          "whyTempting": "Illusionists/physicalists claim this.",
          "refutation": "Panprotopsychists explicitly reject pure structural physicalism because structure alone leaves consciousness unexplained."
        },
        "1": {
          "trapName": "Wild Caricature",
          "whyTempting": "Nonsense.",
          "refutation": "Panprotopsychism posits *less* than full consciousness at the micro-level, not adult human rationality."
        },
        "3": {
          "trapName": "Category Swap",
          "whyTempting": "Mixes non-reductive physicalism with panpsychism.",
          "refutation": "Davidson’s anomalism posits no proto-phenomenal quiddities."
        }
      }
    },
    {
      "id": "mmd-q052",
      "number": 52,
      "tier": "Advanced",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Cosmopsychism (Priority Monism + Panpsychism)",
      "sourceAnchor": "Philip Goff (2017); Yujin Nagasawa & Khai Wager (2016); Jonathan Schaffer (2010)",
      "stem": "Why have several philosophers turned from *micro-panpsychism* to *Cosmopsychism* to tackle the Combination Problem?",
      "options": [
        "Because cosmopsychism abandons quiddities in favor of Cartesian pineal glands.",
        "Because cosmopsychism proves humans are literally inside a giant biological whale.",
        "Reversing the direction of grounding (inspired by Schaffer’s Priority Monism), Cosmopsychism treats the *cosmos as a whole* as the single fundamental conscious subject whose aspects *de-combine* (differentiate) into individual human minds—replacing bottom-up aggregation with top-down differentiation.",
        "Because cosmopsychism claims no subatomic particles exist in laboratories."
      ],
      "correctIndex": 2,
      "correctExplanation": "If small minds can’t combine bottom-up into a big mind, flip the arrow! Priority Cosmopsychism (Goff, Nagasawa & Wager, Mathews) holds that the *universe as a whole* is ontologically prior and carries a cosmic consciousness (or subsuming intrinsic nature), and finite organisms are derivative/subsumed fragments—converting the Combination Problem into the *Decombination / Individuation Problem*.",
      "teachingTakeaway": "Micro-panpsychism faces *Combination* (how parts fuse into a whole); Cosmopsychism faces *Decombination* (how one cosmic subject splits into isolated human perspectives!).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Cartesian Swap",
          "whyTempting": "Mixes dualisms.",
          "refutation": "Cosmopsychism is a Russellian monist view, not Cartesian substance dualism."
        },
        "1": {
          "trapName": "Mythological Nonsense",
          "whyTempting": "Comical caricature.",
          "refutation": "Priority cosmopsychism is rooted in holistic quantum/metaphysical priority monism, not cosmic biology."
        },
        "3": {
          "trapName": "Anti-Realist Error",
          "whyTempting": "Misreads \"cosmological priority\".",
          "refutation": "Priority monism affirms particles exist as *derivative* entities grounded in the cosmic whole."
        }
      }
    },
    {
      "id": "mmd-q053",
      "number": 53,
      "tier": "Intermediate",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Putnam’s Abandonment of Machine Functionalism",
      "sourceAnchor": "Hilary Putnam, Representation and Reality (1988)",
      "stem": "Why did Hilary Putnam himself later abandon his early 1967 Turing-Machine Functionalism?",
      "options": [
        "Because Turing machines cannot multiply whole numbers.",
        "Because neuroscience discovered that all humans share identical C-fiber counts.",
        "Because Putnam converted to strict Cartesian substance dualism in 1988.",
        "Because (1) a single global machine-table state cannot capture the vast concurrent combinatorial web of overlapping human beliefs and desires, and (2) meaning/mental states are holistically/externally individuated (Twin Earth) and trivialization arguments threaten purely syntactic automaton mappings."
      ],
      "correctIndex": 3,
      "correctExplanation": "Putnam’s self-critique in *Representation and Reality* (1988) is legendary: (1) A classic Turing machine sits in *one* total state at a time—meaning two people with 99.9% identical beliefs except one tiny desire would be in totally *different* machine states! (2) Semantic externalism + holistic interpretation show mental content isn’t fixed by narrow internal computational tables alone.",
      "teachingTakeaway": "Even the founder of Machine Functionalism realized one global machine-table state breaks combinatorial concurrency and externalist meaning.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Computational Falsehood",
          "whyTempting": "Absurd claim.",
          "refutation": "Turing machines are universal models of computation."
        },
        "1": {
          "trapName": "Factual Falsehood",
          "whyTempting": "Sounds like a return to identity theory.",
          "refutation": "Putnam never returned to naive Type Identity Theory."
        },
        "2": {
          "trapName": "False Conversion",
          "whyTempting": "Anti-functionalist turn sounds dualist.",
          "refutation": "Putnam moved toward pragmatic realism and externalism, never Cartesian substance dualism."
        }
      }
    },
    {
      "id": "mmd-q054",
      "number": 54,
      "tier": "Intermediate",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Disjunctive Strategy Reply to Multiple Realizability",
      "sourceAnchor": "Jerry Fodor, \"Special Sciences\" (1974); Jaegwon Kim (1992)",
      "stem": "If an Identity Theorist tries to save Type Identity from Multiple Realizability by saying \"Pain = (Human-C-fiber-firing ∨ Octopus-neural-state ∨ Martian-silicon-state)\", why does Jerry Fodor reject this *disjunctive* reduction?",
      "options": [
        "Because an open-ended heterogeneous disjunction of unrelated physical states does not form a unified *natural kind* capable of supporting scientific causal laws; physics has no unified law over \"C-fibers OR silicon-transistors\".",
        "Because Fodor believes octopuses and Martians cannot feel pain.",
        "Because logical disjunction (\"OR\") is banned inside formal predicate calculus.",
        "Because disjunctions always violate Causal Closure of the Physical."
      ],
      "correctIndex": 0,
      "correctExplanation": "A bridge law requires both sides to be *projectible natural kinds*. You could arbitrarily define \"jadeite OR bowling ball\" as a disjunctive property, yet no law of physics governs it! Similarly, Fodor argues the disjunction of wildly diverse biological/alien pain realizers isn’t a physical natural kind—so psychology’s cross-substrate generalizations cannot be reduced to physics.",
      "teachingTakeaway": "A wild \"OR\"-list of realizers isn’t a physical kind—it’s a laundry list!",
      "distractorAnalysis": {
        "1": {
          "trapName": "Inverted View",
          "whyTempting": "Misses Fodor’s point.",
          "refutation": "Fodor affirms diverse species can share psychological kinds."
        },
        "2": {
          "trapName": "Logic Nonsense",
          "whyTempting": "Sounds technical.",
          "refutation": "Disjunction is elementary logic; Fodor’s objection is *philosophy of science* (natural-kind projectibility), not logic."
        },
        "3": {
          "trapName": "Closure Misuse",
          "whyTempting": "Throws in buzzwords.",
          "refutation": "Disjunctive identities are fully compatible with Causal Closure."
        }
      }
    },
    {
      "id": "mmd-q055",
      "number": 55,
      "tier": "Basic",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Functionalism vs. Behaviorism",
      "sourceAnchor": "Putnam (1967); Block (1981)",
      "stem": "Consider \"Super-Spartans\" (Putnam’s thought experiment): creatures trained from birth never to wince, groan, or flee even when burned, yet who genuinely *feel* intense agony. Which theory handles Super-Spartans cleanly, and which theory fails?",
      "options": [
        "Both Behaviorism and Functionalism prove Super-Spartans are unconscious zombies.",
        "Logical Behaviorism fails because Super-Spartans lack pain-behavior dispositions; Functionalism handles them cleanly because internal pain states still interact causally with beliefs, desires, and suppressed inhibition states inside the system.",
        "Type Identity Theory proves Super-Spartans are impossible because Spartans live in Greece.",
        "Logical Behaviorism handles Super-Spartans cleanly; Functionalism fails because it forbids internal states."
      ],
      "correctIndex": 1,
      "correctExplanation": "Putnam’s Super-Spartans have zero behavioral dispositions to cry out or avoid pain (refuting logical behaviorism’s equation of pain with overt behavior/dispositions). Functionalism explains them easily: pain still plays a real internal causal role—interacting with stoic beliefs (\"never show weakness\") and deliberate motor suppression!",
      "teachingTakeaway": "Super-Spartans crush Behaviorism (no outward behavioral disposition), yet fit Functionalism (inner state causes suppression + belief update!).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Over-Exclusion",
          "whyTempting": "Thinks functionalists only care about outputs.",
          "refutation": "Functionalism maps *internal state-to-state* relations too, not solely raw overt outputs."
        },
        "2": {
          "trapName": "Literalism Joke",
          "whyTempting": "Comical.",
          "refutation": "Super-Spartans is a philosophical thought experiment about voluntary suppression of pain behavior."
        },
        "3": {
          "trapName": "Theory Swap",
          "whyTempting": "Swaps the two theories.",
          "refutation": "Behaviorism is the view that reduces mind to behavior dispositions; Functionalism posits inner causal nodes."
        }
      }
    },
    {
      "id": "mmd-q056",
      "number": 56,
      "tier": "Expert",
      "subfield": "functionalism-multiple-realizability",
      "topic": "2023–2026 Computational Functionalism & LLM Consciousness",
      "sourceAnchor": "Butlin, Long, Bengio et al., \"Consciousness in Artificial Intelligence\" (2023); Block (2023/2025)",
      "stem": "In the 2023–2026 debate over whether Large Language Models (LLMs) could become conscious (e.g., Butlin, Long, Bengio et al. 2023), how do *computational functionalists* vs. *biological/Blockian critics* clash?",
      "options": [
        "Both sides agree that passing a 5-minute chatbot test settles consciousness conclusively.",
        "Computational functionalists prove LLMs are already immortal Cartesian souls.",
        "Computational functionalists argue that implementing specific neuro-computational indicator properties (e.g., Global Workspace, recurrent feedback, higher-order monitoring) in silicon would confer consciousness regardless of biological substrate; biological/Blockian critics argue silicon computational isomorphism may miss biological metabolic/phenomenal constraints or reproduce Blockhead/China-Brain simulation without qualia.",
        "Biological critics argue that only human left-hemisphere Broca’s area can compute next-token probabilities."
      ],
      "correctIndex": 2,
      "correctExplanation": "The landmark Butlin–Long–Bengio report explicitly adopts *computational functionalism* as its working assumption—deriving testable architectural indicators (Global Workspace, Recurrent Processing, Predictive Coding, Higher-Order Representations) from cognitive neuroscience. Critics (Seth, Godfrey-Smith, Block) counter with biological/metabolic embodiment worries and the classic functionalism trap: simulating a conscious architecture’s transitions may not instantiate felt phenomenology.",
      "teachingTakeaway": "The 1967–1978 Putnam-vs-Block clash is now the exact fault line of 2020s AI consciousness science!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Turing-Test Regression",
          "whyTempting": "Public media often equates chatbots with consciousness.",
          "refutation": "Both computational functionalists and biological critics reject the naive Turing Test (remember Blockhead!)."
        },
        "1": {
          "trapName": "Dualist Misreading",
          "whyTempting": "Wild leap.",
          "refutation": "Butlin et al. operate squarely within computational functionalism, not Cartesian dualism."
        },
        "3": {
          "trapName": "Narrow Neuro-Misstatement",
          "whyTempting": "Broca’s area is a real language region.",
          "refutation": "Biological skeptics focus on organismic homeostasis, wetware dynamics, or phenomenal substrate—not claiming silicon can’t compute probabilities."
        }
      }
    },
    {
      "id": "mmd-q057",
      "number": 57,
      "tier": "Advanced",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Mad Pain and Martian Pain",
      "sourceAnchor": "David Lewis, \"Mad Pain and Martian Pain\" (1980)",
      "stem": "In David Lewis’s \"Mad Pain and Martian Pain\", how does he accommodate BOTH a Martian (who has normal pain-roles in hydraulics rather than neurons) AND a \"Madman\" (whose C-fibers fire and cause mathematical joy rather than wincing)?",
      "options": [
        "By abandoning causal-role functionalism for Cartesian substance dualism.",
        "By insisting that the Madman is faking and the Martian is an unconscious thermostat.",
        "By declaring that neither the Madman nor the Martian actually exists in any conceptually coherent scenario.",
        "By relativizing identity to a *species/population*: \"Pain\" is the state that *typically* occupies the pain-role in a given population (so C-fibers = pain in humans, making the Madman’s C-fiber activation genuine *pain* despite atypical causes/effects; meanwhile, hydraulic cavities = pain in Martians)."
      ],
      "correctIndex": 3,
      "correctExplanation": "Brilliant synthesis by Lewis! Pure Type Identity failed on the Martian (wrong hardware). Pure Role Functionalism failed on the Madman (right hardware, wrong individual causal role). Lewis’s *Population-Relative Realizer Functionalism* says: X is in pain iff X is in the state that *characteristically* plays the pain-role for X’s population—saving *both* the Madman (human population) and the Martian (Martian population)!",
      "teachingTakeaway": "Madman = human hardware, weird role; Martian = weird hardware, human role. Lewis’s *population-relative* functionalism saves both!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Dualist Retreat",
          "whyTempting": "Wrong direction.",
          "refutation": "Lewis stays resolutely physicalist and functionalist."
        },
        "1": {
          "trapName": "Simple Dismissal",
          "whyTempting": "Misses Lewis’s intuition.",
          "refutation": "Lewis explicitly insists the Madman *really feels pain* when his brain state triggers mathematical rapture."
        },
        "2": {
          "trapName": "Concept Denial",
          "whyTempting": "Would dodge the puzzle.",
          "refutation": "Lewis explicitly treats *both* Mad Pain and Martian Pain as possible."
        }
      }
    },
    {
      "id": "mmd-q058",
      "number": 58,
      "tier": "Intermediate",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Putnam’s Triviality / \"Every Rock Implements Every Automaton\"",
      "sourceAnchor": "Hilary Putnam, Representation and Reality (1988), Appendix; David Chalmers (1996, 2011)",
      "stem": "How does David Chalmers (1996, \"Does a Rock Implement Every Finite-State Automaton?\") block Putnam’s 1988 triviality objection to computational functionalism?",
      "options": [
        "Putnam’s mapping allowed arbitrary time-slices of a rock to correspond to any state sequence *without counterfactual support*; Chalmers responds that genuine implementation requires *reliable counterfactual state transitions* (if the rock had received input I′, it *would* have transitioned to state S′) and combinatorial internal structure.",
        "Chalmers proves that rocks contain biological C-fibers under electron microscopes.",
        "Chalmers denies that Turing machines use state transitions.",
        "Chalmers concedes that ordinary river stones are indeed fully conscious thinkers."
      ],
      "correctIndex": 0,
      "correctExplanation": "Putnam showed that if implementation only asks for an arbitrary mapping of *actual* historical physical intervals to machine-table states, any open physical object interacting with ambient photons implements every inputless automaton! Chalmers showed that real computation requires *modal/counterfactual dependence* across a combinatorial state-space—a rock lacks the physical causal pathways to enter alternative counterfactual transitions.",
      "teachingTakeaway": "Actual trace-matching is cheap (a rock passes!); *counterfactual causal structure* (\"what would happen if input differed\") blocks triviality.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Absurd Biology",
          "whyTempting": "Nonsense.",
          "refutation": "Rocks obviously lack biological neurons."
        },
        "2": {
          "trapName": "Technical Falsehood",
          "whyTempting": "Nonsense.",
          "refutation": "State transitions are the defining core of Turing/finite-state automata."
        },
        "3": {
          "trapName": "Panpsychism Confusion",
          "whyTempting": "Chalmers is sympathetic to Russellian panpsychism!",
          "refutation": "Even when exploring panpsychism, Chalmers explicitly rejects *computational* trivialism (he denies rocks implement full cognitive architectures)."
        }
      }
    },
    {
      "id": "mmd-q059",
      "number": 59,
      "tier": "Basic",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Quidditism vs. Pure Dispositionalism",
      "sourceAnchor": "Bertrand Russell (1927); Galen Strawson (2006); Philip Goff (2017)",
      "stem": "Why do Russellian Monists argue that \"pure dispositionalism\" (saying matter is *nothing but* what it does relationally to other matter) leads to an empty regress—motivating intrinsic *quiddities*?",
      "options": [
        "Because pure dispositionalism entails Cartesian substance dualism.",
        "If electron A is defined purely by its disposition to repel electron B, and electron B is defined purely by repelling A, we get a circular web of pure \"pushing around\" with nothing concrete *doing* the pushing—unless intrinsic categorical qualities (quiddities) ground the dispositions.",
        "Because pure dispositionalism predicts that electrons travel faster than light.",
        "Because dispositions cannot be expressed using differential equations."
      ],
      "correctIndex": 1,
      "correctExplanation": "Often called the \"Causal/Structural Regress\" (Blackburn 1990; Robinson 1982; Goff 2017): if all physical properties reduce purely to causal/relational dispositions toward other dispositions, reality becomes an infinite hall of mirrors (\"all arrows, no targets\"). Russellian monists supply the non-relational categorical nature—quiddities—and identify them with phenomenal or proto-phenomenal reality.",
      "teachingTakeaway": "Pure structuralism = \"all verbs, no nouns\" (dispositions pointing at dispositions). Russellian monism supplies the *nouns* (quiddities).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Dualist Mismatch",
          "whyTempting": "Misplaces the regress.",
          "refutation": "Pure dispositionalism is a physicalist/structuralist metaphysics, not Cartesian dualism."
        },
        "2": {
          "trapName": "Relativity Detour",
          "whyTempting": "Physics buzzword.",
          "refutation": "Dispositionalism is fully consistent with special relativity."
        },
        "3": {
          "trapName": "Math Error",
          "whyTempting": "Differential equations literally *express* dynamical dispositions!",
          "refutation": "The critique is precisely that physics gives *only* mathematical structural relations, omitting intrinsic natures."
        }
      }
    },
    {
      "id": "mmd-q060",
      "number": 60,
      "tier": "Expert",
      "subfield": "functionalism-multiple-realizability",
      "topic": "Goff vs. Papineau on Panpsychism and Conceivability",
      "sourceAnchor": "Philip Goff (2017, 2019); David Papineau (2020)",
      "stem": "How does Philip Goff argue that *Constitutive Panpsychism* avoids the explanatory gap that defeats Physicalism, and how do physicalists like David Papineau challenge Goff’s move?",
      "options": [
        "Goff adopts Logical Behaviorism; Papineau defends Descartes’ pineal gland.",
        "Both Goff and Papineau conclude that zombies are metaphysically possible and common on Earth.",
        "Goff argues physicalism leaves an unbridgeable conceptual gap between quantitative microphysics and qualitative consciousness, whereas micro-experiential quiddities bridge it; Papineau replies that Goff’s *Combination Problem* reveals the exact same kind of explanatory/conceivability gap between micro-experiences and macro-experience!",
        "Goff claims microscopes directly photograph tiny smiling quarks; Papineau replies microscopes lack resolution."
      ],
      "correctIndex": 2,
      "correctExplanation": "A classic 2017–2024 dialectic: Goff uses anti-physicalist conceivability/zombie arguments to argue pure physical structure can never explain qualia. Papineau (and Block/Frankish) turn Goff’s own weapon against panpsychism: if micro-subjects can exist *without* constituting a macro-subject (Subject-Summing conceivability gap!), then panpsychism hasn’t closed the explanatory gap—it has just relocated it inside consciousness!",
      "teachingTakeaway": "Papineau’s boomerang: If an explanatory gap kills physicalism, the Combination Problem’s explanatory gap kills constitutive panpsychism too!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Total Position Inversion",
          "whyTempting": "Scramble.",
          "refutation": "Goff is a leading panpsychist; Papineau is a leading physicalist."
        },
        "1": {
          "trapName": "Factual Error",
          "whyTempting": "Zombie discussions feature heavily.",
          "refutation": "Papineau denies zombies are metaphysically possible; Goff denies zombies are real on Earth."
        },
        "3": {
          "trapName": "Comical Caricature",
          "whyTempting": "Mocks panpsychism.",
          "refutation": "Goff explicitly rejects anthropomorphic micro-quarks; his arguments are metaphysical."
        }
      }
    }
  ],
};

export default suite;
