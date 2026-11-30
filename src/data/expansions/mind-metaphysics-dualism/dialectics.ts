import type { ArgumentReconstruction, ConceptualChain } from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-dualism-modern-revivals',
    title: 'From Descartes’ Divisibility & Interaction to Neo-Cartesianism & Hylomorphism',
    subfield: 'dualism-interaction',
    arcSummary:
      'Traces how classic 17th-century dualist problems forced contemporary anti-physicalists to diverge into Neo-Cartesian non-descriptive subjecthood (Nida-Rümelin, Swinburne) versus embodied Aristotelian Hylomorphism (Jaworski).',
    synthesisTakeaway:
      'Modern anti-reductionism no longer relies on "ghosts in pineal glands"—splitting instead between *first-person subject irreducibility* and *structured biological form*.',
    linkedConceptIds: [
      'cartesian-real-distinction',
      'divisibility-argument',
      'neo-cartesian-subjecthood',
      'swinburne-modal-soul',
      'neo-aristotelian-hylomorphism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Classic Substance Dualism & Its Crises',
        thinkerOrText: 'Descartes (1641) → Elisabeth (1643) → Kim (2005)',
        claim: 'Descartes grounds Real Distinction on complete-essence conceivability and indivisibility, but non-spatiality triggers Elisabeth’s contact objection and Kim’s Pairing Problem.',
        transitionWhy: 'Rather than defending pineal-gland hydraulics, modern sympathizers relocate the dualist core.',
      },
      {
        stepNumber: 2,
        label: 'Informative Designators & Subject-Identity',
        thinkerOrText: 'Swinburne (1997/2013) & Nida-Rümelin (2007/2018)',
        claim: 'Focus shifts to first-person transparency ("I") and subject-identity across body-duplicates ("which duplicate am I?"), avoiding physical-essence ignorance objections.',
        transitionWhy: 'Yet disembodied souls still struggle with biological continuity and causal pairing.',
      },
      {
        stepNumber: 3,
        label: 'Embodied Hylomorphic Turn',
        thinkerOrText: 'William Jaworski, Structure and the Metaphysics of Mind (2016)',
        claim: 'Mind is irreducible biological/cognitive *organization* configuring physical matter—eliminating detachable ghost-substances while resisting micro-reduction.',
        transitionWhy: 'Forces the frontier question: does hylomorphic structure violate physical Closure or instantiate Weak/Subset emergence?',
      },
    ],
  },
  {
    id: 'chain-epiphenomenalism-trap',
    title: 'The Epiphenomenalist Retreat & Self-Stultification Loop',
    subfield: 'dualism-interaction',
    arcSummary:
      'Follows how respecting Causal Closure while preserving irreducible qualia drives dualists to Epiphenomenalism—and why epistemic self-stultification pushes many onward to Russellian Monism.',
    synthesisTakeaway:
      'Saving physics by making consciousness causally dead destroys our causal account of how we know or talk about consciousness.',
    linkedConceptIds: ['epiphenomenalism', 'causal-closure-physical', 'russellian-monism'],
    steps: [
      {
        stepNumber: 1,
        label: 'Yielding to Causal Closure',
        thinkerOrText: 'Huxley (1874) → Campbell (1970) → Jackson (1982)',
        claim: 'Accepting that physical brain mechanics suffice for all behavior, qualia are preserved as non-physical, causally inert by-products.',
        transitionWhy: 'Eliminates conservation and interaction objections in one stroke—at a steep epistemic cost.',
      },
      {
        stepNumber: 2,
        label: 'Self-Stultification & Zombie Speech',
        thinkerOrText: 'Self-Stultification Critics / Chalmers (1996)',
        claim: 'If qualia cause nothing in the brain, our beliefs and reports ("I see red!") are caused identically in zombie duplicates, severing causal knowledge of qualia.',
        transitionWhy: 'Forces epiphenomenalists either to adopt non-causal phenomenal acquaintance or to re-integrate qualia into physics.',
      },
      {
        stepNumber: 3,
        label: 'Intrinsic Integration (Russellian Monism)',
        thinkerOrText: 'Chalmers (2015); Goff (2017)',
        claim: 'Identify phenomenal/proto-phenomenal natures as the intrinsic *categorical grounds* of physical dispositions, restoring mental efficacy without breaking Closure.',
        transitionWhy: 'Solves epiphenomenalism—only to collide with the Combination Problem.',
      },
    ],
  },
  {
    id: 'chain-supervenience-to-grounding',
    title: 'From Identity & Supervenience to Grounding Physicalism',
    subfield: 'physicalism-supervenience',
    arcSummary:
      'Charts how physicalists tried defining "everything is physical" via Type Identity, Token Anomalism, Modal Supervenience, Via Negativa (Hempel’s Dilemma), and finally Asymmetric Grounding.',
    synthesisTakeaway:
      'Bare modal covariance ("no A-diff without B-diff") proved too shallow to define physicalism—forcing the shift to asymmetric *in-virtue-of* Grounding.',
    linkedConceptIds: [
      'mind-brain-identity-theory',
      'anomalous-monism',
      'supervenience-varieties',
      'hempels-dilemma',
      'grounding-vs-supervenience',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Type Identity & Topic-Neutrality',
        thinkerOrText: 'Place (1956), Feigl (1958), Smart (1959)',
        claim: 'Mental types equal brain types via Occam’s Razor and topic-neutral paraphrases.',
        transitionWhy: 'Putnam’s Multiple Realizability and Davidson’s Anomalism pushed physicalists toward non-reductive formulations.',
      },
      {
        stepNumber: 2,
        label: 'Supervenience Taxonomy',
        thinkerOrText: 'Kim (1984, 1993)',
        claim: 'Weak Supervenience allows cross-world zombies; Strong Supervenience fixes individuals across worlds; Global accommodates Twin Earth externalism.',
        transitionWhy: 'Yet even Strong Supervenience fails to explain *why* M tracks P (allows brute necessary emergentism) and collides with Hempel’s Dilemma.',
      },
      {
        stepNumber: 3,
        label: 'Via Negativa + Asymmetric Grounding',
        thinkerOrText: 'Fine (2012), Wilson (2006), Dasgupta (2014)',
        claim: 'Physicalism becomes: mental facts are asymmetrically *grounded* in fundamental non-experiential physical facts.',
        transitionWhy: 'Raises the frontier question: what grounds the grounding relation itself?',
      },
    ],
  },
  {
    id: 'chain-exclusion-and-nrp-rescues',
    title: 'Kim’s Exclusion Crisis & Non-Reductive Physicalist Escapes',
    subfield: 'physicalism-supervenience',
    arcSummary:
      'Maps the exact logical clash between Davidsonian/Fodorian Non-Reductive Physicalism and Kim’s Supervenience/Exclusion Argument, followed by the three flagship rescue strategies.',
    synthesisTakeaway:
      'NRP survives Kim only by denying that realized macro-states compete like independent firing-squad bullets—via Proportionality, Subset Powers, or Interventionism.',
    linkedConceptIds: [
      'anomalous-monism',
      'kims-causal-exclusion',
      'yablo-proportionality',
      'subset-realization',
      'explanatory-overdetermination',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Token Causation Without Property Relevance',
        thinkerOrText: 'Davidson (1970) → Kim (1993)',
        claim: 'Davidson saves token causation via physical descriptions, exposing mental *properties* to epiphenomenalism.',
        transitionWhy: 'Kim generalizes this into a universal assault on all non-reductive mental properties.',
      },
      {
        stepNumber: 2,
        label: 'The Supervenience/Exclusion Hammer',
        thinkerOrText: 'Kim (1998, 2005)',
        claim: 'Under Supervenience, Closure, and Anti-Overdetermination, P excludes distinct M from causal efficacy unless M = P.',
        transitionWhy: 'Triggers three sophisticated non-reductive counter-models—plus Block’s Causal Drainage boomerang.',
      },
      {
        stepNumber: 3,
        label: 'Proportionality, Subset Powers & Counterfactual Vacuity',
        thinkerOrText: 'Yablo (1992), Shoemaker/Wilson (2001/2011), Bennett (2003), Woodward (2015)',
        claim: 'M is a determinable/proper-subset/realization-insensitive difference-maker whose powers are *part of* P rather than extra competing causes.',
        transitionWhy: 'Shifts the live battle to whether "subset powers" and "macro-interventionism" constitute genuine ontic causation or mere explanatory perspective.',
      },
    ],
  },
  {
    id: 'chain-behaviorism-to-psychologism',
    title: 'Behaviorism → Machine Functionalism → Block’s Double Attack',
    subfield: 'functionalism-multiple-realizability',
    arcSummary:
      'Traces how Ned Block simultaneously defended inner computationalism against Behaviorism (Blockhead 1981) while attacking pure Functionalism for omitting qualia (China Brain 1978).',
    synthesisTakeaway:
      'Behaviorism fails because *how* outputs are computed matters (Psychologism); Functionalism fails if organizational topology *alone* cannot explain phenomenology.',
    linkedConceptIds: [
      'machine-functionalism',
      'psychofunctionalism-vs-analytic',
      'block-china-brain',
      'blockhead-psychologism-behaviorism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Rejecting Behaviorism via Super-Spartans & Blockhead',
        thinkerOrText: 'Putnam (1967) & Block (1981)',
        claim: 'Super-Spartans feel pain without pain-behavior; Aunt Bertha’s lookup tree exhibits intelligent behavior without intelligence.',
        transitionWhy: 'Establishes Psychologism: genuine internal functional/computational architecture is indispensable for cognition.',
      },
      {
        stepNumber: 2,
        label: 'From Analytic Folk Roles to Psychofunctionalism',
        thinkerOrText: 'Lewis (1972) vs. Block (1978)',
        claim: 'Psychofunctionalism replaces coarse folk platitudes with detailed empirical cognitive-science laws to rule out shallow simulations.',
        transitionWhy: 'Yet even exact neural-isomorphic organization leaves consciousness unexplained.',
      },
      {
        stepNumber: 3,
        label: 'China Brain & Modern AI Consciousness',
        thinkerOrText: 'Block (1978) → Butlin, Long, Bengio et al. (2023)',
        claim: 'Billion-person radio relays matching a brain’s functional graph challenge sufficiency for qualia—reappearing today in debates over LLM workspace architectures.',
        transitionWhy: 'Leaves functionalism split between *computational indicators* and *biological/phenomenal realism*.',
      },
    ],
  },
  {
    id: 'chain-russellian-panpsychism-cycle',
    title: 'The Russellian Monist Cycle: From Quiddities to Combination & Cosmopsychism',
    subfield: 'functionalism-multiple-realizability',
    arcSummary:
      'Tracks how dissatisfaction with structural physics and brute emergence led philosophers to Russellian Monism and Constitutive Panpsychism—only to hit the Combination Problem and fork into Panqualityism vs. Cosmopsychism.',
    synthesisTakeaway:
      'Every step in the Russellian cycle solves an earlier gap by shifting the burden onto how parts and wholes relate across consciousness.',
    linkedConceptIds: [
      'russellian-monism',
      'constitutive-panpsychism',
      'combination-problem',
      'cosmopsychism-and-emergence',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Physics’ Structural Silence → Quiddities',
        thinkerOrText: 'Russell (1927); Strawson (2006); Chalmers (2015)',
        claim: 'Physics models dispositional relations only; fundamental categorical quiddities are phenomenal or proto-phenomenal.',
        transitionWhy: 'Integrates consciousness seamlessly into causal physics—requiring macro-minds to be built from micro-minds.',
      },
      {
        stepNumber: 2,
        label: 'The Combination Crisis',
        thinkerOrText: 'James (1890); Coleman (2014); Chalmers (2016)',
        claim: 'Micro-subjects do not logically sum into a single macro-subject, nor do basic micro-qualities easily yield the rich sensory palette.',
        transitionWhy: 'Forces a fork between dropping micro-subjects (Panqualityism) and inverting the hierarchy.',
      },
      {
        stepNumber: 3,
        label: 'Top-Down Cosmopsychism',
        thinkerOrText: 'Goff (2017); Nagasawa & Wager (2016)',
        claim: 'Treat the cosmos as the fundamental conscious whole whose bounded aspects differentiate into animal minds—converting Combination into Decombination.',
        transitionWhy: 'Faces the equally thorny puzzle of how one cosmic whole hosts isolated, mutually ignorant human subjects.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-elisabeth-interaction',
    title: 'Princess Elisabeth’s Contact & Mechanistic Interaction Argument',
    subfield: 'dualism-interaction',
    proponent: 'Princess Elisabeth of Bohemia',
    sourceWork: 'Letter to Descartes, 6/16 May 1643 & 10/20 June 1643',
    premises: [
      'P1: Every alteration in the velocity or direction of a physical body’s motion requires mechanical impulsion via surface contact between extended surfaces (Cartesian mechanics).',
      'P2: The human mind (res cogitans) is completely unextended and lacks spatial surface or boundary.',
      'P3: Therefore, the human mind cannot make contact with or impart impulse to the physical animal spirits in the pineal gland.',
    ],
    bridgeRule: 'Heterogeneity Gap: Strictly non-spatial essence cannot interface with contact-mechanical causation.',
    conclusion: 'Cartesian substance dualism cannot coherently explain voluntary mind-to-body causal interaction.',
    steelmanVersion:
      'Even discarding 17th-century contact physics, Elisabeth’s deeper question—how an entity outside physical space-time and physical conservation laws alters physical trajectories without ad hoc occult qualities—remains undefeated in substance dualism.',
    classicObjection:
      'Descartes’ May 1643 reply: We already experience mind-body union directly in everyday action, analogous to how scholastic "heaviness" moves a stone downward across space without surface impact.',
    counterReply:
      'Elisabeth (June 1643): Appealing to an incoherent scholastic "real quality" of heaviness—which Descartes himself proved false in physics—merely names the mystery instead of solving it.',
    seminarDebateMove:
      'Point out that Elisabeth anticipated BOTH Leibniz’s conservation critique AND Kim’s Pairing Problem 350 years early!',
    teachingAnalogy:
      'Asking an unextended thought to shove a pineal gland is like trying to push a bowling ball using the square root of 2.',
  },
  {
    id: 'arg-kims-pairing',
    title: 'Kim’s Pairing Problem Against Non-Spatial Dualism',
    subfield: 'dualism-interaction',
    proponent: 'Jaegwon Kim',
    sourceWork: 'Physicalism, or Something Near Enough (2005), Ch. 3',
    premises: [
      'P1: Suppose two qualitatively identical physical bodies (A and B) stand near two qualitatively identical non-spatial souls (S_A and S_B), and S_A’s volition causes motion in Body A rather than Body B.',
      'P2: Causal pairing requires a metaphysical relation R linking cause to specific effect (in physical cases, spatial coordinates, orientation, and local field trajectories).',
      'P3: Non-spatial souls lack spatial location, distance, direction, or physical causal chains to distinguish Body A from Body B—or S_A from S_B.',
    ],
    bridgeRule: 'No Spatial/Causal Coordinate → No Grounded Cause-Effect Addressing.',
    conclusion: 'Non-spatial souls cannot sustain non-arbitrary causal pairing with specific physical bodies (or even with other souls).',
    steelmanVersion:
      'Even if causation is non-contact (action at a distance or quantum field coupling), asymmetric pairing between indiscernible twins still requires *some* spatial or structural metric—which pure non-spatial res cogitans lacks by definition.',
    classicObjection:
      'Alvin Plantinga / John Foster: Souls are paired to their bodies via primitive haecceitistic dispositions ("essentially geared to Body A") or phenomenological sensory access ("S_A feels pain *in* Body A’s hand").',
    counterReply:
      'Kim replies that "S_A feels pain from Body A" *presupposes* Body A already causally acts on S_A—producing a vicious circle unless an independent non-causal pairing relation exists!',
    seminarDebateMove:
      'Ask the dualist: "What prevents my thoughts from accidentally moving *your* arm right next to me if neither of our souls is located inside our heads?"',
    teachingAnalogy:
      'Two identical wireless remotes with no IP addresses, no spatial range limits, and no frequencies—how could Remote 1 ever turn on only TV 1?',
  },
  {
    id: 'arg-epiphenomenalism-self-stultification',
    title: 'Self-Stultification Argument Against Epiphenomenalism',
    subfield: 'dualism-interaction',
    proponent: 'Epistemic Critics of Epiphenomenalism (e.g., Watkins, De Brigard, Chalmers’ discussion)',
    sourceWork: 'Debates following Frank Jackson, "Epiphenomenal Qualia" (1982)',
    premises: [
      'P1: According to epiphenomenalism, phenomenal pain qualia Q exert zero causal influence on neural belief-formation or speech mechanisms.',
      'P2: Knowing or meaningfully referring to Q ("I am now feeling sharp pain!") requires Q to play some causal role in producing that belief or linguistic report.',
      'P3: Under epiphenomenalism, my neural state P would produce the exact same vocal cry and belief "I feel sharp pain!" even in a zombie world lacking Q entirely.',
    ],
    bridgeRule: 'Causal Theory of Knowledge + Inert Qualia → Epistemic Alienation from One’s Own Consciousness.',
    conclusion: 'If epiphenomenalism were true, we could never know or justifiably report our own phenomenal experiences—rendering epiphenomenalism self-defeating.',
    steelmanVersion:
      'Notice the punchline: even if epiphenomenalists *actually* have qualia, the causal machinery forming their *scientific paper defending epiphenomenalism* was triggered entirely by physical neurons without ever touching qualia!',
    classicObjection:
      'Jackson (1982) & William Robinson (2019): Knowledge of one’s own current qualia does *not* require causal transmission like knowing distant stars; direct *phenomenal acquaintance* (or a common physical cause P producing both Q and the belief about Q) suffices!',
    counterReply:
      'Critics press the *common-cause* reply: in an evil-scientist brain where P causes the belief-report without Q (possible if Q is nomologically contingent!), the subject still makes identical assertions—showing P alone explains the report without Q doing epistemic work.',
    seminarDebateMove:
      'Ask: "If Mary’s *qualia* caused zero difference in her brain when she left the black-and-white room, why did her mouth physically say \'Oh, *that’s* what red looks like!\'?"',
    teachingAnalogy:
      'Writing a review of a movie you never saw because a hypnotist wired your typing fingers directly to a blind projector motor.',
  },
  {
    id: 'arg-smart-occam-identity',
    title: 'Smart’s Topic-Neutral Occam’s Razor Argument for Identity Theory',
    subfield: 'physicalism-supervenience',
    proponent: 'J. J. C. Smart (with U. T. Place & H. Feigl)',
    sourceWork: '"Sensations and Brain Processes" (Philosophical Review, 1959)',
    premises: [
      'P1: Sensation reports admit *topic-neutral* translations ("There is something going on in me like what goes on when...") that entail neither dualism nor physicalism.',
      'P2: Empirical neuroscience reveals uniform correlations between sensation types and specific brain processes.',
      'P3: Treating sensations as distinct non-physical properties correlated with brain processes adds unexplained "nomological danglers" outside unified physical science.',
      'P4: By Occam’s Razor (theoretical parsimony without loss of explanatory power), identifying sensations directly with brain processes is preferable to dualist correlation.',
    ],
    bridgeRule: 'Topic-Neutral Compatibility + Empirical Correlation + Parsimony → Type Identity.',
    conclusion: 'Sensations are identical to brain processes.',
    steelmanVersion:
      'Smart does not assert identity a priori; he clears away bogus logical/linguistic objections via topic-neutrality so scientific simplicity can adjudicate between "1 event (Brain = Pain)" and "2 correlated events (Brain → Non-physical Pain)".',
    classicObjection:
      'Kripke (1980) & Chalmers (1996): Topic-neutral translations leave out the *felt qualitative essence* of pain; you cannot identify two rigid designators unless no genuine modal gap separates them, yet C-fibers without pain feel conceivable.',
    counterReply:
      'Contemporary Smartians (Polger & Shapiro 2016; Papineau 2002) deploy the *Phenomenal Concept Strategy*: our introspective concept of pain is non-descriptive/recognitional (creating an *illusion* of contingency), while ontologically pain = neural process.',
    seminarDebateMove:
      'Remind students: Identity Theory is NOT "brain causes mind"—saying "brain causes mind" is dualism!',
    teachingAnalogy:
      'Why assume a thunderstorm contains *two* synchronized things—lightning *plus* a ghostly sky-flash—when lightning *is* the electrical discharge?',
  },
  {
    id: 'arg-davidson-anomalous-monism',
    title: 'Davidson’s Deduction of Token Monism from Anomalism',
    subfield: 'physicalism-supervenience',
    proponent: 'Donald Davidson',
    sourceWork: '"Mental Events" (1970)',
    premises: [
      'P1 (Interaction): At least some mental events interact causally with physical events.',
      'P2 (Nomological Causality): Events related as cause and effect must instantiate a strict, exceptionless deterministic law under *some* descriptions.',
      'P3 (Anomalism of the Mental): There are no strict laws using mental predicates (because mental attribution is governed holistically by constitutive norms of rationality, not closed physics).',
    ],
    bridgeRule: 'Causal Interaction (Extensional) + Strict Laws Only Under Physical Descriptions → Token Identity.',
    conclusion: 'Every causally interacting mental event-token must have a physical description—meaning every such mental event-token is identical to a physical event-token (Token Physicalism without Type Reduction).',
    steelmanVersion:
      'Davidson brilliantly splits *events* (particular ontology) from *predicates* (normative/explanatory taxonomy), letting him embrace full mental causation and full physical lawfulness while fiercely defending the autonomy of psychology.',
    classicObjection:
      'Jaegwon Kim (1993): Under Anomalous Monism, event m causes physical event p strictly *in virtue of* m’s physical property—rendering m’s *mental* property causally idle (property epiphenomenalism).',
    counterReply:
      'Davidsonians reply that "in virtue of" illegitimately smuggles causal powers into properties/descriptions rather than concrete events—though most contemporary physicalists view Kim’s critique as decisive unless counterfactual/proportionality links are added.',
    seminarDebateMove:
      'Ask: "If every strict law lives strictly on the physical side, does the *mentalness* of my belief do any work when I grab an umbrella?"',
    teachingAnalogy:
      'A heavy painted brick breaks a window strictly because of its mass and velocity (physical law), regardless of what poem is painted on its surface (mental description).',
  },
  {
    id: 'arg-yablo-proportionality',
    title: 'Yablo’s Determinable/Determinate & Proportionality Defense',
    subfield: 'physicalism-supervenience',
    proponent: 'Stephen Yablo',
    sourceWork: '"Mental Causation" (Philosophical Review, 1992)',
    premises: [
      'P1: Mental properties stand to their physical realizers as *determinables* (red) stand to *determinates* (crimson), so they are not independent rivals capable of firing-squad overdetermination.',
      'P2: A genuine cause must satisfy *Proportionality*: it must be contingently sufficient ("enough") and contain no causally superfluous specificity ("required").',
      'P3: When behavior depends on a coarse mental state M regardless of which micro-realizer P1, P2, P3 implements M, hyper-specific micro-state P1 violates "required" (the effect still would have happened under P2).',
    ],
    bridgeRule: 'Determinable Inclusion (No Rivalry) + Difference-Making Proportionality (M Fits Better Than P1).',
    conclusion: 'Mental properties are not excluded by physical realizers; in fact, mental properties frequently outcompete hyper-specific neural states as the proportional causes of behavior.',
    steelmanVersion:
      'Yablo doesn’t merely ask for a tie between M and P—he turns Exclusion upside down, showing that micro-realizer P1 actually gets *disqualified* for over-specificity whenever an agent’s action is invariant across alternative neural realizers!',
    classicObjection:
      'Jaegwon Kim (1998): "Crimson" and "red" share one homogeneous color family; "pain" and "C-fiber firing" do not. Moreover, proportionality tracks *pragmatic causal explanation*, whereas underlying microphysical pushing ("productive causation") remains wholly at the lowest physical level.',
    counterReply:
      'Yablo & interventionists (Woodward 2015) counter that seeking occult micro-"oomph" beyond counterfactual difference-making fetishizes billiard-ball intuitions that vanish in modern physics anyway.',
    seminarDebateMove:
      'Use Sophie the pigeon: "When Sophie pecks at ANY red dot, did *crimson* make her peck—or *red*?"',
    teachingAnalogy:
      'If a thermostat clicks at any temp ≥ 75°F, saying "76.432°F caused the AC to turn on" is overly picky—76.432°F contains irrelevant decimal detail!',
  },
  {
    id: 'arg-shoemaker-subset',
    title: 'Shoemaker & Wilson’s Subset Realization Argument',
    subfield: 'physicalism-supervenience',
    proponent: 'Sydney Shoemaker & Jessica Wilson',
    sourceWork: 'Shoemaker, Physical Realization (2007); Wilson, Metaphysical Emergence (2021)',
    premises: [
      'P1: Physical realizer P realizes mental property M iff every causal power of M is identical to a causal power belonging to P, and P possesses extra micro-powers M lacks (Powers(M) ⊂ Powers(P)).',
      'P2: Because M confers zero causal powers outside P’s power set, M introduces no non-physical forces (preserving Causal Closure of the Physical).',
      'P3: Because M’s powers are literally a *proper part* of P’s token powers rather than distinct duplicate powers, M and P do not overdetermine effects.',
      'P4: Because P has extra powers outside M, M ≠ P—preserving Non-Reductive Physicalism and Multiple Realizability across distinct realizers P1, P2 sharing subset M.',
    ],
    bridgeRule: 'Proper Subset Inclusion of Token Causal Powers → Non-Competing Non-Reductive Efficacy.',
    conclusion: 'Non-Reductive Physicalism reconciles Distinctness, Multiple Realizability, Physical Closure, and Mental Causation without overdetermination.',
    steelmanVersion:
      'Subset realization converts vague "nothing over and above" rhetoric into an exact set-theoretic criterion separating physicalist Weak Emergence (proper subset) from anti-physicalist Strong Emergence (non-subset new powers).',
    classicObjection:
      'Jaegwon Kim / Alyssa Ney (2010): If only *physical* token powers exist concretely, then M’s "subset" is merely an *incomplete conceptual selection* of P’s powers—unless M adds distinctive causal relevance, in which case subset inclusion fails.',
    counterReply:
      'Jessica Wilson (2011, 2021) responds that determinable/functional properties genuinely possess *constitutively shared token powers* at the macro-grain (just as "weighing ≥5 lbs" genuinely breaks a 5-lb glass shelf even when a 10-lb brick sits on it!).',
    seminarDebateMove:
      'Draw overlapping circles Powers(P1) and Powers(P2) intersecting at Powers(M): "Show me where any extra non-physical arrow enters!"',
    teachingAnalogy:
      'A master key opens 10 doors; a subset passkey opens 3 of them. Walking through Door #2 using the master key doesn’t double-open the lock alongside the 3-door privilege!',
  },
  {
    id: 'arg-polger-shapiro-mr',
    title: 'Polger & Shapiro’s Empirical Squeeze Against Cheap Multiple Realizability',
    subfield: 'functionalism-multiple-realizability',
    proponent: 'Thomas W. Polger & Lawrence A. Shapiro',
    sourceWork: 'The Multiple Realization Book (Oxford UP, 2016)',
    premises: [
      'P1: Genuine Multiple Realization requires the Official Recipe: systems A and B must perform the *same* higher-level kind/function M, via *different* lower-level mechanisms whose differences are *relevantly responsible* for M and exceed *intraspecific variation*.',
      'P2: Classic philosophical and biological examples of MR (corkscrews, camera vs. compound eyes, neuroplastic cortical rewiring) fail when higher-level function and lower-level mechanism are measured at matched grain sizes.',
      'P3: Under matched grain sizes, alleged MR cases repeatedly collapse into either *Different Functions* (horn 1) or *Same Underlying Mechanism* (horn 2).',
    ],
    bridgeRule: 'Grain-Size Matching + Official Recipe Audit → Empirical Scarcity of MR.',
    conclusion: 'Multiple Realizability is far rarer in nature and cognitive science than functionalists claimed, keeping Mind-Brain Type Identity empirically viable.',
    steelmanVersion:
      'Polger & Shapiro do not argue MR is *metaphysically impossible*; they show the standard "armchair MR knocked out Type Identity in 1967" narrative rested on systematically mismatched levels of description.',
    classicObjection:
      'Rosa Cao (2022) & Kenneth Aizawa (2018): Requiring exact micro-functional equivalence sets the "same kind" bar impossibly high—meaning even two slightly differently shaped human hearts wouldn’t share a function, destroying all special-science generalizations!',
    counterReply:
      'Polger & Shapiro reply that *intraspecific tolerance* (Clause iv) already accommodates minor variation within a kind, whereas genuine MR requires genuinely distinct engineering/biological principles achieving the *same* scientific target.',
    seminarDebateMove:
      'Challenge any MR claim with: "Spell out the *exact* cognitive function and the *exact* physical difference—did you secretly change the grain size mid-sentence?"',
    teachingAnalogy:
      'Calling a bicycle and a jet plane "multiple realizations of travel" is like calling a teaspoon and a bulldozer "multiple realizations of moving dirt".',
  },
  {
    id: 'arg-blockhead-behaviorism',
    title: 'Ned Block’s "Blockhead" Anti-Behaviorism Argument',
    subfield: 'functionalism-multiple-realizability',
    proponent: 'Ned Block',
    sourceWork: '"Psychologism and Behaviorism" (Philosophical Review, 1981)',
    premises: [
      'P1: Behaviorism (and naive Turing-Test operationalism) holds that intelligence consists solely in the disposition to produce appropriate outward conversational outputs for given inputs.',
      'P2: For any bounded conversation duration (e.g., 1 hour), a giant finite lookup tree ("Blockhead") can store pre-written sensible replies for every coherent prompt path and output them purely by string matching.',
      'P3: Blockhead has the exact input-output behavioral dispositions to pass the Turing Test, yet possesses zero understanding, reasoning, or intelligence.',
    ],
    bridgeRule: 'Behavioral Equivalence Without Internal Processing → Behaviorism False, Psychologism True.',
    conclusion: 'Intelligence and mentality depend essentially on *how* internal cognitive states are generated and processed (psychologism), refuting behaviorism.',
    steelmanVersion:
      'Even though building Blockhead exceeds the number of atoms in the observable universe, *physical* feasibility is irrelevant when testing a *conceptual/metaphysical definition* of intelligence as outward behavioral capacity.',
    classicObjection:
      'Daniel Dennett / Instrumentalists: An infinite-scale lookup table is physically impossible in our universe, and for real finite systems inside evolutionary/computational limits, behavioral mastery tracks genuine cognitive competence.',
    counterReply:
      'Block responds that even *approximate* lookup shortcuts (like shallow canned scripts or huge memorized statistical n-gram caches) empirically reveal why internal algorithmic structure—not external Turing-Test polish—determines real cognition.',
    seminarDebateMove:
      'Ask: "If an AI scores 99% on a benchmark purely by memorizing every question-answer pair from its training crawl, is it *reasoning*—or being a scaled-up Blockhead?"',
    teachingAnalogy:
      'Memorizing an answer key without knowing algebra passes a multiple-choice test without any mathematical thinking.',
  },
];
