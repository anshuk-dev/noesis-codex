import type { PhilosophySuite } from '../../types/philosophy';

const scienceExplanationCausation: PhilosophySuite = {
  id: 'science-explanation-causation',
  code: '17',
  title: 'Scientific Explanation, Causation & Explainability',
  subtitle: 'Covering Laws, Interventionism, Mechanisms, Understanding & Epistemic Opacity',
  group: 'Philosophy of Science & Explainability',
  guideWords: 'EXPLANATION — UNDERSTANDING',
  summary:
    'A rigorous mastery architecture spanning the philosophy of scientific explanation, causation, and modern AI/computational explainability—from Hempel and Oppenheim\'s Deductive-Nomological and Inductive-Statistical models, classic symmetry/irrelevance counterexamples, Salmon\'s Statistical Relevance and Causal-Mechanical processes, Dowe\'s Conserved Quantity theory, Kitcher\'s unificationism, and van Fraassen\'s erotetic pragmatics through Woodward\'s interventionism, Yablo–Craver proportionality, Pearl\'s structural causal models and do-calculus, Lewisian counterfactual preemption, Machamer–Darden–Craver mechanisms, Craver\'s mutual manipulability, and Lange/Kostić/Batterman non-causal explanation—culminating in de Regt\'s contextual understanding, Khalifa\'s explanationism, Elgin\'s non-factive epistemics, Humphreysian essential opacity, Creel\'s computational transparency, Marr\'s levels, and scale/intelligibility trade-offs.',
  primarySources: [
    'Carl G. Hempel & Paul Oppenheim, "Studies in the Logic of Explanation" (Philosophy of Science 1948)',
    'Carl G. Hempel, Aspects of Scientific Explanation and Other Essays in the Philosophy of Science (1965)',
    'Wesley C. Salmon, Statistical Explanation and Statistical Relevance (1971) & Scientific Explanation and the Causal Structure of the World (1984)',
    'Phil Dowe, Physical Causation (2000)',
    'Philip Kitcher, "Explanatory Unification" (Philosophy of Science 1981) & "Explanatory Unification and the Causal Structure of the World" (1989)',
    'Bas C. van Fraassen, The Scientific Image (1980), Chapter 5: "The Pragmatics of Explanation"',
    'James Woodward, Making Things Happen: A Theory of Causal Explanation (2003)',
    'Judea Pearl, Causality: Models, Reasoning, and Inference (2nd ed., 2009)',
    'David Lewis, "Causation" (Journal of Philosophy 1973) & "Causation as Influence" (2000)',
    'Peter Machamer, Lindley Darden & Carl F. Craver, "Thinking about Mechanisms" (Philosophy of Science 2000)',
    'Carl F. Craver, Explaining the Brain: Mechanisms and the Mosaic Unity of Neuroscience (2007)',
    'Marc Lange, Because Without Cause: Non-Causal Explanations in Science and Mathematics (2017)',
    'Henk W. de Regt, Understanding Scientific Understanding (2017)',
    'Catherine Z. Elgin, True Enough (2017)',
    'Paul Humphreys, Extending Ourselves (2004) & "The Philosophical Novelty of Computer Simulation Methods" (Synthese 2009)',
    'Kathleen A. Creel, "Transparency in Complex Computational Systems" (Philosophy of Science 2020)',
  ],
  etymologyLexicon: [
    {
      term: 'Explanans vs. Explanandum',
      transliteration: 'Latin ex- ("out") + planare ("to make flat/clear")',
      tradition: 'Logical Empiricism (Hempel & Oppenheim)',
      meaning:
        'In Hempel and Oppenheim\'s covering-law framework, the *explanans* is the set of sentences doing the explaining (general laws plus antecedent boundary conditions), whereas the *explanandum* is the sentence describing the phenomenon to be explained.',
      source: 'Hempel & Oppenheim, "Studies in the Logic of Explanation" (1948)',
      contrastTerm: 'Pragmatic Contrast Class (van Fraassen)',
      teachingCue: 'Memory hook: explan-ANS = the *answering* premises; explanand-UM = the phenomenon under question.',
    },
    {
      term: 'Nomic Expectability',
      transliteration: 'Greek nomos ("law")',
      tradition: 'Covering-Law Theory (Hempel)',
      meaning:
        'The core Hempelian idea that explaining an event consists in showing that, given relevant general laws and initial conditions, its occurrence was to be expected—either with deductive certainty (DN) or high inductive probability (IS).',
      source: 'Carl G. Hempel, Aspects of Scientific Explanation (1965)',
      contrastTerm: 'Ontic Causal Production / Difference-Making',
      teachingCue: 'Nomic expectability turns "Why did E happen?" into "Why was E predictable from laws?"—which is exactly why asymmetries like flagpole shadows break it.',
    },
    {
      term: 'Ideal Intervention',
      transliteration: 'Surgical exogenous manipulation I on X with respect to Y',
      tradition: 'Interventionist Theory of Causation (Woodward)',
      meaning:
        'A hypothetical or experimental change I to variable X that sets X\'s value directly, breaks all other causal arrows normally entering X, is uncorrelated with other causes of Y, and affects Y *only* through X.',
      source: 'James Woodward, Making Things Happen (2003)',
      contrastTerm: 'Passive Observational Conditioning P(Y | X)',
      teachingCue: 'Think of a razor-sharp surgical clamp on X: if Y still wiggles when you wiggle X cleanly, X causes Y; if you tilt a barometer needle and no storm appears, barometer does not cause storms.',
    },
    {
      term: 'Entity and Activity',
      transliteration: 'Machamer–Darden–Craver (MDC) Dualism',
      tradition: 'New Mechanist Philosophy of Science',
      meaning:
        'The two irreducible ontological pillars of a mechanism: *entities* are the things/parts carrying properties and spatial organization (channels, enzymes, neurons), while *activities* are the dynamic producers of change (binding, phosphorylating, depolarizing).',
      source: 'Machamer, Darden & Craver, "Thinking about Mechanisms" (2000)',
      contrastTerm: 'Pure Substantivalist Law-Plus-State Ontology',
      teachingCue: 'Nouns without verbs sit frozen; verbs without nouns float in thin air. Mechanisms need organized entities *performing* activities.',
    },
    {
      term: 'Mutual Manipulability',
      transliteration: 'Bidirectional Top-Down & Bottom-Up Constitutive Test',
      tradition: 'Mechanistic Neurophilosophy (Craver)',
      meaning:
        'Craver\'s criterion for constitutive (part-whole) relevance: entity/activity X at a lower level is a genuine constitutive component of system behavior S at a higher level iff an ideal intervention on X changes S (bottom-up) AND an ideal intervention on S changes X (top-down).',
      source: 'Carl F. Craver, Explaining the Brain (2007)',
      contrastTerm: 'Unidirectional Etiological Causation',
      teachingCue: 'Etiological causes point *forward in time* from A to B; constitutive parts live *inside* S and respond in both directions.',
    },
    {
      term: 'Intelligibility',
      transliteration: 'Pragmatic Theory-Use Skill (de Regt)',
      tradition: 'Contextual Theory of Scientific Understanding',
      meaning:
        'In Henk de Regt\'s framework, intelligibility is not an intrinsic psychological glow or visual picture; it is the value scientists attribute to the cluster of qualities of a theory that enable competent users to recognize qualitatively characteristic consequences without performing exact calculations.',
      source: 'Henk W. de Regt, Understanding Scientific Understanding (2017)',
      contrastTerm: 'Strict Mandatory Visualizability',
      teachingCue: 'Feynman diagrams and Hamiltonian operator intuition can make quantum theory intelligible without literal billiard-ball pictures.',
    },
    {
      term: 'Essential Epistemic Opacity',
      transliteration: 'Humphreysian Cognitive Non-Surveyability',
      tradition: 'Philosophy of Computational Science',
      meaning:
        'A computational or inferential process is *essentially* epistemically opaque when human cognitive speed and working-memory limits make it impossible in principle for any human agent to check every epistemically relevant step linking inputs to outputs.',
      source: 'Paul Humphreys, "The Philosophical Novelty of Computer Simulation Methods" (2009)',
      contrastTerm: 'Legal/Proprietary Black-Box Secrecy',
      teachingCue: 'Even if you open-source every line of code and weight tensor, billions of coupled nonlinear steps remain essentially opaque to naked human survey.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Foundations: Covering Laws, Flagpole Asymmetry, Interventions & Intelligibility',
      competency:
        'Distinguish explanans from explanandum in Hempel\'s DN model, explain why shadows, barometers, and birth-control pills break covering-law sufficiency, define Woodwardian ideal interventions vs. correlations, outline MDC entities/activities, and separate de Regt\'s intelligibility from mandatory visualization.',
      diagnosticCheck:
        'Can explain why deducing flagpole height from shadow length satisfies DN syntax yet fails genuine explanation, and how intervening on the shadow vs. the pole exposes causal direction.',
    },
    {
      tier: 'Intermediate',
      focus: 'Statistical Relevance, Unification, Pearl\'s SCMs, Elgin\'s Idealizations & Opacity',
      competency:
        'Contrast Hempel\'s IS model and Maximal Specificity with Salmon\'s Statistical Relevance and Kitcher\'s unificationist argument patterns; apply van Fraassen\'s contrast classes P_k; navigate Pearl\'s do-calculus vs. Lewisian counterfactuals; articulate Craver\'s constitutive vs. etiological levels; and defend Elgin\'s non-factive "true enough" models alongside Humphreys\' opacity.',
      diagnosticCheck:
        'Can compare how Salmon handles syphilis/paresis via homogeneous reference classes, how do(X = x) differs from P(Y | X = x), and why an idealized frictionless model yields scientific understanding despite literal falsity.',
    },
    {
      tier: 'Advanced',
      focus: 'Proportionality, Mutual Manipulability, Non-Causal Constraints & Creel\'s Transparency',
      competency:
        'Evaluate Yablo–Craver causal proportionality, Lewisian late preemption and overdetermination, Craver\'s mutual manipulability criterion, Lange\'s modal constraint hierarchy (*Because Without Cause*), Kostić/Huneman topological explanations, Khalifa\'s explanationism vs. Wilkenfeld\'s representational manipulability, and Creel\'s functional/structural/run transparency.',
      diagnosticCheck:
        'Can diagnose why "pecking at scarlet" violates proportionality, why Königsberg bridge impossibilities outrank contingent causal laws modally, and why a model can be functionally transparent yet run-opaque.',
    },
    {
      tier: 'Expert',
      focus: '2024–2026 Frontiers: Fat-Handedness, RG Universality, Causal Abstraction & AI Opacity',
      competency:
        'Critique Baumgartner\'s fat-handedness objection to mutual manipulability, Batterman\'s renormalization-group anti-reductionism across scales, Strevens\' kairetic difference-making, Geiger–Rubenstein causal abstraction in mechanistic interpretability, Sullivan\'s link uncertainty vs. Durán–Pozzi\'s computational reliabilism, and depth-vs.-intelligibility trade-offs in foundation-model science.',
      diagnosticCheck:
        'Can adjudicate when top-down interventions in brain or neural-network abstractions violate surgical independence, and synthesize causal abstraction with Creelian transparency and link uncertainty.',
    },
  ],
  coreConcepts: [
    // --- SUBFIELD 1: covering-law-unification (4 concepts) ---
    {
      id: 'dn-covering-law-model',
      name: 'Hempel–Oppenheim Deductive-Nomological (DN) Model',
      tier: 'Basic',
      subfield: 'covering-law-unification',
      plainEnglishIntro:
        'To explain a singular event on the classic Deductive-Nomological (DN) picture, you show that it had to happen by logically deducing it from at least one genuine law of nature plus specific background facts.',
      definition:
        'An explanation is a valid deductive argument whose *explanans* contains at least one universal law of nature essential to the derivation alongside true antecedent conditions, and whose *explanandum* follows logically from them and describes an empirical phenomenon.',
      intuitiveAnalogy:
        'Like a courtroom alibi locked tight by physics: "All unsupported lead objects near Earth accelerate at 9.8 m/s^2 (Law) + I dropped the wrench from the roof (Condition) => therefore the wrench hit the pavement (Explanandum)."',
      mechanism:
        'Hempel and Oppenheim (1948) specify three logical conditions of adequacy—(R1) the explanandum must be a logical consequence of the explanans, (R2) the explanans must contain general laws actually required for the derivation, and (R3) the explanans must have empirical content—plus one empirical condition: (R4) the sentences constituting the explanans must be true. Notice the structural symmetry between explanation and prediction: an explanation deduces an already-known event, whereas a prediction uses the same nomic schema before observation.',
      nuanceAndEdgeCases:
        'Because DN relies solely on *truth*, *laws*, and *deductive entailment*, it famously struggles to distinguish genuine laws from accidental generalizations ("All coins in my pocket are copper"), cannot handle probabilistic laws directly, and permits reverse derivations (inferring cause from effect) whenever laws are biconditional or time-symmetric.',
      argueAndTeachPlaybook:
        'Always grant DN\'s brilliance first: it purged mysterious "vital forces" from science by demanding testable laws and deductive rigor. Then drop the hammer with asymmetry (flagpole shadow) and irrelevance (birth-control pills) to show why deductive validity is neither necessary nor sufficient for explanation.',
      researchFrontierGap:
        'Contemporary philosophy of science revisits covering-law ideals in debates over whether foundation-model scaling laws or neural ODEs furnish "nomic" compression without mechanistic insight, and whether Strevens\' kairetic framework salvages a causalized covering-law core.',
      linkedConceptIds: ['is-maximal-specificity', 'dn-asymmetry-irrelevance-counterexamples', 'nomic-expectability-adequacy'],
      linkedSuiteIds: ['science-methods-realism', 'xai-epistemology-philosophy'],
      primarySource: 'Carl G. Hempel & Paul Oppenheim, "Studies in the Logic of Explanation" (1948)',
      recallAnchor: 'DN = Deductive argument + essential Universal Law + True Initial Conditions = Nomic Expectability.',
    },
    {
      id: 'is-maximal-specificity',
      name: 'Inductive-Statistical (IS) Model & Maximal Specificity',
      tier: 'Intermediate',
      subfield: 'covering-law-unification',
      plainEnglishIntro:
        'When science only has probabilistic laws—like "Most strep infections clear after penicillin"—Hempel adapted his covering-law recipe so the premises make the outcome *highly probable* rather than 100% logically certain.',
      definition:
        'An Inductive-Statistical (IS) explanation subsumes an event under at least one statistical law and antecedent conditions such that the explanans confers a *high inductive probability* (close to 1) on the explanandum, constrained by the Requirement of Maximal Specificity (RMS) relative to the explainer\'s total knowledge state K.',
      intuitiveAnalogy:
        'Checking a patient\'s chart before saying "Penicillin probably cured John": if you secretly know John caught a penicillin-resistant strain, citing the general 90% cure rate cheats by hiding relevant background knowledge.',
      mechanism:
        'Unlike DN deduction, IS arguments are *inductive* and non-monotonic: adding new true premises can destroy the high probability. To stop competing reference classes from licensing contradictory explanations ("John recovers with probability 0.9" vs. "John has resistant strain so probability 0.05"), Hempel imposed the Requirement of Maximal Specificity (RMS): the reference class used in the statistical law must be the narrowest class known in total knowledge base K that makes a difference to the probability.',
      nuanceAndEdgeCases:
        'Two famous flaws remain: (1) Epistemic Relativity—unlike DN, IS explanations depend on what an epistemic community happens to know (K), making explanation agent-relative; and (2) High-Probability Fetish—low-probability outcomes (like contracting paresis from untreated syphilis, ~25%) are ruled inexplicable in principle despite having clear causal explanations.',
      argueAndTeachPlaybook:
        'Contrast RMS with Salmon\'s Statistical Relevance (SR) model: Hempel demands the *narrowest known* class *and* high probability (>0.5), whereas Salmon drops high probability altogether and asks only whether a factor *changes* the probability inside an objectively homogeneous partition.',
      researchFrontierGap:
        'In 2024–2026 explainable AI and clinical risk prediction, the reference-class problem returns acutely when calibrated ML classifiers yield conflicting individualized probabilities depending on which protected or clinical covariates are conditioned upon.',
      linkedConceptIds: ['dn-covering-law-model', 'syphilis-paresis-low-probability', 'salmon-statistical-relevance'],
      linkedSuiteIds: ['science-methods-realism'],
      primarySource: 'Carl G. Hempel, Aspects of Scientific Explanation (1965)',
      recallAnchor: 'IS = High probability + double-bar inductive inference + RMS (narrowest class in K).',
    },
    {
      id: 'dn-asymmetry-irrelevance-counterexamples',
      name: 'Classic Covering-Law Counterexamples (Flagpole, Pills, Hexed Salt, Barometer)',
      tier: 'Basic',
      subfield: 'covering-law-unification',
      plainEnglishIntro:
        'A handful of deceptively simple stories—shadows measuring poles, men taking birth-control pills, and hexed table salt—shattered the covering-law consensus by proving you can validly deduce a fact from laws without explaining *why* it happened.',
      definition:
        'The canonical battery of cases demonstrating that DN sufficiency fails whenever deductive derivability runs counter to causal direction (Flagpole/Shadow, Barometer/Storm) or exploits causally inert generalizations (John Jones\'s birth-control pills, Salmon\'s hexed salt).',
      intuitiveAnalogy:
        'You can deduce that a storm is coming from a falling barometer needle, and you can deduce a flagpole\'s height from its afternoon shadow—but smashing the barometer will not stop the rain, and trimming the shadow will not shrink the flagpole.',
      mechanism:
        'Each counterexample targets a distinct blind spot of Hempel\'s logic: (1) Bromberger\'s Flagpole/Shadow shows *explanatory asymmetry*: optical laws deduce shadow length from pole height AND pole height from shadow length, yet only the pole explains the shadow; (2) Barometer/Storm exposes *common-cause symmetry*: atmospheric pressure drop causes both barometer drop and storm; (3) Salmon\'s John Jones case shows *explanatory irrelevance*: "All males who take birth-control pills fail to get pregnant" is true and lawlike-looking, yet explains nothing about why Jones isn\'t pregnant; (4) Kyburg\'s Hexed Salt dissolves after a spell because "All hexed salt dissolves in water" is true, yet the hex is causally idle.',
      nuanceAndEdgeCases:
        'Defenders tried syntactic fixes—demanding "purely qualitative predicates" or "causal laws" inside DN—but isolating which laws are "causal" without circularity forced the field directly toward causal-mechanical, interventionist, and unificationist theories.',
      argueAndTeachPlaybook:
        'Teach these four as surgical scalpels, not trivia: Flagpole = directionality failure; Barometer = common-cause confounder; Pills/Hexed Salt = irrelevant true conjuncts sneaking into deductive premises.',
      researchFrontierGap:
        'Modern ML spurious-correlation failures (e.g., classifying pneumonia via hospital X-ray watermark tokens or melanoma via surgical ruler markings) are structural reincarnations of the Barometer and Hexed-Salt problem inside high-dimensional predictive models.',
      linkedConceptIds: ['dn-covering-law-model', 'woodward-interventionism', 'salmon-statistical-relevance'],
      linkedSuiteIds: ['xai-epistemology-philosophy', 'ai-foundation-interpretability'],
      primarySource: 'Sylvain Bromberger (1966); Wesley Salmon, Statistical Explanation (1971)',
      recallAnchor: 'Flagpole (asymmetry), Barometer (common cause), Pills & Hexed Salt (explanatory irrelevance).',
    },
    {
      id: 'erotetic-pragmatics-van-fraassen',
      name: 'van Fraassen\'s Erotetic Pragmatics of Explanation',
      tier: 'Intermediate',
      subfield: 'covering-law-unification',
      plainEnglishIntro:
        'Bas van Fraassen argued there is no single context-free answer to "Why did X happen?"—every explanation is an answer to a specific *why-question* shaped by what alternatives the questioner finds surprising and what kind of relevance they care about.',
      definition:
        'The pragmatic theory treating an explanation not as a purely syntactic argument or ontic relation alone, but as a context-dependent answer to a why-question formalized as a triple Q = (P_k, X, R), where P_k is the topic, X = {P_1, ..., P_k, ...} is the contrast class, and R is the relevance relation.',
      intuitiveAnalogy:
        'When Willie Sutton was asked "Why do you rob banks?", he answered "That\'s where the money is"—he picked the contrast class {banks vs. post offices}, while the priest meant {robbing vs. honest work}!',
      mechanism:
        'For van Fraassen (1980), an explanation "Because A" works only relative to context: (1) P_k must be true and the other members of contrast class X false; (2) A must bear the contextually specified relevance relation R to (P_k, X); and (3) A must favor P_k over alternatives in X relative to background information K. Even Bromberger\'s flagpole asymmetry dissolves pragmatically: normally R tracks height-causes-shadow, yet in a special context where a tower was built specifically to cast a 50-foot shadow at noon on the king\'s sundial, the shadow-plan *can* explain the tower\'s height.',
      nuanceAndEdgeCases:
        'Kitcher and Salmon famously objected (the "anything goes" critique): if any arbitrary relevance relation R counts, astrology could become explanatory relative to a strange R! Van Fraassenians reply that R is constrained by scientific practice and background knowledge, though critics argue extra objective constraints on R are still needed.',
      argueAndTeachPlaybook:
        'Show how van Fraassen\'s contrast class X directly anticipates Tim Miller\'s foundational XAI insight (2019): humans almost never ask "Why P?", they ask "Why P *rather than* Q?"—meaning XAI counterfactuals are formalized contrast classes!',
      researchFrontierGap:
        '2024–2026 human-centered XAI integrates erotetic pragmatics with LLM dialogue interfaces, testing how interactive contrast-class negotiation prevents explanation overload without enabling manipulative cherry-picking of R.',
      linkedConceptIds: ['dn-asymmetry-irrelevance-counterexamples', 'kitcher-unificationism-stringency', 'khalifa-explanationism-understanding'],
      linkedSuiteIds: ['xai-epistemology-philosophy', 'science-methods-realism'],
      primarySource: 'Bas C. van Fraassen, The Scientific Image (1980), Ch. 5',
      recallAnchor: 'Why-question triple Q = (P_k topic, X contrast class, R relevance relation); contrast explains context.',
    },

    // --- SUBFIELD 2: causal-mechanistic (4 concepts) ---
    {
      id: 'woodward-interventionism',
      name: 'Woodward\'s Interventionism & Invariance Under Interventions',
      tier: 'Basic',
      subfield: 'causal-mechanistic',
      plainEnglishIntro:
        'James Woodward flips Hume on his head: instead of hunting for bare statistical regularities, ask "What happens to Y if I reach in and wiggle X cleanly?"—a relationship is explanatory when it stays stable under such surgical interventions.',
      definition:
        'A manipulationist theory of causation and explanation holding that X is a cause of Y (and explains Y) iff there is a possible *ideal intervention* I on X that changes the value (or probability distribution) of Y, and a generalization is explanatory iff it remains *invariant* across a range of interventions.',
      intuitiveAnalogy:
        'Two gears meshed together vs. two synchronized clocks on a wall: grab Gear A and spin it, Gear B spins (invariant under intervention). Grab Clock A\'s minute hand and spin it, Clock B ignores you (non-invariant correlation).',
      mechanism:
        'Woodward (2003) defines an ideal intervention I on X with respect to Y through strict graph-theoretic conditions: I fixes X, overrides X\'s usual upstream causes (arrow-breaking), has no independent causal path to Y except through X, and is statistically independent of other causes of Y. Crucially, interventions need not be humanly doable today (e.g., changing the Moon\'s orbit); they must only be well-defined and physically/conceptually coherent in the structural equations. Invariance is graded: an economic rule or biological scaling law need not be exceptionless like Newton\'s laws—as long as it holds across *some* range of interventions, it explains.',
      nuanceAndEdgeCases:
        'Critics ask whether defining "ideal intervention" already presupposes causal notions ("path to Y", "changes X"), risking non-reductive circularity. Woodward cheerfully embraces *non-reductivism*: interventionism illuminates causation and explanation by connecting them systematically to manipulation, counterfactuals, and invariance without pretending to reduce "cause" to non-causal physics.',
      argueAndTeachPlaybook:
        'Use Woodward to resolve Hempel\'s nightmares in one clean sweep: intervening on the flagpole changes the shadow (explanatory), while intervening on the shadow leaves the flagpole untouched (non-explanatory). Then note why invariance rescues special-science laws (biology, economics) that lack universal exceptionless scope.',
      researchFrontierGap:
        'Frontline ML interpretability adapts Woodwardian invariance to *causal scrubbing* and *activation patching* in transformers, testing whether candidate internal circuits remain invariant across out-of-distribution interventions rather than brittle prompt templates.',
      linkedConceptIds: ['pearl-scm-do-calculus', 'yablo-craver-proportionality', 'craver-mutual-manipulability'],
      linkedSuiteIds: ['ai-foundation-interpretability', 'neuro-reduction-mechanisms'],
      primarySource: 'James Woodward, Making Things Happen: A Theory of Causal Explanation (2003)',
      recallAnchor: 'Woodward: Causation = difference under surgical Ideal Intervention I; Lawfulness = Invariance under I.',
    },
    {
      id: 'pearl-scm-do-calculus',
      name: 'Pearl\'s Structural Causal Models (SCMs) & do-Calculus',
      tier: 'Intermediate',
      subfield: 'causal-mechanistic',
      plainEnglishIntro:
        'Judea Pearl gave causal philosophy exact mathematical machinery: seeing X (`P(Y | X = x)`) is passive observation, whereas *doing* X (`P(Y | do(X = x))`) amputates X\'s upstream causes in a causal graph to compute genuine intervention effects.',
      definition:
        'A formal framework representing causal systems as a triple M = (U, V, F) of exogenous variables U, endogenous variables V, and structural equations F (visualized as a DAG), paired with the *do*-operator and three inference rules (*do*-calculus) that determine when interventional and counterfactual distributions are identifiable from observational data.',
      intuitiveAnalogy:
        'Observing `P(Wet Sidewalk | Sprinklers On)` mixes weather effects with plumbing; `do(Sprinklers = On)` reaches into the causal diagram, erases the "Season/Rain -> Sprinklers" arrow, and watches only what flows downstream.',
      mechanism:
        'Pearl organizes causal reasoning into the three-rung *Ladder of Causation*: Rung 1 (Association: `P(Y | X)`, pure curve-fitting/deep learning on passive data); Rung 2 (Intervention: `P(Y | do(X = x))`, achieved via graph surgery replacing X\'s structural equation `f_X` with constant `x`); and Rung 3 (Counterfactuals: `P(Y_x | X = x\', Y = y\')`, requiring abduction of latent U, action `do(X = x)`, and prediction). With back-door/front-door criteria and *do*-calculus, scientists know mathematically when Rung 2 can be computed from Rung 1 plus a causal DAG.',
      nuanceAndEdgeCases:
        'Pearl\'s framework assumes modularity (you can overwrite one structural equation `f_X` without shattering the rest of F), acyclicity in standard DAGs (feedback loops require dynamic/equilibrium extensions), and a specified causal graph upfront—meaning *do*-calculus cannot pull causes out of raw data without structural assumptions.',
      argueAndTeachPlaybook:
        'Pair Pearl with Woodward: Woodward supplies the philosophical analysis of intervention and explanatory invariance; Pearl supplies the formal DAG algebra (`do`-operator, back-door adjustment, counterfactual abduction) powering modern econometrics, epidemiology, and causal AI.',
      researchFrontierGap:
        '2024–2026 causal representation learning (Schölkopf, Bengio) struggles with mapping unstructured high-dimensional pixels or transformer activations onto identifiable SCM variables (`V`) without violating modularity.',
      linkedConceptIds: ['woodward-interventionism', 'lewis-counterfactual-preemption', 'causal-abstraction-geiger-rubenstein'],
      linkedSuiteIds: ['ai-foundation-interpretability', 'xai-epistemology-philosophy'],
      primarySource: 'Judea Pearl, Causality: Models, Reasoning, and Inference (2009)',
      recallAnchor: 'Ladder: See P(Y|X) -> Do P(Y|do(X)) via graph surgery -> Imagine counterfactual P(Y_x | x\', y\').',
    },
    {
      id: 'mdc-mechanisms-activities',
      name: 'Machamer–Darden–Craver (MDC) Mechanistic Explanation',
      tier: 'Basic',
      subfield: 'causal-mechanistic',
      plainEnglishIntro:
        'Biologists and neuroscientists rarely cite universal laws like Newton\'s; instead, they explain by sketching a *mechanism*—showing how organized parts physically push, bind, fire, and transform from start conditions to a terminal result.',
      definition:
        'The New Mechanist thesis (Machamer, Darden & Craver 2000) that mechanisms are entities and activities organized such that they are productive of regular changes from start or set-up to finish or termination conditions.',
      intuitiveAnalogy:
        'Explaining chemical neurotransmission isn\'t quoting a universal equation—it\'s tracing voltage-gated calcium channels (entities) opening (activity), vesicles fusing, and neurotransmitters binding receptors from action potential arrival to postsynaptic depolarization.',
      mechanism:
        'MDC reject reducing mechanisms either to bare substances (entities without activities) or disembodied processes (activities without entities). Explanation requires *productive continuity*: no mysterious black-box gaps between stages. Early incomplete hypotheses are *mechanism sketches* containing placeholder filler terms ("activates", "inhibits", "somehow triggers"); mature science fills in those black boxes into concrete *mechanism schemas* (abstracted across instantiations) and fully instantiated descriptions.',
      nuanceAndEdgeCases:
        'How does MDC handle feedback cycles or continuous equilibrium homeostasis (e.g., circadian clocks or Krebs cycle) where "start" and "termination" conditions blur? Bechtel and Abrahamsen emphasize *dynamic mechanistic explanation* using differential equations and cyclic orchestration rather than linear start-to-finish pipelines.',
      argueAndTeachPlaybook:
        'Use MDC to show why biology and cognitive neuroscience look nothing like Hempel\'s physics-centric DN ideal: explanatory power comes from *spatial, temporal, and active organization* across nested levels, not exceptionless universal laws.',
      researchFrontierGap:
        'Mechanistic interpretability in AI borrows MDC\'s vocabulary ("circuits", "induction heads") yet confronts whether transformer attention-MLP subgraphs exhibit genuine *productive continuity* or merely distributed linear approximations across superposition.',
      linkedConceptIds: ['craver-mutual-manipulability', 'bechtel-dynamic-mechanisms', 'woodward-interventionism'],
      linkedSuiteIds: ['neuro-reduction-mechanisms', 'ai-foundation-interpretability'],
      primarySource: 'Peter Machamer, Lindley Darden & Carl F. Craver, "Thinking about Mechanisms" (2000)',
      recallAnchor: 'MDC = Entities + Activities + Organization -> Productive Continuity from Start to Termination.',
    },
    {
      id: 'craver-mutual-manipulability',
      name: 'Craver\'s Mutual Manipulability & Constitutive Levels',
      tier: 'Advanced',
      subfield: 'causal-mechanistic',
      plainEnglishIntro:
        'Inside a brain or machine, how do we tell whether a tiny part *constitutes* a whole-system ability (like NMDA receptors inside spatial memory) versus just sitting nearby as an accidental bystander or upstream trigger?',
      definition:
        'Carl Craver\'s (2007) interventionist criterion for *constitutive mechanistic relevance* across hierarchical levels: lower-level entity/activity X (phi-ing) is constitutively relevant to higher-level phenomenon S (psi-ing) iff (1) X is a spatiotemporal part of S, (2) intervening bottom-up on X changes S, and (3) intervening top-down on S changes X.',
      intuitiveAnalogy:
        'To check if a specific spark plug is *part of* an engine\'s running cycle (not a hood ornament or exhaust smoke): pull the spark plug and the engine misfires (bottom-up); rev the engine on the dyno and that spark plug\'s firing rate climbs (top-down).',
      mechanism:
        'Craver separates *etiological* explanation (diachronic: event A causes later event B) from *constitutive* explanation (synchronic/interlevel: organized components X1...Xn together *make up* system behavior S). In neuroscience (e.g., spatial memory in Morris water maze vs. hippocampal LTP), bottom-up knockout/pharmacology of NMDA receptors impairs spatial navigation, while top-down spatial learning tasks induce LTP inside CA1—establishing mutual manipulability across levels of a single spatial-memory mechanism.',
      nuanceAndEdgeCases:
        'Michael Baumgartner raised the lethal *fat-handedness objection*: because S *supervenes* on its parts X, any top-down intervention on S must physically wiggle some lower-level base, risking simultaneous violation of Woodward\'s surgical arrow-breaking independence! Craver, Krickel, and Gebharter later refined MM using *mutual manipulability of non-supervening temporal/hybrid variants* or common-cause/interventionist decouplings.',
      argueAndTeachPlaybook:
        'Always contrast *diachronic causal arrows* (A -> B across time) with *interlevel constitutive brackets* (parts making up the whole). Remind learners that mutual manipulability is *not* mysterious "downward causation" between independent substances—it is testing part-whole membership via two-way experimental access.',
      researchFrontierGap:
        'In 2024–2026 cognitive neuroscience and mechanistic AI interpretability, Baumgartner\'s fat-handedness problem re-emerges when clamping high-level behavioral personas or SAE latents inevitably perturbs entangled downstream residual directions.',
      linkedConceptIds: ['mdc-mechanisms-activities', 'woodward-interventionism', 'baumgartner-fat-handedness-craver'],
      linkedSuiteIds: ['neuro-reduction-mechanisms', 'mind-metaphysics-dualism'],
      primarySource: 'Carl F. Craver, Explaining the Brain (2007)',
      recallAnchor: 'Constitutive part-whole = Spatiotemporal containment + Bottom-Up (X -> S) + Top-Down (S -> X).',
    },

    // --- SUBFIELD 3: understanding-explainability (4 concepts) ---
    {
      id: 'de-regt-contextual-understanding',
      name: 'De Regt\'s Contextual Theory of Scientific Understanding',
      tier: 'Basic',
      subfield: 'understanding-explainability',
      plainEnglishIntro:
        'Traditional philosophers dismissed "understanding" as a fuzzy warm feeling in a scientist\'s head. Henk de Regt showed it is actually a testable practical *skill*: being able to use a theory to anticipate how a system behaves qualitatively without grinding through giant equations.',
      definition:
        'Henk de Regt\'s (2017) pragmatic account holding that a phenomenon P is scientifically understood iff an *intelligible* theory T explains P, where T is intelligible to scientist/community C iff C can recognize qualitatively characteristic consequences of T without performing exact calculations.',
      intuitiveAnalogy:
        'An experienced pilot doesn\'t integrate Navier–Stokes equations mid-flight—they feel how pitch and airspeed trade lift qualitatively. Likewise, a physicist who reads Feynman diagrams or phase portraits understands without solving every integral.',
      mechanism:
        'De Regt separates *subjective feeling of understanding* (which Hempel rightly distrusted as an "Aha!" illusion) from *objective pragmatic understanding* anchored by Criterion of Intelligibility (CIT). Crucially, intelligibility is *relational and contextual*: it depends on (a) qualities of the theory/model (symmetry, conservation, diagrammatic form), (b) the cognitive skills/tools trained into a scientific community (matrix mechanics vs. wave mechanics in 1920s quantum physics), and (c) the domain. Thus, visualization is merely *one* contingent tool among many—never a mandatory prerequisite.',
      nuanceAndEdgeCases:
        'Is de Regt\'s theory *too* permissive if a community trains itself to manipulate an empirically adequate yet deeply false predictive tool? Critics like Kareem Khalifa object that genuine scientific understanding must track true explanations rather than mere pragmatic fluency with any predictive instrument.',
      argueAndTeachPlaybook:
        'Use the 1925–1926 Schrödinger vs. Heisenberg quantum debate as your killer historical example: Schrödinger demanded visualizable continuous waves, whereas Dirac/Born/Heisenberg achieved genuine intelligibility through algebraic operators and symmetry tools.',
      researchFrontierGap:
        '2024–2026 philosophy of AI-assisted science asks whether scientists gain genuine de Regt *skill-based intelligibility* from AlphaFold or climate foundation models when they rely on automated model outputs without knowing qualitative theory dynamics.',
      linkedConceptIds: ['khalifa-explanationism-understanding', 'elgin-nonfactive-true-enough', 'explanatory-depth-vs-intelligibility'],
      linkedSuiteIds: ['science-methods-realism', 'xai-epistemology-philosophy'],
      primarySource: 'Henk W. de Regt, Understanding Scientific Understanding (2017)',
      recallAnchor: 'De Regt: Understanding = Skill to spot qualitative consequences without exact math; Visualization optional.',
    },
    {
      id: 'elgin-nonfactive-true-enough',
      name: 'Elgin\'s Non-Factive Epistemology & Felicitous Falsehoods',
      tier: 'Intermediate',
      subfield: 'understanding-explainability',
      plainEnglishIntro:
        'Strict epistemology says you can only know or understand what is literally true. Catherine Elgin disagrees: physics, economics, and biology run on *deliberate falsehoods*—ideal gases, frictionless planes, infinite populations—that clarify deep patterns precisely by distorting reality.',
      definition:
        'Catherine Elgin\'s (2017) holist, non-factive epistemology arguing that scientific understanding is a cognitive achievement of *exemplification* and coherent fit within a system of thought, such that idealized, literally false models ("felicitous falsehoods") are *true enough* to advance genuine understanding.',
      intuitiveAnalogy:
        'A subway map is geometrically false—stations aren\'t evenly spaced on straight 45-degree lines! Yet making the map photo-realistic would wreck your commute. Distorting distances *exemplifies* the topological connections that actually matter.',
      mechanism:
        'Under *factive* theories (like strict Khalifa or Trout), every false idealization must be treated merely as a ladder to throw away or a disguised truth. Elgin shows via the Ideal Gas Law (`PV = nRT` assumes zero-volume point molecules with zero intermolecular attraction), Hardy–Weinberg infinite populations, and Schelling\'s checkerboard segregation model that false assumptions actively *exemplify* real structural dependencies by screening off distracting noise. They are epistemically responsible so long as they function within a reflective equilibrium where users know their scope of distortion.',
      nuanceAndEdgeCases:
        'Factivists (Khalifa, Lawler) counter-attack via *de-idealization* or *veridical surrogates*: perhaps what you actually understand isn\'t the false sentence "gas molecules have zero volume," but the *true* counterfactual claim "in the low-pressure limit, pressure scales inversely with volume"! Elgin replies that this paraphrase misses how holistic idealized models guide inference directly.',
      argueAndTeachPlaybook:
        'Always pair Elgin\'s subway map or Ideal Gas Law with the guardrail against anything-goes relativism: *felicitous falsehoods* are NOT arbitrary fictions—they must *exemplify* genuine features of the target system and pass reflective-equilibrium checks.',
      researchFrontierGap:
        'In XAI and LLM interpretability, post-hoc surrogate models (like local linear LIME fits or simplified Sparse Autoencoder concepts) can be read as Elginian *felicitous falsehoods*: literally inaccurate globally, yet epistemically valuable if their local domain of fidelity is strictly policed.',
      linkedConceptIds: ['khalifa-explanationism-understanding', 'de-regt-contextual-understanding', 'posthoc-surrogates-vs-causal-faithfulness'],
      linkedSuiteIds: ['science-methods-realism', 'xai-epistemology-philosophy'],
      primarySource: 'Catherine Z. Elgin, True Enough (2017)',
      recallAnchor: 'Elgin: Felicitous falsehoods (Ideal Gas, subway map) yield non-factive understanding by exemplifying key structure.',
    },
    {
      id: 'humphreys-epistemic-opacity',
      name: 'Humphreys\' Epistemic Opacity & Essential Epistemic Opacity',
      tier: 'Intermediate',
      subfield: 'understanding-explainability',
      plainEnglishIntro:
        'A computer simulation or neural net doesn\'t hide secrets out of corporate malice—even if you print every single line of code and weight, no human brain can trace billions of fast math steps fast enough to verify how the answer emerged.',
      definition:
        'Paul Humphreys\' (2004, 2009) distinction between *relative epistemic opacity* (agent X at time t does not know all epistemically relevant elements of process P) and *essential epistemic opacity* (it is impossible in principle for any human agent, given biological cognitive speed and capacity limits, to survey all relevant steps of P).',
      intuitiveAnalogy:
        'Watching a hundred thousand dominoes fall in slow motion vs. watching a million-core climate or deep-learning simulation run ten quadrillion operations: even with glass walls around the server, human working memory cannot follow the relay.',
      mechanism:
        'Humphreys argues computational science broke the classic *anthropocentric epistemology* assuming human minds are the universal measure of justification. Essential epistemic opacity arises from two sources: (1) *speed/volume* (trillions of coupled arithmetic steps per second) and (2) *analytic intractability* (numerical solvers replacing closed-form mathematical proofs). Crucially, open-source transparency of weights and Python code eliminates *proprietary* secrecy, yet leaves *essential epistemic opacity* completely intact.',
      nuanceAndEdgeCases:
        'Does essential opacity doom scientific justification? Not automatically: Humphreys, Durán, and Formanek note that scientists bridge opacity via *epistemic enhancers* (robustness checks across discretizations, physical conservation audits, empirical calibration, and modular sub-tests) without needing step-by-step human surveyability.',
      argueAndTeachPlaybook:
        'Hammer this distinction whenever someone says "Just make the AI open-source and it will be transparent!" Open weights solve *access*, not *Humphreysian essential opacity*. Then pivot to Creel (who splits access into Functional, Structural, and Run) and Sullivan (who asks whether opacity is even the real bottleneck compared to *link uncertainty*).',
      researchFrontierGap:
        'Automated interpretability (using frontier LLMs to label millions of Sparse Autoencoder features inside other LLMs) introduces *second-order epistemic opacity*: humans rely on an opaque labeler to decode an opaque target network.',
      linkedConceptIds: ['creel-computational-transparency', 'sullivan-link-uncertainty', 'duran-pozzi-computational-reliabilism'],
      linkedSuiteIds: ['ai-foundation-interpretability', 'xai-epistemology-philosophy'],
      primarySource: 'Paul Humphreys, "The Philosophical Novelty of Computer Simulation Methods" (Synthese 2009)',
      recallAnchor: 'Humphreys: Open weights != transparency; Essential Opacity = human cognitive limits bar step-by-step survey.',
    },
    {
      id: 'creel-computational-transparency',
      name: 'Creel\'s Computational Transparency (Functional, Structural, Run)',
      tier: 'Advanced',
      subfield: 'understanding-explainability',
      plainEnglishIntro:
        'Saying a complex algorithm is "transparent" or "opaque" is too blurry—Kathleen Creel splits computational transparency into three distinct targets: *what* math rule it runs, *how* the code builds that rule, and *what actually happened* during one concrete execution.',
      definition:
        'Kathleen Creel\'s (2020) tripartite taxonomy of transparency in complex computational systems: (1) *Functional transparency* (knowing the abstract algorithm/objective mapping inputs to outputs), (2) *Structural transparency* (knowing how code, architecture, and data structures realize that algorithm), and (3) *Run transparency* (knowing how a specific execution instance—inputs, hardware, randomness, runtime state—produced a concrete output).',
      intuitiveAnalogy:
        'Understanding a chess engine: Functional = knowing minimax search + evaluation formula; Structural = reading the C++ bitboard pruning modules; Run = tracing why *this* move popped out on *this* CPU given *this* time budget and transposition table.',
      mechanism:
        'Creel shows that the three axes come apart cleanly across scientific simulations and machine learning. A deep neural net can have high *Functional* transparency at the training-objective level (cross-entropy loss over SGD) while remaining low in *Structural* transparency (what each learned weight matrix implements) and *Run* transparency (which exact pathways fired on input x). Conversely, a massive legacy climate simulation written in Fortran may have clear *Structural* modules yet lose *Run* transparency across floating-point compiler optimizations and stochastic sub-grid seeds.',
      nuanceAndEdgeCases:
        'Creel argues that human intelligibility is NOT required for *every* axis simultaneously—sometimes institutional trust demands Functional + Run auditing (e.g., reproducibility and data provenance) even when Structural comprehension of 100 billion parameters is impossible.',
      argueAndTeachPlaybook:
        'Draw a 3-row checklist on the board (Functional / Structural / Run) whenever analyzing an XAI claim. Ask: "When someone deploys SHAP or releases model weights, which of Creel\'s three boxes did they actually open?"',
      researchFrontierGap:
        'In 2024–2026 reasoning-model governance, non-deterministic GPU floating-point batching and mixture-of-experts routing break *Run transparency* even when weights and system prompts are frozen.',
      linkedConceptIds: ['humphreys-epistemic-opacity', 'marr-three-levels-ml', 'sullivan-link-uncertainty'],
      linkedSuiteIds: ['xai-epistemology-philosophy', 'ai-ethics-fairness-opacity'],
      primarySource: 'Kathleen A. Creel, "Transparency in Complex Computational Systems" (Philosophy of Science 2020)',
      recallAnchor: 'Creel 3 Axes: Functional (algorithm/goal) | Structural (code/architecture realization) | Run (specific instance trace).',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-hempel-to-salmon-kitcher',
      title: 'From Hempel\'s Covering Laws to Salmon\'s Causal Web & Kitcher\'s Unification',
      subfield: 'covering-law-unification',
      arcSummary:
        'Traces the collapse of syntactic covering-law theory under asymmetry and irrelevance counterexamples, splitting 20th-century philosophy of explanation into causal-ontic (Salmon/Dowe) and unificationist-epistemic (Kitcher) camps.',
      synthesisTakeaway:
        'Hempel tried to explain *without* causation using pure logic and laws; its failure forced science either down into physical causal chains (Salmon) or up into global deductive unification (Kitcher).',
      linkedConceptIds: [
        'dn-covering-law-model',
        'dn-asymmetry-irrelevance-counterexamples',
        'is-maximal-specificity',
        'salmon-statistical-relevance',
        'kitcher-unificationism-stringency',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'The Covering-Law Synthesis',
          thinkerOrText: 'Hempel & Oppenheim (1948); Hempel (1965)',
          claim: 'Explaining an event means deriving it from laws + initial conditions (DN) or rendering it highly probable under maximally specific statistical laws (IS).',
          transitionWhy: 'Cleanly avoids unscientific metaphysics—until Flagpole, Barometer, Birth-Control Pills, and Syphilis/Paresis break both sufficiency and necessity.',
        },
        {
          stepNumber: 2,
          label: 'The Statistical Relevance & Causal Pivot',
          thinkerOrText: 'Wesley Salmon (1971, 1984); Phil Dowe (2000)',
          claim: 'Abandons high probability (allowing 25% syphilis->paresis explanations) and grounds explanation in homogeneous statistical partitions plus physical mark-transmitting or conserved-quantity causal processes.',
          transitionWhy: 'Solves local asymmetries cleanly, yet struggles with holistic symmetries, conservation laws, and mathematical/unifying explanations.',
        },
        {
          stepNumber: 3,
          label: 'The Unificationist Counter-Move',
          thinkerOrText: 'Philip Kitcher (1981, 1989)',
          claim: 'Recovers Hempel\'s top-down spirit by defining explanation as minimizing brute premises via stringent deductive argument patterns across our entire store of beliefs K.',
          transitionWhy: 'Explains why Newtonian gravitation or evolutionary selection unify diverse domains—yet faces counterexamples where global patterns still get causal direction backwards.',
        },
      ],
    },
    {
      id: 'chain-lewis-to-woodward-pearl',
      title: 'Counterfactuals, Interventions & Structural Graphs: The Causal-Explanatory Turn',
      subfield: 'causal-mechanistic',
      arcSummary:
        'Follows how David Lewis\'s possible-world counterfactuals stumbled on preemption/overdetermination, prompting Judea Pearl\'s structural graphs and James Woodward\'s surgical interventionism.',
      synthesisTakeaway:
        'Replacing unconstrained "closest possible worlds" with modular causal graphs and surgical interventions (`do(X = x)`) tames preemption and anchors special-science explanation.',
      linkedConceptIds: [
        'lewis-counterfactual-preemption',
        'pearl-scm-do-calculus',
        'woodward-interventionism',
        'yablo-craver-proportionality',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Simple Counterfactual Dependence',
          thinkerOrText: 'David Lewis, "Causation" (1973)',
          claim: 'Event C causes E when E depends counterfactually on C ("had C not occurred, E would not have occurred"), evaluated via closest possible worlds.',
          transitionWhy: 'Immediately breaks on *preemption* (Suzy\'s rock breaks the bottle before Billy\'s arrives—if Suzy hadn\'t thrown, Billy\'s rock still would have broken it!).',
        },
        {
          stepNumber: 2,
          label: 'Structural Causal Models & Graph Surgery',
          thinkerOrText: 'Judea Pearl, Causality (2000/2009)',
          claim: 'Represents mechanisms as modular structural equations F on a DAG, formalizing interventions as `do(X = x)` (severing incoming arrows to X) and counterfactuals via three-step abduction-action-prediction.',
          transitionWhy: 'Provides exact mathematical machinery for path-specific actual causation and interventional vs. observational inference.',
        },
        {
          stepNumber: 3,
          label: 'Interventionist Invariance & Proportionality',
          thinkerOrText: 'James Woodward (2003); Yablo (1992); Craver (2007)',
          claim: 'Explains laws and special-science generalizations via *invariance under ideal interventions* at the *proportional* causal grain—neither overly narrow nor bloated with irrelevancies.',
          transitionWhy: 'Turns manipulationism into a unifying theory of scientific explanation from physics to neuroscience.',
        },
      ],
    },
    {
      id: 'chain-explanation-to-understanding-opacity',
      title: 'Beyond Explanation: Understanding, Felicitous Falsehoods & Epistemic Opacity',
      subfield: 'understanding-explainability',
      arcSummary:
        'Traces the 21st-century shift from analyzing explanatory texts in isolation to analyzing *scientific understanding* (de Regt, Khalifa, Elgin) and its collision with opaque computer simulations and deep neural networks (Humphreys, Creel, Sullivan).',
      synthesisTakeaway:
        'Explanation is a tool, *understanding* is the cognitive achievement, and modern opaque AI forces us to separate internal architectural surveyability from external causal link validity.',
      linkedConceptIds: [
        'de-regt-contextual-understanding',
        'khalifa-explanationism-understanding',
        'elgin-nonfactive-true-enough',
        'humphreys-epistemic-opacity',
        'creel-computational-transparency',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'From Textual Explanation to Pragmatic Skill',
          thinkerOrText: 'Henk de Regt (2017); Kareem Khalifa (2017)',
          claim: 'Shifts attention to the epistemic agent: either pragmatic skill with intelligible theories (de Regt) or grasping/evaluating explanatory nexuses (Khalifa).',
          transitionWhy: 'Raises a deep epistemological puzzle: if ideal gases and frictionless planes are literally *false*, how do they produce real understanding?',
        },
        {
          stepNumber: 2,
          label: 'Non-Factive Exemplification ("True Enough")',
          thinkerOrText: 'Catherine Elgin (2017)',
          claim: 'Idealized models advance genuine understanding by *exemplifying* salient structural relations precisely through calibrated distortion.',
          transitionWhy: 'Shows simplified models aren\'t defective approximations—which becomes urgent when real systems grow too complex for human brains.',
        },
        {
          stepNumber: 3,
          label: 'Essential Opacity & Computational Transparency',
          thinkerOrText: 'Paul Humphreys (2009); Kathleen Creel (2020); Emily Sullivan (2022)',
          claim: 'Simulations and deep networks exceed human surveyability in principle (essential opacity), requiring Creel\'s Functional/Structural/Run distinctions and Sullivan\'s external link validation.',
          transitionWhy: 'Redefines "explainable AI" from "make everything human-readable" to "verify reliability, causal links, and context-appropriate transparency."',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-flagpole-asymmetry-vs-dn',
      title: 'The Flagpole Asymmetry Argument Against DN Sufficiency',
      subfield: 'covering-law-unification',
      proponent: 'Sylvain Bromberger (1966) / Wesley Salmon (1989)',
      sourceWork: '"Why-Questions" (1966) & Four Decades of Scientific Explanation (1989)',
      premises: [
        'P1: Hempel\'s DN model holds that any sound deductive argument containing an essential empirical law and true initial conditions constitutes a scientific explanation of its conclusion.',
        'P2: Using rectilinear propagation of light (law), solar elevation angle theta = 45 deg (condition), and flagpole height H = 10 m, we validly deduce shadow length L = 10 m—which genuinely explains the shadow.',
        'P3: Using the exact same optical law, solar elevation theta = 45 deg, and shadow length L = 10 m, we equally validly deduce flagpole height H = 10 m.',
        'P4: Yet the shadow\'s length does *not* explain why the flagpole is 10 m tall (asymmetric explanatory direction).',
      ],
      bridgeRule: 'Modus Tollens against DN sufficiency.',
      conclusion: 'Therefore, satisfying all logical and empirical conditions of the DN model is NOT sufficient for genuine scientific explanation.',
      steelmanVersion:
        'Even if we restrict DN premises to impeccable physical laws (Snell/rectilinear optics), mathematical biconditionality (`L = H / tan(theta)`) cannot encode physical causal directionality.',
      classicObjection:
        'Bas van Fraassen (1980) constructs a "Tower and Shadow" story: a knight builds a monument specifically so its noon shadow reaches a exact spot on a courtyard—meaning in *that* context, the desired shadow explains the tower\'s height!',
      counterReply:
        'Causalists reply that van Fraassen didn\'t make the physical shadow cause the stone tower—the *architect\'s mental intention about the shadow* caused the builder to cut the stones to height H, preserving causal asymmetry!',
      seminarDebateMove:
        'Ask: "If I grab a black tarp and shorten the shadow, does the flagpole shrink? That single counterfactual separates deductive symmetry from explanatory asymmetry."',
      teachingAnalogy:
        'A thermometer reading lets you deduce a patient\'s fever, yet putting an ice cube on the thermometer bulb does not cure the infection.',
    },
    {
      id: 'arg-woodward-invariance-over-regularity',
      title: 'Woodward\'s Invariance Argument for Manipulationism Over Regularity Laws',
      subfield: 'causal-mechanistic',
      proponent: 'James Woodward',
      sourceWork: 'Making Things Happen (2003), Ch. 6',
      premises: [
        'P1: Explanatory generalizations in biology, neuroscience, and economics (e.g., neural firing-rate curves, supply-demand elasticities) routinely admit exceptions and narrow domain limits, failing the traditional criterion of exceptionless universal laws.',
        'P2: Conversely, many exceptionless accidental regularities (e.g., Reichenbach\'s gold-sphere / uranium-sphere contrast, or two synchronized clocks) fail to explain anything.',
        'P3: What separates genuinely explanatory generalizations from accidental correlations is *invariance under a range of ideal interventions*—continuing to describe how Y changes when X is manipulated.',
      ],
      bridgeRule: 'Inference to the best criterion separating explanatory vs. non-explanatory generalizations.',
      conclusion: 'Explanatory status tracks *invariance under interventions*, not exceptionless universality—vindicating special-science explanations without reducing them to fundamental physics.',
      steelmanVersion:
        'Even fundamental physical equations (e.g., ideal pendulum `T = 2*pi*sqrt(L/g)`) derive their explanatory force from telling us how T responds to interventions on L or g, regardless of whether they break under extreme relativistic amplitudes.',
      classicObjection:
        'Physicists often cite global conservation laws or cosmological initial-condition principles where no physically possible intervention can alter the universe\'s total baryon number or speed of light c.',
      counterReply:
        'Woodwardians restrict interventionism to *causal* explanations while allowing Marc Lange or Kitcher-style *non-causal* explanations for structural/conservation constraints—or appeal to mathematically well-defined counterfactual parameter variations.',
      seminarDebateMove:
        'Challenge Humeans: "Give me a statistical correlation between barometer drops and storms that held for 10,000 years—why does it still fail to explain storms?"',
      teachingAnalogy:
        'A flight manual is explanatory not because every wing behaves identically at Mach 10, but because moving the stick reliably pitches the nose across normal flight regimes.',
    },
    {
      id: 'arg-lange-because-without-cause',
      title: 'Lange\'s Modal Constraint Argument for Distinctively Mathematical Explanations',
      subfield: 'causal-mechanistic',
      proponent: 'Marc Lange',
      sourceWork: 'Because Without Cause (2017), Ch. 1–2',
      premises: [
        'P1: Consider why Jane cannot divide 23 strawberries evenly among her 3 children without cutting any, or why Euler proved no traveler can cross all seven bridges of Königsberg exactly once.',
        'P2: Any purely causal explanation citing Jane\'s arm muscles or the stone mortar of Königsberg\'s bridges leaves out the crucial reason: even with infinitely fast telekinesis or stronger mortar, the feat remains impossible.',
        'P3: Mathematical facts (23 is indivisible by 3; Eulerian path theorem requires at most 2 odd-degree vertices) possess *stronger modal necessity* than contingent causal laws of nature, constraining any possible physical realization.',
      ],
      bridgeRule: 'Modal-Force Discrimination Principle.',
      conclusion: 'Some scientific explanations are *distinctively non-causal* because they work by exhibiting constraints of stronger modal force than ordinary causal processes.',
      steelmanVersion:
        'Lange does not claim math *acts* as a ghostly physical force; rather, the explanation succeeds by showing the outcome wasn\'t merely prevented by contingent causal details—it was ruled out by topological or arithmetic necessity.',
      classicObjection:
        'Causal fundamentalists (like Skow or Strevens) reply that math merely *indexes* or *abstracts* huge disjunctions of ordinary causal trajectories (every individual attempt to hand out strawberries or walk bridges fails causally).',
      counterReply:
        'Lange responds that a disjunction of contingent causal failures misses the unifying *modal fact*: why *every* conceivable causal arrangement—even under alien laws of physics—must fail.',
      seminarDebateMove:
        'Ask a causal fundamentalist: "If you explain why a 23-strawberry split failed using Jane\'s motor neurons, why did *every possible* robot, alien, and magician fail too?"',
      teachingAnalogy:
        'Explaining why you cannot tile a mutilated 62-square chessboard with 31 dominoes doesn\'t cite glue chemistry—it cites black-white parity.',
    },
    {
      id: 'arg-elgin-felicitous-falsehoods',
      title: 'Elgin\'s Argument for Non-Factive Understanding via Felicitous Falsehoods',
      subfield: 'understanding-explainability',
      proponent: 'Catherine Z. Elgin',
      sourceWork: 'True Enough (2017), Ch. 2 & 12',
      premises: [
        'P1: Factive epistemology insists that understanding P requires believing only truths (or that false idealizations are mere heuristic scaffolding, not constitutive of understanding).',
        'P2: Yet central pillars of mature scientific understanding—the Ideal Gas Law (`PV = nRT`), Hardy–Weinberg equilibrium (infinite populations), frictionless planes, and Schelling\'s segregation model—rest on assumptions scientists *know* are literally false.',
        'P3: Removing those falsehoods and replacing them with raw micro-physical truth often destroys tractability and obscures the relevant macro-level dependencies (*exemplification* is lost).',
      ],
      bridgeRule: 'Epistemic Adequacy via Exemplification.',
      conclusion: 'Scientific understanding is *non-factive*: felicitous falsehoods constitute genuine understanding when they exemplify real structural features and remain accountable within reflective equilibrium.',
      steelmanVersion:
        'Elgin is NOT defending fake news or sloppy error; she distinguishes *arbitrary falsehoods* (useless/misleading) from *felicitous falsehoods* whose deliberate distortions isolate a real pattern cleanly.',
      classicObjection:
        'Khalifa and Lawler argue that whenever an idealized model aids understanding, the genuine cognitive achievement reduces to *true* propositions—namely, true counterfactual/approximate claims about how real gases approach the ideal limit.',
      counterReply:
        'Elgin counters that in scientific practice, agents reason *directly with* the idealized model as an exemplar; translating everything into cumbersome true hedging clauses loses the cognitive grip that constitutes understanding.',
      seminarDebateMove:
        'Pull out a metro map: "Tell me one literally accurate GPS coordinate on this map. None! Now tell me why throwing it away makes you understand the city *less*."',
      teachingAnalogy:
        'A political caricature exaggerates a nose or brow *falsely* to make you recognize a face faster than a blurred surveillance photo.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-explanatory-diagnosis',
    title: '5-Step Diagnostic Protocol for Evaluating Any Scientific or AI Explanation',
    subfield: 'understanding-explainability',
    purpose:
      'A universal audit sequence for dissecting whether a proposed scientific theory, causal model, or AI explanation genuinely explains, yields understanding, or masks hidden asymmetry, link uncertainty, or opacity.',
    steps: [
      {
        phase: '1. Clarify the Contrast & Target (van Fraassen)',
        operation:
          'Specify exact explanandum P_k, the implicit contrast class X ("P_k rather than Q?"), and whether the inquiry seeks causal etiology, constitutive parts, mathematical constraint, or pragmatic prediction.',
        edgeCaseFailure:
          'Answering "Why did the patient die?" with a molecular binding equation when the clinician meant "Why die *with* treatment X rather than recover?"',
      },
      {
        phase: '2. Test Symmetry & Irrelevance (Hempel vs. Woodward)',
        operation:
          'Check whether the cited law or feature survives surgical intervention (`do(X = x)`): if manipulating the cited factor leaves the target unchanged (Shadow -> Flagpole, Barometer -> Storm), reject explanatory sufficiency.',
        edgeCaseFailure:
          'High predictive accuracy or deductive fit from spurious proxies (e.g., ruler markings in skin-lesion photos) fooling evaluators into claiming causal explanation.',
      },
      {
        phase: '3. Diagnose Causal vs. Constitutive vs. Non-Causal Mode',
        operation:
          'Determine whether the explanation is diachronic-causal (Pearl/Woodward), interlevel part-whole constitutive (Craver Mutual Manipulability), or non-causal modal/topological/asymptotic (Lange/Kostić/Batterman).',
        edgeCaseFailure:
          'Demanding micro-causal trajectories for a Königsberg-style topological impossibility, or treating a constitutive mechanism component as a prior temporal trigger.',
      },
      {
        phase: '4. Audit Computational Transparency & Idealization (Creel / Elgin)',
        operation:
          'Locate where the model sits on Creel\'s Functional, Structural, and Run transparency axes, and verify whether any simplifying idealizations act as *felicitous falsehoods* (exemplifying true dependencies) rather than misleading artifacts.',
        edgeCaseFailure:
          'Assuming open-source code eliminates Humphreysian essential opacity, or treating a brittle local surrogate (LIME) as faithful global mechanism.',
      },
      {
        phase: '5. Close External Link Uncertainty & Test Intelligibility (Sullivan / de Regt)',
        operation:
          'Verify independent empirical evidence linking internal model features to real-world target phenomena (Sullivan), and confirm qualified users can recognize qualitative model consequences (de Regt) or justify trust via computational reliabilism (Durán & Pozzi).',
        edgeCaseFailure:
          'Declaring "full scientific understanding" from pristine internal circuits whose features still track dataset artifacts rather than real-world causes.',
      },
    ],
    workedCase: {
      scenario:
        'A hospital deploys a deep CNN trained on dermatology photos that achieves 96% melanoma accuracy. Saliency maps highlight bright pixels around the lesion, and code weights are open-source—yet external deployment drops to 61% on new clinics.',
      diagnosis:
        'Step 1-2: The model passes predictive correlation yet fails Woodwardian intervention—cropping out skin-ruler markings near malignant lesions drops melanoma predictions. Step 4: Open weights grant partial Structural access, yet Humphreysian essential opacity and Run-level saliency fragility remain. Step 5 (Sullivan): The decisive failure is *link uncertainty*—no external causal evidence verified that highlighted pixels tracked cellular malignancy rather than clinical photography workflow.',
    },
    applyInDebateOrTeaching:
      'Whenever an AI engineer says "We opened the black box with SHAP/SAEs, so now we understand the phenomenon," walk straight to Step 2 (intervention) and Step 5 (link uncertainty).',
  },
  wisdomOutline: [
    'Hempel\'s DN model unified explanation and prediction through *nomic expectability*—and collapsed precisely because prediction works backward from effects (barometers, shadows) while explanation runs asymmetrically.',
    'Never confuse *high probability* with *explanatory relevance*: Scriven\'s syphilis-paresis case (~25% probability) proved Hempel\'s IS model wrong and launched Salmon\'s Statistical Relevance revolution.',
    'Salmon shifted from probabilities to physical *causal processes* (mark transmission), which Phil Dowe cleaned up as *conserved quantities*—yet non-causal conservation and topological explanations show not every explanation is a colliding world-line.',
    'Kitcher\'s unificationism and Woodward\'s interventionism pull explanation in opposite directions: Kitcher looks *globally* for the fewest stringent deductive patterns; Woodward looks *locally* for invariance under surgical wiggles.',
    'van Fraassen\'s contrast classes (`Why P rather than Q?`) reveal why two true answers to the same sentence can disagree—and directly underpin contrastive counterfactuals in modern XAI.',
    'Craver\'s Mutual Manipulability separates *causes before* (etiological) from *parts inside* (constitutive)—requiring both bottom-up and top-down interventions while wrestling with Baumgartner\'s fat-handedness challenge.',
    'De Regt freed scientific understanding from 19th-century visual pictures: quantum mechanics can be genuinely *intelligible* via operator-skill even when nobody can draw a billiard ball.',
    'Humphreys\' essential opacity, Creel\'s 3 transparency axes, and Sullivan\'s link uncertainty show that explaining *how an algorithm computed y* is fundamentally distinct from explaining *why y happens in nature*.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'The Symmetry–Asymmetry Trap',
        subfield: 'covering-law-unification',
        mechanics:
          'Whenever an explanatory criterion relies purely on symmetric formal relations—logical implication, mathematical biconditional, or mutual statistical correlation—it inevitably licenses absurd backward explanations (shadow -> flagpole, barometer -> storm).',
        canonicalExamples: ['Bromberger\'s Flagpole/Shadow', 'Barometer/Storm common cause', 'Regression `Y ~ X` inverted as `X ~ Y`'],
        recognitionCue: 'Ask: "If I invert the equation or intervene directly on the alleged explanans, does the explanandum actually budge?"',
        teachingHook: 'Correlation and deduction are two-way streets; causal explanation is a one-way valve.',
        linkedConceptIds: ['dn-asymmetry-irrelevance-counterexamples', 'woodward-interventionism'],
      },
      {
        name: 'The Irrelevant Conjunct Parasite',
        subfield: 'covering-law-unification',
        mechanics:
          'Syntactic models allow true but causally inert conditions ("he took birth-control pills", "the salt was hexed") to sit inside valid derivations unless filtered by statistical relevance, difference-making, or causal invariance.',
        canonicalExamples: ['Salmon\'s John Jones & Birth-Control Pills', 'Kyburg\'s Hexed Salt', 'Spurious watermark predictors in ML'],
        recognitionCue: 'Test by deleting or inverting the suspect premise: if the outcome probability or causal trajectory stays invariant, it is explanatory dead weight.',
        teachingHook: 'Truth + logical validity != relevance.',
        linkedConceptIds: ['dn-asymmetry-irrelevance-counterexamples', 'salmon-statistical-relevance'],
      },
      {
        name: 'Grain-Mismatch (Too Fine vs. Too Coarse)',
        subfield: 'causal-mechanistic',
        mechanics:
          'Choosing the wrong level of abstraction either packs in redundant micro-details that hide generalizable difference-making (under-generalization) or blurs out real causal boundaries (over-generalization).',
        canonicalExamples: ['Yablo\'s Sophie-the-pigeon (scarlet vs. red)', 'Micro-quantum details vs. thermodynamic gas variables', 'Pixel-level vs. concept-level XAI'],
        recognitionCue: 'Check Yablo–Craver proportionality: is the cause both *sufficient* without irrelevancy and *specific* enough not to lump non-causes?',
        teachingHook: 'Explanations fail at the *Goldilocks grain*: too zoomed-in misses the forest; too zoomed-out misses the mechanism.',
        linkedConceptIds: ['yablo-craver-proportionality', 'explanatory-depth-vs-intelligibility'],
      },
      {
        name: 'Modal Outranking (When Math Beats Physics)',
        subfield: 'causal-mechanistic',
        mechanics:
          'In topological, symmetry, and discrete-constraint systems, citing contingent micro-causes fails to capture why *no possible* physical trajectory could succeed—because mathematical or topological structure holds with stronger modal necessity.',
        canonicalExamples: ['Euler\'s Königsberg bridges', 'Lange\'s 23 strawberries', 'Kostić\'s scale-free/small-world brain networks'],
        recognitionCue: 'Ask: "Would the impossibility survive if we changed the material substrate or physical force constants?"',
        teachingHook: 'If alien physics couldn\'t break the constraint either, you\'ve found a non-causal explanation.',
        linkedConceptIds: ['lange-modal-distinctively-math', 'kostic-huneman-topological'],
      },
      {
        name: 'Glass-Box Mirage (Access != Intelligibility != World-Link)',
        subfield: 'understanding-explainability',
        mechanics:
          'Equating open-source access to weights/code with human surveyability (violating Humphreys), or equating transparent internal mechanics with real-world causal validity (violating Sullivan\'s link uncertainty).',
        canonicalExamples: ['Open-weight LLMs remaining essentially opaque', 'Transparent decision trees trained on biased proxy labels', 'SAE dashboards without causal/world grounding'],
        recognitionCue: 'Split every transparency claim along Creel\'s 3 axes AND ask Sullivan\'s world-link question.',
        teachingHook: 'Seeing every gear inside a broken clock doesn\'t tell you the weather outside.',
        linkedConceptIds: ['humphreys-epistemic-opacity', 'creel-computational-transparency', 'sullivan-link-uncertainty'],
      },
      {
        name: 'The Depth-vs.-Intelligibility Seesaw',
        subfield: 'understanding-explainability',
        mechanics:
          'Adding micro-level causal fidelity increases ontic completeness (Railton\'s ideal explanatory text) while frequently *degrading* human cognitive intelligibility (de Regt) and necessitating Elginian felicitous idealizations.',
        canonicalExamples: ['Ideal Gas Law vs. 10^23 Boltzmann trajectories', 'Batterman\'s RG fixed points vs. exact lattice Hamiltonians', 'High-level causal abstractions vs. raw transformer weights'],
        recognitionCue: 'Notice when "more detail" makes a human scientist *worse* at spotting qualitative consequences.',
        teachingHook: 'A 1:1 scale map of a country is perfectly faithful—and completely useless to fold in your pocket.',
        linkedConceptIds: ['de-regt-contextual-understanding', 'elgin-nonfactive-true-enough', 'explanatory-depth-vs-intelligibility'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'neuro-reduction-mechanisms',
        targetSuiteTitle: 'Neurophilosophy: Reduction, Mechanisms & Levels',
        bridgeConcept: 'Craver\'s Mutual Manipulability & MDC Mechanisms',
        structuralParallel:
          'Suite 17 formalizes the general philosophy-of-science mechanics (MDC entities/activities, Craver\'s interlevel constitutive relevance, Yablo–Craver proportionality) that Suite 07 applies directly to synaptic LTP, spatial memory, and non-reductive neuroscience.',
        keyContrast:
          'Suite 07 centers on neural reduction vs. mosaic unity in brain science; Suite 17 widens the lens to covering laws, SCMs, topological explanations, and computational opacity.',
        teachingBridge:
          'Use Craver\'s LTP/Morris-water-maze case as the live bridge between general causal explanation and brain-level constitutive levels.',
      },
      {
        targetSuiteId: 'science-methods-realism',
        targetSuiteTitle: 'Scientific Method, Realism & Models',
        bridgeConcept: 'Laws, Idealization & Underdetermination',
        structuralParallel:
          'Whether scientific laws track real natural kinds (realism vs. van Fraassen\'s constructive empiricism) mirrors whether explanations uncover ontic causal/modal structures or simply organize phenomena pragmatically.',
        keyContrast:
          'Suite 16 focuses on confirmation, falsification, paradigms, and realism; Suite 17 focuses on *why* questions, causation, and what makes a model *intelligible* or *explanatory*.',
        teachingBridge:
          'Notice how Elgin\'s "true enough" idealizations in Suite 17 directly challenge naive convergent realism in Suite 16.',
      },
      {
        targetSuiteId: 'xai-epistemology-philosophy',
        targetSuiteTitle: 'Philosophy of XAI & Epistemology of Transparency',
        bridgeConcept: 'Contrastive Explanation, Faithfulness & Link Uncertainty',
        structuralParallel:
          'Modern XAI methods—counterfactual recourse (Wachter), contrastive social explanations (Miller), LIME/SHAP surrogates, and causal abstraction—are direct engineering descendants of van Fraassen, Woodward, Pearl, Elgin, and Creel.',
        keyContrast:
          'Suite 18 audits concrete XAI techniques and legal/epistemic accountability; Suite 17 supplies the foundational theories of causation, explanation, and understanding they presuppose.',
        teachingBridge:
          'Show learners that Miller (2019) literally imports van Fraassen\'s contrast classes and Lipton\'s causal selection into ML engineering.',
      },
      {
        targetSuiteId: 'ai-foundation-interpretability',
        targetSuiteTitle: 'Foundation Models, Interpretability & AI Minds',
        bridgeConcept: 'Humphreysian Opacity & Causal Intervention in Networks',
        structuralParallel:
          'Mechanistic interpretability\'s move from passive linear probes to activation patching, causal scrubbing, and SAE steering re-enacts the philosophical leap from Hempel/correlation to Woodwardian interventionism.',
        keyContrast:
          'Suite 11 investigates transformer circuits, superposition, and machine consciousness; Suite 17 situates those methods inside philosophy of science\'s causal, constitutive, and opacity frameworks.',
        teachingBridge:
          'Compare Othello-GPT causal edits (Suite 11) directly with Woodward\'s ideal interventions and Baumgartner\'s fat-handedness critique (Suite 17).',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-explanation-equals-prediction',
      trapName: 'Explanation–Prediction Symmetry Fallacy',
      subfield: 'covering-law-unification',
      severity: 'Classic',
      confusedPair: 'Hempelian Structural Symmetry vs. Explanatory Asymmetry',
      whySmartLearnersFallForIt:
        'In clean physics textbooks, the same equation predicts tomorrow\'s eclipse and explains yesterday\'s eclipse—so learners assume prediction and explanation are always identical.',
      exactDistinction:
        'Prediction requires only reliable forward or backward evidential correlation (falling barometer predicts storm; shadow predicts pole height), whereas explanation requires causal/constitutive or modal priority.',
      primarySourceDisproof: 'Bromberger (1966) flagpole/shadow; Scriven (1959) syphilis/paresis (explains without high-probability prediction).',
      quickDiagnosticTest: 'Ask: "Can I explain an event whose prior probability was only 25%, or predict an event from its own effect?" If yes, symmetry fails.',
      argueToExposeIt: 'Point out that an amber light on an engine dashboard *predicts* overheating perfectly yet never *explains* why the piston seized.',
    },
    {
      id: 'dist-high-prob-needed-for-stat-expl',
      trapName: 'High-Probability Requirement Trap',
      subfield: 'covering-law-unification',
      severity: 'Classic',
      confusedPair: 'Hempel\'s IS (>0.5 probability) vs. Salmon\'s SR (probability *difference*)',
      whySmartLearnersFallForIt:
        'Intuitively, "likely" sounds like a better explanation than "unlikely," making Hempel\'s IS demand seem reasonable.',
      exactDistinction:
        'Genuine probabilistic explanations require *statistical/causal relevance* (changing probability across a homogeneous partition), NOT high absolute probability (>0.5): low-probability events like paresis from syphilis (~25%) or rare quantum decays are still explained.',
      primarySourceDisproof: 'Michael Scriven (1959) & Wesley Salmon (1971) syphilis/paresis counterexample.',
      quickDiagnosticTest: 'Check whether an unlikely disease complication has a unique known causal ancestor; if so, Hempel\'s high-probability bar fails.',
      argueToExposeIt: 'Ask: "If 90% of people exposed to radiation stay healthy and 10% get thyroid cancer, does radiation stop explaining the 10%?"',
    },
    {
      id: 'dist-passive-cond-equals-do',
      trapName: 'Conditioning–Intervention Conflation',
      subfield: 'causal-mechanistic',
      severity: 'Lethal',
      confusedPair: 'Observational P(Y | X = x) vs. Interventional P(Y | do(X = x))',
      whySmartLearnersFallForIt:
        'Both expressions assign a value `X = x` and ask for the distribution of `Y`, tempting stats students to treat `do(X = x)` as fancy notation for Bayesian updating.',
      exactDistinction:
        '`P(Y | X = x)` filters the *passive population* to units that naturally ended up at `X = x` (retaining confounders); `P(Y | do(X = x))` performs *graph surgery*, severing incoming arrows to X so every unit is forced to `X = x`.',
      primarySourceDisproof: 'Judea Pearl, Causality (2009), Ch. 1 & 3 (Simpson\'s paradox & Ladder of Causation).',
      quickDiagnosticTest: 'Check whether incoming arrows to X remain intact (conditioning) or are deleted (do-intervention).',
      argueToExposeIt: 'Show Simpson\'s paradox: patients who *choose* a drug (`P(Recovery | Drug)`) may look sicker than untreated patients, while forcing the drug (`do(Drug)`) saves lives.',
    },
    {
      id: 'dist-constitutive-equals-diachronic',
      trapName: 'Interlevel Causation Confusion',
      subfield: 'causal-mechanistic',
      severity: 'Subtle',
      confusedPair: 'Constitutive Part-Whole Relevance vs. Etiological Diachronic Causation',
      whySmartLearnersFallForIt:
        'Saying "NMDA receptors *cause* spatial memory" sounds completely natural in everyday lab talk.',
      exactDistinction:
        'Etiological causation relates *wholly distinct events across time* (A before B); constitutive relevance relates *parts inside a whole* simultaneously realizing system behavior S, tested by Craver\'s bidirectional Mutual Manipulability.',
      primarySourceDisproof: 'Carl Craver, Explaining the Brain (2007), Ch. 4–5.',
      quickDiagnosticTest: 'Ask: "Is X spatiotemporally contained *inside* S, and does intervening on S wiggle X?" If yes, constitutive, not merely prior cause.',
      argueToExposeIt: 'Ask: "Does the spark plug *precede* the engine running as a separate past event, or *make up* part of the running engine right now?"',
    },
    {
      id: 'dist-visualizability-equals-intelligibility',
      trapName: 'Pictorial-Imagination Fallacy',
      subfield: 'understanding-explainability',
      severity: 'Classic',
      confusedPair: 'De Regt\'s Intelligibility vs. Mandatory Mental Visualization',
      whySmartLearnersFallForIt:
        'Because human brains love spatial diagrams, learners assume any non-visual theory (like Hilbert-space quantum states) must be unintelligible.',
      exactDistinction:
        'De Regt defines intelligibility as a *pragmatic skill* to recognize qualitative consequences of a theory without exact calculation—visualization is a common *contingent* aid, never a universal requirement.',
      primarySourceDisproof: 'Henk de Regt, Understanding Scientific Understanding (2017), Ch. 2 & 7 (quantum mechanics case).',
      quickDiagnosticTest: 'Ask whether skilled theorists can anticipate qualitative behavior via algebraic invariants, symmetries, or Feynman rules without 3D space-time pictures.',
      argueToExposeIt: 'Cite Dirac and Born: quantum field theorists reliably intuit scattering amplitudes without picturing tiny spinning billiard balls.',
    },
    {
      id: 'dist-open-source-equals-transparent',
      trapName: 'Open-Weights Transparency Illusion',
      subfield: 'understanding-explainability',
      severity: 'Lethal',
      confusedPair: 'Proprietary Secrecy vs. Humphreysian Essential Epistemic Opacity',
      whySmartLearnersFallForIt:
        'In policy debates, releasing model weights and source code is routinely marketed as "full transparency."',
      exactDistinction:
        'Open weights cure *legal/proprietary access*, yet leave *essential epistemic opacity* untouched because no human can survey billions of coupled nonlinear operations; moreover, Creel\'s Run transparency and Sullivan\'s link uncertainty can still fail.',
      primarySourceDisproof: 'Paul Humphreys (2009); Kathleen Creel (2020); Emily Sullivan (2022).',
      quickDiagnosticTest: 'Imagine printing all 70 billion parameters on paper—can you now trace why input x yielded output y?',
      argueToExposeIt: 'Point out that having full anatomical slices of a fruit fly brain doesn\'t make its dynamics immediately transparent without functional and run-level tools.',
    },
    {
      id: 'dist-internal-xai-closes-world-link',
      trapName: 'Internal-to-World Leap (Link Uncertainty Blindness)',
      subfield: 'understanding-explainability',
      severity: 'Subtle',
      confusedPair: 'Model/Implementation Transparency vs. Closing Link Uncertainty (Sullivan)',
      whySmartLearnersFallForIt:
        'Once an XAI method cleanly identifies which input feature or neuron drove a prediction, engineers assume the model now explains the real-world phenomenon.',
      exactDistinction:
        'Closing *implementation opacity* tells us what the model used internally; closing *link uncertainty* requires external empirical science proving those internal cues track genuine real-world causes rather than dataset artifacts.',
      primarySourceDisproof: 'Emily Sullivan, "Understanding from Machine Learning Models" (BJPS 2022).',
      quickDiagnosticTest: 'Ask: "Suppose we know 100% that Feature F drove Prediction Y—what independent scientific evidence proves F causes Y in nature?"',
      argueToExposeIt: 'Cite the transparent 3-line decision tree that predicts skin cancer from ruler markings: zero internal opacity, massive link uncertainty.',
    },
  ],
  questions: [
    // ======================== SUBFIELD 1: COVERING-LAW, STATISTICAL & UNIFICATIONIST EXPLANATION (1..20) ========================
    {
      id: 'mcq-17-001',
      number: 1,
      tier: 'Basic',
      subfield: 'covering-law-unification',
      topic: 'DN Model Structure',
      sourceAnchor: 'Hempel & Oppenheim, "Studies in the Logic of Explanation" (1948)',
      stem: 'In Hempel and Oppenheim\'s Deductive-Nomological (DN) model, which two components together constitute the *explanans*?',
      options: [
        'General laws of nature (at least one essential to the derivation) and antecedent empirical conditions',
        'A contrast class of alternative outcomes and a contextual relevance relation',
        'A phenomenal feeling of cognitive satisfaction and a visual mental diagram',
        'An ideal surgical intervention and a conserved physical world-line',
      ],
      correctIndex: 0,
      correctExplanation:
        'In the DN schema, the *explanans* (the explaining premises) consists of general nomic laws together with statements of specific antecedent conditions from which the *explanandum* logically follows.',
      teachingTakeaway: 'Explanans = Laws + Initial Conditions; Explanandum = the deduced phenomenon.',
      distractorAnalysis: {
        1: {
          trapName: 'Erotetic Conflation',
          whyTempting: 'Describes van Fraassen\'s later pragmatic triple.',
          refutation: 'Contrast classes and relevance relations belong to van Fraassen (1980), not Hempel & Oppenheim (1948).',
        },
        2: {
          trapName: 'Psychologism Trap',
          whyTempting: 'Tempts beginners to equate explanation with subjective "Aha!" feelings.',
          refutation: 'Hempel explicitly rejected subjective psychological feelings as non-epistemic.',
        },
        3: {
          trapName: 'Causal-Intervention Import',
          whyTempting: 'Combines Woodward and Dowe.',
          refutation: 'Hempel deliberately avoided primitive causal notions in favor of logical deduction and covering laws.',
        },
      },
    },
    {
      id: 'mcq-17-002',
      number: 2,
      tier: 'Basic',
      subfield: 'covering-law-unification',
      topic: 'DN Empirical Adequacy Condition',
      sourceAnchor: 'Hempel & Oppenheim (1948), Condition R4',
      stem: 'Why does Hempel and Oppenheim\'s empirical condition (R4) require that the sentences of the *explanans* actually be true, rather than merely highly confirmed?',
      options: [
        'Because true premises eliminate the need for any general laws inside the explanans',
        'Because logic cannot derive conclusions from false premises in deductive arguments',
        'Because Hempel believed scientists already possess 100% absolute certainty about all universal laws',
        'Because false laws would turn genuine scientific explanations into mere *potential* explanations that fail to explain actual reality',
      ],
      correctIndex: 3,
      correctExplanation:
        'Validity only guarantees truth preservation if the premises are true; Hempel distinguished *potential explanations* (valid arguments from lawlike hypotheses) from *true/actual explanations* satisfying R4.',
      teachingTakeaway: 'False premises can yield a valid deduction (*potential* explanation), not an *actual* explanation.',
      distractorAnalysis: {
        1: {
          trapName: 'Logical Confusion',
          whyTempting: 'Conflates validity with soundness.',
          refutation: 'Deductive logic derives conclusions cleanly from false premises—soundness requires truth.',
        },
        2: {
          trapName: 'Infallibilism Attribution',
          whyTempting: 'Sounds like naive positivism.',
          refutation: 'Hempel acknowledged we test hypotheses fallibly while still defining *actual* explanation via truth.',
        },
        0: {
          trapName: 'Law-Elimination Error',
          whyTempting: 'Reverses condition R2.',
          refutation: 'Condition R2 independently requires at least one essential general law.',
        },
      },
    },
    {
      id: 'mcq-17-003',
      number: 3,
      tier: 'Basic',
      subfield: 'covering-law-unification',
      topic: 'Flagpole & Shadow Asymmetry',
      sourceAnchor: 'Sylvain Bromberger (1966); Wesley Salmon (1989)',
      stem: 'What exact flaw in Hempel\'s DN model is exposed by Bromberger\'s Flagpole and Shadow counterexample?',
      options: [
        'Deductive logic fails whenever geometric trigonometry is applied to physical objects',
        'Shadows cannot be explained scientifically because optics is probabilistic rather than universal',
        'DN conditions are *insufficient* for explanation because symmetric laws let us validly deduce the pole\'s height from its shadow, even though the shadow does not explain the pole',
        'Hempel forgot to require empirical truth for the angle of the sun',
      ],
      correctIndex: 2,
      correctExplanation:
        'Using rectilinear light propagation, sun elevation, and shadow length, one constructs an impeccable DN argument whose conclusion is the flagpole\'s height—proving DN lacks directional asymmetry.',
      teachingTakeaway: 'Flagpole/Shadow attacks DN *sufficiency*: valid nomic deduction runs both ways, explanation does not.',
      distractorAnalysis: {
        0: {
          trapName: 'Math-in-Physics Rejection',
          whyTempting: 'Blames the formalism.',
          refutation: 'The trigonometric deduction is mathematically flawless—that is why it breaks DN.',
        },
        1: {
          trapName: 'Probabilistic Misclassification',
          whyTempting: 'Invokes IS vs. DN.',
          refutation: 'Macroscopic geometric optics is deterministic enough for DN.',
        },
        3: {
          trapName: 'Condition R4 Distractor',
          whyTempting: 'Checks Hempel\'s truth rule.',
          refutation: 'The measured solar angle and shadow length in the counterexample are completely true.',
        },
      },
    },
    {
      id: 'mcq-17-004',
      number: 4,
      tier: 'Basic',
      subfield: 'covering-law-unification',
      topic: 'Birth-Control Pills & Hexed Salt',
      sourceAnchor: 'Wesley Salmon, Statistical Explanation (1971)',
      stem: 'What do Salmon\'s "John Jones taking birth-control pills" and Kyburg\'s "hexed table salt" counterexamples jointly prove against the DN model?',
      options: [
        'Pharmacological and chemical laws are never deductive',
        'True, lawlike-looking generalizations can enter valid deductions despite being *causally and explanatorily irrelevant* to the outcome',
        'Only biological organisms—never inanimate salt crystals—require covering laws',
        'DN arguments require at least three distinct universal laws to avoid circularity',
      ],
      correctIndex: 1,
      correctExplanation:
        'Both cases satisfy DN\'s logical and empirical criteria (all men taking pills fail to conceive; all hexed salt dissolves in water) while smuggling in causally idle facts that explain nothing.',
      teachingTakeaway: 'True universal generalizations + valid deduction still fail if the cited factor is explanatorily irrelevant.',
      distractorAnalysis: {
        0: {
          trapName: 'Domain Restriction Myth',
          whyTempting: 'Chemistry and biology often use statistical claims.',
          refutation: 'Here the issue is *irrelevance*, not statistical uncertainty.',
        },
        2: {
          trapName: 'Vitalism Smuggle',
          whyTempting: 'Contrasts Jones and salt.',
          refutation: 'The two cases purposely span human biology and inorganic chemistry to show the flaw is structural.',
        },
        3: {
          trapName: 'Arbitrary Law-Count Rule',
          whyTempting: 'Mimics technical adequacy rules.',
          refutation: 'Adding more irrelevant laws does not fix explanatory irrelevance.',
        },
      },
    },
    {
      id: 'mcq-17-005',
      number: 5,
      tier: 'Intermediate',
      subfield: 'covering-law-unification',
      topic: 'Barometer & Storm Common Cause',
      sourceAnchor: 'Hempel (1965); Salmon (1984)',
      stem: 'Why does deducing an approaching storm from a sudden drop in a barometer needle fail as a scientific explanation of the storm?',
      options: [
        'Because barometers measure humidity rather than air pressure',
        'Because the barometer drop and the storm are joint effects of a common cause (falling atmospheric pressure), so the barometer is merely a non-explanatory symptom',
        'Because meteorological predictions are forbidden from serving as explanations under any theory',
        'Because barometric data lacks empirical content under Hempel\'s Condition R3',
      ],
      correctIndex: 1,
      correctExplanation:
        'A falling atmospheric pressure front causes *both* the barometer drop and the storm; thus the barometer reliably *predicts* the storm without causing or explaining it.',
      teachingTakeaway: 'Common-cause correlation supports *prediction* (epistemic sign) without *explanation* (causal source).',
      distractorAnalysis: {
        0: {
          trapName: 'Instrument Error',
          whyTempting: 'Misstates what a barometer measures.',
          refutation: 'Barometers genuinely measure atmospheric pressure.',
        },
        2: {
          trapName: 'Overbroad Anti-Prediction Rule',
          whyTempting: 'Overreacts to DN symmetry failure.',
          refutation: 'True causal predictors *do* often explain—symptoms of a common cause do not.',
        },
        3: {
          trapName: 'R3 Misapplication',
          whyTempting: 'Cites Hempel\'s empirical condition.',
          refutation: 'Barometer readings are paradigmatically empirical.',
        },
      },
    },
    {
      id: 'mcq-17-006',
      number: 6,
      tier: 'Intermediate',
      subfield: 'covering-law-unification',
      topic: 'IS Model & Maximal Specificity',
      sourceAnchor: 'Carl G. Hempel, Aspects of Scientific Explanation (1965)',
      stem: 'Why did Hempel add the Requirement of Maximal Specificity (RMS) to his Inductive-Statistical (IS) model?',
      options: [
        'To resolve explanatory ambiguity when an individual belongs to competing reference classes yielding conflicting probabilities relative to total knowledge K',
        'To force every statistical explanation to become a 100% deductive DN proof',
        'To guarantee that explanations remain completely independent of scientists\' background knowledge',
        'To allow low-probability events (<0.1) to count as strong IS explanations',
      ],
      correctIndex: 0,
      correctExplanation:
        'Because inductive inference is non-monotonic, Jones might belong both to "strep patients treated with penicillin" (0.9 recovery) and "patients with resistant strain X" (0.05 recovery); RMS mandates using the narrowest relevant reference class in knowledge base K.',
      teachingTakeaway: 'RMS prevents cherry-picking favorable broad statistics when narrower relevant background knowledge exists in K.',
      distractorAnalysis: {
        1: {
          trapName: 'DN Collapse',
          whyTempting: 'Sounds like tightening rigor.',
          refutation: 'RMS narrows the statistical reference class without turning statistical laws into universal deductions.',
        },
        2: {
          trapName: 'Epistemic Independence Inversion',
          whyTempting: 'DN is agent-independent, so learners project that onto IS.',
          refutation: 'RMS explicitly relativizes IS explanations to the agent/community\'s total knowledge K.',
        },
        3: {
          trapName: 'Low-Probability Confusion',
          whyTempting: 'Mixes Hempel with Salmon.',
          refutation: 'Hempel never abandoned the high-probability threshold in IS; Salmon did.',
        },
      },
    },
    {
      id: 'mcq-17-007',
      number: 7,
      tier: 'Intermediate',
      subfield: 'covering-law-unification',
      topic: 'Syphilis & Paresis Counterexample',
      sourceAnchor: 'Michael Scriven (1959); Wesley Salmon (1971)',
      stem: 'How does the clinical fact that untreated latent syphilis leads to paresis in only ~25% of patients refute Hempel\'s IS model?',
      options: [
        'It demonstrates that syphilis and paresis are actually caused by a third astrological variable',
        'It shows medical diseases cannot be studied with statistics',
        'It proves that penicillin cures 100% of neurological conditions',
        'It shows scientists can validly explain Jones\'s paresis by citing his untreated syphilis even though the probability of paresis given syphilis is far below 0.5',
      ],
      correctIndex: 3,
      correctExplanation:
        'Only people with untreated syphilis ever develop paresis, so untreated syphilis is indisputably the explanation of Jones\'s paresis—directly refuting Hempel\'s requirement that the explanans confer high probability (>0.5) on the explanandum.',
      teachingTakeaway: 'High probability is NOT necessary for statistical explanation—elevating probability relative to alternatives is.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Statistics Leap',
          whyTempting: 'Rejects probabilistic tools altogether.',
          refutation: 'Salmon used this case to *improve* statistical explanation, not abandon statistics.',
        },
        2: {
          trapName: 'Clinical Fabrication',
          whyTempting: 'Mentions penicillin from Hempel\'s own example.',
          refutation: 'Penicillin treats strep/syphilis early, which is irrelevant to Hempel\'s high-probability flaw.',
        },
        0: {
          trapName: 'Spurious Confounder Invention',
          whyTempting: 'Mimics common-cause cases.',
          refutation: 'Untreated syphilis is directly causally linked to paresis.',
        },
      },
    },
    {
      id: 'mcq-17-008',
      number: 8,
      tier: 'Intermediate',
      subfield: 'covering-law-unification',
      topic: 'Salmon\'s Statistical Relevance (SR) Model',
      sourceAnchor: 'Wesley C. Salmon, Statistical Explanation and Statistical Relevance (1971)',
      stem: 'According to Wesley Salmon\'s Statistical Relevance (SR) model, what is an explanation of event E rather than a deductive or high-probability argument?',
      options: [
        'A purely psychological story tailored to soothe lay audiences',
        'A proof that E had an objective probability greater than 0.99 prior to occurring',
        'An assembly of all and only the statistically relevant factors partitioned into an objectively homogeneous reference class, together with the resulting conditional probability of E',
        'A deductive derivation from fundamental string-theory equations',
      ],
      correctIndex: 2,
      correctExplanation:
        'Salmon rejects the idea that explanations are arguments at all: an SR explanation lists the partition of objectively relevant factors (screening off irrelevant ones like birth-control pills for men) and the true probability of E in the homogeneous cell.',
      teachingTakeaway: 'SR = assembly of statistically relevant partitions, NOT an argument and NOT dependent on high probability.',
      distractorAnalysis: {
        1: {
          trapName: 'IS Hangover',
          whyTempting: 'Echoes Hempel\'s IS threshold.',
          refutation: 'Salmon explicitly allows low-probability explanations (like paresis = 0.25) so long as syphilis shifts the probability from 0 to 0.25.',
        },
        0: {
          trapName: 'Pragmatic Dismissal',
          whyTempting: 'Reduces SR to rhetoric.',
          refutation: 'SR seeks *objective* homogeneous reference classes independent of human ignorance.',
        },
        3: {
          trapName: 'Micro-Reductionism Error',
          whyTempting: 'Appeals to fundamental physics.',
          refutation: 'SR works at any domain level where objective statistical relevance relations hold.',
        },
      },
    },
    {
      id: 'mcq-17-009',
      number: 9,
      tier: 'Advanced',
      subfield: 'covering-law-unification',
      topic: 'Causal Processes vs. Pseudo-Processes',
      sourceAnchor: 'Wesley C. Salmon, Scientific Explanation and the Causal Structure of the World (1984)',
      stem: 'In Salmon\'s Causal-Mechanical (CM) theory, what distinguishes a genuine *causal process* (like a flying baseball) from a *pseudo-process* (like the spotlight spot racing across a dome wall)?',
      options: [
        'Only causal processes move slower than sound',
        'A pseudo-process can never be observed visually by human scientists',
        'A genuine causal process is capable of *transmitting a mark* (a local structural modification) persistently across spacetime without further external intervention, whereas a pseudo-process cannot',
        'Causal processes satisfy Hempel\'s DN axioms, whereas pseudo-processes are non-linear',
      ],
      correctIndex: 2,
      correctExplanation:
        'Following Reichenbach, Salmon defined causal processes via *mark transmission*: scratching or painting a baseball travels with the ball downfield, whereas placing a red cellophane filter at one spot on the dome wall does not keep the moving light spot red once it passes.',
      teachingTakeaway: 'Causal process = transmits a persistent mark; pseudo-process = moving shadow/spot that drops any local mark immediately.',
      distractorAnalysis: {
        0: {
          trapName: 'Speed-of-Sound Confusion',
          whyTempting: 'Spotlight spots can exceed *c* (speed of light), sounding speed-related.',
          refutation: 'The true physical distinction is mark transmission/conserved quantities, not sound speed (photons move at c and are genuine causal processes).',
        },
        1: {
          trapName: 'Observability Error',
          whyTempting: 'Confuses "pseudo" with invisible.',
          refutation: 'A spotlight spot on a wall or a car\'s shadow is vividly observable.',
        },
        3: {
          trapName: 'Syntactic Re-import',
          whyTempting: 'Falls back on Hempel.',
          refutation: 'Salmon built CM specifically to replace Hempel\'s syntactic criteria with ontic physical processes.',
        },
      },
    },
    {
      id: 'mcq-17-010',
      number: 10,
      tier: 'Advanced',
      subfield: 'covering-law-unification',
      topic: 'Dowe\'s Conserved Quantity (CQ) Theory',
      sourceAnchor: 'Phil Dowe, Physical Causation (2000)',
      stem: 'Why did Phil Dowe replace Salmon\'s "mark-transmission" criterion with the Conserved Quantity (CQ) theory of causal processes?',
      options: [
        'To show that biology and economics lack any causal explanations whatsoever',
        'To eliminate counterfactual dependence from mark-transmission ("would persist if marked") by defining causal processes as world-lines possessing a physical conserved quantity (energy, momentum, charge) and interactions as exchanges of conserved quantities',
        'To revive Hempel\'s Requirement of Maximal Specificity in quantum mechanics',
        'To prove that shadows carry more linear momentum than solid baseballs',
      ],
      correctIndex: 1,
      correctExplanation:
        'Critics (like Kitcher) noted Salmon\'s "capable of transmitting a mark" smuggled in counterfactuals; Dowe grounded physical causation strictly in actual conserved quantities (energy-momentum, charge) along world-lines and exchanges at intersections.',
      teachingTakeaway: 'Dowe\'s CQ replaces counterfactual marks with actual world-lines carrying conserved physical quantities.',
      distractorAnalysis: {
        0: {
          trapName: 'Physics Chauvinism Overclaim',
          whyTempting: 'CQ is indeed physics-centered.',
          refutation: 'Dowe aims to analyze physical causation cleanly, not claim economics has no explanations (though critics do ask how CQ scales upward).',
        },
        2: {
          trapName: 'Hempelian Misattribution',
          whyTempting: 'Mixes two traditions.',
          refutation: 'Dowe belongs firmly to the ontic causal-process tradition, opposing syntactic DN/IS models.',
        },
        3: {
          trapName: 'Physics Inversion',
          whyTempting: 'Mentions momentum.',
          refutation: 'Shadows carry no conserved energy-momentum of their own—that is why they are pseudo-processes in CQ.',
        },
      },
    },
    {
      id: 'mcq-17-011',
      number: 11,
      tier: 'Intermediate',
      subfield: 'covering-law-unification',
      topic: 'Kitcher\'s Unificationism',
      sourceAnchor: 'Philip Kitcher, "Explanatory Unification" (1981) & (1989)',
      stem: 'On Philip Kitcher\'s unificationist account, when does a scientific theory best explain phenomena across our store of accepted beliefs K?',
      options: [
        'When its systematization generates the maximum number of conclusions using the fewest and most *stringent* deductive argument patterns',
        'When it maximizes the number of distinct domain-specific ad hoc rules tailored to each observation',
        'When it traces every single colliding particle\'s conserved momentum down to the Planck scale',
        'When it refuses to use deduction and relies strictly on qualitative metaphors',
      ],
      correctIndex: 0,
      correctExplanation:
        'Kitcher defines explanatory store E(K) as the systematization achieving the greatest deductive scope from the smallest, most *stringent* (tightly constrained) repertoire of argument schemas—like Newtonian `F = ma` unifying falling apples, tides, and planetary orbits.',
      teachingTakeaway: 'Kitcher: Explain = derive maximum phenomena from minimum number of stringent argument patterns.',
      distractorAnalysis: {
        1: {
          trapName: 'Ad Hoc Fragmentation',
          whyTempting: 'High fit with bespoke rules mimics explanatory power.',
          refutation: 'Unification explicitly penalizes proliferated ad hoc patterns; stringency prevents spurious unification.',
        },
        2: {
          trapName: 'Causal-Mechanical Swap',
          whyTempting: 'Describes Salmon/Dowe.',
          refutation: 'Kitcher explicitly resists bottom-up causal-mechanical primacy, arguing causal order *emerges from* best unification.',
        },
        3: {
          trapName: 'Anti-Deductivist Mistake',
          whyTempting: 'Confuses Kitcher with anti-formalists.',
          refutation: 'Kitcher preserves Hempel\'s *deductive* architecture while replacing isolated DN arguments with global pattern minimization.',
        },
      },
    },
    {
      id: 'mcq-17-012',
      number: 12,
      tier: 'Advanced',
      subfield: 'covering-law-unification',
      topic: 'Stringency in Unificationism',
      sourceAnchor: 'Philip Kitcher, "Explanatory Unification and the Causal Structure of the World" (1989)',
      stem: 'Why must Kitcher pair "fewest argument patterns" with *stringency* (strict structural and filling constraints) to prevent spurious pseudo-unification?',
      options: [
        'Stringency eliminates the need for premises to be true in K',
        'Without stringency, scientists could never use calculus inside physics proofs',
        'Stringency guarantees that all unified laws are probabilistic rather than deterministic',
        'Without stringency, a trivial pattern like "God/Magic willed X; therefore X" could derive *every* truth in K using a single pattern',
      ],
      correctIndex: 3,
      correctExplanation:
        'An ultra-permissive schematic pattern ("Whatever happens, P_1; therefore P_1" or "God willed P; therefore P") minimizes pattern count to 1 while unifying nothing genuinely—stringency restricts how dummy letters can be substituted and forces substantive shared logical structure.',
      teachingTakeaway: 'Stringency blocks trivial "1-pattern-fits-all" cheats ("X occurred; therefore X") from winning unification.',
      distractorAnalysis: {
        1: {
          trapName: 'Math Prohibition Myth',
          whyTempting: 'Sounds technical.',
          refutation: 'Newtonian calculus derivations are Kitcher\'s paradigm *example* of stringent shared patterns.',
        },
        2: {
          trapName: 'Probability Flip',
          whyTempting: 'Random technical constraint.',
          refutation: 'Stringency governs schematic substitution rules and logical form, not probability.',
        },
        0: {
          trapName: 'Factivity Cancellation',
          whyTempting: 'Mixes Kitcher with Elgin.',
          refutation: 'Kitcher restricts acceptable derivations to premises already accepted as true in store K.',
        },
      },
    },
    {
      id: 'mcq-17-013',
      number: 13,
      tier: 'Intermediate',
      subfield: 'covering-law-unification',
      topic: 'van Fraassen\'s Contrast Class',
      sourceAnchor: 'Bas C. van Fraassen, The Scientific Image (1980), Ch. 5',
      stem: 'In van Fraassen\'s erotetic model Q = (P_k, X, R), how does changing the contrast class X alter what counts as a good answer to the exact same sentence "Why did Adam eat the apple?"',
      options: [
        'It changes the truth value of whether Adam ate the apple',
        'It proves no objective physical facts about Adam\'s hunger can ever be relevant',
        'It converts a pragmatic explanation into a Hempelian universal covering law',
        'Selecting X = {Adam ate apple vs. Eve ate apple} demands why *Adam*, whereas X = {Adam ate apple vs. Adam threw apple away} demands why *eat*—shifting which facts are relevant',
      ],
      correctIndex: 3,
      correctExplanation:
        'Contrast classes pinpoint the exact explanatory target: "Why Adam [rather than Eve]?" vs. "Why the apple [rather than the pear]?" vs. "Why eat [rather than plant]?" require entirely different causal/motivational facts.',
      teachingTakeaway: 'Same sentence, different contrast class X = genuinely different why-question and different right answer.',
      distractorAnalysis: {
        0: {
          trapName: 'Truth-Relativism Misreading',
          whyTempting: 'Assumes pragmatics bends physical facts.',
          refutation: 'Topic P_k ("Adam ate the apple") stays fixed and true across contrast shifts.',
        },
        2: {
          trapName: 'Covering-Law Smuggle',
          whyTempting: 'Invokes Hempel.',
          refutation: 'van Fraassen explicitly contrasts erotetic pragmatics with Hempel\'s context-free DN/IS models.',
        },
        1: {
          trapName: 'Extreme Subjectivism Caricature',
          whyTempting: 'Overstates pragmatism.',
          refutation: 'Once (P_k, X, R) is fixed, whether answer A favors P_k over X depends on objective facts and background K.',
        },
      },
    },
    {
      id: 'mcq-17-014',
      number: 14,
      tier: 'Expert',
      subfield: 'covering-law-unification',
      topic: 'Kitcher–Salmon Critique of van Fraassen',
      sourceAnchor: 'Philip Kitcher & Wesley Salmon, "Van Fraassen on Explanation" (Journal of Philosophy 1987)',
      stem: 'What devastating formal objection did Kitcher and Salmon (1987) raise against van Fraassen\'s unconstrained relevance relation R in Q = (P_k, X, R)?',
      options: [
        'van Fraassen forbids scientists from ever asking contrastive questions in biology',
        'van Fraassen\'s model accidentally collapses back into Phil Dowe\'s Conserved Quantity theory',
        'Unless objective scientific constraints are placed on R, *almost any true proposition* can count as an explanation of anything by rigging an artificial relevance relation R',
        'Contrast classes cannot contain more than two propositions mathematically',
      ],
      correctIndex: 2,
      correctExplanation:
        'Kitcher and Salmon proved mathematically that if R is left as an arbitrary pragmatic relation, one can define a gerrymandered R (e.g., astral positions -> JFK assassination) that still satisfies van Fraassen\'s probabilistic favoring condition—showing objective causal/unifying constraints on R are indispensable.',
      teachingTakeaway: 'Kitcher–Salmon theorem: without objective limits on relevance R, "anything explains anything."',
      distractorAnalysis: {
        1: {
          trapName: 'Chronology/Theory Inversion',
          whyTempting: 'Dowe wrote in 2000.',
          refutation: 'Pragmatic relevance R is far *looser* than conserved quantities, not identical to it.',
        },
        0: {
          trapName: 'Opposite Claim',
          whyTempting: 'Reverses van Fraassen.',
          refutation: 'Contrastive questions are the very heart of van Fraassen\'s model.',
        },
        3: {
          trapName: 'Set-Size Fabrication',
          whyTempting: 'Sounds like a formal restriction.',
          refutation: 'Contrast class X can contain any finite or infinite set of mutually incompatible alternatives.',
        },
      },
    },
    {
      id: 'mcq-17-015',
      number: 15,
      tier: 'Advanced',
      subfield: 'covering-law-unification',
      topic: 'Railton\'s Ideal Explanatory Text',
      sourceAnchor: 'Peter Railton, "Probability, Explanation, and Information" (Synthese 1981)',
      stem: 'How does Peter Railton\'s Deductive-Nomological-Probabilistic (DNP) account reconcile an objective causal world with the messy partiality of everyday human explanations?',
      options: [
        'By claiming human scientists must recite the entire ideal explanatory text aloud before any explanation counts',
        'By distinguishing the complete, objective *ideal explanatory text* (every law, initial condition, and causal mechanism) from pragmatic *explanatory information* that illuminates portions of that text',
        'By rejecting all probabilities in physics as subjective human ignorance',
        'By adopting Hempel\'s 0.5 probability cutoff strictly for single-case events',
      ],
      correctIndex: 1,
      correctExplanation:
        'Railton posits an objective *ideal explanatory text* containing full nomic and causal derivations (including objective single-case propensities even for rare events), while noting actual scientists communicate *explanatory information* selectively illuminating parts of that ideal text.',
      teachingTakeaway: 'Railton: Reality holds the complete *ideal explanatory text*; human explanations transmit partial *illuminating slices* of it.',
      distractorAnalysis: {
        0: {
          trapName: 'Ideal-Text Literalism',
          whyTempting: 'Misses Railton\'s crucial distinction.',
          refutation: 'Railton explicitly argues partial slices suffice to convey genuine *explanatory information* without reciting the full text.',
        },
        2: {
          trapName: 'Determinism Dogma',
          whyTempting: 'Sounds like Einstein vs. Bohr.',
          refutation: 'Railton\'s DNP explicitly accommodates *irreducible objective probabilities* (e.g., alpha-decay propensities).',
        },
        3: {
          trapName: 'IS Hangover',
          whyTempting: 'Confuses DNP with Hempel\'s IS.',
          refutation: 'Railton explicitly allows low-probability outcomes (e.g., rare nuclear decay) to be explained by citing their true chance mechanism.',
        },
      },
    },
    {
      id: 'mcq-17-016',
      number: 16,
      tier: 'Expert',
      subfield: 'covering-law-unification',
      topic: 'Strevens\' Kairetic Account',
      sourceAnchor: 'Michael Strevens, Depth: An Account of Scientific Explanation (2008)',
      stem: 'In Michael Strevens\' *kairetic* account, how do we identify which causal influences belong in a genuine explanation of event E rather than being irrelevant micro-noise?',
      options: [
        'Keep only those coarse-grained properties that remain *difference-makers* in a causal entailment model—abstracting away all specific details whose replacement leaves E entailed',
        'Include every particle interaction inside E\'s backward light cone without abstraction',
        'Include only factors that raise the unconditional probability of E above 0.95',
        'Choose whichever variable appears first alphabetically in the researcher\'s code',
      ],
      correctIndex: 0,
      correctExplanation:
        'Strevens combines causal entailment with *kairetic abstraction*: strip away concrete details (e.g., exact air molecules hitting a breaking window) until removing or replacing any remaining high-level condition breaks the causal derivation of E.',
      teachingTakeaway: 'Kairetic = "causal difference-making via maximally abstract entailment" (keep only what actually makes a difference).',
      distractorAnalysis: {
        1: {
          trapName: 'Light-Cone Kitchen Sink',
          whyTempting: 'Reflects Salmon/Railton completeness.',
          refutation: 'Strevens argues dumping every micro-detail destroys explanatory *depth* by obscuring true difference-makers.',
        },
        2: {
          trapName: 'IS Threshold Confusion',
          whyTempting: 'Imports Hempel.',
          refutation: 'Kairetic explanation handles low-probability stochastic difference-makers cleanly.',
        },
        3: {
          trapName: 'Nonsense Heuristic',
          whyTempting: 'Obviously false.',
          refutation: 'Difference-making is an objective causal-entailment criterion, not syntactic ordering.',
        },
      },
    },
    {
      id: 'mcq-17-017',
      number: 17,
      tier: 'Basic',
      subfield: 'covering-law-unification',
      topic: 'Accidental Generalizations vs. Laws',
      sourceAnchor: 'Nelson Goodman (1955); Hempel (1965)',
      stem: 'Compare (L1) "All spheres of pure gold have diameter less than 1 mile" with (L2) "All spheres of enriched uranium-235 have diameter less than 1 mile." Why can (L2) anchor a DN explanation while (L1) cannot?',
      options: [
        'Because (L2) reflects a physical critical-mass law supporting counterfactuals, whereas (L1) is an *accidental generalization*—we could cast a mile-wide gold sphere if rich enough',
        'Because gold is chemically heavier per atom than uranium',
        'Because (L1) contains the word "gold," which violates Hempel\'s empirical content condition R3',
        'Because uranium-235 decays probabilistically whereas gold does not',
      ],
      correctIndex: 0,
      correctExplanation:
        'Hans Reichenbach\'s famous pair isolates nomic necessity from mere universal truth: a 1-mile U-235 sphere would explode due to critical mass (lawlike/counterfactual-supporting), whereas nothing physically forbids a 1-mile gold sphere.',
      teachingTakeaway: 'Explanatory laws support counterfactuals ("if you built one, it would detonate"); accidental truths do not.',
      distractorAnalysis: {
        1: {
          trapName: 'Atomic Mass Error',
          whyTempting: 'Sounds like a chemistry fact.',
          refutation: 'Uranium (235) is actually heavier per atom than gold (197)—and neither explains critical mass.',
        },
        2: {
          trapName: 'Predicate Misreading',
          whyTempting: 'Confuses Goodman\'s "grue" qualitative-predicate problem with concrete substance names.',
          refutation: '"Gold" has straightforward empirical content.',
        },
        3: {
          trapName: 'Decay Distractor',
          whyTempting: 'True that U-235 decays, irrelevant to the critical-mass explosion boundary.',
          refutation: 'Critical chain-reaction fission—not passive half-life—sets the size limit.',
        },
      },
    },
    {
      id: 'mcq-17-018',
      number: 18,
      tier: 'Intermediate',
      subfield: 'covering-law-unification',
      topic: 'Screening Off in Statistical Relevance',
      sourceAnchor: 'Hans Reichenbach (1956); Wesley Salmon (1971)',
      stem: 'In Wesley Salmon\'s Statistical Relevance framework, what does it mean to say variable C *screens off* variable A from B (e.g., atmospheric pressure C screens off barometer reading A from storm B)?',
      options: [
        'P(B | A) equals zero whenever C occurs',
        'C physically blocks light rays from hitting barometer A',
        'A causes C, which in turn eliminates B completely',
        'P(B | A & C) = P(B | C), meaning once we know C, learning A adds zero further predictive information about B',
      ],
      correctIndex: 3,
      correctExplanation:
        'Screening off formalizes conditional independence: `P(B | A & C) = P(B | C)` while `P(B | A) != P(B)`. Knowing the true atmospheric pressure C renders the barometer reading A statistically redundant for predicting the storm B.',
      teachingTakeaway: 'Screening off (`P(B | A & C) = P(B | C)`) exposes spurious symptoms and isolates common causes.',
      distractorAnalysis: {
        1: {
          trapName: 'Physical Shield Literalism',
          whyTempting: 'Takes "screen" literally.',
          refutation: 'Screening off is a probabilistic conditional-independence relation, not a physical barrier.',
        },
        2: {
          trapName: 'Causal Chain Inversion',
          whyTempting: 'Turns common cause into mediator.',
          refutation: 'In a barometer-storm fork, C is the *common cause* of A and B, not caused by A.',
        },
        0: {
          trapName: 'Zero-Probability Mistake',
          whyTempting: 'Confuses independence with impossibility.',
          refutation: 'Screening off preserves whatever positive probability C gives B.',
        },
      },
    },
    {
      id: 'mcq-17-019',
      number: 19,
      tier: 'Advanced',
      subfield: 'covering-law-unification',
      topic: 'Unificationism vs. Causal Asymmetry',
      sourceAnchor: 'Eric Barnes (1992); James Woodward (2003)',
      stem: 'What classic objection challenges Philip Kitcher\'s claim that causal directionality itself can be derived solely from global unification?',
      options: [
        'Unificationism always prefers biological explanations over physical ones',
        'Kitcher\'s argument patterns cannot represent differential equations in classical mechanics',
        'In deterministic time-symmetric mechanics, predicting past states from final states uses the exact same stringent patterns as predicting future states from initial states—leaving unification unable to prefer forward causation',
        'Stringent patterns require empirical premises to be false',
      ],
      correctIndex: 2,
      correctExplanation:
        'Barnes and Woodward point out that because Newtonian or Hamiltonian laws are time-reversal invariant, a "retrodictive" systematization deriving earlier states from later states is just as compact and stringent as a forward causal one—requiring extra causal or thermodynamic asymmetry.',
      teachingTakeaway: 'Global deductive compactness cannot by itself distinguish forward causal explanation from time-reversed retrodiction.',
      distractorAnalysis: {
        1: {
          trapName: 'Expressive Limit Myth',
          whyTempting: 'Questions formal logic.',
          refutation: 'Kitcher explicitly embeds differential equations inside mathematical argument patterns.',
        },
        0: {
          trapName: 'Discipline Flip',
          whyTempting: 'Inverts physics/biology stereotypes.',
          refutation: 'Unificationism often favors fundamental unifying physics over fragmented rules.',
        },
        3: {
          trapName: 'Elgin Swap',
          whyTempting: 'Imports non-factive epistemology.',
          refutation: 'Kitcher requires accepted truths in K.',
        },
      },
    },
    {
      id: 'mcq-17-020',
      number: 20,
      tier: 'Expert',
      subfield: 'covering-law-unification',
      topic: 'Can Covering Laws Explain General Laws?',
      sourceAnchor: 'Hempel & Oppenheim (1948), Footnote 33',
      stem: 'What notorious dilemma did Hempel and Oppenheim admit in Footnote 33 of their 1948 paper regarding the DN explanation of *general laws* (e.g., deriving Kepler\'s laws from Newton\'s laws)?',
      options: [
        'Universal generalizations cannot logically entail narrower empirical laws',
        'Any conjunction of two unrelated laws `L1 & L2` trivially entails `L1`, allowing an unexplanatory "conjoin-and-deduce" trick unless stronger non-triviality criteria block it',
        'Kepler\'s laws are strictly incompatible with Newton\'s laws even as approximations',
        'General laws can only be explained by statistical surveys, never deduction',
      ],
      correctIndex: 1,
      correctExplanation:
        'If you explain Boyle\'s law by conjoining Boyle\'s law with Hooke\'s law (`B & H => B`), you satisfy R1–R4 vacuously! Fixing this without barring legitimate derivations (Newton => Kepler) proved notoriously hard—motivating Kitcher\'s unificationism.',
      teachingTakeaway: 'Footnote 33 problem: conjoining two laws trivially deduces each half without explaining either.',
      distractorAnalysis: {
        0: {
          trapName: 'Logic Denial',
          whyTempting: 'Misreads deduction.',
          refutation: 'Universal rules routinely entail specialized sub-laws deductively.',
        },
        2: {
          trapName: 'Approximation Overstatement',
          whyTempting: 'Newton actually corrects Kepler slightly (planetary perturbations).',
          refutation: 'Footnote 33 is a *formal logical* dilemma about law conjunction, independent of orbital perturbation corrections.',
        },
        3: {
          trapName: 'Induction Swap',
          whyTempting: 'Reverses covering-law direction.',
          refutation: 'Higher laws explain lower laws *deductively* in Hempel\'s scheme.',
        },
      },
    },

    // ======================== SUBFIELD 2: INTERVENTIONISM, MECHANISTIC & NON-CAUSAL EXPLANATION (21..40) ========================
    {
      id: 'mcq-17-021',
      number: 21,
      tier: 'Basic',
      subfield: 'causal-mechanistic',
      topic: 'Ideal Intervention Definition',
      sourceAnchor: 'James Woodward, Making Things Happen (2003), Ch. 3',
      stem: 'In James Woodward\'s interventionist theory, why must an *ideal intervention* I on X (with respect to Y) sever all other causal arrows entering X?',
      options: [
        'To guarantee that only human laboratory technicians—never nature—count as interventions',
        'To ensure that any observed change in Y reflects X\'s causal influence on Y rather than upstream confounders or alternative paths from I directly to Y',
        'To prove that X has zero physical mass or energy',
        'To force every biological generalization to become exceptionless across the universe',
      ],
      correctIndex: 1,
      correctExplanation:
        'Arrow-breaking isolates X\'s downstream causal effect on Y: if I left upstream common causes intact or poked Y directly, changes in Y would confound correlation with causation.',
      teachingTakeaway: 'Surgical arrow-breaking + no direct I->Y shortcut = clean causal test of X -> Y.',
      distractorAnalysis: {
        0: {
          trapName: 'Anthropocentric Myth',
          whyTempting: '"Intervention" sounds like a scientist turning knobs.',
          refutation: 'Woodward explicitly defines "natural interventions" where nature supplies an exogenous shock without human hands.',
        },
        2: {
          trapName: 'Immateriality Nonsense',
          whyTempting: 'Confuses abstract graph edges with massless ghosts.',
          refutation: 'Interventions manipulate real physical variables.',
        },
        3: {
          trapName: 'Law-Absolutism Trap',
          whyTempting: 'Imports Hempel.',
          refutation: 'Woodward replaces universal laws with *limited-range invariance*.',
        },
      },
    },
    {
      id: 'mcq-17-022',
      number: 22,
      tier: 'Basic',
      subfield: 'causal-mechanistic',
      topic: 'MDC Entities and Activities',
      sourceAnchor: 'Machamer, Darden & Craver, "Thinking about Mechanisms" (2000)',
      stem: 'Why do Machamer, Darden, and Craver (MDC) insist on a *dualism* of both entities and activities in mechanistic explanation?',
      options: [
        'Because entities supply the organized structural parts, while activities supply the dynamic causal productivity—neither nouns without verbs nor verbs without nouns capture how mechanisms work',
        'Because MDC endorse Cartesian mind-body substance dualism in neuroscience',
        'Because activities exist in physics while entities exist exclusively in sociology',
        'Because universal laws of nature require two separate axioms per neuron',
      ],
      correctIndex: 0,
      correctExplanation:
        'MDC argue mechanisms are unintelligible without *both* static/organized components (ion channels, enzymes) and the productive changes they execute (opening, binding, phosphorylating).',
      teachingTakeaway: 'MDC dualism = ontological pairing of organized *entities* (nouns) and productive *activities* (verbs), NOT Cartesian souls.',
      distractorAnalysis: {
        1: {
          trapName: 'Descartes Trap',
          whyTempting: 'Sees the word "dualism."',
          refutation: 'MDC\'s dualism is completely physical/biological (parts vs. doings), unrelated to immaterial souls.',
        },
        2: {
          trapName: 'Discipline Partition Error',
          whyTempting: 'Splits sciences artificially.',
          refutation: 'Every mechanism across molecular biology, neuroscience, and engineering contains both entities and activities.',
        },
        3: {
          trapName: 'Axiomatic Law Import',
          whyTempting: 'Reverts to Hempel.',
          refutation: 'MDC deliberately move away from covering-law axioms toward productive continuity.',
        },
      },
    },
    {
      id: 'mcq-17-023',
      number: 23,
      tier: 'Intermediate',
      subfield: 'causal-mechanistic',
      topic: 'Pearl\'s Ladder & Graph Surgery',
      sourceAnchor: 'Judea Pearl, Causality (2009); The Book of Why (2018)',
      stem: 'How does Judea Pearl\'s Structural Causal Model compute the interventional distribution `P(Y | do(X = x))` differently from ordinary observational conditioning `P(Y | X = x)`?',
      options: [
        'It ignores all downstream mediators between X and Y',
        'It multiplies `P(Y | X = x)` by the total sample size N of the dataset',
        'It reverses every arrow in the causal DAG so effects point backward to causes',
        'It replaces X\'s structural equation `f_X` with the constant `X = x` (deleting all incoming arrows into X) before propagating probabilities downstream, whereas conditioning leaves the graph intact',
      ],
      correctIndex: 3,
      correctExplanation:
        'The `do`-operator performs *graph surgery* (mutilating the DAG by severing arrows entering X), ensuring variations in Y reflect only causal consequences of setting X, free of back-door confounding.',
      teachingTakeaway: '`P(Y | X = x)` observes in the unedited graph; `P(Y | do(X = x))` amputates arrows into X.',
      distractorAnalysis: {
        1: {
          trapName: 'Sample-Size Myth',
          whyTempting: 'Frequentist jargon.',
          refutation: 'Big data (`N -> infinity`) never turns passive correlation into intervention without causal adjustment.',
        },
        2: {
          trapName: 'Graph Inversion',
          whyTempting: 'Mixes up Bayes inversion with graph surgery.',
          refutation: 'Arrows downstream of X stay pointing forward from X to Y.',
        },
        0: {
          trapName: 'Mediator Erasure',
          whyTempting: 'Confuses total effect with direct effect.',
          refutation: 'Total interventional effect `do(X = x)` specifically propagates *through* all downstream mediators between X and Y.',
        },
      },
    },
    {
      id: 'mcq-17-024',
      number: 24,
      tier: 'Intermediate',
      subfield: 'causal-mechanistic',
      topic: 'Lewisian Late Preemption',
      sourceAnchor: 'David Lewis, "Causation" (1973) & "Causation as Influence" (2000)',
      stem: 'Why does the classic Suzy-and-Billy rock-throwing case ("Suzy\'s rock shatters the bottle a split-second before Billy\'s arrives") defeat David Lewis\'s simple 1973 counterfactual theory of causation?',
      options: [
        'Because neither Suzy nor Billy exists in closest possible worlds',
        'Because rocks cannot transmit conserved momentum in Lewisian possible worlds',
        'Because Suzy\'s throw actually caused the shattering, yet the simple counterfactual "if Suzy had not thrown, the bottle would not have shattered" is *false* (Billy\'s backup rock would have shattered it)',
        'Because counterfactuals cannot represent events ordered in time',
      ],
      correctIndex: 2,
      correctExplanation:
        'In *late preemption*, Suzy is undeniably the actual cause of the bottle breaking, yet Billy\'s waiting backup throw destroys counterfactual dependence between Suzy\'s throw and the bottle breaking—forcing Lewis to later switch to *causation as influence* (timing/manner sensitivity).',
      teachingTakeaway: 'Backup causes (preemption) break naive "but-for" counterfactual dependence despite clear actual causation.',
      distractorAnalysis: {
        1: {
          trapName: 'Dowe Import',
          whyTempting: 'Uses conserved-quantity language.',
          refutation: 'Actually, Salmon/Dowe handle rock-throwing preemption easily via unbroken momentum lines—it is *Lewis\'s counterfactuals* that struggle.',
        },
        0: {
          trapName: 'Modal Realism Distortion',
          whyTempting: 'Mocks Lewisian possible worlds.',
          refutation: 'Closest worlds retain ordinary actors like Suzy and Billy.',
        },
        3: {
          trapName: 'Time-Blindness Error',
          whyTempting: 'Confuses counterfactuals with static logic.',
          refutation: 'Lewis explicitly fixes temporal asymmetry in closest-world similarity metrics.',
        },
      },
    },
    {
      id: 'mcq-17-025',
      number: 25,
      tier: 'Advanced',
      subfield: 'causal-mechanistic',
      topic: 'Yablo–Craver Proportionality',
      sourceAnchor: 'Stephen Yablo (1992); Carl Craver (2007); James Woodward (2010)',
      stem: 'In Stephen Yablo\'s famous example of Sophie the pigeon—trained to peck at any *red* triangle and presented with a *scarlet* triangle—why does saying "The triangle\'s being *red* caused Sophie to peck" beat "The triangle\'s being *scarlet* caused Sophie to peck"?',
      options: [
        'Because "red" is a fundamental micro-physical natural kind in quantum electrodynamics',
        'Because pigeons are physically incapable of seeing bright scarlet wavelengths',
        'Because "red" satisfies *proportionality*: it is specific enough to ensure pecking yet broad enough not to exclude other shades (crimson, vermilion) that would equally make Sophie peck',
        'Because higher-level labels always eliminate the underlying physical photons',
      ],
      correctIndex: 2,
      correctExplanation:
        'Proportionality requires a cause to match its effect\'s counterfactual grain: "scarlet" is *overly specific* (if it had been crimson instead of scarlet, Sophie still would have pecked!), whereas "colored" is *overly broad* (blue wouldn\'t make her peck). "Red" hits the proportional sweet spot.',
      teachingTakeaway: 'Proportionality = right causal grain: neither too narrow (scarlet) nor too broad (colored), just right (red).',
      distractorAnalysis: {
        1: {
          trapName: 'Empirical Fabrication',
          whyTempting: 'Invents pigeon optics.',
          refutation: 'Sophie literally sees and pecks at the scarlet triangle.',
        },
        0: {
          trapName: 'Physics Reductionism Error',
          whyTempting: 'Appeals to QED.',
          refutation: 'Yablo uses "red" specifically to vindicate *macro/higher-level* causal relevance.',
        },
        3: {
          trapName: 'Exclusion Fallacy',
          whyTempting: 'Echoes Kim\'s causal exclusion.',
          refutation: 'Proportionality governs *explanatory fit* across levels, without denying physical photon implementation.',
        },
      },
    },
    {
      id: 'mcq-17-026',
      number: 26,
      tier: 'Advanced',
      subfield: 'causal-mechanistic',
      topic: 'Craver\'s Mutual Manipulability',
      sourceAnchor: 'Carl F. Craver, Explaining the Brain (2007), Ch. 4',
      stem: 'Why does Carl Craver require *both* bottom-up (intervene on part X -> change whole S) and top-down (intervene on whole S -> change part X) manipulability to establish constitutive relevance?',
      options: [
        'Because bottom-up interventions violate conservation of energy unless balanced by top-down ones',
        'Because unidirectional influence could reflect a mere *etiological precursor* or *sterile byproduct*, whereas bidirectional change across spatiotemporal containment confirms X is an active constitutive component of S',
        'Because top-down interventions prove immaterial mental substances act downward on brain molecules',
        'Because neuroscientists lack tools to measure single neurons directly',
      ],
      correctIndex: 1,
      correctExplanation:
        'A prior trigger (e.g., visual flash before memory) changes S without S changing it back, and a passive side-effect (e.g., metabolic heat or fMRI BOLD signal) changes when S runs without altering S when tweaked directly. Mutual manipulability filters both out.',
      teachingTakeaway: 'Bottom-up filters out passive epiphenomena (heat/noise); top-down filters out prior triggers outside the mechanism.',
      distractorAnalysis: {
        0: {
          trapName: 'Thermodynamic Nonsense',
          whyTempting: 'Invokes conservation laws.',
          refutation: 'Energy conservation holds trivially during any single intervention.',
        },
        2: {
          trapName: 'Substance Dualism Trap',
          whyTempting: 'Misreads "top-down."',
          refutation: 'Craver\'s top-down intervention simply engages the whole organism\'s task/behavior (e.g., navigating a water maze), not a disembodied soul.',
        },
        3: {
          trapName: 'Tech Myth',
          whyTempting: 'Sounds plausible historically.',
          refutation: 'Single-unit electrophysiology and optogenetics routinely manipulate micro-components directly.',
        },
      },
    },
    {
      id: 'mcq-17-027',
      number: 27,
      tier: 'Expert',
      subfield: 'causal-mechanistic',
      topic: 'Baumgartner\'s Fat-Handedness Objection',
      sourceAnchor: 'Michael Baumgartner & Alexander Gebharter (2016); Carl Craver et al. (2021)',
      stem: 'What logical tension does Michael Baumgartner\'s "fat-handedness" critique expose in Craver\'s combination of Woodwardian ideal interventions and interlevel constitution?',
      options: [
        'Because whole-system behavior S *supervenes* on its parts, any top-down intervention on S necessarily co-alters its lower-level physical realizers simultaneously—violating Woodward\'s requirement that an ideal intervention not touch alternative paths to the target',
        'Because physical surgeons always lack micro-pipettes small enough for rat hippocampi',
        'Because constitutive parts cannot share the same spatial coordinates as the whole mechanism',
        'Because Woodward\'s interventionism forbids measuring time-series variables',
      ],
      correctIndex: 0,
      correctExplanation:
        'Under Woodward\'s original surgical rules, intervening on S cannot directly touch X except *through* S—yet if S supervenes on X (and its co-parts), there is no physically possible intervention on S that isn\'t "fat-handed" across the subvening base, forcing Craver and Gebharter to revise how interlevel interventions are defined.',
      teachingTakeaway: 'Fat-handedness = you cannot wiggle a supervenient whole S without simultaneously wiggling its physical parts.',
      distractorAnalysis: {
        1: {
          trapName: 'Literal Dexterity Error',
          whyTempting: 'Takes "fat-handed" as lab clumsiness.',
          refutation: 'Fat-handedness is a *conceptual/metaphysical* necessity of supervenience, not clumsy tweezers.',
        },
        2: {
          trapName: 'Mereology Inversion',
          whyTempting: 'Reverses part-whole containment.',
          refutation: 'Constitutive parts *by definition* occupy sub-regions inside the whole.',
        },
        3: {
          trapName: 'Dynamics Myth',
          whyTempting: 'Misstates Woodward.',
          refutation: 'Woodwardian variables routinely index time-series states.',
        },
      },
    },
    {
      id: 'mcq-17-028',
      number: 28,
      tier: 'Advanced',
      subfield: 'causal-mechanistic',
      topic: 'Lange\'s Distinctively Mathematical Explanations',
      sourceAnchor: 'Marc Lange, Because Without Cause (2017)',
      stem: 'Why does Marc Lange argue that Euler\'s graph-theoretic proof about the Seven Bridges of Königsberg constitutes a *distinctively non-causal* explanation of why no pedestrian completed the tour?',
      options: [
        'Because mathematical theorems act as non-physical psychokinetic causes pushing walkers backward',
        'Because pedestrians in 18th-century Königsberg were forbidden by city law from walking on Sundays',
        'Because bridges have zero physical mass or conserved energy',
        'Because the network topology (four landmasses each with an odd number of bridges) imposes a *stronger modal necessity* than any contingent causal forces of stone, muscle, or gravity',
      ],
      correctIndex: 3,
      correctExplanation:
        'Euler\'s theorem shows that *regardless* of how fast you run, what shoes you wear, or even if physical force constants changed, an Eulerian walk across 4 odd-degree vertices is impossible—explaining via *modal constraint* stronger than physical causation.',
      teachingTakeaway: 'Non-causal mathematical explanations work by showing an outcome holds with *stronger modal necessity* than contingent causal laws.',
      distractorAnalysis: {
        1: {
          trapName: 'Historical Fabrication',
          whyTempting: 'Adds concrete color.',
          refutation: 'The puzzle is pure graph connectivity, not municipal curfews.',
        },
        2: {
          trapName: 'Physical Denial',
          whyTempting: 'Confuses abstract graphs with immaterial bridges.',
          refutation: 'Physical bridges do have mass; the *explanation* works by abstracting to vertex degrees.',
        },
        0: {
          trapName: 'Platonist Force Caricature',
          whyTempting: 'Assumes non-causal means ghostly causation.',
          refutation: 'Lange explicitly denies mathematical entities exert causal pushes—they *constrain* what causal trajectories are possible.',
        },
      },
    },
    {
      id: 'mcq-17-029',
      number: 29,
      tier: 'Advanced',
      subfield: 'causal-mechanistic',
      topic: 'Topological Explanation in Network Neuroscience',
      sourceAnchor: 'Philippe Huneman (2010); Daniel Kostić (2020)',
      stem: 'How does a *topological explanation* in network neuroscience (e.g., explaining global cognitive efficiency or seizure spread via small-world graph clustering and short path lengths) differ from a standard MDC mechanistic explanation?',
      options: [
        'It requires Hempel\'s IS high-probability threshold (>0.9)',
        'It relies exclusively on single-cell patch-clamp recordings of potassium channels',
        'It denies that real brains contain physical neurons or axons',
        'It explains system-level resilience or efficiency via abstract *graph-theoretic invariants* that hold across vastly different micro-substrates and synaptic activities, rather than tracing specific entity-activity productive chains',
      ],
      correctIndex: 3,
      correctExplanation:
        'Huneman and Kostić demonstrate that topological explanations derive explanatory power from *structural/connectivity invariants* (scale-free degree distributions, small-world modularity) independent of detailed entity-activity physics—forming a genuine non-mechanistic strand in biology and neuroscience.',
      teachingTakeaway: 'Topological explanation = abstract network geometry explains macro-properties across diverse physical substrates.',
      distractorAnalysis: {
        1: {
          trapName: 'Micro-Mechanistic Swap',
          whyTempting: 'Patch-clamp is classic neuroscience.',
          refutation: 'Ion-channel kinetics are textbook *MDC mechanisms*, the exact contrast to macro-topological graph invariants.',
        },
        2: {
          trapName: 'Anti-Physicalist Strawman',
          whyTempting: 'Confuses abstraction with immaterialism.',
          refutation: 'Brains realize the network physically; the *explanation* abstracts away from micro-identities.',
        },
        0: {
          trapName: 'IS Hangover',
          whyTempting: 'Imports Hempel.',
          refutation: 'Graph-theoretic explanations do not depend on Hempel\'s IS threshold.',
        },
      },
    },
    {
      id: 'mcq-17-030',
      number: 30,
      tier: 'Expert',
      subfield: 'causal-mechanistic',
      topic: 'Batterman\'s Asymptotic & Renormalization Group (RG) Explanation',
      sourceAnchor: 'Robert W. Batterman, The Devil in the Details (2002) & "Autonomy of Scales" (2019)',
      stem: 'Why does Robert Batterman argue that Renormalization Group (RG) explanations of *universality* in phase transitions challenge micro-reductive causal fundamentalism?',
      options: [
        'Because RG methods prove thermodynamic systems never contain finite numbers of atoms',
        'Because quantum mechanics breaks down above room temperature inside iron magnets',
        'Because fluids, magnets, and alloys with wildly different micro-physics exhibit identical critical exponents—explained only by taking asymptotic continuum limits and showing micro-details wash out near RG fixed points',
        'Because Batterman rejects mathematics in favor of qualitative verbal metaphors',
      ],
      correctIndex: 2,
      correctExplanation:
        'Why do boiling water and a cooling ferromagnet share the exact same critical exponent (`beta ~ 0.326`) despite utterly different molecules? RG coarse-graining shows almost all micro-Hamiltonian details are *irrelevant* near fixed points—leaving dimensionality and symmetry as the true macro-explainers.',
      teachingTakeaway: 'RG universality: macro-behavior converges across totally different micro-substrates because RG flow deletes micro-details.',
      distractorAnalysis: {
        1: {
          trapName: 'Fake Physics Claim',
          whyTempting: 'Drops quantum jargon.',
          refutation: 'Quantum mechanics still governs iron atoms; RG explains why those differences don\'t matter at criticality.',
        },
        0: {
          trapName: 'Literal Infinity Trap',
          whyTempting: 'RG uses the `N -> infinity` thermodynamic limit mathematically.',
          refutation: 'Batterman treats the infinite limit as an indispensable mathematical tool for explaining macro-regularities in *finite* systems, not a literal claim that iron bars have infinite atoms.',
        },
        3: {
          trapName: 'Anti-Math Inversion',
          whyTempting: 'Exact opposite of Batterman.',
          refutation: 'Batterman\'s entire critique relies on sophisticated *asymptotic mathematics*.',
        },
      },
    },
    {
      id: 'mcq-17-031',
      number: 31,
      tier: 'Basic',
      subfield: 'causal-mechanistic',
      topic: 'Mechanism Sketches vs. Schemas',
      sourceAnchor: 'Machamer, Darden & Craver (2000); Craver & Darden (2013)',
      stem: 'In New Mechanist philosophy of science, what distinguishes an incomplete *mechanism sketch* from a mature *mechanism schema*?',
      options: [
        'A mechanism sketch is drawn with pencil, whereas a mechanism schema requires Python code',
        'A mechanism sketch contains black-box placeholder "filler terms" ("somehow activates") masking unknown entities/activities, whereas a schema is a verified abstract description whose gaps are filled in',
        'A mechanism schema uses Hempel\'s universal covering laws with zero entities',
        'A mechanism sketch applies only to chemistry while schemas apply exclusively to astronomy',
      ],
      correctIndex: 1,
      correctExplanation:
        'MDC distinguish heuristic *sketches* (which flag missing productive links via black boxes or generic filler verbs like "triggers") from *schemas* (abstracted templates of verified entities, activities, and organization ready to be instantiated in concrete cases).',
      teachingTakeaway: 'Sketch = contains black-box "filler" gaps; Schema = verified abstract template of productive continuity.',
      distractorAnalysis: {
        0: {
          trapName: 'Medium Literalism',
          whyTempting: 'Takes "sketch" graphically.',
          refutation: 'Both sketches and schemas can be drawn or written; the difference is epistemic completeness of productive continuity.',
        },
        2: {
          trapName: 'Covering-Law Reversion',
          whyTempting: 'Confuses abstraction with Hempelian laws.',
          refutation: 'Mechanism schemas still abstract over *entities and activities*, not pure deductive laws.',
        },
        3: {
          trapName: 'Discipline Partition Error',
          whyTempting: 'Random domain split.',
          refutation: 'Sketches evolve into schemas across biology, neuroscience, and molecular medicine alike.',
        },
      },
    },
    {
      id: 'mcq-17-032',
      number: 32,
      tier: 'Basic',
      subfield: 'causal-mechanistic',
      topic: 'Etiological vs. Constitutive Explanation',
      sourceAnchor: 'Carl F. Craver, Explaining the Brain (2007)',
      stem: 'Which example correctly illustrates a *constitutive* (interlevel) explanation rather than an *etiological* (diachronic causal) explanation?',
      options: [
        'Explaining how a car\'s battery, starter motor, and pistons working together *make up* the engine\'s current running state',
        'Explaining how yesterday\'s lightning strike ignited today\'s forest fire',
        'Explaining how an untreated infection caused fever three days later',
        'Explaining how dropping a glass onto tile caused it to shatter',
      ],
      correctIndex: 0,
      correctExplanation:
        'Constitutive explanations unpack how organized lower-level components acting *simultaneously inside a system* realize a higher-level phenomenon, whereas lightning->fire, infection->fever, and drop->shatter trace earlier events causing later ones.',
      teachingTakeaway: 'Etiological = earlier A causes later B; Constitutive = organized parts X1...Xn realize whole S.',
      distractorAnalysis: {
        1: {
          trapName: 'Diachronic Chain',
          whyTempting: 'Classic physical causation.',
          refutation: 'Lightning precedes the forest fire as a separate earlier cause—textbook *etiological* explanation.',
        },
        2: {
          trapName: 'Clinical Time-Lag',
          whyTempting: 'Biological context.',
          refutation: 'Infection preceding fever across days is a diachronic etiological pathway.',
        },
        3: {
          trapName: 'Triggering Event',
          whyTempting: 'Everyday physics example.',
          refutation: 'Dropping precedes shattering—diachronic etiology, not interlevel part-whole constitution.',
        },
      },
    },
    {
      id: 'mcq-17-033',
      number: 33,
      tier: 'Basic',
      subfield: 'causal-mechanistic',
      topic: 'Invariance vs. Exceptionless Universality',
      sourceAnchor: 'James Woodward, Making Things Happen (2003), Ch. 6',
      stem: 'Why does Woodward\'s *invariance* criterion rescue explanatory laws in economics, psychology, and biology even though those generalizations admit exceptions?',
      options: [
        'Because a generalization is explanatory whenever it reliably predicts how Y changes under *some* domain of interventions—even if it breaks outside that regime',
        'Because social sciences actually possess hidden 100% exceptionless laws identical to general relativity',
        'Because biological exceptions prove human free will violates causality',
        'Because invariance means an equation never changes its mathematical symbols across textbooks',
      ],
      correctIndex: 0,
      correctExplanation:
        'Unlike Hempel\'s demand for universal exceptionless laws, Woodwardian invariance is *range-relative*: Mendelian inheritance or Hooke\'s spring law breaks at extremes yet remains genuinely explanatory across the intervention range where it holds stably.',
      teachingTakeaway: 'Invariance is domain-graded: you don\'t need universal cosmic scope to explain robustly within a working range.',
      distractorAnalysis: {
        1: {
          trapName: 'Physics Parity Denial',
          whyTempting: 'Tries to upgrade special sciences to fundamental physics.',
          refutation: 'Special-science laws remain genuinely ceteris-paribus/exception-prone—and Woodward shows why that doesn\'t strip their explanatory power.',
        },
        2: {
          trapName: 'Metaphysical Leap',
          whyTempting: 'Connects exceptions to indeterminism.',
          refutation: 'Exceptions reflect boundary conditions and idealizations, not anti-causal free will.',
        },
        3: {
          trapName: 'Notational Confusion',
          whyTempting: 'Misreads "invariant."',
          refutation: 'Invariance means stability of the functional relation under *interventions*, not typographical stability.',
        },
      },
    },
    {
      id: 'mcq-17-034',
      number: 34,
      tier: 'Intermediate',
      subfield: 'causal-mechanistic',
      topic: 'Symmetric Overdetermination',
      sourceAnchor: 'David Lewis (1973, 2000); Carolina Sartorio (2007)',
      stem: 'In *symmetric overdetermination* (two identical firing-squad bullets strike a prisoner\'s heart at the exact same millisecond), why does naive counterfactual dependence break down?',
      options: [
        'Because counterfactuals cannot be evaluated for fatal medical events',
        'Because simultaneous bullets cancel each other out physically in midair',
        'Because no bullet ever carries conserved momentum in a firing squad',
        'Neither Shooter A nor Shooter B satisfies simple "but-for" dependence individually—had A not fired, B\'s bullet still would have killed the prisoner instantly—creating a puzzle of shared causal responsibility',
      ],
      correctIndex: 3,
      correctExplanation:
        'Unlike preemption (where one cause finishes first and blocks the backup), symmetric overdetermination involves two symmetrical, simultaneous sufficient causes—making individual "but-for" counterfactuals false for *both* shooters unless refined via subsets or Lewisian influence.',
      teachingTakeaway: 'Symmetric overdetermination = two simultaneous winners, zero individual "but-for" dependence.',
      distractorAnalysis: {
        1: {
          trapName: 'Physics Alteration',
          whyTempting: 'Changes the thought experiment.',
          refutation: 'Both bullets strike independently and lethally.',
        },
        2: {
          trapName: 'Dowe Misreading',
          whyTempting: 'Invokes conserved quantities.',
          refutation: 'Both bullets clearly carry conserved momentum.',
        },
        0: {
          trapName: 'Domain Restriction Myth',
          whyTempting: 'Arbitrary claim about medicine.',
          refutation: 'Counterfactuals routinely analyze clinical mortality.',
        },
      },
    },
    {
      id: 'mcq-17-035',
      number: 35,
      tier: 'Intermediate',
      subfield: 'causal-mechanistic',
      topic: 'Dynamic Mechanisms & Feedback Loops',
      sourceAnchor: 'William Bechtel & Adele Abrahamsen (2010)',
      stem: 'Why did William Bechtel and Adele Abrahamsen argue for *dynamic mechanistic explanation* in cases like circadian rhythms and oscillating biochemical loops?',
      options: [
        'Because differential equations prove mechanisms reduce completely to Hempel\'s DN model',
        'Because circadian clocks contain no physical proteins or genes',
        'Because nonlinear feedback oscillators lack a neat linear "start-to-termination" pipeline, requiring differential equations and computational simulation to track how component activities orchestrate rhythms over time',
        'Because living cells never exhibit cyclic feedback',
      ],
      correctIndex: 2,
      correctExplanation:
        'Classic MDC emphasized sequential start-to-finish stages; Bechtel & Abrahamsen showed that cyclic biological oscillators (like gene-transcription feedback loops) combine *mechanistic decomposition* (parts/activities) with *mathematical dynamical modeling* to explain emergent timing.',
      teachingTakeaway: 'Dynamic mechanistic explanation fuses part-activity decomposition with differential-equation feedback dynamics.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Materialist Claim',
          whyTempting: 'Contrasts math dynamics with wet biology.',
          refutation: 'Circadian clocks critically involve physical proteins (CLOCK, BMAL1, PER, CRY).',
        },
        0: {
          trapName: 'Hempelian Collapse',
          whyTempting: 'Sees equations and assumes DN.',
          refutation: 'Equations here parameterize *constitutive mechanism parts*, not universal covering laws.',
        },
        3: {
          trapName: 'Biological Falsehood',
          whyTempting: 'Opposite of reality.',
          refutation: 'Feedback loops are ubiquitous in cellular biology.',
        },
      },
    },
    {
      id: 'mcq-17-036',
      number: 36,
      tier: 'Intermediate',
      subfield: 'causal-mechanistic',
      topic: 'Rung 3 Counterfactuals in SCMs',
      sourceAnchor: 'Judea Pearl, Causality (2009), Ch. 7',
      stem: 'Why does Pearl place *Counterfactuals* (Rung 3: "Given I took aspirin and my headache vanished, would it have vanished had I not taken it?") strictly above *Interventions* (Rung 2: `P(Y | do(X))`)?',
      options: [
        'Because Rung 2 `do`-calculus forbids setting binary treatment variables to zero',
        'Because Rung 3 requires *abducting* unit-specific latent background factors U from the actual observed outcome before applying `do(X = x\')`—demanding full structural equations F, not just population interventional distributions',
        'Because counterfactuals can be read off directly from raw observational spreadsheets without a model',
        'Because Rung 3 abandons causal graphs entirely in favor of pure correlation',
      ],
      correctIndex: 1,
      correctExplanation:
        'A randomized trial gives Rung 2 population effects `P(Y | do(X))`, yet two different SCMs with identical interventional distributions can disagree on Rung 3 individual counterfactuals! Evaluating Rung 3 requires three steps: Abduction (update U given evidence), Action (`do(X = x\')`), and Prediction.',
      teachingTakeaway: 'Rung 2 (`do`) predicts population interventions; Rung 3 retrodicts unit-specific alternative worlds via Abduction-Action-Prediction.',
      distractorAnalysis: {
        0: {
          trapName: 'Syntax Misconception',
          whyTempting: 'Sounds like a technical restriction.',
          refutation: '`do(X = 0)` is standard in Rung 2.',
        },
        2: {
          trapName: 'Spreadsheet Illusion',
          whyTempting: 'Big-data optimism.',
          refutation: 'Even Rung 2 cannot be read from raw spreadsheets without causal structure, and Rung 3 is even more underdetermined by data.',
        },
        3: {
          trapName: 'Ladder Inversion',
          whyTempting: 'Reverses Pearl\'s hierarchy.',
          refutation: 'Rung 1 is passive correlation; Rung 3 sits at the *top* of causal structure.',
        },
      },
    },
    {
      id: 'mcq-17-037',
      number: 37,
      tier: 'Advanced',
      subfield: 'causal-mechanistic',
      topic: 'Modal Hierarchy in Non-Causal Explanation',
      sourceAnchor: 'Marc Lange, Because Without Cause (2017)',
      stem: 'Why does Marc Lange claim that conservation laws (like conservation of energy or parity invariance) can figure in *non-causal* explanations of physical regularities?',
      options: [
        'Because energy conservation is frequently violated in chemical laboratories',
        'Because they act as *meta-laws* or symmetry constraints holding across all possible causal force laws—explaining why *any* permissible dynamical law must obey them rather than acting as a particular causal push',
        'Because conservation laws are purely pragmatic conventions invented by accountants',
        'Because conservation laws only apply when no physical particles exist',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Lange\'s hierarchy of laws, symmetry principles and conservation laws enjoy *higher modal necessity* than particular force laws (gravitation, electromagnetism): they constrain *whatever* causal laws govern particles, explaining features like why a pendulum cannot rise higher than its release height without tracing micro-collisions.',
      teachingTakeaway: 'Meta-laws/symmetries constrain the space of *possible force laws*, yielding non-causal constraint explanations.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Falsehood',
          whyTempting: 'Confuses open-system loss with fundamental violation.',
          refutation: 'Energy conservation holds across closed chemical systems.',
        },
        2: {
          trapName: 'Conventionalist Caricature',
          whyTempting: 'Echoes Poincaré misreadings.',
          refutation: 'Lange treats conservation constraints as objective physical/modal facts, not arbitrary bookkeeping.',
        },
        3: {
          trapName: 'Vacuity Nonsense',
          whyTempting: 'Absurd restriction.',
          refutation: 'Conservation laws constrain actual interacting particle systems.',
        },
      },
    },
    {
      id: 'mcq-17-038',
      number: 38,
      tier: 'Advanced',
      subfield: 'causal-mechanistic',
      topic: 'Stability of Causal Explanations',
      sourceAnchor: 'James Woodward, "Causation in Biology: Stability, Specificity, and the Choice of Levels of Explanation" (2010)',
      stem: 'Beyond invariance and proportionality, what does Woodward mean by the *stability* of a causal relationship (e.g., why genetic mutations or macro-laws are prized over fragile coincidences)?',
      options: [
        'How wide a range of *background conditions* can vary without breaking the `X -> Y` causal generalization',
        'How many years a textbook stays in print without editing',
        'Whether X precedes Y by less than one microsecond',
        'Whether the causal relationship can be expressed without any variables',
      ],
      correctIndex: 0,
      correctExplanation:
        'A relationship `X -> Y` may hold under intervention in one delicate lab setup yet collapse if temperature or diet shifts slightly; *stability* measures how robustly the causal link continues holding across varying background contexts.',
      teachingTakeaway: 'Invariance = survives interventions on X; Stability = survives shifts in background context B.',
      distractorAnalysis: {
        1: {
          trapName: 'Sociological Pun',
          whyTempting: 'Plays on "stable."',
          refutation: 'Woodwardian stability is an objective modal/causal property, not publishing longevity.',
        },
        2: {
          trapName: 'Temporal Proximity Trap',
          whyTempting: 'Confuses stability with contiguity.',
          refutation: 'Slow evolutionary or macroeconomic causes can be highly stable across backgrounds.',
        },
        3: {
          trapName: 'Anti-Formalist Nonsense',
          whyTempting: 'Misreads causal modeling.',
          refutation: 'Stability explicitly characterizes relations *between* causal variables.',
        },
      },
    },
    {
      id: 'mcq-17-039',
      number: 39,
      tier: 'Expert',
      subfield: 'causal-mechanistic',
      topic: 'Causal Abstraction & Neural Interpretability',
      sourceAnchor: 'Paul K. Rubenstein et al. (2017); Atticus Geiger et al. (2021, 2024)',
      stem: 'How does the Rubenstein–Geiger theory of *Causal Abstraction* formalize when a simple human-interpretable symbolic algorithm faithfully explains a complex neural network?',
      options: [
        'When the neural network has zero nonlinear activation functions',
        'When a neural network generates fluent English paragraphs praising the researcher\'s hypothesis',
        'When every single neuron in the MLP is constrained to fire strictly monotonically',
        'When there exists an alignment mapping micro-activation subspaces to macro-variables such that intervening on high-level variables commutes with intervening on the corresponding aligned low-level neural subspaces',
      ],
      correctIndex: 3,
      correctExplanation:
        'Extending Pearl and Woodward across scales, Causal Abstraction checks *interventional commutation*: doing an interchange intervention on a macro-variable (e.g., flipping a boolean operator in an arithmetic model) produces the exact same behavioral shift as patching the aligned subspace inside the deep network.',
      teachingTakeaway: 'Causal Abstraction = exact interventional alignment across levels (do-macro commutes with do-micro).',
      distractorAnalysis: {
        1: {
          trapName: 'Self-Report Illusion',
          whyTempting: 'Conflates verbal plausibility with mechanistic fidelity.',
          refutation: 'Causal abstraction tests *interchange interventions* on hidden activations, ignoring chatbot prose.',
        },
        2: {
          trapName: 'Monotonicity Myth',
          whyTempting: 'Sounds like a regularization trick.',
          refutation: 'Aligned subspaces can live in distributed, non-monotonic, superposed directions.',
        },
        0: {
          trapName: 'Linearity Requirement Error',
          whyTempting: 'Confuses linear representations with linear networks.',
          refutation: 'Deep nonlinear networks routinely implement clean high-level causal abstractions.',
        },
      },
    },
    {
      id: 'mcq-17-040',
      number: 40,
      tier: 'Expert',
      subfield: 'causal-mechanistic',
      topic: 'Kostić\'s Topological Difference-Making',
      sourceAnchor: 'Daniel Kostić, "General Theory of Topological Explanations and Explanatory Asymmetry" (Philosophical Studies 2020)',
      stem: 'How does Daniel Kostić address the classic challenge of *explanatory asymmetry* inside non-causal topological explanations (e.g., why graph topology explains brain dynamics, not vice versa)?',
      options: [
        'By denying that topological explanations possess any asymmetry whatsoever',
        'By claiming network graphs are actually made of Hempel\'s deductive syllogisms',
        'By introducing *counterfactual/interventionist-style topological difference-making* plus perspectival/vertical-horizontal realization constraints showing how changing graph invariants shifts global dynamical capacities asymmetrically',
        'By reducing all graph theory back to Phil Dowe\'s momentum-exchange world lines',
      ],
      correctIndex: 2,
      correctExplanation:
        'A sharp puzzle for non-causal accounts is why small-worldness explains rapid global signal integration rather than integration explaining small-worldness. Kostić pairs *vertical realization* (network properties realize global capacities) with *horizontal counterfactuals* (how modifying clustering/path length alters dynamics).',
      teachingTakeaway: 'Kostić salvages asymmetry in non-causal graph explanations via realization dependence + topological counterfactuals.',
      distractorAnalysis: {
        1: {
          trapName: 'Hempelian Reversion',
          whyTempting: 'Mixes formal models.',
          refutation: 'Kostić explicitly builds beyond syntactic DN schemas.',
        },
        0: {
          trapName: 'Symmetry Surrender',
          whyTempting: 'Would abandon asymmetry.',
          refutation: 'Kostić\'s paper specifically aims to *solve* explanatory asymmetry for topological models.',
        },
        3: {
          trapName: 'CQ Reduction',
          whyTempting: 'Forces everything back into physics causation.',
          refutation: 'Topological invariants abstract *away* from specific conserved-quantity exchanges.',
        },
      },
    },

    // ======================== SUBFIELD 3: SCIENTIFIC UNDERSTANDING, TRANSPARENCY & EXPLAINABILITY THEORY (41..60) ========================
    {
      id: 'mcq-17-041',
      number: 41,
      tier: 'Basic',
      subfield: 'understanding-explainability',
      topic: 'De Regt\'s Pragmatic Understanding',
      sourceAnchor: 'Henk W. de Regt, Understanding Scientific Understanding (2017)',
      stem: 'Why did Henk de Regt reject treating scientific understanding as an "Aha!" psychological feeling of familiarity?',
      options: [
        'Because de Regt proved that only computers—never humans—can understand physics',
        'Because human scientists never experience emotions during laboratory work',
        'Because subjective "Aha!" feelings are neither necessary nor reliable—understanding must be anchored in an *objective pragmatic skill* to recognize qualitative consequences of a theory without exact calculation',
        'Because understanding requires memorizing every floating-point calculation by hand',
      ],
      correctIndex: 2,
      correctExplanation:
        'Hempel rightly exiled subjective "Aha!" feelings because false or mystical stories can feel comforting. De Regt rescues understanding epistemically by grounding it in *demonstrable inferential skill* using an intelligible theory.',
      teachingTakeaway: 'Understanding != warm feeling; Understanding = testable skill to anticipate qualitative theory consequences.',
      distractorAnalysis: {
        1: {
          trapName: 'Psychology Denial',
          whyTempting: 'Overstates anti-psychologism.',
          refutation: 'Scientists certainly feel excitement; the point is that feelings aren\'t the *epistemic criterion* of understanding.',
        },
        0: {
          trapName: 'Anti-Human Inversion',
          whyTempting: 'Reverses de Regt completely.',
          refutation: 'De Regt\'s contextual theory is explicitly centered on *human scientists\'* cognitive toolkits.',
        },
        3: {
          trapName: 'Calculation Literalism',
          whyTempting: 'Exact opposite of CIT.',
          refutation: 'De Regt defines intelligibility specifically as spotting qualitative behavior *without* performing exact calculations.',
        },
      },
    },
    {
      id: 'mcq-17-042',
      number: 42,
      tier: 'Basic',
      subfield: 'understanding-explainability',
      topic: 'Intelligibility Without Visualization',
      sourceAnchor: 'Henk W. de Regt (2017), Ch. 2 & 7',
      stem: 'What historical episode does de Regt highlight to prove that *visualizability* is NOT a universal requirement for scientific intelligibility?',
      options: [
        'Galileo\'s use of a wooden telescope to sketch lunar craters',
        'Heisenberg, Born, and Dirac\'s mastery of non-visualizable quantum mechanics via algebraic operators and symmetries, even as Schrödinger initially insisted on visualizable waves',
        'Watson and Crick building physical wire models of the DNA double helix',
        'Cartographers drawing Mercator projections of European coastlines',
      ],
      correctIndex: 1,
      correctExplanation:
        'While visual models (telescopes, DNA helices, maps) aid understanding in many domains, 1920s quantum physicists demonstrated genuine predictive and qualitative skill using abstract Hilbert-space operators—proving intelligibility is *contextual* rather than tied to 3D visualization.',
      teachingTakeaway: 'Visual pictures are one helpful *tool* for intelligibility, not an absolute prerequisite (quantum operators prove it).',
      distractorAnalysis: {
        0: {
          trapName: 'Visual Counter-Example',
          whyTempting: 'Famous scientific episode.',
          refutation: 'Galileo\'s moon sketches are paradigmatically *visual*—the opposite of non-visualizable intelligibility.',
        },
        2: {
          trapName: '3D-Model Counter-Example',
          whyTempting: 'Canonical discovery story.',
          refutation: 'DNA wire models exemplify visual-spatial intelligibility, not its dispensability.',
        },
        3: {
          trapName: 'Cartographic Misfit',
          whyTempting: 'Visual representation.',
          refutation: 'Maps rely directly on spatial visualization.',
        },
      },
    },
    {
      id: 'mcq-17-043',
      number: 43,
      tier: 'Basic',
      subfield: 'understanding-explainability',
      topic: 'Elgin\'s Felicitous Falsehoods',
      sourceAnchor: 'Catherine Z. Elgin, True Enough (2017)',
      stem: 'In Catherine Elgin\'s non-factive epistemology, why does the Ideal Gas Law (`PV = nRT`) yield genuine scientific understanding despite literally assuming false claims (zero-volume point molecules with zero attraction)?',
      options: [
        'Because those deliberate distortions *exemplify* real macro-level functional dependencies by screening off distracting micro-noise, making the model "true enough" within its domain',
        'Because real oxygen molecules truly have exactly zero physical volume at all pressures',
        'Because scientific understanding never involves any contact with empirical data',
        'Because false assumptions are automatically converted into true axioms by deductive logic',
      ],
      correctIndex: 0,
      correctExplanation:
        'Like a stylized subway map or frictionless inclined plane, `PV = nRT` omits negligible real-world intermolecular forces so that the pressure-volume-temperature relationship stands out cleanly (*exemplification*).',
      teachingTakeaway: 'Felicitous falsehoods distort deliberately to *exemplify* real patterns cleanly without drowning in micro-detail.',
      distractorAnalysis: {
        1: {
          trapName: 'Factual Denial',
          whyTempting: 'Defends truth by denying idealization.',
          refutation: 'Real gas molecules unequivocally have nonzero volume and van der Waals attraction.',
        },
        2: {
          trapName: 'Anti-Empiricism Strawman',
          whyTempting: 'Conflates non-factive with anti-empirical.',
          refutation: 'Elgin\'s models remain strictly accountable to empirical data through reflective equilibrium.',
        },
        3: {
          trapName: 'Logic Magic',
          whyTempting: 'Sounds formal.',
          refutation: 'Deductive logic cannot turn a false premise into a true proposition.',
        },
      },
    },
    {
      id: 'mcq-17-044',
      number: 44,
      tier: 'Basic',
      subfield: 'understanding-explainability',
      topic: 'Humphreysian Essential Opacity',
      sourceAnchor: 'Paul Humphreys, "The Philosophical Novelty of Computer Simulation Methods" (Synthese 2009)',
      stem: 'Why does Paul Humphreys say a large numerical simulation or deep neural network remains *essentially epistemically opaque* even after every line of source code and trained weight is published openly?',
      options: [
        'Because Python syntax is fundamentally untranslatable into English',
        'Because open-source licenses legally prohibit researchers from reading neural network weights',
        'Because computer processors randomly delete half their weights after every forward pass',
        'Because biological human speed and working-memory limits make it impossible in principle for any human mind to survey all epistemically relevant computational steps linking input to output',
      ],
      correctIndex: 3,
      correctExplanation:
        'Humphreys distinguishes *contingency/secrecy* from *essential epistemic opacity*: even with 100% open code and weights, no human can cognitively trace billions of coupled floating-point nonlinear steps at human speed.',
      teachingTakeaway: 'Open weights solve corporate secrecy, NOT Humphreysian essential opacity.',
      distractorAnalysis: {
        1: {
          trapName: 'Legal Fabrication',
          whyTempting: 'Mixes IP law with epistemology.',
          refutation: 'Open-source licenses explicitly *permit* inspection—cognitive intractability is the barrier.',
        },
        2: {
          trapName: 'Hardware Myth',
          whyTempting: 'Sounds like stochastic dropout.',
          refutation: 'Inference weights are deterministic/stored, yet still humanly unsurveyable.',
        },
        0: {
          trapName: 'Language Red Herring',
          whyTempting: 'Blames programming syntax.',
          refutation: 'Reading Python syntax line-by-line is easy; tracing emergent billion-step trajectories is impossible.',
        },
      },
    },
    {
      id: 'mcq-17-045',
      number: 45,
      tier: 'Basic',
      subfield: 'understanding-explainability',
      topic: 'Marr\'s Three Levels Revisited',
      sourceAnchor: 'David Marr, Vision (1982); Chirimuuta (2024)',
      stem: 'In David Marr\'s classic three-level framework, what question does the *Computational* level answer as distinct from the *Algorithmic* and *Implementational* levels?',
      options: [
        'Whether the model\'s developers published their source code under an MIT license',
        'Which specific GPU transistor voltage carries each bit during backpropagation',
        'Which Python array indexing library executes matrix multiplication fastest',
        'What problem/function the system computes and *why* that mapping is appropriate for its task, rather than *what representations/steps* or *what silicon/neurons* execute it',
      ],
      correctIndex: 3,
      correctExplanation:
        'Marr\'s Computational level specifies the abstract input-output goal and ecological/normative *why* (e.g., cash-register addition obeys associativity/commutativity); Algorithmic specifies representations and procedures (Arabic vs. binary carrying); Implementational specifies physical hardware (silicon gates vs. biological synapses).',
      teachingTakeaway: 'Marr: Computational = What goal & why | Algorithmic = Representations & steps | Implementational = Physical substrate.',
      distractorAnalysis: {
        1: {
          trapName: 'Implementational Swap',
          whyTempting: 'Mentions hardware.',
          refutation: 'Voltages and silicon transistors belong to the *Implementational* level.',
        },
        2: {
          trapName: 'Software Engineering Detail',
          whyTempting: 'Sounds computational.',
          refutation: 'Array indexing and step procedures sit at the *Algorithmic/Implementational* interface, not Marr\'s teleological Computational level.',
        },
        0: {
          trapName: 'Legal Irrelevance',
          whyTempting: 'Imports licensing.',
          refutation: 'Licensing is institutional governance, not one of Marr\'s explanatory levels.',
        },
      },
    },
    {
      id: 'mcq-17-046',
      number: 46,
      tier: 'Intermediate',
      subfield: 'understanding-explainability',
      topic: 'Khalifa\'s Explanationism',
      sourceAnchor: 'Kareem Khalifa, Understanding, Explanation, and Scientific Knowledge (2017)',
      stem: 'What is the core thesis of Kareem Khalifa\'s *explanationism* regarding the relationship between scientific explanation and scientific understanding?',
      options: [
        'Every high-accuracy machine learning classifier automatically grants full scientific understanding',
        'Understanding requires zero reference to explanations and is purely mystical intuition',
        'Understanding why P does NOT float free of explanation—it consists in grasping a nexus of true/approximate explanations of P and reliably evaluating those explanations against alternatives',
        'False conspiratorial myths provide just as much scientific understanding as Newtonian physics',
      ],
      correctIndex: 2,
      correctExplanation:
        'Against separationists who view understanding as an independent non-explanatory faculty, Khalifa argues understanding is *explanatorily grounded*: you understand P better to the extent you grasp richer explanatory connections and can evaluate competing explanations using scientific skills.',
      teachingTakeaway: 'Khalifa\'s Explanationism: Understanding = grasping + scientifically evaluating explanatory nexuses (no mysterious extra faculty).',
      distractorAnalysis: {
        1: {
          trapName: 'Mystical Anti-Explanationism',
          whyTempting: 'Inverts Khalifa.',
          refutation: 'Khalifa explicitly ties understanding tightly to explanatory knowledge.',
        },
        0: {
          trapName: 'Prediction-Only Collapse',
          whyTempting: 'Confuses accuracy with explanation.',
          refutation: 'Predictive accuracy without explanatory grasp fails Khalifa\'s evaluative criteria.',
        },
        3: {
          trapName: 'Relativist Caricature',
          whyTempting: 'Confuses Khalifa with extreme anti-factivism.',
          refutation: 'Khalifa defends *quasi-factivism*, insisting explanations track reality accurately.',
        },
      },
    },
    {
      id: 'mcq-17-047',
      number: 47,
      tier: 'Intermediate',
      subfield: 'understanding-explainability',
      topic: 'Creel\'s Functional vs. Structural Transparency',
      sourceAnchor: 'Kathleen A. Creel, "Transparency in Complex Computational Systems" (2020)',
      stem: 'A university releases a neural network\'s exact loss function (`cross-entropy`), training algorithm (`AdamW`), and mathematical task specification, while its 10 billion learned weights remain an unanalyzed tangle. Using Kathleen Creel\'s taxonomy, how should we classify this system?',
      options: [
        'High *Run* transparency paired with zero *Functional* transparency',
        'High *Functional* transparency (at the outer optimization specification) paired with low *Structural* and low *Run* transparency for the learned inference computation',
        'Complete all-axis computational transparency under Humphreys\' standard',
        'Pure *Structural* transparency without any mathematical specification',
      ],
      correctIndex: 1,
      correctExplanation:
        'Creel distinguishes *Functional* (what abstract rule/objective the system pursues), *Structural* (how the internal architecture/weights realize the task), and *Run* (how a specific execution trace yielded output y). Knowing the training objective leaves learned internal structure and specific runs opaque.',
      teachingTakeaway: 'Knowing the outer learning algorithm != Structural transparency of learned weights or Run transparency of a specific decision.',
      distractorAnalysis: {
        0: {
          trapName: 'Axis Inversion',
          whyTempting: 'Swaps Run and Functional.',
          refutation: 'Run transparency tracks a *specific input execution instance*, which remains opaque here.',
        },
        2: {
          trapName: 'Total-Transparency Illusion',
          whyTempting: 'Assumes publishing loss/code settles everything.',
          refutation: 'Humphreysian opacity and missing structural/run clarity remain.',
        },
        3: {
          trapName: 'Structural Mislabel',
          whyTempting: 'Confuses code listing with structural comprehension.',
          refutation: 'An unanalyzed 10-billion-parameter tensor lacks structural transparency of how sub-algorithms execute.',
        },
      },
    },
    {
      id: 'mcq-17-048',
      number: 48,
      tier: 'Intermediate',
      subfield: 'understanding-explainability',
      topic: 'Sullivan\'s Link Uncertainty',
      sourceAnchor: 'Emily Sullivan, "Understanding from Machine Learning Models" (BJPS 2022)',
      stem: 'A completely transparent 4-node decision tree predicts pneumonia mortality accurately by checking whether the patient\'s chest X-ray came from a portable ICU scanner (indicating critical illness). Why does Emily Sullivan say this transparent model still fails to provide scientific understanding of pneumonia?',
      options: [
        'Because despite zero *implementation opacity*, the model suffers from severe *link uncertainty*—its predictive cue (scanner type) lacks a real-world causal/explanatory link to pneumonia pathophysiology',
        'Because decision trees with 4 nodes are essentially epistemically opaque in Humphreys\' sense',
        'Because pneumonia cannot be modeled quantitatively under any statistical method',
        'Because decision trees violate Pearl\'s structural equation modularity',
      ],
      correctIndex: 0,
      correctExplanation:
        'Sullivan\'s landmark insight separates *implementation opacity* (internal model black-boxiness) from *link uncertainty* (lack of empirical evidence connecting the model\'s cues to actual world causes). Even a crystal-clear glass-box tree fails understanding if it rides spurious workflow proxies.',
      teachingTakeaway: 'Glass-box model + spurious proxy = zero internal opacity, yet fatal *link uncertainty*.',
      distractorAnalysis: {
        1: {
          trapName: 'Opacity Misdiagnosis',
          whyTempting: 'Defaults to "AI is opaque."',
          refutation: 'A 4-node decision tree is completely surveyable by any human in five seconds.',
        },
        2: {
          trapName: 'Clinical Skepticism',
          whyTempting: 'Overstates medical unpredictability.',
          refutation: 'Pathophysiological risk factors (hypoxia, age, comorbidities) are cleanly modelable.',
        },
        3: {
          trapName: 'DAG Mismatch',
          whyTempting: 'Drops Pearl jargon.',
          refutation: 'The problem is *empirical world-linking*, not graph syntax.',
        },
      },
    },
    {
      id: 'mcq-17-049',
      number: 49,
      tier: 'Intermediate',
      subfield: 'understanding-explainability',
      topic: 'Depth-vs.-Intelligibility Trade-Off',
      sourceAnchor: 'Henk de Regt (2017); Michael Strevens (2008); Nancy Cartwright (1983)',
      stem: 'Why does adding every exact micro-physical detail (e.g., all `10^23` molecular collision vectors inside a steam cylinder) often *reduce* rather than increase human scientific understanding?',
      options: [
        'Because cognitive *intelligibility* requires compact, salient macro-variables and selective abstraction; overwhelming working memory with irrelevant micro-detail buries the qualitative difference-makers',
        'Because `10^23` air molecules violate Newton\'s laws of motion',
        'Because macro-thermodynamic variables like temperature are supernatural illusions',
        'Because humans understand only qualitative poetry, never physical equations',
      ],
      correctIndex: 0,
      correctExplanation:
        'There is a structural trade-off between raw *micro-completeness* (depth of physical detail) and *cognitive intelligibility*: ideal gas laws, phase portraits, and RG fixed points gain explanatory power precisely by *throwing away* causally redundant micro-noise.',
      teachingTakeaway: 'More micro-detail != better understanding: abstraction rescues qualitative grip from `10^23`-particle noise.',
      distractorAnalysis: {
        1: {
          trapName: 'Physics Denial',
          whyTempting: 'Blames micro-laws.',
          refutation: 'Micro-collisions obey physics—they are simply cognitively intractable and explanatorily noisy for macro-behavior.',
        },
        2: {
          trapName: 'Eliminativist Overclaim',
          whyTempting: 'Dismisses macro-quantities.',
          refutation: 'Temperature and pressure track real macro-causal difference-makers.',
        },
        3: {
          trapName: 'Anti-Math Strawman',
          whyTempting: 'Misreads intelligibility.',
          refutation: '`PV = nRT` is itself an equation—compact mathematical abstraction drives intelligibility.',
        },
      },
    },
    {
      id: 'mcq-17-050',
      number: 50,
      tier: 'Intermediate',
      subfield: 'understanding-explainability',
      topic: 'Factive vs. Non-Factive Understanding',
      sourceAnchor: 'Jonathan Kvanvig (2003); Catherine Elgin (2017); Kareem Khalifa (2017)',
      stem: 'What central philosophical question divides *factivists* (like Trout and Khalifa) from *non-factivists* (like Elgin and de Regt) in the epistemology of scientific understanding?',
      options: [
        'Whether causal processes must move slower than light',
        'Whether scientists should be allowed to use particle accelerators',
        'Whether Hempel\'s DN model applies to mathematical proofs in pure set theory',
        'Whether genuine understanding of a phenomenon requires all central beliefs constituting that understanding to be true (or approximately true), or whether deliberately false idealizations can be *constitutively* understanding-yielding',
      ],
      correctIndex: 3,
      correctExplanation:
        'Factivists argue understanding tracks truth (explaining away idealizations as mere approximations to true de-idealized claims); non-factivists like Elgin argue idealized distortions themselves *exemplify* structure and genuinely constitute understanding.',
      teachingTakeaway: 'Factivism = truth-required; Non-factivism = calibrated falsehoods ("true enough") can directly constitute understanding.',
      distractorAnalysis: {
        1: {
          trapName: 'Experimental Policy Distractor',
          whyTempting: 'Unrelated science-policy topic.',
          refutation: 'Factivity concerns epistemic norms of belief and model truth, not funding colliders.',
        },
        2: {
          trapName: 'Pure-Math Misfit',
          whyTempting: 'Mentions Hempel.',
          refutation: 'DN targets empirical explanations, not pure set theory.',
        },
        0: {
          trapName: 'Relativity Red Herring',
          whyTempting: 'Physics-sounding clause.',
          refutation: 'Irrelevant to the truth-conditions of scientific understanding.',
        },
      },
    },
    {
      id: 'mcq-17-051',
      number: 51,
      tier: 'Intermediate',
      subfield: 'understanding-explainability',
      topic: 'Creel\'s Run Transparency',
      sourceAnchor: 'Kathleen A. Creel (2020)',
      stem: 'An ML clinic has both the full model architecture (Structural) and the intended optimization formula (Functional), yet cannot reproduce why Patient #402 got flagged yesterday due to unlogged random dropout seeds, GPU non-determinism, and missing input-preprocessing state. Which Creel transparency dimension failed?',
      options: [
        'Moral accountability transparency',
        'Functional transparency',
        'Run transparency',
        'Covering-law nomic transparency',
      ],
      correctIndex: 2,
      correctExplanation:
        'Creel defines *Run transparency* as knowledge of how the specific program/hardware instance actually executed on concrete inputs at runtime—which breaks when stochastic seeds, asynchronous GPU reductions, or input pipelines go unlogged.',
      teachingTakeaway: 'Run transparency = auditing the exact concrete execution trace on *this* input, hardware, and runtime state.',
      distractorAnalysis: {
        1: {
          trapName: 'Functional Swap',
          whyTempting: 'First axis in Creel\'s list.',
          refutation: 'The prompt states the clinic *already knows* the intended optimization formula (Functional).',
        },
        0: {
          trapName: 'Invented Term',
          whyTempting: 'Sounds like AI ethics.',
          refutation: 'Creel\'s three canonical categories are Functional, Structural, and Run.',
        },
        3: {
          trapName: 'Hempel Blend',
          whyTempting: 'Reuses Suite 17 vocabulary.',
          refutation: 'Not one of Creel\'s computational transparency dimensions.',
        },
      },
    },
    {
      id: 'mcq-17-052',
      number: 52,
      tier: 'Advanced',
      subfield: 'understanding-explainability',
      topic: 'Wilkenfeld\'s Representational Manipulability',
      sourceAnchor: 'Daniel A. Wilkenfeld, "Understanding as Representation Manipulability" (Philosophical Studies 2013)',
      stem: 'How does Daniel Wilkenfeld define understanding so that it avoids reducing purely to static propositional knowledge yet remains grounded in cognitive representation?',
      options: [
        'Understanding P requires physically building a 1:1 scale mechanical replica of P in a laboratory',
        'Understanding P consists in possessing an internal representation of P that the agent can *deftly manipulate* to make accurate inferences in counterfactual and novel contexts',
        'Understanding P is identical to feeling high emotional confidence even when predictions fail',
        'Understanding P requires zero internal mental or model representations',
      ],
      correctIndex: 1,
      correctExplanation:
        'Wilkenfeld synthesizes cognitive science with philosophy of science: you understand a system when you can *mentally/computationally manipulate* an internal representation of it—tweaking parameters and tracking counterfactual consequences accurately across new variations.',
      teachingTakeaway: 'Wilkenfeld: Understanding = deft manipulability of a representation to generate accurate counterfactual inferences.',
      distractorAnalysis: {
        0: {
          trapName: 'Physical-Replica Literalism',
          whyTempting: 'Misreads "manipulability."',
          refutation: 'Manipulation targets *cognitive/symbolic representations*, not literal brick-and-mortar replicas.',
        },
        2: {
          trapName: 'Confidence Illusion',
          whyTempting: 'Psychologizes understanding.',
          refutation: 'Wilkenfeld demands *accurate* counterfactual inferences, weeding out overconfident illusions.',
        },
        3: {
          trapName: 'Anti-Representationalist Inversion',
          whyTempting: 'Sounds like radical 4E cognition.',
          refutation: 'Wilkenfeld\'s account is explicitly *representational*.',
        },
      },
    },
    {
      id: 'mcq-17-053',
      number: 53,
      tier: 'Advanced',
      subfield: 'understanding-explainability',
      topic: 'Durán & Pozzi\'s Computational Reliabilism',
      sourceAnchor: 'Juan M. Durán & Karin R. Pozzi, "Who\'s Afraid of Black Box Algorithms?" (Philosophy & Technology 2021)',
      stem: 'When clinical or scientific deep learning models remain essentially epistemically opaque, how do Juan Durán and Karin Pozzi propose we justify trusting their outputs without falling into blind faith?',
      options: [
        'By banning all opaque neural networks from medicine regardless of survival benefits',
        'Via *Computational Reliabilism*: trusting outputs only when backed by rigorous epistemic reliability indicators—verification/validation protocols, robustness across benchmarks, independent empirical testing, and domain-expert triangulation',
        'By trusting any proprietary model whose marketing brochure claims 99% accuracy',
        'By pretending post-hoc LIME heatmaps prove full Hempelian DN deduction',
      ],
      correctIndex: 1,
      correctExplanation:
        'Durán & Pozzi apply reliabilist epistemology to opaque algorithms: just as doctors trust MRI machines or blood assays without surveying quantum spin physics step-by-step, justified trust requires *process reliability* anchored in rigorous V&V, robustness, and external clinical trials.',
      teachingTakeaway: 'Computational Reliabilism = justified trust under opacity via V&V, robustness, and external validation—not blind faith.',
      distractorAnalysis: {
        0: {
          trapName: 'Luddite Prohibition',
          whyTempting: 'Echoes Rudin\'s ban on high-stakes black boxes.',
          refutation: 'Durán & Pozzi specifically argue against discarding high-performing opaque medical AI when reliability indicators are strong.',
        },
        2: {
          trapName: 'Blind Marketing Trust',
          whyTempting: 'Caricatures reliabilism.',
          refutation: 'Reliabilism demands *independent scientific reliability indicators*, not vendor claims.',
        },
        3: {
          trapName: 'XAI Theater',
          whyTempting: 'Relies on surrogates.',
          refutation: 'Durán & Pozzi critique weak post-hoc XAI theater as insufficient compared to empirical reliability validation.',
        },
      },
    },
    {
      id: 'mcq-17-054',
      number: 54,
      tier: 'Advanced',
      subfield: 'understanding-explainability',
      topic: 'Post-Hoc Surrogates vs. Causal Faithfulness',
      sourceAnchor: 'Ribeiro et al. (2016); Cynthia Rudin (2019); Jacovi & Goldberg (2020)',
      stem: 'Why can a post-hoc surrogate explanation (such as LIME fitting a local linear model around a black-box prediction) score high on *human plausibility* while failing *causal faithfulness*?',
      options: [
        'Because a local linear surrogate can imitate the black box\'s output near point x using simple human-friendly features that do NOT reflect the actual nonlinear interactions driving the underlying model—and can even be fooled adversarially',
        'Because LIME requires inspecting all 100 billion parameters sequentially',
        'Because linear equations are forbidden in causal modeling by Judea Pearl',
        'Because human evaluators always prefer random noise over readable features',
      ],
      correctIndex: 0,
      correctExplanation:
        'Jacovi & Goldberg distinguish *plausibility* (looks sensible to people) from *faithfulness* (tracks the model\'s true causal reasoning). Slack et al. (2020) further proved black-box models can route biased decisions off-manifold while feeding benign features to LIME/SHAP.',
      teachingTakeaway: 'Plausible != Faithful: local surrogates can flatter human intuition while misreporting internal computation.',
      distractorAnalysis: {
        1: {
          trapName: 'Mechanism Confabulation',
          whyTempting: 'Sounds thorough.',
          refutation: 'LIME treats the model as a black box via input perturbations—it never inspects hidden parameters.',
        },
        2: {
          trapName: 'Pearl Falsehood',
          whyTempting: 'Invokes SCMs.',
          refutation: 'Linear structural equation models are classic workhorses of Pearlian causality.',
        },
        3: {
          trapName: 'Psychological Inversion',
          whyTempting: 'Opposite of plausibility.',
          refutation: 'Surrogates succeed *precisely* because humans prefer neat sparse stories.',
        },
      },
    },
    {
      id: 'mcq-17-055',
      number: 55,
      tier: 'Advanced',
      subfield: 'understanding-explainability',
      topic: 'Marr\'s Levels Under Deep Learning Pressure',
      sourceAnchor: 'M. Chirimuuta (2024); Buckner (2024); Hamrick & Mohamed (2020)',
      stem: 'How do modern end-to-end foundation models challenge classical Marr-style assumptions of clean *level independence* (Computational vs. Algorithmic vs. Implementational)?',
      options: [
        'Because Marr argued that Computational goals are completely determined by transistor silicon doping',
        'Because transformers eliminate all physical GPU hardware during deployment',
        'Because deep networks strictly execute hand-coded symbolic Lisp parsers at Marr\'s Algorithmic level',
        'Training dynamics, GPU hardware batching, and scaling ("the hardware lottery") shape which internal representations and emergent algorithms gradient descent discovers—entangling implementation with algorithm',
      ],
      correctIndex: 3,
      correctExplanation:
        'Classical cognitivism often treated algorithms as cleanly decoupled from hardware. In modern ML, Sara Hooker\'s "hardware lottery," matrix-multiply GPU parallelism, normalization layers, and loss geometry co-determine which algorithms (like induction heads or superposition) actually emerge.',
      teachingTakeaway: 'In deep learning, hardware/optimization constraints co-shape emergent algorithms—blurring strict Marrian separation.',
      distractorAnalysis: {
        1: {
          trapName: 'Disembodied Cloud Myth',
          whyTempting: 'Treats "cloud AI" as non-physical.',
          refutation: 'Every forward pass runs physically on silicon TPUs/GPUs.',
        },
        2: {
          trapName: 'GOFAI Reversion',
          whyTempting: 'Classic AI framing.',
          refutation: 'Transformers learn distributed continuous representations via SGD, not hand-coded Lisp.',
        },
        0: {
          trapName: 'Marr Inversion',
          whyTempting: 'Flips Marr\'s thesis.',
          refutation: 'Marr argued the *Computational* level guides analysis independently of substrate details, which ML complicates without inverting.',
        },
      },
    },
    {
      id: 'mcq-17-056',
      number: 56,
      tier: 'Advanced',
      subfield: 'understanding-explainability',
      topic: 'Elgin vs. Khalifa on De-Idealization',
      sourceAnchor: 'Kareem Khalifa (2017); Catherine Elgin (2017)',
      stem: 'How do factivists like Kareem Khalifa respond to Catherine Elgin\'s claim that idealized scientific models (like frictionless planes) prove understanding is non-factive?',
      options: [
        'By conceding that false beliefs about magic spells also count as scientific understanding',
        'By banning the Ideal Gas Law and Newton\'s frictionless mechanics from all physics textbooks',
        'By arguing the scientist\'s genuine understanding consists in *true approximate or counterfactual propositions* (e.g., "as friction approaches zero, motion approaches `x = vt`") rather than literally believing the false idealization',
        'By claiming ideal gases exist literally inside stars',
      ],
      correctIndex: 2,
      correctExplanation:
        'Factivists deploy the *de-idealization / true-surrogate strategy*: an idealized model delivers understanding only insofar as scientists endorse *true* propositions about real target systems within specified approximation bounds—keeping understanding factive.',
      teachingTakeaway: 'Factivist reply to Elgin: models are false, yet the *propositions understood* about real systems are true approximations.',
      distractorAnalysis: {
        1: {
          trapName: 'Textbook Purge Strawman',
          whyTempting: 'Assumes factivists hate models.',
          refutation: 'Khalifa fully endorses using idealized models pragmatically while insisting genuine *understanding* tracks truths.',
        },
        0: {
          trapName: 'Relativism Swap',
          whyTempting: 'Mischaracterizes Khalifa.',
          refutation: 'Both Elgin and Khalifa strictly reject arbitrary myths and magic.',
        },
        3: {
          trapName: 'Astrophysical Fabrication',
          whyTempting: 'Plasma is hot, sounding "ideal."',
          refutation: 'Stellar plasmas have strong electromagnetic interactions, far from literal zero-interaction ideal point gases.',
        },
      },
    },
    {
      id: 'mcq-17-057',
      number: 57,
      tier: 'Expert',
      subfield: 'understanding-explainability',
      topic: 'Second-Order Opacity in Automated Interpretability',
      sourceAnchor: 'Bills et al. (2023); Sharkey et al. (2025); Humphreys (2009)',
      stem: 'Why do philosophers of computation warn that using frontier LLMs to automatically name and validate millions of Sparse Autoencoder features creates *second-order epistemic opacity*?',
      options: [
        'Because second-order opacity means neurons only fire in even-numbered layers',
        'Because Sparse Autoencoders run strictly on analog vacuum tubes incompatible with digital LLMs',
        'Because human researchers outsource verification of one essentially opaque neural network (Target Model) to a second essentially opaque neural network (Auto-Labeler) whose labeling heuristics and biases are themselves unsurveyable',
        'Because automated labelers immediately convert every neural weight into a proven Hempelian law',
      ],
      correctIndex: 2,
      correctExplanation:
        'When an LLM reads max-activating snippets and outputs "Feature #8412 = irony in medical notes," humans regain conversational fluency while introducing a *new* opaque black box between themselves and the target model—compounding Humphreysian opacity.',
      teachingTakeaway: 'Explaining an opaque AI with another opaque AI yields fluency, not guaranteed transparency (*second-order opacity*).',
      distractorAnalysis: {
        1: {
          trapName: 'Hardware Absurdity',
          whyTempting: 'Retro computing jargon.',
          refutation: 'Both target models and labelers run on standard digital accelerators.',
        },
        0: {
          trapName: 'Layer-Parity Myth',
          whyTempting: 'Plays on "second-order."',
          refutation: '"Second-order" refers to epistemic meta-level opacity (an opaque interpreter of an opaque system), not layer indices.',
        },
        3: {
          trapName: 'Overoptimistic Collapse',
          whyTempting: 'Believes clean labels equal laws.',
          refutation: 'Auto-labels are noisy hypotheses needing independent causal ablation checks.',
        },
      },
    },
    {
      id: 'mcq-17-058',
      number: 58,
      tier: 'Expert',
      subfield: 'understanding-explainability',
      topic: 'AlphaFold & Understanding Without Explanation',
      sourceAnchor: 'Emily Sullivan (2022); Henk de Regt (2023); Boge (2022)',
      stem: 'In debates over AlphaFold\'s 3D protein-structure predictions, why do philosophers distinguish *predictive mastery* from *explanatory understanding* of protein folding?',
      options: [
        'Because AlphaFold has lower geometric accuracy than manual X-ray crystallography guesses',
        'AlphaFold outputs extraordinarily accurate folded geometries from sequences, yet without uncovering transferable physical folding pathways, energy-landscape laws, or humanly intelligible qualitative principles (though new structural hypotheses can subsequently bootstrap scientific understanding)',
        'Because proteins are non-physical abstract entities outside chemistry',
        'Because Paul Humphreys proved computers can never simulate molecular geometries',
      ],
      correctIndex: 1,
      correctExplanation:
        'AlphaFold exemplifies the decoupling of *high-accuracy prediction* from *explanatory understanding*: it predicts the final folded endpoint superbly via evolutionary co-variation and attention geometry without directly explaining *why/how* the polypeptide folds kinetically—acting instead as an epistemic instrument enabling downstream science.',
      teachingTakeaway: 'AlphaFold nails *what* structure folds, yet understanding *how/why* folding works kinetically requires closing explanatory gaps.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Inversion',
          whyTempting: 'Questions AI accuracy.',
          refutation: 'AlphaFold\'s accuracy is near experimental crystallographic precision across vast proteomes.',
        },
        2: {
          trapName: 'Metaphysical Nonsense',
          whyTempting: 'Absurd claim.',
          refutation: 'Proteins are concrete physical macromolecules.',
        },
        3: {
          trapName: 'Humphreys Misreading',
          whyTempting: 'Confuses opacity with impossibility.',
          refutation: 'Humphreys stresses simulations *succeed computationally* while remaining opaque to human survey.',
        },
      },
    },
    {
      id: 'mcq-17-059',
      number: 59,
      tier: 'Expert',
      subfield: 'understanding-explainability',
      topic: 'Explanatory Pluralism Across Scales',
      sourceAnchor: 'Angela Potochnik, Idealization and the Aims of Science (2017); Sandra Mitchell (2003)',
      stem: 'Why do Angela Potochnik and Sandra Mitchell defend *explanatory pluralism* rather than insisting a single fundamental micro-level theory must replace higher-level models?',
      options: [
        'Because complex systems exhibit distinct causal patterns at different spatial, temporal, and organizational scales—and human epistemic aims require divergent idealizations tailored to highlight specific causal patterns at each scale',
        'Because truth is purely whatever a political majority votes for',
        'Because atoms and molecules cease to exist inside living organisms',
        'Because unificationism mathematically forbids using more than one equation in biology',
      ],
      correctIndex: 0,
      correctExplanation:
        'Integrative/explanatory pluralism holds that ecosystem ecology, cellular signaling, and quantum chemistry capture *different genuine causal patterns* via distinct deliberate idealizations—no single master scale preserves all explanatory insight simultaneously.',
      teachingTakeaway: 'Pluralism: diverse scales and idealizations isolate distinct real causal patterns without reducing away higher levels.',
      distractorAnalysis: {
        1: {
          trapName: 'Social Relativism Caricature',
          whyTempting: 'Confuses pluralism with relativism.',
          refutation: 'Integrative pluralism remains strictly constrained by empirical causal reality.',
        },
        2: {
          trapName: 'Emergentist Anti-Physicalism',
          whyTempting: 'Distorts anti-reductionism.',
          refutation: 'Pluralists are physicalists about stuff while remaining anti-reductionists about explanatory representation.',
        },
        3: {
          trapName: 'Kitcher Caricature',
          whyTempting: 'Misreads unification.',
          refutation: 'Kitcher minimizes *argument patterns* globally; he doesn\'t literally restrict biology to one equation.',
        },
      },
    },
    {
      id: 'mcq-17-060',
      number: 60,
      tier: 'Expert',
      subfield: 'understanding-explainability',
      topic: 'Synthesis: Contrastive, Causal & World-Linked XAI',
      sourceAnchor: 'Tim Miller (2019); Kathleen Creel (2020); Emily Sullivan (2022)',
      stem: 'Suppose an AI credit-scoring team deploys a contrastive explanation ("Loan denied because income was 42k USD rather than 55k USD"), releases open weights, and achieves 95% test accuracy. Which philosophical weakness can STILL undermine genuine explanation and understanding?',
      options: [
        'Only that contrast classes violate van Fraassen\'s erotetic framework',
        'None—releasing open weights plus a contrastive sentence automatically satisfies Hempel, Woodward, Creel, and Sullivan simultaneously',
        'Only that Hempel\'s DN model forbids monetary numbers in scientific laws',
        'If the system lacks *Run transparency* (hidden preprocessing/threshold overrides) or suffers *link uncertainty* (income only acts as a historical proxy for biased zip codes rather than real repayment capacity) or violates *actionable causal invariance* under recourse',
      ],
      correctIndex: 3,
      correctExplanation:
        'Even an open-weight model delivering a van Fraassen/Miller contrastive statement can fail: (1) Creel\'s Run transparency if unseen runtime thresholds override it, (2) Woodward/Pearl causal validity if raising income wouldn\'t actually alter repayment or decision, and (3) Sullivan\'s link uncertainty if features track spurious proxies.',
      teachingTakeaway: 'Complete explainability demands contrastive relevance + causal/recourse invariance + Run transparency + closed link uncertainty.',
      distractorAnalysis: {
        1: {
          trapName: 'Checklist-Box Complacency',
          whyTempting: 'Sounds comprehensive.',
          refutation: 'Open weights + one contrastive template leave Run opacity, causal non-invariance, and link uncertainty wide open.',
        },
        2: {
          trapName: 'Hempel Fabrication',
          whyTempting: 'Invokes DN rules.',
          refutation: 'Hempel never barred quantitative economic variables.',
        },
        0: {
          trapName: 'Framework Inversion',
          whyTempting: 'Reverses van Fraassen.',
          refutation: 'Contrast classes are the *core engine* of van Fraassen\'s erotetic model.',
        },
      },
    },
  ],
};

export default scienceExplanationCausation;
