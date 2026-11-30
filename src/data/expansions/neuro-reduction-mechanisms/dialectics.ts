import type { ArgumentReconstruction, ConceptualChain } from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-reduction-spectrum-nagel-to-bickle',
    title: 'From Bridge Laws to Ruthless Molecular Reduction',
    subfield: 'intertheoretic-reduction-eliminativism',
    arcSummary:
      'Traces how neurophilosophy transformed Ernest Nagel’s rigid logical-derivability demand into Hooker–Churchland New-Wave continuum images, Patricia Churchland’s bidirectional co-evolution, and finally John Bickle’s lab-bench "intervene-and-track" molecular reductionism.',
    synthesisTakeaway:
      'Reduction shifted from deductive logic between idealized physics-style axiom sets to experimental causal manipulation across biological scales.',
    linkedConceptIds: [
      'nagel-intertheoretic-reduction',
      'bridge-laws-connectability',
      'new-wave-continuum-reduction',
      'coevolution-of-levels',
      'ruthless-reductionism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Classical Bridge-Law Derivation',
        thinkerOrText: 'Ernest Nagel, The Structure of Science (1961)',
        claim: 'Theory T2 reduces to T1 iff bridge laws connect all T2 terms to T1 terms and T1+bridge laws logically deduce T2.',
        transitionWhy: 'Breaks down in biology/psychology because folk theories contain falsehoods and heterogeneous terms lack neat biconditionals.',
      },
      {
        stepNumber: 2,
        label: 'Corrected Theory & Image Spectrum',
        thinkerOrText: 'C. A. Hooker (1981) & Patricia Churchland (1986)',
        claim: 'Basic theory T_B constructs an equipotent image T_I matching a corrected T_O′ along a continuum from smooth retention to bumpy elimination.',
        transitionWhy: 'Reframes elimination as an empirical outcome rather than an a priori dogma, inviting bidirectional revision.',
      },
      {
        stepNumber: 3,
        label: 'Co-Evolution of Levels',
        thinkerOrText: 'Patricia S. Churchland, Neurophilosophy (1986)',
        claim: 'Psychology and neuroscience constrain and revise one another’s taxonomies iteratively rather than one dictating terms downward.',
        transitionWhy: 'Critics wondered whether rapid molecular neurobiology actually waits for cognitive psychology—or skips over it.',
      },
      {
        stepNumber: 4,
        label: 'Ruthless Intervene-and-Track',
        thinkerOrText: 'John Bickle, Philosophy and Neuroscience (2003)',
        claim: 'Real molecular cognition labs manipulate CREB/PKA intracellularly and directly track behavioral performance, bypassing intermediate psychological theories.',
        transitionWhy: 'Sparks the New Mechanist backlash: molecular switches alone omit circuit organization and behavioral task context.',
      },
    ],
  },
  {
    id: 'chain-folk-psychology-battleground',
    title: 'The Folk Psychology Wars: Stagnation, Autonomy & Cognitive Suicide',
    subfield: 'intertheoretic-reduction-eliminativism',
    arcSummary:
      'Tracks the fierce philosophical dialectic over commonsense belief–desire psychology from Fodor’s anti-reductive autonomy and Paul Churchland’s eliminativism to Lynne Rudder Baker’s pragmatic self-refutation reply and Churchland’s vector-state kinematics.',
    synthesisTakeaway:
      'Whether folk psychology survives turns on whether propositional attitudes are real causal kinds or a coarse predictive heuristic awaiting state-space replacement.',
    linkedConceptIds: [
      'multiple-realizability-disjunction',
      'eliminative-materialism',
      'folk-psychology-stagnation',
      'cognitive-suicide-objection',
      'neural-state-space-kinematics',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Multiple Realizability Autonomy',
        thinkerOrText: 'Hilary Putnam (1967) & Jerry Fodor (1974)',
        claim: 'Psychological kinds are multiply realized across heterogeneous physical hardware, preventing clean physical laws and protecting special-science autonomy.',
        transitionWhy: 'Assumes folk/cognitive psychological kinds genuinely carve nature at predictive joints—a premise eliminativists challenge.',
      },
      {
        stepNumber: 2,
        label: 'Eliminativist Indictment',
        thinkerOrText: 'Paul M. Churchland (1981)',
        claim: 'Folk psychology is an empirically stagnant theory silent on sleep, psychosis, and learning; neuroscience will replace "beliefs" like chemistry replaced phlogiston.',
        transitionWhy: 'Invites the sharpest conceptual boomerang: doesn’t arguing for eliminativism presuppose beliefs and truth?',
      },
      {
        stepNumber: 3,
        label: 'Cognitive Suicide Rebuttal',
        thinkerOrText: 'Lynne Rudder Baker (1987) & Paul Boghossian (1990)',
        claim: 'Asserting eliminativism rationally requires holding true beliefs and truth-evaluable content, rendering eliminativism pragmatically self-refuting.',
        transitionWhy: 'Forces eliminativists to articulate a non-sentential epistemic framework that replaces "truth" and "belief."',
      },
      {
        stepNumber: 4,
        label: 'Neurocomputational State-Space Kinematics',
        thinkerOrText: 'Paul M. Churchland (1989, 2012)',
        claim: 'High-dimensional activation vectors and prototype manifolds—not English-like sentences—carry cognitive representation and epistemic accuracy.',
        transitionWhy: 'Foreshadows contemporary debates over whether deep neural network embeddings instantiate non-propositional world models.',
      },
    ],
  },
  {
    id: 'chain-mechanisms-to-topological-networks',
    title: 'From Hempelian Laws to Mechanisms, Dynamics & Network Topology',
    subfield: 'mechanistic-explanation-levels',
    arcSummary:
      'Follows philosophy of neuroscience out of physics-centered covering laws into MDC entities-and-activities, Craver’s interventionist Mutual Manipulability, Bechtel–Huang’s dynamic recomposition, and Lauren Ross / Philippe Huneman’s topological challenge.',
    synthesisTakeaway:
      'As neural systems scale from single synapses to recurrent connectomes, causal mechanism sketches increasingly share explanatory labor with dynamical equations and graph topology.',
    linkedConceptIds: [
      'mdc-mechanism-dualism',
      'constitutive-relevance',
      'mutual-manipulability',
      'dynamic-mechanistic-explanation',
      'topological-network-explanation',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Collapse of Covering-Law Model in Biology',
        thinkerOrText: 'Hempel (1965) vs. MDC (2000)',
        claim: 'Neuroscience rarely explains via exceptionless universal laws; it explains by describing entities and activities organized from setup to termination.',
        transitionWhy: 'Immediately raises the demarcation problem: which internal parts actually belong to the mechanism vs. passive noise?',
      },
      {
        stepNumber: 2,
        label: 'Mutual Manipulability & Mosaic Levels',
        thinkerOrText: 'Carl F. Craver, Explaining the Brain (2007)',
        claim: 'Component X’s φ-ing constitutes S’s ψ-ing iff bidirectional interventions hold, yielding local part-whole levels and mosaic unity.',
        transitionWhy: 'Exposed two pressure points: Baumgartner’s fat-handedness problem and non-linear feedback loops that defy linear diagrams.',
      },
      {
        stepNumber: 3,
        label: 'Dynamic Mechanistic Recomposition',
        thinkerOrText: 'William Bechtel, Adele Abrahamsen & Linnea Huang (2010, 2022)',
        claim: 'Cyclical oscillatory systems require pairing structural decomposition with differential-equation modeling and recomposition.',
        transitionWhy: 'Prompts a bolder question: when global graph architecture screens off micro-details, do we need mechanisms at all?',
      },
      {
        stepNumber: 4,
        label: 'Topological & Network Explanations',
        thinkerOrText: 'Philippe Huneman (2010) & Lauren N. Ross (2021)',
        claim: 'Hub degree distributions and small-world invariants explain robustness or seizure spread directly by abstracting away from local biochemical activities.',
        transitionWhy: 'Generates today’s live debate between strict mechanists ("sketches!") and pluralists ("autonomous constraint explanations!").',
      },
    ],
  },
  {
    id: 'chain-interventionist-constitutive-crises',
    title: 'Testing Constitutive Membership: From Woodward to Fat-Handedness',
    subfield: 'mechanistic-explanation-levels',
    arcSummary:
      'Details the formal lifecycle of Craver’s Mutual Manipulability criterion: borrowing James Woodward’s surgical interventionism, applying it across part-whole boundaries, colliding with Baumgartner–Gebharter’s fat-handedness theorem, and revising constitutive Bayes nets.',
    synthesisTakeaway:
      'Causal interventionism was built for horizontal event chains; adapting it vertically to part-whole constitution demands explicit handling of mereological supervenience.',
    linkedConceptIds: [
      'ideal-interventionism-woodward',
      'constitutive-relevance',
      'mutual-manipulability',
      'fat-handedness-problem',
      'phenomenal-vs-mechanistic-sketch',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Woodward’s Surgical Interventionism',
        thinkerOrText: 'James Woodward, Making Things Happen (2003)',
        claim: 'X causes Y iff an ideal independent intervention on X changes Y without bypassing X.',
        transitionWhy: 'Works cleanly for distinct events A → B, so Craver adapts it vertically between parts and wholes.',
      },
      {
        stepNumber: 2,
        label: 'Bidirectional Mutual Manipulability',
        thinkerOrText: 'Carl F. Craver (2007), Ch. 4',
        claim: 'X’s φ-ing is constitutively relevant to S’s ψ-ing iff bottom-up interventions on φ alter ψ and top-down interventions on ψ alter φ.',
        transitionWhy: 'Critics check whether the top-down leg is logically coherent under Woodward’s non-bypass condition.',
      },
      {
        stepNumber: 3,
        label: 'The Fat-Handedness Objection',
        thinkerOrText: 'Michael Baumgartner & Alexander Gebharter (2016)',
        claim: 'Because ψ supervenes on {X1...Xn}, any intervention changing ψ inevitably touches subvening micro-parts directly ("fat-handedly"), violating Woodwardian surgery.',
        transitionWhy: 'Forces mechanists to refine how external macro-stimuli probe constitutive parts without illegal direct clamps.',
      },
      {
        stepNumber: 4,
        label: 'Modified Mutual Manipulability (MM′)',
        thinkerOrText: 'Craver, Glennan & Povich (2021); Romero (2015)',
        claim: 'Redefines top-down probing via legitimate input-condition triggers and fat-handed causal-constitutive graphs rather than impossible non-supervening surgery.',
        transitionWhy: 'Preserves empirical discriminability between working components and sterile correlates in lab neurobiology.',
      },
    ],
  },
  {
    id: 'chain-mereological-debate-wittgenstein-to-searle',
    title: 'Who Thinks? Wittgensteinian Grammar vs. Dennett & Searle',
    subfield: 'mereological-fallacy-measurement',
    arcSummary:
      'Follows the landmark three-way debate in *Neuroscience and Philosophy* (2007): Bennett & Hacker’s Wittgensteinian indictment of neuroscientists committing the Mereological Fallacy, Dennett’s homuncular-functionalist defense, and Searle’s biological-naturalist location reply.',
    synthesisTakeaway:
      'Separating empirical neuroscience from conceptual confusion requires distinguishing *who acts* (the whole person), *what implements capacity* (subpersonal homunculi), and *where mental processes physically occur* (brain networks).',
    linkedConceptIds: [
      'mereological-fallacy',
      'criteria-vs-symptoms',
      'personal-vs-subpersonal-levels',
      'homuncular-functionalism-dennett',
      'searle-biological-location-reply',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Personal vs. Subpersonal Split',
        thinkerOrText: 'Daniel C. Dennett, Content and Consciousness (1969)',
        claim: 'Rational pain/belief explanations apply to whole persons, whereas neurophysiology explains subpersonal mechanisms.',
        transitionWhy: 'Leaves open whether subpersonal parts may still be described in attenuated intentional terms.',
      },
      {
        stepNumber: 2,
        label: 'The Mereological Fallacy Indictment',
        thinkerOrText: 'M. R. Bennett & P. M. S. Hacker (2003)',
        claim: 'Ascribing psychological predicates ("decides," "maps," "feels") to brains confuses parts with the whole organism—producing grammatical nonsense, not false physics.',
        transitionWhy: 'Challenges cognitive neuroscientists like Damasio, Crick, and Gazzaniga directly, prompting counterattacks.',
      },
      {
        stepNumber: 3,
        label: 'Homuncular Functionalism Reply',
        thinkerOrText: 'Daniel C. Dennett (2007)',
        claim: 'Subpersonal attenuated intentional talk ("subsystem checks or predicts") is valid and productive so long as dumb homunculi discharge the intelligence loan.',
        transitionWhy: 'Defends cognitive science’s intentional idiom, while John Searle launches a different critique from biological realism.',
      },
      {
        stepNumber: 4,
        label: 'Biological Locus vs. Subject Reply',
        thinkerOrText: 'John R. Searle (2007)',
        claim: 'Persons are the subjects of experience, yet conscious states are real biological processes physically located *inside* the brain—B&H conflate behavioral criteria with mental ontology.',
        transitionWhy: 'Frames contemporary debates over organoids, locked-in covert consciousness, and neural decoding.',
      },
    ],
  },
  {
    id: 'chain-neuroimaging-inference-maturation',
    title: 'Maturing Neuroimaging Inference: From Blobology to Causal Perturbation',
    subfield: 'mereological-fallacy-measurement',
    arcSummary:
      'Traces how cognitive neuroimaging confronted four compounding epistemic hurdles: Logothetis’s BOLD hemodynamic proxy limits, Friston’s pure-insertion critique, Poldrack’s Bayesian reverse-inference crisis, and the turn toward MVPA/RSA plus TMS/optogenetic triangulation.',
    synthesisTakeaway:
      'Brain maps do not read minds transparently; valid neurocognitive inference demands forward/backward Bayesian selectivity checks, pattern geometry, and causal perturbation.',
    linkedConceptIds: [
      'bold-hemodynamic-proxy',
      'pure-insertion-subtraction',
      'reverse-inference-fallacy',
      'meta-analytic-bayesian-priors',
      'mvpa-rsa-representational-geometry',
      'causal-perturbation-vs-decoding',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Biophysical Proxy Limits',
        thinkerOrText: 'Nikos Logothetis et al. (2001)',
        claim: 'BOLD fMRI tracks slow vascular oxygenation driven primarily by perisynaptic LFPs (inputs/processing), not directly pyramidal spiking outputs.',
        transitionWhy: 'Warns against equating bright MRI voxels directly with neuronal firing rates.',
      },
      {
        stepNumber: 2,
        label: 'Subtraction & Pure Insertion Fragility',
        thinkerOrText: 'Karl Friston et al. (1996)',
        claim: 'Subtracting Task B minus Baseline A assumes adding B never interacts non-linearly with A—a condition routinely violated in cognition.',
        transitionWhy: 'Drives factorial designs and multivariate pattern methods, yet regional claims still face logical inversion traps.',
      },
      {
        stepNumber: 3,
        label: 'The Reverse Inference Crisis',
        thinkerOrText: 'Russell A. Poldrack (2006, 2011)',
        claim: 'Inferring mental state C from activation A confuses P(A | C) with P(C | A); promiscuous hubs like insula/ACC ruin selectivity.',
        transitionWhy: 'Motivates Neurosynth meta-analytic Bayes factors alongside pattern-decoding methods.',
      },
      {
        stepNumber: 4,
        label: 'RSA Geometry & Causal Triangulation',
        thinkerOrText: 'Kriegeskorte (2008), Ritchie–Klein (2019), Roskies (2008)',
        claim: 'MVPA/RSA reveal distributed representational geometry, yet causal necessity/sufficiency still require TMS, lesions, or optogenetic perturbation.',
        transitionWhy: 'Establishes today’s multi-method gold standard preventing generative AI fMRI decoders from overclaiming mind-reading.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-fodor-disjunctive-anti-reduction',
    title: 'Fodor’s Disjunctive Kind Argument Against Bridge-Law Reduction',
    subfield: 'intertheoretic-reduction-eliminativism',
    proponent: 'Jerry Fodor',
    sourceWork: '"Special Sciences (or: The Disunity of Science as a Working Hypothesis)" (Synthese, 1974)',
    premises: [
      '1. Genuine Nagelian reduction requires bridge laws linking every special-science kind M to a unified physical natural kind P capable of entering physical laws.',
      '2. Functional and psychological kinds (e.g., monetary exchange, pain, syntactic parsing) are multiply realized across vastly heterogeneous physical structures (P1, P2, ..., Pn).',
      '3. The resulting physical disjunction (P1 ∨ P2 ∨ ... ∨ Pn) is not a projectible natural kind in physics and explains nothing uniformly across instances.',
      '4. Special-science laws (M1 → M2) capture real causal generalizations invisible at the physical disjunctive level.',
    ],
    bridgeRule: 'If a proposed reducing expression fails to form a nomologically unified natural kind, strict intertheoretic reduction fails.',
    conclusion: 'Psychology and other special sciences cannot be reduced via bridge laws to physics or neurobiology and retain genuine explanatory autonomy.',
    steelmanVersion:
      'Even if every *token* psychological event is 100% physical (token physicalism), explaining *why* diverse physical systems converge on the same economic or psychological regularities requires special-science predicates that physical disjunctions erase.',
    classicObjection:
      'Jaegwon Kim (1992): Heterogeneous disjunctions are not natural kinds, so psychological predicates themselves fail to name unified causal kinds—yielding instead *species-specific local reductions* (human-pain = N_h, octopus-pain = N_o).',
    counterReply:
      'Fodor (1997 "Special Sciences: Still Autonomous After All These Years") replies that functional causal mechanisms shared across species exhibit real counterfactual robustness absent in brute physical similarity, and Polger–Shapiro concede genuine MR only needs *functional equivalence via distinct mechanisms*.',
    seminarDebateMove:
      'Ask the room: "If jade turned out to be two minerals (nephrite and jadeite), did geologists preserve a \'science of jade\', or split it into two local kinds? Why wouldn’t Kim’s jade move destroy folk psychology too?"',
    teachingAnalogy:
      'Trying to replace the rule "All biological predators pursue energy efficiency" with a ten-million-page disjunctive catalog of lion muscles, spider silk, and Venus flytrap cells.',
  },
  {
    id: 'arg-churchland-eliminativist-indictment',
    title: 'Paul Churchland’s Empirical Theory Argument for Eliminative Materialism',
    subfield: 'intertheoretic-reduction-eliminativism',
    proponent: 'Paul M. Churchland',
    sourceWork: '"Eliminative Materialism and the Propositional Attitudes" (Journal of Philosophy, 1981)',
    premises: [
      '1. Folk psychology (belief–desire explanation) is an empirical protoscientific theory, not an a priori analytic truth.',
      '2. As an empirical theory, folk psychology suffers severe explanatory failures (sleep, mental illness, infant learning, motor control, creativity), has stagnated for over 2,500 years, and fails to cohere with evolutionary biology and neuroscience.',
      '3. Historically, radically stagnant, non-integrable theories (phlogiston, caloric, humoral medicine, celestial spheres) were eliminated rather than smoothly reduced.',
    ],
    bridgeRule: 'Induction from scientific history + New-Wave bumpy-reduction criterion licenses ontological elimination of severely falsified theoretical posits.',
    conclusion: 'Propositional attitudes (beliefs, desires) do not exist as fundamental brain kinds and will be replaced by a mature neurocomputational neuroscience.',
    steelmanVersion:
      'Eliminativism does not deny *phenomena* like inner life, memory, or social coordination—just as chemistry did not deny *fire* when eliminating phlogiston; it denies that the folk *theoretical entities* ("sentential beliefs") carve brain dynamics accurately.',
    classicObjection:
      'Jerry Fodor (1987 *Psychosemantics*): Folk psychology is astonishingly successful—you can predict where a stranger in London will stand at 3:15 PM just from knowing she wants a flight and believes gate 4 departs then; it only looks "stagnant" because its core laws were already mostly right.',
    counterReply:
      'Churchland replies that Ptolemaic epicycles and Aristotelian impetus also predicted everyday motions well enough on human scales while remaining fundamentally false about underlying kinematics—and folk psychology fails catastrophically whenever brains deviate from narrow waking rational baselines.',
    seminarDebateMove:
      'Challenge anti-eliminativists: "Name one new law discovered inside commonsense belief–desire psychology since Aristotle—contrast that with one century of synaptic/systems neuroscience."',
    teachingAnalogy:
      'Eliminating "demonic possession" in psychiatry did not deny seizures or hallucinations; it discarded a broken explanatory framework.',
  },
  {
    id: 'arg-baker-cognitive-suicide',
    title: 'Lynne Rudder Baker’s Cognitive Suicide (Pragmatic Self-Refutation) Argument',
    subfield: 'intertheoretic-reduction-eliminativism',
    proponent: 'Lynne Rudder Baker',
    sourceWork: 'Saving Belief: A Critique of Physicalism (Princeton UP, 1987), Ch. 7',
    premises: [
      '1. Eliminative materialism (EM) asserts that there are no beliefs, desires, or truth-evaluable propositional attitudes.',
      '2. Any rational assertion, argument, acceptance of evidence, or claim that a theory is "true" or "justified" presupposes intentional attitudes (believing premises, intending to assert true propositions).',
      '3. Therefore, if EM is true, no one can rationally believe EM, assert EM, or advance arguments in its favor.',
    ],
    bridgeRule: 'A thesis whose truth undermines the necessary conditions for rationally asserting or evaluating any thesis is pragmatically self-refuting ("cognitive suicide").',
    conclusion: 'Eliminative materialism cannot be coherently defended or rationally adopted.',
    steelmanVersion:
      'Unlike phlogiston—whose non-existence still left Lavoisier able to *believe* oxygen claims—eliminating *belief itself* saws off the very branch on which scientific truth-claiming sits (echoed by Boghossian 1990 on truth-conditional content).',
    classicObjection:
      'Paul Churchland (1988, 1989): Baker begs the question by assuming "rational acceptance" and "epistemic success" *must* consist in holding sentence-like propositional beliefs, rather than accurate neurocomputational state-space mappings.',
    counterReply:
      'Baker & Boghossian press back: until eliminativists supply a worked-out, non-intentional replacement for *semantic truth*, *correctness*, and *inferential justification*—not mere causal covariation—denying content dissolves the normativity of science itself.',
    seminarDebateMove:
      'Test Churchland’s vitalism analogy aloud: "Imagine a 19th-century vitalist declaring: *If anti-vitalism were true, you wouldn’t have vital spirit to speak that sentence!* Does Churchland’s analogy succeed, or is intentional normativity fundamentally unlike vital force?"',
    teachingAnalogy:
      'A sign reading "No English sentences exist anywhere"—you understand its denial only by instantiating what it denies.',
  },
  {
    id: 'arg-bickle-ruthless-reduction',
    title: 'John Bickle’s Ruthless Molecular-to-Behavioral Reduction Argument',
    subfield: 'intertheoretic-reduction-eliminativism',
    proponent: 'John Bickle',
    sourceWork: 'Philosophy and Neuroscience: A Ruthlessly Reductive Account (Kluwer, 2003)',
    premises: [
      '1. Genuine scientific reduction is determined by actual frontier laboratory practice, not philosophers’ logical derivability models.',
      '2. In molecular and cellular cognition (e.g., CREB/PKA/LTP consolidation studies), researchers intervene directly on subcellular biochemical cascades and track whole-animal behavioral outcomes.',
      '3. Once these molecular interventions reliably turn behavioral memory consolidation on or off, intermediate cognitive-psychological constructs function merely as heuristic place-holders for locating molecular targets.',
    ],
    bridgeRule: 'Direct experimental intervene-and-track sufficiency renders higher-level autonomous cognitive explanations dispensable.',
    conclusion: 'Behavioral and psychological memory phenomena reduce ruthlessly to cellular and molecular neuroscience without intermediate bridge theories.',
    steelmanVersion:
      'Bickle captures a crucial sociological truth about high-impact neuroscience: *Nature* and *Cell* papers regularly claim to explain fear conditioning or spatial memory via single-gene knockouts and intracellular signaling without building computational cognitive models.',
    classicObjection:
      'Carl Craver & Ken Aizawa: Manipulating a molecular switch (like cutting a spark plug wire) proves *causal necessity* of a lower-level precondition, NOT that the wire *explains* highway traffic or even how the hippocampal network encodes *which* maze arm had food.',
    counterReply:
      'Bickle (2006, 2016) replies that modern optogenetics and engram-tagging *do* manipulate content-specific cellular ensembles directly, pushing reduction even further down to biophysical plasticity switches inside tagged neurons.',
    seminarDebateMove:
      'Ask: "If flipping CREB turns off long-term fear memory, does CREB explain why the mouse fears the *tone* rather than the *lights*, or do you still need auditory-amygdala circuit organization?"',
    teachingAnalogy:
      'Knowing that pulling a master breaker turns off every hospital surgery monitor does not mean electrical wiring engineering replaces surgical medicine.',
  },
  {
    id: 'arg-craver-mutual-manipulability',
    title: 'Craver’s Mutual Manipulability Criterion for Constitutive Relevance',
    subfield: 'mechanistic-explanation-levels',
    proponent: 'Carl F. Craver',
    sourceWork: 'Explaining the Brain (Oxford UP, 2007), Ch. 4',
    premises: [
      '1. Mechanisms contain genuine working components (X’s φ-ing) alongside mere background conditions, spatial parts, and sterile epiphenomenal correlates.',
      '2. X is a spatially contained part of system S exhibiting phenomenon ψ.',
      '3. An ideal bottom-up intervention changing X’s φ-ing changes S’s ψ-ing, AND an ideal top-down intervention changing S’s ψ-ing changes X’s φ-ing.',
    ],
    bridgeRule: 'Bidirectional manipulability between spatiotemporally nested part and whole is both necessary and sufficient (with containment) to demarcate constitutive relevance.',
    conclusion: 'X’s φ-ing is constitutively relevant to S’s ψ-ing iff X is a part of S and φ and ψ are mutually manipulable.',
    steelmanVersion:
      'Brings Woodwardian experimental rigor into mereological neuroscience: neuroscientists really *do* use both bottom-up perturbations (block NMDA receptors → lose Morris water maze learning) and top-down behavioral tasks (train rat in maze → induce hippocampal LTP) to prove a component belongs in the mechanism.',
    classicObjection:
      'Baumgartner & Gebharter (2016): Because ψ supervenes on {X1...Xn}, *no* top-down intervention on ψ can avoid touching subvening parts directly ("fat-handedness"), making ideal top-down surgery impossible in principle.',
    counterReply:
      'Craver, Glennan & Povich (2021) revise top-down probing to manipulating *external input triggers* of ψ (e.g., placing the rat in a spatial maze) while tracking co-variation inside X, preserving non-trivial demarcation against sterile correlates.',
    seminarDebateMove:
      'Test students with a concrete puzzle: "Why does *heat dissipation* from a firing axon pass bottom-up? (If you super-cool or cook the brain, firing stops!) Why does it fail top-down or ideal screening? Because waste heat is a sterile byproduct, not a working signal."',
    teachingAnalogy:
      'Proving a carburetor is part of an engine’s running (not a bumper sticker): clog the carburetor and the car stalls (bottom-up); rev the car on a hill and carburetor fuel flow spikes (top-down).',
  },
  {
    id: 'arg-huneman-ross-topological-autonomy',
    title: 'Huneman & Ross’s Topological Anti-Mechanism Argument',
    subfield: 'mechanistic-explanation-levels',
    proponent: 'Philippe Huneman & Lauren N. Ross',
    sourceWork: 'Huneman (Synthese, 2010, 2018); Ross ("Causal Concepts in Biology" / Philosophy of Science, 2021)',
    premises: [
      '1. Mechanistic explanation explains a phenomenon by citing concrete causal entities, activities, and local step-by-step interactions.',
      '2. Many neural and biological explanations (e.g., why scale-free brain networks resist random node loss yet collapse under targeted hub lesions, or why small-world connectivity yields rapid global synchrony) depend purely on global graph-theoretic invariants.',
      '3. Those invariants screen off micro-level biochemical entities and causal mechanisms: radically different physical substrates sharing the same graph topology yield the exact same robustness or vulnerability outcome.',
    ],
    bridgeRule: 'When an abstract mathematical/topological constraint makes the explanandum counterfactually invariable across diverse mechanistic details, omitting the mechanism *improves* explanatory generality.',
    conclusion: 'Topological and network explanations constitute genuine non-mechanistic (or post-mechanistic) explanations in neuroscience.',
    steelmanVersion:
      'Adding ion-channel equations to a hub-deletion vulnerability proof does not deepen the explanation—it injects irrelevant noise, because the failure follows from degree distribution regardless of whether nodes communicate chemically, electrically, or via fiber optics.',
    classicObjection:
      'Mark Povich & Carl Craver: Topological explanations still presuppose *causal edge realizations* (otherwise a disconnected abstract drawing could not break); hence they are high-level *abstracted mechanism schemas*, not non-causal rivals.',
    counterReply:
      'Lauren Ross (2021) distinguishes *causal pathway explanations* (tracking flow along specific routes) from *constraint/topological explanations* (showing how structural graph bounds delimit possible states)—arguing that even when edges are causal, the *explanatory work* is done by non-causal mathematical graph necessity.',
    seminarDebateMove:
      'Bring up Eve Marder’s crab stomatogastric ganglion: "If two crabs produce identical pyloric rhythms using wildly different ion-channel conductances, what explains the rhythm—the micro-channel catalog or the circuit’s dynamical/topological invariant?"',
    teachingAnalogy:
      'Explaining why 7 bridges cannot be walked once each via Euler’s odd-vertex theorem rather than testing the tensile strength of each wooden plank.',
  },
  {
    id: 'arg-bennett-hacker-mereological',
    title: 'Bennett & Hacker’s Mereological Fallacy Indictment',
    subfield: 'mereological-fallacy-measurement',
    proponent: 'M. R. Bennett & P. M. S. Hacker',
    sourceWork: 'Philosophical Foundations of Neuroscience (Blackwell, 2003), Ch. 3',
    premises: [
      '1. Psychological predicates ("sees," "believes," "decides," "interprets," "remembers") have their grammatical sense anchored in whole-animal behavioral criteria.',
      '2. A part of an animal (the brain, prefrontal cortex, or left hemisphere) cannot satisfy the behavioral criteria for perceiving, deciding, or believing.',
      '3. Ascribing to a part what makes literal sense only of the whole organism violates conceptual grammar (the Mereological Fallacy), generating not empirical falsehoods but literal nonsense.',
    ],
    bridgeRule: 'Empirical neuroscience cannot confirm or refute conceptually incoherent sentences ("The brain decides before the person knows"); conceptual grammar precedes empirical inquiry.',
    conclusion: 'Neuroscientific claims attributing perception, knowledge, or agency directly to brains or neural regions commit the Mereological Fallacy and should be purged.',
    steelmanVersion:
      'This is not anti-science nitpicking: when Libet or Gazzaniga writes "The brain decided 300ms before the person," sloppy mereological prose misleads both scientists and courts into thinking a miniature person inside the skull overrules the human agent!',
    classicObjection:
      'Daniel Dennett & John Searle (2007): Treating ordinary-language criteria as untouchable legislation blocks legitimate scientific concept extension and confuses heuristic subpersonal functional roles (Dennett) or biological spatial location (Searle) with homunculus worship.',
    counterReply:
      'Smit & Hacker (2014) counter that metaphorical technical extensions are harmless *only* if scientists do not subsequently draw literal empirical conclusions from the metaphor—yet neuroimaging literature routinely slips back into treating cortical regions as tiny thinkers.',
    seminarDebateMove:
      'Read two sentences aloud: (A) "Without an intact V1, Alice cannot see." (B) "V1 sees edges and sends them to V4 to interpret." Ask: "Exactly what real empirical mistake can happen if you confuse (A) with (B)?"',
    teachingAnalogy:
      'Saying "The car’s carburetor decided to climb the hill"—cars climb hills using carburetors, carburetors do not climb or decide.',
  },
  {
    id: 'arg-poldrack-reverse-inference',
    title: 'Poldrack’s Bayesian Critique of Neuroimaging Reverse Inference',
    subfield: 'mereological-fallacy-measurement',
    proponent: 'Russell A. Poldrack',
    sourceWork: '"Can Cognitive Processes Be Inferred from Neuroimaging Data?" (Trends in Cognitive Sciences, 2006)',
    premises: [
      '1. Forward inference tests P(Activation A | Cognitive Process C): if task C engages area A consistently above baseline.',
      '2. Reverse inference leaps from observing activation A in a new task to claiming cognitive process C occurred—implicitly equating P(A | C) with P(C | A).',
      '3. By Bayes’ Theorem, P(C | A) = [P(A | C) × P(C)] / [P(A | C) × P(C) + P(A | ¬C) × P(¬C)].',
      '4. Most brain hubs studied in fMRI (amygdala, anterior insula, dorsal ACC, Broca’s area) are promiscuously activated across many unrelated tasks, making P(A | ¬C) large and the Bayes Factor P(A | C)/P(A | ¬C) small.',
    ],
    bridgeRule: 'Deductive affirmation of the consequent fails logically, and Bayesian posterior updating fails probabilistically whenever selectivity is low.',
    conclusion: 'Unqualified reverse inference from single-region fMRI activation to specific mental states ("insula lit up → participant felt disgust/love") is epistemically invalid without meta-analytic priors confirming high selectivity.',
    steelmanVersion:
      'Poldrack does *not* say reverse inference is useless! Properly constrained by whole-brain multivariate patterns and large-scale Bayesian priors (Neurosynth/BrainMap), reverse inference becomes a graded probabilistic hypothesis generator—not a magic mind-reader.',
    classicObjection:
      'Some defenders argue that within a tightly controlled paradigm with narrow task contrasts and multi-voxel pattern decoding, P(A | ¬C) drops dramatically, restoring strong reverse-inference odds.',
    counterReply:
      'Poldrack (2011) agrees *in principle*—provided researchers actually compute whole-brain spatial selectivity empirically across diverse domains rather than cherry-picking one ROI citation while ignoring the other 200 tasks that also light up that voxel.',
    seminarDebateMove:
      'Show the infamous 2011 *New York Times* op-ed ("You Love Your iPhone, Literally" based on insula fMRI): compute the Bayes Factor live on the whiteboard to watch the posterior collapse.',
    teachingAnalogy:
      'Hearing sirens and concluding "There must be a bank robbery!"—sirens sound during robberies [P(Siren|Robbery) high], yet fires, ambulances, and parades make P(Siren|¬Robbery) huge.',
  },
];
