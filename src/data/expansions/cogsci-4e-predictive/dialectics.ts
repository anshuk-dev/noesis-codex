import type { ArgumentReconstruction, ConceptualChain } from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-gibson-to-sensorimotor-rec',
    title: 'From Gibsonian Affordances to Sensorimotor & Radical Enactivism',
    subfield: 'embodied-enactive-cognition',
    arcSummary:
      'Traces the anti-representationalist line from J. J. Gibson’s direct pickup of ecological invariants through Brooks’ situated robots and O’Regan–Noë’s sensorimotor contingencies to Hutto–Myin’s Radical Enactivism.',
    synthesisTakeaway:
      'Each step strips away internal world-reconstruction further—until Radical Enactivism eliminates semantic content from basic minds entirely, triggering Clark & Toribio’s representation-hungry challenge.',
    linkedConceptIds: [
      'ecological-affordances-direct-perception',
      'subsumption-architecture-brooks',
      'sensorimotor-contingency-theory',
      'radical-enactivism-rec',
      'representation-hungry-cognition',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Ecological Direct Perception',
        thinkerOrText: 'J. J. Gibson, The Ecological Approach to Visual Perception (1979)',
        claim: 'The ambient optic array already carries rich spatio-temporal invariants specifying affordances directly, bypassing mental snapshot reconstruction.',
        transitionWhy: 'Left open how neural/motor hardware implements active exploration without central maps.',
      },
      {
        stepNumber: 2,
        label: 'Behavior-Based Situated Robotics',
        thinkerOrText: 'Rodney Brooks, "Intelligence Without Representation" (1991)',
        claim: 'Parallel sensor-to-actuator subsumption layers ("the world is its own best model") navigate messy real environments without symbolic world models.',
        transitionWhy: 'Inspired philosophers of consciousness to ask if *vision itself* works by active exploratory know-how rather than inner pictures.',
      },
      {
        stepNumber: 3,
        label: 'Sensorimotor Contingency Theory',
        thinkerOrText: 'O’Regan & Noë (2001); Alva Noë, Action in Perception (2004)',
        claim: 'Visual phenomenology consists in skillful mastery of how sensory stimulation varies lawfully under bodily movement.',
        transitionWhy: 'Still relied on talk of "practical knowledge"—prompting purists to purge *all* truth-apt content from basic cognition.',
      },
      {
        stepNumber: 4,
        label: 'Radical Enactivism vs. Representation-Hungry Limits',
        thinkerOrText: 'Hutto & Myin (2013, 2017) vs. Clark & Toribio (1994)',
        claim: 'REC strips basic minds of all semantic content, reserving truth conditions for linguistic culture—clashing head-on with absent/counterfactual reasoning.',
        transitionWhy: 'Sets the defining 2020s research frontier: can dynamic/predictive models bridge basic coupling and abstract thought?',
      },
    ],
  },
  {
    id: 'chain-autopoiesis-to-participatory',
    title: 'From Metabolic Autopoiesis to Participatory Social Sense-Making',
    subfield: 'embodied-enactive-cognition',
    arcSummary:
      'Follows the biological branch of Enactivism from cellular self-production to Di Paolo’s graded adaptivity and De Jaegher–Di Paolo’s emergent social interactionism.',
    synthesisTakeaway:
      'Biological normativity (mattering) scales upward from precarious cellular metabolism to interpersonal interactive dynamics without passing through Cartesian theory-of-mind.',
    linkedConceptIds: [
      'enactivism-autopoiesis',
      'structural-coupling-co-determination',
      'sense-making-adaptivity',
      'participatory-sense-making',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Autopoietic Autonomy',
        thinkerOrText: 'Maturana & Varela (1980); Varela, Thompson & Rosch (1991)',
        claim: 'Living cells continuously regenerate their own components and membrane boundaries through structural coupling with a milieu.',
        transitionWhy: 'Bare autopoiesis was binary (alive vs. dead) and could not yet explain graded teleological norms.',
      },
      {
        stepNumber: 2,
        label: 'Adaptivity & Biological Sense-Making',
        thinkerOrText: 'Ezequiel Di Paolo (2005); Evan Thompson, Mind in Life (2007)',
        claim: 'Monitoring virtual tendencies toward/away from viability boundaries turns neutral physical gradients into normative food/danger meanings.',
        transitionWhy: 'Once individual organisms are sense-makers, what happens when two autonomous sense-makers encounter each other?',
      },
      {
        stepNumber: 3,
        label: 'Participatory Sense-Making',
        thinkerOrText: 'Hanne De Jaegher & Ezequiel Di Paolo (2007)',
        claim: 'Coordinated embodied interaction generates an autonomous social dynamic that co-shapes meaning between people directly.',
        transitionWhy: 'Challenges solitary mindreading (Theory-Theory / Simulation Theory) across developmental and second-person neuroscience.',
      },
    ],
  },
  {
    id: 'chain-three-waves-extended-mind',
    title: 'The Three Waves of Extended Mind Theory',
    subfield: 'extended-embedded-mind',
    arcSummary:
      'Maps the evolution of Extended Mind from Clark & Chalmers’ 1998 functional Parity Principle (Wave 1) to Menary & Sutton’s Complementarity/Exograms (Wave 2) and Kirchhoff–Kiverstein’s Dynamic Predictive Boundaries (Wave 3).',
    synthesisTakeaway:
      'Critics’ attacks on Parity forced Extended Mind theorists to shift from "notebooks mimic brains" to "tools extend minds precisely by doing what brains cannot."',
    linkedConceptIds: [
      'extended-mind-parity-principle',
      'trust-and-glue-criteria',
      'mark-of-the-cognitive',
      'second-wave-cognitive-integration',
      'engrams-vs-exograms',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Wave 1: Parity Principle & Trust-and-Glue',
        thinkerOrText: 'Andy Clark & David Chalmers, "The Extended Mind" (1998)',
        claim: 'Otto’s notebook counts as standing belief because it plays roughly the same functional role as Inga’s biological recall.',
        transitionWhy: 'Critics (Adams & Aizawa, Rupert) attacked paper-vs-neuron differences (no forgetting curves, derived ink marks).',
      },
      {
        stepNumber: 2,
        label: 'Wave 2: Complementarity & Cognitive Integration',
        thinkerOrText: 'Richard Menary (2007); John Sutton (2010)',
        claim: 'External exograms extend cognition precisely because they are *dissimilar* from biological engrams—offering static durability and re-inspectability integrated via learned practices.',
        transitionWhy: 'Still sometimes presupposed fixed inner-vs-outer boundaries waiting to be bridged.',
      },
      {
        stepNumber: 3,
        label: 'Wave 3: Flexible, Scaffolded & Predictive Boundaries',
        thinkerOrText: 'Kim Sterelny (2010/2012); Kirchhoff & Kiverstein (2019)',
        claim: 'Cognitive boundaries are dynamically soft-assembled across nested cultural niches and multi-scale Markov blankets.',
        transitionWhy: 'Frames 2020s debates over generative AI co-pilots, neural implants, and epistemic pollution.',
      },
    ],
  },
  {
    id: 'chain-externalism-pushback-loop',
    title: 'Active Externalism vs. Coupling-Constitution & Embedded Conservatism',
    subfield: 'extended-embedded-mind',
    arcSummary:
      'Traces the dialectical standoff between Clark & Chalmers’ Active Externalism and the internalist counter-offensive by Adams–Aizawa and Robert Rupert.',
    synthesisTakeaway:
      'Both camps agree on the empirical importance of external tools—making the deadlock turn strictly on constitutive metaphysics and the Mark of the Cognitive.',
    linkedConceptIds: [
      'active-vs-passive-externalism',
      'epistemic-vs-pragmatic-action',
      'coupling-constitution-fallacy',
      'mark-of-the-cognitive',
      'embedded-vs-extended-cognition',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Active Externalism & Epistemic Action',
        thinkerOrText: 'Kirsh & Maglio (1994); Clark & Chalmers (1998)',
        claim: 'Live external manipulations (Tetris rotation, Otto’s notebook) function inside the ongoing cognitive loop.',
        transitionWhy: 'Internalists warn against sliding from "causally helpful" to "literally mental".',
      },
      {
        stepNumber: 2,
        label: 'Coupling-Constitution & Mark of the Cognitive',
        thinkerOrText: 'Adams & Aizawa (2001, 2008)',
        claim: 'Equating causal coupling with cognitive constitution is a fallacy; paper lacks non-derived content and neural memory laws.',
        transitionWhy: 'Clark replies that *systems*—not isolated components—bear cognition, shifting the burden to explanatory parsimony.',
      },
      {
        stepNumber: 3,
        label: 'Embedded Conservatism (HEMC)',
        thinkerOrText: 'Robert Rupert (2004, 2009)',
        claim: 'Keep cognition organism-bound while recognizing tight causal scaffolding—preserving unified psychological natural kinds.',
        transitionWhy: 'Motivates Second-Wave integration and Sterelny’s multidimensional scaffolding spectrum.',
      },
    ],
  },
  {
    id: 'chain-helmholtz-to-active-inference',
    title: 'From Helmholtzian Unconscious Inference to Friston’s Active Inference',
    subfield: 'predictive-processing-fep',
    arcSummary:
      'Traces how 19th-century Helmholtzian perception-as-inference evolved through Rao & Ballard’s cortical predictive coding into Friston’s unified Free Energy Principle.',
    synthesisTakeaway:
      'Predictive Processing transforms Helmholtz’s passive perceptual detective into Active Inference: organisms both update beliefs to match senses AND move muscles to fulfill predictions.',
    linkedConceptIds: [
      'predictive-processing-hierarchical',
      'variational-free-energy-surprisal',
      'free-energy-principle-active-inference',
      'precision-weighting-neuromodulation',
      'expected-free-energy-epistemic-foraging',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Hierarchical Predictive Coding',
        thinkerOrText: 'Helmholtz (1867) → Rao & Ballard (1999)',
        claim: 'Higher visual areas send top-down predictions downward; only residual mismatch (prediction error) ascends.',
        transitionWhy: 'Explained visual cortex receptive fields, yet left *action*, *attention*, and *biological survival* ununified.',
      },
      {
        stepNumber: 2,
        label: 'Variational Free Energy & Precision Weighting',
        thinkerOrText: 'Karl Friston (2005, 2010)',
        claim: 'Variational Free Energy bounds sensory surprisal, while precision gain (`Π`) dynamically weights error vs. priors via neuromodulators.',
        transitionWhy: 'Still needed a mechanism explaining how predictions physically drive bodily movement.',
      },
      {
        stepNumber: 3,
        label: 'Active Inference & Expected Free Energy',
        thinkerOrText: 'Friston et al. (2015); Parr, Pezzulo & Friston (2022)',
        claim: 'Motor commands dissolve into proprioceptive predictions fulfilled by spinal reflexes, while `G(π)` unifies epistemic curiosity and pragmatic goals.',
        transitionWhy: 'Ignites the fierce philosophical clash between Hohwy’s internalism and Clark/Bruineberg’s 4E situatedness.',
      },
    ],
  },
  {
    id: 'chain-seclusion-vs-skilled-grip',
    title: 'The Markov Blanket Civil War: Cranial Seclusion vs. Skilled Intentionality',
    subfield: 'predictive-processing-fep',
    arcSummary:
      'Maps the interpretive battle over what Friston’s equations mean philosophically: Hohwy’s secluded skull-scientist vs. Clark’s extended surfing vs. Bruineberg–Kiverstein’s ecological grip.',
    synthesisTakeaway:
      'Identical Bayesian mathematics supports radically opposed philosophies of mind depending on whether Markov blankets are drawn at the skull or dynamically across organism–environment couplings.',
    linkedConceptIds: [
      'markov-blanket-self-evidencing',
      'cranial-seclusion-vs-extended-pp',
      'action-oriented-predictive-processing',
      'skilled-intentionality-framework',
      'dark-room-problem',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Helmholtzian Cranial Seclusion',
        thinkerOrText: 'Jakob Hohwy, The Predictive Mind (2013) & "The Self-Evidencing Brain" (2016)',
        claim: 'The sensory-motor Markov blanket seals brain states off from external causes, making the brain an internal hypothesis-testing inferrer.',
        transitionWhy: '4E theorists argue this smuggles Neo-Cartesian internalism back into computational neuroscience.',
      },
      {
        stepNumber: 2,
        label: 'Action-Oriented & Extended PP',
        thinkerOrText: 'Andy Clark, Surfing Uncertainty (2016) & "Busting Out" (2017)',
        claim: 'Frugal generative models offload complexity onto bodily loops and external artifacts, extending nested Markov blankets beyond the skull.',
        transitionWhy: 'Ecological enactivists push even harder: why keep "internal scientist/representation" metaphors at all?',
      },
      {
        stepNumber: 3,
        label: 'Skilled Intentionality & The Blanket Critique',
        thinkerOrText: 'Bruineberg, Kiverstein & Rietveld (2018); Bruineberg et al. (BBS, 2022)',
        claim: 'The anticipating brain is not a scientist—it tunes into affordances for optimal grip, and Markov blankets are analyst-chosen tools, not skull walls.',
        transitionWhy: 'Leaves the 2020s frontier: reconciling mathematical Active Inference with non-representational ecology and falsifiability.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-gibson-direct-perception',
    title: 'Gibson’s Ecological Invariant Argument Against Retinal Reconstruction',
    subfield: 'embodied-enactive-cognition',
    proponent: 'J. J. Gibson',
    sourceWork: 'The Ecological Approach to Visual Perception (1979)',
    premises: [
      'P1: Classical Helmholtzian/computational vision assumes sensory input is an impoverished, ambiguous static 2D retinal snapshot requiring unconscious inferential enrichment.',
      'P2: For an active, moving animal embedded in a textured terrestrial world, the ambient optic array contains rich, law-governed higher-order invariants (e.g., optical expansion rate `τ` for time-to-contact, horizon-ratio scaling).',
      'P3: These relational invariants uniquely specify environmental affordances (climbability, catchability, collision time) without ambiguous intermediate gaps.',
    ],
    bridgeRule: 'Sufficiency of Ecological Information in the Moving Optic Array → No inferential step needed to construct 3D world-models from scratch.',
    conclusion: 'Visual perception of affordances is direct informational pickup by a moving organism, not indirect inferential reconstruction.',
    steelmanVersion:
      'Gibson does not claim the optic nerve lacks complex neural resonance! He denies *epistemic/computational mediation* (inferring 3D objects from meaningless 2D pixel cues), proposing instead that neural systems *resonate* directly to movement-revealed invariants.',
    classicObjection:
      'Fodor & Pylyshyn (1981): How can an organism detect *higher-order invariants* (like time-to-contact or "mailbox-ness") without internal computational mechanisms that extract, combine, and represent local features—and how does direct pickup handle perceptual illusions in static dark rooms?',
    counterReply:
      'Ecological psychologists (Turvey, Shaw, Chemero 2009) distinguish *causal physical transduction* (which needs complex neural dynamics) from *epistemic inference* (evaluating representational premises); illusions occur precisely when artificial lab conditions strip away natural exploratory movement.',
    seminarDebateMove:
      'Ask the computationalist: "Why did your theory start with a *frozen eyeball* in a head-clamp instead of a walking animal? Freeing the head transforms an impossible 2D inverse problem into direct optic-flow pickup!"',
    teachingAnalogy:
      'A baseball outfielder doesn’t compute quadratic gravity equations from two static photos—they run to cancel optical vertical acceleration directly.',
  },
  {
    id: 'arg-oregan-noe-smct',
    title: 'O’Regan & Noë’s Sensorimotor Contingency Argument for Active Vision',
    subfield: 'embodied-enactive-cognition',
    proponent: 'J. Kevin O’Regan & Alva Noë',
    sourceWork: '"A Sensorimotor Account of Vision and Visual Consciousness" (BBS, 2001)',
    premises: [
      'P1: If vision consisted in constructing a rich, high-resolution internal picture of the scene inside visual cortex, sudden large changes in unattended parts of a scene would immediately mismatch the internal picture and pop out.',
      'P2: Change-blindness and inattentional-blindness experiments demonstrate that observers routinely miss massive global scene alterations during flickers or saccades, noticing only what they actively probe.',
      'P3: Meanwhile, tactile-vision substitution (TVSS) acquires spatial visual-like phenomenology *if and only if* the user actively moves the camera and masters lawful visual sensorimotor contingencies.',
    ],
    bridgeRule: 'Failure of Internal Snapshot Model + Sufficiency of Active Contingency Mastery → Seeing is skillful world-probing, not inner picturing.',
    conclusion: 'Visual experience is constituted by an agent’s ongoing practical mastery of sensorimotor contingencies ("using the world as an outside memory").',
    steelmanVersion:
      'O’Regan & Noë carefully allow *transient, coarse neural representations* while denying the "grand illusion" of a unified, metric inner screen; perceptual presence ("seeing the whole tomato, even its back") consists in implicit readiness for how movement would reveal hidden sides.',
    classicObjection:
      'Ned Block & Jesse Prinz: Locked-in paralyzed patients or vivid REM dreamers experience intense visual phenomenology with zero ongoing motor output—proving neural cortical activity, not active bodily probing, suffices for visual consciousness!',
    counterReply:
      'Noë (2004, 2009) replies that SMCT requires *implicit practical mastery (dispositional know-how)* acquired through prior sensorimotor history, not frantic constant motion at every millisecond—though critics charge this retreat blurs active SMCT back toward dispositional neural representation.',
    seminarDebateMove:
      'Use *Bach-y-Rita’s TVSS* to trap dualists and snapshot-theorists alike: "The exact same skin buzzers feel like a tickle when passive, yet transform into a 3D looming ball the moment *you* control the camera’s zoom and pan!"',
    teachingAnalogy:
      'Your fridge light isn’t always on—it turns on instantaneously whenever you pull the handle. Visual detail feels "all there" because a rapid eye flick fetches any detail on demand.',
  },
  {
    id: 'arg-hutto-myin-hard-problem-content',
    title: 'Hutto & Myin’s Hard Problem of Content Against Basic Representation',
    subfield: 'embodied-enactive-cognition',
    proponent: 'Daniel D. Hutto & Erik Myin',
    sourceWork: 'Radicalizing Enactivism (MIT Press, 2013)',
    premises: [
      'P1: Genuine mental representations essentially possess *semantic content*—conditions of truth, accuracy, or satisfaction capable of being *false/misrepresenting*.',
      'P2: Naturalistic reductions of basic cognition (e.g., Fodorian asymmetric causal covariance or Dretskean informational tracking) establish only *nomic covariation* ("smoke covaries with fire"), which carries zero normativity or falsity.',
      'P3: Attempts to add normativity via evolutionary teleosemantics (Millikan) explain biological *adaptive fitness*, which still underdetermines determinate truth-conditions ("fly" vs. "small dark moving dot") without observer projection.',
    ],
    bridgeRule: 'Covariance ≠ Semantic Content (The Hard Problem of Content) → Non-linguistic basic brains lack semantic representations.',
    conclusion: 'Basic cognition is purely non-representational, extensive sensorimotor engagement; truth-apt content emerges only in socio-linguistic practices.',
    steelmanVersion:
      'REC does *not* deny that brains track patterns, modulate sensitivities, or preserve structural covariance ("information-as-covariance"); it denies only that those physical patterns possess *semantic truth-evaluability* prior to public linguistic scaffolding.',
    classicObjection:
      'Nick Shea (2018) & Andy Clark: Scientific explanations of rat hippocampal place-cell replay during rest or scrub-jay episodic caching robustly invoke *accuracy/error* relative to spatial layouts; calling this "non-contentful covariance" leaves science unable to explain offline planning errors.',
    counterReply:
      'Hutto & Myin (*Evolving Enactivism*, 2017) appeal to *re-enacted, decoupled sensorimotor habits* (*ur-intentionality* plus structural correspondence) that guide action adaptively without encoding truth-evaluable propositions.',
    seminarDebateMove:
      'Ask any teleosemanticist: "When a frog snaps at a lead BB pellet, did its neuron *falsely say* ‘there is a nutritious fly,’ or did a reliable causal reflex simply fire in an unusual environment?"',
    teachingAnalogy:
      'Tree rings accurately covary with a tree’s age, yet a drought year doesn’t make a tree ring "tell a lie"—there is physical correspondence without semantic truth or falsity.',
  },
  {
    id: 'arg-clark-chalmers-parity',
    title: 'Clark & Chalmers’ Otto’s Notebook & Parity Principle Argument',
    subfield: 'extended-embedded-mind',
    proponent: 'Andy Clark & David Chalmers',
    sourceWork: '"The Extended Mind" (Analysis, 1998)',
    premises: [
      'P1 (Parity Principle): If a part of the world functions as a process which, were it done in the head, we would have no hesitation in recognizing as part of the cognitive process, then that part of the world *is* part of the cognitive process.',
      'P2: Inga consults her biological memory inside her head to believe MoMA is on 53rd Street; Otto, who has mild Alzheimer’s, consults his constantly carried, automatically endorsed, easily accessible notebook entry saying MoMA is on 53rd Street.',
      'P3: Across functional role in guiding action, availability, and automatic endorsement, Otto’s notebook performs the exact dispositional memory role that Inga’s neural engrams perform—differing solely in spatial location (outside vs. inside skin/skull).',
    ],
    bridgeRule: 'Functional Role Parity + Skin/Skull Neutrality → External notebook entries qualify as standing dispositional beliefs.',
    conclusion: 'Cognitive processes and standing mental states (beliefs) are not all in the head; Otto’s mind extends into his notebook.',
    steelmanVersion:
      'Note that Parity is a *veil-of-ignorance heuristic against bio-chauvinism*, NOT a claim that paper molecules feel identical to neurons! Even before Otto opens his notebook at time t, his *dispositional* belief exists just as Inga’s dormant synaptic belief exists before recall.',
    classicObjection:
      'Adams & Aizawa (2001/2008) & Rupert (2004): Otto’s notebook relies on *derived* linguistic ink marks and violates biological memory laws (no primacy/recency, no spontaneous forgetting/interference), while conflating causal coupling with constitution.',
    counterReply:
      'Clark (2008, *Supersizing the Mind*) & Sutton (2010): Parity never demanded *micro-implementation identity* (only coarse functional equivalence for belief-attribution), and Second-Wave *Complementarity* turns ink-vs-neuron differences into an explanatory *virtue* rather than a bug!',
    seminarDebateMove:
      'Run the *Silicon-Chip Swap* thought experiment (Clark & Chalmers 1998): "If you accept a bio-compatible memory chip *inside* Otto’s skull, why does moving the exact same read/write interface two inches outward across the epidermis magically destroy its cognitive status?"',
    teachingAnalogy:
      'Whether a bank’s accounting ledger lives on an internal company server or a locked external backup drive linked by a dedicated bus, both equally constitute the firm’s live financial records.',
  },
  {
    id: 'arg-adams-aizawa-coupling-constitution',
    title: 'Adams & Aizawa’s Coupling-Constitution & Mark of the Cognitive Critique',
    subfield: 'extended-embedded-mind',
    proponent: 'Frederick Adams & Kenneth Aizawa',
    sourceWork: '"The Bounds of Cognition" (Philosophical Psychology, 2001; Blackwell, 2008)',
    premises: [
      'P1: To show that object X is a constitutive part of cognitive process C, it is insufficient to show that X is *causally coupled* to C or causally indispensable to C’s success (otherwise thermostats, lightbulbs, and digestive enzymes become cognitive!).',
      'P2: Genuine cognitive states require a principled **Mark of the Cognitive**: (a) non-derived (intrinsic) representational content, and (b) characteristic causal mechanisms/laws studied by cognitive psychology.',
      'P3: External tools like Otto’s notebook carry only *derived* conventional symbols and obey physical/optical dynamics rather than human memory consolidation laws.',
    ],
    bridgeRule: 'Causal Coupling ≠ Constitution + Failure on Mark of the Cognitive → Extended Mind commits the Coupling-Constitution Fallacy.',
    conclusion: 'External artifacts causally scaffold neural cognition (Embeddedness) without constituting parts of the cognitive mind itself.',
    steelmanVersion:
      'Adams & Aizawa explicitly grant that external notebooks and Tetris displays *causally transform* human problem-solving; their objection is a strict methodological demand that Extended Mind theorists offer an independent criterion distinguishing genuine *constitution* from mere *instrumental coupling*.',
    classicObjection:
      'Andy Clark (2008) & Michael Wheeler: Requiring *every spatial part* of a cognitive process to bear non-derived content independently commits the *Fallacy of Division*—individual axons or glial cells don’t carry intrinsic propositional meanings either; *Trust & Glue* + systemic functional integration already separate notebooks from thermostats!',
    counterReply:
      'Adams & Aizawa reply that axons are components inside an integrated mechanism realizing cognitive laws, whereas notebook paper sits outside any shared cognitive-nomological natural kind.',
    seminarDebateMove:
      'Challenge Adams & Aizawa on *their own* ground: "Give us an uncontroversial, non-circular account of *non-derived content* in neurons that doesn’t collapse under Fodor/Millikan/Hutto critiques—otherwise your Mark of the Cognitive fails to keep even *brains* cleanly cognitive!"',
    teachingAnalogy:
      'Boiling water requires both a stove burner and a pot of water tightly coupled together—yet the gas flame doesn’t *become* part of the H2O chemistry!',
  },
  {
    id: 'arg-sterelny-scaffolded-mind',
    title: 'Sterelny’s Scaffolded Mind & Niche-Construction Reconceptualization',
    subfield: 'extended-embedded-mind',
    proponent: 'Kim Sterelny',
    sourceWork: '"Minds: Extended or Scaffolded?" (2010) & The Evolved Apprentice (2012)',
    premises: [
      'P1: Extended Mind debates obsess over a binary boundary question ("In vs. Out of the mind?") illustrated by idiosyncratic solo artifacts like Otto’s private notebook.',
      'P2: Evolutionary and anthropological evidence shows human cognition depends pervasively on *intergenerational cognitive niche construction*—maps, apprenticeship workshops, diagnostic tools, and public norms.',
      'P3: Environmental cognitive resources vary continuously along three independent axes: *epistemic trust*, *entrenchment/individualization*, and *collective vs. individual ownership*.',
    ],
    bridgeRule: 'Multidimensional Continuity + Collective Epistemic Vulnerability → HEC is a rare extreme corner, not the general explanatory paradigm.',
    conclusion: 'Cognitive science is better served by the broader **Scaffolded Mind** framework than by binary Extended Mind boundary disputes.',
    steelmanVersion:
      'Sterelny is deeply friendly to 4E’s anti-internalist core! His point is that elevating Clark & Chalmers’ 4 Trust-and-Glue criteria into a gatekeeper makes *shared, contested, or semi-trusted cultural tools* look second-class when they actually drive human cognitive evolution.',
    classicObjection:
      'Andy Clark & Richard Menary: Studying cultural scaffolding is vital, yet metaphysics still matters when legal, psychiatric, or AI-ethics questions ask *whose belief or agency* an artifact constitutes (e.g., tampering with Otto’s notebook vs. tampering with a public library).',
    counterReply:
      'Sterelny agrees practical boundary judgments track *trust and entrenchment*, which confirms his thesis: normative and legal boundaries follow *continuous ecological vulnerability* rather than a sharp metaphysical Extended/Embedded binary.',
    seminarDebateMove:
      'Test Sterelny’s *Adversarial Niche* objection on smartphones: "Does an algorithmic social feed laced with dark patterns and misinformation deserve ‘automatic endorsement’? If not, then high-trust solo notebooks are the *exception*, not the rule of modern digital life!"',
    teachingAnalogy:
      'Asking "Is this scaffold part of the building?" misses how human cognition works like a coral reef—organisms and calcified structures co-evolve across generations.',
  },
  {
    id: 'arg-hohwy-self-evidencing-seclusion',
    title: 'Hohwy’s Markov Blanket Argument for Cranial Seclusion',
    subfield: 'predictive-processing-fep',
    proponent: 'Jakob Hohwy',
    sourceWork: 'The Predictive Mind (2013) & "The Self-Evidencing Brain" (Noûs, 2016)',
    premises: [
      'P1: Under the Free Energy Principle, any persistent adaptive system is bounded by a Markov blanket `(sensory s, active a)` rendering internal states `μ` conditionally independent of external states `η`: `P(μ | s, a, η) = P(μ | s, a)`.',
      'P2: For human cognition, the relevant sensory-motor Markov blanket resides at the nervous system’s peripheral transducers and effectors (retina, cochlea, skin receptors, motor fibers).',
      'P3: Therefore, internal cortical states never directly access hidden world causes (even Otto’s notebook!), and must infer them via internal *self-evidencing* Bayesian hypothesis-testing.',
    ],
    bridgeRule: 'Conditional Independence Across Neural Sensory Surface → Epistemic & Constitutive Cranial Seclusion.',
    conclusion: 'Predictive Processing vindicates a Neo-Helmholtzian, neurocentric internalism ("the secluded brain") rather than the Extended Mind.',
    steelmanVersion:
      'Hohwy does *not* endorse static "brain in a vat" passivity: active inference requires the brain to *move eyes and limbs* to harvest disambiguating sensory evidence—yet those limbs and notebooks remain strictly *outside* the inferential boundary being modeled.',
    classicObjection:
      'Andy Clark (2017) & Bruineberg et al. (2022): Markov blankets are *scale-free and investigator-relative* (Pearl blankets vs. Friston blankets)! You can draw a Markov blanket around a single neuron, a whole brain, *or* an organism-plus-notebook loop—so the formalism does *not* privilege the skull boundary.',
    counterReply:
      'Hohwy (2017/2018) replies that not all blankets are equally cohesive over time: the biological nervous system maintains persistent, tightly coupled, high-precision conditional independence across sleeping, waking, and changing tools—echoing Rupert’s persistence criterion.',
    seminarDebateMove:
      'Pin Hohwy on *scale-freeness*: "If a single cortical column also has its own internal Markov blanket screening it off from neighboring columns, why doesn’t your argument collapse consciousness into a single tiny column instead of the whole brain?"',
    teachingAnalogy:
      'A submarine captain locked behind steel hull sensors must infer icebergs solely from sonar blips—even if the submarine uses a robotic probe arm outside the hull.',
  },
  {
    id: 'arg-bruineberg-kiverstein-sif',
    title: 'Bruineberg, Kiverstein & Rietveld’s Ecological Critique of the "Scientist Brain"',
    subfield: 'predictive-processing-fep',
    proponent: 'Jelle Bruineberg, Julian Kiverstein & Erik Rietveld',
    sourceWork: '"The Anticipating Brain Is Not a Scientist" (Synthese, 2018)',
    premises: [
      'P1: Intellectualist PP (Hohwy) interprets variational free-energy minimization as an internal brain scientist inferring truth-apt beliefs about hidden external causes.',
      'P2: Under the Free Energy Principle, minimizing free energy actually functions to keep an *embodied organism* within viable, phenotype-congruent homeostatic regimes (*staying alive*, not truth-seeking for its own sake).',
      'P3: Staying viable requires real-time bodily engagement with *relevant affordances* (*optimal grip*), driven by felt bodily tension/disequilibrium rather than detached inner theorem-proving.',
    ],
    bridgeRule: 'Biological Viability Imperative + Embodied Precision → Generative model = ecological attunement dynamics, not secluded representation.',
    conclusion: 'Predictive Processing should be interpreted ecologically via **Skilled Intentionality** rather than Hohwy’s Neo-Cartesian cranial seclusion.',
    steelmanVersion:
      'SIF accepts Friston’s mathematics (`F` minimization, precision weighting, active inference) wholesale while stripping away Helmholtzian *epistemological skepticism* ("brain trapped behind a veil of sensory ideas").',
    classicObjection:
      'Jakob Hohwy & Matteo Colombo: When an organism engages in offline counterfactual daydreaming, scientific reasoning, or perceptual ambiguity resolution (e.g., binocular rivalry), it tracks *hidden distal states decoupled from immediate affordance grip*—requiring genuine internal representational hypotheses.',
    counterReply:
      'Kiverstein & Rietveld answer that higher-level human sociomaterial practices (*forms of life*) introduce *affordances for imagination, symbol use, and reflection*—stretching Skilled Intentionality across longer cultural timescales.',
    seminarDebateMove:
      'Ask the class: "When a goalkeeper dives to block a penalty kick, is their brain estimating hidden Newtonian ball-mass posterior probabilities, or resolving embodied optical-bodily disequilibrium to restore optimal grip?"',
    teachingAnalogy:
      'A sunflower or skilled surfer doesn’t maintain an inner encyclopedia about hydrodynamics—their body reorganizes dynamically until environmental tension subsides.',
  },
];
