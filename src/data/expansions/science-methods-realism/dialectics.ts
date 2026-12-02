import type {
  ArgumentReconstruction,
  ConceptualChain,
  OperationalProtocol,
} from '../../../types/philosophy';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-popper-kuhn-lakatos-feyerabend',
    title: 'The Great 20th-Century Method Wars: Popper → Kuhn → Lakatos → Feyerabend → Longino',
    subfield: 'demarcation-induction',
    arcSummary:
      'Traces how Popper\'s clean deductive falsificationism collided with Duhem–Quine holism and Kuhn\'s history of paradigms, sparking Lakatos\'s diachronic research programmes, Feyerabend\'s counter-induction, and Longino\'s social objectivity.',
    synthesisTakeaway:
      'Scientific rationality survives the collapse of naive single-test falsificationism—not as a rigid solitary rulebook, but as diachronic progressive problemshifts anchored in institutionalized community criticism.',
    linkedConceptIds: [
      'popper-falsificationism-vs-laudan',
      'duhem-quine-underdetermination',
      'kuhn-paradigms-normal-science',
      'lakatos-msrp-hard-core-belt',
      'feyerabend-epistemological-anarchism',
      'longino-contextual-empiricism',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Falsificationism & Modus Tollens',
        thinkerOrText: 'Karl Popper, The Logic of Scientific Discovery (1934/1959)',
        claim: 'Science is demarcated not by inductive verification, but by bold conjectures carrying forbidden predictions exposed to decisive empirical refutation.',
        transitionWhy: 'Duhem–Quine holism shows experiments never test one hypothesis alone—leaving anomalous results open to protective-belt rescue.',
      },
      {
        stepNumber: 2,
        label: 'Normal Science & Paradigm Crisis',
        thinkerOrText: 'Thomas S. Kuhn, The Structure of Scientific Revolutions (1962)',
        claim: 'Working scientists protect core paradigms as puzzle-solving frameworks and only revolt when persistent anomalies accumulate into crisis and a rival paradigm arrives.',
        transitionWhy: 'Appears dangerously irrational to Popperians unless rational appraisal can be shifted from single theories to evolving historical lineages.',
      },
      {
        stepNumber: 3,
        label: 'Research Programmes & Methodological Pluralism',
        thinkerOrText: 'Imre Lakatos (1970); Paul Feyerabend (1975)',
        claim: 'Lakatos defends rationality via progressive vs. degenerating protective-belt shifts, while Feyerabend counters that enforcing strict deadlines would have killed Copernicanism early.',
        transitionWhy: 'Forces epistemology to locate objectivity not in solitary algorithmic rules, but in critical scientific communities.',
      },
      {
        stepNumber: 4,
        label: 'Critical Contextual Empiricism',
        thinkerOrText: 'Helen Longino, Science as Social Knowledge (1990)',
        claim: 'Because background assumptions mediate every evidential link, scientific objectivity arises from diverse communities structured for transformative public criticism.',
        transitionWhy: 'Synthesizes historical fallibilism with robust social-epistemic accountability.',
      },
    ],
  },
  {
    id: 'chain-hempel-to-bayesian-ibe',
    title: 'From Qualitative Confirmation Paradoxes to Bayesianism & Inference to the Best Explanation',
    subfield: 'confirmation-models',
    arcSummary:
      'Follows formal confirmation theory from Hempel\'s Raven Paradox and hypothetico-deductive tacking through Goodman\'s Grue Riddle to Bayesian likelihood ratios, Old Evidence repairs, and Lipton\'s IBE synthesis.',
    synthesisTakeaway:
      'Purely syntactic/deductive confirmation collapses under ravens, tacking, and grue; quantitative Bayesian updating paired with explanatory loveliness resolves the paradoxes while forcing hard choices about priors and logical omniscience.',
    linkedConceptIds: [
      'hempel-raven-paradox-nicod',
      'hypothetico-deductivism-tacking',
      'goodman-grue-new-riddle',
      'bayesian-confirmation-updating',
      'problem-of-old-evidence',
      'inference-to-best-explanation-lipton',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Syntactic Confirmation Paradoxes',
        thinkerOrText: 'Carl Hempel (1945); Nelson Goodman (1955)',
        claim: 'Nicod + Equivalence make indoor white shoes confirm "All ravens are black"; H-D allows irrelevant conjuncts to hitchhike; syntactic generality treats "grue" identically to "green".',
        transitionWhy: 'Demonstrates that confirmation cannot be purely syntactic—it depends on background base-rates, causal salience, and predicate entrenchment.',
      },
      {
        stepNumber: 2,
        label: 'Bayesian Probabilistic Conditioning',
        thinkerOrText: 'Ramsey, de Finetti, Howson & Urbach',
        claim: 'Degree of confirmation scales with likelihood ratios P(E | H) / P(E): observing a black raven raises P(H) vastly more than observing a non-black non-raven, and irrelevant tacked conjuncts dilute or gain zero independent support.',
        transitionWhy: 'Encounters Glymour\'s Old Evidence anomaly when P(E) = 1 before a new theory is even invented.',
      },
      {
        stepNumber: 3,
        label: 'Old Evidence Fixes & IBE–Bayes Alignment',
        thinkerOrText: 'Clark Glymour (1980); Daniel Garber (1983); Peter Lipton (2004)',
        claim: 'Garber updates on newly discovered entailment (T ⊢ E), while Lipton and Okasha show explanatory loveliness helps scientists formulate priors and likelihood judgments inside a broadly Bayesian ecology.',
        transitionWhy: 'Connects formal confirmation seamlessly to model-based causal reasoning.',
      },
    ],
  },
  {
    id: 'chain-models-mediators-to-robustness',
    title: 'How False Models Tell Truths: Mediators → Idealization → Robustness → Climate Ensembles',
    subfield: 'confirmation-models',
    arcSummary:
      'Maps the 21st-century modeling turn from Morgan & Morrison\'s autonomous mediators through Weisberg\'s idealization taxonomy and Levins robustness to coupled climate and ML surrogate epistemology.',
    synthesisTakeaway:
      'Models do not need literal truth to yield genuine knowledge: purposeful distortion isolates core causes, while invariance across independent idealizations guards against single-model artifacts—so long as ensembles avoid shared hidden biases.',
    linkedConceptIds: [
      'models-as-mediators-morgan-morrison',
      'galilean-vs-minimalist-idealization',
      'target-model-fidelity-similarity',
      'levins-weisberg-robustness-analysis',
      'climate-and-ml-model-epistemology',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'Autonomous Mediating Instruments',
        thinkerOrText: 'Mary S. Morgan & Margaret Morrison (1999)',
        claim: 'Models are neither pure theory deductions nor raw data fits; they combine theory, approximations, and empirical patches to investigate targets autonomously.',
        transitionWhy: 'Raises the paradox of representation: how do deliberate distortions accurately represent real systems?',
      },
      {
        stepNumber: 2,
        label: 'Galilean vs. Minimalist Idealization & Weighted Fidelity',
        thinkerOrText: 'Ronald Giere (1988); Michael Weisberg (2007, 2013)',
        claim: 'Galilean models simplify for mathematical tractability expecting de-idealization, whereas minimalist models isolate core difference-makers evaluated via purpose-weighted feature similarity.',
        transitionWhy: 'Prompts modelers to test whether conclusions survive swapping out one simplifying lie for another.',
      },
      {
        stepNumber: 3,
        label: 'Robustness & Coupled Simulation Limits',
        thinkerOrText: 'Richard Levins (1966); Eric Winsberg (2018); Wendy Parker (2020)',
        claim: 'Robust theorems survive independent idealizations, yet modern climate ensembles and ML climate emulators exhibit fuzzy modularity and shared code dependencies requiring adequacy-for-purpose audits.',
        transitionWhy: 'Brings philosophy of modeling straight to live climate and AI simulation practice.',
      },
    ],
  },
  {
    id: 'chain-realism-retreat-to-semirealism',
    title: 'The Scientific Realism Dialectic: No-Miracles → PMI → Entity/Structural → Semirealism',
    subfield: 'realism-laws',
    arcSummary:
      'Follows the battle between convergent scientific realism and historical antirealism through selective realist retreats into manipulable entities, mathematical structures, and causal detection properties.',
    synthesisTakeaway:
      'Unqualified wholesale realism ("all terms in our current theories refer literally") falls to Laudan and Stanford, motivating surgical selective realisms—culminating in Chakravartty\'s Semirealism and Massimi\'s Perspectival Realism.',
    linkedConceptIds: [
      'no-miracles-argument-putnam-boyd',
      'laudan-pessimistic-meta-induction',
      'constructive-empiricism-van-fraassen',
      'entity-realism-hacking-cartwright',
      'epistemic-vs-ontic-structural-realism',
      'stanford-unconceived-alternatives',
      'chakravartty-semirealism-detection',
      'superhumeanism-and-quantum-nonlocality',
    ],
    steps: [
      {
        stepNumber: 1,
        label: 'No-Miracles vs. Pessimistic Meta-Induction & Constructive Empiricism',
        thinkerOrText: 'Putnam (1975) & Boyd vs. Laudan (1981) & van Fraassen (1980)',
        claim: 'Putnam argues only approximate truth prevents novel predictive success from being a miracle; Laudan counters with discarded past successes (ether, caloric), while van Fraassen recommends believing only in empirical adequacy.',
        transitionWhy: 'Convinces many realists to abandon *blanket* theory realism and rescue *select* trustworthy components.',
      },
      {
        stepNumber: 2,
        label: 'Entity Realism & Structural Realism',
        thinkerOrText: 'Ian Hacking (1983); John Worrall (1989); Ladyman & French (2007)',
        claim: 'Hacking trusts manipulable causal entities ("if you can spray them"), while Worrall preserves invariant mathematical structure (Fresnel → Maxwell)—later radicalized into Ontic Structural Realism.',
        transitionWhy: 'Reveals internal tensions: entities cannot be identified wholly free of theory, and pure ESR suffers the Newman cardinality objection.',
      },
      {
        stepNumber: 3,
        label: 'Unconceived Alternatives, Semirealism & Perspectival Realism',
        thinkerOrText: 'Kyle Stanford (2006); Anjan Chakravartty (2007); Michela Massimi (2022)',
        claim: 'Facing Stanford\'s unconceived rivals, Chakravartty unites entity and structural realism around *detection properties*, while Massimi anchors modal reality across intersecting scientific perspectives.',
        transitionWhy: 'Defines the cutting edge of 2020s realism.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-goodman-grue-paradox',
    title: 'Goodman\'s New Riddle of Induction ("Grue") Against Purely Syntactic Confirmation',
    subfield: 'demarcation-induction',
    proponent: 'Nelson Goodman',
    sourceWork: 'Fact, Fiction, and Forecast (1955), Ch. 3',
    premises: [
      'Define the predicate "grue" as applying to any object examined before future time t just in case it is green, or not examined before t just in case it is blue.',
      'Every emerald observed prior to t has been examined before t and found green—meaning every such emerald equally satisfies both "is green" and "is grue."',
      'If confirmation were purely a matter of positive syntactic instances (as in Hempel\'s satisfaction criterion or Nicod\'s rule), both "All emeralds are green" and "All emeralds are grue" would be equally confirmed by the exact same evidence, despite yielding contradictory predictions after t.',
    ],
    bridgeRule: 'Any adequate theory of inductive confirmation must break the tie between syntactically identical generalizations yielding incompatible predictions.',
    conclusion: 'Therefore, inductive confirmation cannot be purely syntactic; it requires distinguishing *projectible* (well-entrenched or natural-kind) predicates from non-projectible artificial predicates.',
    steelmanVersion:
      'Even if we reject "grue" as artificially time-indexed, a grue-native speaker could define "green" as "grue before t and bleen afterward," making *green* look time-indexed in their vocabulary—showing simplicity is language-relative.',
    classicObjection:
      'Quine (1969) and natural-kind realists object that "green" carves nature at real physical/causal joints (wavelength reflectance stability), whereas "grue" stitches together two physically disparate color properties across an arbitrary clock timestamp.',
    counterReply:
      'Goodmanians note that appealing to "natural kinds" either presupposes already knowing which inductive patterns hold in nature (bordering on circularity) or shifts the burden onto explaining how our kind-terms earned entrenchment.',
    seminarDebateMove:
      'Test any student\'s intuition immediately: "Do grue emeralds change color at midnight?" (No! A grue emerald seen before midnight stays green forever; an *unseen* one found after midnight must be blue.)',
    teachingAnalogy:
      'A sequence 2, 4, 6, 8 fits both "even numbers" and "even numbers before 2030, odd numbers after 2030"—only projectibility lets you bet on 10.',
  },
  {
    id: 'arg-lakatos-msrp-over-popper',
    title: 'Lakatos\'s Argument for Research Programmes Over Naive Falsificationism',
    subfield: 'demarcation-induction',
    proponent: 'Imre Lakatos',
    sourceWork: '"Falsification and the Methodology of Scientific Research Programmes" (1970)',
    premises: [
      'Because of Duhem–Quine holism, empirical anomalies refute only the conjunction of a core theory plus auxiliary assumptions, never a single isolated theoretical law.',
      'Historically, top scientific theories (Newtonian mechanics facing Uranus\'s orbit, Bohr\'s early atom, Copernican parallax) were born "in a sea of anomalies" and would have been prematurely killed if scientists followed naive Popperian instant falsification.',
      'What separates rational science from pseudoscientific dogmatism is not whether scientists shield the *hard core*, but whether revisions to the *protective belt* generate novel, subsequently corroborated predictions (progressive problemshifts) rather than merely ad hoc excuses (degenerating problemshifts).',
    ],
    bridgeRule: 'Methodological appraisal must target diachronic sequences of revised theories (*research programmes*) rather than isolated static hypotheses.',
    conclusion: 'Therefore, Popperian single-test falsificationism fails both descriptively and normatively and should be replaced by Lakatos\'s MSRP.',
    steelmanVersion:
      'Leverrier and Adams did not "cheat" by inventing an unseen planet (Neptune) to save Newton from Uranus\'s weird orbit—their protective-belt patch predicted exactly where to aim telescopes, turning anomaly into triumph.',
    classicObjection:
      'Feyerabend objects that because Lakatos refuses to specify a finite deadline after which a degenerating programme *must* be abandoned (since degenerating programmes can stage comebacks, like atomism or continental drift), MSRP collapses into disguised epistemological anarchism.',
    counterReply:
      'Lakatosians reply that MSRP provides *objective hindsight scoresheets* showing which programme is currently empirically progressive versus degenerating—guiding funding and epistemic credit rationally without dogmatic censorship.',
    seminarDebateMove:
      'Compare **Uranus → Neptune** (progressive) with **Mercury → ad hoc Vulcan dust belts** (degenerating until Einstein predicted Mercury\'s exact 43 arcseconds/century with zero free fudge parameters).',
    teachingAnalogy:
      'A software team patching bugs: if each update unlocks new real-world capabilities, keep investing; if every patch merely hides yesterday\'s crash without new predictive wins, the codebase is degenerating.',
  },
  {
    id: 'arg-longino-social-objectivity',
    title: 'Longino\'s Argument That Scientific Objectivity Is Necessarily Social',
    subfield: 'demarcation-induction',
    proponent: 'Helen E. Longino',
    sourceWork: 'Science as Social Knowledge (1990); The Fate of Knowledge (2002)',
    premises: [
      'Empirical data do not confirm or disconfirm hypotheses on their own; evidential relevance depends on *background assumptions* linking observations to theoretical claims.',
      'Background assumptions frequently embed subtle *contextual values* (social, gender, metaphysical, or funding assumptions) that appear invisible to insiders who share the same cultural standpoint.',
      'Solitary self-scrutiny cannot reliably detect assumptions shared uniformly across a homogenous group; only structured public cross-examination by critics holding diverse background assumptions exposes and corrects hidden bias.',
    ],
    bridgeRule: 'Where evidential inference depends on value-laden background assumptions invisible from a single standpoint, objectivity requires institutionalized community critique.',
    conclusion: 'Therefore, scientific objectivity is a collective property achieved through communities satisfying *transformative criticism* norms (venues, uptake, public standards, tempered equality), not solitary individual value-neutrality.',
    steelmanVersion:
      'Male-dominated 1970s primatology treated active male dominance hierarchies as "natural data" until female primatologists entered with different background assumptions, noticed female foraging and coalition agency, and tested both frameworks publicly.',
    classicObjection:
      'Traditional empiricists worry that admitting *contextual values* into evidential background assumptions opens the floodgates to relativism ("truth by political consensus") or weakens epistemic standards.',
    counterReply:
      'Longino insists *public empirical standards* and *uptake of criticism* strictly constrain which background assumptions survive—social diversity expands critical scrutiny *in service of* empirical reliability, not in place of evidence.',
    seminarDebateMove:
      'Ask: "Why did Longino include *tempered* equality of intellectual authority rather than *unrestricted* equality?" (To exclude bad-faith cranks who refuse public evidential standards while protecting marginalized qualified critics.)',
    teachingAnalogy:
      'Open-source security auditing: having one programmer check their own blind spots fails, whereas many diverse independent auditors stress-testing the code against shared benchmarks makes the software objective and trustworthy.',
  },
  {
    id: 'arg-hempel-raven-paradox',
    title: 'Hempel\'s Raven Paradox Argument Against Qualitative Instance Confirmation',
    subfield: 'confirmation-models',
    proponent: 'Carl G. Hempel',
    sourceWork: '"Studies in the Logic of Confirmation" (Mind 1945)',
    premises: [
      '*(Nicod\'s Condition)*: Universal generalizations of the form "All Fs are Gs" are confirmed by any object that is both F and G.',
      '*(Equivalence Condition)*: If evidence E confirms hypothesis H, and H is logically equivalent to H\', then E equally confirms H\'.',
      '"All ravens are black" is logically equivalent (by contraposition) to "All non-black things are non-ravens." A white shoe (non-black and non-raven) satisfies the antecedent and consequent of the contrapositive, hence confirms it by Nicod—and therefore confirms "All ravens are black" by Equivalence.',
    ],
    bridgeRule: 'Accepting both Nicod\'s Condition and the Equivalence Condition forces seemingly irrelevant indoor objects (white shoes, green apples) to confirm ornithological hypotheses.',
    conclusion: 'Therefore, any qualitative syntactic confirmation theory accepting both Nicod and Equivalence generates paradoxical confirmation judgments (solved either by biting the bullet quantitatively via Bayesian base-rates or restricting Nicod).',
    steelmanVersion:
      'Hempel himself famously *bit the bullet*: indoor ornithology feels absurd only because we conflate *qualitative confirmation* (tiny non-zero boost) with *practical evidential weight*; because there are vastly more non-black things than ravens, checking a random white shoe yields near-zero Bayesian confirmation.',
    classicObjection:
      'I. J. Good (1967) constructed a famous Bayesian counterexample showing a black raven can actually *disconfirm* "All ravens are black" given certain background priors (e.g., two worlds: World 1 has 100 black ravens and 0 non-black; World 2 has 1,000 black ravens, 1 white raven, and 1,000,000 other birds—sampling a black raven raises odds of World 2!).',
    counterReply:
      'Hempelians note Good\'s scenario introduces *extra background knowledge* (known world sizes) absent from pure instance confirmation, which cleanly explains why Bayesian confirmation *must* relativize support to background knowledge K.',
    seminarDebateMove:
      'Use **I. J. Good\'s 1967 counterexample** in advanced seminars to prove even Nicod\'s intuitive half ("black raven always confirms") fails when background base-rates shift!',
    teachingAnalogy:
      'Crossing one random white shoe off the checklist of "things in the universe" barely budges the raven census (1 in trillions), whereas inspecting an actual raven checks the tiny pool where counterexamples could actually hide.',
  },
  {
    id: 'arg-glymour-old-evidence',
    title: 'Glymour\'s Old Evidence Argument Against Standard Bayesianism',
    subfield: 'confirmation-models',
    proponent: 'Clark Glymour',
    sourceWork: 'Theory and Evidence (1980), Ch. 3',
    premises: [
      'Historically, already-known observations (e.g., Mercury\'s anomalous perihelion precession, known since Le Verrier in 1859) provided powerful confirmation for newly formulated theories (Einstein\'s General Relativity in 1915).',
      'On standard Bayesian confirmation theory, evidence E confirms theory T relative to background knowledge K if and only if P(T | E & K) > P(T | K).',
      'If E is already part of background knowledge K at the moment T is proposed, then P(E | K) = 1, which mathematically forces P(E | T & K) = 1 and hence P(T | E & K) = P(T | K) × 1 / 1 = P(T | K)—zero confirmation.',
    ],
    bridgeRule: 'Strict probability conditioning cannot boost a hypothesis using propositions whose probability is already clamped at 1.',
    conclusion: 'Therefore, standard ahistorical Bayesianism cannot account for the genuine confirmatory force of old evidence unless modified (via counterfactual priors or learning logical entailments).',
    steelmanVersion:
      'Even if we avoid setting P(E) = 1 strictly (Cromwell\'s Rule) and set P(E) = 0.999999, the maximum Bayesian likelihood ratio P(E | T) / P(E) is capped at 1.000001—grossly understating the massive triumph of General Relativity over Mercury\'s orbit.',
    classicObjection:
      'Daniel Garber (1983) and Jeffrey object that what Einstein actually learned in November 1915 was *not* the physical observation E (already known), but the *new mathematical-logical fact* that General Relativity *entails* E (GR ⊢ E)—relaxing logical omniscience lets Bayesians update cleanly on newly proved derivations.',
    counterReply:
      'Glymourians counter that relaxing logical omniscience breaks standard Kolmogorov probability axioms (since logically equivalent formulas no longer share probabilities), making Bayesianism lose its Dutch-Book axiomatic elegance.',
    seminarDebateMove:
      'Emphasize the *0.999999 Cromwell reply fails* move: even near-certainty caps the Bayes factor near 1, proving you really need either Garber\'s logical-learning fix or counterfactual P\'!',
    teachingAnalogy:
      'A detective already knows 100% the safe was cracked at 2:00 AM; the sudden breakthrough isn\'t discovering the burglary time, it\'s proving the suspect\'s key blueprint *mathematically matches* the lock.',
  },
  {
    id: 'arg-putnam-no-miracles-vs-pmi',
    title: 'Putnam–Boyd\'s No-Miracles Argument vs. Laudan\'s Pessimistic Meta-Induction',
    subfield: 'realism-laws',
    proponent: 'Hilary Putnam & Richard Boyd (answered by Larry Laudan)',
    sourceWork: 'Putnam, Mathematics, Matter and Method (1975); Laudan, Philosophy of Science (1981)',
    premises: [
      '*(No-Miracles Premise)*: Mature scientific theories achieve extraordinary empirical accuracy and repeatedly predict *novel, previously unobserved* phenomena (e.g., Poisson\'s bright spot, Higgs boson, gravitational lensing).',
      '*(IBE Bridge)*: The best—indeed only non-miraculous—explanation for why a theory\'s unobservable theoretical machinery consistently generates novel empirical predictions is that the theory is *approximately true* and its central terms genuinely refer.',
      '*(Laudan\'s Rebuttal Premise)*: History provides a long list of once-mature, empirically successful theories (caloric theory of heat, phlogiston, luminiferous ether, humoral medicine) whose central theoretical terms failed to refer and whose ontologies were discarded.',
    ],
    bridgeRule: 'Realists deploy IBE at the meta-level (success → truth), while antirealists deploy historical induction over past theory failures (past falsity → likely present falsity) or base-rate fallacy critiques.',
    conclusion: 'Wholesale convergent realism fails against Laudan\'s historical archive unless realists restrict commitment to *novel* predictive parts (*divide et impera*—Psillos), structural relations (Worrall), or causal detection properties (Chakravartty).',
    steelmanVersion:
      'Notice the *base-rate fallacy* critique (Howson, Magnus & Callender): critics point out Laudan counts discarded theories without checking the total ratio of true vs. false theories—yet even with adjusted base rates, caloric and Fresnel\'s ether *did* score stunning novel predictions (specific heats, Arago/Poisson bright spot!) before failing referentially.',
    classicObjection:
      'Stathis Psillos (1999) counters Laudan with the *divide et impera* strategy: Fresnel\'s bright spot depended strictly on transverse wave equations, *not* on the idle explanatory story of an elastic jelly ether—meaning the *working parts* genuinely responsible for novel predictions *were* preserved into Maxwell.',
    counterReply:
      'Stanford (2006) replies that *divide et impera* looks suspiciously retrospective: scientists at the time swore the mechanical ether *was* essential, and today\'s physicists may likewise be unable to tell which current assumptions are "idle."',
    seminarDebateMove:
      'Spot the **meta-level irony**: Putnam\'s No-Miracles Argument uses *IBE* to defend realism—which van Fraassen and Laudan reject as begging the question against antirealists who distrust IBE!',
    teachingAnalogy:
      'A master safecracker opens a 10-dial vault on the first try (No-Miracles: he must know the real mechanism); then a historian reveals five past safecrackers who opened vaults using busted lockpicks and wrong blueprints (PMI).',
  },
  {
    id: 'arg-van-fraassen-constructive-empiricism',
    title: 'Van Fraassen\'s Constructive Empiricism: Empirical Adequacy Without Anti-Theoretical Denial',
    subfield: 'realism-laws',
    proponent: 'Bas C. van Fraassen',
    sourceWork: 'The Scientific Image (1980), Ch. 2',
    premises: [
      'Scientific theories make literal truth-apt claims about unobservable entities (electrons, quarks)—constructive empiricism is *not* logical positivist verificationism reducing theoretical talk to sense-data.',
      'Acceptance of a theory involves two distinct dimensions: pragmatic commitment to work within its research programme, plus *epistemic belief* only that the theory is *empirically adequate* (true about all observable things, past, present, and future).',
      'Because empirical adequacy already explains everything scientists test empirically without taking on the extra metaphysical risk that unobservable claims are true, believing *only* in empirical adequacy is strictly more epistemically cautious and equally rational.',
    ],
    bridgeRule: 'Where two epistemic stances (full truth vs. empirical adequacy) match all observable consequences, epistemic parsimony permits withholding belief beyond the observable boundary.',
    conclusion: 'Therefore, science aims at *empirically adequate* theories rather than literal truth about unobservables, and accepting a theory requires only belief in its empirical adequacy.',
    steelmanVersion:
      'Van Fraassen does *not* say "electrons don\'t exist"; he adopts principled *epistemic agnosticism*: believing electrons exist is not irrational, just an extra supererogatory leap unnecessary for rational scientific practice.',
    classicObjection:
      'Realists (Churchland, Hacking, Maxwell) attack the *observable/unobservable boundary* as anthropocentric and arbitrary: why should human unaided eyesight (seeing moons of Jupiter vs. seeing through an electron microscope) dictate metaphysical ontology? Moreover, believing "empirically adequate across *all unexamined future observables*" already uses inductive risk!',
    counterReply:
      'Van Fraassen replies that *observability* is indeed an empirical biological fact about human instruments ("we are the epistemic community doing the believing"), and concedes constructive empiricism trusts ordinary induction over observables while resisting *ampliative leaps across the observable/unobservable divide*.',
    seminarDebateMove:
      'Check three key traps immediately: (1) Constructive empiricism is **semantic realism** (sentences about quarks are literally true/false, not meaningless!). (2) Empirical adequacy covers *all* observables (even unobserved deep-sea fish), not just observed data. (3) It counsels *agnosticism*, not denial.',
    teachingAnalogy:
      'Using a smartphone daily while trusting it passes every screen, battery, and call test (empirical adequacy) without needing to bet whether the invisible code inside uses Python or Rust.',
  },
];

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-demarcation-and-duhem-audit',
    title: 'Protocol 2: Auditing Theory Refutation Under Duhem–Quine & Lakatosian MSRP',
    subfield: 'demarcation-induction',
    purpose:
      'Diagnose whether a scientific community\'s defense of a theory against an empirical anomaly represents legitimate protective-belt adjustment or degenerating pseudoscientific immunization.',
    steps: [
      {
        phase: 'Step 1: Unpack the Conjunction (Duhem–Quine Map)',
        operation:
          'Explicitly list the target core hypothesis H alongside every auxiliary assumption A_1...A_n (instrumentation calibration, initial conditions, ceteris paribus clauses) required to derive failed prediction O.',
        edgeCaseFailure:
          'Assuming falsification hits H cleanly in isolation without checking auxiliary measurement assumptions.',
      },
      {
        phase: 'Step 2: Identify Hard Core vs. Protective Belt Revision',
        operation:
          'Determine whether proponents propose revising an auxiliary hypothesis A_i in the protective belt to absorb not-O while preserving core commitments H.',
        edgeCaseFailure:
          'Treating *any* auxiliary modification as illegitimate cheating (naive Popperianism).',
      },
      {
        phase: 'Step 3: Apply Lakatosian Excess-Content Test',
        operation:
          'Ask whether the revised system (H + A\'_i) predicts at least one *novel, independent empirical fact* E_new not already used to motivate the patch (*theoretical progressiveness*).',
        edgeCaseFailure:
          'Accepting purely ad hoc content-decreasing patches ("the ghost blocked the detector only this Tuesday").',
      },
      {
        phase: 'Step 4: Track Empirical Corroboration & Longino Critique Norms',
        operation:
          'Check whether E_new receives independent empirical confirmation (*empirical progressiveness*) and whether proponents engage public critical venues (Longino\'s uptake norm) rather than dismissing critics.',
        edgeCaseFailure:
          'Declaring a programme "dead" instantly before testing its novel predictions, or tolerating indefinite ad hoc drift.',
      },
    ],
    workedCase: {
      scenario:
        'Astronomers observe Uranus deviating from Newton\'s predicted ellipse (1840s); meanwhile, an astrology guild explains why natal charts failed a double-blind personality test by inventing an undetectable "karmic planetary veil" that cancels predictions whenever skeptics watch.',
      diagnosis:
        'Both preserve their core against anomaly via protective-belt auxiliaries—yet Leverrier\'s Uranus patch predicted a concrete novel observable (Neptune\'s exact coordinates, corroborated 1846 → **progressive problemshift**), whereas the "skeptic-canceling veil" predicts zero novel testable facts and blocks independent verification (**degenerating / pseudoscientific immunization**).',
    },
    applyInDebateOrTeaching:
      'Deploy this 4-step audit whenever someone says "Science ignores anomalies just like pseudoscience!"—Step 3 (novel excess empirical content) cleanly splits progressive belt-work from ad hoc immunization.',
  },
  {
    id: 'protocol-confirmation-and-model-triage',
    title: 'Protocol 3: Formal Confirmation & Idealized Model Validation Triage',
    subfield: 'confirmation-models',
    purpose:
      'Prevent formal confirmation paradoxes (tacking, old evidence, bad lot) and diagnose whether an idealized scientific model or simulation genuinely isolates real causal structure.',
    steps: [
      {
        phase: 'Step 1: Screen Deductive Tacking & Base-Rate Illusions',
        operation:
          'Verify whether claimed evidence E genuinely increases likelihood ratio P(E | H) / P(E | not-H) rather than merely following from H + irrelevant conjunct X (tacking) or matching extreme base rates (white-shoe ravens).',
        edgeCaseFailure:
          'Treating "H entails E, and E happened" as sufficient confirmation of every conjunct inside H.',
      },
      {
        phase: 'Step 2: Resolve Old-Evidence & Prior Sensitivity',
        operation:
          'When evaluating an already-known anomaly E (P(E) ≈ 1), test whether confirmation stems from newly discovered entailment (T ⊢ E) and check sensitivity across divergent plausible priors.',
        edgeCaseFailure:
          'Concluding old anomalies cannot confirm new theories, or hiding subjective priors behind faux-objective Bayes scores.',
      },
      {
        phase: 'Step 3: Classify Idealization Strategy & Purposeful Fidelity',
        operation:
          'Identify whether model M uses *Galilean* idealization (tractable simplification intended for de-idealization) or *minimalist* idealization (isolating core difference-makers), and specify Gierean respects R and degrees D.',
        edgeCaseFailure:
          'Rejecting a minimalist causal model merely because it omits realistic details irrelevant to purpose P.',
      },
      {
        phase: 'Step 4: Run Levins–Weisberg Robustness & Independence Check',
        operation:
          'Test whether the target theorem persists across models using *genuinely independent* idealizations, auditing for shared legacy code or coupled parameterizations (Winsberg\'s fuzzy modularity).',
        edgeCaseFailure:
          'Treating five models sharing the same hidden sub-grid parameterization as independent corroboration.',
      },
    ],
    workedCase: {
      scenario:
        'An epidemiological policy team runs six SEIR pandemic simulations that all predict identical ICU peak timing, despite assuming homogeneous random mixing rather than real household/school networks.',
      diagnosis:
        'Step 3 flags homogeneous mixing as a Galilean tractability idealization; Step 4 reveals all six models share the *exact same* homogeneous-contact core assumption—creating a **false robustness illusion** until tested against an agent-based network model with genuinely independent contact idealizations.',
    },
    applyInDebateOrTeaching:
      'Ask every modeling panel two razor questions: "Is this a *Galilean* or *minimalist* idealization?" and "Do your ensemble models actually use *independent* lies?"',
  },
  {
    id: 'protocol-realism-calibration-audit',
    title: 'Protocol 4: Scientific Realism Calibration Audit (Wholesale vs. Selective Commitments)',
    subfield: 'realism-laws',
    purpose:
      'Calibrate rational ontological commitment to a scientific theory\'s unobservable posits, structures, and laws without falling into naive wholesale realism or blanket skepticism.',
    steps: [
      {
        phase: 'Step 1: Test Predictive Novelty & Causal Manipulation',
        operation:
          'Separate retrodicted curve-fits (vulnerable to ad hoc overfitting) from genuine *novel predictions* (No-Miracles traction) and active experimental manipulation (*entity realism* causal contact).',
        edgeCaseFailure:
          'Treating post-hoc accommodated parameters as strong realist miracles.',
      },
      {
        phase: 'Step 2: Apply Laudan–Stanford Historical & Working-Part Filter',
        operation:
          'Audit whether unobservable posits are *indispensable working parts* (Psillos *divide et impera* / Chakravartty *detection properties*) or speculative explanatory scaffolding (*auxiliary properties*), and ask whether unconceived rivals are plausible.',
        edgeCaseFailure:
          'Committing wholesale to every ontological picture in a successful theory (like Fresnel\'s jelly ether).',
      },
      {
        phase: 'Step 3: Separate Structural Continuity from Ontic Dissolution',
        operation:
          'Verify which mathematical/modal relations survive limiting transitions (ESR continuity) and assess whether domain physics (e.g., quantum non-individuality) motivates Ontic Structural Realism.',
        edgeCaseFailure:
          'Confusing modest epistemic humility (ESR) with radical object-eliminating metaphysics (OSR).',
      },
      {
        phase: 'Step 4: Clarify Nomic Status (Humean, Necessitation, or Nomological Machine)',
        operation:
          'Determine whether regularity R acts as a global MRL best-system axiom, a putative universal necessitation link, or a shielded *ceteris paribus* nomological machine restricted to controlled conditions.',
        edgeCaseFailure:
          'Expecting shielded lab regularities to hold raw and unshielded in open complex systems.',
      },
    ],
    workedCase: {
      scenario:
        'Neuroimaging researchers use fMRI BOLD hemodynamic equations to infer localized synaptic neural populations, while their theoretical paper also posits an unmeasured "global consciousness resonance field."',
      diagnosis:
        'Step 1 & 2 validate strong *detection/entity realism* for vascular-neural coupling parameters directly manipulated and cross-validated across PET/electrophysiology, while suspending or rejecting commitment to the unmeasured "resonance field" as unanchored *auxiliary* speculation under Laudan–Stanford caution.',
    },
    applyInDebateOrTeaching:
      'Teach students to dial realist commitment *per component* (observable phenomena → causal detection properties → mathematical structures → speculative auxiliary metaphysics) rather than flipping an all-or-nothing Realism switch.',
  },
];
