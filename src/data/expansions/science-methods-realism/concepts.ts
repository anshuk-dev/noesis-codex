import type {
  CoreConcept,
  LexiconEntry,
  SubfieldOverview,
} from '../../../types/philosophy';

export const addedPrimarySources: string[] = [
  'Nelson Goodman, Fact, Fiction, and Forecast (1955) — "The New Riddle of Induction" (Grue)',
  'Imre Lakatos, "Falsification and the Methodology of Scientific Research Programmes" (1970)',
  'Paul Feyerabend, Against Method (1975)',
  'Helen E. Longino, Science as Social Knowledge (1990) & The Fate of Knowledge (2002)',
  'Clark Glymour, Theory and Evidence (1980) — "Why I Am Not a Bayesian" (Old Evidence Problem)',
  'Peter Lipton, Inference to the Best Explanation (2nd ed., 2004)',
  'Mary S. Morgan & Margaret Morrison (eds.), Models as Mediators (1999)',
  'Michael Weisberg, Simulation and Similarity: Using Models to Understand the World (2013)',
  'P. Kyle Stanford, Exceeding Our Grasp: Science, History, and the Problem of Unconceived Alternatives (2006)',
  'Anjan Chakravartty, A Metaphysics for Scientific Realism: Knowing the Unobservable (2007)',
  'Michela Massimi, Perspectival Realism (2022)',
  'Eric Winsberg, Philosophy and Climate Science (2018)',
];

export const subfields: SubfieldOverview[] = [
  {
    id: 'demarcation-induction',
    name: 'Demarcation, Induction & Scientific Revolutions',
    summary:
      'Examines how science separates from pseudoscience and how scientific knowledge grows or ruptures—moving from Hume\'s problem of induction and Goodman\'s grue paradox through Popperian falsificationism and Laudan\'s demarcation obituary, Duhem–Quine holistic underdetermination, Kuhnian paradigms and incommensurability, Lakatosian research programmes, Feyerabend\'s epistemological anarchism, and Longino\'s feminist social epistemology.',
    coreTension:
      'Rational Method vs. Historical & Holistic Underdetermination: Can formal logic or demarcation rules uniquely dictate theory choice and separate science from non-science, or do auxiliary assumptions, paradigm shifts, and social value-commitments render method irreducibly historical and collective?',
    whyOftenOverlooked:
      'Working scientists and popular commentators often recite textbook "Popperian falsificationism" as if single experiments cleanly refute isolated hypotheses, forgetting Duhem–Quine holism, Lakatos\'s protective belts, Kuhn\'s anomaly tolerance, and Laudan\'s challenge to necessary-and-sufficient demarcation criteria.',
    researchFrontierAndGaps:
      '2024–2026 debates re-open demarcation around LLM-generated pseudo-research, replication crises, and AI-assisted hypothesis testing (Pigliucci & Boudry multi-criteria cluster demarcation), while social epistemologists formalize Longino\'s transformative criticism in polarized scientific controversies and automated peer-review networks.',
  },
  {
    id: 'confirmation-models',
    name: 'Confirmation, Bayesianism & Idealized Models',
    summary:
      'Analyzes what makes evidence confirm a theory and how distorted models teach truths about complex targets—spanning Hempel\'s raven paradox and Nicod\'s condition, hypothetico-deductivism and the tacking paradox, subjective versus objective Bayesianism, Glymour\'s old evidence problem, Lipton\'s Inference to the Best Explanation (IBE), Morgan & Morrison\'s models as autonomous mediators, Weisberg and Giere on Galilean versus minimalist idealization, and Levins–Weisberg robustness analysis.',
    coreTension:
      'Formal Confirmation Logic vs. Deliberately False Idealizations: How can probability updating and explanatory inference justify theories when real scientific practice routinely succeeds by building models containing deliberate falsehoods (frictionless planes, infinite populations, rational agents)?',
    whyOftenOverlooked:
      'Learners frequently treat Bayesianism as magic math immune to prior subjectivity and old-evidence paradoxes, or dismiss idealized models as "merely false" rather than distinguishing Galilean isolation, minimalist causal-core models, and robustness across independent idealizations.',
    researchFrontierAndGaps:
      'Current 2024–2026 work investigates Bayesian confirmation for opaque deep-learning scientific models (AlphaFold, climate emulators), Winsberg and Parker on multi-model climate ensemble robustness versus shared structural biases, and whether IBE heuristics bias priors beyond strict Bayesian coherence.',
  },
  {
    id: 'realism-laws',
    name: 'Scientific Realism, Structuralism & Laws of Nature',
    summary:
      'Evaluates whether mature science latches onto mind-independent unobservable reality and what makes laws of nature genuinely lawful—pitting Putnam and Boyd\'s No-Miracles Argument against Laudan\'s Pessimistic Meta-Induction, Stanford\'s Unconceived Alternatives, and van Fraassen\'s Constructive Empiricism, then tracking realist retreats into Hacking/Cartwright Entity Realism, Worrall\'s Epistemic and Ladyman/French\'s Ontic Structural Realism, Chakravartty\'s Semirealism, and competing metaphysics of laws (Humean Mill–Ramsey–Lewis, Dretske–Tooley–Armstrong universals, and Cartwright\'s nomological machines).',
    coreTension:
      'Explanatory Success vs. Historical Turnover & Underdetermination: Does the stunning novel predictive power of mature science require approximate truth about unobservables, or do past discarded theories (caloric, ether) and unconceived alternatives show we should believe only in empirical adequacy, causal entities, or mathematical structure?',
    whyOftenOverlooked:
      'Debates routinely caricature antirealism as crude climate/physics denial rather than van Fraassen\'s disciplined agnosticism toward unobservables, and conflate Epistemic Structural Realism ("we only know structure") with Ontic Structural Realism ("relations are all that exist").',
    researchFrontierAndGaps:
      '2024–2026 debates center on Michela Massimi\'s Perspectival Realism as a third way between naive realism and relativism, Super-Humeanism versus quantum entanglement/non-separability challenges to Humean mosaics, and whether structural realism survives theory change in quantum gravity.',
  },
];

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Grue (New Riddle of Induction)',
    transliteration: 'Goodman\'s Time-Indexed Predicative Paradox',
    tradition: 'Analytic Epistemology & Confirmation Theory',
    meaning:
      'Nelson Goodman\'s artificial predicate applying to objects examined before a future time t just in case they are green, and to other objects just in case they are blue—showing that identical finite emerald observations confirm incompatible predictions unless we distinguish projectible from non-projectible predicates.',
    source: 'Nelson Goodman, Fact, Fiction, and Forecast (1955)',
    contrastTerm: 'Projectible Natural-Kind Predicate ("Green")',
    teachingCue: 'Hume asked why the future resembles the past; Goodman asks *in which vocabulary* it resembles the past.',
  },
  {
    term: 'Incommensurability',
    transliteration: 'Latin in + commensurabilis ("lacking a common measure")',
    tradition: 'Historical Philosophy of Science (Kuhn, Feyerabend)',
    meaning:
      'The thesis that competing scientific paradigms (such as Newtonian and relativistic mechanics) cannot be evaluated step-by-step on a single neutral scale because they differ in concept meanings (e.g., "mass"), problem standards, and theory-laden perceptual experience.',
    source: 'Thomas S. Kuhn, The Structure of Scientific Revolutions (1962); Paul Feyerabend (1962)',
    contrastTerm: 'Cumulative Deductive Reduction (Nagel)',
    teachingCue: 'Incommensurability means *no common neutral ruler*, NOT total impossibility of communication or comparison.',
  },
  {
    term: 'Hard Core & Protective Belt',
    transliteration: 'Lakatosian Architecture of Research Programmes',
    tradition: 'Methodology of Scientific Research Programmes (MSRP)',
    meaning:
      'Imre Lakatos\'s division of a scientific research programme into an unfalsifiable central set of foundational commitments (hard core, e.g., Newton\'s three laws) shielded from refutation by a mutable ring of auxiliary hypotheses, initial conditions, and observational theories (protective belt).',
    source: 'Imre Lakatos, "Falsification and the Methodology of Scientific Research Programmes" (1970)',
    contrastTerm: 'Popperian Single-Hypothesis Falsification',
    teachingCue: 'When Uranus misbehaved, astronomers tweaked the *protective belt* (postulating Neptune) instead of abandoning Newton\'s *hard core*.',
  },
  {
    term: 'Progressive vs. Degenerating Problemshift',
    transliteration: 'Lakatosian Diachronic Appraisal Criterion',
    tradition: 'Methodology of Scientific Research Programmes',
    meaning:
      'A research programme is *theoretically progressive* if modifications predict novel, hitherto unexpected facts, and *empirically progressive* if some of those novel predictions are corroborated; it is *degenerating* if modifications merely patch anomalies ad hoc after the fact.',
    source: 'Imre Lakatos (1970)',
    contrastTerm: 'Static Instantaneous Falsification',
    teachingCue: 'Do your belt-patches predict *new surprises* (progressive) or only excuse yesterday\'s embarrassments (degenerating)?',
  },
  {
    term: 'Transformative Criticism',
    transliteration: 'Longino\'s Social-Epistemic Objectivity Criterion',
    tradition: 'Feminist & Critical Contextual Empiricism',
    meaning:
      'Helen Longino\'s condition that scientific objectivity emerges not from value-free individual neutrality, but from communities structured with recognized critique venues, uptake of criticism, public standards, and tempered equality of intellectual authority.',
    source: 'Helen E. Longino, Science as Social Knowledge (1990)',
    contrastTerm: 'Individualist Value-Free Ideal',
    teachingCue: 'Individual bias is cured by *institutionalized community cross-examination*, not by pretending researchers have zero values.',
  },
  {
    term: 'Nicod Condition',
    transliteration: 'Jean Nicod\'s Instance-Confirmation Principle',
    tradition: 'Logical Empiricism / Confirmation Theory',
    meaning:
      'The intuitive rule that a universal generalization "All Fs are Gs" is confirmed by positive instances (things that are both F and G), disconfirmed by counterinstances (F and not-G), and unaffected by non-Fs.',
    source: 'Jean Nicod (1924); analyzed in Carl Hempel, "Studies in the Logic of Confirmation" (1945)',
    contrastTerm: 'Bayesian Relevance / Selective Confirmation',
    teachingCue: 'Combine Nicod\'s Condition with logical Equivalence ("All non-G are non-F") and you immediately trigger Hempel\'s Raven Paradox.',
  },
  {
    term: 'Tacking Paradox',
    transliteration: 'Irrelevant-Conjunct Problem in Hypothetico-Deductivism',
    tradition: 'Formal Confirmation Theory',
    meaning:
      'The fatal flaw in naive hypothetico-deductivism whereby if hypothesis H entails observation E, then the bloated conjunction (H & X)—where X is any absurd unrelated claim—also entails E, absurdly implying E confirms X.',
    source: 'Clark Glymour, Theory and Evidence (1980); Carl Hempel (1945)',
    contrastTerm: 'Bayesian Likelihood Partitioning / Glymour Bootstrapping',
    teachingCue: 'Adding "and Jupiter is made of cheddar" to Newton\'s laws still predicts apple falls—exposing why mere entailment is too cheap.',
  },
  {
    term: 'Dutch Book Argument',
    transliteration: 'Diachronic & Synchronic Probabilistic Coherence Proof',
    tradition: 'Subjective Bayesian Epistemology (Ramsey, de Finetti, Lewis)',
    meaning:
      'A pragmatic coherence theorem proving that an agent whose degrees of belief violate the probability axioms (synchronic) or Bayesian conditionalization (diachronic) can be forced into a set of bets guaranteeing a sure net financial loss regardless of how the world turns out.',
    source: 'Frank P. Ramsey (1926); Bruno de Finetti (1937); David Lewis (1999)',
    contrastTerm: 'Non-Probabilistic Qualitative Belief',
    teachingCue: 'Violate probability rules in your credences and a clever bookie can lock you into losing money in *every* possible world.',
  },
  {
    term: 'Loveliness vs. Likeliness',
    transliteration: 'Lipton\'s Explanatory Virtue vs. Epistemic Probability Distinction',
    tradition: 'Inference to the Best Explanation (IBE)',
    meaning:
      'Peter Lipton\'s distinction between the hypothesis most *likely* to be true given total evidence and the hypothesis that would provide the *loveliest* (deepest, unifying, causal) explanation if true—arguing that loveliness serves as our fallible guide to likeliness.',
    source: 'Peter Lipton, Inference to the Best Explanation (2nd ed., 2004)',
    contrastTerm: 'Pure Prior-Free Likelihood Calculation',
    teachingCue: 'If IBE just meant "pick the most probable," it would be trivial; Lipton\'s punch is that *explanatory loveliness* helps select what is probable.',
  },
  {
    term: 'Models as Mediators',
    transliteration: 'Partial Independence from Both High Theory and Raw Data',
    tradition: 'Philosophy of Scientific Modeling (Morgan & Morrison)',
    meaning:
      'The thesis that scientific models are neither passive deductive derivations from high theory nor mere curve-fits to data, but semi-autonomous instruments constructed from mixed theory, data, and approximations to mediate between abstract laws and concrete reality.',
    source: 'Mary S. Morgan & Margaret Morrison, Models as Mediators (1999)',
    contrastTerm: 'Semantic-View Deductive Sub-Models / Theory-Derived Models',
    teachingCue: 'Models act like *tailor-made tools* built partly from theory, partly from data, and partly from engineering tricks.',
  },
  {
    term: 'Minimalist vs. Galilean Idealization',
    transliteration: 'Weisberg\'s Taxonomy of Deliberate Model Distortion',
    tradition: 'Philosophy of Modeling & Simulation',
    meaning:
      'Galilean idealization introduces simplifying distortions (e.g., zero air resistance) provisionally for mathematical tractability with the goal of *de-idealizing* back toward reality, whereas minimalist idealization strips away all factors except the core causal difference-makers for a phenomenon.',
    source: 'Michael Weisberg, "Three Kinds of Idealization" (Journal of Philosophy 2007)',
    contrastTerm: 'Multiple-Models Idealization (Levins)',
    teachingCue: 'Galilean = simplify *temporarily* to solve the math; Minimalist = strip down *permanently* to spotlight the core mechanism.',
  },
  {
    term: 'Robustness Analysis',
    transliteration: 'Invariance Across Independent Idealized Models',
    tradition: 'Philosophy of Biology & Modeling (Levins, Wimsatt, Weisberg)',
    meaning:
      'Richard Levins\'s and Michael Weisberg\'s method of testing whether a theoretical theorem ("robust theorem") holds across an ensemble of models built with distinct, mutually independent idealizing assumptions—indicating the result tracks real causal structure rather than an artifact of one simplification.',
    source: 'Richard Levins (1966); Michael Weisberg (2006, 2013)',
    contrastTerm: 'Single-Model Artifact / Shared-Bias Ensemble Illusion',
    teachingCue: 'As Levins wrote: "Our truth is the intersection of independent lies."',
  },
  {
    term: 'Empirical Adequacy',
    transliteration: 'van Fraassen\'s Observable-Substructure Embedding',
    tradition: 'Constructive Empiricism',
    meaning:
      'A theory is empirically adequate if what it says about observable things and events in the world (past, present, and future, not just already observed) is true—equivalently, if the phenomena can be embedded inside some model of the theory.',
    source: 'Bas C. van Fraassen, The Scientific Image (1980)',
    contrastTerm: 'Full Literal Truth (Including Unobservables)',
    teachingCue: 'Constructive empiricism demands *empirical adequacy* across *all* observables (even unexamined ones), not merely matching past data.',
  },
  {
    term: 'Pessimistic Meta-Induction (PMI)',
    transliteration: 'Laudan\'s Historical Refutation of Convergent Realism',
    tradition: 'Scientific Realism Debate',
    meaning:
      'Larry Laudan\'s historical induction arguing that because numerous past empirically successful scientific theories (phlogiston, caloric, luminiferous ether, crystalline spheres) had central theoretical terms that failed to refer and were later rejected, our current best theories are likely likewise false regarding their unobservables.',
    source: 'Larry Laudan, "A Confutation of Convergent Realism" (Philosophy of Science 1981)',
    contrastTerm: 'Putnam–Boyd No-Miracles Argument',
    teachingCue: 'History\'s graveyard of once-successful false theories undercuts inferring truth from present predictive success.',
  },
  {
    term: 'Epistemic vs. Ontic Structural Realism (ESR / OSR)',
    transliteration: 'Knowing Only Structure vs. Only Structure Exists',
    tradition: 'Structural Realism (Worrall; Ladyman & French)',
    meaning:
      'ESR (John Worrall) claims our knowledge of unobservables is restricted to the mathematical/relational structure preserved across theory change while hidden intrinsic natures remain unknowable; OSR (James Ladyman, Steven French) makes the radical metaphysical claim that relations/structures are ontologically fundamental and individual objects are derivative.',
    source: 'John Worrall (1989); James Ladyman & Don Ross (2007)',
    contrastTerm: 'Traditional Entity Realism (Hacking)',
    teachingCue: 'ESR is *humble epistemology* ("we only know the equations"); OSR is *bold metaphysics* ("relations are all there is at bottom").',
  },
  {
    term: 'Unconceived Alternatives',
    transliteration: 'Stanford\'s New Induction Over Past Scientists\' Imagination',
    tradition: 'Antirealism / Historical Epistemology of Science',
    meaning:
      'Kyle Stanford\'s historical argument that past scientists repeatedly failed to conceive of radically different, empirically equivalent or superior theoretical alternatives that were later discovered—giving us inductive reason to expect equally viable unconceived rivals to our best current theories.',
    source: 'P. Kyle Stanford, Exceeding Our Grasp (2006)',
    contrastTerm: 'Inference to the Best of a Bad Lot (van Fraassen)',
    teachingCue: 'You don\'t need past theories to be false (PMI)—you only need past scientists to have repeatedly missed rivals they hadn\'t imagined yet.',
  },
  {
    term: 'Mill–Ramsey–Lewis Best-System Account (BSA)',
    transliteration: 'Humean Supervenience of Laws on the Mosaic',
    tradition: 'Metaphysics of Laws of Nature (Humeanism)',
    meaning:
      'The Humean view that laws of nature are not cosmic governors pushing events around, but rather the axioms/theorems of whichever deductive system best balances *simplicity* and *informational strength* in summarizing the total Humean mosaic of particular local matters of fact.',
    source: 'David Lewis, Counterfactuals (1973) & "Humean Supervenience Debugged" (1994)',
    contrastTerm: 'Dretske–Tooley–Armstrong Necessitation Universals',
    teachingCue: 'In MRL, laws *summarize* the history of the universe cleanly; they don\'t *enforce* it from above.',
  },
  {
    term: 'Nomological Machine',
    transliteration: 'Cartwright\'s Shielded Capacity Arrangement',
    tradition: 'Dispositional / Pluralist Metaphysics of Science',
    meaning:
      'Nancy Cartwright\'s term for a fixed, shielded arrangement of components with stable causal capacities (like a laboratory pendulum or planetary orbit) whose repeated operation generates regular, law-like behavior only *ceteris paribus*—explaining why laws hold strictly inside models/machines rather than everywhere universally.',
    source: 'Nancy Cartwright, The Dappled World (1999)',
    contrastTerm: 'Exceptionless Universal Fundamental Laws',
    teachingCue: 'Regularity isn\'t free in messy nature; it takes a shielded *machine* (like an experiment or stable solar system) to produce clean lawlike curves.',
  },
  {
    term: 'Perspectival Realism',
    transliteration: 'Massimi\'s Situated Realist Epistemology',
    tradition: 'Contemporary Philosophy of Science (2022–2026)',
    meaning:
      'Michela Massimi\'s synthesis arguing that scientific knowledge is irreducibly situated within historical, instrumental, and epistemic perspectives while still tracking genuine mind-independent modally robust phenomena across intersecting perspectives.',
    source: 'Michela Massimi, Perspectival Realism (2022)',
    contrastTerm: 'God\'s-Eye View Metaphysical Realism / Radical Relativism',
    teachingCue: 'No view from nowhere—yet overlapping human instruments and perspectives cross-check real worldly phenomena.',
  },
];

