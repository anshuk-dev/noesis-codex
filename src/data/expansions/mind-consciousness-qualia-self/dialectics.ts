import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-mary-dialectic',
    title: 'The Knowledge Argument Dialectic: From Epiphenomenalism to Physicalist Recantation',
    subfield: 'hard-problem-qualia',
    arcSummary:
      'Follows Jackson\'s Mary thought experiment through four major physicalist countermoves and Jackson\'s own eventual turn toward representationalism.',
    synthesisTakeaway:
      'Every response to Mary must locate *where* her post-release change sits: new non-physical fact, new practical skill, new acquaintance, or new representational/conceptual mode.',
    linkedConceptIds: [
      'marys-room-knowledge-argument',
      'phenomenal-concept-strategy',
      'illusionism-quasi-phenomenal',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Anti-Physicalist Inference',
        thinkerOrText: 'Frank Jackson (1982, 1986)',
        claim: 'Mary knows every physical fact in her monochrome room, yet learns what seeing red is like upon release—entailing non-physical epiphenomenal qualia.',
        transitionWhy: 'Forces physicalists to explain Mary\'s genuine post-release surprise without admitting non-physical facts.',
      },
      {
        stepNumber: 2,
        label: 'Ability & Acquaintance Replies',
        thinkerOrText: 'David Lewis (1988); Earl Conee (1994)',
        claim: 'Lewis reduces Mary\'s gain to practical abilities (know-how); Conee argues it is non-propositional direct acquaintance with a brain state.',
        transitionWhy: 'Critics reply Mary also gains factual comparative knowledge ("So *this* is what others saw!").',
      },
      {
        stepNumber: 3,
        label: 'Phenomenal Concept Strategy',
        thinkerOrText: 'Brian Loar (1990); David Papineau (2002)',
        claim: 'Mary learns an *old* physical fact under a *new*, conceptually isolated quotational phenomenal concept.',
        transitionWhy: 'Raises the causal-epistemic puzzle: how do non-physical qualia (if Jackson were right) ever explain Mary saying "Whoa!"?',
      },
      {
        stepNumber: 4,
        label: 'Jackson\'s Recantation',
        thinkerOrText: 'Frank Jackson (1998, 2003)',
        claim: 'Convinced that epiphenomenalism undermines knowledge-talk and persuaded by representationalism, Jackson concludes sensory experience is representational—so Mary acquires no non-physical facts.',
        transitionWhy: 'Realigns the debate around representationalism vs. illusionism.',
      },
    ],
  },
  {
    id: 'chain-block-to-cogitate',
    title: 'From P- vs. A-Consciousness to Cogitate Adversarial Testing',
    subfield: 'theories-of-consciousness',
    arcSummary:
      'Traces how Block\'s conceptual split between experience and access evolved into competing cortical architectures (GNWT vs. IIT) tested in pre-registered adversarial collaborations.',
    synthesisTakeaway:
      'Conceptual splits (P vs. A) directly dictate neuroscientific experimental design (report vs. no-report paradigms and prefrontal vs. posterior predictions).',
    linkedConceptIds: [
      'p-vs-a-consciousness',
      'phenomenal-overflow-sperling',
      'global-neuronal-workspace',
      'iit-axioms-postulates',
      'cogitate-adversarial-collaboration',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Bifurcating Consciousness',
        thinkerOrText: 'Ned Block (1995, 2007)',
        claim: 'Phenomenal consciousness (feel) is conceptually distinct from Access consciousness (report/poise) and overflows working-memory limits in Sperling arrays.',
        transitionWhy: 'Divides empirical theorists into Access-centered frontal theories and Phenomenology-centered posterior theories.',
      },
      {
        stepNumber: 2,
        label: 'Task-Report Confound Discovery',
        thinkerOrText: 'Pitts et al. (2014); Tsuchiya et al. (2015)',
        claim: 'Removing explicit button-press reporting eliminates the classic P3b signature, proving earlier studies confounded conscious sight with reporting decisions.',
        transitionWhy: 'Requires pre-registered, no-report passive paradigms to arbitrate fairly.',
      },
      {
        stepNumber: 3,
        label: 'Adversarial Pre-Registration',
        thinkerOrText: 'Cogitate Consortium (Melloni et al., 2023/2025)',
        claim: 'GNWT and IIT lock in opposite fMRI/MEG/iEEG predictions on decoding locus, stimulus duration/offset ignition, and inter-areal connectivity.',
        transitionWhy: 'Delivers sharp disconfirmations to both camps (missing PFC offset ignition for GNWT; missing sustained posterior synchrony for IIT).',
      },
    ],
  },
  {
    id: 'chain-meta-theories-evolution',
    title: 'Evolution of Higher-Order & Schematic Models: HOT → HOP → PRM → AST',
    subfield: 'theories-of-consciousness',
    arcSummary:
      'Maps how higher-order theories evolved from conceptual armchair meta-thoughts into Bayesian reality-monitoring and evolutionary attention schemas.',
    synthesisTakeaway:
      'While HOT, HOP, PRM, and AST all reject first-order sufficiency, they divide sharply on whether the second-level representation targets a sensory state (HOT/PRM) or attention itself (AST).',
    linkedConceptIds: [
      'higher-order-thought-hop',
      'perceptual-reality-monitoring',
      'attention-schema-theory',
      'first-order-representationalism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Classical Higher-Order Thought',
        thinkerOrText: 'David Rosenthal (1986, 2005)',
        claim: 'A state is conscious iff targeted by an unconscious, non-inferential assertoric thought "I am in state M."',
        transitionWhy: 'Pressured by animal-cognition objections and the Empty HOT dilemma.',
      },
      {
        stepNumber: 2,
        label: 'Quasi-Perceptual Inner Sense',
        thinkerOrText: 'David Armstrong (1968); William Lycan (1996)',
        claim: 'Replaces conceptual higher-order thoughts with an internal perception-like scanner (HOP) tracking first-order states.',
        transitionWhy: 'Critics ask for concrete computational mechanisms beyond metaphor.',
      },
      {
        stepNumber: 3,
        label: 'Perceptual Reality Monitoring',
        thinkerOrText: 'Hakwan Lau (2019, 2022)',
        claim: 'Models higher-order awareness as prefrontal Bayesian signal-detection indexing whether sensory signals reflect external reality rather than internal noise.',
        transitionWhy: 'Explains blindsight and TMS visibility-accuracy dissociations quantitatively.',
      },
      {
        stepNumber: 4,
        label: 'Attention Schema Theory',
        thinkerOrText: 'Michael Graziano (2013, 2019)',
        claim: 'Pivots from monitoring *sensory states* to building a simplified predictive control schema of *attention itself*, explaining both attention control and illusionist qualia reports.',
        transitionWhy: 'Bridges higher-order cognitive science cleanly to Frankish\'s Illusionism.',
      },
    ],
  },
  {
    id: 'chain-iit-and-critiques',
    title: 'IIT 4.0 Axiomatics vs. Unfolding & Demarcation Critiques',
    subfield: 'theories-of-consciousness',
    arcSummary:
      'Traces Tononi\'s inside-out phenomenology-to-physics program from clinical PCI success to formal unfolding and pseudoscience demarcation challenges.',
    synthesisTakeaway:
      'IIT exhibits a striking split: clinically productive cortical metrics (PCI) alongside highly controversial substrate commitments (zero-Φ unfolded twins, panpsychist logic grids).',
    linkedConceptIds: [
      'iit-axioms-postulates',
      'unfolding-argument',
      'iit-pseudoscience-debate',
      'cogitate-adversarial-collaboration',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Phenomenological Axioms to Postulates',
        thinkerOrText: 'Giulio Tononi (2004); Albantakis et al. (2023)',
        claim: 'Five axioms (Intrinsicality, Composition, Information, Integration, Exclusion) map onto irreducible cause-effect Φ-structures.',
        transitionWhy: 'Produces the clinical TMS-EEG Perturbational Complexity Index (PCI).',
      },
      {
        stepNumber: 2,
        label: 'Unfolding Argument Dilemma',
        thinkerOrText: 'Doerig, Schurger & Herzog (2019)',
        claim: 'Any recurrent brain circuit can be unfolded into a behaviorally identical feedforward circuit with Φ = 0—forcing IIT into empirical falsification or untestability.',
        transitionWhy: 'Sparks formal falsification theorems (Kleiner & Hoel) and sharp methodological pushback.',
      },
      {
        stepNumber: 3,
        label: '2023 Open Letter & Demarcation Split',
        thinkerOrText: 'Fleming, Lau et al. (2023) vs. Tononi, Seth, Block',
        claim: 'Critics label IIT\'s untestable substrate claims "pseudoscience"; defenders distinguish testable cortical predictions from speculative metaphysical extensions.',
        transitionWhy: 'Motivates stricter operational criteria for any consciousness theory.',
      },
    ],
  },
  {
    id: 'chain-agency-compatibilism-to-skepticism',
    title: 'From Frankfurt\'s Mesh to Manipulation Arguments & Hard Incompatibilism',
    subfield: 'self-personal-identity-agency',
    arcSummary:
      'Follows modern compatibilism\'s shift from alternative possibilities to actual-sequence ownership—and how manipulation arguments turn those very compatibilist criteria against desert.',
    synthesisTakeaway:
      'Each upgrade to compatibilism (Mesh → Reasons-Responsiveness → Historic Ownership) is met by a sharper Manipulation Case satisfying every condition by design.',
    linkedConceptIds: [
      'frankfurt-hierarchical-mesh',
      'frankfurt-cases-pap',
      'strawson-basic-argument',
      'pereboom-manipulation-hard-incompatibilism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Hierarchical Mesh & Rejection of PAP',
        thinkerOrText: 'Harry Frankfurt (1969, 1971)',
        claim: 'Moral responsibility requires actual-sequence identification (second-order volition matching effective will), not alternative possibilities.',
        transitionWhy: 'Watson asks why second-order desires carry authority; Fischer & Ravizza add reasons-responsiveness.',
      },
      {
        stepNumber: 2,
        label: 'Guidance Control & Ownership',
        thinkerOrText: 'Fischer & Ravizza (1998)',
        claim: 'Semi-compatibilism anchors responsibility in moderately reasons-responsive mechanisms the agent has historically taken ownership of.',
        transitionWhy: 'Invites manipulation arguments simulating full reasons-responsiveness from outside.',
      },
      {
        stepNumber: 3,
        label: 'Causa Sui Regress & Four-Case Squeeze',
        thinkerOrText: 'Galen Strawson (1994); Derk Pereboom (2001, 2014)',
        claim: 'Strawson proves *causa sui* self-origination is impossible; Pereboom shows a neuro-manipulated Plum meets all compatibilist tests yet lacks basic desert—sliding seamlessly to determinism (Case 4).',
        transitionWhy: 'Points toward forward-looking quarantine and non-retributive moral protest.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-2d-zombie',
    title: 'Chalmers\' Two-Dimensional Zombie Conceivability Argument',
    subfield: 'hard-problem-qualia',
    proponent: 'David Chalmers',
    sourceWork: 'The Conscious Mind (1996); "The Two-Dimensional Argument Against Materialism" (2010)',
    premises: [
      'P1 (Ideal Conceivability): Let P be the complete microphysical truth about our universe and Q be a phenomenal truth. P ∧ ¬Q (a zombie world physically identical to ours with zero consciousness) is ideally positively conceivable.',
      'P2 (1-Conceivability to 1-Possibility): If a statement S is ideally positively 1-conceivable, then S is 1-possible (there exists a centered world considered as actual verifying S).',
      'P3 (Coinciding Intensions of Phenomenal Concepts): For physical terms (or structural Ramsified physics) and phenomenal terms ("pain"), primary and secondary intensions coincide—or else P ∧ ¬Q entails either 2-possibility of zombies or Type-F Russellian monism.',
    ],
    bridgeRule: 'Conceivability–Possibility Link via Two-Dimensional Semantics (blocking Kripkean a posteriori escapes).',
    conclusion: 'Either materialism (physicalism) is false (zombies are metaphysically possible), or physics omits intrinsic protophenomenal grounds (Russellian monism).',
    steelmanVersion:
      'In chemistry, "Water is not H2O" is conceivable only because we substitute a watery lookalike (XYZ) for actual H2O; for pain, you cannot substitute a "pain lookalike" that *feels* like pain without *being* pain—so zombie conceivability cuts straight to metaphysical reality.',
    classicObjection:
      'Type-B Physicalism / Phenomenal Concept Strategy (Loar, Balog): Even without differing primary/secondary intensions, phenomenal concepts are uniquely isolated quotational concepts; their conceptual independence from physics produces an *illusion* of 1-possibility without genuine metaphysical possibility.',
    counterReply:
      'Chalmers\' Master Argument: Any physical account of why we possess isolated phenomenal concepts must itself hold in a physical zombie duplicate—which undermines the claim that real phenomenal experience is what explains our anti-physicalist concepts.',
    seminarDebateMove:
      'Point out the *disjunctive* conclusion of Chalmers (2010): the 2D argument actually refutes *pure structural physicalism* while leaving Type-F Russellian monism standing!',
    teachingAnalogy:
      'You can imagine Fool\'s Gold looking like gold without being gold (appearance ≠ essence); you cannot imagine "Fool\'s Pain" hurting identically to pain without being pain (appearance = essence).',
  },
  {
    id: 'arg-illusionism-frankish',
    title: 'Frankish\'s Illusionist Dilemma Against Phenomenal Realism',
    subfield: 'hard-problem-qualia',
    proponent: 'Keith Frankish',
    sourceWork: '"Illusionism as a Theory of Consciousness", Journal of Consciousness Studies 23 (2016)',
    premises: [
      'P1 (Conservative Realism Failure): Explaining non-functional intrinsic qualia (classic realism) collapses into either dualist epiphenomenalism or brute unexplained Type-B identity.',
      'P2 (Explanatory Sufficiency of Quasi-Phenomenal States): Real physical sensory states and their dispositional reactions (*quasi-phenomenal properties*) together with coarse introspective self-monitoring fully explain every verbal report, avoidance behavior, and Hard-Problem intuition.',
      'P3 (Parsimony / Debunking): Postulating real intrinsic qualia *in addition* to the introspective mechanisms explaining our qualia-beliefs is explanatorily redundant.',
    ],
    bridgeRule: 'Occam\'s Razor + Explanatory Debunking (parallel to Dennett\'s heterophenomenology and Chalmers\' Meta-Problem).',
    conclusion: 'Classic phenomenal consciousness (intrinsic qualia) does not exist; consciousness is an introspective illusion generated over quasi-phenomenal physical processes.',
    steelmanVersion:
      'Notice that *if* physical mechanisms fully explain why you sincerely swear you have non-physical qualia (the Meta-Problem), then any real non-physical qualia would either be causally idle spectators or unnecessary duplicates.',
    classicObjection:
      'Kammerer\'s Illusion Problem / Searle\'s "Where consciousness is concerned, appearance IS reality": An illusion requires a conscious subject to *seem* a certain way to; denying phenomenal consciousness destroys the very medium in which illusions occur.',
    counterReply:
      'Frankish replies that "seeming" in illusionism is *cognitive/informational seeming* (being strongly disposed to judge/react as if intrinsic qualia are present, built by an attention schema), not an additional mini-phenomenal theater.',
    seminarDebateMove:
      'Force realists to explain: "If a purely functional cognitive mechanism causes all our qualia-reports, what empirical observation could ever separate our world from an illusionist world?"',
    teachingAnalogy:
      'A sleek desktop GUI folder icon feels flat, colored, and unified—explaining the monitor pixels and OS metadata explains away the tiny physical manila folder inside the laptop.',
  },
  {
    id: 'arg-overflow-block',
    title: 'Block\'s Phenomenal Overflow Argument (Sperling & Landman)',
    subfield: 'theories-of-consciousness',
    proponent: 'Ned Block',
    sourceWork: '"Perceptual Consciousness Overflows Cognitive Access", BBS 30 (2007)',
    premises: [
      'P1 (Working-Memory Bottleneck): Cognitive access (A-consciousness / report capacity) is tightly bounded at ~4 discrete items (whole-report Sperling ceiling and change-blindness limits).',
      'P2 (Uniform Post-Cue Recoverability): In Sperling arrays (12 letters flashed for 50 ms) and Landman change-detection tasks, a cue delivered *after* stimulus offset enables ~3–4 items to be reported from *whichever* row is randomly cued.',
      'P3 (Subjective Richness + Specific Neural Signatures): Subjects report experiencing all 12 items vividly, and sustained sensory representations in visual cortex carry specific item information until overwritten.',
    ],
    bridgeRule: 'Best Explanation Inference: Specific, pre-cue conscious phenomenology across all 12 items best explains both the uniform post-cue recoverability and the vivid richness impression.',
    conclusion: 'Phenomenal consciousness overflows cognitive access (P > A), falsifying theories like GNWT that equate consciousness with global workspace access.',
    steelmanVersion:
      'If only 4 letters were conscious before the tone, how could picking *any* of the 3 rows *after* the screen goes blank consistently rescue 3–4 letters from that exact row?',
    classicObjection:
      'Ian Phillips (2011) & Sid Kouider (2010): Before the cue, subjects have either *unconscious* high-capacity iconic traces or merely *generic/determinable* phenomenology ("a grid of dark letter-shapes")—and post-cue attention determinately specifies only the cued row.',
    counterReply:
      'Block counters that generic "letter-shape" phenomenology cannot explain why subjects discriminate genuine letters from pseudo-letters in non-cued arrays or why neural representational similarity in V4/IT already encodes specific identities prior to prefrontal broadcast.',
    seminarDebateMove:
      'Highlight Cohen & Dennett\'s (2011) deeper epistemic challenge: *in principle*, can any empirical method ever verify unaccessed phenomenology without smuggle-testing it via delayed access?',
    teachingAnalogy:
      'A high-speed dashcam captures every license plate in a 12-car pileup; your tiny Bluetooth upload only saves whichever 4 plates you tap before the rolling buffer overwrites.',
  },
  {
    id: 'arg-cogitate-comparison',
    title: 'The Cogitate Adversarial Elimination Logic (GNWT vs. IIT)',
    subfield: 'theories-of-consciousness',
    proponent: 'Cogitate Consortium (Melloni, Mudrik, Pitts et al.)',
    sourceWork: '"Adversarial Testing of Global Neuronal Workspace and Integrated Information Theories" (2023/2025)',
    premises: [
      'P1 (Divergent Pre-Registered Signatures): Under passive no-report viewing of objects for varying durations (500/1000/1500 ms), IIT predicts sustained content decoding and sustained synchrony in posterior hot zone; GNWT predicts transient phasic prefrontal ignition at both stimulus *onset* and *offset* plus fronto-posterior connectivity.',
      'P2 (Observed Temporal Dissociation): Across fMRI, MEG, and intracranial EEG, posterior cortex maintained sustained orientation/category decoding tracking stimulus duration, while prefrontal cortex showed onset category decoding *without* the predicted stimulus-offset ignition.',
      'P3 (Observed Connectivity Failure): Sustained posterior-to-posterior synchronization predicted by IIT was weak or absent.',
    ],
    bridgeRule: 'Pre-registered Bayesian / falsificationist adversarial testing prevents post-hoc narrative rescue.',
    conclusion: 'Neither theory survived intact: missing prefrontal offset ignition challenges canonical GNWT, while missing sustained posterior synchrony (and positive PFC onset decoding) challenges strict IIT.',
    steelmanVersion:
      'Cogitate demonstrates that rigorous, adversarial consciousness science *is* possible—both flagship theories made risky, falsifiable predictions and both were forced to revise core assumptions.',
    classicObjection:
      'Post-hoc rescues by both camps: GNWT defenders note stimulus offset may be weakly salient during passive blocks; IIT defenders argue anatomical EEG/MEG spatial sampling misses fine-grained posterior grid micro-synchrony.',
    counterReply:
      'Because both teams publicly signed the prediction matrix *before* unblinding the data, post-hoc rescues visibly incur explanatory penalties rather than rewriting history.',
    seminarDebateMove:
      'Emphasize that Cogitate was NOT a tie where nothing happened—it pinpointed *exactly* which cortical mechanisms held up (sustained posterior decoding) and which failed (PFC offset ignition & sustained posterior synchrony).',
    teachingAnalogy:
      'Two weather models bet on whether a hurricane hits Miami (GNWT) or Tampa (IIT) at noon and midnight—forcing both forecasters to admit where their equations misfired.',
  },
  {
    id: 'arg-williams-body-mind',
    title: 'Williams\' Framing Argument for Bodily Continuity',
    subfield: 'self-personal-identity-agency',
    proponent: 'Bernard Williams',
    sourceWork: '"The Self and the Future", Philosophical Review 79 (1970)',
    premises: [
      'P1 (Story A — Psychological Swap): Two persons A and B undergo brain-info exchange; A-body gets B\'s psychology and is tortured, while B-body gets A\'s psychology and receives 100,000 dollars. Beforehand, A naturally chooses A-body to be tortured.',
      'P2 (Story B — Sequential Amnesia & Brainwashing): You (A) are told you will suffer total amnesia, receive false memories modeled on B, and then be tortured—without mentioning B at all. You rationally dread the torture as happening to *you*.',
      'P3 (Physical Identity of Stories): Story A and Story B describe the *exact same* physical and neuro-informational sequence on A\'s body.',
    ],
    bridgeRule: 'If two descriptions of one identical physical event generate conflicting identity verdicts, at least one intuition—often the neat Lockean swap—rests on misleading framing.',
    conclusion: 'Psychological continuity alone cannot cleanly defeat bodily continuity; first-person survival dread remains deeply tethered to our living body/brain continuity.',
    steelmanVersion:
      'Amnesia plus false memories before torture does not sound like a "free vacation into B\'s body"—it sounds like *double* harm (first wiping your mind, then torturing your body)!',
    classicObjection:
      'Derek Parfit (1984): Story B tricks you by hiding B\'s parallel survival ("you" think you\'re merely getting scrambled before pain, forgetting that *your* complete psychological stream continues safely in B-body).',
    counterReply:
      'Williams notes that even *knowing* someone else (B-body) now carries your memories doesn\'t obviously stop the oncoming pain in your un-anaesthetized nerve endings from hurting *someone*—namely the person lying on table A!',
    seminarDebateMove:
      'Run Story B before Story A in class: you flip the class\'s Lockean consensus to nearly 50/50 in ninety seconds.',
    teachingAnalogy:
      'If a robber says "Before smashing your kneecap, I\'ll hypnotize you into thinking you\'re Napoleon," you don\'t say "Great, then Napoleon takes the hit!"',
  },
  {
    id: 'arg-strawson-basic',
    title: 'Galen Strawson\'s Basic Argument Against Ultimate Responsibility',
    subfield: 'self-personal-identity-agency',
    proponent: 'Galen Strawson',
    sourceWork: '"The Impossibility of Moral Responsibility", Philosophical Studies 75 (1994)',
    premises: [
      'P1 (Action Flows from Character): Whatever you intentionally do, you do because of the way you mentally are (your desires, beliefs, evaluative weights) at the moment of choice.',
      'P2 (Responsibility Inheritance): To be truly/ultimately morally responsible for your action, you must be truly/ultimately morally responsible for the way you mentally are (at least in those action-producing respects).',
      'P3 (Self-Creation Regress): To be ultimately responsible for the way you are at time t, you must have intentionally formed yourself to be that way at an earlier time t-1—which depended on how you already were at t-1, and so on ad infinitum.',
      'P4 (Impossibility of Causa Sui): No finite (or infinite) being can be *causa sui*—the ultimate self-originating cause of its own initial constitution.',
    ],
    bridgeRule: 'Modally invariant regress: applies identically whether choices are deterministic or indeterministic.',
    conclusion: 'True, ultimate ("heaven-and-hell" basic desert) moral responsibility is logically and metaphysically impossible.',
    steelmanVersion:
      'Adding quantum randomness inside the brain doesn\'t fix the regress—you didn\'t choose the quantum coin-flip either; it only swaps deterministic inheritance for sheer luck!',
    classicObjection:
      'Compatibilism (Frankfurt, Fischer, Dennett): Ordinary moral responsibility is *practical and non-ultimate*—requiring only reasons-responsive ownership, not divine *causa sui* self-creation.',
    counterReply:
      'Strawson grants practical "influenceability" and reactive habits exist, yet insists *retributive basic desert* (the claim someone truly deserves suffering solely for what they did) tacitly presupposes the impossible *causa sui* condition.',
    seminarDebateMove:
      'Highlight the symmetry across determinism and libertarianism: most students expect free-will skepticism to rely on determinism, whereas Strawson makes determinism irrelevant!',
    teachingAnalogy:
      'You cannot lift yourself off the floor by pulling upward on your own shoelaces—no matter whether the room is deterministic clockwork or quantum dice.',
  },
  {
    id: 'arg-pereboom-manipulation',
    title: 'Pereboom\'s Four-Case Manipulation Argument',
    subfield: 'self-personal-identity-agency',
    proponent: 'Derk Pereboom',
    sourceWork: 'Living Without Free Will (2001); Free Will, Agency, and Meaning in Life (2014)',
    premises: [
      'P1 (Case 1 — Moment-by-Moment Manipulation): Neuroscientists directly induce neural states in Professor Plum so he reasons egoistically, satisfies every compatibilist condition (Frankfurt second-order endorsement, Fischer-Ravizza reasons-responsiveness, no irresistible compulsion), and murders White. Intuitively, Plum is NOT basically-desert blameworthy.',
      'P2 (Cases 2 & 3 — Early Programming & Cultural Conditioning): Case 2 moves neuro-programming to Plum\'s birth; Case 3 replaces neuro-implants with inescapable rigorous childhood conditioning.',
      'P3 (Case 4 — Ordinary Determinism): Plum is shaped by ordinary deterministic physics and genetics, meeting identical compatibilist conditions.',
      'P4 (No Principled Line): No morally relevant difference distinguishes Plum\'s lack of ultimate origination in Case 1 from Case 4.',
    ],
    bridgeRule: 'Generalization Principle across manipulation-to-determinism continuum.',
    conclusion: 'Compatibilist conditions are insufficient for basic desert moral responsibility; determinism (and, given physics, indeterminism) precludes basic desert (Hard Incompatibilism).',
    steelmanVersion:
      'Unlike clumsy sci-fi hypnosis cases, Pereboom carefully engineers Case 1 so Plum deliberates smoothly, could respond to stronger moral reasons if offered, and wholeheartedly endorses his own motive—blocking standard compatibilist escapes.',
    classicObjection:
      'Soft-Line vs. Hard-Line Compatibilism: Soft-Line (Mele) argues Case 1 secretly bypasses Plum\'s evaluative history; Hard-Line (McKenna) bites the bullet and says *if* Case 1 truly preserves full rational agency and uncoerced endorsement, Plum *is* responsible even in Case 1.',
    counterReply:
      'Pereboom answers Mele by designing Case 1 to install *values* long before action (Case 2) and answers McKenna by arguing the intuition of non-responsibility in covert moment-by-moment neuro-engineering is far stronger than abstract compatibilist theory.',
    seminarDebateMove:
      'Ask compatibilists directly: "Are you Soft-Line (find a difference between Case 1 and Case 4) or Hard-Line (admit neuro-engineered Plum deserves blame in Case 1)?"',
    teachingAnalogy:
      'Slowly dimming the lights across four photographs from "scientist holding remote control" to "genes + environment holding the causal chain"—challenging you to name the exact frame where blame magically turns on.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-mary-zombie-diagnosis',
    title: 'Anti-Physicalist Argument Stress-Test (Mary & Zombies)',
    subfield: 'hard-problem-qualia',
    purpose:
      'Diagnose exactly which premise and semantic bridge an anti-physicalist or physicalist relies on when debating Mary\'s Room, the Explanatory Gap, or 2D Zombies.',
    steps: [
      {
        phase: 'Step 1: Epistemic vs. Ontological Separation',
        operation:
          'Determine whether the claim stops at an epistemic puzzle (Levine\'s Explanatory Gap) or makes a metaphysical leap to non-physical properties/worlds (Jackson 1982, Chalmers 1996).',
        edgeCaseFailure:
          'Treating Levine as proving dualism or treating Nagel as endorsing Cartesian souls.',
      },
      {
        phase: 'Step 2: Locate the Physicalist Exit',
        operation:
          'Classify the countermove: Type-A (deny zombies are ideally conceivable / Illusionism), Type-B (grant epistemic gap via isolated phenomenal concepts), or Type-F (insert phenomenality at microphysical base).',
        edgeCaseFailure:
          'Confusing Type-B (phenomenal concepts refer cleanly to physical qualia) with Illusionism (phenomenal concepts misrepresent quasi-phenomenal states).',
      },
      {
        phase: 'Step 3: Check Modal / Intensional Symmetry',
        operation:
          'For 2D Zombie arguments, inspect whether primary and secondary intensions genuinely coincide for *both* phenomenal and physical terms.',
        edgeCaseFailure:
          'Assuming "Water = H2O" is a straightforward counterexample without addressing 2D primary vs. secondary intension distinctions.',
      },
    ],
    workedCase: {
      scenario:
        'A philosopher argues: "Even after memorizing all neurobiology, Mary learns something genuinely new upon seeing red—therefore non-physical qualia exist."',
      diagnosis:
        'Valid only with an unstated bridge rule ruling out Type-B PCS (new phenomenal concept of an old physical fact), Lewis/Nemirow abilities (know-how), and Conee\'s non-propositional acquaintance with a physical property.',
    },
    applyInDebateOrTeaching:
      'Draw the 3-door flowchart for Mary: Door 1 (No new fact: Abilities/Illusionism); Door 2 (Old fact, new concept/acquaintance: Type-B); Door 3 (New non-physical fact: Dualism/Russellianism).',
  },
  {
    id: 'protocol-personal-identity-triage',
    title: 'Personal Identity Thought-Experiment Triage',
    subfield: 'self-personal-identity-agency',
    purpose:
      'Analyze any sci-fi or clinical identity puzzle (Prince/Cobbler, Brave Officer, Williams, Fission, Teletransporter) without conflating numerical identity, Relation R, or animal persistence.',
    steps: [
      {
        phase: 'Step 1: Identify the Sortal Question',
        operation:
          'Ask whether the case tracks *person* (forensic/psychological), *human animal* (Olson\'s biological metabolism), or *minimal synchronic subject* (Zahavi/Strawson).',
        edgeCaseFailure:
          'Answering a question about biological organism continuity using Lockean memory tests.',
      },
      {
        phase: 'Step 2: Check Transitivity & Circularity',
        operation:
          'Test whether direct memory fails transitivity (Reid) or presupposes identity (Butler); upgrade to overlapping chains of *quasi-memory* if Neo-Lockean.',
        edgeCaseFailure:
          'Confusing psychological *connectedness* (non-transitive, graded) with psychological *continuity* (transitive chains).',
      },
      {
        phase: 'Step 3: Test for Branching (1-to-2 Collapse)',
        operation:
          'Check if two equally R-related successors exist simultaneously (fission or Branch-Line). If yes, strict numerical identity fails by transitivity—leaving Relation R as the prudential criterion.',
        edgeCaseFailure:
          'Claiming both fission survivors are numerically identical to the original person (violating A = B ∧ A = C → B = C).',
      },
    ],
    workedCase: {
      scenario:
        'A patient\'s brain is duplicated perfectly into two android bodies while the biological brain dies on the operating table.',
      diagnosis:
        'Biological organism ceased (Animalism: patient died); strict numerical identity fails between original and the two equally continuous androids (cannot be identical to both); yet Relation R holds toward both branches (Parfit: survival value preserved twice over!).',
    },
    applyInDebateOrTeaching:
      'Always draw a Y-shaped branching diagram: when the trunk splits into Left and Right, show why "=" fails while "R" flows smoothly down both prongs.',
  },
  {
    id: 'protocol-moral-responsibility-audit',
    title: 'Moral Responsibility & Manipulation Audit',
    subfield: 'self-personal-identity-agency',
    purpose:
      'Evaluate whether an agent is morally responsible under Libertarian, Hierarchical Compatibilist, Guidance-Control, or Hard Incompatibilist frameworks.',
    steps: [
      {
        phase: 'Step 1: Separate Leeway (PAP) from Actual Sequence',
        operation:
          'Check if a counterfactual intervener merely blocks alternatives without acting (Frankfurt Case) or directly causes the choice (active coercion).',
        edgeCaseFailure:
          'Confusing a dormant Frankfurt monitor with active mind-control.',
      },
      {
        phase: 'Step 2: Audit Internal Mesh & Reasons-Responsiveness',
        operation:
          'Verify whether the effective first-order desire aligns with second-order volitions (Frankfurt), evaluative judgment (Watson), and moderate reasons-responsiveness (Fischer & Ravizza).',
        edgeCaseFailure:
          'Calling an unreflective wanton or unwilling addict "free in will" merely because they acted without physical chains.',
      },
      {
        phase: 'Step 3: Apply the Causa Sui & Manipulation Squeeze',
        operation:
          'Test whether the agent\'s values/reasons were covertly engineered (Pereboom Case 1) or trace back to unchosen genetic/environmental antecedents (Strawson\'s Basic Argument) to separate *basic desert* from *forward-looking quarantine/protest*.',
        edgeCaseFailure:
          'Assuming free-will skepticism requires abandoning self-defense, deterrence, or moral dialogue.',
      },
    ],
    workedCase: {
      scenario:
        'An algorithmic personalization feed covertly optimizes a user\'s emotional salience over five years until she wholeheartedly endorses donating her savings to a scam, remaining responsive to math facts yet blind to the manipulation.',
      diagnosis:
        'Passes static Frankfurt mesh (her second-order volitions endorse the act), yet triggers Pereboom-style Case 2/3 historic manipulation worries—challenging pure non-historical compatibilism and motivating soft-line historicity protections.',
    },
    applyInDebateOrTeaching:
      'Use a 3-column table for any case: (1) Could do otherwise? (2) Actual-sequence mesh/reasons? (3) Unmanipulated ultimate origin?',
  },
];
