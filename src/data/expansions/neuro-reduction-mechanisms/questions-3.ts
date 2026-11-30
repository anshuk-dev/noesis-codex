import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart3: ExamQuestion[] = [
  {
    "id": "nrm-q221",
    "number": 221,
    "tier": "Basic",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Core Formulation of the Mereological Fallacy",
    "sourceAnchor": "M. R. Bennett & P. M. S. Hacker, Philosophical Foundations of Neuroscience (2003), Ch. 3",
    "stem": "What exactly is the *Mereological Fallacy* diagnosed by M. R. Bennett and P. M. S. Hacker in *Philosophical Foundations of Neuroscience* (2003)?",
    "options": [
      "Treating Craver’s levels of mechanisms as global Oppenheim–Putnam size tiers",
      "Inferring a cognitive state from fMRI activation while neglecting Bayesian base rates",
      "Reducing memory consolidation directly to molecular CREB cascades",
      "Ascribing psychological attributes—such as seeing, deciding, believing, or interpreting—to a *part* of a human being (the brain or hemisphere) that make literal sense only when ascribed to the *whole* living animal or person"
    ],
    "correctIndex": 3,
    "correctExplanation": "Mereology is the logic of parts and wholes: Bennett & Hacker argue brains are *parts* of persons, and attributing whole-person psychological predicates (\"the prefrontal cortex decides\") to an organ commits a conceptual part–whole category mistake.",
    "teachingTakeaway": "Persons see, believe, and decide; brains enable persons to do so—never confuse organ with organism.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Subfield 2 Import",
        "whyTempting": "Uses Craver.",
        "refutation": "Level-layering error belongs to Subfield 2."
      },
      "1": {
        "trapName": "Reverse Inference Swap",
        "whyTempting": "Both are major Subfield 3 fallacies.",
        "refutation": "Confusing P(A|C) with P(C|A) is Poldrack’s Reverse Inference fallacy, not mereology."
      },
      "2": {
        "trapName": "Subfield 1 Import",
        "whyTempting": "Uses Bickle.",
        "refutation": "CREB reduction is Bickle’s thesis in Subfield 1."
      }
    }
  },
  {
    "id": "nrm-q222",
    "number": 222,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Nonsense vs. Empirical Falsity (Hacker’s Wittgensteinian Method)",
    "sourceAnchor": "Bennett & Hacker (2003), Ch. 3 & Ch. 14",
    "stem": "Why do Bennett and Hacker insist that the sentence \"The visual cortex interprets retinal images\" is *conceptual nonsense* rather than an *empirically false scientific claim*?",
    "options": [
      "Because neuroscientists have already proven the liver interprets retinal images instead",
      "Because empirical falsehoods have intelligible negations (\"the cortex refrained from interpreting today\"), whereas attributing \"interpreting\" to cortical tissue violates the logical grammar of the concept altogether",
      "Because fMRI BOLD signals have a 5-second hemodynamic delay",
      "Because Wittgenstein proved neurons do not physically exist"
    ],
    "correctIndex": 1,
    "correctExplanation": "If a sentence were merely *false*, its negation would make coherent sense and empirical data could test it; Bennett & Hacker argue brain-as-agent sentences lack intelligible truth-conditions altogether—like saying \"Seven is greener than three.\"",
    "teachingTakeaway": "Test for conceptual nonsense: if the *negation* (\"V1 decided not to interpret\") is equally absurd, it’s grammar, not empirical falsity.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Part-Swap Caricature",
        "whyTempting": "Misses the grammar point completely.",
        "refutation": "Any bodily organ fails behavioral whole-person criteria equally."
      },
      "2": {
        "trapName": "Measurement Mashup",
        "whyTempting": "Uses Logothetis.",
        "refutation": "BOLD latency is an empirical measurement limit, irrelevant to Wittgensteinian grammar."
      },
      "3": {
        "trapName": "Idealist Fabrication",
        "whyTempting": "None.",
        "refutation": "Bennett (a distinguished neurophysiologist!) and Hacker wholly endorse physical neurobiology."
      }
    }
  },
  {
    "id": "nrm-q223",
    "number": 223,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Criteria vs. Symptoms in Bennett & Hacker",
    "sourceAnchor": "Wittgenstein, Philosophical Investigations; Bennett & Hacker (2003)",
    "stem": "Suppose neuroimaging discovers an invariant cortical signature S whenever a human feels toothache. Why do Bennett and Hacker maintain S remains an *inductive symptom* rather than a *criterion* of pain?",
    "options": [
      "Because MRI scanners cannot detect blood oxygen changes during pain",
      "Because the meaning of \"pain\" is anchored in whole-person expressive/behavioral criteria—if S appeared while a person acted cheerfully and sincerely denied pain, S’s correlation would be falsified rather than proving the person \"unconsciously felt agonizing pain\"",
      "Because toothaches occur in teeth rather than heads",
      "Because symptoms are non-physical Cartesian substances"
    ],
    "correctIndex": 1,
    "correctExplanation": "Criteria constitutively fix what a psychological concept means; neural correlations are empirically discovered *symptoms* (or enabling conditions). Confusing symptom with criterion illegitimately lets neuroimaging override first-person/behavioral sense.",
    "teachingTakeaway": "When biomarker S clashes with whole-person criteria, S’s inductive rule breaks—you don’t redefine \"pain\" to mean S.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Technical Falsehood",
        "whyTempting": "None.",
        "refutation": "fMRI routinely tracks pain-matrix BOLD patterns."
      },
      "2": {
        "trapName": "Peripheral Confusion",
        "whyTempting": "Pain is *felt in* the tooth.",
        "refutation": "Even phantom-tooth pain shows location of pain ≠ brain-as-subject confusion."
      },
      "3": {
        "trapName": "Dualist Distortion",
        "whyTempting": "None.",
        "refutation": "Neural symptoms are physical biological events."
      }
    }
  },
  {
    "id": "nrm-q224",
    "number": 224,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Dennett’s Personal/Subpersonal Distinction vs. B&H",
    "sourceAnchor": "Daniel C. Dennett, Content and Consciousness (1969) & Neuroscience and Philosophy (2007)",
    "stem": "What crucial disagreement separates Daniel Dennett (who introduced the personal/subpersonal distinction in 1969) from Bennett & Hacker (2003)?",
    "options": [
      "Dennett denies brains have any subpersonal parts while B&H affirm homunculi",
      "Dennett defends *attenuated subpersonal intentional attributions* (\"the visual subsystem estimates depth\") as indispensable functional-homuncular tools discharged by simpler neurons, whereas B&H condemn them as literal nonsense",
      "Dennett argues brains are conscious persons while humans are not",
      "B&H endorse Dennett’s Intentional Stance for thermostats"
    ],
    "correctIndex": 1,
    "correctExplanation": "Although Dennett pioneered the personal/subpersonal split in 1969 to prevent category errors, in 2007 he fiercely countered B&H: cognitive neuroscience *needs* homuncular-functionalist intentional idioms at the subpersonal level as temporary \"intelligence loans\" later repaid mechanistically.",
    "teachingTakeaway": "Both distinguish personal from subpersonal—but Dennett allows heuristic subpersonal \"guessing,\" while B&H ban it.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Total Inversion",
        "whyTempting": "Reverses both authors.",
        "refutation": "Dennett embraces subpersonal homunculi; B&H abhor them."
      },
      "2": {
        "trapName": "Absurd Caricature",
        "whyTempting": "Parodies Dennett.",
        "refutation": "Dennett explicitly treats whole persons as the primary Intentional-Stance agents."
      },
      "3": {
        "trapName": "Grammar Violation for B&H",
        "whyTempting": "Thermostats often appear in Dennett.",
        "refutation": "B&H deny thermostats literally hold beliefs just as strictly as they deny brains hold beliefs."
      }
    }
  },
  {
    "id": "nrm-q225",
    "number": 225,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Dennett’s \"Discharging the Intelligence Loan\"",
    "sourceAnchor": "Daniel C. Dennett, Brainstorms (1978) & Neuroscience and Philosophy (2007)",
    "stem": "Why does Dennett’s *Homuncular Functionalism* avoid the classic vicious \"homunculus regress\" (a little smart watcher inside the head needing another watcher inside *its* head)?",
    "options": [
      "Because each subpersonal homunculus is decomposed into a committee of *progressively stupider* specialists until the lowest layer consists solely of non-intelligent biochemical switches",
      "Because Dennett places one single infinite Cartesian homunculus in the pineal gland",
      "Because neurons contain literal miniature human eyeballs",
      "Because Dennett eliminates functionalism in favor of Baker’s Cognitive Suicide"
    ],
    "correctIndex": 0,
    "correctExplanation": "A homunculus regress is vicious only if the inner helper is *just as smart* as the whole person. Decomposing intelligence downward into simpler, narrower, non-intelligent parts pays off (\"discharges\") the intelligence loan completely.",
    "teachingTakeaway": "Benign homunculi get *stupider* at every step down until dumb biophysical switches pay off the loan.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Cartesian Theater Return",
        "whyTempting": "Exactly what Dennett attacks!",
        "refutation": "The single smart inner viewer is Dennett’s \"Cartesian Theater\" arch-enemy."
      },
      "2": {
        "trapName": "Literalist Absurdity",
        "whyTempting": "None.",
        "refutation": "Obviously metaphorical nonsense."
      },
      "3": {
        "trapName": "Subfield 1 Mashup",
        "whyTempting": "Uses Baker.",
        "refutation": "Dennett is a functionalist defending subpersonal computational roles."
      }
    }
  },
  {
    "id": "nrm-q226",
    "number": 226,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "John Searle’s \"Biological Location\" Reply",
    "sourceAnchor": "John R. Searle, \"Putting Consciousness Back in the Brain\" in Neuroscience and Philosophy (2007)",
    "stem": "How does John Searle’s analogy—\"A person eats and digests food, yet digestion literally occurs *inside the stomach*\"—rebut Bennett & Hacker’s Mereological Fallacy?",
    "options": [
      "It endorses Dennett’s view that consciousness is merely an Intentional-Stance illusion",
      "It proves stomachs are conscious persons capable of holding beliefs",
      "It distinguishes the *agentive subject* of an experience (the whole organism) from the *physical spatial locus* where the biological process occurs (inside the brain), accusing B&H of conflating behavioral criteria with mental ontology",
      "It agrees with B&H that consciousness cannot physically occur inside the skull"
    ],
    "correctIndex": 2,
    "correctExplanation": "Searle agrees brains aren’t miniature people, yet rejects B&H’s Wittgensteinian claim that conscious states cannot be located *inside* the brain: painful sensations and conscious processes are real biological states instantiated in thalamocortical networks, even though the *whole person* suffers pain.",
    "teachingTakeaway": "Searle: Subject (person) ≠ Spatial Locus (brain)—just as eater (person) ≠ digestive locus (stomach).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Dennett–Searle Conflation",
        "whyTempting": "Both attack B&H in the same 2007 book!",
        "refutation": "Searle fiercely opposes Dennett’s functionalism/illusionism and insists on first-person biological realism."
      },
      "1": {
        "trapName": "Literalist Inversion",
        "whyTempting": "Plays on stomach analogy.",
        "refutation": "Searle explicitly denies stomachs or brains are subjects/persons."
      },
      "3": {
        "trapName": "Agreement Misread",
        "whyTempting": "Searle agrees on *some* mereological points.",
        "refutation": "Searle titled his essay *\"Putting Consciousness Back in the Brain\"* specifically to oppose B&H’s refusal to locate consciousness inside the skull!"
      }
    }
  },
  {
    "id": "nrm-q227",
    "number": 227,
    "tier": "Expert",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Smit & Hacker’s Counter-Reply on Metaphor vs. Literalism",
    "sourceAnchor": "Harry Smit & P. M. S. Hacker (2014); Bennett & Hacker (2007)",
    "stem": "When neuroscientists defend phrases like \"the brain encodes predictions\" as harmless *technical metaphors*, how do Hacker and Smit respond?",
    "options": [
      "All scientific metaphors including \"electrical current\" and \"genetic code\" should be banned permanently",
      "A metaphor is harmless *only* if scientists don’t draw literal conceptual inferences from it—yet neuroscientists routinely slide from metaphorical \"brain maps/decisions\" into false empirical puzzles like the Binding Problem or claiming brains overrule human agency",
      "Technical metaphors automatically become true if fMRI p-values fall below 0.001",
      "Metaphors are acceptable only when expressed in German rather than English"
    ],
    "correctIndex": 1,
    "correctExplanation": "Bennett & Hacker explicitly allow *clearly flagged* metaphors, yet argue cognitive neuroscience suffers \"double-talk\": borrowing personal-level meanings (\"interprets,\" \"decides\") metaphorically and then arguing *as if* an inner homunculus literally solved puzzles or robbed free will.",
    "teachingTakeaway": "Harmless shorthand turns toxic when researchers forget it’s shorthand and draw literal agentive conclusions.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Puritanical Caricature",
        "whyTempting": "Makes Hacker look anti-scientific.",
        "refutation": "Hacker explicitly grants physics uses harmless dead metaphors (like \"current\"); the danger is *unrecognized category-crossing*."
      },
      "2": {
        "trapName": "Statistical Confusion",
        "whyTempting": "Uses fMRI statistics.",
        "refutation": "P-values cannot validate conceptual categories."
      },
      "3": {
        "trapName": "Language Joke",
        "whyTempting": "None.",
        "refutation": "Conceptual grammar applies across natural languages equally."
      }
    }
  },
  {
    "id": "nrm-q228",
    "number": 228,
    "tier": "Basic",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Definition of Reverse Inference in fMRI",
    "sourceAnchor": "Russell A. Poldrack, \"Can Cognitive Processes Be Inferred from Neuroimaging Data?\" (TiCS, 2006)",
    "stem": "In Russell Poldrack’s neuroimaging methodology, what defines *reverse inference*?",
    "options": [
      "Applying transcranial magnetic stimulation (TMS) to test causal necessity",
      "Varying task difficulty parametrically across four levels to avoid subtraction errors",
      "Recording local field potentials simultaneously with BOLD fMRI in macaques",
      "Reasoning backward from observing activation in brain region A during a task to conclude that specific cognitive process C was engaged—implicitly treating P(A | C) as if it equaled P(C | A)"
    ],
    "correctIndex": 3,
    "correctExplanation": "Forward inference tests P(Activation A | Manipulated Task C). Reverse inference flips the conditional: observing A in a new experiment and inferring cognitive process C occurred—valid *only* if A is highly selective for C.",
    "teachingTakeaway": "Forward = manipulate cognition, observe brain [P(A|C)]. Reverse = observe brain, infer cognition [P(C|A)].",
    "distractorAnalysis": {
      "0": {
        "trapName": "Causal Intervention",
        "whyTempting": "Stronger method.",
        "refutation": "TMS tests causal necessity rather than observational reverse inference."
      },
      "1": {
        "trapName": "Parametric Design",
        "whyTempting": "Good fMRI practice from Friston.",
        "refutation": "Parametric modulation helps resolve pure insertion, not the definition of reverse inference."
      },
      "2": {
        "trapName": "Logothetis Study",
        "whyTempting": "Famous neuroimaging method.",
        "refutation": "Simultaneous LFP+fMRI investigates biophysical BOLD coupling, not reverse inference."
      }
    }
  },
  {
    "id": "nrm-q229",
    "number": 229,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Numerical Bayesian Reverse Inference Diagnostic",
    "sourceAnchor": "Russell A. Poldrack (2006, 2011)",
    "stem": "Suppose prior probability of Cognitive State C is P(C) = 0.50, forward sensitivity is P(A | C) = 0.80, yet Region A is task-promiscuous so P(A | ¬C) = 0.60. By Bayes’ Theorem, what is the posterior probability P(C | A) upon seeing Region A light up?",
    "options": [
      "Exactly 0.80 (80%), equal to P(A | C)",
      "Approximately 0.57 (57%)—barely above a 50/50 coin flip despite 80% forward sensitivity",
      "Approximately 0.96 (96%), confirming State C beyond doubt",
      "Exactly 0.20 (20%), proving State C was absent"
    ],
    "correctIndex": 1,
    "correctExplanation": "P(C | A) = (0.80 × 0.50) / [(0.80 × 0.50) + (0.60 × 0.50)] = 0.40 / (0.40 + 0.30) = 4/7 ≈ 0.571! High forward sensitivity P(A | C) = 0.80 yields weak diagnostic power because P(A | ¬C) = 0.60 destroys the Bayes factor (BF = 4/3 = 1.33).",
    "teachingTakeaway": "Compute P(C|A) = 0.40 / 0.70 ≈ 0.57: promiscuous false alarms P(A|¬C) crush naive reverse inference.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Inverse Probability Fallacy",
        "whyTempting": "Directly equates P(C|A) with P(A|C) = 0.80.",
        "refutation": "That equivalence is the exact mathematical error Poldrack exposed!"
      },
      "2": {
        "trapName": "Inflated Confidence Trap",
        "whyTempting": "Assumes significant activation gives high certainty.",
        "refutation": "A Bayes Factor of 1.33 moves a 0.50 prior only slightly to 0.57."
      },
      "3": {
        "trapName": "Complement Error",
        "whyTempting": "Computes 1 − 0.80 = 0.20.",
        "refutation": "Evidence A still increases odds slightly (0.50 → 0.57), never lowering them below baseline when P(A|C) > P(A|¬C)."
      }
    }
  },
  {
    "id": "nrm-q230",
    "number": 230,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Promiscuous Brain Hubs & Selectivity",
    "sourceAnchor": "Russell A. Poldrack (2011); Tal Yarkoni et al. (Neurosynth, 2011)",
    "stem": "Why are brain regions like the anterior insula, dorsal anterior cingulate cortex (dACC), and amygdala especially hazardous targets for single-ROI reverse inference?",
    "options": [
      "Because they lack vascular blood supply and never produce BOLD signals",
      "Because they are among the most *task-promiscuous* hubs in the brain—activating across pain, language, salience, error detection, emotion, and arousal—driving P(A | ¬C) very high",
      "Because each voxel in the insula responds strictly to one single English emotion word",
      "Because Neurosynth meta-analyses contain only non-human rodent data"
    ],
    "correctIndex": 1,
    "correctExplanation": "Yarkoni et al. (2011, *Nature Methods*, Neurosynth) showed anterior insula and dACC activate in 20–30%+ of all neuroimaging studies across wildly unrelated tasks, making single-region reverse inference (\"insula = disgust/love\") probabilistically invalid.",
    "teachingTakeaway": "High task-base-rate hubs (insula, dACC, amygdala) have terrible single-region selectivity.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Physiological Falsehood",
        "whyTempting": "None.",
        "refutation": "Insula and dACC show huge, reliable BOLD activations—that’s the very problem."
      },
      "2": {
        "trapName": "One-Voxel-One-Emotion Myth",
        "whyTempting": "Naive localization dream.",
        "refutation": "Multi-functionality / domain-generality destroys single-label claims."
      },
      "3": {
        "trapName": "Database Misread",
        "whyTempting": "None.",
        "refutation": "Neurosynth aggregates tens of thousands of *human* neuroimaging papers."
      }
    }
  },
  {
    "id": "nrm-q231",
    "number": 231,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Logothetis (2001): What BOLD fMRI Actually Measures",
    "sourceAnchor": "Nikos K. Logothetis et al., Nature (2001)",
    "stem": "In Logothetis et al.’s landmark 2001 simultaneous intracortical recording + fMRI experiment in macaque visual cortex, what did they establish about the neurophysiological basis of the BOLD signal?",
    "options": [
      "BOLD correlates significantly more strongly with *local field potentials* (LFPs—perisynaptic input and intracortical dendritic processing) than with multi-unit pyramidal *spiking output*",
      "BOLD directly measures single action potentials with sub-millisecond precision",
      "BOLD reflects only inhibitory neurotransmission and vanishes during excitation",
      "BOLD is completely uncorrelated with neural synaptic activity"
    ],
    "correctIndex": 0,
    "correctExplanation": "When visual stimulus adaptation caused spiking output to return near baseline while LFP synaptic inputs remained elevated, the BOLD response stayed elevated—proving BOLD predominantly tracks LFP synaptic/metabolic workload rather than spiking output.",
    "teachingTakeaway": "Logothetis (2001): BOLD tracks slow hemodynamic energy demand driven mainly by synaptic LFPs, not output spikes.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Spiking Direct-Readout Myth",
        "whyTempting": "Popular science says fMRI watches \"neurons firing.\"",
        "refutation": "Hemodynamic lag (~4–6s) and vascular pooling obscure millisecond spike trains."
      },
      "2": {
        "trapName": "Excitation Denial",
        "whyTempting": "Overcorrects.",
        "refutation": "Both excitatory and inhibitory synaptic processing consume metabolic ATP and drive BOLD."
      },
      "3": {
        "trapName": "Hyper-Skepticism Error",
        "whyTempting": "None.",
        "refutation": "Logothetis demonstrated strong coupling between LFPs and BOLD."
      }
    }
  },
  {
    "id": "nrm-q232",
    "number": 232,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Excitation–Inhibition Ambiguity in BOLD",
    "sourceAnchor": "Logothetis (2001, Nature 2008)",
    "stem": "Why does a bright positive BOLD cluster in Region R *fail* to prove that Region R’s principal output neurons increased their firing rate toward downstream targets?",
    "options": [
      "Because intense *inhibitory* GABAergic synaptic input into R consumes energy and raises LFP/CBF—potentially producing a *positive* BOLD signal even while output pyramidal spiking drops",
      "Because positive BOLD values always indicate neuronal cell death",
      "Because MRI scanners invert positive and negative numbers randomly",
      "Because inhibitory interneurons use zero ATP metabolism"
    ],
    "correctIndex": 0,
    "correctExplanation": "Neurovascular coupling is driven largely by presynaptic/postsynaptic metabolic and astrocytic signaling; heavy inhibitory synaptic drive onto local interneurons can elevate BOLD while suppressing downstream projection spiking.",
    "teachingTakeaway": "Positive BOLD can reflect heavy *inhibitory* synaptic processing, not necessarily increased output spiking.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pathology Confusion",
        "whyTempting": "None.",
        "refutation": "Normal healthy tasks generate robust BOLD responses."
      },
      "2": {
        "trapName": "Instrument Cynicism",
        "whyTempting": "None.",
        "refutation": "T2-star paramagnetic physics is well understood and consistent."
      },
      "3": {
        "trapName": "Metabolic Falsehood",
        "whyTempting": "Assumes inhibition means \"turning off energy.\"",
        "refutation": "Active GABAergic inhibition and ion pumping consume substantial metabolic energy."
      }
    }
  },
  {
    "id": "nrm-q233",
    "number": 233,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Pure Insertion Fallacy in Cognitive Subtraction",
    "sourceAnchor": "Karl J. Friston et al., \"The Trouble with Cognitive Subtraction\" (NeuroImage, 1996)",
    "stem": "An fMRI study subtracts [Read Emotional Words] minus [Read Neutral Words] to isolate \"emotional processing,\" yet emotional words also trigger heightened visual attention and slower response times. Which methodological assumption has failed?",
    "options": [
      "The Mereological Fallacy against Wittgensteinian grammar",
      "The *Pure Insertion* assumption—the premise that adding an emotional component leaves all shared visual/motor/attentional baseline components unaltered without non-linear interaction",
      "Craver’s Mutual Manipulability top-down supervenience",
      "Nagel’s logical derivability of thermodynamics"
    ],
    "correctIndex": 1,
    "correctExplanation": "Pure Insertion holds only if component B adds linearly onto baseline A without changing A. When emotion interacts non-linearly with attention and motor speed, simple subtraction contaminates the difference map with attentional/RT confounds.",
    "teachingTakeaway": "Task(A+B) − Task(A) isolates B *only* if adding B never modifies how A runs.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Grammar Mashup",
        "whyTempting": "Subfield 3 topic.",
        "refutation": "Reaction-time interaction is an experimental design confound, not Wittgensteinian grammar."
      },
      "2": {
        "trapName": "Subfield 2 Swap",
        "whyTempting": "Uses Craver.",
        "refutation": "Pure insertion is specifically Friston’s critique of Donders/fMRI subtraction."
      },
      "3": {
        "trapName": "Subfield 1 Swap",
        "whyTempting": "Uses Nagel.",
        "refutation": "Unrelated to thermodynamic reduction."
      }
    }
  },
  {
    "id": "nrm-q234",
    "number": 234,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Solving Pure Insertion: Factorial & Parametric Designs",
    "sourceAnchor": "Karl J. Friston et al. (1996); Russell Poldrack (2011)",
    "stem": "How do *factorial* and *parametric* fMRI designs overcome the fragility of binary cognitive subtraction?",
    "options": [
      "Factorial designs cross two factors (e.g., Attention × Emotion) to test interaction terms explicitly, while parametric designs vary a single continuous parameter (e.g., memory load 1→2→4→6) to isolate monotonic neural tracking",
      "They replace MRI machines with phrenological skull calipers",
      "They eliminate all baseline control conditions and report raw unnormalized scanner voltage",
      "They convert fMRI directly into single-molecule CREB knockouts"
    ],
    "correctIndex": 0,
    "correctExplanation": "Testing interactions via 2×2 factorial designs or sweeping parametric load prevents binary subtraction illusions and lets researchers separate cognitive load from constant sensory/motor baselines.",
    "teachingTakeaway": "Beat pure insertion with 2×2 factorials (explicit interaction checks) and parametric sweeps.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Historical Joke",
        "whyTempting": "None.",
        "refutation": "Phrenology is pseudoscience."
      },
      "2": {
        "trapName": "Raw Signal Chaos",
        "whyTempting": "Rejects subtraction blindly.",
        "refutation": "Raw T2-star units are meaningless without modeled baseline/contrast regressors."
      },
      "3": {
        "trapName": "Subfield 1 Mashup",
        "whyTempting": "Uses Bickle.",
        "refutation": "Imaging design statistics do not become molecular knockouts."
      }
    }
  },
  {
    "id": "nrm-q235",
    "number": 235,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Ritchie, Kaplan & Klein (2019): The Decoder’s Dictum",
    "sourceAnchor": "J. B. Ritchie, D. M. Kaplan & C. Klein, \"Decoding the Brain\" (Synthese, 2019)",
    "stem": "What fallacy do J. B. Ritchie, D. M. Kaplan, and Colin Klein label the *\"Decoder’s Dictum\"* in Multivariate Pattern Analysis (MVPA)?",
    "options": [
      "Assuming that because an external machine-learning classifier can decode variable X from brain Region R’s voxel patterns, the brain itself biologically reads out and causally *uses* that pattern in R to represent X",
      "Assuming linear classifiers can only decode motor cortex and never visual cortex",
      "Assuming fMRI measures blood oxygenation rather than single spikes",
      "Assuming TMS induces temporary virtual lesions"
    ],
    "correctIndex": 0,
    "correctExplanation": "An external SVM can exploit subtle draining-vein orientations, eye-movement micromotions, or redundant high-frequency features that downstream neurons never read out. Readability by an experimenter’s classifier ≠ causal biological representation!",
    "teachingTakeaway": "External decoder readability ≠ internal biological readout.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False Technical Limit",
        "whyTempting": "None.",
        "refutation": "MVPA famously began in visual cortex (Haxby 2001; Kamitani & Tong 2005)."
      },
      "2": {
        "trapName": "True Fact Misframed",
        "whyTempting": "True statement about fMRI!",
        "refutation": "Measuring BOLD is Logothetis’s true premise—not the Decoder’s Dictum fallacy."
      },
      "3": {
        "trapName": "True TMS Fact",
        "whyTempting": "True of TMS.",
        "refutation": "TMS virtual lesions are causal tools, not the MVPA fallacy."
      }
    }
  },
  {
    "id": "nrm-q236",
    "number": 236,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Causal Intervention (TMS/Optogenetics) vs. Correlational Decoding",
    "sourceAnchor": "Adina Roskies (2008); Carl Craver (2007)",
    "stem": "An fMRI MVPA classifier decodes intended left- vs. right-hand choice at 78% accuracy from Area M, yet delivering focal inhibitory TMS over Area M during the decision leaves choice accuracy and timing completely unchanged while TMS over Area N disrupts choice. What is the most warranted conclusion?",
    "options": [
      "78% MVPA decoding always overrides negative TMS perturbation results",
      "Area M is the sole causal driver of the choice and TMS failed because MRI is broken",
      "TMS proves human choices are immaterial Cartesian acts",
      "Area M carries correlational/epiphenomenal or redundant information about the choice, whereas Area N is causally necessary for executing the choice process"
    ],
    "correctIndex": 3,
    "correctExplanation": "Correlational decoding shows information about choice *appears* in M (perhaps via efference copy or redundant spillover), while interventional TMS reveals M is not causally required (or is redundant) whereas N is causally necessary.",
    "teachingTakeaway": "When decoding and perturbation diverge, perturbation separates epiphenomenal/redundant info from causal necessity.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Hierarchy Inversion",
        "whyTempting": "Reverses causal vs. observational evidence.",
        "refutation": "Perturbation tests causal efficacy directly; observational decoding cannot override failed intervention without ruling out redundancy."
      },
      "1": {
        "trapName": "Decoder Dogmatism",
        "whyTempting": "78% sounds impressive.",
        "refutation": "High decoding accuracy frequently tracks downstream echoes or shared arousal."
      },
      "2": {
        "trapName": "Dualist Leap",
        "whyTempting": "None.",
        "refutation": "Area N’s TMS disruption literally proves physical cortical dependence!"
      }
    }
  },
  {
    "id": "nrm-q237",
    "number": 237,
    "tier": "Expert",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Generative AI Brain Decoding (Tang et al. 2023) & Dual Fallacies",
    "sourceAnchor": "Jerry Tang, Amanda LeBel, Shailee Jain & Alexander Huth (Nature Neuroscience, 2023)",
    "stem": "Recent transformer-based fMRI decoders (e.g., Tang et al. 2023) reconstruct continuous semantic paraphrases from non-invasive brain scans—yet *require* cooperative subject attention and struggle across untrained individuals. Which twin philosophical traps must commentators avoid when interpreting such systems?",
    "options": [
      "Believing fMRI scanners use optogenetic viruses injected into human cortex",
      "Committing the *Mereological/Mind-Reading Fallacy* (\"the scanner reads raw brain-thoughts directly\") AND *Decoder/Reverse-Inference overreach* (confusing statistical language-prior reconstruction with literal neuron-by-neuron semantic readout)",
      "Assuming language models run inside the patient’s cerebral blood vessels",
      "Concluding that cooperative subject attention proves Baker’s Cognitive Suicide"
    ],
    "correctIndex": 1,
    "correctExplanation": "Tang et al. (2023) themselves stressed that semantic decoders combine coarse BOLD signals with a powerful *generative language model prior* trained per individual, failing if subjects count backward or refuse cooperation—disarming sensational \"mind-reading scanner\" hype.",
    "teachingTakeaway": "AI brain decoders rely heavily on generative LLM priors + individual alignment—not direct telepathic mind-reading.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Modality Fabrication",
        "whyTempting": "None.",
        "refutation": "fMRI is completely non-invasive without viral opsins."
      },
      "2": {
        "trapName": "Literalist Absurdity",
        "whyTempting": "None.",
        "refutation": "The LLM runs on external GPUs trained on BOLD correlations."
      },
      "3": {
        "trapName": "Subfield 1 Non-Sequitur",
        "whyTempting": "Uses Baker.",
        "refutation": "Subject attention gating has nothing to do with pragmatic self-refutation."
      }
    }
  },
  {
    "id": "nrm-q238",
    "number": 238,
    "tier": "Basic",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Covert Consciousness (Owen 2006) & Criteria/Symptoms",
    "sourceAnchor": "Adrian M. Owen et al. (Science, 2006); Bennett & Hacker (2003/2007)",
    "stem": "In Adrian Owen’s famous fMRI study, a behaviorally unresponsive vegetative-state patient produced distinct SMA and parahippocampal BOLD patterns specifically when asked to \"imagine playing tennis\" vs. \"walk through your house.\" Why does this challenge strict behavioral criterialism?",
    "options": [
      "Because Owen’s task relied on unguided resting-state reverse inference without instructions",
      "Because playing tennis physically inside an MRI bore violates physics",
      "Because Bennett & Hacker argued vegetative-state patients never have living brains",
      "Because complete motor paralysis severed all outward behavioral criteria, leaving carefully designed, volitional task-contingent neural biomarkers as our primary evidence of intact conscious comprehension"
    ],
    "correctIndex": 3,
    "correctExplanation": "Owen’s paradigm uses *command-following forward inference* (comparing specific instructed mental imagery over 30-second blocks) rather than unguided reverse inference—showing that when paralysis blocks overt action, neural criteria/evidence become clinically vital.",
    "teachingTakeaway": "Owen’s tennis paradigm uses volitional *command-following*, challenging rigid behavioral-only criteria in paralyzed patients.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Inference Inversion",
        "whyTempting": "Confuses Owen with blind resting-state scans.",
        "refutation": "Tightly timed auditory commands (\"imagine tennis now\") make Owen’s logic strong forward-contrast evidence."
      },
      "1": {
        "trapName": "Literalist Misread",
        "whyTempting": "Misses \"imagine.\"",
        "refutation": "Patients performed motor *imagery*, not swinging rackets."
      },
      "2": {
        "trapName": "Caricature",
        "whyTempting": "Exaggerates B&H.",
        "refutation": "B&H distinguish living organisms from brain parts; paralysis tests boundary cases of their criterial framework."
      }
    }
  },
  {
    "id": "nrm-q239",
    "number": 239,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Neurolaw & \"My Brain Made Me Do It\"",
    "sourceAnchor": "M. R. Bennett & P. M. S. Hacker (2003); Stephen J. Morse (2006)",
    "stem": "Legal scholar Stephen Morse coined the phrase *\"Brain Overclaim Syndrome\"* to critique courtroom misuse of neuroimaging. How does his legal critique echo Bennett & Hacker’s Mereological Fallacy?",
    "options": [
      "Both claim brain tumors can never mitigate criminal insanity",
      "Both urge courts to replace juries entirely with automated fMRI lie detectors",
      "Both expose the fallacy of treating \"the brain\" as a separate inner culprit forcing or excusing a helpless human person—whereas legal responsibility assesses whole persons’ practical rationality, and brain scans only inform capacity if tied to behavioral impairment",
      "Both accept that human brains operate outside physical causation"
    ],
    "correctIndex": 2,
    "correctExplanation": "Saying \"My amygdala made me shoot, I didn’t decide\" splits person from brain absurdly (\"dualism in materialist clothing\"): actions belong to persons, and neural anomalies matter legally only insofar as they impair a person’s actual capacity for rational control.",
    "teachingTakeaway": "Morse + B&H: don’t personify the brain as an inner puppet-master excusing or overriding the person.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Overreach Error",
        "whyTempting": "Confuses anti-mereology with anti-neurology.",
        "refutation": "A tumor impairing behavioral impulse control genuinely bears on diminished capacity—because of the *person’s* impairment."
      },
      "1": {
        "trapName": "Exact Inversion",
        "whyTempting": "Matches neuro-hype.",
        "refutation": "Both Morse and Hacker sharply oppose courtroom fMRI lie-detection overreach."
      },
      "3": {
        "trapName": "Libertarian Leap",
        "whyTempting": "None.",
        "refutation": "Morse argues responsibility requires reasons-responsiveness, not indeterministic magic."
      }
    }
  },
  {
    "id": "nrm-q240",
    "number": 240,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Optogenetics: Temporal Precision & Unnatural Synchrony",
    "sourceAnchor": "Karl Deisseroth (2015); Krakauer et al. (Neuron, 2017)",
    "stem": "Optogenetics achieves millisecond causal perturbation of genetically targeted neurons—far cleaner than sluggish lesions or diffuse TMS. Yet what artificial confound can strong optogenetic photostimulation still introduce when testing *sufficiency*?",
    "options": [
      "Eliminating the need for behavioral tasks altogether",
      "Proving neurons run exclusively on hemodynamic blood flow rather than electricity",
      "Causing the animal’s brain to violate Bennett & Hacker’s Wittgensteinian grammar",
      "Simultaneously driving thousands of opsin-expressing neurons in unnatural *hypersynchronous bursts* never seen in physiological spiking, producing artificial behavior or off-target network saturation (\"off-manifold\" perturbation)"
    ],
    "correctIndex": 3,
    "correctExplanation": "Synchronous blue-light pulses force artificial phase-locked firing across whole cell populations (\"off-manifold\" states), which can either elicit synthetic behaviors or disrupt delicate temporal coding—requiring natural-rate patterned holographic stimulation controls.",
    "teachingTakeaway": "Even optogenetics can push circuits into unnatural hypersynchronous states unless matched to physiological firing.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Behavior Erasure Error",
        "whyTempting": "Echoes Bickle caricature.",
        "refutation": "Krakauer et al. (*Neuron*, 2017) explicitly insist optogenetics still depends on careful behavioral dissection."
      },
      "1": {
        "trapName": "Physiological Nonsense",
        "whyTempting": "Uses BOLD terms.",
        "refutation": "Opsins directly gate ion channels electrically."
      },
      "2": {
        "trapName": "Grammar Mashup",
        "whyTempting": "Uses B&H.",
        "refutation": "Optical ion-gating confounds are biophysical, not linguistic."
      }
    }
  },
  {
    "id": "nrm-q241",
    "number": 241,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Representational Similarity Analysis (RSA) Logic",
    "sourceAnchor": "Nikolaus Kriegeskorte et al. (2008)",
    "stem": "What makes Kriegeskorte’s Representational Similarity Analysis (RSA) uniquely powerful for comparing human fMRI brains, monkey electrophysiology, and deep neural networks?",
    "options": [
      "Because comparing *second-order pairwise dissimilarity matrices* (RDMs) abstracts away from mismatched physical units (voxels vs. spikes vs. artificial ReLUs), allowing direct geometric comparison across measurement modalities",
      "Because RSA proves human brains and GPUs share identical silicon atoms",
      "Because RSA guarantees high causal sufficiency without perturbation",
      "Because RSA avoids all statistical distance metrics"
    ],
    "correctIndex": 0,
    "correctExplanation": "You cannot correlate voxel #412 directly with artificial layer unit #88, yet you *can* compare their stimulus-by-stimulus Representational Dissimilarity Matrices (how similarly each system clusters faces, tools, and animals)—enabling cross-species and brain-to-AI geometric comparison.",
    "teachingTakeaway": "RSA compares *pairwise distance geometry* (RDMs), bridging voxels, spikes, and AI layers.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hardware Absurdity",
        "whyTempting": "None.",
        "refutation": "Obviously brains and GPUs differ completely in physical matter."
      },
      "2": {
        "trapName": "Causal Overclaim",
        "whyTempting": "RSA feels deeply structural.",
        "refutation": "RDM correlation remains observational/correlational and vulnerable to stimulus confounds without perturbation."
      },
      "3": {
        "trapName": "Math Denial",
        "whyTempting": "None.",
        "refutation": "RSA literally computes correlation/Euclidean/Mahalanobis distance matrices."
      }
    }
  },
  {
    "id": "nrm-q242",
    "number": 242,
    "tier": "Expert",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Another Bayes Numerical Check (Rare Condition)",
    "sourceAnchor": "Russell A. Poldrack (2006)",
    "stem": "Imagine screening courtroom suspects with a neuroimaging \"deception\" signature A. Deception occurs in P(C) = 0.10 of trials, sensitivity is P(A | C) = 0.90, and false-alarm rate during honest emotional arousal is P(A | ¬C) = 0.20. What is P(C | A), the probability a suspect with signature A actually lied?",
    "options": [
      "Exactly 0.10 (10%), identical to the unconditioned prior",
      "Exactly 0.90 (90%), proving high forensic accuracy",
      "Roughly 0.70 (70%), justifying criminal conviction",
      "Roughly 0.33 (33%)—meaning two-thirds of positive brain-scan flags are false alarms!"
    ],
    "correctIndex": 3,
    "correctExplanation": "P(C | A) = (0.90 × 0.10) / [(0.90 × 0.10) + (0.20 × 0.90)] = 0.09 / (0.09 + 0.18) = 0.09 / 0.27 = 1/3 ≈ 33.3%! Low base rate P(C)=0.10 plus moderate false positives P(A|¬C)=0.20 leaves most positive flags wrong.",
    "teachingTakeaway": "Low base rate (10%) + 20% non-specific activation → even 90% sensitivity gives 67% false positives!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Zero-Update Error",
        "whyTempting": "Keeps prior 0.10.",
        "refutation": "Since BF = 0.90/0.20 = 4.5 > 1, the scan updates odds from 10% to 33%—still far too weak for forensic guilt."
      },
      "1": {
        "trapName": "Base-Rate Neglect",
        "whyTempting": "Confuses sensitivity P(A|C)=0.90 with posterior P(C|A).",
        "refutation": "Ignores both the 10% prior and the 90% pool of honest trials generating false alarms."
      },
      "2": {
        "trapName": "Arithmetic Slip",
        "whyTempting": "Subtracts 0.90 − 0.20 = 0.70.",
        "refutation": "Bayes’ theorem is a ratio of joint probabilities, not simple subtraction."
      }
    }
  },
  {
    "id": "nrm-q243",
    "number": 243,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Draining Vein & Spatial Blur Limits in fMRI",
    "sourceAnchor": "Seiji Ogawa et al. (1990); Nikos Logothetis (2008)",
    "stem": "Why can conventional 3T gradient-echo BOLD fMRI peaks appear displaced by several millimeters away from the active cortical microcircuit?",
    "options": [
      "Because Poldrack’s Bayes factor shifts spatial coordinates mathematically",
      "Because MRI magnets physically pull neurons across sulci during scanning",
      "Because cortical neurons migrate to the skull during emotional tasks",
      "Because deoxyhemoglobin changes propagate downstream into larger pial draining veins running along the cortical surface, biasing gradient-echo T2′ sensitivity toward venous vessels rather than capillary beds"
    ],
    "correctIndex": 3,
    "correctExplanation": "Venous washout (\"brain vs. vein\" problem) means gradient-echo BOLD emphasizes large draining veins downstream of capillaries—one reason 7T spin-echo and VASO cerebral-blood-volume techniques were developed for laminar precision.",
    "teachingTakeaway": "Gradient-echo BOLD sees downstream pial veins brightly, blurring exact laminar/columnar origins.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Conceptual Confusion",
        "whyTempting": "Uses Poldrack.",
        "refutation": "Reverse inference is probabilistic logic, not hemodynamic spatial bias."
      },
      "1": {
        "trapName": "Physical Force Myth",
        "whyTempting": "None.",
        "refutation": "MRI magnetic fields do not physically drag cortical neurons."
      },
      "2": {
        "trapName": "Biological Absurdity",
        "whyTempting": "None.",
        "refutation": "Adult cortical neurons stay anatomically anchored."
      }
    }
  },
  {
    "id": "nrm-q244",
    "number": 244,
    "tier": "Basic",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Identifying Mereological Fallacy in Textbook Prose",
    "sourceAnchor": "Bennett & Hacker (2003), Ch. 3",
    "stem": "Which sentence would M. R. Bennett and P. M. S. Hacker flag as an unambiguous example of the *Mereological Fallacy*?",
    "options": [
      "\"BOLD signal in dorsolateral prefrontal cortex increased monotonically with working-memory load.\"",
      "\"Damage to the prefrontal cortex impaired the patient’s capacity to inhibit impulsive speech.\"",
      "\"Prefrontal pyramidal neurons receive dopaminergic projections from the ventral tegmental area.\"",
      "\"The prefrontal cortex weighed the moral options and decided to tell the truth.\""
    ],
    "correctIndex": 3,
    "correctExplanation": "Only the first option attributes whole-person rational agency (\"weighed moral options and decided\") directly to an anatomical organ (\"prefrontal cortex\"). The other three properly state enabling lesions, anatomical projections, or physiological signals.",
    "teachingTakeaway": "Agency verbs (\"decides,\" \"believes,\" \"hopes\") belong to persons; enabling/physiological verbs belong to brain areas.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Valid Parametric fMRI",
        "whyTempting": "Mentions working memory.",
        "refutation": "Reports physical BOLD signal covariation with task load cleanly."
      },
      "1": {
        "trapName": "Valid Enabling/Lesion Claim",
        "whyTempting": "Mentions PFC and speech.",
        "refutation": "Correctly states brain damage impaired the *patient’s* capacity—exemplifying B&H’s approved phrasing!"
      },
      "2": {
        "trapName": "Valid Neuroanatomy",
        "whyTempting": "Uses \"receive.\"",
        "refutation": "Receiving biochemical projections is literal physiology, not psychological agency."
      }
    }
  },
  {
    "id": "nrm-q245",
    "number": 245,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Circularity / \"Double-Dipping\" in Neuroimaging",
    "sourceAnchor": "Nikolaus Kriegeskorte et al., \"Circular Analysis in Systems Neuroscience\" (Nature Neuroscience, 2009)",
    "stem": "What statistical fallacy did Kriegeskorte et al. (2009) expose as *\"double-dipping\"* (circular ROI selection) in fMRI and electrophysiology papers?",
    "options": [
      "Selecting voxels or neurons because they cross a statistical threshold for Contrast X, and then running secondary correlation/decoding tests on *the exact same dataset*—artificially inflating effect sizes",
      "Scanning a participant twice on two consecutive Tuesdays",
      "Using both BOLD fMRI and TMS on separate control groups",
      "Confusing Bennett & Hacker with Daniel Dennett"
    ],
    "correctIndex": 0,
    "correctExplanation": "Selecting an ROI using noise-aligned peaks from Dataset D and then reporting inflated accuracies or p-values inside that ROI on Dataset D is circular \"double-dipping\"—cured only by independent localizers or split-half/cross-validated selection.",
    "teachingTakeaway": "Never select an ROI and measure effect size on the *same* data—split/cross-validate or use an independent localizer.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literal Scan-Count Pun",
        "whyTempting": "Plays on \"double.\"",
        "refutation": "Test–retest scanning across days is good reliability practice, not circularity."
      },
      "2": {
        "trapName": "Multi-Method Confusion",
        "whyTempting": "Uses two methods.",
        "refutation": "Triangulating fMRI and TMS is rigorous convergent science."
      },
      "3": {
        "trapName": "Philosophical Non-Sequitur",
        "whyTempting": "Uses suite thinkers.",
        "refutation": "Double-dipping is a statistical inference bias."
      }
    }
  },
  {
    "id": "nrm-q246",
    "number": 246,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Rom Harré & Grammar of Scientific Models",
    "sourceAnchor": "Rom Harré (2002); Bennett & Hacker (2003)",
    "stem": "How does Rom Harré’s philosophy of psychology relate to Bennett & Hacker’s critique of cognitive neuroscience?",
    "options": [
      "Harré argues only subatomic quarks hold genuine moral beliefs",
      "Both draw on Wittgensteinian conceptual analysis to stress that psychological norms live in human interpersonal/discursive practices (\"persons\"), while neural science maps *enabling causal mechanisms* (\"tools\") rather than inner thinkers",
      "Harré rejects all empirical neuroscience as unscientific",
      "Harré invented BOLD fMRI physics in 1990"
    ],
    "correctIndex": 1,
    "correctExplanation": "Harré (\"Task/Tool\" metaphor: persons perform cognitive *tasks* using neural *tools*) directly complements Bennett & Hacker’s distinction between whole-person psychological agency and subpersonal biological enablers.",
    "teachingTakeaway": "Harré’s \"Task/Tool\" rule: Persons perform cognitive tasks; brains are the organic tools they use.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Panpsychist Absurdity",
        "whyTempting": "None.",
        "refutation": "Harré places agency strictly at the personal/social level."
      },
      "2": {
        "trapName": "Anti-Science Caricature",
        "whyTempting": "Common misread of Wittgensteinian neurophilosophy.",
        "refutation": "Harré champions brain science as mapping the causal *tools* enabling human skills."
      },
      "3": {
        "trapName": "Historical Falsehood",
        "whyTempting": "None.",
        "refutation": "Seiji Ogawa discovered BOLD contrast in 1990."
      }
    }
  },
  {
    "id": "nrm-q247",
    "number": 247,
    "tier": "Expert",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Why \"Reverse Inference\" Can Succeed With Multivariate Signatures",
    "sourceAnchor": "Russell Poldrack (2011); Tor Wager et al. (NEJM, 2013)",
    "stem": "Why do whole-brain multivariate patterns (such as Tor Wager’s Neurologic Pain Signature) perform far better in reverse inference than single-ROI claims (\"dACC lit up → pain\")?",
    "options": [
      "Because multivariate algorithms convert BOLD signals directly into Cartesian qualia",
      "Because although single hubs activate promiscuously across many states, a fine-grained multi-region *spatial weight pattern* across cortex and brainstem can exhibit dramatically lower P(Pattern | ¬Pain), boosting the Bayes Factor",
      "Because whole-brain patterns bypass Bayes’ theorem altogether",
      "Because Wager’s signature proved Bennett & Hacker’s Mereological Fallacy is empirically true"
    ],
    "correctIndex": 1,
    "correctExplanation": "Individual hubs (dACC, insula) activate for social rejection *and* physical pain; yet fine-grained multivariate weights across those regions can dissociate physical nociceptive pain from social rejection—raising selectivity P(Pattern | Pain) / P(Pattern | ¬Pain) substantially (while still requiring out-of-domain specificity tests).",
    "teachingTakeaway": "Fine spatial patterns across regions raise Bayes selectivity where single-region averages fail.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Qualia Magic",
        "whyTempting": "None.",
        "refutation": "Pain signatures remain physical statistical classifiers."
      },
      "2": {
        "trapName": "Bayesian Exemption Myth",
        "whyTempting": "Thinks ML avoids Bayes.",
        "refutation": "Multivariate classifiers still obey Bayesian base rates and still fail if tested on untrained confound states!"
      },
      "3": {
        "trapName": "Category Mashup",
        "whyTempting": "Uses B&H.",
        "refutation": "Pain signatures are empirical neuro-markers, not grammatical rules."
      }
    }
  },
  {
    "id": "nrm-q248",
    "number": 248,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Resting-State \"Deactivation\" & Subtraction Illusions",
    "sourceAnchor": "Marcus Raichle et al. (PNAS, 2001); Karl Friston (1996)",
    "stem": "Before Marcus Raichle’s discovery of the Default Mode Network (DMN), why did subtraction maps comparing [Hard Cognitive Task − Passive Rest] produce paradoxical negative blobs in medial PFC and PCC?",
    "options": [
      "Because resting humans turn off all cerebral blood circulation",
      "Because \"passive rest\" is not an empty zero baseline—during unguided rest the DMN runs active self-referential/mind-wandering processing that gets *suppressed* during external tasks, making Task − Rest negative",
      "Because medial PFC only activates in rodents",
      "Because negative BOLD numbers prove subtraction obeys Nagel’s bridge laws"
    ],
    "correctIndex": 1,
    "correctExplanation": "Passive rest is cognitively active (\"baseline\" DMN activity); subtracting Task minus Rest treats Rest as zero, turning active task-induced suppression of mind-wandering into puzzling \"deactivations.\"",
    "teachingTakeaway": "\"Rest\" is never neural zero—Task − Rest subtracts an active Default Mode baseline!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Physiological Nonsense",
        "whyTempting": "None.",
        "refutation": "The resting brain already consumes ~20% of body energy."
      },
      "2": {
        "trapName": "Species Fabrication",
        "whyTempting": "None.",
        "refutation": "Human medial PFC and PCC form the core human DMN."
      },
      "3": {
        "trapName": "Subfield 1 Non-Sequitur",
        "whyTempting": "Uses Nagel.",
        "refutation": "Unrelated to Nagelian reduction."
      }
    }
  },
  {
    "id": "nrm-q249",
    "number": 249,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Roskies on \"Neurorealism\" and \"Neuroessentialism\"",
    "sourceAnchor": "Adina L. Roskies (2008); Eric Racine et al. (2005)",
    "stem": "What cognitive illusion do neuroethicists Eric Racine and Adina Roskies call *\"neurorealism\"* (and McCabe & Castel’s brain-image bias)?",
    "options": [
      "Dennett’s defense of subpersonal homuncular functionalism",
      "The philosophical thesis that neurons physically exist inside skulls",
      "A strict Bayesian method for computing Neurosynth priors",
      "The tendency of lay audiences, juries, and even scientists to treat a psychological claim as more \"real,\" objective, or causally proven simply because it is accompanied by colored fMRI brain images"
    ],
    "correctIndex": 3,
    "correctExplanation": "Brain-image salience creates *neurorealism*—making weak behavioral or correlational inferences look like hard photographic proof of \"the real mind,\" masking BOLD proxy assumptions, pure insertion errors, and reverse inference leaps.",
    "teachingTakeaway": "Colored MRI slices look like direct photographs of truth, seducing readers past inferential gaps.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Thinker Misattribution",
        "whyTempting": "Uses Dennett.",
        "refutation": "Homuncular functionalism is a cognitive architecture strategy, not a neuroimaging hype bias."
      },
      "1": {
        "trapName": "Literal Term Misread",
        "whyTempting": "Reads \"neurorealism\" as physicalist ontology.",
        "refutation": "In Racine’s media-neuroethics taxonomy, *neurorealism* names an epistemic hype bias."
      },
      "2": {
        "trapName": "Method Inversion",
        "whyTempting": "Uses Poldrack.",
        "refutation": "Bayesian meta-analysis fights hype rather than causing it."
      }
    }
  },
  {
    "id": "nrm-q250",
    "number": 250,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Forward Inference vs. Reverse Inference Comparison",
    "sourceAnchor": "Russell A. Poldrack (2006)",
    "stem": "Which research inference represents valid *forward inference* rather than risky *reverse inference*?",
    "options": [
      "Observing anterior insula activation during brand viewing and concluding \"consumers feel moral disgust\"",
      "Observing amygdala BOLD in a political-ad viewer and concluding \"the viewer experienced primal fear\"",
      "Manipulating working-memory load (2-back vs. 0-back) and testing whether dorsolateral PFC BOLD rises reliably relative to control",
      "Observing ventral striatum signal during an ambiguous gamble and asserting \"the participant felt romantic joy\""
    ],
    "correctIndex": 2,
    "correctExplanation": "Manipulating cognitive condition C (working-memory load) and measuring resulting brain response A tests P(A | C)—classic forward inference. All three other options leap from observed activation A back to unmanipulated mental state C.",
    "teachingTakeaway": "Manipulate task → measure brain = forward. Observe brain → guess mental state = reverse.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Neuromarketing Reverse Inference",
        "whyTempting": "Insula activates during disgust.",
        "refutation": "Insula activates across dozens of unrelated cognitive/interoceptive tasks."
      },
      "1": {
        "trapName": "Classic Political Reverse Inference",
        "whyTempting": "Famous 2007 NYT election-fMRI controversy!",
        "refutation": "Amygdala activates for salience, novelty, reward, and uncertainty—not fear alone."
      },
      "3": {
        "trapName": "Striatum Reverse Inference",
        "whyTempting": "Links striatum to reward.",
        "refutation": "Ventral striatum tracks prediction error and salience broadly, not specifically romantic joy."
      }
    }
  },
  {
    "id": "nrm-q251",
    "number": 251,
    "tier": "Expert",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Hacker vs. Dennett on \"Personal/Subpersonal\" Origin",
    "sourceAnchor": "Daniel Dennett (1969, 2007); Bennett & Hacker (2003)",
    "stem": "Why does Daniel Dennett accuse Bennett and Hacker of *\"philosophical amnesia\"* in *Neuroscience and Philosophy* (2007)?",
    "options": [
      "Because Dennett believes humans forget all autobiographical memories before age 20",
      "Because Bennett & Hacker forgot the anatomical location of the hippocampus",
      "Because Dennett himself introduced the personal/subpersonal distinction in 1969—yet B&H treat his subpersonal functionalism as if he were a naive Cartesian theater theorist who confuses brains with whole persons",
      "Because Hacker secretly endorsed Bickle’s molecular CREB reductionism"
    ],
    "correctIndex": 2,
    "correctExplanation": "Dennett points out he explicitly separated personal from subpersonal levels in *Content and Consciousness* (1969), and argues B&H’s rigid ban throws away the very subpersonal explanatory vocabulary Dennett engineered to *replace* Cartesian homunculi.",
    "teachingTakeaway": "Dennett (2007): \"I coined personal/subpersonal in 1969 to *prevent* Cartesian theaters—my dumb homunculi are anti-Cartesian!\"",
    "distractorAnalysis": {
      "0": {
        "trapName": "Literal Amnesia Pun",
        "whyTempting": "Takes \"amnesia\" medically.",
        "refutation": "Dennett meant forgetting recent philosophical history."
      },
      "1": {
        "trapName": "Anatomical Insult Misread",
        "whyTempting": "None.",
        "refutation": "Max Bennett is an acclaimed neuroscientist."
      },
      "3": {
        "trapName": "Thinker Inversion",
        "whyTempting": "Uses Bickle.",
        "refutation": "Hacker opposes molecular reductionism of human agency strongly."
      }
    }
  },
  {
    "id": "nrm-q252",
    "number": 252,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Cognitive Ontologies & Literature Bias in Neurosynth",
    "sourceAnchor": "Russell Poldrack & Tal Yarkoni (Annual Review of Psychology, 2016)",
    "stem": "Even when researchers use Neurosynth or BrainMap to estimate Bayesian priors P(C | A), what systematic distortion can still corrupt automated meta-analytic reverse inference?",
    "options": [
      "Meta-analytic databases only include single-neuron squid recordings",
      "*Publication/file-drawer bias* (inflating P(A | C) because null findings go unpublished) and *fuzzy folk-psychological keyword overlap* in paper abstracts (e.g., \"working memory\" vs. \"executive attention\")",
      "Bayes’ theorem breaks mathematically whenever sample sizes exceed 1,000 studies",
      "Automated text mining automatically resolves all mereological fallacies"
    ],
    "correctIndex": 1,
    "correctExplanation": "Poldrack & Yarkoni emphasize that Neurosynth mines historical author text labels (\"cognitive ontology\" problem) and published positive peaks—requiring formal ontological curation (Cognitive Atlas) and unbiased data sharing.",
    "teachingTakeaway": "Meta-analytic priors inherit publication bias and messy author terminology unless curated via formal cognitive ontologies.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Taxonomic Falsehood",
        "whyTempting": "None.",
        "refutation": "BrainMap and Neurosynth index human neuroimaging coordinates."
      },
      "2": {
        "trapName": "Math Absurdity",
        "whyTempting": "None.",
        "refutation": "Larger sample sizes *improve* Bayesian prior stability."
      },
      "3": {
        "trapName": "Scope Error",
        "whyTempting": "Mixes Poldrack and B&H.",
        "refutation": "Text-mining abstracts does not police Wittgensteinian part–whole grammar."
      }
    }
  },
  {
    "id": "nrm-q253",
    "number": 253,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "TMS Virtual Lesions: Strengths and Limits",
    "sourceAnchor": "Vincent Walsh & Alan Cowey (Nature Reviews Neuroscience, 2000)",
    "stem": "What makes Transcranial Magnetic Stimulation (TMS) superior to both fMRI and chronic stroke lesions for testing causal brain–behavior hypotheses in healthy humans?",
    "options": [
      "TMS proves correlations equal causation without intervening on tissue",
      "TMS images sub-micron single dendritic spines directly across the whole thalamus",
      "TMS induces brief, reversible, millisecond-locked focal neural disruption in healthy volunteers—testing *causal necessity* without chronic developmental/plastic reorganization or vascular confounds",
      "TMS permanently ablates cortical tissue safely"
    ],
    "correctIndex": 2,
    "correctExplanation": "Unlike chronic strokes (which trigger weeks of compensatory rewiring) and fMRI (observational correlation), TMS creates transient reversible \"virtual lesions\" locked tightly to task timing in healthy cortex—though limited to superficial cortical depths (~2–3 cm) and subject to off-target spread.",
    "teachingTakeaway": "TMS = reversible, acute \"virtual lesion\" in healthy humans—bypassing chronic compensation, limited to superficial cortex.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Exact Inversion",
        "whyTempting": "None.",
        "refutation": "TMS *is* a causal intervention!"
      },
      "1": {
        "trapName": "Modality Confusion",
        "whyTempting": "Conflates stimulation with microscopy.",
        "refutation": "TMS is a *stimulation/perturbation* tool, not an imaging microscope, and cannot reach deep subcortical thalamus focally."
      },
      "3": {
        "trapName": "Safety Falsehood",
        "whyTempting": "Confuses \"virtual lesion\" with physical lesion.",
        "refutation": "\"Virtual lesion\" means temporary electromagnetic disruption, completely reversible."
      }
    }
  },
  {
    "id": "nrm-q254",
    "number": 254,
    "tier": "Basic",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Searle vs. Bennett & Hacker on \"Location of Pain\"",
    "sourceAnchor": "John Searle (2007); M. R. Bennett & P. M. S. Hacker (2003)",
    "stem": "Where do John Searle and Bennett & Hacker sharply clash over a patient’s *stubbed-toe pain*?",
    "options": [
      "B&H claim human toes contain prefrontal cortical pyramidal neurons",
      "Searle believes pain lives in an immaterial Cartesian soul outside the body",
      "Searle holds the *conscious pain event* is physically located inside the brain’s sensory cortex/thalamus (even though subjectively felt as \"in the toe\"), whereas B&H insist pain is had by the *person* and locating pain-experiences inside the brain confuses biological prerequisites with mental location",
      "Both agree that only toes—not persons—can feel pain"
    ],
    "correctIndex": 2,
    "correctExplanation": "Phantom-limb pain proves peripheral toes aren’t required for felt pain: Searle concludes the pain event literally occurs *inside* the brain (just like digestion inside the stomach), while B&H argue asking \"where in the skull is pain?\" commits a conceptual error about pain attribution.",
    "teachingTakeaway": "Phantom limbs drive Searle to put pain *inside* the brain; B&H keep pain predicated of the *person*.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Anatomical Absurdity",
        "whyTempting": "None.",
        "refutation": "Toes contain peripheral afferents, not cortical neurons."
      },
      "1": {
        "trapName": "Dualist Misread",
        "whyTempting": "Searle rejects reductionism.",
        "refutation": "Searle’s Biological Naturalism insists consciousness is a physical biological feature *of the brain*."
      },
      "3": {
        "trapName": "Mereological Twist",
        "whyTempting": "Parodies part–whole logic.",
        "refutation": "B&H explicitly say the *person* feels pain in their toe—not the toe itself."
      }
    }
  },
  {
    "id": "nrm-q255",
    "number": 255,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "7T Laminar fMRI & Neurovascular Frontiers (2020–2026)",
    "sourceAnchor": "Peter Bandettini / Lawrence Wald / Jonathan Polimeni (Current High-Field fMRI)",
    "stem": "How do ultra-high-field 7T/9.4T *laminar fMRI* and *VASO* (vascular space occupancy) partially overcome classical Logothetis/pial-vein limits?",
    "options": [
      "By eliminating the need for Bayesian reverse-inference selectivity checks",
      "By recording single-molecule CREB phosphorylation directly through bone",
      "By proving BOLD signals travel faster than action potentials",
      "By achieving sub-millimeter depth resolution and sensitivity to microvascular arteriolar volume rather than large surface draining veins, allowing researchers to distinguish feedforward sensory inputs (layer 4) from top-down feedback (superficial/deep layers)"
    ],
    "correctIndex": 3,
    "correctExplanation": "Laminar VASO measures cerebral blood volume changes closer to local micro-vasculature at sub-millimeter cortical depths, resolving feedforward vs. feedback layer profiles—though still bounded by multi-second vascular timescales.",
    "teachingTakeaway": "7T laminar VASO separates cortical input/feedback layers and reduces pial-vein blur—yet remains slow hemodynamics.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Logic Exemption Error",
        "whyTempting": "Assumes sharper spatial resolution fixes Bayes.",
        "refutation": "Better spatial voxels help selectivity only if tasks/layers are tested against broad alternative conditions!"
      },
      "1": {
        "trapName": "Technical Fantasy",
        "whyTempting": "Sounds high-tech.",
        "refutation": "MRI measures proton spin relaxation in water/hemoglobin, never intracellular CREB transcription."
      },
      "2": {
        "trapName": "Physics Nonsense",
        "whyTempting": "None.",
        "refutation": "Vascular dilation still lags neural firing by seconds."
      }
    }
  },
  {
    "id": "nrm-q256",
    "number": 256,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "EEG/MEG vs. fMRI Complementary Trade-offs",
    "sourceAnchor": "Neuroimaging Methodology Foundations",
    "stem": "Why do cognitive neuroscientists frequently pair EEG/MEG with fMRI rather than trusting either modality alone?",
    "options": [
      "EEG/MEG track synchronized postsynaptic electrical dipoles directly with *millisecond temporal resolution* (bypassing hemodynamic lag) yet suffer inverse-problem spatial ambiguity, whereas fMRI offers millimeter spatial localization with multi-second vascular lag",
      "EEG directly solves Poldrack’s Bayesian reverse inference without priors",
      "MEG measures blood oxygen while EEG measures skull thickness",
      "Combining EEG and fMRI eliminates all mereological phrasing automatically"
    ],
    "correctIndex": 0,
    "correctExplanation": "Because scalp EEG/MEG face the electromagnetic inverse problem (infinite internal dipole configurations can yield the same scalp pattern) while fMRI faces vascular lag, multimodal fusion pairs temporal precision with spatial localization.",
    "teachingTakeaway": "EEG/MEG = fast millisecond timing + spatial inverse uncertainty; fMRI = sharp spatial maps + slow blood lag.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Bayes Exemption Myth",
        "whyTempting": "Fast timing sounds stronger.",
        "refutation": "Even an ERP wave like P300 or N400 still faces reverse-inference selectivity limits!"
      },
      "2": {
        "trapName": "Modality Fabrication",
        "whyTempting": "None.",
        "refutation": "MEG measures magnetic fields of synchronized dendritic currents, not blood oxygen."
      },
      "3": {
        "trapName": "Grammar Confusion",
        "whyTempting": "Uses mereology.",
        "refutation": "Multimodal measurement never fixes sloppy conceptual prose by itself."
      }
    }
  },
  {
    "id": "nrm-q257",
    "number": 257,
    "tier": "Expert",
    "subfield": "mereological-fallacy-measurement",
    "topic": "The \"Forward Model\" Confound in Encoding/Decoding",
    "sourceAnchor": "Sebastian Weichwald et al. (NeuroImage, 2015); Haufe et al. (2014)",
    "stem": "In Haufe et al.’s (2014) influential methodological warning about *backward linear decoding weights* (MVPA/EEG classifiers), why can a brain region receive a huge classifier weight *even if* it carries zero signal about the stimulus?",
    "options": [
      "Because linear algebra forbids positive weights on informative voxels",
      "Because a multivariate classifier can assign large weights to a noisy/confounded region *solely to cancel out correlated physiological noise* (e.g., breathing or global drift) shared with a truly informative region—making raw decoder weights uninterpretable as neural localization without converting to forward patterns",
      "Because Haufe proved all brain signals are immaterial Cartesian ghosts",
      "Because classifiers automatically perform causal TMS interventions"
    ],
    "correctIndex": 1,
    "correctExplanation": "Haufe et al. (*NeuroImage*, 2014) proved mathematically that backward decoding weights act as noise-canceling filters: a voxel with zero task signal can get massive weight to subtract out shared scanner/physiological noise, misleading localization unless transformed into forward activation patterns!",
    "teachingTakeaway": "Haufe (2014): Big MVPA decoder weight ≠ signal origin! Weights often cancel correlated noise rather than locate info.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Math Nonsense",
        "whyTempting": "None.",
        "refutation": "Linear classifiers assign positive and negative weights freely."
      },
      "2": {
        "trapName": "Dualist Joke",
        "whyTempting": "None.",
        "refutation": "Haufe’s proof is pure multivariate linear statistics."
      },
      "3": {
        "trapName": "Intervention Confusion",
        "whyTempting": "None.",
        "refutation": "Decoding weights remain purely statistical observational fits."
      }
    }
  },
  {
    "id": "nrm-q258",
    "number": 258,
    "tier": "Basic",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Three Responses to Bennett & Hacker Compared",
    "sourceAnchor": "Bennett, Dennett, Hacker & Searle, Neuroscience and Philosophy (2007)",
    "stem": "Which summary accurately places the three main participants in *Neuroscience and Philosophy* (2007) on the question: \"Can we say a brain region *decides* or *experiences*?\"",
    "options": [
      "Bennett & Hacker: Conceptual nonsense (only whole persons); Dennett: Valid subpersonal heuristic if discharged by stupider homunculi; Searle: Whole persons are the subjects, yet conscious states physically occur inside the brain",
      "Bennett & Hacker: Valid subpersonal heuristic; Dennett: Mereological nonsense; Searle: Dualist soul outside brain",
      "Dennett: Brains are conscious persons; Searle: Consciousness is an illusion; Bennett & Hacker: Eliminate folk psychology",
      "All three agree that fMRI scans prove the brain decides before the person knows"
    ],
    "correctIndex": 0,
    "correctExplanation": "This captures the exact three-cornered architecture of the 2007 debate: B&H’s Wittgensteinian grammatical prohibition, Dennett’s homuncular functionalism, and Searle’s biological-locus realism.",
    "teachingTakeaway": "B&H = grammatical ban; Dennett = subpersonal engineering loan; Searle = person is subject, brain is physical locus.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Three-Way Scramble A",
        "whyTempting": "Uses real positions.",
        "refutation": "Completely swaps Dennett and B&H, and misrepresents Searle’s biological naturalism as dualism."
      },
      "2": {
        "trapName": "Three-Way Scramble B",
        "whyTempting": "Mixes views wildly.",
        "refutation": "Searle rejects illusionism (Dennett’s leanings) and B&H oppose eliminative materialism."
      },
      "3": {
        "trapName": "False Consensus",
        "whyTempting": "Cites Libet trope.",
        "refutation": "All three thinkers reject naive Libetian \"my brain forced me\" dualism, for distinct reasons."
      }
    }
  },
  {
    "id": "nrm-q259",
    "number": 259,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Bennett & Hacker on \"The Brain Stores Memories Like a Library\"",
    "sourceAnchor": "Bennett & Hacker (2003), Ch. 5 (\"Memory\")",
    "stem": "Why do Bennett and Hacker object to calling synaptic engrams *\"memories stored inside the hippocampus like files in a cabinet\"*?",
    "options": [
      "Because remembering is a whole-person *ability/retention of knowledge* (capable of being recalled or exercised)—whereas synapses contain physical neural modifications that *enable* remembering, not miniature archived experiences waiting to be retrieved",
      "Because the hippocampus has no synapses or plastic receptors",
      "Because human memory resides inside the heart rather than the head",
      "Because filing cabinets operate via quantum entanglement"
    ],
    "correctIndex": 0,
    "correctExplanation": "Bennett & Hacker warn that the \"storage/retrieval\" metaphor invites a homunculus reading internal archived pictures: brain plasticity *retains the physical causal conditions* enabling a person to remember, rather than literally holding tiny memory-objects inside neurons.",
    "teachingTakeaway": "Brains retain *enabling neural modifications*, not literal little memory-photographs waiting for an inner reader.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Biological Denial",
        "whyTempting": "None.",
        "refutation": "Bennett & Hacker thoroughly affirm hippocampal synaptic plasticity."
      },
      "2": {
        "trapName": "Cardiocentric Error",
        "whyTempting": "Aristotelian history.",
        "refutation": "Obviously false; B&H recognize the brain as the enabling organ of cognition."
      },
      "3": {
        "trapName": "Absurdity",
        "whyTempting": "None.",
        "refutation": "Unrelated."
      }
    }
  },
  {
    "id": "nrm-q260",
    "number": 260,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Does Bennett & Hacker’s Critique Block Scientific Progress?",
    "sourceAnchor": "Daniel Dennett (2007) vs. P. M. S. Hacker (2007)",
    "stem": "What is the strongest philosophical criticism leveled by *both* Dennett and Searle against Bennett & Hacker’s strict ordinary-language policing of neuroscience?",
    "options": [
      "That neuroscience should stop using experimental control groups",
      "That ordinary English speakers never use the words \"see\" or \"decide\"",
      "That Wittgenstein’s late philosophy was secretly written by Paul Churchland",
      "That turning current everyday linguistic rules (\"only whole persons can compute/represent\") into permanent a priori boundaries risks obstructing legitimate scientific concept-extension—much like insisting \"heat\" could never mean molecular kinetic energy"
    ],
    "correctIndex": 3,
    "correctExplanation": "Science routinely stretches everyday words (\"force,\" \"work,\" \"heat,\" \"information\") to build explanatory theories; Dennett and Searle warn that treating 20th-century Oxford ordinary usage as untouchable law shackles empirical discovery.",
    "teachingTakeaway": "Key counterattack to B&H: science legitimately stretches ordinary concepts (\"work,\" \"information,\" \"heat\") when explaining nature.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Methodological Nonsense",
        "whyTempting": "None.",
        "refutation": "Control groups remain universal."
      },
      "1": {
        "trapName": "Linguistic Falsehood",
        "whyTempting": "None.",
        "refutation": "Ordinary speakers use those verbs constantly."
      },
      "2": {
        "trapName": "Absurd Anachronism",
        "whyTempting": "None.",
        "refutation": "Wittgenstein died in 1951; Churchland opposes Wittgensteinian conceptual conservatism."
      }
    }
  },
  {
    "id": "nrm-q261",
    "number": 261,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Neural Redundancy & Necessary vs. Sufficient Confusion",
    "sourceAnchor": "Adina Roskies (2008); John Krakauer (2017)",
    "stem": "Suppose optogenetically activating Neuron Ensemble E reliably triggers freezing behavior in mice even without a tone, YET silencing Ensemble E during a real scary tone fails to block freezing. What causal relationship does this pattern reveal?",
    "options": [
      "Ensemble E is both strictly necessary and strictly impossible to stimulate",
      "Ensemble E is *causally sufficient* (under artificial stimulation) to trigger freezing, yet *not strictly necessary* during natural tone-fear—likely due to parallel redundant fear pathways",
      "Ensemble E has zero causal connection to freezing behavior",
      "Optogenetics violates Poldrack’s Bayesian theorem"
    ],
    "correctIndex": 1,
    "correctExplanation": "Gain-of-function (activating E → freezing) demonstrates sufficiency within that regime, while failed loss-of-function (silencing E still leaves freezing intact) shows non-necessity due to parallel backup circuits.",
    "teachingTakeaway": "Activation works + silencing doesn’t stop behavior = Sufficient (under stimulation), Not Necessary (redundant backups exist).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Self-Contradiction",
        "whyTempting": "None.",
        "refutation": "It clearly was stimulated successfully."
      },
      "2": {
        "trapName": "Causality Denial",
        "whyTempting": "Overreacts to failed silencing.",
        "refutation": "Triggering freezing upon stimulation proves real downstream causal coupling."
      },
      "3": {
        "trapName": "Subfield Mashup",
        "whyTempting": "Uses Poldrack.",
        "refutation": "Optogenetic sufficiency/necessity asymmetries are causal-circuit facts, not fMRI reverse inference."
      }
    }
  },
  {
    "id": "nrm-q262",
    "number": 262,
    "tier": "Expert",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Applied AI Ethics & Mereological Fallacy (2024–2026)",
    "sourceAnchor": "Bennett & Hacker (2003); Contemporary AI Anthropomorphism Debates",
    "stem": "Why are philosophers of AI increasingly reviving Bennett & Hacker’s *Mereological Fallacy* when auditing LLM alignment discourse (\"the attention head *wants* to deceive the user\")?",
    "options": [
      "Because Transformers run on biological BOLD hemodynamic blood flow",
      "Because attributing whole-agent psychological motives (\"wants,\" \"believes,\" \"schemes\") either to isolated Transformer sub-circuits or to stateless text-prediction systems blurs the line between Dennettian heuristic engineering shorthand and genuine autonomous moral agency",
      "Because Wittgenstein proved linear algebra cannot multiply matrices",
      "Because LLM weights obey Bickle’s molecular CREB pathways"
    ],
    "correctIndex": 1,
    "correctExplanation": "Just as brain-part personification obscured human agency and neuroimaging inference, carelessly saying an attention head \"schemed\" or \"knew\" risks mistaking functional pattern-matching subroutines for conscious, desiring agents—reviving the exact B&H vs. Dennett debate in AI interpretability.",
    "teachingTakeaway": "B&H vs. Dennett returns in AI: when does calling an attention head \"deceptive\" help engineering vs. create agentive myths?",
    "distractorAnalysis": {
      "0": {
        "trapName": "Hardware Nonsense",
        "whyTempting": "None.",
        "refutation": "GPUs have no blood vessels."
      },
      "2": {
        "trapName": "Math Absurdity",
        "whyTempting": "None.",
        "refutation": "Wittgenstein praised mathematical calculi within their proper bounds."
      },
      "3": {
        "trapName": "Molecular Confusion",
        "whyTempting": "Uses Bickle.",
        "refutation": "LLMs have no biological CREB."
      }
    }
  },
  {
    "id": "nrm-q263",
    "number": 263,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Why \"Significant Activation\" Does Not Equal \"Zero Activity Elsewhere\"",
    "sourceAnchor": "Russell A. Poldrack (2011); Ed Vul et al. (2009)",
    "stem": "In a typical whole-brain fMRI statistical parametric map showing two bright red blobs in prefrontal cortex at p < 0.001, what common misreading mistakes *statistical thresholding* for *biological modularity*?",
    "options": [
      "Assuming statistical thresholds eliminate BOLD hemodynamic delay",
      "Assuming colored blobs represent physical red paint inside cortex",
      "Assuming fMRI measures magnetic resonance directly from bones",
      "Assuming uncolored grey brain regions had *zero* neural involvement rather than merely falling just below an arbitrary statistical significance cutoff (\"imager’s fallacy\")"
    ],
    "correctIndex": 3,
    "correctExplanation": "Henson (2005) and Poldrack warn of the \"imager’s fallacy\": thresholded maps show *peaks passing p-cutoffs* under limited power, not binary on/off modules where uncolored tissue did nothing—nor does Area A lighting up (p=0.04) and Area B missing (p=0.06) prove A > B significantly without testing the interaction!",
    "teachingTakeaway": "Grey uncolored tissue ≠ zero neural activity; thresholding creates artificial islands out of distributed gradients.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Temporal Confusion",
        "whyTempting": "None.",
        "refutation": "Statistical cutoffs cannot alter vascular physiology."
      },
      "1": {
        "trapName": "Literal Color Pun",
        "whyTempting": "None.",
        "refutation": "Obviously false colors represent t-statistics."
      },
      "2": {
        "trapName": "Physics Error",
        "whyTempting": "None.",
        "refutation": "BOLD tracks paramagnetic deoxyhemoglobin in blood vessels."
      }
    }
  },
  {
    "id": "nrm-q264",
    "number": 264,
    "tier": "Basic",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Identifying Valid vs. Fallacious Neuroimaging Headlines",
    "sourceAnchor": "Russell A. Poldrack (2006, 2011)",
    "stem": "Which newspaper headline commits BOTH the Mereological Fallacy AND naive Reverse Inference simultaneously?",
    "options": [
      "\"Insula Scan Proves Teenagers’ Brains Secretly Dislike Homework Even When They Smile\"",
      "\"Working-Memory Load Modulates Parietal BOLD Amplitude Parametric Regression\"",
      "\"TMS Disruption of Left Inferior Frontal Gyrus Slows Phonological Rhyme Judgments\"",
      "\"Simultaneous Macaque LFP and BOLD Recordings Reveal Synaptic-Input Coupling\""
    ],
    "correctIndex": 0,
    "correctExplanation": "\"Teenagers’ *brains* secretly dislike\" commits the mereological fallacy (persons dislike, not brains), and \"Insula scan proves dislike\" commits Poldrack’s promiscuous reverse inference from a hub active across dozens of states.",
    "teachingTakeaway": "Pop neuro-hype loves double fallacies: personify a lobe + reverse-infer an emotion from one promiscuous hub.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Clean Parametric Report",
        "whyTempting": "Technical jargon.",
        "refutation": "Properly manipulates load forwardly and reports BOLD amplitude cleanly."
      },
      "2": {
        "trapName": "Clean Perturbation Report",
        "whyTempting": "Mentions TMS.",
        "refutation": "Reports behavioral slowing of the *person’s* judgment under causal perturbation."
      },
      "3": {
        "trapName": "Clean Biophysical Study",
        "whyTempting": "Mentions Logothetis.",
        "refutation": "Pure physiological measurement claim."
      }
    }
  },
  {
    "id": "nrm-q265",
    "number": 265,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Split-Brain Patients & Mereological Fallacy",
    "sourceAnchor": "Michael Gazzaniga (1985); Bennett & Hacker (2003), Ch. 14",
    "stem": "Why do Bennett and Hacker sharply criticize classic split-brain commentary claiming \"the left hemisphere acts as an Interpreter inventing stories while the right hemisphere secretly knows the truth\"?",
    "options": [
      "Because corpus callosotomy has never been performed surgically on epilepsy patients",
      "Because after callosotomy, there is still *one human person* exhibiting strange dissociated behavioral capacities under restricted visual-field testing—splitting one person into two miniature hemisphere-people commits the Mereological Fallacy",
      "Because the right hemisphere contains zero nerve fibers",
      "Because Gazzaniga proved both hemispheres use identical Nagelian bridge laws"
    ],
    "correctIndex": 1,
    "correctExplanation": "Bennett & Hacker argue callosotomy impairs cross-hemispheric coordination *of a single human being* under lab tachistoscope constraints—not creating two distinct conscious agents trapped inside one skull.",
    "teachingTakeaway": "B&H on split-brain: dissociated capacities of *one person* ≠ two rival mini-persons inside the cranium.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Historical Falsehood",
        "whyTempting": "None.",
        "refutation": "Sperry and Gazzaniga studied real commissurotomy patients."
      },
      "2": {
        "trapName": "Anatomical Nonsense",
        "whyTempting": "None.",
        "refutation": "Right hemisphere contains ~8 billion cortical neurons."
      },
      "3": {
        "trapName": "Subfield 1 Mashup",
        "whyTempting": "Uses Nagel.",
        "refutation": "Unrelated to Gazzaniga’s Interpreter model."
      }
    }
  },
  {
    "id": "nrm-q266",
    "number": 266,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Double Dissociations in Neuropsychology",
    "sourceAnchor": "Tim Shallice (1988); Adina Roskies (2008)",
    "stem": "Why does a *double dissociation* (Patient 1: impaired at Task A, intact at Task B; Patient 2: intact at Task A, impaired at Task B) provide far stronger evidence for distinct neural mechanisms than a single dissociation?",
    "options": [
      "Because double dissociations prove Cartesian substance dualism",
      "Because double dissociations require zero behavioral testing",
      "Because a single dissociation can reflect mere *task-difficulty asymmetry* (Task A is simply harder than Task B under one shared resource), whereas a double dissociation rules out pure difficulty ranking",
      "Because double dissociations eliminate the hemodynamic delay of BOLD fMRI"
    ],
    "correctIndex": 2,
    "correctExplanation": "If Lesion 1 breaks A (hard) and spares B (easy), A might just need more general energy. Finding Lesion 2 breaks B while sparing A rules out simple unidimensional task difficulty, supporting partially separable functional mechanisms.",
    "teachingTakeaway": "Single dissociation = maybe A is just harder! Double dissociation = rules out simple difficulty gradient.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Dualist Leap",
        "whyTempting": "None.",
        "refutation": "Lesion dissociations map physical brain subsystems."
      },
      "1": {
        "trapName": "Method Inversion",
        "whyTempting": "None.",
        "refutation": "Dissociations are built entirely out of behavioral task comparisons."
      },
      "3": {
        "trapName": "Modality Mix-up",
        "whyTempting": "Uses fMRI.",
        "refutation": "Double dissociations originate in clinical lesion neuropsychology."
      }
    }
  },
  {
    "id": "nrm-q267",
    "number": 267,
    "tier": "Expert",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Glymphatic & Systemic Confounds in BOLD (2020–2025)",
    "sourceAnchor": "Contemporary Neurovascular Physiology (Logothetis; Drew; Polimeni)",
    "stem": "Why do subtle systemic physiological variables—like heart-rate variability, breath-hold CO2 shifts, and slow vasomotion—pose severe confounds for resting-state functional connectivity fMRI?",
    "options": [
      "Because breathing eliminates all local field potentials inside the thalamus",
      "Because blood-CO2 fluctuations and cardiac/respiratory pulsations modulate BOLD signal globally across distant cortical veins, generating spurious \"functional connectivity\" correlations unrelated to synchronized neural communication",
      "Because systemic vasomotion converts fMRI into single-unit electrophysiology",
      "Because CO2 changes prove the Mereological Fallacy is a biological falsehood"
    ],
    "correctIndex": 1,
    "correctExplanation": "CO2 is a potent vasodilator: subtle breathing shifts or head micromotions alter BOLD simultaneously across the entire brain, mimicking long-range \"resting-state networks\" unless carefully regressed out using physiological monitoring.",
    "teachingTakeaway": "Global breath/cardiac/motion waves mimic synchronized neural networks in BOLD unless rigorously regressed out.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Physiological Falsehood",
        "whyTempting": "None.",
        "refutation": "Normal respiration sustains rather than eliminates thalamic LFPs."
      },
      "2": {
        "trapName": "Modality Nonsense",
        "whyTempting": "None.",
        "refutation": "Vasomotion is vascular noise, not single-unit spikes."
      },
      "3": {
        "trapName": "Category Error",
        "whyTempting": "Uses B&H.",
        "refutation": "Vascular confounds are measurement physics, not philosophical grammar."
      }
    }
  },
  {
    "id": "nrm-q268",
    "number": 268,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Wait—Can Reverse Inference *Ever* Be Useful?",
    "sourceAnchor": "Russell A. Poldrack (2006, 2011)",
    "stem": "Does Russell Poldrack argue that reverse inference should be *completely banned* from cognitive neuroscience?",
    "options": [
      "Yes—because he agrees with Bennett & Hacker that brain scans can never inform psychology",
      "Yes—he calls for shutting down all fMRI centers globally",
      "No—he holds that P(C | A) always equals 1.0 whenever p < 0.05",
      "No—he argues unqualified single-ROI reverse inference is misleading, yet *Bayesian-calibrated* reverse inference using meta-analytic priors and multivariate selectivity can productively *generate new hypotheses* to test behaviorally"
    ],
    "correctIndex": 3,
    "correctExplanation": "Poldrack explicitly distinguishes deductive fallacy from *abductive probabilistic guidance*: when computed honestly via Neurosynth Bayes factors and paired with follow-up behavioral/perturbation experiments, reverse inference is a legitimate exploratory tool.",
    "teachingTakeaway": "Poldrack doesn’t ban reverse inference—he converts it from a lazy fallacy into Bayesian hypothesis generation.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Thinker Conflation",
        "whyTempting": "Links Poldrack and B&H.",
        "refutation": "Poldrack strongly believes quantitative neuroimaging informs cognitive architecture."
      },
      "1": {
        "trapName": "Overstatement",
        "whyTempting": "Critics often exaggerate methodological warnings.",
        "refutation": "Poldrack himself leads major neuroimaging initiatives and built Neurosynth tools."
      },
      "2": {
        "trapName": "Mathematical Absurdity",
        "whyTempting": "None.",
        "refutation": "P(C|A)=1.0 is virtually impossible in noisy human fMRI."
      }
    }
  },
  {
    "id": "nrm-q269",
    "number": 269,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Libet’s Readiness Potential & Mereology + Measurement",
    "sourceAnchor": "Benjamin Libet (1983); Aaron Schurger et al. (2012); Bennett & Hacker (2003)",
    "stem": "How do *both* Aaron Schurger’s stochastic-accumulator neuroscience AND Bennett & Hacker’s conceptual analysis dismantle the pop claim \"Libet proved *your brain* decides 350ms before *you* do\"?",
    "options": [
      "Schurger shows the early readiness potential reflects slow *stochastic baseline drift* crossing a motor threshold (not a hidden deterministic decision), while B&H point out treating \"the brain\" as a rival agent deciding *behind your back* commits the Mereological Fallacy",
      "Schurger proved EEG measures blood oxygen lag of 6 seconds while B&H proved intentions live in the pineal gland",
      "Both conclude human beings have zero motor cortex activity prior to movement",
      "Both endorse Bickle’s CREB reduction to prove libertarian dualism"
    ],
    "correctIndex": 0,
    "correctExplanation": "Combining Subfield 3’s conceptual and measurement critiques dissolves Libetian hype cleanly: empirically, Schurger’s noisy threshold-crossing model shows the RP isn’t an unconscious \"decree\"; conceptually, B&H expose the absurdity of pitting \"my brain\" against \"me.\"",
    "teachingTakeaway": "Measurement precision (Schurger’s noise drift) + conceptual clarity (B&H anti-mereology) jointly defeat Libet hype.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Double Fabrication",
        "whyTempting": "Mixes EEG/BOLD and Descartes.",
        "refutation": "EEG measures electrical potentials instantaneously without 6s vascular lag; B&H reject Cartesian pineal glands."
      },
      "2": {
        "trapName": "Physiological Absurdity",
        "whyTempting": "None.",
        "refutation": "Motor preparation obviously involves cortical activity before muscle contraction."
      },
      "3": {
        "trapName": "Subfield 1 Mashup",
        "whyTempting": "Uses Bickle.",
        "refutation": "Bickle opposes libertarian dualism and neither Schurger nor B&H invokes CREB here."
      }
    }
  },
  {
    "id": "nrm-q270",
    "number": 270,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Why \"Brain Maps\" Are Not \"Internal Pictures\"",
    "sourceAnchor": "Bennett & Hacker (2003), Ch. 4–5; Daniel Dennett (1991)",
    "stem": "Retinotopic maps in primary visual cortex V1 preserve neighborhood topology of the visual field. Why do Bennett & Hacker (and Dennett) warn against saying \"the brain *looks at* the map on V1\"?",
    "options": [
      "Because topological preservation in V1 is a spatial wiring layout facilitating local edge-filtering—positing an inner observer *looking at* V1 reproduces the Cartesian Theater homunculus regress without explaining vision",
      "Because V1 contains zero topographic organization across visual quadrants",
      "Because retinal photoreceptors transmit images wirelessly to the cerebellum",
      "Because topological maps violate Huneman’s graph theory"
    ],
    "correctIndex": 0,
    "correctExplanation": "Both B&H and Dennett converge against the \"inner picture\" myth: V1’s retinotopy optimizes short wiring for local orientation/spatial-frequency operations; no inner eye inspects V1 like a photograph.",
    "teachingTakeaway": "Retinotopy = wiring efficiency for local filters, NOT a cinema screen watched by an inner miniature eye.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Empirical Falsehood",
        "whyTempting": "None.",
        "refutation": "V1 famously exhibits crisp contralateral retinotopic organization."
      },
      "2": {
        "trapName": "Anatomical Nonsense",
        "whyTempting": "None.",
        "refutation": "Retina projects via optic nerve and LGN directly to V1."
      },
      "3": {
        "trapName": "Subfield 2 Misfit",
        "whyTempting": "Uses Huneman.",
        "refutation": "Retinotopy is spatial sensory layout, unrelated to refuting graph topology."
      }
    }
  },
  {
    "id": "nrm-q271",
    "number": 271,
    "tier": "Basic",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Understanding \"Bayes Factor\" in Poldrack’s Framework",
    "sourceAnchor": "Russell A. Poldrack (2006, 2011)",
    "stem": "In Bayesian reverse inference, what ratio defines the *Bayes Factor* (or likelihood ratio) determining how strongly observing activation A shifts belief toward cognitive process C?",
    "options": [
      "The sum of prior probability plus p-value: P(C) + p",
      "The ratio of true-positive activation rate to non-specific false-alarm rate: P(A | C) / P(A | ¬C)",
      "The difference between BOLD latency and EEG latency in seconds",
      "The number of voxels in the anterior insula divided by cortical thickness"
    ],
    "correctIndex": 1,
    "correctExplanation": "In Bayes’ odds form, Posterior Odds = Prior Odds × [P(A | C) / P(A | ¬C)]. When P(A | C) ≈ P(A | ¬C), the Bayes Factor ≈ 1, meaning activation A carries almost zero diagnostic information about C.",
    "teachingTakeaway": "Bayes Factor = P(A|C) / P(A|¬C): if ≈ 1, brain activation tells you virtually nothing about which state occurred.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Formula Fabrication",
        "whyTempting": "Uses probability terms.",
        "refutation": "Adding a prior and a frequentist p-value has no Bayesian meaning."
      },
      "2": {
        "trapName": "Physics Confusion",
        "whyTempting": "Mentions BOLD/EEG.",
        "refutation": "Temporal lag differences do not define Bayesian likelihood ratios."
      },
      "3": {
        "trapName": "Anatomical Nonsense",
        "whyTempting": "Uses insula.",
        "refutation": "Voxel-count ratios do not measure task selectivity."
      }
    }
  },
  {
    "id": "nrm-q272",
    "number": 272,
    "tier": "Expert",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Causal Connectivity (DCM) vs. Functional Connectivity",
    "sourceAnchor": "Karl J. Friston (2011, Brain Connectivity); Carl Craver (2007)",
    "stem": "In neuroimaging, how does *functional connectivity* differ fundamentally from *effective (causal) connectivity*?",
    "options": [
      "Functional connectivity proves Nagelian bridge laws while effective connectivity disproves them",
      "Functional connectivity requires surgical craniotomy while effective connectivity is purely philosophical",
      "Functional connectivity measures *undirected statistical correlation* across regional time-series (vulnerable to common inputs and vascular lag), whereas effective connectivity models *directed causal influence* across explicit generative or interventional circuit parameters",
      "Both terms are exact synonyms for Poldrack’s Neurosynth priors"
    ],
    "correctIndex": 2,
    "correctExplanation": "Friston (2011) sharpened the crucial distinction: two areas ticking together (\"functional connectivity\") could share an unseen third driver *Z* or vascular wave, whereas effective connectivity (DCM, Granger/perturbation models) aims at directed causal coupling—though observational DCM still remains model-dependent without direct perturbation.",
    "teachingTakeaway": "Functional connectivity = undirected statistical co-variation; Effective connectivity = directed causal influence model.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Subfield 1 Mashup",
        "whyTempting": "Uses Nagel.",
        "refutation": "Connectivity definitions belong to neuroimaging time-series analysis."
      },
      "1": {
        "trapName": "Method Inversion",
        "whyTempting": "None.",
        "refutation": "Resting-state functional connectivity uses non-invasive fMRI."
      },
      "3": {
        "trapName": "Conflation Error",
        "whyTempting": "Both involve fMRI statistics.",
        "refutation": "Friston explicitly warns researchers never to report undirected correlation as causal wiring."
      }
    }
  },
  {
    "id": "nrm-q273",
    "number": 273,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Why Lesion Localization ≠ Function Localization",
    "sourceAnchor": "John Hughlings Jackson (1874); Bennett & Hacker (2003); Krakauer (2017)",
    "stem": "Nineteenth-century neurologist John Hughlings Jackson warned: *\"To locate the damage which destroys speech and to locate speech are two different things.\"* Which two modern lessons echo Jackson’s warning?",
    "options": [
      "BOLD fMRI signals are unaffected by white-matter tract lesions",
      "Speech resides exclusively in the spinal cord rather than cerebral cortex",
      "Broca’s aphasia proves humans cannot communicate non-verbally",
      "Lesioning Area A can halt speech via *diaschisis*, cutting passing *white-matter tracts*, or removing *permissive tonic input*—and conversely, speech itself is a distributed personal capacity rather than a tiny physical pellet sitting in Broca’s area"
    ],
    "correctIndex": 3,
    "correctExplanation": "Jackson’s maxim anticipates both modern network neuropsychology (cutting a fiber cable or removing permissive input breaks a function produced by a distributed circuit) and Bennett & Hacker’s caution against reifying functions inside one cortical spot.",
    "teachingTakeaway": "Jackson’s Law: Destroying part X breaks behavior B ≠ behavior B lives inside part X.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Physiological Falsehood",
        "whyTempting": "None.",
        "refutation": "White-matter disconnections visibly reshape downstream cortical BOLD networks."
      },
      "1": {
        "trapName": "Anatomical Absurdity",
        "whyTempting": "None.",
        "refutation": "Speech articulation and syntax depend heavily on perisylvian cortex and subcortical loops."
      },
      "2": {
        "trapName": "Clinical Falsehood",
        "whyTempting": "None.",
        "refutation": "Non-fluent Broca’s patients often retain strong gesture and comprehension."
      }
    }
  },
  {
    "id": "nrm-q274",
    "number": 274,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Critiquing \"The Brain Computes\" vs. \"The Brain Decides\"",
    "sourceAnchor": "Gualtiero Piccinini (2015); Bennett & Hacker (2003)",
    "stem": "Why do philosophers of computation (like Gualtiero Piccinini) agree with Bennett & Hacker on *\"the brain decides\"* while *disagreeing* with them on *\"neural circuits compute\"*?",
    "options": [
      "Because personal psychological predicates like \"deciding\" or \"hoping\" require whole-agent intentionality, whereas *physical computation* (manipulation of medium-independent vehicles under rules) is a mechanistic subpersonal engineering property legitimately realized by neural circuits",
      "Because neural circuits run literal Microsoft Windows operating systems",
      "Because Piccinini proves brains cannot physically cause bodily movement",
      "Because computation violates Craver’s Mutual Manipulability"
    ],
    "correctIndex": 0,
    "correctExplanation": "Piccinini’s mechanistic account of physical computation draws a principled boundary: subpersonal neural networks genuinely *compute* (medium-independent vehicle processing) without thereby *believing*, *deciding*, or *feeling* as whole persons do.",
    "teachingTakeaway": "Subpersonal circuits can literally *compute* (mechanistically) without literally *hoping* or *deciding* as agents.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hardware Joke",
        "whyTempting": "None.",
        "refutation": "Physical computation is substrate-neutral, not tied to commercial OS software."
      },
      "2": {
        "trapName": "Epiphenomenalist Error",
        "whyTempting": "None.",
        "refutation": "Piccinini is a mechanistic physicalist."
      },
      "3": {
        "trapName": "Compatibility Error",
        "whyTempting": "Uses Craver.",
        "refutation": "Piccinini builds physical computation *directly on* Craverian mechanistic explanation!"
      }
    }
  },
  {
    "id": "nrm-q275",
    "number": 275,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Vascular Steal & \"Negative BOLD\" Confounds",
    "sourceAnchor": "Nikos Logothetis (2008); Amir Shmuel et al. (2006)",
    "stem": "Suppose neighboring Region B shows a *negative* BOLD dip whenever Region A activates strongly. Before concluding \"Area A inhibits neurons in Area B,\" what vascular non-neural explanation must neuroscientists rule out?",
    "options": [
      "Topological hub collapse across the corpus callosum",
      "Baker’s Cognitive Suicide erasing negative numbers",
      "Wittgensteinian grammar forbidding negative MRI contrasts",
      "*\"Vascular steal\"*—where rapid arteriolar dilation in strongly active Region A diverts shared arterial blood pressure away from adjacent Region B without neural inhibition"
    ],
    "correctIndex": 3,
    "correctExplanation": "Because BOLD reads plumbing/blood supply, adjacent regions sharing an arterial tree can show purely hemodynamic \"vascular steal\" dips—whereas true neural suppression requires confirming reduced LFP/spiking directly (as Shmuel et al. 2006 checked in monkey V1).",
    "teachingTakeaway": "Negative BOLD ≠ automatic neural inhibition: always check for plumbing-level *vascular steal*!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Subfield 2 Misfit",
        "whyTempting": "Uses topology.",
        "refutation": "Vascular steal is local arterial hemodynamics, not graph hub deletion."
      },
      "1": {
        "trapName": "Subfield 1 Non-Sequitur",
        "whyTempting": "Uses Baker.",
        "refutation": "Unrelated to hemodynamic plumbing."
      },
      "2": {
        "trapName": "Grammar Joke",
        "whyTempting": "Uses Wittgenstein.",
        "refutation": "Unrelated."
      }
    }
  },
  {
    "id": "nrm-q276",
    "number": 276,
    "tier": "Expert",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Bayesian Model Selection vs. Single-Trial Decoding",
    "sourceAnchor": "Russell Poldrack (2011); Karl Friston (2011)",
    "stem": "Why can comparing *predictive out-of-sample cross-validation* across competing encoding models (semantic vs. syntactic vs. low-level visual) still leave researchers unable to declare which model represents the brain’s *unique* mechanism?",
    "options": [
      "Because encoding models cannot run on 3T MRI data",
      "Because cross-validation violates Bayes’ theorem mathematically",
      "Because correlated features in natural stimuli (e.g., visual edges, object category, and emotional salience co-occur in real photos) allow multiple distinct feature spaces to achieve statistically indistinguishable R2 variance explained—*explanatory underdetermination*",
      "Because natural stimuli contain zero semantic information"
    ],
    "correctIndex": 2,
    "correctExplanation": "In naturalistic fMRI/neurophysiology, visual, semantic, and motor variables covary heavily; variance-partitioning often shows large *shared variance*, motivating *orthogonalized synthetic stimuli* and causal perturbations to break equivalence.",
    "teachingTakeaway": "Naturalistic encoding models face collinearity underdetermination: correlated features yield tied R2 scores.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Technical Falsehood",
        "whyTempting": "None.",
        "refutation": "Encoding models (e.g., Gallant, Huth) thrive on 3T fMRI."
      },
      "1": {
        "trapName": "Stats Falsehood",
        "whyTempting": "None.",
        "refutation": "Cross-validation complements Bayesian inference cleanly."
      },
      "3": {
        "trapName": "Absurdity",
        "whyTempting": "None.",
        "refutation": "Natural movies/stories overflow with semantic structure."
      }
    }
  },
  {
    "id": "nrm-q277",
    "number": 277,
    "tier": "Basic",
    "subfield": "mereological-fallacy-measurement",
    "topic": "What \"Selectivity\" Means in Neuroimaging",
    "sourceAnchor": "Russell A. Poldrack (2006)",
    "stem": "If Region X lights up during 95% of Fear studies, 92% of Pain studies, 90% of Attention-Shift studies, and 88% of Math studies, how should we describe Region X’s *sensitivity* vs. *selectivity* for Fear?",
    "options": [
      "Low sensitivity and 100% selectivity for Fear",
      "High *sensitivity* for Fear (95%), yet extremely low *selectivity* for Fear (nearly everything else activates it too)",
      "Zero BOLD responsiveness under neurovascular coupling",
      "Conclusive proof that Fear reduces strictly to Region X via Nagel"
    ],
    "correctIndex": 1,
    "correctExplanation": "Sensitivity = P(A | Fear) = 95% (very high!). Selectivity requires P(A | ¬Fear) to be *low*—since pain, attention, and math all trigger X at ~90%, X has terrible selectivity for Fear.",
    "teachingTakeaway": "High sensitivity [P(A|C)] with high false alarms [P(A|¬C)] = zero diagnostic selectivity.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Exact Inversion",
        "whyTempting": "Swaps sensitivity and selectivity.",
        "refutation": "95% detection during fear is high sensitivity; 90% activation during non-fear ruins selectivity."
      },
      "2": {
        "trapName": "Physiological Contradiction",
        "whyTempting": "None.",
        "refutation": "The stem explicitly states robust activation across four tasks."
      },
      "3": {
        "trapName": "Reductionist Non-Sequitur",
        "whyTempting": "Uses Nagel.",
        "refutation": "Multi-task activation refutes clean one-to-one emotional localization."
      }
    }
  },
  {
    "id": "nrm-q278",
    "number": 278,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Single-Neuron \"Jennifer Aniston\" Cells vs. Distributed Coding",
    "sourceAnchor": "Rodrigo Quian Quiroga et al. (Nature, 2005); Bennett & Hacker (2003)",
    "stem": "When Quiroga et al. (2005) found human medial temporal lobe neurons firing selectively to photos and written names of Jennifer Aniston, why did neuroscientists *warn* against calling it a \"grandmother cell that recognizes Jennifer Aniston\"?",
    "options": [
      "Because Quiroga et al. used BOLD fMRI rather than microelectrodes",
      "Because medial temporal lobe neurons never fire action potentials",
      "Because recording one sparse neuron firing during a tiny stimulus set neither proves that neuron responds exclusively to one person across the whole universe nor implies that one single cell *recognizes* anything on its own without a vast distributed ensemble",
      "Because the cell proved Searle’s Biological Naturalism false"
    ],
    "correctIndex": 2,
    "correctExplanation": "Quiroga himself emphasized *sparse distributed coding* (not literal one-neuron \"grandmother cells\"): testing 100 stimuli leaves millions untested, and recognition requires coordinated population activity across sensory, hippocampal, and prefrontal networks.",
    "teachingTakeaway": "Even \"concept cells\" participate in sparse distributed ensembles—never literal lone-cell recognition.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Modality Error",
        "whyTempting": "Mixes methods.",
        "refutation": "Quiroga et al. used invasive single-unit microelectrodes in neurosurgical patients."
      },
      "1": {
        "trapName": "Physiological Falsehood",
        "whyTempting": "None.",
        "refutation": "Human epilepsy depth-electrodes recorded sharp spiking action potentials."
      },
      "3": {
        "trapName": "Philosophical Non-Sequitur",
        "whyTempting": "Uses Searle.",
        "refutation": "Concept cells are physical cortical firing consistent with Searle’s biological locus view."
      }
    }
  },
  {
    "id": "nrm-q279",
    "number": 279,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Triangulating Correlation, Lesion, and Stimulation",
    "sourceAnchor": "Adina L. Roskies (2008); Carl Craver (2007); John Krakauer (2017)",
    "stem": "Which experimental triad provides the gold-standard triangulation resolving the limits of observational neuroimaging, chronic lesions, and single-site stimulation?",
    "options": [
      "(1) Task-locked neuronal/imaging recording (co-variation) + (2) Acute reversible loss-of-function perturbation like TMS/optogenetic silencing (necessity) + (3) Patterned gain-of-function stimulation matched to natural manifolds (sufficiency)",
      "(1) fMRI subtraction + (2) Uncorrected reverse inference + (3) Mereological headlines",
      "(1) Nagelian bridge laws + (2) Baker’s Cognitive Suicide + (3) Hempelian shadows",
      "(1) Resting-state DMN scan + (2) Two-sentence ordinary language audit + (3) Vascular steal"
    ],
    "correctIndex": 0,
    "correctExplanation": "Combining forward observational tracking with reversible necessity (silencing) and physiologically realistic sufficiency (patterned gain-of-function) overcomes the blind spots of each standalone tool.",
    "teachingTakeaway": "Gold-standard causal neuroscience = Recording + Acute Loss-of-Function + Realistic Gain-of-Function.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Triple Fallacy List",
        "whyTempting": "Uses famous topics.",
        "refutation": "Every item in Option 1 is an *error* to avoid!"
      },
      "2": {
        "trapName": "Subfield 1/2 Salad",
        "whyTempting": "Uses famous phrases.",
        "refutation": "None are empirical neuroscientific triangulation tools."
      },
      "3": {
        "trapName": "Confound Collection",
        "whyTempting": "Mentions DMN/language.",
        "refutation": "Vascular steal is an artifact, not a validation tool."
      }
    }
  },
  {
    "id": "nrm-q280",
    "number": 280,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Bennett & Hacker on \"The Brain Makes Predictions\"",
    "sourceAnchor": "Bennett & Hacker (2003); Jakob Hohwy (2013); Andy Clark (2016)",
    "stem": "When contemporary Predictive Processing theorists write \"early visual cortex *predicts* incoming sensory signals and *minimizes surprise*,\" how do Dennettian functionalists and Bennett–Hacker Wittgensteinians react?",
    "options": [
      "B&H embrace \"the cortex guesses\" while Dennett condemns all predictive coding",
      "Both agree early visual cortex holds literal English propositions about tomorrow’s weather",
      "Dennett/Clark accept \"prediction\" as rigorous subpersonal information-theoretic error coding (generative top-down signals subtracted from bottom-up inputs), whereas B&H warn that literal \"predicting\" and \"guessing\" apply only to conscious persons",
      "Both claim Predictive Processing relies on Logothetis’s draining veins"
    ],
    "correctIndex": 2,
    "correctExplanation": "Predictive Processing uses \"prediction\" mathematically (hierarchical top-down expected firing subtracted from bottom-up input); functionalists view this as classic subpersonal homuncular shorthand, while B&H-style critics urge keeping mathematical signal-comparison distinct from personal epistemic guessing.",
    "teachingTakeaway": "In Predictive Processing, \"cortex predicts\" = mathematical top-down signal subtraction, NOT a little person placing bets.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Total Inversion",
        "whyTempting": "Reverses Dennett and B&H.",
        "refutation": "Dennett champions predictive subpersonal coding; B&H critique anthropomorphic verbs."
      },
      "1": {
        "trapName": "Folk Literalism",
        "whyTempting": "Misses Bayesian signal subtraction.",
        "refutation": "Predictive coding uses continuous neural gain/error units, not English sentences."
      },
      "3": {
        "trapName": "Vascular Mashup",
        "whyTempting": "Uses Logothetis.",
        "refutation": "Predictive coding models cortical layer microcircuits, not draining veins."
      }
    }
  },
  {
    "id": "nrm-q281",
    "number": 281,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Why \"No Significant Difference\" Is Not \"Identical Brain Activity\"",
    "sourceAnchor": "Russell Poldrack (2011); Henson (2005)",
    "stem": "Suppose Task X activates Area A (p = 0.03) and does not significantly activate Area B (p = 0.07). Why is concluding \"Area A is selectively involved in Task X whereas Area B is not\" statistically invalid?",
    "options": [
      "Because \"the difference between significant and not significant is not itself statistically significant\" (Gelman & Stern)—you must test the direct A-vs.-B interaction contrast rather than comparing thresholded pass/fail flags",
      "Because p = 0.03 is numerically larger than p = 0.07",
      "Because fMRI cannot measure Area A and Area B inside the same skull",
      "Because Bayes’ theorem forbids p-values below 0.05"
    ],
    "correctIndex": 0,
    "correctExplanation": "Gelman & Stern’s classic statistical fallacy (\"The Difference Between 'Significant' and 'Not Significant' Is Not Itself Statistically Significant\") plagues neuroimaging claims of regional specificity whenever researchers fail to test the direct Region × Condition interaction.",
    "teachingTakeaway": "Pass vs. Fail at p=0.05 ≠ significant difference between regions! Always test the direct interaction.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Arithmetic Reversal",
        "whyTempting": "None.",
        "refutation": "0.03 is smaller than 0.07."
      },
      "2": {
        "trapName": "Technical Falsehood",
        "whyTempting": "None.",
        "refutation": "Whole-brain fMRI images all cortical areas simultaneously."
      },
      "3": {
        "trapName": "Bayes Myth",
        "whyTempting": "None.",
        "refutation": "Frequentist p-values and Bayesian analyses are distinct statistical frameworks."
      }
    }
  },
  {
    "id": "nrm-q282",
    "number": 282,
    "tier": "Expert",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Causal Scrubbing / Perturbation vs. Observational Probing in Brain & AI",
    "sourceAnchor": "Ritchie, Kaplan & Klein (2019); Roskies (2008)",
    "stem": "In both fMRI decoding and deep-learning linear probing, why does *high out-of-sample decoding accuracy* still fail to establish *mechanistic causal role*?",
    "options": [
      "Because causal interventions only work in non-physical Cartesian dualism",
      "Because cross-validation guarantees zero false positives on correlated variables",
      "Because biological neurons cannot transmit linear combinations of inputs",
      "Because linear decodability shows only *statistical mutual information* (which can come from upstream/downstream epiphenomena or correlated nuisance cues), whereas causal role requires testing whether *intervening* on that encoded subspace alters behavioral output"
    ],
    "correctIndex": 3,
    "correctExplanation": "Whether probing human voxels (Ritchie–Kaplan–Klein) or LLM residual streams, a linear probe detects *encoded mutual information*—never guaranteeing the system itself reads or uses that subspace downstream without interventional ablation/patching.",
    "teachingTakeaway": "Linear probes & MVPA show *information is present*; only causal perturbation shows *information is used*.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Dualist Nonsense",
        "whyTempting": "None.",
        "refutation": "Interventions operate strictly on physical circuits."
      },
      "1": {
        "trapName": "Cross-Validation Myth",
        "whyTempting": "Cross-validation stops *overfitting* to noise.",
        "refutation": "If a confounding cue (e.g., reaction time) genuinely correlates with label in *test* trials too, cross-validation passes effortlessly!"
      },
      "2": {
        "trapName": "Biophysical Falsehood",
        "whyTempting": "None.",
        "refutation": "Dendritic integration routinely computes weighted linear-nonlinear sums."
      }
    }
  },
  {
    "id": "nrm-q283",
    "number": 283,
    "tier": "Basic",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Personal-Level Pain vs. Subpersonal Nociception",
    "sourceAnchor": "Daniel Dennett (1969); Bennett & Hacker (2003)",
    "stem": "Which conceptual distinction cleanly separates *\"nociception\"* from *\"pain\"* in neurophilosophy?",
    "options": [
      "Nociception happens only in humans while pain happens only in thermometers",
      "Nociception is the subpersonal physiological detection and transmission of tissue-damaging stimuli by peripheral C/A-delta fibers and spinal/brainstem pathways; pain is a personal-level conscious aversive experience that can diverge from raw nociception (e.g., placebo analgesia or phantom limb pain)",
      "Nociception is a Wittgensteinian grammatical fallacy while pain is an fMRI voxel",
      "Pain and nociception are exact Nagelian synonyms with zero dissociation"
    ],
    "correctIndex": 1,
    "correctExplanation": "Soldiers injured in battle can have intense nociceptor firing without felt pain, while phantom-limb patients feel agonizing pain without peripheral nociceptors—cleanly demonstrating subpersonal nociceptive signaling vs. personal-level pain.",
    "teachingTakeaway": "Nociception (subpersonal threat signaling) ≠ Pain (personal conscious suffering).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Absurd Reversal",
        "whyTempting": "None.",
        "refutation": "Thermometers do not feel pain."
      },
      "2": {
        "trapName": "Category Salad",
        "whyTempting": "Uses suite terms.",
        "refutation": "Nociception is real neurophysiology, not a fallacy."
      },
      "3": {
        "trapName": "Identity Error",
        "whyTempting": "Sounds reductive.",
        "refutation": "Clinical dissociations (analgesia, phantom limbs, chronic neuropathic pain) refute 1:1 equivalence."
      }
    }
  },
  {
    "id": "nrm-q284",
    "number": 284,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Why \"Reverse Inference\" Fails Even With p < 0.0001",
    "sourceAnchor": "Russell A. Poldrack (2006)",
    "stem": "An fMRI paper reports that amygdala activation during Task T reached massive statistical significance (p < 0.0001) and therefore concludes \"Task T must involve emotional fear.\" Why does p < 0.0001 NOT rescue this reverse inference?",
    "options": [
      "Because small p-values prove Bennett & Hacker’s Mereological Fallacy",
      "Because p < 0.0001 means the effect occurred by pure coin-flip chance",
      "Because amygdala blood supply contains no deoxyhemoglobin",
      "Because p < 0.0001 only measures reliability of *Task T activating the amygdala* [against null noise], saying zero about how often *non-fear tasks* [P(Amygdala | ¬Fear)] also activate the amygdala reliably"
    ],
    "correctIndex": 3,
    "correctExplanation": "Tiny p-values establish statistical reliability of the *forward* observation (Task T → Amygdala above baseline), NOT task *specificity* across the cognitive space. A hub can activate reliably at p < 0.0001 for dozens of different processes.",
    "teachingTakeaway": "Low p-value proves *reliability* of A during T—never *exclusivity* of A for mental state C!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Non-Sequitur",
        "whyTempting": "Uses B&H.",
        "refutation": "P-values are statistical frequentist metrics, unrelated to part–whole grammar."
      },
      "1": {
        "trapName": "P-Value Misread",
        "whyTempting": "None.",
        "refutation": "Small p means strong evidence against the forward null hypothesis, not random chance."
      },
      "2": {
        "trapName": "Physiological Falsehood",
        "whyTempting": "None.",
        "refutation": "The amygdala is richly vascularized."
      }
    }
  },
  {
    "id": "nrm-q285",
    "number": 285,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Animal Neuroethics & Criteria vs. Neural Evidence",
    "sourceAnchor": "Bennett & Hacker (2003); Marian Stamp Dawkins; Jonathan Birch (2024)",
    "stem": "How does the Criteria vs. Symptoms debate enter contemporary animal sentience science (e.g., octopus or decapod crustacean pain assessment)?",
    "options": [
      "By declaring animals have no physical brains",
      "By demanding octopuses pass a spoken English Wittgensteinian grammar exam before recognizing nociception",
      "Researchers combine behavioral *criterial* markers (wound-tending, conditioned place avoidance, self-administration of analgesics) with neural *mechanistic* markers (nociceptors + integrative central regions), avoiding reliance on either anthropomorphic folk claims or disembodied single-spike markers alone",
      "By reducing sentience strictly to mammalian 3T fMRI BOLD scans"
    ],
    "correctIndex": 2,
    "correctExplanation": "Jonathan Birch’s 2021/2024 sentience criteria (adopted in UK animal welfare legislation) explicitly triangulate whole-animal protective/motivational behavioral criteria alongside integrative neuroanatomy—bridging B&H’s behavioral grounding with evolutionary neurobiology.",
    "teachingTakeaway": "Animal sentience frameworks triangulate behavioral agency criteria + central integrative neural mechanisms.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Biological Absurdity",
        "whyTempting": "None.",
        "refutation": "Octopuses have ~500 million neurons and rich vertical lobes."
      },
      "1": {
        "trapName": "Linguistic Chauvinism",
        "whyTempting": "Parodies Wittgenstein.",
        "refutation": "Non-linguistic animals satisfy behavioral criteria through avoidance, grooming, and protective trade-offs."
      },
      "3": {
        "trapName": "Mammal Chauvinism",
        "whyTempting": "Uses fMRI.",
        "refutation": "Crustaceans and cephalopods possess distinct non-mammalian nervous systems."
      }
    }
  },
  {
    "id": "nrm-q286",
    "number": 286,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Temporal Resolution Mismatch (Milliseconds vs. Seconds)",
    "sourceAnchor": "Logothetis (2001); Cognitive Neuroimaging Foundations",
    "stem": "Human lexical retrieval and early semantic categorization occur within 150–400 milliseconds, whereas a single BOLD hemodynamic response peaks 4–6 seconds after stimulus onset and spans ~12–15 seconds. What inferential limit follows?",
    "options": [
      "fMRI BOLD signals never localize spatial cortical areas",
      "Human reading comprehension actually takes 6 seconds per word",
      "Standard fMRI cannot directly resolve the rapid millisecond causal order (\"did Area X fire before Area Y at 180ms vs. 240ms?\") without fast electrophysiological methods (MEG/EEG/iEEG) or careful temporal jittering constraints",
      "Hemodynamic lag proves mind-body dualism"
    ],
    "correctIndex": 2,
    "correctExplanation": "Because vascular delays also vary *across brain regions* (different artery transit times!), inferring \"Area A caused Area B because A’s BOLD peaked 300ms earlier\" is treacherous unless validated electrophysiologically.",
    "teachingTakeaway": "Regional vascular-delay heterogeneity breaks naive BOLD timing causality—use MEG/iEEG for millisecond order.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Spatial-Temporal Swap",
        "whyTempting": "Confuses time with space.",
        "refutation": "fMRI excels spatially (millimeters) while lagging temporally (seconds)."
      },
      "1": {
        "trapName": "Behavioral Absurdity",
        "whyTempting": "None.",
        "refutation": "Skilled readers process 3–5 words per second."
      },
      "3": {
        "trapName": "Dualist Leap",
        "whyTempting": "None.",
        "refutation": "Vascular transit delay is pure fluid physiology."
      }
    }
  },
  {
    "id": "nrm-q287",
    "number": 287,
    "tier": "Expert",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Organoids, Assembloids & Mereological Boundaries (2023–2026)",
    "sourceAnchor": "Sergiu Pașca (2022); Bennett & Hacker (2003); Searle (2007)",
    "stem": "As cortical brain organoids display spontaneous synchronized oscillatory waves in a dish, how do Bennett & Hacker vs. John Searle frame the question \"Can a disembodied organoid feel pain or think?\"",
    "options": [
      "Both resolve the question using Poldrack’s Neurosynth reverse inference",
      "Both agree dish organoids routinely pass the bar exam and write legal contracts",
      "Searle denies physical neurons can ever generate consciousness, while B&H claim organoids are whole moral persons",
      "Bennett & Hacker’s criterial view holds a dish of tissue lacking organismic perception/action cannot satisfy criteria for *thinking* or *deciding*, whereas Searle’s Biological Naturalism allows *if* the organoid reproduces sufficient biological causal powers inside thalamocortical tissue, primitive conscious sensations could physically arise inside it"
    ],
    "correctIndex": 3,
    "correctExplanation": "The organoid neuroethics frontier sharpens their exact theoretical divide: B&H anchor mental predicates in embodied whole-animal capacities, while Searle anchors raw conscious experience in internal neurobiological causal machinery (though current organoids lack thalamocortical architecture).",
    "teachingTakeaway": "Organoid consciousness divides B&H (needs whole-animal behavioral capacities) from Searle (needs internal biological locus).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Modality Mashup",
        "whyTempting": "Uses Poldrack.",
        "refutation": "Neurosynth indexes adult human task fMRI, inapplicable to dish organoids."
      },
      "1": {
        "trapName": "Sci-Fi Absurdity",
        "whyTempting": "None.",
        "refutation": "Organoids are millimeter-scale cell clusters without language or motor bodies."
      },
      "2": {
        "trapName": "Exact Double Inversion",
        "whyTempting": "Reverses Searle and B&H.",
        "refutation": "Searle argues brains *do* cause consciousness biologically; B&H deny sub-organismic tissue counts as a person."
      }
    }
  },
  {
    "id": "nrm-q288",
    "number": 288,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Translating Mereological Phrases Cleanly",
    "sourceAnchor": "Bennett & Hacker (2003), Ch. 3",
    "stem": "Which revision converts the mereologically confused sentence *\"The hippocampus remembers where you parked your car\"* into conceptually rigorous neuroscientific prose?",
    "options": [
      "\"Parking locations are stored as immaterial propositions inside cerebrospinal fluid.\"",
      "\"The hippocampus reminds the amygdala where the prefrontal cortex parked the car.\"",
      "\"The person remembers where they parked their car by virtue of intact hippocampal-cortical memory consolidation and retrieval circuits.\"",
      "\"No brain structure contributes causally to human episodic memory.\""
    ],
    "correctIndex": 2,
    "correctExplanation": "Bennett & Hacker’s constructive reform is simple and scientifically empowering: keep psychological verbs (\"remembers\") anchored on the *person*, and state accurately that hippocampal circuits *enable* that capacity.",
    "teachingTakeaway": "Clean fix: \"[Person] performs [psychological act] *in virtue of / enabled by* [neural circuit activity].\"",
    "distractorAnalysis": {
      "0": {
        "trapName": "Dualist CSF Myth",
        "whyTempting": "None.",
        "refutation": "Pure nonsense."
      },
      "1": {
        "trapName": "Compounded Mereology",
        "whyTempting": "Sounds vivid.",
        "refutation": "Multiplies tiny homunculi talking across lobes!"
      },
      "3": {
        "trapName": "Anti-Neuroscience Overreaction",
        "whyTempting": "Assumes avoiding mereology means denying brain roles.",
        "refutation": "B&H strongly endorse specifying exact causal neural *enablers* of memory."
      }
    }
  },
  {
    "id": "nrm-q289",
    "number": 289,
    "tier": "Basic",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Core Subfield 3 Diagnostic Distinction",
    "sourceAnchor": "Suite 07 Subfield 3 Synthesis",
    "stem": "Which pairing correctly links each Subfield 3 scholar to their central methodological warning?",
    "options": [
      "Bennett & Hacker → Mereological part–whole fallacy; Russell Poldrack → Bayesian reverse-inference fallacy; Nikos Logothetis → BOLD tracks synaptic LFPs rather than spiking outputs",
      "Bennett & Hacker → Reverse inference; Russell Poldrack → Mereological fallacy; Nikos Logothetis → Cognitive suicide",
      "Daniel Dennett → Ban all subpersonal functionalism; John Searle → Consciousness is an illusion; Karl Friston → Pure insertion always holds",
      "Ritchie–Klein → Decoding proves causation; Poldrack → P(A|C) always equals P(C|A); Hacker → Brains decide"
    ],
    "correctIndex": 0,
    "correctExplanation": "Bennett & Hacker diagnosed part–whole mereological errors (2003), Poldrack formalized Bayesian reverse inference (2006), and Logothetis proved BOLD tracks perisynaptic LFPs/hemodynamics rather than direct spiking output (2001).",
    "teachingTakeaway": "B&H = Mereology; Poldrack = Reverse Inference Bayes; Logothetis = BOLD tracks LFP input, not spikes.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Swapped Authors",
        "whyTempting": "Uses real names and terms.",
        "refutation": "Reverses B&H and Poldrack and attaches Baker’s Cognitive Suicide to Logothetis."
      },
      "2": {
        "trapName": "Threefold Inversion",
        "whyTempting": "Uses real names.",
        "refutation": "Every thinker is paired with the exact *opposite* of their thesis!"
      },
      "3": {
        "trapName": "Fallacy Endorsement",
        "whyTempting": "Uses real authors.",
        "refutation": "Ritchie–Klein, Poldrack, and Hacker *attack* those exact claims."
      }
    }
  },
  {
    "id": "nrm-q290",
    "number": 290,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Why Resting-State Correlation ≠ Direct Anatomical Connection",
    "sourceAnchor": "Olaf Sporns (2011); Karl Friston (2011)",
    "stem": "Two cortical areas A and C show high resting-state BOLD functional connectivity (r = 0.78) even though tract-tracing proves they have *zero* direct monosynaptic white-matter axons linking them. How is this possible?",
    "options": [
      "Via *polysynaptic* indirect routing (A ↔ B ↔ C), shared subcortical neuromodulatory pacing (thalamus/brainstem), or shared physiological vascular fluctuations",
      "Because white-matter axons do not carry action potentials in living mammals",
      "Because functional connectivity measures direct anatomical fiber tracts exclusively",
      "Because BOLD signals bypass synapses completely through empty skull space"
    ],
    "correctIndex": 0,
    "correctExplanation": "Resting-state functional connectivity reflects statistical temporal correlation, which propagates across multi-step indirect paths, common thalamic drivers, and global respiratory/vascular oscillations without requiring direct monosynaptic wiring.",
    "teachingTakeaway": "High functional connectivity ≠ direct structural axon bundle (polysynaptic paths and common drivers suffice).",
    "distractorAnalysis": {
      "1": {
        "trapName": "Physiological Falsehood",
        "whyTempting": "None.",
        "refutation": "White-matter tracts are myelinated axonal highways."
      },
      "2": {
        "trapName": "Modality Confusion",
        "whyTempting": "Confuses resting-state fMRI with diffusion tractography (DTI).",
        "refutation": "DTI estimates structural white-matter tracts; resting-state fMRI computes BOLD time-series correlations."
      },
      "3": {
        "trapName": "Physics Nonsense",
        "whyTempting": "None.",
        "refutation": "Neural signaling travels along axons and synapses."
      }
    }
  },
  {
    "id": "nrm-q291",
    "number": 291,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Single-Trial Neurofeedback & Agency",
    "sourceAnchor": "Adina Roskies (2008); Real-time fMRI Neurofeedback Studies",
    "stem": "In real-time fMRI neurofeedback, participants watch a bar tracking their own insular BOLD signal and learn to up- or down-regulate it via mental strategies. How does this experiment respect *personal agency* without committing the Mereological Fallacy?",
    "options": [
      "The *person* uses external biofeedback to train self-regulation strategies—properly keeping the human agent as subject while treating insular BOLD modulation as a physical biomarker feedback loop",
      "The insula escapes the skull to view the monitor directly",
      "It proves BOLD fMRI has 1-millisecond temporal resolution",
      "It demonstrates that reverse inference requires zero priors"
    ],
    "correctIndex": 0,
    "correctExplanation": "Neurofeedback makes the *whole person* the active learner steering cognitive strategies in response to an external hemodynamic gauge—avoiding any homuncular myth that the insula \"reads its own screen.\"",
    "teachingTakeaway": "Biofeedback empowers the whole person to regulate neural states via an external gauge—no mereological confusion.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalist Absurdity",
        "whyTempting": "None.",
        "refutation": "Obviously the person’s eyes view the monitor."
      },
      "2": {
        "trapName": "Timing Error",
        "whyTempting": "None.",
        "refutation": "Real-time fMRI feedback still exhibits multi-second hemodynamic lag."
      },
      "3": {
        "trapName": "Bayes Error",
        "whyTempting": "None.",
        "refutation": "Unrelated to Bayesian reverse inference."
      }
    }
  },
  {
    "id": "nrm-q292",
    "number": 292,
    "tier": "Expert",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Dennett’s \"Extended\" Intentional Predicates vs. Dead Metaphors",
    "sourceAnchor": "Daniel C. Dennett (2007); Bennett & Hacker (2007)",
    "stem": "When Dennett argues in 2007 that saying \"the visual cortex *estimates* illumination\" is just as legitimate as saying \"a thermostat *senses* room temperature,\" what precise philosophical move is he making?",
    "options": [
      "He accepts Wittgensteinian ordinary language as supreme legislative law over science",
      "He claims thermostats feel phenomenal qualia of coldness and suffering",
      "He treats intentionality as *graded and functional* (\"as-if\" informational tracking via the Intentional Stance) rather than an all-or-nothing binary owned exclusively by conscious human speakers",
      "He agrees with Searle that thermostats have biological intentionality"
    ],
    "correctIndex": 2,
    "correctExplanation": "Dennett’s graded Intentional Stance allows attenuated, non-conscious informational attributions (\"estimates,\" \"expects,\" \"checks\") across thermostats, immune cells, and cortical modules—whereas Searle demands biological consciousness/intrinsic intentionality and B&H demand whole-animal criteria.",
    "teachingTakeaway": "Three views on \"thermostat/cortex believes\": Dennett = graded functional stance; Searle = biological intrinsic only; B&H = grammatical nonsense.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Hacker Inversion",
        "whyTempting": "None.",
        "refutation": "Dennett mocks ordinary-language policing as \"naive anthropology.\""
      },
      "1": {
        "trapName": "Panpsychist Caricature",
        "whyTempting": "Critics accuse Dennett of attributing feelings to thermostats.",
        "refutation": "Dennett explicitly distinguishes *attenuated informational stance* from conscious human suffering."
      },
      "3": {
        "trapName": "Searle Contrast Error",
        "whyTempting": "Both attack B&H.",
        "refutation": "Searle famously denies thermostats have intrinsic intentionality (\"Chinese Room\" / biological naturalism)."
      }
    }
  },
  {
    "id": "nrm-q293",
    "number": 293,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Why \"Brain-Scan Lie Detection\" Fails Current Scientific Standards",
    "sourceAnchor": "Martha Farah et al. (Nature Reviews Neuroscience, 2014); Russell Poldrack (2011)",
    "stem": "Which combination of methodological flaws undermines commercial fMRI \"brain-scan lie detection\" in real-world forensic settings?",
    "options": [
      "Lying occurs strictly in the peripheral fingertips rather than the head",
      "fMRI scans detect only cerebrospinal fluid and never gray matter",
      "Low base-rate reverse-inference specificity (PFC/ACC light up for anxiety, cognitive load, and memory effort alike), pure-insertion failure across rehearsed vs. spontaneous lies, and extreme vulnerability to simple physical/mental countermeasures",
      "Commercial lie detectors use optogenetic lasers forbidden in courtrooms"
    ],
    "correctIndex": 2,
    "correctExplanation": "Farah et al. (2014) and Poldrack showed forced-choice lab lying tasks fail external forensic validity: anxiety or working memory in innocent suspects mimics \"deception\" networks, and subtle mental arithmetic or finger-tapping disrupts decoding accuracy.",
    "teachingTakeaway": "Forensic fMRI lie detection fails on reverse inference, cognitive-load confounds, and trivial countermeasures.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Anatomical Nonsense",
        "whyTempting": "None.",
        "refutation": "Polygraphs measure peripheral skin conductance, not fMRI."
      },
      "1": {
        "trapName": "Technical Falsehood",
        "whyTempting": "None.",
        "refutation": "fMRI detects cortical gray-matter BOLD cleanly."
      },
      "3": {
        "trapName": "Modality Fabrication",
        "whyTempting": "None.",
        "refutation": "Lie-detection fMRI uses non-invasive MRI, not optogenetics."
      }
    }
  },
  {
    "id": "nrm-q294",
    "number": 294,
    "tier": "Basic",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Sensory Perception: Eyes, Brains, or Persons?",
    "sourceAnchor": "Bennett & Hacker (2003), Ch. 4",
    "stem": "According to Bennett and Hacker, when you look at a red apple, what is the accurate mereological description of your eyes, visual cortex, and yourself?",
    "options": [
      "*You* (the whole human being) see the apple, *using* your eyes and visual cortex—neither the retina nor V1 literally \"sees\" an apple",
      "*Your V1* sees the apple and mails a postcard to *your soul*",
      "*Your retina* sees the apple while *you* remain blind to it",
      "*Your visual cortex* is completely unnecessary for human vision"
    ],
    "correctIndex": 0,
    "correctExplanation": "Just as *you* run *with* your legs (legs don’t run races) and *you* write *with* your hand, *you* see *with* your eyes and brain—organs are enabling instruments of the whole organism.",
    "teachingTakeaway": "You see *with* eyes and visual cortex, just as you walk *with* legs.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Cartesian Homunculus",
        "whyTempting": "Classic dualist picture.",
        "refutation": "Critiqued relentlessly by both B&H and Dennett."
      },
      "2": {
        "trapName": "Part–Whole Absurdity",
        "whyTempting": "None.",
        "refutation": "Retinas transduce photons; persons perceive apples."
      },
      "3": {
        "trapName": "Biological Denial",
        "whyTempting": "None.",
        "refutation": "V1 lesions cause cortical blindness—proving V1 is an indispensable *enabler* of sight."
      }
    }
  },
  {
    "id": "nrm-q295",
    "number": 295,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Comparing \"Subpersonal Homunculi\" vs. \"Mereological Error\" in Vision Science",
    "sourceAnchor": "David Marr (1982); Bennett & Hacker (2003); Daniel Dennett (2007)",
    "stem": "In David Marr’s computational theory of vision, early visual modules \"compute a 2.5D sketch from binocular disparity.\" How do Bennett & Hacker vs. Dennett interpret Marr’s wording?",
    "options": [
      "Dennett rejects Marr because Marr used mathematics instead of ordinary English",
      "Both denounce David Marr as an unscientific vitalist",
      "Both claim Marr proved human eyes contain tiny pencils drawing sketches",
      "Bennett & Hacker object to calling neural edge-operations \"sketching\" or \"interpreting cues,\" whereas Dennett celebrates Marr as a textbook triumph of subpersonal homuncular functionalism discharging intelligence into mathematical filters"
    ],
    "correctIndex": 3,
    "correctExplanation": "B&H actually devoted sections of *Philosophical Foundations* to critiquing Marr’s computational idioms (\"the brain constructs descriptions\"), whereas Dennett cites Marr as golden proof that subpersonal intentional/computational decomposition unlocks real visual neuroscience.",
    "teachingTakeaway": "David Marr’s 2.5D sketch splits the room cleanly: B&H critique his cognitive idioms; Dennett hails him as hero.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Thinker Inversion",
        "whyTempting": "None.",
        "refutation": "Dennett champions Marr’s computational formalism."
      },
      "1": {
        "trapName": "Double Falsehood",
        "whyTempting": "None.",
        "refutation": "Marr is a towering computational physicalist."
      },
      "2": {
        "trapName": "Literalist Absurdity",
        "whyTempting": "None.",
        "refutation": "Obviously a computational metaphor."
      }
    }
  },
  {
    "id": "nrm-q296",
    "number": 296,
    "tier": "Expert",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Bayes Factor Calculation for High-Selectivity Biomarkers",
    "sourceAnchor": "Russell A. Poldrack (2006)",
    "stem": "Contrast the weak amygdala case with a hypothetical selective neural pattern S: prior P(C) = 0.25, sensitivity P(S | C) = 0.80, and non-specific false alarm rate P(S | ¬C) = 0.05. What is the Bayes Factor and posterior P(C | S)?",
    "options": [
      "Bayes Factor = 0.05; posterior P(C | S) ≈ 0.01",
      "Bayes Factor = 1.6; posterior P(C | S) ≈ 0.30",
      "Bayes Factor = 16; posterior P(C | S) ≈ 0.84 (84%)—showing strong genuine reverse inference when P(S | ¬C) is genuinely low",
      "Bayes Factor = 80; posterior P(C | S) = 1.00"
    ],
    "correctIndex": 2,
    "correctExplanation": "BF = P(S | C) / P(S | ¬C) = 0.80 / 0.05 = 16! And P(C | S) = (0.80 × 0.25) / [(0.80 × 0.25) + (0.05 × 0.75)] = 0.20 / (0.20 + 0.0375) = 0.20 / 0.2375 ≈ 0.842 (84%). Low false alarms across non-target tasks rescue reverse inference!",
    "teachingTakeaway": "When P(S | ¬C) drops to 0.05, BF jumps to 16 and posterior leaps from 25% → 84%!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Inverted Ratio",
        "whyTempting": "Divides false alarm by sensitivity.",
        "refutation": "BF puts true positive P(S|C) in the numerator."
      },
      "1": {
        "trapName": "Decimal Error",
        "whyTempting": "Divides 0.80 / 0.5 instead of 0.05.",
        "refutation": "0.80 / 0.05 = 16, yielding strong Bayesian confirmation."
      },
      "3": {
        "trapName": "Certainty Overclaim",
        "whyTempting": "Multiplies 100×.",
        "refutation": "As long as P(S | ¬C) = 0.05 > 0, posterior remains probabilistic (~0.84), never 1.00."
      }
    }
  },
  {
    "id": "nrm-q297",
    "number": 297,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Why \"Single-Voxel\" Claims Fail Even More Often Than Multivariate Maps",
    "sourceAnchor": "Nikolaus Kriegeskorte et al. (2008); Russell Poldrack (2011)",
    "stem": "Even within a specialized region like the Fusiform Face Area (FFA), why do multivariate pattern analyses (MVPA/RSA) reveal finer functional specificity than univariate mean voxel averaging?",
    "options": [
      "Because MVPA directly measures quantum entanglement between faces",
      "Because univariate averaging measures EEG instead of fMRI",
      "Because averaging across hundreds of thousands of neurons inside a macro-ROI washes out distributed sub-voxel population coding patterns that distinguish individual stimuli or subcategories even when overall mean blood flow looks identical",
      "Because FFA contains zero blood vessels"
    ],
    "correctIndex": 2,
    "correctExplanation": "Two categories (e.g., happy vs. fearful faces, or shoes vs. chairs) can drive the exact same *mean* energy consumption across a region while evoking distinct spatial *patterns* across voxel sub-populations—exposed by MVPA/RSA.",
    "teachingTakeaway": "Equal mean blood flow can hide distinct spatial pattern codes—hence MVPA/RSA outperforms univariate blobs.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Quantum Nonsense",
        "whyTempting": "None.",
        "refutation": "MVPA uses classical statistical pattern classifiers (SVMs, correlation distance)."
      },
      "1": {
        "trapName": "Modality Swap",
        "whyTempting": "None.",
        "refutation": "Univariate GLM averaging is standard fMRI analysis."
      },
      "3": {
        "trapName": "Physiological Absurdity",
        "whyTempting": "None.",
        "refutation": "FFA produces robust vascular BOLD responses."
      }
    }
  },
  {
    "id": "nrm-q298",
    "number": 298,
    "tier": "Advanced",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Causal Modeling of Subcortical Deep Brain Stimulation (DBS)",
    "sourceAnchor": "Helen Mayberg et al. (2005); Adina Roskies (2008)",
    "stem": "When clinical Deep Brain Stimulation (DBS) targeting subcallosal cingulate white matter relieves severe treatment-resistant depression in some patients, why must neurophilosophers interpret DBS causally with caution regarding *functional localization*?",
    "options": [
      "Because relieving depression via DBS proves Baker’s Cognitive Suicide",
      "Because DBS electrodes operate exclusively via non-physical telepathy",
      "Because electrical current spreads across *passing axonal fiber bundles* linking broad cortical-limbic networks—showing clinical network *hub modulation* rather than proving \"sadness sits in a single millimeter-wide spot\"",
      "Because DBS proves BOLD fMRI has zero hemodynamic delay"
    ],
    "correctIndex": 2,
    "correctExplanation": "Modern tractography-guided DBS (Mayberg lab) confirms clinical efficacy depends on *which distributed white-matter tract bundles* are modulated across ventromedial PFC, cingulate, and subcortical nodes—reinforcing network-circuit causality over naive neo-phrenology.",
    "teachingTakeaway": "DBS modulates *network fiber highways*, not isolated single-spot \"emotion pellets.\"",
    "distractorAnalysis": {
      "0": {
        "trapName": "Subfield 1 Non-Sequitur",
        "whyTempting": "Uses Baker.",
        "refutation": "Unrelated to eliminative materialism."
      },
      "1": {
        "trapName": "Paranormal Distractor",
        "whyTempting": "None.",
        "refutation": "DBS delivers calibrated electrical pulses through implanted electrodes."
      },
      "3": {
        "trapName": "Modality Mashup",
        "whyTempting": "Uses BOLD.",
        "refutation": "DBS is direct electrical stimulation, independent of BOLD lag."
      }
    }
  },
  {
    "id": "nrm-q299",
    "number": 299,
    "tier": "Intermediate",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Unifying the Three Subfields on \"Memory\"",
    "sourceAnchor": "Suite 07 Cross-Subfield Synthesis",
    "stem": "Consider three claims about human episodic memory: (1) \"CREB knockout proves memory reduces completely to one molecule\"; (2) \"NMDA receptors, hippocampal ensembles, and maze navigation form nested levels of one mechanism\"; (3) \"The hippocampus decides which memory to believe.\" Which evaluation diagnoses all three accurately?",
    "options": [
      "All three claims are completely unproblematic and identical",
      "(1) Exemplifies Craver’s mosaic; (2) Commits Mereological Fallacy; (3) Vindicates Nagel’s bridge laws",
      "(1) Commits reverse inference; (2) Refutes physicalism; (3) Exemplifies Bechtel’s recomposition",
      "(1) Overreaches Bickle’s molecular switch by skipping circuit/content; (2) Exemplifies Craver’s multi-level mosaic mechanism; (3) Commits Bennett & Hacker’s Mereological Fallacy"
    ],
    "correctIndex": 3,
    "correctExplanation": "Claim 1 exhibits Bickle’s ruthless-reduction overreach; Claim 2 illustrates Craver’s local multi-level mechanistic mosaic; Claim 3 commits Bennett & Hacker’s Mereological Fallacy by making the hippocampus a believing/deciding agent.",
    "teachingTakeaway": "Memory unifies Suite 07: avoid ruthless reduction overreach (1) & mereological personification (3); build Craverian mosaics (2).",
    "distractorAnalysis": {
      "0": {
        "trapName": "False Collapse",
        "whyTempting": "None.",
        "refutation": "The three claims express sharply conflicting philosophical stances."
      },
      "1": {
        "trapName": "Three-Way Scramble",
        "whyTempting": "Uses suite terms.",
        "refutation": "Every pairing is shifted by one position."
      },
      "2": {
        "trapName": "Wrong Diagnostics",
        "whyTempting": "Uses real terms.",
        "refutation": "CREB knockouts aren’t reverse inference, Craver’s mosaic is physicalist, and \"hippocampus decides\" isn’t recomposition."
      }
    }
  },
  {
    "id": "nrm-q300",
    "number": 300,
    "tier": "Expert",
    "subfield": "mereological-fallacy-measurement",
    "topic": "Grand Synthesis: Auditing a Neurophilosophy Claim",
    "sourceAnchor": "Suite 07 Comprehensive Synthesis (Churchland, Craver, Bechtel, Bennett–Hacker, Poldrack)",
    "stem": "A press release claims: *\"Our fMRI subtraction study (Fearful Face − Neutral Fixation) showed anterior insula activation at p < 0.001, proving the insula consciously experiences moral panic and eliminating folk psychology’s concept of fear.\"* How many distinct Suite 07 errors are packed into that single sentence?",
    "options": [
      "Only one error: neglecting to apply Hodgkin–Huxley equations to the anterior insula",
      "Zero errors—it satisfies Nagel, Craver, Poldrack, and Bennett & Hacker simultaneously",
      "Four compounding errors: (1) Pure-insertion baseline failure (face vs. fixation), (2) Promiscuous Bayesian reverse inference (insula → moral panic), (3) Mereological fallacy (\"the insula experiences\"), and (4) Mistaking single-region BOLD activation for eliminative replacement of folk fear",
      "Only two errors: confusing Searle with Dennett on thermostats"
    ],
    "correctIndex": 2,
    "correctExplanation": "Every clause fails a core Suite 07 gate: (1) comparing emotional faces against blank fixation violates pure insertion; (2) jumping from insula to \"moral panic\" commits Poldrack’s reverse inference; (3) \"the insula consciously experiences\" commits B&H’s Mereological Fallacy; (4) lighting up an insula blob neither reduces nor eliminates folk \"fear\" on Hooker–Churchland standards.",
    "teachingTakeaway": "Mastery of Suite 07 lets you dissect multi-layered neuro-hype cleanly across methodology, metaphysics, and grammar.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Missed Fallacies",
        "whyTempting": "Focuses on missing equations.",
        "refutation": "Hodgkin–Huxley equations aren’t even the issue; four classic fallacies sit right in the text."
      },
      "1": {
        "trapName": "Uncritical Acceptance",
        "whyTempting": "Mimics sensational science journalism.",
        "refutation": "Fails virtually every methodological and philosophical check in Suite 07."
      },
      "3": {
        "trapName": "Irrelevant Reference",
        "whyTempting": "Uses suite thinkers.",
        "refutation": "Thermostats never appear in the press release."
      }
    }
  }
];