export const addedConcepts: CoreConcept[] = [
  // ======================== SUBFIELD 1: DEMARCATION, INDUCTION & REVOLUTIONS ========================
  {
    id: 'goodman-grue-new-riddle',
    name: 'Goodman\'s New Riddle of Induction ("Grue") & Projectibility',
    tier: 'Intermediate',
    subfield: 'demarcation-induction',
    plainEnglishIntro:
      'Start Here: Hume worried whether the future will copy the past. Nelson Goodman spotted an even nastier puzzle: *which* pattern is the future supposed to copy? Every green emerald you\'ve ever seen is also "grue" (green before midnight tonight, blue afterward)—so raw logic cannot tell you whether tomorrow\'s emeralds will be green or blue!',
    definition:
      'Nelson Goodman\'s (1955) demonstration that any finite body of positive evidence equally satisfies indefinitely many mutually incompatible generalizations constructed with artificial time-indexed predicates (like "grue" = examined before t and green, or not so examined and blue), forcing confirmation theory to explain why "green" is *projectible* while "grue" is not.',
    intuitiveAnalogy:
      'Passing through checkpoints 1, 2, 3, and 4 fits the rule "add 1 each step"—but it equally fits "add 1 until checkpoint 4, then jump to 99." Logic alone cannot decide which rule projects into checkpoint 5.',
    mechanism:
      'Both "All emeralds are green" and "All emeralds are grue" are syntactically universal generalizations confirmed by every green emerald examined prior to time t; since purely syntactic logic (like Hempel\'s satisfaction criterion) cannot privilege "green" over "grue," Goodman proposed *entrenchment*—predicates gain projectibility through historical track records of successful inductive projection.',
    nuanceAndEdgeCases:
      'Notice the symmetry trap: defining "green" in terms of "grue" and "bleen" makes "green" look time-dependent from a grue-speaker\'s language—proving simplicity/positional invariance is language-relative unless anchored in natural kinds or entrenched linguistic practice.',
    argueAndTeachPlaybook:
      'Always clarify that "grue" does *not* mean "an emerald that changes color at midnight"; a grue emerald examined before t stays green forever, while an unexamined emerald found after t must be blue for "All emeralds are grue" to hold.',
    researchFrontierGap:
      '2024–2026 ML theory connects Goodman\'s grue paradox directly to out-of-distribution generalization and inductive bias: why gradient descent prefers smooth low-frequency ("green") features over memorizing time/boundary shortcuts ("grue").',
    linkedConceptIds: ['hume-problem-of-induction', 'hempel-raven-paradox-nicod', 'bayesian-confirmation-updating'],
    linkedSuiteIds: ['ai-foundation-interpretability', 'cogsci-architecture-concepts'],
    primarySource: 'Nelson Goodman, Fact, Fiction, and Forecast (1955), Ch. 3–4',
    recallAnchor: 'Same past green emeralds confirm both "green" and "grue"—pure syntax can\'t pick; *projectibility* must.',
  },
  {
    id: 'kuhn-paradigms-normal-science',
    name: 'Kuhn\'s Paradigms, Normal Science & Anomaly-Driven Crisis',
    tier: 'Basic',
    subfield: 'demarcation-induction',
    plainEnglishIntro:
      'Start Here: Textbooks make science look like a steady staircase where every scientist tries to topple old theories. Thomas Kuhn looked at real history and saw the opposite: most science is "normal science"—puzzle-solving *inside* a shared playbook (paradigm) where weird glitches get shelved until too many pile up and spark a revolution.',
    definition:
      'Thomas Kuhn\'s (1962) cyclical model of scientific change in which mature fields operate under a unifying *paradigm* (exemplar achievements plus shared disciplinary matrix) during periods of puzzle-solving *normal science*, tolerate anomalies rather than immediately falsifying the paradigm, and undergo non-cumulative *scientific revolutions* only when persistent anomalies trigger crisis and a rival paradigm emerges.',
    intuitiveAnalogy:
      'Normal science is like solving jigsaw puzzles using a shared box-cover picture: if a piece doesn\'t fit, you suspect *your skill*, not the picture—until half the pieces refuse to fit and someone hands you a completely new box cover.',
    mechanism:
      'Because a paradigm defines what counts as a legitimate problem, acceptable instrumentation, and valid solution, scientists do not test or discard the paradigm itself during normal science; instead, anomalies are treated as puzzles for the researcher until central anomalies resist prolonged effort, eroding consensus and inviting crisis-era exploration of radical alternatives.',
    nuanceAndEdgeCases:
      'Kuhn explicitly distinguishes *two senses* of paradigm in his 1969 Postscript: the broad *disciplinary matrix* (shared symbolic generalizations, metaphysical commitments, values, exemplars) and the narrow *exemplar* (concrete textbook problem-solutions like inclined planes or harmonic oscillators).',
    argueAndTeachPlaybook:
      'Contrast Kuhn directly with Popper: for Popper, testing foundational commitments constantly is the essence of science; for Kuhn, suspending criticism of the hard paradigm is what *enables* deep cumulative puzzle-solving precision.',
    researchFrontierGap:
      'Contemporary metascience debates whether massive foundation-model benchmarks create a hyper-rigid "normal science" monoculture that suppresses paradigm-shifting exploratory research.',
    linkedConceptIds: ['popper-falsificationism-vs-laudan', 'kuhn-incommensurability-revolutions', 'lakatos-msrp-hard-core-belt'],
    linkedSuiteIds: ['science-explanation-causation', 'cogsci-architecture-concepts'],
    primarySource: 'Thomas S. Kuhn, The Structure of Scientific Revolutions (1962; 2nd ed. Postscript 1969)',
    recallAnchor: 'Normal science tests the *scientist*, not the *paradigm*—until crisis forces a paradigm shift.',
  },
  {
    id: 'kuhn-incommensurability-revolutions',
    name: 'Kuhnian Incommensurability (Semantic, Methodological & Perceptual)',
    tier: 'Advanced',
    subfield: 'demarcation-induction',
    plainEnglishIntro:
      'Start Here: When Einstein replaced Newton, did Einstein simply extend Newton\'s math—or did even simple words like "mass" and "space" quietly change meaning? Kuhn argued rival paradigms lack a perfectly neutral common ruler ("incommensurability"), making revolutions feel more like a Gestalt flip than pure ledger arithmetic.',
    definition:
      'Kuhn\'s thesis that successive or competing paradigms cannot be fully translated or adjudicated by a shared neutral algorithmic standard across three dimensions: *semantic* (shared terms like "mass" or "element" shift reference/meaning), *methodological* (standards of good explanation and relevant problems shift, leading to "Kuhn-loss"), and *perceptual/world-view* (trained practitioners literally see different things in the same apparatus).',
    intuitiveAnalogy:
      'Looking at the duck-rabbit illusion: once your visual system flips from duck to rabbit, you don\'t merely add rabbit ears to a duck—the entire structural organization of lines reorganizes.',
    mechanism:
      'Because meaning is holistically tied to theoretical networks and exemplars, Newtonian "mass" (conserved, velocity-invariant) is not identical to Einsteinian "rest mass" even when equations converge in the low-velocity limit; furthermore, old explanatory questions (e.g., why Cartesian vortices push planets) may simply vanish as illegitimate ("Kuhn-loss").',
    nuanceAndEdgeCases:
      'In his later work (1970, 1983), Kuhn vigorously rejected the caricature that incommensurability implies *incomparability* or total irrational relativism: scientists can still compare paradigms imperfectly via translation/bilingualism and shared epistemic virtues (accuracy, consistency, scope, simplicity, fruitfulness), though individuals weigh those five virtues differently.',
    argueAndTeachPlaybook:
      'Defuse the relativism caricature by quoting Kuhn\'s 1977 "Objectivity, Value Judgment, and Theory Choice": epistemic values constrain choice rationally without acting as a mechanical decision algorithm.',
    researchFrontierGap:
      '2024–2026 debates compare semantic incommensurability across scientific revolutions with representational alignment and concept-space translation across distinct deep neural network architectures.',
    linkedConceptIds: ['kuhn-paradigms-normal-science', 'feyerabend-epistemological-anarchism', 'laudan-pessimistic-meta-induction'],
    linkedSuiteIds: ['mind-intentionality-representation', 'ai-foundations-semantics'],
    primarySource: 'Thomas S. Kuhn, The Structure of Scientific Revolutions (1962), Ch. 9–10; The Essential Tension (1977)',
    recallAnchor: 'Incommensurable = *no neutral algorithm* (semantic, standard, perceptual shifts), NOT impossible to compare.',
  },
  {
    id: 'lakatos-msrp-hard-core-belt',
    name: 'Lakatos\'s MSRP: Hard Core, Protective Belt & Problemshifts',
    tier: 'Intermediate',
    subfield: 'demarcation-induction',
    plainEnglishIntro:
      'Start Here: Popper said "one failed prediction kills a theory," while Kuhn replied "scientists ignore failures until a crisis." Imre Lakatos brokered a brilliant compromise: evaluate whole *families* of evolving theories over time, dividing them into a protected central creed and an adjustable outer shield.',
    definition:
      'Imre Lakatos\'s (1970) Methodology of Scientific Research Programmes (MSRP), which replaces single-theory evaluation with diachronic appraisal of a series of theories sharing an unfalsifiable *hard core* (shielded by a *negative heuristic*), surrounded by a revisable *protective belt* of auxiliary hypotheses guided by a *positive heuristic*—judging programmes as *progressive* (predicting corroborated novel facts) or *degenerating* (making only ad hoc defensive patches).',
    intuitiveAnalogy:
      'A medieval castle: the king inside the *hard core* never fights on the front lines; outer *protective belt* walls get rebuilt after cannon fire—and the kingdom thrives only if rebuilding expands new territory (novel predictions) rather than endlessly patching holes.',
    mechanism:
      'Under Duhem–Quine holism, anomalies hit the conjunction of hard core plus belt; Lakatos\'s negative heuristic directs modus tollens away from the hard core onto the belt. A programme remains rational to pursue if its belt adjustments generate *excess empirical content* (theoretically progressive) some of which gets confirmed (empirically progressive), whereas purely post-hoc rescues mark a degenerating programme.',
    nuanceAndEdgeCases:
      'Critics (especially Feyerabend and Laudan) point out that Lakatos provides *no strict time limit* telling a scientist when a degenerating programme can no longer stage a comeback—making MSRP great for *retrospective* historical appraisal but toothless as an instant rule banning today\'s unorthodox work.',
    argueAndTeachPlaybook:
      'Use Newton + Neptune (progressive: predicted an unseen planet\'s exact coordinates!) versus Newton + Mercury\'s ad hoc vulcan/dust adjustments (degenerating relative to Einstein\'s 1915 perihelion prediction).',
    researchFrontierGap:
      'Contemporary physics debates apply Lakatosian progressive/degenerating criteria to string theory, modified gravity (MOND) vs. dark matter halos, and scaling-law paradigms in AI.',
    linkedConceptIds: ['popper-falsificationism-vs-laudan', 'duhem-quine-underdetermination', 'kuhn-paradigms-normal-science'],
    linkedSuiteIds: ['science-explanation-causation', 'ai-agency-agi-limits'],
    primarySource: 'Imre Lakatos, "Falsification and the Methodology of Scientific Research Programmes" (1970)',
    recallAnchor: 'Don\'t grade one snapshot theory; grade whether *protective-belt revisions* predict novel corroborated facts.',
  },
  {
    id: 'feyerabend-epistemological-anarchism',
    name: 'Feyerabend\'s Epistemological Anarchism & Counter-Induction',
    tier: 'Advanced',
    subfield: 'demarcation-induction',
    plainEnglishIntro:
      'Start Here: Most philosophers look for the golden rule of scientific method. Paul Feyerabend checked the history of Galileo and Einstein and dropped a bombshell: *every* beloved methodological rule was broken at key moments—so the only universal rule that doesn\'t strangle progress is "anything goes."',
    definition:
      'Paul Feyerabend\'s (1975) thesis in *Against Method* that there is no single, fixed, exceptionless set of methodological rules governing all scientific breakthroughs; rather, scientific progress frequently requires *counter-induction* (introducing hypotheses inconsistent with well-established theories or accepted observational "facts") and methodological pluralism ("anything goes").',
    intuitiveAnalogy:
      'Trying to write one rigid playbook for winning every war, painting every masterpiece, and exploring unknown continents—strictly obeying yesterday\'s rules guarantees missing breakthroughs like Galileo defending Copernicus before telescope optics was understood.',
    mechanism:
      'Because existing observation reports are *theory-laden* by older paradigms (e.g., Aristotelian natural motion claiming dropped stones fall straight down proving Earth is still), testing a revolutionary theory solely against "established facts" stacks the deck; *counter-induction* invents rival theories and alternative interpretations of sensory data (like Galileo\'s relativity of motion) to expose hidden biases in old "facts."',
    nuanceAndEdgeCases:
      '"Anything goes" is *not* Feyerabend\'s personal endorsement of superstition or sloppy work; it is a satirical reductio aimed at rationalists ("If you insist on one universal exceptionless rule across all history, the only one left standing is \'anything goes\'").',
    argueAndTeachPlaybook:
      'Always pair "anything goes" with Feyerabend\'s *principle of proliferation* and *counter-induction* using the Tower Argument (Galileo vs. Aristotelians) so students see it as a rigorous historical argument, not lazy anti-science.',
    researchFrontierGap:
      'Modern metascience invokes Feyerabendian pluralism when debating rigid preregistration/FDA checklists versus exploratory discovery in messy frontier domains like psychedelics, consciousness science, and emergent AI capabilities.',
    linkedConceptIds: ['kuhn-incommensurability-revolutions', 'popper-falsificationism-vs-laudan', 'longino-contextual-empiricism'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'mind-consciousness-qualia-self'],
    primarySource: 'Paul Feyerabend, Against Method (1975)',
    recallAnchor: '"Anything goes" isn\'t anti-science sloppiness—it\'s the ironic punchline showing every universal rule was broken by Galileo.',
  },
  {
    id: 'longino-contextual-empiricism',
    name: 'Longino\'s Critical Contextual Empiricism & Social Objectivity',
    tier: 'Advanced',
    subfield: 'demarcation-induction',
    plainEnglishIntro:
      'Start Here: If data never dictates a theory without background assumptions (Duhem–Quine), and individual scientists always carry subtle cultural or theoretical biases, how can science still be objective? Helen Longino\'s answer: objectivity isn\'t a solitary saintly trait—it\'s built into a diverse community that forces everyone to answer tough public critics.',
    definition:
      'Helen Longino\'s (1990, 2002) social epistemology of science holding that because *evidential relevance* always depends on background assumptions carrying potential contextual values, scientific objectivity requires institutionalizing *transformative criticism* across diverse communities via four norms: recognized venues, uptake of criticism, shared public standards, and tempered equality of intellectual authority.',
    intuitiveAnalogy:
      'A single judge can hold blind spots, but an adversarial courtroom with open records, shared legal rules, equal standing to cross-examine, and mandatory responses to objections achieves collective reliability no lone mind could guarantee.',
    mechanism:
      'Distinguishing *constitutive values* (accuracy, consistency, scope) from *contextual values* (social, political, funding priorities), Longino shows contextual values legitimately enter via background assumptions linking data to hypotheses; therefore, eliminating hidden ideological bias requires bringing *opposing* background assumptions into structured critical friction.',
    nuanceAndEdgeCases:
      'Longino\'s *tempered* equality of intellectual authority does *not* award equal epistemic weight to bad-faith cranks or unsubstantiated denialism; equality is tempered by demonstrated engagement with public empirical standards and responsiveness to criticism (avoiding endless sealioning).',
    argueAndTeachPlaybook:
      'Bridge Longino cleanly to Duhem–Quine: *because* evidence requires background assumptions, social diversity of assumptions isn\'t merely an ethical fairness bonus—it is *epistemically necessary* to expose invisible presuppositions (as in primatology or endocrinology).',
    researchFrontierGap:
      '2024–2026 debates apply Longino\'s four norms to corporate-concentrated AI research (where compute gatekeeping threatens tempered equality and public venues) and "manufactured doubt" in tobacco/climate disinformation.',
    linkedConceptIds: ['duhem-quine-underdetermination', 'feyerabend-epistemological-anarchism', 'contrastive-transient-underdetermination'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'xai-epistemology-philosophy'],
    primarySource: 'Helen E. Longino, Science as Social Knowledge (1990) & The Fate of Knowledge (2002)',
    recallAnchor: 'Values enter via background assumptions—so objectivity lives in *community transformative criticism*, not lone neutrality.',
  },
  {
    id: 'contrastive-transient-underdetermination',
    name: 'Holist vs. Contrastive & Transient vs. Permanent Underdetermination',
    tier: 'Expert',
    subfield: 'demarcation-induction',
    plainEnglishIntro:
      'Start Here: "Underdetermination" is one of philosophy\'s most abused buzzwords. Does it mean *nothing can ever be proven*? Not so fast—philosophers slice it sharply between temporary ties waiting for better telescopes ("transient"), genuine empirical twins ("contrastive"), and Duhem–Quine blame-shifting ("holist").',
    definition:
      'The analytical taxonomy (Laudan 1990; Stanford 2006) separating *holist underdetermination* (Duhem–Quine: an anomaly shows *something* in the web of theory + auxiliaries is wrong without deducing which piece to revise), *transient underdetermination* (currently available data fail to separate rivals, though future evidence could), and *permanent contrastive underdetermination* (no possible observable evidence—even in the ideal limit—can distinguish empirically equivalent rivals like Newtonian space at rest vs. moving at constant velocity).',
    intuitiveAnalogy:
      'Transient: two suspects match today\'s blurry security video, until DNA results arrive Friday. Permanent contrastive: two invisible universes moving together at constant speed look identical to every possible camera forever.',
    mechanism:
      'Laudan (1990) showed that *deductive* underdetermination (any finite evidence admits infinite logically compatible theories) is trivial and does not prove *ampliative* (inductive/Bayesian/explanatory) underdetermination—because rivals may differ dramatically in simplicity, coherence, or prior plausibility, and empirically equivalent theories can split once connected to new auxiliary instruments.',
    nuanceAndEdgeCases:
      'Stanford (2006) argues we don\'t even need permanent algorithmic empirical twins to threaten realism: *recurrent transient underdetermination* by *unconceived alternatives* already blocks trusting current best theories as uniquely true.',
    argueAndTeachPlaybook:
      'Force opponents who yell "Underdetermination!" to specify which type they mean: *deductive*, *holist*, *transient*, or *permanent empirical equivalence*—and apply Laudan\'s warning against jumping from deductive equivalence to equal rational warrant.',
    researchFrontierGap:
      '2024–2026 ML epistemology connects contrastive underdetermination to the *Rashomon effect* (Breiman / Rudin): many distinct neural models achieve identical test loss on the same dataset while encoding wildly different causal mechanisms.',
    linkedConceptIds: ['duhem-quine-underdetermination', 'stanford-unconceived-alternatives', 'constructive-empiricism-van-fraassen'],
    linkedSuiteIds: ['xai-epistemology-philosophy', 'ai-foundation-interpretability'],
    primarySource: 'Larry Laudan, "Demystifying Underdetermination" (1990); P. Kyle Stanford, Exceeding Our Grasp (2006)',
    recallAnchor: 'Separate *holist* blame-shifting from *transient* vs. *permanent* empirical twins—and deductive ties from equal warrant.',
  },
  {
    id: 'demarcation-post-laudan-multicriteria',
    name: 'Post-Laudan Multi-Criteria Demarcation & Science vs. Pseudoscience',
    tier: 'Expert',
    subfield: 'demarcation-induction',
    plainEnglishIntro:
      'Start Here: In 1983, Larry Laudan declared the search for a single magic formula separating science from pseudoscience "dead." Yet courts, doctors, and educators still need to tell climate science apart from astrology! Modern philosophers revived demarcation using *weighted clusters of symptoms* instead of one silver bullet.',
    definition:
      'Contemporary demarcation frameworks (Pigliucci & Boudry 2013; Mahner; Hoyningen-Huene\'s *systematicity*) responding to Laudan\'s (1983) "Demise of the Demarcation Problem" by abandoning sharp *necessary-and-sufficient* essences in favor of multidimensional family-resemblance profiles (theoretical coherence, empirical testability, institutional self-correction, progressive problemshifts, non-evasiveness toward anomalies).',
    intuitiveAnalogy:
      'Diagnosing "flu" or identifying a "game": there is no single atomic condition shared by every game and no non-game, yet cluster diagnostics still reliably separate basketball from tax law—and homeopathy from pharmacology.',
    mechanism:
      'Laudan rightly proved single-criterion tests fail: Popper\'s falsifiability excludes historical sciences or admits astrology (which *does* make falsifiable and falsified claims!), while verificationism fails universal laws. Multi-criteria accounts evaluate *epistemic behavior over time*: does a community revise core beliefs under stubborn negative evidence (progressive) or endlessly deploy immunization tactics and cherry-picking (pseudoscientific)?',
    nuanceAndEdgeCases:
      'Crucially distinguish *non-science* (pure math, ethics, literary criticism—legitimate knowledge domains outside empirical science) from *pseudoscience* (disciplines that *masquerade* as empirical science while systematically violating its evidential and self-correcting norms).',
    argueAndTeachPlaybook:
      'Show why astrology is *falsifiable* (Shawn Carlson\'s 1985 *Nature* double-blind test falsified natal-chart matching!)—making Popper\'s criterion classify astrology as *refuted science* unless paired with *practitioner immunity to refutation*.',
    researchFrontierGap:
      '2024–2026 demarcation work targets predatory "paper-mill" science and AI-synthesized fraudulent empirical papers that superficially mimic systematicity and statistical p-values while lacking genuine causal provenance.',
    linkedConceptIds: ['popper-falsificationism-vs-laudan', 'lakatos-msrp-hard-core-belt', 'longino-contextual-empiricism'],
    linkedSuiteIds: ['ai-ethics-fairness-opacity', 'xai-epistemology-philosophy'],
    primarySource: 'Larry Laudan, "The Demise of the Demarcation Problem" (1983); Massimo Pigliucci & Maarten Boudry (eds.), Philosophy of Pseudoscience (2013)',
    recallAnchor: 'Laudan killed *single-bullet* demarcation; Pigliucci–Boudry revived *cluster/immunization* demarcation.',
  },

  // ======================== SUBFIELD 2: CONFIRMATION, BAYESIANISM & MODELS ========================
  {
    id: 'subjective-vs-objective-bayesianism',
    name: 'Subjective vs. Objective Bayesianism & Convergence Theorems',
    tier: 'Advanced',
    subfield: 'confirmation-models',
    plainEnglishIntro:
      'Start Here: Bayes\' rule tells you how to update your confidence when new clues arrive—but where do your *starting* odds (priors) come from? Subjective Bayesians say "any coherent guess you like, as long as evidence washes bias out over time"; Objective Bayesians insist logic and symmetry restrict your starting priors too.',
    definition:
      'The internal divide within Bayesian confirmation theory between *Subjective Bayesianism* (Ramsey, de Finetti, Savage: rationality demands only synchronic coherence and conditionalization, letting agents choose arbitrary priors and trusting Savage/Blackwell–Dubins convergence theorems to merge opinions) and *Objective Bayesianism* (Jaynes, Williamson: priors are further constrained by Principles of Indifference, Maximum Entropy, and empirical calibration).',
    intuitiveAnalogy:
      'Two hikers start at wildly different elevations on a fog-covered mountain (different priors), yet both follow the same compass slope rule (Bayes\' rule) until they meet at the true summit—unless the mountain is infinitely wide or hikers have zero weight on the summit.',
    mechanism:
      'Under subjective Bayesianism, if Agent A starts with prior P(H) = 0.01 and Agent B starts with P(H) = 0.80, repeated shared likelihoods P(E | H) drive both toward agreement (Wash-out / Merger of Opinions), *provided* neither assigned zero prior (Cromwell\'s Rule) and the evidence discriminates hypotheses. Objective Bayesians argue finite samples leave priors decisive, necessitating Maximum Entropy priors—though Bertrand-style partition paradoxes threaten naive Principles of Indifference.',
    nuanceAndEdgeCases:
      'Convergence theorems prove asymptotic agreement *almost surely*—but in real science with small finite samples (clinical trials, cosmology, rare anomalies), two coherent subjective Bayesians can rationally disagree sharply on the exact same dataset.',
    argueAndTeachPlaybook:
      'Demonstrate Bertrand\'s Chord Paradox in 30 seconds: "random chord longer than triangle side" gives 1/2, 1/3, or 1/4 depending on how you parameterize "equally likely"—exposing why Objective Bayesianism\'s Principle of Indifference needs careful invariance constraints.',
    researchFrontierGap:
      '2024–2026 Bayesian epistemology examines priors in deep neural networks (PAC-Bayes bounds, implicit optimization priors) and whether algorithmic fairness requires constraining subjective institutional priors.',
    linkedConceptIds: ['bayesian-confirmation-updating', 'problem-of-old-evidence', 'bad-lot-and-ibe-bayesian-tension'],
    linkedSuiteIds: ['ai-agency-agi-limits', 'xai-epistemology-philosophy'],
    primarySource: 'Jon Williamson, In Defence of Objective Bayesianism (2010); Colin Howson & Peter Urbach, Scientific Reasoning (2006)',
    recallAnchor: 'Subjective = coherence + wash-out over time; Objective = constrained priors via MaxEnt/symmetry (watch out for Bertrand paradoxes).',
  },
  {
    id: 'problem-of-old-evidence',
    name: 'Glymour\'s Problem of Old Evidence & Bayesian Fixes',
    tier: 'Expert',
    subfield: 'confirmation-models',
    plainEnglishIntro:
      'Start Here: In 1915, Einstein showed General Relativity perfectly explained an odd wobble in Mercury\'s orbit that astronomers had already known for *fifty years*. Everyone hailed it as massive confirmation—yet standard Bayes\' rule breaks down! Because the wobble was already old news with probability 100%, Bayes\' formula says dividing by 100% changes your belief by *zero*.',
    definition:
      'Clark Glymour\'s (1980) formal objection to Bayesian confirmation theory: if evidence E is already known with certainty before theory T is formulated, then P(E) = 1 (hence P(E | T) = 1), making posterior P(T | E) = P(T) × 1 / 1 = P(T)—falsely implying already-known evidence can never confirm a new theory.',
    intuitiveAnalogy:
      'If your detective software locks every clue already in the filing cabinet at 100% certainty, discovering tonight that Suspect X\'s theory predicts all those locked clues gives zero numerical boost unless you track the *new logical discovery* that X entails them.',
    mechanism:
      'Three major Bayesian repairs exist: (1) *Counterfactual/Historical P\'* (Howson): replace current P(E) = 1 with what probability E *would* have had minus knowledge of E; (2) *Logical Omniscience Relaxation* (Garber 1983, Jeffrey): what gets updated is *not* E itself, but the *newly learned logical fact* that theory T entails E (P(T ⊢ E) rises to 1); (3) *Glymour\'s Bootstrap Confirmation*: abandon pure Bayesianism for structural model-parameter computation.',
    nuanceAndEdgeCases:
      'Garber\'s solution highlights a deep realism issue for ideal Bayesianism: standard probability theory assumes agents are *logically omniscient* (already knowing all deductive consequences of every theory at P = 1), which makes learning that Einstein\'s equations entail Mercury\'s perihelion shift impossible to model without modifying standard axioms.',
    argueAndTeachPlaybook:
      'Always anchor this with **Mercury\'s 1859 perihelion anomaly + 1915 General Relativity**—the canonical historical counterexample that forced Bayesians to confront logical omniscience.',
    researchFrontierGap:
      '2024–2026 formal epistemology models bounded-rationality Bayesianism (learning mathematical implications over computational steps) to capture both old-evidence confirmation and automated theorem-proving heuristics.',
    linkedConceptIds: ['bayesian-confirmation-updating', 'subjective-vs-objective-bayesianism', 'hypothetico-deductivism-tacking'],
    linkedSuiteIds: ['ai-agency-agi-limits', 'cogsci-computation-dynamics'],
    primarySource: 'Clark Glymour, Theory and Evidence (1980), Ch. 3; Daniel Garber (1983)',
    recallAnchor: 'If P(E) = 1 already, Bayes yields zero boost—unless updating tracks learning the *entailment* T ⊢ E or counterfactual P\'.',
  },
  {
    id: 'inference-to-best-explanation-lipton',
    name: 'Lipton\'s Inference to the Best Explanation (Loveliness vs. Likeliness)',
    tier: 'Intermediate',
    subfield: 'confirmation-models',
    plainEnglishIntro:
      'Start Here: You wake up to wet grass and muddy paw prints across the kitchen floor, and infer "the dog ran in from the rain"—not because you checked every bizarre alternative, but because it *best explains* all the clues. Peter Lipton turned this everyday detective move into a careful philosophy of science.',
    definition:
      'Peter Lipton\'s (1991/2004) account of Inference to the Best Explanation (IBE)—derived from Peirce\'s abduction and Harman (1965)—holding that among competing available hypotheses, scientists infer the truth of the hypothesis that would provide the *loveliest* explanation (deepest causal mechanism, unification, precision) if true, treating explanatory *loveliness* as a fallible symptom of truth-*likeliness*.',
    intuitiveAnalogy:
      'At a crime scene, "a burglar broke the window" (low explanatory unification) loses to "an inside accomplice unlocked the back door to frame a burglary" if the accomplice story unifies the missing key, silence of the watchdog, and glass landing *outside*—its causal loveliness guides us to what is likely true.',
    mechanism:
      'Lipton avoids trivial circularity by insisting "best" does *not* simply mean "most probable" (likeliest); rather, explanatory virtues—unifying disparate phenomena, specifying causal mechanisms, surviving contrastive why-questions ("why P rather than Q?")—help researchers generate candidate hypotheses and assign inductive plausibility.',
    nuanceAndEdgeCases:
      'IBE is strictly *ampliative* (non-deductive) and *contrastive*: often what counts as the best explanation depends on the contrast foil ("Why did Jones get paresis rather than Smith?" vs. "Why did Jones get paresis rather than stay healthy?").',
    argueAndTeachPlaybook:
      'Keep Lipton\'s two L-words crystal clear: *Likeliness* = how probable the hypothesis is given evidence; *Loveliness* = how much understanding/unification it delivers if true. IBE uses Loveliness as a *guide* to Likeliness.',
    researchFrontierGap:
      'Contemporary debates ask whether LLMs and XAI explanation generators optimize persuasive *loveliness* (narrative coherence) detached from calibrated empirical *likeliness*—mirroring human cognitive biases.',
    linkedConceptIds: ['bad-lot-and-ibe-bayesian-tension', 'no-miracles-argument-putnam-boyd', 'bayesian-confirmation-updating'],
    linkedSuiteIds: ['science-explanation-causation', 'xai-epistemology-philosophy'],
    primarySource: 'Peter Lipton, Inference to the Best Explanation (2nd ed., 2004)',
    recallAnchor: 'Loveliness (explanatory depth/unification) serves as science\'s fallible compass toward Likeliness (truth probability).',
  },
  {
    id: 'bad-lot-and-ibe-bayesian-tension',
    name: 'Van Fraassen\'s Bad Lot Objection & IBE–Bayesian Compatibility',
    tier: 'Advanced',
    subfield: 'confirmation-models',
    plainEnglishIntro:
      'Start Here: Suppose IBE picks the best explanation from the three ideas scientists happened to brainstorm this decade. Bas van Fraassen dropped a devastating question: what if the *true* explanation isn\'t on the list yet—making you pick only the "best of a bad lot"? And can IBE even live peacefully inside Bayes\' math?',
    definition:
      'Bas van Fraassen\'s (1989) two-pronged critique of Inference to the Best Explanation: (1) the *Argument from the Bad Lot* (being the best among *currently conceived* hypotheses gives no warrant for truth unless we already have prior reason to think the truth lies in our candidate set), and (2) the *Dutch Book / Probabilistic Tension* (if IBE adds extra explanatory bonus points on top of strict Bayesian conditionalization, it renders an agent diachronically incoherent).',
    intuitiveAnalogy:
      'Choosing the tallest contestant in a local middle-school gym tells you who is tallest *in that room*, not who is the tallest person on Earth—unless you first know the Earth\'s tallest person actually walked into that gym.',
    mechanism:
      'Lipton and Okasha (2000) respond to the Dutch Book worry by proposing *Bayesian–IBE compatibility*: explanatory loveliness does not compete with Bayes\' rule as an illegal extra multiplier after updating; instead, explanatory virtues help scientists *set constrained priors P(H)* and *evaluate likelihoods P(E | H)* in practice. Against the Bad Lot, realists (Psillos 1999) appeal to *background-knowledge privilege*—new theories build on well-tested prior constraints rather than random guesses.',
    nuanceAndEdgeCases:
      'Notice how van Fraassen\'s *Bad Lot* directly anticipates Kyle Stanford\'s *Unconceived Alternatives*: even if background knowledge narrows the search space, history repeatedly shows genuine rivals stayed outside scientists\' imaginative horizon.',
    argueAndTeachPlaybook:
      'Present the peaceful truce clearly: *Anti-Bayesian IBE* (double-counting explanatory beauty after conditionalizing) gets Dutch-Booked; *Heuristic Bayesian IBE* (using explanatory loveliness to structure priors and likelihood assessments) survives coherence.',
    researchFrontierGap:
      '2024–2026 debates test whether automated scientific hypothesis generators (AI scientists) mitigate the Bad Lot by searching broader theory spaces—or merely search within training-corpus bias.',
    linkedConceptIds: ['inference-to-best-explanation-lipton', 'stanford-unconceived-alternatives', 'bayesian-confirmation-updating'],
    linkedSuiteIds: ['science-explanation-causation', 'ai-agency-agi-limits'],
    primarySource: 'Bas C. van Fraassen, Laws and Symmetry (1989), Ch. 6; Samir Okasha (2000)',
    recallAnchor: 'Best of conceived hypotheses ≠ true (Bad Lot); IBE escapes Dutch Books by shaping *priors/likelihoods*, not overriding Bayes.',
  },
  {
    id: 'models-as-mediators-morgan-morrison',
    name: 'Morgan & Morrison\'s Models as Autonomous Mediators',
    tier: 'Intermediate',
    subfield: 'confirmation-models',
    plainEnglishIntro:
      'Start Here: Old textbooks treated scientific models like little mini-copies stamped straight out of Newton\'s or Maxwell\'s big equations. Mary Morgan and Margaret Morrison flipped that upside down: real models—like wind-tunnel wings or Phillips\' hydraulic economy machine—have a life of their own, stitched together from theory, data, and clever hacks.',
    definition:
      'Mary S. Morgan and Margaret Morrison\'s (1999) account of scientific models as *autonomous epistemic agents* that mediate between high-level abstract theory and messy empirical phenomena, constructed partially independently of both theory and data and functioning as investigative instruments rather than passive deductive theorems.',
    intuitiveAnalogy:
      'A mapmaker\'s topological subway map isn\'t deduced straight from geology textbooks nor copied blindly from satellite photos—it blends physics, passenger data, and graphic design into an independent tool you manipulate to plan trips.',
    mechanism:
      'High-level theory (e.g., Navier–Stokes equations or macroeconomic axioms) is typically too general or intractable to apply directly to real turbines or economies; therefore, modelers import empirical approximations, boundary heuristics, and metaphors to build a *mediating model* on which scientists perform virtual experiments that teach back *both* toward data and upward toward theory.',
    nuanceAndEdgeCases:
      'Morgan & Morrison reject both the *syntactic view* (theories as axiom sets) and the strict *semantic view* (Suppes/van Fraassen treating models purely as formal set-theoretic structures satisfying theory axioms)—because real working models frequently *violate* fundamental theory axioms deliberately.',
    argueAndTeachPlaybook:
      'Cite Margaret Morrison\'s Prandtl boundary-layer fluid model or Mary Morgan\'s Phillips hydraulic machine (water pipes modeling Keynesian cash flows) to make "mediating autonomy" concrete and unforgettable.',
    researchFrontierGap:
      '2024–2026 philosophy of computational science applies "models as mediators" to foundation-model surrogate simulators in weather forecasting (GraphCast/GenCast) and protein folding (AlphaFold), which bypass PDE derivation entirely.',
    linkedConceptIds: ['galilean-vs-minimalist-idealization', 'target-model-fidelity-similarity', 'cartwright-nomological-machines'],
    linkedSuiteIds: ['xai-epistemology-philosophy', 'cogsci-computation-dynamics'],
    primarySource: 'Mary S. Morgan & Margaret Morrison (eds.), Models as Mediators (1999)',
    recallAnchor: 'Models aren\'t mere deductions from theory—they are *semi-autonomous tools* mediating between theory and world.',
  },
  {
    id: 'target-model-fidelity-similarity',
    name: 'Giere\'s Similarity, Weisberg\'s Weighted Fidelity & Model Fictionalism',
    tier: 'Advanced',
    subfield: 'confirmation-models',
    plainEnglishIntro:
      'Start Here: Every model lies about something—ideal gases have zero-volume balls, economic agents know infinite math. So what makes a model *accurate* for its target? Ronald Giere and Michael Weisberg showed that fidelity isn\'t one absolute score: a model matches a target *in specific respects and degrees* chosen by the scientist\'s purpose.',
    definition:
      'Accounts of scientific representation grounding model-to-target fidelity in pragmatic similarity rather than strict isomorphism: Ronald Giere\'s (1988, 2004) agent-based formula ("Scientists use model M to represent target T for purpose P in respects R and degrees D"), Michael Weisberg\'s (2013) *weighted feature-matching* metric (*S(M, T)* weighting relevant attributes and mechanisms), contrasted with *fictionalist* views (Frigg, Toon) treating models as props in games of make-believe.',
    intuitiveAnalogy:
      'A plastic heart diagram in a biology classroom fails miserably on weight, wetness, and electrical voltage—yet scores high fidelity on *chamber topology* because the teacher\'s purpose weights connectivity above material texture.',
    mechanism:
      'Giere replaces rigid two-place mathematical isomorphism ("Model M mirrors World W") with a four-place intentional relation involving *Scientists*, *Models*, *Targets*, and *Purposes*; Weisberg formalizes this via Tversky-inspired *weighted feature similarity*, separating *representational ideals* (completeness, simplicity, causal precision) that govern how heavily missing or distorted properties penalize fidelity.',
    nuanceAndEdgeCases:
      'Pure mathematical *isomorphism* fails as an account of representation because isomorphism is symmetric and non-directed (the target would equally represent the model!) and cannot handle deliberate *distortions* or *targetless models* (like three-sex biology models).',
    argueAndTeachPlaybook:
      'Use Goodman\'s symmetry trap against isomorphism: if A is isomorphic to B, B is isomorphic to A—yet a subway map represents London, London does *not* represent the subway map! Purposeful similarity breaks symmetry.',
    researchFrontierGap:
      '2024–2026 interpretability philosophers ask whether *mechanistic interpretability models* (like SAE feature circuits) represent AI targets via Gierean purposeful similarity rather than literal isomorphism.',
    linkedConceptIds: ['galilean-vs-minimalist-idealization', 'models-as-mediators-morgan-morrison', 'levins-weisberg-robustness-analysis'],
    linkedSuiteIds: ['xai-epistemology-philosophy', 'mind-intentionality-representation'],
    primarySource: 'Ronald N. Giere, Explaining Science (1988) & Scientific Perspectivism (2006); Michael Weisberg, Simulation and Similarity (2013)',
    recallAnchor: 'Isomorphism fails on distortions and directionality; fidelity is *purpose-weighted similarity* in specific respects and degrees.',
  },
  {
    id: 'levins-weisberg-robustness-analysis',
    name: 'Levins & Weisberg\'s Robustness Analysis Across Independent Idealizations',
    tier: 'Expert',
    subfield: 'confirmation-models',
    plainEnglishIntro:
      'Start Here: Suppose your ecology model relies on three wildly fake assumptions just to make the math work—how do you know your biological conclusion isn\'t just a glitch of those fake tricks? Richard Levins\'s clever answer: build *several* competing models using *different* lies; whatever theorem survives all of them is probably real.',
    definition:
      'A non-empirical and semi-empirical confirmation strategy articulated by Richard Levins (1966) and formalized by Michael Weisberg (2006, 2013) wherein scientists examine a family of distinct models employing different idealizing assumptions to verify whether a shared *robust theorem* persists across variations, diagnosing that the theorem stems from a common *core causal structure* rather than any particular idealization artifact.',
    intuitiveAnalogy:
      'Weighing a truck with five crooked scales built by five rival manufacturers: if each scale has different calibration quirks yet all point around 4.2 tons, the 4.2-ton pattern comes from the truck, not one scale\'s quirk.',
    mechanism:
      'Weisberg identifies four steps: (1) inspect a group of models M_1...M_n for a shared invariant property (*robust theorem*); (2) isolate the common core causal mechanism C present across M_1...M_n; (3) formulate the conditional theorem ("Ceteris paribus, if C obtains, then robust property R follows"); (4) run *stability analyses* varying background assumptions to verify R\'s boundaries.',
    nuanceAndEdgeCases:
      'Critics (Orzack & Sober 1993) object sharply that robustness analysis is *not* empirical confirmation ("pure model comparisons cannot confirm nature without real-world observation"); Weisberg concedes robustness alone does not confirm *that C exists in nature*—only that *if* the shared core holds, the theorem is not an idealization artifact, while independent derivation still lowers shared-bias risk.',
    argueAndTeachPlaybook:
      'Quote Orzack & Sober\'s sharp challenge ("How can comparing five false models give empirical truth without checking nature?") and show Weisberg\'s precise defense (separating *structural robustness* from *empirical confirmation of the core*).',
    researchFrontierGap:
      '2024–2026 climate philosophy (Wendy Parker, Winsberg) warns that multi-model climate ensembles (CMIP6) frequently share hidden legacy code and parameterizations—violating Levins\'s "independent lies" requirement.',
    linkedConceptIds: ['galilean-vs-minimalist-idealization', 'target-model-fidelity-similarity', 'climate-and-ml-model-epistemology'],
    linkedSuiteIds: ['science-explanation-causation', 'xai-epistemology-philosophy'],
    primarySource: 'Richard Levins, "The Strategy of Model Building in Population Biology" (1966); Michael Weisberg (2006, 2013)',
    recallAnchor: 'Robustness proves a result survives *changing idealizations*, not that the shared core actually exists in nature without data.',
  },
  {
    id: 'climate-and-ml-model-epistemology',
    name: 'Climate Simulations, Multi-Model Ensembles & ML Surrogate Epistemology',
    tier: 'Expert',
    subfield: 'confirmation-models',
    plainEnglishIntro:
      'Start Here: You can\'t build a second spare Earth to run controlled climate experiments—and modern weather and protein AIs don\'t even solve physics equations step by step! Philosophers study how coupled mega-simulations and neural surrogates earn scientific trust despite deep entanglement and opacity.',
    definition:
      'Contemporary epistemology of complex computer simulations and ML scientific models (Winsberg 2010, 2018; Parker 2011; Sullivan 2022) analyzing *generative entrenchment* in legacy simulation code, *fuzzy modularity* (sub-grid parameterizations tuned jointly rather than independently), *inductive risk* in threshold choices, and epistemic limits when ML surrogates trade physical interpretability for speed.',
    intuitiveAnalogy:
      'A century-old house renovated ten times where kitchen wiring runs behind bathroom tiles: you cannot verify one room in isolation because tuning the shower affects the toaster—that\'s *fuzzy modularity* in global climate code.',
    mechanism:
      'Unlike classic analytical models where idealizations can be cleanly stripped away ("de-idealized"), coupled climate models contain *kludges* and empirical parameterizations (clouds, aerosols) calibrated together; multi-model ensembles therefore struggle to act as clean random samples of independent truth, while neural climate emulators add Humphreysian essential opacity unless anchored by physical conservation constraints and out-of-distribution tests.',
    nuanceAndEdgeCases:
      'Wendy Parker stresses *adequacy-for-purpose* over generic truth: an ensemble unfit to predict neighborhood rainfall may still be robustly adequate for estimating global mean warming sensitivity.',
    argueAndTeachPlaybook:
      'Connect Winsberg\'s *fuzzy modularity* in climate models directly to *Sullivan\'s link uncertainty* and *Humphreysian opacity* in Suite 11/18.',
    researchFrontierGap:
      '2025–2026 frontier questions probe whether AI foundation models trained on reanalysis weather data (e.g., neural weather/climate twins) extrapolate reliably under unprecedented 21st-century warming regimes unseen in historical training sets.',
    linkedConceptIds: ['levins-weisberg-robustness-analysis', 'models-as-mediators-morgan-morrison', 'target-model-fidelity-similarity'],
    linkedSuiteIds: ['ai-foundation-interpretability', 'xai-epistemology-philosophy'],
    primarySource: 'Eric Winsberg, Philosophy and Climate Science (2018); Wendy S. Parker (2011, 2020)',
    recallAnchor: 'Complex simulations exhibit *fuzzy modularity* and *adequacy-for-purpose* rather than cleanly separable Galilean layers.',
  },

  // ======================== SUBFIELD 3: SCIENTIFIC REALISM, STRUCTURALISM & LAWS ========================
  {
    id: 'entity-realism-hacking-cartwright',
    name: 'Hacking & Cartwright\'s Entity Realism ("If You Can Spray Them...")',
    tier: 'Intermediate',
    subfield: 'realism-laws',
    plainEnglishIntro:
      'Start Here: Theories about quarks or electrons change every few decades—so maybe we shouldn\'t bet our house that current *theories* are literally true. Yet Ian Hacking watched lab physicists calmly shoot electrons at tiny niobium balls to flip their electric charge. His motto: "If you can spray them, then they are real!"',
    definition:
      'Ian Hacking\'s (1983) and Nancy Cartwright\'s (1983) selective scientific realism—*entity realism*—holding that while abstract high-level *theories* may be false, approximate, or merely useful instruments, we gain compelling warrant for the *existence of unobservable entities* (electrons, positrons, DNA strands) once we routinely manipulate them as causal tools to intervene in unrelated phenomena.',
    intuitiveAnalogy:
      'You might not fully understand the automotive manual (the theory), yet once you reliably use a screwdriver (causal manipulation) to pry open paint cans and tighten hinges, doubting the screwdriver\'s existence is silly.',
    mechanism:
      'Hacking argues that *experimental manipulation*—exploiting low-level causal properties of an entity (such as polarized electron scattering) as a stable *instrument* to investigate something else (like parity violation or superconduction)—gives far stronger realist traction than purely passive observational inference or Putnam\'s theory-level No-Miracles Argument.',
    nuanceAndEdgeCases:
      'Critics (Psillos, Chakravartty, Musgrave) object sharply that you *cannot separate entities cleanly from theory*: how do you know you are spraying *electrons* rather than some unknown fluid without relying on theoretical descriptions of electron charge, mass, and spin?',
    argueAndTeachPlaybook:
      'Always pair Hacking\'s famous PEGGY II electron-gun niobium-ball quote with Psillos\'s *theory-dependence objection*: "Entity realism without minimal theoretical belief leaves you knowing *something* was sprayed, not *electrons*."',
    researchFrontierGap:
      '2024–2026 debates extend entity realism to dark matter searches (where manipulation fails) and synthetic biology/CRISPR engineering (where causal intervention creates new semi-artificial biological kinds).',
    linkedConceptIds: ['laudan-pessimistic-meta-induction', 'epistemic-vs-ontic-structural-realism', 'chakravartty-semirealism-detection'],
    linkedSuiteIds: ['science-explanation-causation', 'neuro-reduction-mechanisms'],
    primarySource: 'Ian Hacking, Representing and Intervening (1983); Nancy Cartwright, How the Laws of Physics Lie (1983)',
    recallAnchor: 'Be skeptical of grand *theories*, realist about manipulable *entities*—"if you can spray them, they are real."',
  },
  {
    id: 'epistemic-vs-ontic-structural-realism',
    name: 'Epistemic vs. Ontic Structural Realism (Worrall, Ladyman & French)',
    tier: 'Advanced',
    subfield: 'realism-laws',
    plainEnglishIntro:
      'Start Here: Fresnel thought light rippled through a solid "ether," Maxwell replaced ether with electromagnetic fields—yet *Fresnel\'s exact equations* survived intact inside Maxwell\'s theory! Structural realists say: "Don\'t trust the story about hidden stuff; trust the mathematical web of relations that carries over across revolutions."',
    definition:
      'The selective realist family founded by John Worrall (1989) split into two distinct positions: *Epistemic Structural Realism (ESR)*—we can know only the mathematical/relational structure of the unobservable world while remaining ignorant of underlying intrinsic natures/objects—and *Ontic Structural Realism (OSR)* (Ladyman & French 2007)—a radical metaphysics asserting that modal relational structure is ontologically fundamental, with individual "objects" either eliminated or reconceived as nodes in structure.',
    intuitiveAnalogy:
      'ESR: You only ever read the railway timetable and connections between stations, never seeing what the trains look like inside. OSR: There are no little solid train cars underneath at all—only the interlocking relational tracks themselves.',
    mechanism:
      'ESR tries to rescue *both* Putnam\'s No-Miracles Argument (Fresnel\'s equations succeeded because they captured real optical structure) and Laudan\'s Pessimistic Meta-Induction (Fresnel\'s ontological picture of an elastic solid ether failed, yet structural continuity survived). OSR goes further by citing quantum mechanics (boson/fermion permutation invariance and quantum entanglement) where particles seemingly lack classical haecceitistic individuality.',
    nuanceAndEdgeCases:
      'ESR faces the lethal *Newman Problem* (Max Newman 1928 against Russell): purely abstract mathematical structure ("there exists some relation R isomorphic to theory T") is trivially satisfied by *any* set of the right cardinality—forcing ESR to add causal/modal/natural-kind constraints.',
    argueAndTeachPlaybook:
      'Keep ESR ("epistemic humility: objects exist, we just only know structure") razor-sharp against OSR ("metaphysical revision: objects dissolve into structure") and mention the *Newman Objection* as ESR\'s classic Achilles\' heel.',
    researchFrontierGap:
      '2024–2026 quantum-gravity philosophy debates whether background-independent spacetime emergence in Loop Quantum Gravity or AdS/CFT favors OSR over traditional substance ontologies.',
    linkedConceptIds: ['no-miracles-argument-putnam-boyd', 'laudan-pessimistic-meta-induction', 'chakravartty-semirealism-detection'],
    linkedSuiteIds: ['mind-metaphysics-dualism', 'science-explanation-causation'],
    primarySource: 'John Worrall, "Structural Realism: The Best of Both Worlds?" (Dialectica 1989); James Ladyman & Don Ross, Every Thing Must Go (2007)',
    recallAnchor: 'Fresnel\'s equations survived even as ether died: ESR = *know only structure*; OSR = *only structure exists*.',
  },
  {
    id: 'stanford-unconceived-alternatives',
    name: 'Kyle Stanford\'s Problem of Unconceived Alternatives',
    tier: 'Advanced',
    subfield: 'realism-laws',
    plainEnglishIntro:
      'Start Here: Realists try to escape Laudan\'s graveyard of false past theories by arguing "our modern theories are way more mature and accurate!" Kyle Stanford counters with a sharper historical pattern: great past scientists weren\'t fools—yet time after time, the real truth was an *unimagined alternative* they hadn\'t even thought to put on their shortlist.',
    definition:
      'P. Kyle Stanford\'s (2006) "New Induction" over the history of science arguing that past scientific communities (Aristotle, Newton, Darwin, 19th-century developmental biologists) repeatedly failed to conceive of fundamentally distinct theoretical alternatives that were equally well supported by the evidence available at the time and later accepted—giving us strong inductive grounds to believe our best current theories likewise face unconceived rivals.',
    intuitiveAnalogy:
      'If every previous detective generation solved mysteries cleanly using the three suspects they imagined—only for later forensics to reveal a fourth suspect nobody at the time even knew existed—you shouldn\'t bet your life that today\'s "best suspect on our board" is the real culprit.',
    mechanism:
      'Unlike Laudan\'s PMI (which realists resist by demanding "mature, non-ad-hoc" success or pointing to structural continuity), Stanford focuses on *human cognitive boundedness*: even brilliant, empirically disciplined scientists fail to exhaust the space of possible theoretical mechanisms compatible with existing evidence, turning van Fraassen\'s abstract "Bad Lot" worry into a concrete empirical induction over history.',
    nuanceAndEdgeCases:
      'Realists respond (Psillos, Godfrey-Smith, Chakravartty) by questioning whether *modern* instrumented, collaborative big science with vast cross-domain constraints remains similarly blind—or whether newly conceived successors *preserve* core partial truths (structural/detection continuity) of the predecessor.',
    argueAndTeachPlaybook:
      'Distinguish **Laudan\'s PMI** ("Past successful theories turned out false, so ours probably are too") from **Stanford\'s New Induction** ("Past scientists consistently failed to conceive viable rivals to their own well-confirmed theories, so we probably miss rivals too").',
    researchFrontierGap:
      '2024–2026 discussions ask whether superhuman AI hypothesis search spaces can systematically reduce unconceived alternatives—or whether LLM priors reproduce human conceptual blind spots.',
    linkedConceptIds: ['laudan-pessimistic-meta-induction', 'bad-lot-and-ibe-bayesian-tension', 'constructive-empiricism-van-fraassen'],
    linkedSuiteIds: ['cogsci-architecture-concepts', 'ai-agency-agi-limits'],
    primarySource: 'P. Kyle Stanford, Exceeding Our Grasp: Science, History, and the Problem of Unconceived Alternatives (2006)',
    recallAnchor: 'Not just "past theories failed" (Laudan), but "past minds repeatedly *missed viable unconceived rivals*" (Stanford).',
  },
  {
    id: 'chakravartty-semirealism-detection',
    name: 'Chakravartty\'s Semirealism: Detection vs. Auxiliary Properties',
    tier: 'Expert',
    subfield: 'realism-laws',
    plainEnglishIntro:
      'Start Here: Entity realism splits entities from theories, while structural realism splits equations from objects—and both struggle with the seams. Anjan Chakravartty fused the best parts of both into *Semirealism*: commit only to the concrete causal properties our detectors directly hook onto, not the speculative background scaffolding.',
    definition:
      'Anjan Chakravartty\'s (2007) selective realist synthesis uniting entity realism and structural realism around *causal-property realism*, distinguishing *detection properties* (causal properties with which we establish direct minimal causal contact via instruments and mathematical equations) from *auxiliary properties* (speculative, unverified theoretical elaborations awaiting further empirical testing or discard).',
    intuitiveAnalogy:
      'When Fresnel\'s equations accurately track light polarization and diffraction intensities, those measured wave-interaction behaviors are *detection properties* carried forward into Maxwell; the jelly-like mechanical medium ("luminiferous ether") carrying them was a disposable *auxiliary property*.',
    mechanism:
      'Chakravartty argues that causal interaction with unobservables (Hacking) *automatically* delivers minimal structural knowledge of their causal dispositions (Worrall) because knowing *what an entity can do* just is knowing the relational structure of its causal properties—eliminating ESR\'s mysterious unknowable "intrinsic natures" and entity realism\'s artificial separation of entities from theoretical descriptions.',
    nuanceAndEdgeCases:
      'Critics press whether the boundary between "detection" and "auxiliary" properties can always be drawn cleanly *prospectively* (in live 2026 physics) rather than only *retrospectively* after a revolution has already discarded the wrong pieces.',
    argueAndTeachPlaybook:
      'Teach Semirealism as the clean 3-way synthesis: **Entity Realism** (causal contact) + **Structural Realism** (mathematical relations preserved) = **Causal Detection Properties** (leaving speculative *auxiliary* scaffolding aside).',
    researchFrontierGap:
      '2024–2026 philosophy of physics tests whether Chakravartty\'s detection/auxiliary cut handles dark energy, virtual particles in QFT, and inferred latent embeddings in scientific ML.',
    linkedConceptIds: ['entity-realism-hacking-cartwright', 'epistemic-vs-ontic-structural-realism', 'laudan-pessimistic-meta-induction'],
    linkedSuiteIds: ['science-explanation-causation', 'xai-epistemology-philosophy'],
    primarySource: 'Anjan Chakravartty, A Metaphysics for Scientific Realism (2007)',
    recallAnchor: 'Semirealism fuses entity + structural realism: believe in *causal detection properties*, suspend judgment on *auxiliary scaffolding*.',
  },
  {
    id: 'humean-best-system-laws-mrl',
    name: 'Humean Best-System Account of Laws (Mill–Ramsey–Lewis)',
    tier: 'Intermediate',
    subfield: 'realism-laws',
    plainEnglishIntro:
      'Start Here: Do laws of nature exist like invisible cosmic police officers *forcing* apples to drop—or are they just the shortest, punchiest summary of everything that actually happens across cosmic history? Humeans say: nature is just one huge mosaic of events, and "laws" are simply the best textbook cheat-sheet.',
    definition:
      'The Humean non-governing account of laws of nature developed by John Stuart Mill, Frank Ramsey, and David Lewis (1973, 1994), holding that all modal facts supervene on the *Humean mosaic* (the total spatiotemporal distribution of local non-modal facts), and that the laws of nature are precisely the contingent generalizations appearing as axioms or theorems in the deductive system achieving the optimal trade-off between *simplicity* and *strength*.',
    intuitiveAnalogy:
      'Imagine a giant spreadsheet listing every pixel in a movie: listing every frame individually is maximally *strong* (zero simplicity); saying "stuff happens" is maximally *simple* (zero strength). Laws are the compressed zip-file formulas balancing short code against maximal predictive detail.',
    mechanism:
      'Mere accidental generalizations (like "All solid gold spheres have diameter under one mile") fail to earn law status in MRL because adding an extra axiom exclusively about gold spheres buys negligible extra deductive strength at high cost in simplicity—whereas F = ma compresses vast swaths of cosmic motion cleanly. Later versions (Lewis 1994) add *fit* to handle objective probabilistic laws (e.g., quantum half-lives).',
    nuanceAndEdgeCases:
      'Anti-Humeans launch two classic strikes: (1) *Explanatory circularity*: if laws are merely *summaries* of the mosaic, how can a law *explain* why events in the mosaic occurred? (2) *Subjectivity of simplicity*: doesn\'t "simplicity" depend on human language/natural predicates (Goodman\'s grue threat!)? Lewis responds by requiring systems to be formulated in *perfectly natural properties*.',
    argueAndTeachPlaybook:
      'Always compare the classic **gold-sphere vs. uranium-sphere** counterexample (Reichenbach): "All pure gold spheres < 1 mile" (accident) vs. "All pure U-235 spheres < 1 mile" (law—critical mass!). Show how MRL separates them via system simplicity.',
    researchFrontierGap:
      '2024–2026 debates test whether *quantum entanglement* (non-separable global states that do not supervene on local spatiotemporal points) refutes Lewis\'s Humean mosaic—or forces "Super-Humeanism" (Esfeld) onto sparse particle trajectories.',
    linkedConceptIds: ['dta-necessitation-universals', 'cartwright-nomological-machines', 'superhumeanism-and-quantum-nonlocality'],
    linkedSuiteIds: ['mind-metaphysics-dualism', 'science-explanation-causation'],
    primarySource: 'David Lewis, Counterfactuals (1973), §3.3 & "Humean Supervenience Debugged" (Mind 1994)',
    recallAnchor: 'MRL Humeanism: no cosmic governors—laws are the axioms of the *best simplicity–strength summary* of the mosaic.',
  },
  {
    id: 'dta-necessitation-universals',
    name: 'Dretske–Tooley–Armstrong Nomic Necessitation Between Universals',
    tier: 'Advanced',
    subfield: 'realism-laws',
    plainEnglishIntro:
      'Start Here: If laws were only clever summaries of everything that ever happened (as Humeans claim), then an electron doesn\'t *have* to repel another electron—it just happens to across history. Dretske, Tooley, and Armstrong pushed back: real laws are tough higher-order connections *between properties themselves* that make events happen!',
    definition:
      'The anti-Humean realist theory of laws independently proposed by Fred Dretske (1977), Michael Tooley (1977), and David Armstrong (1983), analyzing a law of nature ("All Fs are Gs") not as a mere regular conjunction of particulars, but as an irreducible second-order relation of *nomic necessitation* N(F, G) holding between the universals F-ness and G-ness, which entails the corresponding regularity among particulars.',
    intuitiveAnalogy:
      'Humean laws say "Every driver on Highway 1 happened to go 55 mph." DTA necessitation says "There is an actual posted law-connection linking Highway 1 with 55 mph that *enforces* why drivers follow that pattern and makes counterfactuals true."',
    mechanism:
      'Unlike accidental cosmic coincidences (every lump of gold under one mile), when N(F, G) obtains between universals F and G, any particular x instantiating F must instantiate G by nomic (not logical) necessity—grounding counterfactual support ("if this lump were U-235 over critical mass, it *would* explode"), inductive confirmation from instances, and genuine explanation of why the regularity occurs.',
    nuanceAndEdgeCases:
      'Bas van Fraassen (1989) exposed DTA\'s famous **Identification & Inference Problems**: (1) *Identification*: what on earth *is* the mysterious relation N? (2) *Inference*: why should an abstract relation N(F, G) up in Platonic/universal heaven entail that *every particular F on Earth is G*? Simply baptizing it "necessitation" sounds like dormitive virtue (David Lewis: "Calling a relation \'necessitation\' doesn\'t make it necessitate, any more than calling someone \'Armstrong\' gives him mighty biceps!").',
    argueAndTeachPlaybook:
      'Quote David Lewis\'s unforgettable quip about "Armstrong\'s mighty biceps" alongside van Fraassen\'s *Inference Problem*—students instantly grasp why anti-Humeans must explain how N(F, G) forces ground-level particulars.',
    researchFrontierGap:
      'Contemporary neo-Aristotelian *dispositional essentialists* (Bird, Mumford) bypass external N(F, G) relations altogether, packing causal/nomic necessity *directly inside* fundamental properties themselves.',
    linkedConceptIds: ['humean-best-system-laws-mrl', 'cartwright-nomological-machines', 'constructive-empiricism-van-fraassen'],
    linkedSuiteIds: ['mind-metaphysics-dualism', 'science-explanation-causation'],
    primarySource: 'David M. Armstrong, What Is a Law of Nature? (1983); Fred Dretske (1977); Michael Tooley (1977)',
    recallAnchor: 'Laws aren\'t summaries—they\'re *N(F, G) between universals*, facing van Fraassen\'s Inference Problem.',
  },
  {
    id: 'cartwright-nomological-machines',
    name: 'Cartwright\'s Ceteris Paribus Laws & Nomological Machines',
    tier: 'Advanced',
    subfield: 'realism-laws',
    plainEnglishIntro:
      'Start Here: Does Newton\'s law of gravity tell you *exactly* where a dollar bill dropped in a hurricane will land? No—because wind, air drag, and raindrops interfere! Nancy Cartwright argued that textbook "universal physics laws" only describe neat outcomes *inside shielded artificial setups* ("nomological machines"), while real nature is a patchwork of competing capacities.',
    definition:
      'Nancy Cartwright\'s (1983, 1999) dappled-world metaphysics of science arguing that: (1) fundamental laws of physics "lie" if read as literal exceptionless regularities in messy open environments, holding strictly only *ceteris paribus* ("other things being equal"); (2) real empirical regularities are generated only when stable causal *capacities* are shielded and arranged inside a *nomological machine*; and (3) science reveals a *dappled patchwork* of local laws rather than a single pyramidal reduction to fundamental physics.',
    intuitiveAnalogy:
      'A crisp toaster produces uniform golden toast *only* when plugged into steady voltage with dry bread inside a metal casing (a nomological machine); toss bread and hot coils into a windy forest and no neat "law of toasting" emerges.',
    mechanism:
      'Instead of universal regularities governing everything everywhere, nature contains entities bearing enduring *capacities* (e.g., charge has the capacity to repel/attract; aspirins have the capacity to relieve headaches) that combine messily outside labs. Clean quantitative laws appear only where shields block outside interferers—like vacuum chambers, planetary orbits, or carefully calibrated circuits.',
    nuanceAndEdgeCases:
      'Realist critics (Earman, Roberts) counter that *ceteris paribus* laws risk triviality ("X happens unless something stops it!"), and argue fundamental field equations (like Maxwell or Schrödinger) *do* hold universally everywhere—it is merely the *initial/boundary vector sums* that are messy, not the underlying laws.',
    argueAndTeachPlaybook:
      'Use Otto Neurath\'s **dollar-bill-in-St.-Stephen\'s-Square** example (from Cartwright 1999): Newtonian gravity doesn\'t predict the falling bill\'s path—not because gravity stopped working, but because open-air turbulence lacks a shielded nomological machine.',
    researchFrontierGap:
      '2024–2026 philosophy of biology and AI applies nomological-machine thinking to explain why out-of-distribution ML models trained inside clean benchmark datasets collapse in messy clinical or ecological open worlds.',
    linkedConceptIds: ['humean-best-system-laws-mrl', 'dta-necessitation-universals', 'entity-realism-hacking-cartwright'],
    linkedSuiteIds: ['science-explanation-causation', 'neuro-reduction-mechanisms'],
    primarySource: 'Nancy Cartwright, How the Laws of Physics Lie (1983) & The Dappled World (1999)',
    recallAnchor: 'Clean laws hold *ceteris paribus* inside shielded *nomological machines*; real nature is a dappled patchwork of capacities.',
  },
  {
    id: 'superhumeanism-and-quantum-nonlocality',
    name: '2024–2026 Frontiers: Super-Humeanism, Quantum Non-Locality & Perspectival Realism',
    tier: 'Expert',
    subfield: 'realism-laws',
    plainEnglishIntro:
      'Start Here: Two massive 2020s earthquakes hit metaphysics of science: quantum entanglement seems to break David Lewis\'s "tile-by-tile" Humean mosaic, while Michela Massimi\'s Perspectival Realism argues we can drop "God\'s-eye view" absolutism *without* collapsing into anti-realist relativism.',
    definition:
      'Leading 2020s syntheses in realism and laws: (1) *Super-Humeanism* (Esfeld, Deckert) attempting to save Humeanism from quantum non-separability (Bell/entanglement correlations) by reducing the primitive mosaic solely to moving point-particles and changing spatial distances, treating wavefunctions and mass/charge as MRL best-system summary parameters; and (2) *Perspectival Realism* (Massimi 2022) reconciling scientific pluralism across historical/experimental perspectives with modal realism about natural phenomena.',
    intuitiveAnalogy:
      'Super-Humeanism strips the universe\'s raw ingredients down to pure dancing dots whose choreography *as a whole* gets summarized by quantum math. Perspectival Realism says three different X-ray angles still cross-check the same real broken bone.',
    mechanism:
      'Standard Lewisian Humeanism assumed the world is a mosaic of *local intrinsic qualities at spacetime points*—which fails if entangled quantum states have irreducible holistic properties across space. Super-Humeans respond by stripping intrinsic local properties (charge, mass, spin) out of the primitive ontology too! Meanwhile, Massimi replaces both metaphysical "God\'s-eye" correspondence and Kuhnian relativism with *perspectival cross-checking* of modally robust phenomena across diverse scientific traditions.',
    nuanceAndEdgeCases:
      'Critics of Super-Humeanism (Lazarovici, Wilson) argue treating mass and charge purely as bookkeeping parameters leaves the primitive moving dots unexplained and physically empty; critics of Perspectival Realism (Chakravartty) ask whether modal robustness across perspectives quietly smuggles back non-perspectival realism.',
    argueAndTeachPlaybook:
      'Show how Bell entanglement threatens Lewis\'s 1986 *local mosaic* thesis—forcing modern Humeans either to abandon strict locality or embrace radical minimalist Super-Humeanism.',
    researchFrontierGap:
      'Live 2025–2026 debates test whether Massimi\'s Perspectival Realism clarifies cross-paradigm reproducibility in cognitive neuroscience and AI foundation-model interpretability.',
    linkedConceptIds: ['humean-best-system-laws-mrl', 'epistemic-vs-ontic-structural-realism', 'chakravartty-semirealism-detection'],
    linkedSuiteIds: ['xai-epistemology-philosophy', 'science-explanation-causation'],
    primarySource: 'Michela Massimi, Perspectival Realism (2022); Michael Esfeld & Dirk-André Deckert, A Minimalist Ontology of the Natural World (2017)',
    recallAnchor: 'Quantum entanglement breaks local Humean tiles; Massimi\'s Perspectival Realism saves cross-perspective modal reality.',
  },
];
