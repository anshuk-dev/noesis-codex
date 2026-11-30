import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    "id": "nrm-q141",
    "number": 141,
    "tier": "Basic",
    "subfield": "mechanistic-explanation-levels",
    "topic": "MDC (2000) Definition of Mechanism",
    "sourceAnchor": "Peter Machamer, Lindley Darden & Carl Craver, \"Thinking about Mechanisms\" (2000)",
    "stem": "According to Machamer, Darden, and Craver (MDC 2000), what are the two fundamental ontological building blocks of a biological mechanism?",
    "options": [
      "Axioms and bridge laws connecting psychology to thermodynamics",
      "Wittgensteinian behavioral criteria and fMRI hemodynamic symptoms",
      "Entities (physical parts) and activities (causal producers of change) organized to yield regular changes from setup to termination",
      "Statistical correlations and unweighted topological edges"
    ],
    "correctIndex": 2,
    "correctExplanation": "MDC (2000) define mechanisms dualistically via *entities* (objects with structural properties, like ion channels or vesicles) and *activities* (productive processes, like opening, binding, or phosphorylating) organized from setup to termination.",
    "teachingTakeaway": "MDC mechanism = organized Entities + Activities from setup to termination.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Nagelian Regression",
        "whyTempting": "Classic philosophy of science used axioms/laws.",
        "refutation": "MDC explicitly broke away from Hempelian laws and Nagelian derivations."
      },
      "1": {
        "trapName": "Subfield 3 Swap",
        "whyTempting": "Both distinguish dual concepts.",
        "refutation": "Criteria vs. symptoms belongs to Bennett & Hacker’s conceptual analysis."
      },
      "3": {
        "trapName": "Pure Topological Reduction",
        "whyTempting": "Network neuroscience abstracts away activities.",
        "refutation": "MDC insist concrete productive *activities* are essential to mechanisms."
      }
    }
  },
  {
    "id": "nrm-q142",
    "number": 142,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Why MDC Rejected Hempelian Covering Laws",
    "sourceAnchor": "Carl Hempel (1965); Machamer, Darden & Craver (2000)",
    "stem": "Why did the New Mechanists (MDC 2000, Craver 2007, Bechtel) argue Carl Hempel’s Deductive-Nomological (D-N) covering-law model fails as an account of neuroscientific explanation?",
    "options": [
      "Because neuroscientists explain by uncovering organized part-whole causal productivity rather than deducing events from exceptionless universal laws—and D-N symmetries fail causal directionality",
      "Because neurobiology refuses to use mathematics or quantitative measurements",
      "Because Hempel argued that neurons are immaterial Cartesian entities",
      "Because biological mechanisms operate completely randomly without regularities"
    ],
    "correctIndex": 0,
    "correctExplanation": "Neuroscience contains almost no exceptionless universal laws like Newton’s; moreover, D-N symmetry (flagpole shadow height ↔ pole height) misses causal direction, whereas mechanistic entities/activities explain *how* systems produce phenomena.",
    "teachingTakeaway": "Flagpole shadows and lack of exceptionless neural laws broke Hempel’s D-N model in biology.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Anti-Math Caricature",
        "whyTempting": "Contrasts mechanisms with physics laws.",
        "refutation": "Neurobiology uses Hodgkin–Huxley and differential equations extensively."
      },
      "2": {
        "trapName": "Historical Absurdity",
        "whyTempting": "None.",
        "refutation": "Hempel was a logical empiricist physicalist, never a Cartesian."
      },
      "3": {
        "trapName": "Anti-Regularity Misread",
        "whyTempting": "Confuses \"no universal laws\" with \"no regularity.\"",
        "refutation": "Mechanisms exhibit *regular* productive changes under setup conditions without being exceptionless universal laws."
      }
    }
  },
  {
    "id": "nrm-q143",
    "number": 143,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Setup and Termination Conditions",
    "sourceAnchor": "Machamer, Darden & Craver (2000)",
    "stem": "In MDC’s analysis of synaptic chemical neurotransmission, what do \"setup conditions\" and \"termination conditions\" accomplish?",
    "options": [
      "They specify the idealized starting boundary (e.g., resting polarized terminal + available Ca2+/vesicles) and endpoint (neurotransmitter bound/cleared) that frame a coherent mechanistic episode",
      "They serve as Wittgensteinian linguistic rules prohibiting subpersonal metaphors",
      "They replace the need to identify any physical entities inside the axon",
      "They eliminate action potentials in favor of BOLD blood flow"
    ],
    "correctIndex": 0,
    "correctExplanation": "Biological processes run continuously; setup and termination conditions carve out intelligible explanatory episodes (beginning state → productive chain → target outcome) inside ongoing physiology.",
    "teachingTakeaway": "Setup and termination conditions individuate a mechanism’s start and end inside continuous physiology.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Grammar Mashup",
        "whyTempting": "Uses \"rules.\"",
        "refutation": "Setup/termination are empirical physiological boundary conditions, not semantic rules."
      },
      "2": {
        "trapName": "Entity Erasure",
        "whyTempting": "Emphasizes boundaries.",
        "refutation": "Setup conditions explicitly catalog starting entities and structural arrangements."
      },
      "3": {
        "trapName": "Modality Confusion",
        "whyTempting": "Uses BOLD.",
        "refutation": "Synaptic neurotransmission occurs on millisecond scales far faster than BOLD hemodynamics."
      }
    }
  },
  {
    "id": "nrm-q144",
    "number": 144,
    "tier": "Basic",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Phenomenal Model vs. Mechanism Schema",
    "sourceAnchor": "Carl F. Craver, Explaining the Brain (2007), Ch. 3–4",
    "stem": "Which of the following is a *phenomenal model* rather than a *mechanism schema* in Craver’s taxonomy?",
    "options": [
      "A curve accurately plotting how reaction time increases linearly with memory-set size (Sternberg’s law) without specifying underlying neural components",
      "A description of Hodgkin–Huxley voltage-gated Na+ and K+ channel conductances generating the action potential upstroke and repolarization",
      "A confirmed circuit diagram showing dentate gyrus → CA3 → CA1 glutamatergic synaptic plasticity during spatial navigation",
      "A molecular model detailing CaMKII autophosphorylation and AMPA receptor insertion at dendritic spines"
    ],
    "correctIndex": 0,
    "correctExplanation": "Sternberg’s linear RT curve describes a robust behavioral input–output regularity (\"phenomenon\") without identifying the physical parts and activities producing it—Craver’s textbook definition of a phenomenal model.",
    "teachingTakeaway": "Phenomenal models summarize *what* regularities happen; schemas show *how* parts/activities make them happen.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Famous Equation Trap",
        "whyTempting": "Craver actually debates whether Hodgkin–Huxley equations *alone* were phenomenal vs. mechanistic before channel proteins were found!",
        "refutation": "Once *voltage-gated Na+/K+ channel conductances* are specified as physical components, the description is a genuine mechanistic schema."
      },
      "2": {
        "trapName": "Circuit Schema",
        "whyTempting": "High-level anatomical description.",
        "refutation": "Explicitly specifies anatomical entities and synaptic activities."
      },
      "3": {
        "trapName": "Molecular Schema",
        "whyTempting": "Very fine-grained.",
        "refutation": "Specifies concrete biochemical entities and causal activities."
      }
    }
  },
  {
    "id": "nrm-q145",
    "number": 145,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Filler Terms in Mechanism Sketches",
    "sourceAnchor": "Carl F. Craver, Explaining the Brain (2007), Ch. 3",
    "stem": "In a published cognitive neuroscience diagram, an arrow between auditory cortex and prefrontal cortex is labeled \"semantic binding.\" Under Craver’s framework, what is the diagnostic danger of such \"filler terms\"?",
    "options": [
      "They act as placeholders signaling gaps in a *mechanism sketch*, risking the illusion that naming an unexplained functional capacity explains how it is physically executed",
      "They prove the authors committed the Mereological Fallacy against Wittgenstein",
      "They guarantee the model satisfies Mutual Manipulability automatically",
      "They demonstrate that topological explanations require no biological edges"
    ],
    "correctIndex": 0,
    "correctExplanation": "Craver warns that filler terms (\"activate,\" \"inhibit,\" \"encode,\" \"bind\") are harmless placeholders in *sketches* only if researchers acknowledge they mark *unfinished* work—not verified physical activities.",
    "teachingTakeaway": "Filler terms mark open black boxes in a sketch—never mistake a label for an unpacked mechanism.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Subfield 3 Swap",
        "whyTempting": "Also critiques careless cognitive verbs.",
        "refutation": "Craver’s filler-term critique targets *explanatory incompleteness*, not Wittgensteinian grammatical nonsense."
      },
      "2": {
        "trapName": "Validation Inversion",
        "whyTempting": "Sounds official.",
        "refutation": "Sketches with unverified filler terms explicitly *fail* complete MM testing until unpacked."
      },
      "3": {
        "trapName": "Topological Non-Sequitur",
        "whyTempting": "Uses Ross/Huneman terms.",
        "refutation": "A functional box-and-arrow sketch is not a mathematical graph-invariant proof."
      }
    }
  },
  {
    "id": "nrm-q146",
    "number": 146,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Constitutive Relevance vs. Etiological Causation",
    "sourceAnchor": "Carl F. Craver, Explaining the Brain (2007), Ch. 4",
    "stem": "Which scenario illustrates *etiological causation* rather than *constitutive relevance* for the phenomenon \"rodent escaping an electric shock in a shuttle box\"?",
    "options": [
      "Current firing of spinal motor neurons contracting leg muscles during the jump",
      "Simultaneous basolateral amygdala–periaqueductal gray synaptic transmission organizing the defensive leap",
      "The experimenter flipping the electrical switch 500 milliseconds *before* the jump starts",
      "Acetylcholine release at the neuromuscular junction during limb extension"
    ],
    "correctIndex": 2,
    "correctExplanation": "The experimenter’s switch occurs *prior* to and *outside* the escaping organism—an antecedent etiological trigger—whereas motor neurons, neuromuscular junctions, and amygdala-PAG circuits act *inside* and *during* the escape.",
    "teachingTakeaway": "Outside & before = etiological trigger; inside & during = constitutive component.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Constitutive Component",
        "whyTempting": "Low-level motor execution.",
        "refutation": "Motor-neuron contraction is spatially inside and temporally overlapping with the jump."
      },
      "1": {
        "trapName": "Central Circuit Component",
        "whyTempting": "Middle-level brain step.",
        "refutation": "Amygdala–PAG activity occurs inside the rat *while* executing the escape."
      },
      "3": {
        "trapName": "Peripheral Constituent",
        "whyTempting": "Micro-level molecular event.",
        "refutation": "Neuromuscular ACh release is an internal constitutive part of muscle contraction."
      }
    }
  },
  {
    "id": "nrm-q147",
    "number": 147,
    "tier": "Basic",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Craver’s Mutual Manipulability Criterion",
    "sourceAnchor": "Carl F. Craver, Explaining the Brain (2007), Ch. 4",
    "stem": "What two interventional tests must jointly succeed (alongside spatial containment) for component X’s activity φ to be constitutively relevant to system S’s phenomenon ψ?",
    "options": [
      "An fMRI scan must show BOLD increase in φ, AND a linear classifier must decode ψ",
      "A Nagelian bridge law must equate φ with ψ, AND folk psychology must endorse φ",
      "A bottom-up intervention on φ must change ψ, AND a top-down intervention on ψ must change φ",
      "A topological graph must exclude φ, AND differential equations must eliminate S"
    ],
    "correctIndex": 2,
    "correctExplanation": "Mutual Manipulability (MM) requires bidirectional experimental coupling: manipulating the part’s activity alters the whole’s phenomenon (bottom-up), and manipulating the whole’s phenomenon alters the part’s activity (top-down).",
    "teachingTakeaway": "Mutual Manipulability = bottom-up (part → whole) + top-down (whole → part) inside S.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Correlational Trap",
        "whyTempting": "Sounds like modern neuroimaging.",
        "refutation": "BOLD + MVPA decoding are correlational, lacking interventional Mutual Manipulability."
      },
      "1": {
        "trapName": "Reductionism Import",
        "whyTempting": "Uses Nagel.",
        "refutation": "Craver rejects Nagelian bridge laws as the criterion of mechanistic levels."
      },
      "3": {
        "trapName": "Self-Contradiction",
        "whyTempting": "Uses Subfield 2 terms.",
        "refutation": "Excluding φ proves irrelevance, not constitutive membership."
      }
    }
  },
  {
    "id": "nrm-q148",
    "number": 148,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Why Mutual Manipulability Needs Both Directions",
    "sourceAnchor": "Carl F. Craver (2007), Ch. 4",
    "stem": "Why does Craver refuse to rely on *only* the bottom-up half of Mutual Manipulability (\"intervening on X changes ψ\") to identify genuine mechanism components?",
    "options": [
      "Because top-down interventions are strictly forbidden by James Woodward",
      "Because bottom-up interventions are impossible in mammalian electrophysiology",
      "Because background preconditions (like normal blood oxygen or body temperature) also disrupt ψ when altered bottom-up, even though they aren’t specific functional activities inside the mechanism—while sterile byproducts fail bottom-up yet pass top-down",
      "Because bottom-up interventions prove Cartesian dualism"
    ],
    "correctIndex": 2,
    "correctExplanation": "Wait—think cleanly! Sterile byproducts (like the heart’s \"lub-dub\" sound or waste heat) pass *top-down* (making the heart beat faster makes the sound louder) yet fail *bottom-up* (muffling the sound doesn’t stop circulation). Conversely, broad background conditions or destructive lesions can disrupt ψ *bottom-up* without selectively tracking ψ top-down—needing both legs!",
    "teachingTakeaway": "Byproducts pass top-down only; background conditions fail selective top-down tracking; true parts pass both.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Woodward Misread",
        "whyTempting": "Fat-handedness *critics* invoke Woodward against top-down.",
        "refutation": "Craver himself adapts Woodwardian interventionism to formulate both legs."
      },
      "1": {
        "trapName": "Empirical Falsehood",
        "whyTempting": "None.",
        "refutation": "Optogenetics, lesions, and pharmacology are classic bottom-up interventions."
      },
      "3": {
        "trapName": "Dualist Non-Sequitur",
        "whyTempting": "None.",
        "refutation": "Physical interventions refute nothing about physicalism."
      }
    }
  },
  {
    "id": "nrm-q149",
    "number": 149,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Craver’s Levels of Mechanisms vs. Nagel/Oppenheim–Putnam",
    "sourceAnchor": "Carl F. Craver, Explaining the Brain (2007), Ch. 5",
    "stem": "According to Carl Craver, why is it meaningless to ask whether a *hepatic liver enzyme* is at a \"lower level\" than a *cortical visual orientation column*?",
    "options": [
      "Because Craver’s levels of mechanisms are strictly local, part-whole relations *within one specific mechanism*—elements belonging to unrelated mechanisms share no well-defined level relation",
      "Because liver enzymes are larger physically than cortical columns",
      "Because visual cortex has no cellular parts",
      "Because Craver believes only physics has genuine levels"
    ],
    "correctIndex": 0,
    "correctExplanation": "Unlike Oppenheim & Putnam’s (1958) monolithic universal size-layers, Craver’s levels are defined locally by component containment inside a single mechanism: liver enzymes are not working components of visual edge orientation, so no level ordering holds between them.",
    "teachingTakeaway": "No shared mechanism → no well-defined Craverian level comparison.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Size Falsehood",
        "whyTempting": "Play on size-levels.",
        "refutation": "Enzymes are nanometers; cortical columns are hundreds of micrometers—yet size alone doesn’t create mechanistic levels."
      },
      "2": {
        "trapName": "Anatomical Absurdity",
        "whyTempting": "None.",
        "refutation": "Visual cortex comprises rich cellular and synaptic parts."
      },
      "3": {
        "trapName": "Reductionist Inversion",
        "whyTempting": "Matches physicalist reduction.",
        "refutation": "Craver explicitly rejects physics-only reductionism in favor of multi-level mosaic unity."
      }
    }
  },
  {
    "id": "nrm-q150",
    "number": 150,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Dissolving Inter-Level \"Downward Causation\"",
    "sourceAnchor": "Carl F. Craver & William Bechtel, \"Top-Down Causation Without Top-Down Causes\" (Biology & Philosophy, 2007)",
    "stem": "How do Craver and Bechtel (2007) explain apparent cases of \"top-down causation\" (e.g., an organism solving a stressful social problem altering cortisol gene expression) without mysterious whole-on-part metaphysics?",
    "options": [
      "As *mechanistically mediated effects*: an external or systemic stimulus causally enters the whole mechanism and propagates via *intra-level* physical interactions down to internal components",
      "By postulating immaterial Cartesian minds pushing sodium ions across membranes",
      "By denying that psychological stress can ever alter hormone levels or gene transcription",
      "By invoking Nagel’s bridge laws to collapse sociology into quantum gravity"
    ],
    "correctIndex": 0,
    "correctExplanation": "Craver & Bechtel (\"Top-Down Causation Without Top-Down Causes\") argue all causal propagation occurs *within* levels (horizontal causation across physical entities), combined with non-causal *constitutive* part-whole organization (\"mechanistically mediated\").",
    "teachingTakeaway": "No spooky vertical causal arrows: horizontal physical causation + vertical constitutive part-whole structure.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Dualist Metaphysics",
        "whyTempting": "Top-down causation often sounds dualist.",
        "refutation": "Craver & Bechtel specifically eliminate spooky mental-on-physical top-down causation."
      },
      "2": {
        "trapName": "Empirical Denial",
        "whyTempting": "Rejects psychoneuroimmunology.",
        "refutation": "Stress-induced glucocorticoid gene expression is robustly established empirically."
      },
      "3": {
        "trapName": "Nagelian Hyperbole",
        "whyTempting": "Uses Nagel.",
        "refutation": "They reject Nagelian reductionism."
      }
    }
  },
  {
    "id": "nrm-q151",
    "number": 151,
    "tier": "Expert",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Baumgartner–Gebharter Fat-Handedness Theorem",
    "sourceAnchor": "Michael Baumgartner & Alexander Gebharter, BJPS (2016)",
    "stem": "Why do Baumgartner and Gebharter argue that Craver’s Mutual Manipulability criterion is structurally incompatible with James Woodward’s definition of an *ideal intervention*?",
    "options": [
      "Because a whole mechanism’s behavior ψ supervenes on its micro-parts {X1...Xn}, making any intervention that changes ψ inevitably touch subvening parts directly (\"fat-handedly\"), violating Woodward’s no-bypass condition",
      "Because Woodward forbids conducting experiments on living mammals",
      "Because bottom-up gene knockouts can never alter macro-behavior",
      "Because supervenience implies parts and wholes are located in different universes"
    ],
    "correctIndex": 0,
    "correctExplanation": "In a Woodwardian causal graph, an ideal intervention I on macro-variable ψ cannot have an independent edge hitting X without going *through* ψ. Yet because ψ is constituted by/supervenes on {X1...Xn}, shifting ψ *necessarily* alters micro-realizers directly—a \"fat-handed\" intervention.",
    "teachingTakeaway": "Fat-handedness: supervenience forbids cleanly manipulating a whole without simultaneously touching its parts.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Silly Fabrication",
        "whyTempting": "None.",
        "refutation": "Woodward routinely uses biomedical and neurobiological examples."
      },
      "2": {
        "trapName": "Wrong Half Inversion",
        "whyTempting": "Confuses bottom-up and top-down.",
        "refutation": "Bottom-up interventions work cleanly; the fat-handedness problem breaks the *top-down* (ψ → X) leg!"
      },
      "3": {
        "trapName": "Metaphysical Nonsense",
        "whyTempting": "Uses \"supervenience.\"",
        "refutation": "Supervenience binds part and whole in the *same* spatiotemporal location—which is why you cannot separate them."
      }
    }
  },
  {
    "id": "nrm-q152",
    "number": 152,
    "tier": "Expert",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Craver–Glennan–Povich Response to Fat-Handedness",
    "sourceAnchor": "Craver, Glennan & Povich (2021); Romero (2015)",
    "stem": "How do Craver, Glennan, and Povich (2021) modify Mutual Manipulability (MM′) to answer Baumgartner and Gebharter’s fat-handedness objection?",
    "options": [
      "By abandoning Woodwardian interventions completely in favor of Nagel’s 1961 bridge laws",
      "By defining top-down constitutive tests around intervening on *external antecedent input triggers* of the whole phenomenon (rather than surgically clamping ψ alone) and tracking whether X’s activity co-varies as part of the resulting mechanism",
      "By conceding that sterile byproducts like heart sounds are working components",
      "By denying that macro-phenomena supervene on physical brain parts"
    ],
    "correctIndex": 1,
    "correctExplanation": "Craver, Glennan & Povich shift from impossible \"surgical clamps on ψ\" to triggering ψ via external input/setup conditions (e.g., presenting a maze cue) and checking whether X varies as a non-epiphenomenal link in the causal-constitutive structure.",
    "teachingTakeaway": "MM′ probes top-down via legitimate *external input triggers* of ψ rather than impossible non-supervening surgery.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Nagelian Retreat",
        "whyTempting": "None.",
        "refutation": "Craver remains committed to interventionist mechanistic realism."
      },
      "2": {
        "trapName": "Demarcation Collapse",
        "whyTempting": "Misses the point of MM′.",
        "refutation": "Screening out sterile byproducts remains the whole point of Mutual Manipulability."
      },
      "3": {
        "trapName": "Anti-Physicalist Leap",
        "whyTempting": "Denies supervenience to dodge the theorem.",
        "refutation": "Mechanists accept physical constitution/supervenience fully."
      }
    }
  },
  {
    "id": "nrm-q153",
    "number": 153,
    "tier": "Basic",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Mosaic Unity of Neuroscience",
    "sourceAnchor": "Carl F. Craver, Explaining the Brain (2007), Ch. 7",
    "stem": "What does Craver’s metaphor \"Mosaic Unity of Neuroscience\" signify?",
    "options": [
      "Each subfield works in strict Fodorian isolation without ever constraining neighboring levels",
      "Molecular biology absorbs and eliminates all behavioral and systems neuroscience",
      "Distinct neuroscientific subfields (molecular, cellular, electrophysiological, behavioral) retain autonomy while contributing mutually constraining pieces to one multi-level mechanism",
      "Brain imaging produces colorful mosaic pixels with no biological reality"
    ],
    "correctIndex": 2,
    "correctExplanation": "A mosaic unifies diverse tiles without melting them into one uniform layer: electrophysiology, genetics, anatomy, and cognitive experiments place reciprocal constraints on the shared mechanism.",
    "teachingTakeaway": "Mosaic unity = integrative mutual constraints across subfields without downward reduction.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Fodorian Isolation",
        "whyTempting": "Preserves subfield autonomy.",
        "refutation": "Craver emphasizes *mutual constraint* across levels—never isolated silos."
      },
      "1": {
        "trapName": "Ruthless Reduction Swap",
        "whyTempting": "Sounds like unification.",
        "refutation": "Eliminating higher fields describes Bickle, the exact opposite of Craver’s mosaic."
      },
      "3": {
        "trapName": "Literal Pixel Pun",
        "whyTempting": "Plays on \"mosaic\" + neuroimaging.",
        "refutation": "Mosaic refers to interdisciplinary epistemic integration, not MRI pixels."
      }
    }
  },
  {
    "id": "nrm-q154",
    "number": 154,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Dynamic Mechanistic Explanation (Bechtel & Huang)",
    "sourceAnchor": "William Bechtel & Adele Abrahamsen (2010); Bechtel & Linnea Huang (2022)",
    "stem": "Why do William Bechtel and Linnea Huang introduce *Dynamic Mechanistic Explanation* (DME) beyond classic MDC (2000) mechanistic schemas?",
    "options": [
      "Because differential equations replace the need to locate anatomical brain structures",
      "Because biological organisms lack physical parts or causal activities",
      "Because biological control networks and neural circuits contain non-linear, cyclical feedback loops whose oscillatory and attractor behaviors cannot be grasped from qualitative step-by-step diagrams without differential-equation modeling",
      "Because dynamic mechanistic explanation proves Folk Psychology is true"
    ],
    "correctIndex": 2,
    "correctExplanation": "When components mutually feed back onto each other non-linearly (e.g., circadian transcription-translation clocks or cortical E-I loops), human intuition cannot mentally trace cyclic trajectories—requiring quantitative dynamical recomposition.",
    "teachingTakeaway": "DME = qualitative decomposition + quantitative differential equations for cyclical feedback.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Localization Denial",
        "whyTempting": "Overstates math.",
        "refutation": "Bechtel stresses *localization* + decomposition alongside mathematical recomposition."
      },
      "1": {
        "trapName": "Pure Anti-Mechanist Trap",
        "whyTempting": "Confuses Bechtel with anti-mechanistic dynamicism.",
        "refutation": "DME explicitly *retains* physical parts and local operations."
      },
      "3": {
        "trapName": "Subfield 1 Non-Sequitur",
        "whyTempting": "Uses FP.",
        "refutation": "DME models biological clocks and neural control, not folk belief–desire realism."
      }
    }
  },
  {
    "id": "nrm-q155",
    "number": 155,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Mechanistic Recomposition",
    "sourceAnchor": "William Bechtel (2011); Bechtel & Linnea Huang, Philosophy of Neuroscience (2022)",
    "stem": "In Bechtel and Huang’s framework, what specific explanatory failure occurs if neuroscientists stop after *decomposition* and *localization* without *recomposition*?",
    "options": [
      "They become unable to use Woodwardian bottom-up gene knockouts",
      "They accidentally commit the Mereological Fallacy in Latin",
      "They list isolated parts and brain areas yet fail to show how coupled simultaneous interactions, feedback delays, and environmental loops actually produce the global dynamic behavior",
      "They automatically turn into Nagelian bridge-law theorists"
    ],
    "correctIndex": 2,
    "correctExplanation": "Decomposition breaks a system into parts; *recomposition* puts those parts back together conceptually or mathematically (often via coupled differential equations) to verify their joint dynamics actually generate the whole-system phenomenon.",
    "teachingTakeaway": "Decomposition without recomposition gives a parts catalog that still cannot run the clock.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Methodological Non-Sequitur",
        "whyTempting": "Uses Woodward.",
        "refutation": "Bottom-up interventions are precisely how decomposition maps parts."
      },
      "1": {
        "trapName": "Humorous Nonsense",
        "whyTempting": "None.",
        "refutation": "Recomposition is an explanatory synthesis step, not linguistic grammar."
      },
      "3": {
        "trapName": "Theory Swap",
        "whyTempting": "Uses Nagel.",
        "refutation": "Mechanistic decomposition has nothing to do with Nagelian axiom deduction."
      }
    }
  },
  {
    "id": "nrm-q156",
    "number": 156,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Pure Dynamicism vs. Dynamic Mechanistic Explanation",
    "sourceAnchor": "Tim van Gelder (1995) vs. William Bechtel (2011)",
    "stem": "What cleanly separates Tim van Gelder’s *pure dynamicism* (Watt governor metaphor) from Bechtel and Huang’s *Dynamic Mechanistic Explanation*?",
    "options": [
      "Bechtel rejects all mathematical models in biology",
      "Van Gelder denies time exists, while Bechtel models only static anatomy",
      "Van Gelder studies molecules while Bechtel studies only human sociology",
      "Van Gelder treats global dynamical equations as an *alternative* to internal mechanistic/representational decomposition; Bechtel & Huang treat dynamical equations as a *tool inside* mechanistic recomposition of physical parts"
    ],
    "correctIndex": 3,
    "correctExplanation": "Van Gelder (1995) pitched dynamical systems theory as a rival replacing internal computational/mechanistic decomposition, whereas Bechtel, Abrahamsen & Huang reconcile both by binding differential equations directly to decomposed physical parts.",
    "teachingTakeaway": "Van Gelder: dynamics *replaces* mechanistic parts. Bechtel–Huang: dynamics *recomposess* mechanistic parts.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Anti-Math Error",
        "whyTempting": "Confuses early MDC sketches with Bechtel.",
        "refutation": "Bechtel explicitly champion mathematical ODE modeling."
      },
      "1": {
        "trapName": "Double Inversion",
        "whyTempting": "Reverses dynamics.",
        "refutation": "Both center on temporal change; neither denies dynamics."
      },
      "2": {
        "trapName": "Scale Fabrication",
        "whyTempting": "None.",
        "refutation": "Van Gelder models coupled cognitive–body–environment trajectories; Bechtel models cellular/neural mechanisms."
      }
    }
  },
  {
    "id": "nrm-q157",
    "number": 157,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Huneman’s Topological Explanation",
    "sourceAnchor": "Philippe Huneman, \"Topological Explanations and Robustness in Biological Sciences\" (Synthese, 2010)",
    "stem": "According to Philippe Huneman (2010, 2018), when does a graph-theoretic or *topological* explanation outcompete a concrete *mechanistic* explanation?",
    "options": [
      "When a macro-property (like scale-free robustness to random node loss alongside catastrophic vulnerability to hub removal) follows from global network geometry *invariantly across vastly different micro-mechanisms*",
      "When researchers lack funding to run electron microscopy on synapses",
      "When all nodes in the brain have identical zero-degree connectivity",
      "When the explanation relies on Bickle’s molecular CREB pathways"
    ],
    "correctIndex": 0,
    "correctExplanation": "Huneman argues topological explanations derive explanatory power from *entailing counterfactual stability* via mathematical graph properties (degree distribution, clustering) that abstract away from local causal mechanisms.",
    "teachingTakeaway": "Topological power = counterfactual robustness derived from graph shape invariant across physical details.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pragmatic Ignorance Myth",
        "whyTempting": "Mechanists sometimes claim topology is just \"missing data.\"",
        "refutation": "Huneman argues omission of micro-details is *principled explanatory abstraction*, not temporary ignorance."
      },
      "2": {
        "trapName": "Graph Nonsense",
        "whyTempting": "Uses graph terms.",
        "refutation": "Zero-degree nodes have no connections—hence no network."
      },
      "3": {
        "trapName": "Molecular Confusion",
        "whyTempting": "Uses Bickle.",
        "refutation": "CREB pathways are local intracellular mechanisms, not network topology."
      }
    }
  },
  {
    "id": "nrm-q158",
    "number": 158,
    "tier": "Expert",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Lauren Ross on Causal Pathways vs. Constraint Explanations",
    "sourceAnchor": "Lauren N. Ross, \"Distinguishing Topological and Causal Explanation\" (Synthese / Philosophy of Science, 2021)",
    "stem": "How does Lauren N. Ross sharply distinguish *topological/constraint explanations* from *mechanistic/pathway explanations* in neuroscience?",
    "options": [
      "Pathway explanations trace how material signals flow step-by-step along specific causal routes; topological explanations show how global connectivity structure *bounds and constrains* possible system states regardless of specific signal kinetics",
      "Pathway explanations use calculus while topological explanations forbid mathematics",
      "Topological explanations apply only to non-living bridges and never to neural connectomes",
      "Pathway explanations deny entities exist while topological explanations deny graphs exist"
    ],
    "correctIndex": 0,
    "correctExplanation": "Ross contrasts step-wise causal *pathway/cascade* explanations (flow of neurotransmitters or metabolites along ordered routes) with structural *topological/constraint* explanations (e.g., Eulerian paths, network bottlenecks, small-world bounds).",
    "teachingTakeaway": "Ross: causal pathways track *signal flow*; topological constraints define *what trajectories the graph permits*.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Math Inversion",
        "whyTempting": "Swaps roles.",
        "refutation": "Graph topology is explicitly mathematical (graph theory, algebraic topology)."
      },
      "2": {
        "trapName": "Scope Restriction Error",
        "whyTempting": "Euler’s bridges are a famous analogy.",
        "refutation": "Ross applies topological explanation directly to neurobiology, vascular branching, and connectomes."
      },
      "3": {
        "trapName": "Absurd Double Denial",
        "whyTempting": "None.",
        "refutation": "Pathways involve entities; topology explicitly analyzes graphs."
      }
    }
  },
  {
    "id": "nrm-q159",
    "number": 159,
    "tier": "Expert",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Craver & Povich’s Mechanist Rejoinder to Topological Autonomy",
    "sourceAnchor": "Carl F. Craver (2016); Mark Povich (2018); Craver & Povich (2017)",
    "stem": "How do strict mechanists like Carl Craver and Mark Povich counter Huneman and Ross’s claim that topological explanations are *non-mechanistic*?",
    "options": [
      "They argue network edges and nodes *still represent causal/ontic physical relationships*, so topological models function as highly *abstracted mechanism schemas* rather than genuinely non-causal mathematical replacements",
      "They deny that graphs, hubs, or small-world clustering exist in the human brain",
      "They adopt Fodorian anti-reductionism to ban graph theory from neuroscience",
      "They argue Euler’s Königsberg bridge proof worked because of potassium ion channels"
    ],
    "correctIndex": 0,
    "correctExplanation": "Craver & Povich argue that in empirical neuroscience, a pure mathematical graph explains real brain resilience *only* because nodes and edges denote real physical causal conduits—making topological models extremely abstract mechanistic explanations.",
    "teachingTakeaway": "Craver–Povich rejoinder: abstract away micro-detail if you like, but physical causal edges keep it mechanistic!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Empirical Denial",
        "whyTempting": "Overstates conflict.",
        "refutation": "Craver welcomes connectome graph metrics; the dispute is over *philosophical classification*."
      },
      "2": {
        "trapName": "Fodorian Misfit",
        "whyTempting": "Mentions Fodor.",
        "refutation": "Neither Craver nor Fodor bans graph theory."
      },
      "3": {
        "trapName": "Absurd Literalism",
        "whyTempting": "Mixes Königsberg with neuro.",
        "refutation": "Pure geometric puzzles have no potassium channels."
      }
    }
  },
  {
    "id": "nrm-q160",
    "number": 160,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Hodgkin–Huxley Controversy (Weber vs. Craver vs. Levy)",
    "sourceAnchor": "Carl F. Craver (2006, 2008); Arnon Levy (2014); Marcel Weber (2005)",
    "stem": "Why did Carl Craver famously argue that the original 1952 Hodgkin–Huxley equations for the action potential were *not yet* a full mechanistic explanation until voltage-gated Na+ and K+ channel proteins were discovered?",
    "options": [
      "Because action potentials are non-physical mental events",
      "Because Hodgkin and Huxley’s differential equations were empirically inaccurate about spike voltage",
      "Because in 1952 the conductance equations mathematically summarized voltage–current data (phenomenal model + sketch) before empirical biology identified the physical channel entities and gating activities",
      "Because differential equations are banned under MDC (2000)"
    ],
    "correctIndex": 2,
    "correctExplanation": "Craver (2006/2008) used Hodgkin–Huxley (1952) as his sharpest illustration of *phenomenal model vs. mechanism*: Hodgkin & Huxley themselves warned their gating parameters (m, h, n) were empirical curve-fits, awaiting physical ion-channel discovery (Neher/Sakmann, MacKinnon).",
    "teachingTakeaway": "Hodgkin–Huxley 1952: brilliant predictive curve-fit (phenomenal) → ion channels turned it into a *mechanism*.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Dualist Nonsense",
        "whyTempting": "None.",
        "refutation": "Action potentials are paradigmatic biophysical ionic currents."
      },
      "1": {
        "trapName": "Empirical Falsehood",
        "whyTempting": "Assumes critique means bad math.",
        "refutation": "Hodgkin–Huxley equations are extraordinarily accurate numerically."
      },
      "3": {
        "trapName": "Anti-Math Myth",
        "whyTempting": "Confuses MDC with qualitative-only dogma.",
        "refutation": "Mechanists embrace equations *once tied to real entities and activities*."
      }
    }
  },
  {
    "id": "nrm-q161",
    "number": 161,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Levy & Bechtel on \"Abstract Mechanisms\"",
    "sourceAnchor": "Arnon Levy & William Bechtel (2013)",
    "stem": "What paradox do Arnon Levy and William Bechtel resolve in their paper \"Abstraction and the Organization of Mechanisms\" (2013)?",
    "options": [
      "Abstract models require infinite micro-atomic detail to avoid becoming sketches",
      "Concrete physical parts do not exist at all in living organisms",
      "Adding *fewer* micro-details (omitting irrelevant molecular variations to highlight structural motifs like feed-forward loops) often *improves* mechanistic explanation rather than degrading it",
      "Only single-molecule knockouts qualify as abstract mechanisms"
    ],
    "correctIndex": 2,
    "correctExplanation": "Contrary to naive \"more micro-detail is always better,\" Levy & Bechtel show abstracting away accidental biochemical details highlights invariant *structural organization* (e.g., feed-forward adaptive loops) shared across mechanisms.",
    "teachingTakeaway": "Good mechanistic abstraction strips distracting micro-noise to reveal causal circuit motifs.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Detail-Maximization Fallacy",
        "whyTempting": "Common intuition in reductionism.",
        "refutation": "Maximum atomic detail destroys comprehension and cross-system generality (recall Putnam’s square peg!)."
      },
      "1": {
        "trapName": "Fictionalist Overreach",
        "whyTempting": "Reads \"abstract\" as \"unreal.\"",
        "refutation": "Abstraction selectively omits real details; it doesn’t deny parts exist."
      },
      "3": {
        "trapName": "Bickle Swap",
        "whyTempting": "Mentions knockouts.",
        "refutation": "Levy & Bechtel focus on circuit organization motifs, not single-molecule reduction."
      }
    }
  },
  {
    "id": "nrm-q162",
    "number": 162,
    "tier": "Basic",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Glennan’s Interactionist Mechanisms",
    "sourceAnchor": "Stuart Glennan (1996, 2002, 2017)",
    "stem": "How does Stuart Glennan’s characterization of a mechanism complement Machamer, Darden, and Craver (2000)?",
    "options": [
      "Glennan insists every biological mechanism must reduce to Newtonian gravity",
      "Glennan denies that mechanisms have interacting physical parts",
      "Glennan emphasizes a complex system producing a behavior through the interaction of parts governed by direct invariant change-relating causal generalizations (\"activities\" or interactions)",
      "Glennan coined the Mereological Fallacy against brain scans"
    ],
    "correctIndex": 2,
    "correctExplanation": "Alongside MDC (2000) and Bechtel–Abrahamsen (2005), Stuart Glennan pioneered the New Mechanist consensus, characterizing mechanisms as systems of interacting parts producing phenomena via invariant causal generalizations (later unified as Minimal Mechanism).",
    "teachingTakeaway": "Glennan, MDC, and Bechtel form the core triad of New Mechanistic Philosophy.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Physics Imperialism",
        "whyTempting": "Glennan discusses laws/generalizations.",
        "refutation": "Glennan explicitly defends higher-level invariant biological generalizations."
      },
      "1": {
        "trapName": "Direct Contradiction",
        "whyTempting": "None.",
        "refutation": "Interacting parts are the centerpiece of Glennan’s account."
      },
      "3": {
        "trapName": "Subfield 3 Attribution Error",
        "whyTempting": "Uses suite term.",
        "refutation": "Bennett & Hacker formulated the Mereological Fallacy."
      }
    }
  },
  {
    "id": "nrm-q163",
    "number": 163,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Spatial & Temporal Organization in Mechanisms",
    "sourceAnchor": "Carl F. Craver (2007), Ch. 4–5",
    "stem": "Why does Craver say a mere \"pile of biochemical parts\" in a test tube is NOT a biological mechanism even if every molecule is present?",
    "options": [
      "Because test tubes cannot satisfy Baker’s Cognitive Suicide",
      "Because molecules in test tubes violate chemistry",
      "Because mechanistic explanation depends crucially on *spatial* (compartmentalization, adjacency, orientation) and *temporal* (rates, ordering, refractory periods) organization among entities and activities",
      "Because mechanisms exist only when observed by fMRI scanners"
    ],
    "correctIndex": 2,
    "correctExplanation": "Grind up a synapse into a soup and every ion channel, vesicle, and SNARE protein is still present—yet neurotransmission vanishes because *organization* (active zones, membrane polarity, millisecond timing) is constitutive of the mechanism.",
    "teachingTakeaway": "Entities + activities + spatial/temporal organization = mechanism (a blender soup lacks organization!).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Subfield 1 Nonsense",
        "whyTempting": "Uses Baker.",
        "refutation": "Unrelated to pragmatic self-refutation."
      },
      "1": {
        "trapName": "Chemistry Error",
        "whyTempting": "None.",
        "refutation": "Test-tube biochemistry obeys chemistry completely."
      },
      "3": {
        "trapName": "Observer Dependence Myth",
        "whyTempting": "None.",
        "refutation": "Mechanisms operate independently of MRI observation."
      }
    }
  },
  {
    "id": "nrm-q164",
    "number": 164,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Woodward’s Four Conditions for Ideal Intervention",
    "sourceAnchor": "James Woodward, Making Things Happen (2003)",
    "stem": "In James Woodward’s interventionist account of causation, why must an ideal intervention *I* on variable *X* act as a \"switch\" overriding *X*’s ordinary upstream causes?",
    "options": [
      "To guarantee *X* and *Y* violate the speed of light",
      "To ensure *I* destroys the entire brain simultaneously",
      "To break confounding backdoor correlations so any observed change in *Y* can be attributed solely to the shift in *X* rather than a shared common cause *Z*",
      "To replace causal graphs with Wittgensteinian ordinary-language criteria"
    ],
    "correctIndex": 2,
    "correctExplanation": "If *Z* normally causes both *X* and *Y* (like barometer drop and storm), merely observing *X* and *Y* misleads; an ideal intervention *I* cuts off *Z*’s control over *X* and touches *Y* only via *X*, isolating true causal influence.",
    "teachingTakeaway": "Arrow-breaking (\"switch\" surgery) separates real causation from common-cause confounding.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Physics Absurdity",
        "whyTempting": "None.",
        "refutation": "Completely unrelated to relativity."
      },
      "1": {
        "trapName": "Wrecking Confusion",
        "whyTempting": "Sounds drastic.",
        "refutation": "Ideal interventions are surgically *precise*, never globally destructive."
      },
      "3": {
        "trapName": "Wittgenstein Mashup",
        "whyTempting": "Uses suite vocabulary.",
        "refutation": "Woodward’s causal graphs are formal scientific methodology, not ordinary-language grammar."
      }
    }
  },
  {
    "id": "nrm-q165",
    "number": 165,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Diagnosing a Sterile Epiphenomenon in Neuroscience",
    "sourceAnchor": "Carl F. Craver (2007), Ch. 4",
    "stem": "During silent reading, cerebral blood flow warms local tissue slightly AND triggers astrocytic glucose uptake, yet suppose an experiment shows cooling tissue by 0.2°C leaves reading speed/accuracy untouched while blocking excitatory AMPA receptors halts reading comprehension. How does Craver’s framework classify the 0.2°C temperature fluctuation?",
    "options": [
      "An etiological trigger preceding birth",
      "The primary constitutive mechanism of semantic comprehension",
      "A sterile (non-constitutive) metabolic byproduct: it responds top-down during reading, yet fails bottom-up manipulation",
      "A topological scale-free hub invariant"
    ],
    "correctIndex": 2,
    "correctExplanation": "Normal 0.2°C thermal fluctuation passes top-down co-variation (reading heats tissue) while failing surgical bottom-up influence (reversing the 0.2°C shift leaves reading untouched)—classifying it cleanly as a sterile correlate rather than a working component.",
    "teachingTakeaway": "Top-down co-variation without bottom-up causal difference = sterile byproduct.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Temporal Error",
        "whyTempting": "Uses \"etiological.\"",
        "refutation": "The heat occurs *simultaneously* during reading, not prior to birth."
      },
      "1": {
        "trapName": "Correlate Confusion",
        "whyTempting": "Co-varies reliably with reading.",
        "refutation": "Failing bottom-up perturbation disqualifies it as a working mechanism component."
      },
      "3": {
        "trapName": "Topological Misuse",
        "whyTempting": "Uses Subfield 2 term.",
        "refutation": "Temperature is a scalar thermodynamic variable, not a network graph invariant."
      }
    }
  },
  {
    "id": "nrm-q166",
    "number": 166,
    "tier": "Expert",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Connectomics vs. Neuromodulation (Marder & Bargmann)",
    "sourceAnchor": "Eve Marder (2012); Cornelia Bargmann (2012); Bechtel & Huang (2022)",
    "stem": "In whole-brain connectomics (e.g., *C. elegans* or the 2024 *Drosophila* FlyWire connectome), why do Eve Marder and Cornelia Bargmann warn that a complete structural wiring diagram (\"entities + synapses\") still underdetermines circuit behavior?",
    "options": [
      "Because circulating neuromodulators (serotonin, dopamine, neuropeptides) and non-linear ion-channel state variables dynamically reconfigure *effective* weights and functional circuits on the same fixed structural connectome",
      "Because connectomes prove neurons communicate solely via immaterial telepathy",
      "Because structural synapses do not physically exist in *Drosophila*",
      "Because topological explanations prohibit wiring diagrams"
    ],
    "correctIndex": 0,
    "correctExplanation": "Marder’s crab stomatogastric ganglion and Bargmann’s *C. elegans* studies show one anatomical wiring graph generates multiple distinct rhythms/behaviors depending on neuromodulatory state—requiring *dynamic* recomposition alongside structural connectomics.",
    "teachingTakeaway": "Wiring connectome ≠ dynamic circuit behavior: neuromodulators continuously retune the same structural graph.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Paranormal Distractor",
        "whyTempting": "None.",
        "refutation": "Neuromodulators are completely physical chemical ligands."
      },
      "2": {
        "trapName": "Empirical Falsehood",
        "whyTempting": "None.",
        "refutation": "The FlyWire whole-brain *Drosophila* connectome mapped over 50 million real chemical synapses."
      },
      "3": {
        "trapName": "Topological Inversion",
        "whyTempting": "Uses topology.",
        "refutation": "Topology explicitly relies on wiring graphs—the lesson is that *static* structure needs dynamic parameters."
      }
    }
  },
  {
    "id": "nrm-q167",
    "number": 167,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Bechtel’s Circadian Clock Exemplar",
    "sourceAnchor": "William Bechtel & Adele Abrahamsen (2010)",
    "stem": "What makes the mammalian/Drosophila circadian clock (*Per* and *Tim* gene-protein negative feedback loop) Bechtel’s paradigm showcase for Dynamic Mechanistic Explanation?",
    "options": [
      "Researchers first decomposed the molecular transcription-translation parts, then used non-linear delay-differential equations to *recompose* how negative feedback produces stable 24-hour oscillations",
      "Researchers discovered circadian rhythms obey Hempel’s exceptionless Newtonian laws without proteins",
      "Researchers proved circadian sleep rhythms are caused by Nagel’s semantic bridge laws",
      "Researchers eliminated all physical genes in favor of pure abstract topology"
    ],
    "correctIndex": 0,
    "correctExplanation": "Neither a static gene list nor disembodied sine waves explains circadian clocks alone; pairing decomposed molecular parts (*Per*, *Tim*, *Clock*, *Bmal1*) with mathematical feedback modeling explains *why* the mechanism oscillates every 24 hours.",
    "teachingTakeaway": "Circadian clocks unite decomposition (genes/proteins) with differential-equation recomposition (24-hr oscillation).",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hempelian Regression",
        "whyTempting": "24-hour period looks law-like.",
        "refutation": "Circadian clocks are biological feedback mechanisms, not fundamental universal physics laws."
      },
      "2": {
        "trapName": "Nagelian Mashup",
        "whyTempting": "Uses suite term.",
        "refutation": "Bridge laws do not generate biological oscillations."
      },
      "3": {
        "trapName": "Pure Topological Overreach",
        "whyTempting": "Feedback loops form a graph motif.",
        "refutation": "Exact 24-hour period requires quantitative degradation rates and kinetic delays alongside topology."
      }
    }
  },
  {
    "id": "nrm-q168",
    "number": 168,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Ontic vs. Epistemic Conceptions of Mechanism",
    "sourceAnchor": "Carl F. Craver (2007); William Bechtel (2008); Cory Wright (2012)",
    "stem": "What divides the *ontic* conception of mechanistic explanation (Craver) from the *epistemic* conception (Bechtel, Wright)?",
    "options": [
      "Ontic mechanists believe mechanisms exist only in software, while epistemic mechanists believe in Cartesian souls",
      "Ontic mechanists treat *world-side physical mechanisms themselves* as explanations; epistemic mechanists stress that explanations are *human cognitive representations/models* tailored for understanding",
      "Epistemic mechanists deny scientists ever build diagrams or equations",
      "Ontic mechanists endorse Baker’s Cognitive Suicide"
    ],
    "correctIndex": 1,
    "correctExplanation": "Craver’s ontic view says \"mechanisms in the world explain phenomena\" (models merely represent them), whereas Bechtel and Wright emphasize that *explanation* is an epistemic communicative achievement of cognitive agents using models and abstractions.",
    "teachingTakeaway": "Craver (ontic): physical things explain. Bechtel/Wright (epistemic): human models/descriptions explain.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Double Distortion",
        "whyTempting": "Plays on \"ontic\" and \"epistemic.\"",
        "refutation": "Both are physicalists studying biological tissue."
      },
      "2": {
        "trapName": "Total Inversion",
        "whyTempting": "Swaps claims.",
        "refutation": "Epistemic mechanists specifically center diagrams, equations, and cognitive representations!"
      },
      "3": {
        "trapName": "Subfield 1 Intrusion",
        "whyTempting": "Uses Baker.",
        "refutation": "Cognitive suicide concerns eliminative materialism, not ontic vs. epistemic mechanisms."
      }
    }
  },
  {
    "id": "nrm-q169",
    "number": 169,
    "tier": "Basic",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Why Neuroscientists Use Multiple Model Organisms",
    "sourceAnchor": "Carl F. Craver (2007); Jessica Bolker (2009)",
    "stem": "In Craver’s framework, why can studying squid giant axons or *Aplysia* synapses yield genuine mechanistic insights into human brains despite species differences?",
    "options": [
      "Because squid and humans have identical prefrontal cortex surface area",
      "Because shared evolutionary ancestry preserves homologous *entities and activities* (e.g., voltage-gated Na+/K+ channels, NMDA receptors) at lower mechanistic levels even when higher behavioral repertoires diverge",
      "Because Nagel proved all invertebrates obey human folk psychology",
      "Because model organisms are immune to causal interventions"
    ],
    "correctIndex": 1,
    "correctExplanation": "Evolutionary conservation of basic cellular entities and activities (ion channels, SNARE exocytosis, cAMP plasticity) makes lower-level schemas transferable across species within mosaic neuroscience.",
    "teachingTakeaway": "Conserved entities/activities explain why squid axons unlocked human action potentials.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Anatomical Absurdity",
        "whyTempting": "None.",
        "refutation": "Squid have no mammalian neocortex."
      },
      "2": {
        "trapName": "Folk Psychology Absurdity",
        "whyTempting": "None.",
        "refutation": "Nagel made no claims about squid folk psychology."
      },
      "3": {
        "trapName": "Inverted Fact",
        "whyTempting": "None.",
        "refutation": "Model organisms are chosen *precisely* for ease of experimental intervention."
      }
    }
  },
  {
    "id": "nrm-q170",
    "number": 170,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Functional Localization vs. Distributed Mechanisms",
    "sourceAnchor": "William Bechtel & Robert Richardson, Discovering Complexity (1993/2010)",
    "stem": "In Bechtel and Richardson’s *Discovering Complexity*, what heuristic failure occurs when neuroscientists assume strict \"one region = one whole psychological function\" (neo-phrenology)?",
    "options": [
      "They adopt topological explanations too early",
      "They mistake *structural localization* of an integrated sub-operation within a distributed interactive system for an isolated self-contained mini-mind",
      "They prove all cortical areas perform identical functions equally (extreme equipotentiality)",
      "They eliminate entities in favor of Hempel’s covering laws"
    ],
    "correctIndex": 1,
    "correctExplanation": "Bechtel & Richardson distinguish productive decomposition/localization as a *heuristic* from naive neo-phrenology: when systems are *integrated* via rich feedback, a localized area executes a specialized component operation only in partnership with a distributed network.",
    "teachingTakeaway": "Heuristic localization finds *component operations*, not self-contained mini-faculties.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Method Swap",
        "whyTempting": "Uses topology.",
        "refutation": "Neo-phrenology over-localizes into blobs rather than modeling global graph topology."
      },
      "2": {
        "trapName": "Lashley Extreme",
        "whyTempting": "Opposite classic error.",
        "refutation": "Bechtel & Richardson steer between extreme equipotentiality and naive phrenology."
      },
      "3": {
        "trapName": "Law Regression",
        "whyTempting": "Uses Hempel.",
        "refutation": "Over-localization is a mechanistic decomposition error, not Hempelian covering laws."
      }
    }
  },
  {
    "id": "nrm-q171",
    "number": 171,
    "tier": "Expert",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Constitutive Relevance vs. External Scaffolding (4E Interface)",
    "sourceAnchor": "Carl Craver (2007); Andy Clark (2008); David Kaplan (2012)",
    "stem": "How did David Kaplan (2012) apply Craver’s *Mutual Manipulability* criterion directly to resolve the Extended Mind (\"coupling–constitution fallacy\") debate?",
    "options": [
      "By using Poldrack’s Bayesian reverse inference on notebooks",
      "By declaring all external tools impossible to touch manually",
      "By proving Craver’s mechanisms exist only inside the pineal gland",
      "By proposing that an external tool (e.g., Otto’s notebook or epistemic Tetris rotation) counts as *constitutive* of a cognitive mechanism iff it passes bidirectional Mutual Manipulability with the whole cognitive task—rather than merely serving as one-way background input"
    ],
    "correctIndex": 3,
    "correctExplanation": "Kaplan (\"How to Demarcate the Boundaries of Cognition,\" *Journal of Philosophy*, 2012) imported Craver’s MM criterion into 4E cognition to distinguish genuine extended *constitutive* loops from Adams & Aizawa’s mere causal coupling.",
    "teachingTakeaway": "Kaplan (2012) bridges Suites 05 and 07: Craver’s Mutual Manipulability arbitrates Extended vs. Embedded Mind!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Subfield 3 Mashup",
        "whyTempting": "Uses Poldrack.",
        "refutation": "Reverse inference applies to neuroimaging activation priors, not Otto’s notebook."
      },
      "1": {
        "trapName": "Absurdity",
        "whyTempting": "None.",
        "refutation": "Notebooks and tools are trivially manipulable."
      },
      "2": {
        "trapName": "Cartesian Error",
        "whyTempting": "None.",
        "refutation": "Craver’s mechanisms span multi-level physical systems."
      }
    }
  },
  {
    "id": "nrm-q172",
    "number": 172,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Small-World Brain Networks (Watts–Strogatz / Bullmore–Sporns)",
    "sourceAnchor": "Ed Bullmore & Olaf Sporns (2009); Lauren Ross (2021)",
    "stem": "Why do network neuroscientists cite \"small-world\" topology (high local clustering combined with short global path length via long-range hubs) as a paradigmatic topological explanation?",
    "options": [
      "Because this graph geometry directly explains how brains balance segregated local specialization with rapid global integration while minimizing metabolic wiring cost—independent of fine ion-channel kinetics",
      "Because small-world networks prove the brain is physically smaller than a single neuron",
      "Because small-world metrics eliminate all physical neurons from anatomy",
      "Because small-world clustering obeys Baker’s Cognitive Suicide"
    ],
    "correctIndex": 0,
    "correctExplanation": "Bullmore & Sporns show small-world graph constraints account for the dual demand of metabolic wiring economy and fast global information transfer—a classic network/topological constraint explanation.",
    "teachingTakeaway": "Small-world topology explains metabolic efficiency + fast integration from graph geometry.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literal Size Pun",
        "whyTempting": "Plays on \"small.\"",
        "refutation": "\"Small-world\" means few steps (\"path length\") between nodes, not tiny physical volume."
      },
      "2": {
        "trapName": "Ontological Erasure Error",
        "whyTempting": "Overreads abstraction.",
        "refutation": "Nodes represent physical cortical regions or neurons."
      },
      "3": {
        "trapName": "Subfield 1 Nonsense",
        "whyTempting": "Uses Baker.",
        "refutation": "Unrelated to eliminative materialism."
      }
    }
  },
  {
    "id": "nrm-q173",
    "number": 173,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Inhibitory Activities in Mechanisms",
    "sourceAnchor": "MDC (2000); Carl Craver (2007)",
    "stem": "In MDC’s mechanistic ontology, can an *absence* or active *inhibition* (like GABAergic hyperpolarization preventing postsynaptic firing) count as a legitimate mechanistic activity?",
    "options": [
      "Yes, but only when detected via fMRI subtraction pure insertion",
      "No—mechanisms can only contain positive excitation pushing things forward",
      "No—inhibition is an immaterial Cartesian act outside physical causation",
      "Yes—active inhibitory clamping and gating are essential causal activities that shape rhythmic timing, contrast sharpening, and circuit selection"
    ],
    "correctIndex": 3,
    "correctExplanation": "Biological mechanisms rely heavily on inhibitory gating, disinhibition (inhibiting an inhibitor to release movement in basal ganglia!), and negative feedback—active biophysical processes mediated by Cl- influx and K+ channels.",
    "teachingTakeaway": "Inhibition and disinhibition are genuine productive mechanistic activities, not \"nothing happening.\"",
    "distractorAnalysis": {
      "0": {
        "trapName": "Modality Conflation",
        "whyTempting": "Uses fMRI terms.",
        "refutation": "Inhibitory synapses act on millisecond timescales independently of fMRI."
      },
      "1": {
        "trapName": "Excitatory Bias",
        "whyTempting": "Naive machine metaphors focus on pushing.",
        "refutation": "Brakes, gates, and GABAergic interneurons are foundational to neural computation."
      },
      "2": {
        "trapName": "Dualist Distortion",
        "whyTempting": "None.",
        "refutation": "GABA-A receptor chloride influx is thoroughly physical."
      }
    }
  },
  {
    "id": "nrm-q174",
    "number": 174,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Why Craver’s Levels Are *Non-Transitive* Across Separate Mechanisms",
    "sourceAnchor": "Carl F. Craver (2007), Ch. 5",
    "stem": "Suppose Component A is a working part of Circuit B, and Component C is a working part of Circuit D (where B and D do not contain one another). Under Craver’s account, what is true about comparing A and C across levels?",
    "options": [
      "A is automatically lower than C if A contains fewer atoms",
      "No level-ordering relation (\"higher\" or \"lower\") holds between A and C, because mechanistic levels are strictly defined within part-whole hierarchies of the *same* mechanism",
      "Both A and C reduce smoothly to C. A. Hooker’s T_I",
      "A and C violate Baumgartner–Gebharter fat-handedness"
    ],
    "correctIndex": 1,
    "correctExplanation": "Craver’s \"same-level\" and \"lower-level\" relations exist *only* inside a single nested mechanism hierarchy. Components in disjoint mechanisms cannot be ranked against each other on a global Oppenheim–Putnam ladder.",
    "teachingTakeaway": "Disjoint mechanisms = incomparable levels in Craver’s local hierarchy.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Oppenheim–Putnam Size Trap",
        "whyTempting": "Intuitive global size comparison.",
        "refutation": "Craver explicitly rejects spatial size or atom count as defining mechanistic levels."
      },
      "2": {
        "trapName": "Subfield 1 Mix-up",
        "whyTempting": "Uses Hooker.",
        "refutation": "Unrelated to part-whole level transitivity."
      },
      "3": {
        "trapName": "Subfield Error",
        "whyTempting": "Uses fat-handedness.",
        "refutation": "Fat-handedness concerns part-whole interventions *inside* one mechanism."
      }
    }
  },
  {
    "id": "nrm-q175",
    "number": 175,
    "tier": "Expert",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Neural Manifold Explanations vs. Single-Neuron Mechanisms",
    "sourceAnchor": "Juan Gallego et al. (2017); Mazen Chirimuuta (2018); Bechtel & Huang (2022)",
    "stem": "Recent motor-cortex research explains smooth arm reaching via low-dimensional rotational *neural population trajectories* on latent manifolds rather than fixed tuning curves of individual neurons. How do philosophers of neuroscience (e.g., Chirimuuta, Bechtel & Huang) classify these manifold explanations?",
    "options": [
      "As classical Nagelian bridge laws translating English verbs into spinal roots",
      "As proof that individual motor neurons play zero causal role in muscle movement",
      "As *dynamical/abstractive* or *computational-geometric* explanations operating at the collective population level—either extending Dynamic Mechanistic Explanation via state-space recomposition or challenging single-neuron mechanistic grain",
      "As Bennett & Hacker’s Mereological Fallacy proving motor cortex does not exist"
    ],
    "correctIndex": 2,
    "correctExplanation": "Latent manifold models (Churchland/Shenoy rotational dynamics) reveal collective neural invariants that persist even as single-neuron recordings drift over weeks—bridging Bechtel–Huang dynamical recomposition and Ross/Chirimuuta abstractive explanations.",
    "teachingTakeaway": "Population manifolds show collective dynamical geometry can stay stable even while individual neurons drift.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Nagelian Misfit",
        "whyTempting": "Uses Nagel.",
        "refutation": "Manifold ODEs are dynamical state-space geometry, not deductive bridge axioms."
      },
      "1": {
        "trapName": "Causal Erasure Error",
        "whyTempting": "Single neurons drift.",
        "refutation": "Manifold trajectories are literally *spanned by* population firing of physical neurons."
      },
      "3": {
        "trapName": "Mereological Distortion",
        "whyTempting": "Uses B&H.",
        "refutation": "B&H never deny motor cortex exists; they critique attributing person-level agency to it."
      }
    }
  },
  {
    "id": "nrm-q176",
    "number": 176,
    "tier": "Basic",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Bottom-Up vs. Top-Down Mechanistic Experiments",
    "sourceAnchor": "Carl F. Craver (2007), Ch. 4",
    "stem": "Which experimental manipulation represents a *bottom-up* test in Craver’s Mutual Manipulability table?",
    "options": [
      "Asking a participant to imagine playing tennis during resting-state MRI",
      "Placing a rodent in a novel spatial maze and recording newly elevated hippocampal LTP",
      "Training human participants on vocabulary flashcards while scanning BOLD fMRI",
      "Infusing an NMDA receptor antagonist (APV) into rodent hippocampus and observing impaired spatial water-maze learning"
    ],
    "correctIndex": 3,
    "correctExplanation": "Pharmacology/lesion/optogenetic manipulation of a lower-level component (NMDA receptors) while measuring whole-organism behavior (maze performance) is a canonical *bottom-up* test.",
    "teachingTakeaway": "Intervene on micro-part → measure macro-behavior = Bottom-Up. Drive macro-task → measure micro-part = Top-Down.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Top-Down Imagery",
        "whyTempting": "Task-driven MRI.",
        "refutation": "Mental imagery drives macro-cognition to observe brain response—top-down."
      },
      "1": {
        "trapName": "Top-Down Test",
        "whyTempting": "Part of the same Craver example!",
        "refutation": "Driving the behavioral task while recording cellular LTP is the *top-down* leg."
      },
      "2": {
        "trapName": "Top-Down Neuroimaging",
        "whyTempting": "Mentions fMRI.",
        "refutation": "Behavioral task driving brain signal is top-down (recording), not bottom-up."
      }
    }
  },
  {
    "id": "nrm-q177",
    "number": 177,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Why Craver Rejects Eliminative Imperialism",
    "sourceAnchor": "Carl F. Craver (2007), Ch. 5 & Ch. 7",
    "stem": "Why does Craver argue that cognitive/behavioral descriptions remain *indispensable* even after molecular mechanisms are mapped?",
    "options": [
      "Because molecules cannot interact causally without folk psychology",
      "Because cognitive terms obey Cartesian non-physical dualism",
      "Because higher-level phenomena (like spatial navigation or memory retrieval) *set the explanandum* and supply the functional/behavioral context that reveals what lower-level neural activities are actually *for*",
      "Because behavioral assays always have higher spatial resolution than microscopes"
    ],
    "correctIndex": 2,
    "correctExplanation": "Without the behavioral/cognitive phenomenon (\"navigating to a hidden platform\"), a hippocampal spike train or NMDA receptor opening is just unanchored physics; top-level phenomena individuate the mechanism and constrain component relevance.",
    "teachingTakeaway": "Top-level behavioral tasks define *what* the lower-level mechanism is a mechanism *for*.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Causal Absurdity",
        "whyTempting": "None.",
        "refutation": "Molecules interact fine physically; *explanatory relevance* requires system context."
      },
      "1": {
        "trapName": "Dualist Misread",
        "whyTempting": "Confuses anti-elimination with dualism.",
        "refutation": "Craver is a thoroughgoing physicalist mechanist."
      },
      "3": {
        "trapName": "Resolution Inversion",
        "whyTempting": "None.",
        "refutation": "Microscopes obviously have far higher spatial resolution than behavior."
      }
    }
  },
  {
    "id": "nrm-q178",
    "number": 178,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Mechanistic Kinds vs. Natural Kinds (Boyd’s HPC)",
    "sourceAnchor": "Richard Boyd (1991); Carl Craver (2009)",
    "stem": "How does Richard Boyd’s *Homeostatic Property Cluster* (HPC) theory of natural kinds support mechanistic neurobiology?",
    "options": [
      "It proves folk beliefs are HPC natural kinds untouched by neuroscience",
      "It demands every neural kind have a strictly necessary and sufficient single gene",
      "It replaces all biological kinds with Euclidean geometry",
      "It defines biological/neural kinds not by single exceptionless essences, but by recurring clusters of co-occurring properties stabilized by underlying causal mechanisms—fitting mosaic neuroscience cleanly"
    ],
    "correctIndex": 3,
    "correctExplanation": "HPC theory treats biological kinds (species, receptor subtypes, psychiatric or memory systems) as probabilistic clusters sustained by shared causal mechanisms—tolerant of biological variation without requiring Nagelian essences.",
    "teachingTakeaway": "HPC kinds = property clusters held together by underlying homeostatic mechanisms, not rigid essences.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Folk Immunity Error",
        "whyTempting": "Applies HPC wrongly.",
        "refutation": "Whether a folk concept maps onto an HPC mechanism is an empirical question."
      },
      "1": {
        "trapName": "Essentialist Inversion",
        "whyTempting": "Traditional natural kinds sought essences.",
        "refutation": "HPC specifically *replaces* strict essentialism with mechanistic clustering."
      },
      "2": {
        "trapName": "Geometric Fabrication",
        "whyTempting": "Uses \"geometry.\"",
        "refutation": "HPC is grounded in evolutionary and mechanistic biology."
      }
    }
  },
  {
    "id": "nrm-q179",
    "number": 179,
    "tier": "Expert",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Krickel’s Critique of Mutual Manipulability & Temporal Asymmetry",
    "sourceAnchor": "Beate Krickel (2018, The Mechanical World)",
    "stem": "What subtle problem did Beate Krickel (2018) identify regarding *temporal relations* in Craver’s Mutual Manipulability criterion?",
    "options": [
      "Because interventions take finite time, a causal intervention on *S*’s macro-phenomenon ψ at t1 affecting part X’s activity φ at t2 risks collapsing into a *diachronic causal chain* unless constitutive relata are carefully framed as spatiotemporal time-slices",
      "Because neurons operate backward in time violating thermodynamics",
      "Because Craver forbids any experiments lasting longer than one millisecond",
      "Because Krickel proved differential equations replace physical entities"
    ],
    "correctIndex": 0,
    "correctExplanation": "Krickel pointed out that while constitution is *synchronic* (simultaneous), Woodwardian causal interventions must act *before* their effects—requiring precise distinction between an episode’s temporal slices and whole-system properties.",
    "teachingTakeaway": "Krickel (2018): reconciling *simultaneous* constitution with *time-lagged* causal interventions requires slice precision.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Physics Nonsense",
        "whyTempting": "Mentions backward time.",
        "refutation": "Standard forward-in-time causation creates the tension with simultaneous constitution."
      },
      "2": {
        "trapName": "Arbitrary Rule",
        "whyTempting": "None.",
        "refutation": "Craver discusses multi-minute spatial learning and LTP."
      },
      "3": {
        "trapName": "Dynamicist Swap",
        "whyTempting": "Uses dynamicists.",
        "refutation": "Krickel defends New Mechanism by refining temporal constitutive slices."
      }
    }
  },
  {
    "id": "nrm-q180",
    "number": 180,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Mechanism Discovery Heuristics (Darden 2006)",
    "sourceAnchor": "Lindley Darden, Reasoning in Biological Discoveries (2006)",
    "stem": "In Lindley Darden’s account of mechanistic discovery, what is *\"forward vs. backward chaining\"*?",
    "options": [
      "Training deep neural networks with PyTorch backpropagation",
      "Reasoning from known setup entities/activities forward toward later steps—or from observed termination outcomes backward to predict missing intermediate components—to fill gaps in a mechanism schema",
      "Proving Nagelian bridge laws backward from ethics to physics",
      "Diagnosing Bennett & Hacker’s Mereological Fallacy using TMS"
    ],
    "correctIndex": 1,
    "correctExplanation": "Darden formalized how biologists discover missing links: starting from an initial trigger and asking what happens next (forward chaining), or from a final output and asking what immediately produced it (backward chaining).",
    "teachingTakeaway": "Darden’s discovery toolkit: chain forward from setup or backward from termination to fill black boxes.",
    "distractorAnalysis": {
      "0": {
        "trapName": "AI Backprop Pun",
        "whyTempting": "Contains \"backward.\"",
        "refutation": "Darden analyzes biological discovery reasoning, not gradient descent."
      },
      "2": {
        "trapName": "Nagelian Misfit",
        "whyTempting": "Uses Nagel.",
        "refutation": "Unrelated to bridge laws."
      },
      "3": {
        "trapName": "Subfield 3 Mashup",
        "whyTempting": "Uses B&H + TMS.",
        "refutation": "Completely unrelated to mereological grammar."
      }
    }
  },
  {
    "id": "nrm-q181",
    "number": 181,
    "tier": "Basic",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Comparing Nagel vs. Craver on Unity",
    "sourceAnchor": "Nagel (1961) vs. Craver (2007)",
    "stem": "How does Craver’s *mosaic unity* fundamentally differ from Nagel’s *reductive unity*?",
    "options": [
      "Nagel opposes physics while Craver embraces immaterial souls",
      "Nagel unifies via logical deduction from a single lowest fundamental theory; Craver unifies by assembling multi-field causal, spatial, and temporal constraints on shared mechanisms without collapsing upper fields",
      "Craver requires bridge laws while Nagel bans bridge laws",
      "Both hold that behavioral psychology is useless once molecular biology begins"
    ],
    "correctIndex": 1,
    "correctExplanation": "Nagelian unity is vertical-deductive (all theories derived downward); Craver’s mosaic unity is horizontal-and-vertical *mutual constraint* across autonomous disciplines investigating the same nested mechanisms.",
    "teachingTakeaway": "Nagel = vertical deductive collapse; Craver = multi-disciplinary mosaic constraints.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Total Fabrication",
        "whyTempting": "None.",
        "refutation": "Nagel modeled reduction directly on physics, and Craver is a physicalist."
      },
      "2": {
        "trapName": "Exact Inversion",
        "whyTempting": "Swaps thinkers.",
        "refutation": "Nagel *requires* bridge laws; Craver rejects Nagelian bridge laws."
      },
      "3": {
        "trapName": "Bickle Confusion",
        "whyTempting": "Describes Bickle.",
        "refutation": "Neither Nagel (retentive!) nor Craver (mosaic!) dismisses higher sciences as Bickle does."
      }
    }
  },
  {
    "id": "nrm-q182",
    "number": 182,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Povich’s Narrow Ontic Account of Mathematical Explanation",
    "sourceAnchor": "Mark Povich (2018, 2021)",
    "stem": "How does Mark Povich analyze putative \"distinctively mathematical\" or topological explanations in science (such as bridge paths or network degree limits)?",
    "options": [
      "He argues numbers float in a Platonic realm pushing cortical synapses directly",
      "He distinguishes genuine physical applications—which succeed because an abstract mathematical fact *ontically constrains* a physical instantiation of causal/mechanistic structure—from pure armchair mathematics",
      "He insists graph theory is completely false in biological systems",
      "He equates topological explanations with Bickle’s CREB knockouts"
    ],
    "correctIndex": 1,
    "correctExplanation": "Povich’s *Narrow Ontic Counterfactual* (NOC) account argues that mathematical/topological explanations in biology still hook onto real physical structures (\"weakly ontic\") rather than leaving physical mechanisms wholly behind.",
    "teachingTakeaway": "Povich bridges Ross/Huneman and Craver: mathematical constraints explain only when realized by physical structures.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Platonist Causal Nonsense",
        "whyTempting": "Misreads \"ontic.\"",
        "refutation": "Abstract numbers do not exert physical forces."
      },
      "2": {
        "trapName": "Empirical Denial",
        "whyTempting": "None.",
        "refutation": "Povich fully accepts biological network applications."
      },
      "3": {
        "trapName": "Bickle Mashup",
        "whyTempting": "Uses suite vocabulary.",
        "refutation": "CREB knockouts have nothing to do with mathematical-constraint debates."
      }
    }
  },
  {
    "id": "nrm-q183",
    "number": 183,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Mechanistic Role of Glia & Neurovascular Signals (Frontier)",
    "sourceAnchor": "Bechtel & Huang (2022); Contemporary Glial Neuroscience",
    "stem": "Recent findings show astrocytes regulate synaptic glutamate clearance, release gliotransmitters, and modulate local cortical oscillations. Within Craver’s framework, how are astrocytes reclassified?",
    "options": [
      "From passive metabolic \"glue\" (sterile structural background) to *constitutively relevant working components* if bidirectional Mutual Manipulability with circuit dynamics holds",
      "Into immaterial Cartesian minds",
      "Into Nagelian bridge laws bypassing neurons",
      "Into topological hubs devoid of biochemical entities"
    ],
    "correctIndex": 0,
    "correctExplanation": "Historically treated as inert passive support (\"glue\"), astrocytes that pass bidirectional perturbation tests (manipulating astrocytic Ca2+ alters circuit synchrony, and neural activity drives astrocytic signaling) move from background into the mechanism.",
    "teachingTakeaway": "MM isn’t static: new causal perturbations promoted glia from passive glue to active circuit components.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Dualist Nonsense",
        "whyTempting": "None.",
        "refutation": "Astrocytes are physical glial cells."
      },
      "2": {
        "trapName": "Nagelian Confusion",
        "whyTempting": "Uses Nagel.",
        "refutation": "Astrocytes are cellular entities, not logical bridge rules."
      },
      "3": {
        "trapName": "Substrate Erasure",
        "whyTempting": "Uses topology.",
        "refutation": "Astrocytic modulation depends directly on concrete biochemical transmitters and channels."
      }
    }
  },
  {
    "id": "nrm-q184",
    "number": 184,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Phenomenal vs. Mechanistic vs. Dynamical",
    "sourceAnchor": "William Bechtel & Linnea Huang (2022)",
    "stem": "Which research study best exemplifies *Dynamic Mechanistic Explanation* rather than a purely static mechanism or purely phenomenal model?",
    "options": [
      "Listing the weights of human brain regions from autopsy without measuring firing dynamics",
      "Mapping inhibitory parvalbumin interneurons + excitatory pyramidal cells into coupled Wilson–Cowan differential equations to explain how feedback delays generate 40 Hz gamma oscillations",
      "Plotting average reaction times across age groups without mentioning brain circuits",
      "Declaring that \"the frontal cortex believes\" using ordinary language"
    ],
    "correctIndex": 1,
    "correctExplanation": "Pairing identified neural cell types (PV interneurons, pyramidal cells) and synaptic operations with coupled Wilson–Cowan ODEs to explain rhythmic oscillation unites structural decomposition with dynamical recomposition.",
    "teachingTakeaway": "Wilson–Cowan E-I equations anchored in identified PV/pyramidal cell types = textbook Dynamic Mechanism.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Static Anatomy Only",
        "whyTempting": "Physical parts.",
        "refutation": "Autopsy weights contain zero activities and zero dynamical equations."
      },
      "2": {
        "trapName": "Phenomenal Model Only",
        "whyTempting": "Quantitative behavioral curve.",
        "refutation": "Without brain components, an RT curve is purely phenomenal."
      },
      "3": {
        "trapName": "Mereological Error",
        "whyTempting": "Uses Subfield 3.",
        "refutation": "Describes Bennett & Hacker’s fallacy, not DME."
      }
    }
  },
  {
    "id": "nrm-q185",
    "number": 185,
    "tier": "Expert",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Why Causal Sufficiency ≠ Constitutive Completeness",
    "sourceAnchor": "Carl Craver (2007); Lauren Ross (2021)",
    "stem": "Why can a researcher successfully identify a *causal pathway* from Stimulus S → Nerve N → Muscle M yet still lack a full *constitutive mechanistic* explanation of how N amplifies signal fidelity?",
    "options": [
      "Because causal pathways cannot contain physical neurons",
      "Because tracing an input–output etiological pathway treats N as a black box unless you also open N’s internal nested parts and activities",
      "Because amplification violates conservation of charge",
      "Because internal parts never belong to lower mechanistic levels"
    ],
    "correctIndex": 1,
    "correctExplanation": "In Craver’s framework, *looking around* (etiological antecedents/effects) is distinct from *looking down* (opening the black box to inspect nested constitutive components).",
    "teachingTakeaway": "Looking around = etiological pathway; looking inside = constitutive mechanism.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Absurdity",
        "whyTempting": "None.",
        "refutation": "Neural pathways explicitly consist of physical neurons."
      },
      "2": {
        "trapName": "Physics Nonsense",
        "whyTempting": "None.",
        "refutation": "Biological amplification draws metabolic ATP energy lawfully."
      },
      "3": {
        "trapName": "Level Inversion",
        "whyTempting": "Reverses Craver.",
        "refutation": "Internal working parts *define* lower mechanistic levels."
      }
    }
  },
  {
    "id": "nrm-q186",
    "number": 186,
    "tier": "Basic",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Three Key Thinkers of Dynamic & Topological Mechanism",
    "sourceAnchor": "Suite 07 Subfield 2 Core Synthesis",
    "stem": "Which pairing correctly links each Subfield 2 philosopher to their flagship concept?",
    "options": [
      "Carl Craver → Cognitive Suicide; William Bechtel → Nagel’s Bridge Laws; Lauren Ross → Mereological Fallacy",
      "Carl Craver → Mutual Manipulability; William Bechtel & Linnea Huang → Dynamic Mechanistic Recomposition; Lauren Ross / Philippe Huneman → Topological/Network Explanations",
      "Philippe Huneman → Ruthless CREB Reduction; Carl Craver → Pure Insertion; Linnea Huang → Reverse Inference",
      "William Bechtel → Hempelian Covering Laws; Carl Craver → Global Size Layers; Lauren Ross → Phlogiston Elimination"
    ],
    "correctIndex": 1,
    "correctExplanation": "Craver developed Mutual Manipulability and local levels (2007); Bechtel, Abrahamsen & Huang developed Dynamic Mechanistic Explanation and recomposition; Huneman and Ross developed topological/network challenges to strict mechanism.",
    "teachingTakeaway": "Craver = MM & mosaic; Bechtel–Huang = dynamic recomposition; Ross/Huneman = topology.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Cross-Subfield Scramble A",
        "whyTempting": "Lists real names and real terms.",
        "refutation": "Cognitive suicide (Baker), bridge laws (Nagel), and mereological fallacy (B&H) belong to other subfields/thinkers."
      },
      "2": {
        "trapName": "Cross-Subfield Scramble B",
        "whyTempting": "Lists real terms.",
        "refutation": "CREB reduction (Bickle), pure insertion (Friston), and reverse inference (Poldrack) are misassigned."
      },
      "3": {
        "trapName": "Opposition Inversion",
        "whyTempting": "Pairs thinkers with what they *reject*.",
        "refutation": "Bechtel rejects Hempelian covering laws and Craver rejects global Oppenheim–Putnam size layers!"
      }
    }
  },
  {
    "id": "nrm-q187",
    "number": 187,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Cross-Level Integration vs. \"Black-Box\" Skipping",
    "sourceAnchor": "Carl Craver (2007), Ch. 6–7",
    "stem": "In Craver’s study of Long-Term Potentiation (LTP) and spatial memory, why is simply finding an anatomical correlation between CA1 NMDA receptors and Morris water-maze escape latency insufficient without intermediate levels?",
    "options": [
      "Because Craver forbids any molecular study of memory",
      "Because Morris water mazes are only valid for studying human language",
      "Because NMDA receptors are located in the cerebellum rather than hippocampus",
      "Because without showing how NMDA Ca2+ influx alters synaptic weight, how synaptic plasticity reshapes hippocampal place-cell ensembles, and how ensemble maps guide navigation, the mechanistic chain contains unbridged explanatory gaps"
    ],
    "correctIndex": 3,
    "correctExplanation": "Craver’s Ch. 6–7 centerpiece shows spatial memory requires spanning *four* interlocked levels—behavioral maze navigation, hippocampal place-cell circuits, synaptic LTP, and NMDA/AMPA molecular dynamics—each constraining the next.",
    "teachingTakeaway": "Memory explanation spans Behavioral → Circuit/Place-cell → Synaptic LTP → Molecular NMDA without skipping links.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Anti-Molecular Myth",
        "whyTempting": "Contrasts Craver with Bickle.",
        "refutation": "Craver celebrates molecular NMDA findings as *essential* lower tiles of the mosaic."
      },
      "1": {
        "trapName": "Species Error",
        "whyTempting": "None.",
        "refutation": "Morris water maze is a classic rodent spatial memory task."
      },
      "2": {
        "trapName": "Anatomical Error",
        "whyTempting": "None.",
        "refutation": "Hippocampal CA1/CA3 NMDA receptors are textbook LTP substrates."
      }
    }
  },
  {
    "id": "nrm-q188",
    "number": 188,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Causal vs. Constitutive Interventions in Labs",
    "sourceAnchor": "Carl Craver (2007); James Woodward (2003)",
    "stem": "In an experiment, stimulating the auditory nerve causes a reflex blink 40 milliseconds later, whereas blocking cochlear hair-cell mechanotransduction *during* tone presentation eliminates auditory sensation concurrently. Which intervention probes an *etiological cause* vs. a *constitutive mechanism*?",
    "options": [
      "Auditory nerve stimulation → blink tests an upstream *etiological* pathway; hair-cell blocking during hearing probes a *constitutive* component of auditory transduction",
      "Both probe purely non-causal topological graphs",
      "Hair-cell blocking probes an antecedent cause from infancy",
      "Neither intervention tells us anything causal"
    ],
    "correctIndex": 0,
    "correctExplanation": "Triggering an upstream input to produce a downstream delayed reflex tracks diachronic etiological causation; perturbing an internal component *inside* and *during* sensory transduction tests constitutive membership.",
    "teachingTakeaway": "Upstream input triggering later output = etiological; perturbing nested component during phenomenon = constitutive.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Topological Misread",
        "whyTempting": "None.",
        "refutation": "Both are concrete causal manipulations of biological tissues."
      },
      "2": {
        "trapName": "Timing Error",
        "whyTempting": "Confuses developmental effects.",
        "refutation": "Acute hair-cell blocking *during* tone presentation tests simultaneous transduction."
      },
      "3": {
        "trapName": "Skeptical Nonsense",
        "whyTempting": "None.",
        "refutation": "Interventions are the gold standard for causal inference."
      }
    }
  },
  {
    "id": "nrm-q189",
    "number": 189,
    "tier": "Expert",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Mechanistic Interpretability in AI as \"Craverian Neuroscience\"",
    "sourceAnchor": "Chris Olah (2022); Geiger et al. (Causal Abstraction, 2021); Craver (2007)",
    "stem": "Why do philosophers of AI compare *activation patching* and *causal scrubbing* in mechanistic interpretability of LLMs directly to Craver’s interventionist methodology?",
    "options": [
      "Because LLM weights obey Bennett & Hacker’s Wittgensteinian grammar",
      "Because LLMs exhibit BOLD hemodynamic blood-oxygen lag of 5 seconds",
      "Because researchers test whether an attention head or MLP feature is *constitutively relevant* to a task (not merely correlated!) by surgically intervening on its activations and verifying bidirectional task alignment",
      "Because causal scrubbing proves Transformers run on molecular CREB"
    ],
    "correctIndex": 2,
    "correctExplanation": "Activation patching (swapping internal Transformer activations from clean to corrupted runs and checking behavior recovery) implements Woodwardian/Craverian interventional testing directly inside artificial neural circuits—separating true working circuits from correlated attention noise.",
    "teachingTakeaway": "Activation patching in AI interpretability = idealized Woodwardian/Craverian intervention without fat-handed surgical noise!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Mereological Swap",
        "whyTempting": "B&H actually critique anthropomorphic AI language too!",
        "refutation": "Causal scrubbing is an *interventionist circuit method*, not ordinary-language conceptual analysis."
      },
      "1": {
        "trapName": "Biological Proxy Mashup",
        "whyTempting": "Uses fMRI terms.",
        "refutation": "Transformers have no vasculature or BOLD lag."
      },
      "3": {
        "trapName": "Hardware Absurdity",
        "whyTempting": "None.",
        "refutation": "Silicon matrices use floating-point weights, not CREB."
      }
    }
  },
  {
    "id": "nrm-q190",
    "number": 190,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Broken Mechanisms & Pathology (Darden / Craver)",
    "sourceAnchor": "Lindley Darden (2006); Carl Craver (2007)",
    "stem": "How do *malfunctioning* or broken mechanisms (such as Parkinsonian dopaminergic loss in substantia nigra causing bradykinesia) help neuroscientists map *normal* mechanisms?",
    "options": [
      "By turning mechanisms into Hempel’s exceptionless physical laws",
      "By proving healthy mechanisms have no physical entities",
      "By eliminating the need for top-down behavioral testing",
      "By acting as natural loss-of-function interventions that reveal which components’ absence disrupts downstream basal-ganglia disinhibition"
    ],
    "correctIndex": 3,
    "correctExplanation": "Pathology functions like a natural bottom-up lesion experiment: observing how losing a single component (nigrostriatal dopamine) breaks motor initiation exposes the normal balancing role of direct and indirect basal ganglia loops.",
    "teachingTakeaway": "Natural lesions (\"experiments of nature\") expose normal component roles via loss-of-function contrast.",
    "distractorAnalysis": {
      "0": {
        "trapName": "D-N Error",
        "whyTempting": "Uses Hempel.",
        "refutation": "Broken mechanisms undermine exceptionless universal laws rather than proving them."
      },
      "1": {
        "trapName": "Entity Denial",
        "whyTempting": "None.",
        "refutation": "Pathology specifically highlights the *physical entity* that degenerated."
      },
      "2": {
        "trapName": "Behavioral Dismissal",
        "whyTempting": "Focuses on neurology.",
        "refutation": "Diagnosing bradykinesia still requires behavioral motor assessment."
      }
    }
  },
  {
    "id": "nrm-q191",
    "number": 191,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Mechanisms Without Rigid Localization: Distributed Attractors",
    "sourceAnchor": "Bechtel & Richardson (2010); Bechtel & Huang (2022)",
    "stem": "When a neural network enters a *non-linearly integrated* regime where every neuron’s response depends continuously on feedback from every other neuron, what happens to Bechtel and Richardson’s decomposition heuristic?",
    "options": [
      "All physical neurons dissolve into immaterial substance",
      "Pure modular localization breaks down, forcing researchers to shift toward *dynamical recomposition* and *network/attractor analysis* across the coupled ensemble",
      "Neuroscience returns immediately to Nagel’s 1961 bridge-law axioms",
      "No differential equations can ever describe integrated feedback"
    ],
    "correctIndex": 1,
    "correctExplanation": "In *Discovering Complexity*, Bechtel & Richardson explicitly show that heuristic decomposition eventually uncovers limits when systems are densely integrated—demanding dynamical systems recomposition and network modeling.",
    "teachingTakeaway": "Dense recurrent integration hits the limit of neat modular boxes → switch to dynamical recomposition.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Dualist Leap",
        "whyTempting": "None.",
        "refutation": "Dense coupling is purely physical."
      },
      "2": {
        "trapName": "Nagelian Regression",
        "whyTempting": "Uses Nagel.",
        "refutation": "Dense non-linear integration makes deductive Nagelian bridge laws *harder*, not easier."
      },
      "3": {
        "trapName": "Mathematical Falsehood",
        "whyTempting": "Confuses \"non-linear\" with \"un-modellable.\"",
        "refutation": "Coupled ODEs and attractor portraits are specifically built for non-linear feedback."
      }
    }
  },
  {
    "id": "nrm-q192",
    "number": 192,
    "tier": "Basic",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Dualism of Entities and Activities",
    "sourceAnchor": "Machamer, Darden & Craver (2000)",
    "stem": "Why did Machamer, Darden, and Craver insist on *both* \"entities\" AND \"activities\" rather than just static lists of biological parts?",
    "options": [
      "Because activities occur outside space and time",
      "Because \"entities\" mean physical atoms while \"activities\" mean Cartesian immaterial souls",
      "Because MDC wanted to preserve Hempel’s universal physics axioms",
      "Because structural parts alone sit inert unless you specify *what they do*—the causal verbs (binding, cleaving, depolarizing, diffusing) that actually produce change"
    ],
    "correctIndex": 3,
    "correctExplanation": "MDC rejected pure substantialism (just listing parts) and pure process-only ontology: you need concrete actors (entities like voltage-gated channels) *and* their causal doings (activities like conformational opening and ion flux).",
    "teachingTakeaway": "No entities → nothing acts; no activities → nothing happens.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Platonic Confusion",
        "whyTempting": "Treats verbs abstractly.",
        "refutation": "Activities happen in concrete physical spacetime."
      },
      "1": {
        "trapName": "Dualism Pun",
        "whyTempting": "Prompt mentions \"dualism\" (ontic dualism of entities + activities).",
        "refutation": "MDC’s dualism is *entities + activities*, both 100% physical—never Cartesian mind-body dualism!"
      },
      "2": {
        "trapName": "Hempelian Reversal",
        "whyTempting": "Uses Hempel.",
        "refutation": "MDC replace Hempelian laws with productive activities."
      }
    }
  },
  {
    "id": "nrm-q193",
    "number": 193,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Mechanistic Continuity & Productive Gaps",
    "sourceAnchor": "Machamer, Darden & Craver (2000)",
    "stem": "What does MDC’s requirement of *\"productive continuity\"* demand from a complete mechanism schema?",
    "options": [
      "All stages must be observable directly with the naked eye",
      "Every neuron must fire continuously without refractory periods",
      "Every mechanism must run backward and forward symmetrically like Newtonian gravity",
      "There must be no unexplained magic leaps between stages—each step’s active termination must hand off directly into the next stage’s setup conditions"
    ],
    "correctIndex": 3,
    "correctExplanation": "Productive continuity means showing unbroken causal handoffs from setup to termination (e.g., depolarization → Ca2+ channel opening → Ca2+ influx → synaptotagmin binding → vesicle fusion), without unbridged gaps.",
    "teachingTakeaway": "Productive continuity = no \"and then a miracle occurs\" gaps between mechanism stages.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Visibility Myth",
        "whyTempting": "None.",
        "refutation": "Molecular mechanisms are sub-microscopic."
      },
      "1": {
        "trapName": "Physiological Falsehood",
        "whyTempting": "Confuses \"continuity\" with continuous firing.",
        "refutation": "Refractory periods are part of the causal timing of action potentials."
      },
      "2": {
        "trapName": "Time-Reversal Error",
        "whyTempting": "Draws on physics symmetry.",
        "refutation": "Biological mechanisms are thermodynamically irreversible and causally asymmetric."
      }
    }
  },
  {
    "id": "nrm-q194",
    "number": 194,
    "tier": "Expert",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Topological vs. Dynamical Explanations (Ross & Huneman)",
    "sourceAnchor": "Lauren Ross (2021); Philippe Huneman (2018)",
    "stem": "Why might a network neuroscientist claim that *both* Craverian linear mechanisms AND Bechtel–Huang dynamical recompositions still miss something captured by a *topological* explanation?",
    "options": [
      "Because topological explanations rely exclusively on Wittgensteinian criteria",
      "Because graph theory uses no numbers or mathematical relations",
      "Because Bechtel and Huang reject all feedback loops in biology",
      "Because neither specifies *why* a graph-theoretic theorem (e.g., scale-free hub fragility or shortest-path bounds) holds identically across systems with radically different local kinetic equations and physical parts"
    ],
    "correctIndex": 3,
    "correctExplanation": "Even Dynamical Mechanistic Explanation ties ODE parameters to specific concrete biological parts; Huneman and Ross show topological theorems generalize *across* distinct physical substrates and diverse local kinetic laws.",
    "teachingTakeaway": "DME still binds kinetics to specific parts; topology abstracts *above* both parts and local kinetic laws.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Subfield 3 Swap",
        "whyTempting": "Uses Wittgenstein.",
        "refutation": "Graph invariants are mathematical, not ordinary-language criteria."
      },
      "1": {
        "trapName": "Math Denial",
        "whyTempting": "None.",
        "refutation": "Graph topology is pure applied mathematics."
      },
      "2": {
        "trapName": "Exact Inversion",
        "whyTempting": "Swaps Bechtel’s thesis.",
        "refutation": "Feedback loops are the centerpiece of Bechtel & Huang’s DME."
      }
    }
  },
  {
    "id": "nrm-q195",
    "number": 195,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Mechanistic vs. Teleological/Functional Explanation",
    "sourceAnchor": "Carl F. Craver (2007), Ch. 5; William Bechtel (2008)",
    "stem": "In Craver’s framework, what does *\"looking up\"* (situating a mechanism inside a larger containing system) contribute that *\"looking down\"* (decomposing into parts) cannot?",
    "options": [
      "Looking up derives physics laws from sociology via Nagel",
      "Looking up proves the mind floats outside physical space",
      "Looking up identifies the *contextual role or function* of the mechanism within the organism’s behavior—revealing why that mechanism’s output matters and which variables count as relevant phenomenon ψ",
      "Looking up eliminates all lower-level entities from biology"
    ],
    "correctIndex": 2,
    "correctExplanation": "Craver’s tripartite explanatory perspective looks *down* (constitutive parts), *around* (etiological timing), and *up* (contextual functional role in the higher-level system—e.g., what hippocampal LTP does for rodent spatial navigation).",
    "teachingTakeaway": "Craver’s 3 gazes: Look Down (parts) + Look Around (triggers) + Look Up (systemic role).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Nagelian Reversal",
        "whyTempting": "Uses Nagel.",
        "refutation": "Role-contextualizing is functional/mechanistic, not deductive reduction."
      },
      "1": {
        "trapName": "Dualist Distortion",
        "whyTempting": "Reads \"up\" spiritually.",
        "refutation": "Looking up moves to the larger *physical* organism–environment system."
      },
      "3": {
        "trapName": "Top-Down Elimination",
        "whyTempting": "None.",
        "refutation": "Looking up integrates rather than erases lower components."
      }
    }
  },
  {
    "id": "nrm-q196",
    "number": 196,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Inter-Level vs. Intra-Level Interventions",
    "sourceAnchor": "Carl Craver (2007); Michael Baumgartner (2013)",
    "stem": "When an experimenter stimulates V1 orientation neurons optogenetically and records an immediate change in V4 downstream firing, is this testing an *intra-level causal link* or an *inter-level constitutive link*?",
    "options": [
      "Proof that V1 and V4 obey Nagel’s thermodynamic bridge laws",
      "Purely a non-causal Wittgensteinian grammatical convention",
      "A fat-handed top-down intervention on the whole human person’s phenomenology",
      "An *intra-level* (etiological/pathway) causal link between two distinct cortical regions—though both V1 and V4 may simultaneously sit as components inside a larger visual-recognition mechanism"
    ],
    "correctIndex": 3,
    "correctExplanation": "V1 and V4 are spatially disjoint cortical areas interacting sequentially (V1 → V4): stimulating V1 to measure V4 tests horizontal *causal* connectivity, whereas testing how V1+V4 jointly compose whole-animal visual discrimination is constitutive.",
    "teachingTakeaway": "Area A → Area B (disjoint parts) = horizontal causal link; Part A inside Whole S = vertical constitutive link.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Nagel Mashup",
        "whyTempting": "Uses Nagel.",
        "refutation": "Cortical projections are anatomical circuits, not thermodynamic bridge laws."
      },
      "1": {
        "trapName": "Subfield 3 Misfit",
        "whyTempting": "Uses Wittgenstein.",
        "refutation": "Optogenetic stimulation tests physical circuit causality, not linguistic grammar."
      },
      "2": {
        "trapName": "Direction Error",
        "whyTempting": "Mentions fat-handedness.",
        "refutation": "Targeting V1 directly is a bottom-up/horizontal perturbation, not top-down whole-system clamping."
      }
    }
  },
  {
    "id": "nrm-q197",
    "number": 197,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Why \"Correlation Is Not Constitutive Relevance\"",
    "sourceAnchor": "Carl Craver (2007), Ch. 4",
    "stem": "Suppose two distinct brain rhythms—say, nasal respiratory sniffing (2 Hz) and hippocampal theta (7 Hz)—frequently synchronize during exploration. Why can’t correlation alone prove one *constitutes* the other?",
    "options": [
      "Because shared upstream pacing, arousal, or rhythmic entrainment correlates distinct systems without either being a spatially contained, mutually manipulable working part of the other",
      "Because correlations never exist above 1 Hz in living mammals",
      "Because constitutive relevance forbids any quantitative statistics",
      "Because synchronized rhythms violate Poldrack’s BOLD proxy"
    ],
    "correctIndex": 0,
    "correctExplanation": "Mutual co-variation can stem from common upstream pacing (e.g., brainstem arousal or sensory sampling) or coupled oscillators; proving constitutive membership requires containment plus bidirectional interventional tests.",
    "teachingTakeaway": "Synchrony ≠ part-whole constitution: common drivers correlate disjoint circuits constantly.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Physiological Falsehood",
        "whyTempting": "None.",
        "refutation": "Brain rhythms routinely span 1–100+ Hz."
      },
      "2": {
        "trapName": "Anti-Stats Myth",
        "whyTempting": "Contrasts mechanisms with statistics.",
        "refutation": "Intervention experiments rely heavily on statistical comparison."
      },
      "3": {
        "trapName": "Modality Mashup",
        "whyTempting": "Uses Poldrack/BOLD.",
        "refutation": "Electrophysiological LFP rhythms are distinct from BOLD hemodynamics."
      }
    }
  },
  {
    "id": "nrm-q198",
    "number": 198,
    "tier": "Basic",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Role of Diagrams in Mechanistic Science",
    "sourceAnchor": "William Bechtel & Adele Abrahamsen (2005); MDC (2000)",
    "stem": "Why do Bechtel and Abrahamsen emphasize *mechanistic diagrams* (boxes, spatial layouts, arrows) rather than purely linguistic covering-law syllogisms?",
    "options": [
      "Because Hempel forbade scientists from drawing figures",
      "Because diagrams replace the need for experiments altogether",
      "Because biological molecules cannot be named in English words",
      "Because diagrams simultaneously represent spatial adjacency, structural geometry, and parallel causal flows that linear prose sentences struggle to convey"
    ],
    "correctIndex": 3,
    "correctExplanation": "Bechtel & Abrahamsen highlight how diagrams exploit visuospatial cognition to depict parallel, branching, and cyclical spatial-temporal organization far better than linear deductive text.",
    "teachingTakeaway": "Mechanistic diagrams encode parallel spatial + causal layout that linear text hides.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Historical Fabrication",
        "whyTempting": "Mentions Hempel.",
        "refutation": "Hempel focused on logical *reconstruction* of scientific explanation, not banning figures."
      },
      "1": {
        "trapName": "Armchair Distortion",
        "whyTempting": "None.",
        "refutation": "Diagrams summarize experimental discoveries and guide new perturbations."
      },
      "2": {
        "trapName": "Linguistic Nonsense",
        "whyTempting": "None.",
        "refutation": "Molecules obviously have standard chemical names."
      }
    }
  },
  {
    "id": "nrm-q199",
    "number": 199,
    "tier": "Expert",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Romero’s Challenge to \"Mutual Manipulability\" via Compensation",
    "sourceAnchor": "Felipe Romero (2015, \"Why There Isn’t Any Inter-Level Causation in Mechanisms\")",
    "stem": "Besides fat-handedness, what empirical/experimental difficulty complicates applying Mutual Manipulability in *robust, redundant biological networks*?",
    "options": [
      "Compensation guarantees that every neuron performs every function identically",
      "Redundant networks contain zero physical parts",
      "Backup pathways automatically convert mechanisms into Cartesian dualism",
      "Biological degeneracy and parallel backup pathways allow a genuine constitutive part X to fail a naive single-target bottom-up intervention because backup component Y dynamically compensates to keep ψ constant"
    ],
    "correctIndex": 3,
    "correctExplanation": "If two parallel pathways redundantly support behavior ψ, knocking out X alone leaves ψ unchanged (false negative under naive bottom-up tests), requiring multi-node perturbations or acute optogenetic silencing before compensation kicks in.",
    "teachingTakeaway": "Redundancy/compensation masks real parts under single-node lesions → need combinatorial or ultra-fast perturbations.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Equipotentiality Error",
        "whyTempting": "Overstates redundancy.",
        "refutation": "Redundancy involves specific degenerate backup circuits, not uniform equipotentiality."
      },
      "1": {
        "trapName": "Contradiction",
        "whyTempting": "None.",
        "refutation": "Redundancy literally requires *multiple* physical parts."
      },
      "2": {
        "trapName": "Dualist Leap",
        "whyTempting": "None.",
        "refutation": "Redundancy is pure physical systems engineering."
      }
    }
  },
  {
    "id": "nrm-q200",
    "number": 200,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Mechanistic vs. Functional Analysis (Cummins)",
    "sourceAnchor": "Robert Cummins (1975); Carl Craver (2007)",
    "stem": "How does Craver’s mechanistic explanation improve upon Robert Cummins’s (1975) classic *functional analysis* (\"decomposing a capacity into sub-capacities\")?",
    "options": [
      "By replacing anatomy with Hempel’s universal laws",
      "By eliminating all functional capacities in favor of phlogiston",
      "By insisting that software programs cannot run on computers",
      "By anchoring functional sub-capacities in concrete *spatial-temporal physical entities and causal activities* testable via Mutual Manipulability—preventing purely abstract software-box diagrams detached from brain anatomy"
    ],
    "correctIndex": 3,
    "correctExplanation": "Cummins’s functional analysis decomposes capacities into abstract sub-routines (allowing \"boxology\" without neural constraints); Craver grounds decomposition in physical entities, activities, and interventional verification.",
    "teachingTakeaway": "Cummins = abstract sub-capacity boxes; Craver = physically grounded, manipulable entities & activities.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Hempelian Swap",
        "whyTempting": "Uses Hempel.",
        "refutation": "Craver explicitly rejects Hempelian covering laws."
      },
      "1": {
        "trapName": "Eliminativist Mashup",
        "whyTempting": "Uses phlogiston.",
        "refutation": "Craver preserves functional capacities within mosaic unity."
      },
      "2": {
        "trapName": "Computing Nonsense",
        "whyTempting": "None.",
        "refutation": "Craver distinguishes physical neural mechanism schemas from unconstrained software boxology."
      }
    }
  },
  {
    "id": "nrm-q201",
    "number": 201,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Bottom-Up vs. Top-Down Constraints in Mosaic Unity",
    "sourceAnchor": "Carl F. Craver (2007), Ch. 7",
    "stem": "How do higher-level psychological findings *constrain* lower-level cellular hypotheses inside Craver’s Mosaic Unity?",
    "options": [
      "Higher-level findings impose Nagelian biconditionals on quarks",
      "Psychologists dictate which chemical elements neuroscientists are allowed to discover",
      "Behavioral tasks replace microscopes in molecular biology",
      "Behavioral timing, double dissociations, and cognitive capacity limits rule out cellular mechanisms that operate on the wrong timescale (e.g., hours-long transcription cannot explain 150ms perceptual recognition)"
    ],
    "correctIndex": 3,
    "correctExplanation": "If behavior shows rapid 150ms visual recognition, any proposed neural mechanism relying on 2-hour CREB transcription is immediately ruled out for *recognition* (though valid for *long-term consolidation*)—a hard top-down temporal constraint.",
    "teachingTakeaway": "Behavioral timescales and dissociations veto physically mismatched lower-level mechanism candidates.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Nagelian Hyperbole",
        "whyTempting": "Uses Nagel + quarks.",
        "refutation": "Craver works with local mechanistic levels, not quark bridge laws."
      },
      "1": {
        "trapName": "Authoritarian Caricature",
        "whyTempting": "Misreads \"constrain.\"",
        "refutation": "Empirical constraint means narrowing causal hypotheses, not political censorship."
      },
      "2": {
        "trapName": "Instrument Replacement",
        "whyTempting": "None.",
        "refutation": "Mosaic unity combines both behavioral tasks and microscopes."
      }
    }
  },
  {
    "id": "nrm-q202",
    "number": 202,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Mechanistic vs. Developmental Explanations",
    "sourceAnchor": "Lindley Darden (2006); Carl Craver (2007)",
    "stem": "How does explaining *how an adult cortical circuit runs* differ from explaining *how that circuit formed in the embryo*?",
    "options": [
      "Developmental biology falls completely outside mechanistic philosophy",
      "Embryonic brains contain no physical entities or activities",
      "Adult brains operate via Nagel’s laws while embryos operate via topological bridges",
      "Adult operation is a *synchronic/operative mechanism* (setup → active signal processing), whereas embryonic wiring is a *developmental mechanism* whose termination condition produces the adult mechanism’s setup architecture"
    ],
    "correctIndex": 3,
    "correctExplanation": "Darden and Craver show mechanisms chain across timescales: developmental mechanisms (axon guidance, synaptic pruning) terminate by building the structural setup conditions of mature perceptual/motor mechanisms.",
    "teachingTakeaway": "Developmental mechanisms terminate by assembling the *setup architecture* of adult operational mechanisms.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Scope Error",
        "whyTempting": "None.",
        "refutation": "Evo-devo and molecular embryology are major triumphs of New Mechanist philosophy."
      },
      "1": {
        "trapName": "Biological Falsehood",
        "whyTempting": "None.",
        "refutation": "Morphogens, growth cones, and guidance cues are classic entities + activities."
      },
      "2": {
        "trapName": "Theory Salad",
        "whyTempting": "Uses suite terms.",
        "refutation": "Both adult and developmental neurobiology yield mechanistic explanations."
      }
    }
  },
  {
    "id": "nrm-q203",
    "number": 203,
    "tier": "Expert",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Non-Linear Thresholds & Tipping Points in Seizure Models",
    "sourceAnchor": "Bechtel & Huang (2022); Jirsa et al. (Epileptor model)",
    "stem": "In computational neurology, why do bifurcation/dynamical models (e.g., \"Epileptor\" models) pair with cellular channel mechanisms to explain epileptic seizure onset?",
    "options": [
      "Because slow extracellular ion accumulation pushes coupled excitatory–inhibitory loops across a *non-linear mathematical bifurcation*, explaining the sudden qualitative transition to synchronized bursting that a static parts list cannot predict",
      "Because seizures prove brains have immaterial souls triggering electrical storms",
      "Because bifurcation theory eliminates ion channels from physical ontology",
      "Because seizures obey Hempel’s linear deductive logic"
    ],
    "correctIndex": 0,
    "correctExplanation": "Neither listing ion channels alone nor purely disembodied math explains epilepsy as deeply as Dynamic Mechanistic Explanation: cellular ionic shifts drive coupled neural populations across a bifurcation tipping point into seizure oscillation.",
    "teachingTakeaway": "Sudden seizure onset = cellular parameter drift crossing a non-linear dynamical bifurcation.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Supernatural Regression",
        "whyTempting": "Historical \"sacred disease\" myth.",
        "refutation": "Modern epileptology is rigorously biophysical and dynamical."
      },
      "2": {
        "trapName": "Eliminativist Misread",
        "whyTempting": "Overstates math.",
        "refutation": "Bifurcation parameters explicitly represent ionic/synaptic biological variables."
      },
      "3": {
        "trapName": "Hempelian Swap",
        "whyTempting": "Uses Hempel.",
        "refutation": "Bifurcations are non-linear dynamical geometry, not D-N deductive laws."
      }
    }
  },
  {
    "id": "nrm-q204",
    "number": 204,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Identifying Mechanism Boundaries",
    "sourceAnchor": "Carl Craver (2007); William Bechtel (2008)",
    "stem": "How do mechanists prevent \"everything in the universe\" from becoming part of a single brain mechanism (e.g., why isn’t the power plant supplying hospital MRI electricity part of human vision)?",
    "options": [
      "By declaring all physical energy outside the human body irrelevant to life",
      "Boundaries are set relative to the target *phenomenon ψ* using spatial containment, productive continuity, and Mutual Manipulability—excluding external support utilities that do not interactively co-vary inside ψ’s control loop",
      "By using Poldrack’s Bayesian reverse inference on electrical outlets",
      "By asserting mechanism boundaries are pure arbitrary fictions with no physical basis"
    ],
    "correctIndex": 1,
    "correctExplanation": "Phenomenon-relative individuation + containment + Mutual Manipulability (does changing visual orientation shift the distant power plant’s turbine selectively?) keep mechanism boundaries sharp and empirically grounded.",
    "teachingTakeaway": "Target phenomenon ψ + containment + Mutual Manipulability prevent mechanism sprawl.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Biological Falsehood",
        "whyTempting": "None.",
        "refutation": "Organisms exchange matter and energy continuously with environments."
      },
      "2": {
        "trapName": "Absurd Mashup",
        "whyTempting": "Uses Poldrack.",
        "refutation": "Reverse inference concerns neuroimaging priors, not power grids."
      },
      "3": {
        "trapName": "Pure Pragmatism Error",
        "whyTempting": "Boundaries *are* interest-relative to chosen ψ.",
        "refutation": "Choosing *which* ψ to study is pragmatic, yet once ψ is fixed, physical causal-constitutive facts settle what belongs inside it."
      }
    }
  },
  {
    "id": "nrm-q205",
    "number": 205,
    "tier": "Basic",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Summary Contrast: D-N vs. Mechanism vs. Topology",
    "sourceAnchor": "Suite 07 Subfield 2 Synthesis",
    "stem": "A biologist asks why knocking out *one* heavily connected hub protein kills a cell whereas knocking out ten low-degree peripheral proteins leaves it alive. Which explanatory strategy directly answers this \"why\" question?",
    "options": [
      "A Hempelian deduction from Newton’s law of universal gravitation",
      "A topological/network explanation appealing to heavy-tailed hub degree distribution and network connectivity fragility",
      "A Bennett & Hacker diagnosis of the Mereological Fallacy",
      "A Nagelian bridge law translating \"protein\" into folk psychology"
    ],
    "correctIndex": 1,
    "correctExplanation": "Hub vulnerability vs. random-deletion robustness is Huneman and Ross’s canonical biological exemplar of topological network explanation.",
    "teachingTakeaway": "Hub-removal fragility vs. random-node robustness = signature topological explanation.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Physics Law Misfit",
        "whyTempting": "Uses Hempel.",
        "refutation": "Gravity has nothing to do with protein interaction graph fragility."
      },
      "2": {
        "trapName": "Subfield 3 Misfit",
        "whyTempting": "Uses B&H.",
        "refutation": "Cellular network graphs commit no psychological part-whole confusion."
      },
      "3": {
        "trapName": "Subfield 1 Nonsense",
        "whyTempting": "Uses Nagel + folk psychology.",
        "refutation": "Proteins are not folk-psychological attitudes."
      }
    }
  },
  {
    "id": "nrm-q206",
    "number": 206,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Mechanistic Role of Noise & Stochastic Resonance",
    "sourceAnchor": "Bechtel & Huang (2022); Faisal, Selen & Wolpert (2008)",
    "stem": "In classic clockwork machine metaphors, random noise is purely destructive. How does modern dynamic mechanistic neuroscience treat synaptic/ionic *stochasticity*?",
    "options": [
      "As an artifact caused strictly by MRI scanner magnets",
      "As proof that quantum dualist souls intervene inside microtubules",
      "As an error proving Hempel’s deterministic covering laws",
      "As an active dynamical resource—capable of driving probabilistic exploration, breaking symmetries in decision attractors, or enhancing weak signal detection via stochastic resonance"
    ],
    "correctIndex": 3,
    "correctExplanation": "Far from broken clockwork, biological neural mechanisms harness intrinsic thermal/synaptic noise in drift-diffusion decision dynamics, probabilistic sampling, and stochastic resonance.",
    "teachingTakeaway": "Biological mechanisms aren’t rigid clockwork: intrinsic stochasticity drives exploration and signal detection.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Artifact Misattribution",
        "whyTempting": "Conflates biological noise with measurement noise.",
        "refutation": "Single-channel patch-clamp recordings show intrinsic biological stochasticity independent of MRI."
      },
      "1": {
        "trapName": "Penrose–Hameroff Detour",
        "whyTempting": "Links noise/quantum to microtubules.",
        "refutation": "Stochastic resonance and synaptic Poisson variability are classical biophysical dynamics, not dualist souls."
      },
      "2": {
        "trapName": "Exact Contradiction",
        "whyTempting": "Uses Hempel.",
        "refutation": "Stochasticity undermines simple deterministic covering laws."
      }
    }
  },
  {
    "id": "nrm-q207",
    "number": 207,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Why Craver Rejects \"Levels as Theories\"",
    "sourceAnchor": "Carl Craver (2007), Ch. 5",
    "stem": "Besides rejecting global spatial-size tiers, why does Craver also reject defining levels as *\"levels of scientific theories or disciplines\"* (e.g., psychology > biology > chemistry)?",
    "options": [
      "Because scientific theories contain no empirical predictions",
      "Because universities never teach psychology and biology in separate buildings",
      "Because single disciplines like neuroscience span molecules, synapses, circuits, and whole-organism behavior simultaneously—a level belongs to parts inside a *mechanism*, not a university department",
      "Because only chemistry qualifies as a real scientific discipline"
    ],
    "correctIndex": 2,
    "correctExplanation": "Neuroscience routinely links a molecular receptor directly to a cognitive task within one paper; tying levels to academic departments (\"discipline levels\") confuses sociology of universities with causal-constitutive part-whole hierarchies.",
    "teachingTakeaway": "Mechanistic levels track part-whole organization in nature, not university department boundaries.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Anti-Science Error",
        "whyTempting": "None.",
        "refutation": "Theories obviously make empirical predictions."
      },
      "1": {
        "trapName": "Literalist Misread",
        "whyTempting": "None.",
        "refutation": "Universities *do* separate departments—Craver’s point is that *mechanisms* cross those boundaries."
      },
      "3": {
        "trapName": "Discipline Chauvinism",
        "whyTempting": "None.",
        "refutation": "Craver champions mosaic multi-field integration."
      }
    }
  },
  {
    "id": "nrm-q208",
    "number": 208,
    "tier": "Expert",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Rathkopf’s \"Network Explanations Without Mechanisms\"",
    "sourceAnchor": "Charles Rathkopf (2018, BJPS, \"Network Representation and Complex Systems\")",
    "stem": "In Charles Rathkopf’s (2018) analysis of complex brain networks, what distinguishes genuinely *non-decomposable* network explanations from standard mechanistic decomposition?",
    "options": [
      "When brain networks have zero synapses connecting regions",
      "When components interact so densely and non-linearly that isolating any small localized part destroys the global system-wide topological property doing the explanatory work",
      "When researchers use Nagel’s bridge laws to eliminate graph theory",
      "When topological graphs obey Baker’s Cognitive Suicide"
    ],
    "correctIndex": 1,
    "correctExplanation": "Rathkopf argues that when systems are non-decomposable/non-nearly-decomposable (Simon’s criterion), network representations capture global relational invariants that localized part-by-part decomposition cannot isolate.",
    "teachingTakeaway": "Non-nearly-decomposable dense coupling → global network representation captures what local parts-isolation loses.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Contradiction",
        "whyTempting": "None.",
        "refutation": "Dense connectivity—not zero connectivity—causes non-decomposability."
      },
      "2": {
        "trapName": "Subfield 1 Mashup",
        "whyTempting": "Uses Nagel.",
        "refutation": "Unrelated to bridge laws."
      },
      "3": {
        "trapName": "Subfield 1 Mashup B",
        "whyTempting": "Uses Baker.",
        "refutation": "Unrelated to eliminative materialism."
      }
    }
  },
  {
    "id": "nrm-q209",
    "number": 209,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Causal Graphs vs. Mechanistic Schemas",
    "sourceAnchor": "James Woodward (2011); Carl Craver (2007)",
    "stem": "How do *directed acyclic causal graphs* (DAGs) relate to *mechanisms* in contemporary philosophy of neuroscience?",
    "options": [
      "DAGs formalize interventionist difference-making relations among variables cleanly, yet often omit spatial containment, physical activities, and feedback cycles that mechanistic schemas and dynamical ODEs explicitly restore",
      "DAGs prove cyclic biological feedback loops cannot exist physically",
      "DAGs are identical to Bennett & Hacker’s Wittgensteinian grammar",
      "Mechanisms forbid using directed arrows between causal stages"
    ],
    "correctIndex": 0,
    "correctExplanation": "Woodwardian causal Bayes nets (DAGs) excel at formalizing interventions and confounding, whereas mechanistic accounts add physical constitution, spatial organization, and cyclic feedback loops (which acyclic DAGs struggle to represent without time-unrolling).",
    "teachingTakeaway": "DAGs track variable interventions cleanly; mechanisms add physical entities, space, and cyclic feedback.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Model-Reality Confusion",
        "whyTempting": "DAGs are *acyclic* by definition.",
        "refutation": "Acyclic modeling limitations don’t stop real brains from having feedback loops!"
      },
      "2": {
        "trapName": "Subfield 3 Mix-up",
        "whyTempting": "Uses B&H.",
        "refutation": "Causal graphs are formal statistical/experimental tools, not ordinary-language philosophy."
      },
      "3": {
        "trapName": "Diagram Falsehood",
        "whyTempting": "None.",
        "refutation": "Mechanistic diagrams use directed arrows everywhere."
      }
    }
  },
  {
    "id": "nrm-q210",
    "number": 210,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Bottom-Up Gain vs. Loss-of-Function Asymmetry",
    "sourceAnchor": "Carl Craver (2007); John Bickle (2014)",
    "stem": "Why can a *loss-of-function* intervention (lesioning Area X impairs task Y) misleadingly suggest X directly computes Y when X only supplies tonic *permissive* excitation?",
    "options": [
      "Because loss-of-function always satisfies Baumgartner’s fat-handedness positively",
      "Because lesioning never alters behavior in any mammal",
      "Because tonic excitation is immaterial and non-physical",
      "Because removing a general power supply (like brainstem arousal or tonic dopamine) crashes downstream Area Z where the actual computation occurs—requiring *gain-of-function* and top-down recording to separate permissive fuel from instructive mechanism"
    ],
    "correctIndex": 3,
    "correctExplanation": "Just as cutting a radio’s power cord stops music without making the power cord the \"music synthesizer,\" lesions can expose *permissive* background support rather than *instructive* computational structure—hence combining loss, gain, and task-locked recording.",
    "teachingTakeaway": "Loss-of-function cannot distinguish *permissive fuel* (power cord) from *instructive mechanism* (radio tuner) alone.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Concept Confusion",
        "whyTempting": "Uses fat-handedness.",
        "refutation": "Fat-handedness targets *top-down* supervenience interventions, not bottom-up permissive cord-cutting."
      },
      "1": {
        "trapName": "Empirical Absurdity",
        "whyTempting": "None.",
        "refutation": "Lesions famously disrupt specific behaviors."
      },
      "2": {
        "trapName": "Dualist Nonsense",
        "whyTempting": "None.",
        "refutation": "Tonic neurotransmitters are completely physical."
      }
    }
  },
  {
    "id": "nrm-q211",
    "number": 211,
    "tier": "Basic",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Identifying \"Entities\" vs. \"Activities\"",
    "sourceAnchor": "Machamer, Darden & Craver (2000)",
    "stem": "In the mechanism of synaptic vesicle exocytosis, which list cleanly separates *entities* from *activities*?",
    "options": [
      "Entities: voltage-gated Ca2+ channels, SNARE proteins, synaptic vesicles; Activities: depolarizing, Ca2+ influx, docking, membrane fusion",
      "Entities: depolarizing, fusing, binding; Activities: vesicles, SNARE proteins, synapses",
      "Entities: Nagel’s bridge laws; Activities: Wittgenstein’s grammar",
      "Entities: BOLD blood flow; Activities: Poldrack’s Bayes factor"
    ],
    "correctIndex": 0,
    "correctExplanation": "Entities are structural physical objects/substances (channels, proteins, vesicles); activities are the dynamic causal doings (depolarizing, docking, fusing) they undergo or perform.",
    "teachingTakeaway": "Nouns/objects = Entities; causal verbs/processes = Activities.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Exact Inversion",
        "whyTempting": "Contains all the right words swapped.",
        "refutation": "Reverses verbs (activities) and structural nouns (entities)."
      },
      "2": {
        "trapName": "Cross-Subfield Mashup",
        "whyTempting": "Uses suite thinkers.",
        "refutation": "Philosophical rules are not biophysical parts of a synapse."
      },
      "3": {
        "trapName": "Subfield 3 Swap",
        "whyTempting": "Uses measurement terms.",
        "refutation": "fMRI statistics are not parts of synaptic vesicle fusion."
      }
    }
  },
  {
    "id": "nrm-q212",
    "number": 212,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Why \"Explanatory Pluralism\" Thrives in Modern Neuroscience",
    "sourceAnchor": "Bechtel & Huang (2022); Craver (2007); Ross (2021)",
    "stem": "What does *explanatory pluralism* in contemporary philosophy of neuroscience maintain regarding mechanistic, dynamical, and topological models?",
    "options": [
      "That topological explanations disprove physicalism",
      "That every explanatory model is equally arbitrary and detached from empirical reality",
      "That only one single molecular level may ever be cited in scientific papers",
      "That neuroscience legitimately deploys all three—constitutive mechanisms for part-whole causal control, dynamical equations for cyclic feedback trajectories, and network topology for structural invariants—depending on the explanatory question"
    ],
    "correctIndex": 3,
    "correctExplanation": "Rather than forcing every phenomenon into one rigid template (D-N laws, Nagel bridge laws, or single-molecule knockouts), contemporary neurophilosophy embraces complementary mechanistic, dynamical, and topological constraints.",
    "teachingTakeaway": "Explanatory pluralism: mechanisms (parts), dynamics (feedback loops), and topology (graph bounds) answer complementary questions.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Dualist Non-Sequitur",
        "whyTempting": "None.",
        "refutation": "Physical networks instantiate mathematical topologies."
      },
      "1": {
        "trapName": "Relativist Caricature",
        "whyTempting": "Confuses pluralism with \"anything goes.\"",
        "refutation": "Each explanatory style has strict empirical and mathematical adequacy standards."
      },
      "2": {
        "trapName": "Monistic Imperialism",
        "whyTempting": "Describes extreme reductionism.",
        "refutation": "That is the exact opposite of pluralism."
      }
    }
  },
  {
    "id": "nrm-q213",
    "number": 213,
    "tier": "Expert",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Diaschisis & Off-Target Lesion Fallacies",
    "sourceAnchor": "Carl Craver (2007); Carrera & Tononi (2014, Brain)",
    "stem": "In lesion neuropsychology and focal optogenetic silencing, what is *diaschisis*, and why does it threaten naive bottom-up Mutual Manipulability inferences?",
    "options": [
      "The complete regeneration of cortical hemispheres overnight",
      "Acute functional disruption of a *distant* connected brain area B caused by losing synaptic input from lesioned area A—leading researchers to falsely attribute B’s behavioral deficit directly to A’s local computation",
      "A Wittgensteinian error of saying \"the brain sleeps\"",
      "A mathematical proof that graphs contain no hubs"
    ],
    "correctIndex": 1,
    "correctExplanation": "Von Monakow’s *diaschisis* (modernized by Carrera & Tononi, *Brain* 2014) warns that lesioning A acutely silences or destabilizes distant partner B; ignoring this network shock misattributes B’s function to A.",
    "teachingTakeaway": "Diaschisis = knocking out A breaks distant B via lost input, tempting false localization to A.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Biological Fabrication",
        "whyTempting": "None.",
        "refutation": "Adult mammalian hemispheres do not regenerate overnight."
      },
      "2": {
        "trapName": "Subfield 3 Misfit",
        "whyTempting": "Uses Wittgenstein.",
        "refutation": "Diaschisis is a physiological network phenomenon, not conceptual grammar."
      },
      "3": {
        "trapName": "Topological Nonsense",
        "whyTempting": "Uses graph terms.",
        "refutation": "Hubs actually make diaschisis *worse*, not nonexistent."
      }
    }
  },
  {
    "id": "nrm-q214",
    "number": 214,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Mechanisms & Representational Content (Shea / Bechtel)",
    "sourceAnchor": "William Bechtel (2008, Mental Mechanisms); Nicholas Shea (2018)",
    "stem": "In William Bechtel’s *Mental Mechanisms* (2008), how can physical neural mechanisms genuinely operate on *representations* without smearing in Cartesian homunculi?",
    "options": [
      "By claiming neurons literally read English words off an internal theater screen",
      "By treating neural states as *control-system representations* standing in systematic causal/teleological correspondence with environmental targets used by downstream motor/decision mechanisms",
      "By eliminating all neural signaling in favor of folk dualism",
      "By insisting representations exist only in fMRI statistical software"
    ],
    "correctIndex": 1,
    "correctExplanation": "Bechtel argues biological control mechanisms (e.g., hippocampal place cells encoding spatial location) track target variables to coordinate adaptive behavior—grounding representation inside naturalistic control mechanisms.",
    "teachingTakeaway": "Bechtel grounds representation in *mechanistic control loops* tracking world states for downstream action.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Cartesian Theater Myth",
        "whyTempting": "Standard anti-representationalist caricature.",
        "refutation": "Bechtel explicitly rejects internal movie screens and smart homunculi."
      },
      "2": {
        "trapName": "Dualist Inversion",
        "whyTempting": "None.",
        "refutation": "Bechtel is a physicalist mechanist."
      },
      "3": {
        "trapName": "Instrumentalist Distortion",
        "whyTempting": "Confuses fMRI maps with neural coding.",
        "refutation": "Place cells encode spatial trajectories biologically in rats regardless of MRI."
      }
    }
  },
  {
    "id": "nrm-q215",
    "number": 215,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Why Craver Distinguishes \"Levels of Causation\" from \"Levels of Composition\"",
    "sourceAnchor": "Carl Craver (2007), Ch. 5",
    "stem": "Which sentence correctly captures Craver’s rule about causal arrows vs. compositional arrows in multi-level mechanistic diagrams?",
    "options": [
      "Neither horizontal nor vertical relationships exist in biology",
      "Vertical lines represent faster-than-light causation from whole to part",
      "Horizontal lines represent grammatical definitions while vertical lines represent fMRI voxels",
      "Causal interactions run *horizontally* among entities at a level (or via intra-level mediated pathways), whereas *vertical* lines between part and whole represent non-causal constitutive *composition*"
    ],
    "correctIndex": 3,
    "correctExplanation": "In Craver’s canonical diagram (phenomenon S ψ-ing at top, interacting parts X1 → X2 → X3 nested underneath), horizontal arrows denote *causal activities*, while vertical containment denotes *constitutive composition*.",
    "teachingTakeaway": "Craver’s diagram geometry: Horizontal = causal interaction; Vertical = part-whole composition.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Nihilist Fabrication",
        "whyTempting": "None.",
        "refutation": "Mechanistic explanation depends on both horizontal causality and vertical composition."
      },
      "1": {
        "trapName": "Physics Nonsense",
        "whyTempting": "None.",
        "refutation": "Vertical constitution is simultaneous composition, not superluminal signaling."
      },
      "2": {
        "trapName": "Cross-Subfield Mashup",
        "whyTempting": "Uses Subfield 3 terms.",
        "refutation": "Unrelated to grammar or MRI voxels."
      }
    }
  },
  {
    "id": "nrm-q216",
    "number": 216,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Evaluating \"Whole-Brain\" Dynamic Attractor Models (2020–2026)",
    "sourceAnchor": "Gustavo Deco & Morten Kringelbach; Bechtel & Huang (2022)",
    "stem": "Modern whole-brain computational models couple structural DTI connectomes with local Hopf or mean-field oscillators to predict resting-state fMRI dynamics. Which explanatory category do these hybrid models inhabit?",
    "options": [
      "Classical Nagelian reduction from folk beliefs to single genes",
      "A synthesis of *topological/connectome constraints* (global structural adjacency matrix) and *Dynamic Mechanistic Recomposition* (coupled local E-I differential equations)",
      "Pure Bennett & Hacker grammatical analysis",
      "Bickle’s molecular CREB intervene-and-track without equations"
    ],
    "correctIndex": 1,
    "correctExplanation": "Whole-brain biophysical network models (like Deco’s mean-field connectome oscillators) exemplify the modern frontier uniting anatomical graph topology with coupled dynamical equations.",
    "teachingTakeaway": "Whole-brain mean-field connectome simulators merge network topology with dynamical mechanistic recomposition.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Nagelian Misfit",
        "whyTempting": "Uses Nagel.",
        "refutation": "These models use coupled oscillators on structural graphs, not folk-belief bridge laws."
      },
      "2": {
        "trapName": "Subfield 3 Swap",
        "whyTempting": "Uses B&H.",
        "refutation": "Computational modeling is empirical physics/neuroscience, not linguistic analysis."
      },
      "3": {
        "trapName": "Bickle Contrast",
        "whyTempting": "Uses Bickle.",
        "refutation": "Mean-field whole-brain oscillators are the exact opposite of equation-free single-molecule bypass."
      }
    }
  },
  {
    "id": "nrm-q217",
    "number": 217,
    "tier": "Basic",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Mechanism Sketch vs. Schema Progress",
    "sourceAnchor": "Carl Craver (2007), Ch. 3",
    "stem": "What turns an incomplete *mechanism sketch* into a mature *mechanism schema* over the history of neuroscience?",
    "options": [
      "Eliminating every causal arrow from textbook diagrams",
      "Replacing all neurons with vague folk-psychological idioms",
      "Replacing black-box filler placeholders (\"consolidation,\" \"gating\") with experimentally verified physical entities, activities, and spatial-temporal organization",
      "Increasing the magnetic field strength of MRI scanners without behavioral tests"
    ],
    "correctIndex": 2,
    "correctExplanation": "Progress moves along the sketch → schema continuum by filling in empirically tested parts and causal activities until productive continuity holds.",
    "teachingTakeaway": "Unpacking black-box verbs into verified entities + activities moves sketch → schema.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Activity Erasure",
        "whyTempting": "None.",
        "refutation": "Schemas *require* causal activities (arrows) connecting entities."
      },
      "1": {
        "trapName": "Backward Regression",
        "whyTempting": "None.",
        "refutation": "Replacing physical mechanisms with vague folk labels goes backward toward sketches."
      },
      "3": {
        "trapName": "Hardware Only Fallacy",
        "whyTempting": "Higher Tesla fMRI sounds better.",
        "refutation": "Scanner hardware alone without interventional component verification doesn’t complete a schema."
      }
    }
  },
  {
    "id": "nrm-q218",
    "number": 218,
    "tier": "Intermediate",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Mechanisms and Ceteris Paribus Generalizations",
    "sourceAnchor": "James Woodward (2003); Carl Craver (2007)",
    "stem": "Why do mechanistic explanations remain reliable in neuroscience despite lacking exceptionless Newtonian universal laws?",
    "options": [
      "Because neuroscientists refuse to test hypotheses experimentally",
      "Because mechanistic generalizations are *invariant within an empirical domain* under interventions—even if breaking setup conditions (e.g., extreme hypoxia or mutations) causes exceptions outside that domain",
      "Because exceptions prove neural causation is non-physical",
      "Because ceteris paribus means \"empirically unfalsifiable\""
    ],
    "correctIndex": 1,
    "correctExplanation": "Following Woodward, stability under interventions within normal physiological operating bounds—rather than cosmic exceptionlessness—gives mechanistic generalizations robust predictive and explanatory power.",
    "teachingTakeaway": "Domain-bounded invariance under intervention replaces cosmic universal laws.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Anti-Empirical Caricature",
        "whyTempting": "None.",
        "refutation": "Testing boundary breakdown is core experimental neuroscience."
      },
      "2": {
        "trapName": "Dualist Non-Sequitur",
        "whyTempting": "None.",
        "refutation": "Boundary conditions (e.g., pH or temperature failure) are purely physical."
      },
      "3": {
        "trapName": "Popperian Misread",
        "whyTempting": "Critics sometimes accuse ceteris paribus clauses of vagueness.",
        "refutation": "In mechanistic science, explicit setup conditions make boundary exceptions testable and falsifiable."
      }
    }
  },
  {
    "id": "nrm-q219",
    "number": 219,
    "tier": "Expert",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Gillett’s Compositional Reduction vs. Craver’s Pluralism",
    "sourceAnchor": "Carl Gillett (2016, Reduction and Emergence in Science and Philosophy); Carl Craver (2007)",
    "stem": "How does Carl Gillett’s *compositional physicalism* challenge Craver’s anti-reductive mosaic pluralism?",
    "options": [
      "Gillett rejects all part-whole composition in chemistry and biology",
      "Gillett endorses Cartesian substance dualism between glia and neurons",
      "Gillett argues that once micro-components exhaustively compose all higher-level entities and activities synchronously, parsimony favors treating fundamental component powers as doing the real ontic work—reviving a compositional form of reduction even without Nagelian bridge laws",
      "Gillett relies exclusively on Poldrack’s Neurosynth reverse inference"
    ],
    "correctIndex": 2,
    "correctExplanation": "Gillett (2016) shows that *compositional* explanations (unlike classical Nagelian semantic deductions) threaten macro-level ontic powers via parsimony (\"all the doing is done by composed micro-parts\"), prompting mechanists to defend macro-level *machresis* (role-shaping by wholes) or Woodwardian proportionality.",
    "teachingTakeaway": "Gillett revives a compositional parsimony challenge inside New Mechanism—no bridge laws needed!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Exact Contradiction",
        "whyTempting": "None.",
        "refutation": "Composition is the very foundation of Gillett’s book."
      },
      "1": {
        "trapName": "Dualist Inversion",
        "whyTempting": "None.",
        "refutation": "Gillett is an uncompromising compositional physicalist."
      },
      "3": {
        "trapName": "Subfield 3 Mashup",
        "whyTempting": "Uses Poldrack.",
        "refutation": "Gillett works on metaphysical composition, not fMRI Bayes factors."
      }
    }
  },
  {
    "id": "nrm-q220",
    "number": 220,
    "tier": "Advanced",
    "subfield": "mechanistic-explanation-levels",
    "topic": "Synthesis: When Each Explanatory Style Wins",
    "sourceAnchor": "Suite 07 Subfield 2 Integrative Overview",
    "stem": "Consider three questions about cortical epilepsy: (Q1) Which ion-channel mutation initiates hyperexcitability? (Q2) How do slow ionic shifts push E-I circuits across a rhythmic seizure bifurcation? (Q3) Why do hub-rich patients suffer generalized spread faster than sparsely hubbed graphs? Which ordered sequence of frameworks best answers Q1, Q2, Q3?",
    "options": [
      "(Q1) Topological graph → (Q2) Nagelian folk psychology → (Q3) Mereological fallacy",
      "(Q1) Constitutive mechanistic decomposition → (Q2) Dynamic Mechanistic Recomposition (ODEs) → (Q3) Topological/network constraint explanation",
      "(Q1) Pure insertion → (Q2) Cognitive suicide → (Q3) Hempel’s flagpole shadow",
      "(Q1) Wittgensteinian grammar → (Q2) Baker’s assertion thesis → (Q3) BOLD lag"
    ],
    "correctIndex": 1,
    "correctExplanation": "Q1 identifies specific molecular entities/activities (constitutive mechanism); Q2 models non-linear feedback tipping into cyclic oscillation (DME/recomposition); Q3 derives spread susceptibility from global hub connectivity (topological explanation).",
    "teachingTakeaway": "Components (Mechanism) + Tipping-point feedback (DME) + Global hub geometry (Topology) interlock cleanly.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Misaligned Triad A",
        "whyTempting": "Uses real suite terms.",
        "refutation": "Ion-channel mutations are local mechanisms, not global graphs; folk psychology doesn’t model E-I bifurcations."
      },
      "2": {
        "trapName": "Cross-Subfield Salad",
        "whyTempting": "Lists memorable catchphrases.",
        "refutation": "Pure insertion, cognitive suicide, and flagpole shadows belong to completely unrelated problems."
      },
      "3": {
        "trapName": "Subfield 3/1 Scramble",
        "whyTempting": "Uses real terms.",
        "refutation": "Grammar and Cognitive Suicide cannot diagnose ion-channel mutations or E-I bifurcations."
      }
    }
  }
];
