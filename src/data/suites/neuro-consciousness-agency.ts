import type { PhilosophySuite } from '../../types/philosophy';

const neuroConsciousnessAgency: PhilosophySuite = {
  id: 'neuro-consciousness-agency',
  code: '08',
  title: 'NCC, Split-Brain, Memory & Neural Agency',
  subtitle: 'Cogitate Adversarial Collaboration, Libet Noise Models, Engrams & Emotion',
  group: 'Neurophilosophy',
  guideWords: 'NCC — READINESS',
  summary:
    'A rigorous neurophilosophical investigation of empirical consciousness science, neural agency, and representational memory and affect—spanning Crick–Koch and Chalmers–Fink NCC foundations, Block\'s P/A no-report dissociations, the Cogitate GNWT-vs.-IIT adversarial collaboration, dual-matrix pain philosophy, Libet–Soon–Schurger–Maoz volition debates, split-brain unity (Sperry, Gazzaniga, Nagel, Bayne, Pinto), Marr\'s three levels, Shea\'s Varitel Semantics, Tonegawa engrams vs. Robins/De Brigard memory debates, and Barrett\'s constructed emotion vs. Panksepp\'s affective circuits.',
  primarySources: [
    'Francis Crick & Christof Koch, "Towards a Neurobiological Theory of Consciousness" (1990) & "A Framework for Consciousness" (2003)',
    'David J. Chalmers, "What Is a Neural Correlate of Consciousness?" (2000)',
    'Ned Block, "Perceptual Consciousness Overflows Cognitive Access" (2007, BBS)',
    'Naotsugu Tsuchiya, Melanie Wilke, Stefan Frässle & Victor A. F. Lamme, "No-Report Paradigms" (2015, TiCS)',
    'Valerie Gray Hardcastle, The Myth of Pain (1999)',
    'Benjamin Libet, Curtis A. Gleason, Elwood W. Wright & Dennis K. Pearl, "Time of Conscious Intention to Act" (1983, Brain)',
    'Aaron Schurger, Jacobo D. Sitt & Stanislas Dehaene, "An Accumulator Model for Spontaneous Neural Activity" (2012, PNAS)',
    'Alfred R. Mele, Effective Intentions: The Power of Conscious Will (2009)',
    'Thomas Nagel, "Brain Bisection and the Unity of Consciousness" (1971, Synthese)',
    'Michael S. Gazzaniga, "The Split Brain Revisited" (1998) & Tim Bayne, The Unity of Consciousness (2010)',
    'David Marr, Vision: A Computational Investigation (1982) & Nicholas Shea, Representation in Cognitive Science (2018)',
    'Lisa Feldman Barrett, How Emotions Are Made (2017) & Jaak Panksepp, Affective Neuroscience (1998)',
  ],
  etymologyLexicon: [
    {
      term: 'Neural Correlate of Consciousness (NCC)',
      transliteration: 'Minimal jointly sufficient neural mechanism',
      tradition: 'Empirical Consciousness Science (Crick & Koch; Chalmers)',
      meaning:
        'The minimal set of neuronal events and mechanisms jointly sufficient for a specific conscious percept (content-specific NCC) or for being conscious overall (full/state NCC), given background enabling conditions.',
      source: 'David Chalmers, "What Is a Neural Correlate of Consciousness?" (2000)',
      contrastTerm: 'Background Enabling Condition (ARAS / oxygen)',
      teachingCue: 'Minimal AND sufficient: the heart keeps you alive, yet isn\'t the NCC because its pumping isn\'t minimally specific to red vs. green.',
    },
    {
      term: 'Content NCC vs. State (Full) NCC',
      transliteration: 'Specific percept substrate vs. global conscious readiness',
      tradition: 'NCC Taxonomy (Chalmers 2000; Koch et al. 2016)',
      meaning:
        'Content-specific NCCs determine *what* particular phenomenology occurs (e.g., FFA for seeing a face); State/Full NCCs (or background enabling systems like brainstem ARAS and intralaminar thalamus) determine *whether* the subject is conscious at all.',
      source: 'Christof Koch et al., "Neural Correlates of Consciousness: Progress and Problems" (2016)',
      contrastTerm: 'NCC-pr / NCC-co (Aru et al. 2012)',
      teachingCue: 'Power supply turns the TV on (state/enabling); the pixel matrix draws the movie (content NCC).',
    },
    {
      term: 'Nociception',
      transliteration: 'Latin nocere ("to harm") + perception',
      tradition: 'Pain Neurobiology & Philosophy of Pain',
      meaning:
        'The peripheral and spinal neural encoding and transmission of noxious tissue-damaging or potentially damaging stimuli via A-delta and C fibers—a physiological process that can occur *without* conscious pain.',
      source: 'Melzack & Wall (1965); Hardcastle, The Myth of Pain (1999)',
      contrastTerm: 'Conscious Affective Pain (Medial Matrix)',
      teachingCue: 'Nociception is peripheral/spinal signal detection; pain is a conscious sensory-affective experience.',
    },
    {
      term: 'Free Won\'t',
      transliteration: 'Conscious inhibitory veto over unconscious motor urges',
      tradition: 'Libet Volition Literature (1983, 1999)',
      meaning:
        'Libet\'s proposed ~150–200 ms executive window between conscious awareness of an urge (W-time) and EMG muscle onset during which conscious will can abort an unconsciously initiated motor impulse.',
      source: 'Benjamin Libet, "Do We Have Free Will?" (1999)',
      contrastTerm: 'Unconscious Motor Initiation (RP at -550 ms)',
      teachingCue: 'Consciousness may not pull the starting trigger, Libet argued, yet it can still slam the brake.',
    },
    {
      term: 'Tachistoscopic Presentation',
      transliteration: 'Greek tachistos ("swiftest") + skopein ("to view")',
      tradition: 'Split-Brain Neuropsychology (Sperry, Gazzaniga)',
      meaning:
        'Flashing visual stimuli laterally to one visual hemifield for under ~150 ms—faster than human eye saccades (~200 ms)—to isolate input to a single contralateral hemisphere in split-brain patients.',
      source: 'Roger W. Sperry (1968); Michael S. Gazzaniga (1970)',
      contrastTerm: 'Free-Viewing Saccadic Cross-Cueing',
      teachingCue: 'Under 150 ms beats eye movement, keeping LVF trapped in the right hemisphere and RVF in the left.',
    },
    {
      term: 'Marr\'s Three Levels',
      transliteration: 'Computational / Algorithmic / Implementational',
      tradition: 'Computational Neurophilosophy (David Marr)',
      meaning:
        'Three complementary levels of explaining an information-processing system: Computational (what function/goal and why), Algorithmic (representations and step-by-step operations), and Implementational (physical neurons/hardware).',
      source: 'David Marr, Vision (1982), Ch. 1',
      contrastTerm: 'Single-Level Hardware Reduction',
      teachingCue: 'Goal/Logic (Level 1) → Code/Representation (Level 2) → Wetware/Silicon (Level 3).',
    },
    {
      term: 'Structural Correspondence (Homomorphism)',
      transliteration: 'Greek homos ("same") + morphe ("form")',
      tradition: 'Philosophy of Neural Representation (Nicholas Shea)',
      meaning:
        'A mathematical/relational mapping in which similarity, distance, or adjacency relations among neural vehicle states mirror relations among represented world states (e.g., hippocampal place-cell adjacency mirroring spatial maze paths).',
      source: 'Nicholas Shea, Representation in Cognitive Science (2018)',
      contrastTerm: 'Unstructured Indicator Correlation',
      teachingCue: 'Not just one neuron per landmark—distances between neural patterns preserve distances in the world.',
    },
    {
      term: 'Interoception',
      transliteration: 'Latin interior ("inside") + perception',
      tradition: 'Affective & Embodied Neuroscience (Craig, Barrett, Seth)',
      meaning:
        'The nervous system\'s sensing, integration, and predictive modeling of internal physiological signals from viscera, heart, lungs, gut, and immune/metabolic states via lamina-I, vagal, and insular pathways.',
      source: 'A. D. Craig (2002); Lisa Feldman Barrett & W. Kyle Simmons (2015)',
      contrastTerm: 'Exteroception (sight, sound, touch)',
      teachingCue: 'Exteroception maps the world outside your skin; interoception budgets the living body inside.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Core Empirical Dissociations & Conceptual Vocabularies',
      competency:
        'Define NCC (content vs. state), P- vs. A-consciousness, lateral vs. medial pain, Libet\'s RP vs. W-time, split-brain hemifield crossing, Marr\'s three levels, engrams, and basic vs. constructed emotion.',
      diagnosticCheck:
        'Can draw the RP → W-time → EMG timeline, trace LVF/RVF pathways, and separate nociception from conscious pain.',
    },
    {
      tier: 'Intermediate',
      focus: 'Experimental Confounds, Mechanism & Alternative Models',
      competency:
        'Explain why P3b vanishes in no-report paradigms, how GNWT and IIT differ anatomically, why Haynes\' 60% fMRI decoding is non-deterministic, Gazzaniga\'s Interpreter confabulations, Tonegawa\'s ChR2 engrams, and Barrett\'s core affect.',
      diagnosticCheck:
        'Can critique an fMRI or EEG study by spotting report artifacts (NCC-co), weak classification bias, or level conflation.',
    },
    {
      tier: 'Advanced',
      focus: 'Methodological Deconstruction & Philosophical Stakes',
      competency:
        'Apply Aru\'s NCC-pr/substrate/co filter, evaluate pain asymbolia against perceptualism, reconstruct Schurger\'s leaky stochastic accumulator and Mele\'s urge/intention split, analyze Nagel\'s mind-counting skepticism, and contrast De Brigard Simulationism with Shea\'s consumer exploitation.',
      diagnosticCheck:
        'Can explain *why* back-averaging manufactures an illusory ramp from 1/f noise and why mere neural correlation fails Shea\'s representation test.',
    },
    {
      tier: 'Expert',
      focus: '2017–2026 Research Frontiers & Adversarial Synthesis',
      competency:
        'Evaluate Cogitate\'s pre-registered mixed results (posterior content vs. missing synchrony; PFC onset vs. missing offset), Fink\'s structural isomorphism, Maoz\'s $1,000 charity RP abolition, Bayne\'s Switch vs. Pinto\'s 2017 undivided-agency revision, and Robins\' misremembering vs. confabulation boundary.',
      diagnosticCheck:
        'Can adjudicate live neurophilosophical disputes without collapsing into pop-neuroscience slogans or outdated textbook dogma.',
    },
  ],
  coreConcepts: [
    {
      id: 'neural-correlates-of-consciousness',
      name: 'Crick–Koch & Chalmers: Neural Correlates of Consciousness (NCC)',
      tier: 'Basic',
      subfield: 'ncc-adversarial-collaborations',
      plainEnglishIntro:
        'Every time you see a red apple, your heart beats, oxygen flows, and millions of neurons fire—yet most of those processes aren\'t *producing* your conscious experience of red. The NCC is the smallest specific set of brain events that directly suffices for that conscious experience to occur.',
      definition:
        'A Neural Correlate of Consciousness (NCC) is a minimal neural system N such that there is a mapping from states of N to states of consciousness, where a given state of N is *sufficient*, under conditions C, for the corresponding state of consciousness (Chalmers 2000; Crick & Koch 1990).',
      intuitiveAnalogy:
        'Comparing a car\'s battery, fuel pump, and dashboard speedometer: the battery and pump keep everything running (enabling conditions), while the specific needle angle circuit directly encodes and suffices for the displayed speed.',
      mechanism:
        'Crick and Koch (1990, 2003) launched the modern neurobiology of consciousness by bracketing metaphysical dualism temporarily to hunt for minimal neural mechanisms distinguishing conscious from unconscious processing (e.g., binocular rivalry where physical retinal input stays fixed while conscious perception flips). Chalmers (2000) tightened the definition around *minimality* and *sufficiency* (not mere necessity or correlation) under standard background conditions.',
      nuanceAndEdgeCases:
        'Correlation alone never proves constitution: a downstream motor area that fires *every time* you see red because you report red satisfies naive correlation without being the NCC. Moreover, *sufficient under conditions C* differs from *metaphysically sufficient across all possible worlds*—leaving the Hard Problem untouched even after finding the NCC.',
      argueAndTeachPlaybook:
        'Stress why *minimal* matters: "the entire living brain" is trivially sufficient for consciousness, yet scientifically useless. Minimality carves out the exact mechanism.',
      researchFrontierGap:
        'Contemporary 2020–2026 research replaces static regional NCC hunting with dynamic causal perturbation (PCI), laminar microcircuit specificity, and adversarial multi-lab testing (Cogitate).',
      linkedConceptIds: [
        'content-vs-state-ncc',
        'ncc-prerequisites-vs-substrate-vs-consequences',
        'fink-look-deeper-ncc',
      ],
      linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-reduction-mechanisms'],
      primarySource: 'David J. Chalmers, "What Is a Neural Correlate of Consciousness?" (2000); Crick & Koch (1990, 2003)',
      recallAnchor: 'NCC = minimal neural state jointly sufficient (not just necessary or correlated) for conscious experience.',
    },
    {
      id: 'content-vs-state-ncc',
      name: 'Content-Specific NCC vs. Full/Background Enabling NCC',
      tier: 'Intermediate',
      subfield: 'ncc-adversarial-collaborations',
      plainEnglishIntro:
        'Asking "where is consciousness in the brain?" mixes up two completely different questions: (1) What turns your overall wakefulness light switch ON vs. coma/deep sleep? and (2) Given the lights are ON, what specific brain circuits make you experience *jazz music* instead of *fresh coffee*?',
      definition:
        'The structural distinction (Chalmers 2000; Koch et al. 2016) between *content-specific NCCs* (local cortical neural populations encoding *which* particular experience occurs, e.g., faces in FFA vs. motion in MT/V5) and *full/background enabling NCCs* (subcortical brainstem/thalamic arousal systems required for being conscious *at all*).',
      intuitiveAnalogy:
        'A cinema projector\'s power outlet and lightbulb (state/enabling conditions) versus the specific film frame or digital image buffer determining *which movie scene* appears on screen (content-specific NCC).',
      mechanism:
        'Damage to brainstem ascending reticular activating system (ARAS) or bilateral intralaminar thalamus plunges a patient into coma (abolishing the *state* of consciousness), yet direct stimulation of ARAS never produces rich visual or auditory *content* on its own. Conversely, focal lesions to cortical area V4 abolish color phenomenology (*achromatopsia*) while leaving wakefulness and motion awareness intact.',
      nuanceAndEdgeCases:
        'Koch et al. (2016) distinguish *full NCC* (the union of neural substrates supporting conscious experience overall across cortex) from *background conditions* (cardiac perfusion, blood glucose, brainstem arousal modulation that keep cortex capable of sustaining consciousness without directly specifying phenomenal content).',
      argueAndTeachPlaybook:
        'Use this distinction whenever someone cites brainstem coma lesions to dismiss cortical consciousness theories (like IIT or GNWT): brainstem ARAS is a *background enabling condition*, not a content-specific cortical substrate.',
      researchFrontierGap:
        '2022–2026 research investigates whether higher-order thalamocortical loops (pulvinar, central lateral thalamus) act purely as passive power-switches or actively gate specific conscious perceptual contents.',
      linkedConceptIds: [
        'neural-correlates-of-consciousness',
        'posterior-hot-zone-iit',
        'ncc-prerequisites-vs-substrate-vs-consequences',
      ],
      linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-reduction-mechanisms'],
      primarySource: 'Christof Koch, Marcello Massimini, Melanie Boly & Giulio Tononi, "Neural Correlates of Consciousness: Progress and Problems" (2016, Nat. Rev. Neurosci.)',
      recallAnchor: 'Brainstem ARAS = power switch (enabling condition); FFA/V5/posterior cortex = screen content (content NCC).',
    },
    {
      id: 'libet-readiness-potential',
      name: 'Libet (1983): Readiness Potential vs. Conscious W-Time',
      tier: 'Basic',
      subfield: 'neuroscience-free-will-splitbrain',
      plainEnglishIntro:
        'In 1983, Benjamin Libet asked volunteers to flick their wrist whenever they felt like it while watching a fast-spinning clock. Brain electrodes showed a slow electrical wave rising ~550 milliseconds before the muscle moved—350 milliseconds *before* the person even felt the conscious urge (~ -200 ms).',
      definition:
        'Benjamin Libet et al.\'s (1983) landmark EEG experiment showing that the supplementary motor area (SMA) Bereitschaftspotential (Readiness Potential, RP) begins ~550 ms before self-paced wrist flexion, ~350 ms prior to subjects\' reported awareness of wanting to move (W-time at ~ -200 ms).',
      intuitiveAnalogy:
        'Thinking you consciously rang a doorbell, only to see security footage showing the bell\'s electrical capacitor started charging half a second before you even noticed wanting to press it.',
      mechanism:
        'Subjects observed a revolving cathode-ray dot (2.56 s/cycle) and noted its position at the earliest awareness of an urge to move (W) or actual movement (M). Back-averaging scalp Cz EEG time-locked to EMG muscle burst revealed a slow negative shift (Type II RP) ~550 ms pre-EMG (Type I pre-planned trials began >1 s early), whereas mean W-time sat around -200 ms.',
      nuanceAndEdgeCases:
        'Crucial methodological facts often omitted: (1) W-time timing suffers from cross-modal attentional lag ("prior entry" bias shifting clock estimates); (2) single-trial RPs are noisy and invisible without averaging dozens of trials; (3) Libet himself preserved a ~200 ms conscious veto ("free won\'t") rather than endorsing hard determinism.',
      argueAndTeachPlaybook:
        'Always memorize the three anchor numbers: RP onset (~ -550 ms), W-time urge awareness (~ -200 ms), EMG muscle onset (0 ms)—then immediately bring in Mele (2009), Schurger (2012), and Maoz (2019) to test what that -550 ms ramp actually means.',
      researchFrontierGap:
        'Modern single-trial intracranial EEG and closed-loop BCI experiments (Schultze-Kraft et al. 2016; Fried et al. 2011) test when unconscious SMA/pre-SMA firing becomes practically irreversible.',
      linkedConceptIds: [
        'schurger-stochastic-accumulator',
        'free-wont-veto-window',
        'mele-effective-intentions',
        'haynes-soon-fmri-decoding',
      ],
      linkedSuiteIds: ['mind-consciousness-qualia-self'],
      primarySource: 'Benjamin Libet et al., "Time of Conscious Intention to Act in Relation to Onset of Cerebral Activity" (1983, Brain)',
      recallAnchor: 'RP (-550 ms) → W-time (-200 ms) → EMG (0 ms); averaged over arbitrary wrist flicks.',
    },
    {
      id: 'schurger-stochastic-accumulator',
      name: 'Schurger\'s Stochastic Accumulator / Leaky Drift-Diffusion Refutation',
      tier: 'Advanced',
      subfield: 'neuroscience-free-will-splitbrain',
      plainEnglishIntro:
        'How do you decide *when* to press a button if there\'s literally zero reason to press it now vs. two seconds later? Your brain lets random background electrical waves slosh up and down until one wave happens to spill over a threshold. When scientists line up 50 spills and average backward, the random sloshing looks like a deliberate rising ramp!',
      definition:
        'Aaron Schurger, Jacobo Sitt, and Stanislas Dehaene\'s (2012, 2021) computational-neuroscientific refutation of Libet\'s RP interpretation, demonstrating via a leaky stochastic accumulator (drift-diffusion) model that ongoing spontaneous 1/f neural fluctuations crossing a decision boundary generate the classic RP purely as an artifact of back-averaging from threshold-crossing (`t = 0`).',
      intuitiveAnalogy:
        'A leaky bucket sitting under a randomly dripping faucet that triggers a bell whenever water spills over the rim: if you film only the second *before* every spill and average the videos, water always appears to rise smoothly toward a deliberate "plan"—even though the drips were random noise.',
      mechanism:
        'In unmotivated self-paced tasks, weak baseline urgency (`I`) plus zero-mean Gaussian noise (`ξ`) integrates in a leaky accumulator (`dx = (I − kx) dt + c·ξ·√dt`). Because fluctuations near threshold (`β`) are far likelier to cross `β` within the next few hundred milliseconds than deep valleys, conditioning backward from crossing (`t = 0`) yields a rising pre-crossing mean curve peaking ~500 ms wide—matching human RPs quantitatively, and accurately predicting faster responses when an unexpected interruption click occurs during high spontaneous drift.',
      nuanceAndEdgeCases:
        'Schurger does *not* claim the RP is fake electrical noise (the voltage shift is real on average prior to crossings); he shows the *causal interpretation* ("an unconscious motor decision occurred at -550 ms") is false because the actual crossing/commitment happens right around ~ -150 ms, coinciding closely with conscious W-time.',
      argueAndTeachPlaybook:
        'Draw a jagged random-walk line hovering below a dashed horizontal threshold `beta`, circle three moments it barely pokes above `beta`, and ask: "Was the curve *planning* to cross 500 ms earlier, or did you only align the tape to the crossings?"',
      researchFrontierGap:
        '2021–2026 debates (Schurger, Roskies, Travers, Khalighinejad) test whether two distinct neural components—spontaneous drift *plus* early subtle motor readiness—coexist in self-initiated actions.',
      linkedConceptIds: [
        'libet-readiness-potential',
        'maoz-arbitrary-vs-deliberative-picks',
        'mele-effective-intentions',
      ],
      linkedSuiteIds: ['cogsci-computation-dynamics', 'mind-consciousness-qualia-self'],
      primarySource: 'Aaron Schurger, Jacobo D. Sitt & Stanislas Dehaene, "An Accumulator Model for Spontaneous Neural Activity Prior to Self-Initiated Movement" (2012, PNAS)',
      recallAnchor: 'Schurger: RP is random 1/f noise crossing threshold when back-averaged—NOT a pre-decided motor plan at -550 ms.',
    },
    {
      id: 'marr-three-levels',
      name: 'David Marr\'s Three Levels of Analysis',
      tier: 'Basic',
      subfield: 'neural-representation-memory',
      plainEnglishIntro:
        'Trying to understand the brain solely by staring at individual neurons is like trying to understand flight solely by staring at goose feathers. David Marr showed we need *three* distinct levels: (1) What problem is the brain solving and why? (2) What recipe/representations does it use? (3) How do actual biological neurons run that recipe?',
      definition:
        'David Marr\'s (1982) tri-level explanatory framework for cognitive and neural systems: (1) *Computational Theory* (goal, abstract input-output mapping, ecological constraints), (2) *Representation and Algorithm* (data structures and step-by-step transformations), and (3) *Hardware Implementation* (biophysical neural circuits realizing the algorithm).',
      intuitiveAnalogy:
        'A supermarket cash register: Level 1 = arithmetic addition laws (why sums match totals); Level 2 = Arabic base-10 digits vs. binary carry-bit algorithm; Level 3 = mechanical brass wheels vs. silicon CMOS logic gates.',
      mechanism:
        'Marr argued in *Vision* that skipping Level 1 dooms neuroscience to blind mechanism-hunting: knowing how retinal ganglion cells fire makes sense only once you know the computational goal (detecting intensity edges across illumination changes) and algorithm (Laplacian-of-Gaussian zero-crossings). Crucially, levels constrain one another *loosely* rather than collapsing 1-to-1 (multiple realizability downward; algorithmic underdetermination upward).',
      nuanceAndEdgeCases:
        'Critics (Patricia Churchland, Connectionists, Craver) note that biological evolution doesn\'t always design clean modular algorithms independent of hardware constraints—sometimes messy wetware properties (like neuromodulation or axonal conduction delays) directly dictate what computational problem gets solved (*co-evolutionary* rather than strictly top-down analysis).',
      argueAndTeachPlaybook:
        'Never treat Marr\'s levels as a strict reduction hierarchy where Level 3 replaces Level 1; explain how *each level answers a different "why" question* (Why add? How represent? What wires?).',
      researchFrontierGap:
        '2020–2026 computational neurophilosophy debates adding a fourth "Learning/Developmental" level (Poggio) or integrating Marr with mechanistic interpretability in deep neural networks.',
      linkedConceptIds: [
        'shea-varitel-representation',
        'engram-ecphory-lashley',
      ],
      linkedSuiteIds: ['cogsci-computation-dynamics', 'neuro-reduction-mechanisms', 'ai-foundation-interpretability'],
      primarySource: 'David Marr, Vision: A Computational Investigation into the Human Representation and Processing of Visual Information (1982), Ch. 1',
      recallAnchor: 'Computational (what/why) → Algorithmic (representations/steps) → Implementational (neurons/hardware).',
    },
    {
      id: 'shea-varitel-representation',
      name: 'Nicholas Shea\'s Varitel Semantics: Representation in Neural Systems',
      tier: 'Advanced',
      subfield: 'neural-representation-memory',
      plainEnglishIntro:
        'Brain scans light up in response to faces, numbers, or pain—just like smoke rises when there\'s fire. When is a brain pattern genuinely *representing* the world (and capable of *misrepresenting*!) rather than passively reacting like smoke? Nicholas Shea answers: only when downstream brain circuits actually *exploit* its causal or map-like structure to guide successful behavior.',
      definition:
        'Nicholas Shea\'s (2018) naturalistic theory of subpersonal cognitive/neural representation (*Varitel Semantics*), explaining representational content via *exploitable structural correspondence* (homomorphism) or *correlational indicators* grounded by *stabilizing functions* (evolution, learning, or design) and actual *consumer exploitation*.',
      intuitiveAnalogy:
        'Hippocampal place cells aren\'t a representation just because an outside neuroscientist can decode a rat\'s maze location from them; they represent *because downstream striatal navigation circuits read that place-cell map* to steer the rat toward food.',
      mechanism:
        'Shea integrates teleosemantics (Millikan) with structural isomorphism (Cummins/O\'Brien & Opie) across two core mechanisms: (1) *UE-correlational information* (neural firing tracks feature F reliably) and (2) *UE-structural correspondence* (relations among neural patterns R mirror relations among world states W, e.g., replay sequences mirroring maze topology). Both qualify as *genuine semantic content* only when consumer systems exploit that relation via a stabilizing function explaining behavioral success—automatically enabling *misrepresentation* (false content when exploitation misfires).',
      nuanceAndEdgeCases:
        'Shea avoids classic teleosemantic indeterminacy worries (like Dretske\'s disjunction problem or "frog snapping at flies vs. small black dots") by requiring fine-grained *stabilizing causal explanations* linking specific environmental invariants to consumer success.',
      argueAndTeachPlaybook:
        'Use Shea\'s *scientist-decoder vs. brain-consumer* test: just because a machine-learning classifier decodes X from fMRI voxels doesn\'t prove the brain represents X unless downstream neural consumers actually exploit that pattern!',
      researchFrontierGap:
        '2021–2026 neurophilosophy and AI interpretability apply Shea\'s Varitel criteria to test whether latent linear features inside transformers and hippocampal manifolds are genuinely exploited representations or decoding epiphenomena.',
      linkedConceptIds: [
        'marr-three-levels',
        'fink-look-deeper-ncc',
        'tonegawa-optogenetic-engrams',
      ],
      linkedSuiteIds: ['mind-intentionality-representation', 'ai-foundation-interpretability'],
      primarySource: 'Nicholas Shea, Representation in Cognitive Science (2018, Oxford University Press)',
      recallAnchor: 'Shea: Representation = (Structural correspondence OR Indicator correlation) + Stabilizing function + Downstream consumer exploitation.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-crick-koch-to-no-report',
      title: 'From Crick–Koch NCC Hunting to No-Report Disentanglement',
      subfield: 'ncc-adversarial-collaborations',
      arcSummary:
        'Tracks how early enthusiasm for contrastive NCC markers collided with report confounds, giving rise to Block\'s P/A split, Aru\'s tripartite filter, and no-report paradigms.',
      synthesisTakeaway:
        'Raw contrastive "seen > unseen" brain differences mix prerequisites, true phenomenal substrates, and reporting consequences—requiring no-report controls to isolate consciousness.',
      linkedConceptIds: [
        'neural-correlates-of-consciousness',
        'content-vs-state-ncc',
        'ncc-prerequisites-vs-substrate-vs-consequences',
        'no-report-paradigms',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Contrastive NCC Foundation',
          thinkerOrText: 'Crick & Koch (1990); Chalmers (2000)',
          claim: 'Define content-specific NCCs as minimal neural states sufficient for a percept while holding stimuli constant (e.g., binocular rivalry).',
          transitionWhy: 'Exposed that asking subjects to push buttons during rivalry injects motor and executive signals into the "NCC" contrast.',
        },
        {
          stepNumber: 2,
          label: 'P vs. A & Tripartite Distillation',
          thinkerOrText: 'Ned Block (2007); Aru et al. (2012)',
          claim: 'Separate phenomenal experience (P) from report access (A) and decompose contrasts into NCC-pr, NCC-substrate, and NCC-co.',
          transitionWhy: 'Motivated experimental designs removing overt motor and verbal reporting altogether.',
        },
        {
          stepNumber: 3,
          label: 'No-Report Paradigm Shift',
          thinkerOrText: 'Pitts et al. (2014); Tsuchiya et al. (2015)',
          claim: 'OKN and passive task-irrelevant viewing abolish P3b and shrink DLPFC BOLD while sparing early posterior VAN.',
          transitionWhy: 'Directly framed the Cogitate showdown between front-of-brain GNWT and back-of-brain IIT.',
        },
      ],
    },
    {
      id: 'chain-marr-to-shea',
      title: 'From Marr\'s Tri-Level Architecture to Shea\'s Exploited Neural Content',
      subfield: 'neural-representation-memory',
      arcSummary:
        'Connects Marr\'s division of computational, algorithmic, and implementational levels to Shea\'s naturalistic account of how neural states earn genuine semantic content.',
      synthesisTakeaway:
        'Algorithmic representations (Marr Level 2) cannot be inferred from passive spike correlations alone; they require Shea-style structural/correlational exploitation by neural consumers.',
      linkedConceptIds: [
        'marr-three-levels',
        'shea-varitel-representation',
        'engram-ecphory-lashley',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Tri-Level Separation',
          thinkerOrText: 'David Marr, Vision (1982)',
          claim: 'Distinguishes *what* problem is solved (Computational), *what* symbols/algorithms solve it (Algorithmic), and *how* neurons realize it (Implementational).',
          transitionWhy: 'Left open a foundational philosophical question: what makes a physical Level-3 neural spike count as a Level-2 *representation*?',
        },
        {
          stepNumber: 2,
          label: 'Varitel Consumer-Exploitation Criterion',
          thinkerOrText: 'Nicholas Shea, Representation in Cognitive Science (2018)',
          claim: 'Neural circuits carry authentic content (capable of error) only when consumer systems exploit their structural homomorphism or correlational mapping under stabilizing functions.',
          transitionWhy: 'Provides a rigorous criterion for testing whether hippocampal place-cell replay or optogenetic engrams are genuine content-bearing representations.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-chalmers-content-vs-state',
      title: 'Separating Content-Specific NCCs from Background Enabling Conditions',
      subfield: 'ncc-adversarial-collaborations',
      proponent: 'David Chalmers & Christof Koch',
      sourceWork: 'Chalmers (2000); Koch et al. (2016)',
      premises: [
        'P1: A content-specific NCC for conscious experience E must explain *why* E has its specific phenomenal character (e.g., face vs. house) rather than another content.',
        'P2: Subcortical brainstem arousal nuclei (ARAS) and cardiac/respiratory oxygen delivery vary with overall wakefulness vs. coma, yet do not encode or differentiate specific sensory contents.',
        'P3: Lesions to ARAS abolish consciousness globally without selectively erasing a single content modality, whereas cortical lesions (V4, FFA) erase specific contents while sparing wakeful consciousness.',
      ],
      bridgeRule: 'Differential covariation principle: an enabling condition supports the general capacity for consciousness without specifying content invariants.',
      conclusion: 'Therefore, brainstem arousal networks are background enabling conditions (or state regulators), not content-specific NCCs.',
      steelmanVersion:
        'Distinguishing enabling conditions from content substrates prevents neuroscientists from misidentifying global metabolic/arousal modulators with the cortical networks carrying phenomenal structure.',
      classicObjection:
        'Solms (2021) and Panksepp argue brainstem/PAG networks generate raw primary-process *affective consciousness* (feelings of hunger, fear, panic) directly—not mere contentless arousal.',
      counterReply:
        'Even if brainstem circuits generate raw homeostatic affect (affective content), they still do not supply visual/auditory perceptual content—meaning the state-enabling vs. modality-content distinction remains essential.',
      seminarDebateMove:
        'Ask: "Can an ARAS lesion make you blind strictly to horizontal lines while seeing vertical lines? No—that proves its role is global enabling/gating rather than visual content specification."',
      teachingAnalogy:
        'Unplugging a laptop battery turns off every app (enabling condition), whereas deleting the GPU shader corrupts only 3D graphics (content mechanism).',
    },
    {
      id: 'arg-mele-urge-not-intention',
      title: 'Mele\'s Urge-vs.-Intention Critique of Libet\'s Anti-Free-Will Inference',
      subfield: 'neuroscience-free-will-splitbrain',
      proponent: 'Alfred R. Mele',
      sourceWork: 'Mele, Effective Intentions (2009)',
      premises: [
        'P1: Libet\'s inference against free will assumes the Readiness Potential at -550 ms reflects an unconscious *settled decision/intention* to flex the wrist at t = 0.',
        'P2: A settled proximal intention commits the agent to acting now, whereas a preparatory *urge or inclination* merely biases readiness and can still be overridden or never acted upon.',
        'P3: Libet\'s own veto trials—and RPs occurring without movement—show early SMA negativity correlates at most with preparatory motor urges/readiness (or noise accumulation), not settled effective intentions.',
      ],
      bridgeRule: 'Conceptual precision rule: neural correlates of *readiness/urges* cannot be equated with *settled decisions* unless they reliably determine action independently of conscious selection.',
      conclusion: 'Therefore, Libet\'s -550 ms RP does not show that unconscious settled decisions pre-empt conscious intention.',
      steelmanVersion:
        'Even before Schurger\'s (2012) noise-threshold mathematics arrived, Mele exposed the crucial conceptual gap between "motor preparation ramping up" and "the agent having decided."',
      classicObjection:
        'Free-will skeptics reply that even if the -550 ms signal is only an *urge*, whatever turns that urge into an intention at -200 ms is still purely physical neural activity.',
      counterReply:
        'Mele agrees neural processes underlie intentions—his target is specifically the *Libet claim* that consciousness arrives *after* the brain has already decided, plus showing arbitrary wrist flicks ignore *distal deliberative intentions*.',
      seminarDebateMove:
        'Ask: "Does feeling a slight impulse to scratch your nose 500 ms before deciding whether to scratch prove your hand already decided for you?"',
      teachingAnalogy:
        'A runner leaning into starting blocks (preparatory readiness) is not the same as the starting gun firing (settled execution).',
    },
    {
      id: 'arg-shea-against-mere-correlation',
      title: 'Shea\'s Exploitation Argument: Why Correlation Alone Is Not Neural Representation',
      subfield: 'neural-representation-memory',
      proponent: 'Nicholas Shea',
      sourceWork: 'Shea, Representation in Cognitive Science (2018)',
      premises: [
        'P1: Genuine cognitive/neural representation requires the possibility of *misrepresentation* (content having correctness conditions that can fail).',
        'P2: Pure causal correlation or Shannon mutual information holds ubiquitously between physical states (e.g., tree rings and rainfall, or BOLD hemodynamic lag and neural firing) without semantic error or correctness.',
        'P3: Only when a downstream consumer mechanism *exploits* a neural state\'s correlational or structural correspondence to fulfill a stabilizing evolutionary/learning function does that neural state acquire normative correctness conditions.',
      ],
      bridgeRule: 'Teleo-functional normativity: error requires a biological/learned function that fails when exploited correspondence breaks.',
      conclusion: 'Therefore, mere decoding of stimulus features from brain activity by an external scientist does not establish neural representation; consumer exploitation is required.',
      steelmanVersion:
        'Varitel Semantics rescues neural representation talk from trivial pan-informationalism while giving experimentalists a concrete empirical test: trace whether downstream circuits actually use the decoded manifold.',
      classicObjection:
        'Pure causal/structuralists argue internal geometric isomorphism suffices for representation without evolutionary teleology, or worry consumer-exploitation struggles with novel abstract thoughts.',
      counterReply:
        'Shea allows *learning and behavioral contribution* (not just ancient evolutionary selection) to ground stabilizing functions, accommodating newly learned neural maps while still barring unexploited epiphenomena.',
      seminarDebateMove:
        'Challenge neuroimaging papers: "Your SVM decoder found information about face orientation in V1/frontal cortex—did you test whether downstream motor/decision circuits *actually read* that signal?"',
      teachingAnalogy:
        'A vibrating car muffler correlates reliably with engine RPM, yet the car\'s computer never reads the muffler to shift gears—only the crankshaft sensor exploited by the transmission controller counts as a vehicle representation.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-neuro-philosophy-triage',
    title: 'Master Neurophilosophy Claim Audit (NCC / Agency / Representation)',
    subfield: 'ncc-adversarial-collaborations',
    purpose:
      'Rapidly classify and stress-test any empirical neuroscience claim about consciousness, free will, split-brain unity, memory, or emotion.',
    steps: [
      {
        phase: 'Stage 1: Causal Role vs. Correlate Check',
        operation:
          'Ask whether the neural signal is a constitutive substrate, an upstream prerequisite (NCC-pr / urge), a downstream consequence (NCC-co / Interpreter story), or a global enabling condition (ARAS).',
        edgeCaseFailure:
          'Equating any statistically significant fMRI/EEG contrast with the constitutive mechanism of experience or decision.',
      },
      {
        phase: 'Stage 2: Task & Averaging Artifact Check',
        operation:
          'Inspect whether explicit button reporting (P3b), back-averaging onto threshold crossings (Libet RP), arbitrary unmotivated tasks (Soon/Maoz), or free eye saccades contaminated the effect.',
        edgeCaseFailure:
          'Generalizing from unmotivated wrist flicks or report-heavy tasks to real-world agency and phenomenal experience.',
      },
      {
        phase: 'Stage 3: Marr Level & Exploitation Check',
        operation:
          'Separate Computational goal from Algorithmic representation and Implementational circuit, and test whether downstream neural consumers exploit the pattern (Shea).',
        edgeCaseFailure:
          'Confusing an external classifier\'s decoding accuracy with an internal consumer-exploited neural code.',
      },
      {
        phase: 'Stage 4: Trace vs. Construction Check',
        operation:
          'For memory and affect, check whether preserved causal traces anchor constructive error (*misremembering* vs. *confabulation*) and whether biological core affect is being mislabeled as modular fingerprints.',
        edgeCaseFailure:
          'Caricaturing constructive memory or constructed emotion as denying physical neural traces or visceral biology.',
      },
    ],
    workedCase: {
      scenario:
        'A paper reports: "Prefrontal fMRI decodes emotional word choices 4 seconds before button press; therefore prefrontal cortex is the NCC of emotion and free will is illusory."',
      diagnosis:
        'Fails Stages 1–3: (1) 4-second weak decoding likely tracks noisy drift or carry-over bias (Schurger/Haynes), not settled intention; (2) PFC activation during forced button report mixes NCC-co task control with emotion (no-report/Barrett); (3) external fMRI decoding does not prove consumer-exploited representation (Shea).',
    },
    applyInDebateOrTeaching:
      'Run every viral neuroscience headline through these 4 stages before accepting its philosophical conclusion.',
  },
  wisdomOutline: [
    'Chalmers\' NCC definition demands *minimality* and *sufficiency* under background conditions—separating content-specific cortical substrates from brainstem arousal switches.',
    'Aru et al. (2012) and Pitts/Tsuchiya\'s no-report paradigms exposed the centroparietal P3b as a reporting consequence (NCC-co), leaving posterior VAN and Cogitate sustained posterior decoding in focus.',
    'Schurger\'s (2012) leaky stochastic accumulator plus Maoz\'s (2019) $1,000 charity experiment overturned 35 years of Libet skepticism: the classic RP reflects noise crossings in arbitrary tasks.',
    'Split-brain philosophy splits across Sperry (2 minds), Nagel (indeterminate count), Bayne (serial Switch), and Pinto 2017 (divided cross-midline perception yet undivided response agency).',
    'Marr\'s three levels and Shea\'s Varitel Semantics prevent naive brain-decoding fallacies: genuine neural representation requires downstream *consumer exploitation* of structural or correlational correspondence.',
    'Tonegawa\'s optogenetic engrams anchor Robins\' Causal Preservationism against pure Simulationism, keeping *misremembering* distinct from *confabulation*—while Barrett\'s constructed emotion reframes affect around predictive allostasis.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Enabling Condition vs. Constitutive Content Fallacy',
        subfield: 'ncc-adversarial-collaborations',
        mechanics:
          'Confusing global causal prerequisites that allow consciousness or agency to run at all (ARAS, blood oxygen, alpha gating) with the specific representational/causal substrates carrying content.',
        canonicalExamples: ['Brainstem ARAS vs. visual cortex V4/FFA', 'Aru NCC-pr vs. NCC-substrate'],
        recognitionCue: 'Arguments claiming "Destroying region X causes coma, so X houses visual qualia."',
        teachingHook: 'Cutting a building\'s main breaker turns off every monitor—without the breaker box containing the movies.',
        linkedConceptIds: ['content-vs-state-ncc', 'ncc-prerequisites-vs-substrate-vs-consequences'],
      },
      {
        name: 'Noise-Driven Tie-Breaking vs. Reason-Responsive Agency',
        subfield: 'neuroscience-free-will-splitbrain',
        mechanics:
          'When options carry equal zero value, neural systems break symmetry via random baseline drift; mistaking tie-breaking noise for deliberative agency generates spurious skepticism.',
        canonicalExamples: ['Libet wrist flicks', 'Soon/Haynes arbitrary L/R clicks', 'Maoz arbitrary vs. $1,000 deliberate charity trials'],
        recognitionCue: 'Experimental instructions forbidding participants from using reasons or preferences.',
        teachingHook: 'If I ask you to pick between two identical blank doors, flipping an internal coin isn\'t a threat to reasoned free will.',
        linkedConceptIds: ['schurger-stochastic-accumulator', 'maoz-arbitrary-vs-deliberative-picks', 'mele-effective-intentions'],
      },
      {
        name: 'Constructive Realism (Neither Naive Tape nor Pure Fiction)',
        subfield: 'neural-representation-memory',
        mechanics:
          'Rejects rigid museum-archive or innate-fingerprint essentialism without abandoning causal biological constraints—pairing engrams with reconstruction, and allostatic interoception with conceptual categorization.',
        canonicalExamples: ['Robins Causal Preservationism + Tonegawa engrams', 'Barrett Constructed Emotion + Damasio somatic markers'],
        recognitionCue: 'False dichotomies forcing a choice between "rigid innate modules/video tapes" and "pure unconstrained fiction."',
        teachingHook: 'Real memory and real emotion are *constrained improvisation*—physical traces and visceral budgets anchor flexible construction.',
        linkedConceptIds: ['robins-causal-preservationism', 'barrett-constructed-emotion', 'tonegawa-optogenetic-engrams'],
      },
      {
        name: 'External Scientist Decoder vs. Internal Biological Consumer',
        subfield: 'neural-representation-memory',
        mechanics:
          'Machine-learning classifiers can extract latent correlations from brain scans or circuits that the organism\'s own downstream networks never read; true representation requires internal exploitation.',
        canonicalExamples: ['Shea Varitel Semantics', 'Haynes BA10 60% decoding vs. settled decision'],
        recognitionCue: 'Claims that "MVPA decodes X from region R, therefore R represents X for the agent."',
        teachingHook: 'Your sweaty palms let a polygraph technician decode nervousness, yet your palms don\'t represent beliefs to your motor cortex.',
        linkedConceptIds: ['shea-varitel-representation', 'marr-three-levels'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'mind-consciousness-qualia-self',
        targetSuiteTitle: 'Consciousness, Qualia & Personal Identity',
        bridgeConcept: 'GNWT vs. IIT 4.0 & Parfitian Fission',
        structuralParallel:
          'Suite 08\'s Cogitate tests and split-brain callosotomy studies provide the empirical spine for Suite 03\'s phenomenal-access, IIT/GNWT, and personal-identity fission debates.',
        keyContrast:
          'Suite 03 evaluates metaphysical arguments (zombies, Relation R); Suite 08 audits ERP/MEG/fMRI confounds and callosotomy psychophysics.',
        teachingBridge:
          'Show how Pinto (2017) complicates Parfit\'s neat two-stream interpretation of split brains.',
      },
      {
        targetSuiteId: 'cogsci-computation-dynamics',
        targetSuiteTitle: 'Computation, LOT, Connectionism & Dynamics',
        bridgeConcept: 'Marr\'s Three Levels & Drift-Diffusion Dynamics',
        structuralParallel:
          'Marr\'s Level-2 representations bridge symbolic/vector computation (Suite 04) with Shea\'s biological Varitel Semantics and Schurger\'s continuous dynamical accumulators.',
        keyContrast:
          'Suite 04 compares discrete Language of Thought vs. continuous neural networks; Suite 08 embeds levels and dynamical drift inside empirical motor and memory neuroscience.',
        teachingBridge:
          'Use Schurger\'s leaky stochastic accumulator as a concrete neurobiological example of dynamical attractor threshold-crossing.',
      },
      {
        targetSuiteId: 'neuro-self-psychiatry',
        targetSuiteTitle: 'Self-Model Theory, Psychiatry & Neuroethics',
        bridgeConcept: 'Confabulation, Pain Matrix & Interoceptive Psychiatry',
        structuralParallel:
          'Gazzaniga\'s Interpreter, Robins\' confabulation boundary, and Barrett\'s predictive allostasis directly explain clinical anosognosia, Korsakoff confabulation, and anxiety/interoceptive disorders in Suite 09.',
        keyContrast:
          'Suite 08 focuses on foundational neural mechanisms in agency, memory, and emotion; Suite 09 focuses on Metzinger\'s Phenomenal Self-Model, RDoC nosology, and neuroethics.',
        teachingBridge:
          'Trace how core affect dysregulation in Barrett\'s allostatic model produces psychiatric mood pathology in Suite 09.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-ncc-necessity-sufficiency',
      trapName: 'Conflating Necessary Background Conditions with Content NCCs',
      subfield: 'ncc-adversarial-collaborations',
      severity: 'Classic',
      confusedPair: 'Brainstem Arousal / Oxygenation vs. Minimal Sufficient Content NCC',
      whySmartLearnersFallForIt:
        'Damaging brainstem ARAS eliminates all consciousness, making it seem like "the seat of consciousness."',
      exactDistinction:
        'Chalmers (2000) and Koch (2016) classify ARAS as a *background enabling condition*: necessary for wakefulness, yet insufficient to specify *what* experience (red vs. blue, jazz vs. silence) occurs.',
      primarySourceDisproof: 'David Chalmers, "What Is a Neural Correlate of Consciousness?" (2000).',
      quickDiagnosticTest: 'Ask: If you stimulate ARAS in isolation, does it generate a rich visual face experience? (No.)',
      argueToExposeIt: 'Use the wall-outlet vs. screen-pixel analogy.',
    },
    {
      id: 'dist-rp-settled-decision',
      trapName: 'Treating Libet\'s -550 ms RP as an Irrevocable Unconscious Decision',
      subfield: 'neuroscience-free-will-splitbrain',
      severity: 'Lethal',
      confusedPair: 'Back-Averaged Threshold Noise / Preparatory Urge vs. Settled Intention',
      whySmartLearnersFallForIt:
        'The smooth upward EEG curve prior to `t = 0` looks visually like a charging countdown timer.',
      exactDistinction:
        'Schurger (2012) proved back-averaging spontaneous 1/f noise crossing threshold creates that ramp without any early commitment, Mele (2009) distinguished urges from intentions, and Maoz (2019) showed the RP disappears in meaningful choices.',
      primarySourceDisproof: 'Schurger et al. (2012, PNAS); Maoz et al. (2019, eLife).',
      quickDiagnosticTest: 'Check whether the task was an unmotivated arbitrary wrist flick averaged backward from `t = 0`.',
      argueToExposeIt: 'Present Schurger\'s surfer-and-ocean-wave back-averaging analogy.',
    },
    {
      id: 'dist-nagel-two-minds',
      trapName: 'Nagel (1971) Concluded Split-Brain Patients Have Exactly Two Minds',
      subfield: 'neuroscience-free-will-splitbrain',
      severity: 'Subtle',
      confusedPair: 'Sperry/Puccetti Two-Minds View vs. Nagel\'s Counting-Breakdown Skepticism',
      whySmartLearnersFallForIt:
        'Students know Nagel highlighted dramatic left/right hemisphere conflict in bisection patients.',
      exactDistinction:
        'Nagel explicitly rejected *both* "one mind" and "two minds," arguing callosotomy leaves no determinate integer count of minds and exposes ordinary unity as fragile integration.',
      primarySourceDisproof: 'Thomas Nagel, "Brain Bisection and the Unity of Consciousness" (1971, Synthese).',
      quickDiagnosticTest: 'Did the thinker endorse 2 minds (Sperry/Puccetti), 1 switched mind (Bayne), or *indeterminate* count (Nagel)?',
      argueToExposeIt: 'Quote Nagel\'s symmetry: 1 mind fails lab dissociation, 2 minds fails unified everyday life.',
    },
    {
      id: 'dist-lashley-disproved-engrams',
      trapName: 'Lashley Proved Physical Memory Engrams Do Not Exist',
      subfield: 'neural-representation-memory',
      severity: 'Classic',
      confusedPair: 'Refuting Crude Cortical Blob Localization vs. Refuting Sparse Distributed Engrams',
      whySmartLearnersFallForIt:
        'Lashley famously joked "learning just is not possible" after 30 years of failed cortical ablations.',
      exactDistinction:
        'Lashley refuted *localized single-spot cortical localization* for complex multi-sensory mazes, whereas sparse distributed Hebbian ensembles tagged optogenetically by Tonegawa & Josselyn (2012–2020) confirm physical engrams exist.',
      primarySourceDisproof: 'Josselyn & Tonegawa, "Memory Engrams" (2020, Science).',
      quickDiagnosticTest: 'Check whether blunt cortical lesions miss sparse, hippocampal-cortical distributed cell assemblies.',
      argueToExposeIt: 'Cite Liu, Ramirez & Tonegawa (2012): activating c-Fos/ChR2 dentate-gyrus ensembles triggers fear recall directly.',
    },
    {
      id: 'dist-simulationism-same-as-confabulation',
      trapName: 'Constructive Memory Means Remembering and Confabulation Are Indistinguishable',
      subfield: 'neural-representation-memory',
      severity: 'Subtle',
      confusedPair: 'Trace-Constrained Constructive Memory (Robins) vs. Unconstrained Simulationism',
      whySmartLearnersFallForIt:
        'Learning memory is "reconstructive, not a video tape" blurs the boundary between ordinary distortion and clinical fabrication.',
      exactDistinction:
        'Sarah Robins (2016) shows *misremembering* relies on a causally retained engram distorted during reconstruction, cleanly separating it from *confabulation* lacking causal trace ancestry.',
      primarySourceDisproof: 'Sarah K. Robins, "Misremembering" (2016, Philosophical Psychology).',
      quickDiagnosticTest: 'Test against DRM word lists: why does studying *bed/rest* cause *sleep* intrusion differently from Korsakoff fabrication?',
      argueToExposeIt: 'Use the smudged original photograph vs. blank-canvas painting contrast.',
    },
    {
      id: 'dist-panksepp-vs-ekman-collapse',
      trapName: 'Equating Panksepp\'s Subcortical Circuits with Ekman\'s Cortical/Facial Programs',
      subfield: 'neural-representation-memory',
      severity: 'Subtle',
      confusedPair: 'Primary-Process Subcortical Affect (Panksepp) vs. Facial-Expression Basic Emotions (Ekman)',
      whySmartLearnersFallForIt:
        'Both oppose Barrett\'s constructivism, so textbooks lump them into one undifferentiated "basic emotion" box.',
      exactDistinction:
        'Ekman focused on universal human *facial affect programs* and semantic categories, whereas Panksepp mapped 7 evolutionarily conserved *subcortical mammalian circuits* (SEEKING, RAGE, FEAR, LUST, CARE, PANIC, PLAY) operating even without neocortex.',
      primarySourceDisproof: 'Jaak Panksepp, Affective Neuroscience (1998); Paul Ekman (1992).',
      quickDiagnosticTest: 'Ask: Does this view rely on human facial photo matching (Ekman) or rat PAG/VTA stimulation (Panksepp)?',
      argueToExposeIt: 'Point out that refuting universal human scowls hits Ekman much harder than Panksepp\'s subcortical survival-affect circuits.',
    },
  ],
  questions: [
    // --- SUBFIELD 1: Q1..20 (ncc-adversarial-collaborations) ---
    {
      id: 'mcq-08-001',
      number: 1,
      tier: 'Basic',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'Chalmers NCC Minimality & Sufficiency',
      sourceAnchor: 'David Chalmers, "What Is a Neural Correlate of Consciousness?" (2000)',
      stem: 'In David Chalmers\' canonical definition of a Neural Correlate of Consciousness (NCC), why must the neural system N be *minimal* as well as sufficient?',
      options: [
        'Because dualism requires NCCs to occupy zero physical volume',
        'Because otherwise "the entire living human brain" would trivially count as an NCC, failing to isolate the specific mechanism',
        'Because consciousness is located exclusively in a single microscopic neuron',
        'Because minimal systems eliminate the need for any blood oxygen or brainstem arousal',
      ],
      correctIndex: 1,
      correctExplanation:
        'The whole brain is trivially sufficient for any conscious state, so without a *minimality* constraint, NCC research could never narrow down which specific neural circuits carry or realize conscious experience.',
      teachingTakeaway: 'Sufficiency without minimality includes the whole brain; minimality forces mechanistic localization.',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian Pineal Error',
          whyTempting: 'Chalmers discusses dualism elsewhere.',
          refutation: 'His NCC definition is empirically neutral and applies to biological neural networks.',
        },
        2: {
          trapName: 'Grandmother-Neuron Caricature',
          whyTempting: 'Minimality sounds like shrinking down to one cell.',
          refutation: 'Minimal *system* means no redundant non-contributing parts, not a single neuron.',
        },
        3: {
          trapName: 'Background Condition Omission',
          whyTempting: 'Confuses minimality with unconditional independence.',
          refutation: 'Chalmers explicitly specifies sufficiency *under background enabling conditions C*.',
        },
      },
    },
    {
      id: 'mcq-08-002',
      number: 2,
      tier: 'Basic',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'Content NCC vs. Enabling Condition',
      sourceAnchor: 'Christof Koch et al., "Neural Correlates of Consciousness: Progress and Problems" (2016)',
      stem: 'Damage to the brainstem ascending reticular activating system (ARAS) causes deep coma, yet stimulating ARAS does not produce specific visual or auditory experiences. How do Koch et al. (2016) classify ARAS?',
      options: [
        'As a post-perceptual motor reporting artifact (NCC-co)',
        'As proof that consciousness resides strictly in the cerebellum',
        'As the sole content-specific NCC for visual object recognition',
        'As a background enabling condition required for overall wakefulness rather than a content-specific NCC',
      ],
      correctIndex: 3,
      correctExplanation:
        'Brainstem ARAS supplies global neuromodulatory arousal necessary to keep cortical systems conscious, functioning as a background *enabling condition* rather than encoding specific perceptual contents like faces or color.',
      teachingTakeaway: 'ARAS turns the power supply on; cortical circuits specify what plays on the screen.',
      distractorAnalysis: {
        0: {
          trapName: 'Upstream/Downstream Swap',
          whyTempting: 'Uses Aru\'s terminology.',
          refutation: 'NCC-co is *post*-perceptual consequence; ARAS is an upstream global enabling condition.',
        },
        1: {
          trapName: 'Cerebellar Confusion',
          whyTempting: 'Cerebellum sits near brainstem.',
          refutation: 'Koch et al. explicitly cite cerebellar agenesis as evidence cerebellum is *not* an NCC.',
        },
        2: {
          trapName: 'State–Content Conflation',
          whyTempting: 'Coma abolishes visual experience too.',
          refutation: 'Losing power turns off all images, without the power cord storing image content.',
        },
      },
    },
    {
      id: 'mcq-08-003',
      number: 3,
      tier: 'Basic',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'Crick–Koch Binocular Rivalry Strategy',
      sourceAnchor: 'Crick & Koch, "Towards a Neurobiological Theory of Consciousness" (1990)',
      stem: 'Why did Crick and Koch champion *binocular rivalry* (presenting a house to the left eye and a face to the right eye simultaneously) for NCC discovery?',
      options: [
        'Because the physical retinal input stays constant while conscious perception alternates, isolating neural changes tracking subjective experience',
        'Because subjects cannot consciously see either image during rivalry',
        'Because binocular rivalry completely turns off all retinal photoreceptors',
        'Because it requires severing the corpus callosum before testing',
      ],
      correctIndex: 0,
      correctExplanation:
        'When physical input remains invariant across both eyes yet awareness flips back and forth between face and house, any neural population whose firing tracks the *subjective flip* rather than the constant retina becomes a prime NCC candidate.',
      teachingTakeaway: 'Binocular rivalry holds the physical stimulus constant so neural activity tracking *felt switches* stands out.',
      distractorAnalysis: {
        1: {
          trapName: 'Blindsight Confusion',
          whyTempting: 'Rivalry suppresses one eye.',
          refutation: 'One percept is vividly conscious at every moment, alternating over time.',
        },
        2: {
          trapName: 'Sensory Blackout Error',
          whyTempting: 'Suppression occurs for one image at a time.',
          refutation: 'Retinal photoreceptors in both eyes continue firing normally throughout.',
        },
        3: {
          trapName: 'Split-Brain Crossover',
          whyTempting: 'Binocularity involves two eyes.',
          refutation: 'Binocular rivalry is tested in intact healthy observers.',
        },
      },
    },
    {
      id: 'mcq-08-004',
      number: 4,
      tier: 'Intermediate',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'Block: P- vs. A-Consciousness Experimental Dissociation',
      sourceAnchor: 'Ned Block, "Perceptual Consciousness Overflows Cognitive Access" (2007)',
      stem: 'In Ned Block\'s interpretation of Sperling\'s partial-report and Landman\'s retro-cue experiments, what demonstrates that Phenomenal consciousness (P) overflows Access consciousness (A)?',
      options: [
        'Subjects press buttons faster with their left hand than their right hand',
        'Subjects report seeing zero letters even when cued immediately after display offset',
        'Subjects retain ~4 items globally yet a post-offset spatial cue lets them accurately report *any* cued row, suggesting all 12 items were phenomenally seen prior to access bottlenecks',
        'Subjects experience all 12 letters only when prefrontal cortex is surgically removed',
      ],
      correctIndex: 2,
      correctExplanation:
        'Because any row can be accurately retrieved when cued *after* the grid disappears, Block argues the rich high-capacity perceptual array was already phenomenally experienced (P) before working-memory selection (A) limited report to ~4 items.',
      teachingTakeaway: 'Retro-cue recovery after visual offset is Block\'s empirical wedge separating rich P-experience from narrow A-report.',
      distractorAnalysis: {
        0: {
          trapName: 'Split-Brain Swap',
          whyTempting: 'Lateralized motor timing appears in Subfield 2.',
          refutation: 'Sperling overflow measures iconic visual capacity, not hemispheric handedness.',
        },
        1: {
          trapName: 'Masking Reversal',
          whyTempting: 'Confuses Sperling with subliminal masking.',
          refutation: 'Sperling arrays are suprathreshold and vividly seen.',
        },
        3: {
          trapName: 'Lesion Fabrication',
          whyTempting: 'Block contrasts PFC vs. posterior cortex.',
          refutation: 'Sperling and Landman experiments were run on healthy intact observers.',
        },
      },
    },
    {
      id: 'mcq-08-005',
      number: 5,
      tier: 'Intermediate',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'No-Report Paradigms: Pitts & Tsuchiya',
      sourceAnchor: 'Pitts et al. (2014); Tsuchiya et al. (2015)',
      stem: 'What happened to the classic centroparietal P3b ERP component when Pitts et al. (2014) and Tsuchiya et al. (2015) removed explicit reporting and task relevance from conscious visual perception tasks?',
      options: [
        'The P3b doubled in amplitude over dorsolateral prefrontal cortex',
        'Both the P3b and early posterior Visual Awareness Negativity (VAN) vanished completely',
        'The late P3b and major frontal report signals largely disappeared while conscious seeing and early posterior VAN persisted',
        'Subjects lost all ability to track binocular rivalry with eye reflexes',
      ],
      correctIndex: 2,
      correctExplanation:
        'No-report and task-irrelevant paradigms revealed that P3b tracks task relevance and reporting execution rather than raw conscious sight—whereas early posterior VAN (~200 ms) remains closely tied to visual awareness.',
      teachingTakeaway: 'Pitts & Tsuchiya: VAN tracks conscious vision; P3b tracks reporting and task relevance.',
      distractorAnalysis: {
        0: {
          trapName: 'Opposite Polarity Error',
          whyTempting: 'GNWT expected P3b to persist.',
          refutation: 'Removing report abolished P3b rather than amplifying it.',
        },
        1: {
          trapName: 'Total Wipeout Error',
          whyTempting: 'Assumes all ERPs come from button presses.',
          refutation: 'Early posterior VAN persisted when stimuli were consciously seen without task report.',
        },
        3: {
          trapName: 'OKN Failure Falsehood',
          whyTempting: 'OKN replaces button presses.',
          refutation: 'Optokinetic nystagmus (OKN) reliably tracked perceived rivalry switches without buttons.',
        },
      },
    },
    {
      id: 'mcq-08-006',
      number: 6,
      tier: 'Advanced',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'Aru et al.: Tripartite NCC Distillation',
      sourceAnchor: 'Jaan Aru et al., "Distilling the Neural Correlates of Consciousness" (2012)',
      stem: 'In Aru, Bachmann, Singer, and Melloni\'s (2012) framework, why is a naive "Seen minus Unseen" brain contrast methodologically impure?',
      options: [
        'Because subtractive contrast inevitably mixes true constitutive NCC substrates with upstream prerequisites (NCC-pr) and downstream consequences (NCC-co)',
        'Because consciousness only exists during deep slow-wave sleep',
        'Because "Unseen" stimuli never enter the eyes or V1',
        'Because fMRI cannot measure blood oxygenation in parietal cortex',
      ],
      correctIndex: 0,
      correctExplanation:
        'A standard threshold-contrast lumps together pre-perceptual attention/phase gating (NCC-pr), the actual constitutive substrate (NCC), and post-perceptual memory/confidence/report processes (NCC-co).',
      teachingTakeaway: 'Seen > Unseen = Prerequisites + Substrate + Consequences; you must distill out the flanks.',
      distractorAnalysis: {
        1: {
          trapName: 'Sleep Inversion',
          whyTempting: 'Deep sleep has low consciousness.',
          refutation: 'Dreamless slow-wave sleep is typically the low-consciousness baseline.',
        },
        2: {
          trapName: 'Retinal Cutoff Error',
          whyTempting: 'Unseen feels like zero input.',
          refutation: 'Masked unseen stimuli strongly activate retina and early V1 feedforward sweeps.',
        },
        3: {
          trapName: 'Modality Falsehood',
          whyTempting: 'Parietal cortex is implicated in attention.',
          refutation: 'fMRI measures BOLD robustly across parietal and frontal lobes.',
        },
      },
    },
    {
      id: 'mcq-08-007',
      number: 7,
      tier: 'Intermediate',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'GNWT vs. Posterior Hot Zone Anatomy',
      sourceAnchor: 'Dehaene & Changeux (2011); Boly, Koch, Tononi et al. (2017)',
      stem: 'How do Global Neuronal Workspace Theory (GNWT) and Integrated Information Theory (IIT) differ anatomically on the primary cortical locus of visual consciousness?',
      options: [
        'GNWT locates consciousness in the cerebellum, whereas IIT locates it in the spinal cord',
        'Both theories agree consciousness requires complete removal of posterior sensory cortex',
        'IIT requires prefrontal motor cortex ignition while GNWT relies strictly on primary V1 feedforward sweeps',
        'GNWT locates conscious ignition in long-range fronto-parietal networks (especially PFC), whereas IIT locates the core substrate in the temporo-parieto-occipital "posterior hot zone"',
      ],
      correctIndex: 3,
      correctExplanation:
        'GNWT emphasizes nonlinear global broadcast across prefrontal and parietal association hubs, whereas IIT places maximal intrinsic cause-effect integration (Phi) in posterior sensory grid architectures ("posterior hot zone").',
      teachingTakeaway: 'Front-of-brain global broadcast (GNWT) vs. Back-of-brain sensory lattice (IIT).',
      distractorAnalysis: {
        0: {
          trapName: 'Subcortical Swap',
          whyTempting: 'Cerebellum has many neurons.',
          refutation: 'Neither theory places cortical consciousness in cerebellum or spinal cord.',
        },
        1: {
          trapName: 'Sensory Ablation Absurdity',
          whyTempting: 'None.',
          refutation: 'Both theories treat posterior sensory processing as supplying perceptual representations.',
        },
        2: {
          trapName: 'Theory Flip',
          whyTempting: 'Reverses front and back.',
          refutation: 'GNWT is the prefrontal ignition theory; IIT is the posterior hot-zone theory.',
        },
      },
    },
    {
      id: 'mcq-08-008',
      number: 8,
      tier: 'Expert',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'Templeton Cogitate (2023/2025) Pre-Registered Predictions',
      sourceAnchor: 'Cogitate Consortium (Melloni, Mudrik, Pitts et al., 2023/2025)',
      stem: 'Which exact combination of empirical findings emerged from the Templeton Cogitate adversarial collaboration testing IIT and GNWT?',
      options: [
        'PFC showed strong ignition at both onset and offset while posterior cortex showed zero stimulus-duration decoding',
        'Sustained posterior content decoding tracked stimulus duration (favoring IIT), while PFC lacked predicted offset ignition (challenging GNWT) AND sustained posterior inter-areal synchrony failed (challenging IIT)',
        'Both theories had 100% of their pre-registered predictions confirmed without anomaly',
        'Cerebellar gamma synchrony outperformed both prefrontal and posterior cortex',
      ],
      correctIndex: 1,
      correctExplanation:
        'Cogitate produced an asymmetric challenge to *both* frameworks: sustained posterior decoding matched stimulus duration (a win for IIT over GNWT, whose PFC offset ignition failed), yet IIT\'s predicted sustained posterior synchrony failed to appear while PFC did decode categories at onset.',
      teachingTakeaway: 'Cogitate scorecard: IIT won sustained posterior content, lost sustained posterior synchrony; GNWT got PFC onset, lost PFC offset.',
      distractorAnalysis: {
        0: {
          trapName: 'Unqualified GNWT Victory',
          whyTempting: 'Tests whether learner actually knows Cogitate\'s outcome.',
          refutation: 'PFC offset ignition largely failed and posterior sustained decoding succeeded.',
        },
        2: {
          trapName: 'Polite Compromise Myth',
          whyTempting: 'Assumes neutral consortia declare both right.',
          refutation: 'Both theories suffered genuine empirical falsification pressure on locked predictions.',
        },
        3: {
          trapName: 'Cerebellar Red Herring',
          whyTempting: 'Cerebellum contrasts with cortex in IIT.',
          refutation: 'Cogitate contrasted prefrontal GNWT hubs against posterior cortical hot zones.',
        },
      },
    },
    {
      id: 'mcq-08-009',
      number: 9,
      tier: 'Expert',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'Fink: Look Deeper — Structural Isomorphism',
      sourceAnchor: 'Sascha Benjamin Fink, "A Deeper Look at the Neural Correlates of Consciousness" (2016)',
      stem: 'What methodological demand does Sascha Benjamin Fink (2016) add beyond standard regional NCC correlation?',
      options: [
        'Restricting NCC studies exclusively to single-cell organisms',
        'Abandoning neuroscience completely for Cartesian introspection',
        'Scanning only patients under general anesthesia',
        'Demanding phenomenal-neural *structural isomorphism*, where similarity and transition relations in neural geometry mirror similarity relations in phenomenal space',
      ],
      correctIndex: 3,
      correctExplanation:
        'Fink argues that mere correlation ("region N activates when red is seen") cannot distinguish true substrates from arbitrary readouts; genuine NCCs should exhibit *structural isomorphism* between neural state spaces and phenomenal similarity spaces.',
      teachingTakeaway: 'Fink (2016): Don\'t match single blobs to single qualia; map phenomenal geometry onto neural geometry.',
      distractorAnalysis: {
        0: {
          trapName: 'Protozoa Red Herring',
          whyTempting: 'Minimal organisms arise in basal cognition.',
          refutation: 'Fink addresses human and mammalian cortical NCC methodology.',
        },
        1: {
          trapName: 'Anti-Science Misreading',
          whyTempting: '"Critique of NCC" sounds anti-neuroscience.',
          refutation: 'Fink wants *deeper geometric neuroimaging* (like RSA), not abandoning neuroscience.',
        },
        2: {
          trapName: 'Anesthesia Nonsense',
          whyTempting: 'Anesthesia probes state NCCs.',
          refutation: 'Fink targets *content* geometry during awake conscious experience.',
        },
      },
    },
    {
      id: 'mcq-08-010',
      number: 10,
      tier: 'Intermediate',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'Pain Dual Matrix: Lateral vs. Medial Pathways',
      sourceAnchor: 'Hardcastle (1999); Melzack & Wall (1965)',
      stem: 'In the dual pain-matrix model, how do the *lateral* (VPL thalamus → S1/S2) and *medial* (intralaminar thalamus → dACC / anterior insula) pathways divide labor?',
      options: [
        'Lateral handles conscious dreaming while medial controls circadian sleep cycles',
        'Lateral encodes sensory-discriminative features (location, sharpness, intensity), whereas medial mediates affective-motivational unpleasantness and suffering',
        'Lateral inhibits all pain via PAG while medial creates peripheral skin blisters',
        'Both pathways identically encode spatial dermatome coordinates without emotional tone',
      ],
      correctIndex: 1,
      correctExplanation:
        'Pain splits anatomically into a lateral sensory-discriminative branch (identifying where and how sharp a stimulus is) and a medial affective-motivational branch (generating distress, aversion, and suffering).',
      teachingTakeaway: 'Lateral = GPS + intensity meter; Medial = emotional alarm and suffering.',
      distractorAnalysis: {
        0: {
          trapName: 'Sleep Circuit Swap',
          whyTempting: 'Thalamus regulates sleep too.',
          refutation: 'Spinothalamic lateral/medial bifurcation specifically structures pain.',
        },
        2: {
          trapName: 'Descending/Peripheral Confusion',
          whyTempting: 'PAG–RVM is the descending gate.',
          refutation: 'PAG–RVM modulates dorsal horn top-down; S1/S2 and dACC/insula are ascending cortical targets.',
        },
        3: {
          trapName: 'Monolithic Pain Error',
          whyTempting: 'Folk intuition treats pain as unified.',
          refutation: 'Pain asymbolia proves affective suffering and sensory location dissociate.',
        },
      },
    },
    {
      id: 'mcq-08-011',
      number: 11,
      tier: 'Advanced',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'Pain Asymbolia & Pure Perceptualism',
      sourceAnchor: 'Nikola Grahek (2007); Murat Aydede (2019)',
      stem: 'Why does *pain asymbolia* (following posterior insular disconnection) undermine naive non-evaluative perceptual representationalism about pain?',
      options: [
        'Because asymbolic patients hallucinate injuries on other people\'s bodies',
        'Because asymbolic patients only feel pain during REM sleep',
        'Because asymbolic patients accurately sense and localize pinpricks as "pain" yet feel zero affective hurtfulness or aversion—dissociating damage perception from suffering',
        'Because asymbolic patients have severed spinal nerves and feel zero tactile sensation',
      ],
      correctIndex: 2,
      correctExplanation:
        'If feeling pain were simply perceiving bodily damage like seeing red, intact sensory localization in pain asymbolia should suffice for normal pain. Instead, losing medial affective valuation strips away pain\'s felt awfulness.',
      teachingTakeaway: 'Asymbolia keeps sensory damage detection intact while deleting affective hurtfulness.',
      distractorAnalysis: {
        0: {
          trapName: 'Mirror-Touch Confusion',
          whyTempting: 'Sounds exotic.',
          refutation: 'Asymbolics localize stimuli accurately on their *own* skin.',
        },
        1: {
          trapName: 'Sleep-Stage Invention',
          whyTempting: 'None.',
          refutation: 'Asymbolia is tested in fully awake patients.',
        },
        3: {
          trapName: 'Congenital Insensitivity Swap',
          whyTempting: 'Both involve failing to avoid injury.',
          refutation: 'CIP lacks nociceptive sensation entirely; asymbolics feel sharp pinpricks clearly without minding them.',
        },
      },
    },
    {
      id: 'mcq-08-012',
      number: 12,
      tier: 'Intermediate',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'No-Report Limitations: "No-Report ≠ No-Cognition"',
      sourceAnchor: 'Tsuchiya et al. (2015); Block (2019)',
      stem: 'What critical methodological caveat applies even to cleanly designed *no-report* paradigms?',
      options: [
        'Removing overt button presses does *not* automatically eliminate covert post-perceptual cognition ("no-report ≠ no-cognition"), and reduces trial-by-trial certainty about what was seen',
        'No-report paradigms require destroying prefrontal cortex with TMS first',
        'Eye-tracking OKN measures only unconscious V1 responses',
        'Removing overt button presses guarantees zero covert thought, spontaneous evaluation, or silent naming occurs during passive viewing',
      ],
      correctIndex: 0,
      correctExplanation:
        'Subjects viewing stimuli passively without pressing buttons can still silently evaluate, recognize, or reflect on them—while dropping behavioral report trades away direct trial-by-trial report verification.',
      teachingTakeaway: 'No-report eliminates motor/task-report confounds, NOT guaranteed covert mental chatter.',
      distractorAnalysis: {
        1: {
          trapName: 'Invasive Fiction',
          whyTempting: 'TMS is used in NCC causal studies.',
          refutation: 'No-report uses intact subjects with OKN/pupil/passive designs.',
        },
        2: {
          trapName: 'OKN Validity Denial',
          whyTempting: 'Pupil/eye movements can be reflexive.',
          refutation: 'OKN direction reliably correlates with *consciously perceived* rival motion validated in pre-calibration.',
        },
        3: {
          trapName: 'Over-Claimed Purity',
          whyTempting: 'Sounds like the goal of no-report.',
          refutation: 'Bored subjects can still covertly categorize or mind-wander.',
        },
      },
    },
    {
      id: 'mcq-08-013',
      number: 13,
      tier: 'Basic',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'Cerebellum vs. Posterior Cortex in IIT',
      sourceAnchor: 'Christof Koch et al. (2016); Tononi et al. (2016)',
      stem: 'Why does the human cerebellum—despite containing roughly four times as many neurons (~69 billion) as the entire cerebral cortex—appear largely irrelevant to generating conscious experience?',
      options: [
        'Because cerebellar wiring consists predominantly of modular, parallel feedforward microcircuits lacking the recurrent, globally integrated grid architecture required for high Phi',
        'Because the cerebellum is disconnected from all sensory and motor inputs',
        'Because consciousness is strictly localized in the brainstem pineal gland',
        'Because cerebellar neurons lack action potentials entirely',
      ],
      correctIndex: 0,
      correctExplanation:
        'Clinical cerebellar agenesis spares consciousness remarkably well because cerebellar modules run largely parallel and non-recurrent—proving integrated *recurrent connectivity*, not sheer neuron count, matters for NCCs.',
      teachingTakeaway: '69 billion parallel feedforward modules (cerebellum) yield near-zero Phi; 16 billion recurrent cortical neurons support experience.',
      distractorAnalysis: {
        1: {
          trapName: 'Isolation Error',
          whyTempting: 'Cerebellum lacks consciousness.',
          refutation: 'Cerebellum receives massive sensory/motor projections for smooth coordination.',
        },
        2: {
          trapName: 'Cartesian Pineal Trap',
          whyTempting: 'Historical nod.',
          refutation: 'Descartes\' pineal hypothesis is long refuted.',
        },
        3: {
          trapName: 'Neurobiology Falsehood',
          whyTempting: 'Some retinal cells are graded.',
          refutation: 'Cerebellar Purkinje and granule cells fire abundant action potentials.',
        },
      },
    },
    {
      id: 'mcq-08-014',
      number: 14,
      tier: 'Advanced',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'Hardcastle: The Myth of Pain',
      sourceAnchor: 'Valerie Gray Hardcastle, The Myth of Pain (1999)',
      stem: 'What does Valerie Gray Hardcastle mean by calling unitary "pain" a *myth* in neurophilosophy?',
      options: [
        'That animals lack all nociceptive withdrawal reflexes',
        'That physical tissue injury never causes subjective suffering',
        'That folk psychology collapses distinct, dissociable neurobiological pain-processing and pain-inhibiting systems (sensory, affective, descending modulation) into one monolithic sensation',
        'That morphine works purely by blocking peripheral A-delta skin receptors',
      ],
      correctIndex: 2,
      correctExplanation:
        'Hardcastle argues our everyday singular word "pain" masks a complex interplay of distinct dual ascending processing systems and descending PAG–RVM inhibitory systems—so no single unitary neural center corresponds to folk "pain."',
      teachingTakeaway: 'Hardcastle doesn\'t deny suffering; she exposes folk "pain" as an umbrella over dissociable sensory, affective, and inhibitory circuits.',
      distractorAnalysis: {
        0: {
          trapName: 'Cartesian Animal Denial',
          whyTempting: 'Historical dualist error.',
          refutation: 'Hardcastle examines conserved mammalian pain-processing/inhibitory architecture.',
        },
        1: {
          trapName: 'Literal Denial Caricature',
          whyTempting: 'Matches the title "Myth of Pain" naively.',
          refutation: 'Hardcastle is a realist about nociceptive and affective brain systems.',
        },
        3: {
          trapName: 'Pharmacology Error',
          whyTempting: 'Opioids reduce pain.',
          refutation: 'Morphine acts centrally on PAG/RVM and medial affective circuits as well as dorsal horn.',
        },
      },
    },
    {
      id: 'mcq-08-015',
      number: 15,
      tier: 'Intermediate',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'Melzack & Wall: Gate Control Theory',
      sourceAnchor: 'Ronald Melzack & Patrick D. Wall, "Pain Mechanisms: A New Theory" (1965, Science)',
      stem: 'How did Melzack and Wall\'s Gate Control Theory explain why rubbing a bumped shin—or intense combat stress—dramatically lowers felt pain?',
      options: [
        'Peripheral skin nerves instantly regenerate within milliseconds',
        'Large mechanoreceptive A-beta fibers and descending brainstem (PAG–RVM) signals modulate dorsal-horn transmission cells, "closing the spinal gate" on ascending nociception',
        'Pain signals bypass the spinal cord completely via the optic nerve',
        'S1 somatosensory cortex shuts down all tactile awareness permanently',
      ],
      correctIndex: 1,
      correctExplanation:
        'Non-nociceptive A-beta touch fibers activate inhibitory dorsal-horn interneurons, while top-down cognitive/emotional signals via PAG–RVM actively gate whether ascending nociceptive signals reach cortical pain matrices.',
      teachingTakeaway: 'Dorsal horn isn\'t a passive copper wire—A-beta touch and top-down PAG–RVM signals dynamically gate pain upward.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Impossibility',
          whyTempting: 'None.',
          refutation: 'Rubbing modulates synaptic gating, not tissue regeneration.',
        },
        2: {
          trapName: 'Anatomical Nonsense',
          whyTempting: 'None.',
          refutation: 'Body nociception enters spinal dorsal horn before ascending spinothalamic tracts.',
        },
        3: {
          trapName: 'Cortical Shutdown Error',
          whyTempting: 'Distraction reduces pain.',
          refutation: 'Tactile awareness remains intact while nociceptive gating inhibits transmission.',
        },
      },
    },
    {
      id: 'mcq-08-016',
      number: 16,
      tier: 'Expert',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'Aydede & IASP 2020 Pain Definition',
      sourceAnchor: 'Murat Aydede, "Does the IASP Definition of Pain Need Updating?" (2019)',
      stem: 'Why does the International Association for the Study of Pain (IASP) define pain as "an unpleasant sensory and emotional experience *associated with, or resembling that associated with*, actual or potential tissue damage"?',
      options: [
        'To classify asymptomatic silent tissue inflammation as intense pain',
        'To endorse pure behaviorist withdrawal-reflex criteria',
        'To require confirmed peripheral tissue biopsy before diagnosing clinical pain',
        'To preserve pain\'s status as a subjective, multi-dimensional conscious experience—covering phantom-limb and neuropathic pain where peripheral tissue damage is absent',
      ],
      correctIndex: 3,
      correctExplanation:
        'By anchoring pain in *unpleasant sensory and emotional experience* that *resembles* damage-associated states, the IASP respects subjective authority in chronic neuropathic and phantom pain without requiring peripheral nociception.',
      teachingTakeaway: 'IASP guards subjectivity: pain cannot be reduced to measurable tissue injury or peripheral nociceptor spikes.',
      distractorAnalysis: {
        0: {
          trapName: 'Unconscious Pain Paradox',
          whyTempting: 'Tissue damage occurs without feeling.',
          refutation: 'Without unpleasant experience, silent inflammation is not pain.',
        },
        1: {
          trapName: 'Behaviorism Trap',
          whyTempting: 'Non-verbal animals express withdrawal.',
          refutation: 'The IASP note explicitly rejects reducing pain to verbal report or reflex alone.',
        },
        2: {
          trapName: 'Biomarker Imperialism',
          whyTempting: 'Clinicians seek objective tests.',
          refutation: 'IASP explicitly rejects tissue damage as necessary for pain.',
        },
      },
    },
    {
      id: 'mcq-08-017',
      number: 17,
      tier: 'Advanced',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'GNWT Offset Ignition Prediction Failure',
      sourceAnchor: 'Cogitate Consortium (2023/2025)',
      stem: 'In the Cogitate adversarial collaboration, why was the absence of clear prefrontal decoding/ignition at *stimulus offset* a direct hit to GNWT?',
      options: [
        'Because MEG cannot detect prefrontal cortex signals at any latency',
        'Because GNWT predicts consciousness fades permanently after the first stimulus ever seen',
        'Because GNWT models conscious awareness as tracking workspace *updates*—predicting phasic fronto-parietal ignition at *both* stimulus appearance (onset) and disappearance (offset)',
        'Because IIT requires prefrontal offset ignition to compute Phi',
      ],
      correctIndex: 2,
      correctExplanation:
        'Under GNWT, the global workspace updates discretely whenever conscious content changes—meaning both stimulus onset *and* stimulus offset should ignite prefrontal workspace representations, whereas Cogitate observed onset decoding without reliable offset ignition.',
      teachingTakeaway: 'GNWT bet on discrete onset + offset PFC ignition; Cogitate found onset without expected offset.',
      distractorAnalysis: {
        0: {
          trapName: 'Sensor Limitation Myth',
          whyTempting: 'Deep subcortical sources are harder for MEG.',
          refutation: 'Cogitate used intracranial iEEG and fMRI alongside MEG—and detected PFC *onset* decoding cleanly.',
        },
        1: {
          trapName: 'Absurd Strawman',
          whyTempting: 'None.',
          refutation: 'Workspace refreshes continuously across experiences.',
        },
        3: {
          trapName: 'Theory Swap',
          whyTempting: 'Flips IIT and GNWT predictions.',
          refutation: 'IIT predicted *sustained* posterior representation matching duration, not phasic PFC offset.',
        },
      },
    },
    {
      id: 'mcq-08-018',
      number: 18,
      tier: 'Basic',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'VAN vs. P3b Temporal Signatures',
      sourceAnchor: 'Koivisto & Revonsuo (2010); Förster et al. (2020)',
      stem: 'Which scalp EEG signature peaks early (~180–260 ms) over posterior occipital-temporal sites and tracks conscious perception even when stimuli are task-irrelevant?',
      options: [
        'The Bereitschaftspotential (Readiness Potential)',
        'The centroparietal P3b late positivity',
        'The N400 semantic incongruity wave',
        'The Visual Awareness Negativity (VAN)',
      ],
      correctIndex: 3,
      correctExplanation:
        'VAN emerges around ~200 ms over posterior visual regions whenever a visual stimulus is consciously perceived—surviving no-report manipulations that extinguish the later (~400 ms) centroparietal P3b.',
      teachingTakeaway: 'Early posterior VAN (~200 ms) = candidate visual awareness marker; late P3b (~400 ms) = task/report access.',
      distractorAnalysis: {
        0: {
          trapName: 'Motor Potential Swap',
          whyTempting: 'RP is also a negative ERP.',
          refutation: 'RP sits over SMA prior to voluntary movement, not post-stimulus occipital vision.',
        },
        1: {
          trapName: 'Report Confound Marker',
          whyTempting: 'Famous GNWT marker.',
          refutation: 'P3b vanishes under task-irrelevant no-report viewing.',
        },
        2: {
          trapName: 'Linguistic ERP Swap',
          whyTempting: 'Another canonical ERP.',
          refutation: 'N400 tracks semantic violation in language, not visual visibility.',
        },
      },
    },
    {
      id: 'mcq-08-019',
      number: 19,
      tier: 'Advanced',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'De Graaf / Aru Causal Perturbation Trap',
      sourceAnchor: 'De Graaf, Hsieh & Sack (2012); Aru et al. (2012)',
      stem: 'If applying disruptive TMS to brain region R during a task abolishes conscious perception of a target, why does that *still* fail to prove R is the constitutive NCC substrate?',
      options: [
        'Because TMS only affects non-human primates',
        'Because disabling an upstream prerequisite (NCC-pr, such as attentional gating or relay) also abolishes downstream conscious perception without R being the constitutive substrate',
        'Because constitutive substrates can never be altered by physical stimulation',
        'Because TMS exclusively amplifies P3b amplitude',
      ],
      correctIndex: 1,
      correctExplanation:
        'Causal necessity via TMS/lesion cannot separate an indispensable upstream *prerequisite* (e.g., cutting the cable feeding visual cortex) from the constitutive NCC substrate itself—just as unplugging an antenna kills the TV picture without the antenna *being* the screen.',
      teachingTakeaway: 'Causal necessity via TMS hits both NCC-pr and NCC-substrate; you still must isolate constitutive sufficiency.',
      distractorAnalysis: {
        0: {
          trapName: 'Species Error',
          whyTempting: 'None.',
          refutation: 'TMS is a standard non-invasive human perturbation tool.',
        },
        2: {
          trapName: 'Dualist Immunity Error',
          whyTempting: 'Assumes consciousness resists physics.',
          refutation: 'Direct TMS to visual cortex (V1/MT) genuinely alters phosphenes and motion qualia.',
        },
        3: {
          trapName: 'Artifact Misattribution',
          whyTempting: 'None.',
          refutation: 'TMS disrupts local cortical timing/firing rather than boosting P3b.',
        },
      },
    },
    {
      id: 'mcq-08-020',
      number: 20,
      tier: 'Expert',
      subfield: 'ncc-adversarial-collaborations',
      topic: 'Cogitate IIT Synchrony Miss',
      sourceAnchor: 'Cogitate Consortium (2023/2025)',
      stem: 'Why did Cogitate\'s failure to find sustained gamma/alpha inter-areal synchrony within posterior cortex challenge IIT\'s empirical predictions?',
      options: [
        'Because IIT predicts that sustained conscious visual experience requires sustained *functional integration* among posterior regions across the stimulus duration, operationalized in Cogitate via inter-areal posterior synchrony',
        'Because IIT denies that posterior cortex contains any excitatory neurons',
        'Because Cogitate proved humans cannot perceive images lasting longer than 500 ms',
        'Because IIT equates consciousness strictly with prefrontal dopamine release',
      ],
      correctIndex: 0,
      correctExplanation:
        'IIT\'s Integration axiom requires parts of the posterior hot zone to interact irreducibly as a unified whole; Cogitate pre-registered sustained posterior inter-areal connectivity/synchrony as that operational signature, which largely failed to hold across duration.',
      teachingTakeaway: 'IIT won on sustained posterior *content* decoding, yet missed on sustained posterior *synchrony*.',
      distractorAnalysis: {
        1: {
          trapName: 'Anatomical Absurdity',
          whyTempting: 'None.',
          refutation: 'Posterior cortex is rich in excitatory pyramidal grids.',
        },
        2: {
          trapName: 'Experimental Falsehood',
          whyTempting: 'None.',
          refutation: 'Cogitate displayed stimuli up to 1.5 seconds specifically to test sustained duration.',
        },
        3: {
          trapName: 'Neurotransmitter Red Herring',
          whyTempting: 'Dopamine modulates PFC.',
          refutation: 'IIT is a causal-information structural theory centered posteriorly.',
        },
      },
    },

    // --- SUBFIELD 2: Q21..40 (neuroscience-free-will-splitbrain) ---
    {
      id: 'mcq-08-021',
      number: 21,
      tier: 'Basic',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Libet (1983) Chronology',
      sourceAnchor: 'Benjamin Libet et al., "Time of Conscious Intention to Act" (1983, Brain)',
      stem: 'In Benjamin Libet\'s classic 1983 wrist-flexion experiment, what is the standard temporal sequence observed across averaged trials?',
      options: [
        'Muscle EMG (-550 ms) → Readiness Potential (-200 ms) → Conscious W-time (0 ms)',
        'Readiness Potential onset (~ -550 ms) → Conscious W-time urge awareness (~ -200 ms) → Muscle EMG (0 ms)',
        'Conscious W-time occurs 7 seconds after the muscle finishes flexing',
        'Conscious W-time (-550 ms) → Readiness Potential (-200 ms) → Muscle EMG (0 ms)',
      ],
      correctIndex: 1,
      correctExplanation:
        'Libet found the averaged SMA Readiness Potential (Type II) rising around -550 ms prior to EMG muscle onset (0 ms), preceding reported awareness of the urge to move (W-time) at roughly -200 ms by ~350 ms.',
      teachingTakeaway: 'Memorize: RP (-550 ms) → W-time (-200 ms) → EMG (0 ms).',
      distractorAnalysis: {
        0: {
          trapName: 'Backwards Causation Error',
          whyTempting: 'Mixes up acronyms.',
          refutation: 'EMG marks peripheral muscle contraction at `t = 0`.',
        },
        2: {
          trapName: 'Haynes Scale Confusion',
          whyTempting: '7–10s appears in Soon/Haynes fMRI.',
          refutation: 'Soon/Haynes found signals 7–10s *before*, not after movement.',
        },
        3: {
          trapName: 'Temporal Inversion',
          whyTempting: 'Folk common sense expects intention first.',
          refutation: 'The entire puzzle arises because RP preceded W-time.',
        },
      },
    },
    {
      id: 'mcq-08-022',
      number: 22,
      tier: 'Intermediate',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Libet\'s "Free Won\'t" Veto',
      sourceAnchor: 'Benjamin Libet, "Do We Have Free Will?" (1999)',
      stem: 'Contrary to popular summaries claiming Libet proved hard determinism, how did Libet himself argue conscious agency survives his 1983 data?',
      options: [
        'By proposing a ~150–200 ms "free won\'t" window between W-time and muscle firing during which conscious will can veto an unconsciously initiated urge',
        'By rejecting all EEG measurements as electrical artifacts',
        'By arguing the cerebellum creates conscious moral deliberation',
        'By claiming subjects consciously initiate the Readiness Potential via quantum tunneling',
      ],
      correctIndex: 0,
      correctExplanation:
        'Libet observed a ~200 ms gap between W-time and motor execution—and demonstrated experimentally that subjects could abort prepared movements—leading him to champion conscious *veto* power ("free won\'t").',
      teachingTakeaway: 'Libet defended "free won\'t" (~200 ms veto), not pop-science hard determinism.',
      distractorAnalysis: {
        1: {
          trapName: 'Self-Refutation',
          whyTempting: 'None.',
          refutation: 'Libet pioneered those EEG RP measurements.',
        },
        2: {
          trapName: 'Anatomical Swap',
          whyTempting: 'None.',
          refutation: 'RP arises in supplementary motor area (SMA), not cerebellum.',
        },
        3: {
          trapName: 'Quantum Penrose-Hameroff Swap',
          whyTempting: 'Libet had dualist sympathies.',
          refutation: 'Libet proposed a conscious mental field / veto, not quantum microtubule tunneling.',
        },
      },
    },
    {
      id: 'mcq-08-023',
      number: 23,
      tier: 'Intermediate',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Soon & Haynes fMRI Decoding Accuracy',
      sourceAnchor: 'Soon, Brass, Heinze & Haynes (2008, Nature Neuroscience)',
      stem: 'In Soon and Haynes\' (2008) fMRI study predicting left vs. right button choices 7–10 seconds prior to awareness from frontopolar cortex (BA10) and precuneus, what critical limitation undermines claims of "100% unconscious pre-determination"?',
      options: [
        'fMRI measures signals exclusively from the peripheral wrist muscles',
        'The study tested $10,000 real-world financial investments',
        'Decoding accuracy was only ~60% (versus 50% chance) on unmotivated arbitrary button picks—indicating weak statistical bias, not deterministic certainty',
        'Participants were asleep throughout the scanner session',
      ],
      correctIndex: 2,
      correctExplanation:
        'A ~60% classifier accuracy (40% error!) on arbitrary left-right tie-breaks reveals modest preparatory bias or lingering trial-history drift—not an irrevocable unconscious choice settling action 10 seconds ahead.',
      teachingTakeaway: '60% vs. 50% chance in an arbitrary button press = weak statistical bias, not deterministic fate.',
      distractorAnalysis: {
        0: {
          trapName: 'Modality Error',
          whyTempting: 'Confuses fMRI with EMG.',
          refutation: 'fMRI imaged cortical BOLD signals in BA10 and precuneus.',
        },
        1: {
          trapName: 'Maoz Task Swap',
          whyTempting: 'High-stakes charity choices appear later.',
          refutation: 'Soon/Haynes used strictly arbitrary L/R button clicks; Maoz (2019) introduced $1,000 charity stakes.',
        },
        3: {
          trapName: 'Task Falsehood',
          whyTempting: 'None.',
          refutation: 'Subjects tracked a visual letter stream while awake.',
        },
      },
    },
    {
      id: 'mcq-08-024',
      number: 24,
      tier: 'Advanced',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Schurger Stochastic Accumulator Refutation',
      sourceAnchor: 'Schurger, Sitt & Dehaene (2012, PNAS)',
      stem: 'According to Aaron Schurger\'s (2012) leaky stochastic accumulator model, why does the classic EEG Readiness Potential slope steadily upward ~500 ms before a self-paced movement?',
      options: [
        'Because subjects secretly glance at a hidden warning light',
        'Because EMG electrodes leak electrical current backward into the scalp',
        'Because the prefrontal cortex broadcasts a settled motor command 550 ms early on every trial',
        'Because aligning and back-averaging EEG solely onto moments when spontaneous 1/f baseline noise crosses a movement threshold manufactures an apparent upward ramp',
      ],
      correctIndex: 3,
      correctExplanation:
        'When there is no reason to act now vs. later, random cortical fluctuations drift beneath a decision bound; conditioning backward from threshold crossings (`t = 0`) creates selection bias that looks like a pre-planned ramp even though crossing happens near W-time.',
      teachingTakeaway: 'Back-averaging random wave crossings fabricates an illusory pre-decision ramp.',
      distractorAnalysis: {
        0: {
          trapName: 'External Cue Invention',
          whyTempting: 'Interrupt clicks were used in Schurger\'s follow-up test.',
          refutation: 'Standard Libet trials are self-paced with no warning light.',
        },
        1: {
          trapName: 'Electrical Artifact Error',
          whyTempting: 'EEG has artifacts.',
          refutation: 'The RP is genuine cortical drift—only its causal *interpretation* as a pre-decision plan is illusory.',
        },
        2: {
          trapName: 'Classic Libet Premise',
          whyTempting: 'That is the exact interpretation Schurger refutes.',
          refutation: 'Schurger shows no early settled decision is required to produce the RP.',
        },
      },
    },
    {
      id: 'mcq-08-025',
      number: 25,
      tier: 'Advanced',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Mele: Urges vs. Effective Intentions',
      sourceAnchor: 'Alfred R. Mele, Effective Intentions (2009)',
      stem: 'Which conceptual distinction does Alfred Mele deploy to block Libet\'s inference that unconscious brain processes settle human actions before conscious will arrives?',
      options: [
        'Distinguishing right-hemisphere speech from left-hemisphere motor control',
        'Distinguishing early preparatory *urges/inclinations* from settled *effective proximal/distal intentions*, and arbitrary wrist flicks from reason-guided deliberation',
        'Distinguishing Cartesian res cogitans from extended pineal glands',
        'Distinguishing fMRI BOLD signals from optogenetic ChR2 lasers',
      ],
      correctIndex: 1,
      correctExplanation:
        'Mele shows an early neural signal at -550 ms tracks at most an *urge* or preparatory bias (reversible and non-committal), not an effective proximal intention—and unmotivated wrist flicks ignore reasoned *distal* intentions.',
      teachingTakeaway: 'Mele: An early *urge* to flick a wrist ≠ an effective *intention* formed by deliberation.',
      distractorAnalysis: {
        0: {
          trapName: 'Split-Brain Reversal',
          whyTempting: 'Swaps hemispheres backwards.',
          refutation: 'Left hemisphere typically houses speech, not right; and Mele analyzes Libet tasks.',
        },
        2: {
          trapName: 'Dualist Attribution',
          whyTempting: 'Dualists defend free will too.',
          refutation: 'Mele argues within naturalistic philosophy compatible with physicalism.',
        },
        3: {
          trapName: 'Subfield 3 / Tool Swap',
          whyTempting: 'Mentions real neuro methods.',
          refutation: 'Mele (2009) addresses EEG RP/W-time conceptual analysis.',
        },
      },
    },
    {
      id: 'mcq-08-026',
      number: 26,
      tier: 'Expert',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Maoz et al. (2019): Arbitrary vs. Deliberative Picks',
      sourceAnchor: 'Maoz, Yaffe, Koch & Mudrik (2019, eLife)',
      stem: 'What happened to the classic Readiness Potential when Uri Maoz and colleagues (2019) contrasted arbitrary button presses with *deliberate* choices determining which favored charity received $1,000?',
      options: [
        'Subjects refused to press buttons during deliberate trials',
        'Deliberate choices triggered an RP strictly in the cerebellum',
        'The RP grew three times larger before the $1,000 charity choice',
        'The classic RP appeared robustly before arbitrary clicks yet vanished or flattened drastically before deliberate $1,000 charity choices',
      ],
      correctIndex: 3,
      correctExplanation:
        'Maoz et al. (2019) confirmed Schurger\'s prediction empirically: when choices matter and rest on value preferences rather than unmotivated tie-breaking, the classic pre-movement SMA Readiness Potential disappears.',
      teachingTakeaway: 'Arbitrary tie-breaks show an RP; real $1,000 value decisions erase the RP.',
      distractorAnalysis: {
        0: {
          trapName: 'Behavioral Noncompliance',
          whyTempting: 'None.',
          refutation: 'Motor button responses were cleanly matched across conditions.',
        },
        1: {
          trapName: 'Cerebellar Misattribution',
          whyTempting: 'None.',
          refutation: 'EEG RP reflects cortical SMA activity.',
        },
        2: {
          trapName: 'Amplitude Reversal',
          whyTempting: 'More important choices might seem to demand bigger signals.',
          refutation: 'Value-guided choices bypass noisy threshold-crossing drift, flattening the RP.',
        },
      },
    },
    {
      id: 'mcq-08-027',
      number: 27,
      tier: 'Basic',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Split-Brain Visual & Motor Lateralization',
      sourceAnchor: 'Roger W. Sperry (1968, 1982); Gazzaniga (1970)',
      stem: 'In a typical right-handed callosotomy patient, if a picture of a key is flashed for 100 ms exclusively to the *Left Visual Field* (LVF), what happens?',
      options: [
        'The Right Hemisphere receives the image: the patient verbally says "I saw nothing," yet accurately picks up the hidden key using the *left hand*',
        'Both hemispheres receive the image simultaneously through the optic nerve',
        'The patient verbally names "key" immediately yet cannot grasp it with either hand',
        'The Left Hemisphere receives the image and moves the left hand to grab the key',
      ],
      correctIndex: 0,
      correctExplanation:
        'LVF projects contralaterally to the mute Right Hemisphere (controlling the left hand). Without the corpus callosum, the language-dominant Left Hemisphere says it saw nothing while the left hand selects the object.',
      teachingTakeaway: 'LVF → RH (mute, left hand); RVF → LH (speech, right hand).',
      distractorAnalysis: {
        1: {
          trapName: 'Uncrossed Projection Error',
          whyTempting: 'True under free eye scanning.',
          refutation: 'At 100 ms (<150 ms saccade latency), input stays strictly lateralized.',
        },
        2: {
          trapName: 'Hemifield Reversal',
          whyTempting: 'Forgets optic chiasm contralateral crossover.',
          refutation: 'LVF goes to *right* hemisphere (typically non-verbal), not left.',
        },
        3: {
          trapName: 'Double Crossover Error',
          whyTempting: 'Confuses left/right wiring.',
          refutation: 'LVF projects to RH, and RH controls the contralateral *left* hand.',
        },
      },
    },
    {
      id: 'mcq-08-028',
      number: 28,
      tier: 'Intermediate',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Gazzaniga\'s Left-Hemisphere Interpreter',
      sourceAnchor: 'Michael S. Gazzaniga, "The Split Brain Revisited" (1998)',
      stem: 'In Gazzaniga\'s classic chicken-claw / snow-scene split-brain trial, why did the patient claim he picked up a shovel "to clean out the chicken shed"?',
      options: [
        'Because snow shovels are standard laboratory tools for chicken research',
        'Because he was deliberately lying to embarrass the experimenter',
        'Because the Left-Hemisphere Interpreter observed the left hand holding a shovel without knowing the Right Hemisphere saw snow, and automatically confabulated a coherent story linking it to the left hemisphere\'s chicken clue',
        'Because the Right Hemisphere spoke through his vocal cords simultaneously',
      ],
      correctIndex: 2,
      correctExplanation:
        'The speech-capable Left-Hemisphere Interpreter constantly synthesizes plausible post-hoc rationalizations for behaviors driven by inaccessible right-hemisphere or unconscious inputs—believing its own confabulation sincerely.',
      teachingTakeaway: 'Gazzaniga\'s Interpreter confabulates coherence sincerely when blind to true right-hemisphere causes.',
      distractorAnalysis: {
        0: {
          trapName: 'Literalist Absurdity',
          whyTempting: 'None.',
          refutation: 'The chicken shed story was invented on the spot to bridge unrelated cues.',
        },
        1: {
          trapName: 'Deception Confound',
          whyTempting: 'Absurd reasons sound like excuses.',
          refutation: 'Confabulation is non-deceptive; the patient genuinely believes the invented reason.',
        },
        3: {
          trapName: 'Dual Speech Myth',
          whyTempting: 'RH has elementary word comprehension.',
          refutation: 'In standard left-speech patients, expressive speech is controlled by LH.',
        },
      },
    },
    {
      id: 'mcq-08-029',
      number: 29,
      tier: 'Advanced',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Nagel (1971): Indeterminacy of Mind-Counting',
      sourceAnchor: 'Thomas Nagel, "Brain Bisection and the Unity of Consciousness" (1971, Synthese)',
      stem: 'What conclusion did Thomas Nagel reach in 1971 regarding how many conscious minds exist in a split-brain patient?',
      options: [
        'There are strictly two completely independent Cartesian souls',
        'There is strictly one perfectly unified mind with zero dissociation',
        'There is *no determinate whole number* ("neither cleanly one nor cleanly two minds"), revealing that ordinary conscious unity is an empirical illusion of biological coordination',
        'Split-brain patients lose all phenomenal consciousness permanently',
      ],
      correctIndex: 2,
      correctExplanation:
        'Nagel argued "one mind" fails under tachistoscopic cross-cue dissociation while "two minds" fails under unified everyday coordination—showing our binary mind-counting concept breaks down.',
      teachingTakeaway: 'Nagel (1971): Neither 1 nor 2 determinately; ordinary unity is just tighter neural integration.',
      distractorAnalysis: {
        0: {
          trapName: 'Sperry/Puccetti Substitution',
          whyTempting: 'Many textbooks attribute "two minds" to all split-brain philosophers.',
          refutation: 'Puccetti endorsed two minds; Nagel argued *neither* 1 nor 2 fits.',
        },
        1: {
          trapName: 'Denial of Lab Dissociation',
          whyTempting: 'Resembles Bayne/Pinto superficially.',
          refutation: 'Nagel stressed the genuine breakdown of unified access during lateralized tests.',
        },
        3: {
          trapName: 'Coma Error',
          whyTempting: 'None.',
          refutation: 'Callosotomy patients are alert, communicative, and conscious.',
        },
      },
    },
    {
      id: 'mcq-08-030',
      number: 30,
      tier: 'Expert',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Tim Bayne: Switch Model vs. Partial Unity',
      sourceAnchor: 'Tim Bayne, The Unity of Consciousness (2010)',
      stem: 'How does Tim Bayne\'s *Switch Model* defend single-subject unity in split-brain patients without denying tachistoscopic hemisphere dissociation?',
      options: [
        'By proposing that a single subcortical attentional/workspace mechanism toggles consciousness serially between left and right hemispheres—so only one hemisphere is conscious at any instant',
        'By claiming the left hand is controlled by spinal reflexes without brain involvement',
        'By accepting two permanent co-conscious personalities living inside one skull',
        'By claiming callosal axons regrow overnight after surgery',
      ],
      correctIndex: 0,
      correctExplanation:
        'Bayne maintains one conscious subject per organism by modeling subcortical attentional selection as a bottleneck switching phenomenal awareness back and forth between isolated hemispheres.',
      teachingTakeaway: 'Bayne\'s Switch Model = 1 conscious spotlight alternating rapidly between disconnected LH and RH stages.',
      distractorAnalysis: {
        1: {
          trapName: 'Zombie Hand Error',
          whyTempting: 'Right hemisphere is mute.',
          refutation: 'Left hand performs complex semantic matching requiring right cortical comprehension.',
        },
        2: {
          trapName: 'Two-Streams Model',
          whyTempting: 'That is Bayne\'s exact opponent.',
          refutation: 'Bayne rejects simultaneous dual conscious streams in favor of a serial single-subject switch.',
        },
        3: {
          trapName: 'Regeneration Falsehood',
          whyTempting: 'Plasticity occurs elsewhere.',
          refutation: 'Complete surgical callosotomy transects do not regrow across the midline.',
        },
      },
    },
    {
      id: 'mcq-08-031',
      number: 31,
      tier: 'Expert',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Pinto et al. (2017): Divided Perception, Undivided Consciousness',
      sourceAnchor: 'Yair Pinto, Victor Lamme, Edward de Haan et al. (2017, Brain)',
      stem: 'Which empirical discovery in Pinto et al. (2017) overturned classic textbook dogma about split-brain patients?',
      options: [
        'Patients could effortlessly compare shapes across the vertical midline while failing single-item detection',
        'Patients could only speak using their right hemisphere after 2017',
        'Severing the corpus callosum caused complete bilateral blindness',
        'Patients failed cross-midline perceptual *comparison* ("same or different?"), yet accurately detected and responded to single items in *either* visual field using *either* hand or speech',
      ],
      correctIndex: 3,
      correctExplanation:
        'Pinto et al. confirmed cross-hemifield comparison fails (divided perception), yet discovered patients could report stimuli anywhere in visual space via speech, right hand, or left hand (undivided conscious agency).',
      teachingTakeaway: 'Pinto (2017): Cross-midline *comparison* splits; effector *agency* and reporting remain unified.',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Inversion',
          whyTempting: 'Flips what split vs. stayed whole.',
          refutation: 'Cross-midline comparison was the *impaired* task; single-item response across effectors stayed intact.',
        },
        1: {
          trapName: 'Speech Lateralization Error',
          whyTempting: 'None.',
          refutation: 'Expressive speech stayed left-lateralized; LH simply gained subcortical/response access.',
        },
        2: {
          trapName: 'V1 Lesion Confusion',
          whyTempting: 'Cortical blindness occurs in V1 damage.',
          refutation: 'Visual cortex itself is intact in callosotomy.',
        },
      },
    },
    {
      id: 'mcq-08-032',
      number: 32,
      tier: 'Intermediate',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Tachistoscope <150 ms Rationale',
      sourceAnchor: 'Roger W. Sperry (1982); Gazzaniga (1998)',
      stem: 'Why must split-brain visual stimuli be flashed for less than ~150 milliseconds during lateralized laboratory tests?',
      options: [
        'Because neurons die if exposed to light longer than 200 ms',
        'Because if stimuli stay visible longer than ~200 ms, the patient makes eye saccades that shift the image into *both* visual hemifields',
        'Because the corpus callosum only works at speeds below 150 ms',
        'Because EEG amplifiers saturate after 150 ms',
      ],
      correctIndex: 1,
      correctExplanation:
        'Human saccadic eye movements take ~180–200 ms to initiate. Brief <150 ms flashes extinguish before the eyes move, guaranteeing the stimulus projects strictly to the contralateral hemisphere.',
      teachingTakeaway: '<150 ms beats eye saccades—explaining why split-brain patients appear normal when scanning freely.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Absurdity',
          whyTempting: 'None.',
          refutation: 'Photoreceptors operate continuously in daylight.',
        },
        2: {
          trapName: 'Missing Tract Error',
          whyTempting: 'Forgets the callosum is cut.',
          refutation: 'In callosotomy patients, the corpus callosum is severed.',
        },
        3: {
          trapName: 'Hardware Fiction',
          whyTempting: 'Sounds technical.',
          refutation: 'Continuous recordings run smoothly for hours.',
        },
      },
    },
    {
      id: 'mcq-08-033',
      number: 33,
      tier: 'Advanced',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Critique of Libet\'s "Free Won\'t" Veto',
      sourceAnchor: 'Kühn & Brass (2009); Alfred Mele (2009)',
      stem: 'What philosophical problem undermines Libet\'s attempt to save free will strictly through his 200 ms conscious veto ("free won\'t")?',
      options: [
        'Because no human has ever stopped a planned movement in the lab',
        'Because SMA sits outside the skull',
        'Because human muscles take 10 seconds to respond to motor cortex',
        'Because if voluntary motor urges require unconscious neural precursors, a conscious decision *to veto* should likewise have unconscious neural precursors—reopening the same challenge',
      ],
      correctIndex: 3,
      correctExplanation:
        'Unless the veto decision stands mysteriously outside neural causation, deciding to inhibit an urge (linked to dFMC by Brass & Haggard) faces the exact same question of unconscious initiation as deciding to move.',
      teachingTakeaway: 'A physical veto needs physical neural antecedents too—making "free won\'t" an awkward half-measure.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Denial',
          whyTempting: 'None.',
          refutation: 'Stop-signal and Schultze-Kraft (2016) BCI experiments show people routinely abort up to ~200 ms pre-EMG.',
        },
        1: {
          trapName: 'Anatomical Nonsense',
          whyTempting: 'None.',
          refutation: 'SMA is medial frontal cortex.',
        },
        2: {
          trapName: 'Timing Falsehood',
          whyTempting: 'None.',
          refutation: 'Corticospinal conduction takes ~20–30 ms.',
        },
      },
    },
    {
      id: 'mcq-08-034',
      number: 34,
      tier: 'Intermediate',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Schurger Interruption-Click Confirmation',
      sourceAnchor: 'Schurger, Sitt & Dehaene (2012, PNAS)',
      stem: 'How did Schurger et al. (2012) empirically test their leaky stochastic accumulator prediction against Libet\'s pre-decided RP model using unexpected audio clicks?',
      options: [
        'They replaced EEG with fMRI scans of the foot',
        'They predicted and found that EEG amplitude *prior* to an unexpected cue-to-move-now looks just like the rising RP slope when subjects respond fastest—reflecting random baseline drift already close to threshold',
        'They showed unexpected clicks erase all conscious memories from childhood',
        'They found subjects only moved when auditory cortex shut off',
      ],
      correctIndex: 1,
      correctExplanation:
        'When an unannounced click commands "move immediately," trials with the fastest reactions had ongoing spontaneous EEG already high and rising toward threshold—confirming that baseline stochastic drift, not pre-planned execution, shapes the pre-action curve.',
      teachingTakeaway: 'Unexpected cue-to-move trials reveal spontaneous drift sitting near threshold before any plan existed.',
      distractorAnalysis: {
        0: {
          trapName: 'Anatomical Nonsense',
          whyTempting: 'None.',
          refutation: 'Schurger measured Cz scalp EEG over motor/SMA areas.',
        },
        2: {
          trapName: 'Memory Swap',
          whyTempting: 'None.',
          refutation: 'Audio clicks tested reaction speed, not amnesia.',
        },
        3: {
          trapName: 'Sensory Inversion',
          whyTempting: 'None.',
          refutation: 'Subjects reacted to hearing the auditory cue.',
        },
      },
    },
    {
      id: 'mcq-08-035',
      number: 35,
      tier: 'Basic',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Libet W-Time Definition',
      sourceAnchor: 'Benjamin Libet et al. (1983)',
      stem: 'In Libet\'s experimental notation, what specifically does *W-time* measure?',
      options: [
        'The delay between visual stimulation and retinal firing',
        'The exact millisecond the wrist muscle contracts on EMG',
        'The participant\'s retrospectively reported clock position for their first conscious awareness of an urge/wish to move',
        'The total duration of slow-wave sleep prior to testing',
      ],
      correctIndex: 2,
      correctExplanation:
        'Libet distinguished *W-time* (awareness of wanting/wishing to move, ~ -200 ms) from *M-time* (awareness of actually moving) and peripheral EMG onset (`0 ms`).',
      teachingTakeaway: 'W = Wishing/Wanting awareness (~ -200 ms); M = Movement awareness; EMG = muscle firing (0 ms).',
      distractorAnalysis: {
        0: {
          trapName: 'Sensory Latency Swap',
          whyTempting: 'Clock is visual.',
          refutation: 'W-time measures internal volitional urge timing against the clock.',
        },
        1: {
          trapName: 'EMG Conflation',
          whyTempting: 'Both mark timestamps.',
          refutation: 'Muscle contraction is EMG at `t = 0`, ~200 ms after W-time.',
        },
        3: {
          trapName: 'Sleep Stage Error',
          whyTempting: 'None.',
          refutation: 'W stands for "wanting/will," not sleep waves.',
        },
      },
    },
    {
      id: 'mcq-08-036',
      number: 36,
      tier: 'Advanced',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Cross-Cueing in Everyday Split-Brain Life',
      sourceAnchor: 'Gazzaniga (1998); Pinto et al. (2017)',
      stem: 'Why do callosotomy patients rarely walk around acting conflicted or baffled outside specialized tachistoscopic laboratories?',
      options: [
        'Because free eye scanning feeds both visual fields to both hemispheres, subcortical pathways remain intact, and hemispheres subtly cross-cue via posture or facial tension',
        'Because they lose all motor control of the left side of the body',
        'Because the Left-Hemisphere Interpreter shuts down permanently at home',
        'Because their corpus callosum functions normally outside fluorescent lighting',
      ],
      correctIndex: 0,
      correctExplanation:
        'In natural life, saccades expose both hemispheres to the same world, intact subcortical commissures share arousal and coarse spatial orientation, and subtle bodily cues alert the opposite hemisphere.',
      teachingTakeaway: 'Free saccades + subcortical bridges + subtle cross-cueing keep everyday split-brain life seamless.',
      distractorAnalysis: {
        1: {
          trapName: 'Hemiplegia Falsehood',
          whyTempting: 'Confuses callosotomy with stroke.',
          refutation: 'Primary motor cortex and corticospinal tracts remain intact on both sides.',
        },
        2: {
          trapName: 'Interpreter Shutdown Error',
          whyTempting: 'None.',
          refutation: 'The Interpreter operates continuously in daily narrative self-understanding.',
        },
        3: {
          trapName: 'Lighting Nonsense',
          whyTempting: 'None.',
          refutation: 'Severed white-matter tracts stay severed regardless of room.',
        },
      },
    },
    {
      id: 'mcq-08-037',
      number: 37,
      tier: 'Expert',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Schechter vs. Bayne on Dual-Task Split-Brain Processing',
      sourceAnchor: 'Elizabeth Schechter (2018); Tim Bayne (2010)',
      stem: 'What empirical finding poses the sharpest challenge to Tim Bayne\'s serial *Switch Model* of split-brain consciousness?',
      options: [
        'If callosotomy patients perform two independent, demanding lateralized visual/motor tasks *concurrently* without serial switching delays—suggesting simultaneous dual conscious processing',
        'If patients speak fluently when reading RVF words aloud',
        'If patients fail to match two shapes flashed across the midline',
        'If patients show an EEG Readiness Potential before arbitrary clicks',
      ],
      correctIndex: 0,
      correctExplanation:
        'Because Bayne\'s Switch Model holds only *one* hemisphere is consciously active at any moment, demonstrating truly simultaneous, interference-free dual conscious tasks across hemispheres favors Two-Streams or Partial Unity instead.',
      teachingTakeaway: 'Serial Switch predicts interference/switching costs under dual simultaneous tasks; parallel execution favors Two-Streams.',
      distractorAnalysis: {
        1: {
          trapName: 'Compatible Baseline',
          whyTempting: 'Normal RVF speech.',
          refutation: 'Switch Model trivially predicts normal single-hemisphere RVF reading.',
        },
        2: {
          trapName: 'Shared Premise',
          whyTempting: 'Classic callosotomy finding.',
          refutation: 'Both Switch and Two-Streams models expect cross-midline matching failure.',
        },
        3: {
          trapName: 'Topic Crossover',
          whyTempting: 'Libet is in the same subfield.',
          refutation: 'Readiness potentials address volition timing, not hemispheric switching.',
        },
      },
    },
    {
      id: 'mcq-08-038',
      number: 38,
      tier: 'Intermediate',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Gazzaniga Interpreter & Intact-Brain Analogs',
      sourceAnchor: 'Gazzaniga (2011); Nisbett & Wilson (1977)',
      stem: 'How does Gazzaniga\'s Left-Hemisphere Interpreter finding generalize from rare callosotomy patients to neurologically intact humans?',
      options: [
        'It demonstrates right-handed people lack a right hemisphere',
        'It proves intact humans have severed corpus callosums at birth',
        'It illuminates how ordinary people routinely confabulate sincere post-hoc reasons for choices actually nudged by hidden environmental or unconscious biases (e.g., Nisbett & Wilson)',
        'It proves verbal reports are 100% infallible readouts of unconscious motives',
      ],
      correctIndex: 2,
      correctExplanation:
        'Callosotomy dramatizes a normal cognitive architecture: our conscious verbal narrator lacks transparent access to many subpersonal drivers and smoothly rationalizes behavior after the fact.',
      teachingTakeaway: 'Split brains isolate a normal human trait: conscious narration often *invents* reasons rather than reading real causes.',
      distractorAnalysis: {
        0: {
          trapName: 'Hemispheric Absurdity',
          whyTempting: 'None.',
          refutation: 'Both hemispheres are present and specialized in intact humans.',
        },
        1: {
          trapName: 'Anatomical Falsehood',
          whyTempting: 'None.',
          refutation: 'Intact brains have ~200 million callosal axons.',
        },
        3: {
          trapName: 'Exact Opposite',
          whyTempting: 'Introspective realism bias.',
          refutation: 'The Interpreter exposes introspection\'s fallibility, not infallibility.',
        },
      },
    },
    {
      id: 'mcq-08-039',
      number: 39,
      tier: 'Advanced',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Schurger & Maoz Compatibility With Naturalism',
      sourceAnchor: 'Schurger et al. (2021, TiCS); Maoz et al. (2019)',
      stem: 'Suppose someone concludes: "Because Maoz et al. (2019) showed the Readiness Potential disappears before deliberate $1,000 charity decisions, science has proved human free choices have no physical neural causes." Why is this inference mistaken?',
      options: [
        'Because Maoz found the RP became infinite in deliberate decisions',
        'Because abolishing the specific SMA noise-crossing RP only refutes Libet\'s *arbitrary-drift artifact*—deliberate choices still rely on physical neural value-integration circuits (vmPFC, dlPFC, striatum)',
        'Because $1,000 donations do not engage motor cortex when pressing buttons',
        'Because Maoz tested only split-brain patients',
      ],
      correctIndex: 1,
      correctExplanation:
        'Maoz et al. disproved that an unmotivated SMA noise-ramp drives meaningful decisions; deliberate value choices remain fully realized in neural comparison circuits rather than non-physical dualist souls.',
      teachingTakeaway: 'No RP in deliberate choices ≠ non-physical soul; it means value comparison, not random baseline drift, drives action.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Inversion',
          whyTempting: 'None.',
          refutation: 'The RP flattened/disappeared in deliberate conditions.',
        },
        2: {
          trapName: 'Motor Absurdity',
          whyTempting: 'None.',
          refutation: 'Subjects still pressed buttons via motor cortex.',
        },
        3: {
          trapName: 'Population Confusion',
          whyTempting: 'Split-brain is in the same subfield.',
          refutation: 'Maoz et al. tested neurologically healthy adults.',
        },
      },
    },
    {
      id: 'mcq-08-040',
      number: 40,
      tier: 'Expert',
      subfield: 'neuroscience-free-will-splitbrain',
      topic: 'Schultze-Kraft Point of No Return',
      sourceAnchor: 'Matthias Schultze-Kraft, John-Dylan Haynes et al. (2016, PNAS)',
      stem: 'In Schultze-Kraft et al.\'s (2016) real-time brain-computer interface "duel" where a computer predicted movements from ongoing Readiness Potentials and flashed a stop signal, when did subjects hit the true "point of no return"?',
      options: [
        'Only after the foot had already pressed the pedal',
        'Never; subjects aborted movements even 10 milliseconds after EMG burst',
        'Immediately at -1,000 ms, proving Libet\'s veto is impossible',
        'Around ~200 ms before EMG movement onset—confirming subjects can still abort movements even *after* RP onset until the late ~200 ms motor ballistic threshold',
      ],
      correctIndex: 3,
      correctExplanation:
        'Using closed-loop RP decoding, Schultze-Kraft et al. demonstrated that subjects could still veto and withhold movement even after an RP began building—losing veto control only ~200 ms before EMG onset, remarkably matching Libet\'s window.',
      teachingTakeaway: 'Real-time BCI duel confirms RP onset is NOT a point of no return; motor commitment locks ~200 ms pre-EMG.',
      distractorAnalysis: {
        0: {
          trapName: 'Post-Action Absurdity',
          whyTempting: 'None.',
          refutation: 'You cannot cancel an action already completed.',
        },
        1: {
          trapName: 'Post-EMG Impossibility',
          whyTempting: 'Confuses pre-EMG with post-EMG.',
          refutation: 'Once corticospinal volley fires EMG, muscle contraction is ballistic.',
        },
        2: {
          trapName: 'Over-Skeptical Distortion',
          whyTempting: 'Assumes any RP forces execution.',
          refutation: 'Subjects successfully aborted even after RP detection prior to -200 ms.',
        },
      },
    },

    // --- SUBFIELD 3: Q41..60 (neural-representation-memory) ---
    {
      id: 'mcq-08-041',
      number: 41,
      tier: 'Basic',
      subfield: 'neural-representation-memory',
      topic: 'Marr\'s Three Levels Identification',
      sourceAnchor: 'David Marr, Vision (1982), Ch. 1',
      stem: 'In David Marr\'s tri-level framework, determining *why* edge detection helps an organism recover 3D surface boundaries from 2D light intensities—and specifying the abstract input-output mapping—belongs to which level?',
      options: [
        'The Subcortical Affective Level',
        'The Implementational Level',
        'The Computational Level',
        'The Algorithmic / Representational Level',
      ],
      correctIndex: 2,
      correctExplanation:
        'Marr\'s *Computational Level* characterizes *what* function the system computes, *why* it is ecologically appropriate, and what mathematical constraints solve the problem—before choosing an algorithm or neural wiring.',
      teachingTakeaway: 'Computational = what & why; Algorithmic = representations & steps; Implementational = physical circuits.',
      distractorAnalysis: {
        0: {
          trapName: 'Panksepp Crossover',
          whyTempting: 'Appears in emotion topics.',
          refutation: 'Not one of Marr\'s three levels.',
        },
        1: {
          trapName: 'Bottom-Level Swap',
          whyTempting: 'Vision happens in neurons.',
          refutation: 'Implementational addresses biophysical channels, synapses, and circuits.',
        },
        3: {
          trapName: 'Middle-Level Swap',
          whyTempting: 'Edge filters sound algorithmic.',
          refutation: 'Choosing specific zero-crossing filters or binary codes is Algorithmic; defining the problem/goal is Computational.',
        },
      },
    },
    {
      id: 'mcq-08-042',
      number: 42,
      tier: 'Intermediate',
      subfield: 'neural-representation-memory',
      topic: 'Marr: Loose Constraints Across Levels',
      sourceAnchor: 'David Marr, Vision (1982)',
      stem: 'Why does Marr warn neuroscientists against trying to deduce an algorithm solely by recording individual ion channels and synapses (Level 3)?',
      options: [
        'Because Level 3 hardware never constrains processing speed or biology',
        'Because Marr believed brains are immaterial souls',
        'Because neurons do not obey chemistry or physics',
        'Because multiple algorithms can realize one computational task and multiple hardware architectures can realize one algorithm—leaving Level 3 underdetermined without Level-1 constraints',
      ],
      correctIndex: 3,
      correctExplanation:
        'Just as knowing silicon transistor physics tells you little about whether a computer is sorting spreadsheets or rendering flight simulators, Level-3 neurophysiology underdetermines computation unless paired with Computational and Algorithmic theory.',
      teachingTakeaway: 'Feathers don\'t explain aerodynamics; ion channels alone don\'t reveal the computational goal.',
      distractorAnalysis: {
        0: {
          trapName: 'Over-Autonomy Error',
          whyTempting: 'Fodorian extreme autonomy.',
          refutation: 'Marr argued levels *loosely constrain* each other (e.g., slow neurons favor parallel algorithms).',
        },
        1: {
          trapName: 'Dualist Invention',
          whyTempting: 'None.',
          refutation: 'Marr was a computational neuroscientist.',
        },
        2: {
          trapName: 'Anti-Physics Absurdity',
          whyTempting: 'None.',
          refutation: 'Neurons fully obey biophysics.',
        },
      },
    },
    {
      id: 'mcq-08-043',
      number: 43,
      tier: 'Advanced',
      subfield: 'neural-representation-memory',
      topic: 'Shea Varitel Semantics: Consumer Exploitation',
      sourceAnchor: 'Nicholas Shea, Representation in Cognitive Science (2018)',
      stem: 'Under Nicholas Shea\'s *Varitel Semantics*, what distinguishes hippocampal place-cell firing patterns from mere smoke-correlating-with-fire or an incidental BOLD lag?',
      options: [
        'Place cells fire strictly in conscious human language',
        'Downstream neural consumer systems actually *exploit* the structural correspondence/correlation of place-cell maps via stabilizing functions to guide successful navigation',
        'Place cells have zero causal relationship to spatial location',
        'External neuroscientists can decode place cells with an SVM classifier',
      ],
      correctIndex: 1,
      correctExplanation:
        'For Shea, external decodability or passive causal covariance is insufficient: genuine neural representation requires *internal consumer exploitation* stabilized by evolutionary, learning, or developmental functions.',
      teachingTakeaway: 'Shea\'s bright line: an external scientist decoding X ≠ a downstream brain circuit exploiting X.',
      distractorAnalysis: {
        0: {
          trapName: 'Linguistic Chauvinism',
          whyTempting: 'Personal-level language has content.',
          refutation: 'Shea specifically explains *subpersonal* neural representations in rats and humans.',
        },
        2: {
          trapName: 'Anti-Correlation Error',
          whyTempting: 'None.',
          refutation: 'Correlational or structural correspondence is one half of Shea\'s requirement.',
        },
        3: {
          trapName: 'External Decoder Trap',
          whyTempting: 'Common neuroimaging assumption.',
          refutation: 'Shea explicitly separates *scientist-accessible information* from *system-exploited representation*.',
        },
      },
    },
    {
      id: 'mcq-08-044',
      number: 44,
      tier: 'Basic',
      subfield: 'neural-representation-memory',
      topic: 'Semon: Engram & Ecphory',
      sourceAnchor: 'Richard Semon, Die Mneme (1904); Josselyn & Tonegawa (2020)',
      stem: 'In Richard Semon\'s memory terminology revived by modern optogenetic neuroscience, how do *engram* and *ecphory* differ?',
      options: [
        'An engram is the enduring latent physical trace left by experience; ecphory is the cue-triggered reactivation of that trace during retrieval',
        'An engram exists only in muscle tissue; ecphory occurs only during REM dreams',
        'They are synonyms for Paul Ekman\'s six facial expressions',
        'An engram is a false childhood fantasy; ecphory is surgical amnesia',
      ],
      correctIndex: 0,
      correctExplanation:
        'Semon coined *engram* for the persistent biophysical memory trace induced by learning and *ecphory* for the interaction between a retrieval cue and the engram that brings memory back into active expression.',
      teachingTakeaway: 'Engram = dormant physical footprint; Ecphory = cue awakening the footprint.',
      distractorAnalysis: {
        1: {
          trapName: 'Peripheral / Dream Error',
          whyTempting: 'None.',
          refutation: 'Engrams reside in central neuronal ensembles; ecphory operates during waking recall.',
        },
        2: {
          trapName: 'Emotion Topic Swap',
          whyTempting: 'Ekman is in the same subfield.',
          refutation: 'Semon\'s terms belong to memory biology.',
        },
        3: {
          trapName: 'Confabulation Swap',
          whyTempting: 'Confuses trace with distortion.',
          refutation: 'Engrams ground physical memory retention.',
        },
      },
    },
    {
      id: 'mcq-08-045',
      number: 45,
      tier: 'Intermediate',
      subfield: 'neural-representation-memory',
      topic: 'Karl Lashley\'s Failed Engram Search',
      sourceAnchor: 'Karl S. Lashley, "In Search of the Engram" (1950)',
      stem: 'Why did Karl Lashley\'s 30-year cortical lesion experiments fail to locate a single localized maze-memory engram?',
      options: [
        'Because memories are stored non-physically outside the skull',
        'Because complex maze learning relies on *sparse, distributed neuronal ensembles* across multiple sensory modalities rather than one monolithic cortical patch',
        'Because rats lack a hippocampus and neocortex',
        'Because Lashley mistakenly stimulated cells with optogenetic blue lasers',
      ],
      correctIndex: 1,
      correctExplanation:
        'Lashley ablated large contiguous cortical blocks during multimodal maze tasks and found impairment scaled with lesion size (*mass action*) rather than exact site (*equipotentiality*)—missing sparse, cell-type-specific distributed engrams.',
      teachingTakeaway: 'Lashley refuted crude single-spot cortical blobs, not sparse distributed Hebbian engrams.',
      distractorAnalysis: {
        0: {
          trapName: 'Dualist Leap',
          whyTempting: 'Bergson/dualists doubted brain traces.',
          refutation: 'Modern molecular tagging directly identifies physical hippocampal-cortical engrams.',
        },
        2: {
          trapName: 'Rodent Neuroanatomy Error',
          whyTempting: 'None.',
          refutation: 'Rats possess well-studied hippocampus and neocortex.',
        },
        3: {
          trapName: 'Anachronism',
          whyTempting: 'Tonegawa used lasers.',
          refutation: 'Optogenetics was invented over 50 years after Lashley (1950).',
        },
      },
    },
    {
      id: 'mcq-08-046',
      number: 46,
      tier: 'Intermediate',
      subfield: 'neural-representation-memory',
      topic: 'Tonegawa Optogenetic False Memory',
      sourceAnchor: 'Steve Ramirez, Xu Liu, Susumu Tonegawa et al. (2013, Science)',
      stem: 'How did Tonegawa\'s lab create a genuine behavioral *false memory* in mice using c-Fos/ChR2 optogenetics?',
      options: [
        'By tagging dentate-gyrus engram cells active in a safe Context A and then shining blue laser light to reactivate Context A\'s engram *during* a footshock in Context B—making the mouse freeze later in safe Context A',
        'By training mice with Ekman facial photographs',
        'By severing the mouse corpus callosum',
        'By removing the hippocampus completely and playing audio recordings',
      ],
      correctIndex: 0,
      correctExplanation:
        'Optogenetically driving Context-A\'s tagged hippocampal ensemble simultaneously with an aversive footshock in Context B bound the fear association to the Context-A trace, creating an artificial false fear memory of Context A.',
      teachingTakeaway: 'Activating Context-A engram during Context-B shock proves both trace causality AND constructive cross-context blending.',
      distractorAnalysis: {
        1: {
          trapName: 'Emotion Swap',
          whyTempting: 'None.',
          refutation: 'Mice underwent contextual fear conditioning.',
        },
        2: {
          trapName: 'Split-Brain Swap',
          whyTempting: 'Callosotomy is in Subfield 2.',
          refutation: 'Ramirez et al. manipulated hippocampal dentate gyrus engrams.',
        },
        3: {
          trapName: 'Ablation Error',
          whyTempting: 'Lesions are used in necessity tests.',
          refutation: 'False memory induction required *activating* tagged dentate gyrus cells.',
        },
      },
    },
    {
      id: 'mcq-08-047',
      number: 47,
      tier: 'Advanced',
      subfield: 'neural-representation-memory',
      topic: 'De Brigard: Memory Simulationism',
      sourceAnchor: 'Felipe De Brigard, "Is Memory for Remembering?" (2014, Synthese)',
      stem: 'What is the core thesis of Felipe De Brigard\'s *Memory Simulationism*?',
      options: [
        'Confabulation is epistemically superior to accurate perception',
        'Remembering is passive playback of unedited sensory snapshots stored in V1',
        'Episodic remembering is a constructive simulation process—running on the same hippocampal–default-mode machinery used for future imagination and counterfactual "what-if" thinking—without requiring a literal preserved record',
        'Humans are biologically incapable of imagining future events',
      ],
      correctIndex: 2,
      correctExplanation:
        'De Brigard argues episodic memory evolved as part of a flexible episodic hypothetical simulation system (DMN + hippocampus), treating remembering the actual past as one temporal direction of constructive simulation.',
      teachingTakeaway: 'De Brigard: Remembering the past and simulating "what might have happened" share one constructive DMN engine.',
      distractorAnalysis: {
        0: {
          trapName: 'Normative Absurdity',
          whyTempting: 'None.',
          refutation: 'De Brigard analyzes cognitive function, not praising delusion.',
        },
        1: {
          trapName: 'Archive Metaphor Trap',
          whyTempting: 'Folk view of memory.',
          refutation: 'Simulationism explicitly rejects archival movie-reel storage.',
        },
        3: {
          trapName: 'Empirical Inversion',
          whyTempting: 'None.',
          refutation: 'Amnesic hippocampal patients often lose *both* past recall and future imagination together.',
        },
      },
    },
    {
      id: 'mcq-08-048',
      number: 48,
      tier: 'Expert',
      subfield: 'neural-representation-memory',
      topic: 'Robins: Misremembering vs. Confabulation',
      sourceAnchor: 'Sarah K. Robins, "Misremembering" (2016, Philosophical Psychology)',
      stem: 'Why does Sarah Robins argue that pure Memory Simulationism (dropping causal engram traces) fails to account for standard false-memory errors like DRM intrusions?',
      options: [
        'Because DRM experiments prove humans never make memory errors',
        'Because Sarah Robins denies the existence of hippocampal neurons',
        'Because DRM subjects consciously lie to win experiment payouts',
        'Because *misremembering* (e.g., falsely recalling *sleep* after studying *bed, rest, awake*) requires a retained causal trace of the studied list shaping an imperfect reconstruction—without which it collapses into trace-less *confabulation*',
      ],
      correctIndex: 3,
      correctExplanation:
        'Robins shows *misremembering* is a hybrid state combining causal retention from a real past learning episode with constructive distortion; eliminating the causal trace constraint erases the principled line separating misremembering from confabulation.',
      teachingTakeaway: 'Robins: Only a causal trace lets you *misremember* event E rather than *confabulate* out of thin air.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Reversal',
          whyTempting: 'None.',
          refutation: 'DRM is the canonical paradigm demonstrating robust memory distortion.',
        },
        1: {
          trapName: 'Anti-Neuroscience Caricature',
          whyTempting: 'None.',
          refutation: 'Robins explicitly connects causal memory traces to Tonegawa\'s biological engrams.',
        },
        2: {
          trapName: 'Deception Confound',
          whyTempting: 'False recall.',
          refutation: 'DRM false recall is genuinely experienced and sincere.',
        },
      },
    },
    {
      id: 'mcq-08-049',
      number: 49,
      tier: 'Intermediate',
      subfield: 'neural-representation-memory',
      topic: 'Barrett: Theory of Constructed Emotion',
      sourceAnchor: 'Lisa Feldman Barrett, How Emotions Are Made (2017)',
      stem: 'According to Lisa Feldman Barrett\'s Theory of Constructed Emotion (TCE), how does the brain generate an instance of "fear" or "anger"?',
      options: [
        'By activating one dedicated, evolutionarily invariant cortical "anger fingerprint" circuit identical across every situation and culture',
        'By predicting allostatic body-budget needs through interoception (core affect: valence/arousal) and categorizing that sensory-context pattern using learned, flexible emotion concepts',
        'By suppressing all autonomic and visceral physiology so emotion remains purely linguistic',
        'By triggering Paul Ekman\'s six genetically fixed facial muscle reflexes first, which then create thoughts',
      ],
      correctIndex: 1,
      correctExplanation:
        'Barrett combines predictive allostatic interoception (producing continuous core affect) with context-sensitive conceptual categorization: the brain constructs varied emotion instances on the fly rather than firing single fixed fingerprints.',
      teachingTakeaway: 'Predictive allostasis + interoceptive core affect + learned concepts = constructed emotion (no fixed neural fingerprint).',
      distractorAnalysis: {
        0: {
          trapName: 'Classical Essentialist View',
          whyTempting: 'That is the textbook view Barrett critiques.',
          refutation: 'Barrett cites massive within-category neural/facial variability against fingerprints.',
        },
        2: {
          trapName: 'Anti-Biology Caricature',
          whyTempting: '"Constructed" sounds non-biological.',
          refutation: 'Allostasis and visceral core affect are deeply physiological brain-body processes.',
        },
        3: {
          trapName: 'Ekman / Jamesian Hybrid',
          whyTempting: 'Mixes Ekman with Barrett.',
          refutation: 'Barrett explicitly rejects Ekman\'s universal facial affect-program fingerprints.',
        },
      },
    },
    {
      id: 'mcq-08-050',
      number: 50,
      tier: 'Basic',
      subfield: 'neural-representation-memory',
      topic: 'Panksepp: Seven Subcortical Affective Circuits',
      sourceAnchor: 'Jaak Panksepp, Affective Neuroscience (1998)',
      stem: 'Which experimental evidence did Jaak Panksepp cite to argue that primary-process affective feelings originate in ancient *subcortical* circuits rather than solely in neocortex?',
      options: [
        'Humans with intact neocortex cannot experience emotions without language textbooks',
        'The amygdala exists only in primates with a prefrontal cortex',
        'Core affect varies strictly along cultural vocabulary dictionaries',
        'Decorticate mammals and electrical stimulation of deep subcortical hubs (e.g., PAG, VTA SEEKING) still produce coherent affective behaviors and hedonic reactions',
      ],
      correctIndex: 3,
      correctExplanation:
        'Panksepp showed deep-brain stimulation of conserved subcortical nuclei (such as VTA dopamine SEEKING or PAG RAGE/FEAR) reliably drives valenced approach/avoidance states even in decorticate animals.',
      teachingTakeaway: 'Panksepp grounds 7 conserved affective systems (SEEKING, RAGE, FEAR, LUST, CARE, PANIC, PLAY) subcortically.',
      distractorAnalysis: {
        0: {
          trapName: 'Constructionist Claim',
          whyTempting: 'Reflects Barrett\'s conceptual emphasis.',
          refutation: 'Panksepp opposed cortical/linguistic dependence for raw primary affect.',
        },
        1: {
          trapName: 'Comparative Anatomy Error',
          whyTempting: 'None.',
          refutation: 'Amygdala and PAG are deeply conserved across mammals and vertebrates.',
        },
        2: {
          trapName: 'Barrett Vocabulary Swap',
          whyTempting: 'Tests contrast with Barrett.',
          refutation: 'Panksepp argued primary affective circuits are innate and cross-species.',
        },
      },
    },
    {
      id: 'mcq-08-051',
      number: 51,
      tier: 'Intermediate',
      subfield: 'neural-representation-memory',
      topic: 'Damasio: Somatic Marker Hypothesis & vmPFC',
      sourceAnchor: 'Antonio Damasio, Descartes\' Error (1994); Bechara et al. (1997)',
      stem: 'In the Iowa Gambling Task, what striking dissociation do patients with bilateral ventromedial prefrontal cortex (vmPFC) damage exhibit?',
      options: [
        'They retain normal IQ and explicit logic yet fail to generate anticipatory skin-conductance "gut warnings" before risky decks, repeatedly making ruinous choices',
        'They score double the profit of healthy controls because emotion no longer clouds logic',
        'They suffer complete visual blindness in the left hemifield',
        'They lose all procedural motor ability to flip cards',
      ],
      correctIndex: 0,
      correctExplanation:
        'Contrary to the Cartesian myth that emotion ruins rationality, vmPFC-damaged patients lose visceral somatic markers biasing against catastrophic risk—keeping high IQ while making disastrous practical choices.',
      teachingTakeaway: 'vmPFC lesions spare abstract IQ while erasing anticipatory skin-conductance alarms—hurting real-world decisions.',
      distractorAnalysis: {
        1: {
          trapName: 'Stoic Rationalist Myth',
          whyTempting: 'Everyday intuition thinks cold logic wins.',
          refutation: 'Patients went financially bankrupt far faster than healthy controls.',
        },
        2: {
          trapName: 'Visual Cortex Swap',
          whyTempting: 'None.',
          refutation: 'vmPFC sits ventromedially in frontal lobe, not occipital cortex.',
        },
        3: {
          trapName: 'Motor Deficit Confusion',
          whyTempting: 'None.',
          refutation: 'Card handling and motor control are unaffected.',
        },
      },
    },
    {
      id: 'mcq-08-052',
      number: 52,
      tier: 'Advanced',
      subfield: 'neural-representation-memory',
      topic: 'Allostasis vs. Homeostasis',
      sourceAnchor: 'Peter Sterling (2012); Barrett & Simmons (2015)',
      stem: 'Why do Lisa Feldman Barrett and predictive-interoception theorists emphasize *allostasis* rather than reactive *homeostasis* as the brain\'s core regulatory principle?',
      options: [
        'Because homeostasis occurs only in reptiles',
        'Because homeostasis prevents heart rate from ever changing during exercise',
        'Because allostasis regulates the body *predictively*—anticipating energy, glucose, and autonomic demands before deficits occur rather than waiting for error signals after depletion',
        'Because allostasis relies strictly on conscious verbal reflection',
      ],
      correctIndex: 2,
      correctExplanation:
        'Instead of reacting passively after blood pressure or glucose crashes, allostatic visceromotor cortices send predictive adjustments ahead of demand (e.g., raising heart rate *before* standing up or sprinting).',
      teachingTakeaway: 'Homeostasis reacts to an empty tank; allostasis predicts the hill and fuels up early.',
      distractorAnalysis: {
        0: {
          trapName: 'Taxonomic Nonsense',
          whyTempting: 'None.',
          refutation: 'Both mechanisms apply across vertebrates.',
        },
        1: {
          trapName: 'Static Setpoint Misreading',
          whyTempting: 'Homeostasis emphasizes setpoints.',
          refutation: 'Homeostasis still adjusts parameters, just *reactively* around fixed targets.',
        },
        3: {
          trapName: 'Consciousness Error',
          whyTempting: 'None.',
          refutation: 'Allostatic interoceptive predictions run continuously and largely unconsciously.',
        },
      },
    },
    {
      id: 'mcq-08-053',
      number: 53,
      tier: 'Intermediate',
      subfield: 'neural-representation-memory',
      topic: 'Silent Engrams in Optogenetics',
      sourceAnchor: 'Tomás J. Ryan, Dheeraj S. Roy, Susumu Tonegawa et al. (2015, Science)',
      stem: 'What did Tonegawa\'s discovery of *silent engrams* (where natural fear recall failed after protein-synthesis inhibition, yet blue laser stimulation of tagged DG cells still triggered freezing) demonstrate?',
      options: [
        'That memories are stored exclusively in blood vessels',
        'That protein synthesis inhibitors erased the physical engram from existence completely',
        'That some amnesias reflect *retrieval/consolidation access failure* rather than total storage erasure—the intact cellular trace survives silently until artificially reactivated',
        'That blue laser light heats brain tissue to create brand-new instincts',
      ],
      correctIndex: 2,
      correctExplanation:
        'Direct ChR2 stimulation recovered memory behavior even when natural cue-triggered ecphory failed—proving the underlying engram ensemble survived as a *silent engram* blocked at retrieval rather than erased.',
      teachingTakeaway: 'Silent engram = storage intact, natural retrieval pathway broken.',
      distractorAnalysis: {
        0: {
          trapName: 'Vascular Nonsense',
          whyTempting: 'None.',
          refutation: 'ChR2 tagged excitatory dentate gyrus neurons.',
        },
        1: {
          trapName: 'Storage-Erasure Assumption',
          whyTempting: 'Classic interpretation of anisomycin amnesia.',
          refutation: 'Optogenetic rescue proved the trace was *not* erased.',
        },
        3: {
          trapName: 'Thermal Artifact Error',
          whyTempting: 'High power lasers heat tissue.',
          refutation: 'Control mice without ChR2 showed zero freezing to blue light.',
        },
      },
    },
    {
      id: 'mcq-08-054',
      number: 54,
      tier: 'Expert',
      subfield: 'neural-representation-memory',
      topic: 'Barrett vs. Ekman: Non-WEIRD Facial Studies',
      sourceAnchor: 'Maria Gendron, Lisa Feldman Barrett et al. (2014, Emotion)',
      stem: 'How did Gendron and Barrett\'s cross-cultural experiments with remote groups (such as the Himba in Namibia) challenge Paul Ekman\'s classic universal facial expression evidence?',
      options: [
        'When forced-choice English emotion labels and Western story scaffolds were removed in *free-sorting / free-labeling* tasks, Himba participants grouped faces by valence/action rather than Ekman\'s six basic emotion categories',
        'Himba participants scored 100% identically to Boston undergraduates on free-sorting six categories',
        'Ekman never tested human faces, only mouse whiskers',
        'Himba participants were completely unable to see human faces',
      ],
      correctIndex: 0,
      correctExplanation:
        'Removing forced-choice Western word lists revealed that non-WEIRD observers did not spontaneously carve facial poses into Ekman\'s six discrete emotion essences, supporting Barrett\'s view that conceptual scaffolding shapes emotion perception.',
      teachingTakeaway: 'Forced-choice word lists artificially inflated Ekman\'s universality; free-labeling exposes conceptual construction.',
      distractorAnalysis: {
        1: {
          trapName: 'Empirical Reversal',
          whyTempting: 'Matches Ekman\'s hypothesis.',
          refutation: 'Free-sorting diverged sharply from Western basic-emotion groupings.',
        },
        2: {
          trapName: 'Historical Falsehood',
          whyTempting: 'None.',
          refutation: 'Ekman famously studied Papua New Guinea facial expressions.',
        },
        3: {
          trapName: 'Sensory Absurdity',
          whyTempting: 'None.',
          refutation: 'Visual face perception was completely normal.',
        },
      },
    },
    {
      id: 'mcq-08-055',
      number: 55,
      tier: 'Advanced',
      subfield: 'neural-representation-memory',
      topic: 'Shea: Structural Correspondence vs. Indicator Correlation',
      sourceAnchor: 'Nicholas Shea, Representation in Cognitive Science (2018), Ch. 4–5',
      stem: 'In Shea\'s Varitel Semantics, what distinguishes *UE-structural correspondence* from simple *UE-correlational indicator* representation?',
      options: [
        'Structural correspondence rejects all physical brain involvement',
        'Indicator correlation applies only to conscious human language',
        'Structural correspondence cannot ever misrepresent',
        'Structural correspondence requires a relational mapping (homomorphism) where distances or transitions among neural states mirror relations among represented world states, not just isolated 1-to-1 feature firing',
      ],
      correctIndex: 3,
      correctExplanation:
        'A single alarm neuron firing to predators is an *indicator*; a hippocampal place-cell network whose co-firing/replay transitions preserve spatial adjacency across a maze exhibits exploited *structural correspondence*.',
      teachingTakeaway: 'Indicator = single signal tracking X; Structural correspondence = neural *map* mirroring relations in X.',
      distractorAnalysis: {
        0: {
          trapName: 'Dualist Fabrication',
          whyTempting: 'None.',
          refutation: 'Shea gives a strictly naturalistic neurocomputational account.',
        },
        1: {
          trapName: 'Scope Error',
          whyTempting: 'None.',
          refutation: 'Both mechanisms operate subpersonally across animals and humans.',
        },
        2: {
          trapName: 'Infallibility Trap',
          whyTempting: 'Maps look accurate.',
          refutation: 'Rotating cues or misplaced replay causes structural maps to misrepresent maze space.',
        },
      },
    },
    {
      id: 'mcq-08-056',
      number: 56,
      tier: 'Basic',
      subfield: 'neural-representation-memory',
      topic: 'Core Affect Dimensions',
      sourceAnchor: 'James A. Russell (2003); Lisa Feldman Barrett (2017)',
      stem: 'What are the two fundamental continuous dimensions of *core affect* underlying constructed emotion models?',
      options: [
        'Syntax and Semantics',
        'Valence (pleasant–unpleasant) and Arousal (activated/wired–deactivated/calm)',
        'Sensory location and Motor velocity',
        'Episodic memory and Procedural habit',
      ],
      correctIndex: 1,
      correctExplanation:
        'Core affect is the brain\'s continuous low-dimensional barometer of bodily allostasis, varying along *valence* (feeling good vs. bad) and *arousal* (high vs. low physiological activation).',
      teachingTakeaway: 'Core affect = Valence (pleasant/unpleasant) × Arousal (high/low energy), before emotion labels apply.',
      distractorAnalysis: {
        0: {
          trapName: 'Searle Chinese Room Swap',
          whyTempting: 'Appears in AI semantics.',
          refutation: 'Syntax/semantics belong to philosophy of computation, not core affect.',
        },
        2: {
          trapName: 'Sensorimotor Swap',
          whyTempting: 'Sounds physiological.',
          refutation: 'Core affect tracks hedonic valence and visceral arousal.',
        },
        3: {
          trapName: 'Memory Systems Swap',
          whyTempting: 'Memory is in the same subfield.',
          refutation: 'Tulving\'s memory systems do not define core affect.',
        },
      },
    },
    {
      id: 'mcq-08-057',
      number: 57,
      tier: 'Intermediate',
      subfield: 'neural-representation-memory',
      topic: 'Confabulation vs. Misremembering Diagnostic Matrix',
      sourceAnchor: 'William Hirstein (2005); Sarah K. Robins (2016)',
      stem: 'A Korsakoff\'s syndrome patient sincerely and fluently tells doctors he just returned from leading a business meeting in Tokyo yesterday—despite having been hospitalized locally for weeks. How does neurophilosophy classify this error?',
      options: [
        'Successful optogenetic ecphory',
        'Deliberate malingering deception',
        'Normal *misremembering* anchored by a distorted Tokyo engram',
        'Clinical *confabulation*—sincere fabrication lacking a causal memory trace anchor to the claimed event, coupled with defective reality monitoring',
      ],
      correctIndex: 3,
      correctExplanation:
        'Because no genuine causal engram of yesterday\'s Tokyo trip exists and the patient has no intent to deceive, this is classic *confabulation* resulting from mammillary-thalamic amnesia and impaired frontal reality monitoring.',
      teachingTakeaway: 'No causal trace + sincere false report = *confabulation*; retained trace + error = *misremembering*.',
      distractorAnalysis: {
        0: {
          trapName: 'Biology Term Misuse',
          whyTempting: 'Ecphory is recall.',
          refutation: 'No optogenetic cue or real trace is involved.',
        },
        1: {
          trapName: 'Deception Error',
          whyTempting: 'Story sounds bold.',
          refutation: 'Korsakoff confabulators sincerely believe their fabricated accounts.',
        },
        2: {
          trapName: 'Trace Conflation',
          whyTempting: 'Both are false autobiographical claims.',
          refutation: 'There is no Tokyo meeting trace from yesterday to distort.',
        },
      },
    },
    {
      id: 'mcq-08-058',
      number: 58,
      tier: 'Advanced',
      subfield: 'neural-representation-memory',
      topic: 'Damasio "As-If Body Loop"',
      sourceAnchor: 'Antonio Damasio, Descartes\' Error (1994)',
      stem: 'What theoretical purpose does Damasio\'s *"as-if body loop"* serve in the Somatic Marker Hypothesis?',
      options: [
        'It denies the brain ever connects to the vagus nerve or skin',
        'It allows the brain to simulate visceral somatic states internally within insula and somatosensory cortex, bypassing slower peripheral bodily detour during rapid decision-making',
        'It proves only spinal cord reflexes make financial decisions',
        'It replaces vmPFC with primary visual cortex',
      ],
      correctIndex: 1,
      correctExplanation:
        'While real bodily feedback routes slowly through heart/skin/viscera, Damasio proposed cortical *"as-if body loops"* where frontal/insular circuits rapidly simulate bodily states directly inside somatosensory maps—anticipating predictive interoception.',
      teachingTakeaway: 'As-if body loop = brain simulating a gut feeling centrally without waiting for actual sweating.',
      distractorAnalysis: {
        0: {
          trapName: 'Overstatement Error',
          whyTempting: 'As-if bypasses periphery.',
          refutation: 'Real peripheral body loops operate alongside faster internal as-if simulations.',
        },
        2: {
          trapName: 'Spinal Nonsense',
          whyTempting: 'None.',
          refutation: 'As-if loops run in cortical insula/S2/vmPFC.',
        },
        3: {
          trapName: 'Visual Swap',
          whyTempting: 'None.',
          refutation: 'vmPFC remains central in somatic-marker coupling.',
        },
      },
    },
    {
      id: 'mcq-08-059',
      number: 59,
      tier: 'Expert',
      subfield: 'neural-representation-memory',
      topic: 'Marr Integration With Predictive / Mechanism Critics',
      sourceAnchor: 'Patricia Churchland (1986); Marr (1982)',
      stem: 'What classic neurophilosophical critique does Patricia Churchland raise against treating Marr\'s Computational and Algorithmic levels as strictly independent of Implementational biology?',
      options: [
        'That biology uses faster-than-light quantum signaling',
        'That Computational goals are identical to individual potassium ions',
        'That evolutionary wetware constraints (e.g., slow axonal conduction, noisy analog synapses, metabolic limits) co-evolve with and actively reshape *what* algorithms and tasks brains solve',
        'That computers cannot run addition algorithms',
      ],
      correctIndex: 2,
      correctExplanation:
        'Churchland\'s co-evolutionary critique notes that unlike human software engineers writing code separately from hardware, biological evolution tweaks neurons and computations simultaneously—making bottom-up neurobiology indispensable for discovering real brain algorithms.',
      teachingTakeaway: 'Marr warns against blind bottom-up reduction; Churchland warns against blind top-down hardware neglect.',
      distractorAnalysis: {
        0: {
          trapName: 'Physics Violation',
          whyTempting: 'None.',
          refutation: 'Axons conduct slowly (~1–100 m/s), which is precisely her constraint point.',
        },
        1: {
          trapName: 'Level Collapse Absurdity',
          whyTempting: 'None.',
          refutation: 'Co-evolution means mutual constraint, not collapsing levels into single ions.',
        },
        3: {
          trapName: 'Strawman',
          whyTempting: 'None.',
          refutation: 'Churchland accepts computation in both machines and brains.',
        },
      },
    },
    {
      id: 'mcq-08-060',
      number: 60,
      tier: 'Expert',
      subfield: 'neural-representation-memory',
      topic: 'Panksepp SEEKING vs. Hedonic Liking',
      sourceAnchor: 'Jaak Panksepp (1998); Kent Berridge & Terry Robinson (2003)',
      stem: 'What psychological role does Panksepp\'s mesolimbic dopaminergic *SEEKING* system actually drive, avoiding a common neuroscience misconception?',
      options: [
        'Energized anticipatory foraging, curiosity, expectancy, and exploratory pursuit ("wanting" / engagement with the world) rather than passive pleasure consummation',
        'Total behavioral freezing under predatory threat',
        'Declarative syntactic grammar parsing in Broca\'s area',
        'Passive sensory pleasure consumption ("liking" a sweet taste)',
      ],
      correctIndex: 0,
      correctExplanation:
        'Both Panksepp (SEEKING) and Berridge (incentive salience "wanting" vs. opioid "liking") emphasize that VTA–nucleus accumbens dopamine drives energized curiosity, pursuit, and expectancy—not passive hedonic pleasure.',
      teachingTakeaway: 'SEEKING (dopamine) = energized curiosity and pursuit, distinct from opioid hedonic *liking* or FEAR.',
      distractorAnalysis: {
        1: {
          trapName: 'FEAR System Swap',
          whyTempting: 'Another Panksepp circuit.',
          refutation: 'Freezing/flight belongs to Panksepp\'s FEAR system.',
        },
        2: {
          trapName: 'Language Cortical Swap',
          whyTempting: 'None.',
          refutation: 'SEEKING is an ancient subcortical VTA–forebrain circuit.',
        },
        3: {
          trapName: 'Dopamine = Pleasure Myth',
          whyTempting: 'Pop neuroscience calls dopamine the "pleasure chemical."',
          refutation: 'Pleasure consumption ("liking") maps to opioid/endocannabinoid hotspots, whereas dopamine drives SEEKING/wanting.',
        },
      },
    },
  ],
};

export default neuroConsciousnessAgency;
