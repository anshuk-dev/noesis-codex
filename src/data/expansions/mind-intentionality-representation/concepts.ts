import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy.ts';

export const addedPrimarySources: string[] = [
  'Terence Horgan & John Tienson, "The Intentionality of Phenomenology and the Phenomenology of Intentionality" (2002)',
  'Angela Mendelovici, The Phenomenal Basis of Intentionality (2018); Uriah Kriegel, The Sources of Intentionality (2011)',
  'Karen Neander, A Mark of the Mental: In Defense of Informational Teleosemantics (2017)',
  'Nicholas Shea, Representation in Cognitive Science (2018); Dimitri Coelho Mollo & Raphaël Millière, "The Vector Grounding Problem" (2023)',
  'Sydney Shoemaker, "Self-Knowledge and ‘Inner Sense’" (1994); Peter Carruthers, The Opacity of Mind (2011)',
  'Brian Loar, "Phenomenal States" (1990/1997); David Chalmers, "Phenomenal Concepts and the Explanatory Gap" (2007)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'intentionality-propositional-attitudes',
    name: 'Intentionality, Propositional Attitudes & Phenomenal Grounding',
    summary:
      'Explores what makes mental states *about* things—from Brentano’s Scholastic *intentional inexistence* and Quine’s referential opacity to Dennett’s Intentional Stance, Fodor’s Representational Theory of Mind, Searle’s original vs. derived divide, and Phenomenal Intentionality Theory.',
    coreTension:
      'Is original aboutness an irreducible mark of consciousness (Brentano, Searle, PIT), an emergent predictive pattern attributed from an external stance (Dennett), or an internal syntactic token in a Language of Thought (Fodor)?',
    whyOftenOverlooked:
      'Students frequently conflate linguistic *intensionality* (logical opacity of attitude verbs) with mental *intentionality* (directedness), or assume Searle’s critique of syntax settles Dennettian pattern-realism without noticing their deeper clash over observer-independence.',
    researchFrontierAndGaps:
      '2023–2026 research centers on (1) whether Strong Phenomenal Intentionality (Mendelovici) can account for standing unconscious beliefs without collapsing into eliminativism, and (2) whether frontier LLMs possess purely derived/as-if intentionality (Searle, Bender–Koller) or emergent world-grounded intentional patterns (Millière, Shanahan, Butlin–Long–Bengio).',
  },
  {
    id: 'semantic-externalism-naturalism',
    name: 'Semantic Externalism, Naturalization of Content & Teleosemantics',
    summary:
      'Examines Putnam’s Twin Earth and division of linguistic labor, Burge’s social anti-individualism, narrow vs. wide content, Dretske’s indicator semantics and the Disjunction Problem, Fodor’s asymmetric causal dependence, and Millikan’s consumer-based teleosemantics alongside Davidson’s Swampman objection.',
    coreTension:
      'If meanings "just ain’t in the head" (Putnam, Burge), how can natural science both individuate mental contents *widely* via physical/social environments and explain genuine *misrepresentation* without smuggling in unreduced normativity?',
    whyOftenOverlooked:
      'Learners often forget that Putnam’s 1750 setup eliminates chemical knowledge from inside the head, or mistake Millikan’s etiological *proper function* for statistical normality rather than ancestral selection.',
    researchFrontierAndGaps:
      'Active 2020–2026 debates investigate (1) Neander’s informational/producer teleosemantics vs. Millikan’s consumer teleosemantics on content indeterminacy, (2) Nicholas Shea’s *Varitel Semantics* generalizing selection to ontogenetic reinforcement learning, and (3) whether gradient-descent and RLHF models overcome the "Vector Grounding Problem" (Coelho Mollo & Millière 2023; Cao 2022).',
  },
  {
    id: 'mental-causation-first-person',
    name: 'First-Person Authority, Self-Knowledge & Phenomenal Concepts',
    summary:
      'Analyzes epistemic asymmetry and Rylean vs. Shoemakerian critiques of inner sense, Richard Moran’s deliberative transparency model, Williamson’s anti-luminosity theorem, McKinsey’s paradox of externalism and privileged access, Ryle vs. Stanley–Williamson on know-how, and the Phenomenal Concepts Strategy vs. Chalmers’ Master Argument.',
    coreTension:
      'How can a fallible, externally individuated biological agent enjoy immediate, non-observational *first-person authority* over her own beliefs and sensations without relapsing into Cartesian infallibility or epistemic circularity?',
    whyOftenOverlooked:
      'Many confuse Moran’s *deliberative transparency* ("Do I believe P?" → "Is P true?") with Cartesian *luminosity* (`C → K(C)`), or miss why Wright & Davies’ *transmission failure* blocks McKinsey’s armchair derivation of the external world without rejecting Modus Ponens.',
    researchFrontierAndGaps:
      'Current 2021–2026 work tests (1) hybrid pluralist theories combining Moran’s agential avowal with Carruthers’ Interpretive Sensory-Access (ISA) confabulation findings on implicit bias, (2) post-Williamson non-luminous foundations of introspection (Berker, Srinivasan), and (3) whether AI metacognitive self-reports reflect genuine self-monitoring or confabulated role-play (Binder et al. 2024).',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Intensionality (with an "s")',
    tradition: 'Philosophical Logic / Quine',
    meaning:
      'A semantic property of linguistic contexts (modalities, quotation, belief reports) where truth-value depends on sense/mode of presentation rather than mere extension, blocking substitution *salva veritate* and existential generalization.',
    source: 'Quine, Word and Object (1960), §30–32',
    contrastTerm: 'Extensionality',
    teachingCue: 'Intensionality lives in *sentences* (including "Necessarily 9>7"); intentionality lives in *minds*.',
  },
  {
    term: 'Direction of Fit',
    tradition: 'Anscombe / Searle',
    meaning:
      'The normative asymmetry between cognitive states like belief (mind-to-world fit: the mind is at fault if it mismatches reality) and conative states like desire or intention (world-to-mind fit: the world must be brought to match the mind).',
    source: 'G.E.M. Anscombe, Intention (1957); Searle, Intentionality (1983)',
    contrastTerm: 'Null Direction of Fit (e.g., regret/gladness)',
    teachingCue: 'Detective’s list = mind-to-world; Shopper’s list = world-to-mind.',
  },
  {
    term: 'The Background',
    tradition: 'John Searle',
    meaning:
      'The bedrock of non-intentional, pre-representational biological capacities, bodily skills, and know-how that enables intentional representations and literal meanings to have determinate conditions of satisfaction.',
    source: 'Searle, Intentionality (1983), Ch. 5',
    contrastTerm: 'The Network (of intentional beliefs)',
    teachingCue: 'Prevents infinite regress of rules interpreting rules ("cut the cake" vs. "cut the grass").',
  },
  {
    term: 'Connection Principle',
    tradition: 'John Searle',
    meaning:
      'The thesis that any genuinely intentional unconscious mental state must in principle be accessible to consciousness, because only consciousness exhibits determinate aspectual shape.',
    source: 'Searle, The Rediscovery of the Mind (1992), Ch. 7',
    contrastTerm: 'Deep Unconscious Cognitivism',
    teachingCue: 'In-principle inaccessible brain rules are neurophysiology, not intentional thoughts.',
  },
  {
    term: 'Phenomenal Intentionality',
    tradition: 'Horgan–Tienson / Kriegel / Mendelovici',
    meaning:
      'A primitive, intrinsic form of aboutness constitutively grounded in phenomenal consciousness ("what it is like"), which holds narrowly even for envatted brains.',
    source: 'Horgan & Tienson (2002); Mendelovici (2018)',
    contrastTerm: 'Tracking / Externalist Intentionality',
    teachingCue: 'Reverses representationalism: consciousness grounds aboutness, rather than aboutness explaining consciousness.',
  },
  {
    term: 'Cognitive Phenomenology',
    tradition: 'Strawson / Pitt / Bayne & Montague',
    meaning:
      'The thesis that conscious non-sensory thinking—grasping a meaning, doubting, or suddenly understanding—possesses proprietary phenomenal character irreducible to visual imagery or inner speech.',
    source: 'David Pitt, "The Phenomenology of Cognition" (2004)',
    contrastTerm: 'Sensory-Only Phenomenal Conservatism',
    teachingCue: 'Test it with an ambiguous sentence ("Flying planes can be dangerous") where sounds stay fixed while meaning flips.',
  },
  {
    term: 'Division of Linguistic Labor',
    tradition: 'Hilary Putnam',
    meaning:
      'The socio-linguistic mechanism whereby ordinary speakers refer determinately to natural kinds (gold, elms, molybdenum) by deferring to community experts who possess reliable diagnostic criteria.',
    source: 'Putnam, "The Meaning of ‘Meaning’" (1975)',
    contrastTerm: 'Individualist Descriptivism',
    teachingCue: 'You don’t need a chemistry degree to refer to H₂O or distinguish elms from beeches.',
  },
  {
    term: 'Anti-Individualism (Social Externalism)',
    tradition: 'Tyler Burge',
    meaning:
      'The thesis that the individuation of many intentional mental states depends constitutively on relations to physical environments and communal linguistic norms, even when the thinker grasps concepts incompletely.',
    source: 'Burge, "Individualism and the Mental" (1979)',
    contrastTerm: 'Psychological Individualism / Internalism',
    teachingCue: 'Remember "arthritis in the thigh" vs. counterfactual "tharthritis".',
  },
  {
    term: 'Methodological Solipsism',
    tradition: 'Jerry Fodor',
    meaning:
      'The research prescription that scientific cognitive psychology should taxonomize mental states narrowly by their internal computational/syntactic roles, bracketing external wide truth-conditions.',
    source: 'Fodor, "Methodological Solipsism" (1980)',
    contrastTerm: 'Anti-Individualist Ecological Psychology (Burge)',
    teachingCue: 'Methodological, NOT metaphysical: the external world exists, but computational mechanisms only read local syntax.',
  },
  {
    term: 'Disjunction Problem',
    tradition: 'Fodor / Dretske',
    meaning:
      'The fatal dilemma for bare causal-covariational theories of meaning: if both `F` (cows) and `G` (horses on dark nights) cause token `R`, bare covariation makes `R` mean `F ∨ G`, erasing the possibility of error.',
    source: 'Fodor, Psychosemantics (1987), Ch. 4',
    contrastTerm: 'Normative / Teleological Semantics',
    teachingCue: 'How can `COW` falsely represent a horse instead of truly representing cow-or-dark-horse?',
  },
  {
    term: 'Asymmetric Causal Dependence',
    tradition: 'Jerry Fodor',
    meaning:
      'Fodor’s synchronic, ahistorical solution to the Disjunction Problem: `R` means `F` rather than `F ∨ G` iff the nomic link `G → R` counterfactually depends on `F → R`, whereas `F → R` would persist even if `G → R` were broken.',
    source: 'Fodor, Psychosemantics (1987); A Theory of Content (1990)',
    contrastTerm: 'Historical Teleosemantics (Millikan)',
    teachingCue: 'One-way counterfactual dependency without Darwin: break `Cow → COW` and `Horse → COW` dies too; not vice versa.',
  },
  {
    term: 'Swampman',
    tradition: 'Donald Davidson',
    meaning:
      'A hypothetical molecule-for-molecule duplicate of a human spontaneously assembled by a lightning strike in a swamp, lacking any evolutionary or personal learning history—deployed to test historical theories of content.',
    source: 'Davidson, "Knowing One’s Own Mind" (1987)',
    contrastTerm: 'Etiological / Historical Organism',
    teachingCue: 'Instant twin without history: Fodor grants Swampman beliefs; strict Millikanian teleosemantics denies them at `t₀`.',
  },
  {
    term: 'Varitel Semantics',
    tradition: 'Nicholas Shea',
    meaning:
      'A pluralistic naturalization of subpersonal representational content combining exploitable vehicle-world relations with varied stabilizing functions (evolutionary selection, reinforcement learning, and persistence).',
    source: 'Shea, Representation in Cognitive Science (2018)',
    contrastTerm: 'Purely Darwinian Biosemantics',
    teachingCue: '"Vari-tel" = *varied teleology*, extending teleosemantics from genes to RL agents and cortical maps.',
  },
  {
    term: 'Self-Blindness',
    tradition: 'Sydney Shoemaker',
    meaning:
      'The hypothetical condition of an otherwise fully rational, conceptually competent agent who lacks first-person access to her own beliefs and desires—proved impossible by Shoemaker to refute Inner Sense models.',
    source: 'Shoemaker, "Self-Knowledge and ‘Inner Sense’" (1994)',
    contrastTerm: 'Inner-Sense / Perceptual Introspection',
    teachingCue: 'Color-blindness is coherent; rational *self-blindness* is incoherent.',
  },
  {
    term: 'Transmission Failure',
    tradition: 'Crispin Wright / Martin Davies',
    meaning:
      'An epistemic breakdown in which a subject has warrant for `P` and `P → Q`, yet warrant fails to transfer to `Q` because `Q` is already an enabling presupposition of having warrant for `P` (resolving McKinsey’s Paradox).',
    source: 'Wright (2000); Davies (2000)',
    contrastTerm: 'Unrestricted Epistemic Closure',
    teachingCue: 'Validity holds, yet armchair justification cannot bootstrap itself across preconditions.',
  },
  {
    term: 'Practical Mode of Presentation',
    tradition: 'Stanley & Williamson',
    meaning:
      'A way of entertaining a proposition `w is a way for S to φ` tied directly to motor/dispositional action-guidance rather than theoretical description, invoked to reduce *know-how* to *know-that*.',
    source: 'Stanley & Williamson, "Knowing How" (2001)',
    contrastTerm: 'Rylean Non-Propositional Ability',
    teachingCue: 'Analogous to first-person *de se* modes ("I am in danger") that guide action immediately.',
  },
  {
    term: 'Phenomenal Concepts Strategy (PCS)',
    tradition: 'Loar / Papineau / Tye / Balog',
    meaning:
      'A Type-B physicalist defense explaining the Explanatory Gap via the unique, non-descriptive, recognitional/quotational character of first-person phenomenal concepts rather than non-physical properties.',
    source: 'Loar, "Phenomenal States" (1997); Papineau (2002)',
    contrastTerm: 'Ontological Property Dualism (Chalmers)',
    teachingCue: 'Conceptual dualism inside one physical world: two radically different ways of conceiving one brain state.',
  },
  {
    term: 'Interpretive Sensory-Access (ISA)',
    tradition: 'Peter Carruthers',
    meaning:
      'The cognitive thesis that propositional attitudes are never directly broadcast to awareness; instead, we self-attribute beliefs and intentions by applying third-person mindreading to internal sensory cues like inner speech.',
    source: 'Carruthers, The Opacity of Mind (2011)',
    contrastTerm: 'Agential / Direct First-Person Authority',
    teachingCue: 'Turns Ryle inward via global workspace: direct access to *sensory* imagery, inferential guessing about *attitudes*.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // =========================================================================
  // SUBFIELD 1: intentionality-propositional-attitudes (9 added -> 11 total)
  // =========================================================================
  {
    id: 'intensionality-vs-intentionality',
    name: 'Intensionality vs. Intentionality (Linguistic Opacity)',
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    plainEnglishIntro:
      'Start Here: Two words look almost identical except for one letter ("s" vs. "t"). *Intensionality* with an "s" is a rule about sentences—specifically, when swapping two names for the exact same person ("Superman" and "Clark Kent") turns a true sentence false. *Intentionality* with a "t" is the mind’s power to be *about* things.',
    definition:
      'Intensionality-with-an-s is a logical property of non-extensional linguistic contexts that violate substitutivity *salva veritate*, existential generalization, or truth-functionality; intentionality-with-a-t is the metaphysical directedness of mental states upon objects or states of affairs.',
    intuitiveAnalogy:
      'Intensionality is like a locked box around words inside a sentence ("Lois believes [Superman flies]") that blocks outside logic rules from swapping "Superman" for "Clark Kent"; intentionality is the spotlight shining out from Lois’s mind onto the sky.',
    mechanism:
      '1. **Extensional contexts** ("___ weighs 200 lbs") care only about the referent: if Clark = Superman, substituting one preserves truth.\n2. **Intensional contexts** ("Lois believes ___ flies" or "Necessarily ___ > 7") depend on *how* the referent is specified or across possible worlds.\n3. **Independence**: Modal operators ("Necessarily...") are intensional-with-an-s without being mental; conversely, *de re* perception ("Sam saw Clark Kent") can be transparent while remaining mentally intentional.',
    nuanceAndEdgeCases:
      'Chisholm (1957) hoped intensional logic would cleanly demarcate mental intentionality. It fails sufficiency (modal/causal statements are intensional without being mental) and strict necessity (transparent *de re* belief reports permit substitution).',
    argueAndTeachPlaybook:
      'Always use `"Necessarily, 9 > 7"` vs. `"Necessarily, the number of planets > 7"` as your knockout counterexample showing intensionality-with-an-s exists outside the mind.',
    researchFrontierGap:
      'Formal semanticists and LLM interpretability researchers (2023–2026) test whether transformer models track *intensional* opaque contexts ("Lois believes Superman can’t fly" vs. "Clark Kent can’t fly") as genuine belief-state representations or fall back on superficial entity-merging heuristics.',
    linkedConceptIds: ['brentano-intentional-inexistence', 'de-re-de-dicto-opacity', 'propositional-attitudes-rtm'],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-foundation-interpretability'],
    primarySource: 'W.V.O. Quine, Word and Object (1960), §30; Roderick Chisholm, Perceiving (1957)',
    recallAnchor: '"S" = Sentence logic (opacity, modality); "T" = Thought directedness (aboutness).',
  },
  {
    id: 'propositional-attitudes-rtm',
    name: 'Propositional Attitudes & Representational Theory of Mind',
    tier: 'Basic',
    subfield: 'intentionality-propositional-attitudes',
    plainEnglishIntro:
      'Start Here: You can *believe* that it will rain, *hope* that it will rain, or *fear* that it will rain. Same idea ("it will rain"), three different mental stances toward it. Jerry Fodor proposed that having a belief works like keeping a sentence written in an inner brain-language ("Mentalese") inside your "Belief Box."',
    definition:
      'A propositional attitude is a psychological state combining an attitudinal relation (believing, desiring, doubting) with a propositional content (`that P`). Under Fodor’s Representational Theory of Mind (RTM), attitudes are computational relations to syntactically structured internal representations (Mentalese tokens) whose semantics supply truth-conditions.',
    intuitiveAnalogy:
      'Think of computer memory slots labeled `BELIEF` and `GOAL`: placing the inner sentence-card `[WATER IS IN THE FRIDGE]` in `BELIEF` and `[DRINK WATER]` in `GOAL` causes your computational engine to walk to the kitchen.',
    mechanism:
      '1. **Functional Attitude Mode**: Different computational boxes define different causal roles (beliefs update on perception; desires drive planning).\n2. **Compositional Syntax (LOT)**: Mentalese tokens have constituent parts (`JOHN`, `LOVES`, `MARY`), explaining *productivity* and *systematicity* (anyone who can think *John loves Mary* can think *Mary loves John*).\n3. **Semantic Inheritance**: Propositional attitudes inherit their truth-conditions from the semantic content of the Mentalese tokens.',
    nuanceAndEdgeCases:
      'Not all mental states fit neat *that*-clauses: perceptual imagery, maps (Camp 2007), and objectual attitudes ("fearing spiders", Crane 2013) challenge pure sentence-like Mentalese. Connectionists and dynamicists also contest whether discrete syntactic symbols are required for cognition.',
    argueAndTeachPlaybook:
      'Pair RTM with Fodor’s **Systematicity** argument: ask critics how an unstructured associative lump explains why thinking `A > B` guarantees the capacity to think `B > A`.',
    researchFrontierGap:
      'Modern interpretability (2022–2026) investigates whether transformer residual streams encode compositional, systematic "concept slots" akin to vector-symbolic Mentalese or rely on brittle statistical superposition.',
    linkedConceptIds: ['brentano-intentional-inexistence', 'intentional-stance-patterns', 'de-re-de-dicto-opacity'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-foundation-interpretability'],
    primarySource: 'Jerry A. Fodor, The Language of Thought (1975); Psychosemantics (1987)',
    recallAnchor: 'Attitude = Functional Box + Mentalese Token; syntax drives causation, semantics supplies truth.',
  },
  {
    id: 'original-vs-derived-intentionality',
    name: 'Original (Intrinsic) vs. Derived Intentionality',
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    plainEnglishIntro:
      'Start Here: The street sign "STOP" is *about* stopping—but only because human drivers agree to read it that way. Without human minds, "STOP" is just red paint on aluminum. Your own hunger or fear of fire doesn’t need anyone else to interpret it: it has *original* aboutness on its own, whereas signs, maps, and books have *derived* aboutness borrowed from minds.',
    definition:
      'Original (intrinsic) intentionality is mental directedness possessed by a system independently of any outside observer or convention; derived intentionality belongs to artifacts, marks, and symbols whose aboutness is conferred by the interpretive practices or intentions of agents with original intentionality.',
    intuitiveAnalogy:
      'Like the Moon vs. the Sun: the Sun generates its own light (*original* intentionality), whereas the Moon merely reflects light borrowed from the Sun (*derived* intentionality).',
    mechanism:
      '1. **Observer-Independent Test (Searle)**: Remove all conscious users and conventions; ink marks lose their meaning immediately, whereas biological brains retain intrinsic conscious directedness.\n2. **As-If Intentionality**: Non-intentional metaphors ("the plant wants sunlight", "the river seeks the sea") have neither original nor derived aboutness.\n3. **Dennett’s Dissent**: Dennett rejects this sharp divide, arguing human intentionality is *itself* derived from blind Darwinian natural selection ("Mother Nature’s design").',
    nuanceAndEdgeCases:
      'Watch out for the Searle–Dennett stalemate: Searle treats intrinsic intentionality as a primitive biological fact of consciousness; Dennett treats *all* intentionality as grounded in teleological/predictive interpretation, dissolving any absolute boundary between thermostats, bees, and humans.',
    argueAndTeachPlaybook:
      'Use the Moon/Sun analogy, then immediately introduce Dennett’s counter-move ("Robots Made of Robots"): if our neurons are blind biological robots selected by evolution, isn’t our intentionality "derived" from natural selection too?',
    researchFrontierGap:
      'Central to 2023–2026 AI philosophy: when an LLM answers a legal question accurately, is its internal representation purely *derived* from human training corpora (Searle), or does RL/world-interaction create quasi-original biological-style teleosemantic grounding?',
    linkedConceptIds: [
      'brentano-intentional-inexistence',
      'intentional-stance-patterns',
      'llm-derived-vs-original-aboutness',
      'phenomenal-intentionality-theory',
    ],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-agency-agi-limits'],
    primarySource: 'John R. Searle, Intentionality (1983); Daniel Dennett, "Evolution, Error, and Intentionality" (1987)',
    recallAnchor: 'Sun (intrinsic brain/mind) vs. Moon (derived ink/books/code) vs. Mirror mirage (as-if metaphor).',
  },
  {
    id: 'direction-of-fit-background',
    name: 'Direction of Fit, Conditions of Satisfaction & Background',
    tier: 'Intermediate',
    subfield: 'intentionality-propositional-attitudes',
    plainEnglishIntro:
      'Start Here: If your shopping list says "buy apples" and you put oranges in your cart, you fix the *cart*, not the list. If a store detective’s inventory list says "oranges" when the cart has apples, the detective fixes the *list*. John Searle used this to separate beliefs (which fit the world) from desires/intentions (which try to make the world fit them), anchored by practical know-how he calls *the Background*.',
    definition:
      'Every intentional state has a psychological mode plus representational content determining *Conditions of Satisfaction* under a *Direction of Fit* (mind-to-world for belief/perception; world-to-mind for desire/intention; null for gratitude/regret), all enabled by a non-intentional *Background* of bodily capacities and pre-intentional skills.',
    intuitiveAnalogy:
      'Conditions of satisfaction are the blueprint; Direction of Fit decides whether you blame the architect’s drawing (belief) or rebuild the wall (intention); the Background is the builder’s physical muscle sense that keeps the blueprint from needing infinite instructions.',
    mechanism:
      '1. **Mind-to-World (Belief)**: Truth-evaluable; mental representation must conform to independent reality.\n2. **World-to-Mind (Desire/Intention)**: Fulfillment-evaluable; world must be altered to match content.\n3. **Causal Self-Referentiality**: Perception (`mind-to-world`) requires the perceived object to cause *this very experience*; Intention-in-action (`world-to-mind`) requires *this very intention* to cause the movement.\n4. **The Background**: Non-representational neurobiological habits fix how "cut the grass" differs from "cut the cake".',
    nuanceAndEdgeCases:
      'What about emotions like *being glad that the sun is shining*? Searle assigns it the **null direction of fit** because it presupposes its propositional content is already true rather than trying either to match or change reality. Meanwhile, Millikan introduces *Pushmi-Pullyu* representations (like bee dances or animal alarm calls) that combine *both* directions of fit at once!',
    argueAndTeachPlaybook:
      'Contrast Anscombe’s shopper/detective parable with Millikan’s *Pushmi-Pullyu* ("danger—run!") to show how primitive cognition fuses descriptive and directive fit.',
    researchFrontierGap:
      'Active inference and predictive-processing theorists (2020–2026) debate whether precision-weighted prediction errors dissolve Searle’s binary separation between mind-to-world belief and world-to-mind action (e.g., *besires* in moral psychology and active inference policies).',
    linkedConceptIds: [
      'original-vs-derived-intentionality',
      'propositional-attitudes-rtm',
      'connection-principle-tacit-content',
    ],
    linkedSuiteIds: ['cogsci-4e-predictive', 'ai-agency-agi-limits'],
    primarySource: 'G.E.M. Anscombe, Intention (1957); John Searle, Intentionality (1983), Ch. 1–5',
    recallAnchor: 'Detective fixes list (mind→world); Shopper fixes cart (world→mind); Background stops rule-regress.',
  },
  {
    id: 'de-re-de-dicto-opacity',
    name: 'De Re vs. De Dicto Opacity & Quantification In',
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    plainEnglishIntro:
      'Start Here: Suppose Ralph sees a shady guy in a brown hat and thinks, "He’s a spy!" Without knowing it, that guy is actually Ortcutt, the town mayor whom Ralph respects. Does Ralph believe Ortcutt is a spy? In one sense *no* (he’d deny the sentence "Ortcutt is a spy" — *de dicto*); in another sense *yes* (pointing at the real man Ortcutt, Ralph thinks *of him* that he’s a spy — *de re*).',
    definition:
      'The *de dicto* / *de re* distinction separates attitude attributions evaluated under the agent’s internal mode of presentation (*de dicto*, "of the saying", referentially opaque) from relational attributions linking the agent directly to an external object (*de re*, "of the thing", transparent to existential quantification and substitution).',
    intuitiveAnalogy:
      'Like viewing one person through two different Polaroid filters: *de dicto* describes the image on a specific filter ("man in the brown hat"), whereas *de re* points past the filter directly at the real person standing in front of both lenses.',
    mechanism:
      '1. **De Dicto (`B_Ralph(∃x(BrownHat(x) ∧ Spy(x)))`)**: Quantifier sits *inside* the belief operator; captures cognitive significance and explains behavior without allowing substitution of "Ortcutt".\n2. **De Re (`∃x(x = Ortcutt ∧ B_Ralph(Spy(x)))`)**: Quantifier sits *outside* the belief operator ("quantifying in"); permits substitution of coreferential names.\n3. **Quine’s Challenge**: If Ralph both believes *of Ortcutt* that he is a spy and that he isn’t, relational *de re* belief threatens trivial contradiction unless anchored to distinct causal/acquaintance relations (Kaplan’s "vivid names").',
    nuanceAndEdgeCases:
      'Quine initially doubted *quantifying in* makes coherent sense without essentialism; David Kaplan ("Quantifying In", 1969) rescued *de re* reports by requiring an epistemic *en rapport* / vivid causal-acquaintance link between thinker and object rather than mere descriptive satisfaction.',
    argueAndTeachPlaybook:
      'Write the two quantifier scopes side by side: `Believes(S, ∃x Fx)` (*de dicto*—S might just believe *someone* is a spy!) vs. `∃x Believes(S, Fx)` (*de re*—there is a specific real person S suspects!).',
    researchFrontierGap:
      'Contemporary semantics and LLM evaluation (2022–2026) probe whether language models preserve *de dicto* opacity in false-belief / Theory-of-Mind tasks ("Lois Lane" counterfactual probes) rather than leaking world knowledge ("Clark Kent = Superman") across scope boundaries.',
    linkedConceptIds: [
      'intensionality-vs-intentionality',
      'propositional-attitudes-rtm',
      'putnam-twin-earth-externalism',
    ],
    linkedSuiteIds: ['cogsci-architecture-concepts', 'ai-foundations-semantics'],
    primarySource: 'W.V.O. Quine, "Quantifiers and Propositional Attitudes" (1956); David Kaplan (1969)',
    recallAnchor: 'Scope tells the tale: `Believes(∃x)` = *de dicto* (opaque guise); `∃x Believes(...)` = *de re* (real target).',
  },
  {
    id: 'phenomenal-intentionality-theory',
    name: 'Phenomenal Intentionality Theory (PIT)',
    tier: 'Advanced',
    subfield: 'intentionality-propositional-attitudes',
    plainEnglishIntro:
      'Start Here: Most materialists try to explain consciousness by building it out of brain tracking ("representation first, feeling second"). Phenomenal Intentionality Theory flips the whole order: consciousness comes *first*. It’s because there is something *it is like* to see a red apple or grasp a thought that your mind genuinely points to anything at all.',
    definition:
      'Phenomenal Intentionality Theory (PIT) asserts that there exists a fundamental, intrinsic, narrow form of intentionality grounded solely in phenomenal consciousness, and that all other non-conscious or external-tracking forms of intentionality are either derived from or dependent upon it.',
    intuitiveAnalogy:
      'Even a Brain-in-a-Vat disconnected from real apples experiences a vivid *intentional presentation* of a red sphere in front of it—showing that consciousness supplies original aboutness from the inside out before external causal tracking even begins.',
    mechanism:
      '1. **Grounding Direction**: Phenomenal character `P` constitutively grounds narrow intentional content `I` (Horgan & Tienson 2002).\n2. **Brain-in-a-Vat Parity**: An envatted duplicate shares your exact phenomenal intentionality (narrow truth-conditions / satisfaction conditions) regardless of external causal history.\n3. **Versions**:\n   - *Moderate/Weak PIT* (Kriegel 2011): Unconscious states carry derived intentionality via dispositions/interpretivism tied to conscious states.\n   - *Strong PIT* (Mendelovici 2018): *Only* phenomenal states have genuine intentionality; tracking theories fail to explain aspectual shape ("matching" vs. "aspectualism").',
    nuanceAndEdgeCases:
      'Two acute pressures on PIT: (1) **Unconscious Cognition**: How do sleeping beliefs, subliminal priming, and subpersonal visual edge-detection represent if they lack phenomenology? (2) **Wide Reference**: Even if PIT gives narrow *phenomenal* satisfaction conditions ("watery stuff"), Putnam’s Twin Earth suggests *natural-kind reference* (H₂O vs. XYZ) still outstrips internal phenomenology.',
    argueAndTeachPlaybook:
      'Contrast the **Tracking Orthodoxy** (Dretske/Fodor/Millikan: physical world → representation → consciousness) with **PIT’s Reversal** (phenomenal consciousness → original intentionality → derived/wide content).',
    researchFrontierGap:
      '2020–2026 debates pit Mendelovici’s *Aspectualism* and Pitt/Kriegel’s neo-Brentanian PIT against Shea’s non-phenomenal *Varitel Semantics* and Butlin–Long–Bengio’s functional consciousness indicators—raising high stakes for whether unconscious AI can ever possess genuine aboutness.',
    linkedConceptIds: [
      'brentano-intentional-inexistence',
      'cognitive-phenomenology-unconscious',
      'connection-principle-tacit-content',
      'llm-derived-vs-original-aboutness',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'ai-ethics-responsibility-welfare'],
    primarySource: 'Horgan & Tienson (2002); Uriah Kriegel (2011); Angela Mendelovici (2018)',
    recallAnchor: 'Consciousness first, tracking second: envatted twins share original phenomenal aboutness.',
  },
  {
    id: 'cognitive-phenomenology-unconscious',
    name: 'Cognitive Phenomenology & The Unconscious Content Problem',
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    plainEnglishIntro:
      'Start Here: Close your eyes and suddenly understand a tricky math proof—even if you hear no inner voice and picture no diagram, does that "aha!" moment *feel* different from staring blankly? Cognitive Phenomenology says YES: thinking itself has a conscious feel. And if consciousness is what makes thoughts *about* things, what happens to all your beliefs when you fall dreamlessly asleep?',
    definition:
      'Cognitive Phenomenology is the thesis that occurrent conscious thoughts possess proprietary, non-sensory phenomenal character that individuates their intentional contents; the Unconscious Content Problem is the challenge facing Strong PIT of explaining how standing, non-occurrent, or subpersonal states retain representational content without active consciousness.',
    intuitiveAnalogy:
      'Compare listening to a rapid French sentence before and after learning French (Galen Strawson’s example): the raw auditory soundwaves stay identical, yet the conscious *understanding* adds a palpable phenomenal shift.',
    mechanism:
      '1. **Epistemic Argument (Pitt 2004)**: We know immediately and non-inferentially what we are consciously thinking; only proprietary cognitive phenomenology can distinguish two thoughts when inner speech/imagery match.\n2. **Ambiguity Argument**: "Visiting relatives can be boring" shifts felt experience across meanings without changing acoustic imagery.\n3. **Unconscious Content Dilemma for Strong PIT**: If genuine content requires consciousness, sleeping beliefs are either (a) *dispositions* to have conscious thoughts (dispositionalism/derived), (b) non-intentional neurophysiology (Searle/Mendelovici), or (c) interpreted derivatively via Kriegel’s *neo-interpretivism*.',
    nuanceAndEdgeCases:
      'Conservatives (Prinz, Tye, Carruthers) reply that Strawson’s French shift is merely *associated* sensory/emotional imagery, phonological stress, and perceptual parsing—not irreducible non-sensory cognitive qualia.',
    argueAndTeachPlaybook:
      'Run the 2-step seminar test: (1) Give Pitt/Strawson’s French-learning or ambiguous-sentence pump; (2) immediately challenge the student with the "dreamless sleep" objection: does a sleeping PhD forget all physics until waking up?',
    researchFrontierGap:
      'Recent 2021–2025 consciousness studies examine whether *global workspace ignition* without sensory imagery correlates with proprietary cognitive phenomenology, and how "standing belief" vs. "occurrent judgment" maps onto synaptic weights vs. active transformer activations.',
    linkedConceptIds: [
      'phenomenal-intentionality-theory',
      'connection-principle-tacit-content',
      'first-person-authority-asymmetry',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'cogsci-architecture-concepts'],
    primarySource: 'Galen Strawson, Mental Reality (1994); David Pitt (2004); Angela Mendelovici (2018)',
    recallAnchor: 'French-understanding shift = cognitive phenomenology; dreamless sleep = Strong PIT’s Achilles heel.',
  },
  {
    id: 'connection-principle-tacit-content',
    name: 'Searle’s Connection Principle & Deep Unconscious Rules',
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    plainEnglishIntro:
      'Start Here: Cognitive scientists love talking about "deep unconscious" grammar rules or neural algorithms that you could *never* become conscious of, no matter how hard you tried. John Searle argues that’s a contradiction in terms: a purely mechanical rule locked away from consciousness forever has no perspective or "aspectual shape"—it’s just electrical wiring, not a real thought.',
    definition:
      'Searle’s Connection Principle holds that every genuinely intentional unconscious mental state must be *in principle* bringable to consciousness (barring repression, brain damage, or fatigue), because aspectual shape—representing an object *under one guise rather than another*—cannot be constituted purely by third-person neurophysiological hardware.',
    intuitiveAnalogy:
      'Think of a printed book sitting in a pitch-black locked vault forever: while unread, the ink has meaning only because it *can* be read by a conscious mind; if *nothing* could ever read it in principle, it’s just dried dye on pulp.',
    mechanism:
      '1. **Aspectual Shape Premise**: Intentional states always represent things under an aspect (e.g., *water* vs. *H₂O*, *Morning Star* vs. *Evening Star*).\n2. **Hardware Indeterminacy**: Purely unconscious neurobiological firing rates cannot distinguish *water* from *H₂O* intrinsically.\n3. **Dispositional Rescue**: An unconscious belief counts as genuinely intentional *only* as a brain disposition capable of producing a conscious state with that aspectual shape—ruling out Chomsky/Marr’s *in-principle inaccessible* subpersonal intentionality.',
    nuanceAndEdgeCases:
      'Cognitive scientists (Fodor, Block, Burge) forcefully reject the Connection Principle: why couldn’t subpersonal neural architecture distinguish *water* vs. *H₂O* via *functional/inferential role* or *external evolutionary selection* (e.g., Marr’s 2.5D sketch) without ever needing to enter consciousness?',
    argueAndTeachPlaybook:
      'Point out the precise logical target: Searle does NOT deny unconscious beliefs (like your repressed memories or knowledge while asleep); he denies **deeply/in-principle inaccessible** intentional rules in computational cognitive science.',
    researchFrontierGap:
      'Directly mirrors 2023–2026 mechanistic interpretability debates: when an LLM or subpersonal brain module exhibits structured internal features (e.g., Othello world-models or sparse autoencoder concepts) without phenomenal consciousness, are those genuine subpersonal representations or mere non-intentional hardware dynamics?',
    linkedConceptIds: [
      'original-vs-derived-intentionality',
      'phenomenal-intentionality-theory',
      'cognitive-phenomenology-unconscious',
    ],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-foundation-interpretability'],
    primarySource: 'John R. Searle, The Rediscovery of the Mind (1992), Ch. 7',
    recallAnchor: 'No aspectual shape in pure hardware → unconscious intentionality requires *in-principle* access to consciousness.',
  },
  {
    id: 'llm-derived-vs-original-aboutness',
    name: 'LLM Intentionality: Derived Artifacts vs. Grounded World Models',
    tier: 'Expert',
    subfield: 'intentionality-propositional-attitudes',
    plainEnglishIntro:
      'Start Here: When ChatGPT or Claude writes "Paris is the capital of France," is that sentence *about* Paris in the same way a printed encyclopedia is (just marks meaningful to us), or does the model build an inner map of Paris that tracks real-world truth? This is the hottest collision between Brentano, Searle, Dennett, and Millikan today.',
    definition:
      'The LLM Intentionality debate asks whether representations inside autoregressive and RL-tuned foundation models possess purely *derived/parasitic* intentionality inherited from human training text, Dennettian *real-pattern* intentionality, or emerging *world-grounded* representation via mechanistic circuits and interactive feedback.',
    intuitiveAnalogy:
      'Imagine a master mimic who memorizes millions of French restaurant reviews without ever tasting food vs. an agent who develops internal state-maps that systematically track real kitchen inventory and causal interventions.',
    mechanism:
      '1. **Skeptical / Searlean-Bender–Koller Pole**: Pure next-token form optimization cannot bootstrap original aboutness; LLM outputs are *derived* reflections of human communicative intent ("stochastic parrots" / Chinese Room).\n2. **Dennettian / Interpretivist Pole (Shanahan 2024)**: From the Intentional Stance, frontier LLMs exhibit compressible, counterfactual-tracking patterns ("role-play" of intentional agents).\n3. **Naturalist / Mechanistic Pole (Millière & Buckner 2024; Coelho Mollo & Millière 2023)**: Linear world-models (Othello-GPT, spatial/temporal probes) plus RLHF/tool grounding may instantiate minimal *varitel* representational functions.',
    nuanceAndEdgeCases:
      'Avoid binary hype: an LLM might possess *relational/structural representation* (mapping relations between concepts internally) *without* possessing Searlean *phenomenal intentionality* or full *world-grounded referential anchoring* to H₂O vs. XYZ.',
    argueAndTeachPlaybook:
      'Split the debate cleanly into three tests: (1) *Phenomenal test* (PIT/Searle → No), (2) *Predictive-pattern test* (Dennett → Yes/graded), (3) *Causal-teleosemantic grounding test* (Millikan/Shea → Partially via human/RLHF feedback, contested for pure pretraining).',
    researchFrontierGap:
      '2024–2026 papers (Goldstein & Levinstein; Chalmers; Butlin, Long, Bengio et al.; Millière & Buckner) actively test whether causal interventions (activation patching) on LLM world-model circuits satisfy Fodorian/Shea criteria for internal representation.',
    linkedConceptIds: [
      'intentional-stance-patterns',
      'original-vs-derived-intentionality',
      'phenomenal-intentionality-theory',
      'varitel-deep-learning-grounding',
    ],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-foundation-interpretability', 'ai-agency-agi-limits'],
    primarySource: 'Coelho Mollo & Millière (2023); Millière & Buckner (2024); Shanahan (2024)',
    recallAnchor: 'Three verdicts on LLMs: Derived echo (Searle), Real pattern (Dennett), Partial varitel grounding (Millière/Shea).',
  },

  // =========================================================================
  // SUBFIELD 2: semantic-externalism-naturalism (9 added -> 11 total)
  // =========================================================================
  {
    id: 'division-of-linguistic-labor',
    name: 'Putnam’s Division of Linguistic Labor',
    tier: 'Basic',
    subfield: 'semantic-externalism-naturalism',
    plainEnglishIntro:
      'Start Here: Could you tell an elm tree from a beech tree in a park, or real 24k gold from convincing fool’s gold in a lab? Probably not—yet you still successfully mean *elm* when you say "elm" and *gold* when you say "gold." How? Hilary Putnam says society shares the workload: botanists and chemists hold the diagnostic keys on behalf of everyone else.',
    definition:
      'The Division of Linguistic Labor is Putnam’s sociolinguistic principle that reference for natural-kind terms is secured collectively across a linguistic community: ordinary speakers can defer to subsets of experts whose specialized recognition criteria fix the extension of the shared term.',
    intuitiveAnalogy:
      'Just as we divide economic labor (not everyone needs to know how to smelt steel to drive a car), we divide semantic labor: not everyone needs a mass spectrometer to refer cleanly to *gold*.',
    mechanism:
      '1. **Individual Stereotype**: Ordinary speakers grasp only rough stereotypes ("yellow precious metal", "deciduous tree").\n2. **Expert Criteria**: Metallurgists and botanists possess operational tests distinguishing gold (atomic number 79) from pyrite, or elms from beeches.\n3. **Deferential Anchoring**: Because the community operates as a cooperative network, the individual speaker’s word inherits the expert-anchored extension.',
    nuanceAndEdgeCases:
      'Contrast Putnam’s *Division of Linguistic Labor* with Burge’s *Social Externalism*: Putnam originally used the division of labor primarily for *natural kinds* whose essences experts discover empirically; Burge extended social deference even to *conventional/medical concepts* like "arthritis" or "sofa" where there is no hidden chemical microstructure.',
    argueAndTeachPlaybook:
      'Use Putnam’s own confession: "I personally cannot tell an elm from a beech, yet my concept *elm* and my concept *beech* have completely disjoint extensions!"',
    researchFrontierGap:
      '2023–2026 philosophy of AI applies the Division of Linguistic Labor to *human–AI epistemic ecosystems*: when LLMs generate "water" or "arthritis" tokens trained on human texts, do they participate parasitically in human linguistic deference without autonomous grounding?',
    linkedConceptIds: ['putnam-twin-earth-externalism', 'burge-social-externalism', 'narrow-vs-wide-content'],
    linkedSuiteIds: ['ai-foundations-semantics', 'cogsci-architecture-concepts'],
    primarySource: 'Hilary Putnam, "The Meaning of ‘Meaning’" (1975), pp. 227–229',
    recallAnchor: 'I don’t know elms from beeches, yet botanists keep my words anchored.',
  },
  {
    id: 'burge-social-externalism',
    name: 'Burge’s Social (Arthritis) Externalism & Anti-Individualism',
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    plainEnglishIntro:
      'Start Here: Imagine a patient complains to his doctor, "I have arthritis in my thigh!" The doctor replies, "Impossible—arthritis only happens in joints." Now imagine a parallel universe where the patient’s brain and history are identical, EXCEPT doctors there use the word "arthritis" to include thigh inflammation too. Tyler Burge argued that in the second universe, the patient has a *different* thought—meaning even your concepts depend on your neighbors.',
    definition:
      'Burge’s Social Externalism (Anti-Individualism) demonstrates that the content of a thinker’s beliefs—even non-natural-kind beliefs grasped with incomplete understanding—does not supervene on internal physical or phenomenological states alone, because linguistic and expert norms of the thinker’s social community constitutively co-individuate the concept.',
    intuitiveAnalogy:
      'Like a check you write in a country whose currency unit has changed: the ink marks and your inner intention look identical, yet what value the check commits you to depends on the surrounding banking conventions.',
    mechanism:
      '1. **Actual World**: Patient has incomplete grasp ("arthritis is painful, maybe in my thigh"); doctors define *arthritis* as joint-only → Patient holds the *false* belief that he has *arthritis* in his thigh.\n2. **Counterfactual World**: Patient’s internal physical/phenomenal history is held fixed, but experts define "arthritis" as joint-or-thigh rheumatoid disease → Patient holds a *true* belief involving the distinct concept *tharthritis*.\n3. **Difference in Truth-Condition → Difference in Content**: Holding internal states constant while changing community norms alters mental content.',
    nuanceAndEdgeCases:
      'Crucial reply to individualists ("Doesn’t the counterfactual patient merely misuse the word?"): Burge insists that normal speakers who *defer* to communal usage genuinely acquire the communal concept *despite* partial misunderstanding—just as someone who thinks contracts must be notarized still holds beliefs about *contracts*, not a private idiolect.',
    argueAndTeachPlaybook:
      'Keep Putnam (1975) and Burge (1979) strictly distinct: Putnam swaps *physical chemistry* (H₂O vs. XYZ); Burge swaps *social/expert linguistic norms* (joint-only vs. joint+thigh) while keeping physical matter identical!',
    researchFrontierGap:
      'In *Origins of Objectivity* (2010) and subsequent 2020–2025 debates, Burge extends anti-individualism from social language down to *pre-linguistic animal perception*, grounding perceptual representation in objective constancies calibrated to distal environments.',
    linkedConceptIds: [
      'putnam-twin-earth-externalism',
      'division-of-linguistic-labor',
      'narrow-vs-wide-content',
      'mckinsey-paradox-compatibilism',
    ],
    linkedSuiteIds: ['mind-metaphysics-dualism', 'cogsci-architecture-concepts'],
    primarySource: 'Tyler Burge, "Individualism and the Mental" (1979); Origins of Objectivity (2010)',
    recallAnchor: 'Same brain, same pain, different medical dictionary → *arthritis* (false) vs. *tharthritis* (true).',
  },
  {
    id: 'narrow-vs-wide-content',
    name: 'Narrow vs. Wide Content & Two-Dimensional Semantics',
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    plainEnglishIntro:
      'Start Here: Oscar on Earth and Twin Oscar on Twin Earth behave identically—both reach for a clear glass when thirsty—even though one gets H₂O and the other gets XYZ. Psychologists ask: isn’t there *something* shared inside both twins’ heads that explains why they both reach for the glass? That shared "in-the-head" ingredient is called *narrow content*, contrasted with world-involving *wide content*.',
    definition:
      'Wide (broad) content individuates mental states by their external truth-conditions and referents (H₂O vs. XYZ); narrow content is an internalist component supervening solely on intrinsic properties inside the agent—formulated either as Fodor’s context-to-wide-content function or Chalmers’ Two-Dimensional *primary intension*.',
    intuitiveAnalogy:
      'Compare the indexical sentence `"I am hungry"`: spoken by Alice and by Bob, the two tokens share the exact same *character/narrow rule* ("the speaker is hungry"), yet express completely different *wide propositions* (Alice is hungry vs. Bob is hungry).',
    mechanism:
      '1. **Wide Content**: `Water is wet` (Earth) ≠ `Twater is wet` (Twin Earth) because truth-conditions diverge.\n2. **Fodor’s Mapping Function (1987)**: Narrow content is a Kaplanian function mapping Earth → H₂O-proposition and Twin Earth → XYZ-proposition.\n3. **Chalmers’ 2D Semantics (2002)**: Separates *Primary (Epistemic) Intension* (evaluating worlds *as actual*: "the watery stuff of my acquaintance", shared by twins) from *Secondary (Subjunctive) Intension* (fixing actual essence H₂O across counterfactual worlds, diverging between twins).',
    nuanceAndEdgeCases:
      'Skeptics (Burge, Stalnaker, and later Fodor himself in *The Elm and the Expert*, 1994!) argue that narrow content either isn’t genuine *content* (because a function from contexts to propositions lacks a truth-value!) or fails to match ordinary psychological generalizations—leading Segal (2000) to revive "motley/descriptive" narrow contents while many externalists reject narrow content altogether.',
    argueAndTeachPlaybook:
      'Explain the fatal dilemma of narrow content in 30 seconds: If narrow content is a *truth-condition*, Twin Earth refutes it; if it’s an *un-evaluated function*, it isn’t true or false so it doesn’t behave like a belief!',
    researchFrontierGap:
      'Contemporary 2020–2025 semanticists test 2D epistemic intensions in AI interpretability and mental-state attribution: can internal neural activations encode narrow "functional/inferential role" independently of environmental grounding?',
    linkedConceptIds: [
      'putnam-twin-earth-externalism',
      'burge-social-externalism',
      'mental-causation-of-wide-content',
    ],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'mind-metaphysics-dualism'],
    primarySource: 'Jerry Fodor, Psychosemantics (1987); David Chalmers, "The Components of Content" (2002)',
    recallAnchor: 'Wide = H₂O vs. XYZ truth-conditions; Narrow = Kaplanian context-function / 2D primary intension.',
  },
  {
    id: 'dretske-informational-semantics',
    name: 'Dretske’s Informational Indicator Semantics',
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    plainEnglishIntro:
      'Start Here: How do you get *meaning* out of dumb physics without magic? Fred Dretske started with tree rings and fuel gauges: a tree ring *carries information* about the tree’s age because physical laws force the two to covary reliably. Dretske tried to build mental representation by upgrading natural information with a biological learning job.',
    definition:
      'Dretske’s Informational Semantics grounds mental representation in *nomic indication* (`r` carries natural information that `s` is `F` iff `P(s is F | r) = 1` given channel conditions), upgraded into genuine representational *content* when a system recruits `r` via learning or evolution to function as an indicator of `F`—distinguishing structuring from triggering causes.',
    intuitiveAnalogy:
      'Think of a thermostat’s bimetallic strip: physics makes it bend when the room cools (natural indication); an engineer *wires* it to the furnace *because* it indicates coldness (structuring cause), giving it the representational job of tracking room temperature.',
    mechanism:
      '1. **Natural Indication**: `P(F | r) = 1` under stable channel conditions (smoke indicates fire).\n2. **The Error Problem**: Pure indication cannot be false (`P = 1` means if `r` fires without `F`, `r` didn’t indicate `F`!).\n3. **Teleological Upgrade (1988)**: During a *learning period* (or evolutionary selection), `r`’s co-variation with `F` recruits `r` to drive behavior `M` (*structuring cause*). Thereafter, `r` has the *function* of indicating `F`—so if an artifact later triggers `r` without `F`, `r` genuinely *misrepresents*.',
    nuanceAndEdgeCases:
      'Two standard critiques: (1) Is `P(F | r) = 1` impossibly strict for noisy biological brains? (Later informationalists relax `P = 1` to high mutual information / likelihood shifts). (2) What fixes *when* the learning period ends vs. continues throughout adult life (Fodor’s "moving target" objection)?',
    argueAndTeachPlaybook:
      'Drill the distinction between **Triggering Cause** (what fires the neuron right now) and **Structuring Cause** (the historical learning process that wired `R` to control `M` *because* `R` meant `F`). That’s Dretske’s master stroke for mental causation!',
    researchFrontierGap:
      'Recent neurophilosophy and information-theoretic interpretability (2020–2026) apply mutual-information and causal-interventional metrics to ask when high-information neural probes count as genuine *representations* used by downstream consumers versus mere correlational "spandrels".',
    linkedConceptIds: [
      'disjunction-problem-misrepresentation',
      'fodor-asymmetric-causal-dependence',
      'millikan-teleosemantics-proper-function',
      'mental-causation-of-wide-content',
    ],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'neuro-reduction-mechanisms'],
    primarySource: 'Fred Dretske, Knowledge and the Flow of Information (1981); Explaining Behavior (1988)',
    recallAnchor: 'Information (`P=1`) + Learning recruitment = Indicator Function; Structuring vs. Triggering causes.',
  },
  {
    id: 'disjunction-problem-misrepresentation',
    name: 'The Disjunction Problem & Normativity of Error',
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    plainEnglishIntro:
      'Start Here: Imagine you see a horse on a foggy night and think, "Cow!" Everyone agrees your thought is *wrong*. Now try to explain "meaning" purely with physical cause-and-effect: if both cows *and* foggy horses cause your `COW` brain-state, why doesn’t `COW` simply mean "cow-OR-foggy-horse"—making your thought *true* instead of an error?',
    definition:
      'The Disjunction Problem is the structural challenge confronting all causal-informational theories of representation: explaining how a symbol `R` caused by both target `F` (veridical) and lookalike `G` (misleading) means `F` alone—allowing `R` to *misrepresent* when caused by `G`—rather than truly meaning the disjunction `F ∨ G`.',
    intuitiveAnalogy:
      'If a smoke alarm goes off for both real fires and burnt toast, a purely statistical alien looking only at triggers would conclude the alarm means "fire OR burnt toast"—losing the very concept of a *false alarm*.',
    mechanism:
      '1. **Naive Causal Rule**: `R` means whatever nomically/reliably causes `R`.\n2. **Symmetric Collapse**: Both `Cows` and `Dark-Horses` (plus toy cows, holograms) fall in the causal sufficiency class `C` of `R`.\n3. **Loss of Falsity**: If `Meaning(R) = C`, then whenever `C` triggers `R`, `C` is present—so `R` is *infallibly true*!\n4. **Required Fix**: An asymmetry must privilege `F` over `G`—either via Dretske’s *learning history*, Fodor’s *asymmetric counterfactual dependence*, or Millikan’s *consumer proper function*.',
    nuanceAndEdgeCases:
      'Do not confuse the Disjunction Problem with *vagueness*! Vagueness blurs borderline cases of a single kind; the Disjunction Problem threatens to eliminate *clear-cut mistakes* (like mistaking a horse for a cow, or a BB pellet for a fly).',
    argueAndTeachPlaybook:
      'Present the Disjunction Problem as the **Litmus Test for Any Naturalized Semantics**: whenever someone proposes a new theory of neural or AI representation, immediately ask: "Now tell me how your system can get tricked by a lookalike without just redefining its concept disjunctively!"',
    researchFrontierGap:
      'In 2022–2026 AI alignment and mechanistic interpretability, the Disjunction Problem reappears as **Goal Misgeneralization / Feature Polysemanticity**: if a vision or RL circuit fires on both *coin* and *right-hand corner*, how do we distinguish *misrepresentation* from a genuinely disjunctive internal concept?',
    linkedConceptIds: [
      'dretske-informational-semantics',
      'fodor-asymmetric-causal-dependence',
      'millikan-teleosemantics-proper-function',
      'producer-vs-consumer-teleosemantics',
    ],
    linkedSuiteIds: ['ai-foundation-interpretability', 'ai-ethics-alignment-control'],
    primarySource: 'Jerry Fodor, Psychosemantics (1987), Ch. 4; Fred Dretske, "Misrepresentation" (1986)',
    recallAnchor: 'Pure causation makes every mistake a disjunctive truth (`COW ∨ DARK-HORSE`)—killing error.',
  },
  {
    id: 'fodor-asymmetric-causal-dependence',
    name: 'Fodor’s Asymmetric Causal Dependence Theory',
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    plainEnglishIntro:
      'Start Here: Jerry Fodor wanted to explain error *without* relying on Darwin or evolutionary history (so Swampman could still think!). His clever fix: why does `COW` mean cow and not foggy-horse? Because people only mistake foggy horses for cows *because* they already connect cows to `COW`. If cows ceased to trigger `COW`, foggy horses wouldn’t either—not the other way around!',
    definition:
      'Fodor’s Asymmetric Causal Dependence Theory naturalizes wide content synchronically: symbol `R` means `F` iff (1) `F`s cause `R`s via a nomic law, and (2) any non-`F` (e.g., `G`) that causes `R` does so in a way that *asymmetrically depends* on the `F → R` law (breaking `F → R` breaks `G → R`, whereas breaking `G → R` leaves `F → R` intact).',
    intuitiveAnalogy:
      'Counterfeit money only passes *because* genuine currency exists: abolish genuine US dollars and counterfeits become worthless; abolish counterfeiters and real dollars circulate just fine.',
    mechanism:
      '1. **Nomic Base**: There is a law `Cows → COW` (in nearest worlds where cows appear under perceptual conditions, `COW` tokens fire).\n2. **Parasitic Error Law**: `Dark-Horses → COW` holds *only because* `Cows → COW` holds.\n3. **Asymmetry Test**: In the closest possible world where cows *don’t* cause `COW`, dark-horses stop causing `COW`; in the closest world where dark-horses don’t cause `COW` (e.g., better lighting), cows *still* cause `COW`.',
    nuanceAndEdgeCases:
      'Three classic objections: (1) **Swampman vs. Co-extension**: What about *flies* vs. *ambient small black dots* in a frog’s world? Breaking `small black dots → BUG` *does* break `flies → BUG`! (2) **Past Dependence vs. Synchronic Dependence**: Why do current dark-horse tokens depend on cows unless via *past learning* (sneaking history back in)? (3) **Non-existent kinds**: There is no nomic law from *unicorns* to `UNICORN`!',
    argueAndTeachPlaybook:
      'Use the **Counterfeit Dollar Analogy** to make asymmetric dependence intuitive in 10 seconds, then press the **Frog/Black-Dot Co-extension** objection to expose its weakness.',
    researchFrontierGap:
      'Contemporary causal-interventionist models of neural representation (e.g., Harding 2023; Cao 2022) test counterfactual asymmetric dependencies in deep networks via activation patching and causal scrubbing—echoing Fodor’s counterfactual test inside artificial latent spaces.',
    linkedConceptIds: [
      'dretske-informational-semantics',
      'disjunction-problem-misrepresentation',
      'swampman-etiological-objection',
    ],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-foundation-interpretability'],
    primarySource: 'Jerry Fodor, Psychosemantics (1987), Ch. 4; A Theory of Content (1990), Ch. 4',
    recallAnchor: 'Counterfeits depend on real bills: break `F → R` and `G → R` collapses; break `G → R` and `F → R` survives.',
  },
  {
    id: 'producer-vs-consumer-teleosemantics',
    name: 'Producer vs. Consumer Teleosemantics (Millikan vs. Neander)',
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    plainEnglishIntro:
      'Start Here: Imagine a frog’s eye fires at a buzzing dot, and its tongue snaps out to eat it. Both Ruth Millikan and Karen Neander agree Darwinian evolution sets what the signal means—but they disagree on *which end* of the brain circuit holds the casting vote. Millikan votes for the **consumer** (stomach/tongue needing nutritious flies); Neander votes for the **producer** (eye tuned to small dark moving things).',
    definition:
      'Within teleosemantics, *consumer-based* accounts (Millikan) fix content by the distal Normal conditions required for the downstream consumer mechanism to fulfill its proper function (yielding *fly / frog-food*), whereas *producer/informational* accounts (Neander) fix content by the causal-informational property the sensory producer was selected to respond to (yielding *small dark moving thing*).',
    intuitiveAnalogy:
      'Think of a waiter shouting "Order up!" to a chef vs. a customer: does the bell mean what triggered the chef to hit it (a timer ding — producer), or what the waiter needs in order to feed the table (ready hot meal — consumer)?',
    mechanism:
      '1. **Millikan’s Consumer Priority**: Focuses on how *consumers* (bee flight muscles, frog tongue) rely on a correspondence between representation and world to reproduce. Even if the sensory detector only checks black dots, the *frog’s digestive consumer* evolved only because dots happened to be *nutritious flies*. Hence content = *fly / food* (allowing BB pellets—and even inedible dark beetles—to be errors!).\n2. **Neander’s Informational Teleosemantics (2017)**: Requires the producer to have the *function of carrying natural information* in response to an event (`Response Function`). Since a frog’s retina cannot visually separate flies from small black edible beetles, attributing the concept *fly* overreaches sensory mechanism; content = *small dark moving thing*.',
    nuanceAndEdgeCases:
      'Notice the trade-off: Millikan’s consumer view avoids turning frogs into "small dark moving thing" fetishists (who’d never make mistakes about BBs!), yet faces indeterminacy (*frog food* vs. *fly* vs. *nutritious protein*); Neander’s producer view gives crisp neuroscientific tractability, yet struggles to explain *distal* object constancy and *abstract* thoughts lacking dedicated sensory transducers.',
    argueAndTeachPlaybook:
      'Draw the 3-node loop: `[World] → [Producer/Sensor] → [Representation R] → [Consumer/Motor]`. Circle `[Consumer]` for Millikan (1989) and `[Producer]` for Neander (2017)!',
    researchFrontierGap:
      '2020–2026 cognitive-science debates (Shea 2018; Schulte 2021; Piccinini 2022) test hybrid producer–consumer models against neurobiological predictive-processing hierarchies where every cortical layer is simultaneously a producer for higher layers and a consumer for lower layers.',
    linkedConceptIds: [
      'millikan-teleosemantics-proper-function',
      'disjunction-problem-misrepresentation',
      'varitel-deep-learning-grounding',
    ],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'cogsci-4e-predictive'],
    primarySource: 'Ruth Millikan, "Biosemantics" (1989); Karen Neander, A Mark of the Mental (2017)',
    recallAnchor: 'Millikan = Consumer payoff (*fly/food*); Neander = Producer response function (*small dark mover*).',
  },
  {
    id: 'swampman-etiological-objection',
    name: 'Davidson’s Swampman Objection to Historical Content',
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    plainEnglishIntro:
      'Start Here: Donald Davidson walks into a swamp and is struck by lightning—and at that exact millisecond, by cosmic miracle, the lightning fuses swamp muck into an atom-for-atom duplicate of Davidson ("Swampman"). Swampman walks into town, greets Davidson’s friends, and orders coffee. Does Swampman *believe* he’s ordering coffee? Millikan’s Darwinian theory says NO at the first instant—because Swampman has no ancestors!',
    definition:
      'The Swampman Objection challenges purely historical/etiological theories of mental content (such as Millikan’s teleosemantics and Dretske’s learning-history account) by exhibiting a physically identical duplicate formed instantaneously without evolutionary or causal-historical pedigree—forcing historicalists either to deny Swampman has thoughts at `t₀` or to relax etiological necessity.',
    intuitiveAnalogy:
      'Like a random splash of paint on a wall that accidentally looks pixel-for-pixel like a street map of Tokyo: until someone uses or adapts it as a map, is it really *representing* Tokyo, or just a lucky coincidence?',
    mechanism:
      '1. **Setup**: Swampman is microphysically indistinguishable from Davidson at `t₀`.\n2. **Etiological Verdict**: Proper functions require a *reproductively established lineage* (ancestral selection or past learning). Swampman has zero lineage, hence zero proper functions, hence zero mental content at `t₀`.\n3. **Responses**:\n   - *Hard-line Bullet-Biting (Millikan 1996, Neander 1996)*: "Representation" is a historical-theoretical category like *sunburn* or *fossil*—a cosmic accident that looks like a footprint isn’t a footprint, and Swampman lacks beliefs until he accumulates learning history.\n   - *Ahistorical Rival (Fodor, PIT)*: Takes Swampman’s apparent rationality as a decisive *reductio* of historical teleosemantics.',
    nuanceAndEdgeCases:
      'Wait: does *Davidson himself* think Swampman has beliefs? Ironically, Davidson (1987) actually **agreed** with externalists that at `t₀` Swampman’s words wouldn’t yet refer to *Davidson’s friends* (lacking causal history with them!), using the case to explore first-person authority rather than simply defending internalism!',
    argueAndTeachPlaybook:
      'Use the **Sunburn / Photograph Analogy**: two identical skin red spots—one caused by UV rays (*sunburn*), one by cosmic accident—aren’t both sunburns. Millikan treats mental representation like *sunburn* (essentially historical).',
    researchFrontierGap:
      'In 2022–2026 AI debates, randomly initialized vs. distantly fine-tuned or procedurally synthesized neural networks prompt a "Digital Swampman" question: if an exact copy of GPT weights were assembled without training history, would its activations still represent anything?',
    linkedConceptIds: [
      'millikan-teleosemantics-proper-function',
      'fodor-asymmetric-causal-dependence',
      'burge-social-externalism',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'ai-foundations-semantics'],
    primarySource: 'Donald Davidson, "Knowing One’s Own Mind" (1987); Ruth Millikan, "On Swampkinds" (1996)',
    recallAnchor: 'Lightning-made twin lacks lineage → Millikan bites bullet ("not a real sunburn/belief at `t₀`").',
  },
  {
    id: 'varitel-deep-learning-grounding',
    name: 'Varitel Semantics & The Vector Grounding Problem',
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    plainEnglishIntro:
      'Start Here: Classic teleosemantics relied on millions of years of Darwinian evolution—so how could a computer model trained in a few weeks on GPUs ever count as having real biological-style meaning? Nicholas Shea created *Varitel Semantics* to broaden "history" to include learning and reward feedback, while AI philosophers ask whether pure text models stay ungrounded inside a linguistic bubble.',
    definition:
      'Shea’s *Varitel Semantics* grounds subpersonal representation in *exploitable relations* (causal correlation or structural isomorphism) stabilized by *varied teleological* processes (natural selection, reinforcement learning, or system persistence); the *Vector Grounding Problem* (Coelho Mollo & Millière 2023) examines whether neural-network vectors achieve world-groundedness via RLHF, multimodality, or embodied feedback.',
    intuitiveAnalogy:
      'A purely text-trained model is like a scholar locked in a library reading cross-referenced dictionaries forever (intralinguistic structure); adding RLHF, vision sensors, and tool-use ties dictionary entries to real-world feedback loops (varitel anchoring).',
    mechanism:
      '1. **Exploitable Relation**: Internal activation space `V` mirrors or correlates with world states `W` in a way usable by downstream policy heads.\n2. **Stabilizing Function (Varitel)**: Why does `V` persist? Because gradient descent / RL reward selected weights that exploited `V → W` to minimize loss or maximize task reward.\n3. **Vector Grounding Triage**: Coelho Mollo & Millière distinguish (a) *communicative grounding* (borrowed from human authors), (b) *sensorimotor grounding* (multimodal robots), and (c) *instructional/RLHF grounding* (selective pressure from human evaluators).',
    nuanceAndEdgeCases:
      'Pure next-token pretraining poses a subtle edge case: minimizing cross-entropy over *text* selects representations that track *text distributions*—which only indirectly reflect world facts via human authors. Critics (Bender & Koller 2020; Searle) argue indirect correlation via text isn’t genuine *distal* grounding, whereas defenders note world-models in Othello-GPT or spatial reasoning circuits emerge because modeling the underlying world compresses text most efficiently.',
    argueAndTeachPlaybook:
      'Link Harnad’s 1990 Symbol Grounding Problem → Millikan (1989) → Shea (2018) → Coelho Mollo & Millière (2023) as a single continuous line of research evolution!',
    researchFrontierGap:
      'Live 2024–2026 frontier: Can RL-trained reasoning models and embodied multimodal agents satisfy full *consumer-side* varitel criteria—and does mechanistic interpretability show those representations actually *drive* outputs rather than acting as epiphenomenal correlations?',
    linkedConceptIds: [
      'millikan-teleosemantics-proper-function',
      'producer-vs-consumer-teleosemantics',
      'llm-derived-vs-original-aboutness',
    ],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-foundation-interpretability', 'cogsci-4e-predictive'],
    primarySource: 'Nicholas Shea, Representation in Cognitive Science (2018); Coelho Mollo & Millière (2023)',
    recallAnchor: 'Varitel = Darwin + RL + persistence; Vector Grounding tests whether text weights touch the world.',
  },

  // =========================================================================
  // SUBFIELD 3: mental-causation-first-person (9 added -> 11 total)
  // =========================================================================
  {
    id: 'rylean-anti-cartesianism-behavior',
    name: 'Ryle’s Anti-Cartesianism & Parity Self-Observation',
    tier: 'Basic',
    subfield: 'mental-causation-first-person',
    plainEnglishIntro:
      'Start Here: Descartes thought your mind was a private theater lit up from the inside, where only you can peek directly at your thoughts. Gilbert Ryle mocked this as the "Ghost in the Machine." He argued you figure out your own personality, beliefs, and moods the exact same way you figure out a friend’s—by paying attention to what you say and do, just with way more practice watching yourself.',
    definition:
      'Ryle’s Anti-Cartesianism rejects private "privileged access" and inner-sense introspection, defending methodological *parity*: self-knowledge relies on the same inductive observation of overt conduct, speech, and multi-track behavioral dispositions used to know others’ minds.',
    intuitiveAnalogy:
      'You know you are short-tempered or believe the ice is thin the same way a baseball scout knows a batter chases curveballs—by watching a huge sample of your actual actions and muttered comments.',
    mechanism:
      '1. **Rejection of the Inner Eye**: Introspection cannot be non-physical observation of a "Cartesian theater" (would require a regress of observers).\n2. **Dispositional Analysis**: Mental terms ("believes", "vain", "intelligent") refer to multi-track behavioral tendencies, not hidden occult episodes.\n3. **Asymmetry Explained Pragmatically**: We simply have far more continuous access to our own silent soliloquy and bodily cues than strangers do—not a qualitatively different epistemic faculty.',
    nuanceAndEdgeCases:
      'Ryle’s parity account explains *character traits* ("Am I brave or passive-aggressive?") brilliantly, yet fails catastrophically for **occurrent beliefs, silent imaginings, and sensations**: you don’t watch your own behavior to discover you currently have a toothache or believe Paris is in France (the decisive target of Shoemaker 1994 and Moran 2001).',
    argueAndTeachPlaybook:
      'Acknowledge where Ryle *wins* (discovering hidden vanity or bias via behavior) before striking where he *fails* (immediate avowal of occurrent pain or judgment).',
    researchFrontierGap:
      'Ryle’s parity spirit survives today in empirical cognitive science via Carruthers’ *Interpretive Sensory-Access (ISA)* theory (2011) and Nisbett–Wilson confabulation research, updated from crude behaviorism to global-workspace mindreading.',
    linkedConceptIds: [
      'first-person-authority-asymmetry',
      'shoemaker-self-blindness-argument',
      'know-how-vs-know-that-intellectualism',
      'isa-confabulation-vs-agential-avowal',
    ],
    linkedSuiteIds: ['mind-metaphysics-dualism', 'neuro-self-psychiatry'],
    primarySource: 'Gilbert Ryle, The Concept of Mind (1949), Ch. 1 & 6',
    recallAnchor: 'No Ghost in the Machine: self-knowledge = superior sample size of your own behavior.',
  },
  {
    id: 'shoemaker-self-blindness-argument',
    name: 'Shoemaker’s Self-Blindness Argument Against Inner Sense',
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    plainEnglishIntro:
      'Start Here: Many philosophers think introspection works like an "inner eyeball" looking at your beliefs. Sydney Shoemaker asks: if it worked like eyesight, couldn’t a perfectly smart, logical person go *blind* in that inner eye—holding beliefs yet having no clue what they believe? Shoemaker proves that’s impossible: any fully rational person who understands beliefs automatically knows their own beliefs!',
    definition:
      'Shoemaker’s Self-Blindness Argument is a *reductio* of Inner Sense (perceptual) models of introspection: if self-knowledge depended on an independent inner-perception faculty, a conceptually competent, fully rational agent could become *self-blind*; yet any fully rational agent can deduce and avow their beliefs from world-directed reasoning and avoid Moore’s Paradox, proving self-knowledge is constitutively built into rationality.',
    intuitiveAnalogy:
      'A completely rational chess player can go color-blind (losing a sensory organ) and still play chess; she *cannot* lose awareness of which moves she’s committing to while still functioning as a rational player.',
    mechanism:
      '1. **Independence Criterion for Perception**: Every genuine sense organ (vision, hearing, proprioception) can fail selectively in an otherwise rational agent.\n2. **Test Case (George)**: Suppose George is completely rational, understands belief, yet loses his hypothetical "inner eye".\n3. **Collapse of Self-Blindness**: Whenever George believes `P`, rationality leads him to assert `P`, answer "Yes" to "Is P true?", and reject `"P, but I don’t believe P"` (Moore’s Paradox)—yielding exact behavioral and epistemic parity with normal self-knowledge!\n4. **Conclusion**: There is no separate "inner perceptual organ" doing the work.',
    nuanceAndEdgeCases:
      'Notice the strict scope: Shoemaker proves *fully rational* agents cannot be self-blind regarding *rational propositional attitudes* (beliefs/intentions). Empirical humans *aren’t* perfectly rational, which leaves room for localized self-ignorance (repression, implicit bias) without resurrecting an Inner Sense organ.',
    argueAndTeachPlaybook:
      'Always define George carefully: George is NOT mentally impaired—he has full mastery of the concept of belief and full deductive/practical rationality. That’s why his rational dispositions automatically substitute for any missing inner eye.',
    researchFrontierGap:
      'Contemporary metacognition researchers (2020–2025) debate whether clinical *anosognosia* or split-brain confabulation constitute partial empirical "self-blindness," or rather localized deficits in global availability that leave Shoemaker’s *ideal-rationality* constitutive thesis intact.',
    linkedConceptIds: [
      'first-person-authority-asymmetry',
      'moran-deliberative-transparency',
      'rylean-anti-cartesianism-behavior',
    ],
    linkedSuiteIds: ['neuro-consciousness-agency', 'cogsci-architecture-concepts'],
    primarySource: 'Sydney Shoemaker, "Self-Knowledge and ‘Inner Sense’" (1994)',
    recallAnchor: 'George can’t be rationally self-blind → introspection is constitutive of rationality, not an inner eyeball.',
  },
  {
    id: 'know-how-vs-know-that-intellectualism',
    name: 'Know-How vs. Know-That: Ryle vs. Stanley–Williamson Intellectualism',
    tier: 'Intermediate',
    subfield: 'mental-causation-first-person',
    plainEnglishIntro:
      'Start Here: You *know that* Paris is in France (a fact), and you *know how* to ride a bike (a skill). Gilbert Ryle insisted skills can never be reduced to reciting facts—otherwise you’d need a fact about how to apply the first fact, forever! Decades later, Jason Stanley and Timothy Williamson pushed back using linguistics: "knowing how to ride" just *is* knowing *that* a certain way is how to ride, grasped practically.',
    definition:
      'Anti-Intellectualism (Ryle 1949) holds that *knowing-how* is an irreducible multi-track disposition/ability distinct from propositional *knowing-that*; Intellectualism (Stanley & Williamson 2001) analyzes `S knows how to φ` as propositional knowledge `∃w (S knows that w is a way for S to φ)` grasped under a *practical mode of presentation*.',
    intuitiveAnalogy:
      'Ryle sees a violinist’s bowing skill like muscle poise that can’t be boiled down to sheet music; Stanley & Williamson say the violinist does know a true proposition ("*This* way is how to play vibrato"), just stored in an action-guiding "practical" format rather than a textbook.',
    mechanism:
      '1. **Ryle’s Regress**: If every intelligent act required consulting a proposition first, consulting that proposition would itself be an intelligent act requiring a meta-proposition, ad infinitum.\n2. **Stanley–Williamson Linguistics**: Embedded wh-complements ("knows *where* to go", "knows *who* won", "knows *how* to swim") uniformly denote propositional knowledge of answers.\n3. **Practical Mode of Presentation**: Knowing *that w is a way to swim* practically doesn’t require explicit prior contemplation, evading Ryle’s regress.',
    nuanceAndEdgeCases:
      'Three major countermoves: (1) **Injured Pianist (Noë 2005)**: A concert pianist who loses her hands loses *ability* yet retains *know-how* (so Ryle can’t simply equate know-how with current physical ability); (2) **Lucky/Watchful Observer (Cath 2011)**: Watching an expert and thinking "*That* way is how to triple-axel" gives propositional knowledge without skating know-how; (3) **Non-English languages** don’t always pair `know + how` syntactically like English (Rumfitt 2003).',
    argueAndTeachPlaybook:
      'Don’t let students reduce Ryle to "know-how = raw physical ability"! Highlight the injured pianist counterexample to show both simple ability-views and naive intellectualism face subtle countercases.',
    researchFrontierGap:
      '2021–2025 epistemology of skill (Pavese, Fridland, Krakauer) bridges philosophy of mind and motor neuroscience, modeling procedural motor policies and sensorimotor representations as hybrid *practical propositional* or *structured procedural* states.',
    linkedConceptIds: [
      'rylean-anti-cartesianism-behavior',
      'direction-of-fit-background',
      'first-person-authority-asymmetry',
    ],
    linkedSuiteIds: ['cogsci-4e-predictive', 'cogsci-architecture-concepts'],
    primarySource: 'Gilbert Ryle (1949), Ch. 2; Jason Stanley & Timothy Williamson, "Knowing How" (2001)',
    recallAnchor: 'Ryle: irreducible multi-track disposition (regress blocks rules). S&W: `knows that w is a way` under practical mode.',
  },
  {
    id: 'mckinsey-paradox-compatibilism',
    name: 'McKinsey’s Paradox & Compatibilist Resolutions',
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    plainEnglishIntro:
      'Start Here: Two widely loved philosophical ideas collide head-on: (1) You can know from your armchair just by thinking that you believe "water is wet" (Privileged Access); (2) Externalism says thinking about "water" is impossible unless water or water-users actually exist outside your mind. Put them together and—presto!—you could prove the external world exists without ever opening your eyes. Philosophers call this *McKinsey’s Paradox*.',
    definition:
      'McKinsey’s Paradox (1991) argues that Semantic Externalism is incompatible with *a priori* Privileged Access because their conjunction entails absurd *a priori* knowledge of contingent external reality; compatibilists resolve it via **Epistemic Transmission Failure** (Wright, Davies) or Burge’s **self-verifying *cogito* inheritance** (1988).',
    intuitiveAnalogy:
      'Like trying to verify your bank account has $1000 solely by admiring the check you just wrote: your check’s validity *already depends* on the bank having funds, so reading your own check can’t prove the bank isn’t empty!',
    mechanism:
      '1. **McKinsey’s Triad**:\n   - P1: I know *a priori* that I am thinking *water is wet* (Privileged Access).\n   - P2: I know *a priori* (by Twin Earth philosophy) that thinking *water*-thoughts entails external H₂O / linguistic community exists (Externalism).\n   - Conclusion: By closure, I know *a priori* that external H₂O / community exists (Reductio!).\n2. **Wright & Davies (Transmission Failure)**: Warrant for P1 presupposes external grounding (`Q`) already; thus P1 + P2 cannot *transmit* first-time *a priori* warrant to `Q`.\n3. **Burge (1988) & Brueckner**: Rejects that P2 is strictly *a priori* sufficient, or notes basic self-knowledge inherits content passively without proving external existence from scratch.',
    nuanceAndEdgeCases:
      'Be careful: Boghossian (1989) originally argued an *incompatibilist* line using *slow-switching* cases (if you are secretly teleported to Twin Earth without knowing, don’t you fail to know whether your current thought is *water* or *twater*?). Burge (1988) answered slow-switching via *cogito*-embedding: "I think that [water/twater is wet]" always matches the very content it embeds!',
    argueAndTeachPlaybook:
      'Compare McKinsey’s inference directly to G.E. Moore’s Proof of an External World ("Here is a hand → external world exists"): in both cases, **deductive validity holds**, yet **epistemic warrant fails to transmit**!',
    researchFrontierGap:
      '2020–2025 epistemology explores *transmission failure* in broader hinge-epistemology (Pritchard, Coliva) and tests whether externalist AI safety explanations inherit circular preconditions when models report on grounded concepts.',
    linkedConceptIds: [
      'putnam-twin-earth-externalism',
      'burge-social-externalism',
      'first-person-authority-asymmetry',
    ],
    linkedSuiteIds: ['mind-metaphysics-dualism', 'cogsci-architecture-concepts'],
    primarySource: 'Michael McKinsey (1991); Tyler Burge (1988); Crispin Wright (2000); Martin Davies (2000)',
    recallAnchor: 'Armchair self-knowledge + Armchair externalism ≠ Armchair proof of world → Transmission Failure blocks the leap.',
  },
  {
    id: 'williamson-anti-luminosity',
    name: 'Williamson’s Anti-Luminosity Theorem',
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    plainEnglishIntro:
      'Start Here: Descartes thought your own mind is completely "luminous"—if you’re in pain or feeling cold, you can’t possibly fail to know it. Timothy Williamson used a clever slow-motion thermometer thought experiment to shatter this idea: as you warm up by tiny imperceptible steps from freezing dawn to warm noon, your brain can’t track the exact millisecond "feeling cold" ends—so *no* non-trivial mental state is luminous!',
    definition:
      'Williamson’s Anti-Luminosity argument proves that no non-trivial mental condition `C` (neither pain, feeling cold, nor belief) satisfies `C → K(C)` ("whenever C obtains, one is in a position to know C obtains"), because genuine knowledge requires *safety/margin-of-error* across nearly indistinguishable adjacent moments along a continuous transition.',
    intuitiveAnalogy:
      'Suppose a security guard cannot visually tell two sticks 0.1 mm apart in length; he can never *safely know* a gradually shrinking stick is "still over 10 cm" right up to the final tenth of a millimeter without risking false positives one step later.',
    mechanism:
      '1. **Luminosity (`L`)**: `∀i (C(tᵢ) → K(C(tᵢ)))`.\n2. **Margin-of-Error / Safety (`M`)**: Because human discrimination cannot detect tiny 1-ms shifts in coldness, knowing `C` at `tᵢ` safely requires `C` still holds at adjacent `tᵢ₊₁`: `K(C(tᵢ)) → C(tᵢ₊₁)`.\n3. **Sorites Chain**: Starting from `C(t₀)` (dawn, definitely cold), `L` and `M` alternate down `t₀ → t₁ → ... → tₙ`, absurdly forcing `C(tₙ)` (noon, definitely hot).\n4. **Diagnosis**: Safety (`M`) is indispensable to knowledge, so Luminosity (`L`) must be false.',
    nuanceAndEdgeCases:
      'Never confuse *Anti-Luminosity* (`¬(C → K(C))`) with *Anti-Infallibility* (`¬(B(C) → C)`): Infallibility says "if you believe you’re in pain, you are in pain"; Luminosity says "if you are in pain, you know you are in pain." Williamson refutes Luminosity even if pains were infallible!',
    argueAndTeachPlaybook:
      'Write the two-line engine clearly: `C(tᵢ) → K(C(tᵢ))` (Luminosity) + `K(C(tᵢ)) → C(tᵢ₊₁)` (Safety). Let students watch the dominoes topple from `t₀` to `tₙ`!',
    researchFrontierGap:
      'Berker (2008) tries to rescue phenomenal luminosity by restricting Safety (`M`) away from *constitutive* acquaintance, while Srinivasan (2015) extends anti-luminosity to *epistemic norms themselves* ("Are we luminous?"—arguing internalists cannot even always know what rationality currently demands of them).',
    linkedConceptIds: [
      'first-person-authority-asymmetry',
      'moran-deliberative-transparency',
      'phenomenal-concepts-strategy',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-consciousness-agency'],
    primarySource: 'Timothy Williamson, Knowledge and Its Limits (2000), Ch. 4',
    recallAnchor: 'Luminosity (`Cᵢ → K(Cᵢ)`) + Safety (`K(Cᵢ) → Cᵢ₊₁`) = Freezing at noon → No mental state is luminous.',
  },
  {
    id: 'phenomenal-concepts-strategy',
    name: 'The Phenomenal Concepts Strategy (PCS)',
    tier: 'Advanced',
    subfield: 'mental-causation-first-person',
    plainEnglishIntro:
      'Start Here: Mary knows every textbook neuroscience fact about red, yet learns something startling the first time she sees a ripe tomato. Does that prove colors are non-physical ghosts? Physicalists who defend the *Phenomenal Concepts Strategy* say NO: Mary already knew the *thing* (C-fiber/V4 brain activity) under a scientific label—she just gained a brand-new *first-person experiential concept* pointing to that exact same physical brain state.',
    definition:
      'The Phenomenal Concepts Strategy (PCS) is the leading Type-B Physicalist response to the Knowledge and Conceivability Arguments, explaining the Explanatory Gap as an *epistemic/conceptual* mismatch between two radically isolated conceptual families—third-person physical-functional concepts and first-person *phenomenal concepts* (recognitional/quotational)—that co-refer to the very same physical brain states.',
    intuitiveAnalogy:
      'Like knowing everything about "H₂O" in chemistry class without recognizing it when tasting "water" for the first time, except even deeper: a phenomenal concept literally *uses* a sample of the brain state itself as its mental quotation mark (Papineau/Balog).',
    mechanism:
      '1. **Conceptual Independence**: Phenomenal concepts (`RED_phen`) contain *no* descriptive physical or functional information (`40Hz neural firing`), and physical concepts contain *no* phenomenal quality.\n2. **Direct/Quotational Reference**: Under Loar (1997), Papineau (2002), and Balog (2012), tokening a phenomenal concept directly deploys or quotes an instance of the brain state itself.\n3. **Explaining Gaps Without Dualism**: Because the two concepts have zero *a priori* semantic overlap, `P ∧ ¬Q` feels conceivable (zombies) and Mary gains new *conceptual knowledge*—even though ontologically `Phenomenal State = Physical Brain State`.',
    nuanceAndEdgeCases:
      'Compare Type-A Physicalism (Dennett: rejects the Explanatory Gap and denies Mary learns any new fact) vs. Type-B PCS (accepts a persistent cognitive/explanatory gap and new conceptual knowledge, yet insists it stays *inside* physical ontology).',
    argueAndTeachPlaybook:
      'Distinguish **Referent** (ontological: one physical brain process) from **Concept / Mode of Presentation** (epistemic: scientific vs. experiential quotational concept) to disarm Mary’s Room cleanly before introducing Chalmers’ Master Argument.',
    researchFrontierGap:
      'Recent 2020–2025 defenders (Balog, Diaz-Leon, Schroer) refine *constitutional/quotational* models of phenomenal concepts to evade Chalmers’ Master Argument by questioning whether physical–phenomenal conceivability (`P ∧ ¬C`) truly tracks metaphysical possibility.',
    linkedConceptIds: [
      'chalmers-master-argument-pcs',
      'phenomenal-intentionality-theory',
      'williamson-anti-luminosity',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'mind-metaphysics-dualism'],
    primarySource: 'Brian Loar, "Phenomenal States" (1997); David Papineau (2002); Katalin Balog (2012)',
    recallAnchor: 'Conceptual dualism, ontological monism: Mary learns a new *quotational concept* of an old *physical state*.',
  },
  {
    id: 'chalmers-master-argument-pcs',
    name: 'Chalmers’ Master Argument Against PCS',
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    plainEnglishIntro:
      'Start Here: The Phenomenal Concepts Strategy tries to blame the mystery of consciousness on our special "phenomenal concepts" rather than weird non-physical qualia. David Chalmers sets a trap: take your physicalist story `C` of how those special concepts work. Either a mindless zombie has `C` too (so `C` fails to explain why *conscious* people feel an explanatory gap!), or zombies *don’t* have `C` (proving `C` itself isn’t purely physical!).',
    definition:
      'Chalmers’ Master Argument (2007) confronts every physicalist account `C` of phenomenal concepts with a destructive dilemma: either `P ∧ ¬C` is *not* conceivable (meaning a zombie has `C`, so `C` cannot explain our genuine epistemic/explanatory gap), or `P ∧ ¬C` *is* conceivable (meaning `C` itself is not physically/functionally entailed, refuting physicalism).',
    intuitiveAnalogy:
      'You can’t explain away an unexplained magic trick by pulling a second rabbit out of your hat: if the second rabbit obeys physics, the original trick stays unexplained; if it defies physics, you’ve admitted magic!',
    mechanism:
      '1. Let `P` = complete microphysical truth; `Q` = phenomenal truth; `C` = physicalist’s psychological/conceptual thesis characterizing phenomenal concepts (e.g., direct recognitional/quotational concepts).\n2. **Horn 1 (`P ∧ ¬C` is conceivable)**: Then `C` faces the exact same physical–epistemic gap as `Q`, so physicalism fails to explain `C` itself.\n3. **Horn 2 (`P ∧ ¬C` is NOT conceivable)**: Then physical zombies instantiate `C`! Yet any cognitive gap explained solely by `C` would exist in zombies too—meaning `C` only explains a zombie-style *pseudo-gap*, NOT our real acquaintance-based epistemic gap (which depends on actual phenomenal experience!).',
    nuanceAndEdgeCases:
      'How do PCS defenders fight back (Balog 2012; Levine; Papineau)? On **Horn 2**, Balog argues a zombie *doesn’t* share our exact *quotational* phenomenal concepts because our concepts *physically include* the conscious brain state—wait: if `Phenomenal State = Brain State`, then the zombie *does* include the brain state, pushing Balog to argue that `P ∧ ¬Q` conceivability is an illusion generated *within* our own conceptual architecture without requiring `C` to fail physical entailment!',
    argueAndTeachPlaybook:
      'Draw the two horns explicitly with `P ∧ ¬C`: (1) Conceivable → `C` isn’t physicalistically explained; (2) Inconceivable → Zombies get `C` too, so `C` fails to explain *conscious* epistemology!',
    researchFrontierGap:
      '2020–2026 debates investigate whether **Illusionism** (Frankish, Kammerer) escapes Chalmers’ Master Argument by accepting Horn 2—biting the bullet that our "phenomenal gap" really *is* a zombie-accessible cognitive-architectural quirk!',
    linkedConceptIds: [
      'phenomenal-concepts-strategy',
      'phenomenal-intentionality-theory',
      'williamson-anti-luminosity',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'mind-metaphysics-dualism'],
    primarySource: 'David J. Chalmers, "Phenomenal Concepts and the Explanatory Gap" (2007)',
    recallAnchor: 'Check `P ∧ ¬C`: Conceivable = `C` unreduced; Inconceivable = zombies share `C`, gap unexplained.',
  },
  {
    id: 'isa-confabulation-vs-agential-avowal',
    name: 'Confabulation, ISA Theory & AI Metacognitive Self-Reports',
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    plainEnglishIntro:
      'Start Here: When psychologists ask shoppers why they picked the rightmost pair of identical nylon stockings, people invent slick stories ("it felt softer!"), completely unaware they just had a right-side bias. Peter Carruthers uses cases like this to argue we *always* guess our own beliefs by reading inner speech like a detective reading someone else—raising a sharp test for Moran’s agency model and for AI "introspection."',
    definition:
      'The Confabulation / ISA (Interpretive Sensory-Access) challenge holds that propositional attitudes are epistemically opaque and self-attributed via third-person mindreading over sensory cues (Carruthers 2011), contrasting with Moran’s agential-avowal model and fueling 2024–2026 debates over whether LLM "introspective" explanations reflect authentic self-access or post-hoc confabulation.',
    intuitiveAnalogy:
      'Like a press secretary who has zero access to the President’s secret war room, yet watches public video feeds of troop movements and smoothly improvises plausible "official reasons" on live TV.',
    mechanism:
      '1. **Empirical Evidence**: Nisbett & Wilson (1977) stocking-position bias, split-brain left-hemisphere "interpreter" (Gazzaniga), choice-blindness (Johansson).\n2. **Carruthers’ ISA**: Only sensory working memory is globally broadcast; we know our beliefs by applying Mindreading to inner speech, imagery, and behavior.\n3. **Agential Reply (Moran/Burge)**: Confabulation occurs primarily in *retrospective causal explanations* ("Why did I pick X?"), not *present-tense deliberative commitment* ("Do I judge P true?").\n4. **AI Parallel (Binder et al. 2024)**: LLMs often predict their own behavior better than humans yet generate unfaithful post-hoc chain-of-thought rationalizations.',
    nuanceAndEdgeCases:
      'Crucial distinction in cognitive science: **Chain-of-thought faithfulness** vs. **Behavioral self-prediction**. An AI (or human) might accurately *predict* what choice it will output on a prompt without its verbalized "introspective reason" reflecting the actual causal weights that drove the computation!',
    argueAndTeachPlaybook:
      'Keep **explanatory confabulation** ("Why did I choose A?" — notoriously unreliable!) separate from **deliberative avowal** ("Do I endorse P?" — Moran’s stronghold) when defending or attacking Carruthers.',
    researchFrontierGap:
      '2024–2026 interpretability studies (Binder et al., "Looking Inward"; Turpin et al. on unfaithful CoT) systematically compare LLM self-prediction against causal-ablation ground truth—testing whether models possess genuine privileged introspective circuits or purely ISA-like surface self-interpretation.',
    linkedConceptIds: [
      'first-person-authority-asymmetry',
      'moran-deliberative-transparency',
      'rylean-anti-cartesianism-behavior',
      'llm-derived-vs-original-aboutness',
    ],
    linkedSuiteIds: ['neuro-consciousness-agency', 'ai-foundation-interpretability', 'neuro-self-psychiatry'],
    primarySource: 'Peter Carruthers, The Opacity of Mind (2011); Nisbett & Wilson (1977); Binder et al. (2024)',
    recallAnchor: 'Press-secretary mindreading (ISA) vs. Judge’s commitment (Moran) → live test on LLM Chain-of-Thought.',
  },
  {
    id: 'mental-causation-of-wide-content',
    name: 'Mental Causation of Wide Content & Causal Relevance',
    tier: 'Expert',
    subfield: 'mental-causation-first-person',
    plainEnglishIntro:
      'Start Here: If Oscar on Earth (H₂O) and Twin Oscar on Twin Earth (XYZ) have identical atoms inside their brains, their arms reach for a water glass identically. So how can the *wide* external fact ("my thought is about H₂O, not XYZ") actually *cause* anything inside your body? Philosophers must rescue wide content from becoming causally useless baggage.',
    definition:
      'The Causal Efficacy Problem for Wide Content asks how externally individuated mental contents (which do not supervene on local neurobiology) can be causally relevant to bodily behavior without violating physical locality or being screened off by intrinsic brain physiology.',
    intuitiveAnalogy:
      'Two identically shaped keys turn the same physical ignition cylinder identically; yet one counts as "unlocking *Alice’s* car" while the other "unlocks *Bob’s* car"—and similarly, why a bird’s brain circuit causes migration depends on external evolutionary ecology.',
    mechanism:
      '1. **The Exclusion Worry**: Local muscle contractions depend purely on local neural spikes (`N`); since Oscar and Twin Oscar share `N`, wide content (`H₂O` vs. `XYZ`) seems causally redundant.\n2. **Dretske’s Structuring Cause Reply**: Wide history explains *why* neural state `N` is wired to motor output `M` (structuring cause), even if `N` is the local triggering cause.\n3. **Burge / Yablo’s Causal Explanation & Proportionality**: Behavior described intentionally ("reaching for *water*" vs. "reaching for *twater*") or counterfactually over wider environments requires wide content as the *proportional* cause.',
    nuanceAndEdgeCases:
      'Fodor (1987) originally invented *narrow content* precisely to solve this causal locality problem (so psychology would obey local supervenience), before changing his mind in *The Elm and the Expert* (1994) and arguing that *broad* psychological laws work directly via evolutionary/informational guarantees linking Earth thinkers to Earth kinds.',
    argueAndTeachPlaybook:
      'Connect this directly to Jaegwon Kim’s Exclusion Argument (Suite 01): Kim pits *mental* against *microphysical*; Externalism pits *wide/extrinsic* against *intrinsic/local* neural states!',
    researchFrontierGap:
      '2022–2026 causal-abstraction work (Woodward, Beckers, Geiger et al.) formalizes interventionist criteria for when high-level externalist/semantic variables count as genuine causal explanations of neural/AI trajectories without violating local physical realizability.',
    linkedConceptIds: [
      'narrow-vs-wide-content',
      'dretske-informational-semantics',
      'putnam-twin-earth-externalism',
    ],
    linkedSuiteIds: ['mind-metaphysics-dualism', 'neuro-reduction-mechanisms'],
    primarySource: 'Fred Dretske, Explaining Behavior (1988); Jerry Fodor (1987, 1994); Tyler Burge (1993)',
    recallAnchor: 'Twins share local *triggering* spikes (`N`); wide content governs *structuring* wiring and intentional *explananda*.',
  },
];
