import type { PhilosophySuite } from '../../types/philosophy.ts';

const suite: PhilosophySuite = {
  "id": "neuro-reduction-mechanisms",
  "code": "07",
  "title": "Neuroreductionism, Mechanisms & Fallacies",
  "subtitle": "Eliminative Materialism, Craver’s Mutual Manipulability & Mereological Limits",
  "group": "Neurophilosophy",
  "guideWords": "ELIMINATIVISM — MECHANISM",
  "summary": "This suite investigates how neuroscience explains the mind—and where both reductive enthusiasm and conceptual carelessness go astray. Beginning with Ernest Nagel’s classical bridge-law reduction, Hooker–Churchland New-Wave continuum reduction, Patricia Churchland’s co-evolution of levels, Paul Churchland’s Eliminative Materialism, John Bickle’s ruthless molecular reductionism, and Fodor/Baker’s anti-eliminativist defenses, we move to the New Mechanist revolution: Machamer–Darden–Craver (MDC 2000), Carl Craver’s Explaining the Brain (constitutive relevance, Mutual Manipulability, local levels, and mosaic unity), Bechtel–Huang’s Dynamic Mechanistic Explanation and recomposition, and Lauren Ross / Philippe Huneman’s topological challenges. Finally, we audit conceptual grammar and measurement inference: Bennett & Hacker’s Mereological Fallacy against Dennett and Searle, Logothetis’s BOLD/LFP limits, Friston’s pure-insertion trap, Poldrack’s Bayesian Reverse Inference, and causal perturbation vs. correlational decoding.",
  "primarySources": [
    "Ernest Nagel, The Structure of Science (Harcourt, Brace & World, 1961), Ch. 11",
    "Hilary Putnam, \"Psychological Predicates\" (1967) & Jerry Fodor, \"Special Sciences\" (Synthese, 1974)",
    "Paul M. Churchland, \"Eliminative Materialism and the Propositional Attitudes\" (Journal of Philosophy, 1981)",
    "Patricia S. Churchland, Neurophilosophy: Toward a Unified Science of the Mind-Brain (MIT Press, 1986)",
    "Lynne Rudder Baker, Saving Belief: A Critique of Physicalism (Princeton UP, 1987)",
    "John Bickle, Philosophy and Neuroscience: A Ruthlessly Reductive Account (Kluwer, 2003)",
    "Peter Machamer, Lindley Darden & Carl F. Craver, \"Thinking about Mechanisms\" (Philosophy of Science, 2000)",
    "Carl F. Craver, Explaining the Brain: Mechanisms and the Mosaic Unity of Neuroscience (Oxford UP, 2007)",
    "M. R. Bennett & P. M. S. Hacker, Philosophical Foundations of Neuroscience (Blackwell, 2003)",
    "Maxwell Bennett, Daniel Dennett, Peter Hacker & John Searle, Neuroscience and Philosophy (Columbia UP, 2007)",
    "Nikos K. Logothetis et al., \"Neurophysiological Investigation of the Basis of the fMRI Signal\" (Nature, 2001)",
    "Russell A. Poldrack, \"Can Cognitive Processes Be Inferred from Neuroimaging Data?\" (TiCS, 2006) & Neuron (2011)"
  ],
  "etymologyLexicon": [
    {
      "term": "Intertheoretic Reduction",
      "tradition": "Philosophy of Science / Nagel",
      "meaning": "Explaining and absorbing the laws and ontology of one scientific theory (T2) by deriving them from a more fundamental base theory (T1) via connectability principles.",
      "source": "Ernest Nagel, The Structure of Science (1961)",
      "contrastTerm": "Eliminative Replacement",
      "teachingCue": "Retentive reduction keeps the upper terms by identifying them with lower structures."
    },
    {
      "term": "Eliminative Materialism (EM)",
      "tradition": "Neurophilosophy / Churchland",
      "meaning": "The materialist thesis that commonsense folk psychology (beliefs, desires, propositional attitudes) is a radically false empirical theory whose posits will be replaced—not reduced—by mature neuroscience.",
      "source": "Paul M. Churchland (1981)",
      "contrastTerm": "Type-Identity Physicalism",
      "teachingCue": "Think phlogiston → oxygen, not water → H2O."
    },
    {
      "term": "Multiple Realizability (MR)",
      "tradition": "Functionalism / Special Sciences",
      "meaning": "The thesis that a single mental or functional kind (e.g., pain or calculation) can be implemented by physically heterogeneous hardware across species or artifacts.",
      "source": "Hilary Putnam (1967); Jerry Fodor (1974)",
      "contrastTerm": "Type-Identity Reduction",
      "teachingCue": "Blocks universal cross-species bridge laws without blocking Kim-style local reductions."
    },
    {
      "term": "Mechanism (MDC)",
      "tradition": "New Mechanistic Philosophy",
      "meaning": "Entities and activities organized such that they are productive of regular changes from start or set-up to finish or termination conditions.",
      "source": "Machamer, Darden & Craver (2000)",
      "contrastTerm": "Deductive-Nomological Covering Law",
      "teachingCue": "Physical actors + causal doings + spatial-temporal organization."
    },
    {
      "term": "Mutual Manipulability (MM)",
      "tradition": "Craver’s Interventionist Mechanism",
      "meaning": "Craver’s criterion for constitutive relevance: X is a part of S and an ideal intervention on X’s φ-ing changes S’s ψ-ing (bottom-up), AND an ideal intervention on S’s ψ-ing changes X’s φ-ing (top-down).",
      "source": "Carl F. Craver, Explaining the Brain (2007)",
      "contrastTerm": "One-Way Etiological Causation",
      "teachingCue": "Screens out both waste heat/sound byproducts and passive background preconditions."
    },
    {
      "term": "Recomposition",
      "tradition": "Dynamic Mechanistic Explanation",
      "meaning": "Reassembling decomposed component operations mathematically or conceptually—often using coupled differential equations—to show how feedback interactions generate global oscillatory or dynamical phenomena.",
      "source": "William Bechtel & Adele Abrahamsen (2010); Bechtel & Huang (2022)",
      "contrastTerm": "Static Decomposition",
      "teachingCue": "Decomposition takes parts apart; recomposition runs the feedback loop back together."
    },
    {
      "term": "Mereological Fallacy",
      "transliteration": "Greek: meros (part) + logos (study/principle)",
      "tradition": "Wittgensteinian Neurophilosophy",
      "meaning": "Ascribing to a part of an animal (such as the brain, prefrontal cortex, or hemisphere) psychological attributes that make grammatical sense only of the whole animal or human person.",
      "source": "M. R. Bennett & P. M. S. Hacker (2003)",
      "contrastTerm": "Dennettian Homuncular Functionalism",
      "teachingCue": "Persons see, decide, and believe; brains enable persons to do so."
    },
    {
      "term": "Reverse Inference (Neuroimaging)",
      "tradition": "Methodology of Cognitive Neuroscience",
      "meaning": "Inferring from activation in brain region A that cognitive process C occurred—valid probabilistically only when selectivity P(A | C) / P(A | ¬C) is high under Bayes’ theorem.",
      "source": "Russell A. Poldrack (2006)",
      "contrastTerm": "Forward Inference",
      "teachingCue": "P(Activation | Cognition) ≠ P(Cognition | Activation) whenever hubs activate for many tasks."
    }
  ],
  "progressionLadder": [
    {
      "tier": "Basic",
      "focus": "Foundational Reduction, Mechanisms & Fallacy Definitions",
      "competency": "Distinguish Nagel’s bridge laws from Churchland’s eliminativism, MDC entities/activities from covering laws, and Bennett–Hacker’s Mereological Fallacy from Poldrack’s Reverse Inference.",
      "diagnosticCheck": "Can state without jargon why \"phlogiston → oxygen\" differs from \"water → H2O\" and why \"the amygdala fears\" differs from \"amygdala BOLD implies fear.\""
    },
    {
      "tier": "Intermediate",
      "focus": "New-Wave Continuum, Mutual Manipulability, BOLD Limits & Personal/Subpersonal Replies",
      "competency": "Contrast Hooker–Churchland co-evolution with Fodorian disjunctive kinds, apply Craver’s local levels and two-way MM tests, compute basic Bayesian reverse-inference updates, and separate Dennett (1969/2007) from Searle (2007) and B&H.",
      "diagnosticCheck": "Given an fMRI study or knockout experiment, correctly identify pure insertion leaks, sterile byproducts, and P(A|¬C) base-rate collapse."
    },
    {
      "tier": "Advanced",
      "focus": "Ruthless Reduction Critique, Cognitive Suicide, Dynamic Recomposition, Topology & Decoder’s Dictum",
      "competency": "Reconstruct Baker’s Cognitive Suicide vs. Churchland’s state-space reply, critique Bickle’s CREB bypass via Craverian mosaic constraints, apply Bechtel–Huang recomposition vs. Ross topological constraints, and distinguish MVPA decoding from TMS/optogenetic causation.",
      "diagnosticCheck": "Write a balanced seminar critique showing where molecular interventions, dynamic ODEs, and graph constraints complement or compete with constitutive mechanism."
    },
    {
      "tier": "Expert",
      "focus": "Fat-Handedness Formalisms, Haufe Forward Models & 2024–2026 Neuro-AI Frontiers",
      "competency": "Evaluate Baumgartner–Gebharter’s supervenience objection and MM′ fixes, Gillett’s compositional parsimony, Haufe’s noise-canceling classifier warning, 7T laminar VASO, and generative LLM fMRI decoding illusions.",
      "diagnosticCheck": "Audit novel 2023–2026 neuroscience or mechanistic-interpretability claims across ontological, mechanistic, causal, and mereological dimensions without false dichotomies."
    }
  ],
  "coreConcepts": [
    {
      "id": "nagel-intertheoretic-reduction",
      "name": "Nagel’s Classical Intertheoretic Reduction",
      "tier": "Basic",
      "subfield": "intertheoretic-reduction-eliminativism",
      "plainEnglishIntro": "Start Here: Imagine proving every rule in Chemistry directly from Physics axioms. Because Physics doesn’t use words like \"acid\" or \"heat,\" you first add translation rules (\"bridge laws\") linking the two vocabularies, then deduce Chemistry’s laws logically.",
      "definition": "Ernest Nagel’s (1961) formal deductive model of intertheoretic reduction: a secondary science T2 reduces to a primary science T1 iff (1) Connectability holds via empirical bridge laws linking T2 terms to T1 terms, and (2) Derivability holds such that all laws of T2 follow deductively from T1 plus bridge laws.",
      "intuitiveAnalogy": "Deriving high-school gas laws (PV = nRT) from kinetic molecular mechanics once you link \"temperature\" to mean molecular kinetic energy.",
      "mechanism": "1. Formulate axiomatized laws of T1 and T2. 2. Introduce contingent empirical bridge laws (e.g., Temperature ↔ Mean KE). 3. Deduce T2’s generalizations from T1 + bridge laws, retaining T2’s ontology via identification.",
      "nuanceAndEdgeCases": "Works cleanly when T2 is largely true and terms align neatly; fails whenever T2 contains false idealizations (Kepler vs. Newton), multiple realizability splits terms (Fodor), or folk theories lack precise laws (Churchland).",
      "argueAndTeachPlaybook": "Emphasize that Nagel’s model is *retentive* (keeps temperature/genes) and *logical/linguistic* (relation between axiom systems), setting the foil for both New-Wave continuums and New Mechanists.",
      "researchFrontierGap": "Prompted renewed interest in AI mechanistic interpretability: can high-level behavioral concepts be linked via sparse linear probes (\"empirical bridge laws\") to low-level neural circuits?",
      "linkedConceptIds": [
        "bridge-laws-connectability",
        "new-wave-continuum-reduction",
        "multiple-realizability-disjunction"
      ],
      "linkedSuiteIds": [
        "mind-metaphysics-dualism",
        "cogsci-computation-dynamics"
      ],
      "primarySource": "Ernest Nagel, The Structure of Science (1961), Ch. 11",
      "recallAnchor": "Classical reduction = Connectability (bridge laws) + Derivability (deduction)."
    },
    {
      "id": "eliminative-materialism",
      "name": "Eliminative Materialism",
      "tier": "Basic",
      "subfield": "intertheoretic-reduction-eliminativism",
      "plainEnglishIntro": "Start Here: When modern chemistry arrived, scientists didn’t say \"phlogiston is actually oxygen\"—they said \"phlogiston doesn’t exist at all!\" Eliminative materialists make the exact same prediction about everyday \"beliefs\" and \"desires\" as neuroscience matures.",
      "definition": "Paul Churchland’s (1981) radical neurophilosophical thesis that commonsense belief–desire psychology (\"folk psychology\") is a false, stagnant empirical theory whose central posits—propositional attitudes—will be ontologically eliminated and replaced by neurocomputational categories.",
      "intuitiveAnalogy": "Modern astronomy eliminating celestial crystal spheres and modern medicine eliminating \"humoral imbalance\" and demonic possession.",
      "mechanism": "1. Treat folk psychology as an empirical protoscience. 2. Document chronic explanatory failures (sleep, mental illness, motor learning) and stagnation. 3. Predict mature neuroscience will replace propositional attitudes with vector state-space kinematics.",
      "nuanceAndEdgeCases": "Eliminativism denies the *folk theoretical ontology* (discrete sentential beliefs), NOT conscious experience, memory, or cognitive life itself—just as eliminating phlogiston kept real combustion.",
      "argueAndTeachPlaybook": "Always contrast smooth *identity/retention* (\"pain = neural state\") against bumpy *elimination* (\"beliefs = mythical phlogiston\"), then introduce Baker’s Cognitive Suicide objection immediately.",
      "researchFrontierGap": "Whether predictive processing priors and distributed LLM embeddings vindicate non-propositional representation or secretly smuggle in structured propositional content.",
      "linkedConceptIds": [
        "folk-psychology-stagnation",
        "cognitive-suicide-objection",
        "neural-state-space-kinematics"
      ],
      "linkedSuiteIds": [
        "mind-intentionality-representation",
        "mind-consciousness-qualia-self"
      ],
      "primarySource": "Paul M. Churchland, \"Eliminative Materialism and the Propositional Attitudes\" (1981)",
      "recallAnchor": "Folk beliefs are phlogiston, not water—destined for replacement, not reduction."
    },
    {
      "id": "mdc-mechanism-dualism",
      "name": "MDC Mechanisms (Entities & Activities)",
      "tier": "Basic",
      "subfield": "mechanistic-explanation-levels",
      "plainEnglishIntro": "Start Here: If you ask a neurobiologist \"How does a synapse fire?\" they don’t recite a cosmic physics law. They sketch physical parts (channels, vesicles) and what those parts *do* (open, bind, fuse) in order from start to finish.",
      "definition": "Machamer, Darden, and Craver’s (2000) foundational definition: mechanisms are entities (structural parts with causal properties) and activities (producers of change) organized spatially and temporally to yield regular phenomena from setup to termination conditions.",
      "intuitiveAnalogy": "A wristwatch or coffee maker: gears/heaters are the *entities*, turning/heating/percolating are the *activities*, arranged sequentially from setup (cold water) to termination (brewed coffee).",
      "mechanism": "1. Identify target phenomenon from setup to termination. 2. Decompose into physical entities and active causal verbs. 3. Map spatial adjacency and temporal ordering ensuring unbroken productive continuity.",
      "nuanceAndEdgeCases": "MDC’s \"dualism\" is strictly physical (objects + doings), never Cartesian mind-body dualism—and qualitative linear sketches break down when non-linear cyclical feedback requires Bechtel–Huang dynamical equations.",
      "argueAndTeachPlaybook": "Challenge students to name any neuroscience diagram without *activities* (arrows with causal verbs): without activities, entities sit dead like rocks in a jar.",
      "researchFrontierGap": "Extending classical MDC schemas to handle stochastic ion channels, neuromodulatory context-switching, and global graph-theoretic topology.",
      "linkedConceptIds": [
        "constitutive-relevance",
        "phenomenal-vs-mechanistic-sketch",
        "dynamic-mechanistic-explanation"
      ],
      "linkedSuiteIds": [
        "cogsci-computation-dynamics"
      ],
      "primarySource": "Peter Machamer, Lindley Darden & Carl F. Craver, \"Thinking about Mechanisms\" (2000)",
      "recallAnchor": "Mechanism = organized Entities (nouns) + Activities (causal verbs) from setup to termination."
    },
    {
      "id": "mutual-manipulability",
      "name": "Craver’s Mutual Manipulability Criterion",
      "tier": "Intermediate",
      "subfield": "mechanistic-explanation-levels",
      "plainEnglishIntro": "Start Here: How do you tell if a gear inside a car actually drives the wheels versus merely rattling noisily on the side? You test both ways: jam the gear and see if the car stops (bottom-up), AND press the gas pedal to see if the gear spins faster (top-down).",
      "definition": "Carl Craver’s (2007) bidirectional Woodwardian test demarcating constitutively relevant mechanism components: X’s φ-ing is constitutively relevant to S’s ψ-ing iff X is a spatial part of S, an ideal bottom-up intervention on φ changes ψ, AND an ideal top-down intervention on ψ changes φ.",
      "intuitiveAnalogy": "Distinguishing the heart’s valve-snap from its audible \"lub-dub\" sound: muffling the sound won’t stop blood flow (fails bottom-up), whereas stiffening the valve stops circulation (passes both).",
      "mechanism": "1. Confirm mereological spatial containment (X inside S) and temporal overlap. 2. Run bottom-up perturbation (e.g., NMDA antagonist → impaired maze memory). 3. Run top-down behavioral drive (maze training → hippocampal LTP). 4. Reject one-way background conditions and sterile byproducts.",
      "nuanceAndEdgeCases": "Baumgartner & Gebharter (2016) proved strict top-down Woodwardian surgery violates non-bypass due to supervenience (\"fat-handedness\"), prompting Craver, Glennan & Povich’s (2021) input-triggered MM′ modification.",
      "argueAndTeachPlaybook": "Draw the 2×2 matrix on the board: (Pass BU + Pass TD = Constitutive part; Fail BU + Pass TD = Sterile byproduct; Gross BU wrecking without selective TD = Background condition).",
      "researchFrontierGap": "Formalizing MM′ inside causal Bayes nets and applying bidirectional patching tests to artificial neural network interpretability.",
      "linkedConceptIds": [
        "constitutive-relevance",
        "fat-handedness-problem",
        "ideal-interventionism-woodward"
      ],
      "linkedSuiteIds": [
        "cogsci-4e-predictive",
        "ai-foundation-interpretability"
      ],
      "primarySource": "Carl F. Craver, Explaining the Brain (2007), Ch. 4",
      "recallAnchor": "Part inside whole + Bottom-up (wiggle part → Δwhole) + Top-down (drive whole → Δpart)."
    },
    {
      "id": "mereological-fallacy",
      "name": "The Mereological Fallacy (Bennett & Hacker)",
      "tier": "Basic",
      "subfield": "mereological-fallacy-measurement",
      "plainEnglishIntro": "Start Here: You wouldn’t say \"my legs decided to jog a marathon\" or \"my stomach loves pizza\"—*you* decide and love, using your legs and stomach. Bennett & Hacker argue neuroscientists make that exact blunder whenever they write \"the brain decides\" or \"the amygdala fears.\"",
      "definition": "M. R. Bennett and P. M. S. Hacker’s (2003) Wittgensteinian diagnosis of conceptual confusion in neuroscience: attributing psychological predicates (\"sees,\" \"believes,\" \"decides,\" \"remembers\") to a *part* of an organism (brain, lobe, hemisphere) when those concepts apply meaningfully only to the *whole* living human or animal.",
      "intuitiveAnalogy": "Saying \"The car’s engine chose the highway exit\": the driver steers using the engine, just as the person perceives and decides using the brain.",
      "mechanism": "1. Psychological concepts are anchored in whole-organism behavioral criteria. 2. Neural organs lack behavioral agency to satisfy those criteria. 3. Assembling brain-as-agent sentences produces conceptual *nonsense* (not empirical falsity), fostering homuncular illusions.",
      "nuanceAndEdgeCases": "Dennett (2007) defends subpersonal intentional idioms as heuristic homuncular functionalism, while Searle (2007) accuses B&H of confusing who *acts* (person) with *where* conscious processes physically occur (brain).",
      "argueAndTeachPlaybook": "Give the clean repair template: replace \"V1 sees edges\" with \"The person sees edges *in virtue of* neural processing in V1.\"",
      "researchFrontierGap": "Applies acutely to 2020s AI anthropomorphism (\"the attention head schemed\") and neuro-legal debates (\"my amygdala made me do it\").",
      "linkedConceptIds": [
        "criteria-vs-symptoms",
        "personal-vs-subpersonal-levels",
        "homuncular-functionalism-dennett",
        "searle-biological-location-reply"
      ],
      "linkedSuiteIds": [
        "neuro-consciousness-agency",
        "ai-foundations-semantics"
      ],
      "primarySource": "M. R. Bennett & P. M. S. Hacker, Philosophical Foundations of Neuroscience (2003), Ch. 3",
      "recallAnchor": "Part ≠ Whole: Persons see, decide, and believe; brains are physical organs enabling them."
    },
    {
      "id": "reverse-inference-fallacy",
      "name": "Poldrack’s Reverse Inference Problem",
      "tier": "Basic",
      "subfield": "mereological-fallacy-measurement",
      "plainEnglishIntro": "Start Here: Almost every bank robbery sets off an alarm—yet hearing an alarm doesn’t prove a bank robbery is happening if false alarms, fires, and drills trigger the exact same siren! Brain areas work the same way: lighting up during Fear doesn’t mean lighting up *proves* Fear.",
      "definition": "Russell Poldrack’s (2006) methodological warning that inferring the presence of cognitive state C solely from observed activation in brain region A invalidly conflates forward likelihood P(A | C) with posterior diagnostic probability P(C | A), failing whenever P(A | ¬C) is high.",
      "intuitiveAnalogy": "Equating P(Wet street | Rain) = 0.99 with P(Rain | Wet street) = 0.99 while forgetting street-cleaners, sprinklers, and burst hydrants.",
      "mechanism": "Bayes’ theorem: P(C | A) = [P(A | C) × P(C)] / [P(A | C) × P(C) + P(A | ¬C) × P(¬C)]. Because hub regions (amygdala, insula, dACC) engage across dozens of tasks, high P(A | ¬C) crushes the Bayes factor P(A | C) / P(A | ¬C).",
      "nuanceAndEdgeCases": "Poldrack does *not* ban reverse inference outright: using meta-analytic priors (Neurosynth) and fine-grained multivariate signatures can calibrate reverse inference into a graded probabilistic hypothesis generator.",
      "argueAndTeachPlaybook": "Always write `P(C | A) ≠ P(A | C)` visibly and inspect P(A | ¬C) on any fMRI headline claiming \"Scan proves subject felt X.\"",
      "researchFrontierGap": "Calibrating generative fMRI-to-text decoders and psychiatric biomarkers against out-of-domain base rates and formal Cognitive Atlas ontologies.",
      "linkedConceptIds": [
        "meta-analytic-bayesian-priors",
        "bold-hemodynamic-proxy",
        "causal-perturbation-vs-decoding"
      ],
      "linkedSuiteIds": [
        "neuro-self-psychiatry",
        "ai-ethics-fairness-opacity"
      ],
      "primarySource": "Russell A. Poldrack, \"Can Cognitive Processes Be Inferred from Neuroimaging Data?\" (TiCS, 2006)",
      "recallAnchor": "P(C | A) ≠ P(A | C): check false alarms P(A | ¬C) in promiscuous hubs!"
    }
  ],
  "conceptualChains": [
    {
      "id": "chain-reduction-to-elimination-base",
      "title": "The Reductionist Fork: Bridge Laws vs. Eliminative Replacement",
      "subfield": "intertheoretic-reduction-eliminativism",
      "arcSummary": "Traces why the failure of strict Nagelian bridge laws for folk psychology forced philosophers to choose between Fodorian anti-reductive autonomy and Hooker–Churchland eliminative replacement.",
      "synthesisTakeaway": "Bridge-law rigidity pushed neurophilosophy toward continuum models and state-space kinematics.",
      "linkedConceptIds": [
        "nagel-intertheoretic-reduction",
        "eliminative-materialism",
        "multiple-realizability-disjunction"
      ],
      "steps": [
        {
          "stepNumber": 1,
          "label": "Nagelian Deductive Ideal",
          "thinkerOrText": "Ernest Nagel (1961)",
          "claim": "Reduction requires connecting vocabularies via bridge laws and deducing upper laws.",
          "transitionWhy": "Multiple realizability and folk-theory falsehoods break neat biconditionals."
        },
        {
          "stepNumber": 2,
          "label": "Autonomy Defense",
          "thinkerOrText": "Putnam (1967) & Fodor (1974)",
          "claim": "Disjunctive physical realizations protect psychology as an autonomous special science.",
          "transitionWhy": "Assumes folk/cognitive kinds genuinely carve causal reality accurately."
        },
        {
          "stepNumber": 3,
          "label": "Eliminative Materialism",
          "thinkerOrText": "Paul Churchland (1981)",
          "claim": "Folk psychology is stagnant and false; neuroscience will replace beliefs like phlogiston.",
          "transitionWhy": "Prompts Baker’s Cognitive Suicide challenge and state-space kinematics."
        }
      ]
    },
    {
      "id": "chain-mechanism-foundations-base",
      "title": "From Universal Laws to Constitutive Mechanisms",
      "subfield": "mechanistic-explanation-levels",
      "arcSummary": "Shows how MDC’s entities-and-activities ontology and Craver’s Mutual Manipulability displaced Hempelian covering laws and global size-layers in neuroscience.",
      "synthesisTakeaway": "Mechanistic explanation anchors levels locally inside causally manipulable part–whole hierarchies.",
      "linkedConceptIds": [
        "mdc-mechanism-dualism",
        "mutual-manipulability",
        "mechanistic-levels-vs-nagel"
      ],
      "steps": [
        {
          "stepNumber": 1,
          "label": "MDC Entities & Activities",
          "thinkerOrText": "Machamer, Darden & Craver (2000)",
          "claim": "Neuroscience explains via organized physical parts and causal doings from setup to termination.",
          "transitionWhy": "Requires a rigorous test to separate working parts from sterile epiphenomena."
        },
        {
          "stepNumber": 2,
          "label": "Mutual Manipulability & Local Levels",
          "thinkerOrText": "Carl Craver (2007)",
          "claim": "Bidirectional interventions demarcate constitutive parts inside local, activity-dependent mechanistic levels.",
          "transitionWhy": "Exposes fat-handedness and dynamical feedback challenges."
        }
      ]
    },
    {
      "id": "chain-fallacy-diagnostics-base",
      "title": "Dual Audits of Neuro-Claims: Conceptual Grammar & Measurement Logic",
      "subfield": "mereological-fallacy-measurement",
      "arcSummary": "Pairs Bennett & Hacker’s conceptual part–whole check with Logothetis and Poldrack’s empirical signal-and-Bayes audits.",
      "synthesisTakeaway": "Sound neurocognitive claims require both grammatical clarity (who acts vs. what enables) and inferential discipline (BOLD/LFP + selectivity + perturbation).",
      "linkedConceptIds": [
        "mereological-fallacy",
        "reverse-inference-fallacy",
        "bold-hemodynamic-proxy"
      ],
      "steps": [
        {
          "stepNumber": 1,
          "label": "Mereological Grammar Audit",
          "thinkerOrText": "Bennett & Hacker (2003)",
          "claim": "Separate whole-person agency from subpersonal brain enabling conditions.",
          "transitionWhy": "Even clean phrasing still requires valid measurement inference from neural signals."
        },
        {
          "stepNumber": 2,
          "label": "Biophysical & Bayesian Inference Audit",
          "thinkerOrText": "Logothetis (2001) & Poldrack (2006)",
          "claim": "Account for LFP-coupled BOLD limits and compute Bayesian selectivity P(A|C)/P(A|¬C).",
          "transitionWhy": "Leads directly to MVPA/RSA validation and TMS/optogenetic triangulation."
        }
      ]
    }
  ],
  "argumentReconstructions": [
    {
      "id": "arg-nagel-bridge-reduction-base",
      "title": "Nagel’s Classical Heterogeneous Reduction Schema",
      "subfield": "intertheoretic-reduction-eliminativism",
      "proponent": "Ernest Nagel",
      "sourceWork": "The Structure of Science (1961), Ch. 11",
      "premises": [
        "1. Theory T2 contains explanatory laws using terms absent from base theory T1.",
        "2. Empirical bridge laws (Connectability) link every non-logical term of T2 systematically to expressions in T1.",
        "3. Every law of T2 is logically deducible from T1’s laws conjoined with those bridge laws (Derivability)."
      ],
      "bridgeRule": "Connectability + Derivability jointly suffice for retentive intertheoretic reduction.",
      "conclusion": "T2 reduces cleanly to T1 without eliminating T2’s scientific ontology.",
      "steelmanVersion": "Captures the gold standard of unified mathematical physics reductions (thermodynamics → statistical mechanics) where exact asymptotic correspondences hold.",
      "classicObjection": "Putnam/Fodor: Multiple realizability turns biological/psychological bridge laws into unexplanatory physical disjunctions; Schaffner/Hooker: T2 almost always contains idealizations requiring correction before derivation.",
      "counterReply": "Nagel himself noted bridge laws can be empirical approximations and that T2 frequently undergoes modest empirical modification during reduction.",
      "seminarDebateMove": "Ask: \"Can you name *one* cognitive-psychology law that has ever been cleanly deduced from ion-channel equations via Nagel bridge laws?\"",
      "teachingAnalogy": "Translating a culinary glossary into metric chemical units so physics equations can predict baking outcomes."
    },
    {
      "id": "arg-bechtel-dynamic-recomposition-base",
      "title": "Bechtel & Huang’s Dynamic Mechanistic Recomposition Argument",
      "subfield": "mechanistic-explanation-levels",
      "proponent": "William Bechtel & Linnea Huang",
      "sourceWork": "Bechtel & Abrahamsen (2010); Bechtel & Huang, Philosophy of Neuroscience (2022)",
      "premises": [
        "1. Many biological and neural mechanisms (circadian clocks, E-I cortical oscillators) contain dense non-linear feedback loops.",
        "2. Qualitative box-and-arrow decomposition lists parts and local steps yet cannot predict cyclic oscillations, phase locking, or tipping-point bifurcations.",
        "3. Coupling structural decomposition with quantitative differential-equation recomposition accounts for both *which* parts intervene cleanly and *why* cyclic trajectories unfold in time."
      ],
      "bridgeRule": "Mechanistic completeness for cyclical feedback systems requires unifying decomposition with dynamical recomposition.",
      "conclusion": "Dynamic Mechanistic Explanation supersedes both static linear mechanism sketches and part-free pure dynamicism.",
      "steelmanVersion": "Preserves experimental intervention handles on real molecules/neurons while capturing emergent temporal dynamics invisible in flat diagrams.",
      "classicObjection": "Pure dynamicists (van Gelder) claim global phase-space geometry suffices without decomposing internal representations; strict topological theorists (Ross/Huneman) argue some graph invariants abstract away kinetic ODE parameters completely.",
      "counterReply": "Without decomposed physical parameters, global phase portraits cannot tell clinicians *which* ion channel or gene to target; and topology complements rather than contradicts kinetic mechanisms.",
      "seminarDebateMove": "Show a negative feedback loop (A → B → inhibits A): ask students to predict whether it stabilizes flatly or oscillates wildly *without* writing the delay-differential equation.",
      "teachingAnalogy": "Disassembling a pendulum clock on a table shows every gear, yet only putting the coupled springs back into differential equations explains the steady tick."
    },
    {
      "id": "arg-logothetis-bold-proxy-base",
      "title": "Logothetis’s Neurovascular Proxy Argument on BOLD fMRI Limits",
      "subfield": "mereological-fallacy-measurement",
      "proponent": "Nikos K. Logothetis",
      "sourceWork": "\"Neurophysiological Investigation of the Basis of the fMRI Signal\" (Nature, 2001)",
      "premises": [
        "1. Simultaneous intracortical recordings and fMRI in macaque V1 show BOLD tracks local field potentials (LFPs—synaptic inputs and dendritic processing) far better than multi-unit pyramidal spiking output.",
        "2. Both excitatory and inhibitory synaptic processing consume metabolic energy and drive vasodilation over a 4–6 second hemodynamic window.",
        "3. Therefore, a positive BOLD peak cannot unambiguously distinguish increased excitatory spiking output from intense inhibitory input or feedback modulation."
      ],
      "bridgeRule": "An indirect metabolic-vascular proxy inherits the causal and sign ambiguities of neurovascular coupling.",
      "conclusion": "fMRI BOLD signals require electrophysiological, laminar, or interventional corroboration before inferring local neural output spiking.",
      "steelmanVersion": "Logothetis never claims fMRI is useless—on the contrary, his paper validated that BOLD genuinely couples to neural synaptic activity while precisely bounding *which* component of neural processing it reports.",
      "classicObjection": "Under many standard sensory tasks, input LFPs and local pyramidal firing co-vary strongly, making BOLD a reliable practical proxy in practice.",
      "counterReply": "Whenever feedback modulation, adaptation, or net local inhibition dissociates input from output (precisely the subtle cognitive cases neuroscientists care most about!), the LFP–spike gap becomes decisive.",
      "seminarDebateMove": "Ask: \"If massive inhibitory GABAergic input shuts down an area’s outgoing spikes, does the BOLD blob turn dark blue or light up bright orange?\" (It can light up bright orange!)",
      "teachingAnalogy": "Measuring electric power draw at a courthouse meter tells you heated debate is happening inside—not whether the jury voted guilty or acquitted."
    }
  ],
  "operationalAnalysis": {
    "id": "protocol-neurophilosophy-triage-base",
    "title": "Master Neurophilosophy Claim Triage (3-Subfield Diagnostic)",
    "purpose": "Rapidly classify any claim about brain and mind across Reductionism (Subfield 1), Mechanistic/Network Explanation (Subfield 2), and Conceptual/Measurement Validity (Subfield 3).",
    "steps": [
      {
        "phase": "Stage 1 — Check Conceptual & Mereological Hygiene",
        "operation": "Verify whether psychological verbs (\"decides,\" \"believes,\" \"remembers\") are assigned to whole persons/agents vs. brain regions, and separate Searlean biological locus from Dennettian heuristic.",
        "edgeCaseFailure": "Rejecting valid subpersonal computational models (\"V1 filters edges\") as mereological errors—or letting literal brain-agency pass unchecked."
      },
      {
        "phase": "Stage 2 — Audit Measurement & Inference Validity",
        "operation": "Check imaging modality limits (BOLD LFP lag, pure insertion in subtractions), Bayesian selectivity P(A | C) / P(A | ¬C), and whether causal perturbation backs decoding.",
        "edgeCaseFailure": "Accepting MVPA/RSA classifier accuracy or p < 0.001 ROI peaks as proof of mental state identity or causal necessity."
      },
      {
        "phase": "Stage 3 — Classify Explanatory Architecture",
        "operation": "Determine whether the claim offers a phenomenal curve, mechanism sketch, verified constitutive mechanism (MM), dynamic ODE recomposition (DME), or substrate-invariant topological constraint.",
        "edgeCaseFailure": "Mistaking filler labels (\"cognitive binding\") for verified schemas, or forcing cyclic/topological systems into linear box-diagrams."
      },
      {
        "phase": "Stage 4 — Locate on the Reduction–Autonomy Continuum",
        "operation": "Assess whether the finding yields smooth retention, co-evolutionary splitting, molecular intervene-and-track, local species reduction, or bumpy elimination.",
        "edgeCaseFailure": "Conflating a single molecular switch (CREB) with complete explanation of circuit content and behavior."
      }
    ],
    "workedCase": {
      "scenario": "A team knocks out Gene K in mice, impairs maze reversal learning, scans human dACC during reversal tasks (Task − Fixation), and announces: \"The human dACC decides to abandon stale beliefs via Gene K, eliminating folk psychology.\"",
      "diagnosis": "Stage 1: Mereological fallacy (\"dACC decides\"). Stage 2: Human dACC Task − Fixation fails pure insertion and promiscuous dACC reverse inference. Stage 3: Jumping across mouse molecular knockout to human macro-task leaves intermediate circuit mechanisms unbridged. Stage 4: Gene K is a necessary molecular component, not an eliminative replacement of human deliberation."
    },
    "applyInDebateOrTeaching": "Run every interdisciplinary neuroscience paper through Stages 1 → 4 in sequence: grammar, measurement, mechanism, then ontology."
  },
  "wisdomOutline": [
    "Classical Nagel reduction requires Connectability (bridge laws) and Derivability—idealized for physics, brittle for messy cognitive biology.",
    "New-Wave Reductionism spans a continuum from smooth retention (optics → electromagnetism) to bumpy elimination (phlogiston → oxygen).",
    "Paul Churchland’s Eliminative Materialism targets folk theoretical ontology (sentential beliefs), not the reality of conscious experience or cognition.",
    "MDC mechanisms pair physical *entities* with causal *activities* organized from setup to termination—replacing universal Hempelian covering laws.",
    "Craver’s levels of mechanisms are local, non-transitive across disjoint mechanisms, and built on simultaneous part–whole constitution rather than Oppenheim–Putnam size tiers.",
    "Bennett & Hacker’s Mereological Fallacy polices part–whole conceptual grammar: persons perceive and decide; brains enable persons to do so.",
    "Poldrack’s Reverse Inference rule: P(Cognitive | Brain) ≠ P(Brain | Cognitive)—high sensitivity with promiscuous false alarms ruins selectivity."
  ],
  "connectionsAndPatterns": {
    "recurringPatterns": [
      {
        "name": "Vocabulary Mismatch vs. Ontological Replacement",
        "subfield": "intertheoretic-reduction-eliminativism",
        "mechanics": "When higher-level terms fail clean bridge-law alignment with neurobiology, theorists split between Fodorian autonomy, Kim’s local reduction, Patricia Churchland’s co-evolution, and Paul Churchland’s elimination.",
        "canonicalExamples": [
          "Multiple realizability vs. Kim’s jade split",
          "Memory splitting (H.M.) vs. phlogiston elimination"
        ],
        "recognitionCue": "Any dispute over whether psychological predicates survive neuroscientific maturity.",
        "teachingHook": "Keep, split, localize, or bury—the four fates of a folk concept.",
        "linkedConceptIds": [
          "nagel-intertheoretic-reduction",
          "eliminative-materialism",
          "coevolution-of-levels"
        ]
      },
      {
        "name": "Constitutive Composition vs. Antecedent Trigger",
        "subfield": "mechanistic-explanation-levels",
        "mechanics": "Separating simultaneous working components inside a system (tested via bidirectional Mutual Manipulability) from prior external causes and sterile epiphenomenal correlates.",
        "canonicalExamples": [
          "Heart valve snap vs. lub-dub sound",
          "Maze shock trigger vs. spinal/amygdala execution"
        ],
        "recognitionCue": "Look for part–whole containment and temporal overlap.",
        "teachingHook": "Inside & simultaneous = constitutive; outside & prior = etiological.",
        "linkedConceptIds": [
          "mdc-mechanism-dualism",
          "mutual-manipulability",
          "constitutive-relevance"
        ]
      },
      {
        "name": "Person vs. Organ Category Sliding",
        "subfield": "mereological-fallacy-measurement",
        "mechanics": "Sliding seamlessly from legitimate subpersonal signaling (\"amygdala modulates arousal\") into personified brain-agency (\"my brain decided against my will\").",
        "canonicalExamples": [
          "Libet pop headlines",
          "Neurolaw \"brain made me do it\" defenses"
        ],
        "recognitionCue": "Agentive verbs (\"decides,\" \"believes,\" \"wants,\" \"interprets\") attached to lobes or neurotransmitters.",
        "teachingHook": "Swap the lobe name for \"the human person using their lobe\" to test grammatical sense.",
        "linkedConceptIds": [
          "mereological-fallacy",
          "personal-vs-subpersonal-levels",
          "homuncular-functionalism-dennett"
        ]
      },
      {
        "name": "Observational Readability vs. Causal Efficacy",
        "subfield": "mereological-fallacy-measurement",
        "mechanics": "Equating statistical correlation or linear classifier decoding accuracy directly with biological causal necessity or functional readout.",
        "canonicalExamples": [
          "Reverse inference in insula/amygdala",
          "MVPA Decoder’s Dictum vs. TMS disruption"
        ],
        "recognitionCue": "Claims jumping from \"MRI predicts X\" to \"Region R causes or exclusively encodes X.\"",
        "teachingHook": "Exhaust smoke predicts engine speed; plugging the tailpipe isn’t the throttle.",
        "linkedConceptIds": [
          "reverse-inference-fallacy",
          "causal-perturbation-vs-decoding",
          "mvpa-rsa-representational-geometry"
        ]
      }
    ],
    "crossConnections": [
      {
        "targetSuiteId": "cogsci-4e-predictive",
        "targetSuiteTitle": "4E Cognition & Predictive Processing",
        "bridgeConcept": "Mutual Manipulability Demarcating Extended Mind Loops",
        "structuralParallel": "David Kaplan (2012) uses Craver’s Mutual Manipulability criterion to separate genuine Extended Mind constitution from mere Embedded causal coupling.",
        "keyContrast": "4E focuses on organism–environment loops crossing skin/skull; Suite 07 focuses on internal part–whole brain mechanisms.",
        "teachingBridge": "Test Otto’s notebook with Craver’s bottom-up and top-down Mutual Manipulability!"
      },
      {
        "targetSuiteId": "neuro-consciousness-agency",
        "targetSuiteTitle": "NCC, Split-Brain, Memory & Neural Agency",
        "bridgeConcept": "Evaluating Libet, Split-Brain & NCC via Mereology and Perturbation",
        "structuralParallel": "Suite 08’s empirical debates (Libet readiness potentials, split-brain interpreter, engram reactivation) depend directly on Suite 07’s methodological rules.",
        "keyContrast": "Suite 08 examines concrete consciousness/agency phenomena; Suite 07 provides the formal mechanistic, mereological, and neuroimaging audit tools.",
        "teachingBridge": "Never interpret Libet or NCC fMRI scans without first passing Poldrack and Bennett–Hacker checks."
      },
      {
        "targetSuiteId": "ai-foundations-semantics",
        "targetSuiteTitle": "Turing Test, Chinese Room & Symbol Grounding",
        "bridgeConcept": "Searle’s Biological Locus vs. Dennett’s Intentional Stance",
        "structuralParallel": "The exact divide between Dennett and Searle in Suite 07 (over thermostats/cortex \"believing\") mirrors their clash over the Chinese Room in Suite 10.",
        "keyContrast": "Suite 10 asks whether syntax yields semantics; Suite 07 asks whether subpersonal brain parts or biological organs can bear intentional/conscious predicates.",
        "teachingBridge": "Connect Searle’s \"stomach digests / brain causes consciousness\" directly to his Biological Naturalism in Suite 10."
      }
    ]
  },
  "keyDistractors": [
    {
      "id": "dist-nagel-equals-em-base",
      "trapName": "Conflating Intertheoretic Reduction with Eliminative Materialism",
      "subfield": "intertheoretic-reduction-eliminativism",
      "severity": "Classic",
      "confusedPair": "Retentive Bridge-Law Reduction vs. Ontological Elimination",
      "whySmartLearnersFallForIt": "Both are materialist programs hostile to dualism and autonomous mystery-mongering.",
      "exactDistinction": "Nagelian reduction *preserves* the reduced theory’s entities by identifying them with lower structures (temperature = mean KE); eliminativism *discards* them completely as false posits (phlogiston).",
      "primarySourceDisproof": "Nagel (1961), Ch. 11 vs. Paul Churchland (1981).",
      "quickDiagnosticTest": "Ask: Does the target concept survive inside the new science? Yes = Reduction; No = Elimination.",
      "argueToExposeIt": "Contrast Water = H2O (retentive reduction) with Witches = Nonexistent (elimination)."
    },
    {
      "id": "dist-baker-contradiction-base",
      "trapName": "Confusing Pragmatic Self-Refutation with Logical Contradiction",
      "subfield": "intertheoretic-reduction-eliminativism",
      "severity": "Subtle",
      "confusedPair": "Performative/Pragmatic Self-Refutation vs. Formal P ∧ ¬P Contradiction",
      "whySmartLearnersFallForIt": "Baker’s \"Cognitive Suicide\" sounds like proving eliminativism logically impossible.",
      "exactDistinction": "The proposition \"Nobody holds beliefs\" is not formally self-contradictory like \"married bachelor\"; Baker argues *asserting/defending* it pragmatically presupposes holding truth-evaluable beliefs.",
      "primarySourceDisproof": "Lynne Rudder Baker, Saving Belief (1987), Ch. 7.",
      "quickDiagnosticTest": "A silent universe with rocks has no beliefs without contradiction—only *arguing* for EM creates pragmatic tension.",
      "argueToExposeIt": "Distinguish \"I am not speaking\" (false when spoken, logically consistent) from \"2+2=5.\""
    },
    {
      "id": "dist-mdc-cartesian-dualism-base",
      "trapName": "Misreading MDC \"Dualism\" as Mind–Body Substance Dualism",
      "subfield": "mechanistic-explanation-levels",
      "severity": "Classic",
      "confusedPair": "Ontic Dualism of Entities & Activities vs. Cartesian Substance Dualism",
      "whySmartLearnersFallForIt": "MDC explicitly use the phrase \"dualism\" in their 2000 paper.",
      "exactDistinction": "MDC advocate an *ontic dualism of physical categories*—material *entities* (channels, enzymes) plus physical *activities* (binding, cleaving)—firmly rejecting immaterial Cartesian substances.",
      "primarySourceDisproof": "Machamer, Darden & Craver (2000), Philosophy of Science 67: 1–25.",
      "quickDiagnosticTest": "Check the paired nouns: Entities + Activities = MDC; Res Cogitans + Res Extensa = Descartes.",
      "argueToExposeIt": "Point out that MDC’s entire paper critiques covering-law physics, never defending immaterial souls."
    },
    {
      "id": "dist-dme-no-parts-base",
      "trapName": "Equating Dynamic Mechanistic Explanation with Part-Free Dynamicism",
      "subfield": "mechanistic-explanation-levels",
      "severity": "Subtle",
      "confusedPair": "Bechtel–Huang Dynamic Mechanistic Explanation vs. Van Gelder Pure Dynamicism",
      "whySmartLearnersFallForIt": "Both deploy coupled differential equations and feedback attractors.",
      "exactDistinction": "Bechtel & Huang *combine* decomposed physical parts/operations with differential-equation *recomposition*, whereas pure dynamicism rejects mechanistic decomposition altogether.",
      "primarySourceDisproof": "William Bechtel & Linnea Huang (2022), Philosophy of Neuroscience.",
      "quickDiagnosticTest": "Do the differential-equation variables correspond to identified genes, channels, or brain areas? Yes = DME.",
      "argueToExposeIt": "Cite the *Per/Tim* circadian model—parts and equations work hand in hand."
    },
    {
      "id": "dist-searle-equals-bh-base",
      "trapName": "Conflating Searle’s Biological Naturalism with Bennett & Hacker’s Grammar",
      "subfield": "mereological-fallacy-measurement",
      "severity": "Lethal",
      "confusedPair": "Searle’s Brain-as-Biological-Locus vs. Bennett & Hacker’s Grammatical Ban",
      "whySmartLearnersFallForIt": "In *Neuroscience and Philosophy* (2007), Searle opens by praising Bennett & Hacker’s rejection of homunculi.",
      "exactDistinction": "Searle swiftly pivots to attack B&H fiercely: persons are the subjects, yet conscious pains and perceptions physically occur *inside the brain* (\"stomach digests\"), accusing B&H of lingering Wittgensteinian behaviorism.",
      "primarySourceDisproof": "John Searle, \"Putting Consciousness Back in the Brain\" (2007).",
      "quickDiagnosticTest": "Ask: \"Are conscious experiences physically located inside the brain?\" Searle: Yes; B&H: Nonsense!",
      "argueToExposeIt": "Quote Searle’s essay title literally: *\"Putting Consciousness Back in the Brain.\"*"
    },
    {
      "id": "dist-reverse-vs-forward-base",
      "trapName": "Equating Sensitivity P(A | C) with Posterior Probability P(C | A)",
      "subfield": "mereological-fallacy-measurement",
      "severity": "Lethal",
      "confusedPair": "Forward Sensitivity P(Activation | Process) vs. Reverse Posterior P(Process | Activation)",
      "whySmartLearnersFallForIt": "Intuitive base-rate neglect makes \"90% of fear tasks light up amygdala\" sound like \"amygdala lighting up means 90% fear.\"",
      "exactDistinction": "By Bayes’ theorem, P(C | A) collapses whenever non-target tasks also light up area A [high P(A | ¬C)].",
      "primarySourceDisproof": "Russell A. Poldrack (2006), Trends in Cognitive Sciences 10: 59–63.",
      "quickDiagnosticTest": "Compute P(A | ¬C): if huge across Neurosynth tasks, forward sensitivity proves almost nothing backwards.",
      "argueToExposeIt": "Run the siren/robbery or wet-street/rain analogy immediately."
    }
  ],
  "questions": [
    {
      "id": "nrm-q1",
      "number": 1,
      "tier": "Basic",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Classical Nagel Reduction",
      "sourceAnchor": "Ernest Nagel (1961), Ch. 11",
      "stem": "What are the two formal conditions required by Ernest Nagel’s classical model of intertheoretic reduction?",
      "options": [
        "Eliminability (discarding folk concepts) and Mutual Manipulability (two-way interventions)",
        "Connectability (bridge laws linking vocabularies) and Derivability (logical deduction of target laws from base theory)",
        "Multiple Realizability and Mereological Containment",
        "Dynamic Recomposition and Topological Screening-Off"
      ],
      "correctIndex": 1,
      "correctExplanation": "Nagel (1961) defines heterogeneous reduction via Connectability (bridge principles linking T2 and T1 terms) and Derivability (T2 laws deduced logically from T1 + bridge laws).",
      "teachingTakeaway": "Nagel = Connectability + Derivability.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Thinker Mashup",
          "whyTempting": "Uses major concepts from Suite 07.",
          "refutation": "Eliminability belongs to Churchland and Mutual Manipulability to Craver."
        },
        "2": {
          "trapName": "Anti-Reduction Mashup",
          "whyTempting": "Both involve cross-level structure.",
          "refutation": "Multiple realizability *opposes* Nagelian bridge laws."
        },
        "3": {
          "trapName": "Subfield 2 Import",
          "whyTempting": "Uses Bechtel and Ross.",
          "refutation": "Dynamic recomposition and topology belong to Subfield 2."
        }
      }
    },
    {
      "id": "nrm-q2",
      "number": 2,
      "tier": "Basic",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Eliminative Materialism Core Thesis",
      "sourceAnchor": "Paul M. Churchland (1981)",
      "stem": "Which historical transition best illustrates Paul Churchland’s prediction for the future of folk-psychological \"beliefs\" and \"desires\"?",
      "options": [
        "Phlogiston completely eliminated and replaced by Lavoisier’s oxygen chemistry",
        "Temperature smoothly identified with mean molecular kinetic energy",
        "Water smoothly identified with H2O molecules",
        "Mendelian genes refined into chromosomal DNA sequences"
      ],
      "correctIndex": 0,
      "correctExplanation": "Eliminative materialism predicts ontological replacement—like phlogiston or caloric—rather than retentive identification like temperature or H2O.",
      "teachingTakeaway": "Retentive reduction = temperature/H2O; Eliminative replacement = phlogiston/caloric.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Smooth Reduction Trap",
          "whyTempting": "Classic reduction example.",
          "refutation": "Temperature was *retained*, not eliminated."
        },
        "2": {
          "trapName": "Identity Trap",
          "whyTempting": "Famous physicalism example.",
          "refutation": "Water = H2O preserves water smoothly."
        },
        "3": {
          "trapName": "Refinement Trap",
          "whyTempting": "DNA updated genetics.",
          "refutation": "Genes were refined and retained, not discarded as myth."
        }
      }
    },
    {
      "id": "nrm-q3",
      "number": 3,
      "tier": "Intermediate",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "New-Wave Continuum Reduction",
      "sourceAnchor": "C. A. Hooker (1981); Patricia Churchland (1986)",
      "stem": "How does Hooker and Churchland’s *New-Wave Reductionism* modify Nagel’s classical framework?",
      "options": [
        "It forbids all empirical neuroscience from revising psychology",
        "It treats folk psychology as analytically true by definition",
        "It requires single-molecule CREB interventions for every psychological theorem",
        "It constructs an isomorphic \"image\" T_I within the reducing theory approximating a corrected T_O′, placing retention and elimination along one continuum"
      ],
      "correctIndex": 3,
      "correctExplanation": "New-Wave Reduction replaces strict derivation of raw T_O with constructing an equipotent image T_I inside T_B, spanning smooth retention to bumpy elimination.",
      "teachingTakeaway": "New-Wave continuum: T_B builds image T_I ≈ corrected T_O′.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Autonomy Inversion",
          "whyTempting": "Matches Fodor.",
          "refutation": "New-Wave Reduction actively encourages cross-level revision."
        },
        "1": {
          "trapName": "Analytic Functionalism Trap",
          "whyTempting": "Matches Lewis.",
          "refutation": "Churchlands reject analytic shielding of folk psychology."
        },
        "2": {
          "trapName": "Bickle Swap",
          "whyTempting": "Uses Bickle.",
          "refutation": "Molecular intervene-and-track came later in Bickle (2003)."
        }
      }
    },
    {
      "id": "nrm-q4",
      "number": 4,
      "tier": "Intermediate",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Patricia Churchland’s Co-Evolution",
      "sourceAnchor": "Patricia S. Churchland, Neurophilosophy (1986)",
      "stem": "What does Patricia Churchland mean by the *\"co-evolution of levels\"* in *Neurophilosophy* (1986)?",
      "options": [
        "Psychology alone dictates neural experiments while remaining immune to biological findings",
        "Molecular neurobiology eliminates behavioral psychology before studying circuits",
        "Higher-level cognitive psychology and lower-level neuroscience reciprocally guide, constrain, and revise each other’s categories",
        "Dualist minds evolve separately from biological nervous systems"
      ],
      "correctIndex": 2,
      "correctExplanation": "Co-evolution rejects both top-down Fodorian isolation and blind bottom-up imperialism: behavioral dissociations guide neural discovery while circuit facts reshape psychological taxonomies.",
      "teachingTakeaway": "Co-evolution = two climbers roped together, revising each other’s maps.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Top-Down Isolation",
          "whyTempting": "Sounds protective of psychology.",
          "refutation": "She rejects one-way cognitive immunity."
        },
        "1": {
          "trapName": "Ruthless Reduction",
          "whyTempting": "Describes Bickle.",
          "refutation": "Patricia Churchland insists behavioral/cognitive frameworks remain indispensable guides."
        },
        "3": {
          "trapName": "Dualist Distortion",
          "whyTempting": "Plays on \"levels.\"",
          "refutation": "She is an uncompromising monist physicalist."
        }
      }
    },
    {
      "id": "nrm-q5",
      "number": 5,
      "tier": "Intermediate",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Putnam & Fodor Multiple Realizability",
      "sourceAnchor": "Putnam (1967); Fodor (1974)",
      "stem": "Why did Jerry Fodor argue in \"Special Sciences\" (1974) that multiple realizability blocks strict bridge-law reduction of psychology?",
      "options": [
        "Because bridge laws only apply to inorganic rocks",
        "Because physical neurons violate thermodynamics during psychological tasks",
        "Because heterogeneous physical realizers form a wild disjunction (P1 ∨ P2 ∨ ... ∨ Pn) that lacks nomological unity as a physical natural kind",
        "Because multiple realizability proves eliminative materialism true"
      ],
      "correctIndex": 2,
      "correctExplanation": "Fodor argues that if one mental/economic kind is realized across vastly disparate physical structures, the corresponding physical disjunction is not a projectible natural kind in physics.",
      "teachingTakeaway": "Wild physical disjunction ≠ unified explanatory law.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Arbitrary Restriction",
          "whyTempting": "None.",
          "refutation": "Bridge laws were built for thermodynamics and chemistry."
        },
        "1": {
          "trapName": "Dualist Error",
          "whyTempting": "None.",
          "refutation": "Fodor endorses token physicalism respecting physical laws."
        },
        "3": {
          "trapName": "Eliminativist Flip",
          "whyTempting": "Both oppose classical Nagel.",
          "refutation": "Fodor uses MR to *protect* special-science realism, opposite to elimination."
        }
      }
    },
    {
      "id": "nrm-q6",
      "number": 6,
      "tier": "Advanced",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Baker’s Cognitive Suicide",
      "sourceAnchor": "Lynne Rudder Baker, Saving Belief (1987)",
      "stem": "What is the core thrust of Lynne Rudder Baker’s \"Cognitive Suicide\" objection to Eliminative Materialism?",
      "options": [
        "Eliminativism leads neuroscientists to abandon animal behavior experiments",
        "Asserting and arguing rationally for eliminativism presupposes holding truth-evaluable beliefs and intentions—the very propositional attitudes eliminativism claims do not exist",
        "Eliminativism proves CREB knockouts destroy human rationality",
        "Eliminativism logically entails Cartesian substance dualism"
      ],
      "correctIndex": 1,
      "correctExplanation": "Baker contends that rejecting beliefs dissolves rational assertion, evidence evaluation, and truth-claiming—making eliminativism pragmatically self-refuting.",
      "teachingTakeaway": "Baker: denying beliefs destroys the conditions needed to assert or argue for any theory.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Sociological Misread",
          "whyTempting": "None.",
          "refutation": "It is a pragmatic/epistemic self-refutation argument."
        },
        "2": {
          "trapName": "Bickle Mashup",
          "whyTempting": "Uses CREB.",
          "refutation": "CREB experiments came decades after Baker (1987)."
        },
        "3": {
          "trapName": "Dualist Leap",
          "whyTempting": "Anti-eliminativism.",
          "refutation": "Baker attacks eliminativism without endorsing Cartesian substance dualism."
        }
      }
    },
    {
      "id": "nrm-q7",
      "number": 7,
      "tier": "Advanced",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Churchland’s Reply to Cognitive Suicide",
      "sourceAnchor": "Paul M. Churchland (1988, 1989)",
      "stem": "How does Paul Churchland answer Baker’s charge of pragmatic self-refutation?",
      "options": [
        "He argues Baker begs the question by assuming rational competence must use sentential beliefs rather than neurocomputational state-space vectors",
        "He admits eliminativism is false whenever spoken aloud",
        "He retreats to Fodorian Language of Thought realism",
        "He appeals to Bennett & Hacker’s Mereological Fallacy"
      ],
      "correctIndex": 0,
      "correctExplanation": "Churchland replies that demanding \"beliefs\" to evaluate theories begs the question—analogous to a vitalist claiming anti-vitalism requires vital spirit to speak—and points to state-space vector accuracy.",
      "teachingTakeaway": "Vitalist parody: don’t beg the question by assuming epistemic success needs sentential beliefs.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Caricature",
          "whyTempting": "None.",
          "refutation": "He defends eliminativism vigorously."
        },
        "2": {
          "trapName": "Surrender Error",
          "whyTempting": "None.",
          "refutation": "Churchland rejects Fodorian LOT steadfastly."
        },
        "3": {
          "trapName": "Subfield 3 Mashup",
          "whyTempting": "Uses B&H.",
          "refutation": "B&H oppose Churchland’s neuro-reductionist semantics."
        }
      }
    },
    {
      "id": "nrm-q8",
      "number": 8,
      "tier": "Advanced",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "John Bickle’s Ruthless Reductionism",
      "sourceAnchor": "John Bickle, Philosophy and Neuroscience (2003)",
      "stem": "What experimental method defines John Bickle’s \"Ruthless Reductionism\"?",
      "options": [
        "Directly intervening on subcellular molecular pathways (like CREB/PKA) and tracking whole-animal behavioral outcomes, bypassing intermediate cognitive psychology",
        "Constructing whole-brain connectome graph topologies ignoring molecules",
        "Relying exclusively on non-invasive human 3T fMRI subtraction contrasts",
        "Translating folk-psychological novels into predicate calculus"
      ],
      "correctIndex": 0,
      "correctExplanation": "Bickle’s \"intervene cellularly/molecularly and track behaviorally\" bypasses mid-level cognitive theories to link molecules directly to behavioral assays.",
      "teachingTakeaway": "Bickle = intervene molecularly, track behaviorally, skip the cognitive middleman.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Topological Inversion",
          "whyTempting": "Uses Subfield 2.",
          "refutation": "Bickle focuses ruthlessly on *molecular* cascades."
        },
        "2": {
          "trapName": "Human fMRI Error",
          "whyTempting": "Uses Subfield 3.",
          "refutation": "Bickle critiques cognitive fMRI as non-reductive heuristics compared to rodent molecular knockouts."
        },
        "3": {
          "trapName": "Literary Absurdity",
          "whyTempting": "None.",
          "refutation": "Bickle rejects linguistic/philosophical reconstructions."
        }
      }
    },
    {
      "id": "nrm-q9",
      "number": 9,
      "tier": "Intermediate",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Kim’s Species-Specific Local Reduction",
      "sourceAnchor": "Jaegwon Kim (1992, 1998)",
      "stem": "When multiple realizability blocks a single global bridge law across humans and octopuses, what alternative does Jaegwon Kim propose?",
      "options": [
        "Species-specific local reductions (human-pain = N_h; octopus-pain = N_o) replacing one global mental kind",
        "Eliminating physical matter in favor of Berkeleyan idealism",
        "Adopting Lynne Rudder Baker’s Cognitive Suicide as a bridge law",
        "Banning cross-species neuroscience altogether"
      ],
      "correctIndex": 0,
      "correctExplanation": "Kim argues heterogeneous realizers split the macro-kind (like jade → nephrite and jadeite) into locally reduced structure-specific kinds.",
      "teachingTakeaway": "No universal pain = N? Fine: split into human-pain = N_h and octopus-pain = N_o.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Idealist Absurdity",
          "whyTempting": "None.",
          "refutation": "Kim is a physicalist metaphysician."
        },
        "2": {
          "trapName": "Thinker Mashup",
          "whyTempting": "Uses Baker.",
          "refutation": "Cognitive suicide is an anti-eliminativist argument, not a bridge law."
        },
        "3": {
          "trapName": "Methodological Absurdity",
          "whyTempting": "None.",
          "refutation": "Local reduction explicitly accommodates cross-species differences."
        }
      }
    },
    {
      "id": "nrm-q10",
      "number": 10,
      "tier": "Intermediate",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Folk Psychology Explanatory Gaps",
      "sourceAnchor": "Paul M. Churchland (1981)",
      "stem": "Which phenomenon does Paul Churchland highlight to argue that folk psychology is an empirically impoverished theory?",
      "options": [
        "Checking a timetable to catch a 3:15 PM train",
        "Sleep, clinical psychosis, infant pre-linguistic learning, and fine motor coordination",
        "Asking a friend to pass the salt at dinner",
        "Explaining why a shopper brought an umbrella on a cloudy morning"
      ],
      "correctIndex": 1,
      "correctExplanation": "Folk psychology works casually for waking rational coordination (trains, umbrellas, salt) while remaining deeply impoverished on sleep, mental illness, and sub-linguistic cognition.",
      "teachingTakeaway": "Umbrellas and trains = FP’s comfort zone; sleep, psychosis, and learning = FP’s blind spots.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Fodor’s Success Case",
          "whyTempting": "Famous example from *Psychosemantics*!",
          "refutation": "Fodor uses catching a train/flight to *defend* FP, not indict it."
        },
        "2": {
          "trapName": "Everyday Rationality",
          "whyTempting": "Simple request.",
          "refutation": "Everyday cooperation is where FP works best."
        },
        "3": {
          "trapName": "Standard Belief-Desire Toy Case",
          "whyTempting": "Canonical FP example.",
          "refutation": "Churchland targets domains *outside* waking belief–desire rationality."
        }
      }
    },
    {
      "id": "nrm-q11",
      "number": 11,
      "tier": "Expert",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Polger & Shapiro on Matched Functional Grain",
      "sourceAnchor": "Polger & Shapiro, The Multiple Realization Book (2016)",
      "stem": "Why do Thomas Polger and Lawrence Shapiro conclude genuine Multiple Realizability is far rarer than functionalists claim?",
      "options": [
        "Because Polger & Shapiro reject functionalism in favor of Cartesian dualism",
        "Because all mammals and insects share identical neocortical layers",
        "Because once you match functional grain carefully, putative MR cases often turn out either to perform slightly different functions or to use conserved homologous mechanisms with superficial variation",
        "Because no biological organisms ever vary genetically"
      ],
      "correctIndex": 2,
      "correctExplanation": "Polger & Shapiro show many textbook MR claims commit a \"grain mismatch\" (comparing coarse function across finely different mechanisms, or ignoring conserved neural micro-architecture).",
      "teachingTakeaway": "Match functional grain strictly, and alleged MR frequently dissolves into variation or distinct tasks.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Dualist Leap",
          "whyTempting": "None.",
          "refutation": "They defend physicalist identity/reduction."
        },
        "1": {
          "trapName": "Anatomical Falsehood",
          "whyTempting": "None.",
          "refutation": "Insects lack mammalian neocortex."
        },
        "3": {
          "trapName": "Biological Absurdity",
          "whyTempting": "None.",
          "refutation": "Genetic variation is ubiquitous; trivial variation ≠ MR."
        }
      }
    },
    {
      "id": "nrm-q12",
      "number": 12,
      "tier": "Advanced",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Evaluating Bickle’s Molecular Reduction",
      "sourceAnchor": "Carl Craver (2007); John Bickle (2003)",
      "stem": "Why do critics charge John Bickle’s CREB-based Ruthless Reductionism with mistaking a *necessary permissive switch* for a *complete cognitive explanation*?",
      "options": [
        "Because behavioral memory assays cannot be run on knockout mice",
        "Because CREB molecules exist only in the human liver",
        "Because CREB phosphorylation is required for late-phase synaptic consolidation regardless of *what* specific spatial or semantic content the hippocampal circuit encodes",
        "Because CREB violates Nagel’s Derivability condition logically"
      ],
      "correctIndex": 2,
      "correctExplanation": "CREB is a ubiquitous transcriptional consolidation switch; explaining *which* maze arm or tone the animal remembers requires circuit connectivity and behavioral task constraints.",
      "teachingTakeaway": "CREB enables consolidation persistence—circuit wiring specifies *what* is consolidated.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Methodological Falsehood",
          "whyTempting": "None.",
          "refutation": "Bickle relies heavily on mouse maze/fear assays."
        },
        "1": {
          "trapName": "Anatomical Falsehood",
          "whyTempting": "None.",
          "refutation": "CREB acts inside neuronal nuclei."
        },
        "3": {
          "trapName": "Nagelian Misfit",
          "whyTempting": "Uses Nagel.",
          "refutation": "The critique is mechanistic explanatory incompleteness, not deductive logic."
        }
      }
    },
    {
      "id": "nrm-q13",
      "number": 13,
      "tier": "Basic",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Bridge Laws in Thermodynamics",
      "sourceAnchor": "Ernest Nagel (1961)",
      "stem": "In Nagel’s favorite physics showcase—reducing classical thermodynamics to statistical mechanics—what serves as the canonical bridge principle?",
      "options": [
        "Applying Poldrack’s Bayesian reverse inference to pistons",
        "Eliminating the word \"temperature\" as nonexistent superstition",
        "Treating entropy as a non-physical Cartesian property",
        "Equating absolute temperature of an ideal gas with mean translational molecular kinetic energy"
      ],
      "correctIndex": 3,
      "correctExplanation": "Connecting macroscopic temperature directly to mean molecular kinetic energy enables statistical mechanics to derive thermodynamic gas laws smoothly.",
      "teachingTakeaway": "Temperature ↔ Mean KE is Nagel’s textbook smooth bridge law.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Subfield 3 Mashup",
          "whyTempting": "Uses Poldrack.",
          "refutation": "Unrelated to thermodynamics."
        },
        "1": {
          "trapName": "Eliminativist Misread",
          "whyTempting": "Confuses with caloric.",
          "refutation": "*Caloric* was eliminated; *temperature* was smoothly reduced."
        },
        "2": {
          "trapName": "Dualist Distortion",
          "whyTempting": "None.",
          "refutation": "Entropy is a standard statistical-mechanical quantity."
        }
      }
    },
    {
      "id": "nrm-q14",
      "number": 14,
      "tier": "Intermediate",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Connectionist State-Space Kinematics",
      "sourceAnchor": "Paul M. Churchland (1989, 2012)",
      "stem": "What geometric entities replace folk-psychological \"sentences in the head\" in Paul Churchland’s *A Neurocomputational Perspective*?",
      "options": [
        "Cartesian clear and distinct innate axioms",
        "High-dimensional activation vectors, prototype basins, and state-space trajectories sculpted by synaptic weights",
        "Unchanging single-neuron grandmother cells",
        "Wittgensteinian ordinary-language truth tables"
      ],
      "correctIndex": 1,
      "correctExplanation": "Churchland replaces propositional-attitude syntax with distributed neural activation vectors moving across learned weight-space prototype manifolds.",
      "teachingTakeaway": "Vectors + weight manifolds + trajectories = Churchland’s positive replacement for folk sentences.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Rationalist Error",
          "whyTempting": "None.",
          "refutation": "Churchland is an empiricist connectionist."
        },
        "2": {
          "trapName": "Localist Trap",
          "whyTempting": "Mentions neurons.",
          "refutation": "Vector coding is fundamentally *distributed*, opposing lone grandmother cells."
        },
        "3": {
          "trapName": "Wittgenstein Mashup",
          "whyTempting": "Uses Wittgenstein.",
          "refutation": "Churchland opposes ordinary-language linguistic philosophy."
        }
      }
    },
    {
      "id": "nrm-q15",
      "number": 15,
      "tier": "Advanced",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Quine & Early Eliminativism Roots",
      "sourceAnchor": "W. V. O. Quine (1960); Richard Rorty (1965)",
      "stem": "How did W. V. O. Quine and Richard Rorty anticipate Paul Churchland’s 1981 eliminative materialism?",
      "options": [
        "By discovering voltage-gated sodium channels in squid giant axons",
        "By suggesting mental idioms like \"sensation\" or \"belief\" could be abandoned directly for physiological talk—just as \"demons\" were dropped rather than identified with viruses",
        "By defending Fodor’s Language of Thought hypothesis",
        "By formulating Craver’s Mutual Manipulability criterion"
      ],
      "correctIndex": 1,
      "correctExplanation": "Rorty (1965 \"Mind-Body Identity, Privacy, and Categories\") and Feyerabend (1963) pioneered \"disappearance\" eliminativism using the demon/disease analogy before Churchland targeted propositional attitudes systematically.",
      "teachingTakeaway": "Feyerabend (1963) & Rorty (1965) planted disappearance eliminativism before Churchland (1981).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Scientists Swap",
          "whyTempting": "Real neurobiology.",
          "refutation": "Hodgkin & Huxley discovered Na+/K+ ionic currents."
        },
        "2": {
          "trapName": "Exact Opponent",
          "whyTempting": "None.",
          "refutation": "Fodor’s LOT defends propositional attitudes against eliminativism."
        },
        "3": {
          "trapName": "Subfield 2 Swap",
          "whyTempting": "Uses Craver.",
          "refutation": "Craver (2007) came four decades later."
        }
      }
    },
    {
      "id": "nrm-q16",
      "number": 16,
      "tier": "Intermediate",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Why Co-Evolution Rejects Pure Top-Down Autonomy",
      "sourceAnchor": "Patricia Churchland (1986) vs. Jerry Fodor (1974)",
      "stem": "Why does Patricia Churchland criticize Fodor’s strict autonomy of cognitive psychology from neuroscience?",
      "options": [
        "Because Fodor denied that human beings use languages",
        "Because treating computational psychology as sealed off from brain anatomy deprives psychology of powerful empirical constraints and preserves faulty folk divisions (like monolithic memory)",
        "Because Patricia Churchland endorses Cartesian dualism",
        "Because psychology already derived itself from quantum physics"
      ],
      "correctIndex": 1,
      "correctExplanation": "Churchland argues that ignoring neural architecture leaves psychology stuck with underdetermined black-box models and folk categories that neuropsychology cleanly exposes as fractured.",
      "teachingTakeaway": "Ignoring neural constraints traps psychology inside underdetermined black boxes.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Absurdity",
          "whyTempting": "None.",
          "refutation": "Fodor championed the Language of Thought."
        },
        "2": {
          "trapName": "Dualist Inversion",
          "whyTempting": "None.",
          "refutation": "Patricia Churchland is thoroughly physicalist."
        },
        "3": {
          "trapName": "Nagelian Fantasy",
          "whyTempting": "None.",
          "refutation": "No such derivation exists."
        }
      }
    },
    {
      "id": "nrm-q17",
      "number": 17,
      "tier": "Expert",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Engram Research vs. Eliminativism",
      "sourceAnchor": "Tonegawa Lab (2012–2020); Bickle (2016); Craver (2007)",
      "stem": "In optogenetic fear-engram reactivation, tagging active dentate-gyrus neurons during shock conditioning lets blue light later trigger freezing in a safe box. Why does this discovery complicate simple binary claims about \"reducing vs. eliminating\" memory?",
      "options": [
        "It proves memories are immaterial photons stored outside neurons",
        "It gives physical reality to localized neural memory *traces* (against radical nihilism), yet operates via dynamic distributed circuit ensembles rather than one-gene/one-sentence folk boxes",
        "It validates Nagel’s 1961 bridge law equating English sentences with single amino acids",
        "It disproves Baker’s Cognitive Suicide by showing mice speak English"
      ],
      "correctIndex": 1,
      "correctExplanation": "Optogenetic engrams confirm physical memory traces inside neuronal ensembles—fitting co-evolution and multi-level mechanism far better than either naive single-molecule collapse or folk-sentence localism.",
      "teachingTakeaway": "Engram ensembles confirm physical memory traces while refining folk concepts toward circuit plasticity.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Photon Literalism",
          "whyTempting": "Blue light activates channelrhodopsin.",
          "refutation": "Light triggers opsin ion channels; memories aren’t made of photons."
        },
        "2": {
          "trapName": "Nagelian Absurdity",
          "whyTempting": "Uses Nagel.",
          "refutation": "Ensembles are circuits, not single amino acids."
        },
        "3": {
          "trapName": "Absurd Joke",
          "whyTempting": "None.",
          "refutation": "Obviously false."
        }
      }
    },
    {
      "id": "nrm-q18",
      "number": 18,
      "tier": "Basic",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Propositional Attitudes Defined",
      "sourceAnchor": "Paul Churchland (1981); Jerry Fodor (1987)",
      "stem": "What are *\"propositional attitudes\"* in the debate between Fodor and Churchland?",
      "options": [
        "Molecular conformational shifts in voltage-gated sodium channels",
        "Physiological blood-oxygen curves measured in 3T MRI scanners",
        "Graph-theoretic clustering coefficients in structural connectomes",
        "Psychological states relating an agent to a truth-evaluable proposition—such as \"believing that it rains,\" \"desiring that coffee be hot,\" or \"fearing that the bridge collapsed\""
      ],
      "correctIndex": 3,
      "correctExplanation": "Propositional attitudes pair a mental attitude (belief, desire, hope, fear) with a propositional content (\"that p\")—forming the core ontology folk psychology posits and eliminativism targets.",
      "teachingTakeaway": "Propositional attitude = [Mental stance: believes/desires] + [\"that p\"].",
      "distractorAnalysis": {
        "0": {
          "trapName": "Biophysics Swap",
          "whyTempting": "Uses ion channels.",
          "refutation": "Channel gating is cellular biophysics."
        },
        "1": {
          "trapName": "Subfield 3 Swap",
          "whyTempting": "Uses MRI.",
          "refutation": "BOLD curves are hemodynamic signals."
        },
        "2": {
          "trapName": "Subfield 2 Swap",
          "whyTempting": "Uses connectomes.",
          "refutation": "Graph topology is network math."
        }
      }
    },
    {
      "id": "nrm-q19",
      "number": 19,
      "tier": "Intermediate",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Why Reductionism Is Not Ontological Elimination of Mind",
      "sourceAnchor": "Jaegwon Kim (1998); Patricia Churchland (1986)",
      "stem": "Why is the statement *\"Saying pain reduces to C-fiber/nociceptive-neuromatrix activity means pain doesn’t exist\"* a classic conceptual error?",
      "options": [
        "Because H2O does not exist physically",
        "Because reductionism actually agrees with Descartes that pain is immaterial",
        "Because *reduction is conservative*: identifying water with H2O or lightning with electrical discharge affirms that water and lightning are *real* physical things—whereas *elimination* denies they exist",
        "Because C-fibers are located in the prefrontal cortex"
      ],
      "correctIndex": 2,
      "correctExplanation": "To reduce X to Y is to identify X *as* Y (preserving X’s reality!). Only *eliminativism* denies X exists—a crucial line separating Identity/Reduction from Elimination.",
      "teachingTakeaway": "Reduction = \"X is really Y\" (keeps X). Elimination = \"X was a myth; only Y exists\" (buries X).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Physics Nonsense",
          "whyTempting": "None.",
          "refutation": "Obviously false."
        },
        "1": {
          "trapName": "Dualist Confusion",
          "whyTempting": "None.",
          "refutation": "Reductionism is materialist."
        },
        "3": {
          "trapName": "Anatomical Error",
          "whyTempting": "None.",
          "refutation": "C-fibers are peripheral unmyelinated sensory afferents."
        }
      }
    },
    {
      "id": "nrm-q20",
      "number": 20,
      "tier": "Advanced",
      "subfield": "intertheoretic-reduction-eliminativism",
      "topic": "Why Folk Psychology Need Not Be \"Exact\" to Survive (Dennett / Horgan–Woodward)",
      "sourceAnchor": "Dennett (1987); Horgan & Woodward (1985)",
      "stem": "What common defense unites Daniel Dennett’s Intentional Stance and Horgan–Woodward’s causal realism against Churchland’s eliminativism?",
      "options": [
        "Macro-patterns (like intentional rationality or weather fronts) can remain real, predictive, and causally genuine even if they are coarse-grained, ceteris paribus generalizations lacking crisp Nagelian bridge laws",
        "Both endorse Bickle’s molecular CREB bypass over behavioral psychology",
        "Both claim folk psychology was derived mathematically from Euclidean axioms",
        "Both accept that beliefs are immaterial substances outside brain evolution"
      ],
      "correctIndex": 0,
      "correctExplanation": "Both show Churchland sets an unfairly physics-rigid standard: coarse macro-regularities remain genuine and indispensable without single-molecule type-identities.",
      "teachingTakeaway": "Coarse-grained macro patterns can be real and predictive without exact Nagelian micro-identities.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Bickle Swap",
          "whyTempting": "Uses Bickle.",
          "refutation": "Both defend higher-level psychological reality against downward elimination."
        },
        "2": {
          "trapName": "Math Fabrication",
          "whyTempting": "None.",
          "refutation": "Folk psychology is empirical commonsense, not Euclid."
        },
        "3": {
          "trapName": "Dualist Distortion",
          "whyTempting": "None.",
          "refutation": "Both are thoroughgoing physicalists."
        }
      }
    },
    {
      "id": "nrm-q21",
      "number": 21,
      "tier": "Basic",
      "subfield": "mechanistic-explanation-levels",
      "topic": "MDC Mechanism Structure",
      "sourceAnchor": "Machamer, Darden & Craver (2000)",
      "stem": "In Machamer, Darden, and Craver’s (2000) \"Thinking about Mechanisms,\" what replaces universal covering laws as the basic unit of neurobiological explanation?",
      "options": [
        "Uninterpreted BOLD statistical parametric blobs",
        "Bridge laws connecting physics to folk desires",
        "Organized physical *entities* and causal *activities* producing regular changes from setup to termination conditions",
        "Wittgensteinian ordinary-language dictionary definitions"
      ],
      "correctIndex": 2,
      "correctExplanation": "MDC ground biological explanation in dual components—entities (parts) and activities (causal producers)—arranged from setup to termination.",
      "teachingTakeaway": "MDC = Entities + Activities + Organization from Setup to Termination.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Subfield 3 Import",
          "whyTempting": "Uses BOLD.",
          "refutation": "Statistical blobs are data maps, not mechanism ontologies."
        },
        "1": {
          "trapName": "Subfield 1 Import",
          "whyTempting": "Uses Nagel.",
          "refutation": "Bridge laws belong to classical reduction."
        },
        "3": {
          "trapName": "Grammar Mashup",
          "whyTempting": "Uses Wittgenstein.",
          "refutation": "Dictionary rules are linguistic, not biophysical mechanisms."
        }
      }
    },
    {
      "id": "nrm-q22",
      "number": 22,
      "tier": "Intermediate",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Constitutive Relevance vs. Mere Correlate",
      "sourceAnchor": "Carl F. Craver (2007), Ch. 4",
      "stem": "How does Carl Craver’s *Mutual Manipulability* criterion separate a heart’s *pumping valve action* from its *audible \"lub-dub\" sound*?",
      "options": [
        "Both respond to top-down exercise, yet only altering the valve alters circulation bottom-up—muffling the sound leaves blood flow untouched",
        "Only the \"lub-dub\" sound is spatially inside the chest",
        "Valve action precedes blood circulation by three hours",
        "Mutual Manipulability declares both equally non-constitutive"
      ],
      "correctIndex": 0,
      "correctExplanation": "The \"lub-dub\" sound is a sterile correlate: speeding up the heart changes the sound (top-down), yet damping the acoustic wave fails bottom-up manipulation—only the valve passes both directions.",
      "teachingTakeaway": "Sterile byproducts fail bottom-up manipulation even when they co-vary top-down.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Spatial Inversion",
          "whyTempting": "None.",
          "refutation": "Both valve and sound originate inside the heart."
        },
        "2": {
          "trapName": "Timing Nonsense",
          "whyTempting": "None.",
          "refutation": "Heart contraction and pumping occur concurrently."
        },
        "3": {
          "trapName": "Failure Misread",
          "whyTempting": "None.",
          "refutation": "MM exists specifically to *validate* the valve as constitutive."
        }
      }
    },
    {
      "id": "nrm-q23",
      "number": 23,
      "tier": "Intermediate",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Craver’s Local Mechanistic Levels",
      "sourceAnchor": "Carl F. Craver (2007), Ch. 5",
      "stem": "How do *Craver’s levels of mechanisms* differ fundamentally from Oppenheim–Putnam / Nagel’s traditional levels of nature?",
      "options": [
        "Craver places sociology below subatomic quarks in spatial size",
        "Craver’s levels are strictly *local, activity-dependent, part–whole* hierarchies inside a given mechanism—whereas Oppenheim–Putnam stack universal monolithic size-layers across all science",
        "Craver requires Nagelian deductive laws between every adjacent mechanistic level",
        "Craver denies parts are ever smaller than wholes"
      ],
      "correctIndex": 1,
      "correctExplanation": "In Craver (2007), levels apply locally relative to a specific mechanism’s working parts—dissolving pointless global questions like whether a liver enzyme sits below a cortical visual rule.",
      "teachingTakeaway": "Mechanistic levels = local working part-whole nests, NOT universal layer-cakes.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Absurd Inversion",
          "whyTempting": "None.",
          "refutation": "Obviously false."
        },
        "2": {
          "trapName": "Nagelian Import",
          "whyTempting": "Uses Nagel.",
          "refutation": "Craver replaces deductive laws with constitutive mechanisms."
        },
        "3": {
          "trapName": "Size Denial",
          "whyTempting": "None.",
          "refutation": "Parts are typically smaller, yet *size* isn’t what defines mechanistic level."
        }
      }
    },
    {
      "id": "nrm-q24",
      "number": 24,
      "tier": "Advanced",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Baumgartner–Gebharter Fat-Handedness",
      "sourceAnchor": "Michael Baumgartner & Alexander Gebharter (2016)",
      "stem": "What formal difficulty does the *Fat-Handedness Problem* expose in Craver’s original 2007 formulation of Mutual Manipulability?",
      "options": [
        "Because mechanisms contain no physical parts inside systems",
        "Because neurosurgeons lack steady hands during stereotactic rat surgery",
        "Because bottom-up molecular knockouts never change animal behavior",
        "Because macro-phenomenon ψ supervenes on micro-parts {X1...Xn}, any top-down intervention changing ψ necessarily tweaks subvening micro-parts directly, violating Woodward’s ideal-intervention non-bypass rule"
      ],
      "correctIndex": 3,
      "correctExplanation": "Mereological supervenience couples whole and parts tightly: there is no \"surgical\" way to wiggle ψ without simultaneously poking micro-realizers (\"fat-handedly\"), prompting Craver–Glennan–Povich’s MM′ reformulation.",
      "teachingTakeaway": "Supervenience breaks strict Woodwardian top-down surgical independence (\"fat-handedness\").",
      "distractorAnalysis": {
        "0": {
          "trapName": "Contradiction",
          "whyTempting": "None.",
          "refutation": "Containment is literally why supervenience bites."
        },
        "1": {
          "trapName": "Literal Hands Pun",
          "whyTempting": "Takes \"fat-handed\" literally.",
          "refutation": "It is a formal causal-graph intervention theorem, not surgical dexterity!"
        },
        "2": {
          "trapName": "Direction Error",
          "whyTempting": "Flips legs.",
          "refutation": "Bottom-up interventions are fine; the top-down leg hits the fat-handed constraint."
        }
      }
    },
    {
      "id": "nrm-q25",
      "number": 25,
      "tier": "Advanced",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Dynamic Mechanistic Explanation & Recomposition",
      "sourceAnchor": "William Bechtel & Linnea Huang (2022)",
      "stem": "What crucial step does Bechtel and Huang’s *Dynamic Mechanistic Explanation* add beyond static structural decomposition?",
      "options": [
        "Eliminating physical brain parts in favor of Cartesian dualism",
        "Mathematical *recomposition* via coupled differential equations showing how non-linear feedback loops among identified parts generate cyclic rhythms and attractors",
        "Applying Bennett & Hacker’s Mereological Fallacy to ion channels",
        "Using Poldrack’s Neurosynth priors to replace electrophysiology"
      ],
      "correctIndex": 1,
      "correctExplanation": "Once parts and operations are decomposed, non-linear feedback loops (like circadian clocks or E-I oscillations) require differential-equation recomposition to explain temporal dynamics.",
      "teachingTakeaway": "Decomposition + ODE Recomposition = Dynamic Mechanistic Explanation.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Dualist Nonsense",
          "whyTempting": "None.",
          "refutation": "DME is strictly physicalist."
        },
        "2": {
          "trapName": "Subfield 3 Mashup",
          "whyTempting": "Uses B&H.",
          "refutation": "Unrelated to mereological grammar."
        },
        "3": {
          "trapName": "Subfield 3 Swap",
          "whyTempting": "Uses Poldrack.",
          "refutation": "Unrelated to fMRI reverse inference."
        }
      }
    },
    {
      "id": "nrm-q26",
      "number": 26,
      "tier": "Advanced",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Topological Explanations (Huneman & Ross)",
      "sourceAnchor": "Philippe Huneman (2010); Lauren N. Ross (2021)",
      "stem": "How do *topological/network explanations* challenge the sufficiency of strict mechanistic explanation in systems neuroscience?",
      "options": [
        "They demonstrate that Hempel’s Deductive-Nomological model solved all biology",
        "They prove neural networks contain zero physical neurons or synapses",
        "They replace graph theory with Nagel’s 1961 thermodynamic bridge laws",
        "They show global graph invariants (small-worldness, hub degree, path length) explain robustness or spread directly by *screening off* concrete biochemical details across diverse physical substrates"
      ],
      "correctIndex": 3,
      "correctExplanation": "Huneman and Ross argue abstract graph structure carries genuine counterfactual explanatory power that improves when local micro-mechanistic noise is omitted.",
      "teachingTakeaway": "Topological constraints screen off local substrate details to explain network resilience/spread.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Hempelian Regression",
          "whyTempting": "Uses Hempel.",
          "refutation": "Topological graph proofs aren’t universal empirical covering laws."
        },
        "1": {
          "trapName": "Ontological Erasure",
          "whyTempting": "None.",
          "refutation": "Nodes still denote real physical brain areas or cells."
        },
        "2": {
          "trapName": "Subfield 1 Mix-up",
          "whyTempting": "Uses Nagel.",
          "refutation": "Graph constraints are non-Nagelian."
        }
      }
    },
    {
      "id": "nrm-q27",
      "number": 27,
      "tier": "Basic",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Setup vs. Termination vs. Productive Continuity",
      "sourceAnchor": "MDC (2000)",
      "stem": "What does it mean if a proposed neural model jumps from \"visual stimulus hits retina\" straight to \"subject presses button\" with no intermediate cellular handoffs?",
      "options": [
        "It proves Craver’s mosaic unity is false",
        "It satisfies MDC completeness maximally",
        "It lacks *productive continuity*, making it an incomplete phenomenal summary or sketch rather than a full mechanism schema",
        "It resolves Baumgartner–Gebharter fat-handedness"
      ],
      "correctIndex": 2,
      "correctExplanation": "MDC require unbroken causal handoffs from setup through intermediate stages to termination; skipping the middle leaves a black-box phenomenal curve or sketch.",
      "teachingTakeaway": "Missing middle steps = broken productive continuity (sketch, not schema).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Non-Sequitur",
          "whyTempting": "Uses Craver.",
          "refutation": "Incomplete models simply invite multi-field mosaic filling."
        },
        "1": {
          "trapName": "Exact Inversion",
          "whyTempting": "None.",
          "refutation": "Skipping all internal mechanics is the *opposite* of MDC completeness."
        },
        "3": {
          "trapName": "Mashup",
          "whyTempting": "Uses fat-handedness.",
          "refutation": "Unrelated to supervenience interference."
        }
      }
    },
    {
      "id": "nrm-q28",
      "number": 28,
      "tier": "Intermediate",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Craver’s Mosaic Unity",
      "sourceAnchor": "Carl F. Craver (2007), Ch. 7",
      "stem": "Why does Craver reject *both* Jerry Fodor’s isolated special-science disunity AND John Bickle’s ruthless molecular collapse?",
      "options": [
        "Because Craver forbids any collaboration between geneticists and psychologists",
        "Because Craver believes only sociology studies the brain",
        "Because Craver endorses Cartesian substance dualism",
        "Because mosaic unity unites molecular, cellular, circuit, and behavioral subfields through *reciprocal mutual constraints* on shared mechanisms without collapsing upper sciences"
      ],
      "correctIndex": 3,
      "correctExplanation": "Mosaic unity sits squarely between isolation (Fodor) and collapse (Bickle): distinct fields preserve their tools while interlocking to constrain multi-level mechanisms.",
      "teachingTakeaway": "Neither siloed disunity nor ruthless collapse—mutual constraints across mosaic tiles.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Exact Inversion",
          "whyTempting": "None.",
          "refutation": "Interdisciplinary constraint is Craver’s core message!"
        },
        "1": {
          "trapName": "Discipline Error",
          "whyTempting": "None.",
          "refutation": "Craver spans neurobiology and cognitive science."
        },
        "2": {
          "trapName": "Dualist Nonsense",
          "whyTempting": "None.",
          "refutation": "Craver is strictly physicalist."
        }
      }
    },
    {
      "id": "nrm-q29",
      "number": 29,
      "tier": "Intermediate",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Phenomenal Model vs. Sketch vs. Schema",
      "sourceAnchor": "Carl F. Craver (2007), Ch. 3",
      "stem": "Order Craver’s three explanatory stages from LEAST mechanistically detailed to MOST mechanistically complete:",
      "options": [
        "Phenomenal model (describes input–output pattern) → Mechanism sketch (contains black-box filler terms) → Mechanism schema (verified entities, activities, organization)",
        "Mechanism schema → Phenomenal model → Mechanism sketch",
        "Mechanism sketch → Mechanism schema → Phenomenal model",
        "Topological proof → Hempelian law → Phenomenal model"
      ],
      "correctIndex": 0,
      "correctExplanation": "Science progresses from characterizing *what* happens (phenomenal model), to proposing partial sketches with placeholder terms, to empirically verified mechanism schemas.",
      "teachingTakeaway": "Phenomenal (what) → Sketch (gaps/fillers) → Schema (verified how).",
      "distractorAnalysis": {
        "1": {
          "trapName": "Reversal",
          "whyTempting": "Starts with schema.",
          "refutation": "Schema is the *most* complete stage."
        },
        "2": {
          "trapName": "Shuffled Order",
          "whyTempting": "Puts phenomenal last.",
          "refutation": "Phenomenal models have *zero* internal parts specified."
        },
        "3": {
          "trapName": "Unrelated Sequence",
          "whyTempting": "Uses suite terms.",
          "refutation": "Mixing Hempel and topology leaves Craver’s taxonomy."
        }
      }
    },
    {
      "id": "nrm-q30",
      "number": 30,
      "tier": "Expert",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Craver & Bechtel on \"Top-Down Causation\"",
      "sourceAnchor": "Craver & Bechtel (2007, Biology & Philosophy)",
      "stem": "How do Craver and Bechtel dissolve the apparent paradox of \"top-down causation\" (e.g., cognitive anxiety triggering peripheral adrenaline release)?",
      "options": [
        "By invoking an immaterial Cartesian soul pushing the adrenal gland downward",
        "By analyzing it as *mechanistically mediated effects*: all causal transmission occurs horizontally between physical parts, paired with non-causal vertical part–whole constitution",
        "By denying that anxiety ever alters heart rate or adrenaline",
        "By proving wholes temporally precede their own parts"
      ],
      "correctIndex": 1,
      "correctExplanation": "Craver & Bechtel show inter-level \"top-down\" influence needs no spooky vertical causation—an input hits the whole organism and propagates horizontally through neural-endocrine circuits down to component organs.",
      "teachingTakeaway": "\"Top-down causation without top-down causes\" = horizontal physical signals + vertical constitution.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Dualist Regression",
          "whyTempting": "None.",
          "refutation": "Their paper expressly removes dualist/emergentist mystery."
        },
        "2": {
          "trapName": "Empirical Denial",
          "whyTempting": "None.",
          "refutation": "Stress-adrenaline coupling is textbook physiology."
        },
        "3": {
          "trapName": "Temporal Absurdity",
          "whyTempting": "None.",
          "refutation": "Constitution is simultaneous."
        }
      }
    },
    {
      "id": "nrm-q31",
      "number": 31,
      "tier": "Intermediate",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Woodwardian Invariance vs. Universal Laws",
      "sourceAnchor": "James Woodward (2003); Carl Craver (2007)",
      "stem": "Why are neurobiological generalizations (e.g., \"depolarizing presynaptic terminal opens CaV2.1 channels\") useful explanations even though injecting toxins or freezing tissue causes exceptions?",
      "options": [
        "Because Hempel required zero empirical testing for covering laws",
        "Because neurobiology allows logical contradictions inside labs",
        "Because toxins prove neurons are non-physical",
        "Because causal explanations require *invariance under interventions within a physiological domain*, not cosmic exceptionless universality across all conceivable temperatures"
      ],
      "correctIndex": 3,
      "correctExplanation": "Woodward showed causal generalizations gain explanatory force from remaining stable under surgical interventions within explicit setup bounds—unlike brittle universal cosmic-law criteria.",
      "teachingTakeaway": "Bounded invariance under intervention beats cosmic exceptionlessness.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Hempel Distortion",
          "whyTempting": "Uses Hempel.",
          "refutation": "Hempel required *true* empirical laws."
        },
        "1": {
          "trapName": "Absurdity",
          "whyTempting": "None.",
          "refutation": "Obviously false."
        },
        "2": {
          "trapName": "Dualist Leap",
          "whyTempting": "None.",
          "refutation": "Toxins bind physical ion-channel pores."
        }
      }
    },
    {
      "id": "nrm-q32",
      "number": 32,
      "tier": "Advanced",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Lauren Ross’s Constraint vs. Pathway Distinction",
      "sourceAnchor": "Lauren N. Ross (2021)",
      "stem": "What distinguishes a *causal pathway explanation* from a *topological constraint explanation* in Lauren Ross’s philosophy of neuroscience?",
      "options": [
        "Pathways exist only in blood vessels while topology exists only in computers",
        "Pathways track material/signal flow along ordered steps; topological constraints show how global graph connectivity bounds *possible* states independently of specific signal kinetics",
        "Topological constraints prohibit any physical wiring in the brain",
        "Pathways rely on Poldrack’s Bayes factors exclusively"
      ],
      "correctIndex": 1,
      "correctExplanation": "Ross distinguishes tracing *flow* down sequential biological conduits (pathways) from demonstrating *structural graph bounds* restricting system dynamics regardless of signal substrate (topology).",
      "teachingTakeaway": "Ross: Pathways = signal flow; Topology = structural bounds on possible network states.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Domain Restriction Error",
          "whyTempting": "Uses biological/CS cues.",
          "refutation": "Ross analyzes neural, metabolic, and vascular pathways *and* brain-network topology."
        },
        "2": {
          "trapName": "Contradiction",
          "whyTempting": "None.",
          "refutation": "Connectome topology literally maps physical wiring."
        },
        "3": {
          "trapName": "Subfield 3 Mashup",
          "whyTempting": "Uses Poldrack.",
          "refutation": "Unrelated to fMRI reverse inference."
        }
      }
    },
    {
      "id": "nrm-q33",
      "number": 33,
      "tier": "Expert",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Craver–Povich Rejoinder on Topological Sketches",
      "sourceAnchor": "Carl Craver & Mark Povich (2017, 2021)",
      "stem": "How do Craver and Povich defend the mechanistic tradition against claims that topological network explanations are wholly *non-causal / non-mechanistic*?",
      "options": [
        "They argue empirical network graphs explain real-world fragility only insofar as graph nodes and edges *stand for physical causal conduits*, making them high-level abstract mechanism schemas",
        "They reject graph theory completely as pseudoscience",
        "They agree topological theorems cause brain events via Platonic magic",
        "They adopt Bickle’s molecular CREB bypass to eliminate connectomes"
      ],
      "correctIndex": 0,
      "correctExplanation": "Craver & Povich insist real empirical applications of graph theory inherit ontic causal relevance from the physical wiring connections that edges represent.",
      "teachingTakeaway": "Craver–Povich: graph edges in brain science still denote physical causal conduits → abstract mechanism.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Anti-Math Caricature",
          "whyTempting": "None.",
          "refutation": "Craver values network neuroscience while debating its *philosophical classification*."
        },
        "2": {
          "trapName": "Platonist Nonsense",
          "whyTempting": "None.",
          "refutation": "Rejects non-physical causation."
        },
        "3": {
          "trapName": "Bickle Swap",
          "whyTempting": "Uses Bickle.",
          "refutation": "Craver opposes Bickle’s molecular imperialism."
        }
      }
    },
    {
      "id": "nrm-q34",
      "number": 34,
      "tier": "Intermediate",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Separating Background Conditions from Components",
      "sourceAnchor": "Carl Craver (2007), Ch. 4",
      "stem": "Arterial oxygen supply is essential for hippocampal LTP—deprive a slice of oxygen and LTP dies immediately. Why does Craver still treat ambient O2 supply as a *background condition* rather than a *specific instructive component* of LTP?",
      "options": [
        "Because O2 is an immaterial Cartesian gas",
        "Because oxygen molecules cannot cross cell membranes",
        "Because hippocampal neurons are anaerobic and never use oxygen",
        "Because O2 supports baseline cellular ATP uniformly without encoding synapse-specific potentiation differences or selectively responding in top-down spatial learning"
      ],
      "correctIndex": 3,
      "correctExplanation": "Ubiquitous metabolic necessities (oxygen, ATP, normal temperature) sustain all neural life indiscriminately rather than serving as selective, mutually manipulable difference-makers inside the LTP information mechanism.",
      "teachingTakeaway": "Uniform metabolic support (O2, ATP) = background precondition, not selective computational component.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Dualist Nonsense",
          "whyTempting": "None.",
          "refutation": "Obviously physical."
        },
        "1": {
          "trapName": "Chemistry Falsehood",
          "whyTempting": "None.",
          "refutation": "O2 diffuses freely across membranes."
        },
        "2": {
          "trapName": "Physiological Absurdity",
          "whyTempting": "None.",
          "refutation": "Brain tissue depends critically on aerobic metabolism."
        }
      }
    },
    {
      "id": "nrm-q35",
      "number": 35,
      "tier": "Basic",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Why Hodgkin–Huxley (1952) Needed Ion Channels",
      "sourceAnchor": "Carl Craver (2006, 2008)",
      "stem": "Why does Craver classify the original 1952 Hodgkin–Huxley mathematical model as a *phenomenal/sketch* model that only later became a full *mechanism*?",
      "options": [
        "Because in 1952 their equations fit macroscopic voltage–current curves empirically before physical voltage-gated Na+ and K+ channel proteins were discovered",
        "Because Hodgkin and Huxley’s equations gave totally wrong spike voltages",
        "Because squid giant axons have no action potentials",
        "Because mathematics is forbidden in Craver’s Explaining the Brain"
      ],
      "correctIndex": 0,
      "correctExplanation": "Hodgkin & Huxley themselves noted their gating variables *m, h, n* were mathematical curve-fits without known molecular mechanisms until patch-clamp and structural channel biology filled in physical protein entities.",
      "teachingTakeaway": "Predictive equations without physical parts = phenomenal curve-fit; identify the channels = full mechanism.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Empirical Falsehood",
          "whyTempting": "None.",
          "refutation": "Their equations won the Nobel Prize for extraordinary accuracy."
        },
        "2": {
          "trapName": "Biological Absurdity",
          "whyTempting": "None.",
          "refutation": "Squid giant axons are the classic AP specimen."
        },
        "3": {
          "trapName": "Anti-Math Myth",
          "whyTempting": "None.",
          "refutation": "Craver welcomes math anchored to real entities/activities."
        }
      }
    },
    {
      "id": "nrm-q36",
      "number": 36,
      "tier": "Intermediate",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Bechtel’s Circadian Recomposition",
      "sourceAnchor": "William Bechtel & Adele Abrahamsen (2010)",
      "stem": "What fails when biologists try to explain a 24-hour circadian clock *solely* by drawing a qualitative list of *Per, Tim, Clock,* and *Bmal1* genes without differential equations?",
      "options": [
        "A static gene list violates Bennett & Hacker’s Mereological Fallacy",
        "A static gene list proves genes are immaterial",
        "A static gene list cannot demonstrate *why* delayed negative feedback generates sustained, temperature-compensated 24-hour oscillations rather than decaying to a flat steady state",
        "Qualitative biology forbids negative feedback loops"
      ],
      "correctIndex": 2,
      "correctExplanation": "Whether a negative feedback loop damps flatly or oscillates stably depends on quantitative synthesis rates, degradation kinetics, and nuclear-import delays—accessible only via mathematical recomposition.",
      "teachingTakeaway": "Damped steady state vs. sustained 24h oscillation requires quantitative dynamical recomposition.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Subfield 3 Mashup",
          "whyTempting": "Uses B&H.",
          "refutation": "Unrelated to personal/brain grammar."
        },
        "1": {
          "trapName": "Dualist Absurdity",
          "whyTempting": "None.",
          "refutation": "Genes are physical DNA."
        },
        "3": {
          "trapName": "Method Falsehood",
          "whyTempting": "None.",
          "refutation": "Qualitative biology draws negative feedback arrows routinely—it just can’t predict quantitative oscillation regimes alone."
        }
      }
    },
    {
      "id": "nrm-q37",
      "number": 37,
      "tier": "Advanced",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Reconciling Connectomics With Neuromodulation",
      "sourceAnchor": "Eve Marder (2012); Cornelia Bargmann (2012)",
      "stem": "What lesson does Eve Marder’s crustacean stomatogastric ganglion (STG) teach philosophers of mechanism and connectomics?",
      "options": [
        "A single fixed structural wiring connectome can produce radically different rhythmic motor outputs depending on neuromodulators—and distinct ion-channel mixes can produce identical rhythms (degeneracy)",
        "Crustacean ganglia contain zero chemical synapses",
        "Structural connectomes determine 100% of behavior with no dynamic modulation",
        "Ion channels obey Nagel’s bridge laws only in mammals"
      ],
      "correctIndex": 0,
      "correctExplanation": "Marder’s STG work delivers a double revelation: *many-to-one degeneracy* (diverse channel conductances yield identical rhythm) and *one-to-many neuromodulation* (one connectome generates diverse states).",
      "teachingTakeaway": "STG lesson: one wiring diagram → many rhythms (modulation); many channel recipes → one rhythm (degeneracy).",
      "distractorAnalysis": {
        "1": {
          "trapName": "Biological Falsehood",
          "whyTempting": "None.",
          "refutation": "STG uses both chemical and electrical synapses."
        },
        "2": {
          "trapName": "Connectome Determinism",
          "whyTempting": "Common hype.",
          "refutation": "Marder specifically *refutes* naive static connectome determinism."
        },
        "3": {
          "trapName": "Species Fabrication",
          "whyTempting": "Uses Nagel.",
          "refutation": "Unrelated."
        }
      }
    },
    {
      "id": "nrm-q38",
      "number": 38,
      "tier": "Expert",
      "subfield": "mechanistic-explanation-levels",
      "topic": "MM′ Input-Condition Modification",
      "sourceAnchor": "Craver, Glennan & Povich (2021)",
      "stem": "How does Modified Mutual Manipulability (MM′) preserve Craver’s distinction between working parts and sterile byproducts despite Baumgartner’s fat-handedness proof?",
      "options": [
        "By testing top-down relevance through controlled *antecedent experimental inputs* driving ψ naturally (avoiding illegal direct surgery on ψ itself) alongside clean bottom-up perturbation of X",
        "By eliminating bottom-up interventions from neuroscience",
        "By asserting supervenience is false in living brains",
        "By replacing experiments with Poldrack’s Neurosynth text mining"
      ],
      "correctIndex": 0,
      "correctExplanation": "MM′ uses external input triggers (e.g., presenting a maze cue) to elicit phenomenon ψ without impossibly bypassing subvening parts, restoring formal coherence inside causal Bayes nets.",
      "teachingTakeaway": "MM′ replaces impossible direct macro-surgery on ψ with legitimate input-triggered co-variation.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Method Inversion",
          "whyTempting": "None.",
          "refutation": "Bottom-up interventions remain the cleanest causal leg!"
        },
        "2": {
          "trapName": "Metaphysical Retreat",
          "whyTempting": "None.",
          "refutation": "Physical constitution/supervenience stays intact."
        },
        "3": {
          "trapName": "Subfield 3 Mashup",
          "whyTempting": "Uses Poldrack.",
          "refutation": "Unrelated to Neurosynth."
        }
      }
    },
    {
      "id": "nrm-q39",
      "number": 39,
      "tier": "Intermediate",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Why Craver’s Mechanism Account Rejects \"Hempel’s Flagpole\"",
      "sourceAnchor": "Carl Hempel (1965); Wesley Salmon (1984); Craver (2007)",
      "stem": "Why does the classic \"flagpole shadow\" objection defeat Hempel’s D-N covering-law model while leaving mechanistic explanation unscathed?",
      "options": [
        "Because solar geometry lets you deduce pole height from shadow length just as easily as shadow length from pole height—yet only causal/mechanistic direction (sunlight blocked by pole → shadow) genuinely *explains*",
        "Because shadows move faster than light in neuroscience",
        "Because D-N models cannot use trigonometric triangles",
        "Because mechanisms lack causal directionality"
      ],
      "correctIndex": 0,
      "correctExplanation": "D-N symmetry treats mathematical deduction as explanation in both directions; causal-mechanistic accounts capture asymmetric physical production (pole blocks light → casts shadow, never shadow stretches pole).",
      "teachingTakeaway": "Deduction is symmetric; causal mechanisms capture asymmetric physical production.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Physics Nonsense",
          "whyTempting": "None.",
          "refutation": "Unrelated."
        },
        "2": {
          "trapName": "Math Error",
          "whyTempting": "None.",
          "refutation": "Trigonometry works fine inside D-N deductions—that’s the problem!"
        },
        "3": {
          "trapName": "Exact Inversion",
          "whyTempting": "None.",
          "refutation": "Productive asymmetry is a defining feature of mechanisms."
        }
      }
    },
    {
      "id": "nrm-q40",
      "number": 40,
      "tier": "Advanced",
      "subfield": "mechanistic-explanation-levels",
      "topic": "Abstract Mechanisms vs. Maximum Detail",
      "sourceAnchor": "Arnon Levy & William Bechtel (2013); Carl Craver (2007)",
      "stem": "If neuroscientists already knew every quantum state of every atom in a synapse, why would omitting atomic quantum minutiae *improve* their mechanistic explanation of synaptic transmission?",
      "options": [
        "Because quantum mechanics does not apply to calcium atoms",
        "Because omitting irrelevant micro-noise highlights the invariant *causal difference-makers and circuit organization* shared across instances (explanatory abstraction)",
        "Because adding irrelevant details makes mechanisms logically self-contradictory",
        "Because Craver’s mechanisms forbid any physical units smaller than millimeters"
      ],
      "correctIndex": 1,
      "correctExplanation": "Following Putnam’s peg, Woodwardian proportionality, and Levy–Bechtel abstraction, good mechanistic schemas stay at the grain of *actual difference-makers* rather than drowning comprehension in irrelevant micro-detail.",
      "teachingTakeaway": "Explanatory depth tracks proportional difference-makers, not indiscriminate atomic trivia.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Physics Falsehood",
          "whyTempting": "None.",
          "refutation": "Atoms obviously obey quantum mechanics."
        },
        "2": {
          "trapName": "Logic Error",
          "whyTempting": "None.",
          "refutation": "Micro-details are true—just *irrelevant* and distracting."
        },
        "3": {
          "trapName": "Scale Fabrication",
          "whyTempting": "None.",
          "refutation": "Nanometer ion-channel gates are textbook Craverian mechanisms."
        }
      }
    },
    {
      "id": "nrm-q41",
      "number": 41,
      "tier": "Basic",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Mereological Fallacy Definition",
      "sourceAnchor": "Bennett & Hacker (2003), Ch. 3",
      "stem": "Who commits the *Mereological Fallacy* according to M. R. Bennett and P. M. S. Hacker?",
      "options": [
        "Anyone who computes Bayesian posterior odds using Neurosynth priors",
        "Anyone who attributes whole-organism psychological predicates (such as seeing, believing, or deciding) directly to a part like the brain or prefrontal cortex",
        "Anyone who distinguishes human persons from non-human animals",
        "Anyone who studies synaptic plasticity in hippocampal slices"
      ],
      "correctIndex": 1,
      "correctExplanation": "Ascribing whole-person psychological capacities to an anatomical sub-part (the brain) violates conceptual part–whole grammar.",
      "teachingTakeaway": "Whole organism = subject of mental verbs; Brain = physical enabling organ.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Poldrack Swap",
          "whyTempting": "Subfield 3 tool.",
          "refutation": "Bayesian priors prevent reverse-inference fallacies cleanly."
        },
        "2": {
          "trapName": "Non-Sequitur",
          "whyTempting": "None.",
          "refutation": "B&H themselves analyze human vs. animal criteria carefully."
        },
        "3": {
          "trapName": "Anti-Science Caricature",
          "whyTempting": "None.",
          "refutation": "Bennett is a practicing neurophysiologist studying synapses."
        }
      }
    },
    {
      "id": "nrm-q42",
      "number": 42,
      "tier": "Basic",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Reverse Inference Core Inequality",
      "sourceAnchor": "Russell A. Poldrack (2006)",
      "stem": "What probabilistic inequality lies at the heart of Russell Poldrack’s *Reverse Inference* warning in neuroimaging?",
      "options": [
        "BOLD hemodynamic latency = 0.001 seconds",
        "P(A ∧ B) = P(A) + P(B) for all voxels",
        "P(Cognitive Process C | Brain Activation A) ≠ P(Brain Activation A | Cognitive Process C)",
        "Sensitivity + Selectivity = 0"
      ],
      "correctIndex": 2,
      "correctExplanation": "Observing high P(Activation | Task C) does not imply high P(Task C | Activation) whenever area A activates across many unrelated tasks [high P(A | ¬C)].",
      "teachingTakeaway": "P(C | A) ≠ P(A | C)—never invert conditionals without checking base rates and P(A | ¬C)!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Physics Error",
          "whyTempting": "None.",
          "refutation": "BOLD lags by ~4–6 seconds."
        },
        "1": {
          "trapName": "Probability Error",
          "whyTempting": "None.",
          "refutation": "Joint probability isn’t the sum of marginals."
        },
        "3": {
          "trapName": "Formula Nonsense",
          "whyTempting": "None.",
          "refutation": "Both metrics range 0 to 1 independently."
        }
      }
    },
    {
      "id": "nrm-q43",
      "number": 43,
      "tier": "Intermediate",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Dennett’s Defense of Subpersonal Intentionality",
      "sourceAnchor": "Daniel C. Dennett (2007)",
      "stem": "How does Daniel Dennett defend subpersonal cognitive talk (\"the visual subsystem estimates depth\") against Bennett & Hacker?",
      "options": [
        "By banning all functional cognitive neuroscience",
        "By proving every brain region is a miniature conscious human being",
        "By abandoning physicalism for Cartesian interactionism",
        "Through *homuncular functionalism*: attenuated intentional roles are valid scientific shortcuts provided each homunculus is decomposed into stupider non-intelligent neural mechanisms"
      ],
      "correctIndex": 3,
      "correctExplanation": "Dennett argues subpersonal functional homunculi are indispensable explanatory loans that get discharged cleanly into dumb biochemical circuits.",
      "teachingTakeaway": "Benign subpersonal homunculi repay their intelligence loans downward into dumb neural switches.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Hacker Swap",
          "whyTempting": "None.",
          "refutation": "Dennett defends cognitive neuroscience vigorously."
        },
        "1": {
          "trapName": "Cartesian Theater Trap",
          "whyTempting": "What B&H accuse him of.",
          "refutation": "Dennett’s whole point is *progressively stupider* non-conscious parts."
        },
        "2": {
          "trapName": "Dualist Inversion",
          "whyTempting": "None.",
          "refutation": "Dennett is fiercely anti-Cartesian."
        }
      }
    },
    {
      "id": "nrm-q44",
      "number": 44,
      "tier": "Intermediate",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Searle’s Reply: Subject vs. Biological Locus",
      "sourceAnchor": "John R. Searle (2007)",
      "stem": "What mistake does John Searle accuse Bennett and Hacker of making when they forbid saying \"consciousness happens in the brain\"?",
      "options": [
        "Forgetting that fMRI uses deoxyhemoglobin contrast",
        "Conflating the *subject* who acts/feels (the whole person) with the *biological spatial locus* of conscious processes (the brain), driven by residual Wittgensteinian verificationist behaviorism",
        "Claiming the human stomach computes mathematical theorems",
        "Accepting Paul Churchland’s eliminative materialism"
      ],
      "correctIndex": 1,
      "correctExplanation": "Searle argues that just as digestion occurs *in the stomach* even though the *person* eats, consciousness physically occurs *inside the brain* even though the *person* experiences it.",
      "teachingTakeaway": "Searle separates agentive Subject (person) from biological Locus (brain).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Physics Mashup",
          "whyTempting": "None.",
          "refutation": "Debate is conceptual/metaphysical, not MRI physics."
        },
        "2": {
          "trapName": "Literalist Parody",
          "whyTempting": "Distorts stomach analogy.",
          "refutation": "Searle compares *locus* of biological digestion, not cognition in stomachs."
        },
        "3": {
          "trapName": "Thinker Inversion",
          "whyTempting": "None.",
          "refutation": "Searle strongly opposes eliminativism."
        }
      }
    },
    {
      "id": "nrm-q45",
      "number": 45,
      "tier": "Intermediate",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Logothetis BOLD/LFP Relationship",
      "sourceAnchor": "Nikos K. Logothetis et al. (2001)",
      "stem": "According to Logothetis et al. (2001), what neurophysiological activity drives the fMRI BOLD signal most directly?",
      "options": [
        "Cerebrospinal fluid waves emitted strictly during REM sleep",
        "Direct electromagnetic radiation from single action-potential spikes",
        "Perisynaptic local field potentials (LFPs—incoming synaptic currents and intracortical dendritic processing) coupled to metabolic blood flow rather than pyramidal spiking output",
        "Direct phosphorylation of nuclear CREB proteins"
      ],
      "correctIndex": 2,
      "correctExplanation": "Simultaneous V1 electrophysiology + fMRI proved BOLD tracks LFPs (synaptic/dendritic workload) much more closely than spiking output.",
      "teachingTakeaway": "BOLD tracks slow vascular oxygen delivery driven mainly by LFP synaptic input/processing.",
      "distractorAnalysis": {
        "0": {
          "trapName": "CSF Error",
          "whyTempting": "None.",
          "refutation": "BOLD reflects capillary/venous deoxyhemoglobin paramagnetic shifts."
        },
        "1": {
          "trapName": "Spike Readout Myth",
          "whyTempting": "Pop fMRI summary.",
          "refutation": "BOLD cannot track single fast spikes directly."
        },
        "3": {
          "trapName": "Molecular Error",
          "whyTempting": "Uses Bickle.",
          "refutation": "MRI does not image intracellular transcription factors."
        }
      }
    },
    {
      "id": "nrm-q46",
      "number": 46,
      "tier": "Advanced",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Pure Insertion in Subtraction fMRI",
      "sourceAnchor": "Karl J. Friston et al. (1996)",
      "stem": "When does subtracting [Task A+B] minus [Task A] fail to isolate the neural correlate of cognitive component B?",
      "options": [
        "Whenever Poldrack computes a Bayes factor",
        "Whenever both tasks are scanned on the exact same healthy human participant",
        "Whenever fMRI uses a 3-Tesla magnet",
        "Whenever inserting B interacts non-linearly with A (violating *Pure Insertion*), altering attention, baseline DMN suppression, or motor strategy during Task A+B"
      ],
      "correctIndex": 3,
      "correctExplanation": "Pure insertion assumes strict additivity; non-linear cognitive or attentional interactions invalidate naive subtraction differences.",
      "teachingTakeaway": "Adding B often changes A—breaking naive subtraction unless factorial/parametric designs test interactions.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Non-Sequitur",
          "whyTempting": "Uses Poldrack.",
          "refutation": "Bayesian priors don’t break subtraction designs."
        },
        "1": {
          "trapName": "Within-Subject Error",
          "whyTempting": "None.",
          "refutation": "Within-subject comparison is standard experimental control."
        },
        "2": {
          "trapName": "Hardware Error",
          "whyTempting": "None.",
          "refutation": "3T is standard clinical/research field strength."
        }
      }
    },
    {
      "id": "nrm-q47",
      "number": 47,
      "tier": "Intermediate",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Bayesian Selectivity Worked Check",
      "sourceAnchor": "Russell A. Poldrack (2006)",
      "stem": "Suppose P(Fear) = 0.50, P(Amygdala | Fear) = 0.80, and non-fear tasks activate amygdala at P(Amygdala | ¬Fear) = 0.80. Seeing amygdala activation yields what posterior probability P(Fear | Amygdala)?",
      "options": [
        "0.00 (proving Fear is absent)",
        "0.80 (high certainty of Fear)",
        "0.96 (near certainty)",
        "0.50 (zero Bayesian update—Bayes Factor = 1.0)"
      ],
      "correctIndex": 3,
      "correctExplanation": "Because P(A | C) = P(A | ¬C) = 0.80, Bayes Factor = 0.80/0.80 = 1.0, leaving posterior P(Fear | Amygdala) = prior 0.50 completely unchanged!",
      "teachingTakeaway": "Equal true-positive and false-alarm rates (BF = 1) give zero evidential update!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Zero Error",
          "whyTempting": "None.",
          "refutation": "Fear remains at 50% baseline."
        },
        "1": {
          "trapName": "Inverse Confusion",
          "whyTempting": "Copies 0.80.",
          "refutation": "0.80 is forward sensitivity, not posterior."
        },
        "2": {
          "trapName": "Hype Error",
          "whyTempting": "None.",
          "refutation": "No update occurred."
        }
      }
    },
    {
      "id": "nrm-q48",
      "number": 48,
      "tier": "Advanced",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Correlational Decoding vs. Causal Perturbation",
      "sourceAnchor": "Ritchie, Kaplan & Klein (2019); Adina Roskies (2008)",
      "stem": "Why does high MVPA classifier accuracy decoding orientation from Area X *fail* on its own to prove Area X causally drives orientation perception?",
      "options": [
        "Because cross-validation guarantees zero correlation with stimuli",
        "Because linear classifiers only work on EEG, never fMRI",
        "Because an external classifier can exploit epiphenomenal feedback echoes, vascular confounds, or information never biologically read out by downstream circuits—requiring TMS/optogenetic perturbation to test causal efficacy",
        "Because causal interventions are forbidden in human neuroscience"
      ],
      "correctIndex": 2,
      "correctExplanation": "Ritchie–Kaplan–Klein’s \"Decoder’s Dictum\" critique warns that statistical decodability by an external SVM doesn’t entail biological causal readout without interventional tests.",
      "teachingTakeaway": "Classifier readout ≠ brain readout ≠ causal necessity.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Stats Nonsense",
          "whyTempting": "None.",
          "refutation": "Cross-validation detects genuine statistical correlations."
        },
        "1": {
          "trapName": "Modality Error",
          "whyTempting": "None.",
          "refutation": "MVPA was pioneered in fMRI (Haxby, Kamitani & Tong)."
        },
        "3": {
          "trapName": "Ethics Fabrication",
          "whyTempting": "None.",
          "refutation": "TMS and tDCS are safe, widely used human perturbations."
        }
      }
    },
    {
      "id": "nrm-q49",
      "number": 49,
      "tier": "Intermediate",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Criteria vs. Symptoms",
      "sourceAnchor": "Bennett & Hacker (2003), Ch. 3",
      "stem": "In Bennett and Hacker’s Wittgensteinian analysis, why can a brain scan NEVER serve as a *criterion* replacing whole-person behavioral criteria for \"understanding a joke\"?",
      "options": [
        "Because criteria exist only in animal neurobiology",
        "Because brain scans never show neural changes when people laugh",
        "Because jokes cannot be studied psychologically",
        "Because \"understanding a joke\" gets its meaning from public behavioral capacities (laughing appropriately, explaining the punchline)—neural correlates are merely inductive *symptoms* dependent on those prior criteria"
      ],
      "correctIndex": 3,
      "correctExplanation": "Inductive neural correlates are discovered *against* behavioral criteria; replacing public mastery with a scanner trace confuses an empirical symptom with what the concept means.",
      "teachingTakeaway": "Symptoms presuppose criteria—a scanner correlate cannot overrule what \"understanding\" grammatically means.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Inversion",
          "whyTempting": "None.",
          "refutation": "Linguistic criteria apply quintessentially to human practices."
        },
        "1": {
          "trapName": "Empirical Falsehood",
          "whyTempting": "None.",
          "refutation": "Humor reliably modulates frontotemporal and reward BOLD activity."
        },
        "2": {
          "trapName": "Anti-Psychology Error",
          "whyTempting": "None.",
          "refutation": "Humor psychology is well established."
        }
      }
    },
    {
      "id": "nrm-q50",
      "number": 50,
      "tier": "Advanced",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Nonsense vs. Falsity in Mereology",
      "sourceAnchor": "Bennett & Hacker (2003)",
      "stem": "If someone says *\"The cerebellum knows French,\"* why do Bennett and Hacker classify this as *grammatically senseless* rather than *empirically false*?",
      "options": [
        "Because French words cannot be mapped with fMRI",
        "Because the cerebellum actually speaks fluent German instead",
        "Because empirical falsity requires Bayesian Neurosynth meta-analysis",
        "Because neither affirming nor denying linguistic fluency (\"actually the cerebellum forgot its French!\") makes literal sense of an anatomical organ lacking whole-person speech agency"
      ],
      "correctIndex": 3,
      "correctExplanation": "Empirical propositions admit coherent true/false negations; part–whole category violations fail sense on both affirmation and negation.",
      "teachingTakeaway": "Both \"the cerebellum speaks French\" and \"the cerebellum stays silent in French\" fail sense.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Technical Falsehood",
          "whyTempting": "None.",
          "refutation": "Bilingualism fMRI is common."
        },
        "1": {
          "trapName": "Humorous Literalism",
          "whyTempting": "None.",
          "refutation": "Obviously a parody."
        },
        "2": {
          "trapName": "Stats Mashup",
          "whyTempting": "Uses Neurosynth.",
          "refutation": "Sense/nonsense precedes empirical statistics."
        }
      }
    },
    {
      "id": "nrm-q51",
      "number": 51,
      "tier": "Basic",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Personal vs. Subpersonal Origin",
      "sourceAnchor": "Daniel C. Dennett (1969), Ch. 4",
      "stem": "Which philosopher originally coined the *personal vs. subpersonal* explanatory distinction in *Content and Consciousness* (1969)?",
      "options": [
        "Russell A. Poldrack",
        "Ernest Nagel",
        "Carl F. Craver",
        "Daniel C. Dennett"
      ],
      "correctIndex": 3,
      "correctExplanation": "Dennett introduced personal vs. subpersonal levels in 1969—making his later 2007 clash with Bennett & Hacker a dispute over *how* subpersonal functional idioms may be used, not whether the split exists.",
      "teachingTakeaway": "Dennett (1969) coined personal/subpersonal long before Bennett & Hacker (2003).",
      "distractorAnalysis": {
        "0": {
          "trapName": "Thinker Swap C",
          "whyTempting": "Subfield 3 author.",
          "refutation": "Poldrack formalized neuroimaging reverse inference (2006)."
        },
        "1": {
          "trapName": "Thinker Swap A",
          "whyTempting": "Nagel wrote on levels/reduction.",
          "refutation": "Nagel worked on intertheoretic reduction (1961)."
        },
        "2": {
          "trapName": "Thinker Swap B",
          "whyTempting": "Craver wrote on levels.",
          "refutation": "Craver formulated mechanistic levels (2007)."
        }
      }
    },
    {
      "id": "nrm-q52",
      "number": 52,
      "tier": "Intermediate",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Limits of Lesion Neuropsychology",
      "sourceAnchor": "Adina Roskies (2008); Carrera & Tononi (2014)",
      "stem": "Why can chronic stroke lesions mislead researchers about the normal function of damaged Area L?",
      "options": [
        "Because chronic patients never exhibit behavioral deficits",
        "Because stroke lesions eliminate all BOLD signals across the entire skull permanently",
        "Through acute *diaschisis* disrupting distant connected regions, severed *fibers of passage*, and chronic post-stroke *plastic compensation* masking or distorting normal roles",
        "Because lesions always obey Nagel’s bridge laws"
      ],
      "correctIndex": 2,
      "correctExplanation": "Chronic lesions mix local tissue loss, severed passing white-matter tracts, distant diaschisis, and weeks of plastic reorganization—prompting triangulation with acute TMS/optogenetics.",
      "teachingTakeaway": "Lesion traps = fibers of passage + distant diaschisis + plastic compensation.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Clinical Falsehood",
          "whyTempting": "None.",
          "refutation": "Strokes produce classic specific deficits."
        },
        "1": {
          "trapName": "Physiological Falsehood",
          "whyTempting": "None.",
          "refutation": "Intact tissue still generates BOLD."
        },
        "3": {
          "trapName": "Subfield 1 Mashup",
          "whyTempting": "Uses Nagel.",
          "refutation": "Unrelated."
        }
      }
    },
    {
      "id": "nrm-q53",
      "number": 53,
      "tier": "Expert",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Neurosynth Priors & Cognitive Ontologies",
      "sourceAnchor": "Poldrack & Yarkoni (2016)",
      "stem": "What systematic conceptual bottleneck limits automated meta-analytic reverse inference tools like Neurosynth?",
      "options": [
        "Meta-analyses violate Logothetis’s neurovascular coupling physically",
        "Neurosynth cannot compute conditional probabilities using Bayes’ rule",
        "Human cortical coordinates differ randomly every Tuesday",
        "Text-mining author keywords inherits messy overlapping folk terms (\"attention\" vs. \"working memory\") and positive-result publication bias—requiring curated formal cognitive ontologies"
      ],
      "correctIndex": 3,
      "correctExplanation": "Automated literature priors are only as sharp as the cognitive taxonomy authors used in abstracts and suffer file-drawer inflation of P(A | C).",
      "teachingTakeaway": "Better priors demand formal *cognitive ontologies* (Cognitive Atlas) + null-result sharing.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Non-Sequitur",
          "whyTempting": "Uses Logothetis.",
          "refutation": "Statistics don’t alter physiology."
        },
        "1": {
          "trapName": "Technical Falsehood",
          "whyTempting": "None.",
          "refutation": "Neurosynth explicitly computes posterior maps via Bayes."
        },
        "2": {
          "trapName": "Absurdity",
          "whyTempting": "None.",
          "refutation": "MNI/Talairach normalization aligns standard anatomy."
        }
      }
    },
    {
      "id": "nrm-q54",
      "number": 54,
      "tier": "Intermediate",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Choosing the Right Neuro-Modality",
      "sourceAnchor": "Neuroimaging & Perturbation Foundations",
      "stem": "A researcher wants to test whether right inferior frontal gyrus activity at ~200ms *causally causes* stopping an ongoing motor response. Which tool matches this question best?",
      "options": [
        "Online event-locked Transcranial Magnetic Stimulation (TMS) over right IFG timed around 150–200ms post-stop-signal during a Stop-Signal Reaction Time task",
        "Univariate resting-state fMRI correlation without a behavioral task",
        "Single-ROI reverse inference on the anterior insula",
        "Philosophical dictionary analysis of the verb \"to stop\""
      ],
      "correctIndex": 0,
      "correctExplanation": "Online single/paired-pulse TMS provides millisecond temporal targeting and direct causal perturbation in healthy humans—testing whether disrupting right IFG at 200ms slows motor stopping.",
      "teachingTakeaway": "Causal timing question in superficial human cortex → event-locked online TMS.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Passive Correlation",
          "whyTempting": "Uses fMRI.",
          "refutation": "Resting-state fMRI has neither millisecond timing nor causal perturbation."
        },
        "2": {
          "trapName": "Wrong Area + Fallacy",
          "whyTempting": "Uses Poldrack topic.",
          "refutation": "Reverse inference is non-causal."
        },
        "3": {
          "trapName": "Armchair Confusion",
          "whyTempting": "Uses B&H.",
          "refutation": "Grammar cannot answer a 200ms neurobiological causal question."
        }
      }
    },
    {
      "id": "nrm-q55",
      "number": 55,
      "tier": "Advanced",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Why Generative fMRI Decoders Need Language Priors",
      "sourceAnchor": "Tang, LeBel, Jain & Huth (Nature Neuroscience, 2023)",
      "stem": "Why could an fMRI-to-text decoder (Tang et al. 2023) generate fluent multi-word sentences despite BOLD’s slow 4–6s blurring across thousands of neurons per voxel?",
      "options": [
        "Because the MRI scanner uses optogenetics in healthy undergraduates",
        "Because BOLD signals actually update every 0.1 milliseconds inside single axons",
        "Because an aligned generative *large language model* narrows candidate continuations from coarse semantic voxel trajectories via Bayesian decoding—meaning fluent prose comes heavily from the LLM prior, not crisp single-word neural readout",
        "Because subjects held zero language priors in their heads"
      ],
      "correctIndex": 2,
      "correctExplanation": "Pairing coarse slow BOLD encoding with an autoregressive GPT-style candidate generator produces fluent paraphrases—yet fails without subject-specific training or if the subject consciously redirects attention.",
      "teachingTakeaway": "Fluent decoded prose reflects the generative LLM prior filtering coarse BOLD variance.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Invasive Myth",
          "whyTempting": "None.",
          "refutation": "Human fMRI is completely non-invasive."
        },
        "1": {
          "trapName": "Physics Falsehood",
          "whyTempting": "None.",
          "refutation": "Hemodynamic lag remains multi-second."
        },
        "3": {
          "trapName": "Non-Sequitur",
          "whyTempting": "None.",
          "refutation": "The *external model’s* LLM prior supplies the candidate words."
        }
      }
    },
    {
      "id": "nrm-q56",
      "number": 56,
      "tier": "Intermediate",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Haufe’s Forward-Transformation Rule",
      "sourceAnchor": "Stefan Haufe et al. (NeuroImage, 2014)",
      "stem": "When interpreting which brain regions carry task information inside a multivariate MVPA/EEG decoder, why should researchers transform *backward weight maps* into *forward activation patterns*?",
      "options": [
        "Because backward weights violate Poldrack’s Bayes factor algebra",
        "Because forward transformation turns EEG into 7T structural MRI",
        "Because raw backward classifier weights assign large magnitudes to irrelevant noisy voxels solely to cancel out correlated physiological noise",
        "Because forward patterns eliminate the need for cross-validation"
      ],
      "correctIndex": 2,
      "correctExplanation": "Haufe et al. (2014) proved mathematically that backward linear weights perform noise suppression as well as signal extraction, so projecting them forward (via data covariance) is essential before interpreting anatomical localization.",
      "teachingTakeaway": "Never localize from raw backward MVPA weights—compute the Haufe forward pattern!",
      "distractorAnalysis": {
        "0": {
          "trapName": "Concept Mashup",
          "whyTempting": "Uses Poldrack.",
          "refutation": "This is a linear-filter covariance theorem."
        },
        "1": {
          "trapName": "Modality Nonsense",
          "whyTempting": "None.",
          "refutation": "Linear algebra doesn’t convert EEG hardware into MRI."
        },
        "3": {
          "trapName": "Validation Error",
          "whyTempting": "None.",
          "refutation": "Cross-validation remains mandatory for decoding accuracy."
        }
      }
    },
    {
      "id": "nrm-q57",
      "number": 57,
      "tier": "Basic",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Person vs. Brain in Voluntary Action",
      "sourceAnchor": "Bennett & Hacker (2003); Aaron Schurger (2012)",
      "stem": "When a participant flexes a wrist at a freely chosen moment in a Libet-style EEG experiment, how does Bennett & Hacker’s conceptual framework reformulate the event?",
      "options": [
        "The *person* decides to flex their wrist, enabled by preparatory motor-cortical neural dynamics—not \"the brain deciding behind the person’s back\"",
        "The wrist decides independently before the brain fires",
        "The motor cortex holds secret beliefs opposing the person",
        "No neural activity precedes voluntary human wrist movement"
      ],
      "correctIndex": 0,
      "correctExplanation": "Treating preparatory cortical activity as an independent inner person hijacking \"you\" creates spurious dualism; preparatory activity is simply the neurophysiological *enabler* of *your* decision.",
      "teachingTakeaway": "Preparatory brain activity enables *you* to act; it isn’t a rival homunculus bossing you around.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Peripheral Nonsense",
          "whyTempting": "None.",
          "refutation": "Wrists don’t decide."
        },
        "2": {
          "trapName": "Mereological Error",
          "whyTempting": "Classic Libet myth.",
          "refutation": "B&H’s primary target!"
        },
        "3": {
          "trapName": "Physiological Falsehood",
          "whyTempting": "None.",
          "refutation": "Readiness potentials clearly precede movement."
        }
      }
    },
    {
      "id": "nrm-q58",
      "number": 58,
      "tier": "Advanced",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Why \"Brain-Imaging Biomarkers\" Need Out-of-Sample Generalization",
      "sourceAnchor": "Russell Poldrack (2011); Marek et al. (Nature, 2022)",
      "stem": "Recent large-scale consortium analyses (e.g., Marek et al., *Nature* 2022) showed small-N brain-wide association studies suffer severe false-positive inflation. How does this connect to Poldrack’s Bayesian critique?",
      "options": [
        "Small-sample noise inflates apparent in-sample effect sizes and P(A | C) estimates, collapsing posterior P(C | A) once tested on independent populations",
        "Larger sample sizes prove human brains lack individual variability",
        "Large consortia validate single-voxel phrenology unconditionally",
        "Small samples obey Nagel’s bridge laws better than large samples"
      ],
      "correctIndex": 0,
      "correctExplanation": "Overestimated forward effects in underpowered studies distort Bayesian likelihood ratios and fail out-of-sample replication, reinforcing the demand for large consortia, multivariate signatures, and preregistered validation.",
      "teachingTakeaway": "Underpowered fMRI inflates forward P(A|C), making reverse inference even worse out-of-sample.",
      "distractorAnalysis": {
        "1": {
          "trapName": "Inversion",
          "whyTempting": "None.",
          "refutation": "Large consortia *quantify* genuine individual differences."
        },
        "2": {
          "trapName": "Phrenology Myth",
          "whyTempting": "None.",
          "refutation": "They show distributed small effect sizes rather than single-blob dominance."
        },
        "3": {
          "trapName": "Nagelian Nonsense",
          "whyTempting": "Uses Nagel.",
          "refutation": "Unrelated."
        }
      }
    },
    {
      "id": "nrm-q59",
      "number": 59,
      "tier": "Intermediate",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Comparing Searle, Dennett, and B&H on \"Unconscious Neural States\"",
      "sourceAnchor": "Bennett, Dennett, Hacker & Searle (2007)",
      "stem": "How do John Searle and Daniel Dennett differ on whether subpersonal non-conscious neural firing can literally hold *intentionality* (\"aboutness\")?",
      "options": [
        "Searle grants thermostats intrinsic intentionality while Dennett denies it",
        "Dennett grants subpersonal modules *attenuated intentionality* via the Intentional Stance; Searle insists intrinsic intentionality belongs only to states capable of being brought to *conscious* awareness (Connection Principle), treating unconscious hardware as brute non-intentional neurophysiology",
        "Both endorse Bennett & Hacker’s Wittgensteinian ban on locating consciousness in the brain",
        "Both claim only single CREB molecules hold propositional beliefs"
      ],
      "correctIndex": 1,
      "correctExplanation": "Searle’s Connection Principle binds genuine intrinsic intentionality to potential consciousness (leaving deep subpersonal circuits strictly non-intentional syntax/neurobiology), whereas Dennett’s graded Intentional Stance treats subpersonal informational roles as real intentional patterns.",
      "teachingTakeaway": "Searle: real intentionality ties to consciousness; Dennett: graded intentional stance runs all the way down to dumb homunculi.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Exact Inversion",
          "whyTempting": "Switches positions.",
          "refutation": "Dennett uses thermostats; Searle denies thermostats have intrinsic intentionality."
        },
        "2": {
          "trapName": "False Agreement",
          "whyTempting": "None.",
          "refutation": "Both attack B&H in 2007."
        },
        "3": {
          "trapName": "Bickle Mashup",
          "whyTempting": "Uses CREB.",
          "refutation": "Neither holds CREB believes propositions."
        }
      }
    },
    {
      "id": "nrm-q60",
      "number": 60,
      "tier": "Expert",
      "subfield": "mereological-fallacy-measurement",
      "topic": "Cross-Subfield Mastery Check",
      "sourceAnchor": "Suite 07 Synthesis",
      "stem": "A neuroscientist writes cleanly: *\"Human subjects accurately discriminated motion direction in virtue of MT+ population dynamics, as verified by 7T decoding, Bayes-calibrated selectivity, and online TMS disruption.\"* Which Suite 07 standards does this sentence satisfy?",
      "options": [
        "Baker’s Cognitive Suicide eliminating human discrimination",
        "Classical Nagelian bridge laws deriving folk psychology from quarks",
        "Whole-person subject attribution (avoiding Mereological Fallacy), Bayesian selectivity discipline (Poldrack), and causal perturbation corroborating correlational decoding (Roskies/Craver)",
        "Pure insertion subtraction with zero behavioral controls"
      ],
      "correctIndex": 2,
      "correctExplanation": "The sentence attributes perception to the *human subjects* (\"in virtue of MT+\"), pairs high-field decoding with Bayesian selectivity, and verifies causal necessity via online TMS—exemplifying Suite 07 best practice.",
      "teachingTakeaway": "Person-level attribution + Bayesian selectivity + causal perturbation = exemplary neuroscientific inference.",
      "distractorAnalysis": {
        "0": {
          "trapName": "Baker Misfit",
          "whyTempting": "Uses Baker.",
          "refutation": "Nothing denies beliefs or assertions."
        },
        "1": {
          "trapName": "Nagelian Misfit",
          "whyTempting": "Uses Nagel.",
          "refutation": "No bridge laws from quarks appear here."
        },
        "3": {
          "trapName": "Fallacy Inversion",
          "whyTempting": "Uses subtraction.",
          "refutation": "Online TMS + decoding avoid naive binary subtraction traps."
        }
      }
    }
  ]
};

export default suite;
