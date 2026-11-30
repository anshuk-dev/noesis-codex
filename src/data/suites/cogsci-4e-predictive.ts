import type { PhilosophySuite } from '../../types/philosophy.ts';

const suite: PhilosophySuite = {
  id: 'cogsci-4e-predictive',
  code: '05',
  title: '4E Cognition & Predictive Processing',
  subtitle: 'Embodied Enactivism, Otto’s Notebook, Precision Weighting & Active Inference',
  group: 'Philosophy of Cognitive Science',
  guideWords: 'ENACTION — FREE ENERGY',
  summary:
    'This suite investigates the two great paradigm revolutions reshaping contemporary Philosophy of Cognitive Science: (1) the **4E turn** (Embodied, Embedded, Enactive, Extended), which dismantles disembodied "brain-in-a-vat" cognitivism via Varela–Thompson–Rosch’s Autopoiesis, Gibson’s Ecological Affordances, O’Regan–Noë’s Sensorimotor Contingency Theory, Gallagher’s Body Schema, Brooks’ Subsumption Architecture, Goldin-Meadow’s Gesture, Clark & Chalmers’ Otto’s Notebook, Kirsh–Maglio’s Epistemic Action, Second-Wave Exograms, and Sterelny’s Scaffolded Mind; and (2) **Predictive Processing & the Free Energy Principle**, uniting Rao–Ballard hierarchical predictive coding, Karl Friston’s Variational Free Energy and Active Inference, neuromodulatory Precision Weighting, Hohwy’s Markov-blanket Cranial Seclusion, the Dark Room Problem, and Bruineberg–Kiverstein’s Skilled Intentionality.',
  primarySources: [
    'J. J. Gibson, The Ecological Approach to Visual Perception (Houghton Mifflin, 1979)',
    'Rodney A. Brooks, "Intelligence Without Representation" (Artificial Intelligence, 1991)',
    'Francisco J. Varela, Evan Thompson & Eleanor Rosch, The Embodied Mind (MIT Press, 1991)',
    'David Kirsh & Paul Maglio, "On Distinguishing Epistemic from Pragmatic Action" (Cognitive Science, 1994)',
    'Andy Clark & David Chalmers, "The Extended Mind" (Analysis, 1998)',
    'J. Kevin O’Regan & Alva Noë, "A Sensorimotor Account of Vision and Visual Consciousness" (BBS, 2001)',
    'Frederick Adams & Kenneth Aizawa, "The Bounds of Cognition" (Philosophical Psychology, 2001; Blackwell, 2008)',
    'Shaun Gallagher, How the Body Shapes the Mind (Oxford UP, 2005)',
    'Andy Clark, Supersizing the Mind (Oxford UP, 2008) & Surfing Uncertainty (Oxford UP, 2016)',
    'Karl Friston, "The Free-Energy Principle: A Unified Brain Theory?" (Nature Reviews Neuroscience, 2010)',
    'Jakob Hohwy, The Predictive Mind (Oxford UP, 2013) & "The Self-Evidencing Brain" (Noûs, 2016)',
    'Jelle Bruineberg, Julian Kiverstein & Erik Rietveld, "The Anticipating Brain Is Not a Scientist" (Synthese, 2018)',
  ],
  etymologyLexicon: [
    {
      term: 'Enactivism',
      tradition: '4E Cognitive Science / Phenomenological Biology',
      meaning:
        'The view that cognition is not internal symbolic representation of a pregiven world, but the bringing forth (*enaction*) of a meaningful world through an autonomous organism’s embodied sensorimotor coupling.',
      source: 'Varela, Thompson & Rosch, The Embodied Mind (1991)',
      contrastTerm: 'Cartesian / GOFAI Cognitivism',
      teachingCue: 'World and mind are co-enacted like dance partners, not camera and static landscape.',
    },
    {
      term: 'Affordance',
      tradition: 'Ecological Psychology',
      meaning:
        'An actionable possibility that an environment offers an animal (e.g., graspability, climbability, sit-on-ability), relational between environmental surfaces and the organism’s bodily effectors.',
      source: 'J. J. Gibson, The Ecological Approach to Visual Perception (1979)',
      contrastTerm: 'Sense-Datum / Bare Physical Object',
      teachingCue: 'Neither purely subjective nor purely physical: a stair affords stepping for a human, climbing for an ant.',
    },
    {
      term: 'Body Schema vs. Body Image',
      tradition: 'Phenomenological Cognitive Science',
      meaning:
        'Pre-reflective, subpersonal sensorimotor capacities regulating posture and movement automatically (Schema) vs. conscious perceptions, conceptual beliefs, and emotional attitudes about one’s body (Image).',
      source: 'Shaun Gallagher, How the Body Shapes the Mind (2005)',
      contrastTerm: 'Unitary "Body Concept"',
      teachingCue: 'Ian Waterman lost his Schema and walked using visual Body Image; personal neglect patients lose Body Image while walking normally.',
    },
    {
      term: 'Parity Principle',
      tradition: 'First-Wave Extended Mind',
      meaning:
        'Clark & Chalmers’ criterion: if an external process plays a functional role that, were it inside the head, we would call cognitive, then that external process is part of the cognitive process.',
      source: 'Andy Clark & David Chalmers, "The Extended Mind" (1998)',
      contrastTerm: 'Bio-Chauvinistic Internalism',
      teachingCue: 'Skin and skull are not magical metaphysical borders if functional role matches.',
    },
    {
      term: 'Coupling–Constitution Fallacy',
      tradition: 'Internalist Philosophy of Mind',
      meaning:
        'Adams & Aizawa’s accusation that Extended Mind theorists illicitly infer constitutive part-hood ("X is part of mind M") merely from tight causal coupling ("X interacts strongly with M").',
      source: 'Frederick Adams & Kenneth Aizawa, "The Bounds of Cognition" (2001, 2008)',
      contrastTerm: 'Trust & Glue Integration',
      teachingCue: 'Tightly coupling a stove to a pot boils water—yet the flame never becomes H2O!',
    },
    {
      term: 'Scaffolded Mind',
      tradition: 'Evolutionary Cognitive Ecology',
      meaning:
        'Kim Sterelny’s framework showing human cognition develops inside culturally engineered epistemic niches varying across trust, entrenchment, and collective vs. solo use.',
      source: 'Kim Sterelny, "Minds: Extended or Scaffolded?" (2010) & The Evolved Apprentice (2012)',
      contrastTerm: 'Binary In/Out Skull Boundary',
      teachingCue: 'Otto’s private notebook is just one rare solo corner of a vast ecological niche.',
    },
    {
      term: 'Active Inference',
      tradition: 'Free Energy Principle (FEP)',
      meaning:
        'Minimizing variational free energy not solely by revising internal beliefs to match sensory inputs (perceptual inference), but by acting on the world so incoming sensory signals match proprioceptive and homeostatic predictions.',
      source: 'Karl Friston (2010); Parr, Pezzulo & Friston, Active Inference (2022)',
      contrastTerm: 'Passive Sensory Prediction',
      teachingCue: 'Change your mind to fit the world (perception), OR move your body so the world fits your prediction (action).',
    },
    {
      term: 'Markov Blanket',
      tradition: 'Graphical Models / Philosophical Predictive Processing',
      meaning:
        'The statistical boundary of sensory and active states rendering internal states conditionally independent of external hidden states given the blanket (`P(μ | B, η) = P(μ | B)`).',
      source: 'Judea Pearl (1988); Friston (2013); Jakob Hohwy (2016)',
      contrastTerm: 'Unmediated Direct Contact',
      teachingCue: 'Hohwy puts the blanket at the skull; Clark & Kirchhoff treat blankets as scale-free and nested.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Dissolving the Skull-Bound Computer Metaphor',
      competency:
        'Distinguish the 4 E’s (Embodied, Embedded, Enactive, Extended), explain Gibsonian affordances, Gallagher’s Body Image/Schema split, Brooks’ subsumption layers, Otto’s Notebook vs. Inga, and top-down vs. bottom-up prediction error.',
      diagnosticCheck:
        'Can you explain why Otto’s notebook passes Trust & Glue while a random library book fails, and why top-down predictions silence bottom-up error units?',
    },
    {
      tier: 'Intermediate',
      focus: 'Mechanisms of Coupling, Gain Control & Anti-Representationalism',
      competency:
        'Compare Active vs. Passive externalism, Kirsh–Maglio epistemic action, O’Regan–Noë SMCT, Goldin-Meadow gesture offloading, Rupert’s HEMC conservatism, precision weighting (`Π`), and the naive vs. sophisticated Dark Room Problem.',
      diagnosticCheck:
        'Can you explain why you cannot tickle yourself (sensory attenuation) and why Adams–Aizawa’s Coupling-Constitution objection struggles against Wave-2 Exograms?',
    },
    {
      tier: 'Advanced',
      focus: 'Boundary Wars, Formal FEP & Ecological Syntheses',
      competency:
        'Analyze Di Paolo’s adaptivity, Clark & Toribio’s representation-hungry boundary, Menary/Sutton Complementarity, Sterelny’s 3D scaffolding space, Variational Free Energy (`Complexity − Accuracy`), Expected Free Energy (`G(π)`), and Hohwy vs. Clark/Bruineberg on Markov blankets.',
      diagnosticCheck:
        'Can you reconstruct why Hohwy reads Friston as Neo-Helmholtzian internalism while Bruineberg & Kiverstein read Friston as anti-scientist Skilled Intentionality?',
    },
    {
      tier: 'Expert',
      focus: '2020–2026 Frontiers: REC, Bloat, Blankets & Computational Psychiatry',
      competency:
        'Evaluate Hutto & Myin’s Hard Problem of Content, Clark’s bandwidth objection to Extended Consciousness, Bruineberg et al.’s Pearl vs. Friston blanket critique, Sun & Firestone’s unfalsifiability challenge, and hierarchical precision models in psychosis, HIPPEA autism, and REBUS.',
      diagnosticCheck:
        'Can you diagnose how level-specific aberrant precision reconciles weak sensory priors with rigid delusional hyperpriors, and test LLM co-pilots against Sterelny’s adversarial scaffolding?',
    },
  ],
  coreConcepts: [
    {
      id: 'enactivism-autopoiesis',
      name: 'Enactivism & Autopoiesis (Varela, Thompson & Rosch)',
      tier: 'Basic',
      subfield: 'embodied-enactive-cognition',
      plainEnglishIntro:
        'Start Here: Most textbooks assume your brain works like a drone mapping a pre-built canyon: first detect the canyon walls, build an internal 3D copy, then plan a flight path. Varela, Thompson, and Rosch say living minds never work like neutral drones. A living cell builds its own walls (*autopoiesis*) and therefore automatically cares about nutrients vs. toxins—cognition is embodied life *enacting* a meaningful world through active movement.',
      definition:
        'Launched by Francisco Varela, Evan Thompson, and Eleanor Rosch in *The Embodied Mind* (1991), Enactivism holds that cognition is neither the internal symbolic representation of an observer-independent world (realism) nor arbitrary mental projection (idealism), but **embodied action** rooted in **autopoiesis** (continuous biological self-production) and **structural coupling**.',
      intuitiveAnalogy:
        'A swirling whirlpool maintains its own visible boundary only by continuously exchanging water molecules with the river; likewise, a living cell stays an organism only by actively metabolizing its environment, making the boundary and the world co-dependent.',
      mechanism:
        '1) *Autopoiesis* (Maturana & Varela 1980): A network of biochemical reactions continuously produces the very components (enzymes, lipid membranes) that regenerate the network as a distinct autonomous unity. 2) *Enaction*: Because perception guides action and action transforms sensory feedback, sensory and motor processes are fundamentally inseparable. 3) *Life–Mind Continuity*: Even minimal single-celled metabolism exhibits embryonic intentionality once paired with adaptive regulation (*sense-making*).',
      nuanceAndEdgeCases:
        'Beware of two frequent confusions! First, *Varela–Thompson–Rosch Enactivism* (autopoietic/biological) is distinct from—though allied with—*O’Regan & Noë’s Sensorimotor Enactivism* (focusing on practical contingency mastery) and *Hutto & Myin’s Radical Enactivism (REC)* (explicitly purging all basic representational content). Second, bare autopoiesis alone is binary (alive vs. dead); Ezequiel Di Paolo (2005) showed *adaptivity* must be added to generate graded biological norms.',
      argueAndTeachPlaybook:
        'Frame Enactivism as a **Middle Way** rejecting both "Chicken" (realism: world comes pre-carved into fixed categories copied by mind) and "Egg" (idealism: mind invents world alone). Cite honeybee UV flowers as the canonical co-evolutionary case.',
      researchFrontierGap:
        '2022–2026 debates test whether artificial agents (LLMs, robotic active-inference systems) lacking metabolic precariousness and autopoietic self-maintenance can ever achieve genuine enactive sense-making or remain merely simulated allopoietic machines (Froese, Ziemke, Seth).',
      linkedConceptIds: ['structural-coupling-co-determination', 'sense-making-adaptivity', 'radical-enactivism-rec'],
      linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-agency-agi-limits'],
      primarySource: 'Francisco J. Varela, Evan Thompson & Eleanor Rosch, The Embodied Mind (MIT Press, 1991)',
      recallAnchor: 'Cognition is embodied *enaction* rooted in autopoietic self-production—bringing forth a meaningful world rather than mirroring a pregiven one.',
    },
    {
      id: 'ecological-affordances-direct-perception',
      name: 'Gibson’s Ecological Affordances & Direct Perception',
      tier: 'Basic',
      subfield: 'embodied-enactive-cognition',
      plainEnglishIntro:
        'Start Here: Traditional vision science says your eyeball only gets a flat, blurry upside-down image, so your brain has to play detective to guess 3D chairs and stairs. J. J. Gibson flipped this upside down: if you stop staring like a frozen statue and walk around, the flowing light around you carries rich geometric patterns (*invariants*) that tell you directly what you can climb, grasp, sit on, or bump into (*affordances*).',
      definition:
        'Formulated by James J. Gibson (*The Ecological Approach to Visual Perception*, 1979), **Direct Perception** claims active animals pick up higher-order spatiotemporal **invariants** in the **ambient optic array** without intermediate inferential reconstruction, directly perceiving **affordances**—relational action possibilities scaled to the animal’s bodily capabilities.',
      intuitiveAnalogy:
        'A doorknob doesn’t merely look like "a 5 cm brass sphere" that you then deduce can rotate a latch; to a human hand, it directly looks *graspable and turnable*, whereas to a housefly it looks like a flat landing pad.',
      mechanism:
        '1) *Active Exploration*: Head, eye, and body movement generates structured *optic flow* (e.g., radial expansion centered on your heading; `τ` = optical angle divided by rate of expansion specifies exact time-to-contact without computing distance or velocity!). 2) *Invariants*: Across changing lighting and viewpoints, structural ratios (such as horizon-ratio eye-height scaling) remain constant. 3) *Affordances*: Surface layouts scaled to body dimensions (e.g., Warren 1984: stairs feel climbable when riser height ≤ 0.88 × leg length!) specify behavior directly.',
      nuanceAndEdgeCases:
        'Never caricature Gibson as saying "perception needs zero brain activity" or "affordances exist purely in inert matter"! Gibson insisted the brain *resonates* to ecological invariants rather than computing representational syllogisms, and explicitly defined affordances as *relational* ("neither objective nor subjective, or both") spanning animal body and environmental surface. Also recall Fodor & Pylyshyn’s (1981) classic rebuttal: how can a visual system pick up non-visual affordances (like "edibility" or "mailbox") without stored conceptual inference?',
      argueAndTeachPlaybook:
        'Teach William Warren’s (1984) classic **stair-climbing ratio** (`R/L = 0.88`): tall and short human climbers judge *different* absolute step heights as climbable, yet predictably switch right at the exact *body-scaled ratio* `0.88`! That ratio proves affordances are real, measurable, and strictly relational.',
      researchFrontierGap:
        '2020–2026 ecological–predictive syntheses (Bruineberg & Rietveld; Baggs & Chemero) unify Gibson’s *landscape of affordances* with *Active Inference* while debating whether deep neural networks trained passively on static image datasets miss genuine interactive affordance learning.',
      linkedConceptIds: ['sensorimotor-contingency-theory', 'skilled-intentionality-framework', 'subsumption-architecture-brooks'],
      linkedSuiteIds: ['cogsci-computation-dynamics', 'mind-intentionality-representation'],
      primarySource: 'J. J. Gibson, The Ecological Approach to Visual Perception (1979); Warren (1984)',
      recallAnchor: 'Moving bodies pick up optic-flow invariants specifying body-scaled action possibilities (*affordances*) directly without 2D-to-3D inference.',
    },
    {
      id: 'extended-mind-parity-principle',
      name: 'The Extended Mind, Otto’s Notebook & The Parity Principle',
      tier: 'Basic',
      subfield: 'extended-embedded-mind',
      plainEnglishIntro:
        'Start Here: Inga wants to visit MoMA, thinks for a second, remembers "it’s on 53rd Street," and walks there. Otto has mild Alzheimer’s, so he writes everything in a trusty notebook he carries everywhere, flips to "MoMA: 53rd Street," and walks there too. Clark and Chalmers ask: if that notebook does the *exact same guiding job* as Inga’s biological memory, isn’t refusing to call Otto’s notebook part of his mind pure "skin-and-skull prejudice"?',
      definition:
        'In their landmark 1998 paper "The Extended Mind," Andy Clark and David Chalmers argue for **Active Externalism**: cognitive processes and standing mental states (like dispositional beliefs) can literally extend beyond skin and skull into external artifacts whenever those artifacts satisfy the **Parity Principle** and the **Trust & Glue** integration conditions.',
      intuitiveAnalogy:
        'Imagine someone losing part of their visual cortex and getting an identical silicon replacement chip mounted behind their ear instead of inside their cranium: moving the exact same functional circuit two inches outside bone doesn’t stop it from being part of the mind.',
      mechanism:
        '1) *Parity Principle*: "If, as we confront some task, a part of the world functions as a process which, were it done in the head, we would have no hesitation in recognizing as part of the cognitive process, then that part of the world *is* (so we claim) part of the cognitive process." 2) *Otto vs. Inga*: Both had a standing dispositional belief *before* checking/recalling; Inga accessed neural synapses, Otto accessed ink on paper via his Trust-and-Glue notebook loop. 3) Thus, mental state vehicles are *location-neutral*.',
      nuanceAndEdgeCases:
        'Spot three huge misconceptions instantly: (1) Clark & Chalmers do *not* claim the notebook by itself "thinks" or is conscious—the *coupled organism-plus-notebook system* holds the extended cognitive process! (2) Even before opening the notebook, Otto *already possesses* the dispositional belief "MoMA is on 53rd St." (just as Inga has the dormant synaptic belief while asleep!). (3) Parity tests *functional role*, NOT fine-grained neural similarity—leading later to Second-Wave *Complementarity* (Sutton, Menary).',
      argueAndTeachPlaybook:
        'Walk students through *Inga vs. Otto* step-by-step, then immediately ask: "Why doesn’t a stranger’s encyclopedia in the library down the street count as my belief?" Answer: **Trust & Glue** filters out Cognitive Bloat!',
      researchFrontierGap:
        '2023–2026 cognitive-extension research evaluates personal wearable AI, RAG memory vaults, and smartphone dependency—asking whether rapid cloud-AI retrieval satisfies Parity or violates Clark’s epistemic autonomy conditions when vendor weights shift silently.',
      linkedConceptIds: ['trust-and-glue-criteria', 'active-vs-passive-externalism', 'coupling-constitution-fallacy'],
      linkedSuiteIds: ['mind-intentionality-representation', 'ai-ethics-fairness-opacity'],
      primarySource: 'Andy Clark & David Chalmers, "The Extended Mind" (Analysis, 1998)',
      recallAnchor: 'Parity Principle + Otto’s Trust-and-Glue Notebook → skin and skull do not bound standing beliefs or live cognition.',
    },
    {
      id: 'coupling-constitution-fallacy',
      name: 'The Coupling–Constitution Fallacy Critique (Adams & Aizawa)',
      tier: 'Intermediate',
      subfield: 'extended-embedded-mind',
      plainEnglishIntro:
        'Start Here: A stove burner is tightly connected to a pot of water—without the burner, the water never boils. Does that mean the gas flame *is literally made of water*? Of course not! Critics Frederick Adams and Kenneth Aizawa say Extended Mind theorists make that exact mistake: just because Otto’s brain interacts tightly (*coupling*) with his notebook doesn’t mean paper and ink literally *become part of his mind* (*constitution*).',
      definition:
        'Formulated by Frederick Adams and Kenneth Aizawa (2001, *The Bounds of Cognition* 2008), the **Coupling–Constitution (C–C) Fallacy** charges Extended Mind defenders with illegitimately inferring that an external object *constitutes* part of a cognitive process solely from the premise that it is tightly *causally coupled* to an internal cognitive agent.',
      intuitiveAnalogy:
        'An expanding bimetallic strip in a thermostat couples tightly to room air molecules—yet room air is not part of the thermostat’s internal copper strip; similarly, notebooks causally feed Otto’s brain without becoming mental tissue.',
      mechanism:
        '1) *Step 1*: Grant that Otto’s brain + notebook (or Kirsh & Maglio’s player + Tetris screen) form an integrated causal loop improving performance. 2) *Step 2*: Demand a principled criterion showing why this loop makes the artifact *constitutive* of cognition rather than merely *causally helpful* (*Embedded*, Rupert’s HEMC). 3) *Step 3*: Apply **Mark of the Cognitive** (*non-derived intrinsic content* + *psychological memory laws*): external ink fails both, proving C–C fallacy!',
      nuanceAndEdgeCases:
        'How did Andy Clark (*Supersizing the Mind*, 2008; *Coupling, Constitution, and the Cognitive Kind*, 2010) fire back? Two razor-sharp points: (1) Extended Mind *never* claimed "any causal coupling = constitution" (otherwise Clark & Chalmers wouldn’t have invented *Trust & Glue* or rejected telescopes/libraries!). (2) Adams & Aizawa risk the **Fallacy of Division**: demanding that *every spatial component* of a cognitive system carry non-derived content and obey macro-psychological laws on its own—by that rule, a single cortical axon wouldn’t count as cognitive either!',
      argueAndTeachPlaybook:
        'Acknowledge *both* sides’ sharpest insight: Adams & Aizawa force HEC to articulate *constitutive criteria* beyond hand-waving "causal loops," while Clark exposes why demanding intrinsic cognitive properties inside every sub-part begs the question against hybrid systems.',
      researchFrontierGap:
        '2021–2026 philosophy of cognitive science reframes C–C through **New Mechanist Philosophy** (Craver, Kaplan 2012 *How to Demarcate the Boundaries of Cognition*): applying Craver’s *mutual manipulability* criterion to test whether intervening on external notebooks intervenes directly inside the cognitive mechanism itself!',
      linkedConceptIds: ['mark-of-the-cognitive', 'embedded-vs-extended-cognition', 'extended-mind-parity-principle'],
      linkedSuiteIds: ['neuro-reduction-mechanisms', 'cogsci-computation-dynamics'],
      primarySource: 'Frederick Adams & Kenneth Aizawa, "The Bounds of Cognition" (2001, 2008); Andy Clark (2008); David Kaplan (2012)',
      recallAnchor: 'Causal coupling ≠ constitutive part-hood unless an independent criterion (Trust & Glue / Mechanistic Mutual Manipulability) bridges the gap.',
    },
    {
      id: 'predictive-processing-hierarchical',
      name: 'Hierarchical Predictive Processing (Rao–Ballard & Andy Clark)',
      tier: 'Basic',
      subfield: 'predictive-processing-fep',
      plainEnglishIntro:
        'Start Here: You might assume seeing works bottom-up: light hits eyes → eyes tell cortex "edge" → cortex builds "cup" → top level says "coffee mug." Predictive Processing turns that staircase *upside down*! Your brain’s higher levels continuously guess "coffee mug on desk" and broadcast downward predictions of what edges you *should* see; the eyes only bother sending upward *error alerts* when reality violates the guess.',
      definition:
        'Rooted in Rao & Ballard’s (1999) visual predictive coding and generalized philosophically by Andy Clark (*BBS* 2013; *Surfing Uncertainty* 2016), **Hierarchical Predictive Processing (PP)** models the neocortex as a multi-level **hierarchical generative model** in which backward connections transmit top-down sensory predictions and forward connections transmit solely unexplained **prediction errors** weighted by **precision**.',
      intuitiveAnalogy:
        'Think of efficient video compression (MPEG): instead of re-sending every single background pixel on every frame, the encoder predicts the next frame from the current one and transmits *only the small residual changes* ("prediction error")!',
      mechanism:
        '1) Higher cortical levels encode abstract, slow-changing latent causes (objects, social intentions, scenes) and generate predictions of lower-level neural activity. 2) Lower-level comparator/error units (superficial pyramidal cells) subtract top-down predictions from incoming bottom-up signals. 3) *Error silencing*: Whatever reality matches the prediction cancels out silently; only *residual prediction error* ascends to revise higher-level hypotheses until total weighted error settles.',
      nuanceAndEdgeCases:
        'Critical distinction often missed: **Predictive Coding** (Rao & Ballard 1999) is a specific *cortical message-passing algorithm* (send errors up, predictions down), whereas **Predictive Processing / Free Energy Principle** is a broader computational-cognitive architecture uniting perception, attention (*precision*), and motor action (*active inference*)! Also note: PP rejects purely feedforward feature-detection hierarchies while preserving *bidirectional hierarchical message passing*.',
      argueAndTeachPlaybook:
        'Demonstrate with *binocular rivalry* (Hohwy, Roepstorff & Friston 2008) or the *Hollow-Mask Illusion*: why do healthy brains stubbornly see a hollow concave Charlie Chaplin mask as a convex normal face? Because your massive top-down prior ("human faces are convex!") out-votes weak bottom-up shading cues!',
      researchFrontierGap:
        '2022–2026 computational neuroscience tests whether biological cortex implements *explicit error neurons* vs. *dendritic predictive coding* or *prospective configuration* (Song, Millidge et al. 2024, *Nature Neuroscience*), and probes why canonical predictive coding still struggles to match Transformer performance at massive visual scale without hybrid architectures.',
      linkedConceptIds: ['precision-weighting-neuromodulation', 'free-energy-principle-active-inference', 'action-oriented-predictive-processing'],
      linkedSuiteIds: ['neuro-reduction-mechanisms', 'ai-foundation-interpretability'],
      primarySource: 'Rajesh P. N. Rao & Dana H. Ballard (Nature Neuroscience, 1999); Andy Clark, Surfing Uncertainty (Oxford UP, 2016)',
      recallAnchor: 'Top-down predictions descend; only unexplained, precision-weighted *prediction errors* ascend—perception as controlled hallucination.',
    },
    {
      id: 'free-energy-principle-active-inference',
      name: 'Friston’s Free Energy Principle (FEP) & Active Inference',
      tier: 'Intermediate',
      subfield: 'predictive-processing-fep',
      plainEnglishIntro:
        'Start Here: If your brain predicts you are currently warm and safe, and suddenly you step into a snowstorm, you have two completely different ways to fix the mismatch: (1) update your belief ("Okay, it’s freezing out here"—perception), or (2) put on a coat and walk indoors until your body actually *is* warm again (**Active Inference**)! Karl Friston’s Free Energy Principle argues *all* living systems survive by doing both continuously.',
      definition:
        'Proposed by Karl Friston (2010; Parr, Pezzulo & Friston 2022), the **Free Energy Principle** states that any self-organizing system maintaining structural integrity at a non-equilibrium steady state must minimize **Variational Free Energy (`F`)**—an upper bound on sensory surprisal—across two coupled imperatives: **Perceptual Inference** (updating internal generative beliefs `q(s)` to fit observations `o`) and **Active Inference** (acting on the world to sample or reshape `o` so sensory inputs match prior homeostatic and proprioceptive predictions).',
      intuitiveAnalogy:
        'A thermostat doesn’t just passively update its thermometer display when the room gets cold (perception); it switches on the furnace to make the room’s temperature *match* its 70°F prior set-point (active inference)!',
      mechanism:
        '1) *Dual Error Minimization*: `F` drops either by shifting recognition density `q(s)` closer to posterior `p(s|o)` (belief update) OR by executing action `a` to alter observations `o(a)` toward expected states. 2) *Dissolving Classical Motor Commands*: In Fristonian Active Inference, motor cortex does *not* send explicit force/torque commands! Instead, motor areas send **proprioceptive sensory predictions** ("my hand is now grasping the mug") down to spinal cord reflex arcs, while *attenuating* current sensory error gain—so spinal reflexes contract muscles until proprioception matches the predicted position!',
      nuanceAndEdgeCases:
        'Never miss this revolutionary twist about motor control: **there are no motor commands in pure Active Inference!** Classical optimal control computes inverse kinematics/force commands (`u`); Active Inference replaces inverse models with *proprioceptive predictions fulfilled by classical stretch reflexes*! Also note: FEP operates as an *encompassing mathematical principle* (like Hamilton’s Principle of Least Action in physics) rather than a single narrow psychological hypothesis—raising fierce debates over *falsifiability* (Bruineberg et al. 2022; Colombo & Wright 2021).',
      argueAndTeachPlaybook:
        'Draw the symmetric dual arrows from `F`: Arrow Left = **Perception** (change mind to fit world); Arrow Right = **Active Inference** (change world/body to fit prediction). Then blow students’ minds with how spinal stretch reflexes turn *predictions* directly into *movement*!',
      researchFrontierGap:
        '2022–2026 debates investigate whether FEP’s sweeping derivation from stochastic thermodynamics holds strictly for non-ergodic biological agents (Aguilera et al. 2022) and compare Active Inference controllers against Deep RL in robotic manipulation.',
      linkedConceptIds: ['variational-free-energy-surprisal', 'expected-free-energy-epistemic-foraging', 'markov-blanket-self-evidencing'],
      linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-agency-agi-limits'],
      primarySource: 'Karl Friston, "The Free-Energy Principle: A Unified Brain Theory?" (NRN, 2010); Parr, Pezzulo & Friston, Active Inference (MIT Press, 2022)',
      recallAnchor: 'Minimize variational free energy two ways: revise beliefs (*perception*) or move muscles to fulfill proprioceptive predictions (*active inference*).',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-cartesian-cognitivism-to-4e',
      title: 'From Disembodied GOFAI to the 4E Cognitive Spectrum',
      subfield: 'embodied-enactive-cognition',
      arcSummary:
        'Maps how dissatisfaction with classical "sense–model–plan–act" disembodied computation branched into Embodied, Embedded, Enactive, and Extended paradigms.',
      synthesisTakeaway:
        'Embodied and Embedded claims can remain cautiously brainbound, whereas Enactive and Extended claims redraw the constitutive boundaries of mind itself.',
      linkedConceptIds: [
        'enactivism-autopoiesis',
        'ecological-affordances-direct-perception',
        'subsumption-architecture-brooks',
        'extended-mind-parity-principle',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Classical Sandwich Model',
          thinkerOrText: 'Fodor / GOFAI (1975–1985)',
          claim: 'Cognition is disembodied syntactic symbol manipulation sandwiched between passive sensory input and dumb motor output.',
          transitionWhy: 'Broke down on real-time brittle robotics ("Shakey") and ignored active biological morphology.',
        },
        {
          stepNumber: 2,
          label: 'Ecological & Situated Challenge',
          thinkerOrText: 'J. J. Gibson (1979) & Rodney Brooks (1991)',
          claim: 'Moving animals directly pick up ambient optic invariants specifying affordances; layered robots bypass central world models.',
          transitionWhy: 'Opened the door to constitutive embodiment and self-producing biological autonomy.',
        },
        {
          stepNumber: 3,
          label: 'Autopoietic & Sensorimotor Enactivism',
          thinkerOrText: 'Varela, Thompson & Rosch (1991); O’Regan & Noë (2001)',
          claim: 'Mind is rooted in precarious self-maintenance (*sense-making*) and practical bodily mastery of sensorimotor contingencies.',
          transitionWhy: 'Asked the next boundary question: if body–world loops constitute perception, can external artifacts constitute *belief*?',
        },
        {
          stepNumber: 4,
          label: 'Extended & Scaffolded Integration',
          thinkerOrText: 'Clark & Chalmers (1998) → Menary/Sutton (2007/2010) → Sterelny (2012)',
          claim: 'External notebooks and cultural exograms integrate actively with biological brains across multidimensional trust/entrenchment niches.',
          transitionWhy: 'Set up the contemporary synthesis (and tension) with Predictive Processing.',
        },
      ],
    },
    {
      id: 'chain-predictive-brain-to-clinical',
      title: 'From Predictive Coding to Precision Psychopathology',
      subfield: 'predictive-processing-fep',
      arcSummary:
        'Follows the core predictive processing machinery from cortical feedback cancellation to neuromodulatory gain (`Π`) and computational psychiatry.',
      synthesisTakeaway:
        'Adjusting a single computational principle—hierarchical precision balancing between priors and prediction errors—explains healthy perception, motor agency, illusions, and clinical disorders.',
      linkedConceptIds: [
        'predictive-processing-hierarchical',
        'precision-weighting-neuromodulation',
        'free-energy-principle-active-inference',
        'aberrant-precision-computational-psychiatry',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Cortical Error Cancellation',
          thinkerOrText: 'Rao & Ballard (1999)',
          claim: 'Top-down predictions explain away expected visual inputs; only unexplained residuals ascend.',
          transitionWhy: 'Needed a mechanism regulating *how strongly* noisy versus reliable errors revise beliefs.',
        },
        {
          stepNumber: 2,
          label: 'Neuromodulatory Precision Weighting',
          thinkerOrText: 'Friston (2010); Bastos et al. (2012); Clark (2016)',
          claim: 'Expected inverse variance (`Π`) tunes superficial error-unit synaptic gain via dopamine/acetylcholine/noradrenaline.',
          transitionWhy: 'Enabled Active Inference by attenuating proprioceptive gain during movement initiation.',
        },
        {
          stepNumber: 3,
          label: 'Aberrant Precision in Clinical Conditions',
          thinkerOrText: 'Adams et al. (2013); Van de Cruys et al. (2014); Carhart-Harris & Friston (2019)',
          claim: 'Level-specific precision imbalances produce auditory hallucinations, rigid delusional hyperpriors, autism HIPPEA overload, or psychedelic REBUS relaxation.',
          transitionWhy: 'Demonstrated translational empirical bite beyond pure philosophical metaphor.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-varela-middle-way',
      title: 'Varela, Thompson & Rosch’s Enactive "Middle Way" Argument',
      subfield: 'embodied-enactive-cognition',
      proponent: 'Francisco J. Varela, Evan Thompson & Eleanor Rosch',
      sourceWork: 'The Embodied Mind (MIT Press, 1991), Ch. 8–9',
      premises: [
        'P1: Objectivist cognitivism ("Chicken" position) treats cognition as recovering pregiven, observer-independent properties (such as objective surface reflectance determining color).',
        'P2: Comparative biology (e.g., tetrachromatic bees and birds vs. trichromatic primates) proves perceived color categories do not map onto simple wavelength/reflectance invariants independent of species-specific photoreceptors and foraging niches.',
        'P3: Yet Idealist constructivism ("Egg" position) fails to explain how survival-critical evolutionary constraints bind organismic perception to environmental perturbations.',
      ],
      bridgeRule: 'Failure of Pure Objectivism + Evolutionary Viability Constraints → Structural Coupling Co-Enactment.',
      conclusion: 'Cognition is neither inner recovery of a pregiven world nor arbitrary subjective projection, but the co-enaction of world and perceiver through embodied structural coupling.',
      steelmanVersion:
        'Varela, Thompson & Rosch draw directly on Nagarjuna’s Madhyamaka *non-foundationalism* and Merleau-Ponty: rejecting absolute pregiven objectivism never entails "anything goes" relativism, because structural coupling imposes strict viabilities on what can survive.',
      classicObjection:
        'Realist cognitive scientists (e.g., Jerry Fodor, Zenon Pylyshyn): Showing bees and humans slice electromagnetic spectra into *different* color categories only proves species select different *physical reflectance subsets*, not that reflectance facts aren’t observer-independent!',
      counterReply:
        'Evan Thompson (*Colour Vision*, 1995; *Mind in Life*, 2007) replies that *color as such* (redness, ultravioletness) cannot even be non-circularly defined without referencing a perceiver’s opponent-processing and ecological coupling—no bare photon reflectance IS "yellow" without a visual-ecological system.',
      seminarDebateMove:
        'Ask the realist: "Show me a physical property in Maxwell’s equations that unifies metameric light pairs appearing identical yellow to humans yet utterly distinct to bees!"',
      teachingAnalogy:
        'A path across a grassy field wasn’t carved before walkers arrived, nor does any walker float in midair without grass—the path is *laid down in walking*.',
    },
    {
      id: 'arg-rupert-embedded-conservatism',
      title: 'Robert Rupert’s Methodological Argument for Embedded Over Extended Cognition',
      subfield: 'extended-embedded-mind',
      proponent: 'Robert D. Rupert',
      sourceWork: '"Challenges to the Hypothesis of Extended Cognition" (Journal of Philosophy, 2004) & Cognitive Systems and the Extended Mind (2009)',
      premises: [
        'P1: Every empirical behavior cited for Extended Mind (Otto’s notebook, Kirsh & Maglio’s Tetris rotations, sketchpad math) can be fully explained under the Hypothesis of Embedded Cognition (HEMC): neural cognitive processes exploit tight causal loops with external tools.',
        'P2: Cognitive psychology discovers robust, cross-task natural-kind generalizations (e.g., negative transfer, interference, chunking capacity, consolidation curves) anchored in persistent, tightly integrated organismic architectures.',
        'P3: Treating transient external artifacts as literal *parts* of cognitive systems fragments those unified psychological natural kinds into motley, short-lived brain-plus-prop aggregates without adding extra predictive power.',
      ],
      bridgeRule: 'Explanatory Parity of HEMC + Natural-Kind Preservation → Scientific Conservatism favors Embedded over Extended Cognition.',
      conclusion: 'Cognitive science should adopt Embedded Cognition (HEMC) rather than the Hypothesis of Extended Cognition (HEC).',
      steelmanVersion:
        'Rupert avoids philosophical intuition-pumping about "non-derived content" and grounds internalism in **philosophy of science**: what system-boundaries yield the cleanest, most generalizable empirical laws in experimental psychology?',
      classicObjection:
        'Andy Clark (2008) & Michael Wheeler: Why privilege *lifelong persistence* as the mark of a cognitive system? Even inside the brain, functional neural coalitions assemble and dissolve dynamically across tasks! Moreover, *Second-Wave Cognitive Integration* (Menary, Sutton) explains *new hybrid laws* (e.g., how literacy transforms visual cortex) that organism-only models miss.',
      counterReply:
        'Rupert (2009) rejoins that intra-cranial coalitions still draw continuously upon an enduring, densely interconnected biological core across sleeping, speaking, and navigating—far more integrated than picking up and putting down a notepad.',
      seminarDebateMove:
        'Ask Rupert: "If a futuristic hippocampal neural implant persists continuously for 40 years inside a patient’s skull, does your persistence rule welcome silicon into the mind—leaving only *temporary removability*, not skin-or-silicon, as the boundary?"',
      teachingAnalogy:
        'An orchestra violinist’s Stradivarius dramatically alters every acoustic waveform produced—yet music conservatory anatomy still studies human finger tendons separately from spruce wood.',
    },
    {
      id: 'arg-dark-room-unfalsifiability',
      title: 'The Two-Stage Dark Room Dialectical Challenge',
      subfield: 'predictive-processing-fep',
      proponent: 'Critics / Z. Sun & C. Firestone (2020) vs. Friston, Thornton & Clark (2012)',
      sourceWork: 'Friston, Thornton & Clark (Frontiers, 2012); Z. Sun & C. Firestone, "The Dark Room Problem" (TiCS, 2020)',
      premises: [
        'P1 (Naive Stage): If organisms minimize sensory prediction error (`−ln P(o)`), locking oneself inside an unchanging silent dark closet yields zero unpredictable stimulus transitions—so agents should stay in dark rooms until death.',
        'P2 (Friston–Clark Reply): Living organisms carry evolutionary homeostatic priors (expecting nutrition, warmth, social cues, and epistemic foraging via `EFE`), so an empty dark closet generates *catastrophic interoceptive surprisal* and high uncertainty.',
        'P3 (Sun & Firestone Rejoinder): If any motive—seeking novelty, reading mystery novels, skydiving—can post-hoc be redescribed as "minimizing error relative to a prior expectation to skydive/explore," then the Free Energy Principle accommodates *every* conceivable behavior without falsifiable constraint.',
      ],
      bridgeRule: 'Unconstrained Prior Attribution → Predictive Processing risks explanatory vacuity unless priors are independently constrained.',
      conclusion: 'While the naive Dark Room objection fails against biological homeostatic priors, the deeper Sun–Firestone methodological challenge demands independent non-circular constraints on priors and metapredictive slopes.',
      steelmanVersion:
        'Sun & Firestone explicitly credit Friston & Clark with answering the *naive* closet puzzle! Their surgical strike targets *theoretical explanatory power*: a principle that cannot forbid *any* behavioral pattern post-hoc isn’t an empirical theory, it’s a flexible modeling language.',
      classicObjection:
        'Sander Van de Cruys et al. (2020) & Andy Clark: Like Bayes’ Rule or Darwinian Fitness, FEP is a *general organizing framework*, not a single narrow hypothesis! Specific PP models *are* falsifiable once biological priors (e.g., retinal receptive-field statistics, homeostatic blood-sugar bounds, error-reduction slope preferences) are empirically specified.',
      counterReply:
        'Sun & Firestone counter that when theorists casually invoke high-level "priors for exploration/play" without deriving them from independent evolutionary or neural measurements, PP slips from principled predictive theory into post-hoc storytelling.',
      seminarDebateMove:
        'Always ask in class: "Are we judging *General FEP* (like evolutionary theory—a formal framework) or a *specific neurocomputational PP model* (e.g., HIPPEA in autism, which makes risky testable predictions)?"',
      teachingAnalogy:
        'Saying "everything organisms do maximizes expected fitness" is too vague until biologists specify exact metabolic caloric payoffs; likewise, "minimizing free energy" gains empirical teeth only when priors are measured independently.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-unified-4e-pp',
    title: 'Unified 4E & Predictive Processing Case-Diagnosis Protocol',
    subfield: 'predictive-processing-fep',
    purpose:
      'Analyze any real-world cognitive phenomenon (tool use, clinical symptom, VR/AI interface, animal navigation) across all three subfields of Suite 05 without conflating causal scaffolding, constitutive extension, and internalist vs. ecological predictive processing.',
    steps: [
      {
        phase: 'Gate 1: Online Sensorimotor vs. Representation-Hungry Check',
        operation:
          'Determine if the task relies on live ambient invariants/subsumption loops (Gibson, Brooks, O’Regan–Noë) or absent/counterfactual/disjunctive targets (Clark & Toribio).',
        edgeCaseFailure:
          'Claiming Gibsonian optic flow explains counterfactual future planning without stand-in or exogram support.',
      },
      {
        phase: 'Gate 2: Constitutive Boundary & Wave Check (HEMC vs. Wave-1/2/3 HEC)',
        operation:
          'If external tools are involved, test Active vs. Passive externalism, Trust & Glue (with Clark 2008 Criterion 4 update), Wave-2 Exogram Complementarity, and Sterelny’s Trust/Entrenchment niche.',
        edgeCaseFailure:
          'Committing Adams–Aizawa’s Coupling-Constitution jump without checking reliability, integration, or adversarial manipulation.',
      },
      {
        phase: 'Gate 3: Predictive Precision & Active Inference Audit',
        operation:
          'Identify top-down priors, bottom-up prediction errors, precision weighting (`Π`), and whether error drops via Perceptual Inference (`q(s)` shift) or Active Inference (action + sensory attenuation).',
        edgeCaseFailure:
          'Confusing Variational Free Energy (`F`, nats/bits) with metabolic ATP energy, or forgetting sensory attenuation in movement.',
      },
      {
        phase: 'Gate 4: Philosophical Interpretation Filter (Hohwy vs. Clark vs. SIF)',
        operation:
          'Classify where the Markov blanket is drawn (skull boundary vs. nested extended loop) and whether generative models are scientist-hypotheses (Hohwy) or affordance-grip dynamics (Bruineberg–Kiverstein).',
        edgeCaseFailure:
          'Assuming Friston’s math automatically forces Hohwy’s cranial seclusion or automatically refutes mental representation.',
      },
    ],
    workedCase: {
      scenario:
        'A blindfolded person navigates a cluttered room fluently using a white cane (smoothly avoiding chairs without conscious mental geometry) while following an audio GPS headset that occasionally glitches.',
      diagnosis:
        '(Gate 1) Cane navigation operates via *sensorimotor contingencies*, *affordance pickup*, and extended *Body Schema* (Gallagher). (Gate 2) The cane achieves deep Wave-2 *Cognitive Integration* via motor habits, whereas the glitchy GPS fails *Trust & Glue* (no automatic endorsement), remaining a cautiously monitored *Embedded* tool (Rupert/Sterelny). (Gate 3) Tactile vibrations at the palm become predictable under cane-swinging predictions with high precision at the cane tip. (Gate 4) Hohwy treats the palm skin as the Markov blanket inferring chairs; Clark/SIF place the extended active-inference loop right out at the cane tip!',
    },
    applyInDebateOrTeaching:
      'Use the White Cane + Glitchy GPS scenario as a 3-minute capstone exam exercise connecting every major thinker in Suite 05.',
  },
  wisdomOutline: [
    'The 4 E’s split into two camps: Embodied & Embedded can remain cautiously organism-bound (Rupert), whereas Enactive & Extended shatter the skull border (Varela, Clark).',
    'Gibson’s *Direct Perception* relies on active movement revealing optic-flow invariants specifying body-scaled *affordances*—not passive frozen retinal photos.',
    'O’Regan & Noë’s SMCT turns vision from "inner movie screen" into practical mastery of movement-contingent sensory transformations ("the world as an outside memory").',
    'Gallagher cleanly separates pre-reflective motor **Body Schema** (lost in Ian Waterman) from conscious reflective **Body Image** (distorted in personal neglect).',
    'Clark & Chalmers’ *Active Externalism* (Otto’s notebook in the present causal loop) differs fundamentally from Putnam’s *Passive Externalism* (distant water chemistry).',
    'Predictive Processing inverts classic perception: top-down generative signals cancel expected inputs, leaving only precision-weighted *prediction error* to travel upward.',
    'Hohwy, Clark, and Bruineberg–Kiverstein use the *exact same* Fristonian equations yet split sharply over whether Markov blankets seal the mind inside the skull or weave it into affordances.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'The 4E Conservative vs. Radical Fork',
        subfield: 'embodied-enactive-cognition',
        mechanics:
          'Empirical demonstrations that bodily posture, gesture, or tools accelerate cognition always support *weak/causal* Embodiment & Embeddedness, yet require an extra constitutive or anti-representational step to reach *strong* Enactivism or Extended Mind.',
        canonicalExamples: ['Goldin-Meadow’s gesture offloading', 'Rupert’s HEMC vs. Clark’s HEC', 'Embodied priming vs. Radical Enactivism'],
        recognitionCue: 'Check whether the conclusion says "body/tool *helps* brain thinking" (Conservative) or "*constitutes* the thinking without inner symbols" (Radical).',
        teachingHook: 'Always ask: "Did the experiment prove *causal influence* or *constitutive inclusion*?"',
        linkedConceptIds: ['embedded-vs-extended-cognition', 'coupling-constitution-fallacy', 'co-speech-gesture-cognition'],
      },
      {
        name: 'The Active-Movement Invariant Unlock',
        subfield: 'embodied-enactive-cognition',
        mechanics:
          'Problems that look hopelessly underdetermined or computationally intractable for a *frozen passive observer* (2D→3D visual ambiguity, TVSS tactile tickles, perceptual crossing) dissolve once the agent *moves actively* and samples lawful sensory feedback.',
        canonicalExamples: ['Gibson’s moving optic flow (`τ`)', 'Bach-y-Rita’s TVSS camera control', 'Auvray’s perceptual crossing paradigm'],
        recognitionCue: 'Passive static sensory input is ambiguous; self-generated movement instantly resolves it.',
        teachingHook: 'Unclamp the subject’s head from the laboratory chin-rest, and half of classical perception’s "poverty of stimulus" vanishes!',
        linkedConceptIds: ['ecological-affordances-direct-perception', 'sensorimotor-contingency-theory', 'participatory-sense-making'],
      },
      {
        name: 'The Cognitive Bloat Containment Loop',
        subfield: 'extended-embedded-mind',
        mechanics:
          'Any liberal criterion admitting external artifacts into the mind (like simple Parity or bare coupling) threatens absurd inflation ("I believe everything on Wikipedia!")—forcing theorists to install strict gatekeepers (Trust & Glue, Complementarity, Entrenchment, Bandwidth).',
        canonicalExamples: ['Clark & Chalmers’ 4 Trust & Glue rules', 'Clark’s 2009 Bandwidth fence around consciousness', 'Sterelny’s Trust & Individualization axes'],
        recognitionCue: 'Look for the "library across town / Google / thermostat" counterexample and the boundary-fence criteria replying to it.',
        teachingHook: 'Every Extended Mind theorist spends half their paper inviting notebooks in and the other half slamming the door on encyclopedias.',
        linkedConceptIds: ['trust-and-glue-criteria', 'extended-consciousness-vs-cognitive-bloat', 'scaffolded-mind-niche-construction'],
      },
      {
        name: 'Prediction-Error Precision Tug-of-War',
        subfield: 'predictive-processing-fep',
        mechanics:
          'In every ambiguous sensory or clinical case, what the mind experiences or does depends not on raw prediction error size alone, but on the *precision ratio* (`Π_error / Π_prior`) across cortical hierarchy levels.',
        canonicalExamples: ['Driving in fog vs. clear daylight', 'Hollow-Mask Illusion (convex prior wins)', 'Motor sensory attenuation vs. Parkinsonian akinesia'],
        recognitionCue: 'Whenever perception ignores data (illusion) or reality overrides belief (learning) or movement fails, check relative precision gain.',
        teachingHook: 'Raw error is how big the surprise is; *precision* is whether the brain trusts the microphone!',
        linkedConceptIds: ['precision-weighting-neuromodulation', 'predictive-processing-hierarchical', 'aberrant-precision-computational-psychiatry'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'neuro-reduction-mechanisms',
        targetSuiteTitle: 'Neuroreductionism, Mechanisms & Fallacies',
        bridgeConcept: 'Mechanistic Mutual Manipulability vs. Coupling–Constitution',
        structuralParallel:
          'David Kaplan (2012) applies Craver & Bechtel’s mechanistic *mutual manipulability* criterion directly to resolve the Extended Mind’s Coupling–Constitution deadlock.',
        keyContrast:
          'Craver’s New Mechanism normally decomposes downward inside the skull, whereas Kaplan shows reciprocal causal-intervention criteria work across skin boundaries too.',
        teachingBridge: 'Show how Craver’s interventionist mechanism provides a neutral referee between Adams–Aizawa and Clark!',
      },
      {
        targetSuiteId: 'cogsci-architecture-concepts',
        targetSuiteTitle: 'Cognitive Architecture, Modularity & Concepts',
        bridgeConcept: 'Fodorian Modularity vs. Predictive Top-Down Penetration',
        structuralParallel:
          'Hierarchical Predictive Processing directly challenges Fodor’s *informational encapsulation* of perceptual input modules by flooding lower visual areas continuously with top-down semantic/contextual priors.',
        keyContrast:
          'Fodor’s Hollow-Mask Illusion persistence looks modular ("stubborn against conscious belief"); PP reframes it as *entrenched mid-level perceptual hyperpriors* immune to fleeting explicit knowledge rather than strictly encapsulated feedforward modules.',
        teachingBridge: 'Ask: "Does the Hollow-Mask Illusion vindicate Fodorian modularity or high-precision mid-level predictive priors?"',
      },
      {
        targetSuiteId: 'ai-foundations-semantics',
        targetSuiteTitle: 'Philosophy of AI: Computation, Semantics & Grounding',
        bridgeConcept: 'Symbol Grounding Problem vs. Enactive Sense-Making & Brooks',
        structuralParallel:
          'Harnad’s Symbol Grounding Problem (Chinese Room syntax unanchored to world meaning) echoes Brooks’ critique of GOFAI and Varela’s enactive grounding of meaning in embodied sensorimotor coupling.',
        keyContrast:
          'Harnad sought hybrid symbolic-connectionist transduction, whereas Radical Enactivists (Hutto & Myin) abandon internal semantic symbols at the basic sensorimotor level altogether.',
        teachingBridge: 'Connect Searle’s Chinese Room directly to Brooks’ "The world is its own best model" and Varela’s *sense-making*.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-4e-monolith',
      trapName: 'Treating "4E Cognition" as One Monolithic Anti-Representational Theory',
      subfield: 'embodied-enactive-cognition',
      severity: 'Classic',
      confusedPair: 'Weak/Causal Embodiment & Embeddedness vs. Strong Enactivism & Extended Constitution',
      whySmartLearnersFallForIt:
      'Because "4E" groups Embodied, Embedded, Enactive, and Extended under one umbrella acronym.',
      exactDistinction:
        'Embodied and Embedded claims are compatible with classical internalist constitution (Rupert champions HEMC while rejecting HEC; Goldman defends "moderate embodied" internal representations), whereas Extended Mind breaks skull boundaries for vehicles and Radical Enactivism rejects all basic internal representations.',
      primarySourceDisproof: 'Robert Rupert (2009); Mark Rowlands, The New Science of the Mind (2010); Hutto & Myin (2013).',
      quickDiagnosticTest: 'Ask: "Does this E merely say body/world *influences* brain states, or *constitutes* mind / *eliminates* symbols?"',
      argueToExposeIt: 'Show that Andy Clark (pro-representation, pro-Extended) and Hutto & Myin (anti-representation REC) disagree sharply despite both wearing the 4E badge!',
    },
    {
      id: 'dist-gibson-anti-brain',
      trapName: 'Thinking Gibson’s Direct Perception Claims Vision Happens Without a Brain',
      subfield: 'embodied-enactive-cognition',
      severity: 'Classic',
      confusedPair: 'No *computational inferential reconstruction* from static 2D snapshots vs. No *neural processing* whatsoever',
      whySmartLearnersFallForIt:
        'Gibson’s polemic against "mental representations and retinal inferences" makes it sound like the eyeball connects straight to magic.',
      exactDistinction:
        'Gibson explicitly insists the nervous system *resonates* to higher-order invariants across active exploration—complex neurobiology is causally indispensable, even though perception is epistemically *direct* (unmediated by inferential premises or inner 2D-to-3D picture assembly).',
      primarySourceDisproof: 'J. J. Gibson, The Ecological Approach to Visual Perception (1979), Ch. 14 ("The Theory of Information Pickup").',
      quickDiagnosticTest: 'Separate *causal neural mediation* (Gibson accepts!) from *epistemic/representational inference* (Gibson rejects!).',
      argueToExposeIt: 'Point out that Gibson called his neural metaphor "tuning/resonance" (like a radio tuning into a broadcast), not "brain-free vision."',
    },
    {
      id: 'dist-otto-notebook-conscious',
      trapName: 'Thinking Clark & Chalmers Claim the Paper Notebook *Itself* Has Beliefs or Consciousness',
      subfield: 'extended-embedded-mind',
      severity: 'Classic',
      confusedPair: 'A notebook on a table thinking on its own vs. The *coupled Otto-plus-notebook system* instantiating a cognitive belief',
      whySmartLearnersFallForIt:
        'Caricatures mock "believing a spiral pad has thoughts."',
      exactDistinction:
        'Nobody claims an unplugged notebook sitting on a shelf believes anything—just as an isolated clump of hippocampal neurons in a petri dish believes nothing! Extended Mind claims the **coupled human-plus-notebook system** is the minimal cognitive unit realizing Otto’s standing belief.',
      primarySourceDisproof: 'Clark & Chalmers, "The Extended Mind" (1998); Clark, Supersizing the Mind (2008).',
      quickDiagnosticTest: 'Ask: "Does an isolated neuron in a dish hold beliefs? No—only the integrated system does."',
      argueToExposeIt: 'Invoke Clark’s *Systems-Level Reply* against Adams & Aizawa.',
    },
    {
      id: 'dist-epistemic-vs-pragmatic-blur',
      trapName: 'Treating Every Physical Tool Movement as Pragmatic Action',
      subfield: 'extended-embedded-mind',
      severity: 'Subtle',
      confusedPair: 'Moving an object closer to a physical goal (*Pragmatic*) vs. Moving an object to simplify mental computation (*Epistemic*)',
      whySmartLearnersFallForIt:
        'In Tetris, rotating a block *also* happens to prepare its orientation before dropping.',
      exactDistinction:
        'Kirsh & Maglio (1994) demonstrated statistically that skilled Tetris players execute *unnecessary extra rotations* early in the drop—moves that move *away* from or overshoot the final landing orientation purely to offload costly ~800 ms mental rotation onto fast ~100 ms screen inspection.',
      primarySourceDisproof: 'David Kirsh & Paul Maglio, "On Distinguishing Epistemic from Pragmatic Action" (Cognitive Science, 1994).',
      quickDiagnosticTest: 'Does the action shorten physical distance to the goal, or shorten internal mental computation?',
      argueToExposeIt: 'Point to *overshoot/extra rotations* in Tetris or rearranging Scrabble tiles—physically zero progress, cognitively huge savings!',
    },
    {
      id: 'dist-pp-bottom-up-copy',
      trapName: 'Misreading Predictive Processing as Sending Raw Sensory Copies Upward',
      subfield: 'predictive-processing-fep',
      severity: 'Lethal',
      confusedPair: 'Feedforward sensory feature forwarding (raw pixels → edges → objects) vs. Residual *Prediction Error* forwarding (only *mismatches* ascend)',
      whySmartLearnersFallForIt:
        'Even neuroscience textbooks describe sensory cortex primarily as a bottom-up feature hierarchy.',
      exactDistinction:
        'In predictive coding (Rao & Ballard 1999; Friston 2010), ascending pathways carry **only residual prediction errors** (`input − prediction`), NOT raw sensory representations! When predictions match reality cleanly, forward error units fall silent ("explaining away").',
      primarySourceDisproof: 'Rao & Ballard (1999); Andy Clark, "Whatever Next?" (BBS, 2013).',
      quickDiagnosticTest: 'Ask: "If the brain’s top-down guess is 100% accurate, what travels up the ascending forward stream?" Answer: Nothing (zero error)!',
      argueToExposeIt: 'Use Rao & Ballard’s classic end-stopping visual-cortex explanation: V1 neurons *reduce* firing when surrounding context predicts the line segment!',
    },
    {
      id: 'dist-active-inference-motor-commands',
      trapName: 'Assuming Fristonian Active Inference Retains Classical Motor-Force Commands',
      subfield: 'predictive-processing-fep',
      severity: 'Lethal',
      confusedPair: 'Classical inverse-dynamics motor commands (`torque = f(desired_trajectory)`) vs. Active Inference proprioceptive sensory predictions fulfilled by reflexes',
      whySmartLearnersFallForIt:
        'Every standard motor neuroscience textbook teaches forward + inverse models computing motor commands.',
      exactDistinction:
        'In Friston’s Active Inference (Adams, Shipp & Friston 2013; Parr et al. 2022), descending corticospinal signals are **not motor force commands**; they are **proprioceptive sensory predictions** ("my limb is at position X"). Spinal reflex arcs physically contract muscles to cancel the mismatch while tactile/proprioceptive error gain is attenuated!',
      primarySourceDisproof: 'Rick A. Adams, Stewart Shipp & Karl J. Friston, "Predictions Not Commands" (Brain Structure and Function, 2013).',
      quickDiagnosticTest: 'Look for the key title: *"Predictions Not Commands"*—if descending signals command muscle torque directly, it is classical control, NOT Active Inference!',
      argueToExposeIt: 'Explain why classical inverse kinematics is hard (ill-posed many-to-one mapping), whereas predicting desired proprioceptive endpoints lets spinal feedback handle physics automatically.',
    },
  ],
  questions: [
    // =========================================================================
    // SUBFIELD 1: embodied-enactive-cognition (Questions 1..20)
    // =========================================================================
    {
      id: 'c4e-q001',
      number: 1,
      tier: 'Basic',
      subfield: 'embodied-enactive-cognition',
      topic: 'Varela, Thompson & Rosch’s Enactive Middle Way',
      sourceAnchor: 'Varela, Thompson & Rosch, The Embodied Mind (1991), Ch. 8',
      stem: 'What are the two philosophical extremes between which Varela, Thompson, and Rosch’s "enactive" approach charts a middle way in *The Embodied Mind*?',
      options: [
        'Substance dualism and eliminative materialism.',
        'Objectivist realism (cognition recovers a pregiven world) and subjectivist idealism (mind arbitrarily projects an inner world).',
        'Behaviorism and evolutionary psychology.',
        'Bayesian predictive coding and classical connectionism.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Varela, Thompson, and Rosch critique both the "chicken" position (cognition mirrors/recovers a pregiven, observer-independent world) and the "egg" position (mind projects a world internally), proposing instead that organism and world are co-determined through structural coupling and embodied enaction.',
      teachingTakeaway:
        'Enactivism is neither realism-as-mirroring nor idealism-as-projection—it is co-enactment ("laying down a path in walking").',
      distractorAnalysis: {
        0: {
          trapName: 'Metaphysics Suite Drift',
          whyTempting: 'Dualism vs. eliminativism is a classic mind-body opposition.',
          refutation: 'The Embodied Mind targets representational epistemology (realism vs. idealism), not Cartesian ghost-substances.',
        },
        2: {
          trapName: 'Anachronistic Pairing',
          whyTempting: 'Behaviorism and evolutionary psychology were major 20th-century movements.',
          refutation: 'Varela, Thompson & Rosch specifically frame their Middle Way against objectivist cognitivism ("chicken") and solipsistic idealism ("egg").',
        },
        3: {
          trapName: 'Late-Period Projection',
          whyTempting: 'Predictive coding appears later in this same suite.',
          refutation: 'Bayesian predictive processing rose to philosophical prominence in the 2010s, two decades after The Embodied Mind (1991).',
        },
      },
    },
    {
      id: 'c4e-q002',
      number: 2,
      tier: 'Basic',
      subfield: 'embodied-enactive-cognition',
      topic: 'Autopoiesis Defined',
      sourceAnchor: 'Maturana & Varela (1980); Varela, Thompson & Rosch (1991)',
      stem: 'Which property strictly distinguishes an **autopoietic** system (such as a living biological cell) from an **allopoietic** system (such as an automobile assembly line)?',
      options: [
        'An autopoietic system contains more silicon transistors than carbon molecules.',
        'An autopoietic system continuously regenerates the very metabolic components and semi-permeable boundary that constitute it as an autonomous unit.',
        'An autopoietic system operates completely closed off from all energy or matter exchange with its environment.',
        'An autopoietic system stores explicit symbolic instructions in an external notebook.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Autopoiesis ("self-production") means a network of processes continuously manufactures the very constituents and bounding membrane that sustain the network itself—unlike an allopoietic factory, which produces cars rather than rebuilding its own factory walls.',
      teachingTakeaway:
        'Autopoiesis = self-producing network inside a self-produced boundary, thermodynamically open yet organizationally autonomous.',
      distractorAnalysis: {
        0: {
          trapName: 'Substrate Inversion',
          whyTempting: 'Silicon vs. carbon often appears in functionalism debates.',
          refutation: 'Biological cells are carbon-based metabolic networks, not silicon hardware.',
        },
        2: {
          trapName: 'Thermodynamic Closure Confusion',
          whyTempting: 'Maturana & Varela describe autopoietic systems as "operationally closed."',
          refutation: 'Operational/organizational closure means circular self-production, NOT thermodynamic isolation—cells must continuously exchange matter and energy with the environment to avoid equilibrium death.',
        },
        3: {
          trapName: 'Subfield Mix-Up',
          whyTempting: 'Notebooks belong to Clark & Chalmers’ Extended Mind.',
          refutation: 'Autopoiesis is cellular biological self-organization, prior to externalized human artifacts.',
        },
      },
    },
    {
      id: 'c4e-q003',
      number: 3,
      tier: 'Intermediate',
      subfield: 'embodied-enactive-cognition',
      topic: 'Di Paolo’s Adaptivity Upgrade',
      sourceAnchor: 'Ezequiel Di Paolo, "Autopoiesis, Adaptivity, Teleology, Agency" (2005)',
      stem: 'Why did Ezequiel Di Paolo (2005) argue that bare Maturana–Varela *autopoiesis* is insufficient on its own to explain biological **sense-making** and teleological normativity?',
      options: [
        'Because bare autopoiesis presupposes Cartesian substance dualism.',
        'Because bare autopoiesis is strictly binary (either self-production persists or the organism dies) and lacks *adaptivity*—the graded capacity to monitor virtual tendencies toward or away from viability boundaries before fatal breakdown.',
        'Because autopoietic systems lack any semi-permeable physical membrane.',
        'Because Maturana & Varela denied that living bacteria move in fluid environments.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Di Paolo (2005) demonstrated a crucial gap: an all-or-nothing autopoietic loop either survives or disintegrates, providing no internal metric of "getting closer to danger vs. thriving." Adding *adaptivity* supplies graded self-regulation relative to virtual viability boundaries, grounding genuine sense-making.',
      teachingTakeaway:
        'Bare autopoiesis = binary alive/dead; Adaptivity = graded steering away from the cliff edge before falling.',
      distractorAnalysis: {
        0: {
          trapName: 'Dualism Misattribution',
          whyTempting: 'Critics sometimes accuse various theories of covert dualism.',
          refutation: 'Autopoiesis is thoroughly naturalistic and anti-dualist; its problem was binary normativity, not Cartesian ghost-stuff.',
        },
        2: {
          trapName: 'Definition Contradiction',
          whyTempting: 'Sounds like a technical detail.',
          refutation: 'A semi-permeable boundary (like a lipid cell membrane) is literally part of the classical autopoiesis definition.',
        },
        3: {
          trapName: 'Empirical Fabrication',
          whyTempting: 'Bacteria are simple organisms.',
          refutation: 'Varela explicitly used motile E. coli chemotaxis as the flagship illustration of sense-making!',
        },
      },
    },
    {
      id: 'c4e-q004',
      number: 4,
      tier: 'Basic',
      subfield: 'embodied-enactive-cognition',
      topic: 'Gibsonian Affordances',
      sourceAnchor: 'J. J. Gibson, The Ecological Approach to Visual Perception (1979)',
      stem: 'According to J. J. Gibson, which statement accurately characterizes an **affordance** (such as a stair being "climbable")?',
      options: [
        'It is a purely subjective emotional projection invented inside the perceiver’s frontal cortex.',
        'It is an observer-independent intrinsic physical property like mass in kilograms.',
        'It is a relational action possibility jointly constituted by environmental surface layout and an animal’s specific bodily capacities.',
        'It is a linguistic rule learned solely through formal classroom geometry.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Gibson famously wrote that an affordance cuts across the subjective–objective dichotomy: a 30 cm step affords stepping-up for an adult human yet is an insurmountable cliff for an infant or ant, because affordances are real relational invariants scaled to animal effectors.',
      teachingTakeaway:
        'Affordances are neither "inside the mind" nor "bare physics alone"—they live in the organism–environment relation.',
      distractorAnalysis: {
        0: {
          trapName: 'Subjectivist Reduction',
          whyTempting: 'Value-laden terms ("climbable," "edible") often sound purely subjective.',
          refutation: 'Gibson insists affordances are real ecological facts specified directly in optic invariants, not arbitrary mental projections.',
        },
        1: {
          trapName: 'Naive Objectivism',
          whyTempting: 'Gibson defends realism against representationalism.',
          refutation: 'Mass stays identical for an ant and a giant, whereas "climbability" changes when leg length changes (Warren 1984).',
        },
        3: {
          trapName: 'Intellectualist Distortion',
          whyTempting: 'Geometry measures risers and angles.',
          refutation: 'Non-linguistic animals and infants perceive affordances directly via movement without formal geometric rules.',
        },
      },
    },
    {
      id: 'c4e-q005',
      number: 5,
      tier: 'Intermediate',
      subfield: 'embodied-enactive-cognition',
      topic: 'Gibson’s Direct Perception & Optic Invariants',
      sourceAnchor: 'J. J. Gibson (1979); Lee (1976) Tau Theory',
      stem: 'How does Gibson’s **Direct Perception** overcome classical Helmholtzian "poverty of the stimulus" arguments about flat 2D retinal images?',
      options: [
        'By proposing that the retina actually captures a 3D holographic photograph directly on rods and cones.',
        'By showing that an actively moving animal generates spatiotemporal invariants in the ambient optic array (e.g., optic flow expansion rate `τ` specifying time-to-contact) that unambiguously specify affordances without 2D-to-3D inferential guesswork.',
        'By claiming vision relies 100% on verbal testimony from other observers.',
        'By proving human eyes contain miniature ultrasonic sonar emitters.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Classical vision scientists clamped heads still and stared at static 2D snapshots, creating artificial ambiguity. Once the organism moves through a textured environment, continuous optic flow carries law-governed higher-order invariants (like `τ`) that directly specify approach, collision, and surface layout.',
      teachingTakeaway:
        'Static eyes see an ambiguous 2D puzzle; moving bodies sweep out unambiguous invariants in the ambient optic array.',
      distractorAnalysis: {
        0: {
          trapName: 'Anatomical Nonsense',
          whyTempting: 'Sounds like a quick fix to 2D flatness.',
          refutation: 'Gibson accepts retinal physiology; he replaces *static snapshot* input analysis with *ambient optic array* dynamics over time.',
        },
        2: {
          trapName: 'Social Epistemology Confusion',
          whyTempting: 'Testimony is another source of knowledge.',
          refutation: 'Direct perception operates immediately in solo animal locomotion long before language.',
        },
        3: {
          trapName: 'Sensory Modality Error',
          whyTempting: 'Bats use echolocation.',
          refutation: 'Human vision picks up structured reflected ambient light, not emitted ultrasound.',
        },
      },
    },
    {
      id: 'c4e-q006',
      number: 6,
      tier: 'Intermediate',
      subfield: 'embodied-enactive-cognition',
      topic: 'O’Regan & Noë’s Sensorimotor Contingency Theory',
      sourceAnchor: 'O’Regan & Noë, "A Sensorimotor Account of Vision and Visual Consciousness" (BBS, 2001)',
      stem: 'In O’Regan and Noë’s Sensorimotor Contingency Theory (SMCT), why does a tactile vision substitution system (TVSS) begin to feel quasi-spatial and visual to a blind user *only* after active practice?',
      options: [
        'Because tactile receptors on the tongue physically mutate into retinal cones after two weeks.',
        'Because perceptual phenomenology arises from actively exercising practical mastery of lawful sensorimotor contingencies—only when the user steers the camera and tracks how vibrations vary with movement does spatial structure emerge.',
        'Because passive stimulation automatically downloads a 3D CAD map into Broca’s area.',
        'Because TVSS works exclusively through unconscious auditory subliminal cues.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Bach-y-Rita’s TVSS experiments, passive skin stimulation feels merely like tingling vibrations on the skin. Only when the user actively pans and tilts the camera—mastering how inputs expand when approaching or shift when turning—do those vibrations transform into perceptual awareness of distal objects.',
      teachingTakeaway:
        'Same tactile pins, radically different phenomenology: passive tingling vs. active mastery of sensorimotor laws.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Miracle',
          whyTempting: 'Cross-modal plasticity does occur in cortex.',
          refutation: 'Tongue mechanoreceptors remain tactile nerves; what changes is sensorimotor contingency mastery.',
        },
        2: {
          trapName: 'GOFAI Projection',
          whyTempting: 'CAD maps sound computational.',
          refutation: 'O’Regan & Noë explicitly reject passive internal CAD map construction; active exploration is mandatory.',
        },
        3: {
          trapName: 'Modality Fabrication',
          whyTempting: 'Sensory substitution can use audio (vOICe), too.',
          refutation: 'Bach-y-Rita’s classic TVSS drives tactile pin/electrode arrays, and *active motor control*—not hidden audio—explains spatial externalization.',
        },
      },
    },
    {
      id: 'c4e-q007',
      number: 7,
      tier: 'Basic',
      subfield: 'embodied-enactive-cognition',
      topic: 'Change Blindness & The World as Outside Memory',
      sourceAnchor: 'O’Regan & Noë (2001); Simons & Chabris (1999)',
      stem: 'How do O’Regan and Noë interpret **change blindness** (failing to notice dramatic swaps in a visual scene during a brief flicker or saccade)?',
      options: [
        'It proves visual consciousness does not exist at all (eliminative illusionism about all behavior).',
        'It refutes the "grand illusion" of an internal high-resolution mental picture, showing we instead use the external world as an "outside memory" sampled on demand by rapid eye movements.',
        'It proves the retina transmits zero color information beyond the fovea.',
        'It shows humans have photographic eidetic memory that overwrites old scenes automatically.',
      ],
      correctIndex: 1,
      correctExplanation:
        'If cortex stored a rich, pixel-accurate internal picture of the entire visual field, swapping a background building during a flicker would clash glaringly with the inner replica. Change blindness confirms we leave details in the world and query them instantaneously via saccades.',
      teachingTakeaway:
        'Vision feels richly present everywhere not because it is buffered inside V1, but because any detail is one 200 ms eye flick away.',
      distractorAnalysis: {
        0: {
          trapName: 'Hyper-Eliminativist Leap',
          whyTempting: 'O’Regan & Noë call the *internal high-res snapshot* a "grand illusion."',
          refutation: 'They explain genuine visual phenomenology via active sensorimotor access rather than denying visual experience.',
        },
        2: {
          trapName: 'Exaggerated Physiology',
          whyTempting: 'Foveal resolution is indeed much higher than peripheral acuity.',
          refutation: 'Peripheral vision detects low-frequency color and motion, yet observers still miss huge central/midground swaps when transients are masked.',
        },
        3: {
          trapName: 'Self-Contradiction',
          whyTempting: 'Uses memory vocabulary.',
          refutation: 'Photographic eidetic memory would *prevent* change blindness, not produce it.',
        },
      },
    },
    {
      id: 'c4e-q008',
      number: 8,
      tier: 'Basic',
      subfield: 'embodied-enactive-cognition',
      topic: 'Gallagher’s Body Image vs. Body Schema',
      sourceAnchor: 'Shaun Gallagher, How the Body Shapes the Mind (2005)',
      stem: 'Which pair accurately matches Shaun Gallagher’s (2005) distinction between **Body Schema** and **Body Image**, along with its classic clinical double dissociation?',
      options: [
        'Body Schema = conscious emotional vanity about one’s looks (lost in anorexia); Body Image = unconscious spinal knee-jerk reflexes (lost in Ian Waterman).',
        'Body Schema = pre-reflective, subpersonal sensorimotor capacities regulating posture and movement (severely disrupted in deafferented patient Ian Waterman); Body Image = conscious perceptions, attitudes, and beliefs about one’s own body (distorted in unilateral personal neglect).',
        'Both terms denote the exact same primary motor cortex homunculus map.',
        'Body Schema operates only during REM sleep, whereas Body Image operates only during wakefulness.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Gallagher untangled decades of terminological confusion by showing a crisp double dissociation: Ian Waterman lost proprioceptive/tactile input below the neck, destroying his automatic *Body Schema* so he could stand only by consciously monitoring limbs with his visual *Body Image*; personal neglect patients show the opposite pattern.',
      teachingTakeaway:
        'Body Schema = pre-reflective motor autopilot (Ian Waterman lost it); Body Image = conscious body-as-object (distorted in neglect/anorexia).',
      distractorAnalysis: {
        0: {
          trapName: 'Inverted Pair Trap',
          whyTempting: 'Uses the exact clinical conditions (Ian Waterman, anorexia) in swapped roles.',
          refutation: 'Ian Waterman lost his subpersonal *Body Schema*, NOT his conscious Body Image—in fact, his intact visual Body Image is what kept him walking!',
        },
        2: {
          trapName: 'Pre-2005 Conflation',
          whyTempting: 'Early 20th-century neurology often blurred the terms.',
          refutation: 'Gallagher’s entire 2005 book is devoted to showing why clinical double dissociations forbid treating them as one system.',
        },
        3: {
          trapName: 'Sleep/Wake Fabrication',
          whyTempting: 'REM atonia involves motor inhibition.',
          refutation: 'Body Schema continuously governs awake walking, reaching, and balance.',
        },
      },
    },
    {
      id: 'c4e-q009',
      number: 9,
      tier: 'Intermediate',
      subfield: 'embodied-enactive-cognition',
      topic: 'Ian Waterman’s Deafferentation Lesson',
      sourceAnchor: 'Gallagher & Cole (1995); Gallagher (2005)',
      stem: 'Why does deafferented patient Ian Waterman collapse immediately if the room lights suddenly go out while he is standing?',
      options: [
        'Because his motor nerves to his leg muscles are severed, causing complete paralysis regardless of lighting.',
        'Because without proprioceptive feedback, his automatic *Body Schema* cannot regulate posture covertly, forcing him to substitute continuous conscious visual attention via his *Body Image*—which fails in darkness.',
        'Because darkness triggers an epileptic seizure in visual cortex.',
        'Because his vestibular inner ear turns off whenever photons stop hitting the cornea.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Waterman’s efferent motor nerves remained intact, yet viral sensory neuropathy destroyed large myelinated proprioceptive fibers. Lacking an automatic Body Schema, he painstakingly relearned to stand and walk by visually watching every limb (using conscious Body Image)—meaning darkness removes his sole compensatory feedback channel.',
      teachingTakeaway:
        'Waterman proves how exhaustingly effortful everyday movement would become if conscious Body Image had to replace our invisible Body Schema.',
      distractorAnalysis: {
        0: {
          trapName: 'Efferent vs. Afferent Confusion',
          whyTempting: 'Collapse looks like motor paralysis.',
          refutation: 'Waterman’s *motor* (efferent) fibers are completely intact; his *sensory* (afferent) proprioceptive fibers were destroyed.',
        },
        2: {
          trapName: 'Medical Fabrication',
          whyTempting: 'Photosensitive epilepsy exists in neurology.',
          refutation: 'Waterman’s collapse in darkness is mechanical loss of visual postural feedback, not seizure activity.',
        },
        3: {
          trapName: 'Vestibular Error',
          whyTempting: 'Balance involves the vestibular system.',
          refutation: 'Vestibular organs respond to gravity and head acceleration independent of room lighting, yet cannot compensate alone for absent limb proprioception.',
        },
      },
    },
    {
      id: 'c4e-q010',
      number: 10,
      tier: 'Basic',
      subfield: 'embodied-enactive-cognition',
      topic: 'Rodney Brooks’ Subsumption Architecture',
      sourceAnchor: 'Rodney A. Brooks, "Intelligence Without Representation" (1991)',
      stem: 'What was Rodney Brooks’ central engineering slogan and architectural break from classical GOFAI robotics (*Sense → Model → Plan → Act*)?',
      options: [
        'Build an ever-deeper 3D symbolic ontology inside LISP before activating wheel motors.',
        '"The world is its own best model"—wire parallel sensorimotor behavior layers directly from sensors to actuators (subsumption), bypassing centralized symbolic world-models.',
        'Replace all sensors with pre-programmed open-loop trajectories impervious to environmental feedback.',
        'Train billion-parameter internet text transformers before attaching robotic grippers.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Brooks’ MIT Mobot Lab robots (Allen, Herbert, Genghis) dismantled the slow Sense–Model–Plan–Act bottleneck by coupling parallel, reactive behavior layers directly to physical sensors and actuators, letting higher behaviors inhibit or subsume lower ones without maintaining an internal symbolic replica of the room.',
      teachingTakeaway:
        'Instead of spending minutes updating an inner 3D map, query the physical world continuously via fast sensor-motor layers.',
      distractorAnalysis: {
        0: {
          trapName: 'Target Inversion',
          whyTempting: 'Describes classical GOFAI (like Shakey the Robot).',
          refutation: 'That is the exact Sense–Model–Plan–Act paradigm Brooks overthrew.',
        },
        2: {
          trapName: 'Open-Loop Error',
          whyTempting: 'Simple reflexes sound rigid.',
          refutation: 'Subsumption architecture is intensely *closed-loop* and sensor-driven, continuously reacting to clutter.',
        },
        3: {
          trapName: '2020s Anachronism',
          whyTempting: 'Modern VLA robots use transformers.',
          refutation: 'Brooks wrote in 1990–1991 long before modern foundation models, championing minimal insect-inspired reactive circuits.',
        },
      },
    },
    {
      id: 'c4e-q011',
      number: 11,
      tier: 'Intermediate',
      subfield: 'embodied-enactive-cognition',
      topic: 'Goldin-Meadow’s Co-Speech Gesture Evidence',
      sourceAnchor: 'Susan Goldin-Meadow, Hearing Gesture (2003); Iverson & Goldin-Meadow (1998); Goldin-Meadow et al. (2001)',
      stem: 'Which empirical finding by Susan Goldin-Meadow and colleagues most decisively refutes the view that hand gestures serve *solely* as communicative decoration for a listener’s eyes?',
      options: [
        'Speakers stop gesturing completely whenever they talk on a telephone.',
        'Congenitally blind speakers gesture even when knowingly speaking to blind listeners, and allowing speakers to gesture during math explanations significantly improves simultaneous recall on an unrelated working-memory list.',
        'Gesture frequency correlates negatively with vocabulary size in every language.',
        'Sitting on one’s hands increases mathematical problem-solving speed by removing motor distractions.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Two landmark findings prove gesture plays an active *intra-cognitive* role for the speaker: (1) congenitally blind people gesture while knowingly talking to blind peers (where visual audience design makes zero sense), and (2) dual-task studies show gesturing frees working-memory capacity for unrelated list recall.',
      teachingTakeaway:
        'Hands help *the speaker’s own mind* think—reducing working memory load even when nobody can see them.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Falsehood',
          whyTempting: 'People think gesture is for eye contact.',
          refutation: 'People famously gesture vigorously while talking on the phone or alone!',
        },
        2: {
          trapName: 'Invented Correlation',
          whyTempting: 'Sounds like a plausible developmental guess.',
          refutation: 'Gesture–speech mismatches actually *predict* conceptual readiness to advance in math and conservation learning.',
        },
        3: {
          trapName: 'Opposite Finding',
          whyTempting: 'Assumes movement steals attention.',
          refutation: 'Goldin-Meadow et al. (2001) found the exact opposite: restricting hands *impairs* working-memory retention.',
        },
      },
    },
    {
      id: 'c4e-q012',
      number: 12,
      tier: 'Intermediate',
      subfield: 'embodied-enactive-cognition',
      topic: 'Gesture–Speech Mismatch',
      sourceAnchor: 'Goldin-Meadow, Hearing Gesture (2003)',
      stem: 'In Goldin-Meadow’s studies of children solving Piagetian conservation or math equivalence tasks (`4 + 3 + 5 = __ + 5`), what does a **gesture–speech mismatch** reliably diagnose?',
      options: [
        'A severe cerebellar motor disorder preventing hand-mouth synchronization.',
        'A transitional state of conceptual readiness in which the child’s hands enact a correct emerging strategy not yet articulated in verbal speech—predicting high responsiveness to instruction.',
        'Deliberate deception or test anxiety in classroom settings.',
        'Irreversible developmental stagnation where instruction will fail.',
      ],
      correctIndex: 1,
      correctExplanation:
        'When a child verbally explains an incorrect "add all numbers" rule while simultaneously gesturing an equalizing/grouping motion across the equation, they are at the tipping point of conceptual change and benefit dramatically more from subsequent teaching than non-mismatching peers.',
      teachingTakeaway:
        'Hands often grasp an emerging conceptual structure *before* verbal thought can articulate it.',
      distractorAnalysis: {
        0: {
          trapName: 'Motor Pathology Trap',
          whyTempting: 'The word "mismatch" sounds like motor incoordination.',
          refutation: 'The mismatch is *conceptual* (two different problem-solving strategies expressed across gesture and speech), not motor ataxia.',
        },
        2: {
          trapName: 'Pragmatic Misread',
          whyTempting: 'Body-language pop psychology equates mismatch with lying.',
          refutation: 'In cognitive development, gesture–speech mismatch reflects implicit embodied knowledge outpacing explicit speech.',
        },
        3: {
          trapName: 'Inverted Diagnostic',
          whyTempting: 'Conflict sounds like confusion.',
          refutation: 'Goldin-Meadow proved mismatching children are *most* ready to learn from brief instruction!',
        },
      },
    },
    {
      id: 'c4e-q013',
      number: 13,
      tier: 'Intermediate',
      subfield: 'embodied-enactive-cognition',
      topic: 'Participatory Sense-Making',
      sourceAnchor: 'Hanne De Jaegher & Ezequiel Di Paolo (2007); Auvray et al. (2009)',
      stem: 'What does De Jaegher and Di Paolo’s **Participatory Sense-Making** (supported by Auvray et al.’s *Perceptual Crossing* experiment) claim against classical "Theory of Mind" mindreading accounts?',
      options: [
        'Humans never form beliefs about other people’s intentions at all.',
        'Social understanding can emerge directly from the autonomous, mutually coordinated dynamics *between* interacting bodies rather than solely via detached inside-the-skull belief-inference or offline simulation.',
        'Visual gaze conveys zero social information compared to written text.',
        'Social cognition is completely explained by innate Chomsky-style syntactic modules.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Auvray’s perceptual crossing study, blindfolded pairs identify each other along a 1D virtual line not by modeling inner mental states, but because mutual exploratory oscillation stabilizes dynamically *only* when two active agents meet (unlike static objects or passive recordings). Interaction itself co-constitutes social sense-making.',
      teachingTakeaway:
        'Meaning in conversation or hallway-dodging lives partly in the *coupled interactive loop* between people, not purely inside two isolated brains.',
      distractorAnalysis: {
        0: {
          trapName: 'Straw-Man Overstatement',
          whyTempting: 'Radical claims sound all-or-nothing.',
          refutation: 'De Jaegher & Di Paolo acknowledge offline third-person inference exists, yet deny it is the primary or sole mechanism of social cognition.',
        },
        2: {
          trapName: 'Empirical Contradiction',
          whyTempting: 'Text dominates online life.',
          refutation: 'Embodied social enactivism stresses real-time gaze, timing, posture, and bodily contingency.',
        },
        3: {
          trapName: 'Nativist Confusion',
          whyTempting: 'Modularity often competes in cognitive science.',
          refutation: 'Chomskyan syntax modules represent classic internalist cognitivism, the opposite of participatory enactivism.',
        },
      },
    },
    {
      id: 'c4e-q014',
      number: 14,
      tier: 'Advanced',
      subfield: 'embodied-enactive-cognition',
      topic: 'Clark & Toribio’s Representation-Hungry Problem',
      sourceAnchor: 'Andy Clark & Josefa Toribio, "Doing Without Representing?" (Synthese, 1994)',
      stem: 'Which pair of cognitive demands defines **representation-hungry** problems that Clark and Toribio (1994) argue outstrip purely online, non-representational sensorimotor coupling?',
      options: [
        'Balance control during walking and reflexive pupil dilation.',
        'Tracking **absent/distal/counterfactual** states of affairs AND categorizing **unruly/physically disjunctive** properties lacking any invariant physical stimulus signature.',
        'Swimming up a sucrose gradient and avoiding sudden loud bangs.',
        'Detecting edge contrast in V1 and balancing on a bicycle.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Clark & Toribio drew a surgical boundary inside 4E: online coupling excels when stimuli continuously guide action, yet *representation-hungry* tasks—reasoning about absent/counterfactual targets (next year’s trip) or physically disjunctive categories ("things worth over USD 500")—lack immediate invariant physical signals and appear to demand internal or external stand-ins.',
      teachingTakeaway:
        'Absent targets + physically unruly categories = the representation-hungry wall against pure anti-representationalism.',
      distractorAnalysis: {
        0: {
          trapName: 'Online Motor Trap',
          whyTempting: 'Complex biomechanics feels hard.',
          refutation: 'Walking balance and pupil reflexes are classic *continuous online* loops driven directly by immediate sensory feedback.',
        },
        2: {
          trapName: 'Simple Chemotaxis Trap',
          whyTempting: 'Bacteria are enactive favorites.',
          refutation: 'Sucrose gradients and loud bangs are literally *physically present* stimuli right at the sensor surface!',
        },
        3: {
          trapName: 'Sensorimotor Coupling Example',
          whyTempting: 'Bicycle balance requires skilled dynamics.',
          refutation: 'Bicycle balance relies on real-time vestibular and optic feedback—not absent or disjunctive conceptual targets.',
        },
      },
    },
    {
      id: 'c4e-q015',
      number: 15,
      tier: 'Expert',
      subfield: 'embodied-enactive-cognition',
      topic: 'Radical Enactivism (REC) & The Hard Problem of Content',
      sourceAnchor: 'Daniel Hutto & Erik Myin, Radicalizing Enactivism (2013)',
      stem: 'What is Hutto and Myin’s **Hard Problem of Content** in *Radicalizing Enactivism* (2013)?',
      options: [
        'The engineering difficulty of storing high-definition video inside limited hippocampal synapses.',
        'The explanatory impossibility of deriving truth-apt, accuracy-normative **semantic content** (capable of misrepresentation) solely from physical causal covariance or informational tracking ("information-as-covariance") without public socio-linguistic scaffolding.',
        'The difficulty of translating German phenomenological terminology into English.',
        'The challenge of explaining conscious pain qualia using neurochemistry.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Hutto & Myin distinguish harmless *covariance* (tree rings covarying with age—never "false") from *semantic content* (truth-evaluable claims). They argue naturalizing theories (Dretske, Fodor, Millikan) fail to bridge mere physical covariation to genuine semantic truth-conditions in non-linguistic brains—leading REC to strip basic minds of all representational content.',
      teachingTakeaway:
        'Covariance ≠ Content: smoke tracks fire without ever "saying" something true or false; truth-conditions require socio-linguistic culture.',
      distractorAnalysis: {
        0: {
          trapName: 'Engineering Compression Distractor',
          whyTempting: 'Sounds like a data-storage bottleneck.',
          refutation: 'The Hard Problem of Content is philosophical/foundational (covariance vs. normative truth-conditions), not gigabyte capacity.',
        },
        2: {
          trapName: 'Literal Wordplay',
          whyTempting: 'Phenomenology does have dense terminology.',
          refutation: 'REC’s Hard Problem of Content is named as a deliberate parallel to Chalmers’ Hard Problem of Consciousness.',
        },
        3: {
          trapName: 'Consciousness/Intentionality Swap',
          whyTempting: 'Chalmers coined "Hard Problem of Consciousness."',
          refutation: 'Hutto & Myin’s Hard Problem targets *semantic content/intentionality*, not phenomenal qualia alone.',
        },
      },
    },
    {
      id: 'c4e-q016',
      number: 16,
      tier: 'Advanced',
      subfield: 'embodied-enactive-cognition',
      topic: 'Fodor & Pylyshyn vs. Gibson',
      sourceAnchor: 'Jerry Fodor & Zenon Pylyshyn, "How Direct Is Visual Perception?" (Cognition, 1981)',
      stem: 'What was Fodor and Pylyshyn’s (1981) classic computationalist counter-objection to Gibson’s claim that animals directly pick up affordances like "being a mailbox" or "climbability"?',
      options: [
        'They denied that light travels in straight lines between surfaces and retinas.',
        'They argued that distinguishing higher-order ecological invariants still requires internal computational mechanisms that transduce local physical properties and inferentially assign functional categories—meaning perception cannot bypass internal representation.',
        'They showed that blindfolded animals catch balls better than sighted animals.',
        'They argued Gibson’s theory was secretly identical to Cartesian substance dualism.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fodor & Pylyshyn pressed a razor-sharp question: physical transducers (photoreceptors) respond only to local light intensity/wavelength, NOT directly to "mailbox-ness" or "edibility." Therefore, linking local retinal excitation to high-level invariants must involve internal inferential computation—unless ecological theorists distinguish subpersonal dynamics from epistemic inference.',
      teachingTakeaway:
        'Photoreceptors transduce photons, not "mailboxes"—so Gibsonians must explain how invariants are extracted without classical inference.',
      distractorAnalysis: {
        0: {
          trapName: 'Optics Fabrication',
          whyTempting: 'Gibson’s ambient optic array focuses on geometric light rays.',
          refutation: 'Nobody contested physical optics; the clash concerned whether internal symbolic inference mediates pickup.',
        },
        2: {
          trapName: 'Empirical Absurdity',
          whyTempting: 'Blindfolded tasks appear in perceptual crossing.',
          refutation: 'Fodor & Pylyshyn defended classical *visual* computation, not blind catching.',
        },
        3: {
          trapName: 'Dualism Mislabel',
          whyTempting: 'Anti-reductionists get called dualists loosely.',
          refutation: 'Gibson was an ecological naturalist, not a Cartesian substance dualist.',
        },
      },
    },
    {
      id: 'c4e-q017',
      number: 17,
      tier: 'Intermediate',
      subfield: 'embodied-enactive-cognition',
      topic: 'William Warren’s Stair-Climbing Affordance Study',
      sourceAnchor: 'William H. Warren Jr., "Perceiving Affordances: Visual Guidance of Stair Climbing" (JEP:HPP, 1984)',
      stem: 'In William Warren’s (1984) empirical test of Gibsonian affordances, what invariant predicted the exact transition point where tall and short participants judged stairs "no longer climbable"?',
      options: [
        'An absolute fixed riser height of exactly 25 centimeters across all participants.',
        'A constant dimensionless **body-scaled ratio** (`riser height / leg length ≈ 0.88`) across both short and tall observers.',
        'The participants’ conscious verbal IQ score.',
        'Whether the stairs were painted bright red or neutral gray.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Warren demonstrated experimentally that tall and short walkers disagreed on absolute physical stair heights (in cm) yet switched from "climbable" to "unclimbable" at the exact same dimensionless intrinsic ratio `R / L ≈ 0.88`, empirically operationalizing Gibson’s claim that affordances are body-scaled relational properties.',
      teachingTakeaway:
        'Same dimensionless ratio (`0.88 × leg length`), different absolute centimeters—classic empirical proof of relational affordances.',
      distractorAnalysis: {
        0: {
          trapName: 'Extrinsic Physicalism Error',
          whyTempting: 'Building codes use fixed centimeter dimensions.',
          refutation: 'Extrinsic centimeters failed to predict judgments across short vs. tall participants; only the *body-scaled ratio* held invariant.',
        },
        2: {
          trapName: 'Irrelevant Confounder',
          whyTempting: 'Psychologists test cognitive covariates.',
          refutation: 'Stair climbability depends on leg-length biomechanics, not IQ.',
        },
        3: {
          trapName: 'Surface Property Trap',
          whyTempting: 'Color affects visual salience.',
          refutation: 'Color does not change biomechanical riser-to-leg climbability.',
        },
      },
    },
    {
      id: 'c4e-q018',
      number: 18,
      tier: 'Advanced',
      subfield: 'embodied-enactive-cognition',
      topic: 'Block & Prinz’s Paralysis/Dream Critique of SMCT',
      sourceAnchor: 'Ned Block (2005); Jesse Prinz (2006); Alva Noë (2004, 2009)',
      stem: 'How does Alva Noë respond when critics (such as Ned Block or Jesse Prinz) object that paralyzed patients or REM dreamers enjoy vivid visual experiences while completely motionless?',
      options: [
        'Noë concedes that REM dreams and paralyzed perception contain zero phenomenal experience whatsoever.',
        'Noë replies that perceptual consciousness requires *dispositional practical mastery* (implicit know-how of sensorimotor contingencies acquired through bodily history), not frantic muscular motion at every single millisecond.',
        'Noë abandons SMCT and adopts Fodor’s Language of Thought.',
        'Noë claims paralyzed patients secretly move their eyeballs faster than light.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Noë clarifies that SMCT is not crude behaviorist muscle-twitching: exercising practical mastery of sensorimotor laws includes implicit dispositional readiness ("understanding how appearance would shift if I blinked or turned"), even during temporary stillness—though critics press whether that retreat edges back toward internal neural dispositions.',
      teachingTakeaway:
        'SMCT relies on *practical mastery/know-how*, not nonstop physical wiggling—creating an interesting tension with purely anti-internalist readings.',
      distractorAnalysis: {
        0: {
          trapName: 'Absurd Concession',
          whyTempting: 'Would fit an extreme behavioral caricature.',
          refutation: 'Noë explicitly addresses dreaming and paralysis in *Action in Perception* without denying their visual phenomenology.',
        },
        2: {
          trapName: 'Theoretical Flip',
          whyTempting: 'Fodor is Noë’s primary rival.',
          refutation: 'Noë consistently rejects Fodorian syntactic Mentalese.',
        },
        3: {
          trapName: 'Physical Nonsense',
          whyTempting: 'Saccades are indeed fast.',
          refutation: 'Total locked-in paralysis or sleep paralysis blocks overt bodily probing; Noë invokes *implicit dispositional mastery* instead.',
        },
      },
    },
    {
      id: 'c4e-q019',
      number: 19,
      tier: 'Advanced',
      subfield: 'embodied-enactive-cognition',
      topic: 'Brooks vs. Kirsh ("Today the Earwig, Tomorrow Man?")',
      sourceAnchor: 'David Kirsh, "Today the Earwig, Tomorrow Man?" (Artificial Intelligence, 1991)',
      stem: 'In David Kirsh’s critique of Rodney Brooks’ subsumption robotics, why does purely reactive layered control hit a ceiling beyond insect-like tasks ("earwig intelligence")?',
      options: [
        'Because copper wires cannot conduct electricity fast enough for bipedal walking.',
        'Because tasks requiring tracking occluded objects, learning long-horizon plans, or reasoning over counterfactual possibilities cannot be solved solely by immediate present-stimulus reflexes.',
        'Because Brooks’ robots relied too heavily on heavy symbolic LISP theorem provers.',
        'Because insects actually use human natural language internally.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kirsh praised Brooks’ break from slow GOFAI for reactive navigation while warning that stepping from earwig obstacle-avoidance to higher cognition requires internal state maintenance, conceptual flexibility, and decoupling from immediate sensory triggers—anticipating Clark & Toribio’s "representation-hungry" boundary.',
      teachingTakeaway:
        'Brooks solved situated insect responsiveness brilliantly, yet higher planning demands decoupling from what is right in front of your sonar.',
      distractorAnalysis: {
        0: {
          trapName: 'Hardware Nonsense',
          whyTempting: 'Bipedal walking is hard.',
          refutation: 'Electrical conduction speed is vastly faster than biological axons; the bottleneck is architectural representation, not copper speed.',
        },
        2: {
          trapName: 'Target Inversion',
          whyTempting: 'LISP was indeed slow in 1980s AI.',
          refutation: 'Brooks *eliminated* symbolic LISP planners—Kirsh critiques Brooks’ *lack* of representational state, not an excess of it!',
        },
        3: {
          trapName: 'Absurd Attribution',
          whyTempting: 'Insects communicate via waggle dances.',
          refutation: 'Kirsh distinguishes insect situational reactivity from human conceptual abstraction.',
        },
      },
    },
    {
      id: 'c4e-q020',
      number: 20,
      tier: 'Expert',
      subfield: 'embodied-enactive-cognition',
      topic: '2023–2026 Frontier: VLA Embodied AI vs. Biological Enactivism',
      sourceAnchor: 'Contemporary 4E & Embodied AI Debates (Froese, Ziemke, Seth, 2020–2026)',
      stem: 'Why do contemporary autopoietic enactivists (following Varela, Thompson & Di Paolo) argue that even modern **Vision-Language-Action (VLA)** robotic models still fall short of genuine biological **sense-making**?',
      options: [
        'Because VLA models cannot predict pixels or execute pick-and-place motor trajectories.',
        'Because VLA robots lack *metabolic precariousness* and *self-producing autopoiesis*—their weights and physical survival are externally maintained (*allopoietic*), so physical threats hold no intrinsic existential mattering for them.',
        'Because VLA robots strictly use Rodney Brooks’ 1986 analog relays with zero neural networks.',
        'Because biological organisms lack any sensorimotor loops when navigating.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Even when foundation-model robots link camera vision directly to dexterous actuators, enactivists distinguish *simulated task optimization* (extrinsic loss functions set by engineers on allopoietic silicon) from *autopoietic sense-making*, where an organism’s very material components depend precariously on its own ongoing metabolic regulation.',
      teachingTakeaway:
        'A robot with an external charger and frozen weights optimizes *your* loss function; a precarious living cell invents *its own* normativity to avoid dissolving.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Denial',
          whyTempting: 'Early robots failed simple grasping.',
          refutation: 'Modern VLA systems *do* perform impressive sensorimotor grasping; the enactive gap concerns *intrinsic normativity and precarious autonomy*, not bare motor skill.',
        },
        2: {
          trapName: 'Historical Confusion',
          whyTempting: 'Brooks appears in this subfield.',
          refutation: 'VLA models rely on deep multimodal transformers, not 1986 analog finite-state subsumption hardware.',
        },
        3: {
          trapName: 'Incoherent Reversal',
          whyTempting: 'Mentions sensorimotor loops.',
          refutation: 'Enactivism *champions* biological sensorimotor loops as central to cognition.',
        },
      },
    },

    // =========================================================================
    // SUBFIELD 2: extended-embedded-mind (Questions 21..40)
    // =========================================================================
    {
      id: 'c4e-q021',
      number: 21,
      tier: 'Basic',
      subfield: 'extended-embedded-mind',
      topic: 'The Parity Principle',
      sourceAnchor: 'Andy Clark & David Chalmers, "The Extended Mind" (Analysis, 1998)',
      stem: 'What does Clark and Chalmers’ **Parity Principle** assert?',
      options: [
        'Every external object in a person’s house automatically belongs to their mind regardless of use.',
        'If a part of the world functions as a process which, were it done in the head, we would have no hesitation in recognizing as part of the cognitive process, then that part of the world *is* part of the cognitive process.',
        'Paper notebooks must obey the exact biochemical laws of synaptic long-term potentiation to count as memory.',
        'Only biological brains can realize cognitive processes because carbon is unique.',
      ],
      correctIndex: 1,
      correctExplanation:
        'The Parity Principle is a functionalist anti-bio-chauvinism veil of ignorance: cognitive status turns on functional role in guiding action and thought, not on whether the underlying mechanism sits inside or outside skin and bone.',
      teachingTakeaway:
        'Ignore the skull border: if doing X inside the cranium counts as cognition, doing the equivalent job with external tools counts too.',
      distractorAnalysis: {
        0: {
          trapName: 'Cognitive Bloat Caricature',
          whyTempting: 'Critics warn against bloat.',
          refutation: 'Parity requires *actually functioning* in the cognitive process (regulated by Trust & Glue for beliefs), not merely sitting in your house.',
        },
        2: {
          trapName: 'Micro-Realizer Fallacy',
          whyTempting: 'Adams & Aizawa stress memory-law differences.',
          refutation: 'Parity looks at *functional cognitive role*, never demanding paper replicate wet synaptic biochemistry.',
        },
        3: {
          trapName: 'Bio-Chauvinism Reversal',
          whyTempting: 'Common intuition.',
          refutation: 'Carbon exclusivity is the exact prejudice the Parity Principle was invented to dismantle.',
        },
      },
    },
    {
      id: 'c4e-q022',
      number: 22,
      tier: 'Intermediate',
      subfield: 'extended-embedded-mind',
      topic: 'Active vs. Passive Externalism',
      sourceAnchor: 'Clark & Chalmers (1998), Section 2; Putnam (1975)',
      stem: 'How does Clark and Chalmers’ **Active Externalism** (Otto’s notebook) differ fundamentally from Hilary Putnam and Tyler Burge’s **Semantic/Passive Externalism** (Twin Earth "water")?',
      options: [
        'Putnam’s externalism claims water is inside the brain, whereas Clark & Chalmers deny water exists.',
        'In Passive Externalism, distant historical/social facts fix *semantic meaning* without altering real-time causal behavior if secretly swapped; in Active Externalism, external resources sit inside the *live bidirectional causal loop* driving present cognition and action.',
        'Active Externalism applies solely to spoken proper names, whereas Passive Externalism applies solely to pocket calculators.',
        'There is zero difference: Clark & Chalmers simply renamed Putnam’s Twin Earth argument.',
      ],
      correctIndex: 1,
      correctExplanation:
        'If Earth’s distant H2O lakes silently swapped to XYZ overnight without anyone noticing, Oscar’s immediate physical thoughts and walks stay identical (passive externalism). If someone alters an address in Otto’s notebook overnight, Otto’s real-time beliefs and morning walk change immediately (active externalism).',
      teachingTakeaway:
        'Putnam = historical meaning-anchoring (content externalism); Clark & Chalmers = live causal vehicle-sharing (active externalism).',
      distractorAnalysis: {
        0: {
          trapName: 'Nonsensical Parody',
          whyTempting: 'Mentions water.',
          refutation: 'Putnam’s famous slogan is "meanings just ain’t in the head"—nobody thinks oceans are inside the skull.',
        },
        2: {
          trapName: 'Scope Swap',
          whyTempting: 'Semantic externalism discusses natural-kind terms like "water" and "arthritis."',
          refutation: 'Active externalism explicitly covers notebooks, calculators, Tetris displays, and diagrams—not just proper names.',
        },
        3: {
          trapName: 'Historical Collapse Trap',
          whyTempting: 'Both are called "externalism."',
          refutation: 'Clark & Chalmers dedicate the opening pages of "The Extended Mind" specifically to contrasting Active vs. Passive externalism.',
        },
      },
    },
    {
      id: 'c4e-q023',
      number: 23,
      tier: 'Basic',
      subfield: 'extended-embedded-mind',
      topic: 'Otto’s Dispositional Belief Timing',
      sourceAnchor: 'Clark & Chalmers (1998)',
      stem: 'According to Clark and Chalmers, *when* does Otto possess the **dispositional belief** that MoMA is located on 53rd Street?',
      options: [
        'Only during the exact milliseconds his eyes are physically scanning the ink on page 14.',
        'Even *before* he opens his notebook—just as Inga possesses her dormant belief *before* retrieving it from biological long-term memory.',
        'Only if Otto memorizes the address permanently without ever writing it down.',
        'Never; Clark & Chalmers conclude Otto only possesses "pseudo-beliefs."',
      ],
      correctIndex: 1,
      correctExplanation:
        'Just as Inga still believes MoMA is on 53rd Street while asleep or thinking about lunch (a standing *dispositional* belief ready for recall), Otto holds that standing dispositional belief continuously whenever his trusty notebook is reliably at hand—not merely during active reading!',
      teachingTakeaway:
        'Dispositional beliefs don’t require active conscious readout every second—whether stored in dormant synapses or a constant pocket notebook.',
      distractorAnalysis: {
        0: {
          trapName: 'Occurrent vs. Dispositional Confusion',
          whyTempting: 'Reading the page makes the belief *occurrent* (consciously entertained).',
          refutation: 'Inga isn’t actively thinking "MoMA is on 53rd" while brushing her teeth either; both hold *dispositional* beliefs ready for retrieval.',
        },
        2: {
          trapName: 'Internalist Begging of the Question',
          whyTempting: 'Assumes memory must be neural.',
          refutation: 'Otto has Alzheimer’s and cannot retain neural memory—the whole thought experiment tests whether external notebooks ground standing beliefs.',
        },
        3: {
          trapName: 'Conclusion Inversion',
          whyTempting: 'Critics sometimes call them pseudo-beliefs.',
          refutation: 'Clark & Chalmers argue strongly that Otto’s notebook entries constitute genuine standing beliefs.',
        },
      },
    },
    {
      id: 'c4e-q024',
      number: 24,
      tier: 'Basic',
      subfield: 'extended-embedded-mind',
      topic: 'Trust & Glue Criteria',
      sourceAnchor: 'Clark & Chalmers (1998); Clark, Supersizing the Mind (2008)',
      stem: 'Why did Clark and Chalmers introduce the **Trust & Glue** conditions (constancy, automatic endorsement, easy accessibility, and initially past endorsement) for Otto’s notebook?',
      options: [
        'To prove that every book in the New York Public Library is already part of your mind.',
        'To prevent **Cognitive Bloat** by demarcating deeply integrated external standing beliefs from mere rarely consulted, unverified reference sources.',
        'To argue that humans should chemically glue notebooks physically onto their foreheads.',
        'To refute Kirsh & Maglio’s Tetris experiments.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Without Trust & Glue, Parity would risk absurdly attributing every unread encyclopedia entry on the internet to your mind. Trust & Glue sets strict functional-integration thresholds separating Otto’s ever-present, automatically trusted notebook from distant or skeptically audited books.',
      teachingTakeaway:
        'Trust & Glue is Extended Mind’s anti-bloat gatekeeper.',
      distractorAnalysis: {
        0: {
          trapName: 'Opposite Effect Error',
          whyTempting: 'Cognitive bloat is a famous critique of HEC.',
          refutation: 'Trust & Glue is explicitly designed to *exclude* the New York Public Library, not include it!',
        },
        2: {
          trapName: 'Literal Pun Trap',
          whyTempting: 'The word "glue" is in the nickname!',
          refutation: '"Glue" is Clark’s metaphor for reliable functional coupling and constant availability, not physical adhesive.',
        },
        3: {
          trapName: 'Ally Misreading',
          whyTempting: 'Both appear in the 1990s literature.',
          refutation: 'Clark & Chalmers enthusiastically cite Kirsh & Maglio’s Tetris rotations as *support* for Extended Cognition.',
        },
      },
    },
    {
      id: 'c4e-q025',
      number: 25,
      tier: 'Intermediate',
      subfield: 'extended-embedded-mind',
      topic: 'Clark’s 2008 Revision of Criterion 4',
      sourceAnchor: 'Andy Clark, Supersizing the Mind (2008), Ch. 4',
      stem: 'In *Supersizing the Mind* (2008), why did Andy Clark weaken or drop the fourth Trust & Glue criterion (**past conscious endorsement** at the time of encoding)?',
      options: [
        'Because he realized biological brains themselves store many standing beliefs absorbed subliminally or uncritically without an original act of conscious endorsement.',
        'Because he abandoned the Extended Mind entirely and joined Adams & Aizawa.',
        'Because he argued paper ink fades within 24 hours unless re-endorsed daily.',
        'Because computers cannot store timestamps on digital files.',
      ],
      correctIndex: 0,
      correctExplanation:
        'By Parity, we shouldn’t impose a stricter standard on Otto’s notebook than on Inga’s brain! Humans routinely acquire background beliefs unconsciously, via social osmosis, or while distracted without an explicit conscious "I endorse this!" stamp—so Criterion 4 was needlessly strict.',
      teachingTakeaway:
        'Biological memory doesn’t require a conscious notary stamp at encoding, so Otto’s notebook shouldn’t need one either.',
      distractorAnalysis: {
        1: {
          trapName: 'False Recantation',
          whyTempting: 'Putnam abandoned machine functionalism, so maybe Clark abandoned HEC?',
          refutation: 'Supersizing the Mind (2008) is Clark’s flagship *book-length defense* of Extended Mind!',
        },
        2: {
          trapName: 'Physical Nonsense',
          whyTempting: 'Mentions ink durability.',
          refutation: 'Ink durability is far *more* stable than biological memory, not less.',
        },
        3: {
          trapName: 'Technical Falsehood',
          whyTempting: 'Digital tools appear in 2008 discussions.',
          refutation: 'Computers trivially record timestamps; the issue was philosophical parity with human encoding.',
        },
      },
    },
    {
      id: 'c4e-q026',
      number: 26,
      tier: 'Basic',
      subfield: 'extended-embedded-mind',
      topic: 'Epistemic vs. Pragmatic Action',
      sourceAnchor: 'David Kirsh & Paul Maglio, "On Distinguishing Epistemic from Pragmatic Action" (1994)',
      stem: 'In Kirsh and Maglio’s (1994) Tetris study, why did skilled players press the physical "rotate" button far more times than strictly needed to align a falling piece with its target gap?',
      options: [
        'Because nervous system tremors caused involuntary repetitive button mashing.',
        'As **epistemic actions**: rotating pieces physically on screen (~100 ms) offloaded slow internal mental rotation (~800–1200 ms) and visually revealed fit possibilities.',
        'Because the Tetris game awarded bonus cash points for extra keystrokes.',
        'Because rotating pieces slowed down the gravity speed of falling blocks.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kirsh & Maglio proved that physical rotations were dramatically faster and less error-prone than rotating shapes in internal visual imagery. Players performed seemingly "extra" external moves specifically to simplify cognitive computation—defining *epistemic action*.',
      teachingTakeaway:
        '100 ms on-screen rotation beats 1,000 ms mental rotation: physical action *computes* for the brain.',
      distractorAnalysis: {
        0: {
          trapName: 'Motor Artifact Misread',
          whyTempting: 'Extra clicks look noisy.',
          refutation: 'Extra epistemic rotations *increased* with player expertise and improved final placement accuracy.',
        },
        2: {
          trapName: 'Reward-Hack Fiction',
          whyTempting: 'Tetris does score lines and soft-drops.',
          refutation: 'Standard Tetris gives zero score for rotating pieces in midair.',
        },
        3: {
          trapName: 'Game-Mechanic Error',
          whyTempting: 'Modern Tetris "lock delay" pauses fall momentarily at the bottom.',
          refutation: 'Kirsh & Maglio’s 1994 players rotated early near the *top* of the screen specifically for perceptual matching, not bottom lock-delay exploits.',
        },
      },
    },
    {
      id: 'c4e-q027',
      number: 27,
      tier: 'Intermediate',
      subfield: 'extended-embedded-mind',
      topic: 'Adams & Aizawa’s Mark of the Cognitive',
      sourceAnchor: 'Frederick Adams & Kenneth Aizawa, "The Bounds of Cognition" (2001, 2008)',
      stem: 'Which two conditions compose Frederick Adams and Kenneth Aizawa’s **Mark of the Cognitive** used to exclude Otto’s notebook from literal mind-hood?',
      options: [
        'Metabolic autopoiesis AND carbon-based synaptic transmission.',
        '**Non-derived (intrinsic) representational content** AND **characteristic cognitive causal processes/laws** (such as human memory decay and primacy/recency profiles).',
        'High electrical conductivity AND possession of phenomenal consciousness.',
        'Speed faster than 10 milliseconds AND spatial enclosure inside bone.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Adams & Aizawa argue that real cognition involves (1) *non-derived* meaning (not conventional ink symbols requiring an external reader) and (2) causal processes governed by the *laws of cognitive psychology*—claiming notebook paper fails both.',
      teachingTakeaway:
        'Adams & Aizawa’s twin lock on the skull: non-derived intrinsic content + brain-like psychological laws.',
      distractorAnalysis: {
        0: {
          trapName: 'Enactive Criterion Mix-Up',
          whyTempting: 'Autopoiesis comes from Varela & Thompson.',
          refutation: 'Adams & Aizawa are orthodox computational/representational internalists, not autopoietic enactivists (and explicitly accept that silicon brains *could* think if they realized cognitive laws!).',
        },
        2: {
          trapName: 'Consciousness Overreach',
          whyTempting: 'Phenomenal consciousness is often debated alongside cognition.',
          refutation: 'Adams & Aizawa focus on subpersonal cognitive representations (memory, parsing), not exclusively conscious qualia.',
        },
        3: {
          trapName: 'Crude Spatial Chauvinism',
          whyTempting: 'Sounds like "brain-only."',
          refutation: 'Adams & Aizawa explicitly reject *contingent* skull-chauvinism ("transcranialism is physically possible in principle")—they claim it just happens *contingently* that paper lacks non-derived content and cognitive laws!',
        },
      },
    },
    {
      id: 'c4e-q028',
      number: 28,
      tier: 'Advanced',
      subfield: 'extended-embedded-mind',
      topic: 'Clark’s Reply to the Coupling–Constitution Charge',
      sourceAnchor: 'Andy Clark, Supersizing the Mind (2008), Ch. 5',
      stem: 'How does Andy Clark expose an internal flaw in Adams and Aizawa’s argument that Otto’s notebook cannot be cognitive because paper marks carry only *derived* meaning?',
      options: [
        'Clark agrees paper has zero role in cognition and retracts the Otto case.',
        'Clark charges Adams & Aizawa with risking the **Fallacy of Division**: demanding every spatial *part* of a cognitive system possess non-derived content independently would disqualify individual cortical neurons or synaptic vesicles too, whereas cognition belongs to the *integrated brain-plus-notebook system*.',
        'Clark proves ink molecules emit quantum entanglement carrying intrinsic intentionality.',
        'Clark concedes that all human language is purely non-derived biological noise.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Clark points out that you don’t need *every sub-part* of a cognitive machine to exhibit the Mark of the Cognitive on its own! A single ion channel or relay gate has zero intrinsic propositional belief—only the whole integrated system (including Otto’s active reading/writing loop) realizes non-derived systemic cognition.',
      teachingTakeaway:
        'Don’t demand that every part of a bicycle ride on its own: systemic integration, not isolated ink-molecule magic, grounds cognition.',
      distractorAnalysis: {
        0: {
          trapName: 'False Surrender',
          whyTempting: 'Critics write persuasively.',
          refutation: 'Clark vigorously defends Otto’s notebook throughout *Supersizing the Mind*.',
        },
        2: {
          trapName: 'Pseudoscience Trap',
          whyTempting: 'Quantum jargon sounds deep.',
          refutation: 'Clark relies purely on functional/computational integration, never quantum ink.',
        },
        3: {
          trapName: 'Linguistic Absurdity',
          whyTempting: 'Mentions derived vs. non-derived.',
          refutation: 'Public words are paradigm examples of *derived* conventional symbols; Clark’s point is that derived components can still participate inside an integrated cognitive system.',
        },
      },
    },
    {
      id: 'c4e-q029',
      number: 29,
      tier: 'Intermediate',
      subfield: 'extended-embedded-mind',
      topic: 'Rupert’s HEMC vs. HEC',
      sourceAnchor: 'Robert D. Rupert, Cognitive Systems and the Extended Mind (2009)',
      stem: 'Which position best captures **Robert Rupert’s** stance toward 4E cognition and the Extended Mind?',
      options: [
        'Cognition occurs solely in disembodied Cartesian souls with zero physical interaction.',
        'He embraces **Embedded Cognition (HEMC)**—acknowledging external tools heavily shape and scaffold neural performance—while rejecting **Extended Cognition (HEC)** because transient tools lack organismic persistence and disrupt unified psychological natural kinds.',
        'He argues smartphones literally become biological brain lobes after 30 days of use.',
        'He rejects all experimental cognitive psychology in favor of pure introspection.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Rupert is a *conservative situated theorist*, NOT an anti-situated Cartesian! He agrees tools dramatically offload and alter cognition (HEMC), yet argues keeping cognitive system boundaries around the persistent organism preserves clean scientific natural kinds and avoids needless ontological inflation.',
      teachingTakeaway:
        'Rupert loves *Embedded* scaffolding while blocking *Extended* constitution—same empirical data, tighter system boundaries.',
      distractorAnalysis: {
        0: {
          trapName: 'Dualist Caricature',
          whyTempting: 'Internalists get lazily lumped with Descartes.',
          refutation: 'Rupert is a thoroughgoing physicalist neuro-cognitive theorist.',
        },
        2: {
          trapName: 'Extended Endorsement',
          whyTempting: 'Smartphones are deeply integrated.',
          refutation: 'Rupert *opposes* HEC and would treat smartphones as embedded causal aids.',
        },
        3: {
          trapName: 'Methodological Inversion',
          whyTempting: 'Philosophers debate introspection.',
          refutation: 'Rupert’s primary argument *relies on* preserving the empirical generalizations of experimental cognitive psychology (interference, chunking, forgetting curves)!',
        },
      },
    },
    {
      id: 'c4e-q030',
      number: 30,
      tier: 'Advanced',
      subfield: 'extended-embedded-mind',
      topic: 'Second-Wave Extended Mind (Complementarity)',
      sourceAnchor: 'Richard Menary (2007); John Sutton (2010)',
      stem: 'How does **Second-Wave Extended Mind** (Richard Menary, John Sutton) transform the debate away from First-Wave **Parity**?',
      options: [
        'It insists notebooks must mimic human synaptic forgetting curves even more closely.',
        'It replaces *similarity/parity* with **Complementarity**: external media extend cognition precisely *because* they possess stable, re-inspectable physical properties radically *dissimilar* from plastic neural networks, meshed via culturally learned manipulative skills.',
        'It restricts Extended Mind exclusively to identical twins sharing telepathy.',
        'It denies that cultural artifacts like written math ever affect human reasoning.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Critics kept scoring points against Wave 1 by noting paper doesn’t forget or generalize like synapses. Menary (*Cognitive Integration*) and Sutton (*Exograms*) flipped that attack into Wave 2’s cornerstone: brains and external symbols work together *because* they have complementary, non-identical profiles!',
      teachingTakeaway:
        'Wave 1 = Parity (same functional role); Wave 2 = Complementarity (opposite strengths fused via learned skills).',
      distractorAnalysis: {
        0: {
          trapName: 'Wave-1 Regression',
          whyTempting: 'Sounds like strengthening Parity.',
          refutation: 'Wave 2 explicitly *abandons* brain-mimicking similarity requirements.',
        },
        2: {
          trapName: 'Science-Fiction Drift',
          whyTempting: 'Socially shared memory exists (transactive memory).',
          refutation: 'Wave 2 centers on concrete cognitive integration with external diagrams, writing, and artifacts—not telepathy.',
        },
        3: {
          trapName: 'Direct Contradiction',
          whyTempting: 'Internalists minimize artifacts.',
          refutation: 'Written math and diagrams are Menary’s showcase examples of Cognitive Integration!',
        },
      },
    },
    {
      id: 'c4e-q031',
      number: 31,
      tier: 'Intermediate',
      subfield: 'extended-embedded-mind',
      topic: 'Engrams vs. Exograms',
      sourceAnchor: 'Merlin Donald (1991); John Sutton, "Exograms and Interdisciplinary Cognitive Science" (2010)',
      stem: 'According to Merlin Donald and John Sutton, what differentiates an **exogram** (e.g., an annotated map or ledger) from an internal biological **engram**?',
      options: [
        'Exograms vanish permanently after 15 seconds, whereas engrams remain frozen verbatim forever.',
        'Engrams are impermanent, associative, medium-bound neural traces, whereas exograms are durable, physically externalized records open to arbitrary spatial reformatting, re-inspection, and multi-generational sharing.',
        'Exograms exist only inside the cerebellum, whereas engrams exist in the neocortex.',
        'Exograms cannot contain spatial or numerical information.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Donald & Sutton contrast dynamic, blended biological engrams with stable external exograms—clay tablets, notebooks, databases—that persist outside mortality and allow cognitive operations (sorting, cross-checking, zooming) impossible purely in unaided working memory.',
      teachingTakeaway:
        'Engrams blend and drift inside flesh; exograms endure outside flesh for visual re-entry and collective accumulation.',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Reversal',
          whyTempting: 'Swaps the properties cleanly.',
          refutation: 'Biological working memory and engrams are fluid/impermanent, while external exograms provide static durability.',
        },
        2: {
          trapName: 'Anatomical Misplacement',
          whyTempting: '"Engram" is a real neuroscience word.',
          refutation: '"Exo-" literally means *outside* the organism (external memory traces), not inside the cerebellum!',
        },
        3: {
          trapName: 'Absurd Restriction',
          whyTempting: 'Sounds technical.',
          refutation: 'Maps, tallies, and ledgers are prototypical spatial/numerical exograms.',
        },
      },
    },
    {
      id: 'c4e-q032',
      number: 32,
      tier: 'Advanced',
      subfield: 'extended-embedded-mind',
      topic: 'Sterelny’s Scaffolded Mind Dimensions',
      sourceAnchor: 'Kim Sterelny, "Minds: Extended or Scaffolded?" (2010) & The Evolved Apprentice (2012)',
      stem: 'What are the three continuous dimensions along which Kim Sterelny organizes environmental cognitive resources in his **Scaffolded Mind** framework?',
      options: [
        'Weight, electrical voltage, and market price.',
        '**Epistemic Trust/Reliability**, **Individualization & Entrenchment**, and **Collective vs. Individual Use**.',
        'Syntax, semantics, and pragmatics.',
        'Subcortical dopamine, cortical serotonin, and spinal GABA.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sterelny replaces the binary "Extended vs. Not Extended" debate with a 3D niche-construction space: Trust (is it safe from deception/sabotage?), Entrenchment/Individualization (is it customized and brain-coupled?), and Collective vs. Solo (like apprenticeship workshops vs. Otto’s private pad).',
      teachingTakeaway:
        'Otto’s notebook occupies just one corner (High Trust, High Entrenchment, Solo) of Sterelny’s vast 3D cultural scaffolding cube.',
      distractorAnalysis: {
        0: {
          trapName: 'Gadget Specs Distractor',
          whyTempting: 'Hardware metrics.',
          refutation: 'Sterelny analyzes evolutionary-epistemic dimensions, not consumer electronics specs.',
        },
        2: {
          trapName: 'Linguistics Trio',
          whyTempting: 'Classic Morris/Carnap triad.',
          refutation: 'Belongs to philosophy of language, not Sterelny’s cognitive niche construction.',
        },
        3: {
          trapName: 'Neurochemical Drift',
          whyTempting: 'Neuromodulators belong to Subfield 3 (PP).',
          refutation: 'Sterelny analyzes external cultural/epistemic environments, not neurotransmitter levels.',
        },
      },
    },
    {
      id: 'c4e-q033',
      number: 33,
      tier: 'Advanced',
      subfield: 'extended-embedded-mind',
      topic: 'Adversarial Scaffolding & Trust Vulnerability',
      sourceAnchor: 'Kim Sterelny (2010, 2012)',
      stem: 'Why does Kim Sterelny warn that Clark & Chalmers’ **automatic endorsement** criterion becomes dangerous outside idealized private notebooks like Otto’s?',
      options: [
        'Because paper notebooks spontaneously catch fire in humid climates.',
        'Because in shared, competitive, or **adversarial cognitive niches** (propaganda, spam, commercial algorithms), agents face epistemic sabotage and must preserve *critical vigilance* rather than blindly trusting external inputs.',
        'Because automatic endorsement violates the laws of thermodynamic entropy.',
        'Because Inga also uses a hidden notebook inside her pocket.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Unlike Otto’s private pad—which nobody maliciously edits—public and digital cognitive niches are populated by self-interested actors, scammers, and engagement-optimizing feeds. Uncritical "automatic endorsement" turns an agent into an easy mark for cognitive manipulation.',
      teachingTakeaway:
        'In benign private notebooks, automatic trust extends mind; in adversarial digital feeds, automatic trust enables manipulation.',
      distractorAnalysis: {
        0: {
          trapName: 'Trivial Physical Risk',
          whyTempting: 'Notebooks can be damaged.',
          refutation: 'Sterelny’s point concerns *epistemic conflict of interest and deception*, not paper humidity.',
        },
        2: {
          trapName: 'Physics Jargon Bluff',
          whyTempting: 'FEP uses entropy vocabulary.',
          refutation: 'Sterelny’s critique is evolutionary game-theoretic and epistemic, not thermodynamic.',
        },
        3: {
          trapName: 'Story Alteration',
          whyTempting: 'Refers to Inga.',
          refutation: 'In the 1998 thought experiment, Inga relies strictly on her biological memory.',
        },
      },
    },
    {
      id: 'c4e-q034',
      number: 34,
      tier: 'Expert',
      subfield: 'extended-embedded-mind',
      topic: 'Extended Consciousness vs. Extended Cognition (Clark 2009)',
      sourceAnchor: 'Andy Clark, "Spreading the Joy? Why the Machinery of Consciousness is (Probably) Still in the Head" (Mind, 2009)',
      stem: 'Why does Andy Clark (2009)—despite championing **Extended Cognition**—argue that **phenomenal consciousness** probably remains inside the biological brain?',
      options: [
        'Because he believes phenomenal consciousness is an immaterial Cartesian ghost.',
        'Because unified conscious experience requires ultra-fast, high-bandwidth (~10–40 ms) recurrent neural synchrony and temporal binding that slow, narrow-bandwidth eye/hand external loops cannot match.',
        'Because notebooks lack words describing red and pain.',
        'Because Clark rejected Active Externalism completely by 2009.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In "Spreading the Joy?", Clark draws an empirical bandwidth line: slow dispositional memory and problem-solving easily tolerate ~200 ms eye-hand-paper loops, whereas rapid phenomenal binding and conscious experience appear tied to dense, high-speed intracortical/thalamocortical dynamics.',
      teachingTakeaway:
        'Cognition extends across slow eye-hand loops; phenomenal consciousness likely demands high-bandwidth neural synchrony.',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian Mislabeling',
          whyTempting: '"Still in the head" sounds internalist.',
          refutation: 'Clark is a staunch physicalist/functionalist; his reason is *neural bandwidth and temporal grain*, not immaterial souls.',
        },
        2: {
          trapName: 'Content Confusion',
          whyTempting: 'Focuses on written words.',
          refutation: 'Even writing "I feel sharp pain" in a notebook doesn’t turn paper into a conscious pain-realizer—the issue is real-time processing bandwidth.',
        },
        3: {
          trapName: 'Chronology Error',
          whyTempting: 'One year after his 2008 book.',
          refutation: 'Clark reaffirmed Extended Cognition in 2008, 2009, 2016, and beyond while separating cognition from consciousness.',
        },
      },
    },
    {
      id: 'c4e-q035',
      number: 35,
      tier: 'Intermediate',
      subfield: 'extended-embedded-mind',
      topic: 'Menary’s Cognitive Integration on Paper Math',
      sourceAnchor: 'Richard Menary, Cognitive Integration (2007)',
      stem: 'According to Richard Menary’s **Cognitive Integration**, why does multiplying `384 × 79` with pencil and paper exemplify genuine extended cognition?',
      options: [
        'Because the graphite pencil possesses non-derived intentionality inside its carbon atoms.',
        'Because culturally learned *manipulative norms* (writing columns, carrying digits, visual re-checking) coordinate neural working memory and durable external notation into one hybrid, norm-governed cognitive practice.',
        'Because paper multiplication works identically to neural spike-timing plasticity.',
        'Because calculators are banned under Cognitive Integration.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Menary shows that solving multi-digit arithmetic isn’t an internal brain trick merely "printed out" at the end: the spatial alignment on paper *actively executes* intermediate storage and transformation steps coupled via learned visuomotor norms.',
      teachingTakeaway:
        'External symbol manipulation + trained visuomotor norms = a single hybrid problem-solving circuit.',
      distractorAnalysis: {
        0: {
          trapName: 'Material Mysticism',
          whyTempting: 'Plays on "carbon" and "non-derived content."',
          refutation: 'Graphite atoms have no intrinsic meaning; cognitive integration comes from *learned manipulative practices*.',
        },
        2: {
          trapName: 'Wave-1 Parity Confusion',
          whyTempting: 'Assumes similarity is required.',
          refutation: 'Menary emphasizes *complementarity and hybrid coordination*, not neural similarity.',
        },
        3: {
          trapName: 'Arbitrary Exclusion',
          whyTempting: 'Pen-and-paper is a classic example.',
          refutation: 'Calculators, whiteboards, and software interfaces equally participate in cognitive integration when mastered skillfully.',
        },
      },
    },
    {
      id: 'c4e-q036',
      number: 36,
      tier: 'Advanced',
      subfield: 'extended-embedded-mind',
      topic: 'Kaplan’s Mutual Manipulability Criterion',
      sourceAnchor: 'David M. Kaplan, "How to Demarcate the Boundaries of Cognition" (Journal of Philosophy, 2012)',
      stem: 'How does David Kaplan (2012) propose resolving the **Coupling–Constitution** standoff between Clark and Adams–Aizawa?',
      options: [
        'By declaring that skull bone defines cognition by legal stipulation.',
        'By importing Carl Craver’s mechanistic **Mutual Manipulability** criterion: X is a constitutive component of cognitive mechanism M iff (1) intervening on X alters M’s overall behavior AND (2) intervening on M’s overall task alters X’s activity.',
        'By eliminating all external tools from cognitive experiments.',
        'By proving that Otto’s notebook actually violates Trust & Glue.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kaplan replaces vague intuitions about "coupling vs. constitution" with New Mechanist science’s standard causal test (Craver 2007): bidirectional *mutual manipulability* distinguishes constitutive components (like Otto’s notebook or Kirsh’s Tetris keys in active use) from mere one-way background inputs (like room oxygen).',
      teachingTakeaway:
        'Bidirectional intervention (Craver’s mutual manipulability) gives a non-arbitrary mechanistic test for constitutive boundaries.',
      distractorAnalysis: {
        0: {
          trapName: 'Dogmatic Stipulation',
          whyTempting: 'Quick boundary fix.',
          refutation: 'Kaplan’s entire goal is a *non-geographic*, mechanistic demarcation criterion.',
        },
        2: {
          trapName: 'Methodological Destruction',
          whyTempting: 'Lab isolation.',
          refutation: 'Kaplan evaluates real extended tool-use tasks rather than banning tools.',
        },
        3: {
          trapName: 'Misattributed Conclusion',
          whyTempting: 'Critics attack Otto.',
          refutation: 'Kaplan shows mutual manipulability *validates* genuine constitutive extension in tight tool-brain loops.',
        },
      },
    },
    {
      id: 'c4e-q037',
      number: 37,
      tier: 'Intermediate',
      subfield: 'extended-embedded-mind',
      topic: 'Transactive Memory & Social Extension',
      sourceAnchor: 'Daniel Wegner (1987); Tollefsen (2006); John Sutton (2010)',
      stem: 'In Daniel Wegner’s **Transactive Memory** research on long-term couples and teams (discussed by Sutton and Tollefsen), how does memory extend beyond an individual brain?',
      options: [
        'Partners share a single biological corpus callosum wirelessly.',
        'Partners develop differentiated division-of-labor retrieval routines ("she tracks birthdays, he tracks tax filings") so the coupled dyad recalls far more together than either member isolated.',
        'Partners stop forming individual memories and depend strictly on public libraries.',
        'Transactive memory proves memory is solely genetic and innate.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Couples and collaborative teams routinely partition encoding and retrieval ("knowing who knows what"), relying automatically on a partner’s cues and recall—extending cognitive division of labor across social relationships.',
      teachingTakeaway:
        'Extended Mind isn’t just notebooks and iPhones—trusted human partners routinely form *socially extended* transactive memory.',
      distractorAnalysis: {
        0: {
          trapName: 'Sci-Fi Metaphor Literalized',
          whyTempting: 'Colloquial phrase "two brains acting as one."',
          refutation: 'Coordination occurs via linguistic, gaze, and behavioral cues, not wireless neural tissue.',
        },
        2: {
          trapName: 'Exaggerated Claim',
          whyTempting: 'Offloading reduces solo effort.',
          refutation: 'Each partner retains individual memory alongside meta-knowledge of the other’s expertise.',
        },
        3: {
          trapName: 'Nativist Error',
          whyTempting: 'Evolution shapes sociality.',
          refutation: 'Transactive memory roles are learned dynamically through shared history and communication.',
        },
      },
    },
    {
      id: 'c4e-q038',
      number: 38,
      tier: 'Expert',
      subfield: 'extended-embedded-mind',
      topic: 'Third-Wave Extended Mind (Kirchhoff & Kiverstein)',
      sourceAnchor: 'Michael Kirchhoff & Julian Kiverstein, Extended Consciousness and Predictive Processing (2019)',
      stem: 'What distinguishes **Third-Wave Extended Mind** (Kirchhoff & Kiverstein 2019) from First-Wave (Parity) and Second-Wave (Complementarity)?',
      options: [
        'Third-Wave abandons the Extended Mind and defends Adams & Aizawa’s skull-only internalism.',
        'Third-Wave replaces fixed brain-plus-artifact boundaries with **fluid, diachronically soft-assembled boundaries** organized dynamically via predictive processing and nested Markov blankets across brain, body, culture, and environment.',
        'Third-Wave claims only analog vinyl records—never digital screens—can extend cognition.',
        'Third-Wave proves phenomenal consciousness cannot exist in humans.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kirchhoff & Kiverstein push beyond Wave 1 (similarity) and Wave 2 (still assuming somewhat static internal vs. external partners) by viewing cognitive assemblies as dynamically enacted, flexible networks whose Markov-blanket boundaries shift across tasks and cultural practices.',
      teachingTakeaway:
        'Wave 1 = Parity; Wave 2 = Complementarity; Wave 3 = Fluid, dynamically assembled predictive boundaries.',
      distractorAnalysis: {
        0: {
          trapName: 'Direction Reversal',
          whyTempting: 'Predictive processing is sometimes internalist (Hohwy).',
          refutation: 'Kirchhoff & Kiverstein are *radical externalists* extending even phenomenal consciousness against Hohwy and Clark (2009)!',
        },
        2: {
          trapName: 'Medium Arbitrary Bias',
          whyTempting: 'Exograms vary by medium.',
          refutation: 'Third-Wave places no medium restriction favoring vinyl over digital interfaces.',
        },
        3: {
          trapName: 'Illusionist Confusion',
          whyTempting: 'Some philosophers defend strong illusionism.',
          refutation: 'Their book literally argues *for* extended phenomenal consciousness, not its non-existence.',
        },
      },
    },
    {
      id: 'c4e-q039',
      number: 39,
      tier: 'Advanced',
      subfield: 'extended-embedded-mind',
      topic: 'Neuronal Recycling & Exogram Feedback',
      sourceAnchor: 'Stanislas Dehaene (2009); John Sutton (2010); Richard Menary (2014)',
      stem: 'How does Stanislas Dehaene’s **neuronal recycling** finding (that learning to read rewires left ventral occipitotemporal cortex) strengthen Second-Wave **Cognitive Integration**?',
      options: [
        'It proves reading is genetically encoded identically to swallowing.',
        'It shows external **exograms** (written scripts) physically reorganize internal brain circuitry to interface fluently with external symbols—dissolving the picture of an unchanged "natural brain" merely bumping into external props.',
        'It proves literacy erases all visual object recognition.',
        'It confirms Adams & Aizawa’s claim that brain processes never interact with derived symbols.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Literacy didn’t evolve over millions of years genetically; rather, culturally invented external writing (*exograms*) literally reshapes plastic cortical areas (the Visual Word Form Area) so internal neural dynamics and external graphic notation co-adapt into a tightly integrated hybrid system.',
      teachingTakeaway:
        'External exograms physically sculpt internal cortex—making brain and script mutually co-adapted partners.',
      distractorAnalysis: {
        0: {
          trapName: 'Nativist Reversal',
          whyTempting: 'Visual cortex has innate architecture.',
          refutation: 'Dehaene’s core thesis is that reading is *too recent* for dedicated genetic evolution, forcing *plastic recycling* of object-recognition cortex.',
        },
        2: {
          trapName: 'Exaggerated Deficit',
          whyTempting: 'Literacy does compete slightly with face/object cortical territory.',
          refutation: 'Literate humans obviously retain robust visual object recognition.',
        },
        3: {
          trapName: 'Self-Refuting Choice',
          whyTempting: 'Cites Adams & Aizawa.',
          refutation: 'Cortical recycling around written scripts demonstrates how deeply brain processes *integrate* with culturally derived symbols!',
        },
      },
    },
    {
      id: 'c4e-q040',
      number: 40,
      tier: 'Expert',
      subfield: 'extended-embedded-mind',
      topic: '2023–2026 Frontier: LLM Co-Pilots & Algorithmic Exograms',
      sourceAnchor: 'Contemporary AI-Extended Mind Literature (Clowes, Vold, Smart, Sterelny 2020–2026)',
      stem: 'Why do contemporary philosophers of cognitive science argue that **generative LLM co-pilots** pose a sharper dilemma for Clark & Chalmers’ Extended Mind than Otto’s static paper notebook?',
      options: [
        'Because LLMs are physically larger than paper notebooks.',
        'Because unlike static passive paper, LLMs are *opaque, probabilistically hallucinating, vendor-updated systems*—so meeting Clark’s *automatic endorsement* criterion creates **epistemic gullibility & cognitive deskilling**, while applying critical skepticism fails Trust & Glue!',
        'Because LLMs run on quantum computers inside biological synapses.',
        'Because Otto’s notebook could talk out loud whereas LLMs only print monochrome ink.',
      ],
      correctIndex: 1,
      correctExplanation:
        'This is the classic **AI Extension Double-Bind**: if you blindly auto-endorse an LLM’s fluent hallucinations (satisfying Trust & Glue #2), you suffer epistemic corruption and atrophy; if you rigorously fact-check every output (good epistemic hygiene under Sterelny), you fail "automatic endorsement" and remain an *Embedded* skeptic using an untrusted tool!',
      teachingTakeaway:
        'Fluent opaque AI triggers a Trust-and-Glue catch-22: auto-endorse and risk hallucination, or critically audit and drop back to Embedded tool use.',
      distractorAnalysis: {
        0: {
          trapName: 'Irrelevant Physical Scale',
          whyTempting: 'Data centers are big.',
          refutation: 'Extended Mind evaluates functional integration and epistemic reliability, not physical volume.',
        },
        2: {
          trapName: 'Sci-Fi Nonsense',
          whyTempting: 'Quantum + synapse buzzwords.',
          refutation: 'LLMs run on standard silicon GPU clusters outside the user’s skull.',
        },
        3: {
          trapName: 'Factually Inverted',
          whyTempting: 'Mentions ink vs. speech.',
          refutation: 'Otto’s paper notebook is silent static ink; LLMs are dynamic interactive systems.',
        },
      },
    },

    // =========================================================================
    // SUBFIELD 3: predictive-processing-fep (Questions 41..60)
    // =========================================================================
    {
      id: 'c4e-q041',
      number: 41,
      tier: 'Basic',
      subfield: 'predictive-processing-fep',
      topic: 'Direction of Signals in Predictive Coding',
      sourceAnchor: 'Rao & Ballard (1999); Andy Clark, Surfing Uncertainty (2016)',
      stem: 'In hierarchical **Predictive Processing**, what travels *downward* (top-down/backward) versus *upward* (bottom-up/forward) along the cortical hierarchy?',
      options: [
        'Raw sensory pixels travel upward; motor commands travel downward.',
        'Top-down **predictions** of expected lower-level states travel downward; only unexplained **prediction errors** (residuals) travel upward.',
        'Prediction errors travel downward; dopamine molecules travel upward along white-matter axons as raw imagery.',
        'Nothing travels downward during perception; all cortical processing is strictly feedforward.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Predictive Processing flips classical feedforward vision: higher layers generate predictions descending via backward projections, and lower layers compare those predictions against incoming signals—passing upward *only the mismatch* (prediction error) left unexplained.',
      teachingTakeaway:
        'Predictions flow down; *news* (unexplained prediction error) flows up.',
      distractorAnalysis: {
        0: {
          trapName: 'Classical Feedforward Model',
          whyTempting: 'Standard textbook neuroscience picture.',
          refutation: 'That is the exact pre-predictive-coding view Rao & Ballard overturned.',
        },
        2: {
          trapName: 'Inverted & Garbled Neurobiology',
          whyTempting: 'Uses real terms ("dopamine," "prediction errors").',
          refutation: 'Predictions descend and errors ascend—not the reverse—and dopamine modulates precision gain rather than carrying imagery.',
        },
        3: {
          trapName: 'Feedforward Dogma',
          whyTempting: 'Early deep CNNs were purely feedforward.',
          refutation: 'Cortical anatomy famously exhibits massive reciprocal backward feedback outnumbering forward connections in many pathways.',
        },
      },
    },
    {
      id: 'c4e-q042',
      number: 42,
      tier: 'Basic',
      subfield: 'predictive-processing-fep',
      topic: 'Hollow-Mask Illusion Explained by PP',
      sourceAnchor: 'Andy Clark (2013, 2016); Gregory (1970)',
      stem: 'Why does a healthy predictive brain perceive the concave inside of a rotating **hollow face mask** as popping outward like a normal convex face?',
      options: [
        'Because human retinas are geometrically unable to detect concave shadows.',
        'Because deeply entrenched top-down **priors** ("human faces are convex") carry overwhelming precision, explaining away and overriding weak bottom-up stereo/shading cues.',
        'Because people with schizophrenia suffer worse illusion susceptibility than healthy controls.',
        'Because bottom-up prediction errors completely silence all top-down priors during face viewing.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Our lifelong generative model assigns ultra-high prior probability to faces being convex. That strong top-down prior out-votes subtle ambiguous depth/shading signals, illustrating perception as hypothesis-driven "controlled hallucination." (Interestingly, people with schizophrenia often resist the illusion due to weaker low-level sensory priors!)',
      teachingTakeaway:
        'Strong lifelong convexity prior out-votes subtle hollow shading—making a concave mask pop outward.',
      distractorAnalysis: {
        0: {
          trapName: 'Optical Disability Myth',
          whyTempting: 'Concave vs. convex inversion is striking.',
          refutation: 'Viewers easily perceive concave bowls or non-face hollow objects accurately—it is specifically the *face prior* that drives the illusion!',
        },
        2: {
          trapName: 'Clinical Reversal',
          whyTempting: 'Schizophrenia is linked to delusions.',
          refutation: 'Patients with schizophrenia are famously *less* fooled by the Hollow-Mask Illusion (Dima et al. 2009) because top-down sensory constraint is weakened!',
        },
        3: {
          trapName: 'Direction Error',
          whyTempting: 'Mentions error silencing.',
          refutation: 'It is the *top-down prior* overriding the bottom-up cue here, not bottom-up error silencing priors.',
        },
      },
    },
    {
      id: 'c4e-q043',
      number: 43,
      tier: 'Intermediate',
      subfield: 'predictive-processing-fep',
      topic: 'Precision Weighting (`Π`) & Fog Analogy',
      sourceAnchor: 'Karl Friston (2010); Andy Clark (2016)',
      stem: 'In Predictive Processing, how should an optimal brain adjust **precision weighting (`Π`)** when walking through thick midnight fog versus bright midday sunlight?',
      options: [
        'Turn *up* visual prediction-error precision in thick fog so random mist noise immediately rewrites your spatial map.',
        'Dial *down* visual prediction-error precision in thick fog (trusting high-level prior maps more when sensory variance `σ²` is high) and crank *up* sensory precision in clear daylight.',
        'Keep precision locked at zero in all lighting conditions.',
        'Replace precision weighting entirely with thermodynamic Gibbs energy.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Precision (`Π = 1 / σ²`) estimates signal reliability. When fog makes visual input noisy (high variance `σ²`), optimal inference down-weights unreliable visual error gain and leans on stable prior maps; in crisp sunlight, high sensory precision lets errors rapidly update beliefs.',
      teachingTakeaway:
        'Noisy channel (fog) → lower sensory error precision (`Π`), trust priors; clean channel (sunlight) → boost sensory error gain.',
      distractorAnalysis: {
        0: {
          trapName: 'Gain Inversion',
          whyTempting: 'In fog you try hard to peer through.',
          refutation: 'Trusting noisy mist fluctuations at full gain would cause chaotic belief hallucinations on every swirl of fog.',
        },
        2: {
          trapName: 'Paralysis/Psychosis Error',
          whyTempting: 'Simplicity.',
          refutation: 'Zero sensory precision leaves the agent completely blind to real environmental obstacles.',
        },
        3: {
          trapName: 'Energy Confusion',
          whyTempting: 'Gibbs energy appears in physics.',
          refutation: 'Precision weighting is Bayesian inverse-variance gain control, not chemical Gibbs energy.',
        },
      },
    },
    {
      id: 'c4e-q044',
      number: 44,
      tier: 'Intermediate',
      subfield: 'predictive-processing-fep',
      topic: 'Active Inference & Motor Control',
      sourceAnchor: 'Adams, Shipp & Friston, "Predictions Not Commands" (2013)',
      stem: 'How does Karl Friston’s **Active Inference** explain voluntary bodily movement (such as reaching for a cup) without positing classical "motor-force commands"?',
      options: [
        'An immaterial soul pushes muscle fibers directly at the neuromuscular junction.',
        'Higher motor areas send *proprioceptive sensory predictions* ("my arm is now extended") downward while *attenuating* current sensory error precision—prompting spinal reflex arcs to contract muscles until actual proprioception fulfills the prediction.',
        'Visual cortex sends raw RGB pixel arrays directly into biceps tendons.',
        'Active Inference denies that muscles ever contract during voluntary action.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In "Predictions Not Commands," descending corticospinal tracts carry expected proprioceptive states rather than torque vectors. Because current proprioceptive error is transiently attenuated (*sensory attenuation*), the brain does not revise away its prediction—instead, spinal reflexes act out the prediction physically!',
      teachingTakeaway:
        'Predict the limb’s target posture + attenuate current sensory resistance = spinal reflexes move the limb to make the prediction come true.',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian Interactionism',
          whyTempting: 'Mind moving body is classic mind-body.',
          refutation: 'Friston’s framework is purely neurocomputational and naturalistic.',
        },
        2: {
          trapName: 'Anatomical Nonsense',
          whyTempting: 'Vision guides reaching.',
          refutation: 'Corticospinal motor control predicts *proprioceptive/kinesthetic* states, not raw visual RGB pixels at tendons.',
        },
        3: {
          trapName: 'Absurd Denial',
          whyTempting: 'Slogan "no motor commands" gets misread.',
          refutation: 'Active Inference explains *how* muscles contract via reflex fulfillment of predictions, never denying muscle contraction.',
        },
      },
    },
    {
      id: 'c4e-q045',
      number: 45,
      tier: 'Intermediate',
      subfield: 'predictive-processing-fep',
      topic: 'Why You Cannot Tickle Yourself (Sensory Attenuation)',
      sourceAnchor: 'Blakemore et al. (1998); Friston (2010); Brown et al. (2013)',
      stem: 'Under Active Inference, why must **sensory attenuation** (lowering somatosensory/proprioceptive error precision) occur during self-initiated movement—simultaneously explaining why you cannot tickle yourself?',
      options: [
        'Because tactile nerve endings die temporarily whenever your arm bends.',
        'Because without attenuating self-predicted sensory error gain, the brain would believe "my arm hasn’t moved" (updating beliefs away from movement) rather than letting proprioceptive predictions drive movement—and dampening self-predicted tactile errors cancels ticklish surprise.',
        'Because only another person’s fingers carry static electric charge.',
        'Because tickling activates only olfactory receptors.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Active Inference unifies motor agency and tickle attenuation cleanly! To move, you must *ignore* (attenuate precision on) current sensory evidence of stillness so the prediction of movement dominates spinal reflexes; that same corollary precision-drop dampens tactile surprise when your own fingers touch your ribs.',
      teachingTakeaway:
        'Sensory attenuation is mandatory to initiate movement *and* explains why self-touch feels flat while surprise external touch tickles.',
      distractorAnalysis: {
        0: {
          trapName: 'Peripheral Numbness Myth',
          whyTempting: 'Sensory attenuation sounds like numbness.',
          refutation: 'Peripheral receptors fire normally; it is *central cortical precision gain* on prediction error that is modulated.',
        },
        2: {
          trapName: 'Folk Physics Trap',
          whyTempting: 'Two-person contact.',
          refutation: 'Using a delay-robot controlled by *your own* hand restores ticklishness once delay breaks temporal prediction (Blakemore et al.)!',
        },
        3: {
          trapName: 'Modality Nonsense',
          whyTempting: 'Distractor filler.',
          refutation: 'Tickling is somatosensory tactile-affective processing.',
        },
      },
    },
    {
      id: 'c4e-q046',
      number: 46,
      tier: 'Advanced',
      subfield: 'predictive-processing-fep',
      topic: 'Variational Free Energy Equation & Complexity–Accuracy',
      sourceAnchor: 'Karl Friston (2010); Parr, Pezzulo & Friston (2022)',
      stem: 'What are the two fundamental mathematical insights revealed by writing Variational Free Energy (`F`) in its two equivalent forms: (1) `D_KL[q(s) || p(s|o)] − ln P(o)` and (2) `D_KL[q(s) || p(s)] − E_q[ln P(o|s)]`?',
      options: [
        'Form (1) measures ATP calories burned; Form (2) measures blood oxygen saturation.',
        'Form (1) shows `F` is a computable **upper bound on Shannon surprisal** (`−ln P(o)`); Form (2) shows minimizing `F` equals **Model Complexity minus Predictive Accuracy** (built-in Occam’s Razor).',
        'Form (1) proves materialism is false; Form (2) proves Otto’s notebook is conscious.',
        'Both forms prove that higher model complexity is always rewarded unconditionally.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Because `D_KL ≥ 0`, Form (1) guarantees `F ≥ −ln P(o)` so pushing `F` down caps surprisal while driving `q(s)` toward exact Bayesian posterior `p(s|o)`. Form (2) decomposes `F = Complexity − Accuracy`, meaning optimal brains maximize predictive accuracy *while penalizing unnecessary deviations from priors*.',
      teachingTakeaway:
        '`F = Divergence + Surprisal = Complexity − Accuracy`: tractable Bayes + built-in Occam’s Razor.',
      distractorAnalysis: {
        0: {
          trapName: 'Thermodynamic Gibbs Confusion',
          whyTempting: 'Word "energy" in "Free Energy."',
          refutation: '`F` is an information-theoretic functional in nats/bits, not metabolic ATP or oxygen physiology.',
        },
        2: {
          trapName: 'Metaphysical Non-Sequitur',
          whyTempting: 'Philosophical themes from other suites.',
          refutation: 'Variational calculus bounds probabilities; it makes no anti-materialist or pan-notebook proof.',
        },
        3: {
          trapName: 'Sign Error',
          whyTempting: 'Models need enough complexity to fit data.',
          refutation: 'Because `F = +Complexity − Accuracy`, minimizing `F` *penalizes* excess complexity (`D_KL[q(s)||p(s)]`).',
        },
      },
    },
    {
      id: 'c4e-q047',
      number: 47,
      tier: 'Intermediate',
      subfield: 'predictive-processing-fep',
      topic: 'Surprisal vs. Psychological Surprise',
      sourceAnchor: 'Friston, Thornton & Clark (2012); Clark (2016)',
      stem: 'Why can an unconscious fish pulled onto dry sand experience astronomically high **surprisal (`−ln P(o)`)** under the Free Energy Principle even if it has zero conscious emotional "surprise"?',
      options: [
        'Because water molecules emit conscious telepathic distress signals.',
        'Because FEP *surprisal* is an objective information-theoretic measure (`−ln P(o|m)`) of how improbable an observation is given the organism’s biological generative model/phenotype, NOT a conscious feeling.',
        'Because fish possess larger prefrontal cortices than humans.',
        'Because dry sand exerts zero gravitational force on fish.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Surprisal (`−ln P(o)`) measures negative log probability relative to the states defining an organism’s viable phenotype (`P(o|m)`). Dry gills are wildly improbable for a living fish (`P(o|m) → 0`, `−ln P(o) → ∞`), representing fatal biological surprisal even without conscious reflection.',
      teachingTakeaway:
        'FEP surprisal = subpersonal log-improbability relative to staying alive, NOT conscious "Whoa, what a shock!"',
      distractorAnalysis: {
        0: {
          trapName: 'Panpsychist Caricature',
          whyTempting: 'Talks about consciousness.',
          refutation: 'Surprisal is purely mathematical probability (`−ln P`), requiring zero telepathy.',
        },
        2: {
          trapName: 'Anatomical Falsehood',
          whyTempting: 'Cognitive comparison.',
          refutation: 'Fish lack neocortical prefrontal expansion.',
        },
        3: {
          trapName: 'Physics Absurdity',
          whyTempting: 'Distractor filler.',
          refutation: 'Gravity acts identically on fish in air or water.',
        },
      },
    },
    {
      id: 'c4e-q048',
      number: 48,
      tier: 'Advanced',
      subfield: 'predictive-processing-fep',
      topic: 'Expected Free Energy (EFE)',
      sourceAnchor: 'Friston et al. (2015); Parr, Pezzulo & Friston, Active Inference (2022)',
      stem: 'How does **Expected Free Energy (`G(π)`)** in Active Inference dissolve the classical Reinforcement Learning split between "exploring to learn" and "exploiting for reward"?',
      options: [
        'By banning exploration altogether once an agent enters an environment.',
        'By mathematically decomposing future policy value `G(π)` into **Epistemic Value** (information gain reducing state uncertainty) plus **Pragmatic Value** (expected alignment with preferred homeostatic/prior outcomes `C`) under one unified equation.',
        'By adding a random coin-flip `ε`-greedy noise generator completely separate from the generative model.',
        'By rewarding agents solely for sitting motionless in dark rooms.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In classical RL, exploration heuristics (`ε`-greedy, UCB) must be bolted onto extrinsic reward `R(s, a)` ad hoc. In Active Inference, minimizing Expected Free Energy `G(π)` automatically prioritizes *epistemic foraging* (e.g., turning on a light) when uncertainty is high, then transitions smoothly to *pragmatic preference-satisfaction* once hidden states are resolved.',
      teachingTakeaway:
        'One functional (`G(π)`): Epistemic Information Gain + Pragmatic Prior Preferences = curiosity and desire unified.',
      distractorAnalysis: {
        0: {
          trapName: 'Exploitation-Only Trap',
          whyTempting: 'Confuses FEP with conservative stasis.',
          refutation: 'EFE explicitly drives active information-seeking saccades and exploratory behavior.',
        },
        2: {
          trapName: 'RL Bolted-On Heuristic',
          whyTempting: '`ε`-greedy is standard RL.',
          refutation: 'Standard RL’s ad-hoc exploration noise is *precisely* what Active Inference’s unified `G(π)` replaces!',
        },
        3: {
          trapName: 'Dark Room Caricature',
          whyTempting: 'Echoes naive Dark Room claims.',
          refutation: 'Epistemic value directly motivates leaving uninformative dark rooms to resolve uncertainty and satisfy homeostatic priors.',
        },
      },
    },
    {
      id: 'c4e-q049',
      number: 49,
      tier: 'Advanced',
      subfield: 'predictive-processing-fep',
      topic: 'Hohwy’s Markov Blanket & Self-Evidencing',
      sourceAnchor: 'Jakob Hohwy, The Predictive Mind (2013) & "The Self-Evidencing Brain" (Noûs, 2016)',
      stem: 'Why does Jakob Hohwy argue that the **Markov blanket** around the nervous system supports **Helmholtzian Cranial Seclusion** (neurocentric internalism) rather than Clark’s Extended Mind?',
      options: [
        'Because Hohwy denies that humans have hands, eyes, or notebooks.',
        'Because sensory and active states at the neural transducer boundary render internal brain states *conditionally independent* of all external causes (`P(μ | B, η) = P(μ | B)`), forcing the brain to infer hidden world causes—including Otto’s notebook—from behind an epistemic veil.',
        'Because Markov blankets exist exclusively inside computer hard drives, never in biology.',
        'Because Hohwy rejects Bayesian inference and defends Gibsonian direct pickup.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Hohwy places the epistemically privileged Markov blanket squarely at the nervous system’s peripheral sensory/motor interface. Because external artifacts like Otto’s notebook sit *outside* that blanket (`η`), they can affect internal cortex `μ` only indirectly through noisy transducers, vindicating internalist self-evidencing.',
      teachingTakeaway:
        'For Hohwy, even Otto’s notebook lies on the *far side* of the skull/nervous-system Markov blanket—something the brain must infer, not part of the inferrer.',
      distractorAnalysis: {
        0: {
          trapName: 'Caricatured Solipsism',
          whyTempting: 'Seclusion sounds like brain-in-a-vat denial of body.',
          refutation: 'Hohwy insists bodily movement (*active states*) is crucial to sample hypotheses—yet insists body/tools stay *outside* the inferential boundary.',
        },
        2: {
          trapName: 'Technical Reversal',
          whyTempting: 'Pearl invented Markov blankets in computer science.',
          refutation: 'Friston and Hohwy famously apply Markov blankets across biological self-organizing systems.',
        },
        3: {
          trapName: 'Camp Swap',
          whyTempting: 'Gibsonianism appears in this suite.',
          refutation: 'Hohwy is the *leading Neo-Helmholtzian inferentialist* and explicit opponent of direct-pickup ecological anti-internalism!',
        },
      },
    },
    {
      id: 'c4e-q050',
      number: 50,
      tier: 'Advanced',
      subfield: 'predictive-processing-fep',
      topic: 'Clark’s "Busting Out" Reply to Hohwy',
      sourceAnchor: 'Andy Clark, "Busting Out: Predictive Brains, Embodied Minds, and the Extended Mind" (Noûs, 2017)',
      stem: 'How does Andy Clark ("Busting Out", 2017) counter Hohwy’s claim that Markov blankets trap cognition inside the skull?',
      options: [
        'Clark denies that Markov blankets are mathematically well-defined in Bayesian networks.',
        'Clark argues Markov blankets are **multiscale and dynamically shifting**: nested blankets form around cells, cortical areas, *and* tightly coupled organism–tool loops whenever external scaffolds offer low-cost, high-precision free-energy reduction.',
        'Clark concedes that Otto’s notebook fails to affect Otto’s behavior.',
        'Clark replaces Predictive Processing with Cartesian dualism.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Clark turns Friston’s own scale-free formalism against Hohwy: blankets exist at *every* level (mitochondria, neurons, brains, organism+cane/notebook), and because generative models penalize internal complexity (`D_KL`), a frugal predictive brain recruits reliable external loops *inside* extended problem-solving blankets.',
      teachingTakeaway:
        'If Markov blankets are scale-free, nothing in the equations forces us to stop drawing the cognitive blanket at bone.',
      distractorAnalysis: {
        0: {
          trapName: 'Mathematical Denial',
          whyTempting: 'Critics attack FEP math.',
          refutation: 'Clark accepts Pearl/Friston Markov-blanket formalism and turns its *scale-freeness* against skull privilege.',
        },
        2: {
          trapName: 'Self-Contradiction',
          whyTempting: 'Otto’s notebook is Clark’s baby.',
          refutation: 'Clark continues defending Otto’s notebook as an active extended cognitive loop.',
        },
        3: {
          trapName: 'Absurd Alignment',
          whyTempting: 'Hohwy mentions Neo-Cartesianism.',
          refutation: 'Clark accuses *Hohwy* of Neo-Cartesian internalism while defending embodied/extended naturalism.',
        },
      },
    },
    {
      id: 'c4e-q051',
      number: 51,
      tier: 'Intermediate',
      subfield: 'predictive-processing-fep',
      topic: 'Action-Oriented Predictive Processing',
      sourceAnchor: 'Andy Clark, Surfing Uncertainty (2016)',
      stem: 'Why does Andy Clark call his synthesis **Action-Oriented Predictive Processing (AOPP)** rather than "pure Bayesian reconstruction"?',
      options: [
        'Because predictive brains build exhaustive 3D museum replicas of every irrelevant background dust speck before acting.',
        'Because frugal generative models represent the world *in terms of action-relevant affordances and fast embodied heuristics* (like running to cancel optical ball acceleration), delegating complexity to bodily loops and external scaffolds.',
        'Because AOPP eliminates all top-down priors and relies strictly on Skinnerian operant conditioning.',
        'Because AOPP applies exclusively to non-human insects.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In *Surfing Uncertainty*, Clark bridges PP and 4E: because variational free energy penalizes model complexity, evolution builds *cheap, action-first, grip-oriented* predictive machinery that exploits optical invariants, bodily heuristics, and notebooks rather than maintaining costly inner museum replicas.',
      teachingTakeaway:
        'Complexity-penalized brains stay *frugal*—surfing uncertainty via action-first shortcuts and external props.',
      distractorAnalysis: {
        0: {
          trapName: 'Anti-Frugal Reconstruction Trap',
          whyTempting: 'Graphics rendering uses exhaustive 3D meshes.',
          refutation: 'Exhaustive reconstruction is precisely what Clark’s *action-oriented* PP rejects as evolutionarily wasteful.',
        },
        2: {
          trapName: 'Behaviorist Collapse',
          whyTempting: 'Action-first sounds behavioral.',
          refutation: 'AOPP is deeply hierarchical and top-down predictive, the exact opposite of prior-free behaviorism.',
        },
        3: {
          trapName: 'Scope Restriction Error',
          whyTempting: 'Insects use simple heuristics.',
          refutation: 'Clark applies AOPP across human perception, motor skill, language, and scientific reasoning.',
        },
      },
    },
    {
      id: 'c4e-q052',
      number: 52,
      tier: 'Intermediate',
      subfield: 'predictive-processing-fep',
      topic: 'Naive Dark Room Reply',
      sourceAnchor: 'Friston, Thornton & Clark, "Free-Energy Minimization and the Dark-Room Problem" (2012)',
      stem: 'How do Friston, Thornton, and Clark (2012) answer the *naive* **Dark Room Problem** ("If brains minimize surprise, why don’t we all hide forever in silent dark closets")?',
      options: [
        'They admit human brains actually want to starve in dark closets and only leave by random mechanical accidents.',
        'They show living organisms carry evolutionary **homeostatic & epistemic priors** (expecting warmth, calories, oxygen, and active uncertainty-reduction), so staying trapped in an empty dark room generates massive *physiological and informational surprisal*.',
        'They claim dark rooms violate the speed of light inside visual cortex.',
        'They argue dark rooms have zero gravitational entropy.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Minimizing surprisal (`−ln P(o|m)`) is always relative to the organism’s phenotype-defining generative model `m`. A bear or human expects blood sugar, social contact, and exploratory information—so starving in an unstimulating dark closet produces catastrophic interoceptive prediction error!',
      teachingTakeaway:
        'A dark closet minimizes *external luminance change*, NOT *interoceptive survival surprisal* relative to living priors!',
      distractorAnalysis: {
        0: {
          trapName: 'Capitulation Error',
          whyTempting: 'Dark Room sounds paradoxical at first glance.',
          refutation: 'Friston, Thornton & Clark decisively reject the premise that dark closets are low-surprisal states for living organisms.',
        },
        2: {
          trapName: 'Physics Nonsense',
          whyTempting: 'Mentions light.',
          refutation: 'Nothing relativistic is involved.',
        },
        3: {
          trapName: 'Jargon Bluff',
          whyTempting: 'Uses "entropy."',
          refutation: 'The answer rests on biological homeostatic hyperpriors and epistemic foraging, not altered gravity.',
        },
      },
    },
    {
      id: 'c4e-q053',
      number: 53,
      tier: 'Expert',
      subfield: 'predictive-processing-fep',
      topic: 'Sun & Firestone’s (2020) Unfalsifiability Sharpening',
      sourceAnchor: 'Z. Sun & C. Firestone, "The Dark Room Problem" (Trends in Cognitive Sciences, 2020)',
      stem: 'Why did Z. Sun and C. Firestone (2020) revive **The Dark Room Problem** even after granting Friston & Clark’s reply about homeostatic survival priors?',
      options: [
        'Because Sun & Firestone forgot that humans need food and oxygen to survive.',
        'Because allowing theorists to invent *any* post-hoc "prior expectation" (e.g., "I expect to paint art / play video games / skydive") to explain why agents seek novelty risks rendering Predictive Processing **unfalsifiable and explanatorily vacuous**.',
        'Because Sun & Firestone proved humans actually prefer dark closets over art galleries.',
        'Because Sun & Firestone showed Markov blankets exist only in reptiles.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sun & Firestone shifted the Dark Room critique from *empirical falsity* to *methodological vacuity*: if any behavior—even thrill-seeking or curiosity—can be retroactively rubber-stamped as "satisfying a prior expectation to seek thrills," then prediction-error minimization cannot be falsified unless priors are constrained independently.',
      teachingTakeaway:
        'Round 1 (closet starvation) goes to Friston/Clark; Round 2 (are post-hoc priors unfalsifiable?) is Sun & Firestone’s sharp warning.',
      distractorAnalysis: {
        0: {
          trapName: 'Uncharitable Misread',
          whyTempting: 'Conflates Round 1 and Round 2.',
          refutation: 'Sun & Firestone explicitly address and move *beyond* Friston’s homeostatic reply.',
        },
        2: {
          trapName: 'Absurd Reversal',
          whyTempting: 'Literal dark room.',
          refutation: 'They obviously recognize humans love art, play, and novelty—their puzzle is *how* PP explains that non-circularly.',
        },
        3: {
          trapName: 'Biological Nonsense',
          whyTempting: 'Mentions Markov blankets.',
          refutation: 'Sun & Firestone’s critique targets *explanatory vacuity of unconstrained priors*, not reptile anatomy.',
        },
      },
    },
    {
      id: 'c4e-q054',
      number: 54,
      tier: 'Advanced',
      subfield: 'predictive-processing-fep',
      topic: 'Skilled Intentionality Framework (SIF)',
      sourceAnchor: 'Jelle Bruineberg, Julian Kiverstein & Erik Rietveld, "The Anticipating Brain Is Not a Scientist" (Synthese, 2018)',
      stem: 'Why do Bruineberg, Kiverstein, and Rietveld reject Hohwy’s metaphor of the brain as an "isolated scientist testing hypotheses" in favor of the **Skilled Intentionality Framework (SIF)**?',
      options: [
        'Because they deny the predictive brain uses any top-down cortical connectivity.',
        'Because living organisms do not minimize free energy to infer detached scientific truths behind a skull veil; they dynamically tune bodily readiness to a **field of relevant affordances** toward **optimal grip** (Merleau-Ponty), dissolving felt disattunement.',
        'Because they argue humans never make any predictive errors.',
        'Because they replace Gibsonian affordances with Fodorian symbolic Mentalese.',
      ],
      correctIndex: 1,
      correctExplanation:
        'SIF unifies Fristonian free-energy dynamics with Gibson and Merleau-Ponty: predictive organization prepares an embodied organism to act selectively on soliciting affordances, guided by affective bodily tension toward optimal grip rather than internal propositional theorem-proving.',
      teachingTakeaway:
        'SIF = Friston’s equations + Gibson’s affordances + Merleau-Ponty’s optimal grip ("brain is not a scientist").',
      distractorAnalysis: {
        0: {
          trapName: 'Neuroanatomical Denial',
          whyTempting: 'Anti-internalist rhetoric.',
          refutation: 'SIF embraces Friston’s hierarchical cortical dynamics while reinterpreting what those dynamics *do* ecologically.',
        },
        2: {
          trapName: 'Perfection Myth',
          whyTempting: 'Optimal grip sounds error-free.',
          refutation: 'Felt *disequilibrium/tension* when grip slips is literally how SIF interprets prediction error.',
        },
        3: {
          trapName: 'Total Tradition Flip',
          whyTempting: 'Fodor is the main foil.',
          refutation: 'SIF is fiercely anti-Fodorian and deeply Gibsonian.',
        },
      },
    },
    {
      id: 'c4e-q055',
      number: 55,
      tier: 'Expert',
      subfield: 'predictive-processing-fep',
      topic: 'Bruineberg et al. (2022) Pearl vs. Friston Blankets',
      sourceAnchor: 'Jelle Bruineberg, Krzysztof Dolega, Joe Dewhurst & Manuel Baltieri, "The Emperor’s New Markov Blankets" (BBS, 2022)',
      stem: 'What critical conflation do Bruineberg et al. (2022) expose between **Pearl blankets** and **Friston blankets** in the Free Energy literature?',
      options: [
        'A typographical error in Karl Friston’s spelling of Judea Pearl’s surname.',
        'Conflating **Pearl blankets** (epistemic, investigator-chosen statistical partitions inside a scientist’s causal model) with **Friston blankets** (purportedly real, mind-independent ontological boundaries demarcating living cognitive agents in nature).',
        'Confusing Markov blankets with neural myelin sheaths.',
        'Proving that Bayesian networks cannot contain cycles.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Bruineberg et al. (*BBS*, 2022) show that Judea Pearl’s Markov blanket is a modeling tool dependent on which variables an analyst puts in the graph; treating an analyst’s statistical boundary as an ontological wall defining where "mind" or "self" physically ends commits a category slide (*Pearl → Friston blanket conflation*).',
      teachingTakeaway:
        'Pearl blanket = scientist’s modeling convention; Friston blanket = claimed real boundary of an agent. Don’t jump from math convenience to metaphysics!',
      distractorAnalysis: {
        0: {
          trapName: 'Trivial Nonsense',
          whyTempting: 'Filler.',
          refutation: 'The paper is a landmark *Behavioral and Brain Sciences* target article on statistical vs. ontological boundaries.',
        },
        2: {
          trapName: 'Biological Literalism',
          whyTempting: 'Myelin insulates axons.',
          refutation: 'Markov blankets are probabilistic independence sets, not lipid myelin insulation.',
        },
        3: {
          trapName: 'Graph-Theory Distractor',
          whyTempting: 'DAGs are acyclic whereas dynamic biological loops are cyclic.',
          refutation: 'While dynamic steady-state cycles raise technical issues (Aguilera et al. 2022), Bruineberg et al.’s signature distinction is *epistemic Pearl vs. ontological Friston blankets*.',
        },
      },
    },
    {
      id: 'c4e-q056',
      number: 56,
      tier: 'Expert',
      subfield: 'predictive-processing-fep',
      topic: 'Predictive Processing Model of Psychosis',
      sourceAnchor: 'Fletcher & Frith (2009); Rick Adams et al. (Frontiers in Psychiatry, 2013)',
      stem: 'In Adams, Stephan, Brown, Frith, and Friston’s (2013) computational psychiatry model of schizophrenia, how can patients simultaneously suffer **hallucinations/aberrant salience** AND **stubborn, rigid delusions**?',
      options: [
        'All levels of the cortical hierarchy simultaneously have infinite prior precision and zero error precision.',
        'Reduced precision on low-level sensory priors / failed sensory attenuation (making noisy sensory prediction errors and self-generated inner speech feel abnormally salient and alien) triggers compensatory **over-precise high-level cognitive priors** (rigid delusional beliefs) to restore predictive coherence.',
        'Dopamine completely shuts off all cortical layer 2/3 pyramidal cells permanently.',
        'Delusions arise purely from excessive visual acuity in the retina.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Notice the level-specific asymmetry! Low-level sensory attenuation fails and aberrant dopaminergic gain flags random noise as shockingly meaningful (*aberrant salience*). To explain away relentless low-level alarms, higher-level cognitive layers lock onto rigid, high-precision delusional narratives immune to ordinary disconfirmation.',
      teachingTakeaway:
        'Weak low-level sensory priors/attenuation + noisy error salience downstairs → rigid high-level delusional hyperpriors upstairs.',
      distractorAnalysis: {
        0: {
          trapName: 'Flat Uniformity Trap',
          whyTempting: 'Simpler to imagine one global knob.',
          refutation: 'If *all* priors were infinitely precise, patients wouldn’t show *reduced* susceptibility to low-level illusions like the Hollow-Mask!',
        },
        2: {
          trapName: 'Neurochemical Overstatement',
          whyTempting: 'Dopamine regulates gain.',
          refutation: 'Aberrant *phasic* dopamine amplifies noise salience rather than permanently shutting off layer 2/3 neurons.',
        },
        3: {
          trapName: 'Peripheral Organ Trap',
          whyTempting: 'Schizophrenia includes visual anomalies.',
          refutation: 'Hallucinations and delusions are central hierarchical inference imbalances, not sharp retinal optics.',
        },
      },
    },
    {
      id: 'c4e-q057',
      number: 57,
      tier: 'Expert',
      subfield: 'predictive-processing-fep',
      topic: 'HIPPEA Model of Autism Spectrum',
      sourceAnchor: 'Van de Cruys et al. (Psychological Review, 2014); Pellicano & Burr (2012)',
      stem: 'How does Van de Cruys et al.’s **HIPPEA** (*High, Inflexible Precision of Prediction Errors in Autism*, 2014) refine Pellicano and Burr’s (2012) "hypo-priors" proposal?',
      options: [
        'HIPPEA claims autistic individuals lack any sensory input from the world.',
        'Rather than universally weak priors everywhere, HIPPEA proposes sensory prediction errors carry **persistently high, context-inflexible precision**—preventing top-down contextual smoothing and explaining both superior local detail detection and sensory overload / insistence on sameness.',
        'HIPPEA claims autism is caused by reading Otto’s notebook.',
        'HIPPEA attributes autism to complete absence of visual V1 cortex.',
      ],
      correctIndex: 1,
      correctExplanation:
        'If prediction error gain stays inflexibly high even for minor noisy fluctuations (like flickering fluorescent bulbs or slight routine changes), the brain treats every tiny discrepancy as urgent signal—explaining superior perceptual discrimination alongside sensory overwhelm and protective sameness-seeking.',
      teachingTakeaway:
        'HIPPEA = context-inflexible high precision on sensory prediction errors, turning trivial background jitter into demanding signal.',
      distractorAnalysis: {
        0: {
          trapName: 'Sensory Blindness Error',
          whyTempting: 'Inward focus.',
          refutation: 'HIPPEA posits *hyper*-weighted sensory error signals, the exact opposite of absent sensory input.',
        },
        2: {
          trapName: 'Absurd Cross-Subfield Joke',
          whyTempting: 'None.',
          refutation: 'Completely unrelated to Otto’s notebook.',
        },
        3: {
          trapName: 'Anatomical Nonsense',
          whyTempting: 'Mentions visual detail.',
          refutation: 'V1 is intact; the difference concerns hierarchical precision-weighting flexibility across cortex.',
        },
      },
    },
    {
      id: 'c4e-q058',
      number: 58,
      tier: 'Intermediate',
      subfield: 'predictive-processing-fep',
      topic: 'Cortical Laminar Architecture of Predictive Coding',
      sourceAnchor: 'Bastos et al., "Canonical Microcircuits for Predictive Coding" (Neuron, 2012)',
      stem: 'In Bastos et al.’s (2012) canonical microcircuit mapping of predictive coding onto primate neocortex, which cortical layers primarily carry ascending **prediction errors** versus descending **predictions**?',
      options: [
        'Deep layers (5/6) project prediction errors upward; superficial layers (2/3) send predictions downward.',
        'Superficial pyramidal cells (layers 2/3) project **prediction errors** forward/upward (gamma-band), while deep pyramidal cells (layers 5/6) send **predictions** backward/downward (alpha/beta-band).',
        'White matter corpus callosum carries all errors and cerebellum carries all predictions.',
        'Layer 1 contains only glial cells and plays zero role in top-down feedback.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Bastos et al. linked predictive coding’s mathematical architecture to cortical lamina: fast superficial pyramidal cells (layers 2/3, gamma oscillations) forward precision-weighted prediction errors upward, while slower deep pyramidal cells (layers 5/6, alpha/beta rhythms) transmit contextual predictions backward.',
      teachingTakeaway:
        'Superficial layers (2/3, gamma) = error up; Deep layers (5/6, alpha/beta) = predictions down.',
      distractorAnalysis: {
        0: {
          trapName: 'Laminar Inversion',
          whyTempting: 'Exact swapped layers.',
          refutation: 'Neuroanatomical tracing shows feedforward projections originate predominantly in *superficial* layers (2/3), and feedback projections in *deep* layers (5/6).',
        },
        2: {
          trapName: 'Macro-Area Scramble',
          whyTempting: 'Real brain structures.',
          refutation: 'Corpus callosum connects hemispheres; predictive coding hierarchy runs vertically across cortical areas via layers 2/3 vs. 5/6.',
        },
        3: {
          trapName: 'Anatomical Falsehood',
          whyTempting: 'Layer 1 is cell-sparse.',
          refutation: 'Layer 1 receives dense apical dendritic tufts of pyramidal neurons carrying crucial top-down contextual feedback!',
        },
      },
    },
    {
      id: 'c4e-q059',
      number: 59,
      tier: 'Expert',
      subfield: 'predictive-processing-fep',
      topic: 'REBUS (Psychedelics & Predictive Processing)',
      sourceAnchor: 'Robin L. Carhart-Harris & Karl J. Friston, "REBUS and the Anarchic Brain" (Pharmacological Reviews, 2019)',
      stem: 'What mechanism does Carhart-Harris and Friston’s **REBUS** (*Relaxed Beliefs Under Psychedelics*, 2019) model propose to explain psychedelic phenomenology and therapeutic plasticity in depression?',
      options: [
        'Psychedelics permanently freeze high-level depressive priors at maximum precision.',
        'Via 5-HT2A receptor agonism on deep pyramidal neurons, psychedelics acutely **reduce the precision-weighting of rigid high-level priors**, allowing suppressed bottom-up sensory and emotional prediction errors to ascend and revise entrenched beliefs.',
        'Psychedelics sever the sensory Markov blanket, granting direct telepathy.',
        'Psychedelics turn off all precision across every visual receptor in the retina.',
      ],
      correctIndex: 1,
      correctExplanation:
        'REBUS models clinical depression/OCD as over-weighted, rigid high-level priors ("I am worthless") dominating bottom-up experience. Classical psychedelics (psilocybin, LSD) agonize 5-HT2A receptors concentrated in high-level association cortex, relaxing top-down prior precision so bottom-up signals can recalibrate beliefs.',
      teachingTakeaway:
        'REBUS = loosening rigid high-level priors via 5-HT2A so bottom-up signals can rewrite stuck mental habits.',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Direction Reversal',
          whyTempting: 'Delusions involve rigid priors.',
          refutation: 'REBUS literally stands for *Relaxed* Beliefs—lowering high-level prior precision rather than freezing it.',
        },
        2: {
          trapName: 'Mystical Literalism',
          whyTempting: 'Ego dissolution feels boundless.',
          refutation: 'Ego dissolution reflects relaxed self-model precision inside cortex, not supernatural telepathy.',
        },
        3: {
          trapName: 'Peripheral Organ Confusion',
          whyTempting: 'Visual hallucinations occur.',
          refutation: '5-HT2A action primarily targets high-level cortical association layers (e.g., DMN), not destroying retinal receptors.',
        },
      },
    },
    {
      id: 'c4e-q060',
      number: 60,
      tier: 'Expert',
      subfield: 'predictive-processing-fep',
      topic: '2022–2026 Frontier: Prospective Configuration & Predictive Coding vs. Backprop',
      sourceAnchor: 'Millidge, Salvatori, Song, Bogacz (2022); Song et al. (Nature Neuroscience, 2024)',
      stem: 'In 2022–2024 computational neuroscience comparing cortical **Predictive Coding** against standard AI **Backpropagation**, what computational advantage does **prospective configuration** offer?',
      options: [
        'It eliminates all weight updates completely after random initialization.',
        'Before changing synaptic weights, iterative error-relaxation lets neurons settle into optimal target states (*prospective configuration*), enabling faster continual learning with far less catastrophic forgetting and plausible local Hebbian plasticity.',
        'It proves biological brains run Python TensorFlow autodiff graphs backward across axons.',
        'It guarantees zero energy consumption during learning.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Standard backprop updates all upstream weights blindly in one pass, causing interference across tasks (catastrophic forgetting). Song, Millidge, Bogacz et al. (2024) demonstrated that predictive-coding networks first relax neural activities to balance predictions (*prospective configuration*) and then adjust weights locally—explaining biological learning efficiency.',
      teachingTakeaway:
        'Relax activities first, then update weights locally: prospective configuration bridges biological predictive coding and deep learning.',
      distractorAnalysis: {
        0: {
          trapName: 'No-Learning Fiction',
          whyTempting: 'Contrasts weight updates.',
          refutation: 'Prospective configuration still updates synaptic weights—it just settles neural *activities* toward target equilibrium first!',
        },
        2: {
          trapName: 'Biological Implausibility Trap',
          whyTempting: 'Backprop is standard AI.',
          refutation: 'Backprop’s non-local weight-transport problem is *precisely why* neuroscientists seek predictive coding alternatives.',
        },
        3: {
          trapName: 'Thermodynamic Fantasy',
          whyTempting: 'Efficiency advantage.',
          refutation: 'Lower interference ≠ zero thermodynamic cost.',
        },
      },
    },
  ],
};

export default suite;
