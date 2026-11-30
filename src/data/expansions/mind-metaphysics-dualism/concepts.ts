import type { CoreConcept, LexiconEntry } from '../../../types/philosophy.ts';

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Leibniz’s Law (Indiscernibility of Identicals)',
    tradition: 'Analytic Metaphysics / Logic',
    meaning:
      'If x = y, then every property of x is a property of y (∀x∀y (x = y → ∀F(Fx ↔ Fy))). Note: fails inside *intensional/epistemic* contexts like "believes that" or "doubts that"!',
    source: 'Leibniz; Descartes, Meditations VI',
    contrastTerm: 'Identity of Indiscernibles',
    teachingCue: 'Safe for modal/essential properties ("can exist without Y"); INVALID for epistemic attitudes ("I doubt X exists").',
  },
  {
    term: 'Epiphenomenalism',
    transliteration: 'Greek: epi (upon/beside) + phainomenon (appearance)',
    tradition: 'Dualist Philosophy of Mind',
    meaning:
      'The view that physical brain processes cause conscious experiences, but conscious experiences exert zero causal influence on anything physical or mental.',
    source: 'T. H. Huxley (1874); Frank Jackson (1982)',
    contrastTerm: 'Interactionist Dualism',
    teachingCue: 'Like steam rising from a locomotive whistle: produced by the engine, moving zero wheels.',
  },
  {
    term: 'Occasionalism',
    tradition: 'Early Modern Cartesianism',
    meaning:
      'The view that finite created substances (minds and bodies) lack genuine causal power over each other; God directly brings about bodily motion on the "occasion" of a volition and vice versa.',
    source: 'Nicolas Malebranche, Dialogues on Metaphysics (1688)',
    contrastTerm: 'Pre-Established Harmony',
    teachingCue: 'Continuous divine refereeing on every single volition-and-motion pair.',
  },
  {
    term: 'Hylomorphism',
    transliteration: 'Greek: hyle (matter) + morphe (form/structure)',
    tradition: 'Aristotelian / Neo-Aristotelian Metaphysics',
    meaning:
      'Metaphysical framework holding that living and cognitive entities are composites of physical matter organized by irreducible, active structural form.',
    source: 'Aristotle, De Anima; William Jaworski, Structure and the Metaphysics of Mind (2016)',
    contrastTerm: 'Cartesian Substance Dualism',
    teachingCue: 'Structure/form is real and causally potent, yet NOT a separate detachable ghost-stuff.',
  },
  {
    term: 'Pairing Problem',
    tradition: 'Contemporary Metaphysics of Mind',
    meaning:
      'Jaegwon Kim’s challenge to non-spatial dualism: absent spatial coordinates or physical causal chains, nothing can ground why Soul A causes motion in Body A rather than an intrinsic duplicate Body B.',
    source: 'Jaegwon Kim, "Lonely Souls" (2001) & Physicalism, or Something Near Enough (2005)',
    contrastTerm: 'Contact Mechanics Objection',
    teachingCue: 'Even if you discard billiard-ball pushing, non-spatiality still breaks causal *addressing*.',
  },
  {
    term: 'Informative Designator',
    tradition: 'Contemporary Neo-Cartesianism',
    meaning:
      'A term whose linguistic competence alone reveals the essential nature of its referent (e.g., "I" or "pain" for Swinburne), unlike uninformative natural-kind terms ("water" before chemistry).',
    source: 'Richard Swinburne, Mind, Brain, and Free Will (2013)',
    contrastTerm: 'Uninformative Rigid Designator',
    teachingCue: 'Explains why "water without H2O" is impossible while Swinburne claims "I without my brain" tracks genuine possibility.',
  },
  {
    term: 'Token vs. Type Identity',
    tradition: 'Analytic Philosophy of Mind',
    meaning:
      'Type Identity identifies general mental kinds (Pain) with physical kinds (C-fiber firing); Token Identity identifies only each particular dated mental event-occurrence with a particular physical event-occurrence.',
    source: 'Place (1956); Smart (1959); Davidson (1970); Fodor (1974)',
    contrastTerm: 'Multiple Realizability',
    teachingCue: 'Every dollar bill (token) is paper/cotton or bits, even if "money" (type) has no single chemical formula.',
  },
  {
    term: 'Weak vs. Strong Supervenience',
    tradition: 'Modal Metaphysics',
    meaning:
      'Weak Supervenience forbids physical duplicates with mental differences only *within* each single world; Strong Supervenience forbids physical duplicates with mental differences *across* possible worlds.',
    source: 'Jaegwon Kim, "Concepts of Supervenience" (1984)',
    contrastTerm: 'Global Supervenience',
    teachingCue: 'Weak allows a physically identical zombie world next door; Strong blocks cross-world zombie twins.',
  },
  {
    term: 'Hempel’s Dilemma',
    tradition: 'Philosophy of Science / Physicalism',
    meaning:
      'Defining "physical" via *current* physics makes physicalism false (physics is incomplete); defining it via *ideal future* physics makes physicalism empty or compatible with fundamental mental primitives.',
    source: 'Carl Hempel (1969, 1980); Daniel Stoljar (2010)',
    contrastTerm: 'Via Negativa Physicalism',
    teachingCue: 'Escaped via the negative definition: physical = fundamental entities are non-experiential / non-intentional.',
  },
  {
    term: 'Causal Exclusion Principle',
    tradition: 'Kimian Metaphysics',
    meaning:
      'If an event e has a sufficient cause c at time t, no other distinct event c′ at t can also be a cause of e, unless it is a genuine case of coincidental overdetermination.',
    source: 'Jaegwon Kim, Mind in a Physical World (1998)',
    contrastTerm: 'Proportionality / Subset Realization',
    teachingCue: 'The anti-double-counting razor that forces Non-Reductive Physicalism toward reduction or epiphenomenalism.',
  },
  {
    term: 'Proportionality (Causal)',
    tradition: 'Difference-Making Causation',
    meaning:
      'Stephen Yablo’s requirement that a cause be *commensurate* with its effect—sufficient without containing causally irrelevant specificity (like "red" vs. "crimson" for a red-trained pigeon).',
    source: 'Stephen Yablo, "Mental Causation" (Philosophical Review, 1992)',
    contrastTerm: 'Microphysical Exclusivism',
    teachingCue: 'Sometimes the macro-level mental property is *more* proportional than the hyper-specific micro-neural state.',
  },
  {
    term: 'Subset Realization',
    tradition: 'Non-Reductive Physicalism',
    meaning:
      'A higher-level property M is realized by physical property P iff the causal powers of M are a *proper subset* of the causal powers of P (Powers(M) ⊂ Powers(P)).',
    source: 'Sydney Shoemaker (2001, 2007); Jessica Wilson (1999, 2011)',
    contrastTerm: 'Strong Emergence',
    teachingCue: 'Part-whole power inclusion means M adds zero extra non-physical powers (preserving Closure) while avoiding double-counting.',
  },
  {
    term: 'Metaphysical Grounding',
    tradition: 'Post-Modal Metaphysics',
    meaning:
      'An asymmetric, non-causal, hyperintensional dependence relation ("A obtains *in virtue of* B") invoked to repair supervenience’s inability to provide metaphysical explanation.',
    source: 'Kit Fine (2012); Jonathan Schaffer (2009); Shamik Dasgupta (2014)',
    contrastTerm: 'Bare Modal Supervenience',
    teachingCue: 'Socrates grounds {Socrates}, even though they mutually supervene! Grounding adds the arrow of explanation.',
  },
  {
    term: 'Ramsey Sentence',
    tradition: 'Philosophy of Science / Functionalism',
    meaning:
      'A logical sentence formed by conjoining a psychological theory’s causal generalizations and replacing all theoretical mental predicates with existentially bound variables (∃x∃y...).',
    source: 'Frank Ramsey (1931); David Lewis (1970, 1972)',
    contrastTerm: 'Ostensive Definition',
    teachingCue: 'Turns "Pain causes wincing" into "There exists a state x that plays the injury-to-wincing role".',
  },
  {
    term: 'Role vs. Realizer Functionalism',
    tradition: 'Philosophy of Mind',
    meaning:
      'Role Functionalism identifies mental state M with the *second-order* property of having some state playing role R; Realizer Functionalism identifies M with the *first-order* physical state that plays role R in a population.',
    source: 'Putnam (1967) vs. Lewis (1966, 1980) & Block (1978)',
    contrastTerm: 'Type Identity Theory',
    teachingCue: 'Role = "being a carburetor" (abstract role); Realizer = "this brass fuel-mixer" (the hardware filling the role).',
  },
  {
    term: 'Psychofunctionalism',
    tradition: 'Naturalistic Cognitive Science',
    meaning:
      'Empirical functionalism holding that mental kinds are defined not by commonsense folk platitudes, but by the detailed computational laws of mature cognitive psychology and neuroscience.',
    source: 'Ned Block (1978); Jerry Fodor (1975)',
    contrastTerm: 'Analytic (Commonsense) Functionalism',
    teachingCue: 'Folk psychology gives rough drafts; empirical cognitive science writes the true functional architecture.',
  },
  {
    term: 'Official Recipe (for Multiple Realization)',
    tradition: 'Contemporary Philosophy of Science',
    meaning:
      'Polger & Shapiro’s 4-part strict criterion: A and B multiply realize M iff they belong to the same kind M, belong to different lower-level kinds, those differences are causally relevant to M, and exceed typical within-kind variation.',
    source: 'Polger & Shapiro, The Multiple Realization Book (2016)',
    contrastTerm: 'Cheap / Loose Multiple Realizability',
    teachingCue: 'Eliminates fake examples like corkscrews or coarse-vs-fine mismatches.',
  },
  {
    term: 'Combination Problem (Subject-Summing)',
    tradition: 'Panpsychist Metaphysics',
    meaning:
      'The challenge for constitutive panpsychism to explain how myriads of micro-conscious subjects or micro-qualities fuse into a single, unified macro-conscious subject without invoking brute emergence.',
    source: 'William James (1890); Sam Coleman (2014); David Chalmers (2016); Philip Goff (2017)',
    contrastTerm: 'Decombination Problem (Cosmopsychism)',
    teachingCue: 'Pack 100 conscious minds in a room: why don’t they merge into a 101st super-mind?',
  },
];

