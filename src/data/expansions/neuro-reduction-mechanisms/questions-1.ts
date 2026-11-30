import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    "id": "nrm-q61",
    "number": 61,
    "tier": "Basic",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Nagel’s Two Conditions for Reduction",
    "sourceAnchor": "Ernest Nagel, The Structure of Science (1961), Ch. 11",
    "stem": "In Ernest Nagel’s classical model of heterogeneous intertheoretic reduction, why is the Condition of Connectability required alongside the Condition of Derivability?",
    "options": [
      "Because T2 must first be shown empirically false before T1 can absorb its phenomena",
      "Because the reducing theory T1 lacks the distinctive non-logical vocabulary of the target theory T2",
      "Because deductive logic requires every scientific law to be an a priori analytic definition",
      "Because molecular biology can only explain behavior by skipping intermediate circuits"
    ],
    "correctIndex": 1,
    "correctExplanation": "In heterogeneous reductions (e.g., thermodynamics to statistical mechanics), T2 contains terms like \"temperature\" or \"pain\" absent from T1’s axioms, so bridge principles are needed to connect the vocabularies before logical derivation can proceed.",
    "teachingTakeaway": "Heterogeneous vocabularies require Connectability (bridge laws) before Derivability can run.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Eliminative Premise Import",
        "whyTempting": "New-Wave and eliminativist accounts stress theory replacement when T2 is false.",
        "refutation": "Classical Nagelian reduction aims at retentive derivation of a true or nearly true T2, not refuting T2."
      },
      "2": {
        "trapName": "Bridge Laws as Analytic Synonymy",
        "whyTempting": "Bridge principles act like translation rules between theories.",
        "refutation": "Nagel explicitly treated bridge laws as contingent empirical laws or coordinative postulates, not analytic synonymies."
      },
      "3": {
        "trapName": "Ruthless Reduction Import",
        "whyTempting": "Bickle advocates bypassing intermediate cognitive theories.",
        "refutation": "Skipping intermediate levels is John Bickle’s molecular intervene-and-track model, not Nagel’s deductive model."
      }
    }
  },
  {
    "id": "nrm-q62",
    "number": 62,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Logical Status of Bridge Laws",
    "sourceAnchor": "Ernest Nagel, The Structure of Science (1961), Ch. 11",
    "stem": "How did Ernest Nagel characterize the epistemic status of bridge laws linking \"temperature\" to \"mean molecular kinetic energy\" (or mental kinds to brain states)?",
    "options": [
      "As strictly logical tautologies derivable from pure mathematics alone",
      "As unverifiable metaphysical stipulations immune to experimental revision",
      "As Wittgensteinian grammatical rules governing ordinary everyday speech",
      "As contingent empirical hypotheses or coordinative definitions, not analytic meaning equivalences"
    ],
    "correctIndex": 3,
    "correctExplanation": "Nagel argued bridge laws are not a priori dictionary synonymies; rather, they are empirical correlations or coordinative rules established through physical investigation.",
    "teachingTakeaway": "Bridge laws rest on empirical discovery, not armchair linguistic analysis.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Pure Formalism Confusion",
        "whyTempting": "Derivability uses deductive logic.",
        "refutation": "While deduction connects T1+bridge laws to T2, the bridge laws themselves are non-logical empirical links."
      },
      "1": {
        "trapName": "Dogmatic Positivism Caricature",
        "whyTempting": "Critics sometimes portray empiricist postulates as rigid.",
        "refutation": "Nagel insisted bridge principles remain empirically revisable in light of new theoretical fits."
      },
      "2": {
        "trapName": "Wittgensteinian Import",
        "whyTempting": "Ordinary-language criteria appear later in Bennett & Hacker.",
        "refutation": "Nagel worked in the logical empiricist tradition, opposing ordinary-language constraints on scientific concept formation."
      }
    }
  },
  {
    "id": "nrm-q63",
    "number": 63,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Schaffner’s Corrected Theory Revision",
    "sourceAnchor": "Kenneth Schaffner (1967); C. A. Hooker (1981)",
    "stem": "Why did Kenneth Schaffner and later New-Wave reductionists introduce a \"corrected\" version T2′ of the reduced theory T2?",
    "options": [
      "Because Newtonian mechanics contradicts Galileo’s exact constant-acceleration law unless Galileo’s idealization is corrected",
      "Because bridge laws only work when T2 is translated into ordinary folk idioms first",
      "Because multiple realizability holds only for uncorrected folk theories",
      "Because eliminating T2′ is the sole way to achieve smooth Nagelian identity"
    ],
    "correctIndex": 0,
    "correctExplanation": "In actual scientific history (e.g., Galileo → Newton, Kepler → Newton), the basic theory strictly implies a *corrected* successor T2′ rather than the flawed original T2, motivating the transition from Nagel to Schaffner and Hooker.",
    "teachingTakeaway": "Real science reduces a corrected image T2′, not the literally false original T2.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Folk Translation Inversion",
        "whyTempting": "Reverses the scientific direction of refinement.",
        "refutation": "Corrections refine T2 toward greater precision (T2′), never back toward vague folk speech."
      },
      "2": {
        "trapName": "MR Misplacement",
        "whyTempting": "Combines Fodorian MR with Schaffner’s notation.",
        "refutation": "Multiple realizability arises regardless of whether T2 is idealized or corrected."
      },
      "3": {
        "trapName": "Elimination–Retention Paradox",
        "whyTempting": "Blends smooth retention with bumpy elimination.",
        "refutation": "Eliminating T2′ would be replacement, not smooth reduction."
      }
    }
  },
  {
    "id": "nrm-q64",
    "number": 64,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Hooker–Churchland Image Theory T_I",
    "sourceAnchor": "C. A. Hooker (1981); Patricia Churchland, Neurophilosophy (1986)",
    "stem": "In the Hooker–Churchland New-Wave model of reduction, what role does the \"image\" theory T_I play?",
    "options": [
      "It is a subjective mental picture inside the scientist’s visual cortex during discovery",
      "It is an isomorphic analog constructed inside the reducing theory T_B that approximates a corrected target theory T_O′",
      "It is a folk-psychological theory shielded from empirical falsification by Fodorian autonomy",
      "It is an unreduced special-science disjunction P1 ∨ P2 ∨ Pn used as a bridge law"
    ],
    "correctIndex": 1,
    "correctExplanation": "In New-Wave Reductionism, T_B (e.g., neuroscience) constructs an equipotent structural image T_I within its own ontology; comparing T_I to the old theory T_O determines whether T_O is smoothly retained or bumpily eliminated.",
    "teachingTakeaway": "T_B builds T_I internally; how closely T_I matches T_O determines retention vs. elimination.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Pictorial Pun Trap",
        "whyTempting": "Takes the word \"image\" literally as a visual percept.",
        "refutation": "Hooker uses \"image\" in the mathematical sense of a structural/homomorphic mapping inside T_B."
      },
      "2": {
        "trapName": "Autonomy Reversal",
        "whyTempting": "Mixes up Churchland with Fodor.",
        "refutation": "New-Wave Reductionism rejects Fodorian insulation of folk theory."
      },
      "3": {
        "trapName": "Disjunctive Law Confusion",
        "whyTempting": "Both involve cross-level mappings.",
        "refutation": "Fodor’s disjunctive critique targets Nagelian bridge laws, whereas T_I lives entirely inside T_B’s vocabulary."
      }
    }
  },
  {
    "id": "nrm-q65",
    "number": 65,
    "tier": "Basic",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Smooth vs. Bumpy Continuum",
    "sourceAnchor": "Patricia S. Churchland, Neurophilosophy (1986)",
    "stem": "On the Hooker–Churchland reduction continuum, which historical transition exemplifies a \"bumpy\" reduction culminating in ontological elimination?",
    "options": [
      "Classical thermodynamics to statistical mechanics (retaining temperature)",
      "Physical optics to Maxwellian electromagnetism (retaining light waves)",
      "Keplerian orbital ellipses to Newtonian gravitational perturbations",
      "Phlogiston combustion theory to Lavoisier’s oxygen chemistry"
    ],
    "correctIndex": 3,
    "correctExplanation": "Phlogiston theory suffered massive structural mismatch with oxygen chemistry’s image, leading scientists to eliminate \"phlogiston\" from ontology altogether rather than identifying it with oxygen.",
    "teachingTakeaway": "Smooth = keep and identify (temperature); Bumpy = discard and replace (phlogiston).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Smooth Reduction Paradigm",
        "whyTempting": "It is a famous example of intertheoretic reduction.",
        "refutation": "Thermodynamics → statistical mechanics is the textbook case of *smooth* retentive reduction, not elimination."
      },
      "1": {
        "trapName": "Optics Retention Case",
        "whyTempting": "Also sits on the Hooker continuum.",
        "refutation": "Optical wave phenomena were smoothly identified with electromagnetic waves."
      },
      "2": {
        "trapName": "Minor Correction Case",
        "whyTempting": "Newton modified Kepler’s exact ellipses.",
        "refutation": "Small perturbations leave planetary orbits smoothly retained rather than ontologically eliminated."
      }
    }
  },
  {
    "id": "nrm-q66",
    "number": 66,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Patricia Churchland’s Co-Evolution",
    "sourceAnchor": "Patricia S. Churchland, Neurophilosophy (1986), Ch. 9",
    "stem": "How does Patricia Churchland’s \"co-evolution of levels\" differ from both Fodorian cognitive autonomy and Bickle’s ruthless reductionism?",
    "options": [
      "It claims cognitive psychology dictates neural hypotheses while ignoring cellular data",
      "It rejects bidirectional feedback and demands pure top-down Nagelian derivation",
      "It holds that psychology and neuroscience mutually constrain and revise one another’s categories iteratively",
      "It argues folk-psychological beliefs are immune to neuroscientific revision"
    ],
    "correctIndex": 2,
    "correctExplanation": "Co-evolution rejects top-down insulation (Fodor) and one-way molecular bypass (Bickle), arguing behavioral/cognitive findings guide circuit search while neurobiology splits and refines psychological taxonomies.",
    "teachingTakeaway": "Co-evolution = two-way mutual revision between higher and lower sciences.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Top-Down Dictation Error",
        "whyTempting": "Psychology often frames initial experimental tasks.",
        "refutation": "Patricia Churchland insists neuroscience equally restructures flawed psychological categories."
      },
      "1": {
        "trapName": "Nagelian Regression",
        "whyTempting": "Links Patricia Churchland to classical derivation.",
        "refutation": "She explicitly champions New-Wave continuum co-evolution over rigid Nagelian axioms."
      },
      "3": {
        "trapName": "Anti-Eliminativist Immunity",
        "whyTempting": "Softens her stance into pure realism.",
        "refutation": "Co-evolution remains thoroughly revisionary of folk categories."
      }
    }
  },
  {
    "id": "nrm-q67",
    "number": 67,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Co-Evolution Example: Splitting Memory",
    "sourceAnchor": "Patricia S. Churchland, Neurophilosophy (1986)",
    "stem": "Which empirical neuropsychology case best illustrates Patricia Churchland’s thesis that brain findings force higher-level psychology to split monolithic folk concepts?",
    "options": [
      "Descartes’ hypothesis that the pineal gland transmits animal spirits to the ventricles",
      "Patient H.M.’s medial temporal lobe lesion dissociating declarative memory from preserved procedural motor learning",
      "An fMRI scan confirming the amygdala lights up during fearful faces",
      "A philosophical thought experiment about Martians feeling pain via hydraulics"
    ],
    "correctIndex": 1,
    "correctExplanation": "Patient H.M. showed severe loss of new episodic/semantic facts alongside intact mirror-drawing motor skill acquisition, forcing cognitive science to split unitary \"memory\" into distinct neural memory systems.",
    "teachingTakeaway": "Neuropsychological dissociations like H.M. carve folk concepts along real neural joints.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Pre-Modern Dualism",
        "whyTempting": "Involves brain anatomy and mental interaction.",
        "refutation": "Cartesian pineal interactionism predates empirical cognitive-neuroscience co-evolution."
      },
      "2": {
        "trapName": "Single-Region Confirmation",
        "whyTempting": "Uses modern neuroimaging.",
        "refutation": "Confirming a known emotion-region link neither splits a monolithic folk category nor exemplifies co-evolutionary taxonomy revision."
      },
      "3": {
        "trapName": "Armchair Modal Case",
        "whyTempting": "Standard Putnam/Lewis MR thought experiment.",
        "refutation": "Thought experiments do not supply empirical neural dissociations."
      }
    }
  },
  {
    "id": "nrm-q68",
    "number": 68,
    "tier": "Basic",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Core Claim of Eliminative Materialism",
    "sourceAnchor": "Paul M. Churchland, \"Eliminative Materialism and the Propositional Attitudes\" (1981)",
    "stem": "What does Paul Churchland’s Eliminative Materialism claim about \"beliefs\" and \"desires\"?",
    "options": [
      "They are immaterial Cartesian substances interacting causally with synapses",
      "They are real neural kinds that map one-to-one onto specific single cortical columns",
      "They exist only as conscious qualia, while unconscious processing does not exist",
      "They are posits of a flawed commonsense theory (folk psychology) that will be replaced rather than smoothly reduced"
    ],
    "correctIndex": 3,
    "correctExplanation": "Eliminative materialism treats folk psychology as a radically false empirical theory whose central posits—propositional attitudes like beliefs and desires—have no real counterparts in mature neuroscience.",
    "teachingTakeaway": "EM eliminates folk theoretical posits (propositional attitudes), just as chemistry eliminated phlogiston.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Substance Dualism Flip",
        "whyTempting": "Both deny beliefs are physical.",
        "refutation": "EM is radically materialist: beliefs don’t exist *at all*, not even as non-physical stuff."
      },
      "1": {
        "trapName": "Identity Theory Confusion",
        "whyTempting": "Sounds like physicalism.",
        "refutation": "Type-identity theory *retains* mental kinds via brain identification; eliminativism *eliminates* them."
      },
      "2": {
        "trapName": "Qualia Carving Error",
        "whyTempting": "Associates EM with consciousness debates.",
        "refutation": "Churchland rejects propositional-attitude ontology without reserving beliefs as non-physical qualia."
      }
    }
  },
  {
    "id": "nrm-q69",
    "number": 69,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Churchland’s Three Charges Against Folk Psychology",
    "sourceAnchor": "Paul M. Churchland (1981)",
    "stem": "Which of the following is NOT one of Paul Churchland’s three empirical criticisms of folk psychology in his 1981 paper?",
    "options": [
      "Explanatory poverty regarding sleep, mental illness, creativity, and early infant learning",
      "Historical stagnation across more than two millennia since ancient Greece",
      "Logical incompatibility with Gödel’s first incompleteness theorem for formal arithmetic",
      "Failure to cohere with evolutionary biology, thermodynamics, and neurophysiology"
    ],
    "correctIndex": 2,
    "correctExplanation": "Churchland’s three charges are explanatory poverty (silence on sleep, psychosis, learning), 2,500-year stagnation, and isolation from natural science—not Gödelian incompleteness (which appears in Lucas/Penrose anti-AI arguments).",
    "teachingTakeaway": "Churchland’s triad = explanatory gaps + historical stagnation + non-integration with biology.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Valid First Charge",
        "whyTempting": "Wait—students sometimes forget sleep and motor learning are in the 1981 list.",
        "refutation": "Explanatory poverty on sleep, psychosis, and perceptual learning is Churchland’s primary empirical indictment."
      },
      "1": {
        "trapName": "Valid Second Charge",
        "whyTempting": "Sounds hyperbolic, so learners suspect it is fake.",
        "refutation": "Churchland explicitly highlights FP’s failure to advance since Sophocles or Aristotle."
      },
      "3": {
        "trapName": "Valid Third Charge",
        "whyTempting": "Overlaps with reduction debates.",
        "refutation": "Lack of integration with neuroscience and evolutionary theory is Churchland’s third explicit pillar."
      }
    }
  },
  {
    "id": "nrm-q70",
    "number": 70,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Defending Folk Psychology Against Stagnation",
    "sourceAnchor": "Jerry Fodor, Psychosemantics (1987); Horgan & Woodward (1985)",
    "stem": "How does Jerry Fodor defend folk psychology against Churchland’s charge of explanatory stagnation and failure?",
    "options": [
      "He concedes folk psychology fails daily predictions and retreats to Cartesian dualism",
      "He argues folk psychology is remarkably accurate for everyday coordination and \"stagnant\" only because its core laws are already mostly true",
      "He accepts eliminativism for beliefs while keeping desires as molecular CREB levels",
      "He claims folk psychology was derived mathematically by Euclid"
    ],
    "correctIndex": 1,
    "correctExplanation": "In *Psychosemantics* (1987), Fodor points out that belief–desire psychology predicts strangers’ actions (e.g., catching a flight across London) with uncanny reliability; stability reflects predictive success, not failure.",
    "teachingTakeaway": "Fodor: folk psychology hasn’t changed much because it already gets intentional coordination right.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Dualist Attribution Error",
        "whyTempting": "Fodor defends mental autonomy.",
        "refutation": "Fodor is a computational physicalist (LOT), never a Cartesian substance dualist."
      },
      "2": {
        "trapName": "Hybrid Bickle Mashup",
        "whyTempting": "Blends Fodor with molecular reduction.",
        "refutation": "Fodor rejects molecular reduction of propositional attitudes altogether."
      },
      "3": {
        "trapName": "Historical Fabrication",
        "whyTempting": "Plays on ancient Greece.",
        "refutation": "Folk psychology is commonsense empirical competence, not Euclidean geometry."
      }
    }
  },
  {
    "id": "nrm-q71",
    "number": 71,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Baker’s Cognitive Suicide Charge",
    "sourceAnchor": "Lynne Rudder Baker, Saving Belief (1987), Ch. 7",
    "stem": "Why does Lynne Rudder Baker argue that Eliminative Materialism commits \"cognitive suicide\"?",
    "options": [
      "Because neuroscientists who adopt eliminativism stop conducting fMRI experiments",
      "Because belief–desire psychology entails the logical impossibility of synaptic plasticity",
      "Because eliminating phlogiston historically destroyed eighteenth-century chemical laboratories",
      "Because asserting, justifying, and evaluating any theory as true presupposes the very intentional attitudes eliminativism denies exist"
    ],
    "correctIndex": 3,
    "correctExplanation": "Baker (1987) argues that EM undermines the pragmatic and epistemic conditions of rational assertion itself: if there are no beliefs or truth-evaluable claims, no one can rationally assert or be convinced of EM.",
    "teachingTakeaway": "Cognitive suicide = sawing off the rational-assertion branch while sitting on it.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Sociological Conflation",
        "whyTempting": "Sounds practical.",
        "refutation": "Cognitive suicide is an epistemic/pragmatic self-refutation thesis, not a claim about lab funding."
      },
      "1": {
        "trapName": "Empirical Contradiction Error",
        "whyTempting": "Posits tension with neuroscience.",
        "refutation": "Folk psychology makes no claims forbidding synaptic plasticity."
      },
      "2": {
        "trapName": "Reversed Analogy",
        "whyTempting": "Phlogiston is Churchland’s own analogy.",
        "refutation": "Eliminating phlogiston succeeded cleanly; Baker argues eliminating *belief* uniquely attacks assertion itself."
      }
    }
  },
  {
    "id": "nrm-q72",
    "number": 72,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Churchland’s Reply to Self-Refutation",
    "sourceAnchor": "Paul M. Churchland (1988, 1989)",
    "stem": "How does Paul Churchland counter Baker and Boghossian’s claim that eliminative materialism is pragmatically self-refuting?",
    "options": [
      "By admitting eliminativists privately hold folk beliefs while publicly denying them",
      "By conceding that desires exist even though beliefs do not",
      "By arguing the objection begs the question by assuming rational evaluation must use sentential beliefs rather than non-propositional neural state-space semantics",
      "By shifting from eliminative materialism to Nagel’s exact bridge-law reduction"
    ],
    "correctIndex": 2,
    "correctExplanation": "Churchland replies that accusing EM of self-refutation presupposes folk semantics—akin to a vitalist declaring anti-vitalism false because you need \"vital spirit\" to utter a refutation. A neurocomputational vector semantics can ground epistemic success without propositional beliefs.",
    "teachingTakeaway": "Churchland’s vitalist analogy exposes question-begging in the self-refutation charge.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Pragmatic Hypocrisy Caricature",
        "whyTempting": "Makes eliminativism sound like doublethink.",
        "refutation": "Churchland argues current usage is temporary scaffolding, not secret theoretical commitment to FP."
      },
      "1": {
        "trapName": "Selective Elimination Error",
        "whyTempting": "Tests partial eliminativism.",
        "refutation": "Churchland targets the entire propositional-attitude framework, beliefs and desires alike."
      },
      "3": {
        "trapName": "Nagelian Retreat",
        "whyTempting": "Softens Churchland into classical reduction.",
        "refutation": "Nagelian bridge laws retain T2’s ontology; Churchland maintains ontological replacement."
      }
    }
  },
  {
    "id": "nrm-q73",
    "number": 73,
    "tier": "Expert",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Boghossian’s Truth-Condition Challenge",
    "sourceAnchor": "Paul Boghossian, \"The Status of Content\" (Philosophical Review, 1990)",
    "stem": "What deeper semantic dilemma does Paul Boghossian raise against irrealist / eliminativist views of mental content?",
    "options": [
      "That multiple realizability holds only in invertebrate ganglia",
      "That fMRI BOLD signals lack spatial resolution to locate propositional beliefs",
      "That eliminating mental content undermines the notion of truth-conditions altogether, rendering the claim \"folk psychology is false\" incoherent unless a non-representational realism about truth is supplied",
      "That Crick’s Astonishing Hypothesis already proved Nagelian bridge laws"
    ],
    "correctIndex": 2,
    "correctExplanation": "Boghossian argued that truth and falsity depend on representational content; if eliminativism/content-irrealism denies representational truth-conditions globally, saying \"Folk psychology is false\" becomes unintelligible or self-undermining.",
    "teachingTakeaway": "Boghossian pushes Baker further: even *truth-aptness* of theories depends on content realism.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Taxonomic Restriction",
        "whyTempting": "References invertebrates.",
        "refutation": "Irrelevant to Boghossian’s semantic self-undermining dilemma."
      },
      "1": {
        "trapName": "Neuroimaging Conflation",
        "whyTempting": "Imports measurement limits into semantics.",
        "refutation": "Boghossian’s argument is purely semantic/philosophical, independent of MRI resolution."
      },
      "3": {
        "trapName": "Crick Misattribution",
        "whyTempting": "Crick wrote a famous reductionist book.",
        "refutation": "Crick never formulated formal Nagelian bridge laws for propositional attitudes."
      }
    }
  },
  {
    "id": "nrm-q74",
    "number": 74,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Fodor’s Disjunctive Kind Argument",
    "sourceAnchor": "Jerry Fodor, \"Special Sciences\" (Synthese, 1974)",
    "stem": "In Jerry Fodor’s 1974 anti-reductionist argument, why does multiple realizability prevent genuine Nagelian bridge laws?",
    "options": [
      "Because disjunctive physical kinds (P1 ∨ P2 ∨ ... ∨ Pn) lack nomological unity and fail to form projectible natural kinds in physics",
      "Because physics contains no empirical constants capable of measuring neuronal voltage",
      "Because psychological laws are always statistical while physical laws are never probabilistic",
      "Because special sciences study immaterial souls outside conservation of energy"
    ],
    "correctIndex": 0,
    "correctExplanation": "If a special-science kind M (like \"monetary exchange\" or \"pain\") corresponds to an open-ended disjunction of wildly dissimilar physical structures, that disjunction cannot serve in unified explanatory physical laws.",
    "teachingTakeaway": "Wild physical disjunctions ≠ unified natural kinds.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Measurement Confusion",
        "whyTempting": "Focuses on physical instruments.",
        "refutation": "Physics measures voltage effortlessly; the barrier is *kind-unity* across diverse substrates."
      },
      "2": {
        "trapName": "Determinism Contrast",
        "whyTempting": "Special sciences use ceteris paribus laws.",
        "refutation": "Quantum physics is itself probabilistic; statistical form isn’t Fodor’s disjunctive obstacle."
      },
      "3": {
        "trapName": "Dualist Distortion",
        "whyTempting": "Anti-reductionism is often misread as dualism.",
        "refutation": "Fodor endorses *token physicalism* while denying *type reduction*."
      }
    }
  },
  {
    "id": "nrm-q75",
    "number": 75,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Kim’s Local Reduction Reply",
    "sourceAnchor": "Jaegwon Kim, \"Multiple Realization and the Metaphysics of Reduction\" (1992)",
    "stem": "How does Jaegwon Kim turn Fodor’s multiple realizability argument back against non-reductive physicalism using the \"jade\" analogy?",
    "options": [
      "He agrees jade is a unified causal kind in geology and extends the same unity to pain",
      "He concludes that multiple realizability proves Cartesian dualism is true",
      "He argues heterogeneous realizers mean the macro-predicate fails as a unified causal kind, splitting instead into species-specific local reductions",
      "He adopts Bickle’s molecular CREB interventionism as a substitute for metaphysics"
    ],
    "correctIndex": 2,
    "correctExplanation": "Because \"jade\" turned out to be two distinct minerals (nephrite and jadeite), geology has no single chemical kind \"jade\"; likewise, Kim argues multiply realized mental kinds split into local structure-specific reductions (human-pain, octopus-pain).",
    "teachingTakeaway": "Kim’s dilemma: If realizers share no causal power, the macro-kind itself isn’t projectible—yielding local reductions.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Jade Fact Inversion",
        "whyTempting": "Gets the mineral analogy backward.",
        "refutation": "Jade is famously *not* a single geological natural kind; it splits into nephrite and jadeite."
      },
      "1": {
        "trapName": "Dualist Leap",
        "whyTempting": "Kim critiques non-reductive physicalism.",
        "refutation": "Kim is a physicalist pushing toward local reduction/epiphenomenalism worry, not dualism."
      },
      "3": {
        "trapName": "Anachronistic Mashup",
        "whyTempting": "Both are reductionists.",
        "refutation": "Kim’s 1992 metaphysics predates Bickle’s 2003 molecular reductionism."
      }
    }
  },
  {
    "id": "nrm-q76",
    "number": 76,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Polger & Shapiro’s Empirical Audit of MR",
    "sourceAnchor": "Thomas W. Polger & Lawrence A. Shapiro, The Multiple Realization Book (2016)",
    "stem": "What key methodological constraint do Polger and Shapiro impose before declaring two biological systems genuinely \"multiply realized\"?",
    "options": [
      "The systems must compute the *same* function at matched grain while differing *relevantly* in the mechanisms performing that function",
      "Any minor difference in neuron count or tissue temperature suffices for multiple realizability",
      "Both systems must use silicon transistors rather than carbon-based synapses",
      "Both systems must pass a Turing Test rated by folk psychologists"
    ],
    "correctIndex": 0,
    "correctExplanation": "Polger & Shapiro’s \"Official Recipe\" requires genuine MR to show same function/kind *and* relevantly different causal mechanisms—ruling out trivial variation (different hair color) or shifted functional tasks (different camera eyes doing different optics).",
    "teachingTakeaway": "Polger–Shapiro: match functional grain carefully, and most alleged MR collapses into mere variation or distinct functions.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Trivial Variation Trap",
        "whyTempting": "No two brains are atom-for-atom identical.",
        "refutation": "Superficial variation (e.g., corkscrew color) does not constitute distinct realization mechanisms."
      },
      "2": {
        "trapName": "Silicon Chauvinism",
        "whyTempting": "AI discussions focus on silicon vs. carbon.",
        "refutation": "Biological species comparisons (octopuses vs. mammals) test MR without silicon."
      },
      "3": {
        "trapName": "Behavioral Test Conflation",
        "whyTempting": "Imports AI foundations.",
        "refutation": "Turing Tests assess conversational imitation, not mechanistic grain-matching."
      }
    }
  },
  {
    "id": "nrm-q77",
    "number": 77,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "John Bickle’s Ruthless Reductionism",
    "sourceAnchor": "John Bickle, Philosophy and Neuroscience (2003)",
    "stem": "What characterizes John Bickle’s \"Ruthless Reductionism\" compared to classical Nagelian reduction?",
    "options": [
      "It requires deriving all theorems of cognitive psychology logically from quantum electrodynamics",
      "It defends the autonomy of cognitive psychology from molecular neurobiology",
      "It replaces deductive bridge laws with experimental \"intervene-and-track\" manipulations linking subcellular molecules directly to behavioral assays",
      "It insists mechanisms must be modeled exclusively with differential equations"
    ],
    "correctIndex": 2,
    "correctExplanation": "Bickle rejects philosophical bridge-law reconstructions and argues practicing molecular cognition labs reduce memory directly by intervening on molecular pathways (cAMP-PKA-CREB) and tracking behavioral effects.",
    "teachingTakeaway": "Bickle looks at actual *Nature/Cell* bench practice: direct molecular-to-behavior intervention.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Quantum Micro-Reduction Fantasy",
        "whyTempting": "Sounds \"ruthless.\"",
        "refutation": "Bickle anchors reduction in *molecular/cellular neurobiology*, not quantum physics."
      },
      "1": {
        "trapName": "Anti-Reductionist Inversion",
        "whyTempting": "Complete opposite of Bickle’s stance.",
        "refutation": "Bickle demotes intermediate cognitive psychology to mere heuristic preliminaries."
      },
      "3": {
        "trapName": "Dynamicist Swap",
        "whyTempting": "Matches Bechtel or van Gelder.",
        "refutation": "Bickle focuses on gene knockouts and pharmacology, not differential equations."
      }
    }
  },
  {
    "id": "nrm-q78",
    "number": 78,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Critique of Ruthless Reductionism",
    "sourceAnchor": "Carl Craver (2007); Kenneth Aizawa (2007)",
    "stem": "In a mouse experiment, knocking out CREB transcription prevents long-term fear conditioning while leaving short-term memory intact. Why do Craver and Aizawa reject Bickle’s claim that fear memory has been ruthlessly reduced to CREB?",
    "options": [
      "Because molecular interventions violate Woodward’s definition of causation",
      "Because fear conditioning cannot be measured behaviorally in rodents",
      "Because CREB operates strictly in peripheral muscles rather than neurons",
      "Because CREB is a necessary intracellular plasticity switch, not an explanation of the circuit architecture or representational content of *what* is remembered"
    ],
    "correctIndex": 3,
    "correctExplanation": "Craver and Aizawa argue CREB explains late-LTP *consolidation maintenance*—a crucial lower-level permissive component—while still requiring higher-level amygdala/hippocampal circuit mapping and behavioral task framing to explain memory content.",
    "teachingTakeaway": "A molecular bottleneck switch ≠ a complete circuit-and-content explanation.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Interventionist Confusion",
        "whyTempting": "Links Bickle to fat-handedness.",
        "refutation": "Targeted gene knockouts are standard bottom-up interventions; the flaw is explanatory incompleteness, not invalid intervention."
      },
      "1": {
        "trapName": "Behavioral Denial Error",
        "whyTempting": "Questions behavioral paradigms.",
        "refutation": "Freezing behavior is a thoroughly validated assay."
      },
      "2": {
        "trapName": "Anatomical Error",
        "whyTempting": "Misplaces CREB.",
        "refutation": "CREB acts inside neuronal nuclei across CNS circuits."
      }
    }
  },
  {
    "id": "nrm-q79",
    "number": 79,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Churchland’s State-Space Kinematics",
    "sourceAnchor": "Paul M. Churchland, A Neurocomputational Perspective (1989)",
    "stem": "In Paul Churchland’s constructive neurocomputational alternative to folk psychology, how are concepts and cognitive states physically represented?",
    "options": [
      "As syntactically structured English sentences stored inside single hippocampal neurons",
      "As high-dimensional neural activation vectors and prototype basins inside synaptic weight manifolds",
      "As immaterial qualia floating independently of synaptic weights",
      "As fixed Nagelian biconditionals learned during infancy"
    ],
    "correctIndex": 1,
    "correctExplanation": "Churchland models cognition geometrically: sensory inputs become activation vectors across populations, synaptic weights sculpt prototype manifolds, and recurrent trajectories govern inference and motor action.",
    "teachingTakeaway": "Churchland replaces sentences-in-the-head with geometric state-space manifolds.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Fodorian LOT Import",
        "whyTempting": "Describes classical cognitive science.",
        "refutation": "Sentence-like Language of Thought is Fodor’s view—the exact target Churchland seeks to replace."
      },
      "2": {
        "trapName": "Dualist Mashup",
        "whyTempting": "Mentions qualia.",
        "refutation": "Churchland is a thoroughgoing physicalist neurocomputationalist."
      },
      "3": {
        "trapName": "Metascientific Category Error",
        "whyTempting": "Uses \"Nagelian\" terminology.",
        "refutation": "Bridge laws belong to philosophers’ metascience, not neuronal state spaces."
      }
    }
  },
  {
    "id": "nrm-q80",
    "number": 80,
    "tier": "Expert",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Fodor–Pylyshyn Systematicity Challenge",
    "sourceAnchor": "Jerry Fodor & Zenon Pylyshyn (1988); Paul Smolensky (1988)",
    "stem": "What structural challenge did Fodor and Pylyshyn pose to Churchland-style connectionist state-space models of cognition?",
    "options": [
      "That vector spaces cannot represent continuous sensory gradients like color or pitch",
      "That state-space manifolds violate conservation of energy in the cerebral cortex",
      "That artificial neural networks require biological astrocytes to converge",
      "That pure unstructured associations fail to explain cognitive *systematicity* and *productivity* without implementing classical combinatorial syntax"
    ],
    "correctIndex": 3,
    "correctExplanation": "Fodor & Pylyshyn (1988) argued that anyone who can think \"John loves Mary\" can think \"Mary loves John\" (systematicity), demanding compositional constituent structure rather than flat associative vectors—prompting tensor-product and vector-symbolic replies.",
    "teachingTakeaway": "Vector geometry excels at prototypes, yet struggles to explain combinatorial systematicity without structure.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Capability Inversion",
        "whyTempting": "Switches strength and weakness.",
        "refutation": "Continuous gradients (face-space, color-space) are connectionism’s greatest strength!"
      },
      "1": {
        "trapName": "Thermodynamic Confusion",
        "whyTempting": "Recalls Elisabeth’s objection to Descartes.",
        "refutation": "Energy conservation threatens substance dualism, not neural vector computation."
      },
      "2": {
        "trapName": "Glial Stipulation Error",
        "whyTempting": "Glia matter biologically.",
        "refutation": "Connectionist backpropagation models are purely mathematical without astrocytes."
      }
    }
  },
  {
    "id": "nrm-q81",
    "number": 81,
    "tier": "Basic",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Retentive Reduction vs. Elimination",
    "sourceAnchor": "Patricia Churchland (1986); John Bickle (1998)",
    "stem": "Which pair correctly contrasts a *retentive* reduction with an *eliminative* replacement?",
    "options": [
      "Phlogiston retained as oxygen (retentive) vs. temperature discarded by physics (eliminative)",
      "Genes retained as DNA sequences (retentive) vs. demonic possession discarded by neurology (eliminative)",
      "Epicycles kept as dark matter (retentive) vs. water discarded by H2O chemistry (eliminative)",
      "Caloric fluid kept as entropy (retentive) vs. neurons discarded by dualism (eliminative)"
    ],
    "correctIndex": 1,
    "correctExplanation": "Mendelian genes were smoothly refined and retained via DNA segments, whereas demonic possession and phlogiston were completely eliminated from scientific ontology.",
    "teachingTakeaway": "Retentive = refined survival (genes → DNA); Eliminative = ontological erasure (demons, phlogiston).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Exact Inversion",
        "whyTempting": "Contains canonical examples in reverse order.",
        "refutation": "Phlogiston was eliminated and temperature was retained—not vice versa."
      },
      "2": {
        "trapName": "Identity Misidentification",
        "whyTempting": "Water = H2O is famous.",
        "refutation": "Water = H2O is a paradigm *retentive* identification, not elimination!"
      },
      "3": {
        "trapName": "Dualist Distortion",
        "whyTempting": "Caloric resembles thermodynamic terms.",
        "refutation": "Caloric fluid was eliminated, and dualism does not eliminate biological neurons."
      }
    }
  },
  {
    "id": "nrm-q82",
    "number": 82,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Token Physicalism vs. Type Reduction",
    "sourceAnchor": "Jerry Fodor (1974); Donald Davidson (1970)",
    "stem": "Why does Jerry Fodor endorse *token* physicalism while rejecting *type* physicalism?",
    "options": [
      "Mental events occur without any physical substrate during REM sleep",
      "Every individual mental event is a physical brain event, yet psychological *categories* cross-classify heterogeneous physical kinds",
      "Brain types are immaterial while individual neurons are material",
      "Type physicalism denies that humans have conscious sensations"
    ],
    "correctIndex": 1,
    "correctExplanation": "Token physicalism holds that each concrete occurrence of pain or thought is physical, while denying that all occurrences of \"belief X\" share a single unified physical type.",
    "teachingTakeaway": "Token physicalism: every instance is physical. Anti-type-reduction: the *kind* has no single physical essence.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Episodic Dualism",
        "whyTempting": "Dreams feel disembodied.",
        "refutation": "Fodor denies non-physical mental events even during dreaming."
      },
      "2": {
        "trapName": "Inverted Metaphysics",
        "whyTempting": "Scrambles token vs. type.",
        "refutation": "Types are abstract categories/properties, not immaterial substances."
      },
      "3": {
        "trapName": "Eliminativist Misread",
        "whyTempting": "Confuses Smart/Place type-identity with eliminativism.",
        "refutation": "Type physicalists identify sensations with brain processes rather than denying them."
      }
    }
  },
  {
    "id": "nrm-q83",
    "number": 83,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Eliminativism vs. Epiphenomenalism",
    "sourceAnchor": "Paul Churchland (1981); Frank Jackson (1982)",
    "stem": "How does Eliminative Materialism differ fundamentally from Epiphenomenalism?",
    "options": [
      "Epiphenomenalism reduces beliefs to CREB while Eliminativism preserves bridge laws",
      "Eliminativism claims brain states lack causal power while beliefs steer behavior",
      "Epiphenomenalism accepts non-physical mental states that lack causal power; Eliminativism denies folk propositional attitudes exist at all",
      "Both agree that folk psychology is an exact, complete neuroscientific theory"
    ],
    "correctIndex": 2,
    "correctExplanation": "Epiphenomenalism is a *property dualism* asserting real non-physical qualia/mental states that are causally impotent, whereas Eliminative Materialism is a physicalism denying that folk-psychological attitudes exist.",
    "teachingTakeaway": "Epiphenomenalism = real but causally idle mental states; Eliminativism = nonexistent folk posits.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Wrong Theorist Pairings",
        "whyTempting": "Uses key terms from the suite.",
        "refutation": "Bickle champions CREB; Nagel champions bridge laws; neither describes epiphenomenalism."
      },
      "1": {
        "trapName": "Causal Inversion",
        "whyTempting": "Flips mind and brain.",
        "refutation": "Eliminativism affirms neural causal power and rejects folk beliefs."
      },
      "3": {
        "trapName": "Folk Realism Trap",
        "whyTempting": "Mischaracterizes eliminativism.",
        "refutation": "Eliminativism explicitly condemns folk psychology as stagnant and false."
      }
    }
  },
  {
    "id": "nrm-q84",
    "number": 84,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Stich’s Syntactic Theory of Mind & Folk Content",
    "sourceAnchor": "Stephen Stich, From Folk Psychology to Cognitive Science (1983)",
    "stem": "Why did Stephen Stich (1983) argue that mature cognitive science should abandon folk-psychological content (\"believing that p\") in favor of purely syntactic states?",
    "options": [
      "Because humans have no syntax in either spoken language or neural processing",
      "Because folk content attribution depends heavily on messy social/external context and similarity judgments unsuitable for narrow causal psychology",
      "Because Stich proved all mental states reside in spinal reflexes rather than cortex",
      "Because Nagel’s bridge laws only work on syntactic strings from Latin grammar"
    ],
    "correctIndex": 1,
    "correctExplanation": "In *From Folk Psychology to Cognitive Science*, Stich argued folk belief attributions are context-sensitive, observer-relative similarity claims (failing on dementia or exotic-world cases like Mrs. T), making syntactic computational states superior scientific kinds.",
    "teachingTakeaway": "Stich (1983): context-messy folk content (\"belief that p\") should yield to narrow syntactic computation.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Direct Contradiction",
        "whyTempting": "Misses \"Syntactic Theory of Mind.\"",
        "refutation": "Stich explicitly advocated a *Syntactic* Theory of Mind!"
      },
      "2": {
        "trapName": "Anatomical Fabrication",
        "whyTempting": "Sounds neurobiological.",
        "refutation": "Stich never located cognition in spinal reflexes."
      },
      "3": {
        "trapName": "Linguistic Pun",
        "whyTempting": "Plays on \"syntax.\"",
        "refutation": "Computational syntax refers to formal symbol manipulation, not Latin."
      }
    }
  },
  {
    "id": "nrm-q85",
    "number": 85,
    "tier": "Expert",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Mrs. T Thought Experiment (Stich 1983)",
    "sourceAnchor": "Stephen Stich, From Folk Psychology to Cognitive Science (1983), Ch. 4",
    "stem": "What epistemological lesson does Stephen Stich’s \"Mrs. T\" case—a dementia patient who repeats \"McKinley was assassinated\" yet forgets what death, presidents, and assassination mean—demonstrate?",
    "options": [
      "That folk psychology cleanly determines whether Mrs. T believes McKinley was assassinated",
      "That Mrs. T’s hippocampus was purely replaced by artificial silicon chips",
      "That folk belief attribution collapses into indeterminacy at cognitive breakdown boundaries, motivating scientific elimination of belief-content taxonomy",
      "That Dennett’s Intentional Stance works exclusively on healthy politicians"
    ],
    "correctIndex": 2,
    "correctExplanation": "Because Mrs. T preserves the sentence yet loses the inferential network defining \"assassinated,\" folk psychology cannot coherently decide whether she holds the belief—exposing its unfitness as a rigorous scientific taxonomy.",
    "teachingTakeaway": "Mrs. T shows folk belief-attribution breaks down without holistic inferential context.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Opposite Conclusion",
        "whyTempting": "Tests whether you remember the punchline.",
        "refutation": "Stich uses Mrs. T precisely to show folk criteria *fail* to give a determinate answer."
      },
      "1": {
        "trapName": "Sci-Fi Import",
        "whyTempting": "Confuses dementia case with neural prosthesis thought experiments.",
        "refutation": "Mrs. T suffers natural neurodegenerative memory loss, not silicon replacement."
      },
      "3": {
        "trapName": "Silly Distractor",
        "whyTempting": "Mentions Dennett.",
        "refutation": "The case targets folk-psychological realism in cognitive science, not political agents."
      }
    }
  },
  {
    "id": "nrm-q86",
    "number": 86,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Dennett’s Intentional Stance vs. Eliminativism",
    "sourceAnchor": "Daniel C. Dennett, The Intentional Stance (1987)",
    "stem": "How does Daniel Dennett’s \"Intentional Stance\" occupy a middle ground between Fodorian belief-realism and Paul Churchland’s eliminativism?",
    "options": [
      "Dennett claims beliefs are literal fluid compartments inside the cerebral ventricles",
      "Dennett holds beliefs are \"real patterns\" indispensable for predicting behavior at the personal level, even if they lack discrete sentence-boxes in neurons",
      "Dennett adopts Baker’s Cognitive Suicide argument to restore Cartesian dualism",
      "Dennett rejects predictive utility as irrelevant to attributing beliefs to thermostats"
    ],
    "correctIndex": 1,
    "correctExplanation": "Dennett treats beliefs neither as discrete language-of-thought boxes in the brain (Fodor) nor as disposable myths like phlogiston (Churchland), but as objective *real patterns* captured by adopting the predictive Intentional Stance.",
    "teachingTakeaway": "Dennett: beliefs are real behavioral patterns, not inner neuro-sentences nor useless myths.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Galenic Anachronism",
        "whyTempting": "Historical brain-fluid model.",
        "refutation": "Ventricle-fluid theories are medieval/Cartesian, totally rejected by Dennett."
      },
      "2": {
        "trapName": "Dualist Conflation",
        "whyTempting": "Both criticize Churchland.",
        "refutation": "Dennett is a staunch materialist who rejects Cartesianism completely."
      },
      "3": {
        "trapName": "Inverted Intentional Stance",
        "whyTempting": "Reverses Dennett’s criterion.",
        "refutation": "Predictive efficiency is the *very criterion* of the Intentional Stance."
      }
    }
  },
  {
    "id": "nrm-q87",
    "number": 87,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Smart’s Topic-Neutral Identity vs. Eliminativism",
    "sourceAnchor": "J. J. C. Smart (1959); Richard Rorty (1965)",
    "stem": "How did early \"disappearance\" eliminative materialism (Feyerabend 1963; Rorty 1965) differ from J. J. C. Smart’s Identity Theory?",
    "options": [
      "Smart identified sensations with brain processes; Rorty/Feyerabend argued mental terms will disappear altogether rather than being identified with brain states",
      "Smart rejected materialism while Rorty defended Cartesian interactionism",
      "Smart required Nagel’s bridge laws while Feyerabend endorsed Fodorian LOT",
      "Both held that sensations are non-physical epiphenomena"
    ],
    "correctIndex": 0,
    "correctExplanation": "Smart translated sensation reports topic-neutrally to identify them with brain processes (keeping sensations); Feyerabend and Rorty argued \"sensations\" are like \"demons\"—terms to be abandoned directly for neuro-talk.",
    "teachingTakeaway": "Identity Theory = sensations *are* brain processes; Eliminativism = \"sensation/belief\" talk disappears.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Materialism Flip",
        "whyTempting": "Misremembers early analytic mind.",
        "refutation": "Smart was a foundational Australian materialist; Rorty was never a Cartesian."
      },
      "2": {
        "trapName": "Anachronism",
        "whyTempting": "Links 1960s papers to 1975 LOT.",
        "refutation": "Feyerabend was a radical anti-positivist critic of Nagel, not a Fodorian."
      },
      "3": {
        "trapName": "Dualist Misattribution",
        "whyTempting": "Uses \"epiphenomena.\"",
        "refutation": "Both Smart and Rorty denied non-physical properties."
      }
    }
  },
  {
    "id": "nrm-q88",
    "number": 88,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Schouten & Looren de Jong on Reduction",
    "sourceAnchor": "Maurice Schouten & Huib Looren de Jong, The Matter of the Mind (2007)",
    "stem": "When evaluating Bickle’s ruthless molecular reductionism against pluralistic neuroscience, what is the standard objection regarding *explanatory relevance*?",
    "options": [
      "Lower-level molecular interventions always capture behavioral task structure better than systems circuits",
      "Lowering the grain to molecules omits essential relational and environmental constraints needed to explain *why* an organism performs a specific cognitive discrimination",
      "Molecular neurobiology is unable to knock out single genes in mammalian models",
      "Behavioral tasks cannot be quantified in rodent water-maze paradigms"
    ],
    "correctIndex": 1,
    "correctExplanation": "Dropping straight to intracellular kinases strips away network wiring, stimulus contingencies, and task organization—all of which carry essential explanatory information (echoing Putnam’s square-peg-round-hole principle).",
    "teachingTakeaway": "Ultra-micro detail often loses the structural explanation (Putnam’s peg-and-board lesson).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Ruthless Endorsement",
        "whyTempting": "Restates Bickle’s own claim.",
        "refutation": "The prompt specifically asks for the *objection* to Bickle."
      },
      "2": {
        "trapName": "False Technical Denial",
        "whyTempting": "Questions gene knockouts.",
        "refutation": "Conditional knockouts and CRISPR are routine in mammalian neuroscience."
      },
      "3": {
        "trapName": "Methodological Falsehood",
        "whyTempting": "Questions behavioral rigor.",
        "refutation": "Morris water maze latency and path length are robustly quantitative."
      }
    }
  },
  {
    "id": "nrm-q89",
    "number": 89,
    "tier": "Expert",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Putnam’s Square Peg in Round Hole",
    "sourceAnchor": "Hilary Putnam, \"Philosophy and Our Mental Life\" (1975)",
    "stem": "Why does Hilary Putnam’s famous example of a rigid 1-inch square peg failing to fit through a 1-inch round hole challenge micro-reductionist imperialism?",
    "options": [
      "Because rigid pegs violate subatomic quantum mechanics",
      "Because geometry cannot be expressed in mathematical equations",
      "Because an exact atomic-trajectory proof across 10^23 quarks obscures the autonomous macro-geometric explanation (diagonal √2 > 1)",
      "Because round holes multiply realize square pegs"
    ],
    "correctIndex": 2,
    "correctExplanation": "Putnam showed that even if physics determines every atomic trajectory, the micro-derivation misses the *relevant invariance*—the macroscopic geometric ratio—demonstrating why higher-level structural explanations aren’t replaceable by micro-catalogs.",
    "teachingTakeaway": "Atomic detail can *obscure* rather than deepen macro-structural explanation.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Physics Nonsense",
        "whyTempting": "Cites quantum mechanics.",
        "refutation": "Rigid solids obey quantum mechanics completely; the point is explanatory relevance."
      },
      "1": {
        "trapName": "Mathematical Falsehood",
        "whyTempting": "Obviously false if examined.",
        "refutation": "Geometry is explicitly mathematical."
      },
      "3": {
        "trapName": "MR Buzzword Misuse",
        "whyTempting": "Uses \"multiple realization.\"",
        "refutation": "Square pegs are not realized by round holes; the lesson is explanatory abstraction."
      }
    }
  },
  {
    "id": "nrm-q90",
    "number": 90,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Neural Plasticity & Bickle’s \"Convergent Four\"",
    "sourceAnchor": "Silva, Landreth & Bickle, Engineering the Next Revolution in Neuroscience (2014)",
    "stem": "In Silva, Landreth, and Bickle’s \"Convergent Four\" framework for causal connection in molecular neuroscience, which four experimental pillars converge to establish mechanism?",
    "options": [
      "Nagelian bridge laws, folk surveys, topological graphs, and pure insertion",
      "Introspection, ordinary-language grammar, Cartesian doubt, and fMRI subtraction",
      "Negative manipulation, positive manipulation, non-intervention correlation, and integrative modeling",
      "EEG rhythms, dreams, psychoanalysis, and evolutionary psychology"
    ],
    "correctIndex": 2,
    "correctExplanation": "Silva & Bickle formalize bench rigor around four converging lines: loss-of-function (negative), gain-of-function (positive), observational tracking during natural tasks (non-intervention), and integration across conditions.",
    "teachingTakeaway": "Convergent Four = block it + boost it + watch it naturally + integrate across assays.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Suite Buzzword Salad",
        "whyTempting": "Every word appears elsewhere in Suite 07.",
        "refutation": "Pure insertion and Nagelian bridge laws are unrelated to Silva & Bickle’s 2014 lab taxonomy."
      },
      "1": {
        "trapName": "Philosophical Mashup",
        "whyTempting": "Mixes familiar methods.",
        "refutation": "Molecular cognition labs do not use Cartesian doubt or ordinary-language grammar."
      },
      "3": {
        "trapName": "Clinical Misfit",
        "whyTempting": "Lists psychological methods.",
        "refutation": "Psychoanalysis has no place in molecular neurobiology."
      }
    }
  },
  {
    "id": "nrm-q91",
    "number": 91,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Ensembles, Engrams & Reduction (2014–2025)",
    "sourceAnchor": "Susumu Tonegawa lab (2012–2020); Bickle (2016)",
    "stem": "How do modern optogenetic memory-engram experiments (e.g., reactivating tagged dentate gyrus ensembles to trigger fear recall) affect the debate between Ruthless Reductionism and Mechanistic Integration?",
    "options": [
      "They refute physicalism by showing memories float outside tagged neurons",
      "They strengthen Bickle’s interventionist precision at the *ensemble* level while simultaneously confirming Craver’s point that spatially structured circuit networks—not a single molecule—encode specific memory content",
      "They prove Nagel’s 1961 bridge laws already predicted channelrhodopsin-2",
      "They vindicate pure folk psychology by showing individual neurons store English sentences"
    ],
    "correctIndex": 1,
    "correctExplanation": "Optogenetic engram tagging achieves surgical causal control over specific memories, yet crucially operates at the level of *distributed, context-specific neuronal assemblies*—bridging molecular plasticity (CREB-driven allocation) with circuit-level spatial organization.",
    "teachingTakeaway": "Engram optogenetics gives Bickle surgical tools while revealing circuit-level ensemble organization.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Dualist Inversion",
        "whyTempting": "None.",
        "refutation": "Engram reactivation is the strongest physicalist demonstration of memory localization."
      },
      "2": {
        "trapName": "Historical Absurdity",
        "whyTempting": "Links Nagel to optogenetics.",
        "refutation": "Channelrhodopsin-2 optogenetics emerged in the 2000s, decades after Nagel (1961)."
      },
      "3": {
        "trapName": "LOT Hyperbole",
        "whyTempting": "Confuses neuronal engrams with folk sentences.",
        "refutation": "Engram assemblies encode sensory-contextual patterns, not English syntax."
      }
    }
  },
  {
    "id": "nrm-q92",
    "number": 92,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Churchland’s \"Folk Physics\" Analogy",
    "sourceAnchor": "Paul M. Churchland (1981, 1989)",
    "stem": "Why does Paul Churchland frequently compare folk psychology to medieval \"impetus\" physics or \"caloric\" heat theory?",
    "options": [
      "To show that human brains contain literal caloric fluids inside axons",
      "To argue that modern physics still relies on Aristotelian natural places",
      "To prove that bridge laws existed between caloric fluid and statistical entropy",
      "To emphasize that everyday commonsense generalizations can feel intuitive and predict simple daily events while resting on deeply false underlying ontologies"
    ],
    "correctIndex": 3,
    "correctExplanation": "Pre-Newtonian impetus and caloric theory explained everyday throwing or warming smoothly enough on human scales yet were ontologically false and eliminated; Churchland argues belief–desire psychology shares the same epistemic fate.",
    "teachingTakeaway": "Intuitive daily usefulness doesn’t guarantee ontological truth (caloric, impetus, Ptolemaic epicycles).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Literalist Absurdity",
        "whyTempting": "Takes analogy literally.",
        "refutation": "Caloric is an explanatory analogy for theory elimination, not brain anatomy."
      },
      "1": {
        "trapName": "Historical Error",
        "whyTempting": "Mentions Aristotle.",
        "refutation": "Modern physics thoroughly discarded Aristotelian natural places."
      },
      "2": {
        "trapName": "Retention Mistake",
        "whyTempting": "Links caloric to entropy.",
        "refutation": "Caloric was eliminated, not smoothly linked via bridge laws."
      }
    }
  },
  {
    "id": "nrm-q93",
    "number": 93,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Functionalism vs. Eliminativism",
    "sourceAnchor": "Ned Block (1978); Paul Churchland (1981)",
    "stem": "How does functionalism (defining beliefs by causal/computational roles) clash with eliminative materialism?",
    "options": [
      "Functionalism denies causal relations while eliminativism affirms Cartesian souls",
      "Functionalism holds mental kinds are real, causal relational roles preserved across substrates; eliminativism argues folk-psychological roles themselves fail to carve neural dynamics accurately",
      "Functionalism requires single-molecule CREB reduction while eliminativism embraces Nagel",
      "Functionalism and eliminativism are identical names for the same theory"
    ],
    "correctIndex": 1,
    "correctExplanation": "Functionalists preserve folk kinds by treating them as multiply realizable causal roles; eliminativists argue the *causal-role taxonomy itself* (\"beliefs interact with desires to produce actions\") misdescribes how recurrent neural networks actually operate.",
    "teachingTakeaway": "Functionalism saves folk roles via hardware independence; Eliminativism rejects the folk roles themselves.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Double Inversion",
        "whyTempting": "Uses key nouns.",
        "refutation": "Functionalism is *defined* by causal roles, and eliminativism rejects dualism."
      },
      "2": {
        "trapName": "Theory Swap Salad",
        "whyTempting": "Combines Bickle and Nagel wrongly.",
        "refutation": "Functionalism opposes micro-reduction; Churchland rejects Nagel."
      },
      "3": {
        "trapName": "Conflation Error",
        "whyTempting": "Both reject biological type-identity.",
        "refutation": "Rejecting type-identity for opposite reasons: functionalists keep mental kinds abstractly, eliminativists discard them."
      }
    }
  },
  {
    "id": "nrm-q94",
    "number": 94,
    "tier": "Expert",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Predictive Processing & Eliminativism",
    "sourceAnchor": "Jakob Hohwy (2013); Andy Clark (2016); Michael Kirchhoff (2018)",
    "stem": "In contemporary 2020s neurophilosophy, why is hierarchical Predictive Processing sometimes described as a *partial* vindication of New-Wave revisionary materialism?",
    "options": [
      "Because Predictive Processing proved Fodor’s English-like Language of Thought exists inside cortical layer 1",
      "Because precision-weighted prediction errors and continuous generative probability densities replace discrete, context-free \"belief boxes\" while still offering a subpersonal proxy for expectation",
      "Because Karl Friston’s Free Energy Principle requires non-physical dualist priors",
      "Because predictive coding eliminates all neural synapses from neuroscience"
    ],
    "correctIndex": 1,
    "correctExplanation": "Predictive Processing replaces static, sentential folk beliefs with graded, continuous hierarchical precision-weighted expectations—illustrating Hooker–Churchland bumpy/revisionary co-evolution rather than clean retention or brute nihilism.",
    "teachingTakeaway": "Predictive Processing replaces discrete folk \"beliefs\" with graded generative probability distributions.",
    "distractorAnalysis": {
      "0": {
        "trapName": "LOT Swap",
        "whyTempting": "Both involve internal representations.",
        "refutation": "PP uses continuous probabilistic generative models, not Fodorian discrete syntax."
      },
      "2": {
        "trapName": "Dualist Distortion",
        "whyTempting": "Uses \"priors\" mysteriously.",
        "refutation": "FEP is formulated over physical/thermodynamic Markov-blanket dynamics."
      },
      "3": {
        "trapName": "Nonsensical Hyperbole",
        "whyTempting": "Plays on \"eliminates.\"",
        "refutation": "PP models synaptic gain and message passing across cortical layers."
      }
    }
  },
  {
    "id": "nrm-q95",
    "number": 95,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Theory-Theory vs. Simulation Theory of Folk Psychology",
    "sourceAnchor": "Alvin Goldman (2006); Robert Gordon (1986); Paul Churchland (1981)",
    "stem": "Why does the debate between \"Theory-Theory\" and \"Simulation Theory\" in social cognition matter directly to Churchland’s Eliminative Materialism?",
    "options": [
      "Simulation Theory proves folk beliefs map cleanly onto Nagel’s thermodynamic bridge laws",
      "Eliminativism targets folk psychology *as a false empirical theory*; if everyday mindreading runs partly on motor/affective *simulation* rather than an explicit propositional theory, the \"theory-falsification\" attack shifts target",
      "Theory-Theory guarantees folk psychology can never be wrong",
      "Simulation Theory denies that human beings have mirror neurons or prefrontal cortex"
    ],
    "correctIndex": 1,
    "correctExplanation": "Churchland’s 1981 argument explicitly classifies folk psychology as a *theory* (\"Theory-Theory\"). Simulation theorists (Goldman, Gordon) counter that mindreading uses offline model-sharing rather than theoretical axioms—blunting the phlogiston comparison.",
    "teachingTakeaway": "Churchland needs folk psychology to be an *empirical theory*; Simulation Theory challenges that premise.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Nagelian Misfit",
        "whyTempting": "Uses \"bridge laws.\"",
        "refutation": "Simulation Theory is a cognitive-architecture thesis, not a bridge-law derivation."
      },
      "2": {
        "trapName": "Infallibility Error",
        "whyTempting": "Confuses theory with dogma.",
        "refutation": "Theories are fallible—which is exactly why Theory-Theorists like Churchland and Gopnik can test them."
      },
      "3": {
        "trapName": "Empirical Inversion",
        "whyTempting": "Opposite of simulation neuroscience.",
        "refutation": "Goldman famously connected simulation to mirror-neuron and insula empathy systems."
      }
    }
  },
  {
    "id": "nrm-q96",
    "number": 96,
    "tier": "Basic",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Distinguishing Reductionism Varieties",
    "sourceAnchor": "Core Taxonomy of Suite 07",
    "stem": "Which pairing accurately matches the thinker to their distinctive reduction thesis?",
    "options": [
      "Jerry Fodor → New-Wave bumpy elimination; Carl Craver → Disjunctive bridge laws; Patricia Churchland → Epistemic dualism",
      "Ernest Nagel → Cognitive suicide; John Bickle → Special-science autonomy; Jerry Fodor → Ruthless reductionism",
      "Paul Churchland → Bridge-law retention; Lynne Rudder Baker → Eliminative materialism; C. A. Hooker → Mereological fallacy",
      "Ernest Nagel → Bridge-law derivability; Patricia Churchland → Co-evolution of levels; John Bickle → Ruthless molecular intervene-and-track"
    ],
    "correctIndex": 3,
    "correctExplanation": "Nagel formulated classical bridge-law reduction (1961), Patricia Churchland championed co-evolution of levels (1986), and John Bickle formulated ruthless molecular intervene-and-track reductionism (2003).",
    "teachingTakeaway": "Nagel = bridge laws; Pat Churchland = co-evolution; Bickle = ruthless molecular bypass.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Scrambled Roster C",
        "whyTempting": "Contains real terms.",
        "refutation": "Fodor opposes elimination, Craver builds mechanisms (not Nagelian disjunctions), and Pat Churchland is a monist materialist."
      },
      "1": {
        "trapName": "Scrambled Roster A",
        "whyTempting": "Contains real terms.",
        "refutation": "Reverses Fodor (anti-reduction) and Bickle (ruthless reduction), and misassigns Baker’s Cognitive Suicide to Nagel."
      },
      "2": {
        "trapName": "Scrambled Roster B",
        "whyTempting": "Contains real terms.",
        "refutation": "Inverts Churchland and Baker completely, and misattributes mereology to Hooker."
      }
    }
  },
  {
    "id": "nrm-q97",
    "number": 97,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Horgan & Woodward on Folk Causal Realism",
    "sourceAnchor": "Terence Horgan & James Woodward, \"Folk Psychology is Here to Stay\" (Philosophical Review, 1985)",
    "stem": "In Horgan and Woodward’s \"Folk Psychology is Here to Stay\" (1985), why do they argue neuroscience need NOT yield neat one-to-one bridge laws to vindicate folk beliefs?",
    "options": [
      "Because neuroscience will soon prove human brains lack neurotransmitters",
      "Because folk psychology predicts dreaming and schizophrenia with 100% precision",
      "Because belief–desire states can remain genuine higher-level *causal* states even if they map onto complex, context-varying neural configurations without Nagelian reductions",
      "Because bridge laws already reduced desires to single spinal interneurons"
    ],
    "correctIndex": 2,
    "correctExplanation": "Horgan & Woodward counter Churchland by noting that failure of neat Nagelian type-identities does not entail elimination: macro-entities like storms, genes, or beliefs remain real causal regularities even with messy micro-mappings.",
    "teachingTakeaway": "Failure of tidy Nagelian reduction ≠ ontological elimination (storms and hurricanes still exist!).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Absurd Fabrication",
        "whyTempting": "None.",
        "refutation": "Neurotransmitters are empirically undisputed."
      },
      "1": {
        "trapName": "Overstatement Trap",
        "whyTempting": "Defends FP too strongly.",
        "refutation": "Horgan & Woodward freely admit FP is incomplete on clinical pathology while remaining causally real."
      },
      "3": {
        "trapName": "Anatomical Nonsense",
        "whyTempting": "Mentions bridge laws.",
        "refutation": "Desires have never been reduced to spinal interneurons."
      }
    }
  },
  {
    "id": "nrm-q98",
    "number": 98,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Instrumental vs. Realist Folk Psychology",
    "sourceAnchor": "Paul Churchland (1981); Daniel Dennett (1987)",
    "stem": "Why does Paul Churchland warn anti-eliminativists against retreating to *instrumentalism* (\"folk psychology isn’t literally true, just a handy predictive fiction\")?",
    "options": [
      "Because instrumentalism proves Cartesian dualism via quantum physics",
      "Because instrumentalism is logically identical to Bickle’s molecular reductionism",
      "Because instrumentalist retreat concedes eliminativism’s ontological point: if folk beliefs are mere predictive fictions, they do not literally exist in the brain",
      "Because instrumentalists must eliminate all mathematical equations in physics"
    ],
    "correctIndex": 2,
    "correctExplanation": "Churchland points out that calling folk beliefs \"merely useful fictions\" (instrumentalism) already gives up *realism* about propositional attitudes—effectively conceding that beliefs do not literally exist, just as epicycles were useful fictions without real spheres.",
    "teachingTakeaway": "Calling beliefs \"useful fictions\" concedes ontological eliminativism while keeping the vocabulary pragmatically.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Dualist Leap",
        "whyTempting": "Mentions quantum physics.",
        "refutation": "Instrumentalism is an epistemic stance about theories, unrelated to Cartesian dualism."
      },
      "1": {
        "trapName": "Misaligned Equivalence",
        "whyTempting": "Both sound pragmatic.",
        "refutation": "Bickle is a fierce *realist* about molecular mechanisms, not an instrumentalist about folk beliefs."
      },
      "3": {
        "trapName": "Overreach Error",
        "whyTempting": "Confuses anti-realism about beliefs with math.",
        "refutation": "Instrumentalism often relies heavily on mathematical equations as predictive tools."
      }
    }
  },
  {
    "id": "nrm-q99",
    "number": 99,
    "tier": "Expert",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Convergent Evolution & Neural Multiple Realizability",
    "sourceAnchor": "Onur Güntürkün & Thomas Bugnyar (2016); Polger & Shapiro (2016)",
    "stem": "Corvids (crows and ravens) achieve primate-like causal reasoning and episodic-like memory using an unlayered pallial brain (nidopallium caudolaterale) rather than a six-layered mammalian neocortex. How does this discovery reshape the MR vs. Reduction debate?",
    "options": [
      "It demonstrates that Bickle’s CREB interventions fail to alter bird behavior",
      "It proves corvids lack all brain neurons and rely on non-physical mental fields",
      "It confirms Nagel’s 1961 bridge laws predicted identical six-layered neocortex in all tool-using animals",
      "It offers real empirical evidence of functional convergence across distinct macro-architectures while sparking debate over whether shared micro-motifs (dopamine loops, recurrent excitation) preserve deeper mechanistic identity"
    ],
    "correctIndex": 3,
    "correctExplanation": "Avian vs. mammalian cognition provides a premier empirical testbed for Polger–Shapiro’s grain-matching question: macro-architecture diverges sharply (pallial nuclei vs. layered cortex), yet conserved cellular microcircuits and neuromodulatory rules challenge radical MR.",
    "teachingTakeaway": "Corvid pallium vs. mammalian neocortex moves MR out of Martian armchairs into comparative neurobiology.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Unverified Fabrication",
        "whyTempting": "Mentions CREB.",
        "refutation": "CREB-mediated synaptic plasticity is deeply conserved across vertebrates including birds."
      },
      "1": {
        "trapName": "Biological Absurdity",
        "whyTempting": "None.",
        "refutation": "Corvid brains pack extraordinarily dense neurons into the pallium."
      },
      "2": {
        "trapName": "Historical Error",
        "whyTempting": "Cites Nagel.",
        "refutation": "Nagel made no anatomical predictions about avian pallial homology."
      }
    }
  },
  {
    "id": "nrm-q100",
    "number": 100,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Bridge Laws vs. Type Identities",
    "sourceAnchor": "Jaegwon Kim (1998); Ernest Nagel (1961)",
    "stem": "Why does a *one-way* bridge law (Physical P → Mental M) fail to deliver full ontological *identity* reduction (M = P), even if it satisfies Nagelian derivability?",
    "options": [
      "Because a one-way conditional allows multiple physical realizations (P1 → M, P2 → M), leaving M distinct from any single P unless biconditional identity (M ↔ P) holds",
      "Because one-way conditionals violate deductive modus ponens",
      "Because physical properties can never imply mental properties logically",
      "Because biconditionals only exist in chemistry, never in physics"
    ],
    "correctIndex": 0,
    "correctExplanation": "If P1 is merely *sufficient* for M (P1 → M), another substrate P2 might also yield M; only a symmetric biconditional (M ↔ P) or Causally-Exhaustive Role Identity supports identifying M with P.",
    "teachingTakeaway": "Sufficiency (P → M) allows multiple realizability; identity requires biconditional (M ↔ P).",
    "distractorAnalysis": {
      "1": {
        "trapName": "Logic Error",
        "whyTempting": "Sounds formal.",
        "refutation": "One-way conditionals work cleanly with modus ponens."
      },
      "2": {
        "trapName": "Modal Confusion",
        "whyTempting": "Echoes Chalmers’ zombie argument.",
        "refutation": "Nagelian bridge laws are empirical postulates, not a priori logical entailments."
      },
      "3": {
        "trapName": "Arbitrary Restriction",
        "whyTempting": "Makes up a rule about chemistry.",
        "refutation": "Physics routinely uses biconditional identities (e.g., inertial vs. gravitational mass equivalence)."
      }
    }
  },
  {
    "id": "nrm-q101",
    "number": 101,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Churchland’s Neural-State Accuracy vs. Sentential Truth",
    "sourceAnchor": "Paul M. Churchland, Plato’s Camera (2012)",
    "stem": "In *Plato’s Camera* (2012), what concept does Paul Churchland propose to replace folk-psychological \"linguistic truth\" inside biological brains?",
    "options": [
      "Exact syntactic translation of brain states into classical English propositions",
      "Structural homomorphic alignment (\"map-like\" geometric fidelity) of high-dimensional synaptic-weight manifolds to external domain invariants",
      "Wittgensteinian behavioral criteria certified by ordinary language philosophers",
      "Cartesian innate clear and distinct ideas"
    ],
    "correctIndex": 1,
    "correctExplanation": "Churchland argues biological cognition achieves epistemic success not via sentence-like propositional truth, but via structural isomorphism between learned high-dimensional neural prototype manifolds and world invariants.",
    "teachingTakeaway": "Structural map-fidelity in vector manifolds replaces sentential truth in Churchland’s later work.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Fodorian Inversion",
        "whyTempting": "Uses \"syntactic translation.\"",
        "refutation": "Churchland explicitly opposes sentence-like Language of Thought."
      },
      "2": {
        "trapName": "Bennett–Hacker Swap",
        "whyTempting": "Uses ordinary language.",
        "refutation": "Churchland is fiercely hostile to ordinary-language philosophy’s authority over neuroscience."
      },
      "3": {
        "trapName": "Rationalist Anachronism",
        "whyTempting": "Epistemic perfection term.",
        "refutation": "Cartesian innate ideas contradict empiricist synaptic learning."
      }
    }
  },
  {
    "id": "nrm-q102",
    "number": 102,
    "tier": "Basic",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Folk Psychology Definition",
    "sourceAnchor": "Paul M. Churchland (1981); Alvin Goldman (1993)",
    "stem": "What does \"folk psychology\" refer to in contemporary philosophy of mind and neurophilosophy?",
    "options": [
      "Traditional rural superstitions about astrology and herbal cures",
      "A specialized statistical method used in fMRI voxel smoothing",
      "Our everyday commonsense practice of explaining and predicting human actions via propositional attitudes like beliefs, desires, hopes, and intentions",
      "The molecular study of glial cells in non-human primates"
    ],
    "correctIndex": 2,
    "correctExplanation": "Folk psychology is the universal commonsense intentional framework (\"She opened the fridge because she wanted milk and believed some was inside\")—treated by eliminativists as a falsifiable empirical theory.",
    "teachingTakeaway": "Folk psychology = everyday belief–desire mentalizing.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Colloquial \"Folk\" Misread",
        "whyTempting": "Reads \"folk\" as folklore or superstition.",
        "refutation": "In philosophy, \"folk\" denotes universal everyday commonsense theory, not cultural folklore."
      },
      "1": {
        "trapName": "Neuroimaging Nonsense",
        "whyTempting": "Uses \"fMRI.\"",
        "refutation": "Voxel smoothing is Gaussian spatial filtering, totally unrelated."
      },
      "3": {
        "trapName": "Neurobiology Misfit",
        "whyTempting": "Mentions glia.",
        "refutation": "Glial biology is cellular neuroscience, not folk psychology."
      }
    }
  },
  {
    "id": "nrm-q103",
    "number": 103,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Churchland on Qualia and Eliminativism",
    "sourceAnchor": "Paul M. Churchland, \"Reduction, Qualia, and the Direct Introspection of Brain States\" (1985)",
    "stem": "In Paul Churchland’s 1985 reply to Frank Jackson’s Knowledge Argument (Mary the color scientist), what surprising claim does he make about introspection and brain states?",
    "options": [
      "That a neuroscientifically trained observer could learn to *directly introspect* cortical coding states (e.g., opponent-process firing ratios) rather than folk \"qualia\"",
      "That Mary proves epiphenomenal non-physical qualia exist outside physics",
      "That human beings lack all visual experience and only hallucinate color",
      "That introspection is logically impossible for any physical organism"
    ],
    "correctIndex": 0,
    "correctExplanation": "Churchland argues sensory perception and introspection are theory-laden: just as trained musicians hear chords directly as intervals rather than an unanalyzable blur, future humans could conceptually experience their own neural opponent-channel states directly.",
    "teachingTakeaway": "Introspection is theory-laden—neuroscience can re-educate how we classify our own inner states.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Jackson’s Original Conclusion",
        "whyTempting": "Directly states Jackson’s 1982 view.",
        "refutation": "Churchland rejects Jackson’s anti-physicalist conclusion."
      },
      "2": {
        "trapName": "Denialist Caricature",
        "whyTempting": "Confuses eliminativism with denying vision.",
        "refutation": "Churchland accepts visual discrimination; he reinterprets its ontology."
      },
      "3": {
        "trapName": "Behaviorist Overreach",
        "whyTempting": "Echoes Ryle.",
        "refutation": "Churchland affirms internal self-monitoring via neurocomputational channels."
      }
    }
  },
  {
    "id": "nrm-q104",
    "number": 104,
    "tier": "Expert",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Bickle’s \"New Wave\" vs. \"Ruthless\" Shift",
    "sourceAnchor": "John Bickle, Psychoneural Reduction: The New Wave (1998) vs. Philosophy and Neuroscience (2003)",
    "stem": "How did John Bickle’s position evolve between his 1998 book (*Psychoneural Reduction: The New Wave*) and his 2003 book (*Philosophy and Neuroscience*)?",
    "options": [
      "He replaced molecular CREB experiments with Craver’s non-reductive mosaic unity",
      "He moved from ruthless molecular reductionism (1998) to Fodorian anti-reductive special-science autonomy (2003)",
      "He abandoned neuroscience in 2003 to defend Lynne Rudder Baker’s Cognitive Suicide thesis",
      "He moved from Hooker–Churchland structural *intertheoretic* image mappings (1998) to rejecting intertheoretic philosophy of science altogether in favor of metascientific *experimental intervene-and-track* molecular reduction (2003)"
    ],
    "correctIndex": 3,
    "correctExplanation": "Bickle (1998) originally formalized New-Wave intertheoretic structure; by 2003, observing actual molecular-cognition labs, he argued even New-Wave intertheoretic maps are too philosophical and urged metascientific focus on direct intervene-and-track practice.",
    "teachingTakeaway": "Bickle 1998 = New-Wave theory images; Bickle 2003 = bypass theories, watch molecular intervene-and-track.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Rival Confusion",
        "whyTempting": "Craver and Bickle debate directly.",
        "refutation": "Craver’s mosaic unity is the primary *rival* to Bickle’s ruthless reductionism."
      },
      "1": {
        "trapName": "Direction Reversal",
        "whyTempting": "Pairs both positions in wrong timeline.",
        "refutation": "Bickle became *more* ruthlessly reductive, never a Fodorian anti-reductionist."
      },
      "2": {
        "trapName": "Thinker Inversion",
        "whyTempting": "Cites Baker.",
        "refutation": "Bickle remains an uncompromising reductionist."
      }
    }
  },
  {
    "id": "nrm-q105",
    "number": 105,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Eliminating \"Willpower\" or \"Attention\"",
    "sourceAnchor": "Patricia Churchland (1986); Felipe De Brigard (2014); Hommel et al. (2019)",
    "stem": "When contemporary cognitive neuroscientists argue that \"attention\" is not a single unitary neural mechanism—because spatial orienting, vigilance, and executive filtering rely on distinct frontoparietal and neuromodulatory circuits—which philosophical pattern is occurring?",
    "options": [
      "Proof that attention is an immaterial Cartesian faculty",
      "Classical Nagelian bridge-law identity linking one folk word to one single cortical area",
      "Pragmatic self-refutation proving neuroscientists cannot pay attention to experiments",
      "Co-evolutionary conceptual splitting (partial revisionary reduction), where a coarse folk umbrella term fractures into distinct circuit mechanisms"
    ],
    "correctIndex": 3,
    "correctExplanation": "This exemplifies Patricia Churchland’s co-evolutionary splitting (just like declarative vs. procedural memory): folk \"attention\" breaks into distinct mechanistic components rather than finding one unified bridge law or vanishing without trace.",
    "teachingTakeaway": "Most real neuroscience sits in the middle of the continuum: splitting coarse folk umbrellas into distinct mechanisms.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Dualist Non-Sequitur",
        "whyTempting": "None.",
        "refutation": "Frontoparietal and neuromodulatory circuits are entirely physical."
      },
      "1": {
        "trapName": "Monolithic Bridge Trap",
        "whyTempting": "Assumes one word = one brain region.",
        "refutation": "Splitting into multiple distinct circuits defeats simple one-to-one Nagelian identity."
      },
      "2": {
        "trapName": "Self-Refutation Misapplication",
        "whyTempting": "Echoes Baker’s move.",
        "refutation": "Refining \"attention\" into sub-mechanisms does not deny scientists attend to data."
      }
    }
  },
  {
    "id": "nrm-q106",
    "number": 106,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Local Reduction vs. Eliminativism (Kim)",
    "sourceAnchor": "Jaegwon Kim, Mind in a Physical World (1998)",
    "stem": "In Jaegwon Kim’s taxonomy, why is a *local, species-specific reduction* preferred over *eliminativism* for functional kinds like pain?",
    "options": [
      "Because local reduction proves all species share identical C-fibers",
      "Because identifying human-pain with neural state N_h preserves the reality and causal efficacy of pain *within humans*, avoiding global elimination even if octopuses realize pain differently",
      "Because eliminativism denies that physical neurons exist in octopuses",
      "Because local reduction relies exclusively on Lynne Rudder Baker’s Cognitive Suicide"
    ],
    "correctIndex": 1,
    "correctExplanation": "Kim argues functional reduction within a species structure (pain-in-humans = N_h) saves mental causation and avoids throwing away human pain-talk altogether when global cross-species identities fail.",
    "teachingTakeaway": "Kim’s local reduction saves causal mental reality per species without requiring universal cross-species bridge laws.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Species Uniformity Error",
        "whyTempting": "Sounds reductive.",
        "refutation": "Local reduction is specifically designed to *accommodate* cross-species variation."
      },
      "2": {
        "trapName": "Eliminativist Misread",
        "whyTempting": "Exaggerates eliminativism.",
        "refutation": "Eliminativists affirm biological neurons wholeheartedly."
      },
      "3": {
        "trapName": "Author Mismatch",
        "whyTempting": "Combines two anti-eliminativists.",
        "refutation": "Kim’s functional local reduction is metaphysical, not Baker’s pragmatic self-refutation."
      }
    }
  },
  {
    "id": "nrm-q107",
    "number": 107,
    "tier": "Expert",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Endicott’s Critique of New-Wave Reduction",
    "sourceAnchor": "Ronald P. Endicott (1998, 2001)",
    "stem": "What technical criticism did Ronald Endicott level against Hooker and Bickle’s New-Wave Reductionism?",
    "options": [
      "That Patricia Churchland rejected neuroscience in favor of phenomenology",
      "That thermodynamics cannot be reduced to statistical mechanics",
      "That constructing an isomorphic image T_I inside basic theory T_B still secretly smuggles in cross-theoretic *identifications* or bridge principles to tell which image corresponds to which folk term",
      "That CREB molecules cannot cross neuronal nuclear membranes"
    ],
    "correctIndex": 2,
    "correctExplanation": "Endicott argued that New-Wave Reductionism does not truly escape Nagelian bridge principles: to judge that image T_I matches target T_O′, you still must pair corresponding terms across theories.",
    "teachingTakeaway": "Even New-Wave image comparisons rely tacitly on term-to-term correspondence rules.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Biographical Fabrication",
        "whyTempting": "Mentions Churchland.",
        "refutation": "Patricia Churchland is a founder of neurophilosophy, never an anti-neuroscience phenomenologist."
      },
      "1": {
        "trapName": "Physics Rejection",
        "whyTempting": "Questions a classic example.",
        "refutation": "Endicott accepts standard physics reductions; his critique is structural."
      },
      "3": {
        "trapName": "Biological Falsehood",
        "whyTempting": "Mentions CREB.",
        "refutation": "CREB is a nuclear transcription factor already inside the nucleus."
      }
    }
  },
  {
    "id": "nrm-q108",
    "number": 108,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Eliminativism and Moral/Legal Responsibility",
    "sourceAnchor": "Patricia Churchland (2011, Braintrust); Stephen Morse (2006)",
    "stem": "If folk notions of \"consciously formed intent\" and \"belief\" are revised or fractured by neuroscience, what distinguishes Patricia Churchland’s *moderate revisionary* stance on law/ethics from radical eliminativist nihilism?",
    "options": [
      "She claims fMRI scans alone determine legal guilt without behavioral evidence",
      "She calls for abolishing all criminal trials immediately until single-neuron beliefs are found",
      "She argues moral responsibility requires an immaterial Cartesian soul",
      "She argues social practices of accountability track real differences in impulse control, prefrontal regulation, and social learning—revising folk myths about uncaused \"free will\" without abolishing moral responsibility"
    ],
    "correctIndex": 3,
    "correctExplanation": "Patricia Churchland’s neuroethics (*Braintrust*, 2011) grounds moral norms and legal accountability in real neurobiological capacities for self-control and attachment, refining rather than nihilistically erasing practical responsibility.",
    "teachingTakeaway": "Patricia Churchland replaces libertarian myths with neurobiologically grounded self-control, preserving responsibility.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Neuro-Imperialism Trap",
        "whyTempting": "Common pop-neuroscience trope.",
        "refutation": "Consistent with co-evolution, behavioral assessment remains indispensable."
      },
      "1": {
        "trapName": "Nihilist Hyperbole",
        "whyTempting": "Assumes neurophilosophy destroys law.",
        "refutation": "Churchland explicitly warns against premature courtroom neuro-reductionism."
      },
      "2": {
        "trapName": "Libertarian Dualism",
        "whyTempting": "Links soul to responsibility.",
        "refutation": "She thoroughly rejects immaterial Cartesian agency."
      }
    }
  },
  {
    "id": "nrm-q109",
    "number": 109,
    "tier": "Basic",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Bridge Laws vs. Identity Statements",
    "sourceAnchor": "Ernest Nagel (1961); U. T. Place (1956); J. J. C. Smart (1959)",
    "stem": "How does Type-Identity Theory (\"pain = C-fiber firing\") relate to Nagel’s intertheoretic reduction?",
    "options": [
      "Type-identity theory claims brain processes are non-spatial",
      "Type-identity theory forbids bridge laws and endorses Fodorian special-science autonomy",
      "Type-identity theory eliminates the word \"pain\" in favor of phlogiston",
      "Type-identity statements serve as strong biconditional bridge laws enabling mental laws to be derived from neurophysiology"
    ],
    "correctIndex": 3,
    "correctExplanation": "Biconditional type identities (M ↔ N) are the strongest form of Nagelian Connectability, licensing smooth retentive reduction of psychological generalizations to neuroscience.",
    "teachingTakeaway": "Biconditional type-identities (M ↔ N) = strongest bridge laws for smooth reduction.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Cartesian Confusion",
        "whyTempting": "Recalls res cogitans.",
        "refutation": "Brain processes are paradigmatically spatial and physical."
      },
      "1": {
        "trapName": "Fodor Swap",
        "whyTempting": "Both appear in mental causation.",
        "refutation": "Fodorian autonomy is the *rival* to Type-Identity Theory."
      },
      "2": {
        "trapName": "Eliminativist Mashup",
        "whyTempting": "Uses \"eliminates.\"",
        "refutation": "Place and Smart *retained* sensations by identifying them with brain processes."
      }
    }
  },
  {
    "id": "nrm-q110",
    "number": 110,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Representational Manifolds & LLM Analogy (2023–2026)",
    "sourceAnchor": "Current Neuro-AI Philosophy (Churchland 2012; Shea 2018; Buckner 2024)",
    "stem": "Why do contemporary philosophers of AI and neuroscience link Paul Churchland’s 1989 *Neurocomputational Perspective* directly to modern deep neural networks?",
    "options": [
      "Because Churchland invented backpropagation using fMRI scanners in 1989",
      "Because modern LLMs use biological NMDA receptors and CREB transcription factors",
      "Because modern neural networks encode concepts in continuous high-dimensional vector manifolds rather than explicit folk propositional sentences, raising the exact same tension over implicit world models vs. linguistic truth",
      "Because transformers strictly implement Nagel’s 1961 bridge laws in Python"
    ],
    "correctIndex": 2,
    "correctExplanation": "Churchland’s connectionist state-space kinematics anticipated how distributed weights and latent activation geometries solve complex categorization without discrete English-like beliefs—reigniting debates over compositionality and folk-psychological attribution.",
    "teachingTakeaway": "Deep learning manifolds revive Churchland’s geometric semantics—and Fodor’s compositionality questions—in silicon.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Historical Falsehood",
        "whyTempting": "Links Churchland to backprop.",
        "refutation": "Backpropagation was popularized by Rumelhart, Hinton & Williams (1986), not Churchland via fMRI."
      },
      "1": {
        "trapName": "Hardware Confusion",
        "whyTempting": "Mentions NMDA/CREB.",
        "refutation": "Silicon transformers use matrix multiplication, not biological transcription factors."
      },
      "3": {
        "trapName": "Category Mismatch",
        "whyTempting": "Uses \"Nagel.\"",
        "refutation": "Transformers do not derive laws from axiomatic bridge dictionaries."
      }
    }
  },
  {
    "id": "nrm-q111",
    "number": 111,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Theory-Ladenness of Observation",
    "sourceAnchor": "Paul M. Churchland (1979, 1981)",
    "stem": "How does Paul Churchland use the \"theory-ladenness of introspection\" to deflect the objection that we *directly feel* our own beliefs and desires?",
    "options": [
      "He argues what feels like \"direct inner observation\" of beliefs is actually an automatic interpretation learned through folk-psychological concepts—just as observers once \"directly saw\" witches or sunset motion",
      "He claims humans have no sensory nerve endings inside the body",
      "He agrees introspection is infallible and therefore endorses Cartesian dualism",
      "He insists introspection relies strictly on fMRI reverse inference"
    ],
    "correctIndex": 0,
    "correctExplanation": "Following Sellars and Hanson, Churchland argues inner awareness is conceptually structured (\"theory-laden\"): feeling \"I believe p\" feels immediate only because we were trained in folk psychology, not because beliefs are theory-neutral raw data.",
    "teachingTakeaway": "Sellarsian insight in Churchland: inner \"feel\" of beliefs can be an entrenched folk-theoretical habit.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Anatomical Nonsense",
        "whyTempting": "None.",
        "refutation": "Interoception and proprioception involve vast sensory pathways."
      },
      "2": {
        "trapName": "Cartesian Flip",
        "whyTempting": "Infallible introspection is Cartesian.",
        "refutation": "Churchland rejects Cartesian infallibility completely."
      },
      "3": {
        "trapName": "Anachronistic Mashup",
        "whyTempting": "Uses suite term.",
        "refutation": "First-person introspection predates fMRI by millennia."
      }
    }
  },
  {
    "id": "nrm-q112",
    "number": 112,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Ramsey–Lewis Functional Reduction",
    "sourceAnchor": "David Lewis (1972); Jaegwon Kim (1998, 2005)",
    "stem": "In Jaegwon Kim’s three-step *functional reduction* (adapted from David Lewis), what is Step 1 before looking for neural realizers?",
    "options": [
      "Apply Baumgartner–Gebharter’s fat-handedness theorem to fMRI voxels",
      "Eliminate M immediately as nonexistent phlogiston",
      "Prove M is non-physical via Jackson’s Mary thought experiment",
      "Functionalize the target mental property M by defining it as a causal-role specification (having some state that plays causal role R)"
    ],
    "correctIndex": 3,
    "correctExplanation": "Functional reduction first defines M via its causal role (\"functionalization\"), second finds the physical mechanism playing role R in a target population, and third builds a mechanistic explanation of how that mechanism executes R.",
    "teachingTakeaway": "Kim’s functional reduction: (1) Define role R → (2) Find neural realizer N → (3) Explain how N runs R.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Subfield Mix-up",
        "whyTempting": "Uses a real theorem from Subfield 2.",
        "refutation": "Fat-handedness critiques Craver’s Mutual Manipulability, not Lewis–Kim functionalization."
      },
      "1": {
        "trapName": "Eliminativist Confusion",
        "whyTempting": "Reduction and elimination are close neighbors.",
        "refutation": "Functional reduction *saves* M locally rather than eliminating it."
      },
      "2": {
        "trapName": "Anti-Physicalist Inversion",
        "whyTempting": "Mentions Mary.",
        "refutation": "Kim seeks physicalist reduction, not Jackson’s early anti-physicalism."
      }
    }
  },
  {
    "id": "nrm-q113",
    "number": 113,
    "tier": "Expert",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Why Qualia Resist Functional Reduction (Kim 2005)",
    "sourceAnchor": "Jaegwon Kim, Physicalism, or Something Near Enough (2005)",
    "stem": "According to Jaegwon Kim (*Physicalism, or Something Near Enough*, 2005), why can intentional states (like beliefs) potentially be functionally reduced to neuroscience while phenomenal *qualia* resist functional reduction?",
    "options": [
      "Because qualia are strictly multiple-realizable only in artificial intelligence",
      "Because beliefs are made of CREB molecules while qualia are made of fMRI voxels",
      "Because intentional states can be characterized by causal/functional roles, whereas raw phenomenal feel (\"what it is like\") seems intrinsic and non-functional—leaving a \"mental residue\" outside physicalism",
      "Because functional reduction works only for medieval Aristotelian theories"
    ],
    "correctIndex": 2,
    "correctExplanation": "In his 2005 book, Kim argued cognitive/intentional states succumb to functional reduction (Step 1: causal role), whereas intrinsic qualitative character fails Step 1 functionalization—forcing physicalism \"something near enough\" with an unexplained qualia residue.",
    "teachingTakeaway": "Kim 2005: intentional cognition reduces functionally; intrinsic qualia block Step 1 functionalization.",
    "distractorAnalysis": {
      "0": {
        "trapName": "AI Restriction Error",
        "whyTempting": "Mentions MR and AI.",
        "refutation": "Kim’s qualia worry applies first and foremost to biological human consciousness."
      },
      "1": {
        "trapName": "Category Nonsense",
        "whyTempting": "Uses suite vocabulary.",
        "refutation": "fMRI voxels are measurement units, not ontological constituents of qualia."
      },
      "3": {
        "trapName": "Historical Error",
        "whyTempting": "None.",
        "refutation": "Functional reduction is a modern post-Lewis analytic framework."
      }
    }
  },
  {
    "id": "nrm-q114",
    "number": 114,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Dorsal vs. Ventral Visual Streams & Co-Evolution",
    "sourceAnchor": "Goodale & Milner (1992); Patricia Churchland",
    "stem": "Patient D.F. (visual form agnosia) could not verbally report or match the orientation of a slot yet smoothly rotated her wrist to post a card through it. How does this illustrate neurophilosophical co-evolution?",
    "options": [
      "It proved humans possess no ventral cortical pathway",
      "Anatomical/lesion neuroscience (ventral vs. dorsal streams) forced cognitive psychology to replace monolithic \"visual perception\" with dissociable perception-for-recognition and vision-for-action systems",
      "It proved Nagel’s bridge laws connect folk \"seeing\" cleanly to one single cortical area",
      "It showed behavioral tasks are useless for studying cortical lesions"
    ],
    "correctIndex": 1,
    "correctExplanation": "Milner & Goodale’s double dissociation (D.F. vs. optic ataxia) shattered the unitary folk category of \"seeing,\" exemplifying Patricia Churchland’s co-evolutionary revision between behavior and neural pathways.",
    "teachingTakeaway": "D.F. split \"vision\" into dorsal action-guidance vs. ventral object recognition—classic co-evolution.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Anatomical Inversion",
        "whyTempting": "D.F. had ventral damage.",
        "refutation": "D.F.’s deficit came from *lesioning* her ventral stream—proving its normal role in recognition."
      },
      "2": {
        "trapName": "Unitary Bridge Trap",
        "whyTempting": "Assumes one-to-one mapping.",
        "refutation": "Splitting one folk concept into two distinct pathways refutes naive one-to-one reduction."
      },
      "3": {
        "trapName": "Anti-Behavioral Error",
        "whyTempting": "Opposite of the case.",
        "refutation": "Careful card-posting behavioral tasks were the very tool revealing the dissociation."
      }
    }
  },
  {
    "id": "nrm-q115",
    "number": 115,
    "tier": "Basic",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "What Eliminative Materialism Rejects",
    "sourceAnchor": "Paul M. Churchland (1981)",
    "stem": "Which statement best captures a *misunderstanding* of Paul Churchland’s Eliminative Materialism?",
    "options": [
      "\"Eliminative materialism claims humans have no inner biological brain activity or experiences whatsoever.\"",
      "\"Eliminative materialism predicts that propositional-attitude terms like belief and desire do not name real neural natural kinds.\"",
      "\"Eliminative materialism holds that folk psychology is an empirical theory vulnerable to replacement by neuroscience.\"",
      "\"Eliminative materialism sits at the bumpy end of the Hooker–Churchland reduction spectrum.\""
    ],
    "correctIndex": 0,
    "correctExplanation": "Saying eliminativism denies *any* inner biological/cognitive reality confuses eliminating a faulty *theory* (folk beliefs/phlogiston) with denying *phenomena* (cognition/combustion).",
    "teachingTakeaway": "EM denies folk-theoretical *entities* (sentential beliefs), not real neural cognitive processes.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Accurate Core Conclusion",
        "whyTempting": "Also true of EM.",
        "refutation": "Denying natural-kind status to propositional attitudes is EM’s thesis."
      },
      "2": {
        "trapName": "Accurate Core Premise",
        "whyTempting": "Forget the prompt asks for a *misunderstanding*.",
        "refutation": "Treating FP as a falsifiable empirical theory is Churchland’s exact premise."
      },
      "3": {
        "trapName": "Accurate Continuum Placement",
        "whyTempting": "True of New-Wave Reduction.",
        "refutation": "EM sits precisely at the bumpy end of Hooker’s continuum."
      }
    }
  },
  {
    "id": "nrm-q116",
    "number": 116,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Aizawa’s Multiple Realizability Defense via Biochemistry",
    "sourceAnchor": "Kenneth Aizawa & Carl Gillett (2009)",
    "stem": "In responding to Polger & Shapiro’s skepticism about Multiple Realizability, what biological counterexample do Kenneth Aizawa and Carl Gillett cite?",
    "options": [
      "Color vision and synaptic proteins (such as opsin photopigments or ion-channel subunits) where different amino-acid sequences realize the same functional absorption or gating property across species",
      "That human brains use copper wires in some regions and silicon in others",
      "That all mammals share identical atom-for-atom hippocampal wiring",
      "That Nagel proved bridge laws prevent protein variation"
    ],
    "correctIndex": 0,
    "correctExplanation": "Aizawa & Gillett argue against MR-skepticism using concrete biochemistry: distinct opsin sequences or homologous channel variants perform the same physiological functional role via genuinely different molecular mechanisms.",
    "teachingTakeaway": "Aizawa & Gillett bring MR down to actual protein/ion-channel biochemistry rather than science-fiction Martians.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Sci-Fi Fabrication",
        "whyTempting": "Sounds like hybrid AI.",
        "refutation": "Human brains contain no copper wires or silicon."
      },
      "2": {
        "trapName": "Biological Falsehood",
        "whyTempting": "Exaggerates genetic conservation.",
        "refutation": "Even identical twins vary in fine synaptic connectivity."
      },
      "3": {
        "trapName": "Historical Confusion",
        "whyTempting": "Uses Nagel.",
        "refutation": "Nagel made no claims blocking amino-acid polymorphism."
      }
    }
  },
  {
    "id": "nrm-q117",
    "number": 117,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Bridge Laws vs. Eliminative Replacement",
    "sourceAnchor": "Ernest Nagel (1961); Paul Churchland (1981)",
    "stem": "Why can a *completely false* theory T_O (like humoral medicine) NOT undergo classical Nagelian reduction to modern pathology?",
    "options": [
      "Because bridge laws only apply to inorganic crystals",
      "Because Nagel forbade applying science to human anatomy",
      "Because modern pathology uses differential equations rather than logic",
      "Because Nagelian Derivability requires deducing T_O’s laws as true theorems from T_B plus bridge laws—which is impossible if T_O’s core claims (\"yellow bile causes anger\") are empirically false"
    ],
    "correctIndex": 3,
    "correctExplanation": "Deductive derivation from a true reducing theory T_B cannot yield false laws as valid theorems; hence radically false theories must be *replaced* (eliminated) rather than Nagel-reduced.",
    "teachingTakeaway": "True premises cannot deductively derive false laws → false theories get replaced, not Nagel-reduced.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Scope Error",
        "whyTempting": "Arbitrary restriction.",
        "refutation": "Bridge laws were intended broadly across empirical sciences."
      },
      "1": {
        "trapName": "False Historical Restriction",
        "whyTempting": "Nagel focused on physics.",
        "refutation": "Nagel explicitly discussed biology and psychology reductions."
      },
      "2": {
        "trapName": "Method Confusion",
        "whyTempting": "Contrasts equations and logic.",
        "refutation": "Physics also uses differential equations inside Nagelian examples."
      }
    }
  },
  {
    "id": "nrm-q118",
    "number": 118,
    "tier": "Expert",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Puzzling Case: \"Intervene-and-Track\" vs. Homeostatic Compensation",
    "sourceAnchor": "John Bickle (2003); Carl Craver (2007)",
    "stem": "Suppose knocking out Gene G in embryonic mice leaves adult spatial memory completely normal—not because Gene G is irrelevant, but because developmental plasticity upregulates backup Gene H. What methodological danger does this expose for naive \"intervene-and-track\" reduction?",
    "options": [
      "It proves behavioral mazes cannot test memory in mice",
      "It proves Gene G is an immaterial Cartesian faculty",
      "Developmental compensation masks causal contribution (false negative), showing single-target molecular knockouts require acute, temporally reversible interventions and circuit-level tracking",
      "It demonstrates that Nagel’s Derivability condition holds only in embryos"
    ],
    "correctIndex": 2,
    "correctExplanation": "Chronic constitutive knockouts suffer developmental redundancy and homeostatic compensation, producing false negatives—one reason modern neuroscience pairs conditional/optogenetic timing with circuit-level tracking.",
    "teachingTakeaway": "Developmental redundancy masks molecular roles unless paired with acute, reversible perturbations.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Assay Dismissal",
        "whyTempting": "Blames behavior.",
        "refutation": "The behavioral assay works fine; the chronic knockout design created the confound."
      },
      "1": {
        "trapName": "Dualist Leap",
        "whyTempting": "None.",
        "refutation": "Backup gene upregulation is a purely physical homeostatic mechanism."
      },
      "3": {
        "trapName": "Nagelian Nonsense",
        "whyTempting": "Uses Nagel.",
        "refutation": "Embryology does not rescue classical bridge-law derivability."
      }
    }
  },
  {
    "id": "nrm-q119",
    "number": 119,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Neuroscience Splitting \"Sleep\" and \"Consciousness\"",
    "sourceAnchor": "Patricia Churchland (1986); Hobson & Pace-Schott",
    "stem": "Why does Paul Churchland cite sleep and dreaming in his critique of folk psychology?",
    "options": [
      "Because humans hold zero neural activity during REM sleep",
      "Because humans spend roughly one-third of life asleep, yet folk belief–desire psychology lacks any deep explanatory framework for REM/NREM cycles, sleep homeostasis, or dream bizarreness",
      "Because sleeping humans strictly obey Nagelian economic laws",
      "Because Descartes proved dreaming occurs only in the spinal cord"
    ],
    "correctIndex": 1,
    "correctExplanation": "Churchland (1981) underscores that folk psychology focuses narrowly on awake rational agency while remaining largely silent on the mechanisms of sleep, dreaming, and circadian regulation—one-third of human existence.",
    "teachingTakeaway": "One-third of life is sleep—and folk belief–desire theory says almost nothing deep about how it works.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Physiological Falsehood",
        "whyTempting": "Assumes sleep = shutdown.",
        "refutation": "REM sleep displays intense cortical firing and metabolic activity."
      },
      "2": {
        "trapName": "Word Salad",
        "whyTempting": "Mixes Fodor’s Gresham’s Law with Nagel.",
        "refutation": "Economic laws have nothing to do with sleep stages."
      },
      "3": {
        "trapName": "Cartesian Error",
        "whyTempting": "Descartes wrote about dreams in Meditation I.",
        "refutation": "Descartes used dreaming epistemically and attributed thought to the soul/pineal interaction, never the spinal cord."
      }
    }
  },
  {
    "id": "nrm-q120",
    "number": 120,
    "tier": "Basic",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Non-Reductive Physicalism Core Commitment",
    "sourceAnchor": "Jerry Fodor (1974); Hilary Putnam (1967)",
    "stem": "Which two commitments jointly define Non-Reductive Physicalism?",
    "options": [
      "Brains cannot think (mereological fallacy), YET minds float outside space",
      "Minds are immaterial souls (dualism), YET mental events reduce smoothly to CREB molecules",
      "Beliefs do not exist (eliminativism), YET Nagelian bridge laws deduce them from physics",
      "Everything concrete is physical (physicalism/supervenience), YET mental/special-science kinds cannot be reduced to physical natural kinds (anti-reductionism)"
    ],
    "correctIndex": 3,
    "correctExplanation": "Non-reductive physicalists affirm ontological physicalism (no Cartesian ghosts; mental states supervene on/are token-identical to physical states) while rejecting type-identity or intertheoretic reduction.",
    "teachingTakeaway": "Non-reductive physicalism = ontological physicalism + explanatory/taxonomic anti-reductionism.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Dualist Distortion",
        "whyTempting": "Mentions mereological fallacy.",
        "refutation": "Non-reductive physicalism rejects disembodied spatial dualism."
      },
      "1": {
        "trapName": "Self-Contradictory Mashup",
        "whyTempting": "Combines dualism and reduction.",
        "refutation": "Dualism denies physicalism, while molecular reduction denies anti-reductionism."
      },
      "2": {
        "trapName": "Elimination–Retention Clash",
        "whyTempting": "Uses suite terms.",
        "refutation": "You cannot both eliminate beliefs and smoothly deduce them via bridge laws."
      }
    }
  },
  {
    "id": "nrm-q121",
    "number": 121,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Churchland’s Neural Vector Semantics & Meaning Holism",
    "sourceAnchor": "Paul M. Churchland, A Neurocomputational Perspective (1989)",
    "stem": "In Paul Churchland’s state-space theory, why does semantic similarity between two people’s concepts NOT require identical individual synaptic weights?",
    "options": [
      "Because folk psychology specifies exact synaptic indices in the dictionary",
      "Because concepts are transmitted telepathically outside synapses",
      "Because every human brain is cloned from identical synaptic numbers at birth",
      "Because meaning depends on the global *relative geometric layout* (prototype distances and similarity relations) inside activation-vector space, tolerant of distinct micro-weight implementations"
    ],
    "correctIndex": 3,
    "correctExplanation": "Churchland (and modern representational similarity analyses) notes that two networks with different underlying weights can instantiate isomorphic *state-space geometries*—explaining shared conceptual structure despite micro-level neural differences.",
    "teachingTakeaway": "Isomorphic prototype geometry across networks allows shared meaning despite different individual weights.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Absurd Fabrication",
        "whyTempting": "Mentions dictionary.",
        "refutation": "Folk psychology has zero knowledge of synaptic weights."
      },
      "1": {
        "trapName": "Paranormal Nonsense",
        "whyTempting": "None.",
        "refutation": "Churchland is a strict neurocomputational physicalist."
      },
      "2": {
        "trapName": "Biological Falsehood",
        "whyTempting": "Overstates genetic determinism.",
        "refutation": "Human synaptic connectivity is shaped continuously by experience."
      }
    }
  },
  {
    "id": "nrm-q122",
    "number": 122,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Schaffner’s General Reduction-Replacement (GRR) Model",
    "sourceAnchor": "Kenneth F. Schaffner (1967, 1993)",
    "stem": "What was Kenneth Schaffner’s primary contribution bridging classical Nagel reduction and later Hooker–Churchland New-Wave models?",
    "options": [
      "Extending Nagel’s model so T_B reduces a *corrected* version T_R′ strongly analogous to original T_R, introducing a graded spectrum between retention and replacement",
      "Proving that molecular biology requires Cartesian vital force",
      "Inventing fMRI BOLD imaging to measure bridge laws directly",
      "Defending Lynne Rudder Baker’s Cognitive Suicide objection"
    ],
    "correctIndex": 0,
    "correctExplanation": "Schaffner’s General Reduction-Replacement (GRR) model repaired Nagel by allowing T_R′ (corrected target theory) to be derived via reduction functions and compared for \"strong analogy\" with original T_R—paving the path for Hooker and Churchland.",
    "teachingTakeaway": "Schaffner (GRR) inserted \"corrected T_R′ + strong analogy\" between Nagel and Hooker–Churchland.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Vitalist Flip",
        "whyTempting": "Schaffner wrote extensively on biology.",
        "refutation": "Schaffner is a major defender of physicalist reduction/mechanisms in biology, rejecting vitalism."
      },
      "2": {
        "trapName": "Tech Anachronism",
        "whyTempting": "Uses fMRI.",
        "refutation": "Schaffner is a philosopher of biology, not an MRI physicist."
      },
      "3": {
        "trapName": "Thinker Swap",
        "whyTempting": "Uses Baker.",
        "refutation": "Schaffner focuses on biomedical theory reduction, not Baker’s semantic critique."
      }
    }
  },
  {
    "id": "nrm-q123",
    "number": 123,
    "tier": "Expert",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Bickle vs. Craver on \"Cellular Consolidation\"",
    "sourceAnchor": "John Bickle (2003, 2006) vs. Carl Craver (2007)",
    "stem": "In the direct clash between John Bickle and Carl Craver over CREB and long-term memory, what key disagreement divides their interpretation of the *same* Nobel-winning Kandel/Silva studies?",
    "options": [
      "Bickle denies CREB exists in rodents, while Craver argues CREB exists only in humans",
      "Bickle reads CREB manipulations as collapsing cognitive memory directly into molecules; Craver reads them as specifying just one lower-level *component* inside a multi-level spatial-circuit mechanism",
      "Craver rejects all animal behavioral experiments while Bickle rejects molecular pharmacology",
      "Both agree that cognitive psychology should be eliminated from universities immediately"
    ],
    "correctIndex": 1,
    "correctExplanation": "Both cite the *exact same* Aplysia/rodent LTP/CREB studies! Bickle sees direct downward ruthless reduction; Craver sees one tiled piece of multi-level *mosaic unity* needing hippocampal networks and behavioral organization.",
    "teachingTakeaway": "Same lab data, opposite morals: Bickle sees downward collapse; Craver sees multi-level mosaic constraints.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Biological Fabrication",
        "whyTempting": "Mentions species.",
        "refutation": "Both discuss rodent and Aplysia CREB pathways accurately."
      },
      "2": {
        "trapName": "Total Inversion",
        "whyTempting": "Scrambles positions.",
        "refutation": "Bickle relies on molecular pharmacology and Craver embraces behavioral paradigms."
      },
      "3": {
        "trapName": "Craver Misread",
        "whyTempting": "Exaggerates unity.",
        "refutation": "Craver’s mosaic unity explicitly *preserves* cognitive and systems neuroscience."
      }
    }
  },
  {
    "id": "nrm-q124",
    "number": 124,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Ramsey’s Taxonomic Anti-Eliminativism",
    "sourceAnchor": "William Ramsey, Stephen Stich & Joseph Garon (1990)",
    "stem": "In their classic 1990 connectionist paper, why did Ramsey, Stich, and Garon argue that *distributed* connectionist networks favor eliminativism over Fodor’s propositional realism?",
    "options": [
      "Because distributed weight matrices encode knowledge holistically without functionally discrete, causally separable internal states corresponding to individual beliefs like \"dogs have fur\"",
      "Because distributed networks cannot learn associations between inputs and outputs",
      "Because connectionist weights are stored in biological glial cells outside neurons",
      "Because Fodorian beliefs require explicit fMRI reverse inference"
    ],
    "correctIndex": 0,
    "correctExplanation": "Ramsey, Stich & Garon showed that folk psychology presupposes *propositional modularity*—distinct, causally discrete belief states—whereas distributed hidden layers store overlapping information sub-symbolically without isolable belief-tokens.",
    "teachingTakeaway": "Superposed distributed weights lack discrete \"one-belief-one-box\" modularity assumed by folk realism.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Capability Error",
        "whyTempting": "None.",
        "refutation": "Input–output associative learning is the core strength of connectionism."
      },
      "2": {
        "trapName": "Hardware Error",
        "whyTempting": "Uses biological terms.",
        "refutation": "Artificial connectionist weights are numerical parameters in model matrices."
      },
      "3": {
        "trapName": "Anachronistic Mashup",
        "whyTempting": "Mentions fMRI.",
        "refutation": "The 1990 paper analyzed computational PDP network architectures, not fMRI."
      }
    }
  },
  {
    "id": "nrm-q125",
    "number": 125,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Mechanistic Interpretability vs. Distributed Superposition (2024–2026)",
    "sourceAnchor": "Elhage et al. (2022); Bricken et al. (2023); Ramsey–Stich–Garon (1990)",
    "stem": "How does recent Sparse Autoencoder (SAE) interpretability research on LLM *superposition* update the classic Ramsey–Stich–Garon (1990) debate over distributed representations?",
    "options": [
      "Even when neurons are polysemantic and overlapping, sparse dictionary learning can sometimes disentangle monosemantic *linear directions*—showing distributed hardware can still hide recoverable functional features without discrete classical symbols",
      "It proved modern neural networks store literal English beliefs inside single physical registers without overlap",
      "It confirmed that Baker’s Cognitive Suicide makes artificial neural networks impossible to train",
      "It proved Nagel’s 1961 bridge laws are strictly impossible in linear algebra"
    ],
    "correctIndex": 0,
    "correctExplanation": "Modern interpretability shows distributed superposition blends many features per neuron, yet linear directions / SAE features can still recover interpretable conceptual components—complicating pure eliminativism without vindicating classical Fodorian boxes.",
    "teachingTakeaway": "SAE feature disentanglement shows overlapping distributed weights can still house recoverable conceptual directions.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Localist Misread",
        "whyTempting": "SAEs find monosemantic *features*.",
        "refutation": "SAE features correspond to linear directions across superposed neurons, *not* un-overlapped single registers."
      },
      "2": {
        "trapName": "Absurd Non-Sequitur",
        "whyTempting": "Uses suite terms.",
        "refutation": "Baker’s epistemic argument concerns human assertion, not gradient-descent optimization."
      },
      "3": {
        "trapName": "Overreach",
        "whyTempting": "Links Nagel to linear algebra.",
        "refutation": "Linear probes actually resemble empirical statistical bridge mappings."
      }
    }
  },
  {
    "id": "nrm-q126",
    "number": 126,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Bridge Laws and \"C-Fiber\" Placeholder Myth",
    "sourceAnchor": "J. J. C. Smart (1959); Hilary Putnam (1967); Valerie Gray Hardcastle (1999)",
    "stem": "Why do contemporary neurophilosophers stress that the textbook slogan \"pain = C-fiber firing\" is empirically simplistic?",
    "options": [
      "Because C-fibers are peripheral nociceptive afferents, whereas subjective pain depends on complex spinal gating and distributed cortical-thalamic-insula-ACC neuromatrix processing",
      "Because C-fibers exist only in octopuses and not in humans",
      "Because pain is proven to be a non-physical epiphenomenon outside brain circuitry",
      "Because C-fibers transmit visual color rather than nociception"
    ],
    "correctIndex": 0,
    "correctExplanation": "C-fibers carry unmyelinated peripheral nociceptive signals, yet pain perception requires central dorsal-horn gating, spinothalamic projections, and distributed affective/sensory brain networks—and can occur centrally without peripheral C-fiber input (e.g., phantom limb pain).",
    "teachingTakeaway": "Peripheral C-fibers ≠ pain; pain engages a distributed central neuromatrix.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Taxonomic Error",
        "whyTempting": "Recalls Putnam’s octopus example.",
        "refutation": "Humans definitely possess C-fibers."
      },
      "2": {
        "trapName": "Dualist Leap",
        "whyTempting": "Complexity can tempt anti-physicalism.",
        "refutation": "Distributed central neuromatrix processing is completely neurobiological."
      },
      "3": {
        "trapName": "Sensory Swap",
        "whyTempting": "None.",
        "refutation": "Retinal ganglion cells carry vision; C-fibers carry slow pain/temperature."
      }
    }
  },
  {
    "id": "nrm-q127",
    "number": 127,
    "tier": "Basic",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Why Reductionism Is Not Always \"Greediness\"",
    "sourceAnchor": "Daniel Dennett (1995); Patricia Churchland (1986)",
    "stem": "In Daniel Dennett’s famous terminology, what distinguishes legitimate *good* reductionism from illegitimate *\"greedy reductionism\"*?",
    "options": [
      "Good reductionism uses only folk psychology while greedy reductionism uses fMRI",
      "Good reductionism preserves Cartesian dualism while greedy reductionism endorses physicalism",
      "Good reductionism explains macro-capacities step-by-step using physical mechanisms without skipping real structural levels; greedy reductionism underestimates complexity and leaps recklessly to ultra-low units without accounting for intermediate organization",
      "Greedy reductionism requires Nagel’s Derivability while good reductionism rejects logic"
    ],
    "correctIndex": 2,
    "correctExplanation": "Dennett (*Darwin’s Dangerous Idea*, 1995) defends sound mechanistic/explanatory reduction (\"cranes\") while mocking \"greedy reductionism\" that skips intermediate structural design levels in a rush to physics or single molecules.",
    "teachingTakeaway": "Good reduction builds upward with intermediate organization (\"cranes\"); greedy reduction skips needed structural levels.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Tech Misread",
        "whyTempting": "Uses fMRI.",
        "refutation": "Neither term hinges on MRI technology."
      },
      "1": {
        "trapName": "Dualist Inversion",
        "whyTempting": "Reads \"good\" as anti-materialist.",
        "refutation": "Dennett is a staunch materialist defending *scientific* reduction."
      },
      "3": {
        "trapName": "Logic Inversion",
        "whyTempting": "Uses Nagel.",
        "refutation": "Good reductionism values logical coherence."
      }
    }
  },
  {
    "id": "nrm-q128",
    "number": 128,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "RDoC vs. DSM: Co-Evolution in Psychiatry",
    "sourceAnchor": "Bruce Cuthbert & Thomas Insel (2013); Patricia Churchland (1986)",
    "stem": "How does the NIMH Research Domain Criteria (RDoC) framework exemplify Patricia Churchland’s co-evolutionary model in psychiatric nosology?",
    "options": [
      "It replaces rigid symptom-checklist DSM categories with dimensional circuit–behavior constructs (e.g., threat reactivity, reward valuation) revised iteratively across genetic, neural, and behavioral units of analysis",
      "It declares all human psychiatric distress nonexistent phlogiston requiring no clinical care",
      "It proves every DSM disorder maps one-to-one onto a single Nagelian bridge gene",
      "It forbids using patient self-reports or behavioral tasks in psychiatric research"
    ],
    "correctIndex": 0,
    "correctExplanation": "RDoC treats clinical syndromes like coarse folk taxonomies needing bidirectional co-evolution across genes, circuits, physiology, and behavior—revising diagnostic joints without erasing patient suffering.",
    "teachingTakeaway": "RDoC operationalizes co-evolution in psychiatry: cross-level matrix replacing brittle folk/DSM checklists.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Nihilist Eliminativism Trap",
        "whyTempting": "Equates taxonomy revision with denying suffering.",
        "refutation": "Reclassifying depression subtypes by circuit mechanism aims to *treat* suffering better, not deny it."
      },
      "2": {
        "trapName": "Single-Gene Fantasy",
        "whyTempting": "Sounds reductive.",
        "refutation": "Psychiatric genetics is overwhelmingly polygenic and multi-circuit."
      },
      "3": {
        "trapName": "Behavior-Ban Error",
        "whyTempting": "Thinks RDoC is brain-only.",
        "refutation": "Self-reports and behavioral paradigms are explicit columns in the RDoC matrix."
      }
    }
  },
  {
    "id": "nrm-q129",
    "number": 129,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Churchland’s \"Bumpy\" vs. \"Smooth\" Clarification",
    "sourceAnchor": "Paul & Patricia Churchland (1990s); Endicott (1998)",
    "stem": "In New-Wave Reductionism, what primarily determines whether an intertheoretic transition ends in *retentive identity* or *eliminative replacement*?",
    "options": [
      "Whether the experiments were conducted using TMS rather than fMRI",
      "Whether philosophers vote to preserve traditional ordinary-language grammar",
      "Whether the reduced theory uses fewer than ten Greek technical terms",
      "The degree of structural isomorphism between the basic theory’s derived image T_I and the old theory T_O"
    ],
    "correctIndex": 3,
    "correctExplanation": "High isomorphism between T_I and T_O licenses identifying old posits with new ones (smooth retention); severe structural mismatch forces abandoning the old posits (bumpy elimination).",
    "teachingTakeaway": "Degree of structural isomorphism (T_I ≈ T_O) decides retention vs. elimination.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Method Swap",
        "whyTempting": "Uses suite modalities.",
        "refutation": "New-Wave continuum applies across all sciences from optics to neuroscience."
      },
      "1": {
        "trapName": "Wittgensteinian Import",
        "whyTempting": "Appears in Subfield 3.",
        "refutation": "Churchlands reject ordinary-language veto power over empirical ontology."
      },
      "2": {
        "trapName": "Arbitrary Trivia",
        "whyTempting": "None.",
        "refutation": "Vocabulary etymology has zero bearing on reduction."
      }
    }
  },
  {
    "id": "nrm-q130",
    "number": 130,
    "tier": "Expert",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Wilkes’s Anti-Belief Pluralism vs. Eliminativism",
    "sourceAnchor": "Kathleen V. Wilkes (1984, 1991)",
    "stem": "How did Kathleen Wilkes critique both folk-psychological *realism* (Fodor) and radical *eliminativism* (Paul Churchland)?",
    "options": [
      "She argued folk psychology succeeds at everyday social prediction, storytelling, and moral appraisal—functions *orthogonal* to scientific explanation—so neuroscience need neither incorporate nor abolish everyday talk",
      "She argued folk psychology is a branch of quantum mechanics",
      "She defended Bickle’s molecular CREB reductionism as the only valid psychology",
      "She insisted beliefs are located exclusively inside the pineal gland"
    ],
    "correctIndex": 0,
    "correctExplanation": "Wilkes argued that everyday folk psychology serves rich non-explanatory social functions (excusing, praising, coordinating, joking) rather than competing with neuroscience as a protoscientific theory—disarming both Fodor’s scientization and Churchland’s elimination.",
    "teachingTakeaway": "Wilkes: folk talk isn’t a bad scientific theory—it’s a multi-purpose social toolkit neuroscience doesn’t replace.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Physics Confusion",
        "whyTempting": "None.",
        "refutation": "Wilkes distinguishes everyday talk from fundamental physics."
      },
      "2": {
        "trapName": "Thinker Inversion",
        "whyTempting": "Uses Bickle.",
        "refutation": "Wilkes wrote in the 1980s–90s opposing reductive hegemony over psychology."
      },
      "3": {
        "trapName": "Cartesian Error",
        "whyTempting": "Historical brain organ.",
        "refutation": "Wilkes is a materialist Aristotelian-inspired philosopher of mind, never Cartesian."
      }
    }
  },
  {
    "id": "nrm-q131",
    "number": 131,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Why Folk \"Desire\" Fractures in Reward Neuroscience",
    "sourceAnchor": "Kent Berridge & Terry Robinson (1998, 2016)",
    "stem": "Kent Berridge’s classic neurobiological dissociation between mesolimbic dopamine *\"wanting\"* (incentive salience) and opioid/hedonic *\"liking\"* (pleasure impact) illustrates which neurophilosophical thesis?",
    "options": [
      "Co-evolutionary splitting of a folk psychological concept (\"desire\") into distinct, dissociable neural subsystems",
      "Proof that Nagel’s exact bridge laws preserve folk \"desire\" intact",
      "Confirmation that Baker’s Cognitive Suicide invalidates dopamine pharmacology",
      "Proof that addicts hold conscious Cartesian propositions causing dopamine release"
    ],
    "correctIndex": 0,
    "correctExplanation": "Everyday folk psychology lumps wanting and liking together inside \"desire\"; Berridge & Robinson showed rats without dopamine still \"like\" sweet rewards hedonic-facially while failing to work (\"want\") for them—splitting the folk concept.",
    "teachingTakeaway": "Dopamine \"wanting\" vs. opioid \"liking\" splits folk \"desire\" right down the middle.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Monolithic Preservation Trap",
        "whyTempting": "Sounds scientific.",
        "refutation": "Dissociating one folk term into two mechanisms refutes simple one-to-one retention."
      },
      "2": {
        "trapName": "Category Mashup",
        "whyTempting": "Uses Baker.",
        "refutation": "Dopamine pharmacology has nothing to do with pragmatic self-refutation."
      },
      "3": {
        "trapName": "Folk Intentional Inversion",
        "whyTempting": "Treats addiction as rational belief–desire.",
        "refutation": "Addictive craving dissociates incentive salience from conscious pleasure and rational valuation."
      }
    }
  },
  {
    "id": "nrm-q132",
    "number": 132,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Bickle’s Critique of \"Cognitive\" Psychology",
    "sourceAnchor": "John Bickle (2003), Ch. 2–3",
    "stem": "In Bickle’s *Philosophy and Neuroscience*, what role remains for cognitive psychology once molecular \"intervene-and-track\" studies mature?",
    "options": [
      "Exclusive ownership of Nagel’s deductive bridge axioms",
      "Supreme legislative authority dictating which proteins neurobiologists are allowed to study",
      "An autonomous non-physical science immune to any laboratory revision",
      "A purely *heuristic* role—identifying initial behavioral tasks and global phenomena until direct molecular manipulations take over causal explanation"
    ],
    "correctIndex": 3,
    "correctExplanation": "Bickle assigns cognitive psychology heuristic value (designing behavioral paradigms and locating targets), while denying it retains autonomous explanatory authority once cellular/molecular interventions work.",
    "teachingTakeaway": "For Bickle, cognitive psychology is temporary scaffolding for designing behavioral assays—then molecules take over.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Nagelian Regression",
        "whyTempting": "Mentions Nagel.",
        "refutation": "Bickle explicitly abandons Nagelian axiomatics."
      },
      "1": {
        "trapName": "Top-Down Sovereignty Error",
        "whyTempting": "Reflects strong Fodorianism.",
        "refutation": "Bickle’s entire book attacks top-down cognitive sovereignty."
      },
      "2": {
        "trapName": "Autonomy Swap",
        "whyTempting": "Uses Fodorian vocabulary.",
        "refutation": "Bickle argues molecular biology replaces—not respects—cognitive autonomy."
      }
    }
  },
  {
    "id": "nrm-q133",
    "number": 133,
    "tier": "Expert",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Decomposing \"Free Will\" via Reduction vs. Elimination",
    "sourceAnchor": "Patricia Churchland (2011); Daniel Dennett (2003); Eddy Nahmias (2014)",
    "stem": "Why do compatibilist neurophilosophers (like Dennett and Nahmias) argue that discovering neural readiness dynamics does NOT warrant *eliminating* human agency?",
    "options": [
      "Because Nagel’s bridge laws require indeterministic quantum magic for moral agency",
      "Because Libet proved conscious intention creates energy ex nihilo in the motor cortex",
      "Because human decisions violate physical causation during prefrontal activation",
      "Because eliminating *libertarian uncaused soul-magic* only removes a bad folk metaphysics while leaving real, physically realized capacities for deliberation, responsiveness to reasons, and self-control intact"
    ],
    "correctIndex": 3,
    "correctExplanation": "Just as eliminating vitalism left real living metabolism intact, eliminating spooky \"uncaused Cartesian willpower\" leaves physically instantiated deliberative control intact—avoiding reckless eliminativist overreach.",
    "teachingTakeaway": "Eliminating a spooky folk metaphysics (uncaused soul) ≠ eliminating real physical self-control.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Nagelian Distortion",
        "whyTempting": "Uses Nagel + quantum.",
        "refutation": "Neither Nagel nor quantum indeterminacy grounds compatibilist agency."
      },
      "1": {
        "trapName": "Thermodynamic Violation",
        "whyTempting": "References Libet.",
        "refutation": "Libet’s experiments stayed firmly inside physical electrophysiology."
      },
      "2": {
        "trapName": "Libertarian Non-Sequitur",
        "whyTempting": "Confuses compatibilism with libertarianism.",
        "refutation": "Compatibilism explicitly holds agency is *compatible* with physical causation."
      }
    }
  },
  {
    "id": "nrm-q134",
    "number": 134,
    "tier": "Basic",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Bridge-Law Directionality",
    "sourceAnchor": "Ernest Nagel (1961)",
    "stem": "In classical Nagelian reduction of Theory T2 (psychology) to Theory T1 (neurobiology), which direction does logical derivation run?",
    "options": [
      "From fMRI blobs → deriving Wittgensteinian grammar",
      "From folk psychology (T2) alone → deriving quantum mechanics (T1)",
      "From basic neurobiology (T1) plus bridge laws → deriving laws of psychology (T2)",
      "From elimination of T1 → preserving T2 as dualism"
    ],
    "correctIndex": 2,
    "correctExplanation": "In Nagel’s model, the more fundamental base theory T1 (plus bridge laws) entails the reduced theory T2 as logical consequences.",
    "teachingTakeaway": "Derivation goes from fundamental base T1 (+ bridge laws) upward to target T2.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Cross-Subfield Nonsense",
        "whyTempting": "Uses suite buzzwords.",
        "refutation": "fMRI never derives philosophical grammar."
      },
      "1": {
        "trapName": "Upward Inversion",
        "whyTempting": "Gets T1 and T2 backwards.",
        "refutation": "Higher-level psychology cannot derive microphysics."
      },
      "3": {
        "trapName": "Dualist Inversion",
        "whyTempting": "Scrambles words.",
        "refutation": "Nagelian reduction is physicalist unification, not eliminating T1."
      }
    }
  },
  {
    "id": "nrm-q135",
    "number": 135,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Why Eliminativists Reject \"Analytic Functionalism\"",
    "sourceAnchor": "Paul Churchland (1981); David Lewis (1972)",
    "stem": "Why does Paul Churchland reject David Lewis’s claim that folk psychology’s platitudes are *analytic* (true by meaning) rather than empirical hypotheses?",
    "options": [
      "Because treating commonsense platitudes as analytic truths artificially insulates a potentially false protoscientific theory from empirical refutation by neuroscience",
      "Because David Lewis denied that human beings possess brains",
      "Because analytic truths only apply to fMRI voxels",
      "Because Churchland believes folk psychology is analytically true without neuroscience"
    ],
    "correctIndex": 0,
    "correctExplanation": "If \"beliefs cause actions\" is treated as a *stipulative analytic definition* (Lewis/Ramsey-sentence functionalism), it becomes harder to falsify empirically; Churchland insists folk psychology is an *empirical* theory, fair game for elimination.",
    "teachingTakeaway": "Treating FP as analytic shields it artificially; Churchland insists it’s empirical and falsifiable.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Absurd Fabrication",
        "whyTempting": "None.",
        "refutation": "Lewis was a materialist Australian identity theorist."
      },
      "2": {
        "trapName": "Tech Mashup",
        "whyTempting": "Uses fMRI.",
        "refutation": "Analyticity is a semantic concept."
      },
      "3": {
        "trapName": "Exact Inversion",
        "whyTempting": "Switches positions.",
        "refutation": "Churchland denies folk psychology is either analytic or true."
      }
    }
  },
  {
    "id": "nrm-q136",
    "number": 136,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Degeneracy vs. Multiple Realizability",
    "sourceAnchor": "Gerald Edelman & Joseph Gally (PNAS, 2001); Eve Marder (2011)",
    "stem": "In neurobiology, *degeneracy* (distinct structural circuits or ion-channel combinations within the *same* organism producing equivalent functional output) complicates reductionism by showing:",
    "options": [
      "Even within a single individual brain, a 1-to-1 bridge law between one fixed circuit parameter and one behavior can fail due to many-to-one structural redundancy",
      "Neurons constantly degenerate into non-living tissue during learning",
      "Every behavior is produced by exactly one genetically hardwired ion channel",
      "Multiple realizability occurs only between silicon robots and mammals"
    ],
    "correctIndex": 0,
    "correctExplanation": "Edelman & Gally (2001) and Eve Marder’s crab circuit studies demonstrate intra-organism *degeneracy*: structurally distinct parameter sets produce identical circuit rhythms—giving a real empirical version of many-to-one realization inside one species.",
    "teachingTakeaway": "Biological degeneracy = many-to-one realization *inside the same species*, not just across Martians.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Clinical Pun Error",
        "whyTempting": "Reads \"degeneracy\" as neurodegeneration.",
        "refutation": "In systems biology, degeneracy means *functional redundancy across distinct elements*, not pathology."
      },
      "2": {
        "trapName": "Genetic Determinism Error",
        "whyTempting": "Opposite of degeneracy.",
        "refutation": "Degeneracy specifically shows multiple channel recipes yield the same firing rhythm."
      },
      "3": {
        "trapName": "Narrow MR Myth",
        "whyTempting": "Restricts MR to AI.",
        "refutation": "Degeneracy occurs naturally across invertebrates and vertebrates."
      }
    }
  },
  {
    "id": "nrm-q137",
    "number": 137,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Identity vs. Reduction vs. Elimination",
    "sourceAnchor": "Suite 07 Core Synthesis",
    "stem": "Which sequence orders these three positions from MOST conservative of commonsense ontology to MOST radical?",
    "options": [
      "Eliminative materialism → Non-reductive physicalism → Smooth reduction",
      "Non-reductive physicalism (preserves autonomous mental kinds) → Smooth identity/local reduction (retains mental kinds as brain states) → Eliminative materialism (discards folk mental kinds)",
      "Smooth reduction → Eliminative materialism → Non-reductive physicalism",
      "Ruthless molecular elimination → Non-reductive physicalism → Cartesian dualism"
    ],
    "correctIndex": 1,
    "correctExplanation": "Non-reductive physicalism preserves autonomous psychological kinds; smooth/local reduction keeps them by identifying them with neural states; eliminative materialism discards folk propositional-attitude kinds entirely.",
    "teachingTakeaway": "Spectrum of folk ontology survival: Preserve autonomously → Reduce/identify → Eliminate.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Extreme Reversal",
        "whyTempting": "Starts with EM.",
        "refutation": "Eliminative materialism is the *most* radical rejection of folk kinds."
      },
      "2": {
        "trapName": "Middle-Swap Error",
        "whyTempting": "Puts elimination before autonomy.",
        "refutation": "Non-reductive physicalism protects folk/cognitive kinds far more conservatively than elimination."
      },
      "3": {
        "trapName": "Misaligned Scale",
        "whyTempting": "Includes dualism.",
        "refutation": "Cartesian dualism is maximally conservative about mental substances, not most radical."
      }
    }
  },
  {
    "id": "nrm-q138",
    "number": 138,
    "tier": "Expert",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Causal Relevance of High-Level Variables (List & Menzies)",
    "sourceAnchor": "Christian List & Peter Menzies, \"Nonreductive Physicalism and the Limits of the Exclusion Principle\" (Journal of Philosophy, 2009)",
    "stem": "How do Christian List and Peter Menzies use Woodwardian proportionality to defend special-science/cognitive causes against downward reductionist exclusion?",
    "options": [
      "When macro-state M is *realization-insensitive* (the same behavioral effect follows across small micro-fluctuations in M’s physical realizers), the macro-variable M—not a hyper-specific micro-realizer P—tracks the true proportional difference-maker",
      "Because micro-variables in physics never enter causal relationships",
      "Because List & Menzies prove Baker’s Cognitive Suicide requires Cartesian interactionism",
      "Because macro-variables violate conservation of momentum"
    ],
    "correctIndex": 0,
    "correctExplanation": "Adapting Yablo and Woodward, List & Menzies prove that if changing a micro-detail within M does *not* alter effect E while shifting M does, micro-description P overspecifies the cause—making macro-kind M genuinely proportional and non-excluded.",
    "teachingTakeaway": "Realization-insensitivity gives higher-level cognitive variables genuine causal proportionality.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Micro-Denial Error",
        "whyTempting": "Exaggerates macro autonomy.",
        "refutation": "Physics remains causally lawful; the claim concerns *proportional difference-making* for macro-effects."
      },
      "2": {
        "trapName": "Thinker Mashup",
        "whyTempting": "Uses Baker.",
        "refutation": "List & Menzies use interventionist causal graphs, not Baker’s semantic argument."
      },
      "3": {
        "trapName": "Dualist Distortion",
        "whyTempting": "Recalls Elisabeth.",
        "refutation": "Proportional macro-causation fully respects physical conservation laws."
      }
    }
  },
  {
    "id": "nrm-q139",
    "number": 139,
    "tier": "Intermediate",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Kandel’s Aplysia & Bickle’s Paradigm Case",
    "sourceAnchor": "Eric Kandel (2001); John Bickle (2003)",
    "stem": "Why does John Bickle treat Eric Kandel’s Nobel-winning *Aplysia* gill-withdrawal sensitization research (serotonin → cAMP → PKA → CREB → synaptic growth) as the flagship triumph of Ruthless Reductionism?",
    "options": [
      "Because Kandel proved behavioral conditioning fails unless studied with 7T fMRI",
      "Because *Aplysia* possess a six-layered prefrontal cortex encoding English beliefs",
      "Because intervening directly on PKA/CREB intracellular signaling predicts and controls long-term behavioral sensitization directly without intermediate propositional cognitive models",
      "Because *Aplysia* gill withdrawal is non-physical"
    ],
    "correctIndex": 2,
    "correctExplanation": "Kandel’s *Aplysia* and mammalian LTP-CREB studies give Bickle his clean empirical prototype: direct molecular pathway manipulation mapped onto behavioral memory retention.",
    "teachingTakeaway": "Kandel’s cAMP–PKA–CREB cascade is Bickle’s gold-standard \"intervene-and-track\" showcase.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Modality Error",
        "whyTempting": "Mentions fMRI.",
        "refutation": "Kandel used intracellular electrophysiology and biochemistry, not fMRI."
      },
      "1": {
        "trapName": "Anatomical Absurdity",
        "whyTempting": "None.",
        "refutation": "*Aplysia* are marine sea slugs with ~20,000 simple neurons, zero neocortex."
      },
      "3": {
        "trapName": "Dualist Nonsense",
        "whyTempting": "None.",
        "refutation": "Sensitization is completely physical."
      }
    }
  },
  {
    "id": "nrm-q140",
    "number": 140,
    "tier": "Advanced",
    "subfield": "intertheoretic-reduction-eliminativism",
    "topic": "Reconciling Reduction & Mechanism",
    "sourceAnchor": "Carl Craver (2007); John Bickle (2003); Patricia Churchland (1986)",
    "stem": "Which overarching lesson best synthesizes the classical-to-contemporary trajectory of neuroreductionism?",
    "options": [
      "Neuroscience abandoned rigid Nagelian logical bridge laws for graded co-evolution and multi-level causal intervention—leaving live tension between molecular sufficiency (Bickle), local functional reduction (Kim), and non-reductive mechanistic integration (Craver)",
      "Nagel’s 1961 bridge-law model triumphed completely and eliminated all mechanistic talk",
      "Baker’s Cognitive Suicide proved neuroscience cannot study memory or perception empirically",
      "Fodor’s 1974 paper halted all molecular research on synaptic plasticity"
    ],
    "correctIndex": 0,
    "correctExplanation": "The field evolved past Nagel’s deductive ideal toward empirical co-evolution, molecular intervene-and-track, local functional models, and multi-level mechanistic integration—each competing over how much explanatory work higher levels still perform.",
    "teachingTakeaway": "From logical bridge laws → empirical co-evolution vs. molecular bypass vs. mechanistic mosaic.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Ahistorical Claim",
        "whyTempting": "Overstates Nagel.",
        "refutation": "Mechanistic philosophy specifically rose because Nagel’s model failed biological practice."
      },
      "2": {
        "trapName": "Overreach Trap",
        "whyTempting": "Misreads Baker.",
        "refutation": "Baker targets *eliminativism* about beliefs, not empirical neuroscience of memory."
      },
      "3": {
        "trapName": "Factual Inversion",
        "whyTempting": "Overstates Fodor’s influence.",
        "refutation": "Molecular neurobiology exploded dramatically after 1974."
      }
    }
  }
];
