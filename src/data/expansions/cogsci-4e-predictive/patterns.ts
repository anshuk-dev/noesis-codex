import type {
  CrossConnection,
  KeyDistractor,
  OperationalProtocol,
  RecurringPattern,
  TeachingScript,
} from '../../../types/philosophy.ts';

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-4e-classification',
    title: 'The 4E Position & Radicalism Audit Protocol',
    subfield: 'embodied-enactive-cognition',
    purpose:
      'Diagnose whether a cognitive theory is merely weakly Embodied/Embedded (compatible with internalism) or genuinely Enactive/Radical/Extended, and test its survival against representation-hungry tasks.',
    steps: [
      {
        phase: 'Step 1: Body/Environment Role Gate (Causal vs. Constitutive)',
        operation:
          'Ask: Does the body/environment merely *supply inputs and constraints* to internal cranial processing, or does it *constitute* the cognitive act itself?',
        edgeCaseFailure:
          'Calling standard embodied-cognition priming studies ("holding a warm mug") "Enactive"—when priming can be explained purely via internal associative representations.',
      },
      {
        phase: 'Step 2: Representational Content Check',
        operation:
          'Ask: Does the theory preserve action-oriented/predictive internal representations (Clark, Brooks-hybrid), or abolish basic semantic content altogether (Gibson, Hutto & Myin REC)?',
        edgeCaseFailure:
          'Confusing Varela–Thompson–Rosch’s critique of *recovery of a pregiven world* with Hutto & Myin’s formal *Hard Problem of Content* argument.',
      },
      {
        phase: 'Step 3: Online vs. Offline (Representation-Hungry) Stress-Test',
        operation:
          'Test the model on absent, counterfactual, or physically disjunctive targets (planning next year’s vacation, tracking "tax-deductible expenses").',
        edgeCaseFailure:
          'Claiming "the world is its own best model" solves offline counterfactual planning where the target is absent from ambient arrays.',
      },
    ],
    workedCase: {
      scenario:
        'A developmental psychologist finds that gesturing improves children’s math equivalence explanations, and concludes that "math concepts contain zero mental representations and are 100% outside the skull."',
      diagnosis:
        'Over-extrapolation! Goldin-Meadow’s gesture results robustly demonstrate **Embodied offloading** (motor action lightens working memory and facilitates conceptual transfer), NOT full Radical Anti-Representationalism or external notebook constitution.',
    },
    applyInDebateOrTeaching:
      'Separate the 4 E’s into two tiers: **Conservative 4E** (Embodied + Embedded: compatible with brainbound constitution) vs. **Boundary-Breaking 4E** (Enactive + Extended: rewrites where mind begins and ends).',
  },
  {
    id: 'protocol-extended-vs-embedded',
    title: 'Extended (HEC) vs. Embedded (HEMC) Boundary Diagnostic',
    subfield: 'extended-embedded-mind',
    purpose:
      'Step-by-step gate to evaluate whether an external tool (notebook, smartphone, VR HUD, LLM assistant) qualifies as Extended Mind under Wave 1/2/3 criteria or falls back to Embedded Scaffolding.',
    steps: [
      {
        phase: 'Step 1: Active Causal Loop Test (vs. Passive Externalism)',
        operation:
          'Check whether altering the external artifact *right now* alters live behavioral/cognitive output (Active) rather than merely fixing historical meaning (Passive).',
        edgeCaseFailure:
          'Conflating Putnam’s Twin Earth water with Otto’s notebook.',
      },
      {
        phase: 'Step 2: Wave-1 Trust & Glue Gate (for Standing States)',
        operation:
          'Check Constancy, Automatic Endorsement, and Easy Accessibility. Does the user scrutinize the tool skeptically or endorse it pre-reflectively like recall?',
        edgeCaseFailure:
          'Counting an untrusted Wikipedia query you cross-check three times as a standing extended belief (Cognitive Bloat).',
      },
      {
        phase: 'Step 3: Wave-2 Complementarity & Integration Gate',
        operation:
          'If the artifact differs structurally from neurons (exogram vs. engram), check whether learned manipulative norms deeply couple brain and tool into a unified practice (Menary/Sutton).',
        edgeCaseFailure:
          'Rejecting an exogram just because it lacks biological forgetting curves (Adams–Aizawa’s Parity trap).',
      },
      {
        phase: 'Step 4: Sterelny Adversarial-Niche & Rupert Conservatism Audit',
        operation:
          'Check if external reliability is vulnerable to adversarial manipulation (e.g., commercial LLM drift) and whether HEC explains phenomena HEMC misses.',
        edgeCaseFailure:
          'Ignoring that "automatic endorsement" of a hallucinating AI co-pilot is an epistemic hazard rather than genuine cognitive integration.',
      },
    ],
    workedCase: {
      scenario:
        'A software engineer uses an always-open cloud AI autocomplete tool daily, automatically accepting 90% of suggestions without reading docs—even though the vendor silently updates weights weekly and occasionally injects biased API calls.',
      diagnosis:
        'Passes naive Wave-1 *availability* and dangerous *automatic endorsement*, yet fails **Sterelny’s Trust/Non-Adversarial Niche** and **Rupert’s Diachronic Integration** due to opaque third-party drift and lack of epistemic reliability!',
    },
    applyInDebateOrTeaching:
      'Use this 4-step gate on smartphones, AR glasses, and AI co-pilots: every modern tech tool stalls at Step 2 or Step 4 for instructive reasons.',
  },
  {
    id: 'protocol-pp-error-resolution',
    title: 'Predictive Processing Error-Resolution & Precision Diagnostic',
    subfield: 'predictive-processing-fep',
    purpose:
      'Predict whether a mismatch between cortical predictions and sensory input will trigger belief updating (Perceptual Inference), bodily movement (Active Inference), or precision re-weighting.',
    steps: [
      {
        phase: 'Step 1: Locate the Prediction Error & Relative Precision',
        operation:
          'Compare sensory error precision (`Π_sensory`) against high-level prior precision (`Π_prior`). Which channel has higher estimated reliability?',
        edgeCaseFailure:
          'Assuming prediction error automatically forces belief revision regardless of sensory noise (ignoring fog vs. clear daylight).',
      },
      {
        phase: 'Step 2: Select Resolution Mode (World-to-Mind vs. Mind-to-World)',
        operation:
          'If sensory precision is high and priors are flexible → **Perceptual Inference** (update `q(s)`). If prior motor/homeostatic precision is kept high and sensory precision is attenuated → **Active Inference** (move muscles so senses match prediction).',
        edgeCaseFailure:
          'Forgetting *Sensory Attenuation*: if proprioceptive error gain isn’t turned *down*, motor predictions get revised away ("I guess my arm isn’t moving") instead of moving the arm!',
      },
      {
        phase: 'Step 3: Hierarchy & Psychiatry Check',
        operation:
          'Check whether clinical imbalance sits at low-level sensory gain (e.g., HIPPEA in autism) or mismatched low-error / rigid-high-prior coupling (delusions).',
        edgeCaseFailure:
          'Collapsing all psychiatric disorders into "too much prior" without specifying cortical level.',
      },
    ],
    workedCase: {
      scenario:
        'A patient tries to reach for a cup, yet their proprioceptive sensory precision remains abnormally locked at maximum while high-level motor predictions have low precision.',
      diagnosis:
        'Because sensory error ("my arm is still resting on the table") out-votes the motor prediction ("my arm is extending"), the system updates beliefs *instead of* driving spinal reflexes—yielding akinesia / inability to initiate movement!',
    },
    applyInDebateOrTeaching:
      'Frame every perception-action puzzle as a *precision tug-of-war* between updating beliefs (`q(s)`) and changing sensory observations (`o`) via movement.',
  },
  {
    id: 'protocol-fep-philosophical-interpretation',
    title: 'FEP Philosophical Stance Classifier (Hohwy vs. Clark vs. SIF)',
    subfield: 'predictive-processing-fep',
    purpose:
      'Rapidly classify any paper citing Karl Friston’s Free Energy Principle along the Internalist–Extended–Ecological spectrum.',
    steps: [
      {
        phase: 'Step 1: Locate the Privileged Markov Blanket',
        operation:
          'Does the author treat the nervous system’s transducer boundary as the single constitutive wall of mind (Hohwy), or treat blankets as nested and dynamically soft-assembled across tools (Clark/Kirchhoff)?',
        edgeCaseFailure:
          'Treating "has a Markov blanket" as automatically proving Hohwy’s skull-seclusion without noticing scale-freeness.',
      },
      {
        phase: 'Step 2: Audit Status of "Generative Model"',
        operation:
          'Is the generative model treated as (a) an inner truth-seeking scientific hypothesis (Hohwy), (b) an action-oriented frugal control structure (Clark), or (c) non-representational ecological attunement (Bruineberg–Kiverstein SIF)?',
        edgeCaseFailure:
          'Assuming everyone who uses Friston’s math agrees that brains build Helmholtzian propositional hypotheses.',
      },
      {
        phase: 'Step 3: Check Epistemic vs. Ontological Blanket Leap',
        operation:
          'Test whether the author proves empirical biological boundaries (Friston blanket) or merely chooses convenient statistical partitions (Pearl blanket — Bruineberg et al. 2022).',
        edgeCaseFailure:
          'Concluding a system *literally* possesses internal cognitive representations just because an analyst can fit an approximate Bayesian model to it.',
      },
    ],
    workedCase: {
      scenario:
        'A theorist writes: "The brain minimizes variational free energy purely to keep the organism coupled to relevant affordances, without truth-apt representations inside a skull veil."',
      diagnosis:
        'Pure **Skilled Intentionality Framework (SIF)** (Bruineberg, Kiverstein & Rietveld 2018)—combining Fristonian math with Gibsonian/Merleau-Pontyan anti-internalism against Hohwy.',
    },
    applyInDebateOrTeaching:
      'Use this 3-gate classifier whenever two papers cite the exact same Friston 2010 article yet draw completely opposite conclusions!',
  },
];