export const addedConcepts: CoreConcept[] = [
  // ==================== SUBFIELD 1: dualism-interaction (9 added + 2 base = 11) ====================
  {
    id: 'divisibility-argument',
    name: 'Descartes’ Divisibility Argument',
    tier: 'Basic',
    subfield: 'dualism-interaction',
    plainEnglishIntro:
      'Start Here: You can cut a loaf of bread—or even surgically divide a physical brain—into a left half and a right half. Now try to picture "half of a thought" or "the left three inches of your feeling of joy". It makes no sense! Descartes uses that simple contrast to argue that the mind cannot be a physical spatial object.',
    definition:
      'In Meditation VI, Descartes argues that body (res extensa) is essentially spatially divisible into parts, whereas mind (res cogitans) is utterly indivisible into spatial parts; by Leibniz’s Law (Indiscernibility of Identicals), mind and body cannot be identical.',
    intuitiveAnalogy:
      'A pizza always has a top half and a bottom half; a triangle-shaped idea or an act of willing has no top inch or bottom inch to slice with a knife.',
    mechanism:
      '1) Essential property of body: every extended body can be partitioned in thought and physically divided. 2) Essential property of mind: when contemplating oneself as a thinking thing, one perceives zero spatial parts; willing, understanding, and sensing are distinct faculties of a single indivisible mind, not spatial chunks. 3) Indiscernibility of Identicals: if X is divisible and Y is indivisible, X ≠ Y.',
    nuanceAndEdgeCases:
      'Two classic counterattacks: (1) *Scope fallacy / epistemic gap*: maybe a mind has *functional* or *microphysical* parts (neurons/modules) that introspection doesn’t display as spatially sliced, or maybe *abstract/functional* properties of a brain (like "the software’s computation" or "the speed of a car") aren’t spatially cut into "half a speed" either without becoming ghostly substances! (2) *Split-brain patients* (Sperry & Gazzaniga, 20th c.): surgical severing of the corpus callosum produces apparent dual-stream cognitive dissociation, challenging Descartes’ empirical premise of utter psychological indivisibility.',
    argueAndTeachPlaybook:
      'Test students with "the speed of a car" or "the melody of a violin": you can’t slice "half the melody" in space either, yet that doesn’t make a melody a non-physical Cartesian substance! This cleanly exposes the gap between *predicate indivisibility* and *substance dualism*.',
    researchFrontierGap:
      'Split-brain research (Pinto et al. 2017; Schechter 2018) debates whether callosotomy produces two conscious agents ("split minds") or one unified agent with divided perceptual access—directly adjudicating the empirical viability of Cartesian/Neo-Cartesian subject unity.',
    linkedConceptIds: ['cartesian-real-distinction', 'property-vs-substance-dualism', 'neo-cartesian-subjecthood'],
    linkedSuiteIds: ['neuro-consciousness-agency', 'mind-consciousness-qualia-self'],
    primarySource: 'Descartes, Meditations VI (AT VII 85–86); Elizabeth Schechter, Self-Consciousness and "Split" Brains (2018)',
    recallAnchor: 'Body = spatially sliceable; Mind = unsliceable unity → Leibniz’s Law → Mind ≠ Body (unless split-brains/functional-properties reply!).',
  },
  {
    id: 'epiphenomenalism',
    name: 'Epiphenomenalism',
    tier: 'Intermediate',
    subfield: 'dualism-interaction',
    plainEnglishIntro:
      'Start Here: Imagine watching a movie in a theater: the projector beam creates moving images on the screen, and the images look dramatic—but nothing happening *inside* the screen image can reach back up and rewire the projector. Epiphenomenalism says conscious feelings are like that movie screen: your physical brain creates pain and color feelings, but those feelings never cause your mouth to speak or your hand to pull back.',
    definition:
      'A form of non-interactionist dualism (T. H. Huxley 1874; Keith Campbell 1970; Frank Jackson 1982) holding that physical brain events cause phenomenal conscious states, while conscious states are completely causally inert—exerting zero causal influence on physical behavior or other mental states.',
    intuitiveAnalogy:
      'A steam train’s whistle blasts steam into the air because the boiler drives it, yet the puff of steam never turns a single iron wheel or slows the train down.',
    mechanism:
      '1) Accept Causal Closure of the Physical (CDP): every bodily movement has a complete physical neural cause. 2) Accept anti-physicalism about qualia (qualia ≠ physical states). 3) Accept Causal Exclusion: qualia cannot co-cause behavior alongside sufficient neural causes. 4) Conclude: Physical → Qualia (upward psychophysical causation), while Qualia → Physical = 0 and Qualia → Qualia = 0.',
    nuanceAndEdgeCases:
      'Notice why epiphenomenalism is strangely *immune* to Elisabeth’s pineal-gland objection and conservation-law violations: because qualia NEVER push matter, zero physical energy is added or redirected! However, it suffers two devastating counterattacks: (1) *Self-stultification* (if my pain qualia have zero effect on my brain, my belief and cry "This hurts!" would happen identically in a zombie, severing epistemic access to my own qualia); (2) *Darwinian paradox* (if pleasure and pain do nothing for survival behavior, why did natural selection wire qualia so tightly to tissue damage and nutrition?).',
    argueAndTeachPlaybook:
      'Show Frank Jackson’s evolution reply (1982): perhaps physical brain process P produces *both* adaptive behavior B *and* pleiotropic by-product qualia Q (like a polar bear’s heavy coat keeping it warm while incidentally slowing it down slightly). Then hit back with the *self-stultification* reply: pleiotropy doesn’t explain how we *refer to* Q!',
    researchFrontierGap:
      'Contemporary debates (Robinson 2019; Chalmers 2010; Goff 2017) investigate whether *phenomenal acquaintance* (non-causal direct awareness of qualia) can rescue epiphenomenalism from the causal theory of knowledge, or whether epiphenomenalism inevitably drives dualists toward Russellian Monism.',
    linkedConceptIds: ['elisabeth-interaction-problem', 'kims-causal-exclusion', 'causal-closure-physical'],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-consciousness-agency'],
    primarySource: 'T. H. Huxley (1874); Frank Jackson, "Epiphenomenal Qualia" (1982); William Robinson (2019)',
    recallAnchor: 'One-way causal street: Brain → Qualia, zero feedback; saves physical closure, risks self-stultification.',
  },
  {
    id: 'parallelism-occasionalism',
    name: 'Psychophysical Parallelism & Occasionalism',
    tier: 'Intermediate',
    subfield: 'dualism-interaction',
    plainEnglishIntro:
      'Start Here: Suppose two wall clocks hang on opposite sides of a room without any gears or wires connecting them, yet every time Clock A hits 12:00, Clock B chimes. An observer might think Clock A causes Clock B to chime—but actually they just run in lockstep. Early modern dualists used similar ideas to explain why mind and body match perfectly without ever touching.',
    definition:
      'Two classical non-interactionist substance dualisms responding to Elisabeth’s interaction problem: Malebranche’s Occasionalism (God directly moves body/mind on each occasion of mental/bodily events) and Leibniz’s Pre-Established Harmony (God synchronized mental monads and bodily aggregates at creation to unfold in parallel without finite interaction).',
    intuitiveAnalogy:
      'Occasionalism is a live puppet master pulling both puppet strings whenever one twitches; Pre-Established Harmony is two wind-up music boxes manufactured with such precision that they play an exact duet forever without touching.',
    mechanism:
      '1) Accept Cartesian Real Distinction (mind and body have utterly incompatible essences and cannot directly exchange force). 2) Reject epiphenomenalism’s denial of correlation reliability. 3) Relocate coordination from finite causal push to divine grounding: either diachronic divine intervention on each *occasion* (Malebranche) or initial cosmic synchronization across complete individual concepts (Leibniz).',
    nuanceAndEdgeCases:
      'Malebranche actually generalizes occasionalism beyond mind-body to *all* finite causation ("no created billiard ball truly pushes another—only God has real causal power!"), turning Elisabeth’s puzzle into universal divine causation. Leibniz mocked occasionalism as requiring a "perpetual miracle" (deus ex machina) every millisecond, preferring one initial miracle of harmonious creation. Neither view is popular in secular contemporary analytic philosophy, yet structurally they prove a crucial logical point: **correlation + Closure does not entail interaction!**',
    argueAndTeachPlaybook:
      'Use Leibniz’s Two Clocks to sharpen students’ grasp of Causation vs. Correlation: if someone claims "fMRI timing proves mental states cause neural spikes", point out that synchronous parallelism predicts the *exact same* empirical correlations!',
    researchFrontierGap:
      'While literal theological occasionalism is rare today, formal analogues survive in contemporary *hyper-supervenience* and *interventionist-free correlation* debates, and in theological philosophy of action (e.g., concurrentism vs. occasionalism in Islamic kalam and analytic theology).',
    linkedConceptIds: ['elisabeth-interaction-problem', 'kims-pairing-problem', 'epiphenomenalism'],
    linkedSuiteIds: ['mind-metaphysics-dualism'],
    primarySource: 'Nicolas Malebranche, Search After Truth / Dialogues (1688); G. W. Leibniz, New System (1695)',
    recallAnchor: 'No mind-body contact: Malebranche = continuous divine referee; Leibniz = two synchronized clocks wound at creation.',
  },
  {
    id: 'property-vs-substance-dualism',
    name: 'Property Dualism vs. Substance Dualism',
    tier: 'Basic',
    subfield: 'dualism-interaction',
    plainEnglishIntro:
      'Start Here: Picture a physical smartphone. There is no ghostly extra "second phone" floating invisibly inside the case—there is only one physical object (substance). Yet imagine if the screen displayed feelings of redness that no circuit diagram could ever explain or reduce to silicon physics. Property dualism says the brain is like that: one physical thing (no immortal soul-substance), carrying two fundamentally different *kinds of properties*—physical and phenomenal.',
    definition:
      'Substance Dualism posits two ontologically independent kinds of *objects/bearers* (immaterial minds and physical bodies capable of separate existence), whereas Property Dualism affirms only *one* kind of concrete substance (physical matter/brains) while denying that all its *properties* are physical—holding that phenomenal consciousness is a fundamental, irreducible non-physical property.',
    intuitiveAnalogy:
      'Two separate roommates sharing an apartment (Substance Dualism) vs. one single painting having both chemical pigment properties and irreducible aesthetic beauty properties (Property Dualism—upgraded so the phenomenal property is metaphysically fundamental).',
    mechanism:
      '1) Ontology of bearers: Substance dualism requires a non-physical subject-bearer (res cogitans); property dualism places all mental properties directly on physical organisms/brains. 2) Modality: Substance dualism typically supports disembodied survival; property dualism normally holds mental properties depend nomologically (or emergently) on physical substrates. 3) Causal dilemma: Both face versions of Causal Closure/Exclusion unless adopting epiphenomenalism, interactionist emergence, or Russellian Monism.',
    nuanceAndEdgeCases:
      'Watch out for a common trap: **Property Dualism ≠ Non-Reductive Physicalism!** Both reject type-identity reduction of mental properties to microphysical properties. The decisive boundary is *metaphysical supervenience / grounding*: Non-Reductive Physicalists hold that fixing all physical micro-facts *metaphysically necessitates* all mental facts (zombies are impossible), whereas Property Dualists (like Chalmers) hold that zombies are metaphysically possible—mental properties require extra fundamental *psychophysical laws* beyond physics!',
    argueAndTeachPlaybook:
      'Draw a 3-column table on the board: Substance Dualism (2 substances), Property Dualism (1 substance, 2 fundamental property families, zombies possible), Non-Reductive Physicalism (1 substance, 1 fundamental physical base, higher-level mental properties grounded/supervenient with metaphysical necessity).',
    researchFrontierGap:
      'Current debates test whether Property Dualism collapses either upward into Substance Dualism (if phenomenal properties require a unified non-physical bearer—Nida-Rümelin; Lowe) or downward into Russellian Panpsychism (to integrate phenomenal properties with Causal Closure).',
    linkedConceptIds: ['cartesian-real-distinction', 'conceivability-vs-metaphysical-possibility', 'supervenience-varieties'],
    linkedSuiteIds: ['mind-consciousness-qualia-self'],
    primarySource: 'David Chalmers, The Conscious Mind (1996); E. J. Lowe, Subjects of Experience (1996)',
    recallAnchor: 'Substance Dualism = 2 kinds of things; Property Dualism = 1 kind of thing (brain), 2 irreducible kinds of properties (zombies possible!).',
  },
  {
    id: 'kims-pairing-problem',
    name: 'Jaegwon Kim’s Pairing Problem',
    tier: 'Expert',
    subfield: 'dualism-interaction',
    plainEnglishIntro:
      'Start Here: Imagine two identical rifles firing simultaneously at two identical glass bottles. Why did Rifle A shatter Bottle A instead of Bottle B? Because Rifle A was physically aimed at Bottle A in 3D space! Now imagine two identical, invisible, non-spatial souls floating nowhere in space above twin bodies. If souls have zero spatial position or direction, what on earth connects Soul A specifically to Body A instead of Body B?',
    definition:
      'Formulated by Jaegwon Kim (2001, 2005), the Pairing Problem argues that causal relations require a non-arbitrary *pairing relation*—normally spatial proximity, trajectory, and physical orientation—linking cause and effect; because Cartesian immaterial souls exist outside physical space, no fact in the universe can pair Soul A causally with Body A rather than an intrinsic duplicate Body B (or pair Soul A with Soul B).',
    intuitiveAnalogy:
      'Two identically scripted phone calls ringing in a universe without phone numbers, locations, or wires—nothing fixes which caller is speaking to which listener.',
    mechanism:
      '1) Causal Pairing Requirement: Whenever event c causes event e while an intrinsic duplicate c′ co-occurs alongside duplicate e′, there must exist a *pairing relation* R(c, e) that fails for R(c, e′). 2) Physical causation achieves R via spatial-temporal coordinates, field gradients, and local trajectories. 3) Non-spatial souls lack spatial coordinates, geometric orientation, and physical fields. 4) Neither "soul A intends to move body A" (presupposes already knowing which body is A’s!) nor brute causal laws can ground the pairing without spatial/physical mediation. 5) Therefore, non-spatial souls cannot even interact with bodies—or with other souls ("lonely souls")!',
    nuanceAndEdgeCases:
      'Notice how Kim upgrades Elisabeth of Bohemia! Elisabeth’s 1643 objection leaned on 17th-century *surface contact*; critics replied that Newtonian gravity and quantum fields act without surface contact. Kim’s Pairing Problem needs ZERO surface contact—it only needs *some* asymmetric spatial/structural relation to distinguish Body A from Body B! Dualist replies (e.g., Alvin Plantinga 2007; John Foster; E. J. Lowe) respond that (a) direct *primitive/haecceitistic* causal powers or *phenomenal sensory orientation* ("seeing out of Body A’s eyes") can pair without spatial coordinates, or (b) souls *are* spatially located (Hasker’s emergent soul, Henry More’s extended spirit).',
    argueAndTeachPlaybook:
      'Press dualists on the "two identical bodies + two identical souls" twin test: if you say "Soul A’s desire is *about* Body A", ask *what makes Soul A’s mental state refer to Body A rather than Body B* without presupposing prior causal interaction! That creates a vicious circle.',
    researchFrontierGap:
      'Recent work (Bailey, Rasmussen & Van Horn 2011; Saad 2018; Buckareff 2022) probes whether *fundamental dispositional properties* ("essentially geared to Body A") or *quantum entanglement / non-spatial structural emergence* (connected to emergent spacetime physics) answer Kim’s Pairing Problem.',
    linkedConceptIds: ['elisabeth-interaction-problem', 'neo-cartesian-subjecthood', 'swinburne-modal-soul'],
    linkedSuiteIds: ['mind-metaphysics-dualism'],
    primarySource: 'Jaegwon Kim, "Lonely Souls" (2001) & Physicalism, or Something Near Enough (2005), Ch. 3',
    recallAnchor: 'No spatial coordinates → no asymmetric pairing relation → Soul A cannot connect to Body A over twin Body B.',
  },
  {
    id: 'neo-cartesian-subjecthood',
    name: 'Neo-Cartesian Non-Descriptive Subjecthood (Nida-Rümelin)',
    tier: 'Advanced',
    subfield: 'dualism-interaction',
    plainEnglishIntro:
      'Start Here: Imagine scientists clone your entire brain and body atom-for-atom, waking up two physically identical people tomorrow—Left-You and Right-You. Suppose one gets tortured and one gets ice cream. Even if you know every third-person physical and qualitative fact about *both* future brains, you still face a burning question: "Which one will *I* experience from the inside?" Martine Nida-Rümelin argues this shows *who* is having an experience is a real, non-physical fact over and above all physical and functional facts.',
    definition:
      'Martine Nida-Rümelin’s Neo-Cartesianism (2007, 2018) argues that conscious subjects have *primitive, non-descriptive awareness of subject-identity* ("being this very experiencing subject"), generating modal conceivability scenarios (body-swaps, qualitative duplicates) in which all physical facts are fixed while facts about *which subject* has which experience vary—refuting physicalism about subjects of experience.',
    intuitiveAnalogy:
      'Knowing the full biography, neural blueprint, and mood of two identical twins inside a video game still leaves open *which avatar your first-person cursor is logged into*.',
    mechanism:
      '1) Subject-Body Epistemic Gap: From complete third-person physical knowledge, one cannot deduce *which* physical system constitutes *me* (or whether I persist across a specific neural replacement). 2) Non-Descriptive Subjecthood: Self-awareness ("I") does not pick out its referent via physical or psychological descriptions; it grasps the subject’s essence directly as an experiencing being. 3) Modal Inference: Switching which subject inhabits duplicate bodies is genuinely coherent and metaphysically possible. 4) Therefore, persisting subjects of experience are irreducible to physical bodies or functional organizations.',
    nuanceAndEdgeCases:
      'Distinguish Nida-Rümelin from Derek Parfit (Suite 03)! Parfit agrees physical facts leave "will I survive teletransportation?" open to decision, but concludes there is *no deep further fact* (Reductionism about personal identity!). Nida-Rümelin flips Parfit’s puzzle on its head: from the first-person perspective of conscious expectation, "either I wake up in pain or I don’t" is utterly determinate and non-conventional—so there *must* be a non-physical further fact about subject-identity!',
    argueAndTeachPlaybook:
      'Contrast Nida-Rümelin vs. Parfit directly: both run the exact same branching/duplicate brain-split thought experiments, yet Parfit uses them to *eliminate* the deep Cartesian ego while Nida-Rümelin uses first-person phenomenal determinacy to *prove* an irreducible Neo-Cartesian subject!',
    researchFrontierGap:
      'Active 2018–2026 debates (Nida-Rümelin 2022; Howell 2018; Duncan 2021) test whether physicalists can explain first-person indeterminacy intuitions using *self-locating (de se) indexical semantics* without positing primitive Cartesian haecceities.',
    linkedConceptIds: ['cartesian-real-distinction', 'swinburne-modal-soul', 'kims-pairing-problem'],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-self-psychiatry'],
    primarySource: 'Martine Nida-Rümelin, "Dualist Emergentism" (2007) & "The Non-Descriptive Individual Nature of Conscious Subjects" (2018)',
    recallAnchor: 'Duplicate brains fix every physical & qualitative fact, yet leave open "which one am I?" → irreducible subject-fact.',
  },
  {
    id: 'swinburne-modal-soul',
    name: 'Swinburne’s Soul-Individuation & Modal Argument',
    tier: 'Advanced',
    subfield: 'dualism-interaction',
    plainEnglishIntro:
      'Start Here: After Kripke, physicalists said: "You can imagine water without H2O, yet they’re still identical—so maybe you can imagine yourself without a brain even though you ARE your brain!" Richard Swinburne counters that "water" is a blind nickname pointing at an unknown chemical core, whereas "pain" and "I" are transparent—we already know what they mean directly from the inside, so conceiving existing without a brain really proves your soul is distinct from your body.',
    definition:
      'Richard Swinburne’s contemporary defense of substance dualism (1997, 2013) argues that because terms for conscious events and subjects ("I", "pain") are *informative designators*, the coherent conceivability of surviving without one’s body (or exchanging bodies) entails the metaphysical possibility of disembodied existence—requiring an immaterial soul ("thisness" / pure mental substance) alongside the body.',
    intuitiveAnalogy:
      'You can mistake Clark Kent for not being Superman only because "Clark Kent" hides his Kryptonian essence behind glasses; there are no glasses hiding your own conscious experiences from yourself.',
    mechanism:
      '1) Informative Designator Criterion: A designator is informative iff anyone who understands it knows the necessary and sufficient conditions for its application (its essence). 2) "I" (as conscious subject) and "pain" are informative designators, unlike "water" or "heat". 3) Because no contradiction arises in conceiving "I continue having conscious experiences while my entire brain ceases to exist", that scenario is metaphysically possible. 4) By Leibniz’s Law (modal property difference), I am not identical to my body/brain, and I require an immaterial soul-component to individuate me.',
    nuanceAndEdgeCases:
      'Critics (e.g., Shoemaker, Parfit, Papineau) hit Premise 2 hard: why think "I" is an *informative* designator? Maybe "I" functions like a pure indexical ("the speaker/thinker of this token thought") that reveals *zero* metaphysical essence of what underlies the thinker—just as "here" reveals nothing about geology! Moreover, Swinburne’s reliance on unanalyzable "thisness" (haecceity) of souls faces the epistemic puzzle of how we could ever track soul-reidentification without bodily or psychological continuity.',
    argueAndTeachPlaybook:
      'Put Swinburne’s *Informative Designator* side-by-side with Kripke’s *Water = H2O*: students immediately see why Kripke’s anti-identity twist for *qualia* gets extended by Swinburne to *personal subjects*.',
    researchFrontierGap:
      '2020–2026 philosophy of religion and mind examines whether Swinburne’s informative-designator argument survives indexicalist theories of "I" (Perry, Cappelen & Dever) and empirical neural-dependence findings in neuropsychology.',
    linkedConceptIds: ['cartesian-real-distinction', 'neo-cartesian-subjecthood', 'conceivability-vs-metaphysical-possibility'],
    linkedSuiteIds: ['mind-consciousness-qualia-self'],
    primarySource: 'Richard Swinburne, The Evolution of the Soul (rev. ed. 1997) & Mind, Brain, and Free Will (2013)',
    recallAnchor: '"I" is an informative designator (no hidden essence like "water") → conceiving disembodiment → soul distinct from body.',
  },
  {
    id: 'neo-aristotelian-hylomorphism',
    name: 'Neo-Aristotelian Hylomorphism (Jaworski)',
    tier: 'Advanced',
    subfield: 'dualism-interaction',
    plainEnglishIntro:
      'Start Here: What turns a pile of loose bricks, copper wires, and glass panes into a functioning house—or turns carbon, hydrogen, and oxygen into a living, breathing tiger? Not an invisible ghost floating inside the bricks, and not merely listing individual atoms! It is *organization* (structure). Neo-Aristotelian Hylomorphism says mind isn’t a separate ghost-substance AND isn’t reducible to dead micro-particles: mind is the dynamic *living structure* of an embodied organism.',
    definition:
      'Revived by William Jaworski (2016), Neo-Aristotelian Hylomorphism holds that structure/form (*morphe*) is an irreducible, fundamental ontological and explanatory principle that organizes physical materials (*hyle*) into unified wholes with novel structured causal powers—providing a third way between Cartesian Dualism and reductive/microphysical physicalism.',
    intuitiveAnalogy:
      'Throw a living frog in a blender: every single chemical atom remains in the beaker, yet the *frog* (and its perceptual capacities) is gone—because you destroyed its irreducible biological *form/structure*, not some ghostly fluid.',
    mechanism:
      '1) Hylomorphic Dual-Principle Ontology: Reality includes both stuff (matter) and irreducible organization (structure/form). 2) Structure is *not* an extra spatial object alongside matter, defeating Cartesian dualism and Kim’s Pairing Problem. 3) Structured wholes possess *powers* grounded in organization (e.g., visual tracking, metabolic homeostasis) that cannot be captured by unstructured microphysical aggregates. 4) Downward exclusion dissolves because micro-particles *configured by* an organismic structure act *as components of* the whole rather than competing rivals.',
    nuanceAndEdgeCases:
      'Key critical test from Kim and reductive physicalists: **Does hylomorphic structure violate Causal Closure of the Physical (CDP) or not?** If structure brings *brand-new non-physical causal forces* that redirect atoms away from Standard Model equations, hylomorphism turns into *Strong Emergentism* (violating CDP!). If structure adds *zero* forces beyond microphysical laws, critics ask how it avoids collapsing back into either *Non-Reductive Physicalism* (facing Kim’s Exclusion!) or mere *descriptive holism*. Jaworski replies by rejecting microphysical "closure" as an unjustified reductionist dogma (citing biological/systems constraints and pluralistic powers).',
    argueAndTeachPlaybook:
      'Use the "Blender Test" to make hylomorphism unforgettable, then immediately spring the Kimian trap: "Does structural form change what atoms do *beyond* quantum field equations?" That forces rigorous precision.',
    researchFrontierGap:
      'In 2016–2026 metaphysics and philosophy of biology (Jaworski 2016; Koons 2014; Simpson 2023), hylomorphism actively interfaces with *systems biology*, *4E enactivism*, and *top-down constraints* (Juarrero, Denis Noble) to test whether organizational constraints exert genuine non-redundant causal work.',
    linkedConceptIds: ['property-vs-substance-dualism', 'kims-causal-exclusion', 'causal-closure-physical'],
    linkedSuiteIds: ['cogsci-4e-predictive', 'neuro-reduction-mechanisms'],
    primarySource: 'Aristotle, De Anima II.1; William Jaworski, Structure and the Metaphysics of Mind (Oxford UP, 2016)',
    recallAnchor: 'Form (irreducible organization) + Matter (physical stuff) = third way rejecting both ghost-stuff and micro-reduction.',
  },
  {
    id: 'conceivability-vs-metaphysical-possibility',
    name: 'Conceivability vs. Metaphysical Possibility (Post-Kripke Modal Dualism)',
    tier: 'Expert',
    subfield: 'dualism-interaction',
    plainEnglishIntro:
      'Start Here: Before scientists knew chemistry, someone could easily imagine "a glass of water that contains zero H2O". Does that mean water *could* really exist without H2O? No! Now flip to pain or consciousness: if we can cleanly imagine a robot-like creature physically identical to you atom-for-atom that feels *nothing inside* (a philosophical zombie), does that mean such a zombie is genuinely *possible*—or is our imagination just missing a hidden link like pre-chemistry water?',
    definition:
      'The central modal battleground since Kripke (1980) and Chalmers (1996, 2002): dualists argue that for phenomenal consciousness (unlike "water = H2O"), *ideal positive conceivability* entails *metaphysical possibility* because phenomenal concepts have no hidden essence behind appearance; physicalists counter that a posteriori necessities and opaque *phenomenal concepts* break the conceivability-to-possibility bridge.',
    intuitiveAnalogy:
      'Mistaking "I can picture Hesperus without Phosphorus" (epistemic appearance) for two distinct planets vs. realizing there is no "fool’s pain" that feels like pain without being pain.',
    mechanism:
      '1) Anti-Physicalist Modal Argument (Chalmers): P1) Physical truths P with ¬Q (a zombie world) is ideally conceivable. P2) In 2D semantics, if S is ideally conceivable, S is *primarily* (epistemically) possible; for P ∧ ¬Q, primary and secondary intensions coincide on phenomenal Q (what feels like pain IS pain) and physical structure P. P3) Therefore P ∧ ¬Q is metaphysically possible → Physicalism is false! 2) Physicalist Reply (Phenomenal Concept Strategy: Loar, Papineau, Balog): Phenomenal concepts use direct "quotational" or recognitional modes of presentation cognitively isolated from third-person neural concepts, creating an *epistemic illusion* of contingency without any *metaphysical* contingency.',
    nuanceAndEdgeCases:
      'Keep *Primary* (1-intension, tied to how we pick things out in the actual epistemic world) sharply distinct from *Secondary* (2-intension, tied to rigid essences across counterfactual worlds)! For "water", 1-intension = "watery clear drinkable liquid" (can be XYZ!), while 2-intension = "H2O". Chalmers argues "consciousness" has the *same* 1-intension and 2-intension ("feeling conscious IS being conscious")—so you cannot pull the "XYZ fool’s water" trick on consciousness!',
    argueAndTeachPlaybook:
      'This is the exact modern upgrade of Descartes’ Meditation VI + Arnauld’s triangle objection. Map it 1-to-1: Arnauld = Kripkean epistemic gap; Descartes’ complete essence = Chalmers’ coincidence of primary and secondary intensions for qualia!',
    researchFrontierGap:
      'Recent 2020–2026 literature tests Chalmers’ *Master Argument* against the Phenomenal Concept Strategy (Balog 2012; Goff 2017; Elpidorou 2021) and asks whether *illusionism* (Frankish 2016) undermines even the *conceivability* premise by questioning introspective grasp of phenomenal properties.',
    linkedConceptIds: ['cartesian-real-distinction', 'property-vs-substance-dualism', 'swinburne-modal-soul'],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'mind-intentionality-representation'],
    primarySource: 'Saul Kripke, Naming and Necessity (1980); David Chalmers, "Does Conceivability Entail Possibility?" (2002) & The Character of Consciousness (2010)',
    recallAnchor: 'Water has "fool’s water" (XYZ), splitting conceivability from possibility; qualia have no "fool’s pain" → Modal Zombie bridge!',
  },

  // ==================== SUBFIELD 2: physicalism-supervenience (9 added + 2 base = 11) ====================
  {
    id: 'topic-neutral-translations',
    name: 'Smart’s Topic-Neutral Translations',
    tier: 'Intermediate',
    subfield: 'physicalism-supervenience',
    plainEnglishIntro:
      'Start Here: Suppose a detective describes a mystery suspect without guessing whether the suspect is human or an alien robot: "There is someone in that alley acting just like a person fleeing sirens." That description is *neutral* on what the suspect is made of! J. J. C. Smart realized we can describe seeing a yellow afterimage in the same neutral way—"There is something going on in me like what goes on when I look at an orange"—so neuroscience can fill in the blank with a brain process.',
    definition:
      'Proposed by J. J. C. Smart (1959, refining U. T. Place and H. Feigl), a topic-neutral translation paraphrases mental/sensation reports in terms of an unspecified *internal state or process* characterized by similarity to standard perceptual/stimulus situations, avoiding both dualist non-physical vocabulary and behaviorist elimination of inner states.',
    intuitiveAnalogy:
      'Saying "the box contains something that behaves like what’s inside a working watch" leaves the internal gears open to be brass springs OR a quartz chip—without claiming the box is empty.',
    mechanism:
      '1) Dualist Objection: "Yellowish-orange afterimage" means a phenomenal non-physical color quality, whereas brain neurons are gray and wet—so they cannot be identical. 2) Topic-Neutral Paraphrase: When I report an orange afterimage, I mean strictly: "There is something going on in me which is like what goes on when my eyes are open, awake, and illuminated by an orange in good light." 3) Note: "Something going on in me" contains *zero* dualist predicates ("immaterial", "non-spatial") AND *zero* physicalist predicates ("C-fibers", "voltages"). 4) Empirical neuroscience then identifies that "something" with a neural pattern.',
    nuanceAndEdgeCases:
      'Never confuse Smart’s topic-neutrality with *analytic behaviorism*! Ryle/behaviorists tried to eliminate inner occurrences into overt behavioral dispositions; Smart deliberately keeps an inner episode ("something going on *in me*") while keeping its intrinsic nature *blank* so empirical science can discover it. Later critics (Kripke 1980, Chalmers 1996) objected that topic-neutrality leaves out the *felt orange quality* itself ("surely when I say it’s *orange*, I’m not merely comparing it to unknown inner states—I know what the quality *is*!").',
    argueAndTeachPlaybook:
      'Put Smart’s exact sentence on screen and ask students to underline the two decisive features: (1) "going on *in me*" (anti-behaviorist!) and (2) "something" (topic-neutral blank!).',
    researchFrontierGap:
      'Smart’s topic-neutral placeholder evolved directly into David Lewis’s *Ramsey-sentence causal-role functionalism* and continues in 2020s *structural/relational physicalism* debates over whether phenomenal reports really are purely topic-neutral or essentially qualitative (Goff 2017; Stoljar 2021).',
    linkedConceptIds: ['mind-brain-identity-theory', 'causal-role-analytic-functionalism'],
    linkedSuiteIds: ['mind-consciousness-qualia-self'],
    primarySource: 'J. J. C. Smart, "Sensations and Brain Processes" (Philosophical Review, 1959)',
    recallAnchor: '"Something going on in me like what goes on when..." = inner state preserved, dualism stripped, empirical brain identity unlocked.',
  },
  {
    id: 'anomalous-monism',
    name: 'Donald Davidson’s Anomalous Monism',
    tier: 'Advanced',
    subfield: 'physicalism-supervenience',
    plainEnglishIntro:
      'Start Here: Every single car crash is a physical event governed by exact laws of physics. Yet insurance adjusters use terms like "reckless driving" or "distraction" that will NEVER appear in Newton’s or Einstein’s equations! Donald Davidson says the mind is like that: every single mental event (your thought right now) IS a physical brain event (Token Identity), yet mental concepts like "rational belief" obey rules of logic and charity—not strict exceptionless physics laws.',
    definition:
      'Formulated by Donald Davidson in "Mental Events" (1970), Anomalous Monism combines **Token Identity** (every causally interacting mental event-token is identical to a physical event-token) with the **Anomalism of the Mental** (there are no strict deterministic laws linking mental predicates to physical or other mental predicates), reconciling mental-physical causation with the non-reducibility of psychology.',
    intuitiveAnalogy:
      'All artworks in a museum are physical canvases of paint (Token Identity), yet "Baroque beauty" cannot be reduced to a strict chemical law of pigment wavelengths (Anomalism).',
    mechanism:
      '1) Principle 1 (Causal Interaction): Some mental events interact causally with physical events. 2) Principle 2 (Nomological Character of Causality): Whenever event c causes event e, there exist *descriptions* of c and e under which they instantiate a strict exceptionless law. 3) Principle 3 (Anomalism of the Mental): There are no strict laws containing mental predicates—because attributing beliefs/desires is holistic and constrained by the *Constitutive Ideal of Rationality* (Principle of Charity), unlike closed physical systems. 4) Deduction: For a mental event m to interact causally, it must fall under a strict *physical* description p—hence every causally interacting mental event *token* = a physical event *token* (Monism without Type Reduction!).',
    nuanceAndEdgeCases:
      'Remember two vital details! First, Davidson only proves Token Identity for *causally interacting* mental events (though he extends it via psychophysical supervenience). Second, Kim’s famous counterpunch (*property epiphenomenalism*): if m causes e *solely* because m has physical description p instantiating a physical law, then m’s *mental* property (being a desire for tea) seems causally irrelevant to moving your hand!',
    argueAndTeachPlaybook:
      'Show how Davidson’s three principles look mutually contradictory until you spot the hidden pivot: **Causation is extensional (between events), while Lawfulness is intensional (under descriptions)!**',
    researchFrontierGap:
      'Contemporary non-reductive physicalists (Campbell 2015; Antony 2007; Yalcin) continue debating whether Davidsonian *interpretivism/holism* can answer Kim’s property-epiphenomenalism critique via counterfactual or supervenience-based explanatory relevance.',
    linkedConceptIds: ['mind-brain-identity-theory', 'kims-causal-exclusion', 'supervenience-varieties'],
    linkedSuiteIds: ['mind-intentionality-representation', 'cogsci-computation-dynamics'],
    primarySource: 'Donald Davidson, "Mental Events" (1970), reprinted in Essays on Actions and Events (1980)',
    recallAnchor: '3 Principles (Interaction + Strict Causal Laws + No Mental Laws) → Token Identity without Type Reduction.',
  },
  {
    id: 'supervenience-varieties',
    name: 'Varieties of Supervenience (Weak, Strong, Local, Global)',
    tier: 'Intermediate',
    subfield: 'physicalism-supervenience',
    plainEnglishIntro:
      'Start Here: Think of a digital photograph on a screen: you cannot change the *image* of a smiling face without changing at least one *pixel* underneath—though different pixel arrangements could render slightly different smiles. Supervenience captures "no upper change without a lower change". Philosophers quickly discovered, however, that you have to specify *which worlds* and *how wide a region* (just the brain vs. the whole universe!) must stay locked together.',
    definition:
      'Taxonomized by Jaegwon Kim (1984, 1993), supervenience specifies asymmetric modal covariance ("no A-difference without a B-difference") across four key variants: *Weak* (intraworld only), *Strong* (cross-world individual covariance), *Local* (intrinsic individual physical base), and *Global* (total-world physical distribution).',
    intuitiveAnalogy:
      'Weak Supervenience is a rule inside *one* school ("no two identical students in this school have different grades"), leaving other schools completely unconstrained; Strong Supervenience enforces the rule *across all possible schools*; Global Supervenience checks the *entire universe* including surroundings.',
    mechanism:
      '1) Weak Supervenience: □∀x(Ax → ∃B(Bx ∧ ∀y(By → Ay))) — only compares individuals x and y inside the *same* world w (fails to block a physically identical zombie world W2!). 2) Strong Supervenience: □∀x(Ax → ∃B(Bx ∧ □∀y(By → Ay))) — the inner □ forces B-duplicates in *any* other world w′ to also have A (blocks cross-world zombies—under metaphysical □!). 3) Local vs. Global: Local checks intrinsic brain/body duplicates; Global checks world-wide physical indiscernibles (accommodating Twin-Earth externalism!).',
    nuanceAndEdgeCases:
      'Two killer traps: (1) Under *nomological* (natural-law) modality instead of *metaphysical* modality, even Strong Supervenience is compatible with *emergent property dualism* (because bridge laws hold in all nomologically accessible worlds while failing in metaphysically possible zombie worlds!). (2) Kim (1987) and Paull & Sider (1992) showed subtle logical gaps between Global and Strong Supervenience when a tiny lonely atom differs elsewhere in a world—motivating "Minimal Physical Duplicate" (Jackson/Chalmers) or *Grounding* formulations instead.',
    argueAndTeachPlaybook:
      'Drill students on the *location of the second box (□)*! Put Weak (`□... (By → Ay)`) next to Strong (`□... □(By → Ay)`) so they visually *see* why that single extra `□` prevents cross-world zombies!',
    researchFrontierGap:
      'Since 2010, pure supervenience accounts of physicalism have largely been supplemented or superseded by *Grounding* (Fine, Schaffer) and *Truthmaking* accounts because modal covariance alone cannot distinguish physicalism from brute necessary dualism.',
    linkedConceptIds: ['grounding-vs-supervenience', 'kims-causal-exclusion', 'hempels-dilemma'],
    linkedSuiteIds: ['mind-intentionality-representation', 'mind-consciousness-qualia-self'],
    primarySource: 'Jaegwon Kim, "Concepts of Supervenience" (1984) & Supervenience and Mind (1993)',
    recallAnchor: 'Weak = intraworld (allows zombie world); Strong = cross-world individual; Global = accommodates Twin Earth externalism.',
  },
  {
    id: 'causal-closure-physical',
    name: 'Causal Closure of the Physical (CDP)',
    tier: 'Intermediate',
    subfield: 'physicalism-supervenience',
    plainEnglishIntro:
      'Start Here: Imagine detectives investigating a broken window who discover a rule: "Every broken window in this city has a complete physical explanation—wind, baseballs, thermal stress—you NEVER have to put \'invisible ghost\' in the police report." Causal Closure says the same thing about the physical universe: if you trace what caused any physical brain firing or arm twitch, you always find a complete physical cause right there in physics.',
    definition:
      'The Causal Closure (or Completeness) of the Physical (CDP) states that every physical event that has a cause at time t has a sufficient physical cause at time t (or, under quantum indeterminism, has its objective physical probabilities completely fixed by prior physical states and physical laws).',
    intuitiveAnalogy:
      'A self-contained financial ledger: every physical debit or credit inside the physical account balances cleanly using only physical entries, with zero mystery deposits from an external non-physical bank.',
    mechanism:
      '1) Empirical basis (Papineau 2002): Modern physiology, conservation laws, and neuroscience have systematically failed to find "vital forces" or non-physical energy injections inside cells or synapses—all biological forces reduce to fundamental physical interactions. 2) Role in Exclusion: CDP forbids non-physical causes from doing *independent* causal work on matter unless physical effects are systematically overdetermined or mental causes reduce to / are realized within physical causes.',
    nuanceAndEdgeCases:
      'Remember two vital distinctions: (1) CDP does NOT claim "determinism is true" (probabilistic closure merely says *physical* states fix the quantum Born-rule chances—no ghost tilts the coin!). (2) CDP does NOT by itself entail "Physicalism is true" (epiphenomenal qualia can exist alongside a causally closed physical world without intervening in it).',
    argueAndTeachPlaybook:
      'Ask: "Can a substance dualist accept CDP?" Wait for students to say "No!"—then surprise them with *Epiphenomenalism* and *Pre-established Harmony*, both of which accept CDP by surrendering interaction!',
    researchFrontierGap:
      'Contemporary debates (Papineau 2002; Montero 2003; Gibb 2015; Lowe 2008) examine whether quantum indeterminacy, conservation-law exceptions in General Relativity, or "downward" topological constraints in complex systems create genuine loopholes in strict microphysical closure.',
    linkedConceptIds: ['kims-causal-exclusion', 'elisabeth-interaction-problem', 'epiphenomenalism'],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'neuro-consciousness-agency'],
    primarySource: 'David Papineau, Thinking about Consciousness (2002); Jaegwon Kim (2005)',
    recallAnchor: 'Every physical effect has a sufficient physical cause (or physical chance-fixer); blocks interactionism, permits epiphenomenalism.',
  },
  {
    id: 'hempels-dilemma',
    name: 'Hempel’s Dilemma',
    tier: 'Advanced',
    subfield: 'physicalism-supervenience',
    plainEnglishIntro:
      'Start Here: Everyone says "physicalism claims everything is physical"—great, what does "physical" mean? If you mean "whatever physics textbooks recognize *today*", physicalism is probably already false because physics hasn’t finished discovering dark matter or quantum gravity yet! If you say "whatever an *ideal future* physics will recognize", what stops future physicists from discovering irreducible consciousness particles and putting them in the textbook?',
    definition:
      'Identified by Carl Hempel (1969, 1980) and sharpened by Crane & Mellor (1990) and Daniel Stoljar (2010), Hempel’s Dilemma poses a definitional trap for physicalism: defining "physical" via *current* physics renders physicalism almost certainly false, while defining it via *completed/future* physics renders it either empty or trivially compatible with panpsychism/dualism.',
    intuitiveAnalogy:
      'Promising "the butler only eats food on the 1850 menu" is clearly false today; promising "the butler only eats whatever ends up on *some future* menu" rules out nothing—even rocks or poison could be added later!',
    mechanism:
      '1) Horn 1 (Current Physics): Physics today is incomplete (lacks unified quantum gravity, dark energy/matter explanations, and perhaps emergent properties). Identifying all reality with current physics’ ontology is demonstrably false. 2) Horn 2 (Future/Ideal Physics): Without constraints on what "future physics" may posit, future physicists struggling with the Hard Problem might add fundamental proto-mental laws/quiddities—making even dualism or panpsychism count as "physicalism"! 3) Therefore, "physicalism" lacks a determinate, non-trivial formulation.',
    nuanceAndEdgeCases:
      'Physicalists have two powerful escapes: (1) *The Via Negativa* (Crook & Gillett 2001; Papineau 2002; Wilson 2006): define "physical" negatively as **non-fundamental-mental** ("the fundamental constituents of reality are non-experiential / non-intentional—like current physics’ paradigm entities, not basic minds"). Notice this neatly blocks panpsychism and dualism without freezing science at 2026 physics! (2) *Microphysical paradigm / Physicalist-core* (Downey, Stoljar’s Distinction between *t-physical* vs. *o-physical*).',
    argueAndTeachPlaybook:
      'Teach Hempel’s Dilemma as the sharpest "meta-philosophical" challenge in Suite 01, then show why the *Via Negativa* ("no fundamentally mental entities at the basement level") is the standard contemporary physicalist shield.',
    researchFrontierGap:
      'Recent work (Stoljar 2010; Wilson 2006; Montero & Papineau 2005; Goff 2017) debates whether a purely negative definition ("non-mental") makes physicalism too parasitic on the concept of the mental—or whether *o-physical* (object-based) vs. *t-physical* (theory-based) splits resolve the dilemma.',
    linkedConceptIds: ['supervenience-varieties', 'russellian-monism', 'grounding-vs-supervenience'],
    linkedSuiteIds: ['mind-metaphysics-dualism'],
    primarySource: 'Carl Hempel (1980); Tim Crane & D. H. Mellor, "There is No Question of Physicalism" (Mind, 1990); Daniel Stoljar (2010)',
    recallAnchor: 'Current physics = false; Future physics = empty/panpsychist-friendly → Escape via Via Negativa ("no fundamental mental primitives").',
  },
  {
    id: 'yablo-proportionality',
    name: 'Stephen Yablo’s Proportionality & Difference-Making',
    tier: 'Expert',
    subfield: 'physicalism-supervenience',
    plainEnglishIntro:
      'Start Here: Imagine a pigeon trained to peck whenever she sees ANY red target. You show her a *crimson* triangle, and she pecks. Did "being crimson" or "being red" cause her to peck? Saying "crimson" is actually *too narrow*—if it had been scarlet or cherry red, she still would have pecked! Stephen Yablo argues that mental states (like "deciding to grab water") often fit the behavioral effect *better* than hyper-specific neural micro-details, beating Kim’s Exclusion Argument.',
    definition:
      'In "Mental Causation" (1992), Stephen Yablo argues that mental properties stand to physical realizers as *determinables* (red) stand to *determinates* (crimson), so they do not compete as independent causal rivals; furthermore, causes must satisfy *Proportionality* (being both enough and required for the effect), allowing macro-mental states to outperform hyper-specific neural bases as proportional causes.',
    intuitiveAnalogy:
      'Saying "my specific 17-decibel cough made the baby cry" misses the proportional cause: *any* loud noise woke the baby, not the exact 17-decibel micro-waveform.',
    mechanism:
      '1) Determinable/Determinate Metaphysics: Red and crimson are not two separate properties side-by-side; crimson is just a *specific way of being* red—so they cannot overdetermine an effect. 2) Proportionality Conditions: Cause C must be *contingently sufficient* ("enough") AND *not overly specific* ("required"—had C been slightly different while preserving the determinable, the effect still would have occurred). 3) Because a behavioral decision ("reach for coffee") would still occur across countless micro-neural variations realizing that intention, the intention M is *more proportional* to behavior than micro-realizer P!',
    nuanceAndEdgeCases:
      'Two critical tests! First, does *determinable/determinate* really match *mental/physical*? Crimson and red share the same perceptual-color dimension, whereas "pain" and "neural firing pattern P" seem cross-categorical—and multiply realized across totally unrelated physical structures (e.g., silicon vs. neurons) don’t obviously form a single determinate family! Second, Kim (1998) fires back: *proportionality* may govern *causal explanation* (pragmatics of which description we prefer), while real *metaphysical causal generation* ("oomph") belongs strictly to the concrete micro-determinate!',
    argueAndTeachPlaybook:
      'Always present both halves of Yablo: (1) Negative shield (*Determinable/Determinate* blocks overdetermination) and (2) Positive sword (*Proportionality* lets M actually outrank P!). Then test with Kim’s reply: "explanation ≠ metaphysical production".',
    researchFrontierGap:
      '2015–2026 causal modeling (Woodward, List & Menzies, Weslake, Shapiro & Sober) formalizes Yablo’s Proportionality inside *structural causal models (DAGs)* and information-theoretic *causal emergence* (Erik Hoel 2017), sparking live debate over whether macro-emergence is genuinely causal or coarse-grained compression.',
    linkedConceptIds: ['kims-causal-exclusion', 'subset-realization', 'explanatory-overdetermination'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'neuro-reduction-mechanisms'],
    primarySource: 'Stephen Yablo, "Mental Causation" (Philosophical Review, 1992)',
    recallAnchor: 'Determinable ("red") vs. Determinate ("crimson"): no rivalry, and macro-mental M wins on *Proportionality* ("required & enough").',
  },
  {
    id: 'subset-realization',
    name: 'Subset Realization (Shoemaker & Wilson)',
    tier: 'Expert',
    subfield: 'physicalism-supervenience',
    plainEnglishIntro:
      'Start Here: Suppose a 10-pound dumbbell rests on a scale programmed to buzz whenever at least 5 pounds sit on it. Does "weighing 10 lbs" compete with "weighing at least 5 lbs" to make the scale buzz—like two rival people pushing the button? No! The powers of "weighing ≥5 lbs" are literally *included inside* the powers of "weighing 10 lbs". Shoemaker and Wilson say mental states work like that: their causal powers are a *proper subset* of their brain realizer’s powers.',
    definition:
      'Developed by Sydney Shoemaker (2001, 2007) and Jessica Wilson (1999, 2011), Subset Realization holds that physical state P realizes mental state M iff every token causal power of M is identical to a causal power of P, making M’s power-profile a *proper subset* of P’s causal powers (Powers(M) ⊂ Powers(P)).',
    intuitiveAnalogy:
      'Your ability to legally drive in California is a *proper subset* of the powers granted by holding a valid Commercial Class-A California license; using your driving privilege doesn’t "overdetermine" your Class-A driving privilege!',
    mechanism:
      '1) Proper Subset Condition: Every causal power bestowed by M belongs to P (nothing extra outside physics → *Causal Closure preserved*!). 2) Distinctness & MR: P also has extra micro-powers (e.g., deflecting an electron microscope beam or firing at exact voltage V) that M lacks—so Powers(M) ≠ Powers(P), preserving non-identity and *Multiple Realizability* (P1 and P2 can share the subset M while differing in non-M micro-powers!). 3) Anti-Exclusion: Because M’s powers are *literally identical to a subset* of P’s token powers, M and P never double-count or overdetermine the physical effect!',
    nuanceAndEdgeCases:
      'Watch out for Kim’s sharp counter-challenge (and Ney 2010; Morris 2018): Wait—if M has only a *subset* of P’s powers, which specific powers *actually produce* behavior B? On a *token* level, doesn’t P exercise the full physical power, making the "subset" merely an abstract partial description? Wilson (2011, 2021) counters that *constitutively shared token powers* genuinely belong to M *as* a determinable/functional property, distinguishing Weak Emergence (subset physicalism) cleanly from Strong Emergence (new fundamental powers violating subset inclusion!).',
    argueAndTeachPlaybook:
      'Use Venn diagrams! Draw big circle Powers(P1) and big circle Powers(P2) overlapping on smaller inner circle Powers(M). In one picture, students grasp Causal Closure, Anti-Exclusion, Distinctness, AND Multiple Realizability simultaneously!',
    researchFrontierGap:
      'Jessica Wilson’s *Metaphysical Emergence* (2021) elevates Subset Inclusion vs. New Fundamental Powers into the standard demarcation criterion separating *Weak Emergence* (physicalist) from *Strong Emergence* (anti-physicalist), heavily debated in philosophy of physics and consciousness.',
    linkedConceptIds: ['kims-causal-exclusion', 'yablo-proportionality', 'causal-closure-physical'],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'mind-metaphysics-dualism'],
    primarySource: 'Sydney Shoemaker, Physical Realization (2007); Jessica Wilson, Metaphysical Emergence (Oxford UP, 2021)',
    recallAnchor: 'Powers(M) ⊂ Powers(P) → Closure safe (no new powers), Exclusion safe (part ≠ rival), MR safe (P1 & P2 share subset M).',
  },
  {
    id: 'explanatory-overdetermination',
    name: 'Overdetermination vs. Compatibilism (Bennett’s Counterfactual Test)',
    tier: 'Advanced',
    subfield: 'physicalism-supervenience',
    plainEnglishIntro:
      'Start Here: Two clumsy assassins shoot a victim at the exact same millisecond—that’s weird overdetermination, because *if* Assassin 1 had stayed home, Assassin 2 still would have killed the victim, and vice versa. Now ask: *if* your brain state P had occurred *without* your headache M, would your reaching for aspirin still happen? Physicalists say that counterfactual makes no sense because P *metaphysically guarantees* M! Karen Bennett uses that trick to separate real double-causation from non-reductive physicalism.',
    definition:
      'In "Why the Exclusion Problem Seems Intractable" (2003) and "Exclusion Again" (2008), Karen Bennett shows that genuine causal overdetermination requires both causes to pass *non-vacuous counterfactual tests* independently—whereas because P *metaphysically necessitates* supervenient M, the counterfactual "had P occurred without M..." is false/vacuous, proving M and P are not genuine overdeterminers.',
    intuitiveAnalogy:
      'Asking "if this sculpture’s exact clay arrangement had existed without the *statue shape*, would it still cast a statue shadow?" shows why clay and shape aren’t two firing-squad killers.',
    mechanism:
      '1) Genuine Overdetermination Test (Firing Squad c1, c2 → e): Both (O1) if c1 occurred without c2, e would still occur, AND (O2) if c2 occurred without c1, e would still occur, are non-vacuously true. 2) Supervenience Case (P, M → e): Because P metaphysically necessitates M, "P occurred without M" is metaphysically impossible—making counterfactual (O1) vacuous/false! 3) Therefore, M and P fail the test for overdetermination: M is causally efficacious without competing like an extra rifleman.',
    nuanceAndEdgeCases:
      'Bennett herself adds a famously honest twist ("seems intractable"!)—that’s why she doesn’t declare total victory too fast! Because P necessitates M, *test (O2)* ("if M occurred without P, e would occur") also runs into trouble if M is realized by P! Non-reductive physicalists must defend M’s efficacy via *alternative realizers* (had M occurred with P2 instead of P1, e still would have occurred) OR accept *compatibilist grounding*—whereas dualists whose M only *nomologically* supervenes on P *can* conceive P-without-M, walking right back into Kim’s firing-squad trap!',
    argueAndTeachPlaybook:
      'Use Bennett’s 2-part counterfactual check to reveal a huge hidden asymmetry: *Physicalists* (who affirm metaphysical necessity P → M) escape firing-squad overdetermination via vacuity, whereas *Dualists* (for whom P-without-M is metaphysically possible) *cannot*!',
    researchFrontierGap:
      '2015–2026 interventionist and counterfactual metaphysics (Zhong 2014; Wilson 2018; Bernstein 2016) investigates whether *impossible-world semantics* (non-vacuous counterpossibles) restores Kim’s Exclusion threat even against Bennett’s vacuity defense.',
    linkedConceptIds: ['kims-causal-exclusion', 'yablo-proportionality', 'grounding-vs-supervenience'],
    linkedSuiteIds: ['mind-metaphysics-dualism'],
    primarySource: 'Karen Bennett, "Why the Exclusion Problem Seems Intractable, and How, Just Maybe, to Tract It" (Noûs, 2003)',
    recallAnchor: 'Firing-squad overdetermination needs non-vacuous "P without M"; metaphysical supervenience breaks that test!',
  },
  {
    id: 'grounding-vs-supervenience',
    name: 'Metaphysical Grounding vs. Supervenience',
    tier: 'Expert',
    subfield: 'physicalism-supervenience',
    plainEnglishIntro:
      'Start Here: Look at Socrates and the mathematical set containing just Socrates: `{Socrates}`. In every possible world, Socrates exists *if and only if* `{Socrates}` exists—they track each other 100% symmetrically! Yet obviously `{Socrates}` exists *because of* Socrates, NOT Socrates because of `{Socrates}`! That tiny puzzle blew up the old "supervenience = physicalism" era, showing we need an asymmetric "in virtue of" arrow called *Grounding*.',
    definition:
      'Developed by Kit Fine (2012), Jonathan Schaffer (2009), and Shamik Dasgupta (2014), Metaphysical Grounding is a strictly asymmetric, irreflexive, transitive, hyperintensional dependence relation ("A holds *in virtue of* B") invoked to capture physicalist dependence where mere modal supervenience fails.',
    intuitiveAnalogy:
      'Supervenience is watching two dancers always move in lockstep; Grounding tells you *who is leading and who is following*.',
    mechanism:
      '1) Failure of Supervenience: Modal covariance is symmetric under mutual necessity (Socrates ↔ {Socrates}; physical world ↔ necessary divine creator; brute necessary emergent laws ↔ physical base). 2) Grounding Fix: Physicalism states that all mental facts are *metaphysically grounded* (wholly or constitutively) in fundamental non-mental physical facts—asymmetric explanation. 3) Grounding-Exclusion Link: If M is grounded in P (just as a party is grounded in guests dancing), M is "nothing over and above" P, defusing causal competition.',
    nuanceAndEdgeCases:
      'Wait—is Grounding *really* enough for physicalism without creating new puzzles? Shamik Dasgupta (2014, "The Possibility of Physicalism") asks: *what grounds the grounding fact itself* ("Why does neural pattern P ground pain M?")? If "P grounds M" is just a *brute ungrounded link*, aren’t we sneaking back in a brute bridge law—just renamed "grounding"?! Physicalists answer via *grounding essentialism* (Dasgupta: "essence of pain/functional role makes P ground M") or *autonomous/zero-grounding* solutions.',
    argueAndTeachPlaybook:
      'Start with Fine’s `{Socrates}` example—10 seconds to understand, impossible to forget. Then ask: "If a dualist claims physical brain P *brutely* necessitates pain M across all possible worlds, supervenience passes, *grounding* catches the cheat!"',
    researchFrontierGap:
      '2020–2026 metaphysics actively debates *grounding physicalism* vs. *truthmaker physicalism* (Melnyk; Morris 2018; Kroedel & Schulz 2016) and whether *panpsychist grounding* (micro-quiddities grounding macro-experience) faces the exact same Combination/Grounding-connection demand.',
    linkedConceptIds: ['supervenience-varieties', 'hempels-dilemma', 'explanatory-overdetermination'],
    linkedSuiteIds: ['mind-consciousness-qualia-self'],
    primarySource: 'Kit Fine, "Guide to Ground" (2012); Shamik Dasgupta, "The Possibility of Physicalism" (Journal of Philosophy, 2014)',
    recallAnchor: 'Supervenience = symmetric modal shadow (Socrates ↔ {Socrates}); Grounding = asymmetric "in virtue of" metaphysical explanation.',
  },

  // ==================== SUBFIELD 3: functionalism-multiple-realizability (9 added + 2 base = 11) ====================
  {
    id: 'causal-role-analytic-functionalism',
    name: 'Armstrong–Lewis Causal-Role (Analytic) Functionalism',
    tier: 'Intermediate',
    subfield: 'functionalism-multiple-realizability',
    plainEnglishIntro:
      'Start Here: What does the word "poison" mean? It doesn’t name one specific chemical—cyanide, arsenic, and cobra venom all qualify. "Poison" means *whatever substance plays the causal role of injuring/killing organisms when ingested*. David Armstrong and David Lewis say "pain" works the same way: our everyday folk concept defines pain as *whatever internal state plays the injury-to-wincing causal role*—and neuroscience then finds out which brain state actually fills that job in humans!',
    definition:
      'Developed by D. M. Armstrong (1968) and David Lewis (1966, 1972), Analytic (Causal-Role) Functionalism analyzes mental concepts *a priori* via a Ramsey sentence of commonsense folk psychology (specifying inputs, outputs, and inter-mental causal roles), and then identifies each mental state with the *first-order physical realizer* occupying that role.',
    intuitiveAnalogy:
      '"The Detective’s Suspect" (defined by role: "whoever stole the jewels and fled at midnight") turns out empirically to be "Professor Plum"—combining conceptual role analysis with empirical identity!',
    mechanism:
      '1) Step 1 (Conceptual Analysis via Ramsey Sentence): Collect commonsense folk-psychological platitudes linking stimuli, mental states, and behaviors; replace mental terms with existential variables (∃x_1...∃x_n T(x_1...x_n)) to define pain as "the unique occupant of role R". 2) Step 2 (Empirical Neuroscience): Empirical science discovers that neural state B (e.g., nociceptive cortical pattern) occupies role R in humans. 3) Step 3 (Transitivity of Identity): Pain = occupant of role R; Occupant of role R = B; Therefore Pain = B (a contingent/species-relative Mind-Brain Identity!).',
    nuanceAndEdgeCases:
      'Crucial divergence from Putnam! Putnam is a **Role Functionalist** (identifying pain with the *second-order functional role* itself, so pain ≠ brain state). Lewis & Armstrong are **Realizer Functionalists** (identifying pain with the *first-order physical state* playing the role—using functionalism as an *argument FOR Identity Theory*, not against it!). Also notice Lewis’s 1980 tweak ("Mad Pain and Martian Pain"): relativizing "occupant of role R" to a *species/population* solves both weird individuals (Madman) and alien substrates (Martian)!',
    argueAndTeachPlaybook:
      'Write Lewis’s 2-line syllogism clearly: P1 (Conceptual): Pain = the state playing role R. P2 (Empirical): Brain state B = the state playing role R. C: Pain = B. Students immediately see how functionalism and identity theory unexpectedly shake hands!',
    researchFrontierGap:
      'Survives directly inside Frank Jackson’s and David Chalmers’s *Canberra Plan* (2001), debating whether phenomenal qualia really admit *a priori* causal-role Ramsey analyses or resist functional definition entirely.',
    linkedConceptIds: ['machine-functionalism', 'psychofunctionalism-vs-analytic', 'mind-brain-identity-theory'],
    linkedSuiteIds: ['mind-intentionality-representation', 'cogsci-architecture-concepts'],
    primarySource: 'David Lewis, "An Argument for the Identity Theory" (1966) & "Psychophysical and Theoretical Identifications" (1972); D. M. Armstrong (1968)',
    recallAnchor: 'Analytic Ramsey role (a priori) + empirical brain filler = Realizer-Functionalism (functionalism *for* Identity Theory!).',
  },
  {
    id: 'psychofunctionalism-vs-analytic',
    name: 'Psychofunctionalism vs. Analytic Functionalism',
    tier: 'Advanced',
    subfield: 'functionalism-multiple-realizability',
    plainEnglishIntro:
      'Start Here: Imagine trying to define "gene" or "heat" purely by asking ordinary people on the street what they mean by those words—you’d get folk guesses, missing DNA and molecular kinetic energy entirely! Psychofunctionalists say the exact same thing about the mind: don’t let grandma’s everyday idioms ("folk psychology") lock in the definition of memory, attention, or pain; let *empirical cognitive science* discover the true internal functional architecture.',
    definition:
      'Distinguished by Ned Block (1978), Analytic Functionalism defines mental states via *a priori* commonsense folk-psychological generalizations, whereas *Psychofunctionalism* (empirical/scientific functionalism) identifies mental states with the functional kinds posited by our best empirical *cognitive psychology and neuroscience*.',
    intuitiveAnalogy:
      'Defining "digestive ulcer" by everyday stomachache lore (Analytic) vs. defining it by empirical gastroenterology and *H. pylori* mechanisms (Psychofunctionalism).',
    mechanism:
      '1) Analytic Functionalism takes folk psychology as *constitutive* of mental terms: if a Martian matches our folk platitudes ("damaged → wants relief → winces") despite wildly alien internal processing speeds or memory sub-routines, it counts as having pain. 2) Psychofunctionalism treats mental kinds as *natural scientific kinds* (like "gold" or "electron"): empirical psychology reveals hidden computational boundaries (e.g., working memory capacity limits, iconic vs. echoic buffers, predictive-coding hierarchies) invisible to folk concepts—so systems matching coarse folk input-output behavior *without* matching cognitive architecture fail to share those psychological states.',
    nuanceAndEdgeCases:
      'Notice the strategic trade-off! Because Psychofunctionalism requires matching fine-grained human cognitive-psychological laws (like reaction-time profiles or illusion vulnerabilities), it blocks some weird "too liberal" counterexamples (like simple lookup tables or slow China Brains)—**yet risks becoming too *chauvinistic*** toward intelligent aliens or AIs that think differently from human cognitive psychology! Meanwhile, Block argues *neither* analytic functionalism *nor* psychofunctionalism explains *phenomenal qualia* (China Brain applies to both!).',
    argueAndTeachPlaybook:
      'Ask AI students: "Should an LLM count as having \'working memory\' if it matches human folk Q&A (Analytic), or must its internal transformer attention match human hippocampal/prefrontal psychofunctional dynamics (Psychofunctionalism)?" Instant modern relevance!',
    researchFrontierGap:
      'At the heart of 2023–2026 AI interpretability and computational cognitive science: do mechanistic interpretability circuits (induction heads, sparse autoencoders) uncover genuine *psychofunctional* natural kinds shared with brains, or alien engineering artifacts?',
    linkedConceptIds: ['causal-role-analytic-functionalism', 'block-china-brain', 'polger-shapiro-mr-critique'],
    linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-foundation-interpretability'],
    primarySource: 'Ned Block, "Troubles with Functionalism" (1978); Jerry Fodor, The Language of Thought (1975)',
    recallAnchor: 'Analytic = folk platitudes (liberal, risky on architecture); Psychofunctionalism = empirical cog-sci laws (blocks Blockhead, risks chauvinism).',
  },
  {
    id: 'polger-shapiro-mr-critique',
    name: 'Polger & Shapiro’s Critique of Multiple Realizability',
    tier: 'Expert',
    subfield: 'functionalism-multiple-realizability',
    plainEnglishIntro:
      'Start Here: For 50 years, textbooks claimed "Multiple Realizability killed Brain-Mind Identity Theory—look at corkscrews, mouse traps, and animal eyes!" Thomas Polger and Lawrence Shapiro actually inspected those famous examples closely and found a catch: a waiter’s corkscrew and a winged-lever corkscrew don’t actually perform the *exact same mechanical function*, and mammalian vs. cephalopod brains often share deeper cellular mechanisms—or perform different visual tasks! Real MR is way rarer than philosophers assumed.',
    definition:
      'In *The Multiple Realization Book* (2016), Polger and Shapiro formulate an *Official Recipe* for Multiple Realization and systematically audit biological, neuroplastic, and artifactual cases, concluding that once functional and mechanistic grain-sizes are properly matched, genuine MR is far scarcer than non-reductive orthodoxy assumes—rehabilitating Type Identity Theory.',
    intuitiveAnalogy:
      'Saying a bicycle and a jet plane "multiply realize transportation" cheats by matching *super-vague* function ("move people") against *super-detailed* parts (rubber tires vs. turbofans). Match precision fairly, and they do *different* things!',
    mechanism:
      '1) Official Recipe: A and B multiply realize M iff (i) same higher-level kind M, (ii) different lower-level kinds, (iii) differences are causally *relevant* to realizing M, and (iv) differences exceed *intraspecific variation* within a kind. 2) Two-Horn Audit: Most alleged MR examples collapse on either Horn A (*Different Function*: camera eyes vs. compound eyes differ radically in spatial resolution, acuity, and motion sensitivity; winged vs. waiter corkscrews differ in mechanical torque leverage) or Horn B (*Same Mechanism*: Sur’s rewired ferret cortex relies on generic mammalian cortical plasticity microcircuits; human vs. rat spatial mapping uses homologous hippocampal circuits).',
    nuanceAndEdgeCases:
      'Polger & Shapiro do NOT claim MR is *impossible*—they claim MR is an **empirical hypothesis** rather than an armchair truism, and that actual biology favors *identity/homology* far more often than radical functional autonomy! Critics (e.g., Aizawa 2018; Fang 2018; Cao 2022) push back that Polger & Shapiro set the "same function" bar artificially high (making virtually any slight performance difference defeat MR) and ignore genuine computational-level convergence (like evolved vs. artificial predictive circuits).',
    argueAndTeachPlaybook:
      'Give students the 4-clause *Official Recipe* checklist and make them test "watches (pendulum vs. quartz)" or "neuroplasticity after stroke": watch how quickly Clause (i) and Clause (iii) expose sloppy grain-mismatching!',
    researchFrontierGap:
      'Live 2018–2026 debate in neurophilosophy and AI (Cao 2022; Shea 2018; Buckner 2024): do deep neural networks (CNNs/Transformers) and primate visual/language cortices exhibit genuine Polger–Shapiro *Multiple Realization*, or subtly *different* algorithmic functions ("alien intelligence")?',
    linkedConceptIds: ['multiple-realizability', 'mind-brain-identity-theory', 'psychofunctionalism-vs-analytic'],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'cogsci-computation-dynamics', 'ai-foundation-interpretability'],
    primarySource: 'Thomas W. Polger & Lawrence A. Shapiro, The Multiple Realization Book (Oxford UP, 2016)',
    recallAnchor: 'Official Recipe + Two-Horn Squeeze: match grain size, and fake MR dissolves into either *different function* or *same mechanism*.',
  },
  {
    id: 'block-china-brain',
    name: 'Ned Block’s China Brain (Absent Qualia)',
    tier: 'Intermediate',
    subfield: 'functionalism-multiple-realizability',
    plainEnglishIntro:
      'Start Here: Imagine giving every single citizen in a billion-person nation a two-way radio and a short instruction card: "If Person #42 and Person #99 radio you, radio Person #105." Wired up carefully, that billion-person crowd could pass signals back and forth in the *exact same mathematical pattern* as the neurons in your brain controlling a robot body for an hour. Functionalism says that giant crowd-network MUST literally feel a sharp toothache. Does it? Block bets your intuition shouts "No!"',
    definition:
      'In "Troubles with Functionalism" (1978), Ned Block constructs a homunculi-headed system (the "China Brain") in which ~1 billion humans coordinate via two-way radios to match the exact functional organization of a conscious human brain for an hour—arguing that because this system plausibly lacks qualitative experience (Absent Qualia), functional organization is insufficient for phenomenal consciousness.',
    intuitiveAnalogy:
      'A billion stadium spectators holding up colored cards according to an algorithmic spreadsheet can simulate a brain’s causal graph—without any unified *stadium-subject* suddenly tasting chocolate.',
    mechanism:
      '1) Functionalist Commitment: Any system realizing the functional table of a conscious brain shares all its mental states, including qualia. 2) Counterexample Construction: Replace 10^9 neurons (or functional sub-units) with 10^9 human operators linked by radio transmitters driving an artificial body. 3) Phenomenal Doubt: Each citizen is conscious of their own radio message, yet there is no plausible super-subject experiencing pain or redness for the whole nation. 4) Dilemma: Functionalism is *too liberal* on qualia (if it says China Brain has qualia) or *too chauvinistic* if it tries ad hoc exclusions (e.g., banning slow speed or non-biological parts).',
    nuanceAndEdgeCases:
      'Notice the brilliant counter-reply by Daniel Dennett and William Lycan ("micro-chauvinism"): *Why* does a billion people passing radio signals seem obviously non-conscious, whereas a billion wet lipid cells passing sodium ions inside your skull seem obviously conscious? If you zoom inside your own cortex, individual neurons aren’t feeling toothaches either! Block’s reply: I’m not claiming to *prove* China Brain lacks qualia with deductive certainty; I’m shifting the *burden of justification* onto functionalists who claimed organizational isomorphism *obviously* suffices for qualia!',
    argueAndTeachPlaybook:
      'Run the "Zoom-In vs. Zoom-Out" exercise: ask half the room to play Dennett ("each neuron is dumb just like each radio operator!") and half to play Block ("how do disconnected radio-messages create one phenomenal field?"). Connects seamlessly to the Combination Problem!',
    researchFrontierGap:
      'Directly relevant to 2023–2026 distributed AI systems (multi-agent LLM orchestrations or slow cloud clusters): if a globally distributed server farm implements a Global Workspace architecture over slow fiber-optic cables, does it instantiate consciousness or constitute a digital China Brain?',
    linkedConceptIds: ['machine-functionalism', 'blockhead-psychologism-behaviorism', 'combination-problem'],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'ai-agency-agi-limits'],
    primarySource: 'Ned Block, "Troubles with Functionalism" (Minnesota Studies in the Philosophy of Science, 1978)',
    recallAnchor: '1 billion radio-operators isomorphic to a brain = functional match without plausible qualia (Absent Qualia / Liberalism trap).',
  },
  {
    id: 'blockhead-psychologism-behaviorism',
    name: 'Blockhead (Psychologism vs. Behaviorism)',
    tier: 'Advanced',
    subfield: 'functionalism-multiple-realizability',
    plainEnglishIntro:
      'Start Here: Imagine a giant pre-written cheat-sheet containing every possible sensible 1-hour English conversation—like a colossal Choose-Your-Own-Adventure book ("If human types X, print Y"). A stupid machine running that lookup tree could chat brilliantly and pass the Turing Test for an hour without doing any reasoning, understanding, or thinking! Ned Block uses "Blockhead" to prove that intelligence isn’t just outward behavior—it depends on *how you compute the answer on the inside*.',
    definition:
      'In "Psychologism and Behaviorism" (1981), Ned Block’s "Blockhead" (Aunt Bertha lookup-tree machine) refutes Turing-Test behaviorism by showing that a mindless pre-stored finite conversation tree can match intelligent human input-output behavior over any bounded time, proving that intelligence requires genuine *internal cognitive processing* (psychologism).',
    intuitiveAnalogy:
      'A chess grandmaster computing deep board tactics vs. a parrot blindly reading line #4,812 from a secret laminated cheat-sheet of grandmaster games.',
    mechanism:
      '1) Behaviorist/Turing Thesis: Intelligence consists purely in the capacity to produce appropriate behavioral responses to conversational inputs. 2) Blockhead Construction: Fix a maximum finite conversation length (say, 1 hour, 60 turns). Programmers pre-write a tree of all possible sensible human-machine dialogues up to that bound; the machine merely looks up the input string and outputs the canned reply. 3) Intuition: Despite passing the Turing Test with flying colors, the lookup machine has the intelligence of a toaster—zero semantic comprehension or inferential capacity. 4) Conclusion: *Psychologism* wins—what makes a system intelligent is its internal representational/computational mechanism, not behavioral input-output disposition alone.',
    nuanceAndEdgeCases:
      'Three subtle traps! (1) *Combinatorial explosion objection*: the lookup tree would need more branches than atoms in the universe! Block answers: *physical feasibility* is irrelevant to a *conceptual* refutation of behaviorism—if intelligence literally *were* input-output capacity, a cosmic-hard-drive lookup table *would* be intelligent! (2) *Chinese Room comparison*: Searle’s Chinese Room (1980) attacks *symbolic computation/AI* itself, whereas Blockhead (1981) *defends* genuine internal computation (psychologism) against pure *behaviorism*! (3) *LLM debate (2022–2026)*: are modern Transformers just "compressed probabilistic Blockheads" ("stochastic parrots"), or do their learned internal attention representations constitute genuine non-lookup cognitive algorithms?',
    argueAndTeachPlaybook:
      'Always compare **Block 1978 (China Brain)** vs. **Block 1981 (Blockhead)**: 1978 attacks *Functionalism* from the right (qualia missing); 1981 attacks *Behaviorism* from the left (internal processing required!). That dual positioning makes Block’s overall view crystal clear.',
    researchFrontierGap:
      'Core diagnostic in 2023–2026 LLM mechanistic interpretability (Olah, Nanda, Pavlick): finding compositional world-models, Othello board representations, and induction heads inside LLMs is explicitly framed as empirical evidence *against* LLMs being mere "Blockhead lookup tables".',
    linkedConceptIds: ['block-china-brain', 'psychofunctionalism-vs-analytic', 'machine-functionalism'],
    linkedSuiteIds: ['ai-foundations-semantics', 'ai-foundation-interpretability', 'ai-agency-agi-limits'],
    primarySource: 'Ned Block, "Psychologism and Behaviorism" (Philosophical Review, 1981)',
    recallAnchor: 'Pre-stored finite conversation lookup tree passes Turing Test with zero intelligence → Behaviorism false, internal *Psychologism* required.',
  },
  {
    id: 'russellian-monism',
    name: 'Russellian Monism',
    tier: 'Advanced',
    subfield: 'functionalism-multiple-realizability',
    plainEnglishIntro:
      'Start Here: Open a physics textbook and read what an electron is: "negative charge, mass m, spin 1/2." Notice all of those tell you what an electron *DOES*—how it pushes other particles around—never what an electron *IS in itself* when nobody is poking it! Bertrand Russell noticed this gap, and contemporary Russellian Monists make a bold move: maybe the secret *intrinsic stuff* carrying mass and charge IS experiential (or proto-experiential), threading consciousness right into the fabric of nature without breaking any laws of physics.',
    definition:
      'Inspired by Bertrand Russell’s *The Analysis of Matter* (1927) and developed by Chalmers (2015), Strawson (2006), and Goff (2017), Russellian Monism holds that physics characterizes matter exclusively in structural/dispositional terms, while the *intrinsic categorical natures (quiddities)* that ground physical dispositions are phenomenal or proto-phenomenal properties.',
    intuitiveAnalogy:
      'Chess rules tell you *relationally* how knights and bishops move, never whether the pieces are carved from ivory, wood, or digital light. Physics gives the *rules*; Russellian Monism says the *ivory itself* is experiential/proto-experiential.',
    mechanism:
      '1) Epistemic Gap of Physics: Mathematical physics describes only extrinsic, relational, dispositional profiles (how mass/charge accelerate other masses/charges). 2) Categorical Grounding Thesis: Dispositions cannot float free without intrinsic categorical grounds (quiddities) realizing them. 3) Phenomenal Integration: Identifying fundamental quiddities with micro-phenomenal (panpsychism) or proto-phenomenal (panprotopsychism) properties avoids *both* dualist violation of Causal Closure (since quiddities *are* what realize physical causal dispositions!) *and* physicalist denial/gap for qualia.',
    nuanceAndEdgeCases:
      'Russellian Monism is an **umbrella** covering three distinct sub-views depending on what the quiddities are: (1) *Constitutive Panpsychism* (quiddities are full-fledged micro-experiences), (2) *Panprotopsychism / Panqualityism* (quiddities are non-experiential proto-phenomenal properties), and (3) *Russellian Physicalism* (quiddities are non-mental physical properties that still somehow bridge the Hard Problem—Stoljar’s *Ignorance Hypothesis*). Also watch out for the *Causal Inefficacy of Quidditism* objection (Howell 2015): if two worlds swap phenomenal quiddities while keeping identical mathematical dispositions, aren’t the phenomenal natures still sliding around *epiphenomenally* behind the physics?!',
    argueAndTeachPlaybook:
      'Draw the 2-layer physics vs. quiddity distinction: "Physics gives the *extrinsic causal skeleton*; Russellian Monism fills in the *intrinsic phenomenal flesh*." Then test with Howell’s "quiddity-swap" epiphenomenalism challenge!',
    researchFrontierGap:
      '2018–2026 debates (Goff 2017; Alter & Pereboom 2023; Chalmers 2020) contest whether Russellian Monism genuinely respects Causal Closure (or merely hides phenomenal causation inside opaque "categorical grounds") and whether quantum field structuralism renders "intrinsic quiddities" obsolete.',
    linkedConceptIds: ['constitutive-panpsychism', 'combination-problem', 'hempels-dilemma'],
    linkedSuiteIds: ['mind-consciousness-qualia-self'],
    primarySource: 'Bertrand Russell, The Analysis of Matter (1927); David Chalmers, "Panpsychism and Panprotopsychism" (2015)',
    recallAnchor: 'Physics = structural/dispositional relations; Quiddities = intrinsic phenomenal/proto-phenomenal grounds inside physics.',
  },
  {
    id: 'constitutive-panpsychism',
    name: 'Constitutive Panpsychism',
    tier: 'Advanced',
    subfield: 'functionalism-multiple-realizability',
    plainEnglishIntro:
      'Start Here: Traditional dualism says consciousness is added to the brain from the outside; emergence says consciousness magically pops out of zero-experience atoms when brains get big enough. Constitutive Panpsychism (championed by Galen Strawson and Philip Goff) rejects magic emergence: you can’t squeeze liquid experience out of completely experience-free dry dust! Instead, tiny fundamental bits of matter already carry unimaginably simple sparks of experience that *constitute* your rich human consciousness.',
    definition:
      'A Russellian Monist view holding that fundamental physical entities possess elementary phenomenal experiences (micro-consciousness), and that human and animal macro-consciousness is *wholly grounded/constituted* by these micro-experiences and their physical/structural relations—without brute strong emergence.',
    intuitiveAnalogy:
      'Just as the mass and spatial shape of a granite boulder are *constituted* by the masses and arrangements of its constituent atoms rather than popping into existence magically at the boulder scale, macro-consciousness is constituted by micro-experiences.',
    mechanism:
      '1) Anti-Emergence Principle (Strawson 2006): Brute radical emergence ("getting full experience out of wholly non-experiential stuff") is as unintelligible as getting spatial extension out of zero-dimensional points. 2) Intrinsic Micro-Experience: Fundamental physical entities (electrons/fields) bear elementary phenomenal quiddities. 3) Constitutive Grounding: Complex neural architectures arrange micro-experiences such that they *constitute* unified macro-experiences—preserving Physical Causal Closure (micro-experiences ground physical powers) while avoiding Cartesian dualism.',
    nuanceAndEdgeCases:
      'Distinguish **Constitutive** Panpsychism from **Emergent** Panpsychism! In *Emergent* Panpsychism, micro-experiences exist in particles, yet macro-consciousness is a *brand-new emergent subject* generated causally above them—which loses the Causal Closure advantage and hits Kim’s Exclusion Argument! *Constitutive* Panpsychism insists macro-consciousness is *nothing over and above* combined micro-experiences—which immediately forces it straight into the deadly **Combination Problem**!',
    argueAndTeachPlaybook:
      'Clarify right away what Strawson and Goff *deny*: electrons do NOT read books, worry about taxes, or have beliefs! Micro-experience means unimaginably faint, unstructured phenomenal "something-it-is-likeness" without higher cognition.',
    researchFrontierGap:
      'Contemporary debates (Goff 2017; Roelofs 2019 *Combining Minds*; Mørch 2018) try new constitutive architectures—such as *phenomenal bonding* or *experiential structuralism*—to bridge micro-subjects to unified macro-subjects without surrendering to emergentism.',
    linkedConceptIds: ['russellian-monism', 'combination-problem', 'cosmopsychism-and-emergence'],
    linkedSuiteIds: ['mind-consciousness-qualia-self'],
    primarySource: 'Galen Strawson, "Realistic Monism: Why Physicalism Entails Panpsychism" (2006); Philip Goff (2017)',
    recallAnchor: 'No brute emergence from dead matter: macro-experience is *constituted* by micro-experiences—now solve the Combination Problem!',
  },
  {
    id: 'combination-problem',
    name: 'The Combination Problem',
    tier: 'Expert',
    subfield: 'functionalism-multiple-realizability',
    plainEnglishIntro:
      'Start Here: Suppose every neuron—or every quark—in your brain has its own tiny private flash of feeling. Put 100 people in a crowded subway car, each feeling a slight itch on their wrist. Do those 100 separate people fuse together into ONE giant subway-car mind feeling a mega-itch? Never! Each subject stays sealed inside its own perspective. How on earth do billions of tiny micro-experiences in your head combine to form *one unified you*?',
    definition:
      'Originally pressed by William James (1890) and formalized by David Chalmers (2016), Sam Coleman (2014), and Philip Goff (2009, 2017), the Combination Problem is the supreme challenge for constitutive panpsychism: explaining how micro-subjects, micro-qualities, and micro-structures combine constitutively to necessitate unified macro-conscious subjects and rich macro-phenomenology.',
    intuitiveAnalogy:
      'Brick walls add brick-masses cleanly (1 kg + 1 kg = 2 kg), yet 10 conscious minds sitting side-by-side do NOT add into an 11th super-mind!',
    mechanism:
      'Chalmers (2016) decomposes the problem into three distinct hurdles: (1) *Subject Combination (Subject-Summing)*: No group of micro-subjects seems logically/metaphysically to entail a distinct unified macro-subject (Goff’s "Anti-Combination Conceivability Argument"). (2) *Quality Combination (Palette Problem)*: How do a handful of fundamental physical micro-qualities (say, quark/electron flavors) blend into millions of human colors, smells, pains, and spatial depth? (3) *Structural Combination (Grain Problem)*: Why does the smooth, continuous visual field look completely different from billions of discrete firing quantum particles?',
    nuanceAndEdgeCases:
      'Notice the devastating symmetry with Chalmers’ own anti-physicalist Zombie Argument! Goff (2009) and Papineau (2020) point out that *Subject-Summing Conceivability* ("it’s conceivable that billions of micro-subjects exist arranged just like my brain without a macro-subject existing!") uses the *exact same conceivability engine* that sank physicalism! Replies include: (a) Goff’s *Phenomenal Bonding* (an unknown spatial/experiential relation gluing micro-subjects), (b) Coleman’s *Panqualityism* (drop micro-subjects!), (c) Luke Roelofs’ *Phenomenal Blending / Confusion*, or (d) flipping top-down to *Cosmopsychism*.',
    argueAndTeachPlaybook:
      'Teach Chalmers’ 3-part split (Subject + Quality + Structure) so students never treat "Combination Problem" as one mushy objection. Then show Papineau’s boomerang: "Why doesn’t a conceivability gap kill *panpsychism* just like zombies killed *physicalism*?"',
    researchFrontierGap:
      '2018–2026 philosophy of mind (Roelofs 2019; Goff 2019; Chalmers 2020; Miller 2018) explores *experiential entanglement*, *phenomenal fusion*, and *cosmopsychist decombination*, though physicalists argue the Combination Problem remains just as intractable as the Hard Problem.',
    linkedConceptIds: ['constitutive-panpsychism', 'russellian-monism', 'cosmopsychism-and-emergence'],
    linkedSuiteIds: ['mind-consciousness-qualia-self'],
    primarySource: 'William James, Principles of Psychology (1890); David Chalmers, "The Combination Problem for Panpsychism" (2016)',
    recallAnchor: 'Subject-Summing + Quality Palette + Structural Grain = panpsychism’s own Hard Problem mirror!',
  },
  {
    id: 'cosmopsychism-and-emergence',
    name: 'Cosmopsychism & Decombination vs. Emergentism',
    tier: 'Expert',
    subfield: 'functionalism-multiple-realizability',
    plainEnglishIntro:
      'Start Here: If building a big ocean out of tiny sealed droplets doesn’t work because droplets never merge their perspectives, try the reverse picture: start with *one single vast ocean* (the whole universe), and treat each individual human mind as a temporary whirlpool or localized wave inside that cosmic consciousness! That’s *Cosmopsychism*—and instead of explaining how parts fuse upward, it has to explain how one big cosmos splits downward into separate private minds.',
    definition:
      'Grounded in Jonathan Schaffer’s Priority Monism ("the cosmos as a whole is ontologically prior to its parts"), Cosmopsychism (Nagasawa & Wager 2016; Goff 2017; Mathews) holds that the fundamental bearer of intrinsic phenomenal/proto-phenomenal nature is the entire cosmos, from which individual organismic minds derive by *decombination* (subsumption/individuation).',
    intuitiveAnalogy:
      'Instead of gluing 1,000 tiny jigsaw pieces into a big portrait (micro-panpsychism), start with one uncut canvas and carve/frame localized regions inside it (cosmopsychism).',
    mechanism:
      '1) Priority Monism Base: Global quantum entanglement and spacetime holism motivate treating the cosmic whole as more fundamental than individual particles. 2) Cosmic Consciousness / Subsumption: The cosmic whole bears a single fundamental intrinsic phenomenal/cosmic-experiential nature. 3) Decombination (vs. Emergentism): Finite animal brains act as dissociative filters or localized structural facets carving out distinct phenomenal sub-perspectives without requiring bottom-up subject-summing—whereas *Non-Constitutive Emergentism* (Mørch, Broad) allows macro-subjects to emerge causally from micro-bases.',
    nuanceAndEdgeCases:
      'Wait—did Cosmopsychism really solve the Combination Problem, or just flip it upside down?! Critics (Albahari 2019; Miller 2018; Chalmers 2020) call out the **Decombination (Individuation) Problem**: (1) If the cosmos *feels* everything at once, why don’t I feel your headache or the interior of Jupiter right now? (2) Worse, if the cosmic mind is literally a *subject* containing sub-subjects, how can one unified subject simultaneously house contradictory experiences (pleasure in me, agony in you) without splitting into separate subjects—recreating Subject-Summing in reverse?! (Goff responds with *non-subject* "panagential" or *non-experiential* cosmic Russellian grounds in later work.)',
    argueAndTeachPlaybook:
      'Compare the three "Cousins of Russellian Monism" side-by-side: (1) Micro-panpsychism (bottom-up → Combination Problem), (2) Cosmopsychism (top-down → Decombination Problem), (3) Emergent Panpsychism (causal generation → Exclusion/Closure tension).',
    researchFrontierGap:
      '2020–2026 metaphysics of mind tests *Priority Cosmopsychism* against dissociative models (e.g., Bernardo Kastrup’s analytic idealism vs. Goff’s cosmopsychism) and *Integrated Information Theory (IIT)*-style exclusion axioms to explain why human minds form bounded perspectives.',
    linkedConceptIds: ['combination-problem', 'constitutive-panpsychism', 'russellian-monism'],
    linkedSuiteIds: ['mind-consciousness-qualia-self'],
    primarySource: 'Yujin Nagasawa & Khai Wager (2016); Philip Goff, Consciousness and Fundamental Reality (2017); Jonathan Schaffer (2010)',
    recallAnchor: 'Priority Monism + Panpsychism = Cosmic Whole prior to parts; trades *Combination* for *Decombination / Individuation*.',
  },
];
