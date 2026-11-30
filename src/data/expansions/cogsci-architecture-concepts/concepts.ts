import type { CoreConcept, LexiconEntry } from '../../../types/philosophy.ts';

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Isotropy',
    transliteration: 'Greek: isos (equal) + tropos (turn/direction)',
    tradition: 'Fodorian Philosophy of Cognitive Science',
    meaning:
      'The property of central belief-fixation systems whereby any fact anywhere in an agent’s entire web of belief is potentially relevant as confirmation or disconfirmation for any target hypothesis.',
    source: 'Jerry Fodor, The Modularity of Mind (1983), Part IV',
    contrastTerm: 'Informational Encapsulation',
    teachingCue: 'In science and common sense, an insight from botany or detective work can suddenly overturn a physics or alibi hypothesis—no walls keep relevance out.',
  },
  {
    term: 'Quineanism',
    tradition: 'Fodorian / Duhem–Quine Epistemology',
    meaning:
      'The holistic property of central confirmation whereby the degree of confirmation assigned to any single hypothesis depends on global properties of the entire belief system (such as overall simplicity, conservatism, and coherence).',
    source: 'W. V. O. Quine (1951); Jerry Fodor, The Modularity of Mind (1983)',
    contrastTerm: 'Local Computational Rules',
    teachingCue: 'Isotropy asks *where* evidence can come from (anywhere); Quineanism asks *what determines acceptance* (global fit of the whole web).',
  },
  {
    term: 'Frame Problem (Cognitive)',
    tradition: 'AI & Philosophy of Mind',
    meaning:
      'Originally the logical puzzle in GOFAI of representing what stays *unchanged* after an action without listing infinite non-effects; broadened by Fodor (1983, 2000) into the computational problem of determining which beliefs are *relevant* to update without scanning the entire belief store.',
    source: 'John McCarthy & Patrick Hayes (1969); Jerry Fodor (1983, 2000); Daniel Dennett (1984)',
    contrastTerm: 'Domain-Specific Heuristic Filtering',
    teachingCue: 'Think of Dennett’s robot trying to retrieve a battery from a room with a time bomb—computing irrelevant facts (whether pulling the wagon changes the wall color) freezes it.',
  },
  {
    term: 'Proper vs. Actual Domain',
    tradition: 'Evolutionary Psychology / Massive Modularity',
    meaning:
      'A module’s *proper domain* is the evolutionary set of inputs it was naturally selected to process (e.g., human faces); its *actual domain* is the broader set of environmental stimuli that currently trigger it (e.g., masks, cartoons, or smiley emojis).',
    source: 'Dan Sperber, "Modularity and Relevance" (1994)',
    contrastTerm: 'Strict Fodorian Domain Specificity',
    teachingCue: 'Why do faces appear in clouds or electrical outlets? Because the face-module’s *actual* domain over-fires beyond its evolutionary *proper* domain.',
  },
  {
    term: 'Quinian Bootstrapping',
    tradition: 'Developmental Cognitive Science',
    meaning:
      'A learning mechanism by which children acquire concepts with genuinely greater expressive power than their innate primitives by first memorizing an uninterpreted external symbol system (placeholders) and then linking it via analogy and induction to core-knowledge representations.',
    source: 'Susan Carey, The Origin of Concepts (2009)',
    contrastTerm: 'Fodorian Radical Concept Nativism',
    teachingCue: 'Like learning the count list "one, two, three, four..." as an empty song first, then suddenly grasping the "+1 successor rule" that unlocks all integers.',
  },
  {
    term: 'Proxytype',
    tradition: 'Concept Neo-Empiricism',
    meaning:
      'A context-specific perceptual representation (drawn from modality-specific sensory/motor stores) temporarily recruited into working memory to stand in for a category during thought.',
    source: 'Jesse Prinz, Furnishing the Mind (2002)',
    contrastTerm: 'Amodal Mentalese Atom',
    teachingCue: 'No single fixed image of DOG sits in your head; instead, thinking "dog" activates context-tuned perceptual cues (bark, fur, silhouette).',
  },
  {
    term: 'Violation-of-Expectation (VoE)',
    tradition: 'Developmental Psychology',
    meaning:
      'An experimental paradigm measuring infant looking time at physically impossible vs. possible events (e.g., a solid screen passing through a hidden block) to infer early core physical representations prior to manual search skills.',
    source: 'Renée Baillargeon, Elizabeth Spelke & Stanley Wasserman (1985)',
    contrastTerm: 'Piagetian Manual Search (A-not-B)',
    teachingCue: 'Infants stare longer when physics seems broken—revealing object permanence months before their motor planning lets them reach under a cloth.',
  },
  {
    term: 'Basic-Level Category',
    tradition: 'Prototype & Categorization Science',
    meaning:
      'The intermediate level in a taxonomic hierarchy (e.g., *chair* or *dog* between superordinate *furniture/animal* and subordinate *rocking chair/beagle*) that maximizes within-category similarity and between-category distinctiveness.',
    source: 'Eleanor Rosch et al., "Basic Objects in Natural Categories" (1976)',
    contrastTerm: 'Superordinate / Subordinate Level',
    teachingCue: 'Named earliest by children, recognized fastest in reaction-time tests, and having the richest shared silhouette.',
  },
  {
    term: 'Compositionality (of Concepts)',
    tradition: 'Philosophy of Language & Mind',
    meaning:
      'The principle that the semantic content and identity conditions of a complex concept (e.g., *brown cow* or *pet fish*) are determined systematically by the contents of its constituent concepts and their syntactic mode of combination.',
    source: 'Jerry Fodor & Ernest Lepore (1996, 2002)',
    contrastTerm: 'Holistic Prototype Blending',
    teachingCue: 'If prototypes don’t compose cleanly (*pet fish* isn’t an average of *pet* and *fish*), prototypes cannot be the core building blocks of concepts.',
  },
  {
    term: 'Concept Eliminativism (Heterogeneity)',
    tradition: 'Experimental Philosophy of Cognitive Science',
    meaning:
      'The thesis that the theoretical term *concept* lumps together three functionally distinct, non-unifiable kinds of stored knowledge—prototypes, exemplars, and causal theories—and therefore fails as a scientific natural kind.',
    source: 'Edouard Machery, Doing Without Concepts (2009)',
    contrastTerm: 'Concept Pluralism / Hybrid Theory',
    teachingCue: 'Like "jade" splitting into jadeite and nephrite: Machery says split *concept* into distinct computational kinds rather than forcing one umbrella label.',
  },
  {
    term: 'Phenomenal Contrast Method',
    tradition: 'Philosophy of Perception',
    meaning:
      'An argumentative strategy pairing two experiences (e.g., looking at pine trees before vs. after becoming a forester) to argue that an experiential difference persists even when sensory shapes, colors, and attention are matched—supporting high-level perceptual content.',
    source: 'Susanna Siegel, The Contents of Visual Experience (2010)',
    contrastTerm: 'Thin (Low-Level) Content View',
    teachingCue: 'Compare two views of the exact same forest; if what it *feels like* to see it changes without gaze or color changing, high-level kind-properties entered perception.',
  },
  {
    term: 'Epistemic Downgrade (Hijacked Experience)',
    tradition: 'Epistemology of Perception',
    meaning:
      'The loss or reduction of a perceptual experience’s rational capacity to justify a belief when that experience was illicitly shaped (via cognitive penetration) by the very prior belief, fear, or desire it purports to confirm.',
    source: 'Susanna Siegel, The Rationality of Perception (2017)',
    contrastTerm: 'Bootstrapping / Circular Justification',
    teachingCue: 'If Jack’s fear that Jill is angry makes Jill’s neutral face *look* angry, seeing the "angry face" cannot cleanly justify Jack’s belief without vicious circularity.',
  },
  {
    term: 'El Greco Fallacy',
    tradition: 'Methodological Critique of Perception',
    meaning:
      'A diagnostic error in top-down perception experiments where a purported perceptual distortion (e.g., hills looking steeper under heavy load) should equally distort any *comparison tool* viewed in the same scene—causing the two distortions to cancel out if perception were truly altered.',
    source: 'Chaz Firestone (2013); Firestone & Scholl (2014, 2016)',
    contrastTerm: 'Genuine Optical/Perceptual Illusion',
    teachingCue: 'Named for the myth that El Greco painted stretched figures because of astigmatism—if his eyes stretched the world, they would have stretched his canvas too!',
  },
  {
    term: 'Satisficing',
    tradition: 'Bounded Rationality',
    meaning:
      'A decision procedure combining *satisfy* and *suffice*: searching alternatives sequentially only until finding an option that meets or exceeds a context-sensitive aspiration level, rather than exhaustively maximizing expected utility.',
    source: 'Herbert A. Simon, "A Behavioral Model of Rational Choice" (1955)',
    contrastTerm: 'Unbounded Expected-Utility Maximization',
    teachingCue: 'Don’t search the entire haystack for the sharpest needle; stop as soon as you find one sharp enough to sew.',
  },
  {
    term: 'Ecological Rationality',
    tradition: 'Adaptive Heuristics / ABC Group',
    meaning:
      'The match between a simple, fast-and-frugal heuristic and the statistical structure of a real-world environment—explaining why ignoring cues can outperform full optimization under uncertainty and small samples.',
    source: 'Gerd Gigerenzer & Peter Todd (1999); Gigerenzer & Gaissmaier (2011)',
    contrastTerm: 'Content-Blind Axiomatic Rationality',
    teachingCue: 'A hammer isn’t "rational" in the abstract; it is ecologically rational relative to nails—and heuristics work the same way relative to non-compensatory environments.',
  },
  {
    term: 'Generality Constraint',
    tradition: 'Analytic Philosophy of Mind / Language',
    meaning:
      'Gareth Evans’s requirement on conceptual thought: if a thinker possesses concept a and predicate-concept F, she must be able to entertain every well-formed recombination (Fa, Ga, Fb) for any other objects and properties in her conceptual repertoire.',
    source: 'Gareth Evans, The Varieties of Reference (1982)',
    contrastTerm: 'Non-Conceptual Informational Sensitivity',
    teachingCue: 'A conceptual thinker can’t grasp "dog barks" and "cat sleeps" while being structurally unable to entertain "cat barks" or "dog sleeps".',
  },
  {
    term: 'Scenario Content',
    tradition: 'Non-Conceptual Content Theory',
    meaning:
      'Christopher Peacocke’s spatial type of non-conceptual perceptual content: a positioned way of filling out space around an egocentric origin and set of directional axes (surfaces, colors, orientations) that fixes correctness conditions without requiring concept possession.',
    source: 'Christopher Peacocke, A Study of Concepts (1992)',
    contrastTerm: 'Conceptual Propositional Content',
    teachingCue: 'Think of a 3D radar/mesh centered on your body’s up/down/left/right axes—accurate or inaccurate relative to the world before you attach word-concepts.',
  },
  {
    term: 'Intentional Ascent',
    tradition: 'Animal Cognition & Non-Conceptual Thought',
    meaning:
      'José Luis Bermúdez’s term for thinking *about* thoughts as representational states (evaluating truth, inferential relations, or false beliefs)—which he argues requires public natural language, unlike first-order non-linguistic proto-reasoning.',
    source: 'José Luis Bermúdez, Thinking Without Words (2003)',
    contrastTerm: 'First-Order Proto-Logic',
    teachingCue: 'An animal can track "if predator is near, flee" without language, yet cannot evaluate "my belief that the predator is near might be false" without linguistic vehicles.',
  },
  {
    term: 'Morgan’s Canon',
    tradition: 'Comparative Psychology',
    meaning:
      'C. Lloyd Morgan’s methodological maxim (1894): never interpret an animal action as the outcome of a higher psychical faculty if it can be fairly interpreted as the outcome of one standing lower in the psychological scale.',
    source: 'C. Lloyd Morgan, An Introduction to Comparative Psychology (1894)',
    contrastTerm: 'Cladistic Parsimony / Anthropodenial',
    teachingCue: 'Often misread as "always deny animal minds"—actually balanced by evolutionary continuity when a shared ancestral mechanism is more parsimonious than inventing a brand-new lower trick.',
  },
  {
    term: 'Procedural Metacognition (Epistemic Feelings)',
    tradition: 'Philosophy of Metacognition & Comparative Cognition',
    meaning:
      'Joëlle Proust’s non-conceptual, control-loop form of metacognition in which an agent monitors its own epistemic feasibility (via felt uncertainty, fluency, or tip-of-the-tongue feelings) to regulate cognitive action without needing second-order mental-state concepts.',
    source: 'Joëlle Proust, The Philosophy of Metacognition (2013)',
    contrastTerm: 'Metarepresentational (Analytic) Metacognition',
    teachingCue: 'A macaque feeling "this visual discrimination feels shaky—opt out!" doesn’t need the propositional concept *belief* to do genuine epistemic self-regulation.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // =========================================================================
  // SUBFIELD 1: modularity-nativism (9 added + 3 base = 12)
  // =========================================================================
  {
    id: 'isotropy-quineanism-frame',
    name: 'Isotropy, Quineanism & Fodor’s First Law',
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    plainEnglishIntro:
      'Start Here: Why can computers ace chess and vision parsing yet stumble on ordinary common sense? Because vision is walled off (modular), whereas common sense has no walls: *anything* you know might suddenly matter.',
    definition:
      'Central cognitive processes (abductive belief fixation, analogical reasoning) are *isotropic* (any belief in the network can confirm or disconfirm any other) and *Quinean* (acceptance depends on global network properties like simplicity and coherence), leading to Fodor’s First Law: the more global a cognitive process is, the less computational cognitive science understands it.',
    intuitiveAnalogy:
      'A courtroom detective solving a murder vs. a tollbooth scanner: the scanner checks only license plates (encapsulated), while the detective can suddenly realize a botanical clue, a childhood memory, or a weather report falsifies an alibi (isotropic and Quinean).',
    mechanism:
      'Classical computational models (Turing / Mentalese syntax) operate via local syntactic rules sensitive only to formal properties of bounded symbol structures. When confirmation is isotropic and Quinean, assessing global relevance and simplicity requires sensitivity to the entire belief database, triggering computational explosion (the cognitive Frame Problem).',
    nuanceAndEdgeCases:
      'Fodor (1983, 2000) is NOT claiming central systems are non-physical or Cartesian miracles; he claims classical *syntactic* computation lacks an algorithm for global relevance without exhaustive search. Connectionists and Bayesian/predictive-coding theorists counter that graded constraint satisfaction or hierarchical approximation bypasses classical search explosion.',
    argueAndTeachPlaybook:
      'First define *isotropy* (cross-domain evidence flow) and *Quineanism* (whole-system simplicity/conservatism) separately—exams test the exact distinction. Then show why *Fodor’s First Law* is an architectural pessimism about modeling central rationality, not skepticism about perceptual modules.',
    researchFrontierGap:
      'Large Language Models with billion-parameter attention windows perform apparent cross-domain abduction without explicit symbolic search—forcing 2023–2026 cognitive science to ask whether dense transformer attention resolves Fodor’s Frame Problem via approximate statistical isotropy or merely mimics relevance via memorized training correlations.',
    linkedConceptIds: ['fodorian-modularity', 'informational-encapsulation', 'fodor-input-routing-problem'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-foundations-semantics', 'ai-agency-agi-limits'],
    primarySource: 'Jerry Fodor, The Modularity of Mind (MIT Press, 1983), Part IV',
    recallAnchor: 'Isotropy = any fact can count; Quinean = whole web judges; First Law = global mind baffles computation.',
  },
  {
    id: 'fodor-input-routing-problem',
    name: 'Fodor’s Input/Routing Objection to Massive Modularity',
    tier: 'Expert',
    subfield: 'modularity-nativism',
    plainEnglishIntro:
      'Start Here: Suppose your entire mind is just a giant toolbox of specialized gadgets with no central boss. Wait—when a new situation walks through the door, *who decides which gadget gets to handle it*?',
    definition:
      'Jerry Fodor’s structural dilemma against Massive Modularity (2000): to route inputs to the right specialized module without processing everything through every module, a system needs an intelligent *input analyzer*—which either must already know the input’s global relevance (reintroducing an unmodular central homunculus) or explodes into an infinite regress of selectors.',
    intuitiveAnalogy:
      'Imagine a hospital made exclusively of specialist surgeons with no triage nurse at the front desk: either you hire a generalist triage doctor (violating massive modularity!) or every patient must undergo open-heart, brain, and orthopedic diagnostics simultaneously.',
    mechanism:
      'Fodor’s dilemma proceeds in two horns: (1) If modules are *strictly encapsulated* and domain-specific, something upstream must classify an arbitrary novel input as belonging to Module M’s domain—requiring non-modular global categorization. (2) If all modules simply run in parallel on raw inputs and bid for control, determining which module’s output should guide action in context reintroduces the global relevance/Frame Problem.',
    nuanceAndEdgeCases:
      'Massive modularists like Sperber (2002), Barrett (2005), and Carruthers (2006) reply that biological systems use *automatic, non-intelligent, parallel triggering* by low-level cues (like enzyme lock-and-key binding or Sperber’s *proper vs. actual domain* resonance), avoiding any smart central triage agent.',
    argueAndTeachPlaybook:
      'Set up the dilemma cleanly: "Either a smart router sits above the modules (contradicting *massive* modularity), or the router itself is a module (starting an infinite regress of meta-routers)." Then pivot to Barrett’s *enzymatic computation* reply.',
    researchFrontierGap:
      'Directly mirrors the 2023–2026 architecture debate in Mixture-of-Experts (MoE) frontier AI models: learned gating networks route tokens to specialized sparse experts, raising the exact Fodorian question of whether the gating router quietly encodes global domain intelligence.',
    linkedConceptIds: ['massive-modularity', 'carruthers-frugal-modules', 'sperber-proper-actual-domains'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-foundation-interpretability', 'ai-agency-agi-limits'],
    primarySource: 'Jerry Fodor, The Mind Doesn’t Work That Way (MIT Press, 2000), Ch. 4',
    recallAnchor: 'No triage nurse without a generalist; no generalist without breaking Massive Modularity.',
  },
  {
    id: 'carruthers-frugal-modules',
    name: 'Carruthers’s Frugal Modules & Cognitive Conception of Language',
    tier: 'Expert',
    subfield: 'modularity-nativism',
    plainEnglishIntro:
      'Start Here: Classic Fodorian modules are dumb, rigid sensory reflexes. How could a "massively modular" human brain invent science, write poetry, and connect unrelated ideas? Peter Carruthers argues that modules are *frugal* (not blind!) and that *inner speech* acts as the universal translator stitching their outputs together.',
    definition:
      'Peter Carruthers’s revision of Massive Modularity (*The Architecture of the Mind*, 2006): central cognition consists of *frugal, processing-encapsulated* (not strictly input-encapsulated) Turing-complete modules that can query limited task-relevant databases without scanning all beliefs, unified across domains via *natural language sentences* acting as the common format of cross-modular integration.',
    intuitiveAnalogy:
      'Think of independent software microservices communicating over a single shared API bus: each service only queries its local database to stay fast (*frugality*), while the shared JSON bus (inner speech / natural language) lets a biology service and a geometry service combine results into one sentence.',
    mechanism:
      'Carruthers drops Fodor’s demand for *complete input encapsulation* in central modules while keeping *wide-scope / processing frugality* (heuristics query only select relevant memory entries via fast stopping rules). Outputs from specialized modules (folk physics, theory of mind, spatial geometry) are translated into phonological/LF representations in the language faculty, enabling domain-general abstract thought through inner speech rehearsal.',
    nuanceAndEdgeCases:
      'Careful! Critics (including Fodor and Samuels) object that once you weaken Fodor’s strict encapsulation into "frugal querying of relevant information", *massive modularity* risks becoming trivial—collapsing into mere *functional specialization* ("different subroutines do different jobs"). Also distinguish Carruthers’s *Cognitive Conception of Language* (language constitutes cross-modular thought) from purely *Communicative* views of language.',
    argueAndTeachPlaybook:
      'Contrast Fodor’s 9-property *Input Modules* with Carruthers’s *Frugal Central Modules* on a 2x2 grid: Fodor says central thought is non-modular; Cosmides–Tooby/Carruthers say central thought is modular *because* modules are redefined around frugality and evolutionary function rather than sensory encapsulation.',
    researchFrontierGap:
      'Connects directly to 2024–2026 modular/tool-augmented AI agents and neuro-symbolic "inner-monologue" Chain-of-Thought architectures: does natural-language scratchpad reasoning serve as the artificial equivalent of Carruthers’s cross-modular integration bus?',
    linkedConceptIds: ['massive-modularity', 'fodor-input-routing-problem', 'ecological-rationality-gigerenzer'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-agency-agi-limits'],
    primarySource: 'Peter Carruthers, The Architecture of the Mind (Oxford UP, 2006)',
    recallAnchor: 'Drop rigid Fodorian walls for *frugal search*; stitch specialist modules together with *inner speech*.',
  },
  {
    id: 'core-knowledge-spelke',
    name: 'Core Knowledge Systems (Spelke)',
    tier: 'Basic',
    subfield: 'modularity-nativism',
    plainEnglishIntro:
      'Start Here: Babies aren’t blank slates waiting to learn basic physics and math from scratch. Even months-old infants already operate with built-in "starter kits" for tracking solid objects, agents with goals, approximate quantities, and room shapes.',
    definition:
      'Elizabeth Spelke’s nativist thesis that human cognition is built on a small set of evolutionarily ancient, innate, domain-specific, and largely encapsulated perceptual-cognitive systems—for *objects* (cohesion, continuity, contact), *agents* (goal-directedness), *number* (approximate magnitude & small exact sets), *geometry*, and *social partners*.',
    intuitiveAnalogy:
      'Core Knowledge is the factory-installed operating system kernels on a smartphone: they can’t run spreadsheet software out of the box, yet without these innate kernels for touch, camera, and memory, no later apps could ever install.',
    mechanism:
      'Core systems operate automatically on perceptual input, are shared with non-human animals, persist unchanged across the human lifespan (e.g., adults still rely on the Approximate Number System when estimating crowds without counting), and exhibit strict signature limits (e.g., infants track exact sets up to 3 items via parallel individuation, failing at 4 vs. 3 without language).',
    nuanceAndEdgeCases:
      'Crucial distinction: Core Knowledge is *modest nativism*, NOT Fodor’s radical *every lexical concept is innate* nativism! Spelke agrees with Carey that *higher* concepts (like natural numbers *7*, *atom*, or *justice*) are NOT in Core Knowledge and must be constructed culturally/linguistically.',
    argueAndTeachPlaybook:
      'Highlight the empirical signatures of Core Knowledge in seminar: (1) early infant emergence in VoE experiments, (2) cross-species continuity (chicks, monkeys), (3) domain-specific signature errors (the 3-object limit), and (4) lifelong persistence alongside explicit adult concepts.',
    researchFrontierGap:
      'Major 2022–2026 benchmark frontier: testing whether self-supervised Vision-Language Models trained on massive passive video acquire Spelke-style core physics and object permanence (*IntPhys*, *BIB* Baby Intuitions Benchmark) without innate architectural priors—so far showing striking failures on intuitive agency and invisible occlusion.',
    linkedConceptIds: ['quinian-bootstrapping-carey', 'piagetian-constructivism-voe', 'concept-empiricism-prinz'],
    linkedSuiteIds: ['cogsci-4e-predictive', 'ai-foundations-semantics'],
    primarySource: 'Elizabeth S. Spelke & Katherine D. Kinzler, "Core Knowledge" (Developmental Science, 2007); Spelke, What Babies Know (2022)',
    recallAnchor: '4–5 innate starter kernels (Objects, Agents, Number, Geometry, Social)—modest nativism, shared with animals.',
  },
  {
    id: 'quinian-bootstrapping-carey',
    name: 'Quinian Conceptual Bootstrapping (Carey)',
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    plainEnglishIntro:
      'Start Here: How can a child ever learn a genuinely *new* idea like the number "seven" or "weight vs. density" if you can only define new words using old words? Susan Carey’s answer: children memorize an empty word-list first, then use clever analogies to pull themselves up by their own conceptual bootstraps.',
    definition:
      'Susan Carey’s developmental mechanism (*The Origin of Concepts*, 2009) showing how learners construct conceptual systems with *greater expressive power* than their innate Core Knowledge by learning uninterpreted linguistic/symbolic placeholders and linking them to core representations via analogical modeling and inductive leaps.',
    intuitiveAnalogy:
      'Building a stone arch using temporary wooden scaffolding: you first stack empty verbal placeholders ("one, two, three, four, five..." with no mathematical meaning beyond 3), anchor "one/two/three" to small-object tracking, and then notice the pattern ("next word = add one individual")—suddenly the arch locks into place and supports numbers up to infinity!',
    mechanism:
      'Carey identifies a 4-stage transition in number acquisition: (1) Pre-knowers recite the count list as a meaningless rhyme; (2) *Subset-knowers* (1-knowers, 2-knowers, 3-knowers) map initial numerals onto Parallel Individuation representations of 1, 2, and 3 objects; (3) Around age 3.5, children induce the *Cardinal Principle* (the last word in a count names the set’s exact cardinality, and each step +1 in the list adds 1 item); (4) This unifies Core Parallel Individuation + ANS into genuine integer concepts impossible in Core Knowledge alone.',
    nuanceAndEdgeCases:
      'Why does this refute Fodor’s *learning = hypothesis testing* impossibility argument? Because Fodor assumed a learner must *already possess* the concept SEVEN to formulate the hypothesis "’seven’ means SEVEN". Carey shows *Quinian bootstrapping* never tests hypotheses framed in the target concept beforehand—it constructs the concept *through* holistic placeholder modeling and conceptual change (incommensurability across developmental stages, analogous to Kuhn’s scientific revolutions).',
    argueAndTeachPlaybook:
      'Use Carey’s Subset-Knower empirical discovery ("give-a-number" task: a 2-knower reliably gives 1 or 2 marbles, then hands a random handful for 3, 4, or 6!) as your knockout proof against both pure Fodorian nativism (no instant innate integers) and pure Skinnerian empiricism (sudden qualitative Cardinal-Principle leap).',
    researchFrontierGap:
      'Active 2023–2026 research bridges Carey’s bootstrapping and AI *grokking* / in-context symbolic induction: can transformer models perform genuine *expressive-power increase* from sparse placeholders, or do they require vast token distributions that invert human sample efficiency?',
    linkedConceptIds: ['core-knowledge-spelke', 'conceptual-atomism-mad-dog', 'theory-theory-concepts'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-foundations-semantics'],
    primarySource: 'Susan Carey, The Origin of Concepts (Oxford UP, 2009), Ch. 8 & 11',
    recallAnchor: 'Empty verbal placeholders + Core Knowledge anchors + inductive leap = genuine expressive-power gain.',
  },
  {
    id: 'concept-empiricism-prinz',
    name: 'Concept Neo-Empiricism & Proxytypes (Prinz)',
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    plainEnglishIntro:
      'Start Here: Do concepts live in a dry, invisible computer code ("Mentalese") totally divorced from eyes and ears? Jesse Prinz says no: concepts are *recycled perceptual states*—smart sensory snapshots retrieved from memory when you think.',
    definition:
      'Jesse Prinz’s *Proxytype Theory* (*Furnishing the Mind*, 2002), building on Lawrence Barsalou’s *Perceptual Symbol Systems*: all concepts are ultimately grounded in modality-specific perceptual representations; a concept is a *proxytype*—a perceptual representation (or network of them) temporarily recruited into working memory to represent a category.',
    intuitiveAnalogy:
      'Instead of storing an abstract dictionary code for "apple" in a separate word-only vault, your brain keeps a rich multimedia scrapbook of how apples look, crunch, smell, and fit in a palm—and pulls out the context-appropriate clip whenever you think *apple*.',
    mechanism:
      'Perception extracts modality-specific feature maps (visual edges, auditory phonemes, somatosensory textures). Thinking re-activates subsets of these stored perceptual codes in working memory (*proxytypes*), steered by context (thinking "piano" while moving furniture recruits weight/shape cues; thinking "piano" at a concert recruits sound/key cues). Combined with Fodorian causal-informational covariation (*nomic locking*), Prinz argues proxytypes secure both modal grounding and external reference.',
    nuanceAndEdgeCases:
      'Major vulnerability (Machery 2007; Mahon & Caramazza 2008; Dove 2009): *abstract concepts* like DEMOCRACY, JUSTICE, ENTROPY, and NEGATION! Even if concrete concepts trigger motor/visual cortex activation (e.g., Pulvermüller’s action-word somatotopy), critics ask whether sensory activation is *constitutive* of the concept or merely downstream imagery/spreading activation alongside *amodal* symbolic cores.',
    argueAndTeachPlaybook:
      'Always distinguish *Classic Humean Empiricism* (faint static mental pictures—vulnerable to Berkeley’s "triangle problem") from *Prinz/Barsalou Neo-Empiricism* (componential, schematic, multimodal, dynamically assembled *proxytypes* + causal reference).',
    researchFrontierGap:
      'Central to 2023–2026 multimodal AI debates: do text-only LLMs lack genuine *grounded concepts* because they have zero sensory proxytypes (the Symbol Grounding / "disembodied word vector" critique), or do Vision-Language-Action (VLA) models finally instantiate artificial proxytype architectures?',
    linkedConceptIds: ['core-knowledge-spelke', 'classical-vs-prototype-concepts', 'non-conceptual-content'],
    linkedSuiteIds: ['mind-intentionality-representation', 'cogsci-4e-predictive', 'ai-foundations-semantics'],
    primarySource: 'Jesse J. Prinz, Furnishing the Mind: Concepts and Their Perceptual Basis (MIT Press, 2002)',
    recallAnchor: 'No amodal Mentalese vault—concepts are context-selected *perceptual proxytypes* pulled into working memory.',
  },
  {
    id: 'piagetian-constructivism-voe',
    name: 'Piagetian Constructivism vs. Violation-of-Expectation',
    tier: 'Basic',
    subfield: 'modularity-nativism',
    plainEnglishIntro:
      'Start Here: Jean Piaget noticed 6-month-olds stop reaching for a toy as soon as you throw a cloth over it, concluding "out of sight, out of mind." Then Renée Baillargeon discovered babies stare in shock if a hidden toy seems to vanish—proving babies knew the toy was there all along!',
    definition:
      'The methodological and theoretical clash between Jean Piaget’s *sensorimotor constructivism* (infants construct object permanence gradually through active manual exploration and motor schemas, failing until ~8–12 months) and Renée Baillargeon’s *Violation-of-Expectation (VoE)* paradigm (3.5–5-month-olds look reliably longer at physically impossible occlusions, demonstrating early innate/core object representation).',
    intuitiveAnalogy:
      'Piaget’s hidden-toy test is like judging someone’s knowledge of chess by making them play blindfolded with heavy boxing gloves: if they knock over the board, they didn’t lack chess concepts—they lacked *motor-execution control*!',
    mechanism:
      'In Baillargeon’s classic drawbridge study (1985), infants habituate to a screen rotating 180 degrees; a block is then placed behind the screen. In the *possible* event, the screen stops at the hidden block; in the *impossible* event, the screen passes smoothly through the space the block must occupy. Infants look significantly longer at the impossible 180-degree rotation—showing they represent the occluded object’s continued existence and solidity despite failing Piagetian manual retrieval (the *A-not-B* error caused by immature prefrontal inhibitory motor control).',
    nuanceAndEdgeCases:
      'Careful! Empiricists (Haith, Bogartz, Schöner & Thelen) caution against over-interpreting looking time: low-level perceptual familiarity, habituation recovery, or dynamic motor attractors can sometimes explain VoE data without invoking rich adult-like "reasoning". Contemporary developmentalists (Baillargeon, Spelke, Carey) run careful perceptual-novelty controls to rule out low-level artifacts.',
    argueAndTeachPlaybook:
      'Draw the distinction between *competence* (representing hidden object persistence) and *performance/task demands* (coordinating means-ends reaching + inhibiting prepotent habits in A-not-B). VoE strips away the motor-planning bottleneck.',
    researchFrontierGap:
      'Modern infant-neuroimaging (fNIRS / EEG) and dynamic-systems robotics ask how early core object expectations interact with active sensorimotor play to refine continuous physical parameters (like support, weight, and containment) during the first year.',
    linkedConceptIds: ['core-knowledge-spelke', 'quinian-bootstrapping-carey', 'fodorian-modularity'],
    linkedSuiteIds: ['cogsci-4e-predictive', 'cogsci-computation-dynamics'],
    primarySource: 'Renée Baillargeon, Elizabeth Spelke & Stanley Wasserman, "Object Permanence in Five-Month-Old Infants" (Cognition, 1985)',
    recallAnchor: 'Piaget tested *manual reaching* (8–9 mo); Baillargeon tested *looking surprise* (3.5–5 mo) → competence vs. motor bottleneck.',
  },
  {
    id: 'sperber-proper-actual-domains',
    name: 'Sperber’s Proper vs. Actual Domains & Metarepresentation',
    tier: 'Advanced',
    subfield: 'modularity-nativism',
    plainEnglishIntro:
      'Start Here: Why does your brain react to a cartoon emoji or a horror movie as if it were a real face or a real tiger? Dan Sperber distinguishes what a module *evolved* to handle from everything that happens to *trick* its trigger today.',
    definition:
      'Dan Sperber’s evolutionary-cognitive refinement of Massive Modularity (1994, 2002): every evolved cognitive module has a *proper domain* (the ancestral class of objects/facts that conferred selection advantage, e.g., real predator threats or conspecific faces) and an *actual domain* (all stimuli in the current environment satisfying its trigger conditions, including cultural artifacts like masks, novels, and icons), topped by a *metarepresentational module* enabling reflective culture.',
    intuitiveAnalogy:
      'A Venus flytrap’s *proper* domain is nutritious insects; its *actual* domain is anything light enough to brush two trigger hairs twice—including a pebble or your fingertip.',
    mechanism:
      'Because natural selection optimizes fast, low-cost *trigger heuristics* rather than perfect truth-filters, a module’s actual domain routinely overflows its proper domain. Humans additionally evolved a *metarepresentational* ("thought-about-thought") module supporting comprehension of communicative intentions, skepticism, and cultural epidemiology—allowing ideas to spread across minds even when their content transcends ancestral ecology.',
    nuanceAndEdgeCases:
      'Sperber’s distinction deftly answers a common anti-evolutionary objection: "If we evolved modules only for Pleistocene survival, how can we do calculus or read fiction?" Answer: cultural technologies (writing, Arabic numerals, art) deliberately hijack the *actual domains* of evolved visual, linguistic, and metarepresentational modules!',
    argueAndTeachPlaybook:
      'Pair Sperber’s *proper vs. actual domain* with Dehaene’s *neuronal recycling hypothesis* (reading hijacks the visual word form area evolved for object contours) to show how Massive Modularity accommodates cultural plasticity.',
    researchFrontierGap:
      'Explains 2024–2026 human-AI parasocial interaction: chatbots and synthetic voices deliberately engineer inputs inside the *actual domain* of human Theory-of-Mind and social-bonding modules while lying wholly outside their evolutionary *proper domain*.',
    linkedConceptIds: ['massive-modularity', 'fodor-input-routing-problem', 'carruthers-frugal-modules'],
    linkedSuiteIds: ['ai-ethics-responsibility-welfare', 'cogsci-4e-predictive'],
    primarySource: 'Dan Sperber, "Modularity and Relevance" in Hirschfeld & Gelman (eds.), Mapping the Mind (1994)',
    recallAnchor: 'Proper domain = why it evolved (real faces); Actual domain = what fires it now (emojis, masks, chatbots).',
  },
  {
    id: 'poverty-of-stimulus-lot',
    name: 'Poverty of the Stimulus & Language of Thought (LoT)',
    tier: 'Intermediate',
    subfield: 'modularity-nativism',
    plainEnglishIntro:
      'Start Here: Toddlers hear messy, incomplete speech with almost zero explicit grammar lessons, yet by age four they obey subtle structural rules nobody ever taught them. Chomsky and Fodor argue this proves the brain already runs an internal symbolic grammar.',
    definition:
      'Noam Chomsky’s *Poverty of the Stimulus* argument (children acquire universal, structure-dependent grammatical constraints vastly underdetermined by sparse, finite, noisy linguistic input, requiring innate Universal Grammar) paired with Jerry Fodor’s *Language of Thought (LoT / Mentalese)* hypothesis (1975): thinking operates over combinatorial, syntactically structured mental symbols with compositional semantics.',
    intuitiveAnalogy:
      'You can’t learn the rules of chess just by watching three partial games unless you already know what a board, turns, and legal moves are—similarly, the child’s sparse audio stream underdetermines hierarchical syntax unless an innate structural bias guides acquisition.',
    mechanism:
      'For Fodor (1975), learning a natural language or testing hypotheses requires already having a representational medium able to express candidate hypotheses ("‘dog’ refers to dogs"). Since pre-verbal infants and animals think without English, their representational medium must be an innate *Language of Thought* supporting *productivity* (infinitely many new thoughts from finite primitives) and *systematicity* (if you can think "John loves Mary", you can think "Mary loves John").',
    nuanceAndEdgeCases:
      'Contemporary statistical learners (Pullum & Scholz 2002; Elman; modern LLM acquisition debates) challenge Poverty of the Stimulus by arguing that distributional statistics across vast child-directed corpora—plus pragmatic cues and memory constraints—can extract hierarchical dependencies without innate Chomsky-style principles. Meanwhile, Connectionists challenge LoT’s classic discrete syntax, sparking the Fodor–Pylyshyn (1988) *Systematicity Debate*.',
    argueAndTeachPlaybook:
      'Use Chomsky’s classic auxiliary-fronting test ("Is the man who *is* tall happy?" vs. "*Is* the man who tall is happy?"): children never test the simpler linear rule ("move the first ‘is’") despite rarely hearing nested relative-clause questions, pointing to *structure-dependence*.',
    researchFrontierGap:
      'Hotly contested in 2023–2026 LLM linguistics: GPT-class models master hierarchical auxiliary-fronting *without* innate Universal Grammar—yet they consume trillions of words, orders of magnitude beyond the ~10–50 million words a child hears by age 5 (the *Sample Efficiency Gap*).',
    linkedConceptIds: ['fodorian-modularity', 'core-knowledge-spelke', 'conceptual-atomism-mad-dog'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'mind-intentionality-representation', 'ai-foundations-semantics'],
    primarySource: 'Noam Chomsky, Aspects of the Theory of Syntax (1965); Jerry Fodor, The Language of Thought (1975)',
    recallAnchor: 'Sparse noisy input → rich uniform syntax = innate structural bias (UG) + combinatorial Mentalese (LoT).',
  },

  // =========================================================================
  // SUBFIELD 2: concepts-cognitive-penetrability (9 added + 3 base = 12)
  // =========================================================================
  {
    id: 'exemplar-theory',
    name: 'Exemplar Theory of Concepts',
    tier: 'Intermediate',
    subfield: 'concepts-cognitive-penetrability',
    plainEnglishIntro:
      'Start Here: Instead of averaging every dog you’ve ever seen into one blurry "ideal average dog" (Prototype Theory), what if your brain simply remembers specific actual dogs you’ve met and checks whether a new animal resembles any of them?',
    definition:
      'A psychological model of categorization (Medin & Schaffer 1978; Nosofsky 1986 *Generalized Context Model*) holding that concepts do not store an abstract summary average (prototype), but instead store memories of *specific experienced instances (exemplars)*; a new item is categorized by summing its similarity to all stored exemplars of competing categories.',
    intuitiveAnalogy:
      'Prototype Theory summarizes your whole photo album into one composite "average face" and throws away the individual photos; Exemplar Theory keeps all the individual Polaroids in the box and checks how strongly a newcomer resembles photos in the "Dog" pile vs. the "Wolf" pile.',
    mechanism:
      'Each stored exemplar vector carries weighted attention dimensions in psychological similarity space. When a probe stimulus arrives, similarity decays exponentially with distance from each exemplar; category assignment depends on the *summed similarity* to Category A exemplars vs. Category B exemplars. Crucially, this preserves *within-category feature correlations* (e.g., "small birds sing; large birds don’t") and handles *bimodal/disjunctive categories* that single-summary prototypes destroy.',
    nuanceAndEdgeCases:
      'Strength over prototypes: explains *item-specific familiarity effects* and *bimodal categories* effortlessly. Weakness: scales poorly on memory storage for vast natural kinds, struggles to explain rapid acquisition of abstract/never-perceived categories (*prime number*), and fails Fodor & Lepore’s *compositionality* test just like prototypes!',
    argueAndTeachPlaybook:
      'Test students with a bimodal category (half the items are huge-and-black, half are tiny-and-white—so the statistical *average* is medium-and-gray, which resembles ZERO actual members!). Prototype Theory predicts high confidence in the medium-gray fake; Exemplar Theory rightly rejects it!',
    researchFrontierGap:
      'Directly maps to modern machine learning’s debate between *parametric compressed representations* (prototypes/class centroids) and *non-parametric k-NN / retrieval-augmented / memory-bank classification* in deep neural networks.',
    linkedConceptIds: ['classical-vs-prototype-concepts', 'theory-theory-concepts', 'machery-concept-eliminativism'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-foundations-semantics'],
    primarySource: 'Douglas L. Medin & Marguerite M. Schaffer, "Context Theory of Classification Learning" (Psychological Review, 1978)',
    recallAnchor: 'No single blurry average—categorize by summed similarity to stored individual Polaroids (preserves feature correlations!).',
  },
  {
    id: 'theory-theory-concepts',
    name: 'Theory-Theory of Concepts (Gopnik–Meltzoff & Keil)',
    tier: 'Intermediate',
    subfield: 'concepts-cognitive-penetrability',
    plainEnglishIntro:
      'Start Here: If you paint white stripes on a raccoon and inject it with smelly fluid so it looks and smells 100% like a skunk, is it now a skunk? Even young children say *no*—because concepts aren’t just checklists of looks; they sit inside mini scientific theories about hidden causes.',
    definition:
      'The account of concepts (Murphy & Medin 1985; Carey 1985; Gopnik & Meltzoff 1997; Keil 1989) holding that concepts are analogous to theoretical terms embedded within intuitive domain theories (folk physics, folk biology, folk psychology), organized by *causal-explanatory relations* and *hidden essences* rather than bare surface-feature similarity.',
    intuitiveAnalogy:
      'What makes a $100 bill genuine isn’t just green ink and size (a photocopy has those); it’s the causal-institutional history linking it to the Treasury. Likewise, concepts behave like nodes in an explanatory web, not disconnected surface feature bags.',
    mechanism:
      'Concepts derive their coherence and inferential roles from causal laws linking observable properties to unobservable structures (e.g., *internal biological essence* explains offspring species and growth despite cosmetic surgery). Conceptual development proceeds via *theory revision* ("Child as Scientist"): encountering counterevidence induces anomaly resolution and paradigm shifts in children’s causal models.',
    nuanceAndEdgeCases:
      'Careful on two fronts: (1) *Boundary problem*: if a concept’s identity depends on an entire background theory, do two people with slightly different theories about whales or arthritis fail to share the same concept (the *Holism / Incommensurability* threat pushed by Fodor & Lepore 1992)? (2) *Deference*: Putnam/Burge showed laypeople often hold minimal or false theories ("gold" vs. fool’s gold) while still referring via social division of linguistic labor.',
    argueAndTeachPlaybook:
      'Cite Frank Keil’s (1989) *Transformation Studies*: painting a raccoon like a skunk leaves children insisting it’s still a raccoon (natural kind = biological essence), whereas melting a coffeepot into a birdfeeder *does* turn it into a birdfeeder (artifact = intended function)!',
    researchFrontierGap:
      'Drives contemporary causal-world-model benchmarks in AI: do LLMs encode surface statistical co-occurrences (prototype/association bags) or coherent *Gopnik-style causal intervention theories* capable of counterfactual transformation reasoning?',
    linkedConceptIds: ['classical-vs-prototype-concepts', 'exemplar-theory', 'quinian-bootstrapping-carey'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-foundations-semantics'],
    primarySource: 'Alison Gopnik & Andrew N. Meltzoff, Words, Thoughts, and Theories (MIT Press, 1997); Frank Keil (1989)',
    recallAnchor: 'Painted raccoon stays a raccoon: concepts are nodes in causal-explanatory mini-theories, not just feature frequency bags.',
  },
  {
    id: 'pet-fish-compositionality',
    name: 'Fodor & Lepore’s "Pet Fish" Compositionality Argument',
    tier: 'Advanced',
    subfield: 'concepts-cognitive-penetrability',
    plainEnglishIntro:
      'Start Here: What is a *pet fish*? A guppy or goldfish! Yet a guppy is a terrible example of a typical *pet* (dog/cat) and a terrible example of a typical *fish* (trout/salmon). Why does this simple fish tank example blow up Prototype Theory?',
    definition:
      'Jerry Fodor and Ernest Lepore’s decisive anti-prototype (and anti-exemplar) argument (1996): genuine concepts must satisfy *compositionality* (the content of a complex concept *AB* is fixed systematically by *A* and *B* plus syntax), yet prototypes *fail to compose*—the prototype of PET FISH (guppy) cannot be computed from the prototypes of PET (furry mammal) and FISH (trout/salmon).',
    intuitiveAnalogy:
      'You can build any LEGO castle from standard bricks because brick shapes compose predictably. If combining "furry dog-brick" + "large trout-brick" magically produces a tiny bright-orange guppy, those bricks aren’t the true compositional atoms!',
    mechanism:
      'Fodor & Lepore distinguish *concept constituents* (what is literally part of the concept and composes systematically) from *collateral encyclopedic beliefs* (stereotypical statistical facts). Why is a guppy a prototypical *pet fish*? Because you already understand *pet* + *fish* compositionally ("an animal kept for companionship that is an aquatic gill-breather"), and *then* consult background world-knowledge about which aquatic creatures fit in living-room bowls! Therefore, prototypes are *epistemic heuristics attached to concepts*, NOT the concepts themselves.',
    nuanceAndEdgeCases:
      'Prototype defenders (Hampton 1997 *Composite Prototype Model*; Prinz 2002) reply that prototypes compose *if* weighted by world-knowledge constraint satisfaction, or distinguish *narrow compositionality* (truth-conditions compose via atomistic cores) from *dual-representation* models (Osherson & Smith 1981: core + identification procedure). Fodor & Lepore respond that once you invoke "world knowledge" to compute *pet fish*, you’ve admitted concepts don’t compose *as prototypes*—since world knowledge isn’t compositional!',
    argueAndTeachPlaybook:
      'Also give Fodor’s *BOOLEAN / UNPROTOTYPICAL* knock-out examples: *grandmothers* have prototypes, *grandmothers who have never eaten asparagus* has NO prototype—yet you instantly understand it compositionally!',
    researchFrontierGap:
      'Re-emerges in 2023–2026 mechanistic interpretability of neural embeddings and Vision-Language Models: linear vector addition ("pet" + "fish") often mispredicts emergent compound representations ("pet fish"), fueling research into non-linear compositional circuits vs. contextual superposition.',
    linkedConceptIds: ['classical-vs-prototype-concepts', 'conceptual-atomism-mad-dog', 'machery-concept-eliminativism'],
    linkedSuiteIds: ['mind-intentionality-representation', 'ai-foundations-semantics'],
    primarySource: 'Jerry Fodor & Ernest Lepore, "The Red Herring and the Pet Fish: Why Concepts Still Can’t Be Prototypes" (Cognition, 1996)',
    recallAnchor: 'Guppy ≠ average(dog, trout); prototypes are heuristic identification tools, NOT compositional concepts.',
  },
  {
    id: 'conceptual-atomism-mad-dog',
    name: 'Fodor’s Informational Atomism & Mad-Dog Nativism',
    tier: 'Expert',
    subfield: 'concepts-cognitive-penetrability',
    plainEnglishIntro:
      'Start Here: If concepts aren’t definitions, aren’t prototypes, and aren’t theories, what are they? Fodor bites the ultimate bullet: simple word-concepts like DOORKNOB or CARBURETOR are indivisible atoms—which trapped him into saying even CARBURETOR might be innate, until he invented "doorknob-locking"!',
    definition:
      'Jerry Fodor’s *Informational Atomism* (*Concepts*, 1998): lexical concepts have *no internal definitional or prototype structure* (avoiding compositionality and analyticity problems); their content is fixed purely by asymmetric causal-nomological covariation (*mind–world locking*) with their referents. This confronts his earlier *Mad-Dog Nativism* dilemma (that no primitive concept can be learned by hypothesis-testing).',
    intuitiveAnalogy:
      'If concepts had to be built out of simpler Lego bricks, you could learn "bachelor" from "unmarried + man"—but where do the simplest bricks come from? Fodor originally said *every single lexical brick* (even CARBURETOR!) must be pre-installed; later he said seeing a doorknob simply "locks" an empty mental tag onto doorknob-hood automatically, like a key clicking into a lock.',
    mechanism:
      'Fodor’s 1975/1981 *Radical Concept Nativism* argument: (1) Learning a concept C requires formulating and confirming a hypothesis about C’s extension ("X is C iff ..."); (2) Formulating that hypothesis already presupposes possessing C; (3) Therefore no *primitive* (unstructured) concept can be *learned*—all primitive concepts must be innate (*Mad-Dog Nativism*). In *Concepts* (1998), Fodor retreats slightly: CARBURETOR isn’t strictly *innate* (genetically encoded), it is *acquired non-rationally* by brute causal-neurological locking triggered by stereotypical experiences (the *doorknob/DOORKNOB* locking relation).',
    nuanceAndEdgeCases:
      'Crucial critique (Laurence & Margolis 2002; Carey 2009): Fodor’s 1998 "locking" escape falls into *the Doorknob/DOORKNOB Problem*—why does seeing a *doorknob* lock you to the property *doorknobhood* rather than *brass*, *door-part*, or *surface-of-doorknob*? Without an explanatory mechanism (like prototypes, causal theories, or Quinian bootstrapping!) mediating locking, "locking" merely renames the mystery of concept acquisition.',
    argueAndTeachPlaybook:
      'Trace Fodor’s two steps clearly: (1975–81) Atomism + Hypothesis-Testing Learning → Mad-Dog Nativism (*CARBURETOR is innate*); (1998) Atomism + Brute Causal Locking → *not innate, acquired non-rationally* (yet still lacks a mechanistic bridge for how stereotypical cues lock onto natural/artifact kinds!).',
    researchFrontierGap:
      'Parallels contemporary debates over whether sparse features discovered via Sparse Autoencoders (SAEs) in LLMs behave as Fodorian informational atoms locked to external world concepts vs. distributed polysemantic mixtures.',
    linkedConceptIds: ['pet-fish-compositionality', 'quinian-bootstrapping-carey', 'poverty-of-stimulus-lot'],
    linkedSuiteIds: ['mind-intentionality-representation', 'ai-foundations-semantics'],
    primarySource: 'Jerry Fodor, Concepts: Where Cognitive Science Went Wrong (Oxford UP, 1998)',
    recallAnchor: 'Unstructured Mentalese atoms → Mad-Dog Nativism (1975) → Brute Mind-World Locking (1998) → Doorknob mystery.',
  },
  {
    id: 'machery-concept-eliminativism',
    name: 'Machery’s Concept Eliminativism vs. Concept Pluralism',
    tier: 'Advanced',
    subfield: 'concepts-cognitive-penetrability',
    plainEnglishIntro:
      'Start Here: Psychologists have argued for 50 years whether concepts are prototypes, exemplars, or theories. Edouard Machery proposes a radical twist: all three exist in our brains, they don’t form a single scientific kind, and we should *throw away* the word "concept" in science!',
    definition:
      'Edouard Machery’s *Heterogeneity Hypothesis* and *Concept Eliminativism* (*Doing Without Concepts*, 2009): for most categories, the mind stores *three distinct, non-cooperating default bodies of knowledge*—prototypes, exemplars, and causal theories—that share too few causal/explanatory properties to constitute a unified scientific natural kind, warranting elimination of the term *concept* from cognitive psychology.',
    intuitiveAnalogy:
      'Mineralogists discovered "jade" actually covers two unrelated crystals (jadeite and nephrite); rather than write laws about "jade", science split them apart. Machery says "concept" is the *jade* of cognitive science!',
    mechanism:
      'Machery’s argument runs in three steps: (1) *Empirical Heterogeneity*: Categorization, induction, and concept-combination tasks reliably activate independent prototypes, exemplar traces, and causal-theory structures in parallel; (2) *Natural Kind Failure*: A scientific kind must support rich shared generalizations—yet prototypes, exemplars, and theories obey different computational and learning laws; (3) *Eliminativist Prescription*: Replace the umbrella term *concept* with three precise terms (*prototype*, *exemplar*, *theory*).',
    nuanceAndEdgeCases:
      'Two main counterattacks: (1) *Concept Pluralism / Hybrid Theory* (Weiskopf 2009; Rice; Vicario): yes, concepts are heterogeneous, yet they share a *functional/architectural role* (default long-term semantic representations recruited across higher cognition) and interact smoothly—just like *memory* splits into episodic/semantic/procedural while remaining a valid umbrella science! (2) *Philosophical vs. Psychological Concepts* (Piccinini & Scott 2006; Rey): philosophers ask about *shared public reference/truth-conditions* (Fregean senses), whereas Machery targets *psychological default processing bodies*—so eliminating the psychological umbrella leaves semantic concepts untouched.',
    argueAndTeachPlaybook:
      'Never confuse Machery with someone saying "humans have no thoughts"! He is a *scientific-kind eliminativist* (like "phlogiston" or "jade" in chemistry), NOT denying prototypes, exemplars, or theories exist—he says they are *three separate kinds* falsely lumped under one label.',
    researchFrontierGap:
      'In 2023–2026 AI interpretability, similar *eliminativist vs. pluralist* debates erupt over "representation" and "world model": do transformers store unified conceptual primitives, or heterogeneous overlapping circuits (memorized exemplars + statistical prototypes + approximate causal subgraphs)?',
    linkedConceptIds: ['classical-vs-prototype-concepts', 'exemplar-theory', 'theory-theory-concepts'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-foundation-interpretability'],
    primarySource: 'Edouard Machery, Doing Without Concepts (Oxford UP, 2009)',
    recallAnchor: 'Concept = "jade" of psychology (Prototypes + Exemplars + Theories ≠ one natural kind) → Eliminate umbrella term!',
  },
  {
    id: 'siegel-epistemic-downgrade',
    name: 'Siegel’s Bayesian Wishful Seeing & Epistemic Downgrade',
    tier: 'Advanced',
    subfield: 'concepts-cognitive-penetrability',
    plainEnglishIntro:
      'Start Here: Normally, seeing is believing: if you see a knife in someone’s hand, that visually justifies thinking they’re armed. What if your *fear* hijacked your visual system and made a cell phone literally *look* like a gun? Susanna Siegel explains why "hijacked seeing" loses its rational authority.',
    definition:
      'Susanna Siegel’s epistemological analysis (*The Rationality of Perception*, 2017; 2012): when a cognitive state (such as fear, prejudice, or desire) *cognitively penetrates* a perceptual experience so that X looks F *because* the subject antecedently fears/expects X to be F, the resulting experience is *epistemically downgraded* (irrational / hijacked) and cannot non-circularly justify believing X is F.',
    intuitiveAnalogy:
      'Imagine a crooked detective forging fingerprints on a glass and then presenting the glass in court as "independent physical proof" of guilt. When a prior bias manufactures the very perceptual appearance used to confirm it, perception ceases to be an independent witness.',
    mechanism:
      'Siegel challenges classical *Phenomenal Conservatism* ("if it seems to S that p, S has prima facie justification for p"). On Siegel’s *rationality-of-perception* framework, perceptual experiences themselves are *rationally evaluable* (not brute arational inputs): their etiology matters! In *Bayesian Wishful Seeing* or *bias-hijacked perception* (e.g., racial stereotypes making an ambiguous tool look weapon-like), prior belief/affect updates the perceptual inference illicitly—creating circular self-reinforcement ("I saw it with my own eyes!") that fails epistemic standards.',
    nuanceAndEdgeCases:
      'Crucial distinction: *Good vs. Bad* top-down priors! If an expert radiologist or Bayesian visual system uses *reliable, truth-tracking statistical priors* (e.g., "light comes from above" in shape-from-shading, or well-calibrated diagnostic training), top-down influence *enhances* epistemic status. Epistemic downgrade strikes specifically when the penetrating state is *epistemically ill-founded* (wishful thinking, bias, unfounded suspicion) or double-counts the same prior!',
    argueAndTeachPlaybook:
      'Connect the metaphysics to the epistemology: *If* Firestone & Scholl are right that perception is 100% encapsulated, Siegel’s hijacking occurs only at *post-perceptual judgment* (still epistemically bad, just not perceptual!). *If* Macpherson/Siegel are right that CP occurs, the epistemological damage happens *inside perception itself*—making "I literally saw it!" dangerously misleading.',
    researchFrontierGap:
      'Directly informs 2024–2026 Multimodal VLM safety & hallucination research: when a text prompt or user expectation biases a VLM’s visual encoder ("Bayesian wishful seeing" in multimodal conditioning), the model hallucinates visual evidence confirming the prompt’s bias.',
    linkedConceptIds: ['cognitive-penetrability-macpherson', 'firestone-scholl-six-pitfalls', 'phenomenal-contrast-method'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'mind-intentionality-representation'],
    primarySource: 'Susanna Siegel, "Cognitive Penetrability and Perceptual Justification" (Noûs, 2012) & The Rationality of Perception (2017)',
    recallAnchor: 'Bias hijacks perception → circular "I saw it!" → Epistemic Downgrade defeats naive Phenomenal Conservatism.',
  },
  {
    id: 'phenomenal-contrast-method',
    name: 'Siegel’s Phenomenal Contrast Argument',
    tier: 'Intermediate',
    subfield: 'concepts-cognitive-penetrability',
    plainEnglishIntro:
      'Start Here: Before you take a tree-identification class, a forest looks like a messy blur of green needles. Afterward, pine trees *pop out* instantly in how the forest looks to you. Does your *visual experience itself* now represent "being a pine tree," or just different colors and shapes?',
    definition:
      'Susanna Siegel’s *Phenomenal Contrast Method* (*The Contents of Visual Experience*, 2010): an inference-to-the-best-explanation arguing that perceptual experience represents *high-level natural-kind or causal properties* (not merely low-level colors, edges, and shapes) by contrasting two experiences (pre-expertise vs. post-expertise) whose overall phenomenology differs despite identical sensory low-level input.',
    intuitiveAnalogy:
      'Hearing someone speak Mandarin before and after you learn the language: the acoustic soundwaves hitting your eardrum are identical, yet the *auditory experience* itself sounds totally restructured—chunked into meaningful words rather than undifferentiated syllables.',
    mechanism:
      'Siegel’s 4-step argument: (1) Pair Experience E1 (novice viewing pine trees) and E2 (expert viewing pine trees under identical lighting/fixation): E1 and E2 differ in *overall phenomenology*; (2) This difference is genuinely *sensory/perceptual* (not merely an accompanying cognitive thought/feeling); (3) The best explanation of the sensory difference is a difference in *representational content* (specifically, a *Gestalt* / kind-property shift); (4) That content difference involves *high-level properties* (e.g., *being a pine tree*) entering perceptual experience itself.',
    nuanceAndEdgeCases:
      'Notice the two main *Thin-Content* countermoves (Tye, Prinz, Nanay): (a) *Low-level Attentional Gestalt Reply*: learning expertise changes how you *group* and *attend* to low-level shapes/textures (edge clusters, spatial chunking), so the phenomenal difference *is* purely low-level without needing the kind-property *pine tree* inside vision! (b) *Non-perceptual cognitive phenomenology*: the difference lies in rapid conceptual/semantic recognition *after* low-level vision.',
    argueAndTeachPlaybook:
      'Always flag the crucial distinction: *High-Level Content* (does perception represent kind/causal properties like *pine tree* or *causation*?) is logically distinct from *Synchronic Cognitive Penetrability*! Diachronic perceptual learning (months of training) can install high-level kind-detectors *inside* an encapsulated module without proving synchronic belief-penetration.',
    researchFrontierGap:
      'Maps onto neuroscience & deep vision studies distinguishing mid-level texture/Gestalt reorganization in V4/IT cortex from true semantic/category-level representations in visual experience.',
    linkedConceptIds: ['perceptual-learning-vs-cp', 'cognitive-penetrability-macpherson', 'siegel-epistemic-downgrade'],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'mind-intentionality-representation'],
    primarySource: 'Susanna Siegel, The Contents of Visual Experience (Oxford UP, 2010), Ch. 4',
    recallAnchor: 'Same stimulus, novice vs. expert → phenomenal contrast → best explained by high-level content (or low-level Gestalt shift!).',
  },
  {
    id: 'two-step-imagery-penetration',
    name: 'Macpherson’s Indirect (Two-Step) Penetration via Imagery',
    tier: 'Expert',
    subfield: 'concepts-cognitive-penetrability',
    plainEnglishIntro:
      'Start Here: What if beliefs *can’t* directly reach inside early vision—but beliefs CAN trigger vivid *mental imagery* (like imagining a red banana), and that imagery blends with incoming light? Fiona Macpherson asks if this sneaky "two-step" route still counts as cognitive penetration!',
    definition:
      'Fiona Macpherson’s proposed mechanism of *indirect (two-step) cognitive penetration* (2012): (Step 1) a cognitive state (e.g., believing bananas are yellow) causes non-perceptual *mental imagery* or sensory expectation of yellow; (Step 2) that yellow imagery interacts/fuses with bottom-up visual processing of a gray banana silhouette, producing a yellowish perceptual experience despite fixed external input and attention.',
    intuitiveAnalogy:
      'Even if the CEO isn’t allowed inside the locked kitchen (direct encapsulation), if the CEO phones a prep cook inside the kitchen who slips yellow food coloring into the soup, the final dish still changes because of the CEO’s belief!',
    mechanism:
      'In Delk & Fillenbaum’s (1965) classic heart-color matching experiment (where red-associated shapes like hearts/lips were matched to redder backgrounds than neutral shapes), Macpherson argues that *if* the effect is genuinely perceptual rather than post-perceptual response bias, a plausible neural route runs via cognitive states activating early visual areas (V1/V4) through top-down *imagery/feedback pathways*, shifting phenomenal color appearance.',
    nuanceAndEdgeCases:
      'Two acute objections: (1) *Firestone & Scholl (2016)* argue Delk & Fillenbaum and Hansen/Olkkonen (yellow banana) experiments suffer from *memory/response bias* or *feature-based attention* rather than genuine visual alteration, and note that *explicit imagery superimposition* may be experienced *alongside* perception (like an overlay) rather than penetrating perceptual computation itself; (2) *Macpherson herself* flags whether two-step imagery routes satisfy strict *semantic coherence* without collapsing into mere indirect causation (like closing your eyes or wearing tinted glasses).',
    argueAndTeachPlaybook:
      'Contrast *Direct CP* (belief content directly enters visual computation), *Two-Step Imagery CP* (belief → imagery → visual experience), and *Mere Indirect Causal Effects* (belief → turn head / shift spatial attention → different visual experience). Explain why Macpherson admits two-step imagery as CP *only if* imagery fuses non-inferentially into perception itself.',
    researchFrontierGap:
      'Connects directly to 2023–2026 predictive-coding & generative-replay models (and diffusion/VLM cross-conditioning): are top-down generative reconstructions in V1/V2 literally an internalized form of Macpherson’s two-step imagery feedback?',
    linkedConceptIds: ['cognitive-penetrability-macpherson', 'firestone-scholl-six-pitfalls', 'perceptual-learning-vs-cp'],
    linkedSuiteIds: ['cogsci-4e-predictive', 'neuro-consciousness-agency'],
    primarySource: 'Fiona Macpherson, "Cognitive Penetration of Colour Experience" (Philosophy and Phenomenological Research, 2012)',
    recallAnchor: 'Belief → Mental Imagery → Fuses with bottom-up vision = sneaky Two-Step Cognitive Penetration.',
  },
  {
    id: 'perceptual-learning-vs-cp',
    name: 'Diachronic Perceptual Learning vs. Synchronic Penetrability',
    tier: 'Advanced',
    subfield: 'concepts-cognitive-penetrability',
    plainEnglishIntro:
      'Start Here: A master radiologist spots a tiny tumor in half a second while a med student sees gray static. Does that prove beliefs *penetrate* vision—or did months of practice simply rewire the eye-brain module itself from the bottom up?',
    definition:
      'The critical boundary separating *diachronic perceptual learning* (long-term, training-induced plastic rewiring of perceptual modules driven by statistical feedback, feature differentiation, and attentional weighting over days/years) from *synchronic cognitive penetrability* (an immediate, online, content-sensitive causal influence of current beliefs/desires on current perception).',
    intuitiveAnalogy:
      'Upgrading a factory’s assembly line over six months so it stamps new parts (*perceptual learning*) vs. the factory owner yelling a wish at the conveyor belt today and magically altering the metal right now (*synchronic cognitive penetration*).',
    mechanism:
      'Even hardcore modularity defenders like Jerry Fodor (1983, 1988) and Zenon Pylyshyn (1999) *explicitly allow* diachronic perceptual learning! As long as new detectors become encapsulated, automatic, and stimulus-driven once trained—so that knowing "this X-ray is a trick Photoshopped tumor" STILL makes the radiologist *see* the tumor-Gestalt—the visual module remains *synchronically encapsulated* even though its parameters tuned slowly over time.',
    nuanceAndEdgeCases:
      'What about *fast* perceptual learning (e.g., viewing a hidden Dalmatian dog once someone tells you "there’s a Dalmatian", and suddenly the blotches snap into a dog forever)? Pylyshyn argues that telling you "look for a dog" directs *feature/spatial attention* and triggers a one-shot *bottom-up perceptual reorganization* inside the early visual system—once locked, you *cannot unsee* the Dalmatian even if told it was an illusion!',
    argueAndTeachPlaybook:
      'Give students the *Unsee Test* (Pylyshyn): if telling you the truth doesn’t undo the visual organization (Dalmatian, Müller-Lyer), it’s *modular reorganization / perceptual learning*, NOT synchronic cognitive penetrability!',
    researchFrontierGap:
      'Maps to AI fine-tuning vs. in-context prompting: updating weights via LoRA/fine-tuning (*diachronic learning*) vs. conditioning frozen visual representations via an online text prompt (*synchronic cognitive penetrability*).',
    linkedConceptIds: ['cognitive-penetrability-macpherson', 'informational-encapsulation', 'phenomenal-contrast-method'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-foundation-interpretability'],
    primarySource: 'Zenon Pylyshyn, "Is Vision Continuous with Cognition?" (Behavioral and Brain Sciences, 1999); Fodor (1988)',
    recallAnchor: 'Slow rewiring (or one-shot Dalmatian lock-in you can’t unsee) = Diachronic Learning, NOT Synchronic CP!',
  },

  // =========================================================================
  // SUBFIELD 3: metacognition-rationality-animal (9 added + 3 base = 12)
  // =========================================================================
  {
    id: 'heuristics-biases-dual-process',
    name: 'Heuristics & Biases vs. Dual-Process Theory',
    tier: 'Basic',
    subfield: 'metacognition-rationality-animal',
    plainEnglishIntro:
      'Start Here: When people read about "Linda, a philosophy major active in social justice," most say she’s *more likely* to be a "feminist bank teller" than a "bank teller"—a mathematical impossibility! Kahneman and Tversky argued our fast intuitive shortcuts clash with slow deliberative logic.',
    definition:
      'The Kahneman–Tversky *Heuristics and Biases* program (1974, 1983) combined with *Dual-Process Theory* (Evans, Stanovich, Kahneman 2011): human reasoning divides between *Type 1 / System 1* processes (autonomous, fast, associative, low working-memory demand, using *representativeness*, *availability*, and *anchoring* heuristics that systematically violate probability/logic) and *Type 2 / System 2* processes (slow, serial, working-memory–intensive hypothetical decoupling capable of overriding Type 1 errors).',
    intuitiveAnalogy:
      'System 1 is an eager autocomplete engine spitting out plausible guesses in milliseconds; System 2 is a tired proofreader who *can* catch math errors if given enough time, energy, and statistical training—but often rubber-stamps the draft.',
    mechanism:
      'In the *Linda Conjunction Fallacy* (Tversky & Kahneman 1983), Type 1 *Representativeness* judges similarity between Linda’s bio and the stereotype of a feminist bank teller, generating high intuitive fluency. Because P(A ∧ B) ≤ P(B) always holds in probability theory, endorsing "feminist bank teller" > "bank teller" reflects *attribute substitution* (answering an easier similarity question in place of a harder probability question) unless Type 2 intervenes.',
    nuanceAndEdgeCases:
      'Avoid the top textbook misconception! Dual-process theorists (Evans & Stanovich 2013) explicitly reject equating *Type 1 = always biased/dumb* and *Type 2 = always rational/smart*. Type 1 includes brilliant expert intuitions (master chess) and vital survival reactions, while Type 2 can generate elaborate *motivated reasoning* and *rationalization* when lacking proper *mindware*!',
    argueAndTeachPlaybook:
      'Define the exact *defining criterion* of Type 1 vs. Type 2 in modern Dual-Process Theory (Evans & Stanovich 2013): it is *autonomy and working-memory independence* (Type 1) vs. *cognitive decoupling & working-memory load* (Type 2)—not simplistic "emotional vs. logical" or "unconscious vs. conscious".',
    researchFrontierGap:
      '2023–2026 AI reasoning benchmarks compare standard next-token autoregressive decoding (LLM "System 1" attribute-substitution biases!) against test-time Chain-of-Thought / tree-search verification (synthetic "System 2" decoupling), testing whether LLMs exhibit human-like Linda/anchoring biases.',
    linkedConceptIds: ['bounded-rationality-satisficing', 'ecological-rationality-gigerenzer', 'stanovich-tripartite-mindware'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-agency-agi-limits'],
    primarySource: 'Amos Tversky & Daniel Kahneman, "Judgment under Uncertainty: Heuristics and Biases" (Science, 1974); Kahneman, Thinking, Fast and Slow (2011)',
    recallAnchor: 'Type 1 = autonomous, low-WM heuristics (attribute substitution); Type 2 = slow WM-heavy decoupling (not always right!).',
  },
  {
    id: 'ecological-rationality-gigerenzer',
    name: 'Gigerenzer’s Ecological Rationality & Fast-and-Frugal Heuristics',
    tier: 'Intermediate',
    subfield: 'metacognition-rationality-animal',
    plainEnglishIntro:
      'Start Here: Who scores higher on "Which German city is bigger, Munich or Dortmund?"—German students who know tons of facts, or American students who only recognize *Munich*? Surprisingly, Americans often win! Gerd Gigerenzer shows how *ignoring* data can beat complex math in a noisy world.',
    definition:
      'Gerd Gigerenzer’s *Ecological Rationality* program (*Simple Heuristics That Make Us Smart*, 1999; 2011): human and animal rationality should not be measured against context-free formal logic or unbounded Bayesian optimization, but by how well *fast-and-frugal heuristics* (like *Take-the-Best*, *Recognition Heuristic*, and *1/N*) exploit the statistical structure of real-world environments—often achieving higher out-of-sample accuracy than complex regression via *less-is-more* bias reduction.',
    intuitiveAnalogy:
      'Catching a fly ball in baseball: no outfielder solves differential equations for wind drag and spin (optimization); instead, the *gaze heuristic* keeps the angle of gaze constant while running—a dead-simple rule that exploits physical flight geometry.',
    mechanism:
      'An adaptive toolbox heuristic has three building blocks: (1) *Search rule* (look up cues in validity order, e.g., Recognition first, then Take-the-Best); (2) *Stopping rule* (stop at the very *first* cue that discriminates, ignoring all remaining cues!); (3) *Decision rule* (choose the favored option). Under high uncertainty, small samples, or *non-compensatory* cue weights, discarding weaker noisy cues reduces **variance** in the **bias–variance tradeoff**, letting frugal rules beat multiple regression (*less-is-more*). Gigerenzer also showed presenting probabilities as *natural frequencies* ("10 out of 1,000") eliminates most base-rate and Linda fallacies!',
    nuanceAndEdgeCases:
      'Critics (Samuels, Stich, Bishop 2002; Kahneman & Tversky) argue that Gigerenzer’s clash with Heuristics & Biases is partly overstated: heuristics fail catastrophically when deployed *outside* their target ecology (e.g., Recognition Heuristic fails when brand advertising decouples name familiarity from quality!), and deciding *which* heuristic from the "adaptive toolbox" to pick can reintroduce the meta-selection problem.',
    argueAndTeachPlaybook:
      'Frame the Kahneman–Gigerenzer debate around the **Bias–Variance Tradeoff**: Kahneman diagnoses *systematic bias* against laboratory probability norms; Gigerenzer proves *variance reduction* gives frugal heuristics an out-of-sample edge in real-world uncertainty.',
    researchFrontierGap:
      'Directly connects to 2023–2026 ML regularization & sparsity debates: why do simple sparse/pruned models and few-cue decision trees generalize better out-of-distribution than overparameterized models under distribution shift?',
    linkedConceptIds: ['bounded-rationality-satisficing', 'heuristics-biases-dual-process', 'carruthers-frugal-modules'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'ai-agency-agi-limits'],
    primarySource: 'Gerd Gigerenzer, Peter M. Todd & the ABC Research Group, Simple Heuristics That Make Us Smart (Oxford UP, 1999)',
    recallAnchor: 'Search + Fast Stop + Exploits Environment = Less-is-More beats complex regression under uncertainty.',
  },
  {
    id: 'stanovich-tripartite-mindware',
    name: 'Stanovich’s Tripartite Mind & Mindware Gaps',
    tier: 'Advanced',
    subfield: 'metacognition-rationality-animal',
    plainEnglishIntro:
      'Start Here: Why do high-IQ people with huge working memories fall for conspiracies, sunk-cost traps, and superstitious biases just as often as anyone else? Keith Stanovich shows *IQ measures processing horsepower*, NOT the willingness to question your gut (*reflective mind*) or knowing statistical rules (*mindware*).',
    definition:
      'Keith Stanovich’s *Tripartite Architecture* (*Rationality and the Reflective Mind*, 2011) splitting classic System 2 into two distinct levels alongside the *Autonomous Mind* (Type 1): (1) the *Algorithmic Mind* (computational capacity / fluid IQ / working-memory override power) and (2) the *Reflective Mind* (epistemic dispositions, need for cognition, actively open-minded thinking that initiates override)—plus *mindware* (learned normative rules of probability, causal inference, and logic).',
    intuitiveAnalogy:
      'The Autonomous Mind is autopilot; the Algorithmic Mind is the jet engine’s raw horsepower (IQ); the Reflective Mind is the pilot deciding *whether* to turn off autopilot and check the gauges; and *Mindware* is the flight manual the pilot actually studied.',
    mechanism:
      'Why do smart people act irrationally (*dysrationalia*)? Stanovich identifies three failure modes: (1) *Failure to detect* the need for override (Reflective Mind failure / cognitive miserliness—even high-IQ thinkers skip checking the Bat-and-Ball problem!); (2) *Override failure* (Algorithmic Mind lacks working memory under cognitive load); (3) *Mindware gap* or *contaminated mindware* (even if you pause to think carefully, lacking probability rules or holding self-immunizing conspiracy beliefs leads deliberation astray).',
    nuanceAndEdgeCases:
      'Crucial exam distinction: Standard IQ tests capture the *Algorithmic Mind* (how fast/accurately you compute once told to solve a puzzle), NOT the *Reflective Mind* (whether you spontaneously notice a cognitive trap and question your intuition without being prompted). Thus *rationality* is broader than *intelligence*!',
    argueAndTeachPlaybook:
      'Use Stanovich’s *Cognitive Miser* + *Mindware* diagnosis to explain why teaching logic/probability directly improves judgment (*installing mindware*) while IQ alone fails to prevent framing or confirmation bias (*myside bias* is virtually uncorrelated with IQ!).',
    researchFrontierGap:
      'Mirrors 2024–2026 evaluations of reasoning LLMs: scaling model parameters (Algorithmic horsepower) does not automatically yield epistemic calibration or refusal of misleading user premises (Reflective checking & calibrated mindware) without explicit alignment/verification training.',
    linkedConceptIds: ['heuristics-biases-dual-process', 'bounded-rationality-satisficing', 'ecological-rationality-gigerenzer'],
    linkedSuiteIds: ['ai-agency-agi-limits', 'ai-ethics-alignment-control'],
    primarySource: 'Keith E. Stanovich, Rationality and the Reflective Mind (Oxford UP, 2011)',
    recallAnchor: 'IQ = Algorithmic horsepower; Rationality = Reflective disposition + uncontaminated Mindware.',
  },
  {
    id: 'fineness-of-grain-mcdowell-kelly',
    name: 'Fineness of Grain: Peacocke vs. McDowell & Kelly’s Rejoinder',
    tier: 'Expert',
    subfield: 'metacognition-rationality-animal',
    plainEnglishIntro:
      'Start Here: Look at two paint chips of almost identical scarlet red—you can clearly *see* the tiny difference between them, even though you don’t have separate words or concepts for each micro-shade. Does this prove perception is *non-conceptual*? John McDowell says you can just point mentally and say *"that shade"*—and Sean Kelly fires right back!',
    definition:
      'The flagship debate over whether perceptual experience exceeds conceptual capacities: Evans and Peacocke’s *Fineness-of-Grain Argument* (we perceive vastly more determinately graded colors, shapes, and angles than we possess concepts for, proving non-conceptual content) vs. John McDowell’s *Demonstrative Conceptualism* (*Mind and World*, 1994: a perceiver can deploy an experience-dependent demonstrative concept like *"that shade"*), countered by Sean Kelly’s (2001) *Re-Identification Constraint* objection.',
    intuitiveAnalogy:
      'Can you count a fleeting wave’s exact splash shape as a "vocabulary word" just by pointing and saying "that shape" while looking at it? Kelly argues a genuine *concept* has to survive in memory after you blink so you can recognize it a moment later—otherwise "that shade" is a fake label stapled onto raw perception!',
    mechanism:
      '1. *Non-Conceptualist Premise*: You perceptually discriminate red-41 from red-42, yet lack enduring concepts for red-41 and red-42 (violating Evans’s Generality/re-identifiability constraint). 2. *McDowell’s Reply*: As long as the subject has the general concept *shade* and perceptual attention, the sample itself enters a *demonstrative concept* ("this shade")—holding *for as long as the experience lasts* (even briefly in memory), keeping perception inside the conceptual "space of reasons". 3. *Kelly’s Rejoinder (2001)*: True concept possession requires the *re-identification condition* (recognizing "that shade" again across contexts/time); empirical psychophysics shows humans *cannot* reliably re-identify exact finely-grained hues seconds after the sample vanishes—therefore McDowell’s "that shade" fails the minimum condition for being a concept!',
    nuanceAndEdgeCases:
      'Note also *situational context-dependence* (Kelly’s second argument): the exact perceived shade of a chip depends holistically on surrounding lighting/background contrast, making it inseparable from the current perceptual context in a way *recombinable concepts* (Evans’s Generality Constraint) cannot be.',
    argueAndTeachPlaybook:
      'Walk the 3-turn chess match in order: (1) Peacocke/Evans: Fineness of grain beats word concepts; (2) McDowell: *"That shade"* demonstrative saves conceptualism; (3) Kelly: *No re-identification stability* + *context-dependence* destroys demonstrative concepts!',
    researchFrontierGap:
      'Parallels continuous latent embeddings vs. discrete tokenized vocabularies in modern multimodal AI: continuous high-dimensional perceptual latents retain fine-grained discriminability lost when quantized into discrete language/codebook tokens (*VQ-VAE* bottlenecks).',
    linkedConceptIds: ['non-conceptual-content', 'state-vs-content-nonconceptualism', 'bermudez-thinking-without-words'],
    linkedSuiteIds: ['mind-intentionality-representation', 'mind-consciousness-qualia-self'],
    primarySource: 'John McDowell, Mind and World (1994), Lecture III; Sean D. Kelly, "Demonstrative Concepts and Experience" (Philosophical Review, 2001)',
    recallAnchor: 'Red-41 vs. Red-42 → McDowell plays "that shade" → Kelly kills it with the *re-identification failure* test.',
  },
  {
    id: 'state-vs-content-nonconceptualism',
    name: 'State vs. Content Non-Conceptualism (Heck & Speaks)',
    tier: 'Expert',
    subfield: 'metacognition-rationality-animal',
    plainEnglishIntro:
      'Start Here: Wait—when philosophers say perception is "non-conceptual," do they mean perception carries a weird *alien kind of non-propositional map* instead of concepts? Or could perception carry ordinary truth-evaluable content, just *without requiring you to own the concepts* to be in that state?',
    definition:
      'Richard Heck’s (2000) and Jeff Speaks’s (2005) crucial distinction between *Content Non-Conceptualism* (perceptual experiences have a fundamentally different *kind of content*—e.g., Peacocke’s spatial scenarios or analog maps—whose constituents are not Fregean/Russellian concepts) and *State Non-Conceptualism* (a mental state is non-conceptual iff a subject can be in that state without possessing the concepts required to specify its correctness conditions).',
    intuitiveAnalogy:
      'Compare *what’s written in a book* vs. *whether you can read it*: Content Non-Conceptualism says perception is written in a completely different *alphabet* (analog maps vs. words); State Non-Conceptualism says even if it specifies the same fact, you don’t have to pass a *vocabulary test* to see it!',
    mechanism:
      'Heck (2000) noticed that standard arguments like *Fineness of Grain* and *Infant/Animal Perception* directly prove only *State Non-Conceptualism*: a baby can visually represent a red cube without possessing the concepts RED or CUBE. To prove *Content Non-Conceptualism*, one must give an independent structural argument (e.g., perception is *iconic/analog* and lacks *predicative syntactic structure* or Evans’s *Generality Constraint*, as argued by Heck 2007 and Bermúdez). Conversely, *Russellian State Non-Conceptualists* (Tye, Speaks) hold that beliefs and perceptions can share the *very same Russellian world-involving propositions* (objects + properties), differing only in whether the *state* demands concept mastery!',
    nuanceAndEdgeCases:
      'Why does this matter? Because McDowell’s famous *Epistemic Argument* ("how can perception rationally justify belief if its content isn’t conceptual/propositional?") hits *Content Non-Conceptualism* much harder than *State Non-Conceptualism*! If perception has propositional accuracy conditions *without* requiring the perceiver to possess the concepts (State View), justifying belief looks far less mysterious—though Heck argues even *Content* non-conceptualists bridge perception to belief via concept-deployment rules.',
    argueAndTeachPlaybook:
      'Always ask at the start of any NCC discussion: "Do you mean *Content View* (two kinds of content: analog vs. conceptual) or *State View* (one kind of content, two kinds of possession requirement)?" This single move instantly elevates any seminar paper to expert level.',
    researchFrontierGap:
      'Directly maps to neuro-symbolic AI & VLM architectures: do visual encoders pass *iconic non-propositional feature tensors* (Content View) to language decoders, or *concept-free world-state propositions* (State View)?',
    linkedConceptIds: ['non-conceptual-content', 'fineness-of-grain-mcdowell-kelly', 'bermudez-thinking-without-words'],
    linkedSuiteIds: ['mind-intentionality-representation', 'ai-foundations-semantics'],
    primarySource: 'Richard G. Heck, "Nonconceptual Content and the ‘Space of Reasons’" (Philosophical Review, 2000); Jeff Speaks (2005)',
    recallAnchor: 'Content View = different *stuff* inside (maps vs. propositions); State View = don’t need to *own* the concepts to see it.',
  },
  {
    id: 'bermudez-thinking-without-words',
    name: 'Bermúdez’s Thinking Without Words & Intentional Ascent',
    tier: 'Advanced',
    subfield: 'metacognition-rationality-animal',
    plainEnglishIntro:
      'Start Here: Can a chimpanzee or human baby reason logically ("if the leopard isn’t in the tree, it must be in the bush") without speaking a single word? José Luis Bermúdez says *yes* to first-order world reasoning—and *no* to thinking about thoughts themselves!',
    definition:
      'José Luis Bermúdez’s non-linguistic rationality framework (*Thinking Without Words*, 2003): non-linguistic animals and pre-verbal infants perform genuine practical and inferential reasoning over *non-conceptual perceptual contents* via *proto-logic* (grasping *contraries*, *proto-conditionals*, and *success semantics*), whereas *intentional ascent*—thinking *about* thoughts as truth-evaluable representations—requires public natural language.',
    intuitiveAnalogy:
      'A wolf can reason practically about the forest ("either the deer went left or right; not left → go right!"), yet only a creature with words can step back onto a balcony and inspect its own thoughts ("I currently *believe* it went right, though my evidence is weak").',
    mechanism:
      'How do you get negation and conditional reasoning without linguistic truth-functional operators (`¬`, `→`)? Bermúdez uses *contraries* grounded in perception/action (e.g., "absent vs. present", "safe vs. dangerous", *success semantics* where desire-satisfaction fixes truth-conditions of belief-like maps) and *proto-conditionals* tracking causal affordances ("if A happens, then B"). However, *higher-order / metarepresentational thought* (*intentional ascent*) requires representing a proposition *as an object of thought*—which Bermúdez argues is cognitively possible only by embedding public language sentences inside representational vehicles.',
    nuanceAndEdgeCases:
      'Critics (Carruthers; Andrews; Lurz) press Bermúdez from both sides: (1) Behaviorists/associative skeptics question whether "proto-conditionals" are truly inferential rather than conditioned expectations; (2) Comparative cognitive scientists (Call & Tomasello; Krupenye et al. 2016 ape anticipatory-looking false-belief studies!) challenge Bermúdez’s claim that *intentional ascent* (attributing beliefs) strictly requires public language!',
    argueAndTeachPlaybook:
      'Highlight Bermúdez’s neat boundary line: *World-directed reasoning* (proto-logic + success semantics) = possible *without* words; *Thought-directed reasoning* (*intentional ascent* / metacognition / belief evaluation) = requires *public language*!',
    researchFrontierGap:
      'Central to 2023–2026 comparative AI & animal debates: Buckner (*From Deep Learning to Rational Machines*, 2024) argues non-linguistic deep neural networks achieve genuine *Bermúdezian non-conceptual abstraction* over world affordances without linguistic syntax, while Krupenye-style nonverbal Theory-of-Mind tasks probe whether apes achieve intentional ascent without speech.',
    linkedConceptIds: ['non-conceptual-content', 'andrews-folk-animal-psychology', 'animal-metacognition-carruthers-proust'],
    linkedSuiteIds: ['mind-intentionality-representation', 'ai-foundations-semantics'],
    primarySource: 'José Luis Bermúdez, Thinking Without Words (Oxford UP, 2003)',
    recallAnchor: 'Animals DO world-directed *proto-logic* without speech; *intentional ascent* (thoughts about thoughts) needs language.',
  },
  {
    id: 'morgans-canon-cladistic-parsimony',
    name: 'Morgan’s Canon vs. Sober’s Cladistic Parsimony & Anthropodenial',
    tier: 'Intermediate',
    subfield: 'metacognition-rationality-animal',
    plainEnglishIntro:
      'Start Here: For over a century, comparative psychologists treated "Morgan’s Canon" as an iron rule: *always pick the dumbest, lowest explanation for any animal behavior*. Philosopher of biology Elliott Sober proved that evolutionary trees sometimes make the *simpler, smarter* shared explanation more parsimonious!',
    definition:
      'The methodological debate pitting *Morgan’s Canon* (C. Lloyd Morgan 1894: never attribute a higher psychical faculty if a lower one suffices) against *Elliott Sober’s Cladistic Parsimony* (2005) and *Frans de Waal’s anti-Anthropodenial* critique (1999): when two closely related species (humans and chimpanzees) display homologous social/cognitive behavior, evolutionary parsimony often favors a *single shared ancestral cognitive trait* over inventing a separate, complex associative workaround just to keep animals "low".',
    intuitiveAnalogy:
      'Suppose both you and your sibling smile when happy. Saying "humans smile out of joy, whereas my sibling is just running a weird unconscious jaw-twitch algorithm" isn’t *parsimonious*—it invents two mechanisms where common ancestry predicts one!',
    mechanism:
      'Morgan originally meant his Canon as a *heuristic against naive anecdotal anthropomorphism* (like George Romanes’s Victorian tales of grieving dogs), explicitly adding a caveat allowing higher faculties where evidence warrants. Yet 20th-century behaviorists hardened it into asymmetric skepticism. Sober (2005) applies *phylogenetic cladistic parsimony*: given common descent, positing *trait T* in the shared ancestor requires **1 evolutionary change**, whereas denying T in chimps and positing an ad-hoc lower associative proxy requires **2 independent evolutionary changes**—reversing Morgan’s bias!',
    nuanceAndEdgeCases:
      'Careful! Sober is NOT saying anthropomorphism is always right! Cladistic parsimony favors shared *higher* cognition *only when* behavioral/neuroanatomical homology supports a shared mechanism rather than convergent superficial similarity (*analogy*, as in octopuses or corvids, where phylogenetic distance prevents simple human-homology shortcuts and Meketa 2014 / Fitzpatrick 2008 emphasize *evidentialism* over *a priori* canons).',
    argueAndTeachPlaybook:
      'Always contrast **Anthropomorphism** (projecting human traits onto non-humans without warrant) with **Anthropodenial** (Frans de Waal: stubbornly blinding ourselves to shared evolutionary mental traits between humans and other primates). Show how Sober’s cladistic argument defeats *blind* Morgan’s-Canon conservatism.',
    researchFrontierGap:
      'Directly informs 2024–2026 *AI anthropomorphism vs. AI anthropodenial* debates (e.g., Shanahan, Schwitzgebel, Andrews & Birch): since LLMs lack *shared biological ancestry* with humans, Sober’s cladistic parsimony does NOT carry over to silicon—meaning we need *non-phylogenetic* architectural diagnostics!',
    linkedConceptIds: ['andrews-folk-animal-psychology', 'animal-metacognition-carruthers-proust', 'bermudez-thinking-without-words'],
    linkedSuiteIds: ['ai-ethics-responsibility-welfare', 'neuro-consciousness-agency'],
    primarySource: 'C. Lloyd Morgan (1894); Elliott Sober, "Comparative Psychology Meets Evolutionary Biology" (2005); Frans de Waal (1999)',
    recallAnchor: 'Blind Morgan’s Canon invents 2 mechanisms where 1 shared ancestor suffices; Cladistic Parsimony ≠ blind anthropodenial.',
  },
  {
    id: 'andrews-folk-animal-psychology',
    name: 'Andrews’s Folk Animal Psychology vs. Behavior-Reading',
    tier: 'Intermediate',
    subfield: 'metacognition-rationality-animal',
    plainEnglishIntro:
      'Start Here: Do chimpanzees predict what another chimp will do by silently computing "Chimp B *believes* the banana is behind the rock"? Critics say maybe chimps just track visible posture cues ("behavior-reading"). Kristin Andrews suggests a brilliant third option: *Folk Animal Psychology*—social minds predict each other using traits, emotions, norms, and goals without full belief-attribution!',
    definition:
      'Kristin Andrews’s *Folk Animal Psychology* (*Do Apes Read Minds?*, 2012; *The Animal Mind*, 2020): social cognition is *pluralistic*—rather than facing a binary choice between full propositional *belief-desire mindreading* and mindless *associative behavior-reading* (Povinelli & Vonk’s "logical problem"), animals (and humans!) predict behavior largely via *non-propositional attributions* of emotions, personality traits, social roles, norms, and teleological goals.',
    intuitiveAnalogy:
      'When you cross the street in front of an aggressive driver, you don’t derive a formal syllogism about their *beliefs*; you read "impatient jerk rushing a yellow light!"—using personality traits, emotional tone, and situational norms.',
    mechanism:
      'Daniel Povinelli & Jennifer Vonk (2003, 2004) posed the *Logical Problem* for standard false-belief/gaze-following ape studies (like Hare, Call & Tomasello’s dominant-chimp food competition): every observable behavioral marker used to infer "he *sees* the food" can equally be learned as a behavioral rule ("if eyes are unobstructed toward food, chimp approaches"). Andrews breaks this stalemate in two ways: (1) Showing *human* folk psychology itself rarely computes explicit belief-desire syllogisms, relying instead on *trait, emotion, norm, and story* tracking; (2) Offering *experiential/goggles* paradigms (where an ape wears opaque vs. transparent goggles itself first) and *pluralistic social cognition* benchmarks.',
    nuanceAndEdgeCases:
      'Crucial update: Krupenye et al. (2016, *Science*) used anticipatory eye-tracking in apes watching King-Kong–style false-belief videos, finding apes anticipate where an actor *falsely believes* an object is hidden—suggesting at least *implicit* belief-tracking even before language, though behavior-reading skeptics (Heyes 2017) still debate submentalizing/novel-cue explanations.',
    argueAndTeachPlaybook:
      'Lay out the 3-way map: (1) *Propositional Belief-Desire Mindreading* (classic Sally-Anne ToM); (2) *Povinelli/Heyes Pure Behavior-Reading* (strictly surface cues); (3) *Andrews’s Pluralistic Folk Psychology* (emotions, traits, norms, goals—genuinely *mentalistic*, yet not reducible to propositional belief syllogisms!).',
    researchFrontierGap:
      'Shapes 2024–2026 comparative LLM Theory-of-Mind benchmarks (Kosinski, Ullman, Sap): when an LLM passes text Sally-Anne false-belief tests yet fails trivial perturbations (transparent boxes!), is it running *surface text-pattern "behavior-reading"* rather than genuine mental-state modeling?',
    linkedConceptIds: ['morgans-canon-cladistic-parsimony', 'animal-metacognition-carruthers-proust', 'mindreading-is-prior-opacity'],
    linkedSuiteIds: ['ai-agency-agi-limits', 'ai-ethics-responsibility-welfare'],
    primarySource: 'Kristin Andrews, Do Apes Read Minds? (MIT Press, 2012) & The Animal Mind (2020); Povinelli & Vonk (2004)',
    recallAnchor: 'False dichotomy broken: neither pure propositional syllogisms nor blind behaviorism—social minds read *traits, emotions & norms*.',
  },
  {
    id: 'mindreading-is-prior-opacity',
    name: 'Carruthers’s Opacity of Mind (Mindreading-Is-Prior)',
    tier: 'Expert',
    subfield: 'metacognition-rationality-animal',
    plainEnglishIntro:
      'Start Here: Common sense says you know your own beliefs directly from the inside ("I just *look inside* and see what I think"), and then guess other people’s minds by analogy. Peter Carruthers flips this completely upside down: *you read your own mind the exact same way you read others’ minds*—by interpreting your own behavior and inner speech!',
    definition:
      'Peter Carruthers’s *Interpretive Sensory-Access (ISA) / Mindreading-Is-Prior Theory* (*The Opacity of Mind*, 2011): humans have *no direct introspective access* to their own propositional attitudes (beliefs, desires, intentions); instead, our single evolved *mindreading faculty* turns inward and infers our own thoughts by reading *sensory evidence*—our overt behavior, bodily posture, emotional arousal, visual imagery, and *inner speech*—exactly as it interprets other agents.',
    intuitiveAnalogy:
      'You don’t have a direct fiber-optic cable to your own belief vault. When someone asks "Do you still want dessert?", you listen to your inner voice, feel your stomach, notice your eyes lingering on the cake, and *interpret* yourself: "Guess I want cake!"',
    mechanism:
      'Carruthers relies on split-brain confabulation (Gazzaniga), Nisbett & Wilson’s (1977) choice-blindness/confabulation studies (choosing between identical nylon stockings and inventing reasons), and cognitive-dissonance shifts to argue introspection of *attitudes* is an illusion: only *sensory/perceptual states* (images, feelings, inner phonological speech) enter the Global Workspace. The Mindreading faculty reads those sensory cues—giving *direct* access to sensory experiences (*transparency* of sensory states) while rendering propositional *attitudes* (*beliefs/judgments*) *opaque* and *interpretive*!',
    nuanceAndEdgeCases:
      'Watch this subtle trap! Carruthers does NOT say all mental states are opaque—he says *sensory/affective states* (seeing red, feeling pain, hearing inner speech) ARE directly accessible via global broadcasting; ONLY *non-sensory propositional attitudes* (beliefs, desires, decisions) lack direct inner-sense introspection! Critics (Goldman, Nichols & Stich, Brie Gertler) object that first-person belief avowals are far too fast, effortless, and accurate when inner speech is absent to be purely third-person self-interpretation.',
    argueAndTeachPlaybook:
      'Connect *Opacity of Mind* directly to *Animal Metacognition*: because Carruthers thinks genuine self-attribution of beliefs/uncertainty *depends* on a Mindreading faculty (Mindreading-Is-Prior), he predicts that species lacking robust Mindreading also lack *metarepresentational metacognition*—explaining his Type-1 skepticism about macaque opt-out tests!',
    researchFrontierGap:
      'Remarkably predictive of 2023–2026 LLM "self-report" studies (Lindsay, Binder et al. on LLM *introspection* vs. *self-interpretation*): when asked *why* it answered X, an LLM frequently *confabulates* plausible post-hoc rationales from its own generated tokens—behaving just like Carruthers’s *Interpretive Sensory-Access* self-interpreter!',
    linkedConceptIds: ['animal-metacognition-carruthers-proust', 'carruthers-frugal-modules', 'andrews-folk-animal-psychology'],
    linkedSuiteIds: ['neuro-self-psychiatry', 'mind-consciousness-qualia-self', 'ai-foundation-interpretability'],
    primarySource: 'Peter Carruthers, The Opacity of Mind: An Integrative Theory of Self-Knowledge (Oxford UP, 2011)',
    recallAnchor: 'Sensory cues & inner speech = transparent; Beliefs & desires = opaque → Mindreading turns inward to interpret you!',
  },
];
