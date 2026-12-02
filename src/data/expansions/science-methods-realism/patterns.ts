import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
  TeachingScript,
} from '../../../types/philosophy';

export const addedWisdom: string[] = [
  'Hume\'s problem asks why *any* past regularity projects into the future without circularly presupposing Uniformity; Goodman\'s Grue Riddle asks *which predicates* ("green" vs. "grue") are projectible in the first place.',
  'Laudan (1983) buried single necessary-and-sufficient demarcation formulas, yet Pigliucci–Boudry multi-criteria profiles still cleanly separate self-correcting science from anomaly-evading pseudoscience.',
  'Duhem–Quine holism does *not* make all revisions epistemically equal: it proves deductive logic alone cannot pick which conjunct failed, leaving inductive, Lakatosian, and Bayesian virtues to guide revision.',
  'Kuhn\'s *incommensurability* means rival paradigms lack a shared algorithmic decision rule and experience semantic/standard/perceptual shifts—never that scientists cannot translate, compare, or rationally debate them.',
  'Lakatos\'s sharpest move: judge scientific programmes over time by whether *protective-belt revisions* predict novel corroborated facts (progressive) rather than inventing post-hoc excuses (degenerating).',
  'Helen Longino transforms Duhem–Quine underdetermination into a social virtue: because background assumptions carry values, institutional *transformative criticism* across diverse perspectives is constitutive of objectivity.',
  'Hempel\'s Raven Paradox proves qualitative syntax alone blurs huge quantitative differences: checking an indoor white shoe gives near-zero Bayesian weight compared to checking an actual raven.',
  'Hypothetico-deductivism\'s *Tacking Paradox* (H & X still entails E) and Glymour\'s *Old Evidence Problem* (when P(E) = 1, Bayes yields zero boost without entailment-learning) reveal why confirmation demands structural relevance.',
  'Peter Lipton rescues Inference to the Best Explanation from triviality by distinguishing *loveliness* (explanatory depth/unification) from *likeliness* (truth probability)—and escapes Dutch Books by placing loveliness inside prior/likelihood formation.',
  'Morgan & Morrison\'s models aren\'t mini-theorems deduced from laws; they are semi-autonomous tools built from theory, data, and purposeful idealizations—Galilean (simplify to de-idealize) or minimalist (isolate core difference-makers).',
  'Weisberg & Levins\'s *robustness analysis* confirms that a theorem stems from a shared causal core rather than a single idealizing lie—provided ensemble models do not secretly share Winsbergian legacy code.',
  'Bas van Fraassen\'s Constructive Empiricism is *semantic realism* plus *epistemic agnosticism* beyond observables: science aims at empirical adequacy across *all* observable phenomena, not literal truth about unobservables.',
  'Against Putnam\'s No-Miracles Argument, Laudan cites discarded past successes (PMI) and Stanford cites *unconceived alternatives*—pushing realists toward Hacking\'s Entity Realism, Worrall\'s ESR, Ladyman–French\'s OSR, Chakravartty\'s Semirealism, and Massimi\'s Perspectival Realism.',
  'On laws of nature, MRL Humeanism compresses the mosaic into the simplest-strongest summary, DTA posits irreducible *N(F, G)* necessitation between universals (facing van Fraassen\'s Inference Problem), and Cartwright restricts crisp laws to shielded *nomological machines*.',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-hume-goodman-popper-duhem',
    topic: 'From Hume & Goodman to Popper, Duhem–Quine & Lakatos',
    subfield: 'demarcation-induction',
    noviceExplanation:
      'Why can\'t science prove laws 100% with pure logic? First, Hume noticed we can\'t prove tomorrow copies yesterday without begging the question. Worse, Goodman noticed that if every emerald seen so far is green, it\'s also "grue" (green before midnight, blue after)—so raw facts don\'t even pick which pattern extends! Popper tried flipping the game to "disproving" theories, until Duhem and Quine pointed out that when an experiment fails, you never test one rule alone—maybe your telescope or helper assumption broke instead. So Lakatos taught us to grade whole *teams* of theories over time: do their fixes predict exciting new surprises, or just make excuses?',
    expertDefense:
      'Hume\'s circularity challenge against the Uniformity Principle and Goodman\'s predicate-projection riddle ("grue") defeat purely syntactic inductivism. While Popper\'s modus tollens asymmetry bypasses inductive justification, Duhem–Quine confirmational holism blocks isolated falsification (since H & A entail E, not-E implies only not-H or not-A), and Laudan (1983) exposes single-criterion demarcation failures. Lakatos\'s MSRP and Pigliucci–Boudry cluster profiles rescue normative demarcation diachronically via excess corroborated empirical content and non-immunizing inquiry.',
    socraticSequence: [
      'Why does arguing "induction worked reliably in the past, so induction works reliably in the future" fail Hume\'s test?',
      'Suppose all emeralds examined before midnight are green—can you explain why an unexamined emerald found *after* midnight must be blue for "All emeralds are grue" to stay true?',
      'When Uranus wobbled off Newton\'s predicted orbit, why didn\'t 19th-century astronomers throw out Newton\'s laws immediately—and why wasn\'t inventing Neptune "cheating"?',
    ],
    memorableAnalogy:
      'Popper thinks science is sudden-death tennis (one double fault and you\'re out); Duhem–Quine & Lakatos show science is team soccer with replaceable defenders (protective belt) protecting the goalkeeper (hard core) as long as the team keeps scoring new goals.',
    commonAudienceTrap:
      'Thinking "grue" emeralds change color at midnight (no—only *unexamined* post-t emeralds are blue!), or thinking Duhem–Quine means *any* excuse saves a theory equally rationally.',
  },
  {
    id: 'script-kuhn-feyerabend-longino',
    topic: 'Kuhnian Paradigms, Incommensurability, Feyerabend & Longino\'s Social Objectivity',
    subfield: 'demarcation-induction',
    noviceExplanation:
      'Textbook science sounds like lone geniuses neutrally checking facts. Thomas Kuhn showed most scientists actually work like puzzle-solvers inside a shared paradigm—and only when giant crises build up does science flip paradigms like the duck-rabbit illusion! Paul Feyerabend added that Galileo broke every textbook rule of his day to rescue Copernicus. Does that make science just subjective mob rule? Helen Longino says *no*: objectivity isn\'t being a bias-free robot alone in a lab; it\'s building a diverse scientific community where critics publicly cross-examine everyone\'s hidden assumptions.',
    expertDefense:
      'Kuhn (1962, 1977) separates puzzle-solving normal science from revolutionary paradigm shifts marked by semantic, methodological, and perceptual incommensurability—yet rejects "anything goes" relativism via five shared epistemic values (accuracy, consistency, scope, simplicity, fruitfulness). Feyerabend (1975) uses Galileo\'s counter-induction against theory-laden Aristotelian observation to refute invariant algorithmic method. Longino (1990, 2002) anchors objectivity socially: because Duhem–Quine background assumptions mediate all evidence, institutional *transformative criticism* (venues, uptake, public standards, tempered equality) transforms individual bias into collective objectivity.',
    socraticSequence: [
      'During normal science, if a student\'s lab experiment gets the "wrong" gravitational constant, does the class conclude Newton failed—or that the student miscalibrated the stopwatch?',
      'If Newtonian "mass" and Einsteinian "rest mass" mean slightly different things, does that mean physicists cannot compare the two theories at all?',
      'Why does Helen Longino argue that diversity of perspectives in science isn\'t merely a moral fairness policy, but an *epistemic requirement* for objectivity?',
    ],
    memorableAnalogy:
      'A courtroom cross-examination: no individual lawyer is unbiased, yet public rules of evidence, recognized venues, and forced responses to cross-examination produce an objective verdict.',
    commonAudienceTrap:
      'Equating Kuhnian incommensurability with total logical incomparability, or treating Longino\'s *tempered* equality as giving equal epistemic weight to unsubstantiated pseudoscience.',
  },
  {
    id: 'script-paradoxes-bayes-ibe',
    topic: 'Ravens, Tacking, Bayesian Updating, Old Evidence & IBE',
    subfield: 'confirmation-models',
    noviceExplanation:
      'How do clues confirm a theory? Try pure logic and weird paradoxes explode: a white sneaker confirms "all ravens are black" (Hempel), and gluing "unicorns love jazz" onto Einstein\'s gravity makes falling apples confirm jazz-loving unicorns (tacking)! Bayesian probability tames both by weighing how *surprising* the clue would be if your theory were wrong. Yet Bayes hits a wall on "old evidence" (like Mercury\'s already-known orbit confirming Einstein), and Detective-style Inference to the Best Explanation (IBE) reminds us scientists also look for the *loveliest* unified cause—so long as we haven\'t picked only the "best of a bad lot"!',
    expertDefense:
      'Qualitative instance and H-D accounts collapse under Hempel\'s Raven Paradox (Nicod + Equivalence) and the Tacking Paradox. Bayesian conditionalization resolves both via likelihood ratios P(E | H) / P(E) and conjugate separation, justified pragmatically by Ramsey–de Finetti–Lewis Dutch Book theorems, yet faces subjective prior arbitrariness vs. Objective Bayesian Bertrand paradoxes and Glymour\'s Old Evidence Problem (P(E) = 1 → zero update unless relaxing logical omniscience via Garber\'s entailment learning). Lipton\'s IBE distinguishes explanatory *loveliness* from *likeliness*, reconciling peacefully with Bayes when explanatory virtues guide priors/likelihoods (Okasha) while confronting van Fraassen\'s Bad Lot challenge.',
    socraticSequence: [
      'Why does a white shoe logically satisfy the contrapositive of "All ravens are black," and how does Bayes\' rule explain why it barely moves our belief compared to seeing a raven?',
      'If H entails E, why does (H & "cheese is on the Moon") also entail E—and why does H-D choke on that?',
      'If astronomers already knew Mercury\'s orbital wobble with probability near 1 before 1915, how can General Relativity gain huge confirmation from explaining it?',
    ],
    memorableAnalogy:
      'Hempel\'s white shoe crosses one grain of sand off a trillion-grain beach; inspecting a black raven inspects the tiny jar where a white raven would actually hide.',
    commonAudienceTrap:
      'Thinking Bayes\' rule automatically proves "old evidence" gives zero boost in *real* science (it only breaks naive ahistorical Bayesianism assuming logical omniscience), or confusing Lipton\'s *loveliness* with *likeliness*.',
  },
  {
    id: 'script-models-idealization-robustness',
    topic: 'Models as Mediators, Galilean vs. Minimalist Idealization & Robustness',
    subfield: 'confirmation-models',
    noviceExplanation:
      'Scientists constantly build models they *know* are false—frictionless ramps, infinitely large bird populations, perfectly rational shoppers. Are they cheating? No! Morgan and Morrison showed models act as independent investigation tools bridging big theory and messy data. Sometimes you strip details temporarily to make math solvable and plan to add friction back later (*Galilean* idealization). Other times you strip away everything *except* the core engine on purpose (*minimalist* idealization). And to prove your result isn\'t just a trick of one fake assumption, Levins and Weisberg check if the same pattern survives across *several different* false models (*robustness analysis*).',
    expertDefense:
      'Rejecting both syntactic and strict semantic-submodel reductions, Morgan & Morrison (1999) establish models as autonomous mediators. Giere (1988) and Weisberg (2007, 2013) anchor model fidelity in purpose-weighted feature similarity (*S(M, T)*) rather than symmetric isomorphism, separating Galilean tractability idealizations from minimalist difference-maker models. Levins–Weisberg robustness analysis identifies core causal theorems invariant across independent idealizations—withstanding Orzack & Sober\'s empirical critique by separating internal structural stability from empirical confirmation of the core, while Winsberg and Parker warn climate ensembles suffer fuzzy modularity and shared legacy biases.',
    socraticSequence: [
      'Why does pure mathematical isomorphism fail as a definition of scientific representation (hint: think about London and a Tube map)?',
      'What is the decisive difference in *aim* between a Galilean model omitting air drag and a Schelling segregation model omitting almost every real city detail?',
      'Why can five climate models agreeing on a prediction still fail Levins\'s "intersection of independent lies" test?',
    ],
    memorableAnalogy:
      'A London Tube map distorts geographic distances deliberately (minimalist idealization) to highlight *station connectivity*—and five independent distorted maps agreeing on transfer topology reveal real track structure.',
    commonAudienceTrap:
      'Assuming *all* idealizations are meant to be de-idealized back to 100% literal detail (true of Galilean, false of Weisberg\'s minimalist models!), or claiming robustness proves empirical truth without data.',
  },
  {
    id: 'script-realism-antirealism-structuralism',
    topic: 'No-Miracles, PMI, Constructive Empiricism, Entity & Structural Realism',
    subfield: 'realism-laws',
    noviceExplanation:
      'Are electrons and quarks *really* out there, or just handy calculator stories? Realists point to the No-Miracles Argument: if quantum physics wasn\'t roughly true, its shockingly accurate predictions would be an absurd cosmic miracle! Antirealists fire back with history: phlogiston, caloric, and the luminiferous ether worked brilliantly too before ending up in science\'s trash bin (Laudan\'s Pessimistic Meta-Induction), and maybe true theories haven\'t even been imagined yet (Stanford). Van Fraassen suggests staying agnostic about invisible stuff while trusting visible results (*empirical adequacy*). Realists strike back by narrowing what they bet on: manipulable tools like sprayed electrons (*entity realism*), surviving equations (*structural realism*), or directly detected causal powers (*semirealism*).',
    expertDefense:
      'Putnam–Boyd\'s No-Miracles Argument faces Laudan\'s PMI (1981) and Stanford\'s Unconceived Alternatives (2006), while van Fraassen (1980) articulates Constructive Empiricism: literal semantics for unobservables paired with epistemic commitment restricted to empirical adequacy over all observables. Selective realisms fracture into Hacking\'s Entity Realism (vulnerable to Psillos\'s theory-dependence critique), Worrall\'s Epistemic Structural Realism (vulnerable to Newman\'s cardinality triviality), Ladyman & French\'s Ontic Structural Realism (dissolving classical objects into modal relations), Chakravartty\'s Semirealism (detection vs. auxiliary properties), and Massimi\'s Perspectival Realism.',
    socraticSequence: [
      'Why is van Fraassen\'s Constructive Empiricism *not* logical positivism—does he say talk of quarks is meaningless?',
      'How did Fresnel\'s wave optics survive Maxwell\'s revolution, and why do Worrall (ESR) and Ladyman (OSR) draw very different morals from it?',
      'If Hacking says "if you can spray electrons, they are real," how does a theory-level critic reply about knowing *what* you are spraying?',
    ],
    memorableAnalogy:
      'A medieval builder trusts his stone arches and stress formulas (structure/detection properties) without betting his soul on the invisible ether-spirits his guild master thinks live inside the limestone (auxiliary ontology).',
    commonAudienceTrap:
      'Confusing Constructive Empiricism with denying unobservables exist (it\'s *agnosticism*), or confusing ESR ("we only know structure") with OSR ("only structure exists").',
  },
  {
    id: 'script-laws-humean-dta-cartwright',
    topic: 'Laws of Nature: Humean Best-System, DTA Universals & Nomological Machines',
    subfield: 'realism-laws',
    noviceExplanation:
      'What makes "all uranium-235 spheres are under a mile wide" a genuine *law of nature*, whereas "all solid gold spheres are under a mile wide" is just a cosmic fluke? Humeans (Mill–Ramsey–Lewis) say there are no cosmic rule-enforcers: laws are simply the neatest, punchiest textbook summary of everything in history, and adding a "gold rule" wastes ink for zero payoff. Anti-Humeans (Dretske–Tooley–Armstrong) insist real laws are muscular connections between properties themselves (*N(F, G)*) that *force* events to behave. Nancy Cartwright replies that outside tidy physics labs ("nomological machines"), clean universal laws actually break down into messy, competing local capacities!',
    expertDefense:
      'MRL Humeanism reduces nomic modality to best-system axioms balancing simplicity, strength, and fit over the local Humean mosaic—struggling with explanatory circularity, natural-predicate dependence, and quantum non-separability (prompting Super-Humeanism). DTA necessitation realism posits an irreducible second-order relation N(F, G) between universals—securing counterfactuals and non-circular explanation at the cost of van Fraassen\'s Identification and Inference Problems ("how does N(F, G) force particulars?"). Cartwright\'s dappled-world realism replaces exceptionless cosmic laws with *ceteris paribus* regularities produced inside shielded nomological machines built from enduring causal capacities.',
    socraticSequence: [
      'How does David Lewis\'s MRL Best-System distinguish the mile-wide gold sphere from the mile-wide U-235 sphere without believing in hidden governing powers?',
      'What is van Fraassen\'s "Inference Problem" against Dretske–Tooley–Armstrong\'s N(F, G) relation?',
      'Why does dropping a dollar bill in a windy city square illustrate Nancy Cartwright\'s case for *ceteris paribus* capacities over exceptionless laws?',
    ],
    memorableAnalogy:
      'MRL = the universe\'s tightest zip-file summary; DTA = invisible steel tracks linking properties from above; Cartwright = a shielded espresso machine that only brews standardized cups while bolted together indoors.',
    commonAudienceTrap:
      'Thinking Humeans believe *any* true universal generalization is a law (MRL sharply excludes cosmic accidents via simplicity–strength trade-offs), or thinking Cartwright rejects science\'s causal entities (she is an *entity/capacity* realist, skeptical only of universal fundamental *laws*).',
  },
];

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'The Syntax-to-Pragmatics Breakdown',
    subfield: 'demarcation-induction',
    mechanics:
      'Philosophers repeatedly try to capture scientific logic using purely syntactic formal rules (Popper\'s falsification, Hempel\'s satisfaction, H-D entailment, syntactic simplicity)—and every time, formal counterexamples (Duhem–Quine, Grue, Ravens, Tacking) prove scientific inference depends on background knowledge, predicate entrenchment, and semantic/causal relevance.',
    canonicalExamples: [
      'Hempel\'s Raven Paradox & Nicod vs. Equivalence',
      'Goodman\'s "Grue" vs. "Green" symmetric syntax',
      'H-D Tacking Paradox (H & X entails E)',
    ],
    recognitionCue: 'Whenever an analysis tries to judge confirmation or demarcation from logical form alone without background base-rates or semantics, look for a syntactic paradox.',
    teachingHook: 'Logic cares about sentence shapes; science cares about *which concepts carve the world and what else you already know*.',
    linkedConceptIds: ['goodman-grue-new-riddle', 'hempel-raven-paradox-nicod', 'hypothetico-deductivism-tacking'],
  },
  {
    name: 'Diachronic Rescue of Rationality',
    subfield: 'demarcation-induction',
    mechanics:
      'When instantaneous snapshot logic fails to explain scientific rationality (one anomaly doesn\'t kill Newton; one data point doesn\'t settle underdetermination), philosophers shift from *static* single-theory snapshots to *diachronic* evaluation across evolving theory series and community correction over time.',
    canonicalExamples: [
      'Lakatos\'s progressive vs. degenerating research programmes replacing Popperian single-test refutation',
      'Longino\'s iterative transformative criticism correcting bias across scientific generations',
      'Bayesian convergence / merger-of-opinions theorems washing out subjective priors over repeated evidence',
    ],
    recognitionCue: 'Look for arguments upgrading from "Theory T at time t" to "Lineage T_1 → T_2 → T_3 over evidence stream E_1...E_n."',
    teachingHook: 'A single photograph of a runner looks like floating or tripping; only video (diachronic appraisal) shows whether they\'re sprinting forward or stumbling.',
    linkedConceptIds: ['lakatos-msrp-hard-core-belt', 'longino-contextual-empiricism', 'subjective-vs-objective-bayesianism'],
  },
  {
    name: 'Holism-Induced Blame-Shifting',
    subfield: 'demarcation-induction',
    mechanics:
      'Because predictions follow only from a rich bundle (core theory + instruments + boundary conditions + values), unexpected observations always allow deflecting modus tollens onto an auxiliary assumption—requiring independent excess-content or cross-checks to prevent ad hoc immunization.',
    canonicalExamples: [
      'Uranus orbit → inventing Neptune (progressive) vs. ad hoc Vulcan excuses',
      'Kuhn\'s normal science treating anomalies as experimenter calibration puzzles',
      'Longino showing background assumptions smuggle contextual values into evidential links',
    ],
    recognitionCue: 'Spot where "Theory T predicted O, not-O occurred" leaves room to blame an auxiliary measurement or background link.',
    teachingHook: 'A failed prediction is a finger pointing at a *crowd* of assumptions—not a laser beam hitting one sentence.',
    linkedConceptIds: ['duhem-quine-underdetermination', 'lakatos-msrp-hard-core-belt', 'longino-contextual-empiricism'],
  },
  {
    name: 'The Logical Omniscience Blind Spot',
    subfield: 'confirmation-models',
    mechanics:
      'Ideal probabilistic models assume agents assign P = 1 to every mathematical tautology and logical consequence instantly—creating fatal anomalies when real scientists *learn* a new theorem or discover an old dataset follows from a new equation.',
    canonicalExamples: [
      'Glymour\'s Problem of Old Evidence (Mercury\'s 1859 orbit confirming 1915 GR)',
      'Garber\'s entailment-learning patch (P(GR ⊢ E) rises from <1 to 1)',
    ],
    recognitionCue: 'Check whether a formal epistemology paradox assumes mathematicians instantaneously know every consequence of every axiom.',
    teachingHook: 'In pure Bayesland, Einstein already knew every solution to his field equations the moment he wrote them down—in real science, deriving predictions is half the discovery!',
    linkedConceptIds: ['problem-of-old-evidence', 'bayesian-confirmation-updating'],
  },
  {
    name: 'Falsehoods as Epistemic Surgical Tools',
    subfield: 'confirmation-models',
    mechanics:
      'Rather than approximating reality passively, effective scientific models *deliberately falsify* non-target variables (zero friction, infinite N, homogeneous mixing) to isolate causal difference-makers, boost mathematical tractability, or test invariance across distinct distortions.',
    canonicalExamples: [
      'Galilean frictionless planes vs. Weisbergian minimalist Schelling segregation',
      'Levins–Weisberg robustness across mutually inconsistent biological idealizations',
      'Morgan & Morrison\'s autonomous mediating models violating parent axioms',
    ],
    recognitionCue: 'Ask *why* a model includes a false assumption: tractability to de-idealize (Galilean), causal isolation (minimalist), or robustness control?',
    teachingHook: 'A caricature isn\'t a bad photograph—its exaggeration is precisely how it exposes the defining nose or causal mechanism.',
    linkedConceptIds: ['galilean-vs-minimalist-idealization', 'models-as-mediators-morgan-morrison', 'levins-weisberg-robustness-analysis'],
  },
  {
    name: 'The Shared-Code / Ensemble Illusion',
    subfield: 'confirmation-models',
    mechanics:
      'Agreement across multiple models looks like independent Levinsian robustness, yet collapses into false confidence whenever the models quietly share common legacy assumptions, tuning heuristics, or training biases.',
    canonicalExamples: [
      'CMIP climate models sharing fuzzy-modular cloud parameterizations (Winsberg/Parker)',
      'ML ensembles trained on identical confounded datasets failing out-of-distribution',
    ],
    recognitionCue: 'Verify whether consensus models rely on genuinely *independent* idealizations or copy the same hidden simplification.',
    teachingHook: 'Ten students copying off the same flawed study guide don\'t provide ten independent confirmations.',
    linkedConceptIds: ['levins-weisberg-robustness-analysis', 'climate-and-ml-model-epistemology'],
  },
  {
    name: 'The Historical-Induction Mirror',
    subfield: 'realism-laws',
    mechanics:
      'Whenever realists use *inductive/explanatory* reasoning from current success to truth (No-Miracles), antirealists turn *induction against realism* using science\'s own historical graveyard (Laudan\'s false referents) or past scientists\' cognitive limits (Stanford\'s unconceived rivals).',
    canonicalExamples: [
      'Putnam No-Miracles vs. Laudan\'s Pessimistic Meta-Induction',
      'Lipton\'s IBE vs. van Fraassen\'s Bad Lot & Stanford\'s Unconceived Alternatives',
    ],
    recognitionCue: 'Watch for an antirealist saying: "You love inductive/explanatory inference? Fine—let\'s apply it to the *history of scientists themselves*!"',
    teachingHook: 'PMI and Stanford use science\'s own empirical history as a mirror held up to realist confidence.',
    linkedConceptIds: ['no-miracles-argument-putnam-boyd', 'laudan-pessimistic-meta-induction', 'stanford-unconceived-alternatives'],
  },
  {
    name: 'Surgical Selective Realism Retreat',
    subfield: 'realism-laws',
    mechanics:
      'Under pressure from historical turnover, realists repeatedly carve theories into *disposable* versus *preserved* layers—retreating from whole theories → manipulable entities → mathematical structure → causal detection properties.',
    canonicalExamples: [
      'Psillos *divide et impera* (working parts vs. idle ether)',
      'Hacking Entity Realism (sprayable entities vs. unstable theories)',
      'Worrall ESR → Chakravartty Semirealism (detection vs. auxiliary properties)',
    ],
    recognitionCue: 'Look for a realist accepting that *part* of past theories failed while arguing a specific *kernel* reliably carried over.',
    teachingHook: 'Realists don\'t abandon ship during historical storms—they throw speculative auxiliary cargo overboard to save the structural hull.',
    linkedConceptIds: ['entity-realism-hacking-cartwright', 'epistemic-vs-ontic-structural-realism', 'chakravartty-semirealism-detection'],
  },
  {
    name: 'The Governing vs. Summarizing Dichotomy',
    subfield: 'realism-laws',
    mechanics:
      'Every metaphysical debate over laws splits between *bottom-up summaries* (Humean mosaic first, laws compress patterns afterward) and *top-down governors/capacities* (irreducible nomic necessitation or causal powers generate/constrain patterns).',
    canonicalExamples: [
      'Mill–Ramsey–Lewis Best-System vs. Dretske–Tooley–Armstrong N(F, G)',
      'Lewis\'s Humean Mosaic vs. Cartwright\'s Capacities & Nomological Machines',
    ],
    recognitionCue: 'Ask: "In this metaphysics, do the events come first and laws merely describe them—or do modal relations/capacities produce the events?"',
    teachingHook: 'Are laws the *scorekeeper\'s condensed highlights* (Humean) or the *invisible referee rules* forcing the players (Anti-Humean)?',
    linkedConceptIds: ['humean-best-system-laws-mrl', 'dta-necessitation-universals', 'cartwright-nomological-machines'],
  },
  {
    name: 'Theory-Dependence of Selective Splits',
    subfield: 'realism-laws',
    mechanics:
      'Whenever an epistemologist draws a bright line inside science (observable vs. unobservable, entity vs. theory, detection vs. auxiliary, natural vs. grue predicate), critics immediately demonstrate the boundary itself shifts with our background scientific theories and instruments.',
    canonicalExamples: [
      'Churchland/Maxwell challenging van Fraassen\'s unaided-eye observable line',
      'Psillos challenging Hacking\'s theory-free identification of "sprayed electrons"',
      'Stanford challenging prospective *divide et impera* distinctions',
    ],
    recognitionCue: 'Ask whether the proposed sharp filter can be applied *before* future scientific revolutions tell us which parts survived.',
    teachingHook: 'Sorting the gold from the dross is easy *after* the refinery runs—the trick is sorting it prospectively inside live 2026 science.',
    linkedConceptIds: ['constructive-empiricism-van-fraassen', 'entity-realism-hacking-cartwright', 'chakravartty-semirealism-detection'],
  },
  {
    name: 'Agnostic Semantic Realism vs. Verificationist Denial',
    subfield: 'realism-laws',
    mechanics:
      'Modern sophisticated antirealisms (van Fraassen\'s constructive empiricism, Stanford\'s instrumentalism) carefully preserve *literal truth-value* for unobservable claims ("quarks exist" is literally true or false, not gibberish) while counseling *epistemic restraint*—breaking sharply with early 20th-century verificationist positivism.',
    canonicalExamples: [
      'Van Fraassen (1980) rejecting Carnap/Ayer reduction of theory to sense-data',
      'Epistemic Structural Realism acknowledging unknown intrinsic natures rather than declaring them meaningless',
    ],
    recognitionCue: 'Check whether a thinker attacks *meaningfulness* (positivism) or *rational belief beyond observables* (constructive empiricism).',
    teachingHook: 'Constructive empiricists don\'t call talk of quarks nonsense—they just refuse to sign the metaphysical warranty beyond observable adequacy.',
    linkedConceptIds: ['constructive-empiricism-van-fraassen', 'epistemic-vs-ontic-structural-realism'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'science-explanation-causation',
    targetSuiteTitle: 'Scientific Explanation, Causation & Reduction',
    bridgeConcept: 'IBE, Laws & Nomological Machines → Hempel D-N, Woodward Interventionism & Mechanisms',
    structuralParallel:
      'Confirmation and realism (Suite 16) interlock directly with explanation and causation (Suite 17): D-N explanation presupposes genuine laws (MRL vs. DTA), Lipton\'s IBE relies on contrastive causal explanations, and Cartwright\'s nomological machines bridge directly to Machamer–Darden–Craver mechanisms.',
    keyContrast:
      'Suite 16 asks *when we are justified in believing* a theory, model, or unobservable posit; Suite 17 asks *what makes a theory genuinely explain* phenomena and *what causation itself consists in*.',
    teachingBridge:
      'Show how Hempel\'s *D-N model* (Suite 17) collapses if you cannot tell an accidental gold-sphere generalization from a genuine law of nature (Suite 16 MRL vs. DTA).',
  },
  {
    targetSuiteId: 'xai-epistemology-philosophy',
    targetSuiteTitle: 'Philosophy of XAI, Opacity & Epistemic Trust',
    bridgeConcept: 'Models as Mediators, Robustness & Underdetermination → Post-Hoc Explanations, Rashomon Sets & Link Uncertainty',
    structuralParallel:
      'XAI surrogates (LIME, SHAP) are literal *models of models* exhibiting Gierean purposeful similarity, Galilean/minimalist idealization trade-offs, and Rashomon empirical equivalence—while Longino\'s social objectivity and Winsberg\'s climate-simulation epistemology govern clinical/scientific trust in AI.',
    keyContrast:
      'Classical scientific models represent *physical nature* directly; XAI explanations are *second-order mediating models* approximating opaque neural computations whose real-world link still requires Sullivanian validation.',
    teachingBridge:
      'Apply Weisberg\'s idealization lens to SHAP/LIME: every feature attribution map intentionally falsifies correlated feature interactions for local human tractability.',
  },
  {
    targetSuiteId: 'ai-foundation-interpretability',
    targetSuiteTitle: 'Foundation Models, Interpretability & AI Minds',
    bridgeConcept: 'SAE Natural Kinds, Grue & World-Model Probes → Structural Realism, Goodman Projectibility & Robustness',
    structuralParallel:
      'Whether Sparse Autoencoder latents carve an LLM at objective "natural kinds" or act as optimization-dependent instruments replays the Scientific Realism vs. Instrumentalism/Perspectival Realism debate inside mechanistic interpretability, while OOD failure replays Goodman\'s Grue riddle.',
    keyContrast:
      'In physics, nature\'s hidden particles aren\'t engineered by gradient descent; in AI interpretability, we possess every weight matrix yet still face Rashomon non-uniqueness and Goodmanian shortcut projection.',
    teachingBridge:
      'Compare Chakravartty\'s *detection properties* vs. *auxiliary properties* directly to causal activation patching vs. fragile SAE feature labels.',
  },
  {
    targetSuiteId: 'cogsci-architecture-concepts',
    targetSuiteTitle: 'Cognitive Architecture, Concepts & Rationality',
    bridgeConcept: 'Goodman\'s Grue, Bayesian Priors & Kuhnian Exemplars → Inductive Biases, Concepts & Dual-Process Reasoning',
    structuralParallel:
      'How human minds project "green" instead of "grue," update credences under bounded computational limits (Old Evidence), and learn science through Kuhnian *exemplars* rather than pure axioms maps directly onto cognitive theories of concepts and probabilistic rational analysis.',
    keyContrast:
      'Philosophy of science evaluates *normative justification* of communal theories; cognitive science investigates *psychological mechanisms* enabling individual humans to approximate Bayesian or exemplar-based inference.',
    teachingBridge:
      'Connect Kuhn\'s *exemplars* (learning physics by solving concrete pendulum problems) directly to prototype/exemplar theories of concepts in Suite 06.',
  },
  {
    targetSuiteId: 'ai-ethics-fairness-opacity',
    targetSuiteTitle: 'Algorithmic Fairness, Opacity & Epistemic Injustice',
    bridgeConcept: 'Longino\'s Contextual Values & Inductive Risk → Fairness Trade-Offs & Value-Laden ML Thresholds',
    structuralParallel:
      'Longino\'s insight that background assumptions embed contextual values and Rudner/Douglas\'s *inductive risk* (choosing false-positive vs. false-negative error thresholds requires ethical judgment) directly underwrite impossibility theorems in algorithmic fairness.',
    keyContrast:
      'Philosophy of science historically focused on laboratory disciplines (primatology, toxicology); AI fairness embeds those exact value-laden inductive-risk choices into automated credit, policing, and triage code at planetary scale.',
    teachingBridge:
      'Use Longino\'s four norms of *transformative criticism* to critique opaque corporate AI auditing boards lacking public uptake or tempered equality.',
  },
  {
    targetSuiteId: 'neuro-reduction-mechanisms',
    targetSuiteTitle: 'Neuroreductionism, Mechanisms & Fallacies',
    bridgeConcept: 'Cartwright\'s Dappled World & Entity Realism → Anti-Reductionist Pluralism & Causal Interventions in Neuroscience',
    structuralParallel:
      'Cartwright\'s skepticism toward sweeping fundamental reduction and Hacking\'s interventionist entity realism ("spraying") parallel neuroscience\'s shift from Nagel-style bridge-law reduction toward multi-level mechanistic intervention (optogenetics, lesion studies).',
    keyContrast:
      'Physics struggles with idealizing open complex systems downward; neuroscience integrates molecular, circuit, and behavioral levels simultaneously without reducing psychology to Schrödinger\'s equation.',
    teachingBridge:
      'Ask whether optogenetic stimulation of engram cells satisfies Hacking\'s "if you can spray them, they are real" criterion for memory traces.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-grue-changes-color-at-t',
    trapName: '"Grue" Means an Emerald Physically Changes Color at Midnight t',
    subfield: 'demarcation-induction',
    severity: 'Classic',
    confusedPair: 'Time-Indexed Disjunctive Predicate vs. Dynamic Chameleon Color-Change',
    whySmartLearnersFallForIt:
      'Hearing "green before t, blue after t" sounds like the stone itself magically flips color at time t.',
    exactDistinction:
      'In Goodman\'s definition, "x is grue" means *(x is examined before t and is green) OR (x is NOT examined before t and is blue)*. An emerald examined before t stays green forever and remains grue; an *unexamined* emerald examined after t must be blue to satisfy "All emeralds are grue."',
    primarySourceDisproof: 'Nelson Goodman, Fact, Fiction, and Forecast (1955), Ch. 3, §4.',
    quickDiagnosticTest: 'Ask: Does an emerald dug up in 1990 turn blue in 2030 if "All emeralds are grue" is true?',
    argueToExposeIt: 'Write the disjunction explicitly—the time cutoff t applies to *when it is first examined*, not a physical metamorphosis.',
  },
  {
    id: 'dist-kuhn-means-total-relativism',
    trapName: 'Kuhnian Incommensurability = Rival Paradigms Cannot Be Compared or Rationally Evaluated',
    subfield: 'demarcation-induction',
    severity: 'Lethal',
    confusedPair: 'Absence of a Neutral Algorithmic Decision Rule vs. Total Incomparability / Mob Irrationalism',
    whySmartLearnersFallForIt:
      'Kuhn\'s dramatic phrases ("different worlds," "conversion experience") make him sound like an anti-rational relativist.',
    exactDistinction:
      'Kuhn explicitly rejected total relativism: incommensurability means rival paradigms lack a common *neutral measurement scale or mechanical algorithm*—not that practitioners cannot communicate partially or rationally weigh shared epistemic values (accuracy, consistency, scope, simplicity, fruitfulness).',
    primarySourceDisproof: 'Thomas S. Kuhn, "Objectivity, Value Judgment, and Theory Choice" (The Essential Tension, 1977).',
    quickDiagnosticTest: 'Check Kuhn\'s five shared criteria of theory choice—do they allow rational argument across paradigms?',
    argueToExposeIt: 'Contrast *no common single ruler* (incommensurable) with *impossible to compare* (incomparable).',
  },
  {
    id: 'dist-duhem-quine-anything-goes',
    trapName: 'Duhem–Quine Underdetermination Proves Every Revision Is Equally Rational',
    subfield: 'demarcation-induction',
    severity: 'Subtle',
    confusedPair: 'Deductive Logical Freedom to Revise Auxiliaries vs. Epistemic Equivalence of All Revisions',
    whySmartLearnersFallForIt:
      'If logic alone permits blaming *any* conjunct in the web of belief, it sounds like science is completely arbitrary.',
    exactDistinction:
      'Laudan (1990) emphasized that *deductive* underdetermination (logic alone doesn\'t force which belief to drop) does *not* imply *ampliative/epistemic* equivalence: inventing Neptune yields testable novel predictions, whereas hallucinating an invisible telescope-gremlin is ad hoc and Bayesianly penalized.',
    primarySourceDisproof: 'Larry Laudan, "Demystifying Underdetermination" (1990); Imre Lakatos (1970).',
    quickDiagnosticTest: 'Ask: Just because logic lets you deny your eyesight instead of Newton\'s laws, are both moves equally justified?',
    argueToExposeIt: 'Separate *deductive possibility* from *inductive/explanatory rationality*.',
  },
  {
    id: 'dist-feyerabend-hates-science',
    trapName: 'Feyerabend\'s "Anything Goes" Endorses Pseudoscience and Anti-Intellectual Laziness',
    subfield: 'demarcation-induction',
    severity: 'Subtle',
    confusedPair: 'Reductio Against Universal Methodological Rules vs. Rejection of All Empirical Standards',
    whySmartLearnersFallForIt:
      'The slogan "Against Method: Anything Goes" looks like a manifesto celebrating chaos.',
    exactDistinction:
      'Feyerabend explicitly framed "anything goes" as the *ironic consequence for rationalists* who insist on finding one universal, exceptionless rule across all scientific history; his actual positive view defends *proliferating* rival hypotheses and *counter-induction* to challenge complacent dogma (like Galileo challenging Aristotelians).',
    primarySourceDisproof: 'Paul Feyerabend, Against Method (1975), Introduction & Ch. 1–6.',
    quickDiagnosticTest: 'Ask: Did Feyerabend endorse Galileo *breaking rules* to advance astronomy, or throwing out telescopes altogether?',
    argueToExposeIt: 'Call "anything goes" a *sarcastic diagnosis of rule-worship*, not an operational license to abandon evidence.',
  },
  {
    id: 'dist-longino-tempered-equality-cranks',
    trapName: 'Longino\'s "Tempered Equality" Grants Flat-Earthers Equal Scientific Authority',
    subfield: 'demarcation-induction',
    severity: 'Subtle',
    confusedPair: 'Inclusivity Across Qualified Diverse Perspectives vs. Unfiltered Equal Weight for Non-Responsive Dogma',
    whySmartLearnersFallForIt:
      'Hearing "equality of intellectual authority" makes critics suspect Longino lets anyone override expert consensus.',
    exactDistinction:
      'Longino deliberately wrote **tempered** equality: intellectual authority is shared equally among participants *qualified* to engage public empirical standards and who demonstrate *uptake of criticism*—excluding bad-faith actors who ignore counterevidence or reject shared disciplinary standards.',
    primarySourceDisproof: 'Helen E. Longino, Science as Social Knowledge (1990), Ch. 4; The Fate of Knowledge (2002).',
    quickDiagnosticTest: 'Notice the modifier: why did Longino say *tempered* equality rather than *unconditional* equality?',
    argueToExposeIt: 'Explain that *uptake of criticism* + *public standards* filter out bad-faith denialism while empowering marginalized scientists.',
  },
  {
    id: 'dist-white-shoe-disconfirms-ravens',
    trapName: 'In Hempel\'s Raven Paradox, a White Shoe *Disconfirms* "All Ravens Are Black"',
    subfield: 'confirmation-models',
    severity: 'Classic',
    confusedPair: 'Intuitively Irrelevant vs. Actively Disconfirming',
    whySmartLearnersFallForIt:
      'Learners remember the white shoe creates a *paradox* and mistakenly think it hurts the raven hypothesis.',
    exactDistinction:
      'A white shoe is non-black and non-raven—so by Nicod + Equivalence it *confirms* (adds tiny positive support to) "All ravens are black"! Only a *non-black raven* (a white raven) disconfirms it; the paradox is that an indoor shoe counts as *positive evidence* at all.',
    primarySourceDisproof: 'Carl G. Hempel, "Studies in the Logic of Confirmation" (Mind 1945).',
    quickDiagnosticTest: 'Check the contrapositive: "All non-black things are non-ravens." Does a white shoe obey or violate that rule?',
    argueToExposeIt: 'State clearly: the paradox isn\'t disconfirmation—it\'s *absurdly easy indoor confirmation*!',
  },
  {
    id: 'dist-cromwell-solves-old-evidence',
    trapName: 'Setting P(E) = 0.9999 Instead of 1 Solves Glymour\'s Old Evidence Problem',
    subfield: 'confirmation-models',
    severity: 'Lethal',
    confusedPair: 'Avoiding Division-by-Zero / Strict P = 1 vs. Accounting for Massive Confirmatory Impact',
    whySmartLearnersFallForIt:
      'Students learn Cromwell\'s Rule ("never assign strict 0 or 1 to contingent claims") and think nudging P(E) to 0.9999 fixes Glymour\'s puzzle.',
    exactDistinction:
      'By Bayes\' theorem, P(T | E) / P(T) = P(E | T) / P(E) ≤ 1 / P(E). If Mercury\'s known precession has P(E) = 0.9999, the Bayes boost is capped at 1.0001—far too tiny to explain Einstein\'s monumental 1915 confirmation! Genuine fixes require Garber\'s logical-entailment learning or counterfactual P\'.',
    primarySourceDisproof: 'Clark Glymour, Theory and Evidence (1980), Ch. 3; Colin Howson & Peter Urbach (2006).',
    quickDiagnosticTest: 'Compute 1 / 0.9999—can a 0.01% shift explain why physicists hailed General Relativity as dramatically confirmed?',
    argueToExposeIt: 'Do the one-line arithmetic on the whiteboard: Bayes\' boost is strictly bounded above by 1 / P(E).',
  },
  {
    id: 'dist-lipton-loveliness-equals-likeliness',
    trapName: 'In Lipton\'s IBE, "Best Explanation" Simply Means "Most Likely Hypothesis"',
    subfield: 'confirmation-models',
    severity: 'Classic',
    confusedPair: 'Explanatory Loveliness (Depth/Unification) vs. Epistemic Likeliness (Probability)',
    whySmartLearnersFallForIt:
      'Everyday English uses "best explanation" and "most likely explanation" interchangeably.',
    exactDistinction:
      'Lipton warns that if "best" meant "most likely," IBE would reduce to "infer the most likely hypothesis is most likely" (a sterile tautology). Instead, scientists evaluate *loveliness* (causal precision, unification, scope) as a *guide* to *likeliness*.',
    primarySourceDisproof: 'Peter Lipton, Inference to the Best Explanation (2nd ed., 2004), Ch. 4 ("Loveliness and Likeliness").',
    quickDiagnosticTest: 'Ask: What makes IBE *non-circular* as an inductive guide?',
    argueToExposeIt: 'Show that a conspiracy theory ("bad luck + coincidences") might have high ad hoc fit while lacking causal *loveliness*.',
  },
  {
    id: 'dist-minimalist-means-deidealize',
    trapName: 'Minimalist Idealizations Are Always Meant to Be De-Idealized Back to Reality',
    subfield: 'confirmation-models',
    severity: 'Subtle',
    confusedPair: 'Galilean Tractability Idealization vs. Weisbergian Minimalist Causal-Core Idealization',
    whySmartLearnersFallForIt:
      'In physics class, students constantly add air resistance and friction back into simple models, assuming *all* idealizations work that way.',
    exactDistinction:
      'Weisberg (2007) distinguishes *Galilean* idealization (distort temporarily for mathematical tractability, intending to add complexity back) from *minimalist* idealization (permanently strip away extraneous details so *only core causal difference-makers* stand out, like Schelling\'s segregation grid).',
    primarySourceDisproof: 'Michael Weisberg, "Three Kinds of Idealization" (Journal of Philosophy 2007).',
    quickDiagnosticTest: 'Ask: Would adding 500 realistic housing-tax clauses make Schelling\'s core segregation insight *clearer* or *murkier*?',
    argueToExposeIt: 'Contrast a high-precision Boeing wing simulation (Galilean trajectory) with a minimalist Lotka–Volterra predator-prey diagram.',
  },
  {
    id: 'dist-robustness-is-empirical-proof',
    trapName: 'Levins–Weisberg Robustness Analysis Confirms Nature Without Empirical Observation',
    subfield: 'confirmation-models',
    severity: 'Lethal',
    confusedPair: 'Structural Independence From Specific Lies vs. Empirical Proof That the Core Exists in Nature',
    whySmartLearnersFallForIt:
      'Levins\'s poetic line "our truth is the intersection of independent lies" sounds like comparing models alone yields truth about reality.',
    exactDistinction:
      'As Orzack & Sober pressed and Weisberg clarified, comparing idealized models shows a theorem is *not an artifact of one simplification* ("if core causal structure C holds, robust theorem R follows")—empirical observation is still mandatory to establish that C actually obtains in nature.',
    primarySourceDisproof: 'Orzack & Sober (1993); Michael Weisberg, "Robustness Analysis" (Philosophy of Science 2006).',
    quickDiagnosticTest: 'Ask: If five models all assume Newtonian attraction with different air-drag tricks, can model-comparison alone prove gravity exists without looking at falling apples?',
    argueToExposeIt: 'Separate *robustness* (confirming core-to-theorem link) from *empirical testing* (confirming nature instantiates the core).',
  },
  {
    id: 'dist-constructive-empiricism-denies-electrons',
    trapName: 'Constructive Empiricism Claims Electrons Don\'t Exist or Are Mere Linguistic Fictions',
    subfield: 'realism-laws',
    severity: 'Classic',
    confusedPair: 'Principled Agnosticism + Literal Semantics vs. Eliminative Antirealism / Positivist Reductionism',
    whySmartLearnersFallForIt:
      'People assume "antirealist" means "believes unobservables are fake."',
    exactDistinction:
      'Van Fraassen explicitly defends **literal construal** of theoretical statements (sentences about electrons are literally true or false, not shorthand for meter readings) and adopts *agnosticism*: accepting a theory requires believing only its *empirical adequacy* across observables, neither affirming nor denying unobservables.',
    primarySourceDisproof: 'Bas C. van Fraassen, The Scientific Image (1980), Ch. 1–2.',
    quickDiagnosticTest: 'Ask: Does van Fraassen say "It is false that electrons exist," or "Belief in empirical adequacy is enough without committing to electrons"?',
    argueToExposeIt: 'Compare atheism ("false") vs. agnosticism ("withhold belief")—Constructive Empiricism is epistemic agnosticism.',
  },
  {
    id: 'dist-empirical-adequacy-only-past-data',
    trapName: 'Empirical Adequacy Means Matching Only the Data We Have Already Observed',
    subfield: 'realism-laws',
    severity: 'Lethal',
    confusedPair: 'Matching Past Sampled Observations vs. Truth Across *All* Observable Phenomena (Past, Present & Future)',
    whySmartLearnersFallForIt:
      'In ML, "empirical fit" usually means fitting the training/test set you collected.',
    exactDistinction:
      'Van Fraassen defines empirical adequacy broadly: a theory is empirically adequate iff what it says about *all* observable things and events in the universe—including unexamined galaxies, future eclipses, and deep-sea dinosaurs—is true. Thus constructive empiricism *still relies on induction over observables*!',
    primarySourceDisproof: 'Bas C. van Fraassen, The Scientific Image (1980), p. 12 & p. 64.',
    quickDiagnosticTest: 'Check: Could two theories match every past lab measurement yet disagree on an observable eclipse in 2099?',
    argueToExposeIt: 'Highlight that *observable* ≠ *already observed*! Unobserved observables still lie inside empirical adequacy.',
  },
  {
    id: 'dist-esr-equals-osr',
    trapName: 'Epistemic and Ontic Structural Realism Both Deny That Individual Objects Exist',
    subfield: 'realism-laws',
    severity: 'Subtle',
    confusedPair: 'Epistemic Humility About Intrinsic Natures (ESR) vs. Eliminative Structural Metaphysics (OSR)',
    whySmartLearnersFallForIt:
      'Both bear the label "Structural Realism" and descend from Worrall (1989).',
    exactDistinction:
      'Worrall\'s *Epistemic* Structural Realism (ESR) keeps individual unobservable objects in metaphysics while claiming we *only know* their relational mathematical structure; Ladyman & French\'s *Ontic* Structural Realism (OSR) makes a radical ontological claim that *relations/structures are fundamental* and individual objects dissolve or are derivative.',
    primarySourceDisproof: 'John Worrall (1989) vs. James Ladyman (1998) & Ladyman & Ross (2007).',
    quickDiagnosticTest: 'Ask: Is the prefix *Epistemic* ("what we can know") or *Ontic* ("what fundamentally exists")?',
    argueToExposeIt: 'Show how ESR walks into Newman\'s cardinality puzzle precisely because it leaves hidden non-structural objects sitting behind the relations.',
  },
  {
    id: 'dist-humean-mrl-calls-all-truths-laws',
    trapName: 'Humean Best-System Theory Treats Every True Regularity (Like Gold Spheres) as a Law',
    subfield: 'realism-laws',
    severity: 'Classic',
    confusedPair: 'Naive Constant-Conjunction Regularity Theory vs. Mill–Ramsey–Lewis Simplicity–Strength System',
    whySmartLearnersFallForIt:
      'Older "naive Humean regularity" accounts suffered from the gold-sphere problem, and students project that flaw onto David Lewis.',
    exactDistinction:
      'MRL Best-System Humeanism explicitly solves the accident-vs-law problem: adding "All gold spheres < 1 mile" as an axiom sacrifices *simplicity* for negligible *strength*, whereas U-235 critical-mass behavior follows deductively from simple nuclear axioms—so only the latter earns law status.',
    primarySourceDisproof: 'David Lewis, Counterfactuals (1973), §3.3.',
    quickDiagnosticTest: 'Ask: Would putting "no gold sphere > 1 mile" into the physics textbook simplify other laws or just bloat the axiom list?',
    argueToExposeIt: 'Always distinguish *naive regularity Humeanism* from *Mill–Ramsey–Lewis Best-System Humeanism*.',
  },
];