export const addedWisdom: string[] = [
  'Autopoiesis explains *self-production*; Di Paolo’s *adaptivity* is needed to turn bare survival into graded normative *sense-making*.',
  'Gibson’s *Direct Perception* is not naive realism—affordances are relational organism-environment properties specified by movement-revealed optic invariants.',
  'O’Regan & Noë explain perceptual richness without an inner HD screen: "the world serves as an outside memory" probed via sensorimotor mastery.',
  'Gallagher’s *Body Image* (conscious intentional object) and *Body Schema* (pre-reflective motor autopilot) double-dissociate cleanly across Ian Waterman vs. personal neglect.',
  'Rodney Brooks’ Subsumption Architecture excels at real-time obstacle coping ("the world is its own best model") yet stalls where Clark & Toribio identify *representation-hungry* absent targets.',
  'Co-speech gesture (Goldin-Meadow) isn’t mere listener pantomime—blind speakers gesture to blind listeners because movement actively offloads internal working memory.',
  'Hutto & Myin’s Radical Enactivism accepts physical *covariance* while denying non-linguistic *semantic truth-conditions* (The Hard Problem of Content).',
  'Active Externalism (Otto’s notebook in the live causal loop) differs sharply from Putnam’s Passive Externalism (distant historical water chemistry).',
  'Kirsh & Maglio’s *Epistemic Action* shows physical button presses (Tetris rotation) can be cheaper and faster than internal mental rotation.',
  'Adams & Aizawa’s *Coupling-Constitution Fallacy* asks the right diagnostic question, yet demanding non-derived content from every spatial *part* risks the Fallacy of Division.',
  'Second-Wave Extended Mind (Menary, Sutton) drops Parity similarity: *exograms* extend cognition precisely because durable static ink *complements* fluid biological *engrams*.',
  'Sterelny’s *Scaffolded Mind* turns binary "In vs. Out" boundary wars into a 3D map of Trust, Entrenchment, and Collective Niche Construction.',
  'Clark (2009) defends *Extended Cognition* while keeping *Consciousness* largely brainbound because external sensory loops are far too low-bandwidth for ~10–40 ms phenomenal binding.',
  'Predictive Processing flips perception upside down: top-down generative signals predict incoming inputs, and only unexplained *prediction errors* climb the cortical hierarchy.',
  'In Active Inference, you move your arm not by "sending motor force commands," but by predicting proprioceptive stretch *while attenuating* sensory precision until spinal reflexes fulfill the prediction.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-sf1-affordances-smct',
    topic: 'Direct Perception, Affordances & Sensorimotor Mastery',
    subfield: 'embodied-enactive-cognition',
    noviceExplanation:
      'Think about catching a fly ball in baseball. Classical cognitive science says your brain snaps 2D photos, calculates gravity equations, and plots a landing spot. Gibson and O’Regan–Noë say no: when you move, light flows across your eyes in lawful patterns that *directly* tell your running body whether to speed up or slow down—perception is an active bodily skill, not an inner movie screen.',
    expertDefense:
      'Defend ecological direct perception against Fodor & Pylyshyn (1981) by distinguishing *subpersonal causal transduction/resonance* from *epistemic inferential steps over propositional premises*: complex neural dynamics are needed to resonate to higher-order optic invariants (`τ`), yet no internal 2D-to-3D representational reconstruction occurs.',
    socraticSequence: [
      'Why couldn’t a paralyzed camera bolted to a tripod easily gauge the exact 3D curve of a tomato—and what changes the instant you can step sideways?',
      'In change-blindness videos, why do viewers miss a person in a gorilla suit or swapped background buildings if their visual cortex supposedly holds a full pixel-by-pixel internal picture?',
      'If Bach-y-Rita’s TVSS tongue-display only feels spatial when the blind wearer *moves* the camera themselves, what does that prove about passive neural inputs vs. active sensorimotor contingencies?',
    ],
    memorableAnalogy: 'Your refrigerator light feels "always on" because it flashes on the instant you open the door; vision feels richly detailed everywhere because your eyes fetch detail effortlessly in 200 ms.',
    commonAudienceTrap: 'Thinking "direct perception" means "eyes need zero brain processing" or thinking "affordance" is an objective property of a chair independent of an animal’s body size.',
  },
  {
    id: 'script-sf1-autopoiesis-rec',
    topic: 'Enactivism, Sense-Making & Radical vs. Representation-Hungry Limits',
    subfield: 'embodied-enactive-cognition',
    noviceExplanation:
      'Why does a living bacterium care about sugar while a rock doesn’t care about rain? Because a living cell is constantly rebuilding itself against decay (*autopoiesis*). That fragile survival creates built-in meaning (*sense-making*). Radical enactivists push even further: basic animal minds don’t contain truth-or-falsehood sentences at all—meaning comes from active engagement until human language arrives.',
    expertDefense:
      'Trace the exact theoretical seam between Di Paolo’s *adaptivity* (necessary to upgrade bare binary autopoiesis into graded teleology) and Hutto & Myin’s *Hard Problem of Content* (covariance ≠ semantic truth-conditions)—then pressure-test REC with Clark & Toribio’s *representation-hungry* cases (absent/counterfactual/disjunctive targets).',
    socraticSequence: [
      'If a crystal self-replicates in supersaturated brine, does it "make sense" of its environment—and what ingredient from Di Paolo (2005) separates bacteria from crystals?',
      'When tree rings widen in wet summers, do the rings *represent* rainfall with truth conditions, or merely *covary* physically?',
      'If basic minds contain zero semantic representations, how does a corvid remember *where* it cached food last week or anticipate *who* watched it hide the nut when neither stimulus is present right now?',
    ],
    memorableAnalogy: 'Walking across a dark bedroom relies on live touch and balance (*online coupling*); designing a bridge for next year requires blueprints (*representation-hungry* offline modeling).',
    commonAudienceTrap: 'Lumping Varela–Thompson–Rosch, Noë, Brooks, and Hutto–Myin into one anti-brain mush—missing where Clark & Wheeler accept *action-oriented representations* while REC rejects *all* basic content.',
  },
  {
    id: 'script-sf2-otto-vs-critics',
    topic: 'Otto’s Notebook, Parity & Coupling-Constitution Critique',
    subfield: 'extended-embedded-mind',
    noviceExplanation:
      'Inga remembers that the museum is on 53rd Street using neurons inside her skull; Otto, who has mild memory loss, checks the exact same note in his pocket notebook that he trusts completely and carries everywhere. Clark & Chalmers ask: if the notebook does the exact same guiding job as Inga’s neurons, why treat skin and bone as a magic border saying "Inga has a belief, Otto doesn’t"?',
    expertDefense:
      'Navigate the exact dialectic: (1) Contrast *Active* vs. *Passive* semantic externalism; (2) Deploy *Trust & Glue* against Cognitive Bloat (noting Clark 2008’s weakening of Criterion 4); (3) Answer Adams & Aizawa’s *Coupling-Constitution* and *Mark of the Cognitive* charges by exposing the *Fallacy of Division* (individual neurons lack standalone non-derived propositional content too) and contrasting Rupert’s HEMC conservatism.',
    socraticSequence: [
      'Suppose someone erases 53rd Street from Otto’s notebook overnight vs. swapping Earth’s water with indistinguishable XYZ overnight—whose morning walk changes immediately, and what does that prove about *Active* vs. *Passive* externalism?',
      'If an engineer inserts a reliable silicon memory chip *inside* Otto’s skull, why do most people accept it as Otto’s mind—yet hesitate if we move the chip outside his skin connected via wireless neural lace?',
      'When Adams & Aizawa say "paper carries only derived ink marks, not real non-derived cognitive content," could the same complaint be leveled against a single neuron or synapse in isolation?',
    ],
    memorableAnalogy: 'A stove burner and a pot of water are tightly causally coupled to boil pasta—Adams & Aizawa say Extended Mind mistakes the *stove* for part of the *pasta chemistry*!',
    commonAudienceTrap: 'Thinking Clark & Chalmers claim Google or a public library is automatically inside your head (ignoring *Trust & Glue*) or thinking Clark extends *conscious feelings* into notebooks too (he rejects that in 2009!).',
  },
  {
    id: 'script-sf2-second-wave-scaffold',
    topic: 'Second-Wave Exograms & Sterelny’s Scaffolded Mind',
    subfield: 'extended-embedded-mind',
    noviceExplanation:
      'Critics mocked Otto’s notebook by saying "paper doesn’t fade, blend, or dream like brain memory—so paper isn’t like neurons!" Second-Wave theorists (Menary, Sutton) grinned and said: "That’s the whole point!" Paper *complements* neurons precisely because ink stays still while brains stay messy. Sterelny adds that humans build entire cultural training worlds—maps, checklists, apprenticeships—around our brains.',
    expertDefense:
      'Chart the transition from Wave-1 *Parity* to Wave-2 *Complementarity & Cognitive Integration* (Donald/Sutton *engrams vs. exograms*; Menary’s manipulative cognitive norms) and Wave-3 *Niche Construction / Nested Blankets* (Sterelny 2010/2012; Kirchhoff & Kiverstein 2019), highlighting how adversarial epistemic environments break naive "automatic endorsement."',
    socraticSequence: [
      'Why is multiplying 384 × 79 vastly easier on scratch paper than mentally—does scratch paper *imitate* biological working memory, or *exploit completely opposite physical properties*?',
      'Why does Merlin Donald call stone tallies and notebooks *exograms* rather than external *engrams*?',
      'Where would Otto’s private notebook versus a manipulative algorithmic social-media feed land on Kim Sterelny’s three axes of Trust, Entrenchment, and Collective Use?',
    ],
    memorableAnalogy: 'Scissors cut paper not because both blades mimic a thumb, but because steel edges and human fingers supply opposite, complementary strengths.',
    commonAudienceTrap: 'Assuming Second-Wave theorists abandon the Extended Mind—actually, Menary & Sutton *strengthen* Extended Mind by freeing it from brittle brain-parity requirements!',
  },
  {
    id: 'script-sf3-pp-precision-active',
    topic: 'Predictive Processing, Precision Weighting & Active Inference',
    subfield: 'predictive-processing-fep',
    noviceExplanation:
      'Instead of waiting passively for eyeballs to deliver raw pixels and building up from scratch, your brain constantly guesses what’s out there from the top down—and only sends *surprise alerts* (prediction errors) upward when reality disagrees. Better yet, you have a volume knob (*precision*) deciding whether to trust noisy eyes or strong habits, and two ways to cancel surprise: update your guess, or move your body!',
    expertDefense:
      'Articulate the formal architecture of Variational Free Energy (`F = D_KL[q(s)||p(s|o)] − ln P(o) = Complexity − Accuracy`), explain how neuromodulatory gain (`Π`) arbitrates between priors and sensory errors (including *sensory attenuation* during motor initiation), and show how Expected Free Energy (`G(π)`) unifies epistemic exploration and pragmatic preferences without external RL reward hacks.',
    socraticSequence: [
      'If top-down predictions perfectly matched every detail of what you see on your desk, how much visual signal would need to travel *up* the cortical hierarchy?',
      'When driving in dense fog versus bright sunshine, should the brain crank *up* or dial *down* visual prediction-error precision—and what happens clinically if that gain knob gets jammed at maximum?',
      'In Active Inference, why can’t you initiate arm movement if proprioceptive sensory precision stays cranked to 100%?',
    ],
    memorableAnalogy: 'Variational Free Energy is like a corporate expense cap you can calculate locally; precision weighting is the studio soundboard sliding sensory error up or down against prior memory.',
    commonAudienceTrap: 'Confusing Shannon *surprisal* (`−ln P(o)`) with conscious emotional surprise, or mistaking *Variational Free Energy* (information theory) for metabolic thermodynamic Gibbs energy.',
  },
  {
    id: 'script-sf3-hohwy-clark-sif-darkroom',
    topic: 'Markov Blankets, Cranial Seclusion, Dark Rooms & Skilled Intentionality',
    subfield: 'predictive-processing-fep',
    noviceExplanation:
      'Once scientists agree the brain predicts reality, a huge philosophical fight breaks out: Does that lock the mind inside a dark skull-bunker guessing at the outside world (Hohwy), or does active prediction weave body and notebook together into one extended surfer (Clark / Bruineberg–Kiverstein)? And if brains hate surprise, why don’t we all hide in dark closets forever?',
    expertDefense:
      'Dissect the **Markov Blanket Civil War**: distinguish Hohwy’s skull-bound inferential internalism (`self-evidencing` across sensory transducers) from Clark’s scale-free nested blankets and Bruineberg–Kiverstein’s *Skilled Intentionality Framework* ("the anticipating brain is not a scientist"), while pairing Bruineberg et al. (2022)’s *Pearl vs. Friston blanket* audit with Sun & Firestone (2020)’s unfalsifiability sharpening of the Dark Room Problem.',
    socraticSequence: [
      'If a Markov blanket screens off internal states from external states at *every* scale (cell membrane, cortical column, brain, person-plus-notebook), does the math itself force Hohwy’s skull-boundary privilege?',
      'Why doesn’t a free-energy-minimizing human stay locked forever in a dark, quiet room—and why do Sun & Firestone warn that answering "we have prior expectations to seek novelty" threatens scientific falsifiability?',
      'How does Bruineberg & Kiverstein’s *optimal grip on affordances* interpret Friston’s equations without turning the brain into a miniature Helmholtzian scientist?',
    ],
    memorableAnalogy: 'Hohwy’s brain is a submarine captain sealed behind steel gauges; Bruineberg–Kiverstein’s brain is a jazz player adjusting posture continuously to stay in the groove.',
    commonAudienceTrap: 'Assuming "Markov blanket" automatically proves Cartesian internalism, OR assuming the naive Dark Room objection ("PP predicts sitting in dark closets") hasn’t already been answered by homeostatic survival priors.',
  },
];

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Causal Coupling vs. Constitutive Inclusion Slip',
    subfield: 'extended-embedded-mind',
    mechanics:
      'Moving illicitly from "X causally influences, speeds up, or is indispensable to cognitive process C" to "X is a literal constitutive component of C" without specifying an independent boundary criterion.',
    canonicalExamples: ['Adams & Aizawa’s Coupling-Constitution charge against Otto', 'Rupert’s HEMC vs. HEC challenge', 'Over-claiming Co-Speech Gesture as Extended Mind'],
    recognitionCue: 'Look for verbs like "depends on," "is shaped by," or "interacts tightly with" jumping directly to "therefore mind literally extends into..."',
    teachingHook: 'Oxygen and stove burners are indispensable to running brains and boiling water—yet neither oxygen molecules nor flames are cognitive states.',
    linkedConceptIds: ['coupling-constitution-fallacy', 'embedded-vs-extended-cognition', 'mark-of-the-cognitive'],
  },
  {
    name: 'The Parity-to-Complementarity Paradigm Flip',
    subfield: 'extended-embedded-mind',
    mechanics:
      'What critics attack as a flaw under Wave-1 similarity ("notebooks don’t forget or associate like biological brains!") becomes the core explanatory superpower under Wave-2 Complementarity ("that exact difference is why external exograms upgrade biological cognition!").',
    canonicalExamples: ['Sutton’s Exograms vs. Engrams', 'Menary’s Cognitive Integration on paper math', 'Clark’s *Memento’s Revenge* reply'],
    recognitionCue: 'Critics cite structural differences between neurons and external tools to refute extension; defenders embrace those very differences.',
    teachingHook: 'Never argue that paper mimics squishy synapses—show how rigid paper rescues squishy synapses!',
    linkedConceptIds: ['second-wave-cognitive-integration', 'engrams-vs-exograms', 'extended-mind-parity-principle'],
  },
  {
    name: 'The Representation-Hungry Bottleneck',
    subfield: 'embodied-enactive-cognition',
    mechanics:
      'Anti-representationalist 4E accounts shine on continuous online sensorimotor coupling (catching balls, insect obstacle avoidance), yet hit an explanatory wall whenever targets are absent, distal, counterfactual, or physically disjunctive.',
    canonicalExamples: ['Clark & Toribio (1994) vs. Brooks/Gibson', 'Kirsh’s *Today the Earwig, Tomorrow Man?*', 'Hutto & Myin vs. offline episodic planning'],
    recognitionCue: 'Check whether the target object is physically pushing on sensors *right now*; if absent or counterfactual, online coupling stops working.',
    teachingHook: 'Ask any Radical Enactivist how their organism navigates *next Tuesday’s dental appointment* with zero stand-ins!',
    linkedConceptIds: ['representation-hungry-cognition', 'subsumption-architecture-brooks', 'radical-enactivism-rec'],
  },
  {
    name: 'The Scale-Free Boundary Underdetermination',
    subfield: 'predictive-processing-fep',
    mechanics:
      'Formal graph tools (Markov blankets, dynamical state spaces, information flows) can be drawn consistently around a cell, a cortex, a body, or a human-plus-notebook loop—meaning formal equations alone underdetermine internalism vs. externalism.',
    canonicalExamples: ['Hohwy vs. Clark on Markov Blankets', 'Bruineberg et al. (2022) Pearl vs. Friston blankets', 'Raja et al. (2021) The Markov Blanket Trick'],
    recognitionCue: 'When two camps endorse the exact same mathematical formalism yet draw opposite metaphysical borders.',
    teachingHook: 'Math tells you *given a chosen boundary B*, inside screens off outside—it does NOT automatically tell you whether B stops at bone or includes ink!',
    linkedConceptIds: ['markov-blanket-self-evidencing', 'cranial-seclusion-vs-extended-pp', 'skilled-intentionality-framework'],
  },
  {
    name: 'Dual-Direction Error Resolution (Mind-to-World vs. World-to-Mind)',
    subfield: 'predictive-processing-fep',
    mechanics:
      'Every prediction error can be squashed either by changing internal generative beliefs to match sensory input (perception) OR by moving muscles to change sensory input so it matches predictions (active inference)—governed asymmetrically by precision gain.',
    canonicalExamples: ['Perceptual Inference vs. Active Inference', 'Motor execution via proprioceptive sensory attenuation', 'Hallucination vs. compulsive reality-checking'],
    recognitionCue: 'Look for the tug-of-war between updating `q(s)` and sampling new `o` via action `a`.',
    teachingHook: 'If reality disagrees with your expectation, either change your mind—or move your hands until reality obeys!',
    linkedConceptIds: ['free-energy-principle-active-inference', 'precision-weighting-neuromodulation', 'action-oriented-predictive-processing'],
  },
  {
    name: 'Biological Normativity from Precarious Self-Maintenance',
    subfield: 'embodied-enactive-cognition',
    mechanics:
      'Grounding intentional directedness and biological value ("good food / bad toxin") not in disembodied designer rules, but in precarious non-equilibrium systems that would thermodynamically dissolve absent adaptive self-regulation.',
    canonicalExamples: ['Varela’s E. coli chemotaxis', 'Di Paolo’s Adaptivity', 'Friston’s non-equilibrium steady-state FEP persistence'],
    recognitionCue: 'Notice how *fragility/precariousness* ("die if unmaintained") converts indifferent physics into caring.',
    teachingHook: 'Immortal rocks never care; mortal cells *must* care to persist.',
    linkedConceptIds: ['enactivism-autopoiesis', 'sense-making-adaptivity', 'variational-free-energy-surprisal'],
  },
  {
    name: 'Epistemic Action Offloading Loop',
    subfield: 'extended-embedded-mind',
    mechanics:
      'Organisms export costly internal working-memory or mental-simulation operations into fast, reversible physical actions in space (rotating Tetris blocks, gesturing in air, sorting Scrabble tiles, sketching carry-digits).',
    canonicalExamples: ['Kirsh & Maglio’s Tetris rotations', 'Goldin-Meadow’s dual-task gesture offloading', 'Clark’s complexity-penalized frugal PP'],
    recognitionCue: 'An outward physical move whose sole payoff is simplifying the *next cognitive step* rather than advancing a physical goal.',
    teachingHook: 'Sometimes moving your hands is cheaper than moving neurons.',
    linkedConceptIds: ['epistemic-vs-pragmatic-action', 'co-speech-gesture-cognition', 'action-oriented-predictive-processing'],
  },
  {
    name: 'The Unfalsifiability Epicycle Trap (Prior Inflation)',
    subfield: 'predictive-processing-fep',
    mechanics:
      'Rescuing a sweeping unified framework (like FEP or evolutionary optimization) from apparent counterexamples (like curiosity, art, or self-sacrifice) by post-hoc inventing bespoke "prior expectations" for whatever behavior occurred.',
    canonicalExamples: ['Sun & Firestone’s (2020) critique of Dark Room replies', 'Post-hoc teleosemantic proper-function storytelling'],
    recognitionCue: 'Ask: "Could *any* observable behavior fail to count as minimizing free energy given a suitably invented prior?"',
    teachingHook: 'If "I expect to jump out of airplanes" explains skydiving, what couldn’t "priors" explain? Demand independent biological constraints!',
    linkedConceptIds: ['dark-room-problem', 'expected-free-energy-epistemic-foraging', 'variational-free-energy-surprisal'],
  },
  {
    name: 'Level-Specific Precision Misattribution',
    subfield: 'predictive-processing-fep',
    mechanics:
      'Explaining diverse psychiatric symptoms via mismatched gain weights across *different levels* of the cortical hierarchy—often combining weak low-level sensory priors with hyper-rigid high-level cognitive priors.',
    canonicalExamples: ['Delusions + Hallucinations in Schizophrenia (Adams et al. 2013)', 'Autism HIPPEA (Van de Cruys et al. 2014)', 'REBUS psychedelic belief relaxation'],
    recognitionCue: 'Never just say "too much prior" or "too much error"; specify *which hierarchical level* has high vs. low precision.',
    teachingHook: 'Noisy fire alarms downstairs (high sensory error) trigger rigid conspiracy memos upstairs (high cognitive prior)!',
    linkedConceptIds: ['precision-weighting-neuromodulation', 'aberrant-precision-computational-psychiatry', 'predictive-processing-hierarchical'],
  },
  {
    name: 'Epistemic Vigilance vs. Trust-and-Glue Vulnerability',
    subfield: 'extended-embedded-mind',
    mechanics:
      'Clark & Chalmers’ criterion of *automatic endorsement* turns into a catastrophic epistemic vulnerability whenever cognitive niches are noisy, commercialized, or adversarially manipulated (Sterelny).',
    canonicalExamples: ['Sterelny’s Adversarial Scaffolding', 'Sycophantic or hallucinating LLM co-pilots', 'Algorithmic echo chambers'],
    recognitionCue: 'Notice when uncritical trust—required to pass Wave-1 HEC—invites epistemic pollution and deskilling.',
    teachingHook: 'Automatic endorsement works for *your own ink notebook*; in an adversarial ad-driven AI feed, automatic endorsement is cognitive poisoning.',
    linkedConceptIds: ['trust-and-glue-criteria', 'scaffolded-mind-niche-construction', 'extended-consciousness-vs-cognitive-bloat'],
  },
  {
    name: 'The Double-Dissociation Validation Move',
    subfield: 'embodied-enactive-cognition',
    mechanics:
      'Using complementary neuropsychological lesions (Condition A impaired while B intact; Condition B impaired while A intact) to prove two phenomenological or cognitive systems rely on distinct neural architectures.',
    canonicalExamples: ['Ian Waterman (broken Body Schema, intact Body Image) vs. Personal Neglect (broken Body Image, intact Body Schema)', 'Ventral "what" vs. Dorsal "how" visual streams (Milner & Goodale)'],
    recognitionCue: 'Two clinical cases exhibiting opposite intact-vs-impaired profiles across two tasks.',
    teachingHook: 'One patient proves A isn’t B; the mirror-image patient proves neither is a mere severity gradient of the other!',
    linkedConceptIds: ['body-image-vs-body-schema', 'sensorimotor-contingency-theory', 'ecological-affordances-direct-perception'],
  },
  {
    name: 'Covariance-to-Content Fallacy (Hard Problem of Content)',
    subfield: 'embodied-enactive-cognition',
    mechanics:
      'Conflating physical informational correlation (`r` covaries reliably with `w`, like smoke with fire or neural spikes with edges) with normative semantic content capable of genuine truth and misrepresentation.',
    canonicalExamples: ['Hutto & Myin’s REC critique of teleosemantics & PP', 'Tree rings covarying with age without "stating" age'],
    recognitionCue: 'Watch for claims that "X carries information about Y, therefore X *represents* Y as being true."',
    teachingHook: 'Physical correlation can never lie; only truth-apt semantic content can be false!',
    linkedConceptIds: ['radical-enactivism-rec', 'enactivism-autopoiesis', 'representation-hungry-cognition'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'cogsci-computation-dynamics',
    targetSuiteTitle: 'Classical Computation, Connectionism & Dynamical Systems',
    bridgeConcept: 'Dynamical Systems Theory & Representation-Hungry Cognition',
    structuralParallel:
      'Van Gelder’s Watt Governor dynamical-systems critique of Fodorian symbol manipulation directly parallels Brooks’ Subsumption Architecture and Enactivism’s rejection of Sense–Model–Plan–Act pipelines.',
    keyContrast:
      'Pure dynamical systems focus on differential equations across *any* coupled variables, whereas Autopoietic Enactivism grounds dynamics specifically in *precarious biological self-maintenance*.',
    teachingBridge: 'Show how Brooks, van Gelder, and Varela form an anti-GOFAI triangle—and face the exact same Clark–Toribio representation-hungry test!',
  },
  {
    targetSuiteId: 'mind-intentionality-representation',
    targetSuiteTitle: 'Intentionality, Mental Representation & Content Externalism',
    bridgeConcept: 'Active vs. Passive Externalism & Hard Problem of Content',
    structuralParallel:
      'Clark & Chalmers’ Active Externalism builds upon yet explicitly departs from Putnam & Burge’s Semantic Externalism, while Hutto & Myin’s REC challenges Fodorian/Millikanian naturalization of content.',
    keyContrast:
      'Putnam/Burge ask what determines *meaning/truth-conditions*; Clark & Chalmers ask where the physical *vehicles and processes* of cognition reside.',
    teachingBridge: 'Put Putnam’s Twin Earth beside Otto’s Notebook to teach Content Externalism vs. Vehicle Externalism.',
  },
  {
    targetSuiteId: 'mind-consciousness-qualia-self',
    targetSuiteTitle: 'Consciousness, Qualia & Personal Identity',
    bridgeConcept: 'Extended Consciousness vs. Sensorimotor Phenomenology',
    structuralParallel:
      'O’Regan & Noë’s Sensorimotor Contingency Theory attacks internal "phenomenal qualia" movies just as Dennett’s Multiple Drafts does, while Clark’s "Spreading the Joy?" tests where consciousness stops even if cognition extends.',
    keyContrast:
      'Chalmers and Noë remain open to extended or active phenomenal experience; Clark insists temporal bandwidth locks phenomenal binding inside neural loops.',
    teachingBridge: 'Ask: "Can pain or seeing red extend outside the brain, or only beliefs like Otto’s address?"',
  },
  {
    targetSuiteId: 'neuro-self-psychiatry',
    targetSuiteTitle: 'Neurophilosophy of Self, Agency & Computational Psychiatry',
    bridgeConcept: 'Body Schema, Sensory Attenuation & Aberrant Precision',
    structuralParallel:
      'Gallagher’s Body Schema vs. Body Image directly underpins neuropsychiatric dissociations (somatoparaphrenia, anorexia, deafferentation), while Fristonian *aberrant precision* models delusions, hallucinations, and HIPPEA autism.',
    keyContrast:
      'Phenomenological neurophilosophy foregrounds pre-reflective lived embodiment (*ipseity*), whereas computational psychiatry formalizes precision parameters (`Π`) across cortical layers.',
    teachingBridge: 'Connect Ian Waterman’s lost body schema and schizophrenia’s failed corollary-discharge sensory attenuation!',
  },
  {
    targetSuiteId: 'ai-agency-agi-limits',
    targetSuiteTitle: 'AI Agency, Consciousness & AGI Limits',
    bridgeConcept: 'Brooks’ Subsumption, VLA Embodied AI & Active Inference Agents',
    structuralParallel:
      'Brooks’ situated robotics critique of disembodied GOFAI prefigures modern 2023–2026 debates over whether text-only LLMs lack grounded sensorimotor affordances and biological sense-making compared to embodied Active Inference agents.',
    keyContrast:
      'Modern Vision-Language-Action (VLA) robots blend Brooksian fast sensorimotor policies with internet-scale predictive transformers—reigniting the representation-hungry vs. enactive debate.',
    teachingBridge: 'Ask: "Is an LLM trapped in a disembodied symbolic room like Shakey the Robot, or does predictive next-token modeling echo Predictive Processing?"',
  },
  {
    targetSuiteId: 'ai-ethics-fairness-opacity',
    targetSuiteTitle: 'AI Ethics: Fairness, Opacity & Epistemic Agency',
    bridgeConcept: 'AI Co-Pilots, Sterelny’s Adversarial Niches & Cognitive Deskilling',
    structuralParallel:
      'When humans rely automatically on predictive AI tools (search, LLMs, recommender feeds), Clark & Chalmers’ "automatic endorsement" clashes directly with Sterelny’s warning about *adversarial/polluted epistemic scaffolds*.',
    keyContrast:
      'Otto’s private paper notebook has zero hidden commercial objective; modern algorithmic scaffolds optimize engagement or vendor objectives behind epistemic opacity.',
    teachingBridge: 'Apply Trust & Glue to ChatGPT: when does an AI tool genuinely *extend* reasoning versus induce *epistemic atrophy and manipulation*?',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-autopoiesis-vs-adaptivity',
    trapName: 'Equating Bare Autopoiesis with Full Sense-Making & Normativity',
    subfield: 'embodied-enactive-cognition',
    severity: 'Lethal',
    confusedPair: 'Binary self-production (alive vs. dead) vs. Graded regulatory monitoring of viability tendencies (*adaptivity*)',
    whySmartLearnersFallForIt:
      'Varela, Thompson & Rosch (1991) foreground autopoiesis as the root of enactive autonomy, making it sound sufficient on its own.',
    exactDistinction:
      'Ezequiel Di Paolo (2005) demonstrated that bare Maturana–Varela autopoiesis is all-or-nothing (conservation vs. disintegration) and cannot distinguish "better" from "worse" encounters *before* death; **adaptivity** is the mandatory second ingredient grounding graded teleological sense-making.',
    primarySourceDisproof: 'Ezequiel Di Paolo, "Autopoiesis, Adaptivity, Teleology, Agency" (2005).',
    quickDiagnosticTest: 'Can the system sense *virtual tendencies toward danger* before breaking? Yes = Adaptivity; No = bare Autopoiesis.',
    argueToExposeIt: 'Cite Di Paolo’s famous critique: a pure autopoietic loop with zero adaptive modulation has no gradient of "improving vs. worsening" state.',
  },
  {
    id: 'dist-affordance-naive-realism',
    trapName: 'Treating Gibsonian Affordances as Purely Objective Physical Properties',
    subfield: 'embodied-enactive-cognition',
    severity: 'Classic',
    confusedPair: 'Relational organism–environment action possibilities vs. Observer-independent physical properties (like mass or 18-inch height)',
    whySmartLearnersFallForIt:
      'Gibson emphasizes that affordances are *real* and directly perceived without mental projection.',
    exactDistinction:
      'An affordance (e.g., "climbability" of a 30 cm step) is neither subjective mental projection *nor* bare physics alone—it is a **relational** invariant scaled to an organism’s body (leg length, muscle power: climbable for an adult human, an insurmountable cliff for an ant!).',
    primarySourceDisproof: 'J. J. Gibson, The Ecological Approach to Visual Perception (1979), Ch. 8 ("neither objective nor subjective, or both").',
    quickDiagnosticTest: 'Does changing the animal’s leg length change the affordance without altering the physical stair? Yes = Relational!',
    argueToExposeIt: 'Quote Gibson directly: an affordance cuts *across* the dichotomy of subjective vs. objective.',
  },
  {
    id: 'dist-body-image-schema-swap',
    trapName: 'Swapping Body Image and Body Schema (or Treating Them as Synonyms)',
    subfield: 'embodied-enactive-cognition',
    severity: 'Classic',
    confusedPair: 'Conscious attitudes/perceptions of one’s body (*Body Image*) vs. Pre-reflective sensorimotor postural control (*Body Schema*)',
    whySmartLearnersFallForIt:
      'Pre-2005 psychology and even Merleau-Ponty translations routinely conflated *schéma corporel* with "body image."',
    exactDistinction:
      'Gallagher (2005) separates them sharply: **Body Schema** is subpersonal, non-conscious motor regulation (lost in Ian Waterman’s deafferentation); **Body Image** is conscious perceptual/conceptual/emotional representation of one’s body (distorted in unilateral personal neglect or anorexia while automatic walking stays intact).',
    primarySourceDisproof: 'Shaun Gallagher, How the Body Shapes the Mind (2005), Ch. 1–2.',
    quickDiagnosticTest: 'Is the patient *consciously looking at/evaluating* their body (Image), or *automatically calibrating posture/reach* without thought (Schema)?',
    argueToExposeIt: 'Cite Ian Waterman: he *lost* his Body Schema and had to walk using his conscious Body Image via visual gaze!',
  },
  {
    id: 'dist-smct-passive-snapshots',
    trapName: 'Thinking O’Regan & Noë Deny All Neural Activity in Perception',
    subfield: 'embodied-enactive-cognition',
    severity: 'Subtle',
    confusedPair: 'Denying an *internal high-res picture/screen* vs. Denying that *neural processes are causally necessary* for perception',
    whySmartLearnersFallForIt:
      'SMCT slogans like "vision is not in the brain" sound like anti-neuroscience.',
    exactDistinction:
      'O’Regan & Noë fully agree healthy visual cortex is *causally indispensable* for mastering sensorimotor contingencies; they deny only that neural firing *suffices* or acts as a passive internal picture-display independent of bodily exploratory mastery.',
    primarySourceDisproof: 'O’Regan & Noë (BBS, 2001); Alva Noë, Out of Our Heads (2009).',
    quickDiagnosticTest: 'Ask: "Are neurons *required* for contingency mastery (Yes), or *sufficient* as passive snapshots (No)?"',
    argueToExposeIt: 'Point out Noë’s musical analogy: a violin needs wood and strings to play, yet music doesn’t live silently inside an unplayed violin.',
  },
  {
    id: 'dist-brooks-total-no-rep',
    trapName: 'Thinking Rodney Brooks Proved Human Reasoning Needs Zero Representations',
    subfield: 'embodied-enactive-cognition',
    severity: 'Subtle',
    confusedPair: 'Situated insect-level mobility without central symbolic world models vs. Proving high-level abstract planning needs no representation',
    whySmartLearnersFallForIt:
      'Brooks’ paper is famously titled "Intelligence Without Representation" (1991).',
    exactDistinction:
      'Brooks targeted GOFAI’s claim that *all* intelligence—especially real-time navigation and obstacle coping—requires Sense–Model–Plan–Act symbolic models; Kirsh (1991) and Clark & Toribio (1994) explicitly highlight where Brooksian reactive layers stall on *representation-hungry* distal/counterfactual tasks.',
    primarySourceDisproof: 'Rodney Brooks (1991); David Kirsh, "Today the Earwig, Tomorrow Man?" (1991).',
    quickDiagnosticTest: 'Is the task *present-stimulus locomotion* (Brooks shines) or *planning absent counterfactuals* (needs stand-ins)?',
    argueToExposeIt: 'Read Brooks’ own title *"Elephants Don’t Play Chess"* (1990): he deliberately focused on evolutionary sensorimotor foundations, not grandmaster chess!',
  },
  {
    id: 'dist-active-vs-passive-ext',
    trapName: 'Equating Clark & Chalmers’ Active Externalism with Putnam’s Twin Earth',
    subfield: 'extended-embedded-mind',
    severity: 'Lethal',
    confusedPair: 'Active live vehicle/process extension (Otto) vs. Passive historical/social content externalism (Putnam/Burge)',
    whySmartLearnersFallForIt:
      'Both say "mind/meaning ain’t in the head"!',
    exactDistinction:
      'Putnam’s semantic externalism leaves real-time causal processing inside the skull unchanged if distant lakes swap secretly; Clark & Chalmers’ Active Externalism alters **live cognitive vehicles and present behavior** the instant the coupled external notebook is modified.',
    primarySourceDisproof: 'Clark & Chalmers, "The Extended Mind" (Analysis, 1998), Section 2.',
    quickDiagnosticTest: 'Perform the *Secret Midnight Swap*: does altering the external feature immediately change tomorrow’s action? Yes = Active; No = Passive.',
    argueToExposeIt: 'Point out that Clark & Chalmers *open* their 1998 paper explicitly contrasting their "active externalism" against Putnam & Burge’s passive externalism.',
  },
  {
    id: 'dist-trust-glue-criterion4',
    trapName: 'Assuming All Four "Trust & Glue" Criteria Remain Unmodified Since 1998',
    subfield: 'extended-embedded-mind',
    severity: 'Subtle',
    confusedPair: 'The original 1998 4th criterion (*past conscious endorsement*) vs. Clark’s 2008 qualification dropping rigid historical-endorsement requirements',
    whySmartLearnersFallForIt:
      'Textbooks copy-paste the four bullet points from the 1998 *Analysis* paper without reading *Supersizing the Mind* (2008).',
    exactDistinction:
      'In 1998, Clark & Chalmers listed (1) constancy, (2) automatic endorsement, (3) easy access, and (4) past endorsement. In 2008, Clark explicitly *drops/weakens (4)* because even biological brains hold uncritically absorbed beliefs never consciously endorsed at encoding!',
    primarySourceDisproof: 'Andy Clark, Supersizing the Mind (2008), Ch. 4.',
    quickDiagnosticTest: 'Does an internal biological belief require conscious endorsement when originally absorbed? No—so Parity shouldn’t demand it of notebooks either!',
    argueToExposeIt: 'Cite Clark (2008): Criterion 4 was an overly strict vestige that even Inga’s biological memory fails.',
  },
  {
    id: 'dist-extended-mind-extended-consc',
    trapName: 'Assuming Andy Clark Believes Phenomenal Consciousness Extends into Notebooks',
    subfield: 'extended-embedded-mind',
    severity: 'Lethal',
    confusedPair: 'Extended Cognition / Standing Beliefs (Clark supports) vs. Extended Phenomenal Consciousness (Clark rejects in 2009)',
    whySmartLearnersFallForIt:
      'Students treat "mind" and "consciousness" as identical, assuming "Extended Mind" = "Extended Consciousness."',
    exactDistinction:
      'In "Spreading the Joy?" (2009), Andy Clark argues *against* extended phenomenal consciousness (unlike Alva Noë), contending that conscious experience requires ultra-fast, high-bandwidth neural synchrony unavailable across slow eye/hand external loops.',
    primarySourceDisproof: 'Andy Clark, "Spreading the Joy? Why the Machinery of Consciousness is (Probably) Still in the Head" (Mind, 2009).',
    quickDiagnosticTest: 'Ask: "Are we extending *standing beliefs / slow cognition* (Clark says Yes) or *10–40 ms phenomenal qualia* (Clark says Probably No)?"',
    argueToExposeIt: 'Quote Clark’s own title: *"Why the Machinery of Consciousness is (Probably) Still in the Head"*!',
  },
  {
    id: 'dist-wave1-vs-wave2-parity',
    trapName: 'Thinking Adams & Aizawa’s "Paper Doesn’t Behave Like Neurons" Refutes Wave-2 Extended Mind',
    subfield: 'extended-embedded-mind',
    severity: 'Classic',
    confusedPair: 'Wave-1 Parity (coarse functional similarity) vs. Wave-2 Complementarity (different external properties integrating with brain)',
    whySmartLearnersFallForIt:
      'Highlighting differences between paper and neurons looks devastating against a naive similarity thesis.',
    exactDistinction:
      'Second-Wave theorists (Menary 2007; Sutton 2010) *celebrate* the differences between static durable *exograms* and plastic associative *engrams*—arguing cognitive extension works precisely by combining *complementary* capacities through learned manipulative practices.',
    primarySourceDisproof: 'John Sutton, "Exograms and Interdisciplinary Cognitive Science" (2010); Richard Menary (2007).',
    quickDiagnosticTest: 'Is the argument assuming extended parts must *imitate* neurons (Wave 1) or *complement* neurons (Wave 2)?',
    argueToExposeIt: 'Ask why anyone would carry a paper notebook if it forgot things just as fast as biological working memory!',
  },
  {
    id: 'dist-embedded-vs-cartesian',
    trapName: 'Caricaturing Robert Rupert’s Embedded Conservatism (HEMC) as Solitary Brain-in-a-Vat',
    subfield: 'extended-embedded-mind',
    severity: 'Subtle',
    confusedPair: 'Embedded Cognition (HEMC: organism-bound mind heavily exploiting environmental scaffolds) vs. Classical Disembodied Internalism',
    whySmartLearnersFallForIt:
      'Rupert argues *against* Clark & Chalmers’ Extended Mind, so learners misclassify him as anti-situated.',
    exactDistinction:
      'Rupert enthusiastically champions **Embodied & Embedded** cognitive science—agreeing cognitive processes depend deeply on bodily gestures, eye saccades, and notebooks! He contests *only* the constitutive metaphysical leap (HEC) for reasons of scientific natural-kind preservation.',
    primarySourceDisproof: 'Robert D. Rupert, Cognitive Systems and the Extended Mind (Oxford UP, 2009).',
    quickDiagnosticTest: 'Does the critic deny that tools *matter causally* (Old Internalism) or only that tools *constitute* the cognitive system (HEMC)?',
    argueToExposeIt: 'Note that HEMC stands for *Hypothesis of **Embedded** Cognition*—embeddedness is baked right into Rupert’s own position!',
  },
  {
    id: 'dist-fep-thermodynamic-gibbs',
    trapName: 'Confusing Variational Free Energy (F) with Thermodynamic Gibbs Free Energy',
    subfield: 'predictive-processing-fep',
    severity: 'Lethal',
    confusedPair: 'Information-theoretic variational bound on surprisal (bits/nats) vs. Physical chemical/metabolic energy (joules/ATP)',
    whySmartLearnersFallForIt:
      'Both share the name "Free Energy," and Friston connects FEP to biological survival and thermodynamics.',
    exactDistinction:
      'Variational Free Energy (`F = D_KL[q(s)||p(s|o)] − ln P(o)`) is an *information-theoretic divergence functional* used in variational Bayesian inference, NOT metabolic heat or chemical Gibbs free energy (`ΔG = ΔH − TΔS`), even though living systems expend metabolic energy while staying inside low-surprisal states.',
    primarySourceDisproof: 'Karl Friston (2010, Box 1); Parr, Pezzulo & Friston, Active Inference (2022), Ch. 2.',
    quickDiagnosticTest: 'Check the units: joules/calories (Gibbs physics) vs. nats/bits bounding `−ln P(o)` (FEP information theory).',
    argueToExposeIt: 'Show the equation `F = Complexity − Accuracy`: purely probabilistic densities `q` and `p`, zero thermodynamic enthalpy!',
  },
  {
    id: 'dist-surprisal-psychological',
    trapName: 'Confusing Information-Theoretic Surprisal (−ln P(o)) with Conscious Psychological Surprise',
    subfield: 'predictive-processing-fep',
    severity: 'Classic',
    confusedPair: 'Subpersonal negative log-probability relative to an organism’s generative model vs. Conscious feeling of "Whoa, unexpected!"',
    whySmartLearnersFallForIt:
      'Friston & Clark write about "minimizing surprise," which sounds like avoiding emotional startle.',
    exactDistinction:
      'A fish pulled onto dry land or a sleeper breathing carbon monoxide suffers catastrophically high **surprisal** (`−ln P(o)`—improbable sensory states given its biological phenotype) even if knocked unconscious and feeling zero psychological startle!',
    primarySourceDisproof: 'Karl Friston, Thornton & Clark (2012); Andy Clark, Surfing Uncertainty (2016), Ch. 1.',
    quickDiagnosticTest: 'Can an unconscious bacterium or sleeping body suffer high *surprisal*? Yes = Shannon/FEP surprisal; No = psychological emotion.',
    argueToExposeIt: 'Use Friston’s "fish out of water" example: dry gills have near-zero probability under a fish’s generative model (`−ln P(o) → ∞`) even without conscious reflection.',
  },
  {
    id: 'dist-markov-blanket-internalism',
    trapName: 'Assuming "Markov Blanket" Automatically Entails Hohwy’s Cranial Internalism',
    subfield: 'predictive-processing-fep',
    severity: 'Lethal',
    confusedPair: 'Statistical conditional independence across an analyst-chosen boundary vs. Metaphysical privilege of the human skull',
    whySmartLearnersFallForIt:
      'Jakob Hohwy deploys Markov blankets powerfully in "The Self-Evidencing Brain" (2016) to defend internalism.',
    exactDistinction:
      'Markov blankets are **scale-free** (appearing around organelles, cells, cortical columns, brains, and organism–notebook loops) and, as Bruineberg et al. (2022) prove, *Pearl blankets* depend on which variables a modeler includes—so the math alone does NOT prove the mind stops at the skull!',
    primarySourceDisproof: 'Clark (2017, "Busting Out"); Kirchhoff & Kiverstein (2019); Bruineberg et al. (BBS, 2022).',
    quickDiagnosticTest: 'Ask: "Can I draw a mathematically valid Markov blanket around Otto + his notebook?" Yes—so blankets are scale-free!',
    argueToExposeIt: 'Distinguish *Pearl blankets* (epistemic modeling boundaries) from *Friston blankets* (claimed real ontological borders).',
  },
  {
    id: 'dist-naive-dark-room',
    trapName: 'Thinking the Dark Room Objection Simply Refutes Predictive Processing (or Missing Sun–Firestone’s Deeper Critique)',
    subfield: 'predictive-processing-fep',
    severity: 'Subtle',
    confusedPair: 'Naive Dark Room ("brains should sit motionless in closets") vs. Sun & Firestone’s methodological critique ("post-hoc prior inflation makes PP unfalsifiable")',
    whySmartLearnersFallForIt:
      'Both travel under the exact same name: "The Dark Room Problem"!',
    exactDistinction:
      'The **naive** Dark Room objection fails quickly because organisms have homeostatic/epistemic survival priors (a dark room causes *high* hunger/deprivation surprisal). The **sophisticated** Sun & Firestone (2020) version asks whether *explaining every human drive by inventing matching "prior expectations"* turns PP into an unfalsifiable tautology!',
    primarySourceDisproof: 'Friston, Thornton & Clark (2012) vs. Z. Sun & C. Firestone, "The Dark Room Problem" (TiCS, 2020).',
    quickDiagnosticTest: 'Is the critic arguing "PP agents would starve in closets" (Naive) or "PP can post-hoc label any behavior a prior" (Sun & Firestone)?',
    argueToExposeIt: 'Separate *empirical falsity* (naive closet) from *explanatory vacuity* (post-hoc prior labeling) cleanly.',
  },
];
