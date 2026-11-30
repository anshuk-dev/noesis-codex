import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy';

export const addedPrimarySources: string[] = [
  'Sascha Benjamin Fink, "A Deeper Look at the Neural Correlates of Consciousness" (2016)',
  'Jaan Aru, Talis Bachmann, Wolf Singer & Lucia Melloni, "Distilling the Neural Correlates of Consciousness" (2012)',
  'Cogitate Consortium (Oscar Ferrante, Urszula Gorska-Klimowska, Lucia Melloni, Liad Mudrik, Michael Pitts et al.), "Adversarial Testing of Global Neuronal Workspace and Integrated Information Theories of Consciousness" (2023/2025, Nature)',
  'Murat Aydede, "Pain" (Stanford Encyclopedia of Philosophy) & "Does the IASP Definition of Pain Need Updating?" (2019)',
  'Aaron Schurger, Pengbo Hu, Joanna Pak & Adina L. Roskies, "What Is the Readiness Potential?" (2021, Trends in Cognitive Sciences)',
  'Uri Maoz, Gideon Yaffe, Christof Koch & Liad Mudrik, "Neural Precursors of Decisions That Matter—An ERP Study of Deliberate and Arbitrary Choice" (2019, eLife)',
  'Yair Pinto, David A. Neville, Marte Otten, Paul M. Corballis, Victor A. F. Lamme, Edward H. F. de Haan et al., "Split Brain: Divided Perception but Undivided Consciousness" (2017, Brain)',
  'Sarah K. Robins, "Misremembering" (2016) & "Memory Traces" (2020)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'ncc-adversarial-collaborations',
    name: 'NCC, No-Report Paradigms, Cogitate & Pain',
    summary:
      'Traces the neuroscientific search for the Neural Correlates of Consciousness (NCC) from Crick and Koch\'s pioneering minimal-sufficient-mechanism program through Chalmers and Fink\'s taxonomy of content vs. background-state NCCs, Aru et al.\'s three-way split (prerequisites, substrate, consequences), Block\'s P- vs. A-consciousness dissociation and no-report paradigms (Tsuchiya, Pitts), the front-of-brain (GNWT) vs. back-of-brain (IIT Posterior Hot Zone) rivalry culminating in the Templeton Cogitate adversarial collaboration (2023–2025), and the neurophilosophy of pain\'s dual sensory/affective matrix (Melzack, Hardcastle, Aydede).',
    coreTension:
      'Prefrontal Access vs. Posterior Experience & Correlate vs. Substrate: Do frontal-parietal ignitions constitute conscious experience itself or merely post-perceptual reporting/access (P vs. A), and how do we isolate true NCC substrates from upstream prerequisites and downstream cognitive consequences?',
    whyOftenOverlooked:
      'Neuroimaging studies routinely mistake motor-planning or report-preparation signals (such as the P3b) for consciousness itself, conflate full-state enabling conditions (brainstem arousal) with content-specific NCCs, or treat nociception as identical to affective pain.',
    researchFrontierAndGaps:
      '2023–2026 Cogitate results left both camps confronting anomalies—sustained posterior content decoding favored IIT\'s posterior hypothesis while absent sustained posterior synchrony undermined IIT\'s connectivity prediction, and absent PFC offset ignition challenged GNWT—driving new adversarial tests (GNWT 2.0 vs. IIT 4.0 vs. RPT/HOT), intracranial no-report microelectrode designs, and mechanistic pain-biomarker decomposition.',
  },
  {
    id: 'neuroscience-free-will-splitbrain',
    name: 'Neural Agency, Libet Noise Models & Split-Brain Unity',
    summary:
      'Examines empirical challenges to conscious agency and unified selfhood: Benjamin Libet\'s (1983) Readiness Potential (RP) and "free won\'t" veto window, Haynes and Soon\'s (2008/2013) frontopolar fMRI decoding 7–10 seconds prior to awareness, Aaron Schurger\'s (2012/2021) stochastic accumulator / leaky drift-diffusion refutation, Alfred Mele\'s effective-intention critique, Uri Maoz\'s (2019) arbitrary-vs.-deliberative RP dissociation, and the split-brain corpus callosotomy literature spanning Sperry, Gazzaniga\'s Left-Hemisphere Interpreter, Nagel\'s unity skepticism, Tim Bayne\'s Switch Model, and Yair Pinto\'s (2017) divided-perception / undivided-consciousness finding.',
    coreTension:
      'Retrospective Epiphenomenalism vs. Threshold Noise & Fragmented vs. Switched Unity: Is conscious intention a late bystander after unconscious neural commitments (Libet/Soon), or is the pre-movement RP merely spontaneous baseline noise crossing a threshold for *arbitrary* button presses (Schurger/Maoz)? Likewise, does callosotomy split one person into two minds (Sperry), reveal an indeterminate count (Nagel), or preserve one shifting attentional/agentive field despite split perception (Bayne/Pinto)?',
    whyOftenOverlooked:
      'Popular neuroscience still presents Libet and Soon as having "disproved free will," ignoring that back-averaging locks onto noise crossings in arbitrary tasks, conflating urges with distal intentions (Mele), and overlooking that split-brain patients fail cross-hemifield visual integration yet maintain strikingly unified whole-body agency.',
    researchFrontierAndGaps:
      'Live 2024–2026 debates test whether Schurger\'s drift-diffusion model generalizes beyond button-presses to real-world ecological decisions, probe single-neuron human motor-intention signatures in intracranial recordings, and adjudicate between Pinto\'s undivided-agency findings and subtle interhemispheric subcortical cross-cueing accounts (de Haan et al.).',
  },
  {
    id: 'neural-representation-memory',
    name: 'Neural Representation, Engrams, Memory & Emotion',
    summary:
      'Investigates how neural circuits carry meaning, preserve the past, and construct affective life: David Marr\'s (1982) Three Levels of Analysis (Computational, Algorithmic, Implementational), Nicholas Shea\'s (2018) Varitel Semantics (structural correspondence + teleosemantic exploitation), memory engrams from Semon and Lashley to Tonegawa\'s optogenetic tagging, the Memory Simulationism (De Brigard) vs. Causal Preservationism (Robins) debate separating misremembering from confabulation, and Lisa Feldman Barrett\'s Theory of Constructed Emotion (core affect, interoception, allostasis, conceptual categorization) versus Ekman and Panksepp\'s basic affective circuits.',
    coreTension:
      'Causal Trace Fidelity vs. Generative Simulation & Essentialist Circuits vs. Allostatic Construction: Does episodic memory require a preserved physical engram trace to distinguish remembering from confabulation (Robins), or is remembering simply one mode of forward/counterfactual simulation (De Brigard)? Similarly, are emotions genetically hardwired subcortical modules (Panksepp/Ekman), or ad hoc conceptual categorizations of interoceptive core affect serving predictive allostasis (Barrett)?',
    whyOftenOverlooked:
      'Researchers frequently collapse Marr\'s algorithmic and implementational levels, treat any neural firing correlated with a stimulus as a genuine Shea-style representation, equate optogenetic engram reactivation with faithful "video-playback" retrieval, or mistake Barrett\'s constructivism for denying biology.',
    researchFrontierAndGaps:
      '2020–2026 research bridges optogenetic engram drift/allocation (Josselyn & Tonegawa) with predictive-simulation models of hippocampus, formalizes mechanistic interpretability parallels to Shea\'s exploitation criterion, and tests interoceptive predictive coding (Barrett, Seth, Garfinkel) against subcortical affective-circuit neurostimulation in psychiatric disorders.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'No-Report Paradigm',
    transliteration: 'Passive neural readout without overt behavioral report',
    tradition: 'Empirical Consciousness Neuroscience (Tsuchiya, Pitts, Frässle)',
    meaning:
      'An experimental protocol that tracks conscious perception via physiological markers (e.g., optokinetic nystagmus, pupil dilation, or passive viewing) rather than button presses or verbal reports, isolating P-consciousness from executive report confounds.',
    source: 'Naotsugu Tsuchiya et al., "No-Report Paradigms: Extracting the True Neural Correlates of Consciousness" (2015)',
    contrastTerm: 'Report-Based Paradigm (yielding P3b motor/decision artifacts)',
    teachingCue: 'When you stop asking subjects to press a button, much of the prefrontal "consciousness" signal vanishes.',
  },
  {
    term: 'P3b Component',
    transliteration: 'Late (~300–600 ms) centroparietal event-related potential',
    tradition: 'ERP Electrophysiology / GNWT Debate',
    meaning:
      'A classic EEG positive deflection long championed by GNWT as a marker of global conscious ignition, later shown by Pitts et al. (2014) and Cohen et al. (2020) to track task-relevance and reporting decisions rather than raw conscious perception.',
    source: 'Michael A. Pitts et al., "Isolating Neural Correlates of Conscious Perception from Neural Correlates of Reporting" (2014)',
    contrastTerm: 'Visual Awareness Negativity (VAN, ~200 ms posterior)',
    teachingCue: 'VAN tracks seeing; P3b mostly tracks reporting what you saw.',
  },
  {
    term: 'Posterior Hot Zone',
    transliteration: 'Temporo-parieto-occipital sensory cortical complex',
    tradition: 'Integrated Information Theory / Koch–Tononi NCC Program',
    meaning:
      'The anatomical region spanning visual, somatosensory, and auditory association cortices in the back of the brain hypothesized by IIT and Koch et al. (2016) to house the primary content-specific substrates of phenomenal consciousness.',
    source: 'Christof Koch et al., "Neural Correlates of Consciousness: Progress and Problems" (2016)',
    contrastTerm: 'Fronto-Parietal Global Workspace (Prefrontal Ignition)',
    teachingCue: 'Front = executive report and cognitive control; Back = sensory mosaic of experience.',
  },
  {
    term: 'Visual Awareness Negativity (VAN)',
    transliteration: 'Early (~180–260 ms) posterior negative ERP',
    tradition: 'Electroencephalography of Conscious Vision (Koivisto, Revonsuo)',
    meaning:
      'An early negative potential over occipital-temporal scalp sites that differentiates seen from unseen stimuli even in no-report conditions, candidate marker for early phenomenal awareness.',
    source: 'Mika Koivisto & Antti Revonsuo (2010); Förster et al. (2020)',
    contrastTerm: 'Late Positivity / P3b',
    teachingCue: '200 ms at the back of the head (VAN) vs. 400 ms across the crown (P3b).',
  },
  {
    term: 'Pain Asymbolia',
    transliteration: 'Greek a- ("without") + symbolon ("sign/significance")',
    tradition: 'Clinical Neurology & Philosophy of Pain (Schilder, Berthier, Grahek)',
    meaning:
      'A neurological syndrome (typically following posterior insular damage) in which patients accurately localize nociceptive stimuli and recognize them as "painful" yet feel zero affective distress or urge to withdraw.',
    source: 'Nikola Grahek, Feeling Pain and Being in Pain (2007); Berthier et al. (1988)',
    contrastTerm: 'Sensory-Discriminative vs. Affective-Motivational Pain',
    teachingCue: 'Proves "feeling pain sensation" and "suffering/minding it" dissociate anatomically.',
  },
  {
    term: 'Bereitschaftspotential (Readiness Potential, RP)',
    transliteration: 'German Bereitschaft ("readiness") + Potential',
    tradition: 'Motor Electrophysiology (Kornhuber & Deecke 1965; Libet 1983)',
    meaning:
      'A slow, negative-going EEG cortical shift over the supplementary motor area (SMA) beginning ~500–1000 ms prior to a self-paced voluntary movement when trials are time-locked and back-averaged to movement onset.',
    source: 'Hans Helmut Kornhuber & Lüder Deecke (1965); Benjamin Libet et al. (1983)',
    contrastTerm: 'Lateralized Readiness Potential (LRP)',
    teachingCue: 'Back-averaging from the button press creates a rising ramp—but is it a plan or threshold-crossing noise?',
  },
  {
    term: 'W-Time (Libet Clock Time)',
    transliteration: 'Awareness of Wishing/Wanting to move',
    tradition: 'Libet Volition Experiments',
    meaning:
      'The time (~200 ms before EMG muscle onset) at which participants report first becoming aware of an urge or intention to flex their wrist by reading a rotating clock spot.',
    source: 'Benjamin Libet et al., "Time of Conscious Intention to Act in Relation to Onset of Cerebral Activity" (1983)',
    contrastTerm: 'M-Time (awareness of actual movement) & RP Onset (~ -550 ms)',
    teachingCue: 'RP (-550 ms) → W-time (-200 ms) → EMG Muscle Firing (0 ms).',
  },
  {
    term: 'Leaky Stochastic Accumulator',
    transliteration: 'Drift-Diffusion Model with spontaneous neural fluctuations',
    tradition: 'Computational Neuroscience of Volition (Aaron Schurger)',
    meaning:
      'A computational model in which spontaneous 1/f cortical noise fluctuates beneath a decision boundary, and self-paced movement occurs whenever random fluctuations plus weak urgency cross threshold—producing an apparent RP solely via back-averaging.',
    source: 'Aaron Schurger, Jacobo D. Sitt & Stanislas Dehaene, "An Accumulator Model for Spontaneous Neural Activity Prior to Self-Initiated Movement" (2012)',
    contrastTerm: 'Deterministic Pre-Conscious Motor Plan',
    teachingCue: 'A rising ocean wave before a surfer stands up doesn\'t mean the ocean "decided" 1 second earlier—you only averaged moments right before surfers stood!',
  },
  {
    term: 'Corpus Callosotomy',
    transliteration: 'Surgical sectioning of the corpus callosum',
    tradition: 'Split-Brain Neuropsychology (Sperry, Bogen, Gazzaniga)',
    meaning:
      'A surgical procedure severing the major white-matter tract connecting left and right cerebral hemispheres (typically for intractable epilepsy), preventing direct interhemispheric cortical transfer of lateralized sensory data.',
    source: 'Roger W. Sperry (1961, 1982); Michael S. Gazzaniga (1970)',
    contrastTerm: 'Subcortical Commissures (anterior/brainstem bridges)',
    teachingCue: 'Visual hemifields cross: Left Visual Field → Right Hemisphere (mute); Right Visual Field → Left Hemisphere (speech).',
  },
  {
    term: 'Left-Hemisphere Interpreter',
    transliteration: 'Gazzaniga\'s post-hoc narrative confabulator',
    tradition: 'Split-Brain Cognitive Neuroscience',
    meaning:
      'A specialized left-hemisphere system that automatically generates plausible causal stories to rationalize behaviors initiated by the mute right hemisphere or unconscious modules without knowing their true causes.',
    source: 'Michael S. Gazzaniga, "The Split Brain Revisited" (1998) & Who\'s in Charge? (2011)',
    contrastTerm: 'Transparent Self-Knowledge of Action Reasons',
    teachingCue: 'Right hemisphere saw a snow scene and picked a shovel; Left hemisphere saw a chicken claw and invented "I need the shovel to clean the chicken shed!"',
  },
  {
    term: 'Varitel Semantics',
    transliteration: 'Varieties of Causal-Structural + Teleosemantic Content',
    tradition: 'Philosophy of Cognitive Science / Neurophilosophy (Nicholas Shea)',
    meaning:
      'Nicholas Shea\'s pluralistic naturalist theory of subpersonal neural representation combining two exploiters-usable relations—structural correspondence (homomorphism) and correlational indicator relations—grounded by stabilizing teleological functions.',
    source: 'Nicholas Shea, Representation in Cognitive Science (2018)',
    contrastTerm: 'Raw Shannon Information / Mere Causal Covariance',
    teachingCue: 'A neural map only *represents* if a downstream consumer actually *exploits* its structural correspondence to guide behavior.',
  },
  {
    term: 'Engram & Ecphory',
    transliteration: 'Greek en ("in") + gramma ("writing"); ekphorein ("bring out")',
    tradition: 'Memory Biology (Richard Semon 1904; Tonegawa & Josselyn)',
    meaning:
      'An engram is the enduring physical-biochemical trace left in a sparse neuronal ensemble by an experience; ecphory is the retrieval cue-driven reactivation of that ensemble to reinstate memory expression.',
    source: 'Richard Semon, Die Mneme (1904); Sheena A. Josselyn & Susumu Tonegawa, "Memory Engrams" (2020, Science)',
    contrastTerm: 'Lashley\'s Equipotentiality / Pure Constructivism',
    teachingCue: 'Engram = dormant physical trace; Ecphory = cue waking the trace back up.',
  },
  {
    term: 'Silent Engram',
    transliteration: 'Retrieval-blocked yet optogenetically intact trace',
    tradition: 'Optogenetic Memory Neuroscience (Tonegawa Lab)',
    meaning:
      'A memory engram whose natural cue-driven synaptic retrieval pathway is disrupted (as in protein-synthesis inhibition or early Alzheimer\'s models), yet whose intact cell ensemble can still be artificially reactivated via direct optogenetic stimulation.',
    source: 'Tomás J. Ryan, Dheeraj S. Roy, Susumu Tonegawa et al. (2015, Science)',
    contrastTerm: 'Storage Failure (True Trace Erasure)',
    teachingCue: 'The file is still on the hard drive; only the shortcut icon broke.',
  },
  {
    term: 'Memory Simulationism vs. Causal Preservationism',
    transliteration: 'Episodic Imagination vs. Causal Trace Continuity',
    tradition: 'Contemporary Philosophy of Memory (De Brigard vs. Robins / Michaelian)',
    meaning:
      'Simulationism holds that remembering is an instance of constructive episodic simulation differing only in temporal target; Causal Preservationism insists genuine remembering (and even misremembering) requires a preserved causal memory trace from the original event.',
    source: 'Felipe De Brigard (2014); Sarah K. Robins, "Misremembering" (2016)',
    contrastTerm: 'Confabulation (zero causal trace constraint)',
    teachingCue: 'Without a causal trace constraint (Robins), how do you distinguish *misremembering* a real wedding from *confabulating* an alien abduction?',
  },
  {
    term: 'Core Affect',
    transliteration: 'Low-dimensional neurophysiological mood state',
    tradition: 'Affective Neuroscience & Constructionism (Russell, Barrett)',
    meaning:
      'A continuous, non-discrete bodily feeling characterized along two dimensions—valence (pleasant/unpleasant) and arousal (activated/calm)—produced by ongoing interoceptive monitoring of allostasis before conceptual emotion categorization.',
    source: 'Lisa Feldman Barrett, How Emotions Are Made (2017); James A. Russell (2003)',
    contrastTerm: 'Discrete Basic Emotion Program (Ekman/Panksepp)',
    teachingCue: 'Core affect is the raw bodily weather report; "anger" or "excitement" is the cultural label your brain constructs over it.',
  },
  {
    term: 'Allostasis',
    transliteration: 'Greek allos ("other/variable") + stasis ("standing")',
    tradition: 'Systems Physiology & Predictive Interoception (Sterling, Barrett)',
    meaning:
      'Predictive regulation of the body\'s internal milieu—anticipating metabolic needs (glucose, heart rate, cortisol) *before* deficits arise rather than waiting for homeostatic error signals.',
    source: 'Peter Sterling (2012); Lisa Feldman Barrett, "The Theory of Constructed Emotion" (2017)',
    contrastTerm: 'Reactive Homeostasis',
    teachingCue: 'Homeostasis corrects an empty tank; allostasis fuels up *before* the highway.',
  },
  {
    term: 'SEEKING System',
    transliteration: 'Mesolimbic dopaminergic foraging/expectancy circuit',
    tradition: 'Affective Neuroscience (Jaak Panksepp)',
    meaning:
      'One of Panksepp\'s seven primary-process subcortical affective systems, driven by ventral tegmental area (VTA) dopamine projections that energize curiosity, exploration, and anticipatory reward-seeking across mammals.',
    source: 'Jaak Panksepp, Affective Neuroscience (1998)',
    contrastTerm: 'Cortical Constructed Emotion',
    teachingCue: 'SEEKING is about energized pursuit and curiosity, not passive pleasure consumption.',
  },
  {
    term: 'Somatic Marker Hypothesis',
    transliteration: 'Bodily visceral feedback biasing risky decisions',
    tradition: 'Affective Neuropsychology (Antonio Damasio)',
    meaning:
      'Damasio\'s hypothesis that ventromedial prefrontal cortex (vmPFC) links complex decision scenarios with stored bodily/emotional states ("gut feelings" via insula/amygdala), rapidly pruning bad options before slow analytical calculation.',
    source: 'Antonio Damasio, Descartes\' Error (1994); Bechara et al. (1997, Iowa Gambling Task)',
    contrastTerm: 'Purely Dispassionate Rational Choice',
    teachingCue: 'vmPFC patients keep high IQ yet go bankrupt in the Iowa Gambling Task because their risky choices lack bodily alarm bells.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // --- SUBFIELD 1: NCC & Adversarial Collaborations (9 added + 2 base = 11) ---
  {
    id: 'no-report-paradigms',
    name: 'No-Report Paradigms & The Report Confound',
    tier: 'Intermediate',
    subfield: 'ncc-adversarial-collaborations',
    plainEnglishIntro:
      'If you ask someone "Press the red button whenever you see the face!", their brain lights up not only from *seeing* the face, but also from *deciding, remembering the rule, and moving their finger*. No-report paradigms measure eye reflexes or pupil shifts instead so we stop mistaking button-pressing circuits for consciousness itself.',
    definition:
      'Experimental designs (Tsuchiya, Wilke, Frässle, Pitts) that infer conscious perceptual states from passive physiological or reflex markers—such as optokinetic nystagmus (OKN), pupil dilation, or passive task-irrelevant viewing—rather than explicit motor or verbal reports.',
    intuitiveAnalogy:
      'Trying to weigh a diamond while it sits inside a heavy steel safe: you must weigh the safe empty first, or take the diamond out, rather than attributing the safe\'s weight to the diamond.',
    mechanism:
      'In binocular rivalry or visual masking, explicit button reports recruit dorsolateral PFC, presupplementary motor areas, and generate a large centroparietal P3b wave. Replacing report with OKN eye-tracking (where eyes naturally track whichever rival grating is consciously seen) reveals that prefrontal BOLD activation and P3b largely vanish while posterior sensory/early VAN signatures remain.',
    nuanceAndEdgeCases:
      'No-report paradigms do not guarantee zero covert reflection ("no-report ≠ no-cognition"): bored subjects may silently count or evaluate stimuli anyway. Conversely, dropping report weakens trial-by-trial certainty about subjective states, requiring prior behavioral calibration (the "unobservability" trade-off).',
    argueAndTeachPlaybook:
      'Use Pitts et al. (2014) and Frässle et al. (2014) to dismantle claims that P3b or DLPFC fMRI activity proves GNWT: show that P3b tracks *task relevance and reporting*, not seeing itself.',
    researchFrontierGap:
      'Recent 2022–2025 studies refine "minimal-report" and "covert-attention-controlled" designs (such as Cogitate\'s video-game-embedded task-irrelevant probes) to separate passive perceptual awareness from spontaneous mind-wandering and covert verbalization.',
    linkedConceptIds: [
      'phenomenal-vs-access-dissociation',
      'gnwt-frontoparietal-ignition',
      'cogitate-adversarial-collaboration',
      'ncc-prerequisites-vs-substrate-vs-consequences',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-reduction-mechanisms'],
    primarySource: 'Naotsugu Tsuchiya et al., "No-Report Paradigms" (2015, Trends in Cognitive Sciences)',
    recallAnchor: 'Drop the button press, and P3b disappears while conscious vision remains.',
  },
  {
    id: 'phenomenal-vs-access-dissociation',
    name: 'Phenomenal vs. Access Consciousness (Experimental Dissociation)',
    tier: 'Basic',
    subfield: 'ncc-adversarial-collaborations',
    plainEnglishIntro:
      'Suppose you glance at a crowded chalkboard for a split second: you clearly *felt* seeing lots of symbols, even though you can only name four of them afterward. Ned Block separates raw *experiencing* (Phenomenal) from *being able to report and reason with* an item (Access).',
    definition:
      'Ned Block\'s empirical-conceptual distinction between Phenomenal consciousness (P-consciousness: subjective experiential character) and Access consciousness (A-consciousness: representational poise for reasoning, speech, and deliberate behavioral control), tested via Sperling/Landman overflow paradigms.',
    intuitiveAnalogy:
      'A high-resolution camera sensor capturing 40 megapixels briefly in raw buffer (P-consciousness) versus the narrow USB cable that can only export 4 compressed JPEGs before the buffer overwrites (A-consciousness).',
    mechanism:
      'In Sperling partial-report arrays (12 letters flashed briefly) and Landman retro-cue change detection, subjects fail to report more than ~4 items un-cued, yet a post-stimulus tone or spatial retro-cue delivered *after* the display vanishes lets them report almost any cued row accurately—suggesting all 12 items were phenomenally represented before attentional selection bottlenecked access.',
    nuanceAndEdgeCases:
      'Critics (Cohen, Dennett, Kouider) counter with "postdiction" or "fragile generic phenomenology": perhaps subjects only experience a rich *gist* ("bunch of letter-like shapes") and the retro-cue selects an unconscious iconic buffer into P-and-A simultaneously, leaving no P-without-A overflow.',
    argueAndTeachPlaybook:
      'Always distinguish P-without-A (rich felt experience excluded from working-memory report) from *subliminal masking* (neither P nor A). Conflating them makes Block look incoherent.',
    researchFrontierGap:
      '2020–2025 empirical work uses ensemble-perception, peripheral crowding, and confidence-weighted Bayesian retro-cueing to test whether unaccessed peripheral items carry true fine-grained phenomenology or inflated summary-statistics illusions.',
    linkedConceptIds: [
      'no-report-paradigms',
      'posterior-hot-zone-iit',
      'gnwt-frontoparietal-ignition',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'cogsci-architecture-concepts'],
    primarySource: 'Ned Block, "Perceptual Consciousness Overflows Cognitive Access" (2007, Behavioral and Brain Sciences)',
    recallAnchor: 'Sperling\'s retro-cue recovers any row after disappearance: raw experience (P) overflows working memory (A).',
  },
  {
    id: 'ncc-prerequisites-vs-substrate-vs-consequences',
    name: 'NCC-pr vs. NCC-substrate vs. NCC-co (Aru–Bachmann–Melloni Split)',
    tier: 'Advanced',
    subfield: 'ncc-adversarial-collaborations',
    plainEnglishIntro:
      'Not every brain blip correlated with seeing something *is* the conscious seeing itself. Some blips are warm-up acts that prepare the brain to see (*prerequisites*), some *are* the seeing (*substrate*), and some are reactions afterward like surprise or memory encoding (*consequences*).',
    definition:
      'Aru, Bachmann, Singer, and Melloni\'s (2012) tripartite causal decomposition of contrastive NCC measurements into NCC-pr (upstream enabling prerequisites), true NCC (the constitutive neural substrate), and NCC-co (downstream cognitive consequences).',
    intuitiveAnalogy:
      'Listening for the sound of a bell: striking the mallet is the prerequisite (NCC-pr), the vibrating bronze wall *is* the ringing mechanism (true NCC), and the echo down the hallway is the consequence (NCC-co).',
    mechanism:
      'Standard contrastive designs (e.g., threshold masking where Stimulus Seen > Stimulus Unseen) capture every neural difference across time—including pre-stimulus alpha phase/attention boosts (NCC-pr) and post-perceptual memory storage, verbal labeling, and confidence evaluation (NCC-co). Disentangling them requires orthogonal manipulation of expectation, attention, task relevance, and report.',
    nuanceAndEdgeCases:
      'De Graaf, Hsieh, and Sack (2012) proposed a parallel taxonomy (neural prerequisites, substrates, and consequences), emphasizing that even causal perturbation (TMS) of an NCC-pr abolishes consciousness without that region being the constitutive substrate—just as cutting power to a TV screen turns off the picture without the wall outlet *being* the image.',
    argueAndTeachPlaybook:
      'Whenever an opponent cites a frontal or pre-stimulus fMRI correlation as "the NCC," ask: "How did your contrast rule out NCC-pr (attentional gating) and NCC-co (working-memory updating)?"',
    researchFrontierGap:
      'Current intracranial stereo-EEG and laminar-fMRI studies combine no-report tasks with prestimulus phase clamping and causal stimulation to separate feedforward prerequisites from recurrent local substrates.',
    linkedConceptIds: [
      'neural-correlates-of-consciousness',
      'no-report-paradigms',
      'fink-look-deeper-ncc',
    ],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'mind-consciousness-qualia-self'],
    primarySource: 'Jaan Aru et al., "Distilling the Neural Correlates of Consciousness" (2012, Neurosci. Biobehav. Rev.)',
    recallAnchor: 'Contrastive NCC = Prerequisites + True Substrate + Consequences; distill out the first and last.',
  },
  {
    id: 'gnwt-frontoparietal-ignition',
    name: 'Global Neuronal Workspace Theory (GNWT) & Prefrontal Ignition',
    tier: 'Intermediate',
    subfield: 'ncc-adversarial-collaborations',
    plainEnglishIntro:
      'GNWT says your brain has dozens of silent specialist departments—color, motion, grammar—working unconsciously. A perception becomes conscious only when it wins an attention auction and blasts across a long-range fronto-parietal highway ("global ignition"), making it available to every executive system.',
    definition:
      'Dehaene, Changeux, and Baars\' neurocomputational theory identifying conscious access with nonlinear, self-sustaining "global ignition" across long-range fronto-parietal pyramidal neurons (especially PFC and parietal cortex), broadcasting content across memory, language, and action systems.',
    intuitiveAnalogy:
      'A breaking news bulletin hitting the national emergency wire: local reporters already knew the story unconsciously, but nationwide awareness begins only when the central network broadcasts it to every station at once.',
    mechanism:
      'Subliminal stimuli produce fleeting, decaying sensory sweeps (~100–200 ms). When a stimulus crosses threshold and receives top-down attentional amplification, recurrent fronto-parietal loops ignite around ~250–300 ms, sustaining transient metastable representation and silencing competing workspaces (explaining the attentional blink).',
    nuanceAndEdgeCases:
      'Critics argue GNWT explains *access* consciousness while leaving phenomenal *feel* untouched, or relies heavily on prefrontal lesion resilience (massive bilateral PFC damage often spares basic visual/emotional consciousness while impairing executive control, though supporters point to residual frontal/parietal hubs).',
    argueAndTeachPlaybook:
      'Clarify GNWT\'s exact predictions in Cogitate: it predicts *phasic ignition at both stimulus onset and stimulus offset* in prefrontal cortex, plus sustained content decoding in PFC only when updating workspace buffers—not necessarily continuous tonic PFC activity throughout long displays.',
    researchFrontierGap:
      'Post-Cogitate (2023–2025) GNWT proponents are refining "GNWT 2.0" to account for absent PFC offset ignition in passive viewing and exploring whether subcortical thalamic-basal ganglia loops serve as workspace switches.',
    linkedConceptIds: [
      'cogitate-adversarial-collaboration',
      'posterior-hot-zone-iit',
      'phenomenal-vs-access-dissociation',
      'no-report-paradigms',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'ai-foundation-interpretability'],
    primarySource: 'Stanislas Dehaene & Jean-Pierre Changeux, "Experimental and Theoretical Approaches to Conscious Processing" (2011, Neuron)',
    recallAnchor: 'GNWT = nonlinear fronto-parietal global ignition broadcasting information for report and control.',
  },
  {
    id: 'posterior-hot-zone-iit',
    name: 'Posterior Hot Zone & Integrated Information Theory (IIT)',
    tier: 'Advanced',
    subfield: 'ncc-adversarial-collaborations',
    plainEnglishIntro:
      'Instead of placing consciousness in the frontal "CEO brain," Tononi, Koch, and Boly argue it lives in the richly wired sensory mosaic at the back of the cortex—the "posterior hot zone"—where densely interconnected grid-like circuits weave experiences into unified wholes.',
    definition:
      'The IIT-derived neuroanatomical thesis (Tononi, Boly, Koch) locating the primary substrate of phenomenal consciousness in the temporo-parieto-occipital "posterior hot zone," where dense recurrent lattice-like connectivity maximizes irreducible intrinsic cause-effect power (Phi).',
    intuitiveAnalogy:
      'An intertwined woven tapestry vs. a hub-and-spoke airline network: the tapestry\'s grid-like neighborhood connections hold maximal integrated structure (like posterior cortex), whereas an isolated hub-and-spoke router or cerebellar feed-forward grid holds little.',
    mechanism:
      'IIT begins from five phenomenological axioms (Intrinsicality, Composition, Information, Integration, Exclusion) and translates them into physical postulates. Posterior sensory cortices feature rich horizontal/topographic grid architectures capable of specifying vast composed cause-effect structures (high Phi), whereas cerebellum (nearly modular feedforward modules, despite 4x more neurons) and purely executive PFC control loops contribute little to sensory content structure.',
    nuanceAndEdgeCases:
      'Posterior hot-zone claims do *not* assert PFC plays zero role in human life—PFC is crucial for task execution, introspection, and metacognitive report—nor do all IIT critics accept IIT\'s panpsychist/unfolding implications even if they favor posterior NCCs (like Block\'s Recurrent Processing Theory).',
    argueAndTeachPlaybook:
      'Highlight the cerebellum contrast: the cerebellum has ~69 billion neurons vs. cortex\'s ~16 billion, yet complete cerebellar agenesis leaves consciousness intact—demonstrating neuron count alone doesn\'t make an NCC; *integrated recurrent architecture* does.',
    researchFrontierGap:
      'Following the 2023–2025 Cogitate failure of IIT\'s predicted sustained posterior gamma/alpha synchrony and the 2023 open letter critiquing IIT\'s testability, IIT 4.0 researchers focus on perturbation-complexity index (PCI) and local dendritic/laminar causal measures.',
    linkedConceptIds: [
      'cogitate-adversarial-collaboration',
      'gnwt-frontoparietal-ignition',
      'content-vs-state-ncc',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'ai-foundation-interpretability'],
    primarySource: 'Melanie Boly, Marcello Massimini, Christof Koch, Giulio Tononi et al., "Are the Neural Correlates of Consciousness in the Front or in the Back of the Cerebral Cortex?" (2017, J. Neurosci.)',
    recallAnchor: 'Back of brain (posterior hot zone) = high-Phi sensory lattice; cerebellum = massive neurons, modular feedforward, no consciousness.',
  },
  {
    id: 'cogitate-adversarial-collaboration',
    name: 'Templeton Cogitate Adversarial Collaboration (2023–2025)',
    tier: 'Expert',
    subfield: 'ncc-adversarial-collaborations',
    plainEnglishIntro:
      'Instead of letting rival camps cherry-pick their own favorite experiments, the Templeton Foundation got IIT and GNWT scientists to lock in exact opposing predictions *before* collecting data across fMRI, MEG, and intracranial electrodes—and both theories got hit by surprises.',
    definition:
      'A landmark multi-lab, pre-registered adversarial collaboration (Melloni, Mudrik, Pitts et al., 2023 preprint / 2025 Nature) testing competing predictions of IIT and GNWT across 256 subjects using fMRI, MEG, and intracranial EEG under task-relevant and task-irrelevant no-report viewing.',
    intuitiveAnalogy:
      'Two rival architects agreeing in front of neutral referees on the exact load-bearing tests a bridge must pass before pouring concrete—so neither can quietly move the goalposts after the test.',
    mechanism:
      'Cogitate tested three core predictions: (1) *Content decoding*: IIT predicted sustained stimulus-duration-matching decoding in posterior cortex; GNWT predicted transient PFC decoding at onset and offset. Result: sustained posterior decoding matched stimulus duration (favoring IIT), while PFC decoded category at onset *but failed to show predicted offset ignition* (challenging GNWT). (2) *Connectivity/Synchrony*: IIT predicted sustained inter-areal synchrony within posterior cortex; GNWT predicted transient fronto-posterior ignition. Result: IIT\'s sustained posterior synchrony failed to emerge as predicted, and PFC-posterior connectivity was transient/partial.',
    nuanceAndEdgeCases:
      'Cogitate did *not* crown a clear winner or refute either framework outright: proponents of both theories noted methodological caveats (e.g., gamma synchrony SNR in MEG vs. local laminar connections; task-irrelevant stimuli still engaging transient attention). Its deeper methodological triumph was proving adversarial pre-registration prevents hindsight bias.',
    argueAndTeachPlaybook:
      'Never misstate Cogitate as "IIT won" or "GNWT won." State the exact symmetric score: posterior *sustained content* favored IIT and hit GNWT\'s missing PFC offset ignition, while absent *sustained posterior synchrony* challenged IIT\'s connectivity claim.',
    researchFrontierGap:
      'Ongoing Templeton adversarial collaborations (including HOT vs. First-Order, RPT vs. GNWT, and Active Inference vs. IIT) now test how consciousness theories fare under sleep, anesthesia, and minimal-report intracranial perturbations.',
    linkedConceptIds: [
      'gnwt-frontoparietal-ignition',
      'posterior-hot-zone-iit',
      'no-report-paradigms',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-reduction-mechanisms'],
    primarySource: 'Cogitate Consortium (Oscar Ferrante, Lucia Melloni, Liad Mudrik, Michael Pitts et al.), "Adversarial Testing of Global Neuronal Workspace and Integrated Information Theories of Consciousness" (2023/2025, Nature)',
    recallAnchor: 'Cogitate score: Sustained posterior content = point to IIT; missing PFC offset = hit to GNWT; missing sustained posterior synchrony = hit to IIT.',
  },
  {
    id: 'fink-look-deeper-ncc',
    name: 'Fink\'s "Look Deeper" Critique & Phenomenal-Neural Isomorphism',
    tier: 'Expert',
    subfield: 'ncc-adversarial-collaborations',
    plainEnglishIntro:
      'Sascha Benjamin Fink argues neuroscientists often hunt for *generic* correlates ("brain region X lights up for redness"), ignoring that an experience\'s *structure*—like red being closer to orange than green—should map onto matching *structure* in the brain state itself.',
    definition:
      'Sascha Benjamin Fink\'s (2016) philosophical critique of standard NCC searches, arguing that moving beyond brute correlation requires "looking deeper" for *structural/relational isomorphisms* between phenomenal similarity spaces and neural activation spaces.',
    intuitiveAnalogy:
      'Finding a sticker labeled "Paris" on a locked box tells you nothing about Paris; finding an actual scale street-map inside whose distances match real Parisian streets gives structural explanation.',
    mechanism:
      'Standard Crick–Koch / Chalmers NCC definitions require only a minimal nomological correlation between neural state N and phenomenal state P. Fink shows this leaves us vulnerable to arbitrary correlation illusions and cannot distinguish true substrates from local readouts unless neural state transitions and representational geometry (e.g., neural color-similarity manifolds) mirror phenomenal similarity, intensity, and compositional topology.',
    nuanceAndEdgeCases:
      'Fink\'s structural-isomorphism demand bridges neurophilosophy with Representational Similarity Analysis (RSA) and Quality-Space Theory (Clark, Rosenthal), while leaving open whether isomorphism closes the Hard Problem or only refines Type-B / structural physicalism.',
    argueAndTeachPlaybook:
      'Combine Chalmers (2000) + Aru (2012) + Fink (2016) as a 3-stage NCC methodology upgrade: (1) isolate minimal sufficiency (Chalmers), (2) strip prerequisites & consequences (Aru), (3) require phenomenal-neural structural isomorphism (Fink).',
    researchFrontierGap:
      '2022–2026 computational consciousness research applies topological data analysis, category theory, and Gromov–Hausdorff structural alignment (Tsuchiya, Kleiner) to formalize Fink-style neural-phenomenal isomorphisms.',
    linkedConceptIds: [
      'content-vs-state-ncc',
      'ncc-prerequisites-vs-substrate-vs-consequences',
      'shea-varitel-representation',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-reduction-mechanisms'],
    primarySource: 'Sascha Benjamin Fink, "A Deeper Look at the Neural Correlates of Consciousness" (2016, Frontiers in Psychology)',
    recallAnchor: 'Fink: Don\'t just correlate brain spot N with quale Q; match phenomenal geometry to neural geometry.',
  },
  {
    id: 'neurophilosophy-of-pain-dual-matrix',
    name: 'Neurophilosophy of Pain: Dual Sensory–Affective Matrix',
    tier: 'Intermediate',
    subfield: 'ncc-adversarial-collaborations',
    plainEnglishIntro:
      'Pain is not a simple wire running from a stubbed toe to a "pain bell" in the brain. Neurobiology splits pain into two parallel pathways: one tells you *where and how sharp* it is (sensory), and another generates the *awful, get-me-out-of-here suffering* (affective), modulated top-down by spinal gates.',
    definition:
      'The neurophilosophical model of pain integrating Melzack and Wall\'s Gate Control / Neuromatrix Theory with the anatomical dissociation between the lateral sensory-discriminative system (VPL thalamus, S1/S2) and the medial affective-motivational system (dACC, anterior insula).',
    intuitiveAnalogy:
      'A fire alarm with two separate circuits: a GPS display showing "Kitchen, 400 degrees" (lateral sensory) and a piercing siren forcing evacuation (medial affective).',
    mechanism:
      'Nociceptors (A-delta fast sharp fibers, C slow dull fibers) synapse in spinal dorsal horn where descending brainstem pathways (PAG–RVM) gate transmission up or down—explaining placebo analgesia and battlefield painlessness. Ascending spinothalamic projections then bifurcate into lateral nuclei (location, intensity, quality) and medial/intralaminar nuclei feeding anterior insula and dorsal anterior cingulate cortex (unpleasantness/suffering).',
    nuanceAndEdgeCases:
      'Valerie Gray Hardcastle (*The Myth of Pain*, 1999) argues our folk concept of "pain" clumsily lumps together distinct evolutionary pain-processing and pain-inhibiting mechanisms—and clinical chronic pain often decouples peripheral tissue damage from central sensitization (nociplastic pain).',
    argueAndTeachPlaybook:
      'Show why "nociception = pain" fails in *both* directions: nociception without conscious awareness occurs under spinal reflex/anesthesia, while neuropathic/phantom pain occurs with zero peripheral nociceptor input.',
    researchFrontierGap:
      '2021–2026 translational pain neuroscience develops multivariate fMRI pain signatures (Wager\'s NPS vs. SIIPS) to decode nociceptive vs. affective-cognitive suffering while debating whether neuroimaging should ever override patient self-report in disability/legal contexts.',
    linkedConceptIds: [
      'pain-asymbolia-and-evaluativism',
      'neural-correlates-of-consciousness',
    ],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'mind-consciousness-qualia-self'],
    primarySource: 'Valerie Gray Hardcastle, The Myth of Pain (1999); Ronald Melzack & Patrick Wall (1965)',
    recallAnchor: 'Lateral (S1/S2) = where/sharp; Medial (dACC/Insula) = awful/suffering; PAG–RVM = spinal gate.',
  },
  {
    id: 'pain-asymbolia-and-evaluativism',
    name: 'Pain Asymbolia & Aydede\'s Evaluative/Perceptual Debates',
    tier: 'Advanced',
    subfield: 'ncc-adversarial-collaborations',
    plainEnglishIntro:
      'Patients with pain asymbolia feel pinpricks and recognize them as "pain," yet giggle or fail to pull their hand away because the sting no longer *bothers* them. Philosophers like Murat Aydede debate whether pain is a perceptual representation of tissue damage, an imperative command, or a hybrid evaluation.',
    definition:
      'The philosophical analysis of pain\'s dual nature prompted by pain asymbolia and morphine analgesia: contrasting Perceptual/Imperativist theories (Cutter & Tye, Klein) with Murat Aydede\'s psychofunctional/evaluativist account and IASP definition debates.',
    intuitiveAnalogy:
      'Seeing a bright red "LOW BATTERY" icon on your phone (sensory detection) without the phone actually throttling performance or chiming (affective motivation removed).',
    mechanism:
      'In pain asymbolia (posterior insular disconnection from limbic affective networks), lateral S1/S2 representation remains intact while anterior insula/cingulate affective valuation drops out. Aydede critiques pure externalist perceptualism (which says pain merely represents bodily damage like vision represents red) because pains are *introspectively authoritative* even in phantom limbs, and their *badness* seems intrinsic to the affective-evaluative phenomenology rather than an external physical property of tissue.',
    nuanceAndEdgeCases:
      'The International Association for the Study of Pain (IASP, 2020 update) defines pain as "an unpleasant sensory and emotional experience associated with, or resembling that associated with, actual or potential tissue damage"—carefully preserving subjectivity against purely nociceptive reductions.',
    argueAndTeachPlaybook:
      'Use pain asymbolia to refute naive representationalism ("pain is just perceiving damage"): asymbolics perceive damage accurately yet lack what makes pain *horrible*. Then contrast Aydede (sensory-affective psychofunctionalism) with Klein\'s pure imperativism.',
    researchFrontierGap:
      'Contemporary pain philosophy (2020–2026) examines chronic nociplastic pain, psychedelic pain decoupling, and whether AI/animal nociception without medial-affective circuitry warrants moral status.',
    linkedConceptIds: [
      'neurophilosophy-of-pain-dual-matrix',
      'barrett-constructed-emotion',
    ],
    linkedSuiteIds: ['mind-intentionality-representation', 'ai-ethics-responsibility-welfare'],
    primarySource: 'Murat Aydede, "Does the IASP Definition of Pain Need Updating?" (2019); Nikola Grahek (2007)',
    recallAnchor: 'Asymbolia separates sensory registration ("I feel the needle") from affective suffering ("I don\'t mind it").',
  },

  // --- SUBFIELD 2: Neuroscience of Free Will & Split-Brain (9 added + 2 base = 11) ---
  {
    id: 'free-wont-veto-window',
    name: 'Libet\'s "Free Won\'t" Conscious Veto Window',
    tier: 'Intermediate',
    subfield: 'neuroscience-free-will-splitbrain',
    plainEnglishIntro:
      'Even Benjamin Libet himself didn\'t claim we are helpless robots! Because conscious awareness of an urge (W-time) appears ~200 milliseconds before your muscles fire, Libet argued consciousness can still act as a bouncer at the door—vetoing an impulse ("free won\'t") before it turns into action.',
    definition:
      'Benjamin Libet\'s (1983, 1999) hypothesis that although unconscious brain processes (RP) initiate voluntary urges prior to conscious awareness (W-time at ~ -200 ms), conscious will retains a ~150–200 ms executive window prior to motor execution to *veto* or trigger the action.',
    intuitiveAnalogy:
      'An automatic spam filter queuing up draft emails unconsciously, while a human editor still has two-tenths of a second to hit "Cancel" before the "Send" button triggers.',
    mechanism:
      'Libet instructed subjects to prepare a wrist movement and then consciously abort it at ~100–200 ms before expected execution; the RP rose initially and then flattened/declined without EMG burst. Brass and Haggard (2007) later linked intentional inhibition to dorsal fronto-median cortex (dFMC).',
    nuanceAndEdgeCases:
      'Critics object that if the original urge required an unconscious precursor (RP), then *consciously deciding to veto* must itself have unconscious neural precursors—making "free won\'t" vulnerable to the exact same regress unless dualism or indeterminism is smuggled in (Kühn & Brass 2009; Mele 2009).',
    argueAndTeachPlaybook:
      'Point out the irony: Libet was actually a *dualistic interactionist* ("conscious mental field") trying to save moral responsibility via veto, whereas pop culture turned him into a hard determinist!',
    researchFrontierGap:
      'Schultze-Kraft et al. (2016, *PNAS*) found the true "point of no return" in real-time brain-computer-interface duel tasks lies around ~200 ms before movement onset—matching Libet\'s window even when subjects race against an RP decoder.',
    linkedConceptIds: [
      'libet-readiness-potential',
      'schurger-stochastic-accumulator',
      'mele-effective-intentions',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-self-psychiatry'],
    primarySource: 'Benjamin Libet, "Do We Have Free Will?" (1999, Journal of Consciousness Studies)',
    recallAnchor: 'Libet saved a 200 ms bouncer window ("free won\'t"), yet critics ask: doesn\'t a veto need neural precursors too?',
  },
  {
    id: 'haynes-soon-fmri-decoding',
    name: 'Haynes / Soon fMRI Unconscious Choice Decoding (7–10 Seconds Early)',
    tier: 'Intermediate',
    subfield: 'neuroscience-free-will-splitbrain',
    plainEnglishIntro:
      'Libet found half a second of neural lead-time; in 2008, Soon and Haynes used fMRI pattern-decoding to predict whether you will press left or right up to 7–10 seconds *before* you consciously decide—though only at ~60% accuracy, far from mind-reading certainty.',
    definition:
      'Chun Siong Soon, John-Dylan Haynes et al.\'s (2008, 2013) multivariate pattern analysis (MVPA) fMRI studies decoding arbitrary left/right button choices or addition/subtraction picks from frontopolar cortex (BA10) and precuneus/PCC up to 7–10 seconds before conscious decision awareness.',
    intuitiveAnalogy:
      'Looking at subtle morning cloud pressure and predicting with 60% accuracy whether someone will carry an umbrella that afternoon—meaningful statistical bias, not a 100% locked-in fate.',
    mechanism:
      'Subjects viewed a stream of letters every 500 ms and freely chose when to press a left or right button, reporting the letter visible at decision time. Linear SVM classifiers trained on spatial BOLD patterns in BA10 and precuneus predicted L vs. R choice ~60% accurately (50% chance) several seconds before motor cortex (SMA) preparation or conscious awareness.',
    nuanceAndEdgeCases:
      'Three fatal over-interpretations must be blocked: (1) 60% accuracy is *weak statistical bias* (40% error rate!), not causal determinism; (2) the task was completely *arbitrary* (zero reason to pick L over R); (3) weak carry-over biases or lingering prior-trial motor inclinations can nudge stochastic accumulators seconds ahead without constituting a settled "unconscious decision."',
    argueAndTeachPlaybook:
      'Ask any student claiming Haynes proved "the brain decides 10 seconds before you": "If a weather model predicts rain at 60% ten hours out, does that mean the clouds made a conscious decision—or that weak initial biases tilt a noisy process?"',
    researchFrontierGap:
      '2020–2026 decoding studies (Bode, Haynes, Maoz) examine whether early BA10 signals reflect residual trial-history biases, spontaneous fluctuations in stochastic accumulators, or genuine unconscious preference formation.',
    linkedConceptIds: [
      'libet-readiness-potential',
      'schurger-stochastic-accumulator',
      'maoz-arbitrary-vs-deliberative-picks',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self'],
    primarySource: 'Chun Siong Soon, Marcel Brass, Hans-Jochen Heinze & John-Dylan Haynes, "Unconscious Determinants of Free Decisions in the Human Brain" (2008, Nature Neuroscience)',
    recallAnchor: 'BA10 + precuneus predict arbitrary L/R choices ~7–10s early at ~60%—weak bias, NOT 100% fate.',
  },
  {
    id: 'mele-effective-intentions',
    name: 'Mele\'s Effective Intentions & Urge–Intention Distinction',
    tier: 'Advanced',
    subfield: 'neuroscience-free-will-splitbrain',
    plainEnglishIntro:
      'Philosopher Alfred Mele dismantled Libet-style anti-free-will arguments with a sharp conceptual scalpel: feeling an early *urge* or *readiness* at -550 ms is not the same as forming an *effective intention* ("I\'m going now!"), and picking between two identical buttons has almost nothing to do with moral deliberation.',
    definition:
      'Alfred Mele\'s (2009, 2014) philosophical critique of neuroscientific free-will skepticism, distinguishing unconscious neural *urges/preparatory inclinations* from *proximal and distal intentions*, and exposing the fallacy of generalizing from arbitrary "Buridan\'s ass" picking to reasoned moral agency.',
    intuitiveAnalogy:
      'Your stomach rumbling at 11:30 AM (an unconscious urge) does not mean your stomach already "decided" to order Thai food before you consciously chose lunch at 12:15 PM.',
    mechanism:
      'Mele targets three steps in Libet/Soon inferences: (1) RP at -550 ms correlates with an *urge* or low-level motor preparation (or Schurger noise), not an irreversible *proximal decision*—proven by the fact that subjects can abort or have RPs without acting; (2) W-time (~ -200 ms) is itself noisy and vulnerable to attention-shifting delays across a rotating clock; (3) real-world freedom relies on *distal intentions* formed through conscious deliberation over reasons ("I will vote tomorrow"), not unmotivated wrist flicks.',
    nuanceAndEdgeCases:
      'Mele remains neutral between libertarianism and compatibilism in *Effective Intentions* (2009), showing that *neither* view is threatened by RP latencies once neural preparation is separated from settled choice.',
    argueAndTeachPlaybook:
      'Use Mele\'s distinction whenever someone cites Libet: ask (a) was the -550 ms wave an *intention* or just a *bias/urge*, and (b) does flipping a coin with your wrist model moral responsibility?',
    researchFrontierGap:
      'Recent philosophical-neuroscientific collaborations (Mele, Mudrik, Maoz, Roskies) directly test Mele\'s arbitrary-vs.-deliberative prediction in EEG/intracranial setups, confirming that deliberative decisions behave starkly differently from Libet tasks.',
    linkedConceptIds: [
      'libet-readiness-potential',
      'schurger-stochastic-accumulator',
      'maoz-arbitrary-vs-deliberative-picks',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self'],
    primarySource: 'Alfred R. Mele, Effective Intentions: The Power of Conscious Will (2009)',
    recallAnchor: 'Mele: RP ≠ settled decision; urges ≠ intentions; arbitrary wrist flicks ≠ reasoned moral choice.',
  },
  {
    id: 'maoz-arbitrary-vs-deliberative-picks',
    name: 'Maoz et al.: Arbitrary Picks vs. Deliberative Choices',
    tier: 'Expert',
    subfield: 'neuroscience-free-will-splitbrain',
    plainEnglishIntro:
      'If you have zero reason to pick left vs. right, your brain has to break the tie using random noise (producing a Readiness Potential). Uri Maoz and colleagues tested *real meaningful choices*—donating $1,000 to real charities—and found the classic Readiness Potential *vanished*!',
    definition:
      'Uri Maoz, Gideon Yaffe, Christof Koch, and Liad Mudrik\'s (2019) empirical dissociation showing that the classic pre-movement Readiness Potential appears before *arbitrary* button presses yet is absent or flattened before *deliberate* value-laden decisions.',
    intuitiveAnalogy:
      'Spinning a roulette wheel when picking between two identical cans of soup (noise-driven RP) versus carefully comparing budgets when buying a house (reason-driven choice without noise accumulation).',
    mechanism:
      'Participants chose between two non-profit charities in two conditions: *Arbitrary* (both clicks donate equally regardless of button) vs. *Deliberate* (choosing which real charity receives $1,000 based on their prior preference ratings). While arbitrary picks replicated the classic negative RP ramp ~500–1000 ms pre-action, deliberate choices matched in motor output showed no significant RP—fitting Schurger\'s drift-diffusion prediction that value-weighted evidence, not random baseline drift, drives meaningful action.',
    nuanceAndEdgeCases:
      'Absent RP in deliberate choices does *not* prove immaterial dualism—deliberate choices still rely on neural value-comparison signals (vmPFC, dlPFC, striatum); rather, it proves the *specific Libet RP signature* is an artifact of unmotivated tie-breaking, not the universal signature of human decision-making.',
    argueAndTeachPlaybook:
      'Pair Schurger (2012) + Maoz (2019) as a decisive 1-2 empirical punch: Schurger explains *why* the RP looks like a ramp in arbitrary tasks (threshold-crossing noise), and Maoz shows *confirming empirical abolition* of RP when reasons actually matter.',
    researchFrontierGap:
      '2022–2026 extensions test ecological moral dilemmas, speed-accuracy trade-offs, and single-trial EEG/fMRI drift-diffusion modeling to map how conscious deliberation sets decision bounds and evidence weights.',
    linkedConceptIds: [
      'schurger-stochastic-accumulator',
      'mele-effective-intentions',
      'libet-readiness-potential',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-self-psychiatry'],
    primarySource: 'Uri Maoz, Gideon Yaffe, Christof Koch & Liad Mudrik, "Neural Precursors of Decisions That Matter" (2019, eLife)',
    recallAnchor: 'Arbitrary tie-breaks show the RP; meaningful $1,000 charity choices erase the RP.',
  },
  {
    id: 'split-brain-corpus-callosotomy',
    name: 'Split-Brain Syndrome & Hemispheric Lateralization',
    tier: 'Basic',
    subfield: 'neuroscience-free-will-splitbrain',
    plainEnglishIntro:
      'When surgeons sever the corpus callosum to stop severe epilepsy, each half of the brain stops getting direct visual/tactile updates from the other. Flash a word only to the right brain (mute!) and the left brain (talker!) says "I saw nothing"—even while the left hand reaches out and grabs the object!',
    definition:
      'The neuropsychological dissociation observed after surgical corpus callosotomy (Sperry, Bogen, Gazzaniga), in which lateralized visual/tactile inputs remain trapped within one hemisphere—allowing verbal report only from the language-dominant left hemisphere while the right hemisphere guides left-hand actions.',
    intuitiveAnalogy:
      'Cutting the fiber-optic bridge between two air-traffic control towers sharing one runway: the west tower controls the left gate silently, the east tower talks on the radio, and neither sees the other\'s radar screen.',
    mechanism:
      'Because optic chiasm fibers decussate contralaterally, stimuli flashed briefly (<150 ms, preventing eye saccades) to the Right Visual Field (RVF) project to the Left Hemisphere (LH, speech-capable in most right-handers); stimuli in the Left Visual Field (LVF) project to the Right Hemisphere (RH, controlling the left hand). Without callosal transfer, the patient verbally denies seeing LVF items yet accurately points to or draws them with the left hand.',
    nuanceAndEdgeCases:
      'Subcortical structures (brainstem, superior colliculus, anterior commissure if spared) remain intact, allowing coarse emotional arousal, bilateral orientation, and cross-cueing strategies (e.g., frowning or clearing one\'s throat to tip off the opposite hemisphere) in everyday life.',
    argueAndTeachPlaybook:
      'Always emphasize *brief tachistoscopic flashes (<150 ms)*: in normal daily life, split-brain patients scan eyes freely across scenes so both hemispheres see everything and appear completely ordinary.',
    researchFrontierGap:
      'Modern diffusion-tractography and resting-state fMRI reveal persistent interhemispheric functional connectivity via subcortical loops, prompting major revisions to classic "two fully isolated brains" textbook diagrams.',
    linkedConceptIds: [
      'gazzaniga-left-hemisphere-interpreter',
      'nagel-brain-bisection-unity',
      'bayne-switch-model-partial-unity',
      'pinto-divided-perception-undivided-agency',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-self-psychiatry'],
    primarySource: 'Roger W. Sperry, "Some Effects of Disconnecting the Cerebral Hemispheres" (1982, Science, Nobel Lecture)',
    recallAnchor: 'LVF → RH (mute, left hand); RVF → LH (speech, right hand); tachistoscope prevents saccade sharing.',
  },
  {
    id: 'gazzaniga-left-hemisphere-interpreter',
    name: 'Gazzaniga\'s Left-Hemisphere Interpreter & Confabulation',
    tier: 'Intermediate',
    subfield: 'neuroscience-free-will-splitbrain',
    plainEnglishIntro:
      'In Gazzaniga\'s famous experiment, the right brain saw a snow scene and made the left hand pick a snow shovel—while the left brain only saw a chicken claw. Asked why he picked the shovel, the patient smoothly invented: "Oh, you need a shovel to clean out the chicken shed!" Your talking brain makes up stories rather than admit it doesn\'t know.',
    definition:
      'Michael Gazzaniga\'s model of a specialized left-hemisphere inference module ("the Interpreter") that continuously constructs coherent post-hoc narratives to rationalize behaviors, emotions, and autonomic shifts whose true neural causes are inaccessible to verbal awareness.',
    intuitiveAnalogy:
      'A corporate PR spokesperson who never attended the engineering meeting, yet immediately invents a confident, plausible story to explain why the factory just shipped a new product.',
    mechanism:
      'When the mute right hemisphere executes an emotional reaction (e.g., laughing at an embarrassing LVF image) or motor choice (picking a shovel for a snow scene), the left hemisphere observes the bodily outcome without access to the right-hemisphere stimulus. Rather than reporting ignorance, the LH Interpreter synthesizes available RVF/contextual cues into a seamless first-person reason.',
    nuanceAndEdgeCases:
      'Interpreter confabulation is *not* lying (the patient genuinely believes the fabricated reason) and illuminates intact-brain phenomena like Nisbett & Wilson\'s (1977) introspection illusion—showing conscious reasons are often post-hoc reconstructions rather than transparent causal readouts.',
    argueAndTeachPlaybook:
      'Connect Gazzaniga\'s Interpreter directly to Libet/Nisbett–Wilson and De Brigard/Robins confabulation: human verbal introspection treats coherence as truth even when causal access is broken.',
    researchFrontierGap:
      'Contemporary dual-process and predictive-processing accounts reinterpret the Interpreter as a left-lateralized narrative generative model optimizing high-level self-consistency under missing sensory evidence.',
    linkedConceptIds: [
      'split-brain-corpus-callosotomy',
      'misremembering-vs-confabulation',
      'nagel-brain-bisection-unity',
    ],
    linkedSuiteIds: ['neuro-self-psychiatry', 'mind-consciousness-qualia-self'],
    primarySource: 'Michael S. Gazzaniga, "The Split Brain Revisited" (1998, Scientific American)',
    recallAnchor: 'Chicken claw + snow shovel → "To clean the chicken shed": LH confabulates coherence when blind to RH causes.',
  },
  {
    id: 'nagel-brain-bisection-unity',
    name: 'Nagel: Brain Bisection & Indeterminacy of Mind-Counting',
    tier: 'Advanced',
    subfield: 'neuroscience-free-will-splitbrain',
    plainEnglishIntro:
      'How many minds live inside a split-brain patient? One? Two? Thomas Nagel argued in 1971 that *neither* answer works cleanly: our ordinary folk concept of "a single unified mind" assumes brain integration that breaks down under bisection, exposing the concept\'s built-in limits.',
    definition:
      'Thomas Nagel\'s (1971) philosophical thesis in "Brain Bisection and the Unity of Consciousness" that split-brain patients resist any determinate numerical count ("one mind" or "two minds"), revealing that ordinary unity of consciousness is an empirical illusion constructed from coordinated biological subsystems.',
    intuitiveAnalogy:
      'Asking whether a conjoined twin sharing half a heart and two brains is "strictly one person or strictly two": everyday counting rules assume clean separation or clean fusion and break down in the middle.',
    mechanism:
      'Nagel runs through every candidate count: saying *one* mind fails because two mutually insulated experiential streams react inconsistently in tachistoscopic trials; saying *two* minds fails because outside the lab the patient acts as one smoothly integrated person with subcortical emotional/attentional unity. Therefore, there is no determinate whole number of conscious subjects—and even "normal" unity may merely be tighter coordination among quasi-independent modules.',
    nuanceAndEdgeCases:
      'Nagel uses split-brain indeterminacy to anticipate Parfitian reductionism: if ordinary "one-mind" unity can fray smoothly at the seams, the Cartesian ego ("one indivisible soul per person") collapses.',
    argueAndTeachPlaybook:
      'Contrast Nagel (1971: indeterminate count, neither 1 nor 2) with Sperry/Puccetti (2 minds) and Bayne (1 mind switching between hemispheres). Every split-brain question tests which of these four positions fits the evidence.',
    researchFrontierGap:
      'Recent debates (Schechter 2018 *Self-Consciousness and Split Brains*; Volz & Gazzaniga) revisit whether right-hemisphere self-awareness sustains a genuine second subject or sub-personal agency without full reflective self-model.',
    linkedConceptIds: [
      'split-brain-corpus-callosotomy',
      'bayne-switch-model-partial-unity',
      'pinto-divided-perception-undivided-agency',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-self-psychiatry'],
    primarySource: 'Thomas Nagel, "Brain Bisection and the Unity of Consciousness" (1971, Synthese)',
    recallAnchor: 'Nagel (1971): Split brains yield neither cleanly 1 nor cleanly 2 minds—exposing folk "unity" as fragile coordination.',
  },
  {
    id: 'bayne-switch-model-partial-unity',
    name: 'Tim Bayne\'s Switch Model & Partial Unity',
    tier: 'Expert',
    subfield: 'neuroscience-free-will-splitbrain',
    plainEnglishIntro:
      'Instead of two trapped people inside one skull, Tim Bayne proposed *one* conscious spotlight that rapidly switches back and forth between the left and right hemispheres—meaning the patient is only ever conscious in one hemisphere at a time, preserving single-subject unity.',
    definition:
      'Tim Bayne\'s (2008, 2010) "Switch Model" of split-brain consciousness, defending phenomenal unity (one conscious subject per organism) by proposing that subcortical attentional/Workspace mechanisms toggle consciousness serially between left and right hemispheres rather than splitting it into two simultaneous streams.',
    intuitiveAnalogy:
      'A single spotlight operator illuminating the left stage during one beat and the right stage the next beat—only one stage is ever lit at a given instant, even though neither stage talks directly to the other.',
    mechanism:
      'While Two-Stream models hold that LH and RH generate simultaneous co-conscious phenomenal fields that fail to co-integrate, Bayne notes patients never cleanly demonstrate *simultaneous* dual conscious execution of demanding tasks; subcortical brainstem/thalamic attention hubs act as a single bottleneck switching global availability between hemispheres.',
    nuanceAndEdgeCases:
      'Critics (Elizabeth Schechter, Ned Block) object that forced-choice simultaneous tachistoscopic dual-tasking—where both hands respond concurrently to independent lateralized cues—strains a purely serial switch unless switching occurs faster than ~100 ms, and contrast Bayne\'s *Switch Model* with *Partial Unity* (overlapping co-conscious sub-fields without full transitivity).',
    argueAndTeachPlaybook:
      'Map the four split-brain unity theories cleanly: Two-Minds (Sperry/Puccetti), Indeterminate/Breakdown (Nagel), Serial Switch / Single-Subject (Bayne), and Divided Perception / Undivided Agency (Pinto et al. 2017).',
    researchFrontierGap:
      '2017–2025 empirical tests by Pinto, de Haan, and Schechter probe whether split-brain patients can process *two independent lateralized conscious tasks simultaneously* without switching costs, directly adjudicating Bayne vs. Two-Streams.',
    linkedConceptIds: [
      'nagel-brain-bisection-unity',
      'pinto-divided-perception-undivided-agency',
      'split-brain-corpus-callosotomy',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self'],
    primarySource: 'Tim Bayne, The Unity of Consciousness (2010, Oxford University Press), Ch. 9',
    recallAnchor: 'Bayne\'s Switch Model: 1 subject, 1 subcortical attentional spotlight toggling between disconnected hemispheres.',
  },
  {
    id: 'pinto-divided-perception-undivided-agency',
    name: 'Pinto et al. (2017): Divided Perception, Undivided Consciousness',
    tier: 'Expert',
    subfield: 'neuroscience-free-will-splitbrain',
    plainEnglishIntro:
      'For decades textbooks claimed split-brain patients only report left-field items with their left hand and right-field items verbally. In 2017, Yair Pinto, Edward de Haan, and Victor Lamme shocked the field: patients could actually respond to stimuli anywhere in space using *either* hand or speech—perception was split, yet *conscious agency* stayed unified!',
    definition:
      'Pinto et al.\'s (2017, *Brain*) empirical revision of classical split-brain doctrine, demonstrating that while callosotomy patients cannot *compare* features across the vertical midline (divided perception), they can accurately detect, localize, and report stimuli from *both* visual hemifields via *either* response effector (undivided consciousness/agency).',
    intuitiveAnalogy:
      'Two separate security cameras that can no longer compare pixels side-by-side across the hallway, yet both feed into one unified control desk that can press any alarm button or make any announcement.',
    mechanism:
      'Using rigorous eye-tracking and forced-choice psychophysics in two complete callosotomy patients, Pinto et al. confirmed classic failure on *cross-midline comparison* ("Are the left and right shapes identical?"), yet showed patients accurately responded verbally *and* with both left and right hands to single items in either LVF or RVF—contradicting textbook claims that LVF stimuli are trapped inside an isolated silent RH agent.',
    nuanceAndEdgeCases:
      'Follow-up debates (Volz & Gazzaniga 2017; Pinto et al. 2020) weigh whether spared subcortical pathways (collicular/thalamic broadcasting) unify action selection or whether subtle behavioral cross-cueing accounts for partial transfer—yet even Gazzaniga\'s camp acknowledged cross-midline *comparison* fails while *agency* resists strict dualism.',
    argueAndTeachPlaybook:
      'Use Pinto et al. (2017) as the crucial 21st-century update on Sperry/Gazzaniga: never claim "split-brain patients can never verbally report LVF items under modern psychophysics"—distinguish *cross-hemifield comparison failure* (yes) from *response-effector unity* (preserved).',
    researchFrontierGap:
      '2020–2026 research (de Haan, Pinto, Corballis, Schechter) maps how subcortical routes unite executive response selection despite severed cortical visual integration, challenging both strict Two-Minds and simple Switch models.',
    linkedConceptIds: [
      'split-brain-corpus-callosotomy',
      'bayne-switch-model-partial-unity',
      'nagel-brain-bisection-unity',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-self-psychiatry'],
    primarySource: 'Yair Pinto, Victor A. F. Lamme, Edward H. F. de Haan et al., "Split Brain: Divided Perception but Undivided Consciousness" (2017, Brain)',
    recallAnchor: 'Pinto (2017): Cross-midline comparison fails (divided perception), yet either hand or speech can report either field (undivided agency).',
  },

  // --- SUBFIELD 3: Neural Representation, Engrams, Memory & Emotion (9 added + 2 base = 11) ---
  {
    id: 'engram-ecphory-lashley',
    name: 'Memory Engrams, Semon\'s Ecphory & Lashley\'s Search',
    tier: 'Basic',
    subfield: 'neural-representation-memory',
    plainEnglishIntro:
      'When you learn something, the brain must leave some physical footprint behind—Richard Semon called that footprint an *engram*, and the cue waking it up *ecphory*. Karl Lashley spent 30 years slicing rat brains trying to find one localized memory spot and failed, concluding memories are spread out across cortex.',
    definition:
      'The foundational conceptual and experimental arc of memory traces: Richard Semon\'s (1904) *engram* (enduring physical neural alteration) and *ecphory* (cue-triggered retrieval), followed by Karl Lashley\'s (1950) lesion experiments yielding the principles of *mass action* and *equipotentiality*.',
    intuitiveAnalogy:
      'Carving grooves in wax (the engram) vs. dropping the needle back into the groove (ecphory)—except Lashley found the memory wasn\'t on one single track, behaving more like a distributed hologram.',
    mechanism:
      'Lashley trained rats in mazes and systematically lesioned different cortical regions; maze impairment scaled with *total volume* of cortex removed (*mass action*) rather than *which specific cortical patch* was excised (*equipotentiality*), leading him to conclude famously that "learning just is not possible" under simple localized reflex-arc localization.',
    nuanceAndEdgeCases:
      'Lashley\'s mistake was not that engrams are mythical, but that he used multi-modal maze tasks (combining vision, smell, proprioception) and massive blunt lesions rather than cell-type-specific molecular tagging—whereas Hebbian cell assemblies distributed *across* sparse hippocampal-cortical ensembles unify localization with distribution.',
    argueAndTeachPlaybook:
      'Explain why Lashley missed the engram: he looked for a single monolithic "maze spot" in cortex with a scalpel, missing *sparse, distributed Hebbian cell assemblies* across hippocampus and neocortex.',
    researchFrontierGap:
      'Contemporary engram biology bridges Semon\'s prescient terminology with systems consolidation, tracking how hippocampal engrams mature into distributed neocortical ensembles over weeks.',
    linkedConceptIds: [
      'tonegawa-optogenetic-engrams',
      'robins-causal-preservationism',
      'memory-simulationism-de-brigard',
    ],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'cogsci-computation-dynamics'],
    primarySource: 'Karl S. Lashley, "In Search of the Engram" (1950); Richard Semon, Die Mneme (1904)',
    recallAnchor: 'Semon coined engram + ecphory; Lashley\'s blunt lesions missed sparse distributed cell assemblies.',
  },
  {
    id: 'tonegawa-optogenetic-engrams',
    name: 'Tonegawa & Josselyn: Optogenetic Engrams & False-Memory Implantation',
    tier: 'Intermediate',
    subfield: 'neural-representation-memory',
    plainEnglishIntro:
      'Using light-sensitive proteins (optogenetics), Susumu Tonegawa\'s lab literally tagged the exact neurons active when a mouse learned a fearful room—and later shined blue light onto those same cells in a completely safe room, making the mouse freeze in fear, or even planting a *false memory* of shock in a safe cage!',
    definition:
      'Experimental causal confirmation of physical memory engrams (Liu, Ramirez, Tonegawa 2012/2013; Josselyn & Tonegawa 2020) using activity-dependent immediate-early-gene (c-Fos) optogenetic tagging to satisfy necessity, sufficiency, and artificial false-memory induction criteria.',
    intuitiveAnalogy:
      'Putting fluorescent dye into only the specific piano keys played during a song, then attaching tiny lasers to those keys so shining light replays the exact chord—even mixing it into a brand-new context to fabricate a false song.',
    mechanism:
      'In transgenic mice, neurons firing during contextual fear conditioning express Channelrhodopsin-2 (ChR2) via c-Fos promoters. Shining 473 nm light into hippocampal dentate gyrus (DG) reactivates the tagged ensemble in a neutral box, driving freezing (*sufficiency*); silencing it blocks recall (*necessity*); reactivating Context-A engram cells *during* a footshock in Context-B creates a genuine behavioral *false memory* of being shocked in Context-A.',
    nuanceAndEdgeCases:
      'Optogenetic engrams do *not* vindicate naive "tape-recorder" realism: artificial blue-light stimulation reactivates a bare-bones physical scaffold (*index*), whereas real episodic retrieval dynamically integrates current context and reconstructs details—explaining how easily Tonegawa could fuse a Context-A trace with a Context-B shock!',
    argueAndTeachPlaybook:
      'Use Tonegawa\'s false-memory experiment (Ramirez et al. 2013) to bridge neuroscience and philosophy of memory: it simultaneously proves *causal engram traces exist* (supporting Robins) *and* shows how trace reactivation mixes across contexts (illuminating constructive distortion).',
    researchFrontierGap:
      '2021–2026 engram research tracks "silent engrams" in Alzheimer\'s/infantile amnesia, representational drift across weeks, and whether sub-cellular dendritic spine clusters or whole-cell ensembles carry specific content.',
    linkedConceptIds: [
      'engram-ecphory-lashley',
      'robins-causal-preservationism',
      'misremembering-vs-confabulation',
    ],
    linkedSuiteIds: ['neuro-reduction-mechanisms', 'mind-intentionality-representation'],
    primarySource: 'Sheena A. Josselyn & Susumu Tonegawa, "Memory Engrams: Recalling the Past and Imagining the Future" (2020, Science)',
    recallAnchor: 'c-Fos + ChR2 tags engram cells: laser triggers recall, ablation blocks it, pairing creates false memories.',
  },
  {
    id: 'memory-simulationism-de-brigard',
    name: 'Felipe De Brigard: Memory Simulationism & Counterfactual Construction',
    tier: 'Advanced',
    subfield: 'neural-representation-memory',
    plainEnglishIntro:
      'Memory isn\'t an archive of old MP4 video files sitting in your skull. Felipe De Brigard argues remembering the past is actually the exact same brain machinery you use to *imagine the future* or *picture "what might have happened"*—a constructive simulation network.',
    definition:
      'Felipe De Brigard\'s (2014) Memory Simulationism, holding that episodic remembering is not retrieval of preserved stored representations, but a species of *episodic counterfactual simulation* run by a unified constructive hippocampal–default-mode network.',
    intuitiveAnalogy:
      'A theater troupe improvising a historical scene each night using loose notes and current props—rather than playing back a preserved film reel.',
    mechanism:
      'Drawing on Schacter and Addis\'s Constructive Episodic Simulation Hypothesis and fMRI overlap in the core default-mode network (hippocampus, mPFC, PCC/precuneus) during remembering, imagining future events, and counterfactual thinking ("what if I had caught the train?"), De Brigard argues memory\'s adaptive function is not literal archival accuracy, but flexible *simulation of possible pasts, presents, and futures*.',
    nuanceAndEdgeCases:
      'Simulationism faces sharp pushback from Causal Preservationists (Robins, Bernecker): if remembering is just reliable simulation aimed at the past, what prevents an accidentally accurate hallucination—or a vivid simulation of a twin event—from counting as genuine remembering without a causal link to the original experience?',
    argueAndTeachPlaybook:
      'Frame the core philosophical clash: De Brigard & Michaelian drop the *causal-trace requirement* (treating remembering as reliable past-directed simulation), whereas Robins insists removing the causal engram collapses the boundary between *misremembering* and *confabulation*.',
    researchFrontierGap:
      '2022–2026 debates investigate hybrid "trace-constrained simulationism" (Andonovski, Werning) combining Tonegawa-style sparse hippocampal indices with generative neocortical scene reconstruction.',
    linkedConceptIds: [
      'robins-causal-preservationism',
      'misremembering-vs-confabulation',
      'tonegawa-optogenetic-engrams',
    ],
    linkedSuiteIds: ['cogsci-4e-predictive', 'mind-intentionality-representation'],
    primarySource: 'Felipe De Brigard, "Is Memory for Remembering? Recollection as a Form of Episodic Hypothetical Thinking" (2014, Synthese)',
    recallAnchor: 'De Brigard: Episodic memory = one mode of counterfactual/future simulation on the same DMN machinery.',
  },
  {
    id: 'robins-causal-preservationism',
    name: 'Sarah Robins: Causal Preservationism & Memory Traces',
    tier: 'Expert',
    subfield: 'neural-representation-memory',
    plainEnglishIntro:
      'If memory is pure constructive improvisation with zero preserved trace, then how can you ever *misremember* your own wedding (getting the cake color wrong) instead of *making up* a fake event out of thin air? Sarah Robins proves we still need causal physical traces to keep that distinction alive.',
    definition:
      'Sarah K. Robins\' (2016, 2020) Causal Preservationist account of memory, defending the necessity of a continuous causal memory trace (engram) linking an original experience to present retrieval in order to distinguish genuine remembering and *misremembering* from *confabulation*.',
    intuitiveAnalogy:
      'Restoring a damaged 1920s photograph with guesswork paint (*misremembering*—still anchored to the real original negative) versus painting an invented portrait from scratch (*confabulation*—no original negative).',
    mechanism:
      'Robins analyzes standard false-memory paradigms (like the Deese–Roediger–McDermott [DRM] list where subjects study *bed, rest, awake, tired* and falsely "remember" *sleep*). Unlike pure confabulators, DRM subjects actually retained a causal engram from studying the list that got warped during reconstruction—showing *misremembering* is a hybrid state possessing retained information yet failing accuracy, an impossibility if memory lacks causal traces.',
    nuanceAndEdgeCases:
      'Robins does *not* regress to naive "wax-tablet video archive" memory: she fully accepts that retrieval is heavily constructive and error-prone, arguing *against* pure Simulationism only that constructive simulation must be anchored by a retained causal trace (matching Tonegawa\'s engram biology) to remain memory.',
    argueAndTeachPlaybook:
      'Remember Robins\' surgical test case: *DRM misremembering* vs. *clinical confabulation*. Ask a simulationist: "If no causal trace is needed for memory, why isn\'t confabulating a vivid, accidentally true guess identical to remembering?"',
    researchFrontierGap:
      'Current philosophy of memory (2020–2026) tests Robins\' trace-constraint against semantic-engram drift, memory-reconsolidation edits (where updating a trace blurs original causal boundaries), and generative AI "hallucinations" vs. human confabulation.',
    linkedConceptIds: [
      'misremembering-vs-confabulation',
      'memory-simulationism-de-brigard',
      'tonegawa-optogenetic-engrams',
    ],
    linkedSuiteIds: ['mind-intentionality-representation', 'neuro-self-psychiatry'],
    primarySource: 'Sarah K. Robins, "Misremembering" (2016, Philosophical Psychology) & "Memory Traces" (2020)',
    recallAnchor: 'Robins: Misremembering needs a retained causal trace gone awry; pure Simulationism loses the line to confabulation.',
  },
  {
    id: 'misremembering-vs-confabulation',
    name: 'Misremembering vs. Confabulation (Taxonomy of Memory Errors)',
    tier: 'Intermediate',
    subfield: 'neural-representation-memory',
    plainEnglishIntro:
      'Getting a detail wrong about a party you actually attended is *misremembering*. Vividly "recalling" an event you never lived—or fabricating a confident backstory after brain injury without knowing you\'re inventing it—is *confabulation*.',
    definition:
      'The neurophilosophical distinction between *misremembering* (inaccurate retrieval causally anchored in a retained trace of a real past experience, e.g., DRM intrusions or Loftus misinformation distortions) and *confabulation* (sincere, unmonitored fabrication of false memory/reasons lacking a relevant causal trace, e.g., Korsakoff\'s syndrome or split-brain rationalization).',
    intuitiveAnalogy:
      'Misreading a smudged handwritten recipe (*misremembering*) vs. making up ingredients out of thin air when the page is blank (*confabulation*).',
    mechanism:
      'In misremembering (DRM or Elizabeth Loftus\'s post-event misinformation), hippocampal-cortical pattern completion blends an authentic engram with schematic expectations. In neurological confabulation (e.g., Korsakoff\'s mammillary-thalamic damage or anterior communicating artery aneurysms affecting vmPFC reality-monitoring), patients generate false autobiographical claims due to defective source/reality monitoring without any intent to deceive.',
    nuanceAndEdgeCases:
      'In *relearning* or *cryptomnesia* (forgetting you heard a melody before and thinking you composed it), you have a causal trace *without* recognizing its mnemonic origin; in *spontaneous confabulation*, patients act on fabricated memories (e.g., packing bags for a non-existent meeting).',
    argueAndTeachPlaybook:
      'Build a 2x2 diagnostic grid: Causal Trace Present + Accurate = Remembering; Trace Present + Distorted = Misremembering; No Trace + Sincere Fabrication = Confabulation; No Trace + Deliberate Lie = Deception.',
    researchFrontierGap:
      '2023–2026 comparative work contrasts human vmPFC confabulation with LLM "hallucination"—noting that while both optimize plausibility without source verification, human confabulation tracks motivational self-coherence (Gazzaniga/Turnbull) rather than token likelihood alone.',
    linkedConceptIds: [
      'robins-causal-preservationism',
      'gazzaniga-left-hemisphere-interpreter',
      'memory-simulationism-de-brigard',
    ],
    linkedSuiteIds: ['neuro-self-psychiatry', 'ai-foundations-semantics'],
    primarySource: 'Sarah K. Robins, "Misremembering" (2016); William Hirstein, Brain Fiction (2005)',
    recallAnchor: '2x2 rule: Trace + Accurate = Recall; Trace + Error = Misremembering; No Trace + Sincere = Confabulation.',
  },
  {
    id: 'barrett-constructed-emotion',
    name: 'Barrett\'s Theory of Constructed Emotion (TCE)',
    tier: 'Intermediate',
    subfield: 'neural-representation-memory',
    plainEnglishIntro:
      'Lisa Feldman Barrett flips the classic story of emotion upside down: there is no hardwired "anger circuit" or universal scowl face stamped in DNA. Instead, your brain predicts what your racing heart and tight stomach mean *right now* using learned emotion concepts—constructing anger, fear, or excitement on the fly.',
    definition:
      'Lisa Feldman Barrett\'s (2017) predictive-processing theory holding that emotions are not innate, modular neural reflexes ("fingerprints"), but *ad hoc* conceptual categorizations constructed by domain-general interoceptive and default-mode/salience networks to make meaning of bodily core affect and guide allostasis.',
    intuitiveAnalogy:
      'Baking bread: there is no tiny pre-formed "croissant module" inside flour, yeast, and butter—different recipes (concepts) combine the same basic biological ingredients (core affect + context) into distinct emotional experiences.',
    mechanism:
      'Drawing on predictive coding, the brain continuously issues interoceptive predictions to regulate allostasis (energy budgeting). Ascending visceral feedback produces low-dimensional *core affect* (valence + arousal). Rather than triggering a dedicated "fear center," the brain compares core affect + external context against past conceptual prototypes (culture/language-shaped emotion categories) to categorize the state as "dread before a talk" vs. "thrill on a roller coaster."',
    nuanceAndEdgeCases:
      'Common caricature warning: Barrett does *not* claim emotions are "fake," "purely social," or "brain-free." Core affect, autonomic shifts, and predictive allostatic circuitry are 100% biological—what she denies is *one-to-one neural/facial essentialism* (e.g., that every instance of anger shares one dedicated amygdala fingerprint).',
    argueAndTeachPlaybook:
      'Use Barrett\'s "population thinking" (inspired by Darwin): "anger" is not a single biological essence like gold (Au), but a variable *category of diverse brain-body instances* suited to different situations (hot yelling anger vs. cold silent withdrawal).',
    researchFrontierGap:
      '2020–2026 neuroimaging tests multivariate pattern variation across contexts (Barrett vs. Kragel/Wager) to determine whether pattern-classifiers reflect shared core dimensions (valence/arousal) or genuine category-specific neural manifolds.',
    linkedConceptIds: [
      'core-affect-interoception-allostasis',
      'ekman-panksepp-basic-affective-circuits',
      'damasio-somatic-marker-interoception',
    ],
    linkedSuiteIds: ['cogsci-4e-predictive', 'neuro-self-psychiatry'],
    primarySource: 'Lisa Feldman Barrett, How Emotions Are Made (2017) & "The Theory of Constructed Emotion" (2017, SCAN)',
    recallAnchor: 'No single neural/facial fingerprint for "anger": brain predicts allostasis and categorizes core affect via concepts.',
  },
  {
    id: 'core-affect-interoception-allostasis',
    name: 'Core Affect, Interoception & Predictive Allostasis',
    tier: 'Advanced',
    subfield: 'neural-representation-memory',
    plainEnglishIntro:
      'Before your brain decides whether you feel "anxious" or "hangry," it continuously monitors your internal body budget—heart rate, gut tension, breath, glucose. *Interoception* is sensing that inner state, *core affect* is its simple pleasant/unpleasant + calm/wired summary, and *allostasis* is predicting what your body will need next.',
    definition:
      'The three interlocking physiological pillars of constructed-emotion and predictive-interoception models: *allostasis* (anticipatory regulation of metabolic energy budgets), *interoception* (cortical sensing of internal visceral states via insula/ACC), and *core affect* (the continuous two-dimensional summary of valence and arousal).',
    intuitiveAnalogy:
      'A smart thermostat and battery manager checking fuel levels and upcoming hills (*allostasis*), reading internal sensors (*interoception*), and displaying a simple green/red power bar (*core affect*).',
    mechanism:
      'Agranular visceromotor cortices (anterior insula, anterior cingulate cortex, orbitofrontal cortex) send descending allostatic predictions to brainstem/autonomic nuclei *and* receive ascending vagal/lamina-I spinothalamic interoceptive prediction errors. Conscious core affect emerges as a low-dimensional barometer of predicted metabolic efficiency—explaining why sleep deprivation or inflammation directly biases mood and perception.',
    nuanceAndEdgeCases:
      'Interoceptive accuracy (how well you count your heartbeats) dissociates from interoceptive sensibility (how confident you feel about body awareness)—a distinction crucial to Sarah Garfinkel and Anil Seth\'s psychiatric models of anxiety and depersonalization.',
    argueAndTeachPlaybook:
      'Explain why Barrett calls allostasis the brain\'s *primary job*: your brain didn\'t evolve to think abstract philosophy first; it evolved to keep a moving body metabolically solvent—and emotions are predictive body-budgeting tools.',
    researchFrontierGap:
      '2022–2026 clinical work tracks Heartbeat-Evoked Potentials (HEPs) and insula prediction errors in depression, panic disorder, and functional neurological disorders.',
    linkedConceptIds: [
      'barrett-constructed-emotion',
      'damasio-somatic-marker-interoception',
      'pain-asymbolia-and-evaluativism',
    ],
    linkedSuiteIds: ['cogsci-4e-predictive', 'neuro-self-psychiatry'],
    primarySource: 'Lisa Feldman Barrett & W. Kyle Simmons, "Interoceptive Predictions in the Brain" (2015, Nature Reviews Neuroscience)',
    recallAnchor: 'Allostasis (predictive body budgeting) + Interoception (visceral sensing) → Core Affect (valence + arousal).',
  },
  {
    id: 'ekman-panksepp-basic-affective-circuits',
    name: 'Ekman & Panksepp: Basic Emotions & Subcortical Affective Circuits',
    tier: 'Basic',
    subfield: 'neural-representation-memory',
    plainEnglishIntro:
      'In direct opposition to Barrett, Paul Ekman argued human faces share six universal evolved expressions, while neuroscientist Jaak Panksepp mapped seven deep mammalian subcortical circuits—like SEEKING, RAGE, FEAR, and PLAY—that fire identically in rats and humans when electrically stimulated.',
    definition:
      'Classical evolutionary-modular views of emotion: Paul Ekman\'s Basic Emotion Theory (universally recognized facial affect programs for anger, fear, disgust, sadness, happiness, surprise) and Jaak Panksepp\'s Affective Neuroscience (seven conserved subcortical neural networks—SEEKING, RAGE, FEAR, LUST, CARE, PANIC/GRIEF, PLAY).',
    intuitiveAnalogy:
      'Pre-installed hardware apps on every mammal\'s brain: press the right subcortical button (e.g., periaqueductal gray or medial hypothalamus) and the animal runs a conserved rage, fear, or play routine.',
    mechanism:
      'Panksepp used deep-brain electrical stimulation and pharmacology in mammals to argue that primary-process *raw affective feelings* originate in evolutionarily ancient subcortical structures (PAG, ventral striatum, medial amygdala, bed nucleus of stria terminalis), independent of neocortex—citing decorticate animals and hydranencephalic children who still display clear joy, distress, and anger.',
    nuanceAndEdgeCases:
      'Critics (Barrett, Russell) respond that (1) forced-choice Western facial photo matching inflated Ekman\'s cross-cultural universality (falling sharply in free-labeling studies among non-WEIRD groups like the Himba), and (2) subcortical PAG/amygdala circuits drive *survival behaviors* (freezing, biting) without proving those subcortical circuits alone constitute full human *subjective* emotion concepts without cortical-interoceptive integration.',
    argueAndTeachPlaybook:
      'Never lump Ekman and Panksepp together lazily: Ekman focused on *cortical/facial motor-affect programs* in humans, whereas Panksepp argued *subcortical mammalian circuits* already generate raw primary-process feelings—making Panksepp a harder target for cortical constructionists.',
    researchFrontierGap:
      'Contemporary affective neuroscience (LeDoux vs. Panksepp vs. Barrett) splits three ways: subcortical feeling realism (Panksepp), survival-circuit vs. cortical-cognitive awareness split (LeDoux), and predictive conceptual construction (Barrett).',
    linkedConceptIds: [
      'barrett-constructed-emotion',
      'core-affect-interoception-allostasis',
      'damasio-somatic-marker-interoception',
    ],
    linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-self-psychiatry'],
    primarySource: 'Jaak Panksepp, Affective Neuroscience (1998); Paul Ekman, "An Argument for Basic Emotions" (1992)',
    recallAnchor: 'Ekman = 6 universal facial affect programs; Panksepp = 7 conserved subcortical circuits (SEEKING..PLAY).',
  },
  {
    id: 'damasio-somatic-marker-interoception',
    name: 'Damasio\'s Somatic Marker Hypothesis & As-If Body Loops',
    tier: 'Intermediate',
    subfield: 'neural-representation-memory',
    plainEnglishIntro:
      'When you\'re about to make a bad financial bet, your palms sweat slightly *before* you can explain why—and patients with damage to a frontal hub (vmPFC) lose those gut alarm bells and go broke despite scoring normally on IQ tests. Antonio Damasio showed emotion isn\'t the enemy of rationality; bodily feelings guide smart decisions.',
    definition:
      'Antonio Damasio\'s (1994) neurocognitive theory proposing that ventromedial prefrontal cortex (vmPFC) associates complex decision options with positive or negative visceral states ("somatic markers") via either real bodily feedback or bypassed cortical *"as-if body loops"*, steering rational choice under uncertainty.',
    intuitiveAnalogy:
      'Color-coded highlighters automatically marking dangerous options in red and promising options in green before you even finish reading every footnote in a contract.',
    mechanism:
      'In Bechara and Damasio\'s Iowa Gambling Task (IGT), healthy controls develop anticipatory skin-conductance responses (SCRs) before drawing from high-risk decks *prior* to consciously articulating the deck\'s rule. Patients with bilateral vmPFC lesions maintain intact declarative logic and IQ yet lack anticipatory SCRs and keep choosing ruinous decks—demonstrating bodily-affective biasing is indispensable for practical agency.',
    nuanceAndEdgeCases:
      'Empirical critiques (Maia & McClelland 2004; Dunn et al. 2006) argued healthy IGT participants may possess partial conscious rule-knowledge earlier than Damasio claimed, and noted Damasio\'s *"as-if body loop"* (simulating bodily states purely inside somatosensory cortex/insula without peripheral visceral detour) blurs clean empirical falsification of peripheral body dependence.',
    argueAndTeachPlaybook:
      'Position Damasio cleanly between Descartes and Barrett: against Cartesian disembodied reason, Damasio proves emotion/interoception scaffolds agency; alongside Barrett/Seth, his *as-if body loop* anticipates predictive interoceptive simulation.',
    researchFrontierGap:
      '2020–2026 research bridges somatic markers with active-inference precision weighting and computational psychiatry, testing how blunted or hyper-amplified visceral priors distort value-based decision-making in addiction and OCD.',
    linkedConceptIds: [
      'core-affect-interoception-allostasis',
      'barrett-constructed-emotion',
      'shea-varitel-representation',
    ],
    linkedSuiteIds: ['cogsci-4e-predictive', 'neuro-self-psychiatry'],
    primarySource: 'Antonio R. Damasio, Descartes\' Error: Emotion, Reason, and the Human Brain (1994)',
    recallAnchor: 'vmPFC lesions spare IQ yet erase anticipatory skin-conductance "gut warnings" in the Iowa Gambling Task.',
  },
];
