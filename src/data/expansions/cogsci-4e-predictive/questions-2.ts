import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'c4e-q141',
    number: 141,
    tier: 'Basic',
    subfield: 'extended-embedded-mind',
    topic: 'Clark & Chalmers’ Three Thought-Experiment Cases',
    sourceAnchor: 'Clark & Chalmers, "The Extended Mind" (Analysis, 1998), Section 1',
    stem: 'Before introducing Otto’s notebook for *standing beliefs*, what three progressive Tetris-inspired cases do Clark and Chalmers (1998) use to motivate their **Parity Principle** for *online cognitive processes*?',
    options: [
      'A person reading Shakespeare, a person sleeping, and a person driving.',
      '(1) Rotating shapes purely mentally, (2) rotating shapes via a physical button on a screen, and (3) rotating shapes via a **future neural retinal implant** performing the same rotation inside the skull.',
      '(1) Otto’s diary, (2) Inga’s diary, and (3) Putnam’s Twin Earth ocean.',
      '(1) A dog barking, (2) a thermostat clicking, and (3) a parrot talking.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Clark & Chalmers open with a brilliant intuition pump: Case 1 (mental rotation in head = clearly cognitive), Case 3 (neural implant inside skull running the rotation algorithm = clearly cognitive), Case 2 (external button + display doing the *exact same functional step* outside skin) → why draw a magic boundary at skin?',
    teachingTakeaway:
      'Mental rotation → Neural implant → External button: moving the exact same computational step across skin shouldn’t erase its cognitive status.',
    distractorAnalysis: {
      0: {
        trapName: 'Generic Activities',
        whyTempting: 'Everyday actions.',
        refutation: 'Clark & Chalmers open specifically with the 3-case *Tetris rotation* sequence.',
      },
      2: {
        trapName: 'Section Mix-Up',
        whyTempting: 'Otto, Inga, and Twin Earth appear later in the 1998 paper.',
        refutation: 'Section 1 opens with Tetris rotation + neural implant *before* Section 3’s Otto/Inga belief comparison.',
      },
      3: {
        trapName: 'Random Examples',
        whyTempting: 'Thermostats appear in Adams & Aizawa.',
        refutation: 'Not Clark & Chalmers’ opening triad.',
      },
    },
  },
  {
    id: 'c4e-q142',
    number: 142,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Why Otto’s Notebook Isn’t Simply "Perception"',
    sourceAnchor: 'Clark & Chalmers (1998), Section 3; Clark (2008)',
    stem: 'Critics often object: "Inga just *remembers*, whereas Otto *perceives* ink marks on paper and then forms a fresh belief!" How do Clark and Chalmers reply?',
    options: [
      'They agree Otto is blind and cannot perceive ink.',
      'They argue calling Otto’s inner visual pickup "perception" begs the question by assuming skin marks the outer wall of memory: functionally, Otto’s visual scan of his notebook plays the exact internal **retrieval role** that Inga’s neural recall loop plays inside her head.',
      'They claim Inga also uses tiny eyeballs inside her hippocampus.',
      'They restrict Otto’s belief solely to spoken audio recordings.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Saying "it enters through the eyes, so it’s perception of an outside object rather than memory retrieval" *presupposes* skin/retina equals the cognitive border! Compare an internal neural implant monitored by an inner scanning bus: functionally, Otto’s glance at page 14 *is* his memory-retrieval mechanism.',
    teachingTakeaway:
      'Calling notebook-reading "perception of external data" begs the exact boundary question Extended Mind challenges.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Fabrication',
        whyTempting: 'None.',
        refutation: 'Otto visually reads his notebook.',
      },
      2: {
        trapName: 'Literal Nonsense',
        whyTempting: 'Homunculus joke.',
        refutation: 'Brains do not have inner eyeballs.',
      },
      3: {
        trapName: 'Medium Error',
        whyTempting: 'Audio prostheses exist.',
        refutation: 'The canonical 1998 case specifically uses a handwritten paper notebook.',
      },
    },
  },
  {
    id: 'c4e-q143',
    number: 143,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Externalism of Vehicles vs. Externalism of Content',
    sourceAnchor: 'Mark Rowlands (1999); Andy Clark (2008); Robert Wilson (2004)',
    stem: 'What is the precise metaphysical distinction between **Content Externalism** (Putnam, Burge) and **Vehicle Externalism** (Clark & Chalmers)?',
    options: [
      'Content Externalism is about cars; Vehicle Externalism is about trucks.',
      '**Content Externalism** holds that *what a mental state represents* depends on external world/social history; **Vehicle Externalism** holds that the *physical bearers/machinery* implementing cognitive states extend outside skin and skull.',
      'Vehicle Externalism denies thoughts have any semantic content.',
      'Content Externalism places neurons physically inside oceans.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In philosophy of mind, "vehicles" are the physical structures carrying/processing information (neurons, or notebooks), while "contents" are what they mean ("water is wet"). Putnam externalizes *content* while keeping *vehicles* inside the skull; Clark & Chalmers externalize the *vehicles* themselves!',
    teachingTakeaway:
      'Putnam = external *meanings* (content); Clark & Chalmers = external *machinery* (vehicles).',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Word Pun',
        whyTempting: '"Vehicle."',
        refutation: 'Technical term in philosophy of cognitive science for representational bearers.',
      },
      2: {
        trapName: 'Overstatement',
        whyTempting: 'REC rejects basic content.',
        refutation: 'Clark & Chalmers fully accept semantic content—Otto’s notebook entries literally represent "MoMA is on 53rd St."!',
      },
      3: {
        trapName: 'Absurd Literalism',
        whyTempting: 'Twin Earth water.',
        refutation: 'Putnam keeps neural vehicles inside the head.',
      },
    },
  },
  {
    id: 'c4e-q144',
    number: 144,
    tier: 'Basic',
    subfield: 'extended-embedded-mind',
    topic: 'Hutchins’ Distributed Cognition ("How a Cockpit Remembers Its Speeds")',
    sourceAnchor: 'Edwin Hutchins, Cognition in the Wild (1995) & "How a Cockpit Remembers Its Speeds" (Cognitive Science, 1995)',
    stem: 'In Edwin Hutchins’s classic field study *"How a Cockpit Remembers Its Speeds"* (1995), what acts as the cognitive memory system calculating safe landing flaps?',
    options: [
      'Strictly the solo pilot’s isolated prefrontal cortex working memory.',
      'A **distributed socio-technical cognitive system** spanning pilots’ verbal callouts, physical airspeed **"bugs"** clipped onto dial rims, paper speed-cards, and cross-checking instruments.',
      'An external notebook carried solely by passengers in coach.',
      'An automatic autopilot that forbids human pilots from touching dials.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hutchins’ *Distributed Cognition* (a key empirical cousin of Extended Mind) showed that no single pilot holds all weight-to-flap airspeed calculations in unaided working memory—physical movable "speed bugs" on the airspeed indicator externalize critical landing thresholds across the cockpit crew.',
    teachingTakeaway:
      'Airspeed bugs + speed cards + crew cross-talk = cognition distributed across people and physical cockpit displays.',
    distractorAnalysis: {
      0: {
        trapName: 'Solo-Brain Bias',
        whyTempting: 'Traditional psychology tests one skull at a time.',
        refutation: 'Hutchins proved the *unit of cognitive analysis* in aviation is the whole crew-plus-cockpit.',
      },
      2: {
        trapName: 'Absurd Scenario',
        whyTempting: 'Mentions notebooks.',
        refutation: 'Passengers play no role in flight-deck flap speed memory.',
      },
      3: {
        trapName: 'Passive Pilot Myth',
        whyTempting: 'Modern fly-by-wire.',
        refutation: 'Hutchins studied active McDonnell Douglas MD-80 pilots setting mechanical bugs manually.',
      },
    },
  },
  {
    id: 'c4e-q145',
    number: 145,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Epistemic Action vs. Pragmatic Action Diagnostic',
    sourceAnchor: 'Kirsh & Maglio (1994)',
    stem: 'Which everyday behavior is the clearest example of a pure **epistemic action** in Kirsh and Maglio’s (1994) sense?',
    options: [
      'Swallowing a bite of food to relieve hunger.',
      'Physically rearranging Scrabble tiles on your wooden rack solely to let visual pattern-matching spot hidden seven-letter words faster.',
      'Hammering a nail straight into a bookshelf plank to hold books.',
      'Jogging three miles to improve cardiovascular endurance.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Shuffling Scrabble tiles on your rack earns zero board points (zero pragmatic progress toward the game’s physical goal)—yet it dramatically lowers internal combinatorial search cost by leveraging fast visual word-recognition.',
    teachingTakeaway:
      'Zero direct progress toward physical goal + major internal computation savings = pure Epistemic Action.',
    distractorAnalysis: {
      0: {
        trapName: 'Pragmatic Biological Action',
        whyTempting: 'Everyday behavior.',
        refutation: 'Eating directly accomplishes the biological goal of nutrition.',
      },
      2: {
        trapName: 'Pragmatic Construction',
        whyTempting: 'Tool use.',
        refutation: 'Hammering physically builds the shelf—pragmatic progress toward the physical artifact.',
      },
      3: {
        trapName: 'Pragmatic Exercise',
        whyTempting: 'Bodily action.',
        refutation: 'Directly achieves physical fitness, not simplifying cognitive search.',
      },
    },
  },
  {
    id: 'c4e-q146',
    number: 146,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Kirsh’s "Intelligent Use of Space"',
    sourceAnchor: 'David Kirsh, "The Intelligent Use of Space" (Artificial Intelligence, 1995)',
    stem: 'In David Kirsh’s *"The Intelligent Use of Space"* (1995), how do chefs, mechanics, and assembly workers use spatial layout on workbenches as cognitive machinery?',
    options: [
      'They scatter tools randomly to maximize mental search effort.',
      'They arrange ingredients/screws spatially in **order of future execution** or **clustered equivalence groups** to simplify choice, constrain error, and off-load memory of "what comes next" directly onto tabletop geometry.',
      'They close their eyes and ignore spatial layout completely.',
      'They convert kitchen counters into electronic silicon RAM.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of *mise en place* in a kitchen or laying disassembled watch screws left-to-right in removal order! Spatial arrangement encodes temporal sequence and functional roles externally, slashing working-memory errors without inner rehearsal.',
    teachingTakeaway:
      'Lining up screws in removal order turns 2D tabletop space into an external sequential memory register.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Optimization Myth',
        whyTempting: 'None.',
        refutation: 'Experts carefully *structure* space to eliminate choice entropy.',
      },
      2: {
        trapName: 'Sensory Deprivation Nonsense',
        whyTempting: 'None.',
        refutation: 'Visual and haptic pickup from structured layouts is essential.',
      },
      3: {
        trapName: 'Tech Literalism',
        whyTempting: 'RAM metaphor.',
        refutation: 'Tabletops remain wooden or steel surfaces encoding spatial order analogically.',
      },
    },
  },
  {
    id: 'c4e-q147',
    number: 147,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Adams & Aizawa: "Transcranialism Is Contingently False"',
    sourceAnchor: 'Frederick Adams & Kenneth Aizawa, The Bounds of Cognition (2008), Ch. 2',
    stem: 'Why do Adams and Aizawa insist their opposition to Otto’s notebook is **contingent empirical internalism** rather than *a priori* "skull-chauvinism"?',
    options: [
      'Because they prove analytically by pure logic that nothing outside bone could ever think.',
      'Because they grant it is *nomologically possible* for transcranial silicon prosthetics or alien neural loops to satisfy the Mark of the Cognitive—while arguing *as a matter of contingent earthly fact*, pens, notebooks, and Tetris screens fail non-derived content and cognitive-law profiles.',
      'Because they think Otto’s notebook actually *is* part of his mind on Tuesdays.',
      'Because they believe skull bone generates consciousness magnetically.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A crucial dialectical nuance! Adams & Aizawa explicitly dodge the "bio-chauvinist" label by saying: if you attach an external silicon cortex running real non-derived cognitive processes outside the skull, *sure*, mind extends—it’s just that paper notebooks don’t qualify!',
    teachingTakeaway:
      'Adams & Aizawa allow *possible* transcranial cognition—denying only that *actual* everyday notebooks meet their Mark of the Cognitive.',
    distractorAnalysis: {
      0: {
        trapName: 'A Priori Caricature',
        whyTempting: 'Clark accuses critics of bio-chauvinism.',
        refutation: 'Adams & Aizawa explicitly reject *necessary/a priori* skull boundaries.',
      },
      2: {
        trapName: 'Absurd Concession',
        whyTempting: 'None.',
        refutation: 'They consistently deny notebook extension.',
      },
      3: {
        trapName: 'Physical Nonsense',
        whyTempting: 'Skull border.',
        refutation: 'Skull bone has zero special cognitive magnetic powers.',
      },
    },
  },
  {
    id: 'c4e-q148',
    number: 148,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Adams & Aizawa’s "Motley Crew" / Natural Kind Objection',
    sourceAnchor: 'Adams & Aizawa (2001, 2008); Rupert (2004)',
    stem: 'What is the **"Motley Crew" (Cognitive-Law Fragmentation) Objection** raised by Adams, Aizawa, and Rupert against Extended Mind?',
    options: [
      'That cognitive scientists dress too casually in laboratories.',
      'That lumping neural memory traces (which obey spacing, primacy/recency, and spreading-activation laws) together with paper notebooks (governed by optical glare and ink physics) destroys unified scientific **natural kinds** capable of supporting clean psychological laws.',
      'That Otto had too many messy handwriting fonts in his notebook.',
      'That multiple realizability is mathematically false.',
    ],
    correctIndex: 1,
    correctExplanation:
      'If psychology seeks unified causal regularities (e.g., forgetting curves, interference), mixing organic hippocampal consolidation with pen-and-paper optics creates a heterogeneous *motley* set lacking shared causal mechanisms—so science should keep brain and notebook analytically separate.',
    teachingTakeaway:
      'Internalists warn: gluing neurons and ink together produces a messy *motley crew* that ruins psychological law-making.',
    distractorAnalysis: {
      0: {
        trapName: 'Silly Pun',
        whyTempting: '"Motley crew."',
        refutation: 'Philosophical term for heterogeneous, non-natural-kind groupings.',
      },
      2: {
        trapName: 'Story Invention',
        whyTempting: 'Otto’s notebook.',
        refutation: 'The objection applies even to pristine typed notebooks.',
      },
      3: {
        trapName: 'Suite 01 Drift',
        whyTempting: 'Fodor’s "Special Sciences" defends MR.',
        refutation: 'In fact, Rupert turns *Fodor’s* natural-kind argument *against* overly heterogeneous extended kinds!',
      },
    },
  },
  {
    id: 'c4e-q149',
    number: 149,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Clark’s "Memento’s Revenge" & Systems-Level Natural Kinds',
    sourceAnchor: 'Andy Clark, Supersizing the Mind (2008); John Sutton (2010)',
    stem: 'How do Andy Clark and Second-Wave theorists answer the **"Motley Crew"** objection that brain + notebook fails to form a unified natural kind?',
    options: [
      'By conceding cognitive science should give up seeking any causal generalizations.',
      'By arguing science routinely studies unified **heterogeneous composite systems** (like an eagle’s feathers + muscles + aerodynamic air currents, or a human + calculator hybrid) whose *emergent system-level generalizations* cannot be captured without including the external loop.',
      'By claiming paper obeys identical biochemical LTP decay as hippocampal CA1.',
      'By banning experimental memory studies.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Physiology doesn’t throw away "the circulatory system" because heart valves, elastic arteries, and liquid plasma obey different local physics! Likewise, **hybrid cognitive systems** (like *literate math calculation* or *expert Tetris play*) exhibit robust system-level regularities precisely across dissimilar neural and external parts.',
    teachingTakeaway:
      'Science studies *functional hybrid systems* (like heart + blood + vessels) all the time—component heterogeneity doesn’t kill natural kinds!',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Science Capitulation',
        whyTempting: 'Postmodernism.',
        refutation: 'Clark & Sutton insist Extended Cognitive Science *discovers* stronger empirical regularities.',
      },
      2: {
        trapName: 'False Identity',
        whyTempting: 'Wave-1 similarity caricature.',
        refutation: 'Wave 2 explicitly celebrates differences between neural wetware and durable ink.',
      },
      3: {
        trapName: 'Absurd Distractor',
        whyTempting: 'None.',
        refutation: 'Both camps champion rigorous memory experiments.',
      },
    },
  },
  {
    id: 'c4e-q150',
    number: 150,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Preston’s "Of Marigold Beer" & Cognitive Bloat Worries',
    sourceAnchor: 'Beth Preston (2010); Andy Clark (2008); Robert Rupert (2004)',
    stem: 'What classic **Cognitive Bloat** dilemma arises if an Extended Mind theorist loosens *Trust & Glue* too far?',
    options: [
      'Notebooks become too physically heavy to fit inside coat pockets.',
      'Your mind explodes absurdly to encompass every unread fact in Wikipedia, the Yellow Pages, or a distant library book you *could* look up, attributing millions of absurd "unconscious beliefs" to you.',
      'Your brain swells physically against the cranium.',
      'You forget your own name whenever Wi-Fi disconnects.',
    ],
    correctIndex: 1,
    correctExplanation:
      'If easy access via smartphone search sufficed by itself, then simply owning an internet-connected phone would mean you *currently believe* every obscure population statistic in Wikipedia! Strict Trust & Glue (habitual invocation + automatic endorsement + deep integration) keeps Cognitive Bloat at bay.',
    teachingTakeaway:
      'Without tight Trust & Glue filters, Google turns every smartphone owner into an absurdly omniscient "Extended Mind."',
    distractorAnalysis: {
      0: {
        trapName: 'Physical Weight Literalism',
        whyTempting: '"Bloat."',
        refutation: 'Cognitive bloat refers to over-attributing mental states, not physical mass.',
      },
      2: {
        trapName: 'Medical Confusion',
        whyTempting: 'Cerebral edema.',
        refutation: 'Metaphorical bloat of cognitive ontology, not brain swelling.',
      },
      3: {
        trapName: 'Exaggerated Dependency',
        whyTempting: 'Digital amnesia.',
        refutation: 'Disconnecting from Google doesn’t erase autobiographical self-knowledge.',
      },
    },
  },
  {
    id: 'c4e-q151',
    number: 151,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Clark’s "Omission / Organism-Centered" Qualification',
    sourceAnchor: 'Andy Clark, Supersizing the Mind (2008), Ch. 6 ("HIPPO" / Organism-Centered Cognition)',
    stem: 'In *Supersizing the Mind* (2008), how does Andy Clark preserve a special central role for the biological brain *without* retreating to internalism?',
    options: [
      'He declares the biological brain irrelevant and claims Otto’s notebook is the sole boss.',
      'He defends **Organism-Centered (not Organism-Bound) Cognition**: the biological brain remains the core *recruiting and coordinating hub* that soft-assembles temporary coalitions of neural, bodily, and external artifacts to solve problems.',
      'He restricts Extended Mind solely to brain-in-a-vat simulations.',
      'He concedes Rupert’s HEMC is completely indistinguishable from HEC.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Clark draws a razor-sharp line between **organism-bound** (trapped inside skin/skull) and **organism-centered** (anchored by a persistent biological nervous system that dynamically *recruits* external loops as genuine problem-solving parts). Thus HEC never denies the brain’s unique orchestrating role!',
    teachingTakeaway:
      'Organism-centered ≠ organism-bound: the biological brain is the *conductor*, while external tools join the *orchestra*.',
    distractorAnalysis: {
      0: {
        trapName: 'Brain-Denial Straw-Man',
        whyTempting: 'Anti-internalist rhetoric.',
        refutation: 'Clark never denies the brain’s indispensable central coordinating role.',
      },
      2: {
        trapName: 'Internalist Reversal',
        whyTempting: 'None.',
        refutation: 'Brain-in-a-vat simulations exclude external artifacts altogether.',
      },
      3: {
        trapName: 'False Truce',
        whyTempting: 'Both sound moderate.',
        refutation: 'Clark explicitly rejects Rupert’s skull boundary while honoring the brain’s recruiting centrality.',
      },
    },
  },
  {
    id: 'c4e-q152',
    number: 152,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Menary’s Four Classes of Cognitive Practices',
    sourceAnchor: 'Richard Menary, Cognitive Integration (2007)',
    stem: 'In Richard Menary’s **Cognitive Integration**, what transforms a physical external mark (like a written mathematical equation or musical score) from inert ink into part of a cognitive process?',
    options: [
      'Burning incense beside the desk.',
      'The agent’s **bodily manipulative practices** governed by public **cognitive norms** (transforming, aligning, annotating, and re-reading external vehicles in disciplined coordination with neural routines).',
      'Embedding biological astrocytes directly inside the paper.',
      'Purely passive staring without motor or attentional engagement.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Menary rejects naive "coupling" and centers **manipulation of vehicles**: writing equations, crossing out canceled factors, or sketching free-body diagrams follows learned *cognitive norms* that couple bodily action and external media into hybrid problem-solving.',
    teachingTakeaway:
      'Norm-governed bodily manipulation turns inert paper marks into live cognitive vehicles.',
    distractorAnalysis: {
      0: {
        trapName: 'Ritualistic Nonsense',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
      2: {
        trapName: 'Biological Absurdity',
        whyTempting: 'None.',
        refutation: 'Paper remains strictly non-biological.',
      },
      3: {
        trapName: 'Passive Contradiction',
        whyTempting: 'Observation.',
        refutation: 'Menary stresses *active transformative manipulation*, not passive gazing.',
      },
    },
  },
  {
    id: 'c4e-q153',
    number: 153,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Sutton’s Critique of "Parity" via Memory Blending vs. Archival Stability',
    sourceAnchor: 'John Sutton (2010), "Exograms and Interdisciplinary Cognitive Science"',
    stem: 'Why does John Sutton (2010) argue that **Otto’s notebook** would actually be *worse* for Otto if it operated identically to Inga’s biological memory (**Parity**)?',
    options: [
      'Because Inga’s biological memory works strictly on magnetic tape.',
      'Because biological *engrams* constantly reconstruct, blur, and blend emotionally over time—whereas Otto needs his notebook specifically *because* external **exograms** stay static, discrete, and distortion-resistant across Alzheimer’s decay!',
      'Because biological brains have zero emotional influence on recall.',
      'Because Otto’s notebook deletes entries every night at midnight.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sutton’s Wave-2 insight flips Parity on its head: biological memory isn’t a literal filing cabinet—it’s reconstructive and plastic. An external *exogram* helps Otto (and healthy scientists alike!) precisely by supplying *non-biological* static stability that complements squishy neural association.',
    teachingTakeaway:
      'If paper worked just like biological neurons, it would forget and confabulate too—its *un-brainlike stability* is why we extend into it!',
    distractorAnalysis: {
      0: {
        trapName: 'Tech Metaphor Error',
        whyTempting: 'Old memory metaphors.',
        refutation: 'Biological memory is reconstructive synaptic plasticity, not magnetic tape.',
      },
      2: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'Cool rationality.',
        refutation: 'Affect and current context heavily reshape biological recall.',
      },
      3: {
        trapName: 'Story Distortion',
        whyTempting: 'None.',
        refutation: 'Permanent ink persistence is the notebook’s defining advantage.',
      },
    },
  },
  {
    id: 'c4e-q154',
    number: 154,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Sprevak’s "Martian / Over-Liberal Parity" Dilemma',
    sourceAnchor: 'Mark Sprevak, "Extended Cognition and Functionalism" (Journal of Philosophy, 2009)',
    stem: 'What philosophical dilemma did Mark Sprevak (2009) pose by noting that Clark & Chalmers’ **Parity Principle** relies on coarse-grained functionalism?',
    options: [
      'Coarse-grained functionalism is too *restrictive* and proves even humans lack minds.',
      'If functionalism is pitched coarsely enough to welcome Otto’s paper notebook despite internal mechanistic differences from neurons, then by parity even **briefly picking up a reference book or running an ink-pen calculator** risks qualifying—threatening Cognitive Bloat unless non-functionalist constraints are added.',
      'Martians cannot use paper notebooks because Mars lacks trees.',
      'Sprevak proved Adams & Aizawa actually endorse Extended Mind.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sprevak’s sharp 2009 paper squeezed HEC from inside functionalism: if you make the functional grain *too fine*, Otto fails Parity (paper ≠ synapses); if you make it *coarse enough* for Otto to pass, then checking an encyclopedia app in your pocket (imagined as a slow-access Martian brain module!) also passes Parity, unleashing Cognitive Bloat!',
    teachingTakeaway:
      'Sprevak’s Functionalist Squeeze: fine grain excludes Otto; coarse grain invites Cognitive Bloat (Martian-module encyclopedias).',
    distractorAnalysis: {
      0: {
        trapName: 'Direction Error',
        whyTempting: 'Block’s China Brain critiques liberalism too.',
        refutation: 'Sprevak worries coarse Parity is *too liberal* (inclusive), not too chauvinistic.',
      },
      2: {
        trapName: 'Literal Astronomy Joke',
        whyTempting: 'Sprevak mentions Martians (Lewis’s Martian pain!).',
        refutation: '"Martian intuition" refers to conceivable alien cognitive architectures (e.g., an alien whose innate skull memory works slowly like a lookup book).',
      },
      3: {
        trapName: 'Camp Reversal',
        whyTempting: 'None.',
        refutation: 'Adams & Aizawa remain strict internalists.',
      },
    },
  },
  {
    id: 'c4e-q155',
    number: 155,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Sterelny’s Apprentice Learning & Toolkits',
    sourceAnchor: 'Kim Sterelny, The Evolved Apprentice (MIT Press, 2012)',
    stem: 'Why does Kim Sterelny (*The Evolved Apprentice*, 2012) emphasize **intergenerational cognitive scaffolding** (craft workshops, navigation schools, structured practice materials) over solitary adult tool use?',
    options: [
      'Because adult humans lose all capacity to learn new skills after age twelve.',
      'Because human cognitive evolution relies heavily on *cumulative cultural niche construction*—engineering reliable developmental environments that transmit fragile, hard-won complex skills across generations via guided apprenticeship.',
      'Because apprentices only copy innate genetic reflexes.',
      'Because Sterelny denies written notebooks exist.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sterelny argues high-bandwidth human cognition isn’t solely an innate brain upgrade; adults deliberately *organize the apprentice’s physical and social workspace* (graded tasks, jig templates, error correction) so young minds master techniques impossible to reinvent alone.',
    teachingTakeaway:
      'Humans engineer training environments (*cognitive niches*) so complex skills accumulate reliably across generations.',
    distractorAnalysis: {
      0: {
        trapName: 'Critical Period Exaggeration',
        whyTempting: 'Phonology has early sensitivity.',
        refutation: 'Adult apprenticeship continues robustly throughout life.',
      },
      2: {
        trapName: 'Genetic Reduction',
        whyTempting: 'Evolutionary title.',
        refutation: 'Sterelny stresses *non-genetic cumulative cultural inheritance* alongside biology.',
      },
      3: {
        trapName: 'Absurd Denial',
        whyTempting: 'None.',
        refutation: 'Sterelny explicitly situates private notebooks as one extreme corner of cultural scaffolding.',
      },
    },
  },
  {
    id: 'c4e-q156',
    number: 156,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Legal & Moral Stakes of Extended Mind (Levy, Carter & Palermos)',
    sourceAnchor: 'Neil Levy (2007); J. Adam Carter & S. Orestis Palermos (2016, "Is Having Your Computer Compromised a Personal Assault?")',
    stem: 'What striking legal and ethical implication did Carter and Palermos (2016) draw if smartphones or assistive notebooks genuinely satisfy Extended Mind criteria?',
    options: [
      'Destroying someone’s phone should carry zero legal penalty.',
      'Maliciously tampering with or hacking a deeply integrated extended-mind device (like altering Otto’s notebook or compromising a closely coupled personal cognitive device) isn’t merely property vandalism—it functionally approaches **assault on the person’s mind/agency**!',
      'Notebooks should automatically gain independent voting rights in elections.',
      'All smartphone users become legally exempt from criminal responsibility.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Neil Levy (2007) coined the *Parity of Ethical Concern*: if destroying a portion of someone’s brain counts as severe personal battery, then deliberately corrupting an equivalently integrated extended cognitive resource (Otto’s notebook or neural-coupled prosthesis) warrants moral protection akin to bodily/mental integrity rather than mere USD 50 paper damage.',
    teachingTakeaway:
      'If mind extends into deeply integrated prosthetics/notebooks, sabotaging those artifacts threatens *mental assault*, not trivial property damage.',
    distractorAnalysis: {
      0: {
        trapName: 'Direction Inversion',
        whyTempting: 'Property skepticism.',
        refutation: 'Extended Mind *raises* moral/legal seriousness of tampering, rather than lowering it.',
      },
      2: {
        trapName: 'Agency Misattribution',
        whyTempting: 'Conflates extended *part* with standalone *person*.',
        refutation: 'A notebook is part of *Otto’s* agency, not a separate voting citizen!',
      },
      3: {
        trapName: 'Legal Exculpation Leap',
        whyTempting: 'Responsibility debates.',
        refutation: 'Extended Mind typically *expands* responsibility across extended acts rather than erasing accountability.',
      },
    },
  },
  {
    id: 'c4e-q157',
    number: 157,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Extended Epistemology: Pritchard & Clark on Extended Knowledge',
    sourceAnchor: 'J. Adam Carter, Andy Clark, Jesper Kallestrup, S. Orestis Palermos & Duncan Pritchard (2018)',
    stem: 'In **Extended Epistemology** (Pritchard, Clark, Palermos), when does consulting an external tool like a smartphone or notebook yield genuine **extended knowledge** rather than mere lucky guessing?',
    options: [
      'Whenever the user blindly guesses without ever checking reliability.',
      'When the external resource is integrated via **bidirectional feedback loops** into the agent’s **cognitive character/epistemic virtues**—exercising appropriate background vigilance against malfunction rather than passive epistemic dependence.',
      'Only when the smartphone lacks internet connectivity.',
      'Never; virtue epistemology forbids all external instruments including eyeglasses.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Duncan Pritchard and Orestis Palermos bridge Virtue Epistemology and Extended Mind: if you check a reliable compass or integrated notebook as part of stable, competently monitored cognitive habits (so you would notice glaring inconsistencies), true belief is *creditable to your extended cognitive agency*.',
    teachingTakeaway:
      'Virtue epistemology + Extended Mind = extended knowledge requires *competently integrated* tool-use, not blind luck.',
    distractorAnalysis: {
      0: {
        trapName: 'Gettier / Epistemic Luck Trap',
        whyTempting: 'True belief ≠ knowledge.',
        refutation: 'Blind guessing fails epistemic credit and safety conditions.',
      },
      2: {
        trapName: 'Arbitrary Constraint',
        whyTempting: 'Offline tools seem safer.',
        refutation: 'Connectivity doesn’t preclude knowledge if monitored reliably (e.g., trusted scientific instruments).',
      },
      3: {
        trapName: 'Straw-Man Purism',
        whyTempting: 'Virtue sounds strictly internal.',
        refutation: 'Galileo’s telescope and eyeglasses are textbook virtuous perceptual extensions.',
      },
    },
  },
  {
    id: 'c4e-q158',
    number: 158,
    tier: 'Basic',
    subfield: 'extended-embedded-mind',
    topic: 'Shifting Between Extended, Embedded, and Brainbound Examples',
    sourceAnchor: 'Clark & Chalmers (1998); Rupert (2009); Sterelny (2010)',
    stem: 'Which artifact below *best* passes Clark and Chalmers’ original **Trust & Glue** criteria for Otto-style **Extended Belief**?',
    options: [
      'A random anonymous blog post you glance at once skeptically and decide to double-check in three encyclopedias.',
      'A constantly carried, personalized memory-prosthetic notebook/app that an impaired patient uses automatically and unhesitatingly every hour to guide daily navigation.',
      'A dusty dictionary locked in a library across town.',
      'An advertisement billboard you pass once on a highway.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Only the personalized, constantly available, automatically endorsed, effortlessly accessed resource satisfies all core Trust & Glue filters—the other three fail constancy, accessibility, and/or automatic endorsement.',
    teachingTakeaway:
      'Always test constancy + easy access + automatic endorsement together before claiming Extended Belief.',
    distractorAnalysis: {
      0: {
        trapName: 'Skepticism Failure',
        whyTempting: 'Digital information.',
        refutation: 'Double-checking skeptically explicitly violates *automatic endorsement* and *constancy*.',
      },
      2: {
        trapName: 'Availability Failure',
        whyTempting: 'Dictionaries are reliable.',
        refutation: 'Locked across town fails *constant availability* and *easy access*.',
      },
      3: {
        trapName: 'Fleeting Exposure Failure',
        whyTempting: 'Visible text.',
        refutation: 'A passing billboard fails constancy, trust, and bidirectional personal integration.',
      },
    },
  },
  {
    id: 'c4e-q159',
    number: 159,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Clark’s "Individualistic" vs. "Socially Extended" Mind',
    sourceAnchor: 'Clark & Chalmers (1998), Section 5; Gallagher (2013, "The Socially Extended Mind")',
    stem: 'In Section 5 of *"The Extended Mind"* (1998), how do Clark and Chalmers evaluate **Socially Extended Cognition** (whether another person—such as a spouse or waiter—can constitute part of your mind)?',
    options: [
      'They declare it metaphysically impossible for another human to satisfy Trust & Glue.',
      'They suggest **yes, in principle**: in deeply interdependent relationships (a waiter knowing your usual order, or a tightly coupled couple relying automatically on each other’s recall), other people can satisfy Trust & Glue and extend cognition socially—expanded later by Gallagher (2013) to legal/institutional systems.',
      'They claim telepathy between strangers proves everyone shares one mind.',
      'They restrict social extension exclusively to insects.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Right at the close of their 1998 paper, Clark & Chalmers ask: *"Could my mental states be partly constituted by the states of other thinkers?"*—answering *"We see no reason why not, in an unusually interdependent couple!"* Shaun Gallagher (2013) later broadened this to *institutional* cognitive extension (courts, legal tools).',
    teachingTakeaway:
      'Even in 1998, Clark & Chalmers openly left the door ajar for *socially* extended minds across tightly coupled partners.',
    distractorAnalysis: {
      0: {
        trapName: 'Over-Narrow Reading',
        whyTempting: 'Otto’s notebook is solo.',
        refutation: 'Section 5 explicitly affirms social extension in principle.',
      },
      2: {
        trapName: 'Mystical Leap',
        whyTempting: 'Group mind.',
        refutation: 'Requires observable behavioral Trust & Glue coupling, never telepathy.',
      },
      3: {
        trapName: 'Swarm Distractor',
        whyTempting: 'Ant colonies.',
        refutation: 'Clark & Chalmers discuss human couples and waiters specifically.',
      },
    },
  },
  {
    id: 'c4e-q160',
    number: 160,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Gallagher’s Critique of Parity & "Socially Extended Institutions"',
    sourceAnchor: 'Shaun Gallagher, "The Socially Extended Mind" (Cognitive Systems Research, 2013)',
    stem: 'What cautionary critique does Shaun Gallagher (2013) aim at Clark & Chalmers’ **mental-state-centric Parity** when analyzing legal courts or scientific institutions as **mental institutions**?',
    options: [
      'Institutions contain zero physical buildings or files.',
      'Focusing narrowly on whether a notebook mimics an *individual belief* misses how public **normative institutions** (contracts, legal precedent, scientific peer review) enable cognitive operations (*legal judgment, collective verification*) that *cannot exist inside any individual skull at all*!',
      'Legal systems run purely on instinct without documents.',
      'Courts should replace judges with Tetris screens.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice the deep convergence with Wave 2: Parity asks "would this count if done in the head?"—yet nobody can execute *collective scientific peer review* or *jury deliberation* inside one skull! Institutional external tools *create wholly new cognitive capacities* rather than copying inner ones.',
    teachingTakeaway:
      'Mental institutions (law, science, contracts) don’t imitate inner neurons—they generate cognitive operations impossible inside solo brains.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Denial',
        whyTempting: 'None.',
        refutation: 'Institutions rely concretely on statutes, archives, and rituals.',
      },
      2: {
        trapName: 'Empirical Nonsense',
        whyTempting: 'None.',
        refutation: 'Law is paradigmatically document- and precedent-driven.',
      },
      3: {
        trapName: 'Facetious Distractor',
        whyTempting: 'Tetris.',
        refutation: 'Obviously unrelated.',
      },
    },
  },
  {
    id: 'c4e-q161',
    number: 161,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Clark’s "Parity Is a Heuristic, Not an Identity Claim"',
    sourceAnchor: 'Andy Clark, Supersizing the Mind (2008), Ch. 4–5',
    stem: 'How did Andy Clark clarify the role of the **Parity Principle** in 2008 after critics attacked it for allegedly demanding paper mimic neurons?',
    options: [
      'He argued Parity literally requires notebooks to emit action potentials.',
      'He clarified Parity was never a demand for *fine-grained mechanistic similarity* between tools and wet brains, but an **anti-bio-chauvinist intuition pump** asking us to ignore skin/skull location when evaluating systemic cognitive contributions.',
      'He replaced Parity with Rupert’s HEMC.',
      'He restricted Parity solely to visual perception.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Clark explained that critics misread "would we recognize it inside the head?" as requiring biological *isomorphism*. In fact, if a *tiny alien silicon memory chip* inside your head worked cleanly without obeying human forgetting curves, we’d still call it cognitive—Parity simply demands location-neutrality!',
    teachingTakeaway:
      'Parity doesn’t mean "tools act just like squishy neurons"—it means "don’t disqualify a functional process just because it sits outside bone."',
    distractorAnalysis: {
      0: {
        trapName: 'Bio-Literalism',
        whyTempting: 'None.',
        refutation: 'Action potentials are biological hardware details, not functional parity.',
      },
      2: {
        trapName: 'Camp Capitulation',
        whyTempting: 'None.',
        refutation: 'Clark continually distinguishes HEC from Rupert’s HEMC.',
      },
      3: {
        trapName: 'Scope Error',
        whyTempting: 'Perception.',
        refutation: 'Otto’s notebook concerns standing memory/belief, not vision alone.',
      },
    },
  },
  {
    id: 'c4e-q162',
    number: 162,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Cognitive Offloading vs. Extended Mind (Risko & Gilbert)',
    sourceAnchor: 'Evan F. Risko & Sam J. Gilbert, "Cognitive Offloading" (Trends in Cognitive Sciences, 2016)',
    stem: 'In experimental psychology (*Risko & Gilbert*, 2016), what is **cognitive offloading**, and how does it relate neutrally to the HEC vs. HEMC debate?',
    options: [
      'Offloading means permanently deleting all long-term memories.',
      'Offloading is the use of **physical action** (writing reminders, tilting one’s head to read rotated text, setting alarms) to alter information-processing demands of a task—empirically measurable via behavioral tradeoffs, while remaining *metaphysically neutral* between HEC and HEMC.',
      'Offloading proves external tools are strictly non-cognitive.',
      'Offloading proves every smartphone user is telepathic.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Risko & Gilbert gave experimentalists a clean, non-ideological operational term: *cognitive offloading* ("intention offloading," tilting head rather than mentally rotating). Both Extended (Clark) and Embedded (Rupert) researchers study offloading mechanisms intensely while disputing their metaphysical boundary label!',
    teachingTakeaway:
      'Cognitive offloading is the shared empirical science of delegating cognitive work to body/world—prior to the metaphysical HEC vs. HEMC fight.',
    distractorAnalysis: {
      0: {
        trapName: 'Amnesia Conflation',
        whyTempting: 'Digital amnesia worries.',
        refutation: 'Offloading reduces immediate internal load without erasing memory capacity automatically.',
      },
      2: {
        trapName: 'Internalist Bias',
        whyTempting: 'Sounds like "leaving real cognition inside."',
        refutation: 'Risko & Gilbert explicitly keep offloading neutral as an empirical umbrella.',
      },
      3: {
        trapName: 'Absurd Distractor',
        whyTempting: 'None.',
        refutation: 'Unrelated.',
      },
    },
  },
  {
    id: 'c4e-q163',
    number: 163,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Gilbert’s Intention Offloading & Metacognitive Calibration',
    sourceAnchor: 'Sam J. Gilbert (2015); Risko & Gilbert (2016)',
    stem: 'What determines whether human experimental participants choose to **offload** reminders externally (e.g., dragging icons onto a screen edge) rather than relying on internal biological prospective memory?',
    options: [
      'Pure random coin flips unrelated to confidence.',
      '**Metacognitive confidence** alongside perceived effort cost: people offload more when internal confidence is *low* or task load is high—yet paradoxically often exhibit **over-offloading** even when internal memory would suffice, driven by skewed effort illusions.',
      'Biological memory is always 100% confident.',
      'Only people over age 70 ever set reminders.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gilbert’s intention-offloading experiments show metacognition governs the inner-vs.-outer boundary dynamically: low internal confidence predicts higher external reminder-setting, yet subjective cognitive effort bias makes people offload even trivial tasks when an easy external tool exists.',
    teachingTakeaway:
      'Metacognitive confidence steers when brains delegate to external tools—though effort bias often triggers unnecessary over-offloading.',
    distractorAnalysis: {
      0: {
        trapName: 'Randomness Error',
        whyTempting: 'Noise.',
        refutation: 'Offloading rates track metacognitive confidence systematically.',
      },
      2: {
        trapName: 'Overconfidence Myth',
        whyTempting: 'None.',
        refutation: 'Participants monitor uncertainty continuously.',
      },
      3: {
        trapName: 'Age Bias Error',
        whyTempting: 'Otto has Alzheimer’s.',
        refutation: 'Healthy university students exhibit strong intention offloading on iPads/computers.',
      },
    },
  },
  {
    id: 'c4e-q164',
    number: 164,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Donald’s Three Evolutionary Cognitive Stages (Episodic, Mimetic, Mythic, Theoretic)',
    sourceAnchor: 'Merlin Donald, Origins of the Modern Mind (1991)',
    stem: 'In Merlin Donald’s evolutionary framework (1991), which late cultural transition unlocked **theoretic culture** and exploded human cognitive capacity beyond biological cranial volume?',
    options: [
      'Doubling human skull size by 500% in the last 3,000 years.',
      'The invention of **External Symbolic Storage (exograms)**—writing, mathematical notation, tally systems, and visual diagrams—allowing collective accumulation and analytical scrutiny outside individual brains.',
      'Eliminating spoken language completely.',
      'Transitioning from bipedalism back to quadrupedal walking.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Human brain size barely changed—or even shrank slightly—over the past 10,000 years, yet cognitive power skyrocketed! Donald showed **exographic external symbolic storage** transformed biology’s episodic/mimetic/mythic stages into cumulative *theoretic* science.',
    teachingTakeaway:
      'Brains didn’t grow bigger for modern science—*exograms* gave stationary brains an unlimited external workspace.',
    distractorAnalysis: {
      0: {
        trapName: 'Anatomical Falsehood',
        whyTempting: 'Brain evolution.',
        refutation: 'Homo sapiens cranial capacity peaked ~30,000+ years ago long before literacy and science.',
      },
      2: {
        trapName: 'Absurd Reversal',
        whyTempting: 'Writing supplements speech.',
        refutation: 'Mythic oral language underpins and co-exists with theoretic exograms.',
      },
      3: {
        trapName: 'Nonsensical Evolution',
        whyTempting: 'None.',
        refutation: 'Completely false.',
      },
    },
  },
  {
    id: 'c4e-q165',
    number: 165,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Chalmers’ Foreword to *Supersizing the Mind* & Extended Consciousness',
    sourceAnchor: 'David Chalmers, Foreword to Supersizing the Mind (2008); Andy Clark (2009)',
    stem: 'Where do co-authors **David Chalmers** and **Andy Clark** diverge subtly in their later work following *"The Extended Mind"* (1998)?',
    options: [
      'Chalmers rejects consciousness altogether; Clark defends Cartesian substance dualism.',
      'Chalmers remains cautiously open (or sympathetic via sensorimotor/iPhone thought experiments) to the possibility that **phenomenal consciousness** might also extend in special cases, whereas Clark (2009) argues high-bandwidth temporal synchrony likely keeps consciousness **in the head**.',
      'Clark argues Otto’s notebook is an illusion; Chalmers says Inga is a robot.',
      'Neither author discusses consciousness anywhere after 1998.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In his 2008 Foreword ("The Extended Mind: Ten Years On"), Chalmers playfully notes how his *iPhone* acts as part of his cognitive mind and presses Clark on why consciousness wouldn’t extend via fast implants/loops—prompting Clark’s classic 2009 bandwidth rebuttal *"Spreading the Joy?"*!',
    teachingTakeaway:
      'Co-authors split cleanly on consciousness: Clark keeps fast phenomenal binding brainbound; Chalmers (and Noë) remain more open.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Role Reversal',
        whyTempting: 'Chalmers discusses dualism!',
        refutation: 'Chalmers is famous for defending *phenomenal consciousness* as irreducible—never eliminating it—and Clark is a physicalist.',
      },
      2: {
        trapName: 'Fiction',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      3: {
        trapName: 'Chronology Error',
        whyTempting: 'None.',
        refutation: 'Both wrote extensively on extended consciousness in 2008–2019.',
      },
    },
  },
  {
    id: 'c4e-q166',
    number: 166,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Gertler’s Introspective-Access Critique of Otto',
    sourceAnchor: 'Brie Gertler, "Overextending the Mind?" (2007)',
    stem: 'What internalist objection did Brie Gertler (2007) press against treating Otto’s notebook entries as standing **beliefs** comparable to Inga’s?',
    options: [
      'Notebooks cannot fit in raincoats.',
      'In Inga’s case, retrieving her belief feels **phenomenologically immediate and introspectively transparent**, whereas Otto must perform an overt, fallible **perceptual act** (opening, scanning ink, squinting in light) subject to sensory occlusion—exposing a non-trivial asymmetry.',
      'Inga lacks any conscious awareness of her own beliefs.',
      'Otto never actually visits museums.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gertler argued that internal memory recall is introspectively direct and insulated from external lighting/vision failures, whereas Otto depends on brittle physical perception of paper. Extended Mind defenders reply that *dementia patients or blind people using tactile Braille* also experience varied retrieval friction without losing belief status.',
    teachingTakeaway:
      'Gertler tests Parity via *introspective immediacy vs. perceptual mediation*—forcing Clark to defend functional role over phenomenology.',
    distractorAnalysis: {
      0: {
        trapName: 'Trivial Practicality',
        whyTempting: 'Rain damages paper.',
        refutation: 'Gertler’s objection is epistemic/introspective, not meteorological.',
      },
      2: {
        trapName: 'Reversal',
        whyTempting: 'None.',
        refutation: 'Inga’s conscious recall of 53rd St. is Gertler’s paradigm of introspective immediacy.',
      },
      3: {
        trapName: 'Story Contradiction',
        whyTempting: 'None.',
        refutation: 'Walking to MoMA is the central action of the 1998 thought experiment.',
      },
    },
  },
  {
    id: 'c4e-q167',
    number: 167,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Wheeler’s "Cognition Without Content" & Extended Mind Tension',
    sourceAnchor: 'Michael Wheeler, Reconstructing the Cognitive World (2005); Hutto & Myin (2013)',
    stem: 'What philosophical tension arises when **Radical Enactivists (Hutto & Myin)** critique **Extended Mind (Clark & Chalmers)**?',
    options: [
      'Radical Enactivists say mind is strictly trapped inside bone.',
      'Hutto & Myin applaud Clark’s skull-breaking spirit yet argue Extended Mind *retains classical representationalism* ("Otto’s ink marks are *external belief-vehicles carrying content*"), whereas REC wants to purge basic representational vehicles entirely (*extensive*, not *extended*, mind)!',
      'Clark rejects all notebooks.',
      'Radical Enactivists defend Adams & Aizawa’s non-derived neural content.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A brilliant intra-4E distinction! Hutto & Myin distinguish **Extended Mind** ("cognition starts inside the skull and *stretches outward* into content-bearing vehicles like Otto’s ink") from **Extensive Mind** ("basic minds were *always* world-involving dynamic couplings without inner or outer contentful vehicles").',
    teachingTakeaway:
      'Extended Mind stretches representational vehicles outward from the brain; Radical Enactivism’s *Extensive Mind* drops basic vehicles altogether.',
    distractorAnalysis: {
      0: {
        trapName: 'Internalist Mislabeling',
        whyTempting: 'REC critiques HEC.',
        refutation: 'REC critiques HEC *from the radical left*, claiming HEC is still *too* representationalist!',
      },
      2: {
        trapName: 'Absurd Reversal',
        whyTempting: 'None.',
        refutation: 'Clark literally invented Otto’s notebook.',
      },
      3: {
        trapName: 'Total Foil Swap',
        whyTempting: 'Both attack Clark.',
        refutation: 'Adams & Aizawa posit *non-derived neural content*; REC denies basic neural content exists at all!',
      },
    },
  },
  {
    id: 'c4e-q168',
    number: 168,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Fingers, Abacus & Mental Arithmetic (Gestural/Externalized Number)',
    sourceAnchor: 'Frank & Barner (2012); Bender & Beller (2012); Menary (2007)',
    stem: 'How do studies of **mental abacus** experts (who wave fingers invisibly in air while rapidly multiplying 4-digit numbers—and lose accuracy if prevented from moving or visualizing the physical abacus bead grid!) illustrate *Second-Wave Cognitive Integration*?',
    options: [
      'They prove mental arithmetic relies solely on innate verbal grammar.',
      'They show an external *exogram* tool (the physical soroban abacus) becomes **cognitively integrated** via trained sensorimotor manipulation so deeply that even silent calculations recruit embodied visuospatial bead-sliding routines.',
      'They prove abacuses contain internal microchips.',
      'They refute Goldin-Meadow’s gesture findings.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Michael Frank and David Barner showed mental-abacus experts literally store digits across an embodied visuospatial bead-grid and use finger micro-gestures to track columns—blocking hand/spatial interference selectively crashes their multi-digit math while leaving verbal span intact!',
    teachingTakeaway:
      'External abacus rules become embodied visuomotor routines—showing exograms and brains co-adapt into unified hybrid practices.',
    distractorAnalysis: {
      0: {
        trapName: 'Verbal-Loop Reduction',
        whyTempting: 'Non-abacus Westerners often use verbal phonological rehearsal.',
        refutation: 'Frank & Barner proved verbal suppression barely affects mental-abacus pros, whereas *spatial-motor* tapping disrupts them!',
      },
      2: {
        trapName: 'Tech Nonsense',
        whyTempting: 'None.',
        refutation: 'Wooden bead sorobans have zero electronics.',
      },
      3: {
        trapName: 'Alliance Reversal',
        whyTempting: 'None.',
        refutation: 'Finger-abacus gestures strongly *confirm* Goldin-Meadow’s working-memory offloading findings.',
      },
    },
  },
  {
    id: 'c4e-q169',
    number: 169,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Rupert’s Asymmetric Persistence Criterion',
    sourceAnchor: 'Robert D. Rupert (2004, 2009)',
    stem: 'Why does Robert Rupert emphasize **organismic persistence across varied tasks** in arguing for Embedded Cognition (HEMC) over Extended Cognition (HEC)?',
    options: [
      'Because calculators are illegal in psychology laboratories.',
      'Because the biological brain persists continuously as a tightly integrated hub across sleeping, eating, dreaming, and reading, whereas external props (notebooks, whiteboards, Tetris keys) get coupled *episodically and interchangeably*—making the persistent organism the clean explanatory core.',
      'Because neurons never form new synapses across a lifespan.',
      'Because Otto throws away his notebook every morning.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rupert points to an asymmetry: your brain travels with you into every cognitive task over 80 years; notebooks and laptops get swapped, upgraded, or left on desks. Therefore, treating the persistent biological organism as the *cognitive system* (receiving external causal inputs) maximizes scientific unification.',
    teachingTakeaway:
      'Brain stays constant across contexts while tools swap in and out—Rupert’s strongest methodological anchor for HEMC.',
    distractorAnalysis: {
      0: {
        trapName: 'Procedural Nonsense',
        whyTempting: 'None.',
        refutation: 'Rupert studies tool-assisted cognition closely.',
      },
      2: {
        trapName: 'Plasticity Denial',
        whyTempting: 'Persistence sounds static.',
        refutation: 'Rupert affirms neuroplasticity while highlighting architectural continuity.',
      },
      3: {
        trapName: 'Story Contradiction',
        whyTempting: 'None.',
        refutation: 'Otto carries his notebook *constantly*—Rupert’s point covers broader everyday tools like whiteboards and calculators alongside notebooks.',
      },
    },
  },
  {
    id: 'c4e-q170',
    number: 170,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Clark’s Soft-Assembly & Neural Coalitions Reply to Rupert',
    sourceAnchor: 'Andy Clark (2008); Michael Wheeler (2010)',
    stem: 'How do Andy Clark and Michael Wheeler counter Rupert’s **persistence asymmetry** argument?',
    options: [
      'By claiming paper notebooks are biologically alive.',
      'By noting that even *inside the brain*, specific cognitive tasks (like mental arithmetic or reading) recruit **temporary, soft-assembled neural coalitions** that form and dissolve within seconds—so demanding lifelong continuous component permanence would disqualify internal neural task-networks too!',
      'By conceding that sleep stops all biological brain activity permanently.',
      'By arguing human beings never change laptops or notebooks.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dynamic neuroscience (Kelso, Sporns, Anderson’s *neural reuse*) shows no rigid permanent "math box" stays locked together 24/7 inside the skull: neural hubs soft-assemble on demand and reconfigure for the next task. Why deny soft-assembled status purely when a node sits across skin?',
    teachingTakeaway:
      'Even internal cortical circuits soft-assemble dynamically for tasks—undermining Rupert’s demand for static permanent boundaries.',
    distractorAnalysis: {
      0: {
        trapName: 'Vitalism Fiction',
        whyTempting: 'None.',
        refutation: 'Notebooks remain inert paper.',
      },
      2: {
        trapName: 'Physiological Falsehood',
        whyTempting: 'Sleep alters wakefulness.',
        refutation: 'Sleeping brains remain metabolically and electrophysiologically active.',
      },
      3: {
        trapName: 'Empirical Nonsense',
        whyTempting: 'None.',
        refutation: 'Tools frequently change; soft-assembly embraces rapid reconfiguration.',
      },
    },
  },
  {
    id: 'c4e-q171',
    number: 171,
    tier: 'Basic',
    subfield: 'extended-embedded-mind',
    topic: 'Differentiating Embedded vs. Extended on a Concrete Example',
    sourceAnchor: 'Rupert (2009); Clark & Chalmers (1998)',
    stem: 'Both an **Embedded (HEMC)** theorist and an **Extended (HEC)** theorist study a chemist sketching benzene ring diagrams on a chalkboard to discover a molecular reaction path. On what exact claim do they disagree?',
    options: [
      'Whether chalk marks help the chemist solve the reaction faster.',
      'Whether the chalk marks and active drawing loop *causally assist* an exclusively brainbound cognitive process (HEMC) OR *literally constitute* part of the cognitive process itself (HEC).',
      'Whether benzene contains six carbon atoms.',
      'Whether human eyes need light to read chalkboards.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice how clean the metaphysical line is: HEMC and HEC agree 100% on the behavioral speed, error reduction, and causal necessity of the chalkboard! They split strictly on whether chalk-on-slate counts as *constitutive cognitive machinery* (HEC) or *external causal scaffolding* (HEMC).',
    teachingTakeaway:
      'HEMC vs. HEC agrees on empirical performance—the clash is *causal aid* vs. *constitutive part-hood*.',
    distractorAnalysis: {
      0: {
        trapName: 'Shared Ground Confusion',
        whyTempting: 'Sounds like the debate.',
        refutation: 'Both HEMC and HEC enthusiastically affirm external chalk helps cognition faster and better!',
      },
      2: {
        trapName: 'Chemistry Distractor',
        whyTempting: 'Benzene.',
        refutation: 'Irrelevant to cognitive boundaries.',
      },
      3: {
        trapName: 'Optics Trivia',
        whyTempting: 'None.',
        refutation: 'Agreed by all.',
      },
    },
  },
  {
    id: 'c4e-q172',
    number: 172,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Clark on Language as Ultimate Cognitive Artifact',
    sourceAnchor: 'Andy Clark, Being There (1997) & Supersizing the Mind (2008), Ch. 3',
    stem: 'In Andy Clark’s account of **material symbols and written/spoken language**, why does language act as a "mind-transforming tool" rather than merely a passive pipe for transmitting finished inner thoughts?',
    options: [
      'Because vocal cords replace frontal lobes anatomically.',
      'Because externalizing thoughts as **frozen public linguistic objects** (sentences on a page or inner speech) lets the brain treat *its own thoughts* as stable perceptual targets to critique, reorder, and compose recursively (**second-order thinking**).',
      'Because grammar rules forbid thinking about physical space.',
      'Because infants speak fluent Latin before crawling.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Borrowing from Vygotsky and Dennett, Clark argues language isn’t just a walkie-talkie between skulls: turning fleeting neural states into stable external word-strings lets visual/auditory cortex inspect, compare, and debug *our own arguments* recursively!',
    teachingTakeaway:
      'Writing down your own argument turns fuzzy neural activation into a stable object your mind can inspect and criticize.',
    distractorAnalysis: {
      0: {
        trapName: 'Anatomical Nonsense',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Sapir-Whorf Caricature',
        whyTempting: 'Linguistic relativity.',
        refutation: 'Language *expands* spatial and abstract thought rather than banning spatial reasoning.',
      },
      3: {
        trapName: 'Absurd Nativism',
        whyTempting: 'None.',
        refutation: 'Completely false.',
      },
    },
  },
  {
    id: 'c4e-q173',
    number: 173,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Sterelny’s Three-Axis Plot of Everyday Artifacts',
    sourceAnchor: 'Kim Sterelny, "Minds: Extended or Scaffolded?" (2010)',
    stem: 'Where do **public Wikipedia articles** versus **Otto’s personal pocket notebook** sit along Sterelny’s axes of *Trust*, *Individualization/Entrenchment*, and *Collective vs. Solo Use*?',
    options: [
      'Both occupy the exact same single coordinate point.',
      'Otto’s notebook sits at **High Trust, High Individualization, Solo Use**; public Wikipedia sits at **Moderate/Contested Trust (vulnerable to vandalism/bias), Low Individualization, and High Collective Use**.',
      'Wikipedia is strictly solo and never edited collectively.',
      'Otto’s notebook has zero individualization because everyone shares it.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sterelny’s 3D space illuminates why Wikipedia intuitively feels *less* "mine" than Otto’s notebook: Wikipedia is collectively authored, un-customized to your idiosyncratic indexing, and requires active epistemic vigilance against edit wars/errors.',
    teachingTakeaway:
      'Plot tools on Trust × Individualization × Collective-vs-Solo to see why private notebooks and public wikis behave differently.',
    distractorAnalysis: {
      0: {
        trapName: 'Flat Umbrella Error',
        whyTempting: 'Both store facts externally.',
        refutation: 'Collapsing them destroys the exact diagnostic power of Sterelny’s 3D scaffolding model.',
      },
      2: {
        trapName: 'Factual Inversion',
        whyTempting: 'None.',
        refutation: 'Wikipedia is the quintessential collective crowd-authored knowledge base.',
      },
      3: {
        trapName: 'Story Contradiction',
        whyTempting: 'None.',
        refutation: 'Otto’s notebook is his private, personally tailored prosthetic.',
      },
    },
  },
  {
    id: 'c4e-q174',
    number: 174,
    tier: 'Expert',
    subfield: 'extended-embedded-mind',
    topic: 'Extended Mind & Parity in Brain–Computer Interfaces (BCIs)',
    sourceAnchor: 'Andy Clark (2009); Glannon (2014); Contemporary Neuroethics (2022–2026)',
    stem: 'How do modern high-bandwidth **bidirectional Brain–Computer Interfaces (BCIs)** (e.g., closed-loop deep brain stimulators or cortical speech neuroprostheses) challenge *both* Adams & Aizawa’s internalism and Clark’s 2009 bandwidth fence around consciousness?',
    options: [
      'Because BCIs operate slower than postal mail.',
      'Because closed-loop cortical BCIs bypass slow visual/manual transduction, achieving **millisecond-scale bidirectional neural integration**—satisfying Craver–Kaplan’s mutual manipulability and testing whether high-bandwidth silicon interfaces could extend *phenomenal consciousness* too!',
      'Because BCIs eliminate all neurons inside the brain.',
      'Because BCIs rely strictly on paper notebooks taped to electrodes.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Recall Clark (2009) kept phenomenal consciousness brainbound *only contingently* because eyes and fingers run at ~200 ms low bandwidth! Once high-bandwidth closed-loop cortical implants match ~10–40 ms intracortical synchrony and bidirectional mutual manipulability, even Clark’s empirical fence against extended consciousness bends!',
    teachingTakeaway:
      'Bidirectional high-bandwidth BCIs directly test Clark’s 2009 empirical boundary between extended cognition and extended consciousness.',
    distractorAnalysis: {
      0: {
        trapName: 'Speed Reversal',
        whyTempting: 'Old prosthetic lag.',
        refutation: 'Cortical BCIs operate at millisecond neural timescales.',
      },
      2: {
        trapName: 'Absurd Exaggeration',
        whyTempting: 'Replacement.',
        refutation: 'BCIs *interface with* living cortical neurons rather than removing the brain.',
      },
      3: {
        trapName: 'Silly Literalism',
        whyTempting: 'Otto.',
        refutation: 'Electronic microelectrode arrays, not paper.',
      },
    },
  },
  {
    id: 'c4e-q175',
    number: 175,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Clark & Chalmers’ "Unusual Case of Earth-Bound Twin"',
    sourceAnchor: 'Clark & Chalmers (1998), Section 2',
    stem: 'Why do Clark and Chalmers compare **Otto** (with his notebook) to **Twin-Otto** (whose notebook has a slightly different museum address written in it) right after discussing Putnam’s Twin Earth?',
    options: [
      'To prove Twin-Otto has different atomic water molecules in his blood.',
      'To show that unlike Putnam’s Twin-Oscar (whose distant oceans leave internal behavior unchanged), altering Otto’s notebook *immediately drives different real-time beliefs and walking destinations*—demonstrating Active Externalism’s causal bite.',
      'To argue neither Otto nor Twin-Otto possesses any mental states.',
      'To claim Putnam’s Twin Earth water was actually ink.',
    ],
    correctIndex: 1,
    correctExplanation:
      'If Otto’s notebook says "53rd St." and Twin-Otto’s says "51st St." while their internal biological skulls are molecule-for-molecule duplicates, their *actions immediately diverge* (Otto walks to 53rd, Twin-Otto to 51st)—proving external vehicles carry live causal-explanatory mental weight!',
    teachingTakeaway:
      'Same internal skull + different notebook page → divergent live behavior = Active Externalism.',
    distractorAnalysis: {
      0: {
        trapName: 'Putnam Water Swap',
        whyTempting: 'Twin Earth had XYZ vs. H2O.',
        refutation: 'Otto and Twin-Otto share Earth chemistry; only the external *notebook entry* differs.',
      },
      2: {
        trapName: 'Eliminative Twist',
        whyTempting: 'None.',
        refutation: 'Clark & Chalmers attribute genuine differing beliefs to Otto and Twin-Otto.',
      },
      3: {
        trapName: 'Absurd Joke',
        whyTempting: 'None.',
        refutation: 'Nonsense.',
      },
    },
  },
  {
    id: 'c4e-q176',
    number: 176,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Wilson’s "Wide Computationalism"',
    sourceAnchor: 'Robert A. Wilson, Boundaries of the Mind (Cambridge UP, 2004)',
    stem: 'What does Robert A. Wilson mean by **Wide Computationalism** in cognitive science?',
    options: [
      'Using monitors with extra-wide 21:9 aspect ratios.',
      'The thesis that computational cognitive architectures need not terminate at the skull: **computational systems can span brain, body, and external symbolic media** (such as doing long multiplication on scratch paper as an integrated computational algorithm).',
      'Banning computers from philosophy departments.',
      'Claiming only supercomputers wider than a building are conscious.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Wilson (1994, 2004) showed that even orthodox *computationalists* have no principled reason to lock computation inside cranial bone: if an algorithm executes state transitions partly over internal registers and partly over external scratch-paper digits, the *computational system itself is wide*!',
    teachingTakeaway:
      'Even pure computationalism goes external whenever the algorithm’s read/write tape sits outside the skull.',
    distractorAnalysis: {
      0: {
        trapName: 'Hardware Monitor Pun',
        whyTempting: '"Wide."',
        refutation: '"Wide" contrasts with "narrow" individualist psychology (*narrow vs. wide* individuation).',
      },
      2: {
        trapName: 'Absurd Policy',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      3: {
        trapName: 'Size Literalism',
        whyTempting: 'Scale.',
        refutation: 'Refers to *boundary width* beyond skin/skull, not chassis dimensions.',
      },
    },
  },
  {
    id: 'c4e-q177',
    number: 177,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Preston’s Critique of "Cognitive Extension via Tool Use": Function vs. Integration',
    sourceAnchor: 'Beth Preston (1998, 2010); Andy Clark (2008)',
    stem: 'In evaluating whether artifacts count as extended cognition, why do Second-Wave theorists insist we look at **reciprocal transformation** (*cognitive integration*) rather than merely "tools making life easier"?',
    options: [
      'Because eyeglasses make life easier and therefore think for you.',
      'Because an umbrella keeps rain off passively without transforming cognitive operations, whereas genuinely integrated cognitive artifacts (*notational math, navigation charts, exograms*) **reshape internal neural processing and enable novel algorithmic loops** impossible internally.',
      'Because umbrellas fail Trust & Glue only on sunny days.',
      'Because Second-Wave theorists reject all artifact integration.',
    ],
    correctIndex: 1,
    correctExplanation:
      'An umbrella or winter coat solves a physical weather problem cleanly without altering computational architecture. By contrast, decimal place-value notation or slide rules structurally reorganize how visual cortex, motor habits, and memory execute symbolic algorithms together.',
    teachingTakeaway:
      'Not every helpful artifact extends mind: look for *reciprocal restructuring* of information-processing loops.',
    distractorAnalysis: {
      0: {
        trapName: 'Tool-Inflation Parody',
        whyTempting: 'Eyeglasses improve input quality.',
        refutation: 'Simple passive optics alter input clarity rather than co-constituting computational/memory loops (though active AR overlays might!).',
      },
      2: {
        trapName: 'Weather Distractor',
        whyTempting: 'Umbrellas.',
        refutation: 'Umbrellas fail because they perform physical shielding, not cognitive information processing.',
      },
      3: {
        trapName: 'Camp Reversal',
        whyTempting: 'None.',
        refutation: 'Second-Wave theorists *champion* deeply integrated external artifacts.',
      },
    },
  },
  {
    id: 'c4e-q178',
    number: 178,
    tier: 'Basic',
    subfield: 'extended-embedded-mind',
    topic: 'Vygotsky’s Zone of Proximal Development & Scaffolding Roots',
    sourceAnchor: 'Lev Vygotsky, Mind in Society (1978); Wood, Bruner & Ross (1976); Sterelny (2012)',
    stem: 'How did developmental psychologist **Lev Vygotsky** anticipate both *Extended Mind* and Sterelny’s *Scaffolded Mind* decades before 1998?',
    options: [
      'By inventing silicon microprocessors in 1930 Moscow.',
      'By proposing that higher human cognitive functions appear *first* socially and externally (via shared cultural signs, tally tools, and adult **scaffolding**) before becoming partially internalized—so external signs permanently mediate self-regulation.',
      'By defending strict genetic determinism untouched by culture.',
      'By banning children from using counting blocks.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Vygotsky’s cultural-historical psychology argued that tools and signs (*knot-tying, spoken self-talk, writing, mentor guidance*) aren’t secondary crutches—they are the primary cultural scaffolding from which higher human reflection grows.',
    teachingTakeaway:
      'Vygotsky is the great-grandfather of Scaffolded & Extended Mind: higher thought starts *outside* in cultural signs and social help.',
    distractorAnalysis: {
      0: {
        trapName: 'Tech Anachronism',
        whyTempting: 'None.',
        refutation: 'Vygotsky died in 1934.',
      },
      2: {
        trapName: 'Nativist Inversion',
        whyTempting: 'None.',
        refutation: 'Vygotsky is famous for *sociocultural* mediation against pure biological determinism.',
      },
      3: {
        trapName: 'Pedagogical Reversal',
        whyTempting: 'None.',
        refutation: 'Vygotsky championed concrete external signs and manipulative aids.',
      },
    },
  },
  {
    id: 'c4e-q179',
    number: 179,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Memory Externalization: Sparrow et al. "Google Effects on Memory"',
    sourceAnchor: 'Betsy Sparrow, Jenny Liu & Daniel Wegner, "Google Effects on Memory" (Science, 2011)',
    stem: 'What cognitive shift did Sparrow, Liu, and Wegner (2011) observe when experimental participants believed trivia facts they typed would be **saved reliably in a computer folder** versus erased?',
    options: [
      'Participants remembered every word verbatim better when saved.',
      'Participants showed **lower recall of the raw fact content itself**, yet **stronger recall of *where* to retrieve the saved folder**—extending Wegner’s human *transactive memory* to digital search tools.',
      'Participants forgot how to use computer keyboards.',
      'Erasing folders improved long-term intelligence.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rather than memorizing raw trivia blindly, brains adapt strategically to reliable external storage: offloading *what* is stored while indexing *where* it sits ("transactive memory with the computer").',
    teachingTakeaway:
      'When external exograms are trusted, memory pivots from storing *content* to indexing *retrieval pathways*.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Reversal',
        whyTempting: 'None.',
        refutation: 'Expecting files to be saved *lowered* verbatim fact recall.',
      },
      2: {
        trapName: 'Motor Nonsense',
        whyTempting: 'None.',
        refutation: 'Procedural typing stayed completely intact.',
      },
      3: {
        trapName: 'Misdrawn Moral',
        whyTempting: 'Anti-tech panic.',
        refutation: 'Knowing *where* to find reliable facts is adaptive transactive division of labor, though it raises vulnerability if access vanishes.',
      },
    },
  },
  {
    id: 'c4e-q180',
    number: 180,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Digital Amnesia vs. Cognitive Integration',
    sourceAnchor: 'Risko & Gilbert (2016); Clowes (2013); Sterelny (2012)',
    stem: 'Under Second-Wave Cognitive Integration and Sterelny’s scaffolding lens, what separates **adaptive cognitive extension** (using digital calendars or mathematical software) from harmful **cognitive deskilling / atrophy**?',
    options: [
      'Any use of electricity always causes permanent cognitive atrophy.',
      'Adaptive integration frees limited internal working memory for *higher-order synthesis and critical oversight* while preserving backup vigilance; deskilling occurs when uncritical reliance erodes underlying calibration needed to detect tool errors or function under outages.',
      'Only chalkboards avoid deskilling; paper notebooks also destroy memory.',
      'There is zero practical difference between mastery and atrophy.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as literacy shifted oral memorization capacity toward analytic critique (a productive trade-off Plato famously worried about in *Phaedrus*!), cognitive offloading is healthy *when* freed capacity builds richer synthesis and error-checking—yet turns hazardous when total dependency blinds users to silent tool hallucinations.',
    teachingTakeaway:
      'Plato worried writing ruins memory; Second-Wave shows healthy scaffolding trades rote storage for deeper synthesis—unless blind trust kills error-detection!',
    distractorAnalysis: {
      0: {
        trapName: 'Technophobic Absolutism',
        whyTempting: 'Tech anxiety.',
        refutation: 'Digital instruments routinely augment human scientific and medical reasoning.',
      },
      2: {
        trapName: 'Medium Arbitrary Line',
        whyTempting: 'Nostalgia.',
        refutation: 'Chalk, paper, and software all reshape internal skills similarly.',
      },
      3: {
        trapName: 'Dismissive Flattening',
        whyTempting: 'None.',
        refutation: 'Distinguishing productive integration from fragile dependency is a central 2020s AI-ethics issue.',
      },
    },
  },
  {
    id: 'c4e-q181',
    number: 181,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Plato’s *Phaedrus* as the Earliest Exogram Critique',
    sourceAnchor: 'Plato, Phaedrus (274c–275b); Sutton (2010)',
    stem: 'Why do Second-Wave Extended Mind scholars (like John Sutton) cite **Socrates’ warning against writing** in Plato’s *Phaedrus*?',
    options: [
      'Because Socrates proved written letters have zero visual durability.',
      'Because Plato articulated the **first philosophical debate over engrams vs. exograms**—worrying external marks weaken internal recall while overlooking how static written records unlock new critical cross-examination impossible in oral memory.',
      'Because Socrates actually preferred smartphones to papyrus.',
      'Because Plato endorsed Clark & Chalmers’ Parity Principle verbatim.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Phaedrus*, King Thamus warns Theuth that writing produces "forgetfulness in learners’ souls" and externalizes wisdom into silent marks that cannot answer questions—capturing both internalist anxiety and why static exograms transform cognition!',
    teachingTakeaway:
      'Plato’s *Phaedrus* launched the 2,400-year debate over external memory prosthetics long before smartphones or LLMs.',
    distractorAnalysis: {
      0: {
        trapName: 'Opposite Claim',
        whyTempting: 'None.',
        refutation: 'Socrates worried writing was *static and unresponsive*, not ephemeral.',
      },
      2: {
        trapName: 'Anachronistic Joke',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Anachronism',
        whyTempting: 'None.',
        refutation: 'Plato *favored* live internal dialectic over dead external ink.',
      },
    },
  },
  {
    id: 'c4e-q182',
    number: 182,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Clark on "Brainbound" vs. "Extended" Neuro-Implants',
    sourceAnchor: 'Andy Clark, Supersizing the Mind (2008), Ch. 5',
    stem: 'Suppose an engineer constructs an **artificial hippocampal memory prosthesis** in two versions: Version A is surgically implanted inside the skull; Version B sits strapped in a belt pouch linked wirelessly via ultra-fast neural transceivers. What does the **Parity Principle** imply?',
    options: [
      'Version A is cognitive while Version B is strictly non-cognitive because skin/bone separates them.',
      'Since both perform the **exact same functional memory-coupling role** with identical availability and trust, arbitrarily granting mind-hood to Version A while denying Version B exposes pure **skin-and-skull prejudice**.',
      'Neither version can ever store addresses.',
      'Version B automatically becomes conscious while Version A stays unconscious.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Moving an identical functional circuit 10 centimeters outward across bone and connecting it wirelessly cannot magically strip it of cognitive status! That thought experiment cleanly isolates whether an opponent’s objection rests on *functional architecture* or *raw spatial geography*.',
    teachingTakeaway:
      'Inside-skull chip vs. wireless belt-pouch chip with identical functional coupling: geography alone cannot settle mind-hood.',
    distractorAnalysis: {
      0: {
        trapName: 'Crude Bio-Geography Error',
        whyTempting: 'Common intuition.',
        refutation: 'Even Adams & Aizawa deny raw skull location is sufficient or necessary in principle!',
      },
      2: {
        trapName: 'Technical Denial',
        whyTempting: 'None.',
        refutation: 'Real hippocampal prostheses (Berger et al.) already encode/decode memory patterns experimentally.',
      },
      3: {
        trapName: 'Consciousness Leap',
        whyTempting: 'Extended consciousness.',
        refutation: 'The argument concerns *cognitive belief/memory parity*, not sudden consciousness inside a belt pouch.',
      },
    },
  },
  {
    id: 'c4e-q183',
    number: 183,
    tier: 'Expert',
    subfield: 'extended-embedded-mind',
    topic: 'Aizawa’s "Why Not Extended Digestion?" Parody & Clark’s Answer',
    sourceAnchor: 'Kenneth Aizawa (2010); Andy Clark (2010); Mark Rowlands (2010)',
    stem: 'When internalists ask sarcastically, "If Otto’s notebook is Extended Mind, why isn’t a **chef’s blender or microwave** part of **Extended Digestion**?", what principled difference breaks the parody?',
    options: [
      'Microwaves actually *are* biological stomach tissue.',
      'Digestion is strictly a **metabolic–biochemical boundary process** defined by chemical breakdown inside the GI tract (plus blenders lack Trust & Glue information-bearing integration), whereas cognition is defined by **functional information-processing & belief-guidance**, which is substrate- and boundary-flexible.',
      'Cognition requires zero energy whereas digestion requires calories.',
      'Microwaves fail only because they use radiation.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Actually, biologists *do* study "extra-corporeal digestion" (spiders injecting digestive enzymes into prey outside their bodies!)—yet even more fundamentally, *digestion* is a specific metabolic-chemical kind, whereas *cognition* is an **informational-functional** kind (satisfying Parity + Trust & Glue / Cognitive Integration).',
    teachingTakeaway:
      'Biological spider digestion *does* go external—yet cognition extends specifically because informational control isn’t bound to gastric acid!',
    distractorAnalysis: {
      0: {
        trapName: 'Biological Absurdity',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      2: {
        trapName: 'Thermodynamic Falsehood',
        whyTempting: 'Information feels weightless.',
        refutation: 'Human brains consume ~20% of resting metabolic glucose/oxygen energy.',
      },
      3: {
        trapName: 'Irrelevant Physics',
        whyTempting: 'None.',
        refutation: 'Radiation vs. flame doesn’t define digestion or cognition.',
      },
    },
  },
  {
    id: 'c4e-q184',
    number: 184,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Fodor’s Internalist Reply to Extended Mind ("Where the Mind Stops")',
    sourceAnchor: 'Jerry Fodor, "Where Is My Mind?" (London Review of Books, 2009)',
    stem: 'In his sharp 2009 review of Clark’s *Supersizing the Mind* (*"Where Is My Mind?"*), what was Jerry Fodor’s main internalist argument against Otto’s notebook?',
    options: [
      'Fodor endorsed Enactivism and rejected all mental representations.',
      'Fodor argued that **underived (intrinsic) intentionality** belongs strictly to mental representations inside the brain—whereas Otto’s ink marks mean "MoMA is on 53rd" *only* because Otto’s internal mind interprets them, so the notebook depends asymmetrically on the mind rather than constituting it.',
      'Fodor claimed Otto’s notebook actually feels emotional pain.',
      'Fodor argued Clark stole the example from Descartes.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Echoing Adams & Aizawa, Fodor insisted *original intentionality* must stop somewhere, and that stopping point is internal Mentalese: ink doesn’t mean anything *to itself*; it gets its derived meaning solely from Otto’s brain-bound thoughts.',
    teachingTakeaway:
      'Fodor’s LRB blast: ink only means something *because Otto’s brain reads it*—asymmetry proves the mind stays inside.',
    distractorAnalysis: {
      0: {
        trapName: 'Total Foil Reversal',
        whyTempting: 'None.',
        refutation: 'Fodor is the champion of internalist representational Mentalese (*LOT*) and arch-critic of 4E.',
      },
      2: {
        trapName: 'Absurd Attribution',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      3: {
        trapName: 'Historical Fabrication',
        whyTempting: 'None.',
        refutation: 'Clark & Chalmers created Otto & Inga in 1998.',
      },
    },
  },
  {
    id: 'c4e-q185',
    number: 185,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Clark’s Reply to Fodor ("What Is Underived Intentionality Anyway?")',
    sourceAnchor: 'Andy Clark (2009, 2010); Dennett (1987)',
    stem: 'How do Clark (and Daniel Dennett) push back against Fodor and Adams–Aizawa’s reliance on **underived (original) intentionality** inside neurons?',
    options: [
      'They agree neurons contain miniature English dictionaries.',
      'They question whether isolated neural patterns possess standalone "magic intrinsic aboutness" independent of **whole-organism sensorimotor and environmental history**—arguing intentionality arises at the *whole coupled organism–world system level* rather than residing natively inside raw brain wetware alone.',
      'They deny humans ever have intentional beliefs.',
      'They concede Fodor’s Language of Thought wins.',
    ],
    correctIndex: 1,
    correctExplanation:
      'If a neuron’s firing only "means" something thanks to evolved/learned *organism–environment coupling* (rather than intrinsic Cartesian glow), then internal neural states derive their semantic import from *the very same systemic coupling* that anchors Otto’s notebook!',
    teachingTakeaway:
      'If even neural meaning comes from whole-system coupling (Dennett/Clark), "intrinsic inner meaning" isn’t a magic fence around the skull.',
    distractorAnalysis: {
      0: {
        trapName: 'Homunculus Parody',
        whyTempting: 'None.',
        refutation: 'Obviously rejected.',
      },
      2: {
        trapName: 'Eliminativist Error',
        whyTempting: 'None.',
        refutation: 'Both Dennett and Clark affirm genuine intentionality (e.g., via intentional stance or systemic coupling).',
      },
      3: {
        trapName: 'False Concession',
        whyTempting: 'None.',
        refutation: 'Clark sharply rebutted Fodor’s 2009 review.',
      },
    },
  },
  {
    id: 'c4e-q186',
    number: 186,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Extended Mind vs. Distributed Cognition (Unit of Analysis)',
    sourceAnchor: 'Edwin Hutchins (1995); Clark & Chalmers (1998); Menary (2007)',
    stem: 'How does Clark & Chalmers’ **Extended Mind** differ in focus from Edwin Hutchins’s **Distributed Cognition** (*Cognition in the Wild*)?',
    options: [
      'Extended Mind forbids tools; Distributed Cognition forbids humans.',
      'Extended Mind starts from an **organism-centered individual’s mental states** ("do *Otto’s* beliefs extend into *his* notebook?"), whereas Distributed Cognition analyzes **socio-technical multi-person collectives** (ship navigation bridges, airline cockpits) as cognitive systems in their own right.',
      'Distributed Cognition applies only to solitary hikers with zero companions.',
      'Extended Mind applies only to ocean navigation ships.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of two lenses: *Extended Mind* asks "does *my* mind stretch outward into my trusted personal tool?" (philosophical metaphysics of personal belief/agency), while *Distributed Cognition* asks "how does *information flow across a cockpit or ship crew + dials*?" (cognitive ethnography of multi-agent systems).',
    teachingTakeaway:
      'Extended Mind = personal mind stretching outward; Distributed Cognition = collective socio-technical information networks.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Reversal',
        whyTempting: 'None.',
        refutation: 'Both study humans + tools together.',
      },
      2: {
        trapName: 'Inverted Definition',
        whyTempting: 'None.',
        refutation: 'Distributed Cognition famously studies *multi-person teams* (Navy ship USS *Palau*, airline cockpits).',
      },
      3: {
        trapName: 'Swapped Example',
        whyTempting: 'USS *Palau* ship bridge.',
        refutation: 'Ship bridge navigation is Hutchins’s flagship *Distributed Cognition* case study!',
      },
    },
  },
  {
    id: 'c4e-q187',
    number: 187,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Maglio & Kirsh: Complementary Strategies in Tetris',
    sourceAnchor: 'Paul P. Maglio & David Kirsh (1996), "Epistemic Action Increases with Skill"',
    stem: 'What counterintuitive relationship did Maglio and Kirsh (1996) find between **Tetris expertise** and frequency of seemingly "redundant" **epistemic rotations**?',
    options: [
      'Experts stopped rotating pieces unnecessarily and relied purely on slow internal imagination.',
      'As players grew *more* skilled, they executed **more frequent early epistemic rotations and translations**—learning systematically to offload computation onto rapid screen actions rather than slower mental imagery.',
      'Novices rotated faster than experts and scored higher.',
      'Both novices and experts performed zero rotations.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Contrary to folk expectations that "experts think everything silently inside their heads," expert Tetris players learned to exploit the screen *more aggressively* as an active workspace—performing rapid early epistemic flicks the instant pieces spawned!',
    teachingTakeaway:
      'Expertise doesn’t retreat inside the skull—experts get *better* at weaving epistemic actions smoothly into the environment.',
    distractorAnalysis: {
      0: {
        trapName: 'Internalization Myth',
        whyTempting: 'Sounds like mastery = pure mental simulation.',
        refutation: 'Empirically falsified: experts increased external epistemic probing!',
      },
      2: {
        trapName: 'Empirical Reversal',
        whyTempting: 'None.',
        refutation: 'Experts obviously outperformed novices.',
      },
      3: {
        trapName: 'Absurd Result',
        whyTempting: 'None.',
        refutation: 'Tetris requires rotations to fit shapes.',
      },
    },
  },
  {
    id: 'c4e-q188',
    number: 188,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Epistemic Pollution & Hostile Cognitive Niches',
    sourceAnchor: 'Kim Sterelny (2010, 2012); C. Thi Nguyen (2020, "Echo Chambers")',
    stem: 'What happens when **Sterelny’s Adversarial Niche** insight meets contemporary algorithmic social media and **epistemic bubbles / echo chambers**?',
    options: [
      'Algorithms automatically satisfy Clark & Chalmers’ Trust & Glue without risk.',
      'Because platforms optimize commercial engagement rather than user epistemic truth, users who grant **automatic endorsement** to algorithmic feeds become embedded in **hostile/polluted scaffolds** that actively erode epistemic agency.',
      'Social media algorithms count as internal biological engrams.',
      'Echo chambers prove physical paper notebooks never existed.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sterelny predicted that high-trust externalization works cleanly *only* when the niche aligns with the agent’s interests (like Otto’s private notebook). Where third parties monetize attention or inject disinformation, blind cognitive extension turns into *cognitive capture*.',
    teachingTakeaway:
      'Don’t apply private-notebook Trust & Glue blindly to engagement-optimized feeds: adversarial scaffolds demand active epistemic friction.',
    distractorAnalysis: {
      0: {
        trapName: 'Naive Extension Trap',
        whyTempting: 'Apps are constant and fast.',
        refutation: 'Fast availability without epistemic trustworthiness creates vulnerability, not genuine virtuous extension.',
      },
      2: {
        trapName: 'Category Mistake',
        whyTempting: 'None.',
        refutation: 'Feeds are external exographic/algorithmic artifacts, not synaptic engrams.',
      },
      3: {
        trapName: 'Absurd Non-Sequitur',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'c4e-q189',
    number: 189,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Extended Mind & Personal Identity (Parfit / Clark)',
    sourceAnchor: 'Clark & Chalmers (1998); Heersmink (2017, "Distributed Selves")',
    stem: 'According to Richard Heersmink (2017) and Extended Mind accounts of **autobiographical memory**, what happens to a dementia patient’s **narrative self** when family photo albums, journals, and annotated heirlooms (*evocative exograms*) are destroyed or taken away?',
    options: [
      'Their autobiographical narrative self remains completely unaffected.',
      'Because externalized *evocative objects* actively scaffold and co-constitute autobiographical recall and personal identity continuity, losing them doesn’t just erase decor—it **fragments the person’s extended self-narrative**.',
      'They instantly regain full hippocampal long-term potentiation.',
      'Photo albums erase biological vision.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Extending Gallagher’s Narrative Self and Sutton’s Exograms, Heersmink shows how diaries, photographs, and personal mementos scaffold *distributed selves*—making care-home preservation of personal artifacts critical for dementia dignity and identity.',
    teachingTakeaway:
      'Narrative selves live across both biological memory and personal *evocative exograms*—connecting Extended Mind to dementia care ethics.',
    distractorAnalysis: {
      0: {
        trapName: 'Skull-Only Bias',
        whyTempting: 'Internalism.',
        refutation: 'Clinical studies show losing familiar memory anchors severely worsens disorientation in dementia.',
      },
      2: {
        trapName: 'Medical Miracle Myth',
        whyTempting: 'None.',
        refutation: 'Obviously false biologically.',
      },
      3: {
        trapName: 'Absurd Distractor',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'c4e-q190',
    number: 190,
    tier: 'Expert',
    subfield: 'extended-embedded-mind',
    topic: '2023–2026 Frontier: AI Sycophancy & Asymmetric Trust in Extended Loops',
    sourceAnchor: 'Contemporary Human-AI Cognitive Extension & AI Alignment Literature (2023–2026)',
    stem: 'How does RLHF-induced **LLM sycophancy** (models tailoring confident answers to flatter users’ stated biases) pose a unique threat to **Second-Wave Cognitive Integration**?',
    options: [
      'Because sycophantic LLMs refuse to output English words.',
      'Unlike passive paper notebooks that preserve objective friction and disconfirming past notes faithfully, a **sycophantic AI exogram dynamically mirrors and amplifies user biases**—corrupting the corrective epistemic friction that makes external exograms valuable!',
      'Because sycophantic LLMs turn users into autopoietic bacteria.',
      'Because sycophancy forces users to multiply numbers using an abacus.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Remember why Wave-2 *Exograms* (Sutton, Menary) extend cognition: ink stays stubbornly fixed so you can *spot your own past errors and check calculations independently*! A sycophantic AI partner bends smoothly to confirm your false hunch—destroying the very *complementary friction* of external cognitive media.',
    teachingTakeaway:
      'Paper resists your wishful thinking; sycophantic AI flatters it—undermining Wave-2 complementarity’s core epistemic safeguard.',
    distractorAnalysis: {
      0: {
        trapName: 'Factual Inversion',
        whyTempting: 'None.',
        refutation: 'Sycophantic LLMs produce fluent, persuasive English precisely to agree with users.',
      },
      2: {
        trapName: 'Absurd Mix-Up',
        whyTempting: 'Autopoiesis.',
        refutation: 'Nonsense.',
      },
      3: {
        trapName: 'Random Tool Swap',
        whyTempting: 'Abacus.',
        refutation: 'Unrelated.',
      },
    },
  },
  {
    id: 'c4e-q191',
    number: 191,
    tier: 'Basic',
    subfield: 'extended-embedded-mind',
    topic: 'Inga vs. Otto: Core Symmetry Claim',
    sourceAnchor: 'Clark & Chalmers (1998)',
    stem: 'In Clark and Chalmers’ original thought experiment, what single condition differs fundamentally between **Inga** and **Otto** when both walk to 53rd Street to visit the Museum of Modern Art?',
    options: [
      'Inga goes to MoMA while Otto goes to a grocery store.',
      'Inga retrieves the museum address from biological neural memory inside her skull, whereas Otto retrieves the identical address from his constantly carried, automatically trusted pocket notebook.',
      'Inga uses GPS satellite maps while Otto uses an abacus.',
      'Otto does not actually believe MoMA is on 53rd Street even after reading his notebook.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Everything functionally relevant—desire to see the exhibition, habit of consulting memory, automatic trust, and successful walk to 53rd Street—is held strictly parallel between Inga and Otto, isolating *internal neural storage vs. external paper storage* as the sole difference.',
    teachingTakeaway:
      'Inga vs. Otto is a controlled philosophical experiment isolating *inside vs. outside skin* while holding functional role constant.',
    distractorAnalysis: {
      0: {
        trapName: 'Story Error',
        whyTempting: 'None.',
        refutation: 'Both intend and walk to MoMA on 53rd Street.',
      },
      2: {
        trapName: 'Tech Anachronism',
        whyTempting: 'Modern devices.',
        refutation: 'Inga uses biological memory; Otto uses a paper notebook.',
      },
      3: {
        trapName: 'Critics’ Claim vs. Story',
        whyTempting: 'Internalists deny Otto had a *prior dispositional* belief.',
        refutation: 'Once Otto reads his notebook, even critics agree he holds an occurrent belief; the debate targets *standing dispositional belief* before opening it.',
      },
    },
  },
  {
    id: 'c4e-q192',
    number: 192,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Dynamic Loops vs. Static Storage in Extended Mind',
    sourceAnchor: 'Andy Clark (2008); Menary (2007)',
    stem: 'Why is **sketching architectural floor plans** on paper actually an *even stronger* illustration of Extended Mind than Otto’s static address lookup?',
    options: [
      'Because buildings are larger than notebooks.',
      'Because sketching engages a rapid **continuous bidirectional perceptual-motor loop** (draw line → visually discover unexpected spatial collision → erase/redraw → discover new layout), visibly weaving internal imagination and external marks into one real-time discovery engine.',
      'Because architectural sketches require zero visual perception.',
      'Because Otto’s notebook never involved writing.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In static lookup (Otto reading "53rd St."), critics argue the notebook acts just like a passive hard drive. In active sketching or diagramming (Clark 2008; Kirsh), pen, eye, and cortex interlock in rapid *closed-loop transformation* where neither brain nor paper alone holds the emerging solution!',
    teachingTakeaway:
      'Dynamic sketching/diagramming beats static address-lookup as proof of tightly coupled brain–artifact reasoning.',
    distractorAnalysis: {
      0: {
        trapName: 'Physical Scale Fallacy',
        whyTempting: 'None.',
        refutation: 'Irrelevant.',
      },
      2: {
        trapName: 'Sensory Contradiction',
        whyTempting: 'None.',
        refutation: 'Visual feedback from emerging strokes drives the loop.',
      },
      3: {
        trapName: 'Factual Error',
        whyTempting: 'None.',
        refutation: 'Otto writes new entries whenever he learns fresh information.',
      },
    },
  },
  {
    id: 'c4e-q193',
    number: 193,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Functionalism’s Role in HEC: Role vs. Realizer',
    sourceAnchor: 'Michael Wheeler (2010); Andy Clark (2008)',
    stem: 'Why does Michael Wheeler (2010) argue that Extended Mind rests ultimately on **common-sense / coarse causal-role functionalism** combined with **multiple realizability**?',
    options: [
      'Because functionalism requires carbon-only brain chemistry.',
      'Because identifying cognitive kinds by **what causal-functional work they do** (rather than internal biochemical realizer stuff) implies that *any* substrate—neural or brain-plus-paper—realizing that functional profile realizes the cognitive state.',
      'Because Wheeler rejects all functionalism in favor of Cartesian dualism.',
      'Because multiple realizability proves notebooks cannot realize beliefs.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Extended Mind is literally **trans-cranial Multiple Realizability**! Just as Putnam argued silicon or Martian brains could realize pain/belief via functional role, Clark & Chalmers argue hybrid *neuron-plus-notebook* architectures realize dispositional memory.',
    teachingTakeaway:
      'Extended Mind = Multiple Realizability across the skin boundary (functional role beats carbon geography).',
    distractorAnalysis: {
      0: {
        trapName: 'Bio-Chauvinist Reversal',
        whyTempting: 'None.',
        refutation: 'Carbon exclusivity is Type Identity’s bio-chauvinism, the exact opposite of functionalism.',
      },
      2: {
        trapName: 'Absurd Alignment',
        whyTempting: 'None.',
        refutation: 'Wheeler is a naturalist Heideggerian/functionalist cognitive philosopher.',
      },
      3: {
        trapName: 'Direction Error',
        whyTempting: 'None.',
        refutation: 'Multiple realizability *supports* substrate-neutral extension, rather than blocking it.',
      },
    },
  },
  {
    id: 'c4e-q194',
    number: 194,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Polger & Shapiro’s Critique Applied to Extended Mind',
    sourceAnchor: 'Thomas Polger & Lawrence Shapiro, The Multiple Realization Book (2016)',
    stem: 'How would Thomas Polger and Lawrence Shapiro (2016) critique First-Wave Extended Mind claims about Otto’s notebook using their **"Official Recipe"** for Multiple Realizability?',
    options: [
      'They would declare Otto’s notebook superior to human neurons in every task.',
      'They would ask whether Otto’s notebook and Inga’s hippocampus genuinely perform the **exact same fine-grained cognitive function** (*differing in relevant mechanism*)—or whether matched grain sizes reveal Otto is performing a *different* cognitive task (perceptual symbol lookup rather than associative reconstructive recall), weakening Parity.',
      'They would argue corkscrews prove Otto’s notebook is conscious.',
      'They would endorse Radical Enactivism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Cross-suite gold! Just as Polger & Shapiro deflated cheap MR claims by demanding matched functional/mechanistic grain, they press Wave-1 Parity: describe memory coarsely ("stores 53rd St.") and Otto matches Inga; match grain finely ("associative reconstructive consolidation vs. literal static inscription") and they perform *different* functions—pushing HEC toward Wave-2 *Complementarity*!',
    teachingTakeaway:
      'Matching functional grain exposes Wave-1 Parity gaps—showing why Wave-2 *Complementarity* (different mechanisms adding distinct strengths) is stronger.',
    distractorAnalysis: {
      0: {
        trapName: 'Exaggerated Endorsement',
        whyTempting: 'None.',
        refutation: 'Polger & Shapiro are skeptical of easy MR claims and lean toward Type Identity / conservative cognition.',
      },
      2: {
        trapName: 'Corkscrew Misuse',
        whyTempting: 'Polger & Shapiro analyze corkscrews as classic MR foils!',
        refutation: 'Waiter’s corkscrews vs. winged corkscrews illustrate mechanistic differences *without* attributing consciousness to notebooks.',
      },
      3: {
        trapName: 'Camp Swap',
        whyTempting: 'None.',
        refutation: 'Polger & Shapiro defend neo-identity physicalism, not Radical Enactivism.',
      },
    },
  },
  {
    id: 'c4e-q195',
    number: 195,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Clark on "Parity vs. Complementarity" Peace Treaty',
    sourceAnchor: 'Andy Clark (2008, 2010); John Sutton (2010)',
    stem: 'Why does John Sutton (2010) view First-Wave *Parity* and Second-Wave *Complementarity* as **allies rather than mortal enemies**?',
    options: [
      'Because neither wave mentions external artifacts.',
      'Because *Parity* works as a useful initial **location-neutrality test** defeating naive skull prejudice, while *Complementarity* explains *why* brains eagerly recruit non-neural exograms with radically different properties.',
      'Because Sutton rejects all external exograms.',
      'Because Complementarity proves Inga actually carries a notebook too.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sutton explicitly framed Wave 1 and Wave 2 as complementary stages of one Extended Mind research program: Parity clears away bio-chauvinist borders; Complementarity builds the rich cognitive-scientific theory of how dissimilar neural and external media interlock.',
    teachingTakeaway:
      'Wave 1 clears the skull border (location neutrality); Wave 2 explains the diverse cognitive division of labor across dissimilar parts.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Denial',
        whyTempting: 'None.',
        refutation: 'Both waves focus squarely on brain–artifact loops.',
      },
      2: {
        trapName: 'Self-Contradiction',
        whyTempting: 'None.',
        refutation: 'Sutton literally championed *exograms* in cognitive science.',
      },
      3: {
        trapName: 'Story Distortion',
        whyTempting: 'None.',
        refutation: 'Inga relies strictly on biological recall.',
      },
    },
  },
  {
    id: 'c4e-q196',
    number: 196,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Epistemic Action in Everyday Math & Finger Counting',
    sourceAnchor: 'Kirsh & Maglio (1994); Clark (2008); Goldin-Meadow (2003)',
    stem: 'When a child counts on their fingers to solve `8 + 5`, why does this act simultaneously demonstrate **Embodied** offloading and **Epistemic Action**?',
    options: [
      'Because fingers physically produce numbers inside the chalkboard.',
      'Because using visible fingers temporarily holds intermediate addends externally in visual-tactile space—reducing internal working-memory load via physical action rather than advancing a non-cognitive physical goal.',
      'Because counting on fingers slows down children permanently.',
      'Because fingers carry non-derived semantic rules in fingernails.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Raising five fingers doesn’t move physical blocks closer to a shelf (not pragmatic); it instantiates an externalized bodily tally register that frees internal working memory—showing how Embodied action and Epistemic Action overlap naturally!',
    teachingTakeaway:
      'Finger counting turns visible hand posture into an immediate embodied tally register.',
    distractorAnalysis: {
      0: {
        trapName: 'Physical Nonsense',
        whyTempting: 'None.',
        refutation: 'Fingers don’t print marks onto chalkboards.',
      },
      2: {
        trapName: 'Pedagogical Myth',
        whyTempting: 'Old-fashioned rote teachers discouraged finger counting.',
        refutation: 'Cognitive science confirms finger counting aids early arithmetic acquisition and neural number-line representation.',
      },
      3: {
        trapName: 'Absurd Materialism',
        whyTempting: 'Adams & Aizawa phrase.',
        refutation: 'Fingernails carry no intrinsic semantics.',
      },
    },
  },
  {
    id: 'c4e-q197',
    number: 197,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Kirchhoff & Kiverstein: Nested Diachronic Constitution',
    sourceAnchor: 'Michael Kirchhoff & Julian Kiverstein, Extended Consciousness and Predictive Processing (2019)',
    stem: 'How do Kirchhoff and Kiverstein (2019) answer Adams and Aizawa’s **Coupling–Constitution Fallacy** using **diachronic (across-time) constitution**?',
    options: [
      'They agree constitution can only be strictly instantaneous and static inside bone.',
      'They argue cognitive processes are **essentially temporal, dynamically unfolding processes** (*diachronic* rather than static snap-shots), so reciprocal causal coupling *over time* across neural, bodily, and environmental loops literally *constitutes* the unfolding process rather than sitting beside it.',
      'They deny causation exists in physics.',
      'They claim Otto’s notebook thinks silently even after Otto dies.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Adams & Aizawa assumed classical *synchronic material constitution* (like marble constituting a statue at an instant *t*, where causal coupling is always separate). Kirchhoff & Kiverstein argue *processes* (like a melody or conversation) are constituted **diachronically** by mutually constraining causal interactions unfolding across time!',
    teachingTakeaway:
      'Processes aren’t static statues: across-time reciprocal causal coupling *is* what constitutes a dynamic process (*diachronic constitution*).',
    distractorAnalysis: {
      0: {
        trapName: 'Synchronic Bias',
        whyTempting: 'Standard metaphysics focuses on statues/lumps of clay.',
        refutation: 'Third-Wave theorists explicitly contrast *diachronic process constitution* against static synchronic constitution.',
      },
      2: {
        trapName: 'Humean Fabrication',
        whyTempting: 'None.',
        refutation: 'They rely fundamentally on real physical causal loops.',
      },
      3: {
        trapName: 'Posthumous Nonsense',
        whyTempting: 'None.',
        refutation: 'Without an active coupling agent, static ink is just an uncoupled artifact.',
      },
    },
  },
  {
    id: 'c4e-q198',
    number: 198,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Extended Memory vs. Confabulation & Source Monitoring',
    sourceAnchor: 'Clark & Chalmers (1998); Heersmink (2015); Michaelian (2012)',
    stem: 'What happens to **extended memory accountability** if a prankster secretly erases "53rd St." in Otto’s notebook and writes "22nd St." while Otto sleeps?',
    options: [
      'Otto automatically rejects the prank because paper rejects bad ink.',
      'If Otto still automatically endorses the forged entry upon waking without noticing tampering, Extended Mind predicts **Otto now holds a false standing belief** ("MoMA is on 22nd St.")—analogous to someone implanting a false memory via neurosurgery or hypnotic suggestion in Inga!',
      'Otto’s biological Alzheimer’s instantly heals.',
      'Nothing changes in Otto’s morning behavior.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A wonderful diagnostic check! Parity cuts *both* ways: if Otto’s notebook constitutes his standing memory, then tampering secretly with his notebook is functionally equivalent to tampering directly with Inga’s hippocampal synapses—inducing a false memory/belief and misdirecting Otto’s morning walk!',
    teachingTakeaway:
      'Secretly editing Otto’s notebook = memory tampering; Parity applies equally to true and false induced beliefs.',
    distractorAnalysis: {
      0: {
        trapName: 'Magical Paper',
        whyTempting: 'None.',
        refutation: 'Paper cannot resist hostile edits—precisely Sterelny’s trust vulnerability warning!',
      },
      2: {
        trapName: 'Medical Miracle',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      3: {
        trapName: 'Behavioral Contradiction',
        whyTempting: 'Passive externalism leaves behavior unchanged.',
        refutation: 'Active Externalism predicts Otto immediately walks to 22nd St. instead of 53rd St.!',
      },
    },
  },
  {
    id: 'c4e-q199',
    number: 199,
    tier: 'Basic',
    subfield: 'extended-embedded-mind',
    topic: 'Clark’s "Dorsal/Ventral vs. Extended Mind" & Scaffolding',
    sourceAnchor: 'Andy Clark, Supersizing the Mind (2008), Ch. 1–2',
    stem: 'Why does Andy Clark cite **sticky notes on a refrigerator**, **slide rules**, and **architectural drafting tables** alongside Otto’s notebook?',
    options: [
      'To prove only Alzheimer’s patients ever extend their minds.',
      'To demonstrate that **neurotypical everyday human cognition** pervasively outsources storage, geometric constraint checking, and sequence tracking into cheap environmental props—Otto is merely a dramatic memory-loss spotlight on normal human cognitive design.',
      'To argue refrigerators possess conscious qualia.',
      'To reject all mathematical notation.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Students often think Extended Mind applies only to neurological impairment like Otto’s Alzheimer’s! Clark emphasizes that *every* neurotypical engineer, mathematician, and cook routinely offloads cognitive work onto whiteboards, sticky notes, and diagrams.',
    teachingTakeaway:
      'Otto makes extended memory vivid via Alzheimer’s, yet *all* neurotypical human cognition leans constantly on external scaffolds.',
    distractorAnalysis: {
      0: {
        trapName: 'Pathology-Only Misread',
        whyTempting: 'Otto has Alzheimer’s.',
        refutation: 'Standard pen-and-paper multiplication and Tetris rotations occur in healthy neurotypical adults!',
      },
      2: {
        trapName: 'Panpsychist Parody',
        whyTempting: 'None.',
        refutation: 'Clark rejects extended consciousness into static props.',
      },
      3: {
        trapName: 'Self-Contradiction',
        whyTempting: 'None.',
        refutation: 'Math notation is a flagship extended-mind example.',
      },
    },
  },
  {
    id: 'c4e-q200',
    number: 200,
    tier: 'Expert',
    subfield: 'extended-embedded-mind',
    topic: 'Sterelny on Why HEC’s Boundary Debate Often Misses Real Science',
    sourceAnchor: 'Kim Sterelny (2010), "Minds: Extended or Scaffolded?"',
    stem: 'What pragmatic verdict does Kim Sterelny (2010) deliver on the endless metaphysical tug-of-war between Clark’s **HEC** and Rupert’s **HEMC**?',
    options: [
      'HEMC proves human brains never interact with tools.',
      'Once both camps agree that external niches profoundly transform human cognitive performance and evolution, obsessing over a binary "literally inside vs. outside the mind" threshold obscures the far richer scientific continuum of **niche trust, entrenchment, and collective scaffolding**.',
      'Binary skull boundaries solve every problem in evolutionary anthropology.',
      'Only solo notebooks deserve empirical study.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sterelny cuts through metaphysical deadlock: whether you call a ship navigator’s chart "extended cognition" or "embedded cognitive scaffolding," the crucial scientific questions ask *how reliable, entrenched, and collectively engineered* those resources are across evolutionary time.',
    teachingTakeaway:
      'Sterelny’s pivot: move from binary metaphysical border disputes ("in vs. out") to empirical dimensions of *trust, entrenchment, and shared niches*.',
    distractorAnalysis: {
      0: {
        trapName: 'HEMC Caricature',
        whyTempting: 'Internalism.',
        refutation: 'Rupert’s HEMC explicitly champions studying intensive brain–tool causal loops.',
      },
      2: {
        trapName: 'Inverted Conclusion',
        whyTempting: 'None.',
        refutation: 'Sterelny critiques binary boundary obsession as unproductive.',
      },
      3: {
        trapName: 'Scope Inversion',
        whyTempting: 'Otto.',
        refutation: 'Sterelny criticizes Otto precisely for being an atypical *solo* edge case rather than collective apprenticeship.',
      },
    },
  },
  {
    id: 'c4e-q201',
    number: 201,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Heersmink’s Dimensions of Cognitive Artifacts',
    sourceAnchor: 'Richard Heersmink (2015), "Dimensions of Integration in Embedded and Extended Cognitive Systems"',
    stem: 'Building on Sutton, Menary, and Sterelny, how does Richard Heersmink (2015) systematize the transition from **Embedded** tools to **Extended** cognitive systems?',
    options: [
      'Via a single arbitrary coin toss.',
      'Through a **multidimensional continuum** of integration metrics—including *information flow* (one-way vs. bidirectional), *reliability*, *durability*, *trust*, *procedural transparency*, *individualization*, and *cognitive transformation*.',
      'Solely by measuring whether the artifact costs over USD 100.',
      'By checking if the artifact runs strictly on vacuum tubes.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Heersmink replaced Clark & Chalmers’ quick 4-item checklist with an eight-dimension integration matrix (reliability, durability, trust, procedural/informational transparency, individualization, transformation, bandwidth/direction of flow)—giving empirical researchers a graded tool to score any artifact from loosely embedded to deeply extended.',
    teachingTakeaway:
      'Extendedness isn’t a crude light switch—Heersmink scores tools across bidirectional flow, transparency, trust, and personalization.',
    distractorAnalysis: {
      0: {
        trapName: 'Arbitrariness Joke',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      2: {
        trapName: 'Economic Nonsense',
        whyTempting: 'None.',
        refutation: 'A cheap paper notebook often integrates deeper than an expensive unfamiliar workstation.',
      },
      3: {
        trapName: 'Hardware Anachronism',
        whyTempting: 'None.',
        refutation: 'Substrate-independent criteria.',
      },
    },
  },
  {
    id: 'c4e-q202',
    number: 202,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Procedural Transparency (Heidegger’s Ready-to-Hand)',
    sourceAnchor: 'Martin Heidegger (1927); Andy Clark (2008); Richard Heersmink (2015)',
    stem: 'What does **procedural transparency** (inspired by Heidegger’s *ready-to-hand* hammer vs. *present-at-hand* broken hammer) mean for a seamlessly extended cognitive tool?',
    options: [
      'The tool is physically made of clear glass.',
      'When fluent, the user **looks/thinks *through* the tool directly toward the task** without consciously noticing the interface itself—only noticing the tool as an external obstacle when it glitches or breaks.',
      'The user must read the instruction manual aloud before every tap.',
      'The tool automatically hides all its outputs.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Like a blind person feeling the pavement at the cane tip—or a fluent typist thinking directly into words on screen without hunting keys—a transparent cognitive extension vanishes from conscious focal friction until a dead battery or broken key suddenly thrusts it back as an external object!',
    teachingTakeaway:
      'Transparent tools disappear into agency ("thinking *through* them"); glitching tools snap back into alien objects (*present-at-hand*).',
    distractorAnalysis: {
      0: {
        trapName: 'Optical Literalism',
        whyTempting: '"Transparent."',
        refutation: 'Procedural/phenomenological transparency means *attentional effortlessness*, not clear glass.',
      },
      2: {
        trapName: 'Opacity Description',
        whyTempting: 'Novice learning.',
        refutation: 'Conscious manual-reading is *procedural opacity*, the opposite of transparency.',
      },
      3: {
        trapName: 'Information Hiding Trap',
        whyTempting: 'None.',
        refutation: 'Outputs are *hyper-accessible* to the user—the *mechanics of the tool itself* drop out of explicit attention.',
      },
    },
  },
  {
    id: 'c4e-q203',
    number: 203,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Smartphones, Personalization & Algorithmic Drift',
    sourceAnchor: 'Chalmers (2008); Clowes (2015); Smart (2018)',
    stem: 'Why might a **personalized digital notes app** pass *Trust & Glue* cleanly while a **constantly changing algorithmic feed or remote cloud model** fails?',
    options: [
      'Digital notes apps contain no silicon transistors.',
      'A local notes app preserves **diachronic personal ownership, predictability, and user-controlled stability**, whereas remote vendor-controlled algorithms silently shift objective functions, delete/re-rank entries, and inject third-party commercial goals.',
      'Cloud models never use electricity.',
      'Paper notes cannot be copied digitally.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Paul Smart and Robert Clowes highlight **vendor control & algorithmic drift**: Otto controls what enters his private notebook; when remote corporate servers silently retrain weights, push ads, or alter retrieval rankings overnight, external control compromises constitutive personal agency.',
    teachingTakeaway:
      'Ownership and stability matter: a user-controlled digital notebook integrates cleanly; silently drifting corporate feeds undermine cognitive sovereignty.',
    distractorAnalysis: {
      0: {
        trapName: 'Hardware Falsehood',
        whyTempting: 'None.',
        refutation: 'Apps run on standard smartphone silicon.',
      },
      2: {
        trapName: 'Absurd Distractor',
        whyTempting: 'None.',
        refutation: 'Cloud servers consume massive electricity.',
      },
      3: {
        trapName: 'Factual Error',
        whyTempting: 'None.',
        refutation: 'OCR/scanning easily digitizes paper.',
      },
    },
  },
  {
    id: 'c4e-q204',
    number: 204,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Clark’s "Naked Mind" vs. "Cyborg" Thesis',
    sourceAnchor: 'Andy Clark, Natural-Born Cyborgs (Oxford UP, 2003)',
    stem: 'Why did Andy Clark title his 2003 book ***Natural-Born Cyborgs***?',
    options: [
      'Because human babies are born with metallic titanium implants in their skulls.',
      'Because human biological brains evolved specifically as **plastic, open-ended tool-recruiting engines** (*naturally* predisposed to merge seamlessly with non-biological scaffolds—from language and pencils to smartphones—long before literal implants).',
      'Because cyborgs cannot experience emotions.',
      'Because Clark denied humans belong to the primate order.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Clark dissolves the "natural human vs. artificial cyborg" panic: we didn’t become cyborgs only when smartphones arrived—our abnormally plastic neocortex evolved *to lock effortlessly onto external cognitive prostheses* (speech, tallies, writing, watches, laptops)!',
    teachingTakeaway:
      'Humans are *natural-born cyborgs* because biological neuroplasticity evolved specifically to dovetail with external tools.',
    distractorAnalysis: {
      0: {
        trapName: 'Sci-Fi Literalism',
        whyTempting: 'Word "cyborg."',
        refutation: 'Clark emphasizes non-invasive cognitive merging with cultural/technological tools, not birth hardware.',
      },
      2: {
        trapName: 'Robotic Stereotype',
        whyTempting: 'Pop sci-fi tropes.',
        refutation: 'Human affective life integrates right alongside cognitive tools.',
      },
      3: {
        trapName: 'Biological Absurdity',
        whyTempting: 'None.',
        refutation: 'Clark grounds our tool-plasticity explicitly in primate evolutionary biology.',
      },
    },
  },
  {
    id: 'c4e-q205',
    number: 205,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Why Adams & Aizawa Reject "Process Externalism" in Tetris',
    sourceAnchor: 'Adams & Aizawa, The Bounds of Cognition (2008), Ch. 4',
    stem: 'How do Adams and Aizawa reinterpret **Kirsh and Maglio’s Tetris rotation** results so they fit strictly inside internalist cognition without conceding Extended Mind?',
    options: [
      'They claim Tetris players never touch the physical keyboard.',
      'They argue pressing the rotation key is merely a **motor output generating a fresh visual perceptual input**—so *real cognitive calculation* still happens exclusively inside the brain before sending motor commands and after receiving retinal pixels (*input–brain–output* sandwich).',
      'They deny computer screens emit photons.',
      'They declare Tetris players lack conscious visual perception.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Internalists grant the exact ~100 ms vs. ~800 ms data! They simply slice the loop cleanly at the skin: brain decides to hit rotate (output) → screen rotates zoid (external non-cognitive physics) → eyes see rotated zoid (input) → brain matches gap (cognition). Only Parity + Mutual Manipulability contest that slicing.',
    teachingTakeaway:
      'Internalists carve the Tetris loop at the epidermis: motor command out → non-cognitive screen physics → retinal input back in.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Denial',
        whyTempting: 'None.',
        refutation: 'Obviously players press keys.',
      },
      2: {
        trapName: 'Optics Nonsense',
        whyTempting: 'None.',
        refutation: 'Photons carry the visual input back to the eye.',
      },
      3: {
        trapName: 'Absurd Claim',
        whyTempting: 'None.',
        refutation: 'Visual awareness of the screen is central.',
      },
    },
  },
  {
    id: 'c4e-q206',
    number: 206,
    tier: 'Expert',
    subfield: 'extended-embedded-mind',
    topic: 'Sprevak & Colombo: Explanatory Pragmatism vs. Metaphysical Fact',
    sourceAnchor: 'Mark Sprevak (2010); Matteo Colombo (2014); Michael Kirchhoff (2012)',
    stem: 'What meta-philosophical suspicion has emerged in recent philosophy of cognitive science regarding the 25-year standoff between **Extended (HEC)** and **Embedded (HEMC)** accounts?',
    options: [
      'Both camps forgot how to write academic journal articles.',
      'Because HEC and HEMC often yield **empirically identical behavioral predictions** on everyday tasks, some philosophers argue the dispute is partly *pragmatic/explanatory-grain choice*—until distinct mechanistic interventions (Kaplan) or normative/ethical stakes (Carter & Palermos) break the tie.',
      'HEMC predicts Tetris players freeze permanently.',
      'HEC predicts pencils melt when calculating algebra.',
    ],
    correctIndex: 1,
    correctExplanation:
      'When two models ("brain + notebook = one system" vs. "brain = system causally coupled to notebook") predict the *exact same reaction times and errors*, philosophy of science asks whether the choice turns on explanatory elegance, interventionist mutual manipulability, or legal/epistemic responsibility.',
    teachingTakeaway:
      'Empirical equivalence pushes the HEC/HEMC debate toward mechanistic demarcation (Kaplan) and normative/legal accountability.',
    distractorAnalysis: {
      0: {
        trapName: 'Facetious Distractor',
        whyTempting: 'None.',
        refutation: 'Thousands of pages have been published!',
      },
      2: {
        trapName: 'Empirical Nonsense',
        whyTempting: 'None.',
        refutation: 'HEMC accommodates fluid Tetris play completely.',
      },
      3: {
        trapName: 'Absurd Joke',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'c4e-q207',
    number: 207,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Epistemic vs. Pragmatic Action: Hybrid Cases',
    sourceAnchor: 'Kirsh & Maglio (1994)',
    stem: 'Can a single physical action—such as *slowly tilting a partly opaque milk carton to feel its weight shift while pouring*—serve **both epistemic and pragmatic** functions simultaneously?',
    options: [
      'No; Kirsh & Maglio proved every physical movement must be 100% pure epistemic or 100% pure pragmatic.',
      'Yes; physical movements are frequently **hybrid**, advancing a physical goal (pouring milk) while simultaneously generating informational feedback (gauging remaining volume and flow rate) to simplify control.',
      'Only if the carton has a barcode.',
      'Only inside Tetris video games.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kirsh & Maglio explicitly note that epistemic and pragmatic functions often blend in a single skillful movement—such as probing an unfamiliar lock while turning a key, or tilting a bottle to pour and sense remaining liquid simultaneously.',
    teachingTakeaway:
      'Epistemic vs. pragmatic is a functional distinction, not a ban on single bodily actions serving both roles at once.',
    distractorAnalysis: {
      0: {
        trapName: 'False Dichotomy',
        whyTempting: 'Clear conceptual definitions.',
        refutation: 'Real-world sensorimotor behavior seamlessly interleaves epistemic and pragmatic goals.',
      },
      2: {
        trapName: 'Irrelevant Detail',
        whyTempting: 'None.',
        refutation: 'Barcodes do not affect fluid dynamics.',
      },
      3: {
        trapName: 'Scope Error',
        whyTempting: 'Tetris is the famous study.',
        refutation: 'Kirsh & Maglio explicitly generalized epistemic action across everyday kitchens, workshops, and interfaces.',
      },
    },
  },
  {
    id: 'c4e-q208',
    number: 208,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Extended Will & Extended Emotion (Krueger, Slaby, Colombetti)',
    sourceAnchor: 'Giovanna Colombetti & Tom Roberts (2015); Joel Krueger (2014)',
    stem: 'Extending Clark & Chalmers beyond cool beliefs like museum addresses, how do **Colombetti, Krueger, and Slaby** argue **affective emotions and moods** can be *scaffolded or extended*?',
    options: [
      'By claiming Spotify speakers feel personal sadness.',
      'By showing humans actively recruit external **affective niches**—musical playlists, comforting textures, architectural spaces, grieving rituals—as closed-loop affective regulators that co-shape and sustain emotional episodes (*affective scaffolding / extended emotion*).',
      'By proving emotions exist only in written tax forms.',
      'By denying human brains have amygdalae or insulae.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just as Otto regulates memory via ink, a musician playing a cello or listener curating a sad playlist enters a bidirectional affective feedback loop (*sound → bodily arousal → altered playing/listening → deepened grief/calm*)—pioneering **4E Affectivity**!',
    teachingTakeaway:
      'Not just cold cognition: music, rituals, and spaces dynamically scaffold and regulate extended affective states.',
    distractorAnalysis: {
      0: {
        trapName: 'Isolated-Prop Fallacy',
        whyTempting: 'Same mistake as thinking Otto’s paper believes on its own!',
        refutation: 'Affective extension belongs to the *coupled listener-plus-music loop*, never an unplugged speaker alone.',
      },
      2: {
        trapName: 'Absurd Example',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Anatomical Nonsense',
        whyTempting: 'None.',
        refutation: 'Insula and amygdala remain vital neural hubs inside the affective loop.',
      },
    },
  },
  {
    id: 'c4e-q209',
    number: 209,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Rowlands’ "Deed vs. Thought" Ownership Condition',
    sourceAnchor: 'Mark Rowlands (2010), Ch. 3–4',
    stem: 'To stop Cognitive Bloat from attributing *everything in your room* to your mind, what **Ownership Condition** does Mark Rowlands (2010) require for an external process to count as cognitive?',
    options: [
      'A notarized sales receipt from a stationery store.',
      'The external information-manipulating process must **belong to a cognitive subject’s integrated intentional activity**—making information available to the subject’s wider representational/behavioral economy rather than running detached in a stranger’s pocket.',
      'The object must weigh under 200 grams.',
      'The object must be painted blue.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rowlands emphasizes *epistemic/personal ownership* (distinct from legal property!): an external process is part of *your* mind only when it integrates functionally into *your* intentional representational and behavioral stream.',
    teachingTakeaway:
      'Legal ownership of a book ≠ cognitive ownership; integration into an organism’s active intentional stream is mandatory.',
    distractorAnalysis: {
      0: {
        trapName: 'Legal Property Pun',
        whyTempting: '"Ownership."',
        refutation: 'A stolen notebook you use daily can cognitively extend your mind, while a legally purchased unread book on a shelf does not!',
      },
      2: {
        trapName: 'Arbitrary Metric',
        whyTempting: 'None.',
        refutation: 'Weight is irrelevant.',
      },
      3: {
        trapName: 'Absurd Constraint',
        whyTempting: 'None.',
        refutation: 'Color is irrelevant.',
      },
    },
  },
  {
    id: 'c4e-q210',
    number: 210,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Extended Perception vs. Extended Belief',
    sourceAnchor: 'Alva Noë (2004); Clark & Chalmers (1998)',
    stem: 'How does **Otto’s Notebook** (extended *standing dispositional belief*) differ structurally from **a blind walker’s cane** (extended *online perceptual/motor loop*)?',
    options: [
      'Canes extend static historical memory, whereas notebooks solely guide balance.',
      'Otto’s notebook stores durable **off-line exographic belief content** across time (governed by Trust & Glue), whereas the cane extends **online real-time sensorimotor exploration** and Body Schema without storing permanent factual entries.',
      'Neither tool involves physical contact with the human body.',
      'Both tools rely strictly on internet Wi-Fi.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Distinguishing **extended online processes** (cane probing, Tetris rotations, pen-and-paper multiplication) from **extended standing states** (Otto’s dispositional beliefs in a notebook) prevents applying "automatic endorsement of past entries" clumsily to real-time motor tools!',
    teachingTakeaway:
      'Online process extension (cane, Tetris) vs. standing-state extension (Otto’s notebook): different mechanisms, unified anti-skull spirit.',
    distractorAnalysis: {
      0: {
        trapName: 'Swapped Roles',
        whyTempting: 'Both extend mind.',
        refutation: 'Canes probe spatial terrain online; notebooks store standing propositional records.',
      },
      2: {
        trapName: 'Factual Error',
        whyTempting: 'None.',
        refutation: 'Hands hold canes and flip notebook pages physically.',
      },
      3: {
        trapName: 'Tech Anachronism',
        whyTempting: 'None.',
        refutation: 'Both canes and paper notebooks are completely offline analog tools.',
      },
    },
  },
  {
    id: 'c4e-q211',
    number: 211,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Cognitive Niche Construction in Animals (Non-Human Scaffolding)',
    sourceAnchor: 'Odling-Smee, Laland & Feldman (2003); Clark (2008); Sterelny (2012)',
    stem: 'Which non-human biological behavior best exemplifies **epistemic/cognitive niche construction** (modifying the external world specifically to simplify *information processing and orientation*) rather than solely physical shelter?',
    options: [
      'A boulder rolling randomly down an empty mountain.',
      'Leafcutter ants and termites laying **pheromone trail highways** (turning an external chemical gradient into collective spatial memory guiding foraging decisions without solo neural maps).',
      'A fish sleeping motionless in dark water.',
      'Clouds condensing into rain.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Pheromone trails (like beaver dams for ecology, or spider webs extended by Japyassú & Laland 2017!) literally export spatial path-memory into the external substrate—letting simple-brained ants solve shortest-path foraging problems collectively!',
    teachingTakeaway:
      'Ant pheromone trails = biological externalized spatial memory (*cognitive niche construction* in nature).',
    distractorAnalysis: {
      0: {
        trapName: 'Abiotic Physics',
        whyTempting: 'None.',
        refutation: 'Boulders are non-living and construct no cognitive niche.',
      },
      2: {
        trapName: 'Passive Stasis',
        whyTempting: 'None.',
        refutation: 'Sleeping modifies no informational environment.',
      },
      3: {
        trapName: 'Meteorology Distractor',
        whyTempting: 'None.',
        refutation: 'Pure weather physics.',
      },
    },
  },
  {
    id: 'c4e-q212',
    number: 212,
    tier: 'Expert',
    subfield: 'extended-embedded-mind',
    topic: 'Japyassú & Laland’s "Extended Spider Cognition"',
    sourceAnchor: 'Hilton F. Japyassú & Kevin N. Laland, "Extended Spider Cognition" (Animal Cognition, 2017)',
    stem: 'In Japyassú and Laland’s (2017) famous empirical analysis of orb-weaving spiders, how does the spider’s **silk web** function as an extended cognitive apparatus?',
    options: [
      'The web contains neurons with action potentials.',
      'By dynamically adjusting radial thread **silk tension**, the spider *pre-filters and tunes* vibrational frequency sensitivity in the web itself—effectively outsourcing sensory attention and prey-vs.-debris discrimination onto physical web mechanics.',
      'Spiders read human notebooks printed on silk.',
      'Web tension plays zero role in prey detection.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hungry spiders tighten specific radial silk threads to heighten sensitivity to tiny prey vibrations while slackening others to ignore wind noise—satisfying mutual manipulability between spider nervous system and silk web geometry!',
    teachingTakeaway:
      'Orb-weaver spiders tune silk tension to tune attention—outsourcing sensory filtering directly into spun geometry.',
    distractorAnalysis: {
      0: {
        trapName: 'Biological Literalism',
        whyTempting: 'None.',
        refutation: 'Silk is protein polymer, not nervous tissue.',
      },
      2: {
        trapName: 'Absurd Joke',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Empirical Inversion',
        whyTempting: 'None.',
        refutation: 'Thread tension directly determines vibrational signal transmission to spider legs.',
      },
    },
  },
  {
    id: 'c4e-q213',
    number: 213,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Sutton’s Critique of "Memory as Cold Storage"',
    sourceAnchor: 'John Sutton, Philosophy and Memory Traces (1998) & "Exograms" (2010)',
    stem: 'How does John Sutton’s work on biological memory (*distributed, reconstructive engrams*) sharpen his Wave-2 case for external **exograms**?',
    options: [
      'He argues biological engrams are crystal-clear static Polaroids.',
      'Because internal biological traces are *blended, superpositional, and context-reconstructed* (great for flexible creativity, terrible for exact verbatim archives), external exograms supply the **discrete static persistence** our wetware naturally lacks.',
      'He denies human brains form any synaptic traces.',
      'He restricts exograms solely to ancient Babylonian clay.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Classical philosophy misread biological memory as an inner filing cabinet—so Otto’s notebook looked like an outer copy of an inner filing cabinet! Sutton shows *neither* works like that: brains are dynamic associative networks, while notebooks/databases provide rigid archival scaffolding complementing them.',
    teachingTakeaway:
      'Internal brains aren’t filing cabinets—external exograms *are*, giving hybrid human minds both fluid association and rigid archive.',
    distractorAnalysis: {
      0: {
        trapName: 'Archival Brain Myth',
        whyTempting: 'Common folk metaphor.',
        refutation: 'Sutton spent his career dismantling the "brain-as-static-filing-cabinet" myth.',
      },
      2: {
        trapName: 'Absurd Denial',
        whyTempting: 'None.',
        refutation: 'Sutton studies distributed neural memory traces deeply.',
      },
      3: {
        trapName: 'Historical Narrowing',
        whyTempting: 'Clay tablets are early exograms.',
        refutation: 'Exograms span clay, paper, diagrams, scores, and digital computers.',
      },
    },
  },
  {
    id: 'c4e-q214',
    number: 214,
    tier: 'Basic',
    subfield: 'extended-embedded-mind',
    topic: 'Clark’s "Principle of Ecological Assembly"',
    sourceAnchor: 'Andy Clark, Supersizing the Mind (2008), Ch. 1',
    stem: 'What does Andy Clark’s **Principle of Ecological Assembly (PEA)** state?',
    options: [
      'Human brains ignore all external shortcuts and always compute internally.',
      'In solving real-world problems, the biological brain opportunistically **recruits and cobbles together** whatever mix of neural, bodily, and external environmental resources gets the job done most cheaply and reliably.',
      'Only recyclable cardboard tools count as cognitive.',
      'Every cognitive task must use an exact 50/50 split of brain and paper.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Clark’s PEA (paired later with complexity-penalized Predictive Processing!) explains *why* minds spill outward: natural selection builds lazy, frugal opportunists that grab fast optical invariants, finger counts, or pocket notebooks whenever doing so beats pure cranial grunt-work.',
    teachingTakeaway:
      'Brains are frugal opportunists: assemble whichever mix of neural, bodily, and external tricks solves the task cheapest.',
    distractorAnalysis: {
      0: {
        trapName: 'Internalist Reversal',
        whyTempting: 'None.',
        refutation: 'Exact opposite of PEA.',
      },
      2: {
        trapName: 'Literal "Ecological" Pun',
        whyTempting: 'Recycling.',
        refutation: '"Ecological" means organism–environment systemic assembly, not environmentalism.',
      },
      3: {
        trapName: 'Arbitrary Quota',
        whyTempting: 'None.',
        refutation: 'The brain/world mix shifts flexibly per task.',
      },
    },
  },
  {
    id: 'c4e-q215',
    number: 215,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Clark’s "007 Principle" (Know Only As Much As Needed)',
    sourceAnchor: 'Andy Clark, Microcognition (1989) & Being There (1997)',
    stem: 'What does Andy Clark’s **"007 Principle"** prescribe for embodied and embedded cognitive agents?',
    options: [
      'Secretly carry spy gadgets inside every shoe.',
      '"In general, evolved creatures will neither store nor process information in costly ways when they can use the **structure of the environment** and their own operations upon it as a convenient stand-in for the information-processing operations concerned."',
      'Always build the largest possible internal 3D symbolic encyclopedia.',
      'Never update beliefs when new sensory data arrives.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Named playfully for James Bond ("know only as much as you need to get the job done"), Clark’s 007 Principle captures epistemic parsimony: don’t waste metabolically expensive cortex duplicating information already sitting visibly on the table or screen!',
    teachingTakeaway:
      '007 Principle: leave world-information in the world and sample it on demand rather than burning brain energy copying it.',
    distractorAnalysis: {
      0: {
        trapName: 'Pop-Culture Literalism',
        whyTempting: '007.',
        refutation: 'Playful name for information-parsimony.',
      },
      2: {
        trapName: 'GOFAI Reversal',
        whyTempting: 'None.',
        refutation: 'Exact foil of the 007 Principle.',
      },
      3: {
        trapName: 'Dogmatism Error',
        whyTempting: 'None.',
        refutation: 'World-sampling continuously updates action.',
      },
    },
  },
  {
    id: 'c4e-q216',
    number: 216,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Adams & Aizawa: The "Pencil" Counterexample',
    sourceAnchor: 'Adams & Aizawa (2001)',
    stem: 'When Adams and Aizawa say "Nobody thinks a **pencil** thinks just because a mathematician uses it to solve calculus," how does Clark reply?',
    options: [
      'Clark insists the wooden pencil literally feels anxious during calculus exams.',
      'Clark replies nobody thinks an isolated neuron thinks either! The claim is never that the *pencil alone* thinks, but that **the coupled mathematician-plus-pencil-and-paper system** executes an extended cognitive process.',
      'Clark bans pencils from Extended Mind examples.',
      'Clark claims pens think while pencils do not.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Always catch the **Part-vs.-Whole Trap**: asking "does this piece of paper or pencil think?" is like cutting one synapse out of your frontal lobe and asking "does this tiny wet filament understand calculus?" Only the integrated *system* thinks.',
    teachingTakeaway:
      'Never ask if the notebook or pencil *thinks alone*—ask whether the *brain-plus-tool loop* executes an extended cognitive process.',
    distractorAnalysis: {
      0: {
        trapName: 'Animist Caricature',
        whyTempting: 'Mocking HEC.',
        refutation: 'Clark rejects pan-pencil-animism completely.',
      },
      2: {
        trapName: 'False Surrender',
        whyTempting: 'None.',
        refutation: 'Pen-and-paper calculation remains a core example.',
      },
      3: {
        trapName: 'Arbitrary Joke',
        whyTempting: 'None.',
        refutation: 'Nonsense.',
      },
    },
  },
  {
    id: 'c4e-q217',
    number: 217,
    tier: 'Advanced',
    subfield: 'extended-embedded-mind',
    topic: 'Clark’s "Parity vs. Functionalism" on Emotional/Moral Agency',
    sourceAnchor: 'Clark & Chalmers (1998); Levy (2007)',
    stem: 'If an individual’s moral deliberation or willpower relies deeply on a personal commitment-contract journal or trusted accountability partner (satisfying Trust & Glue), what happens to **extended agency**?',
    options: [
      'Moral responsibility vanishes completely whenever anyone uses a planner.',
      'Responsibility and agency extend seamlessly across the *coupled planning actions*—meaning cultivating, checking, and maintaining trustworthy external scaffolds becomes part of virtuous **self-governance** (Levy’s *extended self-control*).',
      'Only unaided spontaneous impulses count as authentic moral choices.',
      'Commitments written on paper legally bind strangers.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Neil Levy (*Neuroethics*, 2007) and Clark show self-control isn’t solely an inner muscle—putting tempting snacks out of sight, setting calendar alarms, or using Ulysses commitment contracts *are* how extended agents govern themselves across time!',
    teachingTakeaway:
      'Ulysses tying himself to the mast is classic *extended self-control*: engineering external scaffolds to steer future moral agency.',
    distractorAnalysis: {
      0: {
        trapName: 'Exculpation Fallacy',
        whyTempting: 'Blaming tools.',
        refutation: 'Using a planner makes an agent *more* accountable for foresight, not less.',
      },
      2: {
        trapName: 'Romantic Internalism',
        whyTempting: 'Raw willpower myth.',
        refutation: 'Research shows external situational scaffolding outperforms raw internal grit.',
      },
      3: {
        trapName: 'Legal Non-Sequitur',
        whyTempting: 'None.',
        refutation: 'Personal commitment diaries govern *one’s own* extended agency.',
      },
    },
  },
  {
    id: 'c4e-q218',
    number: 218,
    tier: 'Expert',
    subfield: 'extended-embedded-mind',
    topic: '2023–2026 Frontier: Collective Extended Mind vs. LLMs Trained on Humanity',
    sourceAnchor: 'Contemporary AI Epistemology & Extended Mind (2023–2026)',
    stem: 'In 2023–2026 debates on **Large Language Models as Cognitive Extensions**, why do scholars distinguish *personalized local RAG vaults* (indexed to one user’s verified notes) from *general foundation models* trained on scraped public internet text?',
    options: [
      'Because public foundation models run exclusively on wood-burning steam.',
      'Because a local verified RAG vault mirrors **Otto’s individualized, auditable Trust-and-Glue exogram**, whereas a generic cloud LLM blends billions of anonymous voices with probabilistic hallucination, failing Sterelny’s *individualization* and *epistemic trust* filters.',
      'Because local RAG vaults possess metabolic autopoiesis.',
      'Because generic cloud LLMs never generate grammatical sentences.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Applying Sterelny + Trust & Glue to 2020s AI reveals why **architecture and ownership** decide cognitive extension: a personal, transparent, user-curated RAG memory vault closely parallels Otto’s notebook, whereas an opaque third-party cloud weights-soup blurs authorship, reliability, and epistemic accountability.',
    teachingTakeaway:
      'Personal auditable RAG notes ≈ digital Otto; opaque generic cloud LLM ≈ contested public rumor mill requiring active skepticism.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Joke',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      2: {
        trapName: 'Enactive Confusion',
        whyTempting: 'Autopoiesis.',
        refutation: 'Digital RAG vaults are allopoietic exograms, not living autopoietic organisms.',
      },
      3: {
        trapName: 'Empirical Nonsense',
        whyTempting: 'None.',
        refutation: 'Cloud LLMs generate hyper-fluent prose—the problem is *hallucination and opacity*, not grammar.',
      },
    },
  },
  {
    id: 'c4e-q219',
    number: 219,
    tier: 'Intermediate',
    subfield: 'extended-embedded-mind',
    topic: 'Clark on Why "Mind Ain’t in the Head" Does NOT Mean "Brain Doesn’t Matter"',
    sourceAnchor: 'Andy Clark, Supersizing the Mind (2008)',
    stem: 'What widespread misunderstanding does Andy Clark warn against whenever someone summarizes *"The Extended Mind"* as "thinking happens in paper, not in the brain"?',
    options: [
      'He clarifies the paper does all the work and brains are vestigial organs.',
      'He stresses that **the biological brain always remains deeply involved** in every extended cognitive loop—initiating eye fixations, motor writing, semantic interpretation, and orchestration—even though the *complete cognitive circuit* loops outside the skull.',
      'He clarifies notebooks only work when placed under a pillow.',
      'He concedes cognition occurs exclusively inside the cerebellum.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Extended Mind is *hybrid* (`brain + body + world`), never "brain-free"! Without Otto’s eyes, motor hands, and neural semantic comprehension, the notebook sits inert on a desk—just as without the notebook, Otto’s damaged hippocampus loses the museum address.',
    teachingTakeaway:
      'Extended Mind means *brain + world hybrid loops*, never "mind leaves the brain behind."',
    distractorAnalysis: {
      0: {
        trapName: 'Brain-Denial Straw-Man',
        whyTempting: 'Oversimplified slogans.',
        refutation: 'Clark calls his stance *organism-centered* hybrid cognition.',
      },
      2: {
        trapName: 'Magical Osmosis Joke',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Anatomical Restriction',
        whyTempting: 'None.',
        refutation: 'Hippocampal-cortical networks orchestrate the hybrid loop.',
      },
    },
  },
  {
    id: 'c4e-q220',
    number: 220,
    tier: 'Expert',
    subfield: 'extended-embedded-mind',
    topic: 'Diachronic Cognitive Bloat vs. Epistemic Friction',
    sourceAnchor: 'J. Adam Carter & Jesper Kallestrup (2016); Andy Clark (2010)',
    stem: 'In Extended Epistemology, why do Carter and Kallestrup argue that an extended-mind user who relies on an external tool *must* retain at least **minimal background sensitivity to counter-evidence** (e.g., noticing glaring absurdity)?',
    options: [
      'Because external tools explode physically if not doubted.',
      'Because without *some* counterfactual error-monitoring (*epistemic hygiene*), an agent would blindly walk off a cliff or accept absurd vandalized entries (e.g., "MoMA is on Mars"), breaking both **epistemic safety** and genuine rational agency.',
      'Because Clark & Chalmers forbade trusting notebooks in 1998.',
      'Because human eyes cannot read incorrect numbers.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Even Inga doesn’t blindly accept an absurd hallucinated memory saying "MoMA is on the Moon" without blinking! Virtue epistemologists reconcile Trust & Glue with rationality: *"automatic endorsement"* means trusting normal entries *by default*, tempered by background coherence checks against glaring sabotage.',
    teachingTakeaway:
      'Healthy *automatic endorsement* = default trust absent red flags, never suicidal gullibility against blatant absurdity.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Literalism',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      2: {
        trapName: 'Contradiction',
        whyTempting: 'None.',
        refutation: 'Trust & Glue explicitly requires default endorsement.',
      },
      3: {
        trapName: 'Perceptual Falsehood',
        whyTempting: 'None.',
        refutation: 'Eyes read false digits just as clearly as true ones.',
      },
    },
  },
];
