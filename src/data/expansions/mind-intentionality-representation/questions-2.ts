import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart2: ExamQuestion[] = [
  {
    id: 'q141',
    number: 141,
    tier: 'Basic',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Putnam’s Twin Earth Body-Water Objection',
    sourceAnchor: 'Hilary Putnam, "The Meaning of ‘Meaning’" (1975); Ned Block (1986)',
    stem: 'Critics quickly pointed out a literal flaw in Putnam’s Twin Earth case: since human bodies are ~60% water, Oscar (containing H₂O) and Twin Oscar (containing XYZ) wouldn’t actually be molecule-for-molecule duplicates! How did philosophers trivially repair the thought experiment?',
    options: [
      'By moving the thought experiment from 1750 to 2050.',
      'By conceding that externalism is completely false.',
      'By claiming human bodies contain zero water molecules.',
      'By replacing water with two visually indistinguishable metals that are NOT inside human bodies—such as *aluminum* vs. *molybdenum* (used for pots and pans)—or *elm* vs. *beech* trees.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Ned Block and Putnam himself noted that substituting *aluminum* vs. *molybdenum* (building Twin Earth pots out of molybdenum while swapping names) keeps Oscar and Twin Oscar 100% atom-for-atom identical inside their bodies, preserving the exact anti-internalist conclusion.',
    teachingTakeaway:
      'Body-H₂O nitpick? Swap water for *aluminum/molybdenum* or *jadeite/nephrite*—molecular identity inside the skull holds cleanly!',
    distractorAnalysis: {
      0: {
        trapName: '1750 Ruiner',
        whyTempting: 'Updates the date.',
        refutation: 'Moving to 2050 would ruin the pre-chemistry parity condition.',
      },
      1: {
        trapName: 'Surrender Overreach',
        whyTempting: 'Found a flaw in the story.',
        refutation: 'It is a minor biological detail in the *example*, trivially patched without touching the logic.',
      },
      2: {
        trapName: 'Biological Falsehood',
        whyTempting: 'None.',
        refutation: 'Human bodies are ~60% H₂O.',
      },
    },
  },
  {
    id: 'q142',
    number: 142,
    tier: 'Basic',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Putnam’s Two Assumptions Attacked',
    sourceAnchor: 'Hilary Putnam, "The Meaning of ‘Meaning’" (1975), p. 219',
    stem: 'Which two traditional semantic assumptions did Putnam prove cannot BOTH be held simultaneously given Twin Earth?',
    options: [
      '(1) Water boils at 100°C; (2) XYZ freezes at 0°C.',
      '(1) Experts exist; (2) Natural kinds have hidden microstructures.',
      '(1) Sentences are truth-evaluable; (2) Beliefs cause actions.',
      '(1) Knowing a term’s meaning is purely a *narrow psychological state* ("in the head"); and (2) Meaning/intension *determines extension* (same narrow state → same referent).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Putnam’s classic inconsistency proof: Traditional semantics claimed (I) grasping meaning is an internal psychological state, and (II) meaning fixes extension (`same meaning → same referent`). Twin Earth shows two speakers with *identical* narrow psychology refer to *disjoint* extensions (`H₂O` vs. `XYZ`)—forcing us to drop (I), concluding *"meanings just ain’t in the head!"*',
    teachingTakeaway:
      'Twin Earth Dilemma: Keep `Meaning fixes Extension` → drop `Meaning is inside the head`!',
    distractorAnalysis: {
      0: {
        trapName: 'Chemical Distractor',
        whyTempting: 'Uses Twin Earth properties.',
        refutation: 'Boiling points aren’t the semantic assumptions Putnam targeted.',
      },
      1: {
        trapName: 'Externalist Premises',
        whyTempting: 'Putnam actually *uses* these.',
        refutation: 'These support Putnam’s conclusion rather than conflicting with each other.',
      },
      2: {
        trapName: 'Irrelevant Truisms',
        whyTempting: 'Both are standard claims.',
        refutation: 'Completely compatible with Twin Earth.',
      },
    },
  },
  {
    id: 'q143',
    number: 143,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Kripke–Putnam Causal-Historical Chain vs. Descriptivism',
    sourceAnchor: 'Saul Kripke, Naming and Necessity (1980); Hilary Putnam (1975)',
    stem: 'In Saul Kripke’s *Gödel/Schmidt* thought experiment against Descriptivism, suppose an unknown mathematician Schmidt actually proved the Incompleteness Theorem, and Gödel stole the manuscript and took credit. Who does an ordinary speaker’s use of `"Gödel"` still refer to?',
    options: [
      'Schmidt, because Schmidt satisfies the description `"the discoverer of incompleteness"`.',
      'Nobody at all.',
      'Both Gödel and Schmidt equally.',
      'Gödel (the thief), because reference is transmitted across a *causal-historical chain* back to Gödel’s baptism rather than via descriptive satisfaction.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Descriptivism predicts `"Gödel"` would secretly refer to *Schmidt* (who actually fits the speaker’s sole description!). Yet intuitively we still refer to *Gödel*—and say falsely *"Gödel proved incompleteness"*—proving reference travels along a social/causal-historical chain (`baptism → communication → speaker`), not inside-the-head descriptions.',
    teachingTakeaway:
      'Gödel/Schmidt refutes Descriptivism: False descriptive beliefs don’t hijack reference away from the causal-historical chain.',
    distractorAnalysis: {
      0: {
        trapName: 'Descriptivist Prediction (Refuted)',
        whyTempting: 'Schmidt literally matches the description.',
        refutation: 'Kripke uses this counterintuitive consequence as a *reductio* of Descriptivism.',
      },
      1: {
        trapName: 'Reference Failure',
        whyTempting: 'The description is mismatched.',
        refutation: 'Clearly our talk of Gödel still picks out the real historical Gödel.',
      },
      2: {
        trapName: 'Divided Reference',
        whyTempting: 'Compromise.',
        refutation: 'Proper names are singular, not ambiguous between thief and victim.',
      },
    },
  },
  {
    id: 'q144',
    number: 144,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Putnam’s Stereotypes vs. Extension',
    sourceAnchor: 'Hilary Putnam, "The Meaning of ‘Meaning’" (1975), pp. 247–252',
    stem: 'In Putnam’s multi-component "meaning vector" for natural-kind words like `"tiger"`, what role does the *stereotype* ("striped, orange-and-black big cat") play?',
    options: [
      'It supplies strictly necessary and sufficient conditions for being a tiger.',
      'It guarantees an albino, three-legged tiger isn’t really a tiger.',
      'It fixes external reference automatically without scientific testing.',
      'It represents the culturally conventional mental idea required for minimal linguistic competence—while *not* determining extension (an albino tiger lacks stripes yet still belongs to the extension fixed by biology/DNA).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Putnam keeps a useful role for internal psychology without making it fix reference: a **stereotype** (`striped fierce feline`) is what society expects a competent speaker to associate with `"tiger"`, yet an albino tiger lacks stripes while still being a real tiger—because *actual biological essence* (plus experts), not the mental stereotype, fixes extension.',
    teachingTakeaway:
      'Stereotype = conventional competence cue in the head (fallible, non-defining); Extension = real external kind.',
    distractorAnalysis: {
      0: {
        trapName: 'Classical Definition Trap',
        whyTempting: 'Stereotypes sound like definitions.',
        refutation: 'Putnam explicitly denies stereotypes are analytic necessary/sufficient conditions.',
      },
      1: {
        trapName: 'Albino Tiger Failure',
        whyTempting: 'Breaks the stereotype.',
        refutation: 'Putnam famously uses *albino/three-legged tigers* to prove stereotypes do NOT restrict extension.',
      },
      2: {
        trapName: 'Internalist Collapse',
        whyTempting: 'Combines two Putnam concepts.',
        refutation: 'Fixing extension via mental stereotypes would collapse right back into internalism!',
      },
    },
  },
  {
    id: 'q145',
    number: 145,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Burge’s Social Externalism: Counterfactual Diagnosis',
    sourceAnchor: 'Tyler Burge, "Individualism and the Mental" (1979)',
    stem: 'Why does Tyler Burge deny the individualist objection that Alf (in the actual world where doctors restrict arthritis to joints) holds the *exact same* personal concept `joint-or-thigh-pain` as counterfactual Alf?',
    options: [
      'Because arthritis has a hidden Twin-Earth chemical essence XYZ.',
      'Because actual Alf does not speak English.',
      'Because doctors can read Alf’s brain waves.',
      'Because actual Alf immediately accepts his doctor’s correction ("Oh, I didn’t know arthritis is only in joints—then I don’t have arthritis in my thigh!") as correcting a *false belief*, demonstrating he deferred to the shared communal concept `arthritis` all along.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Burge’s crucial diagnostic move: if actual Alf meant *"joint-or-thigh pain"* by `"arthritis"` privately, he would reply to his doctor, *"Well, in MY idiolect it includes thighs!"* Instead, Alf recognizes his error and revises his belief—proving his mental content was *socially governed* by the shared concept *arthritis* even before correction.',
    teachingTakeaway:
      'Deference test: Updating your belief upon expert correction proves your prior belief *already* used the expert-governed concept!',
    distractorAnalysis: {
      0: {
        trapName: 'Putnam/Burge Conflation',
        whyTempting: 'Externalism sounds like Twin Earth.',
        refutation: 'Arthritis isn’t a single hidden chemical substance; Burge specifically picks a *socially/clinically defined* disease category.',
      },
      1: {
        trapName: 'Linguistic Exclusion',
        whyTempting: 'Alf misunderstands a word.',
        refutation: 'Alf is a fully competent English speaker with a minor medical misconception.',
      },
      2: {
        trapName: 'Science-Fiction Irrelevance',
        whyTempting: 'None.',
        refutation: 'Burge’s thought experiment uses ordinary clinical dialogue.',
      },
    },
  },
  {
    id: 'q146',
    number: 146,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Burge’s Perceptual Anti-Individualism (Marr’s Vision)',
    sourceAnchor: 'Tyler Burge, "Individualism and Psychology" (1986); Origins of Objectivity (2010)',
    stem: 'In Burge’s perceptual Twin Earth thought experiment (1986), an organism lives on a world where identical retinal stimulation patterns are normally caused by *cracks* rather than *shadows*. What does Burge conclude about empirical vision science?',
    options: [
      'Vision science individuates visual states purely by retinal light intensity.',
      'Shadows and cracks look completely different on the retina.',
      'Visual states have no representational content whatsoever.',
      'Because computational vision (like David Marr’s theory) explains perception by linking retinal arrays to the *distal environmental regularities* in the species’ evolutionary habitat, the two twins perceive *different representational contents* (`crack` vs. `shadow`) despite identical internal stimulation.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Fodor claimed *real scientific psychology* must be individualistic/narrow. Burge (1986) refuted this using **Marr’s computational theory of vision**: vision science’s job is solving how distal 3D physical invariants (`edges`, `shadows`, `cracks`) map onto retinal projections—so changing the distal ecological niche changes the scientifically attributed perceptual content!',
    teachingTakeaway:
      'Marr’s vision science is *anti-individualistic*: retinal inputs are identical, yet ecological regularities fix whether cortex represents *shadow* or *crack*.',
    distractorAnalysis: {
      0: {
        trapName: 'Proximal Reductionism',
        whyTempting: 'Retina is inside the body.',
        refutation: 'Burge shows vision science individuates states by *distal* environmental properties, not proximal retinal arrays.',
      },
      1: {
        trapName: 'Thought-Experiment Violation',
        whyTempting: 'Normally they might.',
        refutation: 'By stipulation, the counterfactual optics produce *identical* proximal retinal arrays.',
      },
      2: {
        trapName: 'Anti-Representationalism',
        whyTempting: 'Gibson/radical enactivists deny representations.',
        refutation: 'Burge is a leading champion of *objective perceptual representation*.',
      },
    },
  },
  {
    id: 'q147',
    number: 147,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Segal’s Defense of Narrow Content ("Motley" / Cognitive Concepts)',
    sourceAnchor: 'Gabriel Segal, A Slim Book About Narrow Content (2000)',
    stem: 'How does Gabriel Segal (2000) try to rescue *narrow* mental content for Putnam’s 1750 Oscar and Twin Oscar against pure externalists?',
    options: [
      'By claiming Oscar in 1750 secretly knew H₂O chemistry.',
      'By denying Twin Earth is conceivable.',
      'By arguing both twins share an internal, *motley/disjunctive-like natural-kind-role concept* (`watery-stuff-here` / `anything fitting this local observational kind`), which constitutes genuine truth-conditional narrow content shared across both worlds.',
      'By adopting Millikan’s evolutionary consumer teleosemantics.',
    ],
    correctIndex: 2,
    correctExplanation:
      'To avoid Fodor’s 1987 trap (functions without truth-values), Segal (2000) argues that Twin Earth twins *really do* share an internal truth-evaluable concept whose extension spans **both H₂O and XYZ** (`water-or-twater`, akin to *jade* spanning jadeite and nephrite!). Externalists like Burge and Fodor object that ordinary thinkers don’t intend a motley disjunctive concept when referring to natural kinds.',
    teachingTakeaway:
      'Segal’s narrow rescue: Treat Oscar’s `"water"` like `"jade"` (actually covering *both* H₂O and XYZ internally), making narrow content truth-evaluable.',
    distractorAnalysis: {
      0: {
        trapName: '1750 Error',
        whyTempting: 'Standard misconception.',
        refutation: 'Segal accepts the 1750 setup without attributing chemical formulas.',
      },
      1: {
        trapName: 'Conceivability Denial',
        whyTempting: 'Shortcuts the argument.',
        refutation: 'Segal fully engages Twin Earth scenarios.',
      },
      3: {
        trapName: 'Externalist Swap',
        whyTempting: 'Millikan is prominent.',
        refutation: 'Millikan’s teleosemantics is thoroughly *wide/externalist*, not narrow.',
      },
    },
  },
  {
    id: 'q148',
    number: 148,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Fodor’s Abandonment of Narrow Content (1994)',
    sourceAnchor: 'Jerry Fodor, The Elm and the Expert (1994)',
    stem: 'Why did Jerry Fodor famously reverse his earlier view (1980, 1987) and *abandon* narrow content in *The Elm and the Expert* (1994)?',
    options: [
      'Because he converted to Cartesian substance dualism.',
      'Because he became a Rylean behaviorist.',
      'Because he adopted Strong Phenomenal Intentionality.',
      'Because he concluded that narrow content as an un-evaluated function was "inexpressible" and unnecessary: in actual human ecology, broad psychological laws work directly because Twin-Earth swaps rarely happen and evolutionary/informational links guarantee local-mode-to-referent coordination.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In *The Elm and the Expert* (1994), Fodor argued that narrow content didn’t actually fix intentional psychology’s problems—and worse, Frege cases (`Morning Star/Evening Star`) are solved by **Mentalese syntactic modes**, while Twin-Earth broad content works fine in empirical psychology because on Earth there is no XYZ messing up `water`-laws!',
    teachingTakeaway:
      'Fodor’s evolution: 1980 Methodological Solipsism → 1987 Kaplanian narrow functions → 1994 *Elm & Expert*: drop narrow content, rely on Mentalese syntax + broad Earth laws!',
    distractorAnalysis: {
      0: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'None.',
        refutation: 'Fodor remained a physicalist throughout.',
      },
      1: {
        trapName: 'Behaviorist Fabrication',
        whyTempting: 'None.',
        refutation: 'Fodor remained an arch-anti-behaviorist RTM champion.',
      },
      2: {
        trapName: 'PIT Misattribution',
        whyTempting: 'PIT also defends narrow content.',
        refutation: 'Fodor never embraced phenomenal intentionality—he *abandoned* narrow content!',
      },
    },
  },
  {
    id: 'q149',
    number: 149,
    tier: 'Basic',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Dretske’s Analog vs. Digital Information Coding',
    sourceAnchor: 'Fred Dretske, Knowledge and the Flow of Information (1981), Ch. 6',
    stem: 'In Dretske’s *Knowledge and the Flow of Information* (1981), how does *digital* information coding (conceptual belief) differ from *analog* information coding (sensory perception)?',
    options: [
      'Digital coding strips away excess nested details to isolate a single specific fact (`"There is a cup"`), whereas analog coding carries vastly richer nested information simultaneously (exact angle, shading, distance alongside `"cup"`).',
      'Digital coding requires silicon transistors, whereas analog coding occurs only in vinyl records.',
      'Analog coding contains zero information about the external world.',
      'Digital coding cannot be represented by human language.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dretske’s technical sense of **analog vs. digital** maps directly onto perception vs. conceptualization: a picture or perceptual experience carries `"a cup has coffee"` *in analog form* (packed with countless unabstracted details of color, texture, size); believing `"The cup has coffee"` converts that into *digital form*, abstracting away the exact pixel/shade details to isolate one proposition.',
    teachingTakeaway:
      'Perception = *analog* (rich nested detail); Conceptual belief = *digital* (abstracted, selective proposition).',
    distractorAnalysis: {
      1: {
        trapName: 'Hardware Literalism',
        whyTempting: 'Everyday electronics meaning of "digital/analog".',
        refutation: 'Dretske defines analog vs. digital strictly *information-theoretically*, not via silicon vs. vinyl.',
      },
      2: {
        trapName: 'Information Denial',
        whyTempting: 'Confuses analog with noise.',
        refutation: 'Analog perceptual states carry *more* nested information than digitalized beliefs, not less!',
      },
      3: {
        trapName: 'Linguistic Error',
        whyTempting: 'Misreads "digital".',
        refutation: 'Declarative sentences (`"It is a cup"`) are Dretske’s paradigm of *digital* coding!',
      },
    },
  },
  {
    id: 'q150',
    number: 150,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Dretske’s Channel Conditions & Natural Meaning',
    sourceAnchor: 'Fred Dretske, Knowledge and the Flow of Information (1981), Ch. 3',
    stem: 'In Dretske’s indicator condition `P(s is F | r, k) = 1`, what is `k` (channel conditions), and why is `k` essential for a fuel gauge to carry natural information?',
    options: [
      '`k` is the driver’s conscious intention.',
      '`k` is the linguistic definition of "fuel".',
      '`k` is an evolutionary proper function.',
      '`k` is the stable background physical setup (intact wires, working float sensor, gravity) whose persistence guarantees the gauge needle reliably covaries with tank level without requiring the needle to check `k` every second.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Of course a fuel gauge wouldn’t read "Full" truthfully if someone cut the wires! Dretske notes natural information always operates relative to stable **channel conditions `k`** (things whose constancy generates no new alternative possibilities in the communication channel)—letting `P(Full | Needle-at-F, k) = 1` hold realistically.',
    teachingTakeaway:
      'Channel conditions `k` = stable background physical infrastructure supporting nomic covariation.',
    distractorAnalysis: {
      0: {
        trapName: 'Intentional Circularity',
        whyTempting: 'Drivers read gauges.',
        refutation: 'Channel conditions must be *non-intentional physical conditions* so information stays naturalized.',
      },
      1: {
        trapName: 'Conventionalist Error',
        whyTempting: 'Gauge labels are English.',
        refutation: 'Natural indication holds between physical voltage/needle angle and gasoline volume independently of language.',
      },
      2: {
        trapName: '1988 Retrojection',
        whyTempting: 'Dretske added functions later.',
        refutation: 'In the 1981 book, `k` is physical channel stability, distinct from the teleological *function* added in 1988.',
      },
    },
  },
  {
    id: 'q151',
    number: 151,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Dretske’s Marine Bacterium (Magnetosome) Case',
    sourceAnchor: 'Fred Dretske, "Misrepresentation" (1986); Explaining Behavior (1988)',
    stem: 'Why does Fred Dretske invoke the Northern-hemisphere marine bacterium’s magnetosome (which swims *toward magnetic north*—downward into anaerobic mud—until tricked by a lab magnet into swimming upward into toxic surface oxygen) as a core case study?',
    options: [
      'To prove bacteria have human-like conscious desires.',
      'To argue that magnetic fields do not exist.',
      'To defend Fodor’s Methodological Solipsism.',
      'To show how *bare covariation* implies the magnetosome merely indicates `magnetic north`, whereas adding evolutionary *recruitment/proper function* reveals why it represents `anaerobic/oxygen-free water`—explaining why swimming toward the lab magnet is a fatal *misrepresentation*.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Dretske’s magnetosome case cleanly isolates **indication vs. representation**: physically, the magnetosome always tracks *local geomagnetic north* (so it isn’t failing to track magnetism!). Yet evolution recruited it *because* geomagnetic north correlated with *oxygen-free deep water*—fixing its representational content as `anaerobic direction` and rendering the lab-magnet swim a genuine biological misrepresentation.',
    teachingTakeaway:
      'Magnetosome tracks *magnetic north* locally, yet represents *oxygen-free safety* teleologically → lab bar magnet exposes the exact split!',
    distractorAnalysis: {
      0: {
        trapName: 'Panpsychist Leap',
        whyTempting: 'Talks about bacterial representation.',
        refutation: 'Dretske uses bacteria precisely to show *non-conscious* naturalistic representation.',
      },
      1: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Internalist Mislink',
        whyTempting: 'Both in Subfield 2.',
        refutation: 'Magnetosome survival depends entirely on *external* oxygen/magnetic geometry.',
      },
    },
  },
  {
    id: 'q152',
    number: 152,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'The Moving-Target / Learning-Period Critique of Dretske',
    sourceAnchor: 'Jerry Fodor, A Theory of Content (1990), Ch. 3; Fred Dretske (1988)',
    stem: 'What objection did Jerry Fodor level against Dretske’s 1988 "learning period" solution to the Disjunction Problem?',
    options: [
      'That animals never learn after birth.',
      'That learning periods work only for marine bacteria.',
      'That Dretske’s theory ignores physical causation.',
      'That there is no principled, non-arbitrary way to draw a sharp temporal cutoff marking when the "learning period" stops and "post-learning misrepresentation" begins—if a student keeps confusing cows and dark-night horses during ongoing experience, Dretske still faces a disjunctive trigger.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Dretske argued `R` gets its content `F` during a recruitment *learning period* (`F` recruits `R` to drive `M`) and errors occur afterward. Fodor replied: learning in adult life is *continuous*! If an adult learns/reinforces `COW` in noisy conditions where both cows and horses appear, what non-arbitrary rule picks out the "pure" training window vs. the "error" window?',
    teachingTakeaway:
      'Fodor’s critique of Dretske: If conditioning occurs throughout life with noisy lookalikes, separating the "clean learning period" from "later error" looks arbitrary!',
    distractorAnalysis: {
      0: {
        trapName: 'Hard Nativism',
        whyTempting: 'Fodor is famous for extreme concept nativism.',
        refutation: 'Fodor doesn’t deny associative tuning; he attacks Dretske’s *temporal boundary* between recruitment and error.',
      },
      1: {
        trapName: 'Scope Error',
        whyTempting: 'Bacteria don’t learn individually.',
        refutation: 'In fact, marine bacteria rely on *evolutionary* selection rather than individual operant learning—Dretske specifically added *learning periods* to handle mammals and humans!',
      },
      2: {
        trapName: 'Opposite Claim',
        whyTempting: 'Dretske uses covariation.',
        refutation: 'Dretske’s entire indicator theory is built on physical causation.',
      },
    },
  },
  {
    id: 'q153',
    number: 153,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Fodor’s Asymmetric Dependence: Uninstantiated Kinds',
    sourceAnchor: 'Jerry Fodor, A Theory of Content (1990), Ch. 4',
    stem: 'Why do *uninstantiated* natural kinds (like *unicorn* or *phlogiston*) pose a prima facie problem for Fodor’s Asymmetric Causal Dependence theory?',
    options: [
      'Because non-existent unicorns cannot enter into actual causal-nomic laws triggering `UNICORN` tokens in the brain—forcing Fodor to explain them indirectly as *molecular/compositional* concepts constructed out of instantiated primitives (`HORSE + HORN`).',
      'Because Fodor believes unicorns live on Twin Earth.',
      'Because unicorns violate Millikan’s consumer proper functions.',
      'Because uninstantiated kinds lack any Mentalese representation.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Asymmetric causal dependence requires a base nomic law `F → R`! Since there are zero real *unicorns* (or *non-existent elements* like ununoctium before synthesis), no unicorn has ever caused a `UNICORN` token. Fodor rescues them by dividing concepts into **atomic primitives** (anchored nomically to real properties like `HORSE`, `HORN`) and **complex compounds** built compositionally in Mentalese.',
    teachingTakeaway:
      'Nomic dependence anchors *atomic* Mentalese primitives (`HORSE`, `HORN`); compositional syntax handles uninstantiated compounds (`UNICORN`).',
    distractorAnalysis: {
      1: {
        trapName: 'Twin-Earth Absurdity',
        whyTempting: 'Twin Earth has strange stuff.',
        refutation: 'Fodor never puts unicorns on Twin Earth.',
      },
      2: {
        trapName: 'Rival Theory',
        whyTempting: 'Teleosemantics also struggles with uninstantiated primitives.',
        refutation: 'This question asks specifically about *Fodor’s* causal-nomic requirement.',
      },
      3: {
        trapName: 'Concept Denial',
        whyTempting: 'None.',
        refutation: 'Obviously humans have the concept *unicorn*.',
      },
    },
  },
  {
    id: 'q154',
    number: 154,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Fodor’s Asymmetric Dependence: Co-Extensive Properties (Qua Problem)',
    sourceAnchor: 'Robert Cummins (1989); Jerry Fodor, The Elm and the Expert (1994)',
    stem: 'What is the "Co-Extensiveness / Disjunction-of-Essences" threat to Fodor’s Asymmetric Causal Dependence (e.g., *frog flies* vs. *ambient small dark moving specks*)?',
    options: [
      'If *being a fly* and *being a small dark moving speck* are locally co-extensive in the frog’s swamp, breaking `small dark moving speck → SNAP` ALSO breaks `fly → SNAP`—suggesting *symmetric* rather than *asymmetric* causal dependence!',
      'Frogs cannot see moving objects.',
      'Swampman knows the difference between flies and specks automatically.',
      'Dark specks are always nutritious.',
    ],
    correctIndex: 0,
    correctExplanation:
      'For Fodor’s asymmetry test to pick `FLY` over `SMALL-DARK-MOVING-SPECK`, breaking `Speck → SNAP` must leave `Fly → SNAP` intact. Yet a frog detects flies *only via* their being small dark moving specks! Thus if specks stopped triggering `SNAP`, flies would stop too—threatening Fodor’s clean asymmetry between proximal triggers and distal kinds.',
    teachingTakeaway:
      'Asymmetric Dependence struggles when the rival property (`small dark mover`) is the *causal mediator* for detecting the target (`fly`)!',
    distractorAnalysis: {
      1: {
        trapName: 'Biological Falsehood',
        whyTempting: 'None.',
        refutation: 'Frogs famously rely on motion-sensitive retinal bug detectors (Lettvin et al. 1959).',
      },
      2: {
        trapName: 'Wrong Thought Experiment',
        whyTempting: 'Swampman appears in Fodor vs. Millikan.',
        refutation: 'Swampman tests historical etiology, not proximal-vs-distal co-extensiveness.',
      },
      3: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'None.',
        refutation: 'BB pellets and pebbles are non-nutritious.',
      },
    },
  },
  {
    id: 'q155',
    number: 155,
    tier: 'Basic',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Millikan’s Etiological Proper Function vs. Cummins Function',
    sourceAnchor: 'Ruth Millikan (1984); Robert Cummins, "Functional Analysis" (1975)',
    stem: 'What differentiates Ruth Millikan’s **etiological proper function** of an organ or representation from Robert Cummins’ **systemic (causal-role) function**?',
    options: [
      'Millikan’s proper function looks *backward* to why ancestral tokens were naturally selected (explaining malfunction when a heart fails to pump), whereas Cummins’ systemic function looks *synchronically* at what causal contribution a part currently makes inside a larger containing system.',
      'Cummins’ function requires Darwinian selection, whereas Millikan’s ignores evolution.',
      'Proper functions apply only to man-made machines.',
      'Both theorists hold that a broken heart ceases to have the function of pumping blood.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Cummins (1975) defines function ahistorically: `X`’s function is whatever causal capacity of `X` contributes to an analyzed system capacity right now (so a completely clogged heart lacks a Cummins-pumping capacity!). Millikan (1984, 1989) defines *proper function* historically: even a clogged or malformed heart still *has the proper function* of pumping blood because its ancestors survived by pumping.',
    teachingTakeaway:
      'Cummins = *ahistorical causal role* (broken heart has no pumping role). Millikan = *historical selected effect* (broken heart *still ought* to pump).',
    distractorAnalysis: {
      1: {
        trapName: 'Thinker Swap',
        whyTempting: 'Pairs the exact two function theories.',
        refutation: 'Evolutionary selection belongs to *Millikan’s* etiological account, not Cummins’ systemic analysis.',
      },
      2: {
        trapName: 'Artifact Misattribution',
        whyTempting: 'Artifacts have designer functions.',
        refutation: 'Millikan explicitly defines proper functions primarily for *biological* evolved lineages (and extended derived proper functions for artifacts).',
      },
      3: {
        trapName: 'Malfunction Collapse',
        whyTempting: 'True of Cummins.',
        refutation: 'Explaining *malfunction and error* is Millikan’s primary reason for rejecting purely current-dispositional functions.',
      },
    },
  },
  {
    id: 'q156',
    number: 156,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Millikan’s Honeybee Waggle Dance',
    sourceAnchor: 'Ruth Garrett Millikan, "Biosemantics" (1989)',
    stem: 'In Millikan’s analysis of the honeybee’s waggle dance, what fixes the truth-condition that a given dance represents *"nectar 300 meters northeast of the hive"*?',
    options: [
      'Conscious geometric calculations performed inside the queen bee’s prefrontal cortex.',
      'What the dancing bee happens to look at inside the dark hive.',
      'The intentions of human beekeepers watching the hive.',
      'The **Normal condition** required for the *consumer* bees (the sister-foragers watching the dance and flying at the corresponding solar angle/distance) to fulfill their evolutionary proper function of finding nectar.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Inside a pitch-black hive, the consumer bees follow the dance’s orientation relative to gravity and fly outdoors at the matching solar azimuth. Even if a mischievous biologist tricks the scout bee with sugar traps or mirrors, the dance’s content stays fixed by the **Normal correspondence** under which historical consumer flights actually succeeded in gathering nectar.',
    teachingTakeaway:
      'Bee dance = Millikan’s canonical proof of *consumer-fixed, non-conscious, truth-evaluable* representation in nature.',
    distractorAnalysis: {
      0: {
        trapName: 'Anthropomorphic Fiction',
        whyTempting: 'Geometry sounds intellectual.',
        refutation: 'Bees don’t even have a prefrontal cortex, and Millikan requires zero conscious calculation.',
      },
      1: {
        trapName: 'Proximal Stimulus Error',
        whyTempting: 'Focuses on input.',
        refutation: 'The hive is dark; content tracks the *distal* nectar location required by the consumer.',
      },
      2: {
        trapName: 'Searlean Observer-Relativity',
        whyTempting: 'Observers can read bee dances.',
        refutation: 'Millikan’s biosemantics is strictly *observer-independent* naturalism.',
      },
    },
  },
  {
    id: 'q157',
    number: 157,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Neander’s Informational Teleosemantics vs. Millikan',
    sourceAnchor: 'Karen Neander, A Mark of the Mental (2017), Ch. 5–7',
    stem: 'Suppose an experimenter tosses a harmless, non-nutritious black pebble past a frog, and the frog’s optic tectum T5(2) fires and snaps its tongue. How do Karen Neander and Ruth Millikan *disagree* about whether the frog’s sensory state misrepresented?',
    options: [
      'Neander says it *misrepresented* nutritious fly; Millikan says it represented small dark mover accurately.',
      'Neither theorist allows frogs to have representations.',
      'Millikan (consumer-side) says the state **misrepresented** because its content is *nutritious fly/food* (what the digestive consumer needs), whereas Neander (producer-side informational teleosemantics) argues the sensory state accurately represented *small dark moving object* (its evolved sensory response function), so no perceptual misrepresentation occurred!',
      'Both agree the frog represented *experimenter’s hand*.',
    ],
    correctIndex: 2,
    correctExplanation:
      'This pebble/inedible-beetle test sharply separates the two giants of teleosemantics: Millikan’s **consumer priority** anchors content distally in *nutritious fly / frog food* (so snapping at a non-nutritious beetle or pebble is *false*). Neander’s **producer informational teleosemantics** (2017) insists sensory modules cannot represent *nutritious* because their perceptual circuitry responds strictly to *size + darkness + motion*—making the pebble representation perceptually *accurate* (an ecological trap, not a sensory error!).',
    teachingTakeaway:
      'Moving non-nutritious pebble test: Millikan = Error (consumer didn’t get food); Neander = Accurate (producer responded to small dark mover)!',
    distractorAnalysis: {
      0: {
        trapName: 'Position Swap',
        whyTempting: 'Gets the exact contrast backward.',
        refutation: 'Millikan holds consumer-side distal *fly/food*; Neander holds producer-side *small dark moving object*.',
      },
      1: {
        trapName: 'Eliminativist Error',
        whyTempting: 'Frogs are simple.',
        refutation: 'Both Neander and Millikan treat frog tectal detectors as paradigm biological representations.',
      },
      3: {
        trapName: 'Arbitrary Referent',
        whyTempting: 'None.',
        refutation: 'Neither assigns *experimenter’s hand* as the frog’s evolved content.',
      },
    },
  },
  {
    id: 'q158',
    number: 158,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Millikan’s Defense Against Swampman ("On Swampkinds")',
    sourceAnchor: 'Ruth Garrett Millikan, "On Swampkinds" (1996); Karen Neander (1996)',
    stem: 'How does Ruth Millikan defend teleosemantics against Davidson’s Swampman objection ("How could an atom-for-atom twin of Davidson lack beliefs at `t₀`?")?',
    options: [
      'She alters teleosemantics to make content purely ahistorical.',
      'She argues lightning-formed Swampman would immediately collapse physically.',
      'She insists Swampman has full mental content at `t₀` thanks to Fodorian asymmetric dependence.',
      'She bites the bullet via *scientific theoretical-kind realism*: just as a cosmic accident resembling a **fossil**, **sunburn**, or **heart** without geological/UV/evolutionary history is *not* genuinely a fossil, sunburn, or belief, "intentional representation" is essentially a historical biological category—not an accidental internal snapshot.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Millikan ("On Swampkinds", 1996) exposes why Swampman relies on misleading *folk intuition*: in science, many real kinds are essentially *etiological* (you can’t have a 1-second-old *fossil*, a non-viral *measles*, or an un-UV-caused *sunburn*). If mental representation is a real biological-teleological kind rather than a Cartesian internal glow, Swampman genuinely lacks proper functions and beliefs at `t₀` (though he may acquire derived learning functions later!).',
    teachingTakeaway:
      'Millikan’s Swampkinds reply: *Belief/Representation* is like *Sunburn/Fossil*—an inherently historical kind that no instant cosmic coincidence can duplicate.',
    distractorAnalysis: {
      0: {
        trapName: 'Theory Surrender',
        whyTempting: 'Would dodge Swampman.',
        refutation: 'Millikan famously refuses to surrender etiological history.',
      },
      1: {
        trapName: 'Physical Error',
        whyTempting: 'Swampman is physically identical.',
        refutation: 'By stipulation, Swampman walks and talks normally—the dispute is *semantic*, not structural stability.',
      },
      2: {
        trapName: 'Rival Synthesis Error',
        whyTempting: 'Fodor uses Swampman *against* Millikan.',
        refutation: 'Millikan firmly rejects Fodor’s ahistorical asymmetric dependence.',
      },
    },
  },
  {
    id: 'q159',
    number: 159,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Davidson’s Own View in "Knowing One’s Own Mind"',
    sourceAnchor: 'Donald Davidson, "Knowing One’s Own Mind" (1987)',
    stem: 'Surprisingly, what did Donald Davidson *himself* argue regarding Swampman’s ability to refer to Davidson’s friends and objects right after emerging from the swamp?',
    options: [
      'Davidson actually *agreed* that at `t₀`, Swampman’s words and thoughts could NOT refer to Davidson’s friends or past objects—because Swampman lacked the causal history connecting him to them—using Swampman to investigate first-person authority rather than simply refuting externalism.',
      'Davidson argued Swampman remembers Davidson’s childhood accurately.',
      'Davidson used Swampman to prove Cartesian substance dualism.',
      'Davidson endorsed Millikan’s biosemantics.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Many textbooks misremember Davidson (1987) as an *internalist* using Swampman against externalism! In fact, Davidson was a *causal externalist* ("triangulation") who **agreed** Swampman couldn’t mean *Donald’s mother* or *water* at `t₀`—his puzzle was explaining how *ordinary humans* enjoy first-person authority over externally causally fixed thoughts!',
    teachingTakeaway:
      'Plot twist: Davidson (1987) was *not* an internalist! He invented Swampman to explore *causal externalism + first-person authority*, not to reject causal history.',
    distractorAnalysis: {
      1: {
        trapName: 'Memory Conflation',
        whyTempting: 'Swampman has identical brain traces.',
        refutation: 'Because genuine *memory* is factive and causally linked to the past, Davidson explicitly denies Swampman remembers Donald’s past!',
      },
      2: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'None.',
        refutation: 'Davidson defended Anomalous Monism (physicalism).',
      },
      3: {
        trapName: 'Teleosemantic Conflation',
        whyTempting: 'Both require history.',
        refutation: 'Davidson required *individual causal-communicative triangulation*, NOT Darwinian biological proper functions.',
      },
    },
  },
  {
    id: 'q160',
    number: 160,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Coelho Mollo & Millière: Vector Grounding Problem',
    sourceAnchor: 'Dimitri Coelho Mollo & Raphaël Millière, "The Vector Grounding Problem" (2023)',
    stem: 'In Coelho Mollo & Millière’s (2023) analysis of the "Vector Grounding Problem", what distinguishes **referential/world-groundedness** in LLMs from purely **intralinguistic** or **communicative** grounding?',
    options: [
      'Intralinguistic grounding requires physical arms and legs.',
      'Pure text pretraining automatically achieves Putnamian H₂O contact without external history.',
      'Vector grounding is impossible in principle for any artificial system.',
      'Pure next-token pretraining builds *intralinguistic* vector spaces reflecting text distributions; **world-groundedness** requires causal-teleological anchoring (such as RLHF/instructional feedback, tool-use, or multimodal sensorimotor loops) tying representations to *extra-linguistic states of affairs* under normative success conditions.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Coelho Mollo & Millière (2023) update Harnad’s Symbol Grounding Problem for deep learning: vector embeddings inside a pure next-token LLM reflect *intralinguistic relational geometry*, raising the question of whether they connect to reality. They argue that **RLHF / instructional tuning** and **multimodal/embodied interaction** supply *varitel-style* normative feedback loops capable of conferring genuine partial world-groundedness—without claiming pure text pretraining alone suffices.',
    teachingTakeaway:
      'Vector Grounding Problem: Pure text loss = intralinguistic structure; RLHF + multimodal interaction + tool feedback = graded *world-groundedness*.',
    distractorAnalysis: {
      0: {
        trapName: 'Robotic Over-Requirement',
        whyTempting: 'Embodied AI focuses on limbs.',
        refutation: 'Intralinguistic structure occurs purely in text transformers without limbs.',
      },
      1: {
        trapName: 'Ungrounded Hype',
        whyTempting: 'Assumes text models automatically get full semantic reference.',
        refutation: 'They carefully distinguish *parasitic/communicative* grounding via human corpora from direct *world-groundedness*.',
      },
      2: {
        trapName: 'A Priori Impossibility',
        whyTempting: 'Searlean skepticism.',
        refutation: 'Coelho Mollo & Millière argue world-groundedness *is* achievable in principle via varitel/feedback grounding.',
      },
    },
  },
  {
    id: 'q161',
    number: 161,
    tier: 'Basic',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Externalism vs. Physicalism Compatibility',
    sourceAnchor: 'Hilary Putnam (1975); Tyler Burge (1979)',
    stem: 'Does accepting Putnam and Burge’s Semantic Externalism force a philosopher to reject Physicalism (materialism)?',
    options: [
      'Yes, because meanings are ghostly Platonic entities.',
      'Yes, because externalists deny that brains play any causal role in thinking.',
      'No: externalism denies only *local/intrinsic* supervenience ("from the skin in"), while remaining completely compatible with *global* physicalism (content supervenes on physical brain + physical/social environment).',
      'No, because externalism claims mental states are entirely inside the skull.',
    ],
    correctIndex: 2,
    correctExplanation:
      'A classic beginner trap! Rejecting *individualism/internalism* does NOT mean rejecting physicalism. Almost all leading externalists (Putnam, Fodor, Dretske, Millikan, Davidson) are physicalists: mental content still supervenes 100% on physical reality—the supervenience base simply spans *brain + environment/history*, not the skull alone.',
    teachingTakeaway:
      'Externalism = anti-*local* supervenience, NOT anti-*physicalism*!',
    distractorAnalysis: {
      0: {
        trapName: 'Platonist Confusion',
        whyTempting: 'Frege called senses abstract "third realm" entities.',
        refutation: 'Putnam’s externalism anchors meaning in physical H₂O and social communities, not Platonic ghosts.',
      },
      1: {
        trapName: 'Anti-Brain Extremism',
        whyTempting: 'Overstates "ain’t in the head".',
        refutation: 'Brains remain essential causal vehicles; externalism just adds environmental/social individuation conditions.',
      },
      3: {
        trapName: 'Definition Reversal',
        whyTempting: 'None.',
        refutation: 'That states *internalism*, the exact opposite of externalism.',
      },
    },
  },
  {
    id: 'q162',
    number: 162,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Putnam on Indexicality of Natural-Kind Terms',
    sourceAnchor: 'Hilary Putnam, "The Meaning of ‘Meaning’" (1975), pp. 233–235',
    stem: 'Why did Putnam say natural-kind words like `"water"` have an *unnoticed indexical component*?',
    options: [
      'Because `"water"` means `"this liquid right here"` and changes its meaning every time you walk into a new room.',
      'Because `"water"` functions partly like `"this"`: it picks out *whatever shares the same underlying physical nature as the samples in THIS actual world (`d_L(this_stuff)`)*—so Earth’s ostension locks onto H₂O while Twin Earth’s ostension locks onto XYZ.',
      'Because `"water"` can only be spoken while pointing with your index finger.',
      'Because `"water"` has no extension.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Putnam combined Kripke’s *rigidity* with Kaplanian *indexicality*: `"water"` means *"stuff bearing the `same_L` (same liquid/microstructure) relation to THESE paradigm samples around here"*. Because Earth samples are H₂O and Twin samples are XYZ, the indexical anchor fixes distinct extensions across worlds while remaining rigid once fixed!',
    teachingTakeaway:
      'Putnam’s Indexicality: `"water"` = `"whatever shares the deep nature of *this* local stuff"` (`same_L` relation).',
    distractorAnalysis: {
      0: {
        trapName: 'Hyper-Indexical Instability',
        whyTempting: 'Indexicals like "here" shift every step.',
        refutation: 'Once anchored to Earth’s H₂O, `"water"` rigidly designates H₂O everywhere—even if an Earth traveler visits Twin Earth!',
      },
      2: {
        trapName: 'Literal Finger Trap',
        whyTempting: 'Word "indexical".',
        refutation: 'Indexicality is semantic context-dependence, not bodily pointing.',
      },
      3: {
        trapName: 'Empty Term Error',
        whyTempting: 'None.',
        refutation: 'The extension of `"water"` is all H₂O in the universe.',
      },
    },
  },
  {
    id: 'q163',
    number: 163,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Earth Traveler Visiting Twin Earth (Slow-Switching)',
    sourceAnchor: 'Hilary Putnam (1975); Tyler Burge (1988); Paul Boghossian (1989)',
    stem: 'Suppose Earthling Oscar is secretly kidnapped in his sleep and flown to Twin Earth (filled with XYZ), where he lives for 20 years speaking with Twin Earthlings. According to externalism, what happens to the content of Oscar’s concept `"water"` over time?',
    options: [
      'On day 1, his word `"water"` already means XYZ only.',
      'It never changes under any circumstances.',
      'At first (`day 1`), his thoughts and utterances still express **H₂O** (so he falsely thinks Twin Earth lakes have water!); after years of causal interaction and social immersion on Twin Earth, **slow-switching** causes him either to acquire the new concept **twater (XYZ)** alongside H₂O or switch referents.',
      'He loses the ability to think about liquids altogether.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Externalist consensus on **slow-switching** (Burge 1988; Boghossian 1989): on Day 1, Oscar’s causal-historical link is still to Earth’s H₂O, so seeing a Twin-Earth lake leads him to form a *false belief* that `"There is water (H₂O) in that lake"`. After prolonged immersion with XYZ and Twin speakers, he acquires the concept *twater* (XYZ)—sparking the famous self-knowledge puzzle over whether Oscar can notice the shift from the inside!',
    teachingTakeaway:
      'Day 1 on Twin Earth = false H₂O belief. Year 20 ("slow-switching") = acquired *twater* (XYZ) concept without any internal felt change!',
    distractorAnalysis: {
      0: {
        trapName: 'Instantaneous Switch Error',
        whyTempting: 'Externalism ties meaning to environment.',
        refutation: 'Externalism relies on historical/causal anchoring, not instant proximity.',
      },
      1: {
        trapName: 'Frozen History',
        whyTempting: 'Original baptism holds forever.',
        refutation: 'Prolonged causal interaction and social deference in a new community do gradually induce concept acquisition or shift (remember "Madagascar"!).',
      },
      3: {
        trapName: 'Concept Loss Absurdity',
        whyTempting: 'None.',
        refutation: 'Oscar continues drinking and talking smoothly.',
      },
    },
  },
  {
    id: 'q164',
    number: 164,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: '2D Semantics: Primary vs. Secondary Intension',
    sourceAnchor: 'David Chalmers, "The Components of Content" (2002); The Conscious Mind (1996)',
    stem: 'In David Chalmers’ Two-Dimensional Semantics, how do the *primary intension* and *secondary intension* of `"Water is wet"` behave when evaluating Twin Earth?',
    options: [
      'Both intensions return False on Twin Earth.',
      'Primary intension evaluates worlds *as actual* (capturing Oscar’s epistemic role: *"the watery stuff around here is wet"* → **True** if Twin Earth were actual!); Secondary intension evaluates worlds *as counterfactual* holding Earth’s H₂O fixed → **False** that XYZ-stuff is *water* (`H₂O`).',
      'Secondary intension ignores H₂O completely.',
      'Primary intension is wide, whereas secondary intension is narrow.',
    ],
    correctIndex: 1,
    correctExplanation:
      '2D Semantics maps two orthogonal questions: (1) **Considered as Actual (Primary/Epistemic Intension)**: *"If it turned out our own lakes were filled with XYZ, would ‘water’ pick out XYZ?"* Yes! Both Earth Oscar and Twin Oscar share this narrow primary intension. (2) **Considered as Counterfactual (Secondary/Subjunctive Intension)**: *"Given our actual water IS H₂O, would XYZ on another planet be water?"* No!',
    teachingTakeaway:
      'Primary = Narrow epistemic ("considered as actual" → XYZ *would be* called water). Secondary = Wide metaphysical ("considered as counterfactual" → H₂O only).',
    distractorAnalysis: {
      0: {
        trapName: '1D Collapse',
        whyTempting: 'XYZ is never H₂O.',
        refutation: 'Collapses primary into secondary intension, erasing the whole purpose of 2D semantics.',
      },
      2: {
        trapName: 'Secondary Inversion',
        whyTempting: 'Mixes up the two labels.',
        refutation: 'The *secondary* intension is precisely the Kripkean essence-tracking intension fixed by H₂O.',
      },
      3: {
        trapName: 'Label Reversal',
        whyTempting: 'Swaps narrow and wide.',
        refutation: 'Primary = narrow (shared by twins); Secondary = wide (diverges by world essence).',
      },
    },
  },
  {
    id: 'q165',
    number: 165,
    tier: 'Basic',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Natural vs. Non-Natural Meaning (Grice → Dretske)',
    sourceAnchor: 'H.P. Grice (1957); Fred Dretske (1981)',
    stem: 'Which example illustrates Grice’s *natural meaning* (`meaning_N`)—the precursor to Dretske’s informational indication—as opposed to *non-natural meaning* (`meaning_NN`)?',
    options: [
      '"Those dark storm clouds mean rain is coming" (entailing rain is actually coming/imminent, and immune to conventional redefinition).',
      '"Those three bells mean the bus is full."',
      '"The word ‘chien’ means dog in French."',
      '"Raising your hand means you want to ask a question."',
    ],
    correctIndex: 0,
    correctExplanation:
      'Grice’s classic diagnostic for `meaning_N`: *"Those spots mean measles, but he doesn’t have measles"* is **contradictory** (natural meaning is *factive*, grounded in natural law/covariation). By contrast, conventional/non-natural meaning (`bells`, `chien`, `hand-raising`) can easily be false or redefined by convention!',
    teachingTakeaway:
      'Natural meaning = factive causal law ("smoke means fire" → fire must exist); Non-natural = conventional/intentional (can be false!).',
    distractorAnalysis: {
      1: {
        trapName: 'Grice’s Own Non-Natural Example',
        whyTempting: 'Famous example from Grice (1957)!',
        refutation: 'The bus conductor’s three bells are Grice’s *canonical example of non-natural* (`meaning_NN`) conventional meaning.',
      },
      2: {
        trapName: 'Linguistic Convention',
        whyTempting: 'Standard meaning.',
        refutation: 'Words have *non-natural* conventional meaning.',
      },
      3: {
        trapName: 'Gesture Convention',
        whyTempting: 'Non-verbal cue.',
        refutation: 'Social gestures carry *non-natural* communicative meaning.',
      },
    },
  },
  {
    id: 'q166',
    number: 166,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Dretske’s Structuring vs. Triggering Causes',
    sourceAnchor: 'Fred Dretske, Explaining Behavior (1988), Ch. 2 & 4',
    stem: 'Suppose you flip a wall switch (`T`) and the ceiling light turns on (`M`). Using Dretske’s distinction, why is the electrician’s past wiring of the switch to the bulb—rather than your finger’s flip—analogous to how mental *content* causes behavior?',
    options: [
      'Your finger is the *structuring cause*, and the wiring is the *triggering cause*.',
      'Your finger’s flip is the *triggering cause* (like a present neural firing `N`), while the past learning/recruitment that wired `N` to control motor act `M` *because `N` indicated `F`* is the **structuring cause**—explaining why mental content (`F`) is causally relevant to *why* `N` produces `M`.',
      'Neither plays any causal role.',
      'Triggering causes operate backward in time.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Dretske (1988) solves the mental causation of content without violating physicalism: when a rat presses a lever upon seeing a tone/light, the **triggering cause** of muscle movement `M` is the current brain spike `N`. What explains *why* `N` is wired to `M` rather than freezing or sleeping is the **structuring cause**: historical operant conditioning recruited `N` *because `N` indicated food*!',
    teachingTakeaway:
      'Triggering cause = `N` fires `M` now. Structuring cause = historical learning wired `N → M` *because `N` carried content `F`*.',
    distractorAnalysis: {
      0: {
        trapName: 'Label Swap',
        whyTempting: 'Exact terms reversed.',
        refutation: 'The flip *triggers* the event; the wiring *structures* the causal pathway.',
      },
      2: {
        trapName: 'Acausal Denial',
        whyTempting: 'None.',
        refutation: 'Both are genuine physical causes answering different explanatory questions ("why now?" vs. "why this output?").',
      },
      3: {
        trapName: 'Temporal Confusion',
        whyTempting: 'Structuring causes are historical.',
        refutation: 'Both triggering and structuring causes operate normally forward in time.',
      },
    },
  },
  {
    id: 'q167',
    number: 167,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Burge vs. Fodor on Individualism in Psychology',
    sourceAnchor: 'Tyler Burge (1986); Jerry Fodor (1980, 1987)',
    stem: 'Why did Jerry Fodor argue in "Methodological Solipsism" (1980) that scientific psychology shouldn’t taxonomize beliefs by wide external truth-conditions (like H₂O vs. XYZ)?',
    options: [
      'Because he thought H₂O and XYZ have the exact same atomic weight.',
      'Because causal powers must supervene locally ("Cross-world twins move their limbs identically"), so Fodor argued scientific psychology should group states by *local causal powers/syntax* rather than distant external properties.',
      'Because he believed social experts don’t exist.',
      'Because he defended Phenomenal Intentionality Theory.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Fodor’s 1980 principle of **taxonomy by causal powers**: if Oscar and Twin Oscar are molecular twins, they behave identically in every possible lab test—so any psychological science classifying by *wide* truth-conditions would assign identical behavioral causes to *different* categories, violating scientific natural-kind taxonomy (a claim Burge 1986 countered via Marr’s ecological vision science!).',
    teachingTakeaway:
      'Fodor (1980): Identical behavior → identical local causal powers → psychology should be narrow! Burge (1986): Vision science *already* individuates via distal ecology!',
    distractorAnalysis: {
      0: {
        trapName: 'Chemistry Error',
        whyTempting: 'None.',
        refutation: 'XYZ is a completely different chemical substance by definition.',
      },
      2: {
        trapName: 'Sociological Denial',
        whyTempting: 'Opposes Burge.',
        refutation: 'Fodor accepts social deference fixes *wide linguistic meaning*—he denies it should individuate *cognitive psychology*.',
      },
      3: {
        trapName: 'Wrong Framework',
        whyTempting: 'PIT also values narrow content.',
        refutation: 'Fodor’s narrow states were syntactic/computational, not phenomenal.',
      },
    },
  },
  {
    id: 'q168',
    number: 168,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Millikan’s Direct vs. Derived Proper Functions',
    sourceAnchor: 'Ruth Garrett Millikan, Language, Thought, and Other Biological Categories (1984), Ch. 1–2',
    stem: 'How does Ruth Millikan’s biosemantics explain *novel, never-before-seen* human concepts or specific bee dances (e.g., pointing to a brand-new flower patch never visited by any ancestor)?',
    options: [
      'She admits teleosemantics cannot explain novel bee dances or novel human thoughts.',
      'She requires each specific flower location to be genetically coded in DNA.',
      'She distinguishes **relational/derived proper functions** from direct proper functions: the *general mapping mechanism* (bee dance rules or human concept-learning system) has a **direct proper function** to adaptively generate *novel* tokens whose **derived proper functions** track the brand-new environment.',
      'She adopts Fodor’s ahistorical asymmetric dependence for novel thoughts.',
    ],
    correctIndex: 2,
    correctExplanation:
      'A frequent misunderstanding of teleosemantics is thinking every single sentence or bee dance must have ancestral clones! Millikan (1984) solves productivity cleanly via **relational & derived proper functions**: the *capacity* to map angle-of-waggle to solar azimuth was selected (*direct proper function*), so when a bee performs a brand-new angle for a brand-new orchard, that token inherits a **derived proper function** pointing to the new orchard!',
    teachingTakeaway:
      'Evolution selects the *mapping rule* (direct function), which generates infinitely many *novel representations* (derived functions).',
    distractorAnalysis: {
      0: {
        trapName: 'Novelty Strawman',
        whyTempting: 'Critics often throw "novelty" at Darwinian theories.',
        refutation: 'Millikan solved novelty in her very first book (1984) via relational/derived proper functions.',
      },
      1: {
        trapName: 'Absurd Nativism',
        whyTempting: 'Confuses evolutionary selection with rigid genetic hard-coding.',
        refutation: 'Evolution selects flexible *relational* adapters (like chameleon skin or bee dance mapping), not fixed GPS coordinates.',
      },
      3: {
        trapName: 'Rival Synthesis Error',
        whyTempting: 'None.',
        refutation: 'Millikan derives novelty purely inside her own etiological hierarchy.',
      },
    },
  },
  {
    id: 'q169',
    number: 169,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Shea’s Exploitable Relations in Varitel Semantics',
    sourceAnchor: 'Nicholas Shea, Representation in Cognitive Science (2018), Ch. 4–5',
    stem: 'In Nicholas Shea’s *Varitel Semantics*, what are the two main types of "exploitable relations" that link internal vehicles to external world states in cognitive science?',
    options: [
      'Telepathy and astral projection.',
      'Only linguistic English dictionaries.',
      '1) **Correlational information** (features covarying reliably with environmental states, like place cells) AND 2) **Structural correspondence / isomorphism** (relations between internal vectors mirroring relations between external items, like cognitive spatial maps).',
      'Strict `P = 1` noiseless logical tautologies.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Unlike Dretske’s rigid `P = 1` indicator rule, Shea (2018) identifies two naturalistic relations actually exploited by brains and AI: **correlational information** (statistical mutual information above chance) and **structural correspondence** (homomorphism/isomorphism—e.g., distances between hippocampal representations matching spatial distances in a maze) stabilized by task functions.',
    teachingTakeaway:
      'Varitel Exploitable Relations = Correlational Information + Structural Correspondence (Cognitive Maps), stabilized by evolutionary/learning task functions.',
    distractorAnalysis: {
      0: {
        trapName: 'Parapsychology Joke',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      1: {
        trapName: 'Linguistic Restriction',
        whyTempting: 'None.',
        refutation: 'Shea specifically targets subpersonal neuroscience and animal/AI cognition.',
      },
      3: {
        trapName: 'Rigid 1981 Constraint',
        whyTempting: 'Dretske 1981 used `P = 1`.',
        refutation: 'Shea explicitly relaxes `P = 1` to noisy, statistically exploitable correlations and structural maps.',
      },
    },
  },
  {
    id: 'q170',
    number: 170,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Causal-Historical Reference & "Madagascar" Drift',
    sourceAnchor: 'Gareth Evans, "The Causal Theory of Names" (1973)',
    stem: 'Why did Gareth Evans invent the historical counterexample of **"Madagascar"** (originally a mainland African region’s name mistakenly transferred by Marco Polo to the island) against a naive causal-chain theory of reference?',
    options: [
      'To prove Marco Polo never existed.',
      'To show that initial baptism plus *any* unbroken causal chain cannot explain **reference shift**: over generations, the dominant community’s *current information-gathering practices* about the island overrode the original mainland baptism—requiring causal theories to incorporate *producer/consumer social practices*.',
      'To defend Twin Earth XYZ.',
      'To argue that islands cannot have rigid names.',
    ],
    correctIndex: 1,
    correctExplanation:
      'On a crude Kripkean causal-chain theory, every later speaker’s use of `"Madagascar"` traces back causally to the mainland region! Yet today `"Madagascar"` unambiguously refers to the *island*. Evans (1973) showed reference depends on which object serves as the ongoing *source of information* feeding speakers’ dossiers—anticipating externalist/teleological refinements.',
    teachingTakeaway:
      'Evans’ *Madagascar* refutes naive "first baptism wins forever": ongoing causal information-sources can shift reference!',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Error',
        whyTempting: 'None.',
        refutation: 'Evans uses real cartographic history (Polo’s error).',
      },
      2: {
        trapName: 'Putnam Mix-Up',
        whyTempting: 'Both in externalism.',
        refutation: 'Putnam’s Twin Earth involves two distinct planets, not historical reference shift on Earth.',
      },
      3: {
        trapName: 'Absurd Geographic Claim',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q171',
    number: 171,
    tier: 'Basic',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Putnam’s Fool’s Gold (Pyrite) vs. Gold',
    sourceAnchor: 'Hilary Putnam, "The Meaning of ‘Meaning’" (1975)',
    stem: 'Before modern chemistry, a piece of fool’s gold (iron pyrite) looks yellow and shiny just like real gold. On Putnam’s externalism, why did an ancient miner’s word `"gold"` NOT include iron pyrite in its extension?',
    options: [
      'Because miners secretly tested atomic number 79 with particle accelerators.',
      'Because `"gold"` rigidly tracks the actual shared microstructure of paradigm gold samples (`atomic number 79`)—so even when ancient miners couldn’t distinguish pyrite visually, pyrite lacked the deep physical nature of real gold.',
      'Because pyrite didn’t exist in ancient times.',
      'Because only conscious feelings determine natural-kind extensions.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just like XYZ on Twin Earth mimics H₂O, iron pyrite mimics gold superficially. Putnam argues `"gold"` was anchored to paradigm samples sharing the essence *Au (atomic number 79)*—meaning ancient miners could *falsely believe* a nugget of pyrite was gold rather than pyrite actually *being* in the extension of `"gold"`.',
    teachingTakeaway:
      'Fool’s gold is an Earth-bound Twin-Earth case: superficial stereotypes match, yet hidden physical microstructure separates gold from pyrite.',
    distractorAnalysis: {
      0: {
        trapName: 'Anachronism',
        whyTempting: 'Atomic number 79 fixes the kind.',
        refutation: 'Ancient miners had no nuclear physics; reference tracked the *underlying nature itself* without their knowing it.',
      },
      2: {
        trapName: 'Geological Absurdity',
        whyTempting: 'None.',
        refutation: 'Pyrite is ancient.',
      },
      3: {
        trapName: 'Internalist Qualia Error',
        whyTempting: 'Yellow shiny appearance.',
        refutation: 'Superficial appearance is precisely what *fails* to distinguish pyrite from gold.',
      },
    },
  },
  {
    id: 'q172',
    number: 172,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Boghossian’s "What the Externalist Can Know A Priori"',
    sourceAnchor: 'Paul Boghossian, "Content and Self-Knowledge" (1989); "What the Externalist Can Know A Priori" (1997)',
    stem: 'How did Paul Boghossian (1989) use *slow-switching* between Earth and Twin Earth to argue that Semantic Externalism clashes with authoritative introspective discrimination of thoughts?',
    options: [
      'He claimed slow-switched travelers lose their memory of English.',
      'He claimed slow-switched travelers can immediately feel H₂O turning into XYZ inside their skulls.',
      'He argued that if Oscar is slowly switched between Earth and Twin Earth without knowing it, Oscar cannot tell *from the inside* whether a current token thought is `water (H₂O)` or `twater (XYZ)`—meaning he cannot know *which* thought he is thinking purely by introspection!',
      'He proved Twin Earth is impossible.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Boghossian’s **Slow-Switching Discrimination Objection**: suppose Oscar commutes unknowingly between Earth and Twin Earth every few years, acquiring both *water* and *twater* concepts. Internally, thinking `"Water is wet"` and `"Twater is wet"` feel identical—so Boghossian argued Oscar fails *comparative introspective discrimination*, threatening externalist self-knowledge (answered by Burge 1988’s *cogito* self-verification!).',
    teachingTakeaway:
      'Boghossian’s Slow-Switching: Same inner feel, two swapped concepts (`water` vs. `twater`) → can’t discriminate from the armchair! (Compare Burge 1988).',
    distractorAnalysis: {
      0: {
        trapName: 'Amnesia Fabrication',
        whyTempting: 'Slow switching takes years.',
        refutation: 'Oscar keeps normal fluent English throughout.',
      },
      1: {
        trapName: 'Internalist Fabrication',
        whyTempting: 'Would make externalism obvious.',
        refutation: 'By definition, H₂O and XYZ are phenomenally indistinguishable.',
      },
      3: {
        trapName: 'Modal Denial',
        whyTempting: 'None.',
        refutation: 'Boghossian assumes Twin Earth works precisely to generate his anti-externalist tension.',
      },
    },
  },
  {
    id: 'q173',
    number: 173,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'McGinn’s Weak vs. Strong Externalism',
    sourceAnchor: 'Colin McGinn, Mental Content (1989)',
    stem: 'In *Mental Content* (1989), how does Colin McGinn distinguish **Weak Externalism** from **Strong Externalism**?',
    options: [
      'Weak externalism applies only to plants; Strong externalism applies to planets.',
      'Weak externalism requires *somewhere* in the universe (or history) external items exist (`non-solipsistic`), whereas Strong externalism holds that content depends specifically on *items located in the thinker’s immediate local environment* rather than remote bodies.',
      'Weak externalism is internalism in disguise.',
      'Strong externalism denies brains exist.',
    ],
    correctIndex: 1,
    correctExplanation:
      'McGinn (1989) sharpened externalist geography: **Weak Externalism** merely rejects strict Cartesian solipsism (requiring *some* external reality in the world/causal chain), whereas **Strong Externalism** (Putnam/Burge) insists the specific *local* environment/community around the individual determines content (even holding the rest of the cosmos fixed!).',
    teachingTakeaway:
      'Weak Externalism = needs an external world *somewhere*; Strong Externalism = needs *your specific local* external kind/community.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Taxonomy',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Mislabeling',
        whyTempting: 'Weaker thesis.',
        refutation: 'Even Weak Externalism denies local skull-only supervenience.',
      },
      3: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q174',
    number: 174,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Crane’s Critique of Teleosemantics ("No Good Way to Cut Indeterminacy")',
    sourceAnchor: 'Tim Crane (2003); Jerry Fodor, A Theory of Content (1990), Ch. 3',
    stem: 'What is Jerry Fodor’s famous evolutionary indeterminacy objection ("Darwin doesn’t care about intensional distinctions") against Millikan’s frog-fly teleosemantics?',
    options: [
      'Evolution only creates traits that help survival—and since in the ancestral swamp *flies* and *ambient small dark moving specks* were co-extensive whenever frogs snapped successfully, natural selection cannot discriminate whether the frog’s tectum means *fly* or *ambient black dot*!',
      'Frogs did not evolve via natural selection.',
      'Flies are invisible to frogs.',
      'Millikan denied that frogs eat flies.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor (1990) argued that natural selection is **extensional**: if `being a fly` and `being a small dark moving speck in the ancestral swamp` selected the exact same frog tongue-snap behavior, Darwinian fitness pays out identically under both descriptions—leaving teleosemantics unable to pick between them (precisely the dispute later refined by Millikan vs. Neander!).',
    teachingTakeaway:
      'Fodor’s Darwin Objection: Selection tracks *extensional* survival payoffs, not fine-grained *intensional* meanings (`fly` vs. `black dot`).',
    distractorAnalysis: {
      1: {
        trapName: 'Evolution Denial',
        whyTempting: 'None.',
        refutation: 'Fodor accepts biological evolution.',
      },
      2: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Factual Inversion',
        whyTempting: 'None.',
        refutation: 'Millikan’s entire example depends on frogs eating flies.',
      },
    },
  },
  {
    id: 'q175',
    number: 175,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Millikan’s Intentional Icons & Correspondence Rules',
    sourceAnchor: 'Ruth Garrett Millikan, "Biosemantics" (1989); Varieties of Meaning (2004)',
    stem: 'In Ruth Millikan’s mature biosemantics, what makes a biological state an **intentional icon** rather than a mere reflex trigger?',
    options: [
      'It is drawn visually on paper.',
      'It exhibits *articulated systematic mapping*: variations in the representation (e.g., angle and duration of the bee’s waggle) correspond systematically by an invariant **mapping rule** to variations in the external world (direction and distance of nectar) that guide consumer behavior.',
      'It fires randomly without consumer uptake.',
      'It requires human English translation.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Millikan’s **Intentional Icons** (1989, 2004) answer Fodor’s indeterminacy worry partly via *compositional mapping*: a bee dance isn’t a single unstructured alarm—varying the angle rotates the flight vector, and varying the waggle duration scales distance! That *systematic isomorphism* exploited by consumers locks onto spatial nectar coordinates.',
    teachingTakeaway:
      'Intentional Icon = systematic mapping rule (`variation in signal ↔ variation in world`) used by an evolved consumer.',
    distractorAnalysis: {
      0: {
        trapName: 'Everyday Literalism',
        whyTempting: 'Word "icon".',
        refutation: 'Millikan’s "icon" is a structural/functional biological mapping, not a desktop graphic.',
      },
      2: {
        trapName: 'Consumer Denial',
        whyTempting: 'Random noise.',
        refutation: 'Consumer uptake is mandatory for intentional icons.',
      },
      3: {
        trapName: 'Linguistic Chauvinism',
        whyTempting: 'None.',
        refutation: 'Bee dances and animal signals are non-linguistic.',
      },
    },
  },
  {
    id: 'q176',
    number: 176,
    tier: 'Basic',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Internalism vs. Externalism Quick Litmus Test',
    sourceAnchor: 'Hilary Putnam (1975); Tyler Burge (1979)',
    stem: 'Which claim would an uncompromising **Semantic Internalist** (content individualist) endorse and an **Externalist** reject?',
    options: [
      'Two atom-for-atom physical duplicates from the skin in MUST share all identical mental contents and beliefs, regardless of differences in their distant physical or social environments.',
      'Social experts help ordinary speakers refer to elms and beeches.',
      'H₂O and XYZ are distinct chemical substances.',
      'People sometimes hold false beliefs about medical terms.',
    ],
    correctIndex: 0,
    correctExplanation:
      'The defining thesis of Semantic Internalism (Individualism) is **local supervenience**: no difference in intentional mental content without an intrinsic physical/neurobiological difference inside the individual’s skin.',
    teachingTakeaway:
      'Internalism = Local supervenience (`same skin-in atoms → same mental content`). Externalism denies this via Twin Earth and Arthritis!',
    distractorAnalysis: {
      1: {
        trapName: 'Externalist Claim',
        whyTempting: 'Famous Putnam principle.',
        refutation: 'That is Putnam’s Division of Linguistic Labor (Externalist)!',
      },
      2: {
        trapName: 'Uncontested Fact',
        whyTempting: 'From Twin Earth.',
        refutation: 'Internalists and externalists both agree H₂O ≠ XYZ chemically.',
      },
      3: {
        trapName: 'Uncontested Fact',
        whyTempting: 'From Burge’s arthritis case.',
        refutation: 'Internalists agree Alf got medical facts wrong—they just claim his private internal concept stays identical across worlds.',
      },
    },
  },
  {
    id: 'q177',
    number: 177,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Putnam on "Water" in Unmixed/Empty Worlds (Dry Earth)',
    sourceAnchor: 'Paul Boghossian (1997); Jessica Brown (2004)',
    stem: 'In the externalist **Dry Earth** variant (a Twin-Earth planet with zero H₂O and zero XYZ where inhabitants suffer shared mass-hallucinations of "water"), what challenge does Dry Earth pose for externalism?',
    options: [
      'It proves Dry Earthlings are unconscious zombies.',
      'It forces externalists to explain what happens when a natural-kind term lacks *any* actual referent (`empty kind`): either Dry Earthlings fail to express any `water`-proposition (*radical externalism / gappy propositions*) or express a purely descriptive/phenomenal fallback content.',
      'It proves XYZ equals H₂O.',
      'It validates Millikan’s bee dance.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Twin Earth swaps `H₂O → XYZ`; **Dry Earth** deletes *both*! If there is no liquid at all on Dry Earth (only systematic illusion), Dry Earthlings seem to think coherent thoughts (`"Water quenches thirst"`), pressing pure externalists to choose between *object-dependent gappy contents* (McDowell, Burge) or *internalist/2D descriptive fallbacks* (Chalmers, Segal).',
    teachingTakeaway:
      'Dry Earth = Twin Earth with *zero* external stuff → tests whether externalism collapses into empty thoughts when reference is missing!',
    distractorAnalysis: {
      0: {
        trapName: 'Zombie Confusion',
        whyTempting: 'Mentions illusions.',
        refutation: 'Dry Earthlings have full conscious hallucinations.',
      },
      2: {
        trapName: 'Chemistry Error',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Subfield/Author Mismatch',
        whyTempting: 'None.',
        refutation: 'Dry Earth targets natural-kind externalism and McKinsey puzzles, not bee dances.',
      },
    },
  },
  {
    id: 'q178',
    number: 178,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Papineau’s Teleosemantics & False Belief Advantage',
    sourceAnchor: 'David Papineau, Reality and Representation (1987); Philosophical Naturalism (1993)',
    stem: 'How does David Papineau’s *consumer-side teleosemantics* define the truth-condition of a human belief `B`?',
    options: [
      'As the condition that statistically triggers `B` most frequently.',
      'As the condition that satisfies the *phenomenal qualia* accompanying `B`.',
      'As the condition that causes *desires* with which `B` cooperates to produce *biologically successful / desire-satisfying action*—making truth-conditions the worldly condition under which acting on `B` succeeds.',
      'As whatever an English dictionary prints.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Papineau (1987, 1993) offers an elegant *success-semantics* twist on teleosemantics: beliefs and desires work together to select actions. The **truth-condition** of belief `B` is the worldly state of affairs that guarantees any action motivated by `B` + desire `D` will succeed in satisfying `D` (building directly on Frank Ramsey’s success semantics!).',
    teachingTakeaway:
      'Papineau’s Ramsey-Teleosemantics: Belief `B`’s truth-condition = the world state guaranteeing `B`-guided actions satisfy biological desires!',
    distractorAnalysis: {
      0: {
        trapName: 'Statistical Covariation Trap',
        whyTempting: 'Classic covariation error.',
        refutation: 'Frequency fails the Disjunction Problem; Papineau uses *action success* instead.',
      },
      1: {
        trapName: 'PIT Confusion',
        whyTempting: 'Papineau also wrote on PCS.',
        refutation: 'Papineau’s teleosemantics reduces representation to *biological/desire success*, not phenomenal intentionality.',
      },
      3: {
        trapName: 'Conventionalist Error',
        whyTempting: 'None.',
        refutation: 'Papineau naturalizes pre-linguistic and animal beliefs.',
      },
    },
  },
  {
    id: 'q179',
    number: 179,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Polysemanticity in SAEs & The Disjunction Problem',
    sourceAnchor: 'Rosa Cao (2022); Chris Olah / Anthropic Superposition Papers (2023–2024)',
    stem: 'Why does the phenomenon of **polysemanticity** in neural networks (single neurons activating for unrelated features like *cat faces* AND *car fronts*) create a striking modern parallel to the philosophical **Disjunction Problem**?',
    options: [
      'Because polysemantic neurons prove AI systems have phenomenal pain.',
      'Because polysemantic neurons never fire during inference.',
      'Because transformers have no hidden layers.',
      'Because observing that neuron `N` fires for both `cats` and `cars` leaves underdetermined whether `N` represents a disjunctive concept (`CAT ∨ CAR`), is misrepresenting one of them, or is merely an *overlay of distinct monosemantic directions in superposition* decoded by downstream consumers.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Mechanistic interpretability’s **Superposition Hypothesis** explains polysemanticity: networks pack more concepts than neurons by representing features as linear directions in activation space (`Sparse Autoencoders` disentangle them). Philosophically, without looking at *downstream consumer readouts* and *causal interventions*, mere activation-correlation on `cats` and `cars` mimics the classic Disjunction Problem!',
    teachingTakeaway:
      'Correlation alone (`Neuron fires on Cat and Car`) = Disjunction Problem! Consumer readout + causal/sparse decomposition resolves polysemanticity.',
    distractorAnalysis: {
      0: {
        trapName: 'Sentience Leap',
        whyTempting: 'None.',
        refutation: 'Superposition is a linear-algebraic compression phenomenon, not pain.',
      },
      1: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'None.',
        refutation: 'Polysemantic neurons fire constantly during inference.',
      },
      2: {
        trapName: 'Architectural Error',
        whyTempting: 'None.',
        refutation: 'Transformers have dozens of hidden MLP and attention layers.',
      },
    },
  },
  {
    id: 'q180',
    number: 180,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Cummins’ Critique of Teleosemantics ("No Biological Specificity")',
    sourceAnchor: 'Robert Cummins, Meaning and Mental Representation (1989)',
    stem: 'What objection did Robert Cummins (1989) raise against using evolutionary proper functions to explain cognitive mental representations in modern humans?',
    options: [
      'That human brains have zero evolutionary history.',
      'That many distinctively human beliefs (e.g., about *subatomic quarks*, *cryptocurrency*, or *chess openings*) have zero plausible Darwinian selection history—forcing teleosemantics to stretch indirect "learning/derived" mechanisms heavily.',
      'That natural selection always makes beliefs infallible.',
      'That Cummins invented the Swampman thought experiment.',
    ],
    correctIndex: 1,
    correctExplanation:
      'If teleosemantics only covered frog-flies and bee-nectar, it would be easy—but humans represent *quarks*, *mortgages*, and *differential equations*, none of which existed in the Pleistocene! Cummins (1989) argued evolutionary proper functions struggle to ground modern abstract representations (prompting Millikan’s *derived proper functions* and Shea’s *Varitel learning/persistence* generalization).',
    teachingTakeaway:
      'Pleistocene Gap: Natural selection explains *snake/food* representations easily, yet needs ontogenetic learning/varitel mechanisms for *quarks* and *chess*.',
    distractorAnalysis: {
      0: {
        trapName: 'Anti-Darwinian Fabrication',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Infallibility Error',
        whyTempting: 'Evolution optimizes fitness.',
        refutation: 'Evolution actually favors cheap heuristics (*better-safe-than-sorry false positives*) over strict infallibility!',
      },
      3: {
        trapName: 'Author Error',
        whyTempting: 'Swampman is famous here.',
        refutation: 'Donald Davidson invented Swampman (1987), not Robert Cummins.',
      },
    },
  },
  {
    id: 'q181',
    number: 181,
    tier: 'Basic',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Putnam’s Water vs. Twin Water: Pre-Chemistry Parity',
    sourceAnchor: 'Hilary Putnam, "The Meaning of ‘Meaning’" (1975)',
    stem: 'In 1750, why does Oscar on Earth and Twin Oscar on Twin Earth have identical *narrow* psychological states while thinking `"Water is refreshing"`?',
    options: [
      'Because neither has ever drunk any liquid.',
      'Because both have identical internal physical states, identical surface sensory impressions, and zero knowledge of H₂O vs. XYZ chemistry.',
      'Because XYZ is chemically identical to H₂O.',
      'Because they communicate daily by radio.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In 1750, chemistry hadn’t discovered H₂O, and XYZ looks, tastes, and boils identically to H₂O. Hence everything inside Oscar’s head (sensations, functional beliefs, neurobiology) matches Twin Oscar’s head molecule-for-molecule.',
    teachingTakeaway:
      'Phenomenal indistinguishability + pre-scientific ignorance = identical narrow states, different wide truth-conditions.',
    distractorAnalysis: {
      0: {
        trapName: 'Factual Error',
        whyTempting: 'None.',
        refutation: 'Both drink water daily.',
      },
      2: {
        trapName: 'Chemical Error',
        whyTempting: 'They look identical.',
        refutation: 'XYZ and H₂O have completely different chemical formulas by stipulation.',
      },
      3: {
        trapName: 'Anachronistic Sci-Fi',
        whyTempting: 'None.',
        refutation: 'No radio existed in 1750, and the worlds are causally isolated.',
      },
    },
  },
  {
    id: 'q182',
    number: 182,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Burge’s "Sofa" & "Brisket" Cases',
    sourceAnchor: 'Tyler Burge, "Individualism and the Mental" (1979); "Intellectual Norms and Foundations of Mind" (1986)',
    stem: 'Why did Tyler Burge follow his medical `"arthritis"` case with everyday artifact/social examples like `"sofa"` (someone doubting sofas are made for sitting, thinking they might be religious artifacts)?',
    options: [
      'To prove sofas are a hidden natural chemical kind.',
      'To claim nobody knows what furniture is.',
      'To defend Fodor’s Language of Thought.',
      'To show that **social anti-individualism holds even when the thinker misunderstands basic conventional norms or lacks any expert scientific taxonomy**—even ordinary artifact concepts depend on communal standards.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In "Intellectual Norms and Foundations of Mind" (1986), Burge went beyond specialized medical experts (*arthritis*): even if an eccentric philosopher theorizes *"Maybe sofas aren’t furniture for sitting, maybe they’re religious shrines!"*, his doubt is still *about sofas* (and empirically false!) rather than inventing a new private concept—demonstrating that communal norms constrain thought broadly.',
    teachingTakeaway:
      'Burge’s Sofa case: Even eccentric conceptual doubts remain anchored to shared communal meanings rather than collapsing into private idiolects.',
    distractorAnalysis: {
      0: {
        trapName: 'Natural-Kind Confusion',
        whyTempting: 'Putnam uses natural kinds.',
        refutation: 'Sofas are human artifacts, not natural chemical kinds—that’s why Burge uses them!',
      },
      1: {
        trapName: 'Skeptical Exaggeration',
        whyTempting: 'None.',
        refutation: 'Most people understand sofas accurately; Burge uses a thought-experiment doubter.',
      },
      2: {
        trapName: 'Rival Misattribution',
        whyTempting: 'Both are major philosophers of mind.',
        refutation: 'Burge’s externalism opposes Fodor’s individualism.',
      },
    },
  },
  {
    id: 'q183',
    number: 183,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Loar’s "Social Content vs. Psychological Content" Reply to Burge',
    sourceAnchor: 'Brian Loar, "Social Content and Psychological Content" (1988)',
    stem: 'How did Brian Loar (1988) resist Burge’s arthritis argument on behalf of individualistic psychological explanation?',
    options: [
      'By distinguishing *that*-clause linguistic attribution (which tracks social/communal norms) from *explanatory psychological content*, arguing that in actual explanation we care about Alf’s *individualistic* conception (`joint-or-thigh-rheumatism`) rather than communal dictionary rules.',
      'By conceding that social externalism rules psychological taxonomy.',
      'By claiming Alf in the counterfactual world cannot speak.',
      'By appealing to Darwinian proper functions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Loar (1988) argued that English *that*-clause belief reports ("Alf believes he has arthritis in his thigh") obey social conventions (`social content`), yet scientific psychological explanation of Alf’s worry and doctor-visit tracks his *narrow/individualistic* cognitive conception (`psychological content`)—separating everyday linguistic reporting from internal psychological individuation.',
    teachingTakeaway:
      'Loar’s Individualist Split: Public *that*-clause reports follow Burge’s social norms; inner *psychological* explanation stays individualistic.',
    distractorAnalysis: {
      1: {
        trapName: 'Burgean Surrender',
        whyTempting: 'Loar discusses Burge.',
        refutation: 'Loar was defending *individualism*, not surrendering to Burge.',
      },
      2: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Counterfactual Alf speaks fluently.',
      },
      3: {
        trapName: 'Wrong Naturalizer',
        whyTempting: 'Another subfield topic.',
        refutation: 'Teleosemantics is Millikan’s, not Loar’s 1988 reply.',
      },
    },
  },
  {
    id: 'q184',
    number: 184,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Neander’s Distinction: Proximal vs. Distal Content & Normal Conditions',
    sourceAnchor: 'Karen Neander, A Mark of the Mental (2017), Ch. 6–7',
    stem: 'If Karen Neander’s informational teleosemantics anchors a frog’s tectal state in the *producer’s* response function, how does she avoid collapsing the frog’s perceptual content into *retinal light patterns* rather than *external small dark moving objects*?',
    options: [
      'She admits frogs only represent retinal pixels.',
      'She denies retinas receive photons.',
      'She argues selection shaped the tectum’s **Response Function** to respond to *external distal objects* (`small dark moving objects`) *by means of* intermediate retinal stimuli (`causal chaining`), privileging the distal environmental regularities across perceptual constancy mechanisms.',
      'She abandons producer teleosemantics for Fodor’s asymmetric dependence.',
    ],
    correctIndex: 2,
    correctExplanation:
      'A brilliant refinement in Neander (2017): causal chains run `Distal Object → Light → Retina → Tectum`. Why isn’t the content *retinal image*? Because natural selection tuned the visual system *across varying lighting and viewing angles* (constancy) to maintain a **distal response function** (`respond to C by responding to intermediate proximal cues`), stopping at the lowest distal common causal invariant!',
    teachingTakeaway:
      'Neander’s Constancy Solution: Producer content lands on the *distal object* (`small dark mover`), NOT the proximal retina, via *causal-chain response functions*.',
    distractorAnalysis: {
      0: {
        trapName: 'Proximal Collapse',
        whyTempting: 'Producers sit downstream of retinas.',
        refutation: 'Neander explicitly develops her causal-chain Response Function criterion to block proximal retinal collapse.',
      },
      1: {
        trapName: 'Empirical Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Rival Attribution',
        whyTempting: 'Fodor also tackles distal/proximal.',
        refutation: 'Neander stays strictly within Darwinian informational teleosemantics.',
      },
    },
  },
  {
    id: 'q185',
    number: 185,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Dennett’s "Quining Qualia" / Naturalizing Content Overlap',
    sourceAnchor: 'Ruth Millikan (1989); Fred Dretske (1988); Daniel Dennett (1987)',
    stem: 'What shared motivation unites Dretske’s indicator teleology, Fodor’s asymmetric dependence, and Millikan’s biosemantics—setting all three apart from Brentano and Phenomenal Intentionality Theory?',
    options: [
      'All three are committed to **naturalizing intentionality**: explaining how semantic aboutness and misrepresentation arise wholly out of *non-semantic, non-intentional* physical, causal, informational, or biological processes.',
      'All three claim consciousness is an immaterial soul.',
      'All three endorse Davidson’s Swampman having no thoughts.',
      'All three reject physicalism.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Despite fierce internal battles (history vs. synchronicity, producer vs. consumer), Dretske, Fodor, and Millikan share the **naturalization project**: reducing mysterious "aboutness" to respectable non-semantic ingredients (nomic laws, counterfactuals, mutual information, Darwinian selection)—whereas Brentano and Strong PIT treat intentionality or phenomenal directedness as irreducible.',
    teachingTakeaway:
      'The Naturalizer Triad (Dretske, Fodor, Millikan): Explain semantics *from non-semantic physical/biological building blocks*!',
    distractorAnalysis: {
      1: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'None.',
        refutation: 'All three are staunch materialists.',
      },
      2: {
        trapName: 'Swampman Overgeneralization',
        whyTempting: 'Millikan bites the Swampman bullet.',
        refutation: 'Fodor *fiercely disagrees*—he crafted asymmetric dependence specifically so Swampman *would* have thoughts!',
      },
      3: {
        trapName: 'Anti-Physicalist Inversion',
        whyTempting: 'None.',
        refutation: 'Naturalizing intentionality is literally a physicalist project.',
      },
    },
  },
  {
    id: 'q186',
    number: 186,
    tier: 'Basic',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Putnam’s "Jade" vs. "Water" Contrast',
    sourceAnchor: 'Hilary Putnam (1975); Gabriel Segal (2000)',
    stem: 'Why do philosophers of language contrast **"jade"** (which actually picks out *two* distinct minerals, jadeite and nephrite) with **"water"** on Twin Earth?',
    options: [
      'Because jadeite and nephrite are both liquid at room temperature.',
      'Because `"jade"` is not a natural kind term.',
      'Because historically, speakers grouped two chemically distinct stones under `"jade"` *before* discovery—showing that sometimes a term *does* become disjunctive (`jadeite ∨ nephrite`), whereas Putnam argues `"water"` rigidly picks out *only* H₂O rather than `H₂O ∨ XYZ`.',
      'Because Putnam proved jade does not exist.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Putnam noted that `"jade"` turned out to cover *two* distinct minerals (`jadeite` and `nephrite`) already in regular historical commerce. Critics ask: why wouldn’t `"water"` similarly cover `H₂O ∨ XYZ` if Twin Earth were discovered? Putnam replies: on *Earth*, every actual historical sample was H₂O—fixing our *rigid* natural-kind reference strictly to H₂O, making XYZ mere "fool’s water" (like pyrite vs. gold)!',
    teachingTakeaway:
      'Jade = historically mixed samples (`jadeite ∨ nephrite`). Water on Earth = pure H₂O samples → XYZ is excluded as fool’s water!',
    distractorAnalysis: {
      0: {
        trapName: 'Physical Error',
        whyTempting: 'None.',
        refutation: 'Jade is a solid gemstone.',
      },
      1: {
        trapName: 'Oversimplification',
        whyTempting: 'Disjunctive.',
        refutation: 'Jade *aimed* to be a natural-kind mineral term, which is why the discovery of two distinct minerals was surprising.',
      },
      3: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q187',
    number: 187,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Dretske on Gricean Natural Information vs. Intentional Error',
    sourceAnchor: 'Fred Dretske, "Misrepresentation" (1986)',
    stem: 'Why did Dretske say in "Misrepresentation" (1986) that *"false information"* is an oxymoron—forcing a sharp distinction between **information** and **representation/meaning**?',
    options: [
      'Because humans never lie.',
      'Because natural indication (`r` carries information that `F`) is **factive**: if `F` is absent, `r` simply carried *zero* information that `F`—so natural information alone can never explain **false** belief or misrepresentation!',
      'Because Dretske believed tree rings misrepresent tree age intentionally.',
      'Because information only exists inside computers.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Like *knowledge*, Dretske’s *information* is factive: smoke can’t carry natural information that there’s a fire if there is no fire! Therefore, genuine **misrepresentation** requires adding something non-factive and normative—namely a *function* (evolutionary or learned) to indicate `F`, which remains intact even when `F` is absent.',
    teachingTakeaway:
      'Information is factive (can’t be false); Representation is normative (can be true OR false) = Information + Teleological Function!',
    distractorAnalysis: {
      0: {
        trapName: 'Ethical Diversion',
        whyTempting: 'Mentions falsity.',
        refutation: 'Lying concerns Gricean *non-natural* speech, not natural information.',
      },
      2: {
        trapName: 'Animism Error',
        whyTempting: 'Tree rings are Dretske’s favorite example.',
        refutation: 'Tree rings *cannot* misrepresent without a recruited representational consumer/function.',
      },
      3: {
        trapName: 'Digital Hardware Error',
        whyTempting: 'Everyday IT use.',
        refutation: 'Dretske defines information objectively in nature (smoke, tree rings, footprints).',
      },
    },
  },
  {
    id: 'q188',
    number: 188,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Schulte’s & Shea’s Refinement: Downstream Consumer Exploitation',
    sourceAnchor: 'Nicholas Shea (2018); Peter Schulte (2021)',
    stem: 'In modern cognitive science (e.g., Shea 2018), why is *merely decoding* information about stimulus `X` from cortical fMRI activity via a machine-learning classifier insufficient to prove the brain *represents* `X`?',
    options: [
      'Because fMRI machines run on magnets.',
      'Because ML classifiers never achieve high accuracy.',
      'Because information in cortex can be an unused **epiphenomenal correlate**—genuine representation requires that **downstream consumer circuits actually exploit** that internal state’s correlation with `X` to perform a stabilized task function.',
      'Because externalism forbids neuroscientific decoding.',
    ],
    correctIndex: 2,
    correctExplanation:
      'A critical methodological warning for 2020–2026 neuroscience and AI interpretability! Just because *we* (with an fMRI decoder or linear probe) can decode `X` from layer `L` doesn’t prove the brain or AI uses `L` *as a representation of `X`*. Under Shea’s Varitel / consumer teleosemantics, **downstream consumers must exploit the relation** causally to fulfill a task function!',
    teachingTakeaway:
      'Decodability by a scientist ≠ Representation by the system! Require *causal consumer exploitation* (intervention/ablation tests).',
    distractorAnalysis: {
      0: {
        trapName: 'Hardware Trivia',
        whyTempting: 'True of MRI.',
        refutation: 'Irrelevant to representational criteria.',
      },
      1: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'None.',
        refutation: 'Linear decoders routinely achieve high accuracy—which is why the philosophical distinction matters!',
      },
      3: {
        trapName: 'Anti-Neuroscience Fabrication',
        whyTempting: 'None.',
        refutation: 'Shea’s Varitel framework bridges externalist philosophy directly with systems neuroscience.',
      },
    },
  },
  {
    id: 'q189',
    number: 189,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Putnam’s "Elms and Beeches" vs. Burge’s "Arthritis"',
    sourceAnchor: 'Putnam (1975); Burge (1979)',
    stem: 'How does Putnam’s *elm/beech* example differ subtly from Burge’s *arthritis/tharthritis* example?',
    options: [
      'Putnam assumes his own beliefs about elms are *false*.',
      'Putnam shows *lack of discriminating knowledge* ("I can’t tell elms from beeches") still lets him refer determinately via botanists; Burge shows *explicitly false factual belief about a concept’s extension* ("I have arthritis in my thigh") still inherits the communal concept *arthritis* rather than a private concept.',
      'Burge’s patient knows more medicine than doctors.',
      'Neither example involves social deference.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Putnam is simply *ignorant* of botanical leaf-serration differences (`elm` vs. `beech`), yet defers cleanly to botanists. Burge pushes further: Alf holds a positive *misconception* about where arthritis can occur (`"in my thigh"`), yet still deploys the communal concept *arthritis* falsely rather than possessing a private idiolect concept!',
    teachingTakeaway:
      'Putnam = incomplete recognition (*ignorance* of elm vs. beech); Burge = positive *misconception* (*arthritis* in thigh) still anchored socially!',
    distractorAnalysis: {
      0: {
        trapName: 'Misreading Putnam',
        whyTempting: 'Ignorance sounds like error.',
        refutation: 'Putnam simply admits he has *incomplete criteria* ("beech = big deciduous tree; elm = big deciduous tree"), not a false belief like "elms grow in thighs".',
      },
      2: {
        trapName: 'Inversion',
        whyTempting: 'None.',
        refutation: 'Alf is corrected by his doctor.',
      },
      3: {
        trapName: 'Deference Denial',
        whyTempting: 'None.',
        refutation: 'Social deference to experts is the central engine of *both* arguments!',
      },
    },
  },
  {
    id: 'q190',
    number: 190,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Kripke’s Wittgenstein (Kripkenstein) & Dispositionalism Failure',
    sourceAnchor: 'Saul Kripke, Wittgenstein on Rules and Private Language (1982)',
    stem: 'Why does Saul Kripke’s "plus vs. quus" rule-following paradox mirror the **Disjunction Problem** for dispositional theories of meaning?',
    options: [
      'Because calculators cannot add numbers larger than 57.',
      'Because *finite behavioral dispositions* alone cannot distinguish whether you meant `plus` (making `68 + 57 = 5` an *error*) or `quus` (which equals `5` for any pair `≥ 57`, making `5` *correct*!)—just as bare causal triggers cannot distinguish true representation from error.',
      'Because addition is impossible in base-10.',
      'Because Kripke endorsed Fodor’s Mentalese.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Suppose you’ve never added numbers `≥ 57` before. What makes `"68 + 57 = 125"` right and `"5"` a mistake? Not your finite past behavior (compatible with both `plus` and `quus`!), nor raw finite dispositions (which include systematic performance mistakes and biological limits!). Just like the Disjunction Problem, bare dispositions erase normativity—how you *ought* to apply the rule vs. how you are *disposed* to err.',
    teachingTakeaway:
      'Kripkenstein’s Plus/Quus = Disjunction Problem in arithmetic! Dispositions record *what you will do* (including errors), never *what you ought to do*.',
    distractorAnalysis: {
      0: {
        trapName: 'Calculator Trivia',
        whyTempting: '57 is Kripke’s famous threshold number.',
        refutation: 'It’s a thought-experiment cutoff for human finite history, not calculator hardware.',
      },
      2: {
        trapName: 'Mathematical Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Fodor Misattribution',
        whyTempting: 'Fodor responded to Kripkenstein.',
        refutation: 'Kripkenstein’s skeptical paradox targets *all* individualistic/dispositional semantic facts, including Fodor’s!',
      },
    },
  },
  {
    id: 'q191',
    number: 191,
    tier: 'Basic',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Wide vs. Narrow Content: Twin Action Explanation',
    sourceAnchor: 'Jerry Fodor, Psychosemantics (1987), Ch. 2',
    stem: 'Why do defenders of *narrow content* insist we still need an internalist notion of mental content alongside Twin-Earth *wide* content?',
    options: [
      'Because Earth Oscar and Twin Oscar exhibit identical bodily behaviors (both reach for a clear glass when thirsty), suggesting psychology needs a shared internal state explaining what their actions have in common.',
      'Because wide content cannot distinguish H₂O from XYZ.',
      'Because Twin Oscar lives on Mars.',
      'Because wide content applies only to mathematical proofs.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Putnam’s externalism gives Oscar `H₂O-desire` and Twin Oscar `XYZ-desire`. Yet if you watch both twins reach for a glass, they move identically! Internalists and dual-factor theorists argue psychological laws explaining *bodily behavior* need a shared **narrow** psychological kind (`wanting watery-stuff-around-here`) common to both twins.',
    teachingTakeaway:
      'Wide content tracks truth-conditions (`H₂O` vs. `XYZ`); Narrow content tries to capture shared internal rational/behavioral explanation.',
    distractorAnalysis: {
      1: {
        trapName: 'Role Reversal',
        whyTempting: 'Twin Earth involves H₂O/XYZ.',
        refutation: '*Wide* content is precisely what distinguishes H₂O from XYZ!',
      },
      2: {
        trapName: 'Sci-Fi Detail Error',
        whyTempting: 'None.',
        refutation: 'Twin Earth is a distant twin planet, not Mars.',
      },
      3: {
        trapName: 'Domain Error',
        whyTempting: 'None.',
        refutation: 'Wide content applies paradigmatically to empirical natural-kind and social beliefs.',
      },
    },
  },
  {
    id: 'q192',
    number: 192,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Structural Representation & Cognitive Maps (Shea / O’Brien & Opie)',
    sourceAnchor: 'Nicholas Shea (2018); Gerard O’Brien & Jon Opie (2004)',
    stem: 'How does *structural representation* (homomorphism/isomorphism between internal activation geometry and external world relations) help naturalize content in both hippocampal place cells and transformer embedding spaces?',
    options: [
      'It eliminates the need for any causal or functional consumer.',
      'It requires every single neuron to copy the color of the object it represents.',
      'It explains content via **second-order structural preservation**: relations (like cosine similarity or firing distance) among internal neural/vector states mirror objective relations among external objects/categories *and* are exploited by downstream navigation or reasoning consumers.',
      'It relies strictly on Cartesian introspection.',
    ],
    correctIndex: 2,
    correctExplanation:
      'A map doesn’t look like a city pixel-by-pixel; instead, *distances on the map* mirror *distances in the city* (second-order structural isomorphism). In cognitive science (hippocampal cognitive maps) and AI interpretability (linear conceptual manifolds), **structural representation** plus **consumer exploitation** (Shea 2018) provides a rigorous naturalistic content criterion beyond simple 1-to-1 feature detectors.',
    teachingTakeaway:
      'Structural representation = *relations among vectors* mirror *relations among world states* + consumer exploitation.',
    distractorAnalysis: {
      0: {
        trapName: 'Consumer-Free Collapse',
        whyTempting: 'Pure mathematical isomorphism exists everywhere!',
        refutation: 'Without a *consumer/task function* (Newman’s problem / Putnam’s model-theoretic triviality), *everything* is trivially isomorphic to everything else!',
      },
      1: {
        trapName: 'Crude Resemblance Error',
        whyTempting: 'Sounds like iconic pictures.',
        refutation: 'Structural homomorphism preserves *relational geometry*, not literal resemblance of color or shape.',
      },
      3: {
        trapName: 'Cartesian Drift',
        whyTempting: 'None.',
        refutation: 'Structural representation is thoroughly naturalistic and subpersonal.',
      },
    },
  },
  {
    id: 'q193',
    number: 193,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Putnam’s Model-Theoretic Argument & Causal Constraints',
    sourceAnchor: 'Hilary Putnam, Reason, Truth and History (1981); David Lewis (1984)',
    stem: 'Why does **purely structural correspondence** (without causal or teleological constraints) fail to fix unique reference—known as the *Model-Theoretic / Permutation Problem*?',
    options: [
      'Because any consistent theory or neural graph can be mapped onto infinitely many wildly gerrymandered referents ("cat" mapped to *cherry* and "mat" to *tree*) while preserving 100% of truth-values and structural relations unless *eligible/natural properties* or *causal/teleological links* anchor reference.',
      'Because mathematical models cannot represent continuous numbers.',
      'Because structural correspondence works only on Twin Earth.',
      'Because brains are too small to hold graphs.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Putnam’s Permutation / Model-Theoretic theorem (1981): formal coherence and internal structure alone leave reference radically underdetermined (you can permute `"cat"` to mean *cherries* while keeping `"The cat is on the mat"` true!). Fixing reference requires **external causal chains** (Devitt) or **natural-kind eligibility** (David Lewis 1983/84) or **teleological functions** (Millikan/Shea).',
    teachingTakeaway:
      'Internal structure alone allows infinite re-mappings ("cat" → cherry): external *causal-teleological anchoring* is mandatory to break permutation symmetry!',
    distractorAnalysis: {
      1: {
        trapName: 'Mathematical Falsehood',
        whyTempting: 'Mentions models.',
        refutation: 'Model theory handles infinite continuous domains routinely.',
      },
      2: {
        trapName: 'Twin-Earth Mix-Up',
        whyTempting: 'Both are Putnam!',
        refutation: 'Putnam (1975) used Twin Earth; Putnam (1981) used Skolem–Löwenheim permutations.',
      },
      3: {
        trapName: 'Size Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q194',
    number: 194,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Fodor’s "A Theory of Content": Robustness Condition',
    sourceAnchor: 'Jerry Fodor, A Theory of Content (1990), Ch. 4',
    stem: 'In Fodor’s Asymmetric Causal Dependence theory, what does the **"robustness"** of meaning capture?',
    options: [
      'That human memory never fades with age.',
      'That a symbol `COW` continues to mean *cow* even though *lots of non-cows* (horses in fog, cardboard cow cutouts, statues) reliably cause `COW`-tokens—because all those diverse non-cow triggers remain *parasitic* on the single `cow → COW` law.',
      'That mental representations are physically indestructible.',
      'That evolutionary fitness guarantees zero errors.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Why doesn’t `COW` dilute into `COW ∨ CARDBOARD-CUTOUT ∨ DARK-HORSE ∨ PICTURE-OF-COW`? Because informational content is **robust**: diverse misleading triggers can all cause `COW` tokens without altering `COW`’s meaning, provided every one of those wild error-laws depends asymmetrically on the central `cow → COW` law.',
    teachingTakeaway:
      'Robustness = `COW` stays meaning *cow* even when dozens of lookalikes trigger it—because all wild causes depend asymmetrically on cows!',
    distractorAnalysis: {
      0: {
        trapName: 'Memory Literalism',
        whyTempting: 'Word "robust".',
        refutation: 'Robustness is a semantic stability property, not memory retention.',
      },
      2: {
        trapName: 'Hardware Literalism',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Teleological Mix-Up',
        whyTempting: 'Mentions fitness.',
        refutation: 'Fodor rejects Darwinian fitness in his theory of content.',
      },
    },
  },
  {
    id: 'q195',
    number: 195,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Boghossian’s Circularity Objection to Fodor’s Asymmetric Dependence',
    sourceAnchor: 'Paul Boghossian (1991); Robert Cummins (1989)',
    stem: 'Why have critics argued that Fodor’s Asymmetric Causal Dependence secretly smuggles back *semantic/historical* or *intentional* presuppositions—or fails synchronically?',
    options: [
      'Because cows never trigger `COW` in daylight.',
      'Because in a world where Oscar *currently* has a `COW` concept, why would breaking the present `cow → COW` law immediately stop `dark-horse → COW`? Synchronically, a cardboard cutout or horse looks just like a cow *visually*—so the dependence seems *diachronic/historical* (how `COW` was learned) rather than purely synchronic!',
      'Because Fodor denied Mentalese exists.',
      'Because counterfactual conditionals are meaningless.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Test Fodor synchronically! Right now at `t₀`, Oscar’s optic nerve fires when a horse-in-fog hits the exact same retinal profile as a cow. If cows magically vanished or stopped triggering `COW` right now (holding Oscar’s current brain wiring fixed!), why wouldn’t a dark-night horse *still* fire `COW`? Because the dependence of horse-errors on cows actually runs through **past learning history**—threatening Fodor’s anti-historical stance!',
    teachingTakeaway:
      'Synchronic Test on Fodor: Hold current brain wiring fixed and block cows → horses-in-fog *still* look like cows! Asymmetry only holds *historically*!',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Fodor Inversion',
        whyTempting: 'None.',
        refutation: 'Fodor is the founder of Mentalese.',
      },
      3: {
        trapName: 'Extreme Logical Skepticism',
        whyTempting: 'Fodor uses counterfactuals.',
        refutation: 'Critics accept counterfactuals—they argue *specific* synchronic counterfactuals evaluate the wrong way unless backed by history!',
      },
    },
  },
  {
    id: 'q196',
    number: 196,
    tier: 'Basic',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Teleosemantics: Why Selection ≠ Current Statistical Success',
    sourceAnchor: 'Ruth Garrett Millikan, "In Defense of Proper Functions" (1989)',
    stem: 'In Millikan’s teleosemantics, what is the canonical example proving that a trait’s *proper function* does NOT require high statistical success rates?',
    options: [
      'A sperm cell whose proper function is to fertilize an ovum, even though the vast majority (>99.99%) of sperm cells fail to fertilize.',
      'A rock rolling downhill 100% of the time.',
      'A calculator adding numbers accurately 100% of the time.',
      'A language dictionary printed in London.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Millikan’s classic counterexample to statistical theories of function: almost every sperm cell—and most predator-alert calls or camouflage patterns that get spotted—fail statistically most of the time. Yet *historical explanation* of why those traits survived depends strictly on the rare occasions when they *succeeded*, fixing their **proper function** cleanly.',
    teachingTakeaway:
      '99.99% failure rate ≠ loss of proper function! *Selection history* (what rare success preserved the trait) beats current statistics.',
    distractorAnalysis: {
      1: {
        trapName: 'Non-Biological Physics',
        whyTempting: '100% reliability.',
        refutation: 'Rocks have no proper functions at all.',
      },
      2: {
        trapName: 'High-Success Artifact',
        whyTempting: 'Works reliably.',
        refutation: 'The question asks specifically for *low* statistical success retaining proper function.',
      },
      3: {
        trapName: 'Derived Linguistic Item',
        whyTempting: 'None.',
        refutation: 'Does not illustrate biological failure vs. proper function.',
      },
    },
  },
  {
    id: 'q197',
    number: 197,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Brandom / Millikan / Dretske: Can Individual Learning Create Proper Functions?',
    sourceAnchor: 'Fred Dretske (1988); Ruth Millikan (1984); Nicholas Shea (2018)',
    stem: 'How do teleosemanticists account for *learned* representations (e.g., an animal learning that a red button predicts food, or an infant learning what `"apple"` means) that were never genetically hard-coded by natural selection?',
    options: [
      'They deny learned beliefs have any representational content.',
      'They treat operant/associative learning mechanisms as *adapted devices* whose direct biological proper function produces **derived proper functions** (or Shea’s *ontogenetic stabilization* via reward feedback) for the newly conditioned neural tokens.',
      'They switch from teleosemantics to Cartesian innate ideas.',
      'They claim learning occurs only via Swampman lightning strikes.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Neither Millikan nor Shea claims every specific learned thought is encoded in DNA! Rather, natural selection built *adaptive learning mechanisms* (dopaminergic reinforcement learning, Hebbian association) whose *direct* evolutionary function is to stabilize useful stimulus–action couplings—endowing newly learned patterns with **derived / ontogenetic proper functions**.',
    teachingTakeaway:
      'Evolution builds the *learning engine* (direct function) → RL/reward tuning builds *learned representations* (derived/varitel functions).',
    distractorAnalysis: {
      0: {
        trapName: 'Genetic Determinism Strawman',
        whyTempting: 'Confuses Darwinian teleosemantics with strict nativism.',
        refutation: 'Millikan (1984), Dretske (1988), and Shea (2018) all explicitly ground *individual learning* within teleosemantics.',
      },
      2: {
        trapName: 'Cartesian Drift',
        whyTempting: 'None.',
        refutation: 'Completely opposite to naturalistic teleosemantics.',
      },
      3: {
        trapName: 'Swampman Nonsense',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q198',
    number: 198,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Mental Content & Environmental Niche: Why "Externalism" Applies to Perception Too',
    sourceAnchor: 'Tyler Burge, Origins of Objectivity (2010)',
    stem: 'In *Origins of Objectivity* (2010), what empirical phenomenon does Tyler Burge cite as the earliest boundary marking **genuine perceptual representation** from mere non-intentional sensory registration (like a paramecium’s light sensitivity)?',
    options: [
      'Mastering human natural language.',
      'Writing logical proofs.',
      'Possessing **perceptual constancies** (size, shape, color, and brightness constancy)—mechanisms that systematically disentangle proximal retinal variation (e.g., an approaching lion growing on the retina) to represent stable *distal* objective attributes (`constant physical size`).',
      'Experiencing Cartesian luminous introspection.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Burge (2010) argues against both linguistic chauvinism (Davidson) and deflationary sensory-registration views: **perceptual constancies**—documented empirically across mammals, birds, and insects—prove genuine *objective representation* begins before language, because the visual system systematically separates *proximal stimulus fluctuations* (angle, shadow, distance) from *distal physical invariants*!',
    teachingTakeaway:
      'Burge’s 2010 Boundary: Mere sensory sensitivity (phototaxis) ≠ Perception. *Perceptual Constancy* (tracking distal size/color across proximal noise) = Objective Representation!',
    distractorAnalysis: {
      0: {
        trapName: 'Davidson’s View',
        whyTempting: 'Famous alternative boundary.',
        refutation: 'Burge *explicitly attacks* Davidson’s claim that genuine representation requires language!',
      },
      1: {
        trapName: 'Hyper-Intellectualism',
        whyTempting: 'None.',
        refutation: 'Animals and infants lack logical proofs yet possess rich perceptual constancies.',
      },
      3: {
        trapName: 'Cartesian Error',
        whyTempting: 'None.',
        refutation: 'Burge is anti-Cartesian and anti-individualist.',
      },
    },
  },
  {
    id: 'q199',
    number: 199,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Swampman Variants: "Instantaneous Swampman" vs. "Delayed Swampman"',
    sourceAnchor: 'Karen Neander (1996); Ruth Millikan (1996); David Papineau (2001)',
    stem: 'On Ruth Millikan’s and Karen Neander’s teleosemantics, what happens *five years AFTER* Swampman steps out of the swamp and has been conversing, reading, and learning from real humans on Earth?',
    options: [
      'He remains permanently incapable of ever acquiring any mental content for eternity.',
      'He still has zero derived proper functions because his biological grandparents don’t exist.',
      'While Swampman lacked evolutionary *direct* proper functions at `t₀`, five years of **ontogenetic trial-and-error learning and social linguistic feedback** on Earth can establish *new learning histories*, allowing newly tuned behavioral/linguistic states to acquire genuine *ontogenetic/derived* representational content!',
      'He transforms physically into XYZ.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Careful teleosemanticists distinguish `Swampman at t₀` from `Swampman after learning`: because **individual operant/trial-and-error learning** (and participation in a human linguistic community’s *reproductively established* word lineages!) generates its own stabilizing history, Swampman *can* acquire genuine derived/learned content over time—even if strict Darwinian ancestral lineage was missing at `t₀`!',
    teachingTakeaway:
      'Swampman at `t₀` = zero lineage, zero content (hardline etiological verdict). Swampman at `t + 5 years` = acquires *ontogenetic learning + social linguistic* lineage!',
    distractorAnalysis: {
      0: {
        trapName: 'Permanent Curse Caricature',
        whyTempting: 'Assumes only biological ancestors ever count.',
        refutation: 'Teleosemantics explicitly counts *individual learning history* and *reproduced linguistic lineages* too.',
      },
      1: {
        trapName: 'Genetic-Only Reduction',
        whyTempting: 'Overstates "etiological".',
        refutation: 'Etiology includes *behavioral reinforcement and cultural replication*, not solely biological ancestry.',
      },
      3: {
        trapName: 'Twin-Earth Mashup',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q200',
    number: 200,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Causal-Historical Reference vs. Twin Earth Externalism',
    sourceAnchor: 'Hilary Putnam (1975); Tyler Burge (1979); Saul Kripke (1980)',
    stem: 'What core philosophical lesson connects Kripke’s *proper-name* externalism (`Gödel/Schmidt`), Putnam’s *natural-kind* externalism (`H₂O/XYZ`), and Burge’s *social* externalism (`arthritis/tharthritis`)?',
    options: [
      'All three show that reference and mental content are determined purely by private qualitative sensations.',
      'All three prove that mental contents do not exist.',
      'All three demonstrate that **individualistic internal descriptions inside a single speaker’s skull fail to fix semantic reference and truth-conditions**—because causal chains, physical kinds, and communal expert norms outside the individual do essential semantic work.',
      'All three reject physicalism in favor of substance dualism.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Together, Kripke (1972/1980), Putnam (1975), and Burge (1979) executed the late-20th-century **Anti-Individualist Revolution**: shattering classical Fregean/Cartesian internalism across proper names, natural kinds, and social concepts alike.',
    teachingTakeaway:
      'Kripke (names) + Putnam (natural kinds) + Burge (social concepts) = The Anti-Individualist Trifecta.',
    distractorAnalysis: {
      0: {
        trapName: 'Internalist Inversion',
        whyTempting: 'States the exact opposite.',
        refutation: 'All three directly *refute* internalist descriptivism/sensationalism.',
      },
      1: {
        trapName: 'Eliminativist Misreading',
        whyTempting: 'None.',
        refutation: 'All three are realists about reference and content—they just locate its determinants *widely*.',
      },
      3: {
        trapName: 'Dualist Fabrication',
        whyTempting: 'None.',
        refutation: 'All three work harmoniously with naturalism/physicalism.',
      },
    },
  },
  {
    id: 'q201',
    number: 201,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Fodor on Asymmetric Dependence & Nomic Laws',
    sourceAnchor: 'Jerry Fodor, Psychosemantics (1987); A Theory of Content (1990)',
    stem: 'Why does Jerry Fodor insist that the `cow → COW` link must be a **nomic (lawlike) relation** rather than an accidental one-time correlation?',
    options: [
      'Because a single lucky coincidence wouldn’t support counterfactual asymmetric dependence ("had cows not existed, dark horses still wouldn’t trigger `COW`"), which requires counterfactual-supporting natural laws.',
      'Because laws require human legislation.',
      'Because Fodor believed biological evolution creates nomic laws.',
      'Because accidental correlations can never exist on Earth.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor’s Asymmetric Causal Dependence evaluates *counterfactual* worlds ("what would happen if `F → R` were broken?"). Only **nomic/lawlike** regularities (not accidental historical flukes) support determinate counterfactuals across nearby possible worlds.',
    teachingTakeaway:
      'Asymmetric Dependence uses *counterfactuals across nearby worlds* → requires lawlike nomic connections, not mere accidental co-occurrence.',
    distractorAnalysis: {
      1: {
        trapName: 'Pun on "Law"',
        whyTempting: 'Legal vs. natural law.',
        refutation: 'Fodor means *scientific/natural* causal laws, not human statutes.',
      },
      2: {
        trapName: 'Teleological Mix-Up',
        whyTempting: 'Associates Fodor with Darwin.',
        refutation: 'Fodor explicitly contrasted synchronic nomic laws with historical Darwinian selection.',
      },
      3: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'None.',
        refutation: 'Accidental correlations happen constantly.',
      },
    },
  },
  {
    id: 'q202',
    number: 202,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Rosa Cao on Teleosemantics & Artificial Neural Networks',
    sourceAnchor: 'Rosa Cao, "Putting Representations to Use" (2022); Nicholas Shea (2018)',
    stem: 'In recent neurophilosophy and AI debates (e.g., Rosa Cao 2022), what strict condition must a hidden activation pattern inside an artificial neural network meet to count as a *genuine representation* rather than an anthropomorphic projection?',
    options: [
      'It must look visually like a picture of a cat when plotted in 2D.',
      'It must simply correlate weakly with an input image.',
      'It must be written in Python rather than C++.',
      'It must play a **functional, consumer-exploited causal role** inside the network’s *information-processing economy*—where downstream layers use its variation as a stand-in for external task constraints stabilized by training.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Cao (2022) sharpens teleosemantic/functional criteria for neuroscience and deep learning: a vector isn’t a representation merely because an external researcher decodes information from it! It must *function for the system itself*—used by downstream consumer modules to guide task behavior because of its world-tracking relation.',
    teachingTakeaway:
      'Representation-for-the-system ≠ Decodable-by-the-scientist! Downstream causal consumer use is decisive.',
    distractorAnalysis: {
      0: {
        trapName: 'Naive Picture Theory',
        whyTempting: 'Saliency maps look pictorial.',
        refutation: 'Distributed representations need not look spatially pictorial to an outside viewer.',
      },
      1: {
        trapName: 'Weak Covariation Trap',
        whyTempting: 'Correlation is easy to find.',
        refutation: 'Cao explicitly warns that mere input correlation without *consumer use* yields representational over-attribution.',
      },
      2: {
        trapName: 'Implementation Nonsense',
        whyTempting: 'None.',
        refutation: 'Programming language syntax is completely irrelevant.',
      },
    },
  },
  {
    id: 'q203',
    number: 203,
    tier: 'Basic',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Putnam’s "Meaning" Vector Components',
    sourceAnchor: 'Hilary Putnam, "The Meaning of ‘Meaning’" (1975), p. 269',
    stem: 'Putnam proposed characterizing the linguistic meaning of a word (like `"water"`) via a 4-tuple normal form: `(Syntactic markers, Semantic markers, Stereotype, _____)`. What is the crucial fourth component?',
    options: [
      'Phonetic spelling',
      'Phenomenal qualia',
      'Subjective emotion',
      'Extension (the actual set of real-world referents, e.g., H₂O)',
    ],
    correctIndex: 3,
    correctExplanation:
      'Putnam’s famous 4-part meaning normal form puts **Extension** (`H₂O`) directly inside the word’s semantic vector alongside syntactic markers (`mass noun`), semantic markers (`natural kind, liquid`), and stereotype (`colorless, odorless, thirst-quenching`). Only the first three sit "in the head" (or social stereotype); the fourth anchors meaning in the world!',
    teachingTakeaway:
      'Putnam’s Meaning Vector = `[Syntax, Semantic Category, Stereotype, EXTENSION]` — putting the world itself into meaning!',
    distractorAnalysis: {
      0: {
        trapName: 'Orthographic Trivia',
        whyTempting: 'Words have spellings.',
        refutation: 'Not one of Putnam’s four semantic-vector components.',
      },
      1: {
        trapName: 'Qualia Substitution',
        whyTempting: 'Sensory feel.',
        refutation: 'Stereotypes already cover conventional observable descriptors; Putnam puts *Extension* fourth.',
      },
      2: {
        trapName: 'Emotivism Error',
        whyTempting: 'None.',
        refutation: 'Natural-kind semantics doesn’t rest on subjective emotion.',
      },
    },
  },
  {
    id: 'q204',
    number: 204,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Wide Content & Twin Earth: Which Beliefs Diverge?',
    sourceAnchor: 'Tyler Burge (1979); Hilary Putnam (1975)',
    stem: 'Wait—on Twin Earth, Oscar thinks `"Water is wet"` (`H₂O is wet`), while Twin Oscar thinks `"Water is wet"` (`XYZ is wet`). Which belief of Oscar and Twin Oscar might STILL have the **exact same wide truth-conditions**?',
    options: [
      'Their mathematical belief `"2 + 2 = 4"` or purely indexical self-thought `"I am thirsty right now"` (wait: evaluated as *self-ascriptions* or logical/mathematical truths, though indexical `"I"` picks out *different* twins!). Wait—specifically `"2 + 2 = 4"` has identical wide propositional truth-conditions across both worlds!',
      'Their belief `"Lakes contain water"`.',
      'Their belief `"My doctor says I have arthritis in my thigh"` if medical communities differ.',
      'Their belief `"Elms have broad leaves"` if Twin Earth replaced elms with a lookalike species *twelms*.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Externalism does NOT claim *every* mental state differs between twins! Purely mathematical/logical truths (`2+2=4`) and qualitative/logical concepts lacking divergent natural-kind or social environments share wide content—whereas natural-kind (`water`, `elm`), proper-name, and socially deferred (`arthritis`) concepts diverge.',
    teachingTakeaway:
      'Twin Earth diverges on *natural-kind*, *indexical-singular*, and *socially deferred* contents—not mathematical truths like `2 + 2 = 4`!',
    distractorAnalysis: {
      1: {
        trapName: 'Classic Divergence',
        whyTempting: 'Looks identical in English.',
        refutation: 'Oscar’s belief is about H₂O; Twin Oscar’s is about XYZ.',
      },
      2: {
        trapName: 'Burgean Divergence',
        whyTempting: 'Same words.',
        refutation: 'If medical communities differ, *arthritis* vs. *tharthritis* diverge.',
      },
      3: {
        trapName: 'Botanical Twin Earth',
        whyTempting: 'Same appearance.',
        refutation: 'Elms vs. *twelms* diverge in wide extension identically to H₂O vs. XYZ.',
      },
    },
  },
  {
    id: 'q205',
    number: 205,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Godfrey-Smith’s "Sender–Receiver" Models & Teleosemantics',
    sourceAnchor: 'Peter Godfrey-Smith (2006, 2013); Brian Skyrms, Signals (2010)',
    stem: 'How do formal evolutionary game-theoretic **Sender–Receiver models** (Skyrms 2010; Godfrey-Smith 2013) clarify Ruth Millikan’s consumer-based teleosemantics?',
    options: [
      'They prove biological signals never evolve without human consciousness.',
      'They formalize how a *sender* (producer) and *receiver* (consumer) co-evolve stabilizing conventions where signal `S` carries **both indicative (world-state) and imperative (action-guiding)** informational content purely via selection/learning payoffs.',
      'They eliminate consumer roles entirely.',
      'They refute Dretske’s indicator semantics mathematically.',
    ],
    correctIndex: 1,
    correctExplanation:
      'David Lewis’s signaling games, developed evolutionarily by Skyrms (*Signals*, 2010) and applied to teleosemantics by Godfrey-Smith and Shea, demonstrate mathematically how blind replicator dynamics or reinforcement learning spontaneously locks a producer–consumer pair onto truth-preserving, error-capable semantic signals—giving formal teeth to Millikan’s *Biosemantics* and *Pushmi-Pullyu* insights.',
    teachingTakeaway:
      'Signaling games prove mathematically that blind selection/RL creates Millikanian producer–consumer representations from scratch!',
    distractorAnalysis: {
      0: {
        trapName: 'Opposite Conclusion',
        whyTempting: 'Lewis originally used conscious rational players.',
        refutation: 'Skyrms proved unconscious replicator dynamics and simple RL evolve signaling effortlessly.',
      },
      2: {
        trapName: 'Consumer Erasure',
        whyTempting: 'None.',
        refutation: 'The *receiver* IS the consumer in signaling games!',
      },
      3: {
        trapName: 'False Refutation',
        whyTempting: 'Both use information.',
        refutation: 'Signaling games actually *measure* Dretskean mutual information (`KL-divergence`) alongside consumer payoff.',
      },
    },
  },
  {
    id: 'q206',
    number: 206,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'RLHF & Consumer Pressure in AI Grounding',
    sourceAnchor: 'Coelho Mollo & Millière (2023); Shea (2018)',
    stem: 'Within a *Varitel / Teleosemantic* framework, why does **RLHF (Reinforcement Learning from Human Feedback)** or grounded tool-execution alter the grounding status of an LLM compared to frozen unsupervised pretraining?',
    options: [
      'Because RLHF makes neural networks conscious immediately.',
      'Because RLHF erases all pretraining weights.',
      'Because RLHF converts weights into biological DNA.',
      'Because RLHF introduces **extrinsic task-selection pressure over model outputs**, shaping internal representations via **consumer/evaluator feedback** tied to real-world correctness, helpfulness, or tool-execution outcomes—moving closer to Shea’s learning-stabilized task functions.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In pure next-token pretraining, the only optimization target is matching *text statistics*. When models undergo RLHF, verifiable-reward RL (e.g., math/code execution), or embodied/API tool feedback, weights are selected *specifically because* internal states track external task success—providing the **varitel stabilizing history** needed for genuine functional grounding (though debates persist over *sycophancy* vs. *truth* as the actual selected consumer target!).',
    teachingTakeaway:
      'RLHF / Verifiable Reward adds *consumer-feedback selection* beyond mere text mimicry—though if humans reward pleasing flattery, the varitel function tracks *approval*, not *truth*!',
    distractorAnalysis: {
      0: {
        trapName: 'Sentience Leap',
        whyTempting: 'None.',
        refutation: 'Teleosemantic grounding does not automatically entail phenomenal consciousness.',
      },
      1: {
        trapName: 'Technical Falsehood',
        whyTempting: 'None.',
        refutation: 'RLHF fine-tunes pretraining weights gently (often with KL penalties).',
      },
      2: {
        trapName: 'Biological Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q207',
    number: 207,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Descriptivist Reply to Twin Earth ("Causal Descriptivism")',
    sourceAnchor: 'David Lewis (1984); Frank Jackson (1998)',
    stem: 'How does **Causal Descriptivism** (e.g., David Lewis, Frank Jackson) attempt to accommodate Twin Earth *without* abandoning internalist descriptivism completely?',
    options: [
      'By claiming `"water"` means `"the colorless, odorless liquid that actually causally interacts with ME/my community around here"`—building an *indexical causal relation* directly inside the internal descriptive sense!',
      'By denying that Twin Earth has XYZ.',
      'By adopting Millikan’s Swampkinds view.',
      'By claiming `"water"` means `"H₂O"` in 1750.',
    ],
    correctIndex: 0,
    correctExplanation:
      'David Lewis and Frank Jackson showed clever descriptivists can absorb Kripke–Putnam externalism via **causal descriptivism** (closely tied to 2D semantics): the in-the-head sense isn’t `"clear liquid"`, it’s *"the actual natural kind that plays the watery causal role of my acquaintance"*—which picks out H₂O on Earth and XYZ on Twin Earth!',
    teachingTakeaway:
      'Causal Descriptivism = put `"actual causal source of this term"` *inside* the mental description so one internal sense yields Twin-Earth divergence!',
    distractorAnalysis: {
      1: {
        trapName: 'Thought-Experiment Denial',
        whyTempting: 'None.',
        refutation: 'Causal descriptivists accept Twin Earth’s chemistry.',
      },
      2: {
        trapName: 'Framework Mismatch',
        whyTempting: 'None.',
        refutation: 'Millikan’s biosemantics is non-descriptivist.',
      },
      3: {
        trapName: '1750 Error',
        whyTempting: 'Classic distractor.',
        refutation: '1750 speakers had zero knowledge of H₂O.',
      },
    },
  },
  {
    id: 'q208',
    number: 208,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Putnam’s Brain-in-a-Vat Argument vs. Semantic Externalism',
    sourceAnchor: 'Hilary Putnam, Reason, Truth and History (1981), Ch. 1',
    stem: 'How did Hilary Putnam deploy *Semantic Externalism* in 1981 to argue that `"I am a Brain in a Vat (always envatted from eternity)"` is **self-refuting**?',
    options: [
      'Because vats cannot hold nutrient fluid.',
      'Because brains need sleep.',
      'Because under causal externalism, an eternally envatted brain has never causally interacted with real physical *brains* or *vats*—so its word `"vat"` refers to *vat-images/electrical impulses* rather than real physical vats, making its utterance `"I am a BIV"` false in vat-English!',
      'Because Descartes proved vats are impossible.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Putnam’s famous *anti-skeptical externalist twist*: if you’ve *always* been a Brain-in-a-Vat hooked to a computer, your words `"brain"` and `"vat"` lack causal grounding to external flesh-and-glass brains/vats; they can only refer to *computer-simulated vat-experiences* (`vat-in-the-image`). Since a real BIV is NOT a simulated vat-in-the-image, `"I am a BIV"` comes out **false** if you are a BIV—and obviously false if you aren’t!',
    teachingTakeaway:
      'Putnam’s BIV Proof: If you’re a BIV, `"vat"` refers to *virtual simulation*, making `"I am a BIV"` false! (A notorious twin-edge puzzle with McKinsey!).',
    distractorAnalysis: {
      0: {
        trapName: 'Engineering Literalism',
        whyTempting: 'None.',
        refutation: 'The thought experiment stipulates working nutrient vats.',
      },
      1: {
        trapName: 'Irrelevance',
        whyTempting: 'None.',
        refutation: 'Completely unrelated.',
      },
      3: {
        trapName: 'Historical Error',
        whyTempting: 'Descartes used an Evil Demon.',
        refutation: 'Descartes relied on divine benevolence, not causal externalism.',
      },
    },
  },
  {
    id: 'q209',
    number: 209,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Critique of Putnam’s BIV Proof: "Recently Envatted" Brains',
    sourceAnchor: 'Anthony Brueckner (1986); David Chalmers (2005)',
    stem: 'What is the devastating limitation of Putnam’s externalist Brain-in-a-Vat refutation of skepticism?',
    options: [
      'It fails against a **recently envatted** brain (someone who lived 30 years on Earth interacting causally with real brains and vats before being kidnapped and envatted last night)—whose words `"brain"` and `"vat"` STILL refer to real physical brains and vats!',
      'It proves every human is an envatted brain.',
      'It relies on Searle’s Chinese Room.',
      'It rejects physicalism.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Putnam’s 1981 proof requires being *eternally* envatted so you never had causal contact with real vats! If an evil neuroscientist kidnapped and envatted you **last Tuesday**, your historical causal chains to real Earth brains and vats remain intact—meaning `"I am a BIV"` genuinely expresses the scary true proposition that you are a brain in a vat!',
    teachingTakeaway:
      'Recently envatted brain = causal history intact → Putnam’s externalist anti-skeptical trick only blocks *eternal* envatment!',
    distractorAnalysis: {
      1: {
        trapName: 'Opposite Conclusion',
        whyTempting: 'None.',
        refutation: 'Putnam tried to *refute* BIV skepticism.',
      },
      2: {
        trapName: 'Wrong Argument',
        whyTempting: 'None.',
        refutation: 'Uses causal theory of reference, not Chinese Room.',
      },
      3: {
        trapName: 'Metaphysical Error',
        whyTempting: 'None.',
        refutation: 'Compatible with physicalism.',
      },
    },
  },
  {
    id: 'q210',
    number: 210,
    tier: 'Basic',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Teleosemantics: Producer vs. Consumer Roles',
    sourceAnchor: 'Ruth Millikan, "Biosemantics" (1989)',
    stem: 'In Millikan’s biosemantics of animal warning calls (such as a vervet monkey’s eagle alarm call), what is the **producer** and what is the **consumer**?',
    options: [
      'The eagle is the consumer; the sky is the producer.',
      'The vocalizing lookout monkey’s perceptual-vocal system is the **producer**; the listening troop’s threat-evasion system (running into bushes/looking up) is the **consumer**.',
      'Human zoologists recording the monkey are the consumers.',
      'There is no consumer in biological signaling.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Biological signaling always forms a cooperative pair: the **producer** generates the signal token (lookout monkey’s eagle cry), and the **consumer** uses that signal to guide adaptive action (troop diving under dense bushes). Content is fixed by what the world must be like (*eagle overhead*) for the consumer’s evasion to pay off evolutionarily!',
    teachingTakeaway:
      'Producer = makes the signal (lookout monkey / bee dancer). Consumer = acts on the signal (troop / sister-foragers).',
    distractorAnalysis: {
      0: {
        trapName: 'Target vs. Consumer Error',
        whyTempting: 'Eagles eat monkeys ("consume").',
        refutation: 'In teleosemantics, "consumer" means *user of the representation*, not predator!',
      },
      2: {
        trapName: 'Searlean Observer Trap',
        whyTempting: 'Humans study monkeys.',
        refutation: 'Naturalized content depends on evolved biological consumers, not human zoologists.',
      },
      3: {
        trapName: 'One-Sided Error',
        whyTempting: 'None.',
        refutation: 'Consumers are the cornerstone of Millikan’s entire system.',
      },
    },
  },
  {
    id: 'q211',
    number: 211,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Burge on Individualism vs. Anti-Individualism (Terminology)',
    sourceAnchor: 'Tyler Burge, "Individualism and the Mental" (1979)',
    stem: 'Why does Tyler Burge prefer the term **"Anti-Individualism"** over "Externalism" for his thesis about mental content?',
    options: [
      'Because he believes individuals have no brains.',
      'Because he denies physical environments exist.',
      'Because his target is the methodological doctrine of **psychological individualism**—the claim that mental states can be individuated solely by intrinsic properties of the individual *in isolation from* physical and social environments.',
      'Because he invented the term "Twin Earth".',
    ],
    correctIndex: 2,
    correctExplanation:
      'Burge emphasizes that "externalism" can sound as if thoughts float *outside* the head spatially. Instead, he labels his view **Anti-Individualism** to state the exact metaphysical thesis cleanly: mental kinds *cannot be individuated* purely by examining an individual in isolation from physical and social context.',
    teachingTakeaway:
      'Anti-Individualism (Burge’s preferred term) = mental states sit in the individual, yet their *individuation* depends on social/physical context.',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Caricature',
        whyTempting: 'Word "anti-individualism".',
        refutation: 'Burge obviously affirms individual organisms and brains.',
      },
      1: {
        trapName: 'Idealist Error',
        whyTempting: 'None.',
        refutation: 'Burge is a thorough realist about external physical reality.',
      },
      3: {
        trapName: 'Author Error',
        whyTempting: 'Burge uses Twin-Earth-style variants.',
        refutation: 'Hilary Putnam coined "Twin Earth" (1973/1975).',
      },
    },
  },
  {
    id: 'q212',
    number: 212,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Shea’s Persistence Function vs. Selection Function',
    sourceAnchor: 'Nicholas Shea, Representation in Cognitive Science (2018), Ch. 3',
    stem: 'In addition to Darwinian natural selection and individual reinforcement learning, what is the third stabilizing process in Nicholas Shea’s *Varitel Semantics*—crucial for engineered AI and artificial control systems?',
    options: [
      'Quantum tunneling.',
      'Phenomenal introspection.',
      'Cartesian pineal transmission.',
      '**Stabilization by persistence / contribution to system survival** (where an internal relation is maintained because exploiting it keeps the complex agent or engineered system persisting in performing its tasks).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Shea’s triad of **varitel** stabilizing processes: (1) Natural selection across generations, (2) Feedback-based individual learning (RL/operant conditioning), and (3) **Contribution to persistence** (maintaining stable self-preserving homeostasis or task persistence in a system)—allowing naturalistic representation even in engineered or non-reproducing adaptive agents.',
    teachingTakeaway:
      'Varitel Triad: Evolutionary Selection + Feedback Learning + Persistence Stabilization.',
    distractorAnalysis: {
      0: {
        trapName: 'Quantum Woo',
        whyTempting: 'None.',
        refutation: 'Irrelevant to cognitive representation.',
      },
      1: {
        trapName: 'PIT Substitution',
        whyTempting: 'Another consciousness theory.',
        refutation: 'Shea’s Varitel Semantics is subpersonal and non-phenomenal.',
      },
      2: {
        trapName: 'Cartesian Joke',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q213',
    number: 213,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Mental Content Indeterminacy: Why Consumer Needs Can’t Separate "Fly" from "Nutritious Pellet"',
    sourceAnchor: 'Ruth Millikan (1989); Pietroski (1992); Karen Neander (2017)',
    stem: 'What is Paul Pietroski’s famous **"Kimu / Snorf"** counterexample designed to test in Ruth Millikan’s consumer-based teleosemantics?',
    options: [
      'A species of *kimu* evolves a red-dot detector that happens to lead them uphill away from morning predators (*snorfs*)—even though the detector responds *only* to red-light wavelengths, Millikan’s consumer focus seems forced to say the detector represents **"fewer snorfs here"** rather than **"red light"**!',
      'Kimu can count prime numbers.',
      'Snorfs live on Twin Earth.',
      'It refutes Putnam’s Division of Linguistic Labor.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pietroski (1992) invented the fictional *kimu*: kimu love seeing red because red sky at dawn leads them up hills where nocturnal *snorfs* don’t hunt! Notice the kimu has *zero sensory detector* for snorfs—only for red light! Yet pure consumer payoff (`surviving by avoiding snorfs`) tempts consumer teleosemantics to say the kimu represents *"snorf-free zone"* rather than *"red"*, motivating **Neander’s producer-informational constraints**.',
    teachingTakeaway:
      'Pietroski’s Kimu: Pure consumer payoff makes a red-light detector weirdly mean *"no predators here"* unless constrained by producer information (Neander)!',
    distractorAnalysis: {
      1: {
        trapName: 'Absurd Fabrication',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Twin-Earth Mix-Up',
        whyTempting: 'Fictional creature names.',
        refutation: 'Kimu/Snorfs test *teleosemantic indeterminacy*, not Twin Earth.',
      },
      3: {
        trapName: 'Wrong Target',
        whyTempting: 'None.',
        refutation: 'Targets Millikan’s consumer teleosemantics, not Putnam’s sociolinguistics.',
      },
    },
  },
  {
    id: 'q214',
    number: 214,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Social Externalism & Deference Without Expertise',
    sourceAnchor: 'Tyler Burge (1979); Hilary Putnam (1975)',
    stem: 'What happens under Burge’s Social Externalism if an isolated speaker *stubbornly refuses* to defer to medical experts ("I don’t care what doctors say; when I say ‘arthritis’, I mean any sore muscle in my body!")?',
    options: [
      'She magically changes the English dictionary for everyone.',
      'She still expresses the communal concept *arthritis* automatically against her will.',
      'She ceases to defer, thereby breaking the social externalist link and using an **idiolectic concept**—showing that Burgean social externalism relies on *normal linguistic deference* rather than coercive magic.',
      'She moves to Twin Earth.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Burge explicitly notes that anti-individualism holds for ordinary speakers who *participate in and defer to* communal usage. Someone who deliberately stipulates a private definition (`"By ‘arthritis’ I stipulate muscle ache"`) steps outside communal deference and expresses an idiosyncratic personal concept—though almost no normal speaker does this in real life.',
    teachingTakeaway:
      'Social externalism requires *communal participation/deference*, not magic coercion against explicit private stipulation.',
    distractorAnalysis: {
      0: {
        trapName: 'Individual Linguistic Omnipotence',
        whyTempting: 'None.',
        refutation: 'One stubborn speaker doesn’t redefine English for doctors.',
      },
      1: {
        trapName: 'Coercive Externalism Strawman',
        whyTempting: 'Overstates Burge.',
        refutation: 'Burge expressly allows deliberate idiolectic stipulation to opt out of communal deference.',
      },
      3: {
        trapName: 'Literal Sci-Fi',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
    },
  },
  {
    id: 'q215',
    number: 215,
    tier: 'Basic',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Disjunction Problem: Basic Diagnostic',
    sourceAnchor: 'Jerry Fodor (1987); Fred Dretske (1986)',
    stem: 'Suppose an overly simplistic theory of meaning says: *"Mental symbol `M` represents whatever causes `M`."* Under this naive theory, if `M` is triggered 95% of the time by cats and 5% of the time by raccoons in dim alleyways, what does `M` mean?',
    options: [
      'Strictly *cat*, making the raccoon sightings false beliefs.',
      'Strictly *raccoon*, making the cat sightings errors.',
      'Nothing at all.',
      'The disjunction **`CAT OR RACCOON-IN-DIM-ALLEY`**, making it *true* even when caused by a raccoon—and thus destroying the possibility of misrepresentation!',
    ],
    correctIndex: 3,
    correctExplanation:
      'That’s the Disjunction Problem in its purest form: without an asymmetric norm privileging cats over dim-alley raccoons, `"whatever causes M"` lumps all actual/dispositional triggers into one giant disjunction `CAT ∨ RACCOON`, turning every mistake into a disjunctive truth.',
    teachingTakeaway:
      'Naive `Meaning(M) = Causes(M)` → `M` means `Cat ∨ Raccoon` → Zero false beliefs possible!',
    distractorAnalysis: {
      0: {
        trapName: 'Wishlist Thinking',
        whyTempting: 'That’s what we *want* a good theory to say!',
        refutation: 'A *bare* causal theory cannot privilege the 95% over the 5% without adding asymmetric dependence or teleology.',
      },
      1: {
        trapName: 'Inverted Minority Error',
        whyTempting: 'None.',
        refutation: 'Bare causation includes both equally.',
      },
      2: {
        trapName: 'Nihilist Retreat',
        whyTempting: 'None.',
        refutation: 'It over-generates disjunctive meanings rather than generating nothing.',
      },
    },
  },
  {
    id: 'q216',
    number: 216,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Dretske’s Indicator Semantics vs. Swampman',
    sourceAnchor: 'Fred Dretske (1988); Donald Davidson (1987)',
    stem: 'What verdict must Fred Dretske’s 1988 *Explaining Behavior* theory deliver on Davidson’s instantaneous **Swampman** at `t₀`?',
    options: [
      'Swampman has full representational beliefs at `t₀`.',
      'Because Dretske’s 1988 account requires a state to be **recruited via an actual past learning period or evolutionary selection** (`structuring cause`) to acquire representational function, Swampman lacks genuine beliefs/representations at `t₀` just as in Millikan’s teleosemantics.',
      'Swampman represents only Twin Earth XYZ.',
      'Dretske ignores learning history completely.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Both Millikan (1984/1989) AND Dretske (1988) rely on **historical etiology** (evolutionary selection or individual learning recruitment) to fix representational functions! Therefore, both Dretske and Millikan deny Swampman genuine mental representations at the first instant `t₀`—unlike Fodor’s ahistorical asymmetric dependence.',
    teachingTakeaway:
      'Swampman Scorecard at `t₀`: Millikan (No content), Dretske 1988 (No content), Fodor 1990 (Yes!), PIT (Yes!).',
    distractorAnalysis: {
      0: {
        trapName: 'Fodor/Dretske Conflation',
        whyTempting: 'Both are indicator/causal theorists.',
        refutation: 'Dretske 1988 *added* historical recruitment precisely to solve error—incurring the Swampman verdict!',
      },
      2: {
        trapName: 'Twin-Earth Mix-Up',
        whyTempting: 'None.',
        refutation: 'Swampman is formed in an Earth swamp.',
      },
      3: {
        trapName: '1981/1988 Confusion',
        whyTempting: 'Dretske 1981 focused purely on synchronic indication.',
        refutation: 'In *Explaining Behavior* (1988), recruitment history is Dretske’s core fix for misrepresentation.',
      },
    },
  },
  {
    id: 'q217',
    number: 217,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Multimodal & Embodied Grounding vs. Text-Only LLMs',
    sourceAnchor: 'Dimitri Coelho Mollo & Raphaël Millière (2023); Stevan Harnad (1990)',
    stem: 'Why did Stevan Harnad (1990) and later AI grounding theorists argue that connecting symbolic/vector tokens to **sensorimotor transducers and world-acting loops** resolves the Symbol Grounding Problem more cleanly than text-only training?',
    options: [
      'Because sensorimotor robotics replaces gradient descent with manual rules.',
      'Because pure text models cannot run on GPUs.',
      'Because direct causal-perceptual invariance coupled with motor feedback lets internal vectors acquire *non-parasitic* (non-merely-communicative) *varitel* functions anchored directly to physical objects and affordances rather than only human descriptions of them.',
      'Because cameras feel conscious qualia.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Harnad’s classic **Symbol Grounding Problem** (looking up Chinese words in a Chinese-only dictionary forever) shows pure symbol-to-symbol loops never exit language. Coupling internal representations to *iconic/categorical perceptual transducers* and *motor/RL feedback* ties vector geometry directly to distal objects—converting borrowed *communicative* grounding into direct *sensorimotor world-grounding* (Coelho Mollo & Millière 2023).',
    teachingTakeaway:
      'Dictionary-only loop = ungrounded symbols; Sensory categorization + Motor/RL feedback = bottom-up *world-grounding*.',
    distractorAnalysis: {
      0: {
        trapName: 'GOFAI Mix-Up',
        whyTempting: 'Symbolic AI.',
        refutation: 'Multimodal deep networks use gradient descent end-to-end.',
      },
      1: {
        trapName: 'Hardware Error',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Panpsychism Leap',
        whyTempting: 'None.',
        refutation: 'Sensorimotor grounding is a *functional/semantic* criterion, not claiming cameras are conscious.',
      },
    },
  },
  {
    id: 'q218',
    number: 218,
    tier: 'Intermediate',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Externalism & Natural Kinds: Putnam’s "Cats Are Robots" Case',
    sourceAnchor: 'Hilary Putnam, "It Ain’t Necessarily So" (1962); "The Meaning of ‘Meaning’" (1975)',
    stem: 'In Putnam’s famous thought experiment where we suddenly discover all Earth "cats" are actually remote-controlled Martian spy robots rather than biological felines, what does Putnam conclude about the statement `"Cats are animals"`?',
    options: [
      'That `"cats"` would turn out to refer to *Martian robots* (not biological felines)—meaning `"Cats are animals"` is *epistemically revisable / empirical*, NOT an analytic truth guaranteed by the meaning of `"cat"`!',
      'That the robots wouldn’t be called `"cats"`, because `"cat"` analytically means biological feline.',
      'That Martians do not understand English.',
      'That cats never existed on Twin Earth.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Combining Quine’s anti-analyticity with natural-kind externalism, Putnam argues `"cat"` refers rigidly to *whatever underlying kind those paradigm purring creatures around us actually turn out to be*. If all of them turned out to be Martian automata, we’d say *"Whoa, it turns out cats are robots!"*—proving `"Cats are animals"` isn’t an unrevisable analytic definition!',
    teachingTakeaway:
      'Putnam’s Robot Cats: Paradigm samples fix reference (`this kind`), so even `"Cats are animals"` is an *empirical discovery*, not an analytic decree!',
    distractorAnalysis: {
      1: {
        trapName: 'Classical Descriptivist Answer',
        whyTempting: 'Analytic philosophy tradition treated "Cats are animals" as analytic.',
        refutation: 'Putnam’s entire paper argues *against* treating natural-kind truths as analytic!',
      },
      2: {
        trapName: 'Irrelevance',
        whyTempting: 'None.',
        refutation: 'Completely unrelated.',
      },
      3: {
        trapName: 'Twin-Earth Mix-Up',
        whyTempting: 'None.',
        refutation: 'The Robot Cats story happens right here on Earth.',
      },
    },
  },
  {
    id: 'q219',
    number: 219,
    tier: 'Advanced',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Mental Causation & Block’s "Externalist Epiphenomenalism" Worry',
    sourceAnchor: 'Jerry Fodor (1987); Ned Block (1990); Tyler Burge (1993)',
    stem: 'Why did some critics worry that if wide mental content isn’t fixed locally inside the brain, wide content becomes **causally irrelevant** to physical behavior?',
    options: [
      'Because physical causation in physics operates *locally* (at the synapse and muscle fiber)—and Oscar (`H₂O`) and Twin Oscar (`XYZ`) share identical local brain wiring, suggesting the *wide difference* (`H₂O` vs. `XYZ`) screens out of physical causation.',
      'Because externalists deny muscles move.',
      'Because wide content violates Darwinian selection.',
      'Because Twin Oscar cannot drink liquids.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Fodor (1987) and Kim pressed the locality worry: physical causal powers supervene locally on intrinsic properties (`skin-in`). Since Oscar and Twin Oscar produce identical motor trajectories, the *wide external relation* seems causally inert ("screened off" by local neurophysiology)—prompting Dretske’s *structuring causes*, Burge’s *causal-explanatory realism*, and Yablo’s *proportionality* defenses.',
    teachingTakeaway:
      'Local physicalism (`same brain → same arm motion`) creates the puzzle: how does *wide* content (`H₂O` vs. `XYZ`) do genuine causal work?',
    distractorAnalysis: {
      1: {
        trapName: 'Absurdity',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Evolutionary Mix-Up',
        whyTempting: 'None.',
        refutation: 'Teleosemantics *uses* wide environmental selection.',
      },
      3: {
        trapName: 'Factual Error',
        whyTempting: 'None.',
        refutation: 'Twin Oscar drinks XYZ effortlessly.',
      },
    },
  },
  {
    id: 'q220',
    number: 220,
    tier: 'Expert',
    subfield: 'semantic-externalism-naturalism',
    topic: 'Synthesis: Comparing Five Theories of Naturalized Content',
    sourceAnchor: 'Dretske (1988); Fodor (1990); Millikan (1989); Neander (2017); Shea (2018)',
    stem: 'Which pairing correctly matches each naturalizer of mental content with their distinctive **error-fixing anchor** against the Disjunction Problem?',
    options: [
      'Fodor = Darwinian consumer; Millikan = synchronic counterfactual asymmetry; Dretske = Phenomenal qualia.',
      'Neander = phenomenal consciousness; Shea = pure `P = 1` noiseless indication without consumers.',
      'Dretske = learning-period recruitment; Fodor = synchronic asymmetric dependence; Millikan = consumer proper functions under Normal conditions; Neander = producer sensory response functions; Shea = varitel (evolution + RL + persistence) exploitable relations.',
      'All five reject misrepresentation altogether.',
    ],
    correctIndex: 2,
    correctExplanation:
      'This 5-way synthesis captures the entire arc of Subfield 2: (1) **Dretske (1988)**: historical learning-period recruitment; (2) **Fodor (1990)**: synchronic asymmetric causal dependence; (3) **Millikan (1989)**: consumer-side evolutionary proper functions; (4) **Neander (2017)**: producer-side informational response functions; (5) **Shea (2018)**: multi-process varitel exploitable relations.',
    teachingTakeaway:
      'Master Table: Dretske (learning), Fodor (asymmetry), Millikan (consumer), Neander (producer), Shea (varitel).',
    distractorAnalysis: {
      0: {
        trapName: 'Complete Scramble',
        whyTempting: 'Uses all right names.',
        refutation: 'Swaps Fodor, Millikan, and Dretske’s core doctrines completely.',
      },
      1: {
        trapName: 'Wrong Anchors',
        whyTempting: 'Technical phrases.',
        refutation: 'Neander is a Darwinian informational teleosemanticist (not PIT), and Shea expressly rejects rigid `P=1` without consumers.',
      },
      3: {
        trapName: 'Skeptical Nonsense',
        whyTempting: 'None.',
        refutation: 'All five theories were engineered *specifically* to explain misrepresentation!',
      },
    },
  },
];
