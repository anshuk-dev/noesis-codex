import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-ncc-refinement-to-cogitate',
    title: 'Distilling the NCC: From Crick–Koch Minimalism to Cogitate Adversarial Testing',
    subfield: 'ncc-adversarial-collaborations',
    arcSummary:
      'Traces how neuroscientists moved from naive contrastive brain-scan subtractions to Aru–Fink methodological distilling, no-report paradigms, and pre-registered Cogitate adversarial tests.',
    synthesisTakeaway:
      'Finding a neural correlate requires stripping out upstream prerequisites and downstream report consequences, requiring structural isomorphism, and pre-registering opposing predictions before data collection.',
    linkedConceptIds: [
      'neural-correlates-of-consciousness',
      'content-vs-state-ncc',
      'ncc-prerequisites-vs-substrate-vs-consequences',
      'no-report-paradigms',
      'cogitate-adversarial-collaboration',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Minimal Sufficiency Definition',
        thinkerOrText: 'Crick & Koch (1990); Chalmers (2000)',
        claim: 'An NCC is the minimal neural system jointly sufficient—not merely necessary—for a specific conscious percept under intact background conditions.',
        transitionWhy: 'Exposed a methodological trap: standard "seen minus unseen" contrasts lump prerequisites, substrate, and report together.',
      },
      {
        stepNumber: 2,
        label: 'Tripartite Distillation & Deeper Structure',
        thinkerOrText: 'Aru et al. (2012); Sascha Benjamin Fink (2016)',
        claim: 'Separate NCC-pr (attentional/gating prerequisites) and NCC-co (working-memory/report consequences) from true NCC-substrate, demanding neural-phenomenal structural isomorphism.',
        transitionWhy: 'Forced experimentalists to strip away explicit motor/verbal reporting that generated frontal P3b confounds.',
      },
      {
        stepNumber: 3,
        label: 'No-Report Revolution',
        thinkerOrText: 'Pitts et al. (2014); Tsuchiya et al. (2015)',
        claim: 'Using eye-reflexes (OKN) and passive task-irrelevant viewing eliminates the classic P3b and shrinks prefrontal activations while preserving early posterior VAN.',
        transitionWhy: 'Deepened the front-of-brain (GNWT) vs. back-of-brain (IIT) standoff, requiring neutral pre-registered adjudication.',
      },
      {
        stepNumber: 4,
        label: 'Pre-Registered Adversarial Synthesis',
        thinkerOrText: 'Cogitate Consortium (2023/2025)',
        claim: 'Sustained posterior content decoding tracked stimulus duration (favoring IIT), while PFC lacked predicted offset ignition (challenging GNWT) and posterior cortex lacked sustained synchrony (challenging IIT).',
        transitionWhy: 'Replaced winner-take-all advocacy with iterative theory revision (GNWT 2.0 vs. IIT 4.0 vs. RPT).',
      },
    ],
  },
  {
    id: 'chain-pain-matrix-philosophy',
    title: 'From Cartesian Pain Wires to Dual-Matrix Evaluativism',
    subfield: 'ncc-adversarial-collaborations',
    arcSummary:
      'Follows the breakdown of simple peripheral nociception = pain models through Melzack–Wall Gate Control, Hardcastle\'s neuromatrix multiplicity, and pain asymbolia debates.',
    synthesisTakeaway:
      'Pain is neither a passive thermometer reading of tissue damage nor pure ungrounded emotion, but a gated dual-pathway synthesis of sensory discrimination and affective valuation.',
    linkedConceptIds: [
      'neurophilosophy-of-pain-dual-matrix',
      'pain-asymbolia-and-evaluativism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Gate Control & Neuromatrix',
        thinkerOrText: 'Melzack & Wall (1965); Melzack (1999)',
        claim: 'Descending brainstem pathways (PAG–RVM) modulate ascending dorsal-horn nociception, decoupling injury severity from felt pain intensity.',
        transitionWhy: 'Moved attention upstream into central cortical networks where sensory and emotional pain diverge.',
      },
      {
        stepNumber: 2,
        label: 'Lateral vs. Medial Bifurcation',
        thinkerOrText: 'Hardcastle (1999); Berthier et al. (1988)',
        claim: 'Lateral S1/S2 circuits encode spatial/sensory pain qualities while medial dACC/anterior insula circuits encode affective suffering; posterior insular disconnection yields pain asymbolia.',
        transitionWhy: 'Challenged philosophical externalist representationalism ("pain simply represents tissue damage").',
      },
      {
        stepNumber: 3,
        label: 'Evaluativist & IASP Synthesis',
        thinkerOrText: 'Murat Aydede (2019); IASP Definition (2020)',
        claim: 'Pain\'s constitutive badness cannot be reduced to non-evaluative perception of damage; IASP retains subjective unpleasant experience even absent tissue injury.',
        transitionWhy: 'Links pain neurophilosophy directly to predictive interoception and non-human/AI sentience criteria.',
      },
    ],
  },
  {
    id: 'chain-libet-to-maoz',
    title: 'The Readiness Potential Arc: From Free-Will Skepticism to Stochastic Noise & Meaningful Choice',
    subfield: 'neuroscience-free-will-splitbrain',
    arcSummary:
      'Charts how Libet\'s 1983 finding and Soon/Haynes fMRI decoding were overturned from "brain decides before you" into Schurger\'s threshold-crossing noise model and Maoz\'s arbitrary/deliberate split.',
    synthesisTakeaway:
      'Back-averaged brain ramps prior to unmotivated wrist flicks capture spontaneous noise crossing a decision bound—not settled unconscious plans overriding reasoned agency.',
    linkedConceptIds: [
      'libet-readiness-potential',
      'free-wont-veto-window',
      'haynes-soon-fmri-decoding',
      'schurger-stochastic-accumulator',
      'mele-effective-intentions',
      'maoz-arbitrary-vs-deliberative-picks',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Unconscious Head-Start Challenge',
        thinkerOrText: 'Libet et al. (1983); Soon & Haynes (2008)',
        claim: 'SMA Readiness Potential (~ -550 ms) and frontopolar BA10 BOLD (~ -7s at ~60%) precede conscious W-time (~ -200 ms), seemingly demoting conscious will (barring a late veto).',
        transitionWhy: 'Prompted philosophers to ask whether -550 ms signals are settled intentions or mere noisy precursors.',
      },
      {
        stepNumber: 2,
        label: 'Conceptual Disaggregation',
        thinkerOrText: 'Alfred Mele (2009)',
        claim: 'Unconscious urges/inclinations are not effective proximal intentions, and unmotivated wrist-flick picking does not model reasoned deliberative agency.',
        transitionWhy: 'Needed a mechanistic neural explanation for *why* the averaged EEG trace visibly slopes upward.',
      },
      {
        stepNumber: 3,
        label: 'Leaky Stochastic Accumulator Refutation',
        thinkerOrText: 'Aaron Schurger, Sitt & Dehaene (2012, 2021)',
        claim: 'When there is no reason to act now vs. later, spontaneous 1/f baseline drift crosses a movement threshold randomly; time-locking backward from crossing creates the illusion of an intentional ramp.',
        transitionWhy: 'Predicted that if choices are driven by *value reasons* rather than random drift, the classic RP should vanish.',
      },
      {
        stepNumber: 4,
        label: 'Empirical Confirmation in Meaningful Decisions',
        thinkerOrText: 'Uri Maoz, Yaffe, Koch & Mudrik (2019)',
        claim: 'The RP robustly precedes arbitrary clicks yet disappears or flattens before deliberate $1,000 charity choices.',
        transitionWhy: 'Reorients neuro-agency toward how deliberate reasons modulate decision bounds and evidence weights.',
      },
    ],
  },
  {
    id: 'chain-split-brain-unity',
    title: 'Split-Brain Unity: From Two Minds to Switch Models & Undivided Agency',
    subfield: 'neuroscience-free-will-splitbrain',
    arcSummary:
      'Traces the philosophical evolution of split-brain interpretation from Sperry\'s dual-consciousness view and Gazzaniga\'s Interpreter through Nagel\'s indeterminacy, Bayne\'s Switch, and Pinto\'s 2017 revision.',
    synthesisTakeaway:
      'Severing the corpus callosum disrupts cross-midline perceptual comparison and exposes left-hemisphere narrative confabulation, yet whole-organism agency proves far more unified than classic "two people in one skull" lore.',
    linkedConceptIds: [
      'split-brain-corpus-callosotomy',
      'gazzaniga-left-hemisphere-interpreter',
      'nagel-brain-bisection-unity',
      'bayne-switch-model-partial-unity',
      'pinto-divided-perception-undivided-agency',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Dual-Hemisphere Autonomy & Interpreter',
        thinkerOrText: 'Sperry (1961/1982); Gazzaniga (1970/1998)',
        claim: 'Tachistoscopic LVF/RVF dissociation shows independent lateralized comprehension, while the LH Interpreter smoothly fabricates reasons for mute RH actions.',
        transitionWhy: 'Forced philosophers to confront how many conscious subjects inhabit a callosotomy patient.',
      },
      {
        stepNumber: 2,
        label: 'Breakdown of Mind-Counting',
        thinkerOrText: 'Thomas Nagel (1971)',
        claim: 'Neither "one mind" nor "two minds" fits consistently across lab and everyday behavior, exposing ordinary mental unity as fragile biological integration.',
        transitionWhy: 'Challenged defenders of strict unity to propose a mechanism explaining apparent single-person coherence.',
      },
      {
        stepNumber: 3,
        label: 'Attentional Switch Model',
        thinkerOrText: 'Tim Bayne (2008, 2010)',
        claim: 'A single conscious subject remains intact because subcortical attentional mechanisms toggle phenomenal workspace serially between hemispheres.',
        transitionWhy: 'Needed direct psychophysical tests of whether response pathways themselves are locked to separate hemispheres.',
      },
      {
        stepNumber: 4,
        label: 'Divided Perception, Undivided Agency',
        thinkerOrText: 'Yair Pinto, Lamme & de Haan (2017)',
        claim: 'Patients fail cross-midline visual comparison yet respond accurately to *both* visual fields using *either* hand or speech—splitting perception while preserving unified agency.',
        transitionWhy: 'Shifts current work toward subcortical broadcasting and nuanced partial-unity architectures.',
      },
    ],
  },
  {
    id: 'chain-engram-to-preservationism',
    title: 'Memory Traces: From Semon & Lashley to Optogenetics, Simulationism & Robins',
    subfield: 'neural-representation-memory',
    arcSummary:
      'Follows the century-long tension between physical trace realism and reconstructive memory—culminating in optogenetic engrams clashing with simulationist philosophy.',
    synthesisTakeaway:
      'Episodic remembering is constructively simulated rather than replayed like film, yet physical engrams (verified optogenetically) remain indispensable to anchor misremembering apart from pure confabulation.',
    linkedConceptIds: [
      'engram-ecphory-lashley',
      'tonegawa-optogenetic-engrams',
      'memory-simulationism-de-brigard',
      'robins-causal-preservationism',
      'misremembering-vs-confabulation',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Trace Coining & Lesion Crisis',
        thinkerOrText: 'Richard Semon (1904); Karl Lashley (1950)',
        claim: 'Semon theorized engrams reactivated via ecphory; Lashley\'s focal cortical ablations failed to erase maze memory, suggesting distributed mass action.',
        transitionWhy: 'Wait for cellular-resolution genetic tools capable of tagging sparse hippocampal ensembles.',
      },
      {
        stepNumber: 2,
        label: 'Optogenetic Causal Proof & False Memory',
        thinkerOrText: 'Tonegawa & Josselyn (2012–2020)',
        claim: 'c-Fos/ChR2 tagging proves sparse dentate-gyrus ensembles are necessary and sufficient for recall—and can fuse across contexts to implant false memories.',
        transitionWhy: 'Even with physical engrams proven, cognitive neuroimaging showed remembering shares DMN circuits with future/counterfactual imagination.',
      },
      {
        stepNumber: 3,
        label: 'Simulationist Challenge',
        thinkerOrText: 'Schacter & Addis (2007); Felipe De Brigard (2014)',
        claim: 'Episodic remembering is a constructive simulation process running on the same hippocampal-DMN machinery as counterfactual hypothesis generation.',
        transitionWhy: 'Prompted the critical philosophical objection: without a trace link, how do memory errors differ from pure invention?',
      },
      {
        stepNumber: 4,
        label: 'Causal Preservationist Reconciliation',
        thinkerOrText: 'Sarah K. Robins (2016, 2020)',
        claim: 'Misremembering (e.g., DRM intrusions) requires a retained causal trace guiding imperfect reconstruction, preserving the sharp boundary against trace-less confabulation.',
        transitionWhy: 'Converges on trace-constrained constructive memory matching Tonegawa\'s index-plus-reconstruction biology.',
      },
    ],
  },
  {
    id: 'chain-emotion-essentialism-to-construction',
    title: 'Emotion Debates: From Basic Affect Circuits & Somatic Markers to Predictive Construction',
    subfield: 'neural-representation-memory',
    arcSummary:
      'Charts the debate from Ekman\'s universal facial expressions and Panksepp\'s subcortical circuits through Damasio\'s somatic markers to Barrett\'s predictive allostatic construction.',
    synthesisTakeaway:
      'Subcortical circuits and visceral somatic signals provide indispensable biological core affect and survival reflexes, while full human emotion categories synthesize interoception with learned concepts.',
    linkedConceptIds: [
      'ekman-panksepp-basic-affective-circuits',
      'damasio-somatic-marker-interoception',
      'core-affect-interoception-allostasis',
      'barrett-constructed-emotion',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Innate Basic Affect Modules',
        thinkerOrText: 'Paul Ekman (1992); Jaak Panksepp (1998)',
        claim: 'Evolution installed discrete facial affect programs (Ekman) and seven conserved subcortical mammalian circuits like SEEKING, FEAR, and PANIC (Panksepp).',
        transitionWhy: 'Highlighted bodily and subcortical contributions to affect, while meta-analyses failed to find invariant cortical emotion fingerprints.',
      },
      {
        stepNumber: 2,
        label: 'Visceral Guidance of Agency',
        thinkerOrText: 'Antonio Damasio (1994)',
        claim: 'vmPFC couples decision contingencies with somatic markers (or cortical as-if body loops), rescuing practical rationality from purely disembodied deliberation.',
        transitionWhy: 'Shifted focus toward predictive interoceptive brain-body loops regulating energy and survival.',
      },
      {
        stepNumber: 3,
        label: 'Predictive Allostasis & Conceptual Construction',
        thinkerOrText: 'Lisa Feldman Barrett (2017)',
        claim: 'The brain predicts allostatic body-budgeting needs via interoception (core affect: valence/arousal) and categorizes those signals dynamically using context-sensitive emotion concepts.',
        transitionWhy: 'Generates active 2020s tests separating subcortical survival-circuit valence from cortically constructed emotion categories.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-no-report-refutes-p3b',
    title: 'The No-Report Dismantling of P3b as a Constitutive NCC',
    subfield: 'ncc-adversarial-collaborations',
    proponent: 'Michael Pitts, Naotsugu Tsuchiya & Ned Block',
    sourceWork: 'Pitts et al. (2014, NeuroImage); Tsuchiya et al. (2015, TiCS)',
    premises: [
      'P1: If a neural signature N (such as the centroparietal P3b wave) is part of the constitutive neural substrate of conscious visual perception, N must occur whenever a subject consciously sees a suprathreshold stimulus.',
      'P2: In Pitts et al.\'s inattentional-blindness/task-relevance paradigm and Tsuchiya/Frässle\'s OKN no-report rivalry tasks, subjects consciously perceive suprathreshold stimuli (verified via post-trial probes or OKN reflexes) while performing an unrelated task or viewing passively.',
      'P3: Under these task-irrelevant / no-report conditions, the early posterior Visual Awareness Negativity (VAN) persists, whereas the late P3b and major dorsolateral PFC activations disappear.',
    ],
    bridgeRule: 'Constitutive necessity: genuine NCC substrates cannot vanish while conscious perception remains invariant.',
    conclusion: 'Therefore, P3b (and associated report-linked DLPFC activation) reflects post-perceptual task relevance and reporting (NCC-co), not the constitutive substrate of phenomenal perception.',
    steelmanVersion:
      'Even granting that covert attention occasionally lingers in passive viewing, subtracting motor/report demands isolates early posterior awareness signals from late executive evaluation, forcing GNWT to abandon raw P3b amplitude as its universal signature.',
    classicObjection:
      'GNWT defenders (Dehaene, Sergent) reply that during task-irrelevant viewing, subjects might *not* truly consciously perceive the unattended shapes cleanly (inattentional blindness or fleeting micro-access) or may exhibit subtler sub-threshold frontal ignition invisible to scalp P3b averaging.',
    counterReply:
      'Subsequent no-report binocular rivalry (Frässle 2014) and Cogitate (2023/2025) tracked continuous trial-by-trial perception via eye movements and intracranial electrodes, confirming sustained posterior content representation even when overt report and late P3b vanish.',
    seminarDebateMove:
      'Ask GNWT defenders: "If you drop P3b when subjects don\'t press buttons, how can you distinguish genuinely *unreported conscious sight* from *unconscious processing* without circularly relying on your own theory?"',
    teachingAnalogy:
      'Discovering that the applause meter in a theater only lights up when you hand audience members clap-sensors—proving the sensors measured clapping, not enjoying the play.',
  },
  {
    id: 'arg-cogitate-symmetric-challenge',
    title: 'Cogitate\'s Symmetric Falsification Pressure on GNWT and IIT',
    subfield: 'ncc-adversarial-collaborations',
    proponent: 'Cogitate Consortium (Melloni, Mudrik, Pitts et al.)',
    sourceWork: 'Cogitate Consortium (2023 preprint / 2025, Nature)',
    premises: [
      'P1: Pre-registered adversarial hypotheses locked in two asymmetric predictions: GNWT predicted phasic PFC content ignition at *both* stimulus onset and offset plus fronto-posterior connectivity; IIT predicted sustained posterior decoding matching stimulus duration *plus* sustained inter-areal posterior synchrony.',
      'P2: Across fMRI, MEG, and iEEG, stimulus category and orientation were decoded sustainably across stimulus duration in posterior sensory cortex, while PFC decoded category at onset without the predicted offset ignition.',
      'P3: Simultaneously, predicted sustained gamma/alpha inter-areal synchrony *within* posterior cortex failed to materialize across stimulus duration.',
    ],
    bridgeRule: 'Pre-registered Lakatosian falsification pressure: when locked core auxiliary predictions fail empirically, theories must either revise auxiliary assumptions or lose explanatory credibility.',
    conclusion: 'Therefore, neither classic GNWT nor IIT emerges unscathed: pure frontal-offset ignition fails (hurting GNWT), while sustained posterior inter-areal synchrony fails (hurting IIT).',
    steelmanVersion:
      'Adversarial pre-registration blocks retrospective data-fitting and reveals a nuanced cortical reality: posterior cortex maintains sustained perceptual content (favoring sensory-substrate views), while PFC participates transiently in task-onset gating without continuous broadcast.',
    classicObjection:
      'IIT theorists argue MEG/iEEG synchrony metrics poorly capture local causal integration (Phi) in microcircuits; GNWT theorists argue passive viewing of long-duration images doesn\'t demand workspace updating at stimulus offset.',
    counterReply:
      'Both replies confirm Lakatos\'s insight: auxiliary hypotheses can be adjusted post-hoc, *provided* those revised predictions ("GNWT 2.0", "IIT 4.0 local dendritic coupling") are subjected to fresh pre-registered adversarial tests rather than protected indefinitely.',
    seminarDebateMove:
      'Draw a two-column scorecard on the board: "Posterior duration decoding = IIT (+), GNWT (-); PFC onset decoding = GNWT (+); PFC offset ignition = GNWT (-); Posterior sustained synchrony = IIT (-)."',
    teachingAnalogy:
      'Two rival weather models betting publicly before hurricane season: one nails the storm\'s duration but misses wind-shear coupling, while the other predicts landfall shockwaves but misses the storm\'s exit.',
  },
  {
    id: 'arg-asymbolia-against-pure-perceptualism',
    title: 'The Pain Asymbolia Argument Against Pure Perceptual Representationalism',
    subfield: 'ncc-adversarial-collaborations',
    proponent: 'Nikola Grahek & Murat Aydede',
    sourceWork: 'Grahek, Feeling Pain and Being in Pain (2007); Aydede (2019)',
    premises: [
      'P1: Under pure non-evaluative perceptual representationalism, feeling pain consists strictly in perceptually representing bodily tissue damage (via nociceptive sensory channels).',
      'P2: Patients with pain asymbolia (posterior insular disconnection) accurately localize pinpricks, rate their sensory intensity, and identify them as "pain," demonstrating intact sensory-discriminative representation of tissue damage.',
      'P3: Yet pain asymbolia patients experience no affective unpleasantness, distress, or motivational aversion—they do not mind the pain at all.',
    ],
    bridgeRule: 'Double-dissociation criterion: if component A (sensory damage detection) persists completely while component B (affective hurtfulness) disappears, B cannot be identical to A.',
    conclusion: 'Therefore, pure sensory-perceptual representation of tissue damage does not suffice for full painful suffering; affective-motivational evaluation (medial insula/dACC matrix) is constitutive of pain\'s hurtfulness.',
    steelmanVersion:
      'Even sophisticated representationalists (like Cutter & Tye 2011) must expand content beyond neutral tissue-damage perception into *evaluative/tracking teleosemantic content* ("damage is bad for the organism") or imperativist commands (Klein) to capture what asymbolia removes.',
    classicObjection:
      'Strong evaluativists/imperativists counter that asymbolia simply deletes the *evaluative* or *imperative* representational module while leaving descriptive sensory representation intact—so representationalism survives in hybrid form.',
    counterReply:
      'Aydede points out that once pain\'s badness requires an internal affective-motivational neural reaction rather than external tissue tracking alone, pure externalist transparency ("all pain qualities belong to the injured toe") breaks down.',
    seminarDebateMove:
      'Ask pure representationalists: "If pain is just seeing damage in your toe the way vision sees redness on an apple, why doesn\'t seeing a bleeding toe on video hurt—and why does an asymbolic patient smile at a pinprick?"',
    teachingAnalogy:
      'A car dashboard warning light that still blinks red accurately (sensory lateral pathway) after someone snipped the wire to the screeching buzzer (medial affective pathway).',
  },
  {
    id: 'arg-schurger-rp-refutation',
    title: 'Schurger\'s Stochastic Accumulator Refutation of Libet\'s RP Inference',
    subfield: 'neuroscience-free-will-splitbrain',
    proponent: 'Aaron Schurger, Jacobo Sitt & Stanislas Dehaene',
    sourceWork: 'Schurger et al., "An Accumulator Model for Spontaneous Neural Activity" (2012, PNAS)',
    premises: [
      'P1: Libet\'s free-will skepticism infers that because the Readiness Potential (RP) begins rising ~550 ms before movement and ~350 ms before conscious W-time, an unconscious motor decision occurs at -550 ms.',
      'P2: In a Libet task, subjects face *zero objective reason* to move at second t rather than t+1; a leaky stochastic accumulator model shows that ongoing spontaneous 1/f cortical noise fluctuates randomly beneath a threshold.',
      'P3: Because EEG researchers align and back-average *only* trials where noise happened to cross the movement threshold at t = 0, mathematical selection bias reconstructs a smooth upward pre-movement ramp even when *no* decision occurred until threshold crossing (~ -150 to -200 ms).',
    ],
    bridgeRule: 'Selection-conditioned averaging fallacy: an upward mean trajectory conditioned on hitting an upper boundary does not imply a deterministic causal plan starting at the ramp\'s earliest tail.',
    conclusion: 'Therefore, the pre-W-time Readiness Potential does not prove the brain unconsciously committed to acting at -550 ms; threshold crossing coincides closely with conscious awareness.',
    steelmanVersion:
      'Schurger\'s model predicts—and confirms experimentally with "click-to-interrupt" cues—that pre-movement EEG slopes mirror ongoing random drift until an unpredictable threshold crossing fires motor execution.',
    classicObjection:
      'Hard skeptics object that even if threshold crossing happens at -200 ms instead of -550 ms, what *pushes* the accumulator over threshold is still spontaneous physical brain noise—hardly robust conscious libertarian control!',
    counterReply:
      'Schurger and Maoz agree! Arbitrary unmotivated wrist flicks *are* settled by random tie-breaking noise—which precisely confirms Mele and Maoz\'s point that *deliberative, reason-responsive choices* don\'t operate via random noise threshold-crossings (and indeed lack the classic RP!).',
    seminarDebateMove:
      'Remind everyone of the "stock-market crash averaging" trick: average the 10 minutes before 1,000 random stock-price jumps and you\'ll see an upward drift—not because an algorithm plotted a crash 10 minutes early, but because you cherry-picked boundary crossings!',
    teachingAnalogy:
      'Measuring wave height 3 seconds before surfers stand up: the ocean wave rises smoothly before every takeoff, not because the ocean planned a surfing decision, but because surfers wait for a random wave to cross threshold.',
  },
  {
    id: 'arg-maoz-deliberative-dissociation',
    title: 'Maoz et al.\'s Arbitrary vs. Deliberative Decision Dissociation',
    subfield: 'neuroscience-free-will-splitbrain',
    proponent: 'Uri Maoz, Gideon Yaffe, Christof Koch & Liad Mudrik',
    sourceWork: 'Maoz et al., "Neural Precursors of Decisions That Matter" (2019, eLife)',
    premises: [
      'P1: If the Libet Readiness Potential (RP) were a universal, causal neural precursor of *all* human voluntary decisions, it should appear robustly before both trivial arbitrary button presses and meaningful deliberative choices matched for motor execution.',
      'P2: In Maoz et al. (2019), subjects executed identical left/right button presses in arbitrary trials (both choices yield equal charity outcomes) and deliberate trials (choosing which favored charity receives $1,000).',
      'P3: EEG recordings showed a strong classic RP before arbitrary picks, yet the RP was absent or drastically flattened before deliberate choices.',
    ],
    bridgeRule: 'External-validity boundary condition: a neural signature present exclusively when reasons are absent cannot generalize to reason-responsive moral agency.',
    conclusion: 'Therefore, Libet-style RP findings cannot be generalized to refute conscious deliberation or moral responsibility in meaningful human choices.',
    steelmanVersion:
      'Combining Schurger (2012) and Maoz (2019) yields a unified neurocomputational picture: arbitrary choices recruit noisy baseline accumulators (generating an RP via back-averaging), whereas deliberate choices engage value-comparison circuitry (vmPFC/dlPFC) that sets deliberate choice dynamics without noise-ramp RPs.',
    classicObjection:
      'Critics note that deliberate trials involve longer pre-trial value evaluation prior to the motor-cue window, so neural commitments might simply sit earlier in prefrontal value networks rather than SMA.',
    counterReply:
      'Maoz et al. do not claim deliberate choices are uncaused or dualistic; their target is specifically the *Libet RP inference* that SMA ramps universally precede conscious choice—proving arbitrary picking and value-guided choosing are mechanistically distinct.',
    seminarDebateMove:
      'Ask: "Why did neuroscience spend 35 years claiming wrist flicks disprove moral responsibility before testing whether a single meaningful decision even produces a Readiness Potential?"',
    teachingAnalogy:
      'Using how someone flips a coin to pick heads or tails as your scientific model of how a surgeon chooses an operating procedure.',
  },
  {
    id: 'arg-nagel-split-brain-indeterminacy',
    title: 'Nagel\'s Indeterminacy Argument Against Mind-Counting in Split Brains',
    subfield: 'neuroscience-free-will-splitbrain',
    proponent: 'Thomas Nagel',
    sourceWork: 'Nagel, "Brain Bisection and the Unity of Consciousness" (1971, Synthese)',
    premises: [
      'P1: If a callosotomy patient possesses a determinate integer number of minds, that number must be either one (single unified subject) or two (dual independent subjects).',
      'P2: Assigning "one mind" fails because during tachistoscopic dissociation, the patient exhibits mutually inaccessible perceptions and conflicting simultaneous behavioral responses (left hand vs. verbal speech) that violate unified access.',
      'P3: Assigning "two minds" fails because in ordinary non-tachistoscopic behavior—and subcortical emotional/motor coordination—the patient functions seamlessly as a single coherent agent without rival dual personalities.',
    ],
    bridgeRule: 'Concept-collapse under biological dissociation: when empirical reality splits criteria that co-occur in standard cases, our binary folk-concept ("one vs. two minds") ceases to apply determinately.',
    conclusion: 'Therefore, split-brain patients have no clean whole number of minds—and ordinary "unity of consciousness" is an empirical product of coordinated brain integration rather than an indivisible Cartesian soul.',
    steelmanVersion:
      'Nagel turns split-brain neurology inward onto healthy brains: our own sense of an indivisible single "I" may merely reflect tighter callosal synchronization among multiple semi-autonomous subsystems.',
    classicObjection:
      'Tim Bayne (2010) and Yair Pinto (2017) push back empirically: Bayne claims serial switching preserves *one* shifting mind; Pinto shows agency remains unified even in lateralized psychophysics, tipping the scales back toward *one* subject with divided visual perception.',
    counterReply:
      'Nagel\'s conceptual point endures even under Bayne or Pinto: once perceptual comparison fails across the midline while LH confabulates reasons for RH actions, unity is manifestly *graded and modular*, not an all-or-nothing metaphysical substance.',
    seminarDebateMove:
      'Challenge students to defend *either* "exactly 1" or "exactly 2" against both Sperry\'s left-hand/right-hand conflict trials *and* Pinto\'s unified everyday agency.',
    teachingAnalogy:
      'Asking whether two rivers that split around a marsh and rejoin downstream with shared currents are "strictly one river or strictly two."',
  },
  {
    id: 'arg-robins-misremembering-preservation',
    title: 'Robins\' Misremembering Argument Against Pure Memory Simulationism',
    subfield: 'neural-representation-memory',
    proponent: 'Sarah K. Robins',
    sourceWork: 'Robins, "Misremembering" (2016, Philosophical Psychology)',
    premises: [
      'P1: Any adequate philosophy of memory must distinguish *misremembering* (distorted recall of a real studied/experienced event, like DRM false-lure intrusion) from *confabulation* (fabricating an event without any causal anchorage in past experience).',
      'P2: Pure Memory Simulationism (Michaelian, De Brigard) drops the requirement of a continuous causal memory trace (engram), defining remembering solely as reliably produced episodic simulation of a past event.',
      'P3: In a DRM experiment, a participant who studies *bed, rest, awake* and falsely claims she saw *sleep* fails reliability/accuracy—yet differs fundamentally from a confabulator who never saw the list at all because her error is driven by *retaining* the studied list\'s causal trace.',
    ],
    bridgeRule: 'Explanatory taxonomy constraint: a theory that cannot distinguish trace-anchored distortion (*misremembering*) from trace-free invention (*confabulation*) omits a real causal kind.',
    conclusion: 'Therefore, pure Simulationism fails; genuine memory (and misremembering) requires a causal preservationist trace (engram) constraining constructive retrieval.',
    steelmanVersion:
      'Robins pairs seamlessly with Tonegawa\'s optogenetic engrams: hippocampal dentate-gyrus ensembles supply the causal retention anchor while pattern-completion distortion explains how real traces yield false composite memories.',
    classicObjection:
      'Simulationists (Michaelian 2016) bite the bullet or refine reliability: perhaps DRM intrusions count as *confabulation* about the lure word *sleep* combined with true recall of *bed/rest*, or perhaps "causal connection to the general semantic system" suffices without event-specific traces.',
    counterReply:
      'Robins replies that calling ordinary DRM errors "confabulation" obliterates clinical/cognitive science\'s clearest distinction between healthy memory reconstruction errors and pathological Korsakoff confabulation.',
    seminarDebateMove:
      'Ask a Simulationist: "In Tonegawa\'s lab, if we optogenetically fuse Mouse A\'s Context-1 engram with Mouse A\'s shock in Context-2, did the mouse just *randomly simulate*, or did an actual physical trace get hijacked?"',
    teachingAnalogy:
      'A typo-ridden copy of Shakespeare\'s manuscript (*misremembering*—still causally descended from Shakespeare) versus an invented poem attributed to Shakespeare (*confabulation*—no causal lineage).',
  },
  {
    id: 'arg-barrett-against-emotion-fingerprints',
    title: 'Barrett\'s Anti-Essentialist Argument Against Universal Emotion Fingerprints',
    subfield: 'neural-representation-memory',
    proponent: 'Lisa Feldman Barrett',
    sourceWork: 'Barrett, How Emotions Are Made (2017) & SCAN (2017)',
    premises: [
      'P1: Basic Emotion / Classical Essentialism predicts that each discrete emotion category (e.g., Anger, Fear, Sadness) possesses a single conserved, specific physiological/neural/facial "fingerprint" reliably present across instances and cultures.',
      'P2: Meta-analyses of neuroimaging (Lindquist et al. 2012), autonomic physiology (Siegel et al. 2018), and non-WEIRD free-labeling facial studies (Gendron et al. 2014) reveal vast *within-category variation* (many neural patterns for anger) and *between-category overlap* (amygdala active in novelty, hunger, joy, and fear).',
      'P3: Conversely, predictive-allostatic interoception (core affect) combined with learned conceptual categorization naturally predicts high contextual variability alongside real biological grounding.',
    ],
    bridgeRule: 'Population variability refutes natural-kind essentialism: if instances of category C lack a necessary and sufficient shared signature, C is a functional population category, not a single dedicated neural module.',
    conclusion: 'Therefore, discrete emotions are constructed conceptual instances built over predictive interoceptive core affect, not innate hardwired cortical/facial fingerprints.',
    steelmanVersion:
      'Barrett preserves full biological realism at the level of *allostatic interoception and core affect* while explaining why anger while driving differs physiologically from cold silent resentment.',
    classicObjection:
      'Panksepp and multivariate decoding advocates (Kragel, Wager) reply that Barrett relies on coarse voxel averages or human self-report labels, whereas subcortical mammalian circuits (PAG/medial hypothalamus for RAGE/FEAR) and fine-grained multivariate fMRI patterns *do* distinguish basic affective states.',
    counterReply:
      'Barrett distinguishes *behaviorally stereotyped survival circuits* (e.g., freezing in PAG, LeDoux\'s "survival circuits") from full human *emotional experiences*: rats have subcortical threat-freezing hardware, yet turning bodily arousal into "dread" vs. "excitement" requires cortical conceptual construction.',
    seminarDebateMove:
      'Never let anyone frame Barrett vs. Panksepp as "culture vs. biology." Frame it accurately as *domain-general predictive allostasis + conceptual construction* vs. *dedicated subcortical primary-process emotion modules*.',
    teachingAnalogy:
      'Gold has one atomic fingerprint (79 protons); "weed" or "money" has no single chemical essence—yet money and weeds are undeniably real and causally powerful.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-ncc-distillation',
    title: 'The Four-Filter NCC Distillation & Adversarial Audit Protocol',
    subfield: 'ncc-adversarial-collaborations',
    purpose:
      'Evaluate whether any claimed neuroimaging or electrophysiological signature (e.g., P3b, VAN, gamma synchrony, PFC BOLD) represents a genuine content-specific NCC substrate rather than an artifact or enabling condition.',
    steps: [
      {
        phase: 'Filter 1: State-Enabling vs. Content-Specific Check',
        operation:
          'Verify whether manipulating the region alters *specific experiential content* (e.g., faces vs. houses) or globally toggles wakefulness/arousal (brainstem/intralaminar thalamus).',
        edgeCaseFailure:
          'Calling ascending reticular activating system (ARAS) damage "the NCC of visual redness" confuses background enabling conditions with content substrates.',
      },
      {
        phase: 'Filter 2: Aru Tripartite Separation (NCC-pr / NCC / NCC-co)',
        operation:
          'Test whether the signal precedes perception (attentional gating/alpha phase = NCC-pr) or follows perception due to motor preparation, working memory, or confidence judgment (NCC-co).',
        edgeCaseFailure:
          'Treating pre-stimulus prestimulus expectancy shifts or post-stimulus P3b button-press planning as consciousness itself.',
      },
      {
        phase: 'Filter 3: No-Report & Task-Relevance Stress Test',
        operation:
          'Check whether the neural signature survives when overt behavioral reporting and explicit task relevance are removed (e.g., OKN rivalry or passive Cogitate viewing).',
        edgeCaseFailure:
          'Mistaking executive report readiness (DLPFC/P3b) for phenomenal awareness—or assuming zero report guarantees zero covert thought.',
      },
      {
        phase: 'Filter 4: Fink Structural Isomorphism & Causal Perturbation',
        operation:
          'Check whether neural geometry (RSA similarity space) mirrors phenomenal similarity space and responds predictably to direct causal perturbation (TMS/iEEG/lesion).',
        edgeCaseFailure:
          'Settling for a dumb binary biomarker ("region X lights up") with zero structural mapping to experiential quality.',
      },
    ],
    workedCase: {
      scenario:
        'An fMRI-EEG study finds that when subjects press a button upon spotting faint houses, DLPFC BOLD and centroparietal P3b jump sharply compared to missed trials.',
      diagnosis:
        'Fails Filter 2 & Filter 3: without a no-report/task-irrelevant control, DLPFC and P3b reflect NCC-co (report/task-relevance). Switching to passive viewing typically preserves posterior VAN and sustained ventral-stream decoding while P3b collapses.',
    },
    applyInDebateOrTeaching:
      'Keep this 4-step checklist handy whenever reading a splashy "Scientists Find the Consciousness Spot!" headline.',
  },
  {
    id: 'protocol-libet-audit',
    title: 'Neuroscience-of-Agency Audit: Testing Any "Brain Decided Before You" Claim',
    subfield: 'neuroscience-free-will-splitbrain',
    purpose:
      'Diagnose whether an EEG/fMRI/single-unit study genuinely threatens conscious moral agency or falls prey to stochastic noise averaging, weak decoding accuracy, or arbitrary-task bias.',
    steps: [
      {
        phase: 'Step 1: Arbitrary Picking vs. Reasoned Deliberation',
        operation:
          'Inspect whether participants had value-laden reasons differentiating options (e.g., donating $1,000, moral stakes) or were executing unmotivated "Buridan\'s ass" button flicks.',
        edgeCaseFailure:
          'Generalizing random tie-breaking noise in meaningless wrist flicks to deliberative moral responsibility (Maoz 2019).',
      },
      {
        phase: 'Step 2: Back-Averaging & Threshold-Noise Check',
        operation:
          'Check if the pre-movement curve arises strictly from aligning trials to action onset (`t = 0`) where 1/f spontaneous noise crosses a motor boundary (Schurger 2012).',
        edgeCaseFailure:
          'Interpreting an upward back-averaged baseline drift as a settled, deterministic unconscious motor command.',
      },
      {
        phase: 'Step 3: Prediction Accuracy vs. Causal Determinism',
        operation:
          'Check classifier accuracy (e.g., 58–60% in Soon/Haynes vs. 50% chance) and rule out lingering previous-trial carry-over biases.',
        edgeCaseFailure:
          'Reporting 60% statistical bias as "100% unconscious pre-determination 10 seconds ahead."',
      },
      {
        phase: 'Step 4: Urge vs. Effective Intention & Veto',
        operation:
          'Distinguish early motor readiness/urges from effective proximal or distal intentions (Mele 2009), and check whether conscious deliberation modulated decision thresholds.',
        edgeCaseFailure:
          'Equating an early felt inclination or stochastic ramp with an irrevocable conscious decision.',
      },
    ],
    workedCase: {
      scenario:
        'A 2024 headline claims "New EEG study proves humans have no free will because motor cortex drifts negatively 800 ms before subjects feel an urge to tap the spacebar at random times."',
      diagnosis:
        'Fails Steps 1, 2, and 4: unmotivated random-time spacebar tapping triggers Schurger stochastic accumulation; back-averaging onto threshold crossing manufactures the 800 ms ramp; and absent real stakes, the study tests arbitrary tie-breaking—not deliberative agency (Maoz 2019).',
    },
    applyInDebateOrTeaching:
      'Use this 4-step audit to dismantle pop-neuroscience free-will skepticism in under 90 seconds.',
  },
  {
    id: 'protocol-split-brain-diagnosis',
    title: 'Split-Brain Unity & Confabulation Diagnostic Protocol',
    subfield: 'neuroscience-free-will-splitbrain',
    purpose:
      'Classify experimental behaviors in callosotomy patients cleanly across sensory lateralization, Interpreter confabulation, and philosophical models of conscious unity.',
    steps: [
      {
        phase: 'Step 1: Stimulus & Effector Lateralization Map',
        operation:
          'Verify visual field (LVF → RH; RVF → LH), presentation duration (<150 ms to block saccades), and response effector (verbal/right hand vs. left hand).',
        edgeCaseFailure:
          'Forgetting contralateral projection or allowing free eye scanning that feeds both hemispheres.',
      },
      {
        phase: 'Step 2: Cross-Midline Comparison vs. Single-Item Detection',
        operation:
          'Distinguish tasks requiring *interhemispheric comparison* ("Are left and right shapes identical?") from single-stimulus detection/localization via either effector (Pinto 2017).',
        edgeCaseFailure:
          'Assuming classic textbook total isolation holds across all response modalities without checking Pinto et al.\'s undivided-agency results.',
      },
      {
        phase: 'Step 3: Interpreter Confabulation Check',
        operation:
          'When verbal LH explains a non-verbal RH-driven action, check whether LH actually saw the triggering stimulus or fabricated a plausible post-hoc story.',
        edgeCaseFailure:
          'Treating sincere verbal fluency as transparent causal self-knowledge.',
      },
      {
        phase: 'Step 4: Adjudicate Unity Models',
        operation:
          'Test whether the pattern fits Two Minds (Sperry), Indeterminate Count (Nagel), Serial Switch (Bayne), or Divided Perception / Undivided Consciousness (Pinto).',
        edgeCaseFailure:
          'Conflating *divided perceptual integration* with *two separate whole-body moral agents*.',
      },
    ],
    workedCase: {
      scenario:
        'A callosotomy patient sees a sad scene flashed <120 ms to LVF, begins frowning, fails to match it to a word in RVF, yet verbally reports "Nothing flashed—Wait, why do I feel sad? Maybe the lab room is depressing," while accurately pointing to a sad emoji with *either* hand when forced-choice prompted.',
      diagnosis:
        'Classic RH emotional uptake + LH Interpreter confabulation ("the lab room is depressing"), combined with cross-midline matching failure alongside Pinto-style undivided response capability.',
    },
    applyInDebateOrTeaching:
      'Always separate *what is split* (cross-midline cortical perceptual comparison) from *what stays whole* (subcortical arousal and effector agency).',
  },
  {
    id: 'protocol-representation-memory-emotion',
    title: 'Neural Representation, Memory Error & Emotion Model Triage',
    subfield: 'neural-representation-memory',
    purpose:
      'Analyze any neural mechanism claim across Marr\'s three levels, Shea\'s representation criteria, Robins\' memory taxonomy, and Barrett vs. Panksepp emotion frameworks.',
    steps: [
      {
        phase: 'Step 1: Marr Level Separation',
        operation:
          'Assign the claim precisely to Computational (task/constraints), Algorithmic (representations/transforms), or Implementational (ion channels/dendrites/circuits).',
        edgeCaseFailure:
          'Claiming a synaptic plasticity rule refutes a computational objective—or assuming one algorithm uniquely fixes one neural wiring.',
      },
      {
        phase: 'Step 2: Shea Representation Test (Correlation vs. Exploitation)',
        operation:
          'Verify whether downstream consumer circuits actually *exploit* structural correspondence or correlational signals via stabilizing functions—not mere external scientist correlation.',
        edgeCaseFailure:
          'Calling every stimulus-correlated spike train a "neural representation" when no consumer system reads it.',
      },
      {
        phase: 'Step 3: Memory Trace vs. Confabulation Check',
        operation:
          'Determine if an inaccurate recall retains a causal engram from the original event (*misremembering*, Robins) or fabricates without trace constraint (*confabulation*).',
        edgeCaseFailure:
          'Collapsing constructive distortion into trace-less fabrication, or treating optogenetic reactivation as literal video playback.',
      },
      {
        phase: 'Step 4: Emotion Essentialism vs. Predictive Construction Check',
        operation:
          'Separate subcortical survival/affective circuits (Panksepp/LeDoux) from cortically constructed conceptual emotion categories built over allostatic core affect (Barrett).',
        edgeCaseFailure:
          'Caricaturing Barrett as anti-biological or confusing rat freezing reflexes with full human conceptual emotion.',
      },
    ],
    workedCase: {
      scenario:
        'A subject studies a list of sleep-related words, falsely recalls "sleep," and later shows heightened amygdala/insula arousal interpreted as "anxiety" before a public speech.',
      diagnosis:
        'Memory: DRM *misremembering* (causal trace of studied list distorted during constructive pattern completion, per Robins). Emotion: core affect (arousal + negative valence) categorized contextually as "anxiety" via predictive allostasis (Barrett) rather than an isolated cortical "speech-anxiety module."',
    },
    applyInDebateOrTeaching:
      'This 4-step triage links Marr, Shea, Robins, and Barrett into one coherent neurophilosophy toolkit.',
  },
];
