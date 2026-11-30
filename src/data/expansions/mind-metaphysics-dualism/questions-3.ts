import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart3: ExamQuestion[] = [
  {
    "id": "mmd-q221",
    "number": 221,
    "tier": "Basic",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Putnam’s Turing-Machine Analogy",
    "sourceAnchor": "Hilary Putnam, \"Minds and Machines\" (1960) & \"Psychological Predicates\" (1967)",
    "stem": "In Hilary Putnam’s early Machine Functionalism, what mathematical device serves as the structural model for a creature’s mental architecture?",
    "options": [
      "A *probabilistic finite-state Turing automaton*, whose machine table specifies probabilistic transitions among internal states, sensory inputs, and motor outputs.",
      "A Cartesian pineal gland tilted by spiritual gravity.",
      "A purely behaviorist stimulus-response table with zero internal states.",
      "An indivisible Leibnizian monad with no parts or inputs."
    ],
    "correctIndex": 0,
    "correctExplanation": "Putnam (1967) upgraded deterministic Turing machines to *probabilistic automata*: given current internal machine-table state S_i and sensory input I_j, the machine table specifies probabilities for outputting motor action O_k and transitioning to next internal state S_m—independent of carbon vs. silicon substrate.",
    "teachingTakeaway": "Machine Functionalism = Probabilistic Turing-machine table states defined by `(Input, Current State) → (Output, Next State)`.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Dualist Mix-up",
        "whyTempting": "Random.",
        "refutation": "Putnam rejected substance dualism."
      },
      "2": {
        "trapName": "Behaviorism Confusion",
        "whyTempting": "Both use inputs and outputs.",
        "refutation": "Machine functionalism crucially relies on *internal states* interacting with one another."
      },
      "3": {
        "trapName": "Leibnizian Swap",
        "whyTempting": "Monads.",
        "refutation": "Monads are windowless with zero external causal inputs."
      }
    }
  },
  {
    "id": "mmd-q222",
    "number": 222,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Role Functionalism vs. Realizer Functionalism",
    "sourceAnchor": "Putnam (1967) vs. David Lewis (1966, 1972)",
    "stem": "Why can Hilary Putnam and David Lewis BOTH be called \"functionalists\" while reaching **opposite** conclusions about Mind-Brain Identity Theory?",
    "options": [
      "Putnam’s *Role Functionalism* identifies pain with the abstract *second-order functional role* itself (so pain ≠ C-fibers), whereas Lewis’s *Realizer Functionalism* defines \"pain\" as *\"the first-order physical state occupying role R\"*—which in humans empirically turns out to BE a brain state!",
      "Putnam accepts Cartesian souls, while Lewis adopts eliminative materialism.",
      "Lewis rejects causal roles altogether in favor of raw behavioral twitches.",
      "Putnam identifies mental states with C-fibers, while Lewis identifies them with liver bile."
    ],
    "correctIndex": 0,
    "correctExplanation": "The single sharpest distinction inside functionalism! Ask: \"Does 'spark plug' mean *the abstract ignition role* (Role) or *the ceramic-and-steel part currently filling that role under the hood* (Realizer)?\" Putnam picks the abstract role (blocking Type Identity); Lewis & Armstrong pick the physical filler (proving species-relative Identity Theory!).",
    "teachingTakeaway": "Role Functionalism (Putnam) = Job Description ≠ Employee (anti-identity). Realizer Functionalism (Lewis) = \"The employee doing Job R\" = Brain State B (pro-identity!).",
    "distractorAnalysis": {
      "1": {
        "trapName": "Wild Mismatch",
        "whyTempting": "Random labels.",
        "refutation": "Neither claim matches Putnam or Lewis."
      },
      "2": {
        "trapName": "Behaviorist Flip",
        "whyTempting": "Nonsense.",
        "refutation": "Lewis is literally famous for *Causal-Role* functionalism."
      },
      "3": {
        "trapName": "Total Reversal",
        "whyTempting": "Swaps them backward.",
        "refutation": "Putnam specifically *refuted* \"pain = C-fibers\" in 1967!"
      }
    }
  },
  {
    "id": "mmd-q223",
    "number": 223,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "How Ramsey Sentences Eliminate Dualist Jargon",
    "sourceAnchor": "David Lewis, \"Psychophysical and Theoretical Identifications\" (1972)",
    "stem": "When David Lewis constructs a **Ramsey sentence** of commonsense folk psychology to define \"belief\", \"desire\", and \"pain\", what happens to all the mental words inside the theory?",
    "options": [
      "Ramsey sentences translate English sentences into binary machine code for silicon chips.",
      "Mental terms are eliminated completely because Lewis thinks thoughts do not exist.",
      "Every mental predicate is stripped out and replaced by an existentially bound variable (`∃x_1∃x_2...`), defining each mental state *inter-dependently* via its exact place in the whole causal network linking inputs, other mental states, and behaviors.",
      "Every mental predicate is replaced directly by the Latin phrase *res cogitans*."
    ],
    "correctIndex": 2,
    "correctExplanation": "Suppose folk psychology says: \"(T) Tissue damage causes *pain*; *pain* plus *desire* for relief causes *wincing*.\" Replace *pain, desire, wincing* with variables: `∃x∃y∃z (Tissue damage causes x; x + y causes z...)`. Pain is then defined *simultaneously* as \"the unique x-occupant of that whole holistic causal web\"!",
    "teachingTakeaway": "Ramsey sentences let functionalists define *all* mental states *together* without circularity—pinning the whole causal web simultaneously to inputs & outputs!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Tech Literalism",
        "whyTempting": "Computational vibe.",
        "refutation": "Ramsey sentences belong to first/second-order formal logic in philosophy of science."
      },
      "1": {
        "trapName": "Eliminativist Misread",
        "whyTempting": "Terms disappear from the *analyzed* sentence.",
        "refutation": "Replacing \"pain\" with `∃x` *asserts* such a state exists—the exact opposite of eliminativism!"
      },
      "3": {
        "trapName": "Dualist Projection",
        "whyTempting": "Latin phrase.",
        "refutation": "Ramsey sentences replace mental terms with *topic-neutral variables*, never *res cogitans*."
      }
    }
  },
  {
    "id": "mmd-q224",
    "number": 224,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Block’s \"Liberalism vs. Chauvinism\" Dilemma for Functionalism",
    "sourceAnchor": "Ned Block, \"Troubles with Functionalism\" (1978)",
    "stem": "In \"Troubles with Functionalism\", how does Ned Block trap BOTH *Analytic Functionalism* and *Psychofunctionalism* between **Liberalism** and **Chauvinism**?",
    "options": [
      "Make functional conditions loose/commonsensical (Analytic Functionalism), and you become *too liberal* (attributing pain to a giant China-Brain crowd or bizarre economies); tighten them to human cognitive psychology (Psychofunctionalism), and you risk becoming *too chauvinistic* (excluding intelligent Martians with different reaction-time psychology)—and *neither* escapes Absent Qualia!",
      "Analytic Functionalism bans silicon computers, while Psychofunctionalism accepts rocks as thinkers.",
      "Chauvinism means attributing pain to everything in the universe, while Liberalism means attributing pain only to humans.",
      "Block concludes only Cartesian substance dualism avoids both traps."
    ],
    "correctIndex": 0,
    "correctExplanation": "Block’s 1978 double-bind: *Liberalism* = falsely counting non-minds/non-conscious systems (China Brain, homunculi) as conscious. *Chauvinism* = falsely denying minds to genuine alien/robotic thinkers because they lack human-specific neural or reaction-time quirks. Broadening roles to cure chauvinism breeds China-Brain liberalism; narrowing roles to cure liberalism breeds human-psychology chauvinism!",
    "teachingTakeaway": "Block’s Seesaw: Too loose (Analytic) → **Liberalism** (China Brain!); Too tight (Psychofunctionalism / Neuro-details) → **Chauvinism** (Martians excluded!).",
    "distractorAnalysis": {
      "1": {
        "trapName": "Reversed Bias",
        "whyTempting": "Swaps them.",
        "refutation": "Analytic functionalism is *more* permissive toward alien hardware than fine-grained psychofunctionalism."
      },
      "2": {
        "trapName": "Swapped Definitions",
        "whyTempting": "Common vocabulary slip.",
        "refutation": "Liberal = over-attributing minds; Chauvinist = under-attributing minds."
      },
      "3": {
        "trapName": "False Conclusion",
        "whyTempting": "Block attacks functionalism.",
        "refutation": "Block is a physicalist/biological naturalist about qualia, NOT a Cartesian substance dualist!"
      }
    }
  },
  {
    "id": "mmd-q225",
    "number": 225,
    "tier": "Basic",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Inverted Qualia vs. Absent Qualia",
    "sourceAnchor": "Block (1978); Shoemaker (1982)",
    "stem": "Suppose you and your friend Sam behave identically around traffic lights (\"stop on red, go on green\") and share identical cognitive-functional wiring—yet whenever you experience phenomenal *red*, Sam experiences what *you* call phenomenal *green*, and vice versa. What classic problem for functionalism is this?",
    "options": [
      "The **Inverted Spectrum (Inverted Qualia)** objection: functional roles match 100%, yet phenomenal qualities differ—showing functional role fails to fix *what* an experience feels like.",
      "The **China Brain (Absent Qualia)** objection.",
      "The **Combination Problem** for cosmopsychism.",
      "The **Blockhead Lookup Table** objection."
    ],
    "correctIndex": 0,
    "correctExplanation": "Inverted Spectrum (Locke → Shoemaker → Block) holds functional/behavioral topology constant while flipping qualitative hues! If it’s genuinely possible for two functionally identical systems to have swapped qualia, then qualia cannot be identical to—or fully fixed by—functional roles.",
    "teachingTakeaway": "Same functional wiring, *swapped* colors = Inverted Qualia; Same functional wiring, *zero* colors/feelings = Absent Qualia (China Brain).",
    "distractorAnalysis": {
      "1": {
        "trapName": "Wrong Qualia Objection",
        "whyTempting": "Also attacks functionalism via qualia.",
        "refutation": "Absent Qualia involves *no* experience at all (like China Brain), not swapped experiences."
      },
      "2": {
        "trapName": "Wrong Sub-Tradition",
        "whyTempting": "Panpsychism.",
        "refutation": "Unrelated to micro-subject combination."
      },
      "3": {
        "trapName": "Wrong Target",
        "whyTempting": "Block’s 1981 paper.",
        "refutation": "Blockhead targets behaviorism’s definition of intelligence, not color qualia."
      }
    }
  },
  {
    "id": "mmd-q226",
    "number": 226,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Polger & Shapiro’s Official Recipe Clause (iii): Causal Relevance",
    "sourceAnchor": "Polger & Shapiro, The Multiple Realization Book (2016), Ch. 2",
    "stem": "Why do Polger & Shapiro include **Clause (iii) (\"the lower-level differences must be *relevantly responsible* for realizing M\")** in their Official Recipe for Multiple Realization?",
    "options": [
      "To rule out trivial, causally irrelevant material differences—like two identical steel watches painted different colors or two identical computers housed in walnut vs. aluminum cases—from counting as genuine \"multiple realizations\" of timekeeping.",
      "To prove that watches painted blue keep faster time than watches painted red.",
      "To endorse Fodor’s wild-disjunction defense of special sciences.",
      "To require that every realizer of consciousness must be made of carbon."
    ],
    "correctIndex": 0,
    "correctExplanation": "Think of two identical quartz watches, one in a plastic shell and one in a gold shell: same function, different materials! Is that Multiple Realizability?! Obviously NOT—gold vs. plastic does zero work in *oscillating quartz to measure seconds*! Clause (iii) ensures only differences *inside the causally relevant realizing mechanism* count.",
    "teachingTakeaway": "Painting one mousetrap red and another blue doesn’t make \"mousetrap\" multiply realized—only *mechanistically relevant* differences count!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Absurd Physics",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite Conclusion",
        "whyTempting": "Fodor defended MR.",
        "refutation": "Polger & Shapiro use the Official Recipe specifically to *trim back* Fodorian MR claims."
      },
      "3": {
        "trapName": "Biological Chauvinism Error",
        "whyTempting": "Polger & Shapiro defend Identity Theory.",
        "refutation": "Clause (iii) is a general philosophy-of-science criterion, not a carbon dogma."
      }
    }
  },
  {
    "id": "mmd-q227",
    "number": 227,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Bechtel & Mundale (1999) + Polger & Shapiro on Neurobiology",
    "sourceAnchor": "William Bechtel & Jennifer Mundale, \"Multiple Realizability Revisited\" (Philosophy of Science, 1999); Polger & Shapiro (2016)",
    "stem": "How did Bechtel & Mundale (1999) and Polger & Shapiro (2016) critique Putnam’s claim that mammalian vs. octopus or avian brains prove *pain* or *visual categorization* is Multiply Realized?",
    "options": [
      "Because octopuses actually possess identical human prefrontal cortex layers.",
      "Because Bechtel & Mundale proved all non-human animals lack brains entirely.",
      "When neuroscientists actually map psychological kinds cross-species, they rely heavily on **conserved functional and structural homologies** (and whenever anatomical mechanisms genuinely diverge wildly—e.g., cephalopod vs. primate vision—careful inspection often reveals subtle *functional differences* too, reflecting a grain-size mismatch in philosophical claims).",
      "Because neuroscience uses *only* folk-psychological Ramsey sentences."
    ],
    "correctIndex": 2,
    "correctExplanation": "Putnam casually tossed out \"octopuses feel pain with totally different brains!\" from the armchair. Bechtel & Mundale (1999) showed neurobiology’s whole method depends on *cross-species structural homology* (matching Brodmann areas across primates/rodents), AND when mechanisms truly diverge (like insect vs. human eyes), matching precision uncovers *divergent functions* (coarse-grained functional lumpers vs. fine-grained physical splitters!).",
    "teachingTakeaway": "Don’t lump psychology coarsely (\"vision\") while splitting brains finely (\"exact anatomy\")—match the grain size first!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Anatomical Falsehood",
        "whyTempting": "Homology exaggeration.",
        "refutation": "Octopus nervous systems (vertical lobes/ganglia) do differ structurally from mammalian neocortex."
      },
      "1": {
        "trapName": "Absurd Biology",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Wrong Methodology",
        "whyTempting": "Mixes Lewis.",
        "refutation": "Neurobiology investigates cellular/circuit mechanisms empirically."
      }
    }
  },
  {
    "id": "mmd-q228",
    "number": 228,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Polger & Shapiro’s Corkscrew Example",
    "sourceAnchor": "Polger & Shapiro (2016), Ch. 3; Shapiro (2000)",
    "stem": "Why do Polger & Shapiro argue that a simple **waiter’s corkscrew** and a **winged-lever corkscrew** do NOT actually instantiate genuine Multiple Realizability—despite seeming like textbook MR?",
    "options": [
      "Because winged corkscrews only work on plastic bottle caps.",
      "Because both corkscrews possess phenomenal consciousness.",
      "Either describe them coarsely as \"cork-removers\" (then they perform *different* specific mechanical functions: one applies direct vertical pull/leverage via hinge, the other converts rotational arm-screwing into bilateral rack-and-pinion downward lever force), OR note they both operate via the *same* helical screw-and-lever physics—meaning they fail the \"same exact function via genuinely different mechanism-kinds\" test!",
      "Because corkscrews lack physical matter."
    ],
    "correctIndex": 2,
    "correctExplanation": "Lawrence Shapiro’s famous 2000/2016 audit of corkscrews: if you ask what function a waiter’s corkscrew vs. a winged corkscrew vs. an Ah-So prong puller performs, a connoisseur uses the Ah-So specifically *because* it pulls fragile old corks *without puncturing the center*—a *different mechanical function*! Meanwhile, rigid steel corkscrews sharing the exact same mechanical pull rely on the *same* helical-screw mechanism!",
    "teachingTakeaway": "Shapiro’s Corkscrew Law: If two tools differ only in superficial handles, same mechanism; if their physics genuinely differs (puncture-screw vs. twin-blade Ah-So), they execute *different mechanical functions*!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Factual Falsehood",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "1": {
        "trapName": "Panpsychism Joke",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Absurdity",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q229",
    "number": 229,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Dennett & Lycan’s Reply to Block’s China Brain",
    "sourceAnchor": "Daniel Dennett (1978, 1991); William Lycan (1987); Ned Block (1978)",
    "stem": "How do functionalists like Daniel Dennett and William Lycan counter Ned Block’s intuition that the billion-person **China Brain** radio network cannot possibly feel pain?",
    "options": [
      "They diagnose Block’s intuition as **\"neuronal/scale chauvinism\"** (\"intuition pump\"): individual biological neurons inside your skull are just as unconscious and mechanical as individual citizens holding radios—so rejecting consciousness merely because the parts are large human beings running slowly over radio waves commits size/biological prejudice!",
      "They agree China Brain lacks qualia and abandon functionalism completely.",
      "They argue China Brain actually uses Descartes’ pineal gland.",
      "They claim each radio operator personally feels the entire nation’s pain."
    ],
    "correctIndex": 0,
    "correctExplanation": "Lycan and Dennett point out a hilarious symmetry: zoom into a *human* brain with a giant microscope—you see 86 billion dumb lipid cells squirting ions across gaps, none of which feels a toothache! Yet *together* they feel a toothache! Why scoff when we scale the exact same wiring pattern up to 1 billion radio-holding humans? Block’s intuition, they charge, is pure *biological/scale bias* (\"not fast and squishy like meat!\").",
    "teachingTakeaway": "Dennett/Lycan counterpunch: \"Tiny dumb ions squirting in wet meat look just as absurd for generating pain as dumb humans holding radios!\"",
    "distractorAnalysis": {
      "1": {
        "trapName": "False Surrender",
        "whyTempting": "Concedes Block’s intuition.",
        "refutation": "Dennett and Lycan vigorously *defend* functionalism by biting the bullet (affirming the China Brain *would* be conscious if truly isomorphic!)."
      },
      "2": {
        "trapName": "Cartesian Joke",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Micro-Subject Confusion",
        "whyTempting": "Mixes panpsychism.",
        "refutation": "In functionalism, the *whole system* is conscious—never each individual sub-homunculus."
      }
    }
  },
  {
    "id": "mmd-q230",
    "number": 230,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Blockhead (1981) vs. Searle’s Chinese Room (1980)",
    "sourceAnchor": "Ned Block, \"Psychologism and Behaviorism\" (1981) vs. John Searle, \"Minds, Brains, and Programs\" (1980)",
    "stem": "Students frequently confuse **Ned Block’s Blockhead (1981)** with **John Searle’s Chinese Room (1980)**. What is the crucial philosophical difference between their targets?",
    "options": [
      "Blockhead uses Chinese characters, while Searle uses two-way radios.",
      "Both argue that lookup tables possess genuine conscious understanding.",
      "Blockhead targets **Behaviorism** by showing external Turing-Test output isn’t enough without genuine *internal computational processing* (thus *defending* computational Psychologism); Searle’s Chinese Room targets **Strong AI / Computational Functionalism itself**, arguing even *internal* symbolic rule-following lacks semantic understanding!",
      "Blockhead attacks Cartesian dualism, while Searle defends Turing-Test behaviorism."
    ],
    "correctIndex": 2,
    "correctExplanation": "Crystal-clear contrast: Blockhead (1981) *has zero internal reasoning algorithm*—it just walks a pre-computed tree of canned strings! Block uses it to prove *internal computational process (Psychologism) matters*. Searle (1980) gives his Chinese Room *real internal syntactic rule-manipulation*—and argues even *that* still lacks intrinsic semantics/intentionality!",
    "teachingTakeaway": "Block 1981: Canned lookup fails; *real internal computation* needed! Searle 1980: Even *real internal computation (syntax)* still misses *meaning (semantics)*!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Props Scrambled",
        "whyTempting": "Mixes China Brain + Chinese Room.",
        "refutation": "Two-way radios = Block 1978 China Brain; Chinese Room = Searle 1980; Aunt Bertha tree = Block 1981 Blockhead."
      },
      "1": {
        "trapName": "Opposite Conclusion",
        "whyTempting": "Absurd.",
        "refutation": "Both deny their target systems have genuine understanding."
      },
      "3": {
        "trapName": "Inverted Targets",
        "whyTempting": "Scrambles positions.",
        "refutation": "Searle fiercely *rejects* Turing-Test behaviorism too."
      }
    }
  },
  {
    "id": "mmd-q231",
    "number": 231,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Combinatorial Explosion Objection to Blockhead",
    "sourceAnchor": "Ned Block, \"Psychologism and Behaviorism\" (1981)",
    "stem": "Critics objected to Blockhead: \"A lookup tree storing every grammatical 1-hour English conversation would contain more branches than atoms in the observable universe—making it physically impossible!\" How did Ned Block reply?",
    "options": [
      "Block claimed human brains actually store 10^1000 pre-written lookup sentences.",
      "Block conceded Behaviorism is true after all.",
      "Blockhead is a *conceptual test* of what intelligence *is*: if Behaviorism were right that intelligence literally consists in input-output behavioral dispositions, then physical storage constraints shouldn’t turn an utterly unintelligent lookup machine into an intelligent thinker—the fact that we instantly judge Blockhead dumb *despite* identical dispositions proves Behaviorism is false!",
      "Block replied that compact flash drives in 1981 could easily store 10^1000 strings."
    ],
    "correctIndex": 2,
    "correctExplanation": "Think of a conceptual thought experiment like a frictionless plane in physics: nobody can build an actual frictionless surface, yet reasoning about it reveals what motion *is*! Likewise, whether or not an Aunt Bertha tree fits inside our galaxy, imagining it cleanly isolates *external behavioral capacity* from *internal cognitive processing*—exposing Behaviorism’s fatal conceptual flaw.",
    "teachingTakeaway": "Physical feasibility doesn’t rescue a conceptual definition: if \"intelligence = input-output disposition\", an omniscient-memory cheat sheet would have to count as a genius—and it clearly doesn’t!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Factual Nonsense",
        "whyTempting": "Opposite.",
        "refutation": "Human brains compute compositionally precisely *because* lookup tables explode combinatorially!"
      },
      "1": {
        "trapName": "False Concession",
        "whyTempting": "Nonsense.",
        "refutation": "Block’s paper literally buries Turing-Test behaviorism."
      },
      "3": {
        "trapName": "Absurd Hardware Claim",
        "whyTempting": "Joke.",
        "refutation": "Exceeds the Bekenstein bound of the observable universe."
      }
    }
  },
  {
    "id": "mmd-q232",
    "number": 232,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "2023–2026 LLMs: \"Stochastic Blockheads\" vs. World-Model Circuits",
    "sourceAnchor": "Block (1981); Bender et al. (2021); Li et al. / Olah / Nanda (2023–2025)",
    "stem": "How does Ned Block’s 1981 *Psychologism vs. Behaviorism* divide map directly onto 2023–2026 debates over Large Language Models (LLMs)?",
    "options": [
      "Blockhead proves LLMs cannot predict English tokens.",
      "Mechanistic interpretability proves LLMs use biological C-fibers.",
      "Skeptics argue next-token statistical training could act like a compressed, fuzzy **Blockhead** mimicking intelligent text via surface correlations without grounded reasoning; mechanistic interpretability researchers counter by probing weights (e.g., emergent Othello board representations, causal induction heads) to test whether LLMs construct genuine *internal algorithmic world-models* (Psychologism!).",
      "Both sides agree that passing a 5-minute chatbot test proves full human consciousness."
    ],
    "correctIndex": 2,
    "correctExplanation": "Incredible historical continuity! In 1981 Block warned: *do not trust fluent conversation alone*—open the black box and inspect *how* the outputs are computed! Today’s entire field of **Mechanistic Interpretability** (finding linear truth/world-state representations, induction heads, and sparse feature circuits inside LLMs) is literally an empirical test of whether Transformers are mere statistical *Blockheads* or genuine *psychologistic* reasoners!",
    "teachingTakeaway": "1981 Blockhead → 2020s \"Stochastic Parrot\" vs. Mechanistic Interpretability probing internal world-models!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Reversed Premise",
        "whyTempting": "Nonsense.",
        "refutation": "Blockhead *grants* fluent conversational output and argues it *still* isn’t enough for intelligence!"
      },
      "1": {
        "trapName": "Absurd Biology",
        "whyTempting": "Nonsense.",
        "refutation": "LLMs run on GPUs/TPUs."
      },
      "3": {
        "trapName": "Naive Turing-Test Fallacy",
        "whyTempting": "Media hype.",
        "refutation": "Blockhead explicitly *destroyed* naive Turing-test equivalence."
      }
    }
  },
  {
    "id": "mmd-q233",
    "number": 233,
    "tier": "Basic",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Why Russellian Monists Reject Pure Structuralism",
    "sourceAnchor": "Bertrand Russell, The Analysis of Matter (1927); Galen Strawson (2006)",
    "stem": "What gap in fundamental physics motivates **Russellian Monism**?",
    "options": [
      "Physics describes fundamental entities strictly by their *extrinsic mathematical relations and causal dispositions* (how mass/charge affect other particles), saying nothing about their *intrinsic categorical nature (quiddities)*—creating an opening where consciousness or proto-experience fits without contradicting physics.",
      "Physics refuses to use mathematics when describing gravity.",
      "Physics has already measured the exact density of immaterial souls.",
      "Physics proves that physical objects have no causal dispositions."
    ],
    "correctIndex": 0,
    "correctExplanation": "Arthur Eddington and Bertrand Russell (1927) famously observed: \"Physics is mathematical not because we know so much about the physical world, but because we know so little—we know only its mathematical *structure*!\" Russellian Monism slots phenomenal/proto-phenomenal reality into the *intrinsic categorical ground* underlying that mathematical structure.",
    "teachingTakeaway": "Physics = *relational structure* (what matter does); Quiddities = *intrinsic being* (what matter is in itself).",
    "distractorAnalysis": {
      "1": {
        "trapName": "Opposite Claim",
        "whyTempting": "Nonsense.",
        "refutation": "Physics is overwhelmingly mathematical."
      },
      "2": {
        "trapName": "Absurdity",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Inverted Thesis",
        "whyTempting": "Backwards.",
        "refutation": "Causal dispositions are precisely *what* physics describes."
      }
    }
  },
  {
    "id": "mmd-q234",
    "number": 234,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Galen Strawson’s Anti-Emergence Argument for Panpsychism",
    "sourceAnchor": "Galen Strawson, \"Realistic Monism: Why Physicalism Entails Panpsychism\" (JCS, 2006)",
    "stem": "In his provocative 2006 paper *\"Realistic Monism\"*, why does Galen Strawson argue that any honest physicalist who refuses to deny consciousness must reject \"brute emergence\" and embrace **Panpsychism**?",
    "options": [
      "Because genuine *brute/radical emergence* of full experiential reality from wholly non-experiential physical matter is completely unintelligible (like squeezing liquid water out of pure abstract numbers or extension out of non-extended points)—so experientiality must already exist constitutively in the fundamental physical building blocks.",
      "Because Strawson defends Cartesian substance dualism.",
      "Because Strawson embraces Illusionism, claiming experience does not exist.",
      "Because Galen Strawson proved that rocks write poetry."
    ],
    "correctIndex": 0,
    "correctExplanation": "Strawson’s razor: (1) Experience undeniably exists (\"denying it is the silliest claim ever made\"). (2) You can get liquidity from H2O molecules *intelligibly* via micro-spatial motion—both are spatial/structural! By contrast, squeezing *experience* out of 100% *non-experiential* dead dust requires magical brute emergence (*ex nihilo*). Therefore, real physicalists (\"realistic monists\") must accept fundamental matter itself carries micro-experientiality!",
    "teachingTakeaway": "Strawson’s Anti-Magic Rule: Structural features emerge from structural parts; *experientiality* can’t pop magically out of wholly dead non-experiential parts!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Dualist Misread",
        "whyTempting": "Anti-materialist tone.",
        "refutation": "Strawson calls himself a *monist* and \"real physicalist\" (redefining physical matter to include experientiality)!"
      },
      "2": {
        "trapName": "Total Opposite",
        "whyTempting": "Mixes Dennett/Frankish.",
        "refutation": "Strawson is Illusionism’s fiercest critic!"
      },
      "3": {
        "trapName": "Caricature",
        "whyTempting": "Mocks panpsychism.",
        "refutation": "Strawson explicitly distinguishes basic micro-experience from rock poetry or human cognition."
      }
    }
  },
  {
    "id": "mmd-q235",
    "number": 235,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Howell’s \"Quiddity-Swap\" Epiphenomenalism Objection to Russellian Monism",
    "sourceAnchor": "Robert J. Howell, \"The Russellian Monist’s Problems with Mental Causation\" (Philosophical Quarterly, 2015)",
    "stem": "How does Robert J. Howell (2015) argue that Russellian Monism accidentally collapses back into **Epiphenomenalism**?",
    "options": [
      "Because Howell endorsed Leibniz’s Pre-Established Harmony.",
      "Because Russellian monists deny consciousness exists.",
      "If physical laws and causal dispositions depend purely on structural-mathematical roles that could equally be realized by *non-phenomenal* or *swapped* quiddities (so the *phenomenal character* of the quiddity isn’t what dictates physical push-and-pull), then the phenomenal aspect itself stays causally idle behind the physics!",
      "Because Howell proved physics contains no categorical grounds at all."
    ],
    "correctIndex": 2,
    "correctExplanation": "Howell’s sharp surgical strike on Russellian Monism! Ask: \"Does an electron repel another electron *because* its quiddity feels like micro-ouch vs. micro-tickle?\" Under standard Quidditism, two worlds can swap quiddities (`Q1 ↔ Q2`) while keeping the *exact same physics equations* (`F = k q1 q2 / r²`)! If swapping phenomenal feels changes *zero physical behavior*, then *phenomenality as such* is epiphenomenal—unless dispositions are *essentially* grounded in phenomenal character (e.g., Hedda Hassel Mørch’s *Phenomenal Powers* view)!",
    "teachingTakeaway": "Howell’s trap: If you can swap phenomenal quiddities without changing physical laws, consciousness is still riding as an *epiphenomenal passenger* on the physics!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Wrong Era",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "1": {
        "trapName": "Absurdity",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Overstatement",
        "whyTempting": "Pure dispositionalists claim this.",
        "refutation": "Howell’s 2015 argument specifically grants Russellian monism’s structure/quiddity split to expose its *internal* causal dilemma."
      }
    }
  },
  {
    "id": "mmd-q236",
    "number": 236,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Mørch’s \"Phenomenal Powers\" Reply to Howell",
    "sourceAnchor": "Hedda Hassel Mørch, \"Is the Integrated Information Theory of Consciousness Compatible with Russellian Panpsychism?\" / \"Phenomenal Powers\" (2018)",
    "stem": "How do **Phenomenal Powers Russellian Monists** (e.g., Hedda Hassel Mørch, Philip Goff) block Howell’s quiddity-swap epiphenomenalism threat?",
    "options": [
      "By accepting epiphenomenalism gladly.",
      "By adopting **Dispositional Essentialism for Phenomenal Quiddities**: phenomenal qualities aren’t inert paint pasted behind physical dispositions; rather, *being painful or phenomenally structured IS intrinsically what grounds/necessitates specific causal powers*—so you cannot swap phenomenal character without altering physics!",
      "By denying that physical particles exert any causal forces.",
      "By returning to Cartesian unextended souls in the pineal gland."
    ],
    "correctIndex": 1,
    "correctExplanation": "To defeat Howell, Mørch rejects *Humean categoricalism* (\"inert quiddity + external arbitrary law\")! On *Phenomenal Powers*, a pain-like phenomenal quality *intrinsically necessitates* avoidance tendencies, or fundamental micro-phenomenal qualities *intrinsically carry* their physical causal dispositions—just as Russellianism wanted! (Critics counter: if *physical* dispositions are already fully fixed mathematically, does the phenomenal aspect really add non-redundant explanatory necessity?)",
    "teachingTakeaway": "Humean Quiddity (inert feel + arbitrary physics law) → Howell’s Epiphenomenalism! Phenomenal Powers (feel *necessitates* causal power) → Mørch’s rescue!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Surrender",
        "whyTempting": "Some dualists do.",
        "refutation": "Mørch explicitly builds Phenomenal Powers to *defeat* epiphenomenalism."
      },
      "2": {
        "trapName": "Occasionalist Error",
        "whyTempting": "Random.",
        "refutation": "Phenomenal powers affirms real causal powers in physics."
      },
      "3": {
        "trapName": "Cartesian Drift",
        "whyTempting": "Random.",
        "refutation": "Russellian monists reject Cartesian dualism."
      }
    }
  },
  {
    "id": "mmd-q237",
    "number": 237,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Sam Coleman’s Subject-Summing Argument & Panqualityism",
    "sourceAnchor": "Sam Coleman, \"The Real Combination Problem\" (Erkenntnis, 2014)",
    "stem": "Why does Sam Coleman (2014) argue that **Subject-Summing** is uniquely fatal to *subject-panpsychism*—and how does his **Panqualityism** try to solve it?",
    "options": [
      "Coleman denies that qualitative redness exists anywhere in nature.",
      "Coleman replaces panpsychism with Descartes’ Divisibility Argument.",
      "Coleman argues a *subject* is essentially a bounded, private point of view that *excludes* other perspectives—so micro-subjects can never constitutively fuse into a macro-subject; replacing micro-subjects with *unexperienced phenomenal qualities (panqualityism)* lets qualities combine structurally until global functional awareness turns them into a conscious subject!",
      "Coleman proves electrons are conscious subjects that vote democratically."
    ],
    "correctIndex": 2,
    "correctExplanation": "Coleman’s 2014 *Erkenntnis* classic: why can’t 100 micro-subjects blend? Because a *point of view* is defined by exclusion (\"mine vs. not-mine\"); fusing two points of view literally *destroys* their boundaries rather than adding them! Drop micro-*subjects*, keep *unsensed qualities* (*panqualityism*), and let brain architecture bind those qualities into an aware macro-subject! (Chalmers’ reply: doesn’t getting *awareness/subjecthood* out of *unsensed* qualities re-open a mini-Hard Problem?)",
    "teachingTakeaway": "Subjects resist summing because perspectives are *mutually exclusive*; **Panqualityism** keeps micro-qualities without micro-subjects!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Illusionist Flip",
        "whyTempting": "Opposite.",
        "refutation": "Panqualityism places *qualities* at the very foundation of reality!"
      },
      "1": {
        "trapName": "Cartesian Mix-up",
        "whyTempting": "Random.",
        "refutation": "Coleman works within Russellian monism."
      },
      "3": {
        "trapName": "Joke Caricature",
        "whyTempting": "Silly.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q238",
    "number": 238,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Goff’s \"Phenomenal Bonding\" Solution",
    "sourceAnchor": "Philip Goff, Consciousness and Fundamental Reality (2017), Ch. 7",
    "stem": "What is Philip Goff’s **\"Phenomenal Bonding\"** hypothesis for answering the Subject-Summing Combination Problem?",
    "options": [
      "Gluing neurons together with synthetic collagen.",
      "Reducing phenomenal bonding to Turing-machine lookup tables.",
      "Positing a real, fundamental (currently physics-invisible) *co-consciousness / bonding relation* linking micro-subjects inside brains such that whenever micro-subjects stand in that bonding relation, they *metaphysically necessitate* a single unified macro-subject.",
      "Eliminating macro-subjects as Dennettian illusions."
    ],
    "correctIndex": 2,
    "correctExplanation": "Why do 100 people in an elevator NOT form a super-mind? Because they lack the special **phenomenal bonding relation**! Goff conjectures that physics’ spatial/entanglement relations might correspond intrinsically to a *phenomenal bonding relation*—when micro-subjects bond via that relation inside a cortex, a unified macro-subject necessarily results. (Critics object: invoking an *unknown magic glue* looks suspiciously like renaming the Combination mystery!)",
    "teachingTakeaway": "Phenomenal Bonding = conjecturing an intrinsic *relational glue* among micro-subjects (critics ask: isn’t \"magic glue\" just mystery-renaming?).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Literal Glue Joke",
        "whyTempting": "Wordplay on \"bonding\".",
        "refutation": "False."
      },
      "1": {
        "trapName": "Functionalism Error",
        "whyTempting": "Random.",
        "refutation": "Goff rejects functionalism."
      },
      "3": {
        "trapName": "Illusionist Flip",
        "whyTempting": "Random.",
        "refutation": "Goff is a fierce anti-illusionist."
      }
    }
  },
  {
    "id": "mmd-q239",
    "number": 239,
    "tier": "Basic",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Multiple Realizability vs. Type Identity Check",
    "sourceAnchor": "Putnam (1967); Fodor (1974)",
    "stem": "Why was Putnam’s **octopus pain** example originally seen as a decisive blow against *Type Identity Theory* (\"Pain = Mammalian C-fiber firing\")?",
    "options": [
      "Because octopuses can arguably feel pain (displaying nociception, wound-guarding, analgesic preference) despite lacking mammalian C-fibers and neocortex—showing \"pain\" cannot be identical to a uniquely mammalian neural structure.",
      "Because Type Identity Theory denied mammals feel pain.",
      "Because octopuses are made of silicon transistors.",
      "Because octopuses actually possess human C-fibers inside all eight tentacles."
    ],
    "correctIndex": 0,
    "correctExplanation": "If \"Pain = C-fiber firing\" were a universal identity (like \"Water = H2O\"), then finding a creature with zero mammalian C-fibers yet genuine pain sensitivity is just as impossible as finding pure H2O without hydrogen! Putnam pointed to cephalopods (octopuses) and hypothetical aliens to show biological chauvinism kills naive Type Identity.",
    "teachingTakeaway": "Octopuses feel pain without mammalian C-fibers → Pain ≠ C-fiber firing!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Opposite Claim",
        "whyTempting": "Nonsense.",
        "refutation": "Type Identity obviously holds mammals feel pain."
      },
      "2": {
        "trapName": "Sci-Fi Error",
        "whyTempting": "Mixes AI.",
        "refutation": "Octopuses are carbon-based mollusks."
      },
      "3": {
        "trapName": "Biological Falsehood",
        "whyTempting": "Quick dodge.",
        "refutation": "Cephalopods evolved nervous systems independently (~500+ million years diverged from vertebrates) with totally different neural architectures."
      }
    }
  },
  {
    "id": "mmd-q240",
    "number": 240,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Polger & Shapiro on Rewired Ferret Visual Cortex (Sur et al.)",
    "sourceAnchor": "Mriganka Sur et al. (2000); Polger & Shapiro (2016), Ch. 5",
    "stem": "When neuroscientist Mriganka Sur redirected ferret retinal inputs into auditory cortex (A1), A1 developed orientation-selective ocular columns supporting rudimentary vision. Why do Polger & Shapiro argue this famous experiment does *NOT* cleanly establish Multiple Realizability?",
    "options": [
      "Because Sur et al.’s ferrets could speak English fluently.",
      "Because (1) A1 shares *generic mammalian six-layered neocortical canonical circuitry* with V1 (so at the relevant mechanistic grain, it is the *same* plastic cortical mechanism rather than radically different kinds), AND (2) the rewired ferrets suffer severely degraded spatial visual acuity compared to normal V1 (different function!).",
      "Because auditory cortex is located inside the pineal gland.",
      "Because ferrets are totally blind naturally."
    ],
    "correctIndex": 1,
    "correctExplanation": "Polger & Shapiro’s sharpest neuroscientific case study! Textbook philosophy cited Sur’s ferrets as proof that \"auditory cortex realizes vision just like V1!\" Polger & Shapiro inspected the actual neuroscience papers: (a) A1 and V1 aren’t alien mechanisms—they are both 6-layered neocortex sharing developmental plasticity mechanisms; (b) rewired ferrets only discriminate coarse gratings at drastically reduced acuity (~1/2–1/3 normal V1!). Same cortical stuff OR inferior distinct visual function!",
    "teachingTakeaway": "Sur’s Rewired Ferrets under Polger–Shapiro’s Microscope: Same plastic neocortex + lower acuity ≠ strict MR of normal V1 vision!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Absurdity",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Anatomical Nonsense",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Biological Falsehood",
        "whyTempting": "Misstates experiment.",
        "refutation": "Normal ferrets see well; Sur surgically rewired neonatal thalamocortical pathways."
      }
    }
  },
  {
    "id": "mmd-q241",
    "number": 241,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Aizawa & Cao’s Rebuttal to Polger & Shapiro",
    "sourceAnchor": "Kenneth Aizawa (2018); Rosa Cao, \"Multiple Realizability and the Extended Mind / Neuroscience\" (2022)",
    "stem": "How do philosophers of neuroscience like Kenneth Aizawa and Rosa Cao push back against Polger & Shapiro’s *Official Recipe* critique of Multiple Realizability?",
    "options": [
      "They argue corkscrews and ferrets possess immortal Cartesian souls.",
      "They reject all empirical neuroscience for armchair analytic Ramsey sentences.",
      "They agree that Multiple Realizability never occurs anywhere in biology or computer science.",
      "They argue Polger & Shapiro enforce an overly rigid \"exact functional equivalence\" rule: in real neuroscience and AI, higher-level computational functions (e.g., edge extraction, predictive error minimization, value caching) generalize meaningfully across *mechanistically distinct* circuits *despite* minor acuity or latency variations—otherwise *no two human hearts* would share a biological function!"
    ],
    "correctIndex": 3,
    "correctExplanation": "Notice the vital tension! Polger & Shapiro say: \"Rewired ferrets have lower visual acuity, so *different function*!\" Aizawa & Cao reply: \"By that hyper-strict standard, my slightly nearsighted V1 and your 20/20 V1 wouldn’t share visual categorization either!\" Scientific abstraction naturally groups *family-level computational functions* across diverse hardware—making computational MR (especially comparing biological brains vs. deep neural networks!) scientifically indispensable!",
    "teachingTakeaway": "Polger–Shapiro Risk: Make \"same function\" too hyper-precise, and you break cross-individual generalizations even *inside* one species!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Dualist Joke",
        "whyTempting": "Silly.",
        "refutation": "False."
      },
      "1": {
        "trapName": "Methodological Inversion",
        "whyTempting": "Random.",
        "refutation": "Aizawa and Cao ground their arguments squarely in empirical neurobiology and ML."
      },
      "2": {
        "trapName": "Position Flip",
        "whyTempting": "Describes Polger & Shapiro’s leanings.",
        "refutation": "Aizawa and Cao explicitly *defend* MR against Polger & Shapiro."
      }
    }
  },
  {
    "id": "mmd-q242",
    "number": 242,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Chalmers’ Counterfactual Condition for Computation",
    "sourceAnchor": "David Chalmers, \"Does a Rock Implement Every Finite-State Automaton?\" (Synthese, 1996) & (2011)",
    "stem": "How did Putnam (1988) and Searle (1990) try to trivialize Computational Functionalism (\"even a rock or wall computes Wordstar!\"), and what structural condition in Chalmers (1996/2011) stops rocks from implementing minds?",
    "options": [
      "Putnam/Searle mapped arbitrary actual micro-states onto automaton states; Chalmers requires **combinatorial state structure + reliable counterfactual causal transitions** (if internal sub-state component C_1 had received counterfactual input X, it *would* have driven C_2 reliably according to the state-transition graph)—which a passive lump of granite totally lacks.",
      "Chalmers argued rocks actually DO implement human consciousness via panpsychism.",
      "Chalmers replied that only biological carbon molecules can represent binary 0 and 1.",
      "Chalmers conceded Wordstar runs effortlessly on brick walls."
    ],
    "correctIndex": 0,
    "correctExplanation": "A brilliant distinction in foundations of AI and CogSci! Suppose a rock sits on a desk for 5 seconds and happens to go through physical micro-states P1 → P2 → P3. You can label P1=\"A\", P2=\"B\", P3=\"C\" and claim it ran a 3-step program! Chalmers showed real computation requires **combinatorial state architecture** (separate causal registers/components) obeying **counterfactual conditionals** across inputs—a rock has zero internal counterfactual machinery to switch cleanly across arbitrary machine-table branches!",
    "teachingTakeaway": "Post-hoc labeling of *actual* physics ≠ Computation! Real implementation needs **combinatorial sub-states + counterfactual causal transitions**.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Panpsychism Mix-up",
        "whyTempting": "Chalmers takes panpsychism seriously!",
        "refutation": "Panpsychism is about fundamental intrinsic *quiddities*, NOT claiming granite runs cognitive algorithms."
      },
      "2": {
        "trapName": "Carbon Chauvinism Error",
        "whyTempting": "Opposite of Chalmers.",
        "refutation": "Chalmers explicitly allows silicon CPUs to implement computations."
      },
      "3": {
        "trapName": "Surrender",
        "whyTempting": "Searle’s caricature.",
        "refutation": "Chalmers’ paper is specifically written to *refute* Searle’s wall-implements-Wordstar claim!"
      }
    }
  },
  {
    "id": "mmd-q243",
    "number": 243,
    "tier": "Basic",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Teleofunctionalism vs. Machine Functionalism",
    "sourceAnchor": "Ruth Millikan (1984); William Lycan (1987)",
    "stem": "How does **Teleological Functionalism (Teleofunctionalism)** improve upon simple causal-role functionalism when defining biological organs or mental states?",
    "options": [
      "By claiming human minds were constructed by ancient Martians.",
      "By dropping internal states completely in favor of behaviorism.",
      "By defining functions exclusively via Cartesian pineal telepathy.",
      "By defining functional roles in terms of **what a state was naturally selected (evolved) to do**—so a broken heart or malfunctioning pain circuit still counts as a *heart* or *pain mechanism* even if current damage prevents it from playing its usual causal role."
    ],
    "correctIndex": 3,
    "correctExplanation": "Pure causal-role functionalism stumbles on *malfunction*: if a heart fails to pump blood due to a clot, is it no longer a heart? Teleofunctionalism (Lycan, Millikan) ties functional roles to **evolutionary proper function**—what the mechanism was selected to perform in ancestral populations!",
    "teachingTakeaway": "Causal-role asks \"what does it *actually* cause now?\"; Teleofunctionalism asks \"what was it *selected* to do?\" (explaining *malfunction*!).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Sci-Fi Absurdity",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "1": {
        "trapName": "Behaviorist Mix-up",
        "whyTempting": "Random.",
        "refutation": "Teleofunctionalism retains internal evolutionary mechanisms."
      },
      "2": {
        "trapName": "Pun on \"Tele-\"",
        "whyTempting": "Confuses \"teleology\" (purpose) with \"telepathy\".",
        "refutation": "*Telos* = biological end/purpose, not telepathy!"
      }
    }
  },
  {
    "id": "mmd-q244",
    "number": 244,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Shoemaker’s Reply to Absent Qualia (China Brain)",
    "sourceAnchor": "Sydney Shoemaker, \"Absent Qualia Are Impossible—A Reply to Block\" (Philosophical Review, 1981)",
    "stem": "How did Sydney Shoemaker (1981) argue that **Absent Qualia** (like Block’s China Brain having full human functional states with *zero* qualia) is actually incoherent?",
    "options": [
      "Shoemaker proved China’s population is too small to simulate one cortex.",
      "Shoemaker argued Inverted Spectrum is also impossible.",
      "Shoemaker endorsed Cartesian substance dualism.",
      "Shoemaker argued that if a system is *truly functionally identical* to us, it must possess our *introspective beliefs and qualitative self-knowledge mechanisms* (\"Wait, I feel bright painful agony right now!\"); claiming those introspective beliefs occur reliably *without* any qualia makes qualitative consciousness causally irrelevant to our own knowledge of qualia!"
    ],
    "correctIndex": 3,
    "correctExplanation": "Shoemaker’s brilliant 1981 boomerang! Compare *Inverted* vs. *Absent* qualia: if pain qualia can be *completely missing* inside a China Brain that still thoughtfully reflects \"Gosh, this throbbing headache feels horribly sharp!\", then qualia have ZERO functional role in producing our *own introspective judgments* about qualia (collapsing right back into epiphenomenalism!). By contrast, *Inverted* qualia leaves qualia causally active—just swapped!",
    "teachingTakeaway": "Shoemaker (1981): *Inverted* qualia can leave qualia causally relevant; *Absent* qualia forces *epiphenomenalism* (\"your thoughts about pain work fine with zero pain!\")!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Empirical Quibble",
        "whyTempting": "China has ~1.4B people vs. ~86B neurons.",
        "refutation": "Philosophical thought experiments easily grant ~86B operators; Shoemaker’s argument is conceptual."
      },
      "1": {
        "trapName": "False Claim",
        "whyTempting": "Conflates two papers.",
        "refutation": "Famously, Shoemaker argued *Inverted* qualia IS possible while *Absent* qualia is IMPOSSIBLE!"
      },
      "2": {
        "trapName": "Dualist Error",
        "whyTempting": "Random.",
        "refutation": "Shoemaker is a leading physicalist/functionalist."
      }
    }
  },
  {
    "id": "mmd-q245",
    "number": 245,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Block’s Reply to Shoemaker on Absent Qualia",
    "sourceAnchor": "Ned Block, \"Are Absent Qualia Impossible?\" (Philosophical Review, 1980)",
    "stem": "Wait—how did Ned Block reply to Shoemaker’s claim that Absent Qualia turns qualia into epiphenomenal irrelevancies?",
    "options": [
      "Block argued humans themselves have absent qualia.",
      "Block abandoned China Brain and embraced Type Identity for radios.",
      "Block replied that *biological human brains* use *phenomenal pain itself* to fill the functional pain-role (so qualia ARE causally active in *us*!), whereas a China Brain could fill that *same abstract causal role* via a non-phenomenal radio-relay substitute—just as two different fluids can turn the exact same waterwheel!",
      "Block conceded the China Brain feels intense agony."
    ],
    "correctIndex": 2,
    "correctExplanation": "Masterpiece of philosophical repartee! Block exposes Shoemaker’s hidden assumption: saying \"a radio-network fills causal role R without qualia\" does NOT mean *qualia are inert in humans*! Hydraulic pressure fills a valve role in Engine A while an electrical solenoid fills that *same* functional valve role in Engine B—meaning Engine A’s water pressure isn’t epiphenomenal just because Engine B runs without water!",
    "teachingTakeaway": "Block’s Waterwheel Reply: Two totally different things can play the same functional role—just because China Brain plays Role R without qualia doesn’t make qualia inert in humans!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Illusionist Flip",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "1": {
        "trapName": "Absurdity",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Surrender",
        "whyTempting": "Wrong side.",
        "refutation": "Block stands firm on Absent Qualia intuition."
      }
    }
  },
  {
    "id": "mmd-q246",
    "number": 246,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Lewis’s \"Mad Pain\" vs. Putnam’s Functionalism",
    "sourceAnchor": "David Lewis, \"Mad Pain and Martian Pain\" (1980)",
    "stem": "In Lewis’s thought experiment, why is the **Madman** (whose C-fibers fire upon minor injury, yet instead of wincing or seeking relief he crosses his legs, snaps his fingers, and thinks intently about mathematics) a counterexample to *strict Role Functionalism*?",
    "options": [
      "Because the Madman is an unconscious Blockhead lookup tree.",
      "Because the Madman proves mathematics is identical to pain.",
      "Because the Madman is made of silicon hydraulics.",
      "Because the Madman’s state lacks the standard behavioral outputs and relief-seeking role of pain—so pure Role Functionalism must falsely say the Madman isn’t in pain, whereas Lewis insists his C-fiber firing still feels agonizingly painful!"
    ],
    "correctIndex": 3,
    "correctExplanation": "Role Functionalism identifies pain strictly with *playing the standard input-output pain role*. The Madman has zero standard pain-outputs (he snaps his fingers and thinks math instead of groaning!), so pure Role Functionalism fails to credit him with pain—whereas Lewis’s **population-relative Realizer Functionalism** notes his brain state is the type that *normally* plays the pain role in *humans*, saving the Madman’s pain!",
    "teachingTakeaway": "Madman breaks strict Role Functionalism (wrong individual role, right human hardware); Martian breaks naive Type Identity (right role, alien hardware)!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Wrong Thought Experiment",
        "whyTempting": "Mixes Block 1981.",
        "refutation": "Unrelated to lookup trees."
      },
      "1": {
        "trapName": "Absurdity",
        "whyTempting": "Misreads the math detail.",
        "refutation": "Doing math is simply the bizarre *effect* caused by the Madman’s rewired pain!"
      },
      "2": {
        "trapName": "Martian Swap",
        "whyTempting": "Swaps the two characters in Lewis’s paper!",
        "refutation": "Hydraulics belongs to the *Martian*; C-fibers belong to the human *Madman*."
      }
    }
  },
  {
    "id": "mmd-q247",
    "number": 247,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Chalmers’ Three Sub-Problems of the Combination Problem",
    "sourceAnchor": "David Chalmers, \"The Combination Problem for Panpsychism\" (2016)",
    "stem": "Which three distinct challenges constitute David Chalmers’ (2016) taxonomy of the **Combination Problem** facing constitutive panpsychism?",
    "options": [
      "(1) Pineal Combination, (2) Causal Drainage, and (3) Hempel’s Dilemma.",
      "(1) Type Identity, (2) Token Identity, and (3) Anomalism.",
      "(1) **Subject Combination** (how micro-subjects sum into a single macro-subject); (2) **Quality Combination** (how a few micro-qualities generate our rich sensory palette); and (3) **Structural Combination** (how microphysical discrete structures map onto smooth, unified phenomenal space/fields).",
      "(1) Weak Supervenience, (2) Topic-Neutrality, and (3) Blockhead."
    ],
    "correctIndex": 2,
    "correctExplanation": "Chalmers (2016) showed panpsychists face *three* independent walls—not just one! Even if you somehow glued micro-subjects together (solving *Subject* Combination), how do spin-up/down quark qualities mix into the taste of dark chocolate (*Quality/Palette* Problem)? And why does your seamless 3D visual panorama look *nothing* like 86 billion grainy neurons (*Structural/Grain* Problem, originally Sellars’ Grain Problem)?",
    "teachingTakeaway": "Subject-Summing + Quality Palette + Structural Grain = Chalmers’ 3-headed Combination Monster!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Cross-Subfield Soup",
        "whyTempting": "Real suite terms.",
        "refutation": "Those belong to Dualism and Physicalism, not Chalmers’ 2016 Combination taxonomy."
      },
      "1": {
        "trapName": "Cross-Subfield Soup",
        "whyTempting": "Real suite terms.",
        "refutation": "Wrong problems."
      },
      "3": {
        "trapName": "Cross-Subfield Soup",
        "whyTempting": "Real suite terms.",
        "refutation": "Wrong problems."
      }
    }
  },
  {
    "id": "mmd-q248",
    "number": 248,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "The Grain Problem (Sellars → Lockwood → Chalmers)",
    "sourceAnchor": "Wilfrid Sellars (1963); Michael Lockwood (1993); David Chalmers (2016)",
    "stem": "What is the **Structural Combination (Grain) Problem** in Russellian Panpsychism?",
    "options": [
      "Whether brain neurons store literal wheat grains in the hippocampus.",
      "Whether Cartesian souls have microscopic spatial diameter.",
      "A homogeneous, continuous phenomenal expanse (like looking at a smooth pink ice cube or clear blue sky) seems structurally *mismatching* with a choppy, discrete collection of billions of scattered fundamental quantum excitations inside the visual cortex.",
      "Whether Polger & Shapiro match grain sizes on corkscrews."
    ],
    "correctIndex": 2,
    "correctExplanation": "Wilfrid Sellars (1963) originally raised the *Grain Problem* against Mind-Brain Identity Theory (\"how can a smooth continuous pink patch be a discontinuous lattice of firing molecules?\"). Chalmers (2016) turns Sellars’ Grain Problem right onto Constitutive Panpsychism: even if every quark/electron has a faint phenomenal blip, how do billions of grainy disconnected micro-blips constitute one *smooth, continuous, bounded* phenomenal field?",
    "teachingTakeaway": "Grain Problem: Discontinuous choppy micro-bits (physics) vs. smooth unified continuous experience (phenomenology)!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Literalism Joke",
        "whyTempting": "Wheat grain.",
        "refutation": "False."
      },
      "1": {
        "trapName": "Cartesian Drift",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Same Word, Different Concept",
        "whyTempting": "Polger–Shapiro *do* talk about \"grain-size matching\" for MR!",
        "refutation": "Polger–Shapiro’s *grain matching* concerns explanatory resolution levels for MR; Sellars/Chalmers’ *Grain Problem* concerns smooth phenomenal homogeneity vs. discrete micro-particles!"
      }
    }
  },
  {
    "id": "mmd-q249",
    "number": 249,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Constitutive vs. Non-Constitutive (Emergent) Panpsychism",
    "sourceAnchor": "David Chalmers (2015); Hedda Hassel Mørch (2018)",
    "stem": "Why do most contemporary panpsychists (Chalmers, Strawson, Goff) prefer **Constitutive** Panpsychism over **Emergent** Panpsychism—despite the Combination Problem?",
    "options": [
      "Because Emergent Panpsychism entails Logical Behaviorism.",
      "Because Constitutive Panpsychism avoids the Combination Problem completely.",
      "Because Emergent Panpsychism denies electrons exist.",
      "Because in *Emergent* Panpsychism, macro-consciousness emerges as a *brand-new non-constitutive causal entity* above fundamental physics—losing Russellian Monism’s killer advantage of respecting Physical Causal Closure and dodging Kim’s Exclusion Argument!"
    ],
    "correctIndex": 3,
    "correctExplanation": "Understand the tragic dilemma of panpsychism! Why invent micro-experiences in quarks in the first place? To build human consciousness *constitutively* out of intrinsic physical quiddities so consciousness never breaks Causal Closure! If you abandon constitution and say \"micro-experiences just *causally trigger* an emergent macro-subject\", you get *Emergent Dualism’s* exact Exclusion/Closure crisis all over again—so why even bother putting consciousness into quarks?!",
    "teachingTakeaway": "Emergent Panpsychism = worst of both worlds (weird micro-consciousness *AND* Kim’s Exclusion crisis!). Constitutive Panpsychism dodges Exclusion—at the cost of the Combination Problem.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Category Collapse",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "1": {
        "trapName": "Total Reversal",
        "whyTempting": "Wishes it did!",
        "refutation": "Constitutive Panpsychism is the *exact* view that faces the Combination Problem!"
      },
      "2": {
        "trapName": "Physics Nonsense",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q250",
    "number": 250,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Albahari’s Decombination Critique of Cosmopsychism",
    "sourceAnchor": "Miri Albahari, \"Perennial Idealism: A Mystical Solution to the Mind-Body Problem\" (2019); Goff (2017)",
    "stem": "How does the **Decombination (Individuation) Problem** threaten Priority Cosmopsychism (\"one fundamental cosmic subject grounds derivative human minds\")?",
    "options": [
      "Because cosmopsychism proves Blockhead passes the Turing Test.",
      "Because Priority Monism rejects quantum entanglement.",
      "Because cosmopsychism predicts the universe is smaller than a basketball.",
      "If the cosmos is *one unified conscious subject*, how can it simultaneously encompass millions of *mutually ignorant, private, conflicting human perspectives* (\"I know my pain and don’t know yours\") without either fracturing into separate subjects (re-opening Subject-Summing in reverse!) or turning human individuals into non-subjects?"
    ],
    "correctIndex": 3,
    "correctExplanation": "Miri Albahari and Sam Coleman hit Cosmopsychism with a mirror image of James’s Mind-Dust argument: a single conscious subject *by nature* unifies everything within its awareness! If the Cosmic Subject experiences both *my toothache* and *your bliss* simultaneously, how can those experiences sit inside *one* cosmic mind while being sealed off into *two mutually blind, autonomous finite subjects*?! (Motivating Goff’s shift toward \"non-subject/cosmopsychist\" neutral grounds or Albahari’s Advaita-inspired non-dual witness models.)",
    "teachingTakeaway": "Micro-panpsychism can’t glue small subjects together (*Combination*); Cosmopsychism can’t cleanly split one unified cosmic subject into private mutually ignorant minds (*Decombination*)!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Wrong Subfield",
        "whyTempting": "Random.",
        "refutation": "Unrelated."
      },
      "1": {
        "trapName": "Physics Flip",
        "whyTempting": "Opposite.",
        "refutation": "Schaffer literally uses quantum entanglement holism to *motivate* Priority Monism!"
      },
      "2": {
        "trapName": "Scale Nonsense",
        "whyTempting": "Joke.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q251",
    "number": 251,
    "tier": "Basic",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Why Functionalism Defeated Analytic Behaviorism",
    "sourceAnchor": "Putnam (1967); Block (1981)",
    "stem": "What central flaw in **Analytic/Logical Behaviorism** did Functionalism fix?",
    "options": [
      "Functionalism eliminated internal states entirely.",
      "Functionalism argued human muscles never move.",
      "Behaviorism accepted Cartesian immaterial souls while functionalism denied them.",
      "Behaviorism tried to translate every mental state directly into outward stimulus-response behavior dispositions (failing on Super-Spartans and circular belief-desire dependencies), whereas Functionalism restores **genuine internal causal states** mediating inputs, other internal states, and behavior."
    ],
    "correctIndex": 3,
    "correctExplanation": "Why couldn’t Behaviorism even define \"believing it is raining\"? Because believing it’s raining leads to carrying an umbrella *only if* you ALSO *desire* to stay dry and *believe* umbrellas block rain! You can’t translate one belief into behavior without citing *other inner mental states*—which is literally what Functionalism’s interconnected machine table / Ramsey sentence models!",
    "teachingTakeaway": "Behaviorism fails because beliefs don’t cause behavior solo—they interact with *other inner beliefs and desires* (Functionalism’s core network)!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Swapped Theories",
        "whyTempting": "Behaviorism eliminates inner causes.",
        "refutation": "Functionalism is defined *by* internal causal states."
      },
      "1": {
        "trapName": "Absurdity",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Total Flip",
        "whyTempting": "Nonsense.",
        "refutation": "Behaviorism was fiercely anti-Cartesian."
      }
    }
  },
  {
    "id": "mmd-q252",
    "number": 252,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Putnam’s Global-State Flaw in 1967 Machine Functionalism",
    "sourceAnchor": "Hilary Putnam, Representation and Reality (1988)",
    "stem": "Why did Putnam (1988) conclude that a classical **single-table Turing machine** is fundamentally the wrong formal model for human beliefs and pains?",
    "options": [
      "Because a classical Turing automaton occupies **one single total global state** at any instant—meaning two people who differ only in believing \"it’s Tuesday\" vs. \"it’s Wednesday\" (or feeling a mild itch alongside thinking about chess) would share *zero* identical global machine-table states!",
      "Because Turing machines cannot process English letters.",
      "Because humans have infinite physical brains.",
      "Because Putnam became a Cartesian substance dualist in 1988."
    ],
    "correctIndex": 0,
    "correctExplanation": "In a standard Turing machine table, your entire cognitive profile at instant t is packed into *one* monolithic global state `S_7482`. If you simultaneously have a pain, believe Paris is in France, and want coffee—while I have the *same* pain and *same* belief about Paris, yet want *tea*—we are in two *different* global machine states! Real cognitive functionalism therefore needs *compositional sub-states / modules* rather than one global state.",
    "teachingTakeaway": "Monolithic Turing machine = 1 total global state at a time → breaks overlapping simultaneous mental states!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Computational Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Turing machines encode any finite alphabet trivially."
      },
      "2": {
        "trapName": "Factual Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Brains are finite."
      },
      "3": {
        "trapName": "Historical Error",
        "whyTempting": "Random.",
        "refutation": "Putnam never adopted Cartesian substance dualism."
      }
    }
  },
  {
    "id": "mmd-q253",
    "number": 253,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Luke Roelofs’ \"Combining Minds\" (Phenomenal Blending)",
    "sourceAnchor": "Luke Roelofs, Combining Minds: How to Think about Composite Subjectivity (Oxford UP, 2019)",
    "stem": "In *Combining Minds* (2019), how does Luke Roelofs attempt to soften the *Subject-Summing Combination Problem* for constitutive panpsychism?",
    "options": [
      "By claiming split-brain patients prove Cartesian indivisibility.",
      "By rejecting panpsychism in favor of Eliminative Materialism.",
      "By challenging the assumption that subjects are hermetically sealed atomic boxes: drawing on *split-brain/associative blending*, Roelofs argues micro-experiences can share overlapping **phenomenal unity / confusion** so a composite whole’s consciousness is constituted directly by the *shared, unified* micro-experiences of its parts.",
      "By proving that electrons contain tiny vocal cords."
    ],
    "correctIndex": 2,
    "correctExplanation": "Roelofs (2019) attacks the *anti-combination intuition* directly: why do we think \"my experiences and yours can’t combine\"? Because in daily life, human skulls lack direct phenomenal-sharing wires! If fundamental micro-subjects can stand in *direct structural-phenomenal sharing* (\"phenomenal confusion/blending\" where individual micro-details blur into a macroscopic whole’s phenomenal field), composite subjectivity becomes intelligible without brute emergence.",
    "teachingTakeaway": "Roelofs (2019): Don’t model micro-subjects as locked strangers in an elevator—model them as *overlapping phenomenal constituents*!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Inverted Split-Brain",
        "whyTempting": "Mixes Descartes.",
        "refutation": "Split brains show *composite/divisible* unity, undermining Cartesian indivisibility."
      },
      "1": {
        "trapName": "Opposite View",
        "whyTempting": "Random.",
        "refutation": "Roelofs defends constitutive panpsychism."
      },
      "3": {
        "trapName": "Caricature",
        "whyTempting": "Joke.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q254",
    "number": 254,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Block’s \"Chinese Gym\" vs. \"China Brain\"",
    "sourceAnchor": "Ned Block (1978); John Searle (1990)",
    "stem": "How do **Ned Block’s China Brain (1978)** and **John Searle’s Chinese Gym (1990)** mirror each other across classical vs. connectionist cognitive science?",
    "options": [
      "Block’s China Brain replaced *classical brain-neuron/functional nodes* with radio-linked citizens to argue functional isomorphism lacks *qualia*; Searle’s Chinese Gym replaced *connectionist neural-network nodes* with people passing slips in a gym to argue parallel distributed processing still lacks *semantic understanding*!",
      "Both argued that gymnasiums feel intense pain during exercise.",
      "Block’s China Brain endorsed Strong AI, while Searle’s Chinese Gym endorsed Behaviorism.",
      "Chinese Gym proved Lookup Tables understand Mandarin."
    ],
    "correctIndex": 0,
    "correctExplanation": "Fun parallel! When connectionists answered Searle’s original 1980 single-rulebook Chinese Room by saying \"Real brains are *parallel neural networks*, not single serial CPU rulebooks!\", Searle (1990) immediately built the **Chinese Gym** (borrowing Block’s homuncular-crowd architecture!): fill a gym with people passing weights and firing signals like a parallel neural network—still zero Mandarin comprehension!",
    "teachingTakeaway": "Block 1978 (crowd mimicking functional wiring → no qualia) inspired Searle 1990 (crowd mimicking connectionist net → no semantics)!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism Joke",
        "whyTempting": "Silly.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Inverted Theses",
        "whyTempting": "Nonsense.",
        "refutation": "Both Block 1978 and Searle 1990 critique functional/computational sufficiency."
      },
      "3": {
        "trapName": "Opposite Conclusion",
        "whyTempting": "Random.",
        "refutation": "Chinese Gym argues the exact opposite."
      }
    }
  },
  {
    "id": "mmd-q255",
    "number": 255,
    "tier": "Basic",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Substrate Independence Core Idea",
    "sourceAnchor": "Putnam (1967); Bostrom (2003); Butlin, Long, Bengio et al. (2023)",
    "stem": "What does **Substrate Independence** assert in Functionalism and Philosophy of AI?",
    "options": [
      "What matters for mentality (and, on strong computational functionalism, consciousness) is the *causal/computational organization* of information processing—not whether the physical medium is wet carbon neurons, silicon transistors, or hydraulic valves.",
      "Minds require zero physical substrate at all and float as pure ghosts.",
      "Only silicon chips—never biological brains—can implement computations.",
      "Every physical object has identical mental states regardless of organization."
    ],
    "correctIndex": 0,
    "correctExplanation": "Substrate independence does *not* mean \"no physical hardware needed!\" (That would be Cartesian disembodiment.) It means *no specific chemical element (like carbon)* is privileged, provided an alternative physical medium implements the requisite causal-computational organization.",
    "teachingTakeaway": "Substrate Independence = \"Must run on *some* physical hardware, doesn’t have to be *meat* hardware!\"",
    "distractorAnalysis": {
      "1": {
        "trapName": "Disembodiment Trap",
        "whyTempting": "Misreads \"independence\".",
        "refutation": "Functionalism is physicalist-friendly: mental states must be *realized* in physical substrates."
      },
      "2": {
        "trapName": "Silicon Chauvinism",
        "whyTempting": "Absurd.",
        "refutation": "Brains obviously implement computations too."
      },
      "3": {
        "trapName": "Trivialism Error",
        "whyTempting": "Rocks.",
        "refutation": "Organization determines mentality, not bare existence."
      }
    }
  },
  {
    "id": "mmd-q256",
    "number": 256,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "2023 Butlin–Long–Bengio Report vs. Biological Naturalism",
    "sourceAnchor": "Patrick Butlin, Robert Long, Yoshua Bengio et al., \"Consciousness in Artificial Intelligence\" (arXiv, 2023); Anil Seth (2021)",
    "stem": "In the landmark 2023 Butlin–Long–Bengio report assessing AI consciousness indicators, why do the authors explicitly flag **Computational Functionalism** as an *unproven working hypothesis* rather than established fact?",
    "options": [
      "Because Bengio concluded only Cartesian pineal glands create consciousness.",
      "Because functionalism forbids recurrent neural feedback loops.",
      "Because if **Biological Naturalism / Substrate-Dependent** theories (e.g., Searle, Block, Anil Seth’s metabolic autopoiesis) are true—or if computational functionalism falls to China-Brain Absent Qualia—then even an AI passing every Global Workspace and Recurrent Processing functional indicator in silicon might remain completely unconscious!",
      "Because 2023 Transformers already failed every computational test."
    ],
    "correctIndex": 2,
    "correctExplanation": "Butlin, Long, Bengio, Chalmers et al. (2023) demonstrate exemplary philosophical rigor: they derive 14 neuro-computational indicator properties (Recurrent Processing, Global Workspace, Higher-Order monitoring, Agency/Embodiment) *conditional on Computational Functionalism*—while explicitly acknowledging that *if* consciousness depends intrinsically on biological metabolism, wetware neuromodulation, or non-computational phenomenal quiddities (Block / Seth / Searle), silicon indicator satisfaction won’t guarantee qualia!",
    "teachingTakeaway": "Contemporary AI consciousness evaluation splits cleanly along Suite 01’s exact fault line: Computational Functionalism (indicators suffice!) vs. Biological/Phenomenal Realism (substrate matters!).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Dualist Fabrication",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "1": {
        "trapName": "Technical Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Recurrent Processing Theory is literally one of their primary functionalist indicator sources!"
      },
      "3": {
        "trapName": "Factual Misreading",
        "whyTempting": "LLMs lack several indicators (like persistent global workspace & recurrence).",
        "refutation": "That empirical lack isn’t why *Computational Functionalism itself* is flagged as a contested metaphysical assumption."
      }
    }
  },
  {
    "id": "mmd-q257",
    "number": 257,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Chauvinism of Type Identity vs. Liberalism of Functionalism",
    "sourceAnchor": "Putnam (1967); Block (1978)",
    "stem": "Why does Ned Block classify *Mind-Brain Type Identity Theory* as **chauvinistic**, and *Analytic Functionalism* as **liberal**?",
    "options": [
      "Type Identity over-attributes minds to rocks, while Functionalism excludes humans.",
      "Both terms refer strictly to political ideologies in the 1960s.",
      "Chauvinism means accepting multiple realizability; Liberalism means rejecting it.",
      "Type Identity *under-attributes* minds by barring silicon AIs or alien cephalopods lacking human C-fibers (chauvinism); Analytic Functionalism *over-attributes* minds by counting slow radio-linked China-Brain crowds satisfying coarse folk causal roles (liberalism)."
    ],
    "correctIndex": 3,
    "correctExplanation": "Block’s classic two-sided target practice: Chauvinism = excluding creatures that genuinely *have* minds (alien/octopus pain excluded by \"C-fiber\" chauvinism). Liberalism = including systems that plausibly *lack* conscious minds (China Brain included by functionalism).",
    "teachingTakeaway": "Type Identity risks **Chauvinism** (too narrow); Analytic Functionalism risks **Liberalism** (too broad).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Reversed",
        "whyTempting": "Swaps the two biases.",
        "refutation": "Completely backward."
      },
      "1": {
        "trapName": "Everyday Literalism",
        "whyTempting": "Non-technical usage.",
        "refutation": "In philosophy of mind, these are Block’s precise diagnostic terms for mind-attribution errors."
      },
      "2": {
        "trapName": "Swapped Meanings",
        "whyTempting": "Mix-up.",
        "refutation": "Rejecting MR leads to chauvinism; wide-open MR leads to liberalism."
      }
    }
  },
  {
    "id": "mmd-q258",
    "number": 258,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Polger & Shapiro’s Official Recipe Clause (iv): Intraspecific Variation",
    "sourceAnchor": "Polger & Shapiro, The Multiple Realization Book (2016), Ch. 2",
    "stem": "Why do Polger & Shapiro require Clause (iv)—that lower-level differences between A and B must **exceed typical variation within a single realization kind**—before claiming Multiple Realizability?",
    "options": [
      "Because Clause (iv) proves all human brains are atom-for-atom clones.",
      "Because Clause (iv) requires different species to share identical DNA.",
      "Because intraspecific variation means evolution never happens.",
      "Because no two biological organisms (or factory chips) are atom-for-atom identical—my amygdala has slightly different neuron counts and folding than yours; calling ordinary individual differences within one species \"Multiple Realizability\" would trivialize MR into meaninglessness."
    ],
    "correctIndex": 3,
    "correctExplanation": "If two human brains differing by 0.3% in cortical thickness or minor dendritic branching counted as \"multiple realizations of vision\", then *every person on Earth* multiply realizes vision differently from every other person—and Type Identity becomes trivially false before neuroscience even starts! Clause (iv) separates *normal variation within one kind* from genuinely distinct *kinds of mechanisms*.",
    "teachingTakeaway": "Individual noise/variation inside one mechanism-kind (two slightly different steel corkscrews or two human V1s) ≠ Multiple Realization!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Empirical Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Human brains show wide individual anatomical variation."
      },
      "1": {
        "trapName": "Opposite Claim",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Biology Error",
        "whyTempting": "Misreads variation.",
        "refutation": "Evolution thrives on intraspecific variation."
      }
    }
  },
  {
    "id": "mmd-q259",
    "number": 259,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Papineau’s \"Explanatory Gap Symmetry\" Against Goff’s Panpsychism",
    "sourceAnchor": "David Papineau, \"The Problem of Consciousness\" / Review of Philip Goff (2020)",
    "stem": "How does physicalist David Papineau turn Philip Goff’s anti-physicalist Conceivability Argument into a **symmetrical boomerang** against Constitutive Panpsychism?",
    "options": [
      "Papineau uses Descartes’ pineal gland to defend panpsychism.",
      "Papineau argues Goff secretly endorses Logical Behaviorism.",
      "Goff infers physicalism fails because we can conceive physical structure without consciousness (Zombies); Papineau points out we can *equally cleanly conceive* billions of micro-conscious particles arranged like a brain *without* any single unified macro-consciousness (the Subject-Summing gap)—so if a conceivability gap refutes Physicalism, it equally refutes Constitutive Panpsychism!",
      "Papineau proves micro-particles have zero mass."
    ],
    "correctIndex": 2,
    "correctExplanation": "Razor-sharp dialectic! Goff argues: \"Physicalism leaves an unintelligible gap between microphysics and macro-experience—you can’t see *why* atoms feel like red!\" Papineau strikes right back: \"Constitutive Panpsychism leaves an equally unintelligible gap between 10^27 micro-subjects and *one unified macro-subject*—you can conceive micro-subjects arranged like a cortex with zero unified human perspective! Why call *my* gap fatal and *yours* merely a puzzle to solve later?\"",
    "teachingTakeaway": "Papineau’s Symmetry Boomerang: Zombie Conceivability Gap (vs. Physicalism) ≡ Combination Conceivability Gap (vs. Constitutive Panpsychism)!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Total Scramble",
        "whyTempting": "Random.",
        "refutation": "Papineau is a staunch physicalist."
      },
      "1": {
        "trapName": "Position Flip",
        "whyTempting": "Nonsense.",
        "refutation": "Goff rejects behaviorism completely."
      },
      "3": {
        "trapName": "Physics Nonsense",
        "whyTempting": "Joke.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q260",
    "number": 260,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Putnam’s Causal-Role vs. Behaviorism Comparison",
    "sourceAnchor": "Putnam (1967); Block (1978)",
    "stem": "Suppose two systems receive the exact same sensory input (\"light turns red\") and produce the exact same outward behavior (\"presses brake\"), yet System 1 acts via an internal fear-and-caution functional loop while System 2 runs a hardwired reflex arc with zero belief-desire states. Which theory distinguishes System 1 from System 2?",
    "options": [
      "Analytic Behaviorism distinguishes them cleanly while Functionalism equates them.",
      "Functionalism (distinguishes them via differing *internal causal-transition organizations*), whereas pure Input-Output Behaviorism treats them as equivalent.",
      "Only Cartesian occasionalism can distinguish them.",
      "Neither Behaviorism nor Functionalism cares about internal state transitions."
    ],
    "correctIndex": 1,
    "correctExplanation": "Behaviorism only inspects external stimulus-to-response correlations (`Input → Output`), making System 1 and System 2 indistinguishable! Functionalism inspects the *entire internal state-transition graph* (`Input + S_i → S_j + Output`), separating rich belief-desire processing from blind reflex arcs (or Blockhead lookup tables).",
    "teachingTakeaway": "Same Input-Output, *different internal graph*: Behaviorism is blind to the difference; Functionalism sees it immediately!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Reversed Theories",
        "whyTempting": "Swaps them.",
        "refutation": "Backwards."
      },
      "2": {
        "trapName": "Dualist Detour",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Mischaracterization",
        "whyTempting": "Nonsense.",
        "refutation": "Internal state-to-state transitions are literally the core of Functionalism."
      }
    }
  },
  {
    "id": "mmd-q261",
    "number": 261,
    "tier": "Basic",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Panpsychism vs. Animism / Anthropomorphism",
    "sourceAnchor": "Galen Strawson (2006); Philip Goff (2019)",
    "stem": "Why do contemporary Russellian panpsychists (Strawson, Chalmers, Goff) reject the popular caricature: \"Panpsychists think electrons worry about their taxes or spoons feel sad when dropped\"?",
    "options": [
      "Because panpsychism attributes only unimaginably elementary, non-cognitive *micro-experientiality* to fundamental physical constituents (electrons/fields)—NOT complex human thoughts, emotions, or macro-objects like spoons (which are mere aggregates, not unified subjects).",
      "Because panpsychists claim spoons are actually Cartesian immaterial souls.",
      "Because panpsychists deny that humans have thoughts or sadness.",
      "Because panpsychists only apply consciousness to silicon laptops."
    ],
    "correctIndex": 0,
    "correctExplanation": "Two classic clarifications from Goff (2019, *Galileo’s Error*): (1) *Micro-experience ≠ human thought*: an electron doesn’t have beliefs, grammar, or anxiety—just minimal raw intrinsic feeling! (2) *Not every clump of atoms is a conscious subject*: a stone or spoon is a *mere aggregate* of micro-things, NOT a unified macro-subject (unlike an integrated brain!).",
    "teachingTakeaway": "Panpsychism ≠ \"Rocks think!\" Fundamental particles have faint elementary experience; *aggregates* like spoons aren’t unified subjects!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Cartesian Joke",
        "whyTempting": "Silly.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Eliminativist Mix-up",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Tech Restriction Error",
        "whyTempting": "Random.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q262",
    "number": 262,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Block’s \"Inverted Earth\" vs. \"Inverted Spectrum\"",
    "sourceAnchor": "Ned Block, \"Inverted Earth\" (Philosophical Perspectives, 1990)",
    "stem": "In Ned Block’s 1990 **Inverted Earth** thought experiment, a traveler has color-inverting lenses implanted and wakes up on a twin planet where *every physical color and color-word is inverted* (grass is red and called \"red\" there, wait—grass looks phenomenal red to him through the lenses while locals call it \"green\"!). What does Block use Inverted Earth to challenge?",
    "options": [
      "Inverted Earth proves Putnam’s Machine Functionalism is completely flaw-free.",
      "*Intentionalism / Representationalism* about qualia: over time, the traveler’s *representational content* (\"sky looks blue\" = represents sky’s actual inverted-Earth color) adapts to match Inverted Earth’s environment, yet his *phenomenal qualia* (what it feels like inside!) remain identical to before—splitting phenomenal character from externalist representational content!",
      "Inverted Earth proves colorblindness does not exist.",
      "Inverted Earth proves physicalism is identical to Cartesian occasionalism."
    ],
    "correctIndex": 1,
    "correctExplanation": "A brilliant follow-up to Inverted Spectrum! Representationalists (Harman, Dretske, Tye) tried to reduce qualia to *what external properties experiences represent*. Block’s *Inverted Earth* holds *internal phenomenal feel* constant while flipping *external wide representational content* (opposite of Twin-Earth’s \"different content, same brain\", applied directly to qualia!)—showing qualia aren’t exhausted by wide representational content!",
    "teachingTakeaway": "Inverted Spectrum = same functional/representational role, *different* qualia. Inverted Earth = *different* external representational content, *same* qualia!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Total Flip",
        "whyTempting": "Nonsense.",
        "refutation": "Block is functionalism’s most famous critic!"
      },
      "2": {
        "trapName": "Empirical Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Dualist Scramble",
        "whyTempting": "Random.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q263",
    "number": 263,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Chalmers’ \"Organizational Invariance\" Principle (Dancing & Fading Qualia)",
    "sourceAnchor": "David Chalmers, \"Absent Qualia, Fading Qualia, Dancing Qualia\" (1995) & The Conscious Mind (1996)",
    "stem": "Why does David Chalmers—despite being an *anti-physicalist* property dualist / Russellian monist—actually **defend** functionalism against Block’s China Brain via his **\"Fading and Dancing Qualia\"** argument?",
    "options": [
      "Chalmers argues neurons cannot be modeled mathematically.",
      "Chalmers rejects consciousness completely and adopts Behaviorism.",
      "Chalmers proves silicon chips actually contain miniature biological C-fibers.",
      "Chalmers imagines gradually replacing biological neurons one by one with functionally identical silicon microchips: if silicon lacked qualia, qualia would have to *fade away* (or *dance* red↔green if swapped by a switch) while the subject’s intact functional speech and beliefs stayed completely oblivious (\"Everything looks vividly normal to me!\")—an absurd dissociation showing functional invariance holds nomologically!"
    ],
    "correctIndex": 3,
    "correctExplanation": "One of the sharpest surprises in philosophy of mind! Chalmers rejects *metaphysical* reduction of qualia to function (Zombies are metaphysically possible!), *yet* defends **Organizational Invariance** as a *natural psychophysical law* against Block’s Absent/Dancing Qualia! Slowly swap neurons 1 through 86,000,000,000 for functionally identical silicon units: at what point do qualia vanish while the patient’s intact rational brain cheerfully reports \"I still see vivid red!\"? Either qualia fade absurdly out of sync with awareness, OR *functional organization nomologically fixes qualia*!",
    "teachingTakeaway": "Chalmers’ subtle split: Zombies are *metaphysically* possible (anti-functionalism as metaphysics), YET in our world *functional organization nomologically guarantees qualia* (Fading/Dancing Qualia)!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Opposite Claim",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "1": {
        "trapName": "Total Flip",
        "whyTempting": "Nonsense.",
        "refutation": "Chalmers is the arch-defender of phenomenal consciousness."
      },
      "2": {
        "trapName": "Absurd Biology",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q264",
    "number": 264,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Block’s Reply to Chalmers’ Dancing/Fading Qualia",
    "sourceAnchor": "Ned Block (2002, \"The Harder Problem of Consciousness\"); Chalmers (1996)",
    "stem": "How does biological realist Ned Block push back against Chalmers’ \"gradual silicon neuron replacement\" (**Fading Qualia**) thought experiment?",
    "options": [
      "Block accepts that China Brain is fully conscious after reading Chalmers.",
      "Block questions whether *macro-functional equivalence* at the cognitive level can truly be preserved while wiping out biological electrochemical properties without *already* distorting fine-grained functional or phenomenal dynamics—AND notes that even if Fading Qualia seems strange, it simply reflects *epiphenomenal / non-introspectible* failure of silicon-substitutes unless organizational invariance is proven rather than assumed.",
      "Block abandons qualia realism for Eliminative Materialism.",
      "Block claims silicon chips turn into carbon atoms over time."
    ],
    "correctIndex": 1,
    "correctExplanation": "Notice the two-level clash! First, biological naturalists ask *how* a dry silicon transistor really matches every biologically relevant neuromodulatory and analog field interaction without cheating on grain size (echoing Polger–Shapiro!). Second, Block notes that Chalmers’ argument assumes that *if* a patient with fading qualia can’t notice their own fading, that’s impossible—yet *blindness to gradual change* happens in real neurology (e.g., gradual visual deficits / anosognosia)!",
    "teachingTakeaway": "Block vs. Chalmers on silicon replacement: Can silicon truly match *all* functionally relevant biology—and is unnoticed gradual fading really impossible?",
    "distractorAnalysis": {
      "0": {
        "trapName": "False Concession",
        "whyTempting": "Nonsense.",
        "refutation": "Block never accepted China Brain qualia."
      },
      "2": {
        "trapName": "Position Flip",
        "whyTempting": "Nonsense.",
        "refutation": "Block is a staunch qualia realist."
      },
      "3": {
        "trapName": "Alchemy Nonsense",
        "whyTempting": "Joke.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q265",
    "number": 265,
    "tier": "Basic",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Polger & Shapiro’s Camera Eye vs. Compound Eye Audit",
    "sourceAnchor": "Polger & Shapiro (2016), Ch. 4",
    "stem": "Why do Polger & Shapiro argue that **octopus/human camera eyes** vs. **fly compound eyes** fail to demonstrate Multiple Realizability of a single identical function?",
    "options": [
      "Because flies are completely blind and navigate solely by smell.",
      "Because human eyes and fly eyes have identical single crystalline lenses.",
      "Because once optical performance is inspected at the same scientific resolution, camera eyes and compound eyes execute markedly *different* visual functions (single-lens high spatial acuity & depth focus vs. multi-ommatidia wide-field fast flicker/motion detection with low spatial resolution).",
      "Because flies possess Cartesian immaterial souls."
    ],
    "correctIndex": 2,
    "correctExplanation": "Same lesson as corkscrews! Say vaguely \"both do *vision*\" → looks like MR! Measure actual optical function carefully → camera eyes optimize spatial acuity and focal accommodation, whereas compound eyes sacrifice spatial resolution for massive field-of-view and ultra-fast temporal flicker fusion! Different mechanisms performing *different* optical functions!",
    "teachingTakeaway": "Camera eye vs. Compound eye: match the precision, and you find *different visual functions*, not strict MR of one identical function!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Biology Falsehood",
        "whyTempting": "Exaggerates difference.",
        "refutation": "Flies have super-fast visual motion tracking."
      },
      "1": {
        "trapName": "Anatomy Falsehood",
        "whyTempting": "Would force false identity.",
        "refutation": "Compound eyes use hundreds/thousands of ommatidia, not a single camera lens."
      },
      "3": {
        "trapName": "Dualist Joke",
        "whyTempting": "Joke.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q266",
    "number": 266,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Shapiro’s \"Multiple Realization vs. Different Realization\" Check",
    "sourceAnchor": "Lawrence Shapiro, \"Multiple Realizations\" (Journal of Philosophy, 2000)",
    "stem": "Before Polger & Shapiro (2016), what sharp distinction did Lawrence Shapiro (2000) draw between **Multiple Realization** and mere **Different Composition / Non-Distinct Causal Equivalence**?",
    "options": [
      "Genuine MR requires at least 1,000 different substrates.",
      "Two steel mousetraps—one painted blue, one painted red—differ physically without being *relevantly differently organized* to snap mice; genuine MR requires differences in the *causally relevant properties* that actually explain how the function is achieved.",
      "Different composition means Cartesian dualism.",
      "Only mental states can be realized, never physical artifacts."
    ],
    "correctIndex": 1,
    "correctExplanation": "Shapiro (2000) laid the foundation for the 2016 Official Recipe: simply swapping inconsequential parts (plastic vs. brass screws inside an identical spring trap, or varying trace isotope ratios in silicon CPUs) does NOT show Multiple Realizability—the realizing mechanisms themselves must operate via genuinely *different causal principles*!",
    "teachingTakeaway": "Swapping cosmetic parts ≠ Multiple Realizability; the *causal mechanism* itself must genuinely differ!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Arbitrary Number",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Category Error",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False Restriction",
        "whyTempting": "Random.",
        "refutation": "Artifacts (clocks, traps, thermostats) are the classic functionalist teaching examples."
      }
    }
  },
  {
    "id": "mmd-q267",
    "number": 267,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Mental Causation Under Role Functionalism (Kim vs. Functionalism)",
    "sourceAnchor": "Jaegwon Kim (1998), Ch. 2",
    "stem": "Why does Jaegwon Kim argue that **Role Functionalism** (identifying pain with the *second-order property* of having *some* first-order state playing role R) falls directly victim to his **Causal Exclusion Argument**?",
    "options": [
      "Because if Pain = \"having *some* state playing role R\", then on any actual occasion, the *first-order physical realizer* P actually does all the causal pushing inside the brain—leaving the abstract second-order role-property causally excluded unless you collapse into *Realizer* Functionalism (`Pain = P`)!",
      "Because second-order properties violate mathematical set theory.",
      "Because Kim believes only second-order properties have causal powers.",
      "Because Role Functionalism proves humans lack first-order brain states."
    ],
    "correctIndex": 0,
    "correctExplanation": "Look at Kim’s 1998 surgical strike on Putnam-style Role Functionalism! Being \"dormitive\" (the second-order property of *having some chemical property that induces sleep*) doesn’t put you to sleep *alongside* the chemical barbiturate molecules—the molecules do the sleeping work! Likewise, identifying pain with a *second-order* functional role renders mental roles causally redundant next to their *first-order* realizers—driving Kim to endorse Lewis-style Realizer reduction!",
    "teachingTakeaway": "Molière’s \"dormitive virtue\" problem: Does \"having *some* sleep-inducing chemical\" cause sleep *on top of* the chemical itself? Kim says No—so Role Functionalism loses causal efficacy!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Math Nonsense",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Inverted Kim",
        "whyTempting": "Backwards.",
        "refutation": "Kim argues causal efficacy lives in *first-order* realizers, not second-order functional roles."
      },
      "3": {
        "trapName": "Absurdity",
        "whyTempting": "Nonsense.",
        "refutation": "Role functionalism explicitly requires first-order physical realizers."
      }
    }
  },
  {
    "id": "mmd-q268",
    "number": 268,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Russellian Monism vs. Cartesian Dualism Summary",
    "sourceAnchor": "Chalmers (2015); Goff (2017)",
    "stem": "What are the TWO biggest theoretical advantages **Russellian Monism** claims over **Cartesian Substance Dualism**?",
    "options": [
      "(1) Russellian Monism denies consciousness exists, and (2) proves brains are made of ectoplasm.",
      "(1) Russellian Monism reduces everything to behaviorist dispositions, and (2) endorses Weak Supervenience.",
      "(1) Russellian Monism accepts pineal-gland miracle pushes, and (2) rejects mathematics in physics.",
      "(1) Only *one* fundamental reality exists (no ghost-substance disconnected from space-time, avoiding Kim’s Pairing Problem), and (2) fundamental phenomenal/proto-phenomenal quiddities *ground* physical causal dispositions directly—integrating consciousness into nature without violating Physical Causal Closure."
    ],
    "correctIndex": 3,
    "correctExplanation": "Russellian Monism keeps consciousness fundamental (avoiding physicalism’s Hard Problem/Zombie trap) while placing it *inside* the categorical grounds of physical matter (avoiding Cartesian Pairing, conservation violations, and epiphenomenalism)—explaining its meteoric rise in 2006–2026 philosophy of mind!",
    "teachingTakeaway": "Russellian Monism’s appeal: Anti-physicalist about *what consciousness is*, yet Closure-friendly and anti-ghost about *how it fits into physics*!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Double Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Russellian monism is strongly realist about consciousness and rejects ectoplasm."
      },
      "1": {
        "trapName": "Behaviorist Scramble",
        "whyTempting": "Random.",
        "refutation": "Russellian monism is the polar opposite of behaviorism."
      },
      "2": {
        "trapName": "Cartesian Drift",
        "whyTempting": "Mixes dualisms.",
        "refutation": "Russellian monism rejects pineal pushes and respects physics’ mathematics."
      }
    }
  },
  {
    "id": "mmd-q269",
    "number": 269,
    "tier": "Basic",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Panpsychism vs. Panprotopsychism",
    "sourceAnchor": "Chalmers (2015, \"Panpsychism and Panprotopsychism\")",
    "stem": "How does **Panprotopsychism** differ from full-blown **Panpsychism**?",
    "options": [
      "Panprotopsychism claims humans are unconscious zombies.",
      "Panpsychism holds that fundamental physical entities possess actual *phenomenal consciousness* (micro-experiences), whereas Panprotopsychism holds they possess non-conscious *proto-phenomenal* properties that aren’t yet conscious experiences themselves yet jointly constitute macro-consciousness when appropriately organized.",
      "Panpsychism claims only plants are conscious, whereas Panprotopsychism includes animals.",
      "Panprotopsychism is another name for Cartesian substance dualism."
    ],
    "correctIndex": 1,
    "correctExplanation": "Panprotopsychism tries to capture the intuitive modesty of \"Wait—electrons aren’t *literally feeling* anything yet!\" by positing special non-structural *proto-phenomenal* intrinsic properties—yet critics (like Strawson and Goff) warn it risks recreating the Hard Problem between *non-conscious* proto-stuff and *conscious* experience!",
    "teachingTakeaway": "Micro-particles actually *feel* = Panpsychism; Micro-particles have special *non-feeling precursors* to feeling = Panprotopsychism.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Zombie Error",
        "whyTempting": "Both deny micro-consciousness.",
        "refutation": "Panprotopsychists strongly affirm humans/animals are conscious!"
      },
      "2": {
        "trapName": "Botanical Nonsense",
        "whyTempting": "Guesswork.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Category Error",
        "whyTempting": "Random.",
        "refutation": "Panprotopsychism is a Russellian monism."
      }
    }
  },
  {
    "id": "mmd-q270",
    "number": 270,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Quality Combination (The Palette Problem)",
    "sourceAnchor": "David Chalmers (2016); Philip Goff (2017)",
    "stem": "What is the **Palette Problem** (Quality Combination Problem) confronting constitutive panpsychists?",
    "options": [
      "Whether painters use physical RGB pixels or oil paint.",
      "Fundamental physics posits only a tiny handful of basic particle/field types (quarks, leptons, gauge bosons—say a dozen micro-qualities). How can combining just a tiny \"palette\" of ~12 basic micro-qualities generate the wildly rich, mutually irreducible sensory spectrum of human qualia (taste of mint, smell of coffee, sharp pain, ultraviolet-free color hues, auditory pitch)?",
      "Why Block’s China Brain lacks radio transmitters.",
      "How human retinas combine red, green, and blue cones physically."
    ],
    "correctIndex": 1,
    "correctExplanation": "In color mixing, mixing red + yellow yields orange—all within 2D/3D color space! But physics’ Standard Model has only a tiny handful of fundamental particle species. Even if electrons have a faint \"electron-feel\" and up-quarks have an \"up-quark-feel\", how do *spatial arrangements* of just 3–4 micro-qualities (electrons + up/down quarks in brain atoms!) constitutively produce *chocolate taste* vs. *C-sharp trumpet timbre* vs. *toothache*? (This pushes some toward *Cosmopsychism* or *Panqualityism* where micro-qualities span wider ranges!)",
    "teachingTakeaway": "Standard Model has ~3 kinds of matter particles in brains (electrons, up/down quarks). How do 3 micro-feels mix into smell, pain, sound, and color?! = **Palette Problem**.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Literal Paint Error",
        "whyTempting": "Takes \"palette\" literally.",
        "refutation": "Metaphor for the diversity of macro-qualia vs. tiny Standard Model particle inventory."
      },
      "2": {
        "trapName": "Wrong Objection",
        "whyTempting": "Random.",
        "refutation": "Unrelated."
      },
      "3": {
        "trapName": "Empirical Vision Mix-up",
        "whyTempting": "Cone mixing is color vision.",
        "refutation": "Retinal cone *neural signals* explain color discrimination mechanically, NOT how 3 quark feels *constitute* smell vs. sound!"
      }
    }
  },
  {
    "id": "mmd-q271",
    "number": 271,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Functionalism’s Middle Ground Diagnosis",
    "sourceAnchor": "Putnam (1967); Fodor (1974)",
    "stem": "In a historical survey of 20th-century philosophy of mind, why is **Functionalism** often described as threading the needle between **Behaviorism** and **Type Identity Theory**?",
    "options": [
      "Against Behaviorism, it preserves *real internal mental states* interacting causally with one another; against Type Identity Theory, it avoids *biological chauvinism* by defining mental states by causal/computational role rather than mammalian C-fibers.",
      "Against Behaviorism, it adopts Cartesian souls; against Type Identity, it eliminates brains.",
      "It combines Berkeleyan idealism with Leibnizian occasionalism.",
      "It denies both internal states and behavioral outputs."
    ],
    "correctIndex": 0,
    "correctExplanation": "Cleanest historical triangle in 20th-century mind: Behaviorism (no inner states, not hardware-chauvinistic) + Type Identity (inner states, hardware-chauvinistic) → Functionalism keeps the best of both (inner causal states + hardware-neutral multiple realizability!).",
    "teachingTakeaway": "Functionalism = Behaviorism’s *hardware neutrality* + Type Identity’s *real inner states*!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Dualist/Eliminativist Error",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Wrong Centuries",
        "whyTempting": "Early modern mix-up.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Absurdity",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q272",
    "number": 272,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Chalmers’ Objection to Panqualityism (The Quality-to-Subject Gap)",
    "sourceAnchor": "David Chalmers, \"The Combination Problem for Panpsychism\" (2016); Sam Coleman (2014)",
    "stem": "When Sam Coleman proposes **Panqualityism** (micro-qualities *without* micro-subjects) to bypass Subject-Summing, what sharp objection does David Chalmers raise?",
    "options": [
      "Chalmers argues unexperienced qualities violate Einstein’s theory of relativity.",
      "If micro-entities have only *unexperienced* qualities (no subjectivity at all!), then explaining how a complex arrangement of non-experiencing qualities turns into a *conscious experiencing subject* threatens to reopen the exact same Zombie/Explanatory Gap that defeated Physicalism!",
      "Chalmers denies humans are conscious subjects.",
      "Chalmers argues Panqualityism entails Cartesian substance dualism."
    ],
    "correctIndex": 1,
    "correctExplanation": "Notice the squeeze! Why reject standard physicalism? Because *non-conscious* stuff (atoms) doesn’t seem to entail *conscious experience* (zombies!). Now Coleman drops micro-subjects and puts *non-conscious* micro-qualities at the bottom instead! Chalmers asks: \"Can’t I conceive of all your unexperienced micro-qualities arranged like my brain *without* any conscious subject experiencing them?\" If yes, Panqualityism suffers a zombie problem too!",
    "teachingTakeaway": "Subject-Panpsychism hits **Subject-Summing**; Panqualityism dodges Subject-Summing by dropping micro-subjects—and immediately risks a **Quality-to-Subject Zombie Gap**!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Physics Nonsense",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Absurdity",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Category Mix-up",
        "whyTempting": "Random.",
        "refutation": "Panqualityism is a monist Russellian view."
      }
    }
  },
  {
    "id": "mmd-q273",
    "number": 273,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Putnam’s 1988 Externalism vs. Functionalism",
    "sourceAnchor": "Hilary Putnam, Representation and Reality (1988)",
    "stem": "How did Putnam’s own *Semantic Externalism* (\"meanings just ain’t in the head!\") turn against his earlier *Machine Functionalism*?",
    "options": [
      "Because Putnam proved external rocks possess internal Turing-machine tables.",
      "Because Semantic Externalism requires Cartesian immaterial souls.",
      "Because Machine Functionalism individuated mental states strictly by *narrow internal* machine-table transitions inside the head, whereas Twin Earth proves two people with identical narrow internal functional tables can have *different* beliefs (\"water\" vs. \"twater\") depending on their external environment and linguistic community.",
      "Because Putnam abandoned Twin Earth and endorsed internalism."
    ],
    "correctIndex": 2,
    "correctExplanation": "Putnam (1975) invented Twin Earth; Putnam (1988) realized Twin Earth breaks his own 1967 Machine Functionalism! Two narrow functional twins (one on Earth, one on Twin Earth) share identical internal machine-table states yet differ in propositional beliefs (\"water quenches thirst\" vs. \"twater quenches thirst\")—forcing functionalists either toward *wide/long-arm* environmental functionalism or *narrow-content* dual-factor theories.",
    "teachingTakeaway": "Putnam’s own 1975 Twin Earth broke Putnam’s own 1967 narrow Machine Functionalism!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Trivialism Mix-up",
        "whyTempting": "Putnam 1988 Appendix.",
        "refutation": "Externalism is about wide environmental reference, not rocks running automata."
      },
      "1": {
        "trapName": "Dualist Error",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Reversed Putnam",
        "whyTempting": "Nonsense.",
        "refutation": "Putnam stayed an externalist and sacrificed Machine Functionalism instead."
      }
    }
  },
  {
    "id": "mmd-q274",
    "number": 274,
    "tier": "Basic",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Analytic Functionalism & Commonsense Folk Platitudes",
    "sourceAnchor": "David Lewis (1972); D. M. Armstrong (1968)",
    "stem": "Where does **Analytic Functionalism** get the causal roles used to define mental states like \"pain\", \"belief\", and \"fear\"?",
    "options": [
      "From scanning brain synapses with functional MRI.",
      "From divine revelation in Cartesian meditation.",
      "From the familiar, everyday platitudes of **commonsense folk psychology** (\"pain is normally caused by tissue damage and tends to cause wincing and a desire for pain to stop\") known tacitly by every competent speaker.",
      "From quantum field equations of quarks and gluons."
    ],
    "correctIndex": 2,
    "correctExplanation": "That is why it is called **Analytic** (or Commonsense) Functionalism: you don’t need a cognitive neuroscience lab to know what \"pain\" or \"belief\" means—competent speakers tacitly master the folk-psychological network connecting injuries, beliefs, desires, and behaviors!",
    "teachingTakeaway": "Analytic = *armchair folk psychology*; Psychofunctionalism = *empirical cognitive psychology lab*.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Psychofunctionalism Trap",
        "whyTempting": "Also functionalism!",
        "refutation": "Deriving functional architectures from empirical neuro/cognitive labs defines *Psychofunctionalism*, NOT Analytic Functionalism!"
      },
      "1": {
        "trapName": "Cartesian Error",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Microphysics Error",
        "whyTempting": "Random.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q275",
    "number": 275,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Block’s \"Psychologism\" vs. \"Neo-Behaviorism\" Diagnostic",
    "sourceAnchor": "Ned Block, \"Psychologism and Behaviorism\" (1981)",
    "stem": "Suppose someone says: \"I don’t require a *human* brain—an AI can think in silicon! All I ask is that *whatever* algorithm runs inside, it reliably passes a 10-hour unconstrained Turing Test.\" Why does Ned Block argue this position is still flawed **Neo-Behaviorism** rather than true **Psychologism**?",
    "options": [
      "Because Block insists only carbon neurons can think, never silicon.",
      "Because a 10-hour Turing test violates conservation of energy.",
      "Because Blockhead lookup trees cannot run on silicon.",
      "Because granting intelligence based purely on passing a *finite behavioral Turing test*—without requiring *how* the outputs are internally generated (allowing a gigantic finite Aunt Bertha lookup tree to pass)—treats external behavioral capacity as constitutive of intelligence, ignoring internal cognitive architecture!"
    ],
    "correctIndex": 3,
    "correctExplanation": "Block’s razor-sharp 1981 thesis: **Psychologism** holds that whether a system is intelligent depends on the *character of its internal information processing*—NOT merely on what input-output mapping it realizes! Even a super-long finite Turing test can conceptually be gamed by a mindless giant lookup tree unless we inspect internal generative architecture.",
    "teachingTakeaway": "Turing Test pass = Behavioral equivalence (can be gamed by Blockhead!). True intelligence = *internal computational structure* (Psychologism)!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Carbon Chauvinism Error",
        "whyTempting": "Conflates Block’s *qualia* skepticism with computational anti-siliconism.",
        "refutation": "In 1981 Block explicitly defends *internal computational psychologism* (compatible with silicon algorithms!), opposing *lookup behaviorism*."
      },
      "1": {
        "trapName": "Physics Nonsense",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Technical Confusion",
        "whyTempting": "Storage limits.",
        "refutation": "Conceptually, lookup trees run on abstract/silicon memory."
      }
    }
  },
  {
    "id": "mmd-q276",
    "number": 276,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Polger & Shapiro’s Critique of \"Identity Theory Is Dead\"",
    "sourceAnchor": "Polger & Shapiro (2016), Ch. 1 & 7",
    "stem": "According to Polger & Shapiro (2016), why should philosophers stop treating **Mind-Brain Identity Theory** as a refuted historical relic?",
    "options": [
      "Because Polger & Shapiro reject empirical neuroscience.",
      "Because Putnam retracted Multiple Realizability in favor of Cartesian dualism.",
      "Because Polger & Shapiro proved China Brain feels agony.",
      "Because Multiple Realizability was the *sole* decisive orthodoxy thought to have refuted Type Identity in 1967–1974—and once the Official Recipe exposes how rare genuine MR is across real neurobiology (where homology and local mechanism constraints dominate), Type Identity Theory remains a live, empirically strong physicalist contender!"
    ],
    "correctIndex": 3,
    "correctExplanation": "Polger & Shapiro’s overarching thesis: for 50 years every textbook opened Chapter 3 with \"Smart’s Identity Theory was killed by Putnam’s Multiple Realizability!\" Once you rigorously demand *same function + relevantly different mechanisms exceeding normal variation*, most empirical neuroscientific cases turn out to support *identity/homology* rather than radical MR—putting Type Identity back on the table alongside Kim’s Exclusion advantages!",
    "teachingTakeaway": "Kill cheap MR → Type Identity Theory wakes right back up (and neatly avoids Kim’s Exclusion Argument too!).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Total Flip",
        "whyTempting": "Opposite.",
        "refutation": "Polger & Shapiro ground their entire book in detailed neuroscientific case studies."
      },
      "1": {
        "trapName": "Historical Falsehood",
        "whyTempting": "Putnam did abandon *Machine* Functionalism in 1988.",
        "refutation": "Putnam never adopted Cartesian dualism."
      },
      "2": {
        "trapName": "Wrong Topic",
        "whyTempting": "China Brain.",
        "refutation": "Irrelevant to Polger & Shapiro’s MR audit."
      }
    }
  },
  {
    "id": "mmd-q277",
    "number": 277,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Goff’s \"Galileo’s Error\" Diagnosis of the Hard Problem",
    "sourceAnchor": "Philip Goff, Galileo’s Error: Foundations for a New Science of Consciousness (2019)",
    "stem": "What does Philip Goff call **\"Galileo’s Error\"** when explaining why modern physical science struggles to capture consciousness—motivating Russellian Panpsychism?",
    "options": [
      "Galileo wrongly thought the Earth orbits the Sun.",
      "To build mathematical physics, Galileo deliberately stripped *qualitative sensory experiences* (color-as-felt, sound-as-heard) out of the physical world and locked them inside the immaterial soul, leaving physics purely *quantitative/mathematical*—which is why trying to squeeze *qualities* back out of purely quantitative physics today hits a conceptual wall!",
      "Galileo discovered the pineal gland.",
      "Galileo endorsed Turing-Machine Functionalism in 1623."
    ],
    "correctIndex": 1,
    "correctExplanation": "In *The Assayer* (1623), Galileo explicitly carved nature in two: quantitative geometry/motion (objective physics) vs. qualitative tastes, smells, and colors (subjective consciousness)! Goff points out it is absurd to wonder why mathematical physics—*explicitly engineered to exclude qualitative experience*—can’t explain qualitative experience! Russellian Panpsychism puts qualities back inside matter’s intrinsic nature.",
    "teachingTakeaway": "Galileo built physics by *excluding* qualitative experience from matter—no wonder quantitative physics alone leaves an Explanatory Gap!",
    "distractorAnalysis": {
      "0": {
        "trapName": "History Falsehood",
        "whyTempting": "Opposite.",
        "refutation": "Heliocentrism was Galileo’s *triumph*, not his error."
      },
      "2": {
        "trapName": "Wrong Thinker",
        "whyTempting": "Descartes/Galen.",
        "refutation": "Pineal gland was Descartes’ locus, not Galileo’s."
      },
      "3": {
        "trapName": "Anachronism",
        "whyTempting": "Joke.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q278",
    "number": 278,
    "tier": "Basic",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Dispositional vs. Categorical Properties",
    "sourceAnchor": "Bertrand Russell (1927); David Chalmers (2015)",
    "stem": "In Russellian Monism, what is the contrast between a **dispositional** property and a **categorical (intrinsic)** property?",
    "options": [
      "Dispositional properties only exist in minds; categorical properties only exist in plants.",
      "A *dispositional* property defines what an object *would do* under certain interactions (e.g., fragility = breaks if struck; negative charge = repels other negative charges), whereas a *categorical* property is what the object *is* intrinsically in itself, grounding those dispositions.",
      "Categorical properties are purely behavioral outputs.",
      "Dispositional properties violate conservation of energy."
    ],
    "correctIndex": 1,
    "correctExplanation": "Think of sugar’s *solubility* (a disposition: what happens *if* dropped in water) vs. its underlying molecular crystal structure (categorical ground). Russellian Monists point out fundamental physics lists *only* dispositions (mass, charge, spin) for elementary particles—leaving their *categorical ground* blank for phenomenal/proto-phenomenal quiddities!",
    "teachingTakeaway": "Disposition = *what it does* (\"if struck, breaks\"); Categorical = *what it is* (underlying nature).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Weird Restriction",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite Mix-up",
        "whyTempting": "Confuses disposition with categorical.",
        "refutation": "Behavioral dispositions are *dispositional*, not categorical!"
      },
      "3": {
        "trapName": "Physics Nonsense",
        "whyTempting": "Random.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q279",
    "number": 279,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Schaffer’s Priority Monism & Nagasawa–Wager Cosmopsychism",
    "sourceAnchor": "Jonathan Schaffer, \"Monism: The Priority of the Whole\" (Philosophical Review, 2010); Nagasawa & Wager (2016)",
    "stem": "How does Jonathan Schaffer’s **Priority Monism** differ from **Existence Monism**—and why does **Cosmopsychism** rely specifically on *Priority* Monism?",
    "options": [
      "Priority Monism denies the universe exists.",
      "Cosmopsychism relies on Existence Monism to prove individual humans do not exist.",
      "Priority Monism is identical to Weak Intraworld Supervenience.",
      "*Existence* Monism claims ONLY one object (the whole cosmos) exists and parts are illusions; *Priority* Monism accepts that electrons, brains, and humans really exist as **ontologically derivative parts** grounded in the single fundamental cosmic whole—allowing Cosmopsychism to treat individual human minds as real derivative aspects of one fundamental cosmic consciousness!"
    ],
    "correctIndex": 3,
    "correctExplanation": "Crucial metaphysical precision! If Cosmopsychists used *Existence Monism* (\"only the cosmos exists—*you* don’t exist!\"), they’d eliminate human consciousness altogether! By using Schaffer’s **Priority Monism** (the cosmos is *prior* to its parts, just as a whole circle is prior to arbitrarily cut semi-circles, while semi-circles really exist!), Nagasawa & Wager preserve *real finite human minds* as derivative/subsumed parts of the fundamental cosmos.",
    "teachingTakeaway": "Existence Monism = only the cosmos exists (parts fake!). Priority Monism = cosmos is *prior*, parts are real yet grounded in the whole!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Absurdity",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      },
      "1": {
        "trapName": "Confuses Existence vs. Priority",
        "whyTempting": "Easy mix-up.",
        "refutation": "Cosmopsychists explicitly want to *explain* real human minds, not abolish them!"
      },
      "2": {
        "trapName": "Cross-Subfield Scramble",
        "whyTempting": "Random.",
        "refutation": "Unrelated."
      }
    }
  },
  {
    "id": "mmd-q280",
    "number": 280,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Block’s Psychologism vs. Chomsky/Fodor Competence",
    "sourceAnchor": "Ned Block (1981); Jerry Fodor (1975)",
    "stem": "Why does Ned Block’s *Blockhead* thought experiment align naturally with **Psychofunctionalism / Cognitive Computationalism** rather than pure folk *Analytic Functionalism*?",
    "options": [
      "Because Blockhead proves internal mechanisms are unnecessary for intelligence.",
      "Because Analytic Functionalism rejects Ramsey sentences.",
      "Because Psychofunctionalism identifies mind with outward behavior only.",
      "Because Blockhead satisfies coarse folk input-output generalizations over bounded conversations—meaning only opening the black box and checking *internal cognitive mechanisms* (Psychologism / empirical cognitive architecture) separates real intelligence from canned lookup trees."
    ],
    "correctIndex": 3,
    "correctExplanation": "Even though Analytic Functionalists *can* block Blockhead if their folk platitudes include internal belief-desire causation across novel contexts, Block (1981) specifically champions **Psychologism**: *how* information is processed internally (compositional rules, representational structures studied by cognitive science) is constitutive of intelligence—converging directly with computational cog-sci and psychofunctionalism!",
    "teachingTakeaway": "Blockhead shows you must look *under the hood* at the internal cognitive algorithm (Psychologism), not just external Q&A polish!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Total Flip",
        "whyTempting": "Backwards.",
        "refutation": "Blockhead proves internal mechanisms ARE indispensable!"
      },
      "1": {
        "trapName": "Factual Error",
        "whyTempting": "Random.",
        "refutation": "Analytic functionalism literally relies on Ramsey sentences."
      },
      "2": {
        "trapName": "Swapped Definition",
        "whyTempting": "Mixes behaviorism.",
        "refutation": "Psychofunctionalism focuses on internal cognitive psychology laws."
      }
    }
  },
  {
    "id": "mmd-q281",
    "number": 281,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Can Functionalism Accommodate Inverted Qualia?",
    "sourceAnchor": "Sydney Shoemaker (1982); Ned Block (1978)",
    "stem": "Suppose you accept that *Inverted Spectrum* is genuinely possible (Sam’s phenomenal red = your phenomenal green, with identical functional behavior). What concession MUST a Functionalist make?",
    "options": [
      "At minimum, Functionalism must concede that **specific qualitative character** (redness vs. greenness) is NOT fully captured by functional role alone—forcing either *Type Identity / Biological Naturalism* for qualia, *Property Dualism*, or restricting functionalism solely to *cognitive/intentional* states rather than qualia.",
      "That Sam cannot see traffic lights reliably.",
      "That inverted qualia prove China Brain feels agony.",
      "That functionalism entails Cartesian occasionalism."
    ],
    "correctIndex": 0,
    "correctExplanation": "If two systems have 100% identical functional roles yet *different* qualitative hues, then functional role CANNOT equal qualitative hue (`Function(R) = Function(G)` while `Qualia(R) ≠ Qualia(G)`—breaking Leibniz’s Law!). Hence functionalists facing Inverted Qualia either restrict functionalism to *intentional cognition* (leaving qualia physical-biological or dualist) or deny Inverted Spectrum is genuinely coherent.",
    "teachingTakeaway": "Accept Inverted Spectrum → Qualitative hue ≠ Functional role!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Behavioral Misreading",
        "whyTempting": "Forgets behavioral equivalence.",
        "refutation": "By stipulation, Sam stops on red and goes on green with 100% precision."
      },
      "2": {
        "trapName": "Opposite Conclusion",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Category Mix-up",
        "whyTempting": "Random.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q282",
    "number": 282,
    "tier": "Basic",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Putnam’s Multiple Realizability Syllogism",
    "sourceAnchor": "Hilary Putnam, \"Psychological Predicates\" (1967)",
    "stem": "Which option states the core logic of Hilary Putnam’s original 1967 **Multiple Realizability Argument** against Mind-Brain Type Identity?",
    "options": [
      "P1: Brains are non-spatial substances. P2: Substances cannot interact. C: Pain is an epiphenomenon.",
      "P1: Only humans feel pain. P2: Octopuses have C-fibers. C: Type Identity is necessary.",
      "P1: If Type Identity holds, Pain = physical brain state B across all possible pain-feelers. P2: Creatures lacking human brain state B (e.g., octopuses, hypothetical silicon aliens) can feel pain. C: Therefore Pain ≠ B (Type Identity is false).",
      "P1: Electrons feel pain. P2: Brains contain electrons. C: Panpsychism is true."
    ],
    "correctIndex": 2,
    "correctExplanation": "Putnam’s clean 3-line takedown of naive Type Identity: universal kind-identity (`∀x (Pain(x) ↔ B(x))`) falls to even one counter-species possessing pain without brain state B!",
    "teachingTakeaway": "Universal type identity (`Pain = B`) needs just *one* non-B pain-feeler to break!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Wrong Subfield",
        "whyTempting": "Descartes/Elisabeth.",
        "refutation": "That’s Cartesian dualism, not Putnam’s MR."
      },
      "1": {
        "trapName": "Opposite Premise",
        "whyTempting": "Random.",
        "refutation": "Contradicts Putnam’s premises."
      },
      "3": {
        "trapName": "Panpsychism Mix-up",
        "whyTempting": "Random.",
        "refutation": "Not Putnam’s 1967 argument."
      }
    }
  },
  {
    "id": "mmd-q283",
    "number": 283,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Chalmers’ \"Structural-Dynamic\" vs. \"Intrinsic\" Gap in AI & Minds",
    "sourceAnchor": "Chalmers (2015, 2020); Goff (2017)",
    "stem": "Wait: if **Russellian Panpsychism** is true, what bizarre consequence follows for **Artificial Intelligence / Silicon Computers** compared to standard Computational Functionalism?",
    "options": [
      "Under Russellian Panpsychism, even silicon transistors possess fundamental intrinsic micro-experiences—yet whether a silicon CPU forms a unified *macro-conscious AI* depends on whether silicon circuit topology instantiates the *phenomenal bonding / structural-combination* laws (not merely abstract functional input-output!), whereas biological neurons might bond macro-subjects differently from digital architectures.",
      "Russellian Panpsychism proves silicon transistors are completely devoid of physical properties.",
      "Russellian Panpsychism collapses immediately into Blockhead behaviorism.",
      "Russellian Panpsychism proves every Pocket Calculator has human-level existential angst."
    ],
    "correctIndex": 0,
    "correctExplanation": "Fascinating 2020–2026 intersection! Under *Constitutive Panpsychism*, both carbon atoms and silicon chips contain intrinsic micro-experience—so silicon isn’t intrinsically \"dead\"! *However*, because macro-consciousness requires whatever *structural/bonding* relation solves the Combination Problem (e.g., Goff’s bonding or IIT-style integrated causal structure rather than von Neumann serial fetch-execute separation!), a standard GPU cluster might lack macro-subject unity even while mimicking functional chat—or might achieve it only with genuinely integrated physical-causal topology!",
    "teachingTakeaway": "Under Russellian Panpsychism, silicon atoms *do* have micro-quiddities—yet AI consciousness depends on whether its physical causal architecture achieves *macro-combination*!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Physics Nonsense",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite Extreme",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Caricature",
        "whyTempting": "Mocks panpsychism.",
        "refutation": "Calculators are mere aggregates lacking unified macro-subject combination."
      }
    }
  },
  {
    "id": "mmd-q284",
    "number": 284,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Polger & Shapiro on Brain-Injury Recovery (Neuroplasticity)",
    "sourceAnchor": "Polger & Shapiro (2016), Ch. 5",
    "stem": "After a localized stroke damages a language area, a patient gradually recovers partial speech using neighboring perilesional cortex. Why do Polger & Shapiro warn against prematurely celebrating this as **Multiple Realization**?",
    "options": [
      "Because stroke patients never show any behavioral recovery.",
      "Because neighboring neurons transform into silicon transistors.",
      "Because speech is actually generated by the pineal gland.",
      "Because if neighboring tissue takes over by using *redundant homologous cortical microcircuits* (the same biological mechanism-type just relocated spatially) OR performs the linguistic task *more slowly/differently* with altered error profiles, it fails Clauses (ii)/(i) of the Official Recipe!"
    ],
    "correctIndex": 3,
    "correctExplanation": "Moving an identical Dell CPU chip from Slot 1 to Slot 2 on the same motherboard isn’t Multiple Realization—it’s the *same mechanism kind* at a different address! Likewise, redundant neural reallocation within similar cortical tissue isn’t MR unless the backup region uses a *genuinely distinct mechanistic principle* to perform the *exact same* cognitive function.",
    "teachingTakeaway": "Spatial relocation inside homogeneous cortex (\"Slot A → Slot B\") ≠ Multiple Realization of different mechanism-kinds!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Clinical Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Clinical neuroplastic recovery is well documented."
      },
      "1": {
        "trapName": "Sci-Fi Absurdity",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Cartesian Joke",
        "whyTempting": "Joke.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q285",
    "number": 285,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Fodor’s \"Wild Disjunction\" vs. Natural Kinds",
    "sourceAnchor": "Jerry Fodor, \"Special Sciences\" (1974)",
    "stem": "Why does Jerry Fodor insist that `(P1 ∨ P2 ∨ ... ∨ Pn)`—even if co-extensive with mental kind M—cannot serve as a genuine **reductive natural kind** in physics?",
    "options": [
      "Because physics textbooks are too short to print long formulas.",
      "Because Fodor believes mental kinds do not exist.",
      "Because logical \"OR\" statements can never be true.",
      "Because scientific laws must unify *projectible natural kinds* sharing common causal mechanisms; an arbitrary open-ended disjunction of unrelated hardware (e.g., mammalian C-fibers OR cephalopod ganglia OR alien hydraulics) has zero explanatory unity in physical theory."
    ],
    "correctIndex": 3,
    "correctExplanation": "A classic philosophy-of-science criterion (Goodman’s projectibility): \"Emerald\" is a projectible natural kind; \"Emerald OR Eiffel Tower\" is a true disjunctive predicate that supports zero unified causal laws! Fodor applies that exact razor to `C-fiber OR Silicon-Chip OR Martian-Valve`—even if true extensionally, it isn’t a *natural physical law-kind*.",
    "teachingTakeaway": "True biconditional ≠ Reductive law! Both sides must be *projectible natural kinds*, not arbitrary \"OR\" laundry lists.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Pragmatic Triviality",
        "whyTempting": "Focuses on length.",
        "refutation": "The defect is *explanatory/projectible*, not page count."
      },
      "1": {
        "trapName": "Eliminativist Flip",
        "whyTempting": "Nonsense.",
        "refutation": "Fodor defends mental kinds passionately."
      },
      "2": {
        "trapName": "Logic Error",
        "whyTempting": "Nonsense.",
        "refutation": "Disjunctions are routinely true."
      }
    }
  },
  {
    "id": "mmd-q286",
    "number": 286,
    "tier": "Basic",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Ned Block’s Double Position Summary",
    "sourceAnchor": "Ned Block (1978, 1981)",
    "stem": "Which pairing accurately summarizes Ned Block’s dual stance in **1978 (\"Troubles with Functionalism\")** and **1981 (\"Psychologism and Behaviorism\")**?",
    "options": [
      "Both papers defend Mind-Brain Type Identity Theory by proving Blockhead is conscious.",
      "1978 (China Brain): Functionalism fails on **phenomenal qualia** (too liberal). 1981 (Blockhead): Behaviorism fails on **cognitive intelligence** (internal computational *psychologism* is required).",
      "1978: Defends Cartesian souls. 1981: Eliminates all internal mental states.",
      "1978 (China Brain): Defends functionalism on qualia. 1981 (Blockhead): Defends behaviorism."
    ],
    "correctIndex": 1,
    "correctExplanation": "Memorize Block’s signature two-front campaign: against *Behaviorism* (1981 Blockhead), internal computation is essential (*pro*-cognitive functionalism/psychologism); against *Functionalism-as-a-theory-of-everything* (1978 China Brain), functional organization still misses *phenomenal qualia*!",
    "teachingTakeaway": "Block 1978 = \"Computation isn’t enough for *qualia*!\" Block 1981 = \"Behavior isn’t enough for *intelligence*—you need real internal computation!\"",
    "distractorAnalysis": {
      "0": {
        "trapName": "Absurd Synthesis",
        "whyTempting": "Nonsense.",
        "refutation": "Block argues Blockhead has *zero* intelligence or consciousness."
      },
      "2": {
        "trapName": "Wrong Camp",
        "whyTempting": "Random.",
        "refutation": "Block rejects both Cartesian dualism and behaviorism."
      },
      "3": {
        "trapName": "Double Inversion",
        "whyTempting": "Flips both papers.",
        "refutation": "Completely backward."
      }
    }
  },
  {
    "id": "mmd-q287",
    "number": 287,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Functionalism & Block’s \"Phenomenal vs. Access Consciousness\"",
    "sourceAnchor": "Ned Block, \"On a Confusion about a Function of Consciousness\" (Behavioral and Brain Sciences, 1995)",
    "stem": "How does Ned Block’s famous distinction between **Access Consciousness (A-consciousness)** and **Phenomenal Consciousness (P-consciousness)** refine his China Brain critique of Functionalism?",
    "options": [
      "Block denies that A-consciousness exists in human brains.",
      "A-consciousness (global broadcast availability of representations for reasoning, speech, and motor control) IS a *functional/computational* notion amenable to functionalist theories (like Global Workspace); **P-consciousness** (\"what it feels like\" experientially) is NOT captured by functional access alone—explaining why functionalists keep solving *Access* while missing *Phenomenal* qualia!",
      "Block argues P-consciousness reduces completely to A-consciousness.",
      "A-consciousness is Cartesian soul substance, while P-consciousness is purely behavioral."
    ],
    "correctIndex": 1,
    "correctExplanation": "This 1995 paper connects China Brain directly to modern cognitive neuroscience! *Access-consciousness* (information poised globally for report and rational control) maps cleanly onto functionalism and Baars/Dehaene’s Global Workspace. *Phenomenal-consciousness* (the qualitative redness or ache) is distinct—Block warns functionalists not to quietly substitute A-consciousness for P-consciousness!",
    "teachingTakeaway": "Functionalism handles **Access** consciousness naturally; Block insists **Phenomenal** consciousness can diverge from functional access!",
    "distractorAnalysis": {
      "0": {
        "trapName": "False Denial",
        "whyTempting": "Nonsense.",
        "refutation": "Block affirms both A- and P-consciousness exist and normally interact in humans."
      },
      "2": {
        "trapName": "Total Flip",
        "whyTempting": "That’s Dennett’s/functionalist move.",
        "refutation": "Block’s entire thesis is that P-consciousness *does not* reduce to A-consciousness!"
      },
      "3": {
        "trapName": "Mangled Terms",
        "whyTempting": "Random.",
        "refutation": "A-consciousness is cognitive/functional; P-consciousness is experiential qualia."
      }
    }
  },
  {
    "id": "mmd-q288",
    "number": 288,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Constitutive Panpsychism vs. Emergentism on \"Brute Emergence\"",
    "sourceAnchor": "Galen Strawson (2006); David Chalmers (2015)",
    "stem": "In Strawson’s critique of standard physicalist emergence, why does he contrast **\"liquidity of water\"** with **\"consciousness of brains\"**?",
    "options": [
      "Because Strawson claims individual H2O molecules are literally liquid puddles themselves.",
      "Water’s *liquidity* emerges *intelligibly* from the spatial shapes and sliding motions of non-liquid H2O molecules (same physical/spatial category!); by contrast, trying to get *experientiality* from wholly *non-experiential* dead matter would be unintelligible *brute/magic emergence* across incompatible categories.",
      "Because Strawson denies water is made of H2O.",
      "Because brains are made primarily of liquid mercury."
    ],
    "correctIndex": 1,
    "correctExplanation": "Physicalists always answer Strawson with: \"Individual H2O molecules aren’t wet, yet a cup of H2O molecules IS wet—so why can’t non-conscious neurons make a conscious brain?!\" Strawson’s sharp reply: \"Wetness/liquidity *just is* molecules sliding past one another in 3D space—nothing categorically new appeared! Try explaining *subjective feeling* purely as molecules sliding past one another in 3D space—you hit a total categorical blank!\"",
    "teachingTakeaway": "Liquidity = spatial dynamics of spatial molecules (intelligible!). Consciousness from dead spatial bits = *categorical leap* (brute magic, says Strawson!).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Fallacy of Division",
        "whyTempting": "Confuses Strawson’s point.",
        "refutation": "Strawson explicitly agrees individual H2O molecules are *not* liquid—that’s why *liquidity* is his example of *intelligible* emergence!"
      },
      "2": {
        "trapName": "Absurdity",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Joke",
        "whyTempting": "Silly.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q289",
    "number": 289,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Russellian Monism & Structural Realism in Physics",
    "sourceAnchor": "Russell (1927); James Ladyman & Don Ross (2007); David Chalmers (2015)",
    "stem": "How do **Ontic Structural Realists** (e.g., Ladyman & Ross) attack the foundational premise of **Russellian Monism**?",
    "options": [
      "By denying that fundamental physics needs *intrinsic categorical quiddities* at all: in modern quantum field theory and general relativity, reality at bottom may simply *be* purely relational mathematical structure (\"all structure, no hidden individual quiddity-carriers\")—undercutting the hidden-intrinsic slot where Russellian monists put consciousness!",
      "By proving electrons contain tiny human brains.",
      "By endorsing Cartesian pineal interactionism.",
      "By accepting Strawson’s Realistic Monism."
    ],
    "correctIndex": 0,
    "correctExplanation": "A deep 2010–2026 clash between philosophy of physics and philosophy of mind! Russellian Monism assumes *\"you can’t have pure relations without non-relational intrinsic objects carrying them\"* (no dance without dancers!). *Ontic Structural Realism* (Ladyman & Ross, *Every Thing Must Go*) replies that modern QFT/spacetime gauge symmetries literally have *only* relational structure—eliminating the intrinsic quiddity \"nouns\" Russellian monism needs!",
    "teachingTakeaway": "Russellian Monism: \"No relations without intrinsic quiddities!\" Ontic Structural Realism (physics): \"Actually, fundamental QFT *is* pure relational structure—no quiddity slot available!\"",
    "distractorAnalysis": {
      "1": {
        "trapName": "Absurdity",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Dualist Drift",
        "whyTempting": "Random.",
        "refutation": "Structural realists are naturalistic physicalists."
      },
      "3": {
        "trapName": "Total Flip",
        "whyTempting": "Backwards.",
        "refutation": "Ontic structural realism directly undermines Strawson’s quiddity foundation."
      }
    }
  },
  {
    "id": "mmd-q290",
    "number": 290,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Chalmers’ \"Structural-Dynamic\" Reply to Ontic Structural Realism",
    "sourceAnchor": "David Chalmers (2015, 2020); Philip Goff (2017)",
    "stem": "How do Russellian Monists reply to Ontic Structural Realism’s claim that fundamental physics is \"all relational structure with zero intrinsic quiddities\"?",
    "options": [
      "By conceding consciousness is a purely structural illusion.",
      "By rejecting quantum physics completely.",
      "By adopting Blockhead lookup tables as fundamental physics.",
      "Even if *third-person physics* captures only mathematical relations, a *purely structural universe* with nothing intrinsic being related collapses into empty mathematical Platonism (Hawking’s \"what breathes fire into the equations?\")—and *our own conscious experience* directly proves intrinsic non-structural qualities exist!"
    ],
    "correctIndex": 3,
    "correctExplanation": "Goff and Chalmers deploy a powerful phenomenological-metaphysical counterattack: *we know from our own immediate conscious experience* that intrinsic non-structural qualitative reality exists at least inside human heads! A purely abstract mathematical structure doesn’t distinguish *concrete physical reality* from an abstract mathematical equation—intrinsic quiddities \"breathe concrete fire into the equations\"!",
    "teachingTakeaway": "Pure structure = abstract math without concrete stuff (\"what breathes fire into the equations?\"). Experience proves intrinsic non-structural qualities exist!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Illusionist Surrender",
        "whyTempting": "Opposite view.",
        "refutation": "Chalmers/Goff treat consciousness as our most certain datum."
      },
      "1": {
        "trapName": "Anti-Science Error",
        "whyTempting": "Nonsense.",
        "refutation": "Russellian monists embrace all mathematical equations of quantum physics."
      },
      "2": {
        "trapName": "Random Mashup",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q291",
    "number": 291,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Functionalism & \"Isomorphically Slow\" Systems",
    "sourceAnchor": "Ned Block (1978); David Chalmers (1996)",
    "stem": "Suppose the China Brain is speeded up—or slowed down so a single pain-reaction takes 1,000 years via slow radio relays. How do *Chalmers* and *Block* evaluate the effect of **execution speed** on functionalist consciousness?",
    "options": [
      "Both agree anything slower than 3.5 GHz cannot be conscious.",
      "Chalmers argues consciousness requires faster-than-light communication.",
      "Both agree raw *clock speed* alone shouldn’t decide consciousness (or at least speed changes only temporal grain, not functional topology)—showing functionalists cannot lazily dismiss China Brain merely for being *slow*, forcing the debate onto structural organization vs. biological/intrinsic qualia.",
      "Block argues slowness creates *extra* consciousness."
    ],
    "correctIndex": 2,
    "correctExplanation": "Think carefully: if an alien planet ran on sluggish silicon chemistry 100× slower than human neurons (watching stars drift by quickly while thinking slowly), would it suddenly lose consciousness? Probably not—it would just experience time at a different rate! Therefore, Block notes functionalists can’t dodge the China Brain cheaply by shouting \"too slow!\"—the real issue is organizational sufficiency vs. absent qualia.",
    "teachingTakeaway": "Clock speed just scales *subjective tempo*, not whether functionalism works—forcing functionalists to face China Brain head-on!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Arbitrary Clock Limit",
        "whyTempting": "Computer specs joke.",
        "refutation": "Human neurons fire at ~1–200 Hz, nowhere near 3.5 GHz!"
      },
      "1": {
        "trapName": "Physics Violation",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Inverted Intuition",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q292",
    "number": 292,
    "tier": "Basic",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Can Functionalism Explain Beliefs & Desires Better Than Qualia?",
    "sourceAnchor": "Block (1978); Chalmers (1996); Kim (2005)",
    "stem": "Even among fierce critics of Functionalism (such as Ned Block, David Chalmers, and Jaegwon Kim), which aspect of mind is widely granted to be **best captured** by functional/computational roles?",
    "options": [
      "Phenomenal qualia exclusively, while beliefs cannot be modeled functionally.",
      "**Intentional / Cognitive states** (beliefs, desires, planning, memory retrieval, syntactic computation), whereas **phenomenal qualia** (\"what it feels like\" to see red or feel sharp pain) resist pure functional reduction.",
      "Immortal Cartesian soul-substances.",
      "Only pain qualia, never cognitive memory."
    ],
    "correctIndex": 1,
    "correctExplanation": "Look at the remarkable consensus across Block, Chalmers, and Kim: cognitive/intentional states (how information is stored, updated, inferred, and acted upon) are *inherently functional* (\"Easy Problems\" / Access Consciousness). It is **phenomenal consciousness (qualia)** that obstinately breaks functionalist equivalence!",
    "teachingTakeaway": "Functionalism shines on *Cognition / Access* (beliefs, memory, inference) and hits its brick wall on *Qualia / Raw Feels*!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Exact Reversal",
        "whyTempting": "Swaps cognition and qualia.",
        "refutation": "Completely backward."
      },
      "2": {
        "trapName": "Dualist Scramble",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Pain Flip",
        "whyTempting": "Pain is the #1 test case.",
        "refutation": "Pain’s qualitative *hurtfulness* is precisely where functionalism struggles."
      }
    }
  },
  {
    "id": "mmd-q293",
    "number": 293,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Polger & Shapiro on \"Realization vs. Identity\" in Special Sciences",
    "sourceAnchor": "Polger & Shapiro (2016), Ch. 2 & 6",
    "stem": "Suppose two systems really DO pass Polger & Shapiro’s Official Recipe for Multiple Realization (same function, relevantly different lower-level mechanisms). What happens to **Identity Theory** on that specific trait?",
    "options": [
      "They redefine \"identity\" to mean \"totally different\".",
      "Polger & Shapiro adopt Cartesian substance dualism whenever MR succeeds.",
      "Polger & Shapiro argue Type Identity still holds even if mechanisms differ completely.",
      "Polger & Shapiro candidly concede that **for any trait genuinely passing the Official Recipe**, universal Type Identity for that trait fails—their empirical bet is simply that far *fewer* psychological/biological traits pass the Recipe than functionalist orthodoxy assumed, leaving Identity Theory strong across much of cognitive neuroscience."
    ],
    "correctIndex": 3,
    "correctExplanation": "Polger & Shapiro are scrupulously fair philosophers of science: they don’t say MR is *logically impossible*! They offer a rigorous empirical criterion (*Official Recipe*) and show that *actual* alleged cases (corkscrews, eyes, neuroplasticity, memory systems) repeatedly fail when inspected carefully—making *Identity Theory* the empirically superior default until genuine MR is proven case-by-case.",
    "teachingTakeaway": "Polger & Shapiro don’t ban MR a priori—they raise the empirical proof bar so high that Identity Theory wins most real neurobiological cases!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Absurdity",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "1": {
        "trapName": "Dualist Leap",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Logical Contradiction",
        "whyTempting": "Overstates their anti-MR stance.",
        "refutation": "If genuine MR passes all 4 clauses, universal Type Identity literally fails by definition."
      }
    }
  },
  {
    "id": "mmd-q294",
    "number": 294,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Goff’s Critique of \"Micro-Subjects\" vs. Cosmopsychism Shift",
    "sourceAnchor": "Philip Goff, Consciousness and Fundamental Reality (2017) & Why? (2023)",
    "stem": "Why did Philip Goff shift away from pure bottom-up **Micro-Panpsychism** toward **Cosmopsychism** (and non-standard pan-agential/relational grounds) in his later work?",
    "options": [
      "Because micro-panpsychism contradicted Polger & Shapiro’s corkscrew analysis.",
      "Because Goff himself authored a powerful **Anti-Combination Conceivability Argument** showing micro-subjects cannot logically/constitutively necessitate a distinct macro-subject without brute gaps—prompting him to explore top-down *Cosmopsychism* or *Phenomenal Bonding* instead.",
      "Because Goff adopted Ned Block’s China Brain as his model of the cosmos.",
      "Because Goff converted to Eliminative Materialism and denied consciousness exists."
    ],
    "correctIndex": 1,
    "correctExplanation": "Intellectual honesty at its finest: Goff (2009, \"Why Panpsychism Doesn’t Help Us Explain Consciousness\") originally proved that *naive subject-summing fails by the exact same conceivability logic as physicalism*! That drove him to explore *Phenomenal Bonding* (2017) and *Priority Cosmopsychism / Cosmological Non-Reduction* to escape bottom-up subject-summing.",
    "teachingTakeaway": "Goff (2009) himself helped expose why micro-subject summing fails—driving his later search for *Phenomenal Bonding* and *Cosmopsychism*!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Wrong Sub-Debate",
        "whyTempting": "Mixes MR.",
        "refutation": "Corkscrews belong to Polger–Shapiro’s MR audit, not panpsychism."
      },
      "2": {
        "trapName": "Wrong Framework",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Total Flip",
        "whyTempting": "Nonsense.",
        "refutation": "Goff remains one of contemporary philosophy’s foremost consciousness realists."
      }
    }
  },
  {
    "id": "mmd-q295",
    "number": 295,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Functionalism vs. Multiple Realizability: Logical Independence",
    "sourceAnchor": "Polger (2004); Putnam (1967)",
    "stem": "Are **Functionalism** and **Multiple Realizability** strictly equivalent, or can one hold without the other?",
    "options": [
      "They are logically distinct: a *Realizer Functionalist* (Lewis) can hold that pain is defined functionally yet empirically turns out to be *uniquely realized* by one physical kind in our universe (no actual MR!), while a *non-functionalist* (e.g., structural/dynamical physicalist) can hold non-functional biological traits are multiply realized.",
      "They are 100% logically identical by definition.",
      "Functionalism logically forbids Multiple Realizability.",
      "Multiple Realizability strictly entails Mind-Brain Type Identity Theory."
    ],
    "correctIndex": 0,
    "correctExplanation": "Always separate *Functionalism* (what makes a state mental = its causal role) from *Multiple Realizability* (how many distinct physical mechanisms happen to implement that role)! Even if only *one* physical material in the cosmos could play role R (\"unique realization\"), Functionalism as a conceptual/metaphysical theory of *role-identity* could still be true!",
    "teachingTakeaway": "Functionalism = *what* defines mind (role); Multiple Realizability = *whether* >1 hardware type fills that role.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Textbook Conflation",
        "whyTempting": "Putnam introduced them together in 1967.",
        "refutation": "Distinct claims: *possibility* of MR vs. *actual* MR vs. *role-definition*."
      },
      "2": {
        "trapName": "Total Opposite",
        "whyTempting": "Nonsense.",
        "refutation": "Functionalism naturally invites MR."
      },
      "3": {
        "trapName": "Total Opposite",
        "whyTempting": "Nonsense.",
        "refutation": "MR is the primary objection *against* Type Identity."
      }
    }
  },
  {
    "id": "mmd-q296",
    "number": 296,
    "tier": "Basic",
    "subfield": "functionalism-multiple-realizability",
    "topic": "William James’s \"Mind-Dust\" Metaphor",
    "sourceAnchor": "William James, Principles of Psychology (1890), Vol. I, Ch. 6",
    "stem": "What famous 1890 critique did William James level against \"Mind-Dust\" theories (the direct ancestor of today’s **Combination Problem**)?",
    "options": [
      "Dust particles inside brains weigh too much for nerve transmission.",
      "Take 100 feelings and bundle them together in space—still *each* feeling remains shut inside its own little mind unless a brand-new synthesizing consciousness emerges above them, because \"private feelings cannot aggregate themselves into a 101st inclusive feeling\".",
      "William James proved atoms do not exist.",
      "Mind-dust proves Behaviorism is correct."
    ],
    "correctIndex": 1,
    "correctExplanation": "James (1890) wrote the immortal lines: \"Take a sentence of a dozen words, and take twelve men and tell to each one word. Then stand the men in a row or jam them in a bunch, and let each think of his word as intently as he will; nowhere will there be a consciousness of the whole sentence!\" That is literally the Subject-Summing Combination Problem!",
    "teachingTakeaway": "James’s 12-Word Sentence: 12 people each thinking 1 word in an elevator ≠ 1 mind thinking the 12-word sentence!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Literalism Joke",
        "whyTempting": "Plays on \"dust\".",
        "refutation": "False."
      },
      "2": {
        "trapName": "Historical Error",
        "whyTempting": "Random.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Wrong Era & View",
        "whyTempting": "Random.",
        "refutation": "James was not a behaviorist."
      }
    }
  },
  {
    "id": "mmd-q297",
    "number": 297,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Chalmers’ 2016 \"Constitutive Russellian Monism\" Trilemma",
    "sourceAnchor": "David Chalmers, \"The Combination Problem for Panpsychism\" (2016)",
    "stem": "Pulling together all threads of Subfield 3, what grand trilemma does David Chalmers (2016) conclude haunts **Constitutive Russellian Monism**?",
    "options": [
      "(1) Adopt Descartes’ pineal gland, (2) Accept Weak Supervenience, or (3) Embrace Blockhead.",
      "(1) Deny consciousness exists, (2) Deny brains exist, or (3) Deny logic exists.",
      "(1) Accept Type Identity, (2) Accept Occasionalism, or (3) Accept Behaviorism.",
      "(1) Keep micro-subjects (**Panpsychism**) → hit *Subject-Summing Combination Problem*; (2) Drop micro-subjects for unsensed micro-qualities (**Panqualityism**) → risk *Quality-to-Subject Zombie Gap*; (3) Go top-down (**Cosmopsychism**) → hit *Decombination / Individuation Problem*."
    ],
    "correctIndex": 3,
    "correctExplanation": "This 3-way map captures the exact cutting edge of 2016–2026 anti-physicalist metaphysics! Every exit out of the Hard Problem inside Russellian Monism lands on one of three frontier puzzles: Subject-Summing (Panpsychism), Quality-to-Subject Gap (Panqualityism), or Decombination (Cosmopsychism)—leaving Physicalists, Dualists, and Russellians locked in fierce 2020s competition!",
    "teachingTakeaway": "Russellian Monism’s 3-Cornered Map: Panpsychism (*Subject-Summing*) vs. Panqualityism (*Quality-to-Subject*) vs. Cosmopsychism (*Decombination*).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Random Suite Mix",
        "whyTempting": "Familiar terms.",
        "refutation": "Unrelated to Chalmers’ 2016 panpsychist trilemma."
      },
      "1": {
        "trapName": "Nihilistic Absurdity",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Wrong Views",
        "whyTempting": "Random.",
        "refutation": "None of those are Russellian Monisms."
      }
    }
  },
  {
    "id": "mmd-q298",
    "number": 298,
    "tier": "Advanced",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Fodor’s \"Language of Thought\" Link to Psychofunctionalism",
    "sourceAnchor": "Jerry Fodor, The Language of Thought (1975); Ned Block (1978)",
    "stem": "Why does Jerry Fodor’s *Language of Thought* hypothesis fit **Psychofunctionalism** rather than *Analytic Functionalism*?",
    "options": [
      "Because Psychofunctionalism equates thought with outward speech only.",
      "Because commonsense folk psychology never mentions internal syntactic mental sentences or working-memory symbol registers; those computational functional structures are empirically posited by *scientific cognitive psychology* to explain human productivity and systematicity.",
      "Because Fodor denies internal representations exist.",
      "Because folk platitudes explicitly define pain as \"C++ syntax arrays\"."
    ],
    "correctIndex": 1,
    "correctExplanation": "Ask your neighbor on the street what \"believing\" means—they will NEVER mention combinatorial Mentalese symbol arrays or attention bottlenecks! Those are empirical theoretical posits of *cognitive psychology* (**Psychofunctionalism**), bridging Philosophy of Mind (Suite 01) directly into Philosophy of Cognitive Science (Suite 04)!",
    "teachingTakeaway": "Folk platitudes give *Analytic Functionalism*; Mentalese symbol systems & cognitive buffers belong to empirical *Psychofunctionalism*!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Behaviorism Confusion",
        "whyTempting": "Random.",
        "refutation": "Opposite of Psychofunctionalism."
      },
      "2": {
        "trapName": "Total Flip",
        "whyTempting": "Nonsense.",
        "refutation": "Fodor is famous for *Representational Theory of Mind*."
      },
      "3": {
        "trapName": "Anachronism Joke",
        "whyTempting": "C++.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q299",
    "number": 299,
    "tier": "Intermediate",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Putnam’s Machine Functionalism vs. Pain as \"Disposition to Wince\"",
    "sourceAnchor": "Putnam, \"Psychological Predicates\" (1967)",
    "stem": "Why can two creatures with **completely identical behavioral dispositions** (neither ever winces or complains!) still differ on whether they feel pain under Functionalism?",
    "options": [
      "Because Functionalism measures pain purely by outward facial expressions.",
      "Because one could be a conscious **Super-Spartan** whose internal pain-node actively triggers deliberate stoic inhibition of wincing, whereas the other could be an **insensate rock/numb automaton** lacking any pain-node entirely!",
      "Because rocks and Super-Spartans share identical machine tables.",
      "Because Functionalism denies stoic training is possible."
    ],
    "correctIndex": 1,
    "correctExplanation": "Both a boulder and a trained Super-Spartan sit completely silently with zero wincing when poked! Behaviorism struggles to separate them; Functionalism separates them immediately by the *internal causal circuitry* (pain-state actively interacting with inhibitory willpower vs. total absence of nociceptive functional nodes).",
    "teachingTakeaway": "Zero output can mean \"nothing inside\" (rock) OR \"pain inside + stoic suppression\" (Super-Spartan)—only *internal functional topology* tells them apart!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Behaviorist Collapse",
        "whyTempting": "Swaps theories.",
        "refutation": "That describes Behaviorism, NOT Functionalism."
      },
      "2": {
        "trapName": "Absurd Equivalence",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Factual Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Putnam literally invented Super-Spartans to defend Functionalism."
      }
    }
  },
  {
    "id": "mmd-q300",
    "number": 300,
    "tier": "Expert",
    "subfield": "functionalism-multiple-realizability",
    "topic": "Grand Synthesis of Suite 01: Mind-Body Tension Map",
    "sourceAnchor": "Descartes (1641); Kim (2005); Block (1978, 1981); Polger & Shapiro (2016); Chalmers (2016)",
    "stem": "Tracing the complete arc of Suite 01—Dualism, Physicalism, Functionalism, and Russellian Monism—which diagnostic statement accurately maps the **unsolved central trade-off** across all four paradigms?",
    "options": [
      "Polger & Shapiro solved the Combination Problem permanently in 2016 by adopting Cartesian occasionalism.",
      "Cartesian/Property Dualism honors qualia & subject-irreducibility yet hits Interaction/Pairing & Causal Closure; Non-Reductive Physicalism & Functionalism honor autonomy & MR yet face Kim’s Exclusion & Block’s Absent Qualia; Type Identity beats Exclusion yet risks Chauvinism & the Explanatory Gap; Russellian Panpsychism closes physics & qualia together yet hits the Combination Problem.",
      "Davidson’s Anomalous Monism proved Block’s China Brain has phenomenal consciousness.",
      "Smart’s Topic-Neutral translations settled all 2026 AI consciousness debates once and for all."
    ],
    "correctIndex": 1,
    "correctExplanation": "Notice the magnificent \"conservation of philosophical difficulty\" across 385 years from Descartes (1641) to 2026: *Every* major theory of mind buys intuitive clarity in one corner by paying an exact metaphysical or empirical price elsewhere! Mastering Suite 01 means knowing *precisely* which bill comes due for each move.",
    "teachingTakeaway": "Every position pays a distinct tax: Dualism → **Interaction/Pairing**; NRP → **Exclusion**; Functionalism → **Absent Qualia / Grain MR**; Identity → **Chauvinism & Explanatory Gap**; Panpsychism → **Combination**!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Historical/Conceptual Mashup",
        "whyTempting": "Mixes 2016 book with 17th-century dualism.",
        "refutation": "Polger & Shapiro defend Identity Theory against cheap MR, unrelated to occasionalism or Combination."
      },
      "2": {
        "trapName": "Cross-Subfield Scramble",
        "whyTempting": "Famous names.",
        "refutation": "Davidson’s anomalism says nothing about China Brain qualia."
      },
      "3": {
        "trapName": "Overstatement",
        "whyTempting": "Smart is foundational.",
        "refutation": "Topic-neutrality left Kripkean conceivability and AI consciousness wide open."
      }
    }
  }
];
