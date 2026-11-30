import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    id: 'c4e-q061',
    number: 61,
    tier: 'Basic',
    subfield: 'embodied-enactive-cognition',
    topic: 'Varela, Thompson & Rosch’s "Chicken vs. Egg" Metaphor',
    sourceAnchor: 'Varela, Thompson & Rosch, The Embodied Mind (1991), Ch. 8',
    stem: 'In *The Embodied Mind*, what do Varela, Thompson, and Rosch call the **"Chicken"** position versus the **"Egg"** position?',
    options: [
      'Chicken = neural plasticity; Egg = genetic nativism.',
      'Chicken = cognition recovers pregiven properties of an independent outer world; Egg = cognition projects an internal world constructed solely by the cognitive system.',
      'Chicken = predictive processing; Egg = extended notebooks.',
      'Chicken = motor output; Egg = spinal reflexes.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Varela, Thompson, and Rosch use "Chicken" (external pregiven world first) and "Egg" (internal cognitive projection first) to frame the false dichotomy overcome by *co-emergent structural coupling*.',
    teachingTakeaway:
      'Enactivism dissolves the Chicken/Egg binary: world and perceiver bring each other forth mutually.',
    distractorAnalysis: {
      0: {
        trapName: 'Nature–Nurture Shift',
        whyTempting: 'Classic developmental dichotomy.',
        refutation: 'Varela, Thompson & Rosch target *epistemic realism vs. constructivist idealism*, not genes vs. learning.',
      },
      2: {
        trapName: 'Anachronism',
        whyTempting: 'Other topics in this suite.',
        refutation: 'Both appeared long after 1991.',
      },
      3: {
        trapName: 'Neuroanatomical Drift',
        whyTempting: 'Sensorimotor jargon.',
        refutation: 'Motor and reflex dynamics do not define the Chicken/Egg epistemological poles.',
      },
    },
  },
  {
    id: 'c4e-q062',
    number: 62,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Operational Closure vs. Thermodynamic Openness',
    sourceAnchor: 'Maturana & Varela (1980); Evan Thompson, Mind in Life (2007)',
    stem: 'When Maturana, Varela, and Thompson describe an autopoietic cell as **operationally closed**, what mistake must learners avoid?',
    options: [
      'Thinking operational closure requires an external laptop keyboard.',
      'Confusing *operational/organizational closure* (circular interdependence of self-producing internal processes) with *thermodynamic isolation* (sealed off from matter and energy).',
      'Thinking operational closure denies the existence of lipid cell membranes.',
      'Assuming operational closure means cells can live forever without food.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Operational closure describes how every reaction in the metabolic network depends on and regenerates other reactions within the network; thermodynamically, the cell must stay radically *open* to matter and energy fluxes to resist entropy.',
    teachingTakeaway:
      'Organizationally closed, thermodynamically open—that duality defines living autonomy.',
    distractorAnalysis: {
      0: {
        trapName: 'Extended Hardware Confusion',
        whyTempting: 'Keyboard is an external tool.',
        refutation: 'Operational closure is a cellular/biological concept.',
      },
      2: {
        trapName: 'Definition Reversal',
        whyTempting: 'Closure sounds abstract.',
        refutation: 'The semi-permeable membrane is physically produced *by* the operationally closed network.',
      },
      3: {
        trapName: 'Immortality Fallacy',
        whyTempting: 'Self-production sounds perpetual.',
        refutation: 'Precariousness requires continuous nutrient intake—precisely why organisms need thermodynamic openness.',
      },
    },
  },
  {
    id: 'c4e-q063',
    number: 63,
    tier: 'Basic',
    subfield: 'embodied-enactive-cognition',
    topic: 'Honeybee UV Color Co-Evolution',
    sourceAnchor: 'Varela, Thompson & Rosch (1991), Ch. 8; Thompson (1995)',
    stem: 'Why do Varela, Thompson, and Rosch cite **honeybee ultraviolet color vision** alongside flowering plants?',
    options: [
      'To prove bees see the exact same RGB wavelength space as humans.',
      'To illustrate **structural coupling**: bee photoreceptors and ultraviolet floral nectar guides co-evolved mutually, enacting a shared bee–flower color domain rather than copying a single observer-independent "true color."',
      'To prove flowers possess conscious human beliefs.',
      'To show color vision requires linguistic labels.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Bees are tetrachromats sensitive into ultraviolet, while humans are trichromats blind to UV. Flower patterns and pollinator photoreceptors co-evolved through structural coupling, proving experienced color worlds are enacted relationally.',
    teachingTakeaway:
      'Color is relational across photoreceptors, surfaces, and evolutionary coupling—not a passive copy of bare physics.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Reversal',
        whyTempting: 'Assumes universal vision.',
        refutation: 'Bees are UV-sensitive and red-blind, completely differing from human trichromacy.',
      },
      2: {
        trapName: 'Anthropomorphic Leap',
        whyTempting: 'Co-evolution sounds intentional.',
        refutation: 'Natural selection and structural coupling require no conscious beliefs in petals.',
      },
      3: {
        trapName: 'Lingualism Error',
        whyTempting: 'Rosch studied human color naming earlier.',
        refutation: 'Honeybee UV discrimination operates purely through evolved sensory-foraging coupling without human language.',
      },
    },
  },
  {
    id: 'c4e-q064',
    number: 64,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Perturbation vs. Instruction in Structural Coupling',
    sourceAnchor: 'Maturana & Varela, The Tree of Knowledge (1987)',
    stem: 'In Maturana and Varela’s account of **structural coupling**, why is an environmental stimulus called a **perturbation** rather than an **instruction**?',
    options: [
      'Because organisms completely ignore all physical contact with external surfaces.',
      'Because the environment merely triggers state changes whose form and cognitive significance are determined by the organism’s own internal organization, rather than stamping pre-packaged external codes linearly inside.',
      'Because "perturbation" is Latin for symbolic binary encoding.',
      'Because organisms possess telepathic shields blocking photons.',
    ],
    correctIndex: 1,
    correctExplanation:
      'An identical light photon or chemical gradient perturbs a moth, a frog, and a human in completely different ways because each organism’s autonomous sensorimotor organization determines what that trigger *means* and how the system compensates.',
    teachingTakeaway:
      'Triggers don’t dictate internal organization; the living system’s autonomy determines how a perturbation registers.',
    distractorAnalysis: {
      0: {
        trapName: 'Solipsistic Isolation',
        whyTempting: 'Rejecting "instruction" sounds like ignoring the world.',
        refutation: 'Organisms are continuously coupled to physical perturbations—they just aren’t passive clay stamped from outside.',
      },
      2: {
        trapName: 'Etymology Fiction',
        whyTempting: 'Technical term.',
        refutation: 'Perturbation comes from dynamical systems theory, opposing symbolic code-instruction.',
      },
      3: {
        trapName: 'Absurd Distractor',
        whyTempting: 'None.',
        refutation: 'Photons physically stimulate photoreceptors; the claim concerns causal determination vs. instructional encoding.',
      },
    },
  },
  {
    id: 'c4e-q065',
    number: 65,
    tier: 'Basic',
    subfield: 'embodied-enactive-cognition',
    topic: 'E. coli Chemotaxis & Minimal Sense-Making',
    sourceAnchor: 'Varela (1991); Evan Thompson, Mind in Life (2007)',
    stem: 'How does an *E. coli* bacterium swimming up a sucrose gradient illustrate **minimal biological sense-making**?',
    options: [
      'It consults an internal propositional map stating "Sugar lies 4 micrometers north."',
      'Its metabolic autonomy and adaptive tumbling-vs.-running switch turn a value-neutral chemical concentration into biological *significance* (nutrient to approach vs. toxin to flee).',
      'It possesses human-like conscious emotional joy when tasting sucrose.',
      'It uses Rodney Brooks’ LISP subsumption compiler.',
    ],
    correctIndex: 1,
    correctExplanation:
      'To pure physics, sucrose is simply C12H22O11 molecules diffusing in water. Relative to an autopoietic bacterium’s metabolic survival, sucrose acquires valence as *food*—demonstrating the Continuity of Life and Mind without symbolic thought.',
    teachingTakeaway:
      'Value and biological meaning emerge wherever precarious metabolism meets adaptive sensorimotor modulation.',
    distractorAnalysis: {
      0: {
        trapName: 'Intellectualist Over-Attribution',
        whyTempting: 'Goal-directed swimming looks purposeful.',
        refutation: 'Enactivism specifically uses chemotaxis to show purpose/significance *without* internal propositional maps.',
      },
      2: {
        trapName: 'Qualia Inflation',
        whyTempting: 'Consciousness vs. minimal cognition.',
        refutation: 'Sense-making grounds basic biological *normativity/intentionality*, without claiming bacteria feel human-level emotional qualia.',
      },
      3: {
        trapName: 'Engineering Anachronism',
        whyTempting: 'Brooks built robots.',
        refutation: 'Bacteria evolved biological chemotaxis billions of years before silicon robotics.',
      },
    },
  },
  {
    id: 'c4e-q066',
    number: 66,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Life–Mind Continuity Thesis',
    sourceAnchor: 'Evan Thompson, Mind in Life (2007); Jonas (1966)',
    stem: 'What does Evan Thompson’s **Life–Mind Continuity Thesis** assert against classical computational functionalism?',
    options: [
      'Every non-living thermostat has full human self-consciousness.',
      'Mind and life share the same fundamental organizational root—precarious, self-organizing biological autonomy—so genuine cognitive normativity cannot be cleanly divorced from living metabolic self-concern.',
      'Only multicellular mammals with prefrontal cortices qualify as alive.',
      'Cognition is strictly identical to abstract Turing-machine tape transitions regardless of substrate.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on Hans Jonas and Varela, Thompson argues that the organizational principles explaining why living organisms have intrinsic goals, vulnerability, and meaning (*autopoiesis + adaptivity*) are continuous with—and foundational for—higher human cognition.',
    teachingTakeaway:
      'Classical functionalism divorces software mind from wet biology; Enactivism anchors intrinsic *mattering* directly in precarious life.',
    distractorAnalysis: {
      0: {
        trapName: 'Panpsychist Misread',
        whyTempting: 'Continuity sounds ubiquitous.',
        refutation: 'Thermostats are *allopoietic* artifacts lacking metabolic self-production and precariousness.',
      },
      2: {
        trapName: 'Cortico-Chauvinism',
        whyTempting: 'Humans focus on brains.',
        refutation: 'Life–Mind continuity extends minimal biological sense-making *downward* to single cells, not restricting life to mammals.',
      },
      3: {
        trapName: 'Putnam Functionalism Reversal',
        whyTempting: 'Turing functionalism is standard.',
        refutation: 'Substrate-neutral machine functionalism is the primary target *opposed* by Life–Mind continuity.',
      },
    },
  },
  {
    id: 'c4e-q067',
    number: 67,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Precariousness in Enactive Agency',
    sourceAnchor: 'Di Paolo (2005); Barandiaran, Di Paolo & Rohde (2009)',
    stem: 'In enactive definitions of agency (Barandiaran, Di Paolo & Rohde 2009), why is **precariousness** essential?',
    options: [
      'Because without the genuine physical risk of systemic dissolution absent self-maintenance, a system has nothing at stake and no non-arbitrary intrinsic norms.',
      'Because precariousness guarantees organisms always move clumsily and fall down.',
      'Because precariousness is a synonym for Bayesian Markov blankets.',
      'Because only dangerous predator environments allow visual edge detection.',
    ],
    correctIndex: 0,
    correctExplanation:
      'If a machine or crystal would persist forever unchanged even if its internal processes stopped, nothing can go *well* or *badly* for it from its own standpoint. Precariousness—processes needing continuous active work against thermodynamic decay—grounds intrinsic normativity.',
    teachingTakeaway:
      'Nothing at stake = no intrinsic norms. Precariousness turns physical dynamics into existential care.',
    distractorAnalysis: {
      1: {
        trapName: 'Colloquial Word Trap',
        whyTempting: '"Precarious" means shaky in daily English.',
        refutation: 'Technically it means metabolic organization would run down to equilibrium if left unmaintained.',
      },
      2: {
        trapName: 'Terminology Blur',
        whyTempting: 'FEP also discusses persistence.',
        refutation: 'Enactive precariousness is thermodynamic-metabolic vulnerability, distinct from Pearl/Friston graph partitions.',
      },
      3: {
        trapName: 'Ecological Narrowing',
        whyTempting: 'Predators are dangerous.',
        refutation: 'Precariousness applies intrinsically to basic cellular metabolism even without predators.',
      },
    },
  },
  {
    id: 'c4e-q068',
    number: 68,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Auvray et al.’s Perceptual Crossing Experiment',
    sourceAnchor: 'Auvray, Lenay & Stewart (2009); De Jaegher & Di Paolo (2007)',
    stem: 'In Auvray, Lenay, and Stewart’s (2009) **Perceptual Crossing** task, blindfolded participants move avatars along a 1D track and feel a tactile click whenever touching a static obstacle, another active participant, or a recorded "shadow" lure of that participant. What did the experiment reveal?',
    options: [
      'Participants could never tell the live partner apart from the recorded lure.',
      'Pairs successfully located each other not via isolated inner Theory-of-Mind inference about click patterns, but because mutual bidirectional searching naturally stabilized a rhythmic back-and-forth lock *only* when both live agents crossed.',
      'Participants used verbal shouting to reveal their coordinates.',
      'Only participants with formal training in game theory succeeded.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Individually, a single touch against a live partner vs. an exact recorded trajectory produced identical tactile sensations! Yet because *both* live participants reversed direction upon feeling a click, their coupled dynamics locked into sustained mutual oscillation—demonstrating emergent *participatory sense-making*.',
    teachingTakeaway:
      'Two active agents stabilize an interaction attractor that neither brain could detect by passively analyzing isolated clicks.',
    distractorAnalysis: {
      0: {
        trapName: 'Negative Finding Error',
        whyTempting: 'Individual clicks are indeed indistinguishable!',
        refutation: 'Though single clicks feel identical, *interaction stability* reliably discriminated live partners.',
      },
      2: {
        trapName: 'Protocol Violation',
        whyTempting: 'Verbal hints would help.',
        refutation: 'Participants were strictly silent and blindfolded, communicating solely via 1D tactile crossings.',
      },
      3: {
        trapName: 'Intellectualist Myth',
        whyTempting: 'Game theory studies coordination.',
        refutation: 'Naive participants achieved coordination spontaneously through embodied sensorimotor rhythm.',
      },
    },
  },
  {
    id: 'c4e-q069',
    number: 69,
    tier: 'Basic',
    subfield: 'embodied-enactive-cognition',
    topic: 'Gibson’s Ambient Optic Array vs. Retinal Image',
    sourceAnchor: 'J. J. Gibson (1979), Ch. 4–5',
    stem: 'Why did J. J. Gibson insist ecological vision science begin with the **ambient optic array** rather than the **retinal image**?',
    options: [
      'Because he thought retinas do not contain photoreceptor cells.',
      'Because a static retinal picture treats vision like a passive camera plate lacking temporal flow, whereas the ambient optic array captures structured reflected light surrounding every potential moving point of observation.',
      'Because the ambient optic array exists strictly inside dark caves.',
      'Because retinal images are always upside down and humans never compensate.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Focusing on flat retinal snapshots created artificial computational puzzles ("how to guess depth from 2D pixels?"). Analyzing the 360-degree structured light array sampled by a moving observer immediately reveals continuous geometric invariants.',
    teachingTakeaway:
      'Trade "2D photo on a frozen retina" for "structured light array swept by a moving observer."',
    distractorAnalysis: {
      0: {
        trapName: 'Physiological Denial',
        whyTempting: 'Anti-retinal-image rhetoric.',
        refutation: 'Gibson recognized retinal transduction while rejecting the metaphor of the retina as an inner pictorial display.',
      },
      2: {
        trapName: 'Physical Nonsense',
        whyTempting: 'Contrast.',
        refutation: 'Optic arrays require ambient illuminated surfaces reflecting light.',
      },
      3: {
        trapName: 'Inverted-Retina Distractor',
        whyTempting: 'Classic optics textbook trivia.',
        refutation: 'Inversion is irrelevant; the core flaw of retinal-snapshot theory is static impoverishment.',
      },
    },
  },
  {
    id: 'c4e-q070',
    number: 70,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'David Lee’s Optical Tau (`τ`) Invariant',
    sourceAnchor: 'David N. Lee (1976); Gibson (1979)',
    stem: 'How does optical variable **tau (`τ`)**—the inverse of the relative rate of retinal image expansion (`θ / (dθ/dt)`)—exemplify Gibsonian Direct Perception?',
    options: [
      'It requires computing absolute object mass and solving Newtonian velocity integrals in prefrontal cortex.',
      'It directly specifies exact **time-to-contact** purely from angular optical expansion without first estimating distance or speed separately—guiding diving gannets and braking drivers directly.',
      'It works only when the observer and target remain completely stationary.',
      'It proves auditory echolocation dominates human visual driving.',
    ],
    correctIndex: 1,
    correctExplanation:
      'As an object approaches directly, the ratio of angular size to rate of angular expansion (`τ`) equals exact time-to-collision (under constant velocity) regardless of whether the object is huge-and-far or small-and-close! Diving seabirds fold their wings at critical `τ` directly.',
    teachingTakeaway:
      '`τ` bypasses intermediate "distance + speed" estimation—showing geometric invariants directly guide motor timing.',
    distractorAnalysis: {
      0: {
        trapName: 'Classical Inference Trap',
        whyTempting: 'Distance / speed = time in physics.',
        refutation: 'The mathematical beauty of `τ` is that distance and velocity *cancel out* of the optical ratio!',
      },
      2: {
        trapName: 'Static Paradox',
        whyTempting: 'None.',
        refutation: 'When stationary (`dθ/dt = 0`), `τ` is undefined—optical expansion strictly requires relative motion.',
      },
      3: {
        trapName: 'Modality Confusion',
        whyTempting: 'Bats use acoustic `τ` too.',
        refutation: 'Lee’s original `τ` formulation concerns *visual* optical expansion (though later generalized to acoustics).',
      },
    },
  },
  {
    id: 'c4e-q071',
    number: 71,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Horizon-Ratio Scaling Invariant',
    sourceAnchor: 'J. J. Gibson (1979); Sedgwick (1980)',
    stem: 'Standing on flat terrain, how does the **horizon-ratio invariant** let an observer perceive an object’s height relative to their own eye height directly without a measuring tape?',
    options: [
      'By estimating absolute atmospheric air pressure at the horizon.',
      'Because the optical horizon always intersects any vertical object standing on the ground plane at the observer’s exact eye height regardless of how far away the object sits.',
      'By counting individual grass blades between feet and target.',
      'By shutting one eye to eliminate binocular disparity.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Geometry guarantees that on a flat ground plane, the eye-level horizon slices every pole, doorway, or person at the observer’s own eye height: if the horizon hits halfway up a doorway, the doorway is exactly twice eye height—a direct body-scaled ecological invariant!',
    teachingTakeaway:
      'Where the horizon crosses an object gives immediate body-scaled size without computing distance first.',
    distractorAnalysis: {
      0: {
        trapName: 'Meteorological Distractor',
        whyTempting: 'Horizon looks distant.',
        refutation: 'Horizon-ratio scaling is pure projective optical geometry, not barometric pressure.',
      },
      2: {
        trapName: 'Texture-Gradient Confusion',
        whyTempting: 'Gibson also studied ground texture gradients!',
        refutation: 'Texture gradients cue slant and relative depth, whereas the *horizon intersection* directly gives eye-height ratio.',
      },
      3: {
        trapName: 'Monocular Distortion',
        whyTempting: 'Binocular disparity fades at long range.',
        refutation: 'Horizon-ratio invariants operate across both monocular and binocular viewing.',
      },
    },
  },
  {
    id: 'c4e-q072',
    number: 72,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Anthony Chemero’s Affordances 2.0 (Dynamical Relations)',
    sourceAnchor: 'Anthony Chemero, Radical Embodied Cognitive Science (MIT Press, 2009)',
    stem: 'How does Anthony Chemero’s *Radical Embodied Cognitive Science* (2009) refine the metaphysics of Gibsonian **affordances**?',
    options: [
      'He redefines affordances as purely internal syntactic Fodorian concepts.',
      'He treats affordances not as hidden physical *dispositions* of inert objects alone, but as **relations** between *abilities of animals* and *features of environmental situations* that evolve dynamically over time.',
      'He restricts affordances exclusively to human-manufactured smartphones.',
      'He claims affordances cannot be studied experimentally with dynamical equations.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Chemero resolved debates among Turvey/Reed neo-Gibsonians (who treated affordances as object dispositions actualized by effectivities) by modeling affordances as *dynamic relations* coupling animal abilities and environmental features—avoiding awkward "failed disposition" puzzles.',
    teachingTakeaway:
      'Chemero’s Affordances 2.0 = relations between animal abilities and environmental features inside dynamical systems.',
    distractorAnalysis: {
      0: {
        trapName: 'Cognitivist Flip',
        whyTempting: 'Chemero critiques Fodor.',
        refutation: 'Radical Embodied Cognitive Science is explicitly *anti-representationalist*.',
      },
      2: {
        trapName: 'Artifact Narrowing',
        whyTempting: 'Modern tech uses "affordance" in UX design (Don Norman).',
        refutation: 'Chemero analyzes natural animal-environment ecology across all species.',
      },
      3: {
        trapName: 'Methodological Reversal',
        whyTempting: 'Philosophy feels non-mathematical.',
        refutation: 'Chemero explicitly marries Gibsonian ecology with *dynamical systems modeling* (differential equations)!',
      },
    },
  },
  {
    id: 'c4e-q073',
    number: 73,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Norman vs. Gibson on "Affordances"',
    sourceAnchor: 'J. J. Gibson (1979) vs. Donald Norman, The Design of Everyday Things (1988/2013)',
    stem: 'What key distinction must scholars preserve between **J. J. Gibson’s** original ecological concept of *affordance* and **Don Norman’s** popular UX-design usage (*signifiers*)?',
    options: [
      'Gibson’s affordances exist only on digital touchscreens; Norman’s apply only to forests.',
      'For Gibson, an affordance exists relationally whether or not an agent notices it (a hidden glass door affords *breaking*, not walking through); Norman popularized *perceived affordances* and later corrected himself to call visible clues **signifiers**.',
      'Norman denied human hands interact with physical doorknobs.',
      'There is zero distinction; Norman coined the word "affordance" in 1979.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gibson coined *affordance* in 1979 for real relational action possibilities independent of momentary notice. When UX designers started saying "add an affordance" to mean adding a button icon, Norman himself later clarified those visible cues are **signifiers**, not affordances!',
    teachingTakeaway:
      'Gibson = real relational action possibilities; Norman’s visible "push here" clues = *signifiers* indicating affordances.',
    distractorAnalysis: {
      0: {
        trapName: 'Swapped Domains',
        whyTempting: 'Both authors use "affordance."',
        refutation: 'Gibson studied animal ecology; Norman popularized the term in industrial/UX design.',
      },
      2: {
        trapName: 'Absurd Denial',
        whyTempting: 'Norman’s famous "Norman doors" push/pull examples.',
        refutation: 'Norman’s entire career focused on intuitive human–object interaction.',
      },
      3: {
        trapName: 'Attribution Error',
        whyTempting: 'Norman made the word famous in design.',
        refutation: 'J. J. Gibson invented the neologism "affordance" in 1966/1979.',
      },
    },
  },
  {
    id: 'c4e-q074',
    number: 74,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'O’Regan & Noë: Why Vision Differs from Audition',
    sourceAnchor: 'O’Regan & Noë (BBS, 2001)',
    stem: 'In Sensorimotor Contingency Theory, what makes **seeing** feel qualitatively different from **hearing**, even if both receive signals from the same physical cortical tissue (e.g., via sensory substitution or rewiring)?',
    options: [
      'Different chemical isotopes of potassium inside visual vs. auditory cortex.',
      'Distinct **laws of sensorimotor contingency**: blinking, eye saccades, and head rotations transform visual inputs dramatically (and preserve occlusion/foveal gradients), whereas auditory inputs obey head-shadowing and binaural timing laws untouched by blinking.',
      'Visual qualia come from immaterial ectoplasm while sound is physical.',
      'Auditory cortex uses digital binary signals while visual cortex uses analog.',
    ],
    correctIndex: 1,
    correctExplanation:
      'O’Regan & Noë explain modality differences (*why vision feels visual and touch feels tactile*) without intrinsic ineffable qualia: each modality has a unique signature profile of how bodily motion alters sensory inflow (blinking blanks vision, not hearing!).',
    teachingTakeaway:
      'Sensory modalities differ by *what actions lawfully transform their inputs*, not by magic cortical tissue flavor.',
    distractorAnalysis: {
      0: {
        trapName: 'Substrate Mysticism',
        whyTempting: 'Sur’s ferret rewiring experiments show auditory cortex can support vision!',
        refutation: 'Rewiring studies *confirm* O’Regan & Noë’s claim: cortical tissue isn’t inherently "visual"—sensorimotor contingency structure is!',
      },
      2: {
        trapName: 'Dualism Misattribution',
        whyTempting: 'Qualia puzzle.',
        refutation: 'O’Regan & Noë are staunchly anti-dualist naturalists.',
      },
      3: {
        trapName: 'False Neuro-Dichotomy',
        whyTempting: 'Computer metaphor.',
        refutation: 'Both sensory cortices use action-potential spiking and graded synaptic currents.',
      },
    },
  },
  {
    id: 'c4e-q075',
    number: 75,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'O’Regan’s "Grabbiness" and "Corporality"',
    sourceAnchor: 'J. Kevin O’Regan, Why Red Doesn’t Sound Like a Bell (Oxford UP, 2011)',
    stem: 'In O’Regan’s *Why Red Doesn’t Sound Like a Bell* (2011), why do sensory experiences feel vividly *present and real* unlike faint mental daydreams or mere cognitive beliefs?',
    options: [
      'Because sensory receptors inject extra sodium ions directly into consciousness.',
      'Because live perceptual interactions exhibit high **corporality** (bodily movements immediately and strongly alter sensory input) and **alerting capacity / grabbiness** (sudden transients hijack attention involuntarily).',
      'Because daydreams occur strictly in the brainstem while vision occurs in the spinal cord.',
      'Because beliefs lack any neural correlates whatsoever.',
    ],
    correctIndex: 1,
    correctExplanation:
      'O’Regan accounts for the *phenomenal force* ("realness") of sensation compared to imagination via four sensorimotor traits, led by *corporality* (moving your head instantly changes visual flow, whereas moving your head leaves a remembered Paris cafe unchanged!) and *grabbiness* (flashes hijack attention).',
    teachingTakeaway:
      'Seeing feels vividly real because *your body immediately alters it* (corporality) and *it can ambush your attention* (grabbiness).',
    distractorAnalysis: {
      0: {
        trapName: 'Ion Reduction Caricature',
        whyTempting: 'Neurons use sodium.',
        refutation: 'Mental imagery also runs on sodium action potentials yet lacks sensory corporality.',
      },
      2: {
        trapName: 'Anatomical Inversion',
        whyTempting: 'Brain areas.',
        refutation: 'Visual cortex lies in occipital lobe, not spinal cord.',
      },
      3: {
        trapName: 'Eliminative Straw-Man',
        whyTempting: 'Belief vs. perception.',
        refutation: 'Both beliefs and perceptions have neural correlates; they differ in interactive *corporality and grabbiness*.',
      },
    },
  },
  {
    id: 'c4e-q076',
    number: 76,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Perceptual Presence of Occluded Backs of Objects',
    sourceAnchor: 'Alva Noë, Action in Perception (2004), Ch. 2',
    stem: 'When you look at a whole tomato on a table, how does Alva Noë explain why you experience the tomato as a **solid 3D whole** (feeling the presence of its unseen back side) even though light hits your eyes only from the front?',
    options: [
      'Your brain projects a transparent X-ray beam through the tomato.',
      'Through **sensorimotor understanding**: you implicitly grasp that a slight sideways head movement or hand turn would bring the hidden back side smoothly into view (*presence in absence* via practical mastery).',
      'Because photons curve 180 degrees around tomatoes automatically.',
      'Because you actually *never* experience tomatoes as 3D objects—only flat red circles.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Noë calls this the "problem of perceptual presence": you don’t mentally hallucinate the back of the tomato; rather, its back is perceptually present *as accessible via small movement*—an implicit exercise of sensorimotor mastery.',
    teachingTakeaway:
      'The unseen back of a tomato is perceptually present not as a painted mental hallucination, but as *immediate sensorimotor accessibility*.',
    distractorAnalysis: {
      0: {
        trapName: 'Sci-Fi Optics',
        whyTempting: 'Jokes about seeing through things.',
        refutation: 'Obviously false physically.',
      },
      2: {
        trapName: 'Gravitational Lensing Error',
        whyTempting: 'Light bends near black holes.',
        refutation: 'Tomatoes do not bend visible light 180 degrees.',
      },
      3: {
        trapName: 'Sense-Datum Regression',
        whyTempting: 'Old sense-datum theory claimed we literally see only flat 2D red patches.',
        refutation: 'Phenomenology and Noë explicitly reject the 2D patch myth—you experience a 3D tomato.',
      },
    },
  },
  {
    id: 'c4e-q077',
    number: 77,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Tool Incorporation into Body Schema',
    sourceAnchor: 'Merleau-Ponty (1945); Maravita & Iriki (2004); Gallagher (2005)',
    stem: 'What happens neuro-phenomenologically when a blind walker uses a white cane skillfully—or a macaque monkey trains to retrieve food with a rake (Maravita & Iriki 2004)?',
    options: [
      'Visual and tactile sensations collapse into painful phantom-limb illusions.',
      'The tool is dynamically incorporated into the pre-reflective **Body Schema**, expanding peripersonal bimodal visuotactile receptive fields out to the *tip of the cane or rake* so contact is felt at the tool tip rather than the palm.',
      'The user consciously solves trigonometric lever equations before every step.',
      'The cane permanently alters DNA inside palmar skin cells.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Both Merleau-Ponty’s phenomenology and Iriki’s neurophysiology demonstrate rapid **Body Schema plasticity**: tools extend functional peripersonal space and tactile localization directly to the tool tip automatically without conscious calculation.',
    teachingTakeaway:
      'Body Schema isn’t skin-fixed: skillful tool use stretches motor peripersonal space right out to the cane tip.',
    distractorAnalysis: {
      0: {
        trapName: 'Pathological Misread',
        whyTempting: 'Phantom limbs involve body schema.',
        refutation: 'Skillful cane use is adaptive sensory transparency, not painful pathology.',
      },
      2: {
        trapName: 'Body Image Intellectualism',
        whyTempting: 'Assumes explicit conscious geometry.',
        refutation: 'Skilled tool incorporation operates seamlessly at the subpersonal *Body Schema* level.',
      },
      3: {
        trapName: 'Genetic Absurdity',
        whyTempting: 'Plasticity vs. genetics.',
        refutation: 'Receptive-field expansion reflects rapid synaptic plasticity in parietal cortex, not DNA mutation.',
      },
    },
  },
  {
    id: 'c4e-q078',
    number: 78,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Unilateral Personal Neglect vs. Body Schema',
    sourceAnchor: 'Shaun Gallagher, How the Body Shapes the Mind (2005)',
    stem: 'How does **unilateral personal neglect** (e.g., failing to comb the left side of one’s hair or dress the left arm after right-parietal stroke) complete the clinical double dissociation against Ian Waterman?',
    options: [
      'It shows patients lose all unconscious motor walking ability while retaining perfect conscious body perception.',
      'Personal neglect (and related syndromes like somatoparaphrenia) selectively impairs conscious **Body Image** awareness of one half of the body while leaving subpersonal **Body Schema** locomotion and automatic grasping largely intact—the mirror opposite of Waterman.',
      'It proves Body Image and Body Schema are identical neural structures.',
      'It occurs exclusively in congenital blindness.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ian Waterman: Body Schema *lost*, Body Image *intact*. Personal neglect / numbsense / anorexia cases: Body Image *severely distorted*, automatic Body Schema *preserved* in pre-reflective movement. Together they establish a genuine double dissociation.',
    teachingTakeaway:
      'Waterman (no Schema, intact Image) × Neglect/Anorexia (distorted Image, intact Schema) = clean double dissociation.',
    distractorAnalysis: {
      0: {
        trapName: 'Waterman Swap',
        whyTempting: 'Describes Waterman’s profile!',
        refutation: 'Personal neglect disrupts *conscious Body Image*, whereas Waterman lost his *unconscious Body Schema*.',
      },
      2: {
        trapName: 'Opposite Conclusion',
        whyTempting: 'Both involve parietal lesions.',
        refutation: 'Double dissociations prove *functional and anatomical separability*, not identity.',
      },
      3: {
        trapName: 'Etiology Fabrication',
        whyTempting: 'Mentions visual neglect.',
        refutation: 'Neglect typically follows right-hemisphere parietal stroke, unrelated to congenital blindness.',
      },
    },
  },
  {
    id: 'c4e-q079',
    number: 79,
    tier: 'Basic',
    subfield: 'embodied-enactive-cognition',
    topic: 'Brooks’ Subsumption vs. GOFAI "Shakey"',
    sourceAnchor: 'Rodney Brooks (1990, 1991)',
    stem: 'Why did Rodney Brooks design his MIT robots (*Allen*, *Herbert*, *Genghis*) without a central world-model database like SRI’s earlier *Shakey the Robot*?',
    options: [
      'Because 1990s MIT lacked electricity to power computer RAM.',
      'Because building, updating, and verifying a complete symbolic world model before every step created catastrophic sensory-processing bottlenecks in dynamic clutter, whereas parallel subsumption layers react instantaneously to live sensors.',
      'Because Shakey had already solved all general artificial intelligence in 1969.',
      'Because Brooks opposed using any physical sensors on robots.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Shakey spent hours parsing camera pixels into predicate-calculus symbols and planning moves in pristine rooms—freezing whenever furniture shifted. Brooks proved insect-grade behavioral layers wired straight from sensors to actuators navigate messy offices robustly in real time.',
    teachingTakeaway:
      'Symbolic world models choke on real-time messy rooms; subsumption layers stay fast by letting the room serve as its own model.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Nonsense',
        whyTempting: 'Old computers were weaker.',
        refutation: 'MIT AI Lab had state-of-the-art workstations; Brooks’ point was *architectural*, not power outage.',
      },
      2: {
        trapName: 'Absurd Revisionism',
        whyTempting: 'Shakey was famous.',
        refutation: 'Shakey’s extreme slowness in dynamic clutter motivated Brooks’ entire rebellion.',
      },
      3: {
        trapName: 'Opposite Claim',
        whyTempting: 'Subsumption minimizes *representation*.',
        refutation: 'Subsumption uses *more* continuous live sensor coupling, eliminating *central symbolic models*—not sensors!',
      },
    },
  },
  {
    id: 'c4e-q080',
    number: 80,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Herb Simon’s Ant on the Beach Analogy',
    sourceAnchor: 'Herbert Simon, The Sciences of the Artificial (1969); Brooks (1991); Clark (1997)',
    stem: 'Why do embodied cognitive scientists (Brooks, Clark) invoke **Herbert Simon’s parable of an ant walking across a wind-rippled beach**?',
    options: [
      'To prove ants possess deep algebraic topology calculators inside their antennae.',
      'To show that an organism’s intricate, seemingly complex behavioral trajectory can emerge from **simple internal sensorimotor rules coupled to a richly structured physical environment**, rather than deep internal complexity alone.',
      'To prove beaches do not exist independently of ants.',
      'To advocate eliminating behavioral experiments from ecology.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Simon wrote: "Viewed as a geometric figure, the ant’s path is irregular, complex, hard to describe. But its complexity may reflect the complexity of the beach rather than the complexity of the ant." Embodied cognition turns this into a core principle: don’t load environmental structure mistakenly inside the head!',
    teachingTakeaway:
      'Apparent behavioral complexity often lives in the *organism × environment* interaction, saving internal brain hardware.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Moral Reading',
        whyTempting: 'Complex paths look smart.',
        refutation: 'The parable explicitly warns *against* over-attributing internal computational complexity.',
      },
      2: {
        trapName: 'Solipsism Error',
        whyTempting: 'Misreads co-determination.',
        refutation: 'The wind-rippled sand dunes are very real physical constraints shaping the ant’s walk.',
      },
      3: {
        trapName: 'Anti-Empirical Leap',
        whyTempting: 'None.',
        refutation: 'Simon and Brooks champion careful empirical observation of situated behavior.',
      },
    },
  },
  {
    id: 'c4e-q081',
    number: 81,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Action-to-Thought Transfer via Forced Gesture',
    sourceAnchor: 'Goldin-Meadow et al., "Gesturing Gives Children New Ideas About Math" (Psychological Science, 2009)',
    stem: 'What did Goldin-Meadow, Cook, and Mitchell (2009) discover when they taught children *strictly how to perform a physical grouping hand gesture* (without verbally explaining the grouping rule) during math instruction?',
    options: [
      'The hand gesture distracted children and worsened post-test math scores.',
      'Children who practiced the grouping gesture spontaneously inferred and articulated the novel mathematical grouping principle on post-tests—proving bodily movement actively *creates* new conceptual knowledge.',
      'Children memorized only finger muscle movements and failed all novel problems.',
      'Only children who sat on their hands transferred the concept.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In this landmark causal intervention, instructing children to make a V-hand grouping gesture under `3 + 4` while pointing to the right side of `3 + 4 + 5 = __ + 5` helped them *discover* and verbally transfer the equivalence-grouping principle—proving gesture isn’t just an effect of thought, it *drives* conceptual change!',
    teachingTakeaway:
      'Teaching the hands first can teach the verbal mind: causal evidence that bodily action generates abstract concepts.',
    distractorAnalysis: {
      0: {
        trapName: 'Motor-Load Distractor',
        whyTempting: 'Assumes extra hand tasks divide attention.',
        refutation: 'Practicing the relevant gesture *boosted* learning significantly over speech-only controls.',
      },
      2: {
        trapName: 'Rote-Habit Myth',
        whyTempting: 'Motor training can be rote.',
        refutation: 'Children generalized the rule verbally to novel transfer problems.',
      },
      3: {
        trapName: 'Inverted Outcome',
        whyTempting: 'Control comparison.',
        refutation: 'Restraining hands consistently undermines conceptual offloading and explanation quality.',
      },
    },
  },
  {
    id: 'c4e-q082',
    number: 82,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Embodied Semantics & Action-Sentence Compatibility (ACE)',
    sourceAnchor: 'Glenberg & Kaschak (2002); Pulvermüller (2005); Mahon & Caramazza (2008)',
    stem: 'Why do critics like Mahon and Caramazza (2008) warn against jumping straight from fMRI motor-cortex activation during action-verb reading ("kick," "lick") to **strong Embodied Concept Empiricism**?',
    options: [
      'Because fMRI machines cannot detect blood oxygenation in motor cortex.',
      'Because secondary motor activation might reflect **downstream associative spreading** *after* an amodal abstract concept is already accessed, rather than proving motor cortex *constitutes* lexical meaning.',
      'Because "kick" and "lick" activate identical retinal rods.',
      'Because humans have zero motor cortex in the frontal lobe.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Somatotopic motor activation when reading "kick" vs. "lick" (Pulvermüller) and Action-Sentence Compatibility (Glenberg & Kaschak) show tight motor coupling—yet Mahon & Caramazza point out **associative spreading** from amodal hubs predicts the exact same fMRI correlation unless lesion/TMS timing proves motor cortex is *causally necessary* for comprehension!',
    teachingTakeaway:
      'Motor lighting-up during word reading could be *constitutive grounding* OR *post-lexical spillover*—watch for timing and lesion causality!',
    distractorAnalysis: {
      0: {
        trapName: 'Technical Falsehood',
        whyTempting: 'fMRI has low temporal resolution.',
        refutation: 'fMRI clearly detects BOLD signal in motor cortex; the dispute is *causal vs. epiphenomenal spillover*, not BOLD detectability.',
      },
      2: {
        trapName: 'Sensory Nonsense',
        whyTempting: 'None.',
        refutation: 'Printed words differ visually and map semantically to distinct effectors.',
      },
      3: {
        trapName: 'Anatomical Absurdity',
        whyTempting: 'None.',
        refutation: 'Primary motor cortex (M1) famously sits in the precentral gyrus of the frontal lobe.',
      },
    },
  },
  {
    id: 'c4e-q083',
    number: 83,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Goldman’s "Moderate Embodied Cognition" (B-Formats)',
    sourceAnchor: 'Alvin Goldman, "A Moderate Approach to Embodied Cognitive Science" (2012)',
    stem: 'How does Alvin Goldman’s **Moderate Embodied Cognition** differ sharply from Varela–Thompson–Rosch and Hutto–Myin’s Enactivism?',
    options: [
      'Goldman completely denies that bodily states influence cognition.',
      'Goldman keeps cognition *strictly inside the brain* via **body-formatted (B-format) internal neural representations** (interoceptive, proprioceptive, motor), rejecting anti-representationalism and skull-breaking Extended Mind.',
      'Goldman defends Radical Enactivism without any representations.',
      'Goldman reduces all cognition to Otto’s paper notebook.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Goldman shows you can embrace *neural embodiment* (reusing bodily/motor/visceral brain formats for social empathy and concepts) while remaining completely **internalist and representationalist**—proving "Embodied" alone does not entail "Enactive" or "Extended"!',
    teachingTakeaway:
      'Goldman’s B-formats = *internalist* embodied cognition inside the skull, cleanly separated from Enactivism and HEC.',
    distractorAnalysis: {
      0: {
        trapName: 'Extreme Denial',
        whyTempting: 'He critiques radical 4E.',
        refutation: 'Goldman strongly champions embodied B-format neural reuse across mirror-neuron empathy and mental imagery.',
      },
      2: {
        trapName: 'Camp Inversion',
        whyTempting: 'Both wear the "Embodied" label.',
        refutation: 'Goldman explicitly defends *internal neural representations*, the exact target REC eliminates.',
      },
      3: {
        trapName: 'Extended Drift',
        whyTempting: 'Another 4E term.',
        refutation: 'Goldman’s *Moderate* approach explicitly refuses external extension outside the brain.',
      },
    },
  },
  {
    id: 'c4e-q084',
    number: 84,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Shaun Gallagher’s "Body-Snatching" Critique of Goldman',
    sourceAnchor: 'Shaun Gallagher (2015), "How Embodied Cognition Is Being Disembodied"',
    stem: 'Why did Shaun Gallagher accuse Alvin Goldman’s B-format approach of **"body-snatching"** and "disembodying embodied cognition"?',
    options: [
      'Because Goldman stole cadavers from anatomy labs.',
      'Because reducing embodiment strictly to *neural B-format representations inside the cranium* sidelines real extraneural anatomy, biomechanics, hormonal loops, and active environmental coupling.',
      'Because Goldman denied that brains contain any neurons.',
      'Because Goldman argued feet and hands are immaterial ghosts.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gallagher argues that if "embodied cognition" just means "neural maps *about* the body inside the skull" (*weak/brainbound* embodiment), the physical living body itself gets sidelined ("body-snatched")—turning 4E back into classic neurocentric internalism.',
    teachingTakeaway:
      'Neural maps *of* the body ≠ genuine *extra-neural* bodily participation in cognition.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Pun Trap',
        whyTempting: '"Body-snatching" is vivid.',
        refutation: 'It is Gallagher’s philosophical metaphor for replacing the actual moving body with cranial neural proxies.',
      },
      2: {
        trapName: 'Nonsensical Reversal',
        whyTempting: 'None.',
        refutation: 'Goldman prioritizes neural representations exclusively.',
      },
      3: {
        trapName: 'Dualist Fiction',
        whyTempting: 'Descartes.',
        refutation: 'Goldman is a physicalist neurophilosopher.',
      },
    },
  },
  {
    id: 'c4e-q085',
    number: 85,
    tier: 'Expert',
    subfield: 'embodied-enactive-cognition',
    topic: 'Hutto & Myin’s "Ur-Intentionality" vs. Contentful Intentionality',
    sourceAnchor: 'Hutto & Myin, Radicalizing Enactivism (2013) & Evolving Enactivism (2017)',
    stem: 'In Radical Enactivism (REC), what is **ur-intentionality** (*target-directedness*) and how does it differ from full semantic **content**?',
    options: [
      'Ur-intentionality means ancient Sumerian written grammar.',
      'Ur-intentionality is basic biological *directedness toward worldly targets* (like a frog’s optic-motor locking onto a moving fly) forged by natural selection and learning **without** truth-evaluable propositional correctness conditions.',
      'Ur-intentionality belongs exclusively to GPT-style language models.',
      'Ur-intentionality means believing false mathematical theorems.',
    ],
    correctIndex: 1,
    correctExplanation:
      'REC avoids eliminating animal purposiveness altogether by positing *ur-intentionality*: world-involving, selective biological responsiveness to environmental targets that exhibits directionality without encoding truth-or-falsity semantic propositions.',
    teachingTakeaway:
      'Ur-intentionality = biological targeting without truth-values; full semantic content arrives later via socio-linguistic practices.',
    distractorAnalysis: {
      0: {
        trapName: 'Etymological Pun',
        whyTempting: '"Ur" was an ancient city in Sumer!',
        refutation: 'The German prefix *ur-* here means "primordial/proto-" (proto-intentionality), not Sumerian cuneiform.',
      },
      2: {
        trapName: 'AI Swap',
        whyTempting: 'LLMs process text.',
        refutation: 'Hutto & Myin reserve ur-intentionality for living evolved/embodied organisms.',
      },
      3: {
        trapName: 'Truth-Value Smuggling',
        whyTempting: 'Misrepresentation.',
        refutation: 'True/false propositions belong strictly to *contentful* socio-linguistic cognition, never basic ur-intentionality.',
      },
    },
  },
  {
    id: 'c4e-q086',
    number: 86,
    tier: 'Expert',
    subfield: 'embodied-enactive-cognition',
    topic: 'REC on Offline Imagination & Hippocampal Replay',
    sourceAnchor: 'Hutto & Myin, Evolving Enactivism (2017); Nick Shea (2018)',
    stem: 'How does Hutto and Myin’s *Evolving Enactivism* (2017) attempt to account for offline imagining and memory replay without conceding basic mental representations?',
    options: [
      'By claiming non-linguistic animals never dream or recall spatial paths.',
      'By treating basic imagining as *offline re-enactment of decoupled sensorimotor routines* stabilized via structural correspondence—yet denying these dynamic neural trajectories carry truth-conditional semantic content until scaffolded by public narrative norms.',
      'By adopting Jerry Fodor’s Language of Thought for rats and pigeons.',
      'By invoking Rupert’s HEMC internal memory laws.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Evolving Enactivism*, Hutto & Myin respond to the *representation-hungry* offline challenge by distinguishing *non-contentful re-enactment/structural correspondence* from semantic *truth-conditions*—though critics (Shea, Clark) still press whether spatial replay accuracy implicitly presupposes content.',
    teachingTakeaway:
      'REC handles basic offline replay as *re-enacted sensorimotor habits*, keeping semantic truth-conditions tied strictly to language.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Denial',
        whyTempting: 'Easy escape.',
        refutation: 'Hutto & Myin engage directly with hippocampal place-cell replay and animal episodic memory studies.',
      },
      2: {
        trapName: 'Total Capitulation',
        whyTempting: 'Fodor explains offline thought.',
        refutation: 'Fodor’s LOT is REC’s arch-enemy.',
      },
      3: {
        trapName: 'Subfield Blend Error',
        whyTempting: 'Rupert discusses memory laws.',
        refutation: 'Rupert defends internal cognitive *representations*, whereas REC rejects basic representations.',
      },
    },
  },
  {
    id: 'c4e-q087',
    number: 87,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'The Outfielder Problem & Optical Acceleration Cancellation',
    sourceAnchor: 'McBeath, Shaffer & Kaiser (1995); Andy Clark (1997, 2016)',
    stem: 'In ecological and embodied analyses of a baseball outfielder catching a fly ball (**Optical Acceleration Cancellation**), how does the fielder reach the right spot without calculating parabolic physics?',
    options: [
      'By pausing motion for two seconds to integrate differential gravity equations.',
      'By running forward or backward continuously so as to keep the ball’s projected visual angle rising at a constant rate (zero vertical optical acceleration, keeping `d²(tan α)/dt² = 0`).',
      'By relying strictly on crowd cheering decibels.',
      'By wearing an external gyroscope backpack.',
    ],
    correctIndex: 1,
    correctExplanation:
      'If the ball appears to accelerate *upward* visually, it will sail over your head (run back); if it decelerates downward, it will drop short (run forward). Simply adjusting running speed to zero out optical acceleration guarantees arriving at the landing spot precisely when the ball hits glove height!',
    teachingTakeaway:
      'Continuous dynamic feedback loops (cancel optical acceleration) replace exhaustive internal ballistic physics calculations.',
    distractorAnalysis: {
      0: {
        trapName: 'GOFAI Trajectory Solver',
        whyTempting: 'Physics textbooks compute parabolas.',
        refutation: 'Air drag, spin, and wind make ballistic pre-calculation brittle, whereas online optical cancellation auto-corrects continuously.',
      },
      2: {
        trapName: 'Auditory Distractor',
        whyTempting: 'Crowds react.',
        refutation: 'Outfielders catch silently in empty practice fields via optic tracking.',
      },
      3: {
        trapName: 'Hardware Invention',
        whyTempting: 'External props appear in Subfield 2.',
        refutation: 'OAC relies purely on natural vision and running locomotion.',
      },
    },
  },
  {
    id: 'c4e-q088',
    number: 88,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Enactive Approach to Phenomenology & Neurophenomenology',
    sourceAnchor: 'Francisco J. Varela, "Neurophenomenology: A Methodological Remedy for the Hard Problem" (JCS, 1996)',
    stem: 'What methodological innovation did Francisco Varela propose in **Neurophenomenology** (1996) to bridge first-person lived experience and third-person neurodynamics?',
    options: [
      'Banning all subjective first-person reports from neuroscience labs.',
      'Using **disciplined first-person phenomenological training** (e.g., Husserlian/mindfulness epoché) to generate refined experiential categories that mutually constrain and guide high-temporal-resolution neural dynamics (like EEG phase synchrony).',
      'Replacing EEG recordings with Cartesian pineal-gland dissection.',
      'Treating verbal questionnaires from untrained subjects as infallible truth.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Varela proposed *reciprocal constraints*: trained subjects detect subtle shifts in attentional readiness or perceptual onset, guiding scientists to uncover corresponding neural phase-synchrony patterns (e.g., Lutz et al. 2002 gamma synchrony) rather than dismissing introspection or reducing qualia away.',
    teachingTakeaway:
      'Neurophenomenology = disciplined first-person phenomenology + dynamical neuroscience in mutual constraint.',
    distractorAnalysis: {
      0: {
        trapName: 'Behaviorist Erasure',
        whyTempting: 'Old psychology banned introspection.',
        refutation: 'Varela explicitly fought to *rehabilitate* disciplined first-person phenomenology.',
      },
      2: {
        trapName: 'Cartesian Joke',
        whyTempting: 'Mind-body bridge.',
        refutation: 'Varela was a pioneer of dynamical neurobiology.',
      },
      3: {
        trapName: 'Naive Introspection Trap',
        whyTempting: 'Uses first-person data.',
        refutation: 'Varela stressed *disciplined, practiced* phenomenological training (like Lutz et al. 2002), warning against sloppy naive folk-introspection.',
      },
    },
  },
  {
    id: 'c4e-q089',
    number: 89,
    tier: 'Basic',
    subfield: 'embodied-enactive-cognition',
    topic: 'Body-Scaled Gripping & Affordance Action',
    sourceAnchor: 'J. J. Gibson (1979); Cesari & Newell (1999)',
    stem: 'When adults and children reach to pick up cubes of progressively larger widths, what determines the exact critical width where they switch cleanly from a **one-handed grasp** to a **two-handed grasp**?',
    options: [
      'An identical absolute cube width of 10 cm for both toddlers and NBA players.',
      'A consistent **dimensionless ratio** between cube size and individual hand span/finger length—confirming graspability is a body-scaled affordance.',
      'The alphabetical letter printed on top of the cube.',
      'Whether the participant recently read Gibson’s 1979 book.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just like Warren’s `R/L = 0.88` stair-climbing law, Cesari & Newell showed toddlers, adults, and small- vs. large-handed individuals switch from one-hand to two-hand grasping at a constant *hand-scaled ratio*, not a fixed centimeter measurement.',
    teachingTakeaway:
      'Across stairs, doorways (shoulder-width scaling), and grasping (hand-span scaling), intrinsic body ratios govern affordance switches.',
    distractorAnalysis: {
      0: {
        trapName: 'Absolute Metric Trap',
        whyTempting: 'Physical rulers use centimeters.',
        refutation: 'Toddlers switch to two hands on cubes that adults effortlessly pinch with one hand.',
      },
      2: {
        trapName: 'Semantic Irrelevance',
        whyTempting: 'Stroop-like interference.',
        refutation: 'Physical grasp affordance scales to hand biomechanics, not printed letters.',
      },
      3: {
        trapName: 'Academic Joke',
        whyTempting: 'None.',
        refutation: 'Toddlers perceive grasp affordances pre-verbally without reading Gibson.',
      },
    },
  },
  {
    id: 'c4e-q090',
    number: 90,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Rowlands’ Criteria for the "New Science of the Mind"',
    sourceAnchor: 'Mark Rowlands, The New Science of the Mind (MIT Press, 2010)',
    stem: 'In *The New Science of the Mind* (2010), how does Mark Rowlands distinguish **4E ("amalgamated") mind** claims from trivial causal background dependence?',
    options: [
      'Any brain cell exposed to atmospheric oxygen implies oxygen is a cognitive belief.',
      'Cognitive processes must involve intentionality/information-processing directed by an organism—yet bodily or external **manipulations of information-bearing structures** can genuinely *constitute* part of those processes alongside neural operations (*Amalgamated Mind*).',
      'He restricts mind strictly to human vocal cords.',
      'He rejects all information-processing terminology as meaningless.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rowlands unifies Embodied and Extended cognition under the **Amalgamated Mind**: cognition involves manipulating information-bearing structures made available to an intentional subject, and nothing requires those manipulations to happen exclusively inside neural wetware.',
    teachingTakeaway:
      'Rowlands’ Amalgamated Mind bridges Embodied and Extended via bodily/environmental manipulation of information-bearing structures.',
    distractorAnalysis: {
      0: {
        trapName: 'Background Dependence Caricature',
        whyTempting: 'Classic Adams–Aizawa parody.',
        refutation: 'Rowlands explicitly supplies criteria (*ownership, intentional directedness, information manipulation*) excluding oxygen and stomach digestion.',
      },
      2: {
        trapName: 'Arbitrary Organ Restriction',
        whyTempting: 'Language matters.',
        refutation: 'Rowlands analyzes visual probing, gesture, and written memory broadly.',
      },
      3: {
        trapName: 'REC Confusion',
        whyTempting: 'Hutto & Myin attack information-as-content.',
        refutation: 'Rowlands (2010) retains *intentionality and information manipulation* (provoking debate with Hutto & Myin’s 2013 REC!).',
      },
    },
  },
  {
    id: 'c4e-q091',
    number: 91,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Thelen & Smith’s Dynamic Systems in Infant A-not-B Error',
    sourceAnchor: 'Esther Thelen & Linda Smith (1994); Thelen et al. (BBS, 2001)',
    stem: 'How did Esther Thelen and colleagues explain Piaget’s famous infant **A-not-B reaching error** (infants keep reaching to hiding spot A even after watching a toy move to B) through embodied dynamics rather than missing "object permanence concepts"?',
    options: [
      'Infants secretly enjoy tricking developmental psychologists.',
      'Reaching emerges from coupled **motor-memory habituation, posture, visual salience, and weight-on-arms**—proven by showing that simply shifting an infant from *sitting to standing* (or adding light wrist weights!) between trials eliminates the A-not-B perseveration error!',
      'Infants lose all retinal vision whenever toys turn blue.',
      'Because infants lack cerebellar neurons until age 4.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Piaget blamed absent mental "object permanence" representations. Thelen et al. showed perseverative reaching is driven by embodied motor-field memory: changing bodily posture (sitting → standing) or perturbing arm proprioception disrupts the entrenched reaching attractor and cures the error immediately!',
    teachingTakeaway:
      'Change the baby’s posture or wrist weight, and "missing conceptual permanence" vanishes—classic embodied developmental dynamics.',
    distractorAnalysis: {
      0: {
        trapName: 'Facetious Distractor',
        whyTempting: 'None.',
        refutation: 'Obviously non-scientific.',
      },
      2: {
        trapName: 'Color Blindness Myth',
        whyTempting: 'None.',
        refutation: 'Infants track toy color normally.',
      },
      3: {
        trapName: 'Anatomical Falsehood',
        whyTempting: 'Brain maturation takes years.',
        refutation: 'Infants possess active cerebella at birth; the manipulation was *postural/proprioceptive dynamics*.',
      },
    },
  },
  {
    id: 'c4e-q092',
    number: 92,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Ecological Psychology vs. Enactivism (Baggs & Chemero)',
    sourceAnchor: 'Edward Baggs & Anthony Chemero (2021), "Radical Embodiment in Two Directions"',
    stem: 'According to Baggs and Chemero (2021), what is the historical and theoretical difference between **Ecological Psychology (Gibson)** and **Enactivism (Varela–Thompson–Rosch)**—and how can they complement each other?',
    options: [
      'Ecological Psychology loves Fodorian symbols, while Enactivism loves Skinnerian conditioning.',
      'Ecological Psychology starts from the *environment side* (richly structured ambient invariants & species-wide habitat), whereas Enactivism starts from the *organism side* (autopoietic autonomy, sense-making, and individual history/umwelt)—forming natural allies when united.',
      'Ecological Psychology studies only oceans; Enactivism studies only deserts.',
      'Enactivism claims external environments do not exist.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Historically, Gibsonians focused on *physics-to-organism* ecological information (risking neglect of first-person agency), while Varelian Enactivists focused on *organism-to-world* autopoietic sense-making (risking sounding idealist). Baggs & Chemero unite them via *habitat* (species-level) + *umwelt* (individual sense-making).',
    teachingTakeaway:
      'Ecology maps the shared *habitat* and invariants; Enactivism explains how a precarious organism turns habitat into a meaningful *umwelt*.',
    distractorAnalysis: {
      0: {
        trapName: 'Total Inversion',
        whyTempting: 'Classic foils.',
        refutation: 'Both Ecological Psychology and Enactivism fiercely oppose Fodorian symbol manipulation and crude Skinnerian behaviorism.',
      },
      2: {
        trapName: 'Literal Geography Joke',
        whyTempting: '"Ecological."',
        refutation: 'Ecology refers to organism–environment relations, not marine vs. arid biomes.',
      },
      3: {
        trapName: 'Idealist Caricature',
        whyTempting: 'Gibsonians sometimes worried Varela sounded constructivist.',
        refutation: 'Enactivism posits *structural coupling* with real physical environments, never solipsistic idealism.',
      },
    },
  },
  {
    id: 'c4e-q093',
    number: 93,
    tier: 'Basic',
    subfield: 'embodied-enactive-cognition',
    topic: 'Sensorimotor Enactivism vs. Autopoietic Enactivism',
    sourceAnchor: 'Ward, Silverman & Villalobos (2017); Thompson (2007); Noë (2004)',
    stem: 'How does **Sensorimotor Enactivism** (O’Regan & Noë) differ in emphasis from **Autopoietic Enactivism** (Varela, Thompson & Di Paolo)?',
    options: [
      'Sensorimotor Enactivism focuses on metabolic survival in single-celled bacteria; Autopoietic Enactivism focuses exclusively on human chess.',
      'Autopoietic Enactivism grounds mind and normativity in **biological metabolism and precarious self-maintenance** (*Life–Mind continuity*), whereas Sensorimotor Enactivism focuses on **practical mastery of movement–sensation contingencies** in perception (potentially allowing non-biological robots to perceive!).',
      'Autopoietic Enactivism endorses Cartesian dualism; Sensorimotor Enactivism endorses physicalism.',
      'Sensorimotor Enactivism rejects all bodily movement.',
    ],
    correctIndex: 1,
    correctExplanation:
      'While close cousins, *Autopoietic* Enactivism ties cognition tightly to living metabolic self-production (raising skepticism toward silicon AI), whereas *Sensorimotor* Enactivism defines perception via sensorimotor law mastery—leaving open whether an embodied robot mastering visual contingencies could perceive!',
    teachingTakeaway:
      'Autopoietic Enactivism = rooted in *living metabolism*; Sensorimotor Enactivism = rooted in *movement-sensory contingency mastery*.',
    distractorAnalysis: {
      0: {
        trapName: 'Swapped Focus',
        whyTempting: 'Inverts their signature topics.',
        refutation: 'Metabolic autopoiesis is Varela/Thompson/Di Paolo; movement-contingency mastery in vision/touch is O’Regan/Noë.',
      },
      2: {
        trapName: 'False Dualism Charge',
        whyTempting: 'Phenomenology mentions consciousness.',
        refutation: 'Both branches of Enactivism are strictly anti-Cartesian.',
      },
      3: {
        trapName: 'Self-Contradiction',
        whyTempting: 'None.',
        refutation: '"Motor" is literally half the name of Sensorimotor Enactivism.',
      },
    },
  },
  {
    id: 'c4e-q094',
    number: 94,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Passive vs. Active Touch (Gibson’s Cookie-Cutter Study)',
    sourceAnchor: 'J. J. Gibson, "Observations on Active Touch" (Psychological Review, 1962)',
    stem: 'In J. J. Gibson’s famous 1962 **cookie-cutter experiment**, why did participants identify shapes accurately when actively pressing and exploring with their fingers (~95% accuracy) versus poorly when the exact same shapes were pressed passively into their stationary palms (~49%)?',
    options: [
      'Because skin mechanoreceptors turn off completely unless fingers wiggle.',
      'Because **active exploratory touch** couples motor efference with shifting skin deformation to isolate shape *invariants* across motion, whereas passive imprinting produces ambiguous cutaneous snapshots.',
      'Because active explorers cheated by peeking at the cookie cutters.',
      'Because passive pressing lasted 10 times longer than active exploration.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gibson proved empirically that *haptic perception* is an active exploratory achievement: rotating and tracing edges dynamically separates invariant object contours from transient skin-pressure noise, foreshadowing both Direct Perception and O’Regan–Noë SMCT.',
    teachingTakeaway:
      'Passive palm = blurry skin poke (~49%); active moving fingers = invariant object shape (~95%).',
    distractorAnalysis: {
      0: {
        trapName: 'Receptor Shutdown Myth',
        whyTempting: 'Sensory adaptation fades static touch over minutes.',
        refutation: 'Mechanoreceptors fired actively during passive pressing—yet *shape identification* collapsed without exploratory movement.',
      },
      2: {
        trapName: 'Methodological Dismissal',
        whyTempting: 'Cheap explanation.',
        refutation: 'Participants were strictly blindfolded behind a curtain.',
      },
      3: {
        trapName: 'Inverted Timing',
        whyTempting: 'Duration helps.',
        refutation: 'Even matched exposure times fail without active motor exploration.',
      },
    },
  },
  {
    id: 'c4e-q095',
    number: 95,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Enactivism vs. Classic Cognitivist "Theory of Mind"',
    sourceAnchor: 'Shaun Gallagher (2001, 2008); Reddy (2008); De Jaegher & Di Paolo (2007)',
    stem: 'How does **Interaction Theory** (Gallagher, Reddy, De Jaegher) challenge both *Theory-Theory* and *Simulation Theory* in social cognition?',
    options: [
      'It claims infants possess adult propositional logic at birth.',
      'It argues that primary intersubjectivity relies on **direct perceptual and embodied pickup** of expressive intentions in posture, gaze, and mutual timing—leaving detached third-person "mindreading" as a specialized secondary fallback when fluid interaction breaks down.',
      'It denies that humans ever understand others’ emotions.',
      'It reduces social empathy strictly to Otto’s paper notebook.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Classical Theory-Theory and Simulation Theory assume minds are *hidden behind opaque skull walls* requiring covert deduction or inner simulation. Interaction Theory points to infant mutual gaze, vocal proto-conversations, and bodily resonance as direct *second-person* perceptual engagement.',
    teachingTakeaway:
      'Others’ intentions aren’t invisible ghosts guessed behind stone masks—they are directly visible in movement, gaze, and interactive rhythm.',
    distractorAnalysis: {
      0: {
        trapName: 'Nativist Theory-Theory',
        whyTempting: 'Some false-belief studies test infants.',
        refutation: 'Interaction Theory rejects innate propositional folk-psychology theories.',
      },
      2: {
        trapName: 'Skeptical Absurdity',
        whyTempting: 'Rejects "mindreading."',
        refutation: 'It rejects *hidden-behind-behavior inference*, arguing we understand others *even more directly* via embodied perception!',
      },
      3: {
        trapName: 'Subfield Mix-Up',
        whyTempting: 'Otto.',
        refutation: 'Gallagher & Reddy focus on *embodied second-person interaction*, not static notebooks.',
      },
    },
  },
  {
    id: 'c4e-q096',
    number: 96,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Mataric’s Mapless & Behavior-Based Spatial Navigation',
    sourceAnchor: 'Maja Matarić (1992); Rodney Brooks (1991); Andy Clark (1997)',
    stem: 'How did Maja Matarić’s (1992) behavior-based robot *Toto* expand Brooks’ Subsumption Architecture without falling back into classical symbolic Cartesian floor-maps?',
    options: [
      'Toto uploaded human GPS satellite maps into LISP predicate logic.',
      'Toto built **distributed topological landmark graphs** directly out of *sensorimotor corridor-following behaviors*, linking motor routines smoothly to recurring environmental landmarks rather than metric Euclidean blueprints.',
      'Toto operated with zero sensors by memorizing timed wheel spins blindly.',
      'Toto used GPT-4 vision transformers.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Matarić bridged pure reactive subsumption and spatial memory cleanly: instead of an allocentric metric grid map, Toto represented places as *action-oriented landmark behaviors* ("keep moving along left wall → corridor → landmark beacon")—an influential prototype of *action-oriented representation*.',
    teachingTakeaway:
      'Action-oriented spatial graphs ("turn when you feel this wall-pattern") bridge Brooksian reflexes and flexible navigation.',
    distractorAnalysis: {
      0: {
        trapName: 'GOFAI Reversion',
        whyTempting: 'Navigation sounds like GPS.',
        refutation: 'Toto’s contribution was *topological, behavior-grounded* spatial competence without Euclidean symbolic blueprints.',
      },
      2: {
        trapName: 'Open-Loop Error',
        whyTempting: 'Dead reckoning.',
        refutation: 'Toto relied continuously on sonar and compass sensors.',
      },
      3: {
        trapName: 'Anachronism',
        whyTempting: 'Modern AI.',
        refutation: 'Matarić’s *Toto* ran in 1992.',
      },
    },
  },
  {
    id: 'c4e-q097',
    number: 97,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'McNeill & Goldin-Meadow on Gesture vs. Sign Language',
    sourceAnchor: 'David McNeill (1992); Susan Goldin-Meadow (2003)',
    stem: 'What structural contrast separates **co-speech gesture** from fully conventionalized **sign languages** (such as ASL)?',
    options: [
      'Co-speech gesture uses hands while sign language uses only facial eyebrows.',
      'Sign languages possess discrete, combinatorial, arbitrary morphosyntactic grammars *independent of speech*, whereas co-speech gestures are **holistic, imagistic, non-combinatorial** movements synchronized tightly with spoken prosody and thought.',
      'Co-speech gestures have stricter syntax rules than ASL.',
      'Congenitally deaf ASL signers never produce co-sign gestures.',
    ],
    correctIndex: 1,
    correctExplanation:
      'McNeill & Goldin-Meadow stress that co-speech gesture is *not* sloppy sign language: ASL decomposes into discrete combinatorial phonemes/morphemes carrying full grammar, whereas co-speech gesture expresses continuous spatial/analog imagery fused instantaneously with spoken clauses.',
    teachingTakeaway:
      'Sign language = discrete combinatorial grammar; Co-speech gesture = holistic analog imagery co-occurring with speech.',
    distractorAnalysis: {
      0: {
        trapName: 'Factual Error',
        whyTempting: 'ASL does use crucial grammatical facial markers.',
        refutation: 'ASL primarily uses manual handshapes, locations, and movements alongside non-manual markers.',
      },
      2: {
        trapName: 'Exact Reversal',
        whyTempting: 'Confuses the two systems.',
        refutation: 'ASL has rich syntactic rules; spontaneous gesture lacks independent combinatorial syntax.',
      },
      3: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'Hands are already busy signing.',
        refutation: 'Goldin-Meadow’s lab famously showed fluent signers produce analog *gestural* overlays even while signing!',
      },
    },
  },
  {
    id: 'c4e-q098',
    number: 98,
    tier: 'Expert',
    subfield: 'embodied-enactive-cognition',
    topic: 'Radical Enactivism vs. Teleosemantics (Millikan)',
    sourceAnchor: 'Hutto & Myin (2013), Ch. 4; Ruth Millikan (1984)',
    stem: 'Why do Hutto and Myin argue that Ruth Millikan’s evolutionary **Teleosemantics** fails to solve the *Hard Problem of Content* for basic cognition?',
    options: [
      'Because Millikan denies biological evolution by natural selection.',
      'Because evolutionary proper functions fix *adaptive behavioral success* (e.g., snapping at small moving dots feeds frogs), which still underdetermines determinate truth-conditional semantic content ("fly" vs. "nutritious morsel" vs. "dark moving speck") without observer-projected linguistic glosses.',
      'Because frogs lack optic nerves.',
      'Because teleosemantics applies only to human Otto-style notebooks.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Even if a frog’s snap-detector evolved *for* catching flies (biological proper function), Hutto & Myin argue adaptive utility provides behavioral *fitness covariation*, not determinate truth-evaluable propositional content—leaving semantic determinacy unresolved prior to language.',
    teachingTakeaway:
      'Adaptive biological utility ("works well enough to survive") ≠ determinate propositional truth-conditions ("represents X rather than Y").',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Reversal',
        whyTempting: 'None.',
        refutation: 'Teleosemantics is literally built on Darwinian natural selection.',
      },
      2: {
        trapName: 'Anatomical Nonsense',
        whyTempting: 'Lettvin’s classic frog bug-detector paper.',
        refutation: 'Frogs famously have specialized retinal/tectal bug-detectors.',
      },
      3: {
        trapName: 'Subfield Confusion',
        whyTempting: 'Notebooks.',
        refutation: 'Millikan’s teleosemantics targets biological *non-derived* evolutionary functions (honeybee dances, frog snapping), not notebooks.',
      },
    },
  },
  {
    id: 'c4e-q099',
    number: 99,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Morphological Computation in Embodied Robotics',
    sourceAnchor: 'Rolf Pfeifer & Josh Bongard, How the Body Shapes the Way We Think (2007)',
    stem: 'What does **morphological computation** (Pfeifer & Bongard 2007) demonstrate in embodied cognitive science and robotics?',
    options: [
      'Only digital CPU clock speed affects robot balance.',
      'Physical material properties and anatomical geometry (elastic tendons, passive dynamic walker knees, soft-gripper compliance) directly perform mechanical stabilization and control work that would otherwise demand heavy central computation.',
      'Morphology is purely cosmetic paint on a robot chassis.',
      'Soft materials destroy all sensorimotor loops.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Collins & Ruina’s *passive dynamic walkers* stroll smoothly down slopes with **zero motors and zero computers**, purely via mass distribution and curved feet! Likewise, octopus tentacle compliance or human Achilles tendon elasticity offloads control complexity straight into physical body morphology.',
    teachingTakeaway:
      'Smart bodies save smart brains work: elastic tendons and curved joints physically *compute* stabilization for free.',
    distractorAnalysis: {
      0: {
        trapName: 'Disembodied CPU Bias',
        whyTempting: 'Standard engineering bias.',
        refutation: 'Morphological computation explicitly proves CPU workload drops when body mechanics carry control dynamics.',
      },
      2: {
        trapName: 'Superficial Reading',
        whyTempting: '"Morphology" sounds like outer shape.',
        refutation: 'Elasticity, inertia, and joint geometry are active mechanical *computational* resources.',
      },
      3: {
        trapName: 'Rigid-Robot Bias',
        whyTempting: 'Traditional industrial arms are stiff steel.',
        refutation: 'Soft robotics thrives precisely because compliance simplifies grasping fragile irregularly shaped objects.',
      },
    },
  },
  {
    id: 'c4e-q100',
    number: 100,
    tier: 'Expert',
    subfield: 'embodied-enactive-cognition',
    topic: 'Enactive Psychiatry (Sanneke de Haan)',
    sourceAnchor: 'Sanneke de Haan, Enactive Psychiatry (Cambridge UP, 2020)',
    stem: 'How does Sanneke de Haan’s **Enactive Psychiatry** (2020) resolve the split between purely "biological brain-disease" psychiatry and purely "social/psychogenic" models?',
    options: [
      'By reducing all depression solely to single-gene mutations.',
      'By modeling psychiatric disorders as **chronically biased patterns of existential sense-making** emerging dynamically across coupled *physiological, experiential, sociocultural, and existential* loops—none reducible to isolated brain modules alone.',
      'By denying that brain neurochemistry has any relevance to mental distress.',
      'By diagnosing patients solely via Tetris rotation speed.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on Varela, Thompson, and Fuchs, de Haan defines mental disorders as self-sustaining distortions in how an embodied person evaluates and resonates with their world (*sense-making*) across coupled neurobiological, phenomenological, and social dimensions.',
    teachingTakeaway:
      'Enactive psychiatry integrates neurobiology, lived experience, and social niche inside one dynamic *sense-making* loop.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological Reductionism',
        whyTempting: 'Medical model.',
        refutation: 'De Haan explicitly critiques neuro-reductionist "broken brain" models for omitting existential and social loops.',
      },
      2: {
        trapName: 'Anti-Biology Overcorrection',
        whyTempting: 'Anti-psychiatry movements.',
        refutation: 'Enactive psychiatry integrates physiological/neural dynamics as indispensable nodes in the coupled loop.',
      },
      3: {
        trapName: 'Subfield Gag',
        whyTempting: 'Tetris appears in Subfield 2.',
        refutation: 'Tetris measures epistemic action in cognitive ergonomics, not psychiatric sense-making.',
      },
    },
  },
  {
    id: 'c4e-q101',
    number: 101,
    tier: 'Basic',
    subfield: 'embodied-enactive-cognition',
    topic: '4E vs. Classical "Sandwich" Model of Mind',
    sourceAnchor: 'Susan Hurley, Consciousness in Action (1998)',
    stem: 'What did Susan Hurley (1998) mean by critiquing the **"Classical Sandwich"** model of cognition?',
    options: [
      'Cognitive scientists forgot to study hunger and digestion.',
      'Classical cognitivism treats perception (input) and action (output) as completely separate dumb peripheral slices sandwiching an isolated disembodied "central thinking" meat—ignoring how perception and action continuously co-constitute cognition in loops.',
      'Computers work best when stacked physically like sandwiches.',
      'Human cognition consists of exactly three isolated cortical lobes.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hurley’s famous *Classical Sandwich* metaphor captures the exact Fodorian target of 4E cognition: denying that "real thinking" happens only inside an isolated middle layer after passive input stops and before dumb motor output starts.',
    teachingTakeaway:
      'Break the Classical Sandwich: perception, action, and thought run in continuous intertwined loops.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Food Pun',
        whyTempting: 'Word "sandwich."',
        refutation: 'It is a structural metaphor for Input → Central Cognition → Output separation.',
      },
      2: {
        trapName: 'Hardware Joke',
        whyTempting: 'None.',
        refutation: 'Refers to functional cognitive architecture, not physical chassis stacking.',
      },
      3: {
        trapName: 'Anatomical Nonsense',
        whyTempting: 'Three layers.',
        refutation: 'The human cortex has four main lobes (frontal, parietal, temporal, occipital), unrelated to Hurley’s three functional stages.',
      },
    },
  },
  {
    id: 'c4e-q102',
    number: 102,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Enactivism on Color: Thompson’s Relationalism',
    sourceAnchor: 'Evan Thompson, Colour Vision (1995); Varela, Thompson & Rosch (1991)',
    stem: 'In Evan Thompson’s ecological-enactive account of color (*Colour Vision*, 1995), why does surface spectral reflectance alone fail to explain perceived colors like "unique yellow" or "red"?',
    options: [
      'Because light has zero wavelength properties outside the eye.',
      'Because **metameric pairs** (physically distinct spectral power distributions) appear identical to human eyes while differing sharply to birds/bees—proving perceived color categories are relational properties uniting surface physics, illumination, and a species’ opponent-processing visual system.',
      'Because human eyes contain zero cone photoreceptors.',
      'Because color exists only when spoken aloud.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Color metamerism and cross-species photoreceptor variation show there is no tidy physical surface reflectance class corresponding to "yellow" independent of visual opponent channels—confirming Varela–Thompson–Rosch’s relational co-determination.',
    teachingTakeaway:
      'Metamers prove different physics can produce identical colors—anchoring color in *ecological organism–surface relations*.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Physics Error',
        whyTempting: 'Relationalism sounds anti-realist.',
        refutation: 'Wavelengths and reflectances are real physical contributors—just insufficient *alone* without perceiver physiology.',
      },
      2: {
        trapName: 'Biological Falsehood',
        whyTempting: 'None.',
        refutation: 'Humans have L, M, and S trichromatic cones.',
      },
      3: {
        trapName: 'Hyper-Linguistic Error',
        whyTempting: 'Sapir–Whorf color debates.',
        refutation: 'Color opponency operates biologically in non-linguistic primates and bees alike.',
      },
    },
  },
  {
    id: 'c4e-q103',
    number: 103,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Merleau-Ponty’s Motor Intentionality & Phantom Limbs',
    sourceAnchor: 'Maurice Merleau-Ponty, Phenomenology of Perception (1945); Gallagher (2005)',
    stem: 'How did Merleau-Ponty’s analysis of **Schneider** (brain-injured patient) and **phantom limbs** inspire contemporary 4E *Body Schema* and *Skilled Intentionality*?',
    options: [
      'He proved phantom limbs are conscious linguistic lies.',
      'He distinguished *concrete motor intentionality* ("grasping" an object seamlessly in action—*I can*) from detached abstract reflection ("pointing" geometrically at command—*I think that*), showing the lived body projects habitual affordance-solicitation.',
      'He reduced all perception to Turing-machine lookup tables.',
      'He defended Cartesian pineal-gland dualism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Merleau-Ponty’s case of Schneider (able to reach smoothly for his handkerchief in spontaneous habit yet paralyzed when asked to point abstractly at his nose with eyes closed) revealed pre-reflective **motor intentionality** (*"I can"* rather than *"I think"*), directly foundational to Gallagher, Dreyfus, and Rietveld.',
    teachingTakeaway:
      'Merleau-Ponty’s *"I can"* (motor intentionality) beats Descartes’ *"I think"* as the baseline of embodied cognition.',
    distractorAnalysis: {
      0: {
        trapName: 'Malingering Dismissal',
        whyTempting: 'Phantom feelings seem paradoxical.',
        refutation: 'Merleau-Ponty treated phantom limbs as real bodily-habitual openness toward an amputated world.',
      },
      2: {
        trapName: 'Anachronism',
        whyTempting: 'Turing published in 1936/1950.',
        refutation: 'Merleau-Ponty critiqued mechanistic reflexology and intellectualism, never championing lookup-table AI.',
      },
      3: {
        trapName: 'Exact Foil Error',
        whyTempting: 'He discusses Descartes extensively.',
        refutation: 'Merleau-Ponty is one of history’s fiercest *critics* of Cartesian mind–body separation.',
      },
    },
  },
  {
    id: 'c4e-q104',
    number: 104,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Optical Flow Center of Expansion (Heading Direction)',
    sourceAnchor: 'J. J. Gibson (1950, 1979)',
    stem: 'When a pilot lands an airplane or a runner sprints forward through a forest, what invariant inside the **optic flow field** specifies their exact instantaneous direction of travel (**heading**)?',
    options: [
      'The loudest echo returning from nearby tree trunks.',
      'The **focus of radial expansion**—the sole stationary point in the visual field from which all textured surface elements stream outward.',
      'A conscious inner GPS coordinate read from hippocampal grid cells.',
      'Color saturation fading toward blue at the horizon.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gibson discovered during WWII aviation research that forward movement creates radial optical expansion around a zero-velocity singularity: wherever texture flows outward from a stationary point, *that point is exactly where you are heading*—direct geometric feedback!',
    teachingTakeaway:
      'Focus of radial expansion = direct optical steering crosshair specifying where your body is going.',
    distractorAnalysis: {
      0: {
        trapName: 'Modality Error',
        whyTempting: 'Echolocation.',
        refutation: 'Optic flow is purely visual surface-texture velocity geometry.',
      },
      2: {
        trapName: 'Inner-Map Substitution',
        whyTempting: 'Grid cells navigate space.',
        refutation: 'Heading direction from optic flow is picked up *directly in light*, without querying hippocampal coordinate maps.',
      },
      3: {
        trapName: 'Atmospheric Perspective Confounder',
        whyTempting: 'Aerial haze cues static distance.',
        refutation: 'Blue aerial haze tells nothing about instantaneous heading velocity.',
      },
    },
  },
  {
    id: 'c4e-q105',
    number: 105,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Inattentional Blindness & SMCT',
    sourceAnchor: 'Simons & Chabris (1999); O’Regan & Noë (2001)',
    stem: 'In Simons and Chabris’s famous "Invisible Gorilla" experiment, ~50% of viewers counting basketball passes completely miss a person in a gorilla suit beating their chest in center frame. What does this confirm for Sensorimotor Contingency Theory?',
    options: [
      'Human eyes cannot physically focus on dark fur.',
      'We do not automatically register every salient object inside an internal full-scene mental buffer; perceptual awareness tracks *active attentional interrogation* of specific sensorimotor contingencies.',
      'Basketball counting shuts down the optic nerve.',
      'Only children under age five can see gorillas.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Even when the gorilla sits directly near foveal fixation for seconds, observers engaged in an active pass-counting task fail to notice it—demonstrating that seeing requires *active sensorimotor interrogation and attentional engagement*, not passive photographic registration.',
    teachingTakeaway:
      'Retinal projection ≠ perceptual awareness; seeing requires active exploratory interrogation.',
    distractorAnalysis: {
      0: {
        trapName: 'Optical Deficit Myth',
        whyTempting: 'Black gorilla against black shirts.',
        refutation: 'Control observers not counting passes notice the gorilla 100% of the time!',
      },
      2: {
        trapName: 'Physiological Nonsense',
        whyTempting: 'Attentional load.',
        refutation: 'The optic nerve transmits signals normally; central *attentional sensorimotor engagement* is selective.',
      },
      3: {
        trapName: 'Developmental Fiction',
        whyTempting: 'None.',
        refutation: 'Adults notice the gorilla effortlessly whenever freed from the competing counting task.',
      },
    },
  },
  {
    id: 'c4e-q106',
    number: 106,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Dreyfus’s Skill Acquisition vs. Symbolic Rules',
    sourceAnchor: 'Hubert Dreyfus (1972, 2002); Bruineberg & Rietveld (2014)',
    stem: 'How does Hubert Dreyfus’s phenomenology of **expert embodied skill** (driving, blitz chess, surgery) critique classical rule-based cognitivism?',
    options: [
      'Experts memorize ten times more explicit verbal rules than novices and recite them consciously faster.',
      'Novices rely on detached context-free symbolic rules, whereas **true experts** transcend explicit rules altogether into fluid, intuitive *embodied coping* (*absorbed coping*) directly responsive to situational affordances—reverting to explicit rules actually *degrades* expert performance!',
      'Experts perform worse than novices under time pressure.',
      'Expertise consists strictly in writing notes in Otto’s notebook.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dreyfus’s 5-stage skill model (Novice → Expert) directly influenced 4E and SIF: grandmaster blitz chess or expert skiing operates via intuitive whole-situation discrimination (*absorbed coping*), and forcing an expert to self-monitor explicit rules ("choking") breaks fluid sensorimotor flow.',
    teachingTakeaway:
      'Experts don’t run novice rulebooks faster—they graduate beyond explicit rules into embodied situational responsiveness.',
    distractorAnalysis: {
      0: {
        trapName: 'Speeded-Novice Myth',
        whyTempting: 'Sounds intuitive ("practice makes rules automatic").',
        refutation: 'Dreyfus’s entire point against GOFAI is that expert competence is *qualitatively non-rule-like*, not merely accelerated rule recitation.',
      },
      2: {
        trapName: 'Empirical Reversal',
        whyTempting: 'Choking occurs under anxiety.',
        refutation: 'Under fast time pressure (blitz chess), experts retain high mastery precisely because they bypass slow verbal rules.',
      },
      3: {
        trapName: 'Extended Drift',
        whyTempting: 'Otto.',
        refutation: 'Dreyfus focuses on *internalized embodied coping*, not external pocket notebooks.',
      },
    },
  },
  {
    id: 'c4e-q107',
    number: 107,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Enactivism vs. Behaviorism',
    sourceAnchor: 'Varela, Thompson & Rosch (1991); Thompson (2007)',
    stem: 'Why is it a serious philosophical error to conflate **Enactivism** with **Skinnerian Radical Behaviorism** despite both rejecting classical inner symbolic representations?',
    options: [
      'Because Behaviorists championed Cartesian substance dualism.',
      'Because Behaviorism treats organisms as passive stimulus–response black boxes sculpted unilaterally by external reinforcement, whereas Enactivism emphasizes *internal biological autonomy, precarious self-production, lived phenomenology, and active sense-making*.',
      'Because Behaviorists studied only single-celled bacteria.',
      'Because Enactivists refuse to observe bodily behavior in experiments.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Behaviorism reduced organisms to *external* S–R conditioning chains while banning inner phenomenology and autonomous agency. Enactivism flips that completely: the organism’s *autonomous self-organizing dynamics* and *first-person lived sense-making* define what counts as a stimulus at all!',
    teachingTakeaway:
      'Behaviorism = passive external conditioning without subjectivity; Enactivism = autonomous living agency enacting a meaningful lived world.',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Absurdity',
        whyTempting: 'None.',
        refutation: 'Behaviorism was fiercely anti-Cartesian and anti-mentalist.',
      },
      2: {
        trapName: 'Animal Model Swap',
        whyTempting: 'Skinner used pigeons and rats.',
        refutation: 'It was Enactivism (Varela/Thompson) that famously used *E. coli* chemotaxis to ground biological sense-making.',
      },
      3: {
        trapName: 'Methodological Falsehood',
        whyTempting: 'Phenomenology sounds non-experimental.',
        refutation: 'Enactivism integrates behavioral, dynamical, robotic, and neuroscientific experiments.',
      },
    },
  },
  {
    id: 'c4e-q108',
    number: 108,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Noë’s Sensorimotor Account of Sensory Qualia',
    sourceAnchor: 'Alva Noë, Action in Perception (2004); O’Regan & Noë (2001)',
    stem: 'In O’Regan and Noë’s framework, why is asking "How does brain firing *generate* an inner mental redness feeling?" a **category mistake**?',
    options: [
      'Because redness is a physical pigment inside astrocytes.',
      'Because perceptual experience is not an inner mental *object* or *product* secreted by neurons—it is a **relational activity** (*something an animal does*) while exploring worldly color-surface contingencies.',
      'Because humans are completely colorblind and merely hallucinate red words.',
      'Because consciousness exists outside physical spacetime.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as "dancing" is not a mysterious chemical substance secreted by knees—dancing is an organized *activity* of a body in rhythm—O’Regan & Noë argue "seeing red" is a skillful exploratory activity tracking how chromatic surfaces alter under illumination and movement.',
    teachingTakeaway:
      'Don’t hunt for a pink mental "thing" inside V4: seeing is an *activity* (like dancing), not an inner secretion.',
    distractorAnalysis: {
      0: {
        trapName: 'Crude Physical Literalism',
        whyTempting: 'Smart’s old "yellow-orange afterimage in brain" objection.',
        refutation: 'Astrocytes contain zero chromatic paint.',
      },
      2: {
        trapName: 'Illusionist Overreach',
        whyTempting: 'Sounded radical.',
        refutation: 'Noë affirms we genuinely experience red surfaces—he rejects only *reifying qualia as inner brain-secreted things*.',
      },
      3: {
        trapName: 'Dualist Departure',
        whyTempting: 'Hard Problem vibes.',
        refutation: 'SMCT stays strictly within natural embodied interaction.',
      },
    },
  },
  {
    id: 'c4e-q109',
    number: 109,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Visual Cliff & Crawling Experience (Campos et al.)',
    sourceAnchor: 'Gibson & Walk (1960); Campos et al. (2000)',
    stem: 'How did Joseph Campos and colleagues’ updates to Eleanor Gibson’s **Visual Cliff** experiment support embodied sensorimotor accounts of depth fear?',
    options: [
      'Newborn infants feared the visual cliff identically regardless of motor history.',
      'Infants’ wariness of drop-offs emerged *specifically after gaining self-produced locomotion* (crawling or rolling in a walker)—showing active *bodily movement-generated optic flow* calibrates visual depth affordances!',
      'Only infants wearing corrective prism glasses avoided the cliff.',
      'Crawling infants showed zero heart-rate change at the edge.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Pre-locomotor infants show little fear over the glass drop-off; once infants start crawling—or even pre-crawlers given self-propelled rolling experience in a baby walker—coupling self-motion to visual optic flow awakens wariness of non-walkable drop-off affordances!',
    teachingTakeaway:
      'Self-generated locomotion teaches the visual system what a cliff means—action calibrates perception.',
    distractorAnalysis: {
      0: {
        trapName: 'Pure Nativism Myth',
        whyTempting: 'Classic 1960s textbook summaries oversimplify the visual cliff as purely innate.',
        refutation: 'Campos et al. proved *locomotor self-propulsion experience* is the decisive causal trigger.',
      },
      2: {
        trapName: 'Protocol Fabrication',
        whyTempting: 'Prism-adaptation studies exist in SMCT.',
        refutation: 'Visual cliff infants wore no prism goggles.',
      },
      3: {
        trapName: 'Empirical Reversal',
        whyTempting: 'Measures physiological stress.',
        refutation: 'Experienced crawlers show dramatic heart-rate acceleration and avoidance at the deep edge.',
      },
    },
  },
  {
    id: 'c4e-q110',
    number: 110,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Prism Adaptation & Sensorimotor Recalibration',
    sourceAnchor: 'Ivo Kohler (1964); Held & Hein (1963); O’Regan & Noë (2001)',
    stem: 'What happened in Richard Held and Alan Hein’s (1963) famous **"kitten carousel"** experiment—and why is it foundational for Sensorimotor Enactivism?',
    options: [
      'Both active and passive kittens developed identical depth and obstacle-avoidance vision.',
      'Only the **actively walking kitten** (whose leg movements caused matching visual flow) developed normal visually guided paw-placing and cliff avoidance; the **passively carried kitten** receiving identical retinal imagery without active self-motion remained functionally blind to spatial layout.',
      'The passive kitten developed superior mathematical ability.',
      'Neither kitten showed any visual cortex neurons.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Held & Hein yoked two dark-reared kittens in a carousel so both received virtually identical retinal light patterns—yet only the kitten *walking under its own motor power* forged normal spatial vision! Passive optical stimulation without sensorimotor contingency linkage fails to build functional vision.',
    teachingTakeaway:
      'Identical retinal images + zero self-generated motor coupling = functional spatial blindness (Held & Hein 1963).',
    distractorAnalysis: {
      0: {
        trapName: 'Passive Input Myth',
        whyTempting: 'Assumes retinal exposure alone wires V1.',
        refutation: 'The entire point of Held & Hein was the dramatic *asymmetry* despite matched visual exposure.',
      },
      2: {
        trapName: 'Nonsensical Distractor',
        whyTempting: 'None.',
        refutation: 'Kittens were tested on visual cliff and paw-placing, not math.',
      },
      3: {
        trapName: 'Anatomical Exaggeration',
        whyTempting: 'Sensory deprivation harms cortex.',
        refutation: 'Both kittens received light stimulation during carousel runs; what failed was *visuomotor coordination*.',
      },
    },
  },
  {
    id: 'c4e-q111',
    number: 111,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Gallagher’s Three Aspects of Body Image',
    sourceAnchor: 'Shaun Gallagher, How the Body Shapes the Mind (2005), Ch. 1',
    stem: 'In Gallagher’s taxonomy, what are the three intentional components that constitute a person’s **Body Image** (as distinct from subpersonal *Body Schema*)?',
    options: [
      'Vestibular canals, Golgi tendon organs, and muscle spindles.',
      'Conscious **perceptual experience** of one’s body, **conceptual beliefs/understanding** about the body, and **emotional attitudes** toward one’s own body.',
      'Brooks’ Layer 0, Layer 1, and Layer 2 subsumption circuits.',
      'Constancy, automatic endorsement, and easy accessibility.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gallagher specifies that *Body Image* isn’t just looking in a mirror—it spans (1) perceptual experience of one’s body, (2) conceptual/folk-anatomical beliefs about it, and (3) affective/emotional attitudes (e.g., shame or pride in anorexia/body dysmorphia), all taking the body as an *intentional object*.',
    teachingTakeaway:
      'Body Image = Perceptual + Conceptual + Emotional intentional stances toward one’s own body.',
    distractorAnalysis: {
      0: {
        trapName: 'Schema Hardware Trap',
        whyTempting: 'All real bodily sensors.',
        refutation: 'Muscle spindles and Golgi tendon organs feed the subpersonal *Body Schema*, not conscious Body Image!',
      },
      2: {
        trapName: 'Robotics Misattribution',
        whyTempting: '3-item list from Subfield 1.',
        refutation: 'Subsumption layers belong to Rodney Brooks’ robots.',
      },
      3: {
        trapName: 'Subfield 2 Transplant',
        whyTempting: '3-item list from Extended Mind.',
        refutation: 'Those are Clark & Chalmers’ *Trust & Glue* criteria.',
      },
    },
  },
  {
    id: 'c4e-q112',
    number: 112,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Rubber Hand Illusion & Multisensory Body Ownership',
    sourceAnchor: 'Botvinick & Cohen (1998); Tsakiris (2010); Gallagher (2005)',
    stem: 'What does the **Rubber Hand Illusion** (feeling tactile brush strokes inside a visible plastic hand synchronized with strokes on one’s hidden real hand) demonstrate about bodily self-experience?',
    options: [
      'Plastic contains biological nerve fibers that grow rapidly into human skin.',
      'Bodily ownership and spatial proprioceptive localization are **dynamically constructed through real-time multisensory (visuo-tactile-proprioceptive) contingency**, capable of rapidly updating across non-biological prosthetics.',
      'Vision is completely subordinate to static bone memory and can never be fooled.',
      'Synchronous brushing breaks Ian Waterman’s visual compensation permanently.',
    ],
    correctIndex: 1,
    correctExplanation:
      'When visual stroking on a rubber hand matches tactile brushing on the hidden hand synchronously (especially in an anatomically plausible posture), vision captures proprioception—shifting perceived hand position toward the fake hand and inducing illusory ownership.',
    teachingTakeaway:
      'Even your sense of "which arm is mine" is an active, continuously updated multisensory contingency integration.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological Absurdity',
        whyTempting: 'None.',
        refutation: 'Rubber lacks nerves; the shift is cortical multisensory integration.',
      },
      2: {
        trapName: 'Empirical Reversal',
        whyTempting: 'Bones feel permanent.',
        refutation: 'The illusion proves visual-tactile synchrony *overrides* static proprioceptive bone position!',
      },
      3: {
        trapName: 'Unrelated Clinical Link',
        whyTempting: 'Waterman is in this subfield.',
        refutation: 'The Rubber Hand Illusion is a standard reversible paradigm in healthy volunteers.',
      },
    },
  },
  {
    id: 'c4e-q113',
    number: 113,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Sense of Agency vs. Sense of Ownership (Gallagher 2000)',
    sourceAnchor: 'Shaun Gallagher, "Philosophical Conceptions of the Self" (TiCS, 2000)',
    stem: 'How does Shaun Gallagher distinguish **Sense of Ownership (SO)** from **Sense of Agency (SA)** in pre-reflective bodily self-awareness?',
    options: [
      'SO applies only to bank accounts; SA applies only to legal contracts.',
      '**SO** is the pre-reflective sense that *it is my body moving* (present even when someone pushes my arm passively); **SA** is the sense that *I am the initiator/author causing the movement* (absent when passively pushed, and disrupted in schizophrenic delusions of alien control).',
      'SO and SA are completely inseparable and never dissociate clinically.',
      'SA exists only when reading third-person biographies.',
    ],
    correctIndex: 1,
    correctExplanation:
      'If someone grabs your wrist and lifts your arm unexpectedly, you still experience *Ownership* ("that is my arm rising") without *Agency* ("I did not move it!"). Conversely, in anarchic-hand syndrome or passivity phenomena in schizophrenia, SO persists while SA breaks down.',
    teachingTakeaway:
      'Passive push test: you feel *Ownership* ("my arm") without *Agency* ("I initiated it")—two distinct pre-reflective dimensions.',
    distractorAnalysis: {
      0: {
        trapName: 'Legal-Financial Pun',
        whyTempting: 'Words "ownership" and "agency."',
        refutation: 'In neurophilosophy, SO and SA refer strictly to pre-reflective bodily phenomenology.',
      },
      2: {
        trapName: 'Inseparability Error',
        whyTempting: 'In normal voluntary acts, SO and SA coincide smoothly.',
        refutation: 'Both passive pushes and clinical passivity symptoms cleanly dissociate SO from SA.',
      },
      3: {
        trapName: 'Narrative Confusion',
        whyTempting: 'Gallagher also discusses the *narrative self*!',
        refutation: 'SO and SA belong to Gallagher’s *minimal embodied self*, prior to third-person biographical narratives.',
      },
    },
  },
  {
    id: 'c4e-q114',
    number: 114,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Brooks’ "Elephants Don’t Play Chess" Critique of Physical Symbol Systems',
    sourceAnchor: 'Rodney A. Brooks, "Elephants Don’t Play Chess" (Robotics and Autonomous Systems, 1990)',
    stem: 'What evolutionary lesson did Rodney Brooks intend with his famous paper title **"Elephants Don’t Play Chess"** (1990)?',
    options: [
      'Elephants have low working memory because they lack trunks.',
      'AI made a strategic blunder by obsessing over late-evolving abstract games like chess while ignoring the foundational **situated sensorimotor intelligence** (moving, foraging, surviving in messy dynamic worlds) that took 3+ billion years to evolve.',
      'Chess requires no search algorithms and can be solved by random wandering.',
      'Mammals cannot learn any spatial navigation tasks.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Classical AI treated human board-game abstraction as the essence of intelligence and assumed walking/seeing were easy add-ons (*Moravec’s Paradox*). Brooks countered that embodied real-world coping is the true evolutionary mountain; abstract symbolics are a thin late layer resting atop it.',
    teachingTakeaway:
      'Chess is easy for computers and recent for evolution; walking across rough clutter without falling is the hard evolutionary foundation.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Zoology Error',
        whyTempting: 'Mentions elephants.',
        refutation: 'Brooks celebrates elephants’ extraordinary situated motor and social intelligence in the wild!',
      },
      2: {
        trapName: 'Chess Mischaracterization',
        whyTempting: 'None.',
        refutation: 'Chess famously relies on deep minimax/tree search, unlike reactive locomotion.',
      },
      3: {
        trapName: 'Absurd Claim',
        whyTempting: 'None.',
        refutation: 'Elephants exhibit legendary spatial memory across vast savannahs.',
      },
    },
  },
  {
    id: 'c4e-q115',
    number: 115,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Goldin-Meadow: Dual-Task Working Memory Proof',
    sourceAnchor: 'Goldin-Meadow, Nusbaum, Kelly & Wagner, "Explaining Math: Gesturing Lightens the Load" (Psychological Science, 2001)',
    stem: 'In Goldin-Meadow et al.’s (2001) classic dual-task experiment, participants held a list of random letters/words in memory while explaining how they solved a math problem. How did allowing versus prohibiting hand gestures affect letter recall?',
    options: [
      'Gesturing caused participants to forget nearly all the letters.',
      'Participants recalled **significantly more unrelated list items** when permitted to gesture during their math explanation than when required to hold their hands still.',
      'Hand restriction had zero effect on working-memory recall.',
      'Only participants who wrote the letters on their palms remembered them.',
    ],
    correctIndex: 1,
    correctExplanation:
      'If gesture merely wasted motor energy or served the listener, preventing gestures shouldn’t harm *the speaker’s* unrelated memory list—or might even help! Instead, freeing the hands freed up internal working memory capacity, boosting list recall.',
    teachingTakeaway:
      'Sit on a speaker’s hands and their working-memory score drops—direct experimental proof gesture carries cognitive load.',
    distractorAnalysis: {
      0: {
        trapName: 'Dual-Task Interference Guess',
        whyTempting: 'Normally doing two tasks lowers performance.',
        refutation: 'Counterintuitively, adding *gesture* acted as an *offloading engine*, improving recall on the concurrent memory task!',
      },
      2: {
        trapName: 'Null-Result Error',
        whyTempting: 'Conservative guess.',
        refutation: 'The effect replicated robustly across both children and adults.',
      },
      3: {
        trapName: 'Extended-Note Distractor',
        whyTempting: 'Writing on skin.',
        refutation: 'No writing was allowed—pure air gesturing relieved working memory.',
      },
    },
  },
  {
    id: 'c4e-q116',
    number: 116,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Embodied Metaphor & Conceptual Grounding (Lakoff & Johnson)',
    sourceAnchor: 'George Lakoff & Mark Johnson, Metaphors We Live By (1980) & Philosophy in the Flesh (1999)',
    stem: 'According to Lakoff and Johnson’s embodied conceptual metaphor theory, how do humans understand abstract domains like **time, affection, or morality**?',
    options: [
      'Strictly via disembodied Boolean truth tables hardwired identically to digital CPUs.',
      'By systematically mapping *concrete sensorimotor image-schemas* (like forward spatial motion, physical warmth, balance, and container boundaries) onto abstract target concepts ("Time is motion along a path," "Affection is warmth").',
      'Through pure random etymological coincidence unrelated to bodily experience.',
      'Only after learning formal calculus in university.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Lakoff & Johnson argue abstract thought is heavily scaffolded by **image schemas** rooted in early bodily interaction (balance, containment, source–path–goal, verticality), projecting sensorimotor inferential structure onto time, causation, and argument.',
    teachingTakeaway:
      'Abstract thought borrows spatial and sensorimotor logic ("forward in time," "warm welcome," "balanced argument") from the body.',
    distractorAnalysis: {
      0: {
        trapName: 'GOFAI Rationalism',
        whyTempting: 'Classical view of concepts.',
        refutation: 'Lakoff & Johnson explicitly attack disembodied formalist theories of concepts.',
      },
      2: {
        trapName: 'Dead-Metaphor Dismissal',
        whyTempting: 'Linguists debate metaphor deadness.',
        refutation: 'Cross-cultural gesture and reaction-time priming confirm active sensorimotor structure rather than dead historical accidents.',
      },
      3: {
        trapName: 'Over-Intellectualization',
        whyTempting: 'Abstract domain.',
        refutation: 'Toddlers use spatial/container schemas long before formal schooling.',
      },
    },
  },
  {
    id: 'c4e-q117',
    number: 117,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Critique of Social Priming Replication Crisis vs. 4E Core',
    sourceAnchor: 'Open Science Collaboration (2015); Shapiro (2019); Gallagher (2017)',
    stem: 'Why do rigorous 4E philosophers warn *against* treating failed replication of fragile social-priming studies (such as "holding a warm coffee cup makes you judge strangers nicer") as a refutation of 4E cognition?',
    options: [
      'Because 4E philosophers forbid replication attempts in psychology.',
      'Because *subtle semantic warmth-priming* is merely one weak, disputed associative side-effect—whereas core 4E stands on robust sensorimotor, clinical, robotic, ecological, and working-memory offloading evidence (Gallagher, Gibson, O’Regan–Noë, Goldin-Meadow, Brooks).',
      'Because warm coffee cups actually count as Otto’s Notebook.',
      'Because failed replications prove Cartesian dualism is true.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Pop-psychology lumped shallow priming stunts ("holding a heavy clipboard makes resumes look serious") under "embodied cognition." When several priming studies failed replication, critics claimed embodiment collapsed—missing that foundational 4E rests on optic invariants, body schema dissociations, gesture memory load, and situated robotics.',
    teachingTakeaway:
      'Don’t confuse fragile pop-priming correlations with the deep bedrock of ecological, clinical, and sensorimotor 4E science.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Science Caricature',
        whyTempting: 'Defensive dismissal.',
        refutation: '4E researchers actively welcome methodological rigor and distinguish strong from weak empirical pillars.',
      },
      2: {
        trapName: 'Category Nonsense',
        whyTempting: 'Mixes subfields.',
        refutation: 'A coffee cup isn’t an informational memory notebook.',
      },
      3: {
        trapName: 'Non-Sequitur',
        whyTempting: 'None.',
        refutation: 'Priming failure says nothing in favor of immaterial souls.',
      },
    },
  },
  {
    id: 'c4e-q118',
    number: 118,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Ecological Approach to Social Affordances',
    sourceAnchor: 'Gibson (1979); Rietveld & Kiverstein (2014)',
    stem: 'In extending Gibson beyond bare rocks and stairs, how do ecological psychologists conceptualize **social and cultural affordances** (such as a mailbox affording posting a letter, or a raised hand inviting a high-five)?',
    options: [
      'As strictly innate reflexes hardwired identically across all mammals.',
      'As real action possibilities embedded within a **shared socio-material form of life** (Wittgensteinian practices + material layouts), perceived directly by agents enculturated into those skilled practices.',
      'As non-physical hallucinations completely unrelated to physical objects.',
      'As linguistic rules requiring explicit mental translation into Latin.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rietveld & Kiverstein (2014) broaden Gibson’s ecological niche to human sociocultural "forms of life": a postbox affords mailing letters only within a postal practice, yet for an enculturated human walking past, that action possibility solicits directly without step-by-step syllogistic inference.',
    teachingTakeaway:
      'Ecological affordances scale seamlessly from natural terrain to skilled sociocultural practices ("forms of life").',
    distractorAnalysis: {
      0: {
        trapName: 'Biological Essentialism',
        whyTempting: 'Stair climbing is anatomical.',
        refutation: 'Postboxes and high-fives depend on acquired cultural practices alongside bodily capacity.',
      },
      2: {
        trapName: 'Subjectivism Trap',
        whyTempting: 'Social conventions are human-made.',
        refutation: 'Conventions materialize in real physical boxes, gestures, and institutions that constrain action concretely.',
      },
      3: {
        trapName: 'Absurd Distractor',
        whyTempting: 'None.',
        refutation: 'Culturally skilled perception operates fluidly without classical translation.',
      },
    },
  },
  {
    id: 'c4e-q119',
    number: 119,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Enactivism on Consciousness Without Internal Qualia Screens',
    sourceAnchor: 'Thompson (2007); Noë (2009, Out of Our Heads)',
    stem: 'What does Alva Noë mean by the provocative book title ***Out of Our Heads*** (2009)?',
    options: [
      'That the skull contains zero neurons and is filled purely with cerebrospinal air.',
      'That conscious experience is not a localized state inside isolated neural tissue like digestion inside a stomach, but an **interactive, world-involving life process** sustained across brain, body, and environment dynamically.',
      'That humans must surgically remove brains to think clearly.',
      'That consciousness is identical to Otto’s paper notebook.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Noë’s analogy: "You aren’t your brain" just as "a dance isn’t inside your legs." Neural activity is *causally necessary* for consciousness, yet trying to find consciousness *inside* isolated brain tissue alone misses the dynamic animal–world relation that constitutes experiencing.',
    teachingTakeaway:
      'Brains are necessary organs of engagement, not solitary consciousness-secreting vats.',
    distractorAnalysis: {
      0: {
        trapName: 'Anatomical Parody',
        whyTempting: 'Literal reading.',
        refutation: 'Obviously rhetorical; Noë deeply engages neuroscience.',
      },
      2: {
        trapName: 'Absurd Literalism',
        whyTempting: 'None.',
        refutation: 'A brain is strictly indispensable as part of the coupled living system.',
      },
      3: {
        trapName: 'Extended Memory Confusion',
        whyTempting: 'Both Clark and Noë say mind escapes the skull.',
        refutation: 'Clark extends slow belief into static notebooks while keeping consciousness brainbound; Noë extends active *perceptual consciousness* via dynamic engagement, not passive notebooks!',
      },
    },
  },
  {
    id: 'c4e-q120',
    number: 120,
    tier: 'Expert',
    subfield: 'embodied-enactive-cognition',
    topic: '2022–2026 Frontier: Can Disembodied LLMs Achieve Grounded Understanding?',
    sourceAnchor: 'Bender & Koller (2020); Harnad (1990); Contemporary 4E vs. LLM Debates (2023–2026)',
    stem: 'From the standpoint of **Embodied & Enactive Cognitive Science** (Varela, Gibson, Brooks, Hutto–Myin), why do purely text-trained disembodied LLMs face a deeper grounding deficit than mere lack of training data volume?',
    options: [
      'Because transformers cannot predict statistically likely tokens across long contexts.',
      'Because without precarious biological autonomy (*sense-making*) or active sensorimotor feedback (*affording direct invariant pickup & contingency mastery*), statistical word-to-word covariance lacks direct embodied stakes and world-coupling.',
      'Because LLMs do not use floating-point matrix multiplication.',
      'Because human infants learn language strictly by memorizing dictionaries without seeing objects.',
    ],
    correctIndex: 1,
    correctExplanation:
      'While LLMs achieve remarkable distributional linguistic fluency, 4E theorists highlight two deep gaps: (1) *sensorimotor disembodiment* (lacking active Gibsonian/SMCT coupling where movement probes real invariants), and (2) *lack of precarious autopoietic sense-making* (nothing is metabolically at stake for the model).',
    teachingTakeaway:
      'Text-only statistical fluency ≠ precarious sensorimotor coupling with an actual world.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Denial',
        whyTempting: 'Old Markov chains were weak.',
        refutation: 'Modern LLMs excel at long-context next-token prediction; the 4E critique targets *grounding and intrinsic mattering*, not statistical prediction.',
      },
      2: {
        trapName: 'Hardware Irrelevance',
        whyTempting: 'Technical term.',
        refutation: 'Transformers literally operate via matrix multiplications.',
      },
      3: {
        trapName: 'Developmental Inversion',
        whyTempting: 'Symbol-first fantasy.',
        refutation: 'Human infants ground language inside rich joint attention, gesture, pointing, and object manipulation.',
      },
    },
  },
  {
    id: 'c4e-q121',
    number: 121,
    tier: 'Basic',
    subfield: 'embodied-enactive-cognition',
    topic: '4E Acronyms Unpacked Cleanly',
    sourceAnchor: 'Newen, De Bruin & Gallagher, Oxford Handbook of 4E Cognition (2018)',
    stem: 'Which list correctly names the four **"E"s** in **4E Cognition**?',
    options: [
      'Electrical, Evolutionary, Eliminative, Epistemic.',
      'Embodied, Embedded, Enactive, Extended.',
      'Empirical, Esoteric, Egalitarian, Emergent.',
      'Engrammatic, Exogrammatic, Energetic, Entropic.',
    ],
    correctIndex: 1,
    correctExplanation:
      '4E Cognition unites four distinct but intersecting challenges to classical disembodied internalism: **Embodied** (bodily morphology/action shapes thought), **Embedded** (environment causally scaffolds cognition), **Enactive** (cognition is world-enacting sense-making), and **Extended** (external tools can constitute parts of mind).',
    teachingTakeaway:
      'Embodied + Embedded + Enactive + Extended = the 4E framework.',
    distractorAnalysis: {
      0: {
        trapName: 'Plausible-Sounding Words',
        whyTempting: 'Evolution and Epistemic appear in the literature.',
        refutation: 'Not the canonical 4E quartet.',
      },
      2: {
        trapName: 'Random Adjectives',
        whyTempting: 'Starts with E.',
        refutation: 'Incorrect.',
      },
      3: {
        trapName: 'Concept Transplant',
        whyTempting: 'Engram, Exogram, Entropy are real Suite 05 terms.',
        refutation: 'Those are specific sub-concepts, not the four "E"s of 4E Cognition.',
      },
    },
  },
  {
    id: 'c4e-q122',
    number: 122,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Structural Coupling vs. Representational Encoding',
    sourceAnchor: 'Varela, Thompson & Rosch (1991), Ch. 8–9',
    stem: 'Why do Varela, Thompson, and Rosch prefer explaining adaptive behavior via **history of structural coupling** rather than internal "representation of external features"?',
    options: [
      'Because organisms evolve completely randomly without any contact with water or light.',
      'Because structural coupling explains organism–environment fit as a *co-evolved dynamic trajectory* ("laying down a path in walking") without assuming pre-labeled observer-independent categories waiting to be copied inside the skull.',
      'Because brains contain zero neurons or synapses.',
      'Because "representation" is mathematically impossible in digital computers.',
    ],
    correctIndex: 1,
    correctExplanation:
      'If fitness emerges from recurrent mutual selection between organismic structures and environmental perturbations over evolutionary/ontogenetic time, then fit requires *viability* ("good enough to continue coupling"), not mirroring a pre-carved objective blueprint.',
    teachingTakeaway:
      'Evolution optimizes *viable structural coupling* ("satisficing"), not photographic mirroring of pregiven categories.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Ecological Myth',
        whyTempting: 'None.',
        refutation: 'Structural coupling literally emphasizes continuous physical organism–milieu interaction.',
      },
      2: {
        trapName: 'Absurd Anatomical Denial',
        whyTempting: 'None.',
        refutation: 'Varela was a distinguished neurobiologist studying neural oscillations.',
      },
      3: {
        trapName: 'Technical Falsehood',
        whyTempting: 'None.',
        refutation: 'Digital computers routinely manipulate representations; Enactivism denies that *living biological minds* operate primarily as passive representation copiers.',
      },
    },
  },
  {
    id: 'c4e-q123',
    number: 123,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Efficacy vs. Constitution in Gesture',
    sourceAnchor: 'Goldin-Meadow (2003); Shapiro (2019)',
    stem: 'Suppose an internalist concedes Goldin-Meadow’s finding that gesturing frees up working memory, yet insists gesturing is **Embodied/Embedded** rather than **Extended**. On what grounds can they defend that narrower framing?',
    options: [
      'By claiming human hands are legally separate entities from the human body.',
      'By arguing hand movement happens *inside the biological organism* (or merely sends causal feedback to internal neural working memory) rather than exporting mental content into an external artifact like Otto’s notebook.',
      'By denying blind people move their hands.',
      'By showing gestures never accompany mathematical thinking.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A great 4E boundary distinction! Since your hands are already part of your *biological body*, gesturing cleanly proves **Embodied Cognition**—and if one adopts Rupert’s HEMC view that motor execution merely *causally assists* internal working memory, it supports Embodiment without necessarily forcing external artifact Extension!',
    teachingTakeaway:
      'Hands are part of your body: gesture undeniably proves *Embodiment*, while *Constitutive Extension* requires an extra metaphysical step.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Legalism',
        whyTempting: 'None.',
        refutation: 'Hands are biologically attached.',
      },
      2: {
        trapName: 'Empirical Denial',
        whyTempting: 'None.',
        refutation: 'Iverson & Goldin-Meadow (1998) proved blind speakers gesture reliably.',
      },
      3: {
        trapName: 'Empirical Denial 2',
        whyTempting: 'None.',
        refutation: 'Math equivalence tasks are Goldin-Meadow’s flagship paradigm.',
      },
    },
  },
  {
    id: 'c4e-q124',
    number: 124,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Gallagher on Minimal vs. Narrative Self',
    sourceAnchor: 'Shaun Gallagher, "Philosophical Conceptions of the Self" (TiCS, 2000)',
    stem: 'How does Shaun Gallagher’s **Minimal Self** connect directly to his embodied account of *Body Schema*, *Sense of Ownership*, and *Sense of Agency*?',
    options: [
      'The Minimal Self requires composing an autobiographical memoir before age five.',
      'The **Minimal Self** is the immediate, pre-reflective, temporally thin subject of embodied experience anchored in proprioceptive ownership and motor agency—prior to and distinct from the extended autobiographical **Narrative Self**.',
      'The Minimal Self exists only inside Otto’s notebook.',
      'Gallagher denies that any pre-reflective self-experience exists.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gallagher’s famous 2000 distinction separates the **Minimal Self** (immediate embodied subject of experience—SO + SA grounded in sensorimotor feedback) from the **Narrative Self** (temporally extended life story woven through language and culture).',
    teachingTakeaway:
      'Minimal Self = immediate embodied subject ("my body acting right now"); Narrative Self = autobiographical story across time.',
    distractorAnalysis: {
      0: {
        trapName: 'Swapped Self Types',
        whyTempting: 'Autobiography describes the *Narrative Self*.',
        refutation: 'Gallagher explicitly reserves autobiographical memory/language for the *Narrative Self*, not the Minimal Self.',
      },
      2: {
        trapName: 'Subfield Confusion',
        whyTempting: 'Otto.',
        refutation: 'Otto’s notebook is an externalized *narrative/memory* prosthesis, whereas Minimal Self is immediate embodied proprioception.',
      },
      3: {
        trapName: 'Metzinger No-Self Misattribution',
        whyTempting: 'Thomas Metzinger argues "nobody ever *was* or *had* a self."',
        refutation: 'Gallagher defends a robust *minimal embodied self*, contrasting with strong no-self illusionism.',
      },
    },
  },
  {
    id: 'c4e-q125',
    number: 125,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Enactive Critique of the "Cartesian Theater" & Snapshot Vision',
    sourceAnchor: 'O’Regan & Noë (2001); Dennett (1991)',
    stem: 'What philosophical parallel unites Daniel Dennett’s critique of the **Cartesian Theater** and O’Regan–Noë’s critique of **Internal Snapshot Vision**?',
    options: [
      'Both claim consciousness happens inside the pineal gland.',
      'Both reject the assumption that the brain renders a finished, high-resolution, unified inner sensory "movie screen" for an inner homunculus to watch—replacing it with distributed probing and real-time active access.',
      'Both defend substance dualism.',
      'Both deny human beings can detect visual motion.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dennett and O’Regan–Noë dismantle the "inner theater" illusion: why build an expensive full-scene 3D replica inside cortex if nobody inside your head has extra eyes to look at it, when the physical scene itself stays outside ready to be sampled on demand?',
    teachingTakeaway:
      'No inner spectator needs a painted inner screen—probe the world directly as your outside memory.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Reversal',
        whyTempting: '"Cartesian Theater" mentions Descartes.',
        refutation: 'Dennett coined "Cartesian Theater" to *ridicule* residual inner-screen thinking, not endorse the pineal gland.',
      },
      2: {
        trapName: 'Dualism Error',
        whyTempting: 'None.',
        refutation: 'Both are thoroughly anti-dualist.',
      },
      3: {
        trapName: 'Absurd Empirical Denial',
        whyTempting: 'None.',
        refutation: 'Motion detection is central to sensorimotor contingencies.',
      },
    },
  },
  {
    id: 'c4e-q126',
    number: 126,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Enactive Account of Imagination & Mental Imagery (Thomas 1999)',
    sourceAnchor: 'Nigel J. T. Thomas (1999); Alva Noë (2004); Hutto & Myin (2017)',
    stem: 'How does Nigel Thomas’s (1999) **Perceptual Activity Theory** (allied with Enactivism) explain visual mental imagery ("picturing a cat in your mind’s eye") without positing literal little pictures painted in cortex?',
    options: [
      'By claiming mental imagery does not exist at all (aphantasia for everyone).',
      'By analyzing imagining as **re-enacting the attentional and oculomotor exploratory procedures** normally used to perceive a cat—running sensorimotor perceptual probing *offline* without physical stimulation.',
      'By proving visual cortex projects laser beams behind the eyelids.',
      'By storing JPEG files inside astrocytes.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Empirical eye-tracking confirms people actually move their eyes along imagined scenes ("looking upward" to count upstairs windows when recalling their house)! Perceptual Activity Theory treats imagery as *enacting perceptual exploratory habits* decoupled from immediate retinal presence.',
    teachingTakeaway:
      'Imagining isn’t staring at a tiny mental JPEG—it’s running *exploratory looking habits* offline.',
    distractorAnalysis: {
      0: {
        trapName: 'Hyper-Eliminativism',
        whyTempting: 'Anti-picture rhetoric.',
        refutation: 'Perceptual Activity Theory explains vivid imagery via enacted looking-procedures rather than denying imagery.',
      },
      2: {
        trapName: 'Extramission Myth',
        whyTempting: 'Ancient Greek optics.',
        refutation: 'Obviously false physics.',
      },
      3: {
        trapName: 'Tech Metaphor',
        whyTempting: 'Computer storage.',
        refutation: 'Rejects literal inner image-buffers like JPEGs.',
      },
    },
  },
  {
    id: 'c4e-q127',
    number: 127,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Ecological Information: Specification vs. Mere Cues',
    sourceAnchor: 'J. J. Gibson (1979); Warren (2006); Chemero (2009)',
    stem: 'In classical vs. ecological perception, what is the critical difference between a **probabilistic cue** (Helmholtz/Bayesian) and a **specifying ecological invariant** (Gibson)?',
    options: [
      'Probabilistic cues are always 100% deterministic; invariants are wild guesses.',
      'A cue merely correlates *ambiguously* with world layouts (requiring inferential guessing), whereas a specifying invariant stands in a **1:1 lawful nomic relation** to the affordance during active exploration, requiring zero guesswork.',
      'Cues are visual while invariants are purely olfactory.',
      'Invariants exist only in artificial virtual-reality headsets.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gibsonians insist static cues (like hazy distance or two-dimensional retinal height) are ambiguous—yet *higher-order spatiotemporal invariants* generated across active movement (`τ`, horizon ratio, optic flow divergence) *specify* world layout uniquely under terrestrial physics.',
    teachingTakeaway:
      'Ambiguous cues demand inference; 1:1 specifying invariants enable direct pickup.',
    distractorAnalysis: {
      0: {
        trapName: 'Exact Reversal',
        whyTempting: 'Swaps the definitions.',
        refutation: 'It is *cues* that are probabilistic and ambiguous, and *specifying invariants* that lawfully specify.',
      },
      2: {
        trapName: 'Modality Restriction',
        whyTempting: 'None.',
        refutation: 'Gibson primarily formulated optical invariants for vision (and later haptic/acoustic invariants).',
      },
      3: {
        trapName: 'Natural vs. Virtual Swap',
        whyTempting: 'VR manipulates optical invariants.',
        refutation: 'Ecological invariants govern real terrestrial physics first and foremost.',
      },
    },
  },
  {
    id: 'c4e-q128',
    number: 128,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Withagen & Chemero on Non-Specifying Variables & Learning',
    sourceAnchor: 'Rob Withagen & Anthony Chemero (2009, "Naturalizing Perception")',
    stem: 'How did Rob Withagen and Anthony Chemero (2009) soften orthodox Gibsonianism to account for perceptual learning, illusions, and individual variation?',
    options: [
      'They returned completely to Fodorian Language of Thought.',
      'They showed organisms often rely initially on **partially reliable non-specifying variables** and progressively attune (*education of attention*) toward **more reliable specifying invariants** through active feedback.',
      'They declared illusions impossible in nature.',
      'They claimed animals never learn anything across a lifespan.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Pure Gibsonian dogma struggled when experiments showed novices often track *imperfect* shortcuts (e.g., relying on ball size instead of `τ`!). Withagen & Chemero showed Gibson’s *education of attention* explains how learners migrate dynamically from cheap heuristic cues toward true specifying invariants.',
    teachingTakeaway:
      'Education of attention: novices start with partial variables and dynamically tune into higher-reliability invariants.',
    distractorAnalysis: {
      0: {
        trapName: 'Camp Abandonment',
        whyTempting: 'Softening orthodoxy.',
        refutation: 'Withagen & Chemero remain squarely inside ecological non-representational psychology.',
      },
      2: {
        trapName: 'Empirical Denial',
        whyTempting: 'Gibsonians downplay artificial illusions.',
        refutation: 'Acknowledging non-specifying variables *explains* illusions naturally when artificial labs fool partial cues!',
      },
      3: {
        trapName: 'Absurd Nativism',
        whyTempting: 'None.',
        refutation: 'Eleanor & J. J. Gibson pioneered *perceptual learning* ("education of attention").',
      },
    },
  },
  {
    id: 'c4e-q129',
    number: 129,
    tier: 'Basic',
    subfield: 'embodied-enactive-cognition',
    topic: 'Subsumption Arbitration Mechanisms',
    sourceAnchor: 'Rodney Brooks (1986, 1991)',
    stem: 'In Rodney Brooks’ **Subsumption Architecture**, how do higher behavioral layers interact with lower behavioral layers?',
    options: [
      'Lower layers send symbolic JSON queries up to a central executive CEO layer.',
      'Layers run asynchronously in parallel, with higher layers **inhibiting** outputs or **suppressing** inputs of lower layers directly when appropriate (*subsumption*), without dismantling lower obstacle-avoidance autonomy.',
      'Only one layer can exist in any Brooks robot.',
      'Higher layers physically melt lower circuit boards after startup.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of incremental evolution: you build Layer 0 (avoid collisions), test it thoroughly, then wire Layer 1 (wander) alongside it so Layer 1 can inject steering signals unless Layer 0’s collision reflex overrides—no central executive planner needed!',
    teachingTakeaway:
      'Parallel behavior layers + direct input suppression/output inhibition = modular real-time robustness.',
    distractorAnalysis: {
      0: {
        trapName: 'Central-Executive Projection',
        whyTempting: 'Standard software hierarchy.',
        refutation: 'Brooks eliminated central executives and shared symbolic message buses.',
      },
      2: {
        trapName: 'Contradicts Layered Design',
        whyTempting: 'None.',
        refutation: 'Multi-layer parallel stacking is the defining feature of subsumption.',
      },
      3: {
        trapName: 'Absurd Distractor',
        whyTempting: 'None.',
        refutation: 'Lower layers remain continuously active underneath.',
      },
    },
  },
  {
    id: 'c4e-q130',
    number: 130,
    tier: 'Expert',
    subfield: 'embodied-enactive-cognition',
    topic: 'Villalobos & Ward: Autopoiesis vs. Operational Teleology',
    sourceAnchor: 'Mario Villalobos & Dave Ward (2015, 2016)',
    stem: 'What internal tension inside Enactivism did Mario Villalobos and Dave Ward expose regarding Maturana’s original **autopoiesis** versus Thompson/Di Paolo’s **sense-making**?',
    options: [
      'Maturana hated biology and studied only pure mathematics.',
      'Original Maturana autopoiesis was **strictly non-teleological and mechanistic** (denying biological "purpose" or "norms" in nature), whereas post-Varelian enactivists (Di Paolo, Thompson) added *adaptivity and precariousness* specifically to re-naturalize **teleological normativity**!',
      'Di Paolo rejected living cells completely.',
      'Villalobos proved autopoiesis requires Otto’s notebook.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A classic deep scholarship nuance: Maturana originally insisted autopoietic machines have *zero* "purpose" (teleology is only in the human observer’s description!). Varela’s later work, Di Paolo (2005), and Thompson (2007) broke from Maturana’s anti-teleology to make *intrinsic biological normativity* real inside organisms.',
    teachingTakeaway:
      'Maturana’s autopoiesis was strictly *anti-teleological*; Varela–Di Paolo–Thompson transformed it into *normative sense-making*.',
    distractorAnalysis: {
      0: {
        trapName: 'Biographical Falsehood',
        whyTempting: 'None.',
        refutation: 'Maturana was an experimental neurobiologist (famous for "What the Frog’s Eye Tells the Frog’s Brain").',
      },
      2: {
        trapName: 'Direct Inversion',
        whyTempting: 'None.',
        refutation: 'Di Paolo centers living precarious metabolism.',
      },
      3: {
        trapName: 'Subfield Mix-Up',
        whyTempting: 'Otto.',
        refutation: 'Completely unrelated to notebooks.',
      },
    },
  },
  {
    id: 'c4e-q131',
    number: 131,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Dorsal vs. Ventral Visual Streams & Embodied Action',
    sourceAnchor: 'Melvyn Goodale & David Milner (1992); Clark (2001); Gallagher (2005)',
    stem: 'How does Milner and Goodale’s dissociation between the **Ventral ("vision-for-perception")** and **Dorsal ("vision-for-action")** streams—exemplified by patient **D.F.** (visual form agnosia)—support embodied cognitive science?',
    options: [
      'It proves visual perception has no influence on hand movement.',
      'Patient D.F. cannot consciously recognize or report a slot’s orientation, yet seamlessly rotates her hand to post a card accurately into the slot—showing **pragmatic visuomotor coupling** operates independently of conscious representational object-recognition.',
      'Patient D.F. could describe every slot angle verbally yet could not move her arm.',
      'It proves both visual streams reside inside the spinal cord.',
    ],
    correctIndex: 1,
    correctExplanation:
      'With ventral-stream damage, D.F. cannot verbally report or match a tilted mail-slot’s angle—yet the instant she reaches *to mail a letter*, her intact dorsal stream aligns wrist and fingers accurately! Conversely, optic ataxia (dorsal lesion) preserves verbal recognition while scrambling reaching.',
    teachingTakeaway:
      'D.F. can’t *tell* you the slot angle yet *posts* the letter effortlessly—separating conscious object recognition from online visuomotor grip.',
    distractorAnalysis: {
      0: {
        trapName: 'Overstatement',
        whyTempting: 'Two streams diverge.',
        refutation: 'The dorsal stream *is* visual guidance of hand action—showing *vision* directly drives action without conscious naming.',
      },
      2: {
        trapName: 'Reversed Patient Profile',
        whyTempting: 'That describes *optic ataxia* (dorsal damage), not D.F.!',
        refutation: 'D.F. suffered *ventral* visual form agnosia: intact reaching, impaired conscious form reporting.',
      },
      3: {
        trapName: 'Anatomical Nonsense',
        whyTempting: 'None.',
        refutation: 'Ventral runs occipital → temporal; dorsal runs occipital → posterior parietal cortex.',
      },
    },
  },
  {
    id: 'c4e-q132',
    number: 132,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Clark’s Reply to Radical Enactivism via "Minimal Robust Tracking"',
    sourceAnchor: 'Andy Clark (1997, 2015); Clark & Toribio (1994)',
    stem: 'Why does Andy Clark—despite championing Brooks, Gibson, and Otto—refuse to follow Hutto and Myin into **Radical Anti-Representationalism**?',
    options: [
      'Because Clark rejects all bodily embodiment.',
      'Because once organisms track *absent, distal, or counterfactual* states (and coordinate multi-level generative predictions), positing **action-oriented internal stand-ins** explains cognitive flexibility far better than stretching "non-contentful coupling" past breaking point.',
      'Because Clark believes Otto’s notebook is purely an internal brain neuron.',
      'Because Clark endorses Cartesian dualism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Clark represents *representation-friendly* 4E cognition: throw away disembodied Fodorian symbol encyclopedias for simple online steering, yet keep **frugal, action-oriented internal stand-ins** (and generative predictions) where representation-hungry tasks demand decoupling from present stimuli.',
    teachingTakeaway:
      '4E civil war: Radical Enactivism purges *all* basic representations; Clark retains *frugal action-oriented stand-ins* for offline/abstract thought.',
    distractorAnalysis: {
      0: {
        trapName: 'False Foil',
        whyTempting: 'Criticizing REC sounds anti-4E.',
        refutation: 'Clark is literally one of the primary founders of 4E Cognitive Science (*Being There*, *Supersizing the Mind*).',
      },
      2: {
        trapName: 'Nonsensical Swap',
        whyTempting: 'None.',
        refutation: 'Clark famously argues Otto’s notebook is *outside* skin and skull.',
      },
      3: {
        trapName: 'Dualism Mislabel',
        whyTempting: 'None.',
        refutation: 'Clark is a staunch physicalist.',
      },
    },
  },
  {
    id: 'c4e-q133',
    number: 133,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Sensory Substitution: Tactile vs. Auditory (vOICe)',
    sourceAnchor: 'Bach-y-Rita (1972); Auvray, Hanneton & O’Regan (2007)',
    stem: 'What common lesson emerges across both **Bach-y-Rita’s tactile TVSS** and **Meijer’s auditory *vOICe*** (which converts camera brightness/elevation into soundscapes) for Sensorimotor Contingency Theory?',
    options: [
      'Blind users hear soundscapes strictly inside the toes.',
      'Regardless of whether the physical transducer is skin buzzers or stereo pitch sweeps, users stop experiencing raw skin/ear sensations and develop *distal spatial perceptual awareness* once they **actively steer the camera and master lawful movement–input contingencies**.',
      'Passive listening to recorded soundscapes works better than holding the camera.',
      'Auditory cortex cannot process spatial direction.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Both tactile TVSS and auditory *vOICe* demonstrate **sensorimotor equivalence**: perceptual spatiality tracks active exploration and contingency mastery rather than fixed native sensory receptor hardware.',
    teachingTakeaway:
      'Skin pins or stereo sweeps alike yield distal spatial perception the moment active movement masters their laws.',
    distractorAnalysis: {
      0: {
        trapName: 'Anatomical Absurdity',
        whyTempting: 'None.',
        refutation: 'Auditory input enters the ears, yet gets perceptually projected *outward* into 3D distal space.',
      },
      2: {
        trapName: 'Passive Reversal',
        whyTempting: 'Passive exposure is easier to test.',
        refutation: 'Passive listening without motor camera control fails to produce distal spatial transparency.',
      },
      3: {
        trapName: 'Physiological Falsehood',
        whyTempting: 'None.',
        refutation: 'Mammalian auditory cortex robustly localizes azimuth and elevation.',
      },
    },
  },
  {
    id: 'c4e-q134',
    number: 134,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Hostetter & Alibali: Gesture as Simulated Action',
    sourceAnchor: 'Autumn B. Hostetter & Martha W. Alibali, "Visible Embodiment" (Psychonomic Bulletin & Review, 2008)',
    stem: 'In Hostetter and Alibali’s **Gesture as Simulated Action (GSA)** framework, why do speakers gesture far more when describing concrete spatial actions than purely abstract definitions?',
    options: [
      'Because abstract words paralyze shoulder joints temporarily.',
      'Because speaking about spatial/motor imagery activates premotor **action simulations**; when motor activation exceeds a speaker’s threshold, it spills smoothly over into overt hand gesture.',
      'Because listeners refuse to listen unless hands move.',
      'Because gesture originates strictly in primary visual cortex V1 without motor involvement.',
    ],
    correctIndex: 1,
    correctExplanation:
      'GSA links Goldin-Meadow’s gesture findings directly to embodied motor simulation: thinking and speaking about spatial/action tasks engage premotor planning circuits, naturally expressing overt gestures when simulation strength crosses an inhibitory threshold.',
    teachingTakeaway:
      'GSA: thought uses motor simulation; when simulation strength crosses threshold, out come the hands!',
    distractorAnalysis: {
      0: {
        trapName: 'Medical Nonsense',
        whyTempting: 'None.',
        refutation: 'Speakers still gesture abstractly via metaphor ("on the one hand... on the other").',
      },
      2: {
        trapName: 'Audience-Only Myth',
        whyTempting: 'Communicative gestures.',
        refutation: 'Blind speakers and phone callers gesture unseen.',
      },
      3: {
        trapName: 'Anatomical Reversal',
        whyTempting: 'Spatial imagery.',
        refutation: 'Overt hand gestures require premotor/motor cortical execution.',
      },
    },
  },
  {
    id: 'c4e-q135',
    number: 135,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Fuchs’s Embodied Ecology of the Brain',
    sourceAnchor: 'Thomas Fuchs, Ecology of the Brain (Oxford UP, 2018)',
    stem: 'In Thomas Fuchs’s *Ecology of the Brain* (2018), why does he describe the brain as an **"organ of mediation and resonance"** rather than the "commander or producer of mind"?',
    options: [
      'Because he believes the brain contains zero synaptic connections.',
      'Because just as lungs cannot breathe without air and hearts cannot pump without blood, the brain cannot generate consciousness or cognition in isolation—it functions as a **mediating resonant hub** inside an ongoing organism–environment–social cycle.',
      'Because he argues the liver thinks faster than the neocortex.',
      'Because he endorses dualistic mental telepathy.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Fuchs integrates German phenomenology, autopoietic enactivism, and psychiatry: mind belongs to the *living whole organism in its world*, and treating the brain as a self-contained "mind-creator" commits a mereological fallacy (like calling the heart "the circulator" without blood or vessels).',
    teachingTakeaway:
      'Brain = indispensable *organ of mediation* inside the living organism-world loop, not a standalone skull-bound mind factory.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Neurobiology Caricature',
        whyTempting: 'Critiques neurocentrism.',
        refutation: 'Fuchs is a psychiatrist-neurophilosopher deeply versed in neurobiology.',
      },
      2: {
        trapName: 'Ancient Humor Distractor',
        whyTempting: 'Aristotle thought the heart cooled blood/held sensation.',
        refutation: 'Fuchs assigns crucial mediating primacy to the nervous system, not the liver.',
      },
      3: {
        trapName: 'Dualism Error',
        whyTempting: 'Anti-reductionism.',
        refutation: 'Fuchs is strictly naturalistic and embodied, rejecting disembodied souls.',
      },
    },
  },
  {
    id: 'c4e-q136',
    number: 136,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Enactivism vs. Embodied Cognition: Can a Robot Be Embodied Without Being Enactive?',
    sourceAnchor: 'Ziemke (2003, 2016); Froese & Ziemke (2009)',
    stem: 'According to Tom Ziemke’s typology of embodiment (*What’s That Thing Called Embodiment?*), why might a standard industrial robot arm be **physically embodied** yet fail **autopoietic enactivism**?',
    options: [
      'Because metal gears cannot touch plastic.',
      'Because a factory robot arm has physical shape and sensors (*physical/organismic coupling*), yet lacks **autopoietic metabolic self-production** and intrinsic precarious viability—making it *allopoietic* rather than a self-maintaining sense-maker.',
      'Because robot arms operate strictly inside abstract mathematical sets.',
      'Because Brooks forbade using electric motors.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Ziemke’s famous 6-level embodiment ladder distinguishes mere physical/situated embodiment (a Roomba or robotic arm) from *organismoid/autopoietic* embodiment (self-repairing metabolic living beings). Standard robots are physically situated yet allopoietic!',
    teachingTakeaway:
      'Physical body + sensors = situated/embodied; metabolic self-maintenance + precariousness = autopoietic enactivism.',
    distractorAnalysis: {
      0: {
        trapName: 'Physical Nonsense',
        whyTempting: 'None.',
        refutation: 'Robot arms physically manipulate objects daily.',
      },
      2: {
        trapName: 'Disembodied Confusion',
        whyTempting: 'Software.',
        refutation: 'An industrial arm is undeniably physical hardware.',
      },
      3: {
        trapName: 'Historical Falsehood',
        whyTempting: 'Brooks.',
        refutation: 'Brooks’ MIT robots ran on standard electric servo motors.',
      },
    },
  },
  {
    id: 'c4e-q137',
    number: 137,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Di Paolo, Cuffari & De Jaegher’s Linguistic Bodies',
    sourceAnchor: 'Di Paolo, Cuffari & De Jaegher, Linguistic Bodies (MIT Press, 2018)',
    stem: 'How do Di Paolo, Cuffari, and De Jaegher (*Linguistic Bodies*, 2018) explain **human language** from inside enactivism without defaulting to Chomsky’s innate disembodied syntax module?',
    options: [
      'They deny human language involves grammar or symbols.',
      'They trace a continuous developmental trajectory from biological sensorimotor *adaptivity* through *participatory sense-making* and **utterance-incorporation**, showing language is a socially co-regulated bodily practice (*languaging*) that transforms our agency rather than abstract inner code-swapping.',
      'They reduce language exclusively to written English notebooks.',
      'They claim language is impossible without silicon microchips.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Criticized for decades that enactivism couldn’t reach higher symbolic language, Di Paolo, Cuffari & De Jaegher built a bridge from *participatory sense-making* to *incorporating/incarnating linguistic utterances* as bodily tools for regulating interactive tensions and self-control.',
    teachingTakeaway:
      '*Linguistic Bodies* bridges cellular sense-making and human speech via socially regulated embodied *languaging*.',
    distractorAnalysis: {
      0: {
        trapName: 'Crude Anti-Language Myth',
        whyTempting: 'Anti-Fodorian stance.',
        refutation: 'The entire 400-page book explains grammar, reported speech, and dialogue as embodied social practices.',
      },
      2: {
        trapName: 'Extended-Mind Collapse',
        whyTempting: 'Written text.',
        refutation: 'Oral dialogue, gesture, and breath come first developmentally.',
      },
      3: {
        trapName: 'Tech Anachronism',
        whyTempting: 'LLMs.',
        refutation: 'Human *linguistic bodies* evolved biologically and culturally long before microchips.',
      },
    },
  },
  {
    id: 'c4e-q138',
    number: 138,
    tier: 'Intermediate',
    subfield: 'embodied-enactive-cognition',
    topic: 'Ecological Psychology on Affordance Misperception',
    sourceAnchor: 'Gibson (1979); Warren (1984); Franchak & Adolph (2014)',
    stem: 'How does Gibsonian ecological psychology explain when an agent *misjudges* an affordance (for example, a pregnant woman or person wearing a heavy backpack attempting to squeeze through a narrow doorway that suddenly catches their pack)?',
    options: [
      'It proves physical doorways change width telepathically.',
      'Because abrupt changes in body dimensions or carried loads temporarily outpace **sensorimotor recalibration**—until brief walking/exploration updates body-scaled optic invariants to the new dimensions (Franchak & Adolph).',
      'Because human shoulders possess zero proprioceptive nerves.',
      'Because affordances do not depend on body size.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Karen Adolph and John Franchak experimentally showed that wearing a backpack or pregnancy belly briefly tricks walkers into misjudging tight doorways—until just a couple of minutes of active walking *recalibrates* their body-scaled optic-flow ratios automatically!',
    teachingTakeaway:
      'Rapid body-size change briefly miscalibrates body-scaled affordances—until active movement updates the scaling ratio.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Distractor',
        whyTempting: 'None.',
        refutation: 'Doorways stay fixed; the *body-to-doorway ratio* changes.',
      },
      2: {
        trapName: 'Anatomical Falsehood',
        whyTempting: 'None.',
        refutation: 'Shoulders have rich proprioceptive innervation.',
      },
      3: {
        trapName: 'Anti-Affordance Reversal',
        whyTempting: 'None.',
        refutation: 'The backpack error literally *proves* affordances depend tightly on current body dimensions!',
      },
    },
  },
  {
    id: 'c4e-q139',
    number: 139,
    tier: 'Advanced',
    subfield: 'embodied-enactive-cognition',
    topic: 'Radical Embodiment vs. Computational Dynamical Synthesis',
    sourceAnchor: 'Chemero (2009); Beer (2000, 2003); Eliasmith (2013)',
    stem: 'In Randall Beer’s (2003) dynamical-systems analysis of evolved **minimally cognitive agents** (catching falling shapes while dodging others), why does Beer’s model challenge traditional representational interpretations?',
    options: [
      'Because the agent used 10 billion floating-point transformer parameters.',
      'Because a tiny continuous-time recurrent neural network (CTRNN) coupled to a moving body performs "categorical discrimination" strictly through **coupled brain–body–environment phase-space trajectories** (foveating and active scanning) with zero localized symbolic category-detectors.',
      'Because the agent possessed zero sensors and zero motor outputs.',
      'Because Beer’s agents solved chess puzzles verbally.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Beer’s classic 2003 dynamical analysis showed you cannot cut open the evolved CTRNN to find an isolated "circle detector" vs. "diamond detector": discrimination happened over time through *active horizontal scanning movements* sweeping shapes across sensors!',
    teachingTakeaway:
      'Beer’s evolved agents categorize shapes not by static inner labels, but by active scanning trajectories across coupled brain-body-world space.',
    distractorAnalysis: {
      0: {
        trapName: 'LLM Anachronism',
        whyTempting: 'Modern AI scale.',
        refutation: 'Beer’s CTRNNs had roughly 5–14 neurons!',
      },
      2: {
        trapName: 'Contradiction',
        whyTempting: 'None.',
        refutation: 'Sensorimotor coupling is literally the whole architecture.',
      },
      3: {
        trapName: 'Task Confusion',
        whyTempting: 'Brooks’ chess essay.',
        refutation: 'Beer’s agents caught/avoided falling shapes in 2D simulated space.',
      },
    },
  },
  {
    id: 'c4e-q140',
    number: 140,
    tier: 'Expert',
    subfield: 'embodied-enactive-cognition',
    topic: '2020–2026 Synthesis: Can Predictive Processing & Enactivism Coexist?',
    sourceAnchor: 'Bruineberg et al. (2018); Kirchhoff (2018); Hutto (2018); Clark (2016)',
    stem: 'What is the core unresolved fracture in contemporary 2020–2026 debates trying to merge **Enactivism** with **Predictive Processing**?',
    options: [
      'Enactivists refuse to believe neurons use sodium ions.',
      'Whether hierarchical **"generative models"** in Predictive Processing inherently smuggle back internal truth-apt **mental representations** (incompatible with Radical Enactivism & strict Gibsonian direct pickup), OR can be deflated cleanly into non-representational dynamical control/attunement structures.',
      'Whether Predictive Processing predicts humans have three eyes.',
      'Whether Otto’s notebook is made of cotton or wood pulp.',
    ],
    correctIndex: 1,
    correctExplanation:
      'While Andy Clark, Kirchhoff, and Bruineberg–Kiverstein champion an "enactive/embodied PP" alliance, Radical Enactivists (Hutto 2018) and strict Gibsonians warn that speaking of *generative models encoding latent causes* risks pulling back inside the representationalist skull trap!',
    teachingTakeaway:
      'The live 2020s frontier fault-line: Are PP’s *generative models* covert internal representations, or pure dynamical control attunement?',
    distractorAnalysis: {
      0: {
        trapName: 'Biochemical Caricature',
        whyTempting: 'None.',
        refutation: 'Neurobiology is agreed upon by both sides.',
      },
      2: {
        trapName: 'Absurd Distractor',
        whyTempting: 'None.',
        refutation: 'Irrelevant nonsense.',
      },
      3: {
        trapName: 'Trivial Material Detail',
        whyTempting: 'Mentions Otto.',
        refutation: 'Paper chemistry is irrelevant to the representationalism dispute.',
      },
    },
  },
];
