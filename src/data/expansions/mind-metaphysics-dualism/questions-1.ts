import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart1: ExamQuestion[] = [
  {
    "id": "mmd-q061",
    "number": 61,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Masked Man Fallacy vs. Meditation VI",
    "sourceAnchor": "Descartes, Meditations II & Preface to the Reader (1641)",
    "stem": "Suppose someone argues: \"I can doubt that my brain exists right now, yet I cannot doubt that my mind exists; therefore, my mind is not my brain.\" Which logical fallacy does this argument commit?",
    "options": [
      "The Fallacy of Composition: inferring parts share the weight of the whole.",
      "The Post Hoc Fallacy: confusing temporal succession with causation.",
      "The Intensional (Masked Man) Fallacy: Leibniz’s Law applies to objective properties, not epistemic attitudes like \"is doubted by me\".",
      "The Gambler’s Fallacy: misjudging independent probabilities."
    ],
    "correctIndex": 2,
    "correctExplanation": "I can doubt that Superman is Clark Kent while knowing Superman flies, because \"can be doubted by me\" is an opaque intensional/epistemic predicate rather than an extensional property of the object itself. Descartes explicitly warned against this inference in the Preface and waited until Meditation VI’s complete-essence conceivability proof.",
    "teachingTakeaway": "Leibniz’s Law breaks down inside belief/doubt contexts (\"Lois Lane knows X ≠ Lois Lane knows Y\").",
    "distractorAnalysis": {
      "0": {
        "trapName": "Wrong Fallacy Label",
        "whyTempting": "Composition deals with part-whole transfers.",
        "refutation": "Doubting X while affirming Y is an epistemic/intensional substitution failure, not part-whole transfer."
      },
      "1": {
        "trapName": "Causal Mix-up",
        "whyTempting": "Irrelevant.",
        "refutation": "This is a non-causal modal/epistemic identity inference."
      },
      "3": {
        "trapName": "Probability Mix-up",
        "whyTempting": "Irrelevant.",
        "refutation": "No probabilistic independence is involved."
      }
    }
  },
  {
    "id": "mmd-q062",
    "number": 62,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Principal Attributes in Descartes’ Principles",
    "sourceAnchor": "Descartes, Principles of Philosophy I.53 (1644)",
    "stem": "In Descartes’ *Principles of Philosophy*, why cannot one single created substance possess BOTH thought and extension as its principal attributes?",
    "options": [
      "Because Aristotle had already proved humans possess three separate souls.",
      "Because Descartes held that thought is actually a geometric mode of spatial extension.",
      "Because each substance has exactly one principal attribute constituting its essence (thought for mind, extension for body), and all other properties are merely *modes* presupposing that single attribute.",
      "Because Descartes believed God lacked the power to create extended matter."
    ],
    "correctIndex": 2,
    "correctExplanation": "For Descartes, every created substance has *one* principal attribute defining what kind of substance it is: imagining and willing are *modes* of thought; shape and motion are *modes* of extension. Because thought and extension are conceptually complete and mutually exclusive, no single finite substance can bear both as principal essences.",
    "teachingTakeaway": "Descartes’ ontology is Principal Attribute + Modes: shape presupposes extension; doubting presupposes thought.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Aristotelian Misattribution",
        "whyTempting": "Aristotle spoke of nutritive, sensitive, and rational soul-capacities.",
        "refutation": "Descartes rejected the Aristotelian vegetative/sensitive soul hierarchy."
      },
      "1": {
        "trapName": "Hobbesian Inversion",
        "whyTempting": "Thomas Hobbes argued precisely this in Third Objections!",
        "refutation": "That is *Hobbes’s* materialist objection to Descartes, not Descartes’ own view."
      },
      "3": {
        "trapName": "Theological Error",
        "whyTempting": "Descartes does appeal to God’s power.",
        "refutation": "Descartes affirms God *did* create extended matter in Meditation VI."
      }
    }
  },
  {
    "id": "mmd-q063",
    "number": 63,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Hobbes’s Materialist Objection to Descartes",
    "sourceAnchor": "Thomas Hobbes, Third Objections to Descartes’ Meditations (1641)",
    "stem": "In the Third Objections, how did Thomas Hobbes challenge Descartes’ inference from \"I am thinking\" to \"I am an immaterial thinking substance\"?",
    "options": [
      "Hobbes endorsed Malebranche’s occasionalism to defend Descartes.",
      "Hobbes claimed that only angels possess spatial extension.",
      "Hobbes argued that from \"I am walking\" we do not infer \"I am a walking (incorporeal walk-substance)\"; similarly, the subject performing the act of thinking could well be a *material* physical body.",
      "Hobbes argued that thinking does not exist at all in human beings."
    ],
    "correctIndex": 2,
    "correctExplanation": "Hobbes distinguished the *subject* that thinks from the *activity* of thinking: just as \"I dance\" doesn’t prove I am an immaterial dancing-substance rather than a dancing body, \"I think\" doesn’t show the thinker is unextended—the thinker could be physical matter! Descartes replied that unlike walking (a mode of extension), *thought* has zero conceptual connection to extension.",
    "teachingTakeaway": "Hobbes’s \"walking\" analogy tests whether an activity requires an immaterial substance rather than a material actor.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Historical Scramble",
        "whyTempting": "Malebranche wrote decades later.",
        "refutation": "Hobbes opposed dualism altogether."
      },
      "1": {
        "trapName": "Inverted Ontology",
        "whyTempting": "Nonsense.",
        "refutation": "Hobbes was a corporealist materialist about everything finite."
      },
      "3": {
        "trapName": "Eliminativist Misreading",
        "whyTempting": "Hobbes was a strict materialist.",
        "refutation": "Hobbes held thinking is physical motion in the brain/body, not non-existent."
      }
    }
  },
  {
    "id": "mmd-q064",
    "number": 64,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Gassendi’s Interaction Challenge",
    "sourceAnchor": "Pierre Gassendi, Fifth Objections (1641)",
    "stem": "Before Princess Elisabeth wrote her 1643 letters, what spatial paradox did Pierre Gassendi press in the Fifth Objections regarding how an unextended soul unites with a physical body?",
    "options": [
      "Union and contact require surfaces touching surfaces; an unextended point-like soul lacks surface or size, so how can it mingle with or move a physical pineal gland—or even be located inside the head?",
      "Gassendi argued that pineal glands only exist in birds.",
      "Gassendi objected that human souls are actually located in the liver.",
      "An unextended soul would exceed the speed of light inside arterial blood."
    ],
    "correctIndex": 0,
    "correctExplanation": "Gassendi anticipated Elisabeth’s spatial critique in the Fifth Objections (1641), asking how an unextended substance can have any relation of *union* or *touching* with an extended brain without itself having spatial extension—a puzzle Descartes dismissed cursorily for Gassendi yet engaged deeply with Elisabeth.",
    "teachingTakeaway": "Gassendi raised the \"contact/union\" spatial worry in 1641; Elisabeth sharpened it with *mechanistic motion-physics* in 1643.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Biological Falsehood",
        "whyTempting": "Random detail.",
        "refutation": "Descartes specifically dissected human and animal pineal glands."
      },
      "2": {
        "trapName": "Galenic Confusion",
        "whyTempting": "Galen linked the liver to natural spirits.",
        "refutation": "Gassendi’s objection targets *non-extension* anywhere, not hepatic anatomy."
      },
      "3": {
        "trapName": "Relativity Anachronism",
        "whyTempting": "Speed of light is modern physics.",
        "refutation": "Gassendi argued via Epicurean/atomist contact mechanics."
      }
    }
  },
  {
    "id": "mmd-q065",
    "number": 65,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Descartes’ Three Primitive Notions",
    "sourceAnchor": "Descartes to Elisabeth (21 May 1643)",
    "stem": "In his 21 May 1643 reply to Elisabeth, what are the \"three primitive notions\" Descartes claims ground all human knowledge?",
    "options": [
      "(1) Father, (2) Son, and (3) Pre-Established Harmony.",
      "(1) Logic, (2) Behavior, and (3) Functional Ramsey Sentences.",
      "(1) Soul (thought alone), (2) Body (extension, shape, motion), and (3) the *Union* of soul and body (grasped directly through everyday life and sensation, rather than pure intellect or geometric imagination).",
      "(1) Atoms, (2) Void, and (3) Quantum Entanglement."
    ],
    "correctIndex": 2,
    "correctExplanation": "Descartes replied that Elisabeth was trying to understand the third primitive notion (*mind-body union*) using categories belonging to the second (*extension/contact*)! Each primitive notion has its own epistemic mode: intellect grasps soul; intellect + imagination grasp body; ordinary embodied living and sensation grasp the *union*.",
    "teachingTakeaway": "Descartes tried to label Elisabeth’s question a *category mistake* across primitive notions—yet Elisabeth replied that \"experiencing union\" still doesn’t explain *how* interaction works!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Theological Scramble",
        "whyTempting": "Pre-established harmony is Leibniz.",
        "refutation": "Not Descartes’ three primitive notions."
      },
      "1": {
        "trapName": "20th-Century Anachronism",
        "whyTempting": "Functionalism terms.",
        "refutation": "Anachronistic."
      },
      "3": {
        "trapName": "Modern Physics Swap",
        "whyTempting": "Uses atomist/modern language.",
        "refutation": "Descartes rejected atoms and void (identifying space with matter) and preceded quantum mechanics."
      }
    }
  },
  {
    "id": "mmd-q066",
    "number": 66,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Elisabeth’s \"Vapours / Materiality\" Hypothesis",
    "sourceAnchor": "Elisabeth to Descartes (1 July 1643)",
    "stem": "In her July 1643 letter, why did Princess Elisabeth write that it would be \"easier for me to concede matter and extension to the soul than to concede the capacity of moving a body and being moved by it to an immaterial thing\"?",
    "options": [
      "Because Elisabeth was a secret follower of Bishop Berkeley’s immaterialist idealism.",
      "Because empirical illnesses (\"vapours\" or fever) manifestly disrupt clear thinking—making it vastly more coherent to hypothesize that the mind itself possesses unknown material/extended properties than to posit mysterious immaterial-to-material causal magic.",
      "Because Elisabeth proved algebraically that souls weigh exactly 14 grams.",
      "Because Descartes had already converted to materialism in June 1643."
    ],
    "correctIndex": 1,
    "correctExplanation": "Elisabeth observed two decisive facts: (1) mental powers fluctuate directly with bodily fever and physical fatigue, and (2) we have no positive grasp of how unextended things push extended things. Therefore, attributing unknown *extended/material* powers to thought is far less mysterious than Cartesian interactionism—making Elisabeth a brilliant early forerunner of naturalism/property-physicalism.",
    "teachingTakeaway": "Elisabeth didn’t just nitpick Descartes—she used clinical mind-body dependence (\"vapours\") to motivate *materializing* the mind!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Idealist Inversion",
        "whyTempting": "Berkeley came later.",
        "refutation": "Elisabeth leaned toward *matter/extension* in the soul, the exact opposite of Berkeleyan immaterialism."
      },
      "2": {
        "trapName": "Folklore Error",
        "whyTempting": "Weight-of-soul myth.",
        "refutation": "Pure fiction."
      },
      "3": {
        "trapName": "Factual Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Descartes remained a staunch substance dualist until death."
      }
    }
  },
  {
    "id": "mmd-q067",
    "number": 67,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Why the Pineal Gland?",
    "sourceAnchor": "Descartes, The Passions of the Soul I.31–32 (1649)",
    "stem": "What anatomical feature led Descartes to single out the *pineal gland* (conarium) as the principal seat of mind-body interaction?",
    "options": [
      "Unlike almost every other brain structure—which comes in paired left-and-right symmetrical halves—the pineal gland is a *single, centrally located* organ capable of uniting dual visual/auditory inputs into one unified conscious perception.",
      "Because the pineal gland contains zero physical atoms and is literally made of pure thought.",
      "Because EEG electrodes in 1649 measured maximum voltage in the pineal gland.",
      "Because animals lack pineal glands entirely, proving only humans have souls."
    ],
    "correctIndex": 0,
    "correctExplanation": "Because humans have two eyes and two ears yet experience *one* unified visual/auditory scene, Descartes sought an unpaired central brain structure where incoming \"animal spirits\" from both sides converge—identifying the pineal gland (wrongly thinking it sat suspended in cerebral ventricles and was uniquely central in humans).",
    "teachingTakeaway": "Descartes picked the pineal gland as a solution to the **sensory binding / unity problem** (\"two eyes → one experience\")!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Substance Confusion",
        "whyTempting": "Tempting if you confuse seat-of-interaction with soul itself.",
        "refutation": "For Descartes, the pineal gland is 100% *physical matter* (res extensa), never made of thought."
      },
      "2": {
        "trapName": "Tech Anachronism",
        "whyTempting": "EEG is 20th-century.",
        "refutation": "Hans Berger invented human EEG in 1924."
      },
      "3": {
        "trapName": "Anatomical Falsehood",
        "whyTempting": "Descartes wrongly thought animals lacked rational souls.",
        "refutation": "Animals also have pineal glands (Descartes dissected sheep/calves); he simply thought animal pineal glands moved mechanically without rational soul."
      }
    }
  },
  {
    "id": "mmd-q068",
    "number": 68,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Leibniz’s Mill Argument",
    "sourceAnchor": "G. W. Leibniz, Monadology §17 (1714)",
    "stem": "In Leibniz’s famous \"Mill\" thought experiment (*Monadology* §17), if we blow up a brain to the size of a mechanical windmill and walk inside among its pushing gears and levers, what does Leibniz claim we will NEVER find?",
    "options": [
      "Any evidence that Leibniz rejected Pre-Established Harmony.",
      "Anything that could *explain perception or consciousness*—we would see only physical parts pushing one another, never a conscious experience itself.",
      "Any blood vessels or anatomical structures.",
      "Any physical motion, forces, or mechanical gears."
    ],
    "correctIndex": 1,
    "correctExplanation": "Leibniz’s Mill is the great 18th-century ancestor of the Explanatory Gap / Hard Problem: walking inside a giant mechanical brain reveals shapes, motions, and colliding physical parts—never *perception*! Leibniz uses this to argue perception cannot arise from mechanical aggregates of extended parts, requiring simple indivisible substances (monads).",
    "teachingTakeaway": "Walk inside a scaled-up brain-mill: you see colliding parts, zero felt redness → early precursor to Chalmers’ Hard Problem!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Self-Contradiction",
        "whyTempting": "Nonsense.",
        "refutation": "Leibniz uses the Mill to *support* his monadology and Pre-Established Harmony."
      },
      "2": {
        "trapName": "Literalism Error",
        "whyTempting": "Focuses on \"mill\" literally.",
        "refutation": "The mill is a metaphor for any physical-mechanical cognitive engine."
      },
      "3": {
        "trapName": "Opposite Claim",
        "whyTempting": "Misreads the thought experiment.",
        "refutation": "Leibniz explicitly says physical gears and pushing parts ARE precisely what you *would* find."
      }
    }
  },
  {
    "id": "mmd-q069",
    "number": 69,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Malebranche’s \"No True Cause\" Argument",
    "sourceAnchor": "Nicolas Malebranche, The Search After Truth VI.2.3 (1674–75)",
    "stem": "How does Malebranche argue for Occasionalism by attacking *all* finite causation (not just mind-body causation)?",
    "options": [
      "Because billiard balls are actually conscious monads that choose when to bounce.",
      "Because Malebranche held that only human brains cause physical events.",
      "A true cause is one between which and its effect the mind perceives a *necessary connection*; we perceive no necessary connection between a billiard ball’s impact and motion—nor between a finite volition and an arm rising—so only an omnipotent God’s will has true necessary causal efficacy.",
      "Because Malebranche denied God has any causal power in nature."
    ],
    "correctIndex": 2,
    "correctExplanation": "Malebranche anticipated David Hume’s critique of necessary connection! Inspecting collision between Ball A and Ball B—or between my desire and my arm—reveals *no intelligible necessity* forcing the effect. Because only God’s omnipotent will bears a *necessary* link to what He wills, finite volitions and bodily impacts are merely *occasional causes* triggering God’s consistent laws.",
    "teachingTakeaway": "Malebranche found Hume’s \"no necessary connection\" problem 65 years before Hume—and plugged *God* into the gap where Hume put *habit*!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Panpsychist Confusion",
        "whyTempting": "Leibniz’s monads have perception.",
        "refutation": "Malebranche was a strict Cartesian about matter: bodies are wholly passive, inert res extensa."
      },
      "1": {
        "trapName": "Physicalist Projection",
        "whyTempting": "Opposite view.",
        "refutation": "Malebranche denied finite brains possess independent causal power."
      },
      "3": {
        "trapName": "Complete Inversion",
        "whyTempting": "Absurd.",
        "refutation": "God is the *sole* true cause in Malebranche’s occasionalism."
      }
    }
  },
  {
    "id": "mmd-q070",
    "number": 70,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Kim’s Pairing Problem: Soul-to-Soul Interaction",
    "sourceAnchor": "Jaegwon Kim, \"Lonely Souls\" (2001) & Physicalism, or Something Near Enough (2005)",
    "stem": "Why does Kim title his classic essay on the Pairing Problem *\"Lonely Souls\"*—arguing non-spatial substance dualism fails even for *disembodied soul-to-soul telepathy*?",
    "options": [
      "Because Descartes proved only one solitary human soul exists in the entire universe.",
      "Because disembodied souls forget all human languages immediately upon bodily death.",
      "Because if two non-spatial souls (S_1, S_2) lack spatial coordinates or physical bodies, nothing can ground why S_1’s thought causally triggers a reply in S_2 rather than in a third indiscernible soul S_3 (or even S_1 itself)—leaving immaterial souls causally isolated from one another.",
      "Because Kim believes Cartesian dualism entails Berkeleyan solipsism logically."
    ],
    "correctIndex": 2,
    "correctExplanation": "Even if a dualist gives up on souls moving heavy physical bodies and imagines pure disembodied heaven-communities of souls chatting via mental causation, Kim points out the Pairing Problem *still* strikes! Without spatial dimensions or physical causal conduits, nothing picks out *which* target soul receives Soul 1’s causal influence over an identical duplicate soul—so non-spatial souls would be \"lonely souls\" trapped in causal isolation.",
    "teachingTakeaway": "Non-spatiality doesn’t just break *mind-to-body* causation—it breaks *mind-to-mind* causation too (\"Lonely Souls\")!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Solipsism Misattribution",
        "whyTempting": "Plays on the word \"lonely\".",
        "refutation": "Descartes proves many bodies/minds exist via non-deceiving God."
      },
      "1": {
        "trapName": "Linguistic Distractor",
        "whyTempting": "Irrelevant.",
        "refutation": "Kim’s argument is metaphysical about causal pairing, not vocabulary memory."
      },
      "3": {
        "trapName": "Overstatement",
        "whyTempting": "Solipsism sounds similar to loneliness.",
        "refutation": "Kim’s point is causal isolation between *multiple* co-existing non-spatial souls, not ontological solipsism."
      }
    }
  },
  {
    "id": "mmd-q071",
    "number": 71,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Bailey, Rasmussen & Van Horn on Pairing",
    "sourceAnchor": "Andrew M. Bailey, Joshua Rasmussen & Luke Van Horn, \"No Pairing Problem\" (Philosophical Studies, 2011)",
    "stem": "How do contemporary dualist metaphysicians (e.g., Bailey, Rasmussen & Van Horn 2011; Plantinga 2007) try to escape Kim’s Pairing Problem?",
    "options": [
      "By denying Kim’s premise that pairing requires *spatial* relations: instead, Soul A can bear a primitive, intrinsic *individually-directed causal power* (\"essentially disposed to act on Body A\") or an irreducible *particularity/haecceity* relation that grounds causal targeting without spatial coordinates.",
      "By asserting that Body A and Body B are numerically the exact same object.",
      "By accepting epiphenomenalism so souls never interact with anything.",
      "By conceding that souls are physically identical to hepatic liver enzymes."
    ],
    "correctIndex": 0,
    "correctExplanation": "Critics of Kim challenge his hidden *spatial-pairing premise*: at the fundamental level of physics itself, why does Electron A entangle with or push Electron B? Ultimately fundamental causal relations or individual causal powers (*thisness*-directed powers, or Plantinga’s haecceitistic pairing) don’t always reduce to 3D geometry—so a non-spatial soul could have primitive causal ties to *this* specific body.",
    "teachingTakeaway": "Dualist counterattack on Kim: \"Even fundamental physics eventually hits brute causal pairings—why demand spatial coordinates only for souls?\"",
    "distractorAnalysis": {
      "1": {
        "trapName": "Logical Contradiction",
        "whyTempting": "Would dissolve twins.",
        "refutation": "Body A and Body B are stipulated to be two distinct duplicate bodies."
      },
      "2": {
        "trapName": "Surrender",
        "whyTempting": "Epiphenomenalism does avoid interaction.",
        "refutation": "Bailey et al. specifically defend *interactionist* dualism by refuting the Pairing Problem."
      },
      "3": {
        "trapName": "Absurd Materialism",
        "whyTempting": "Nonsense.",
        "refutation": "No dualist identifies souls with liver enzymes."
      }
    }
  },
  {
    "id": "mmd-q072",
    "number": 72,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Jackson’s \"Polar Bear Coat\" Pleiotropy Reply",
    "sourceAnchor": "Frank Jackson, \"Epiphenomenal Qualia\" (Philosophical Quarterly, 1982)",
    "stem": "When critics asked Frank Jackson (1982), \"If qualia are causally useless epiphenomena, why would Darwinian natural selection ever evolve agonizing pain?\", how did Jackson reply?",
    "options": [
      "Jackson conceded that animals feel zero pain.",
      "Jackson replied that pain qualia actually push motor neurons directly with tiny quantum forces.",
      "Jackson argued Darwinian evolution is false and qualia were implanted directly by Malebranche’s occasionalism.",
      "Just as a polar bear’s thick white coat evolved for warmth while *incidentally* adding unhelpful weight (a pleiotropic by-product), brain states evolved for adaptive avoidance behavior while *incidentally* throwing off epiphenomenal pain qualia as side-effects."
    ],
    "correctIndex": 3,
    "correctExplanation": "In 1982, Jackson defended epiphenomenalism against evolutionary skepticism using *biological by-products (spandrels / pleiotropy)*: selection targets brain state P because P wires withdrawal behavior B; if physical laws happen to link P with epiphenomenal pain Q, Q rides along passively for free, just as a heavy fur coat’s weight rides along with its insulation value!",
    "teachingTakeaway": "Jackson’s polar bear reply explains *why* qualia track survival behavior—yet still leaves *self-stultification* (\"how can you know/talk about Q?\") open!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Cartesian Brute Error",
        "whyTempting": "Descartes’ bête-machine thesis.",
        "refutation": "Jackson attributes qualia to humans and sentient animals alike."
      },
      "1": {
        "trapName": "Interactionist Slip",
        "whyTempting": "Forgets Jackson was defending *epiphenomenalism*.",
        "refutation": "Jackson’s 1982 position strictly denies qualia exert *any* force on motor neurons."
      },
      "2": {
        "trapName": "Anti-Evolution Misreading",
        "whyTempting": "Some dualists reject naturalism.",
        "refutation": "Jackson (1982) explicitly accepts standard Darwinian evolutionary biology."
      }
    }
  },
  {
    "id": "mmd-q073",
    "number": 73,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Why Jackson Later Abandoned Epiphenomenalism",
    "sourceAnchor": "Frank Jackson, \"Postscript on Qualia\" (1998) & Mind, Method and Conditionals (1998)",
    "stem": "Why did Frank Jackson famously change his mind by the late 1990s and abandon *both* Epiphenomenalism and his anti-physicalist Knowledge Argument?",
    "options": [
      "Because Jackson accepted Ned Block’s China Brain as fully conscious.",
      "Two converging reasons: (1) epiphenomenalism made our talk/beliefs about qualia causally disconnected from qualia themselves, and (2) he embraced *Representationalism + A Priori Physicalism* (Canberra Plan), arguing Mary gains only a new *representational mode/ability* rather than a non-physical fact.",
      "Because Jackson converted to Galen Strawson’s Constitutive Panpsychism.",
      "Because neuroscience discovered an immaterial pineal fluid in 1997."
    ],
    "correctIndex": 1,
    "correctExplanation": "In a famous philosophical reversal, Jackson became convinced that epiphenomenalism faces unbearable tension explaining how our *claims about Mary’s qualia* connect causally to those qualia—leading him to join David Lewis’s Canberra Plan and representationalist physicalism (\"what it’s like\" = a physical sensory representation).",
    "teachingTakeaway": "Even the author of *Epiphenomenal Qualia* eventually walked away because epiphenomenalism couldn’t explain *how qualia inform our beliefs about qualia*!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Irrelevant Detail",
        "whyTempting": "Functionalists debate China Brain.",
        "refutation": "Jackson’s reversal centered on representationalism and the causal/epistemic problems of epiphenomenalism."
      },
      "2": {
        "trapName": "Wrong Turn",
        "whyTempting": "Chalmers moved toward Russellian monism.",
        "refutation": "Jackson moved toward *physicalism*, not panpsychism."
      },
      "3": {
        "trapName": "Fictional Discovery",
        "whyTempting": "Nonsense.",
        "refutation": "No such fluid exists."
      }
    }
  },
  {
    "id": "mmd-q074",
    "number": 74,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Cartesian Animal Automatism (Bête-Machine)",
    "sourceAnchor": "Descartes, Discourse on the Method Part V (1637)",
    "stem": "In *Discourse on the Method* Part V, why did Descartes argue that non-human animals lack rational minds (*res cogitans*) and operate as pure biological machines?",
    "options": [
      "Because animals lack brains, nerves, and pineal glands.",
      "Because animals lack *flexible universal language* capable of responding creatively to novel situations and lack *general reason* adaptable across arbitrary domains—showing only rigid instinctual organs.",
      "Because animals were proven to run on Leibnizian pre-established harmony without mechanics.",
      "Because Descartes denied animals have physical bodies."
    ],
    "correctIndex": 1,
    "correctExplanation": "Descartes proposed two behavioral tests separating mechanical automata from rational minds: (1) creative, context-sensitive linguistic speech (beyond parroting fixed triggers), and (2) domain-general reasoning rather than specialized reflex triggers. Because he equated mind strictly with conscious *thought/reason*, he controversially denied animals rational souls.",
    "teachingTakeaway": "Descartes’ 1637 *language + general-intelligence test* is a direct historical ancestor of the 1950 Turing Test!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Anatomical Error",
        "whyTempting": "Thinks \"automatism\" means \"empty shell\".",
        "refutation": "Descartes was an active anatomist who praised complex animal nerves, muscles, and hydraulic brain mechanisms."
      },
      "2": {
        "trapName": "Author Mix-up",
        "whyTempting": "Leibniz came decades later.",
        "refutation": "Descartes held animals are purely mechanical automata."
      },
      "3": {
        "trapName": "Idealist Flip",
        "whyTempting": "Absurd.",
        "refutation": "For Descartes, animals ARE *purely* physical bodies (*res extensa*)."
      }
    }
  },
  {
    "id": "mmd-q075",
    "number": 75,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Phenomenal Concept Strategy vs. Modal Dualism",
    "sourceAnchor": "Brian Loar (1990); Katalin Balog (2012); David Papineau (2002)",
    "stem": "How does the *Phenomenal Concept Strategy* (PCS) try to defeat both Descartes’ Conceivability Argument and Chalmers’ Zombie Argument without denying the existence of qualia?",
    "options": [
      "PCS argues that our introspective *phenomenal concepts* (e.g., \"this feeling!\") refer to neural states via direct *recognitional/quotational* modes of presentation that are conceptually isolated from physical concepts—explaining *why* zombies feel conceivable even though consciousness IS metaphysically identical to brain processes.",
      "PCS argues that phenomenal concepts refer exclusively to non-physical ectoplasmic substances.",
      "PCS accepts that zombies are metaphysically possible while redefining \"physicalism\" to allow them.",
      "PCS adopts Frankish’s illusionism, denying that phenomenal states exist."
    ],
    "correctIndex": 0,
    "correctExplanation": "PCS is the heavyweight physicalist answer to modal dualism! Instead of denying qualia (illusionism) or claiming you can deduce redness from physics (a priori physicalism), PCS diagnoses the *concepts*: phenomenal concepts point at brain states directly \"from the inside\" without revealing neural structure—so \"P without Q\" feels completely coherent conceptually even though P *metaphysically necessitates* Q.",
    "teachingTakeaway": "Dualists see a gap in *reality*; Phenomenal Concept Strategists locate that exact same gap inside our *two disconnected conceptual filing systems* (neuro-concepts vs. first-person quotational concepts)!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Dualist Collapse",
        "whyTempting": "Misses PCS’s physicalist goal.",
        "refutation": "PCS is a physicalist strategy: phenomenal concepts refer to *physical* brain properties."
      },
      "2": {
        "trapName": "Modal Surrender",
        "whyTempting": "Confuses epistemic conceivability with possibility.",
        "refutation": "PCS firmly denies zombies are *metaphysically* possible!"
      },
      "3": {
        "trapName": "Illusionism Confusion",
        "whyTempting": "Both answer zombie intuition.",
        "refutation": "PCS insists qualia are real physical brain states, NOT illusions."
      }
    }
  },
  {
    "id": "mmd-q076",
    "number": 76,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Chalmers’ Master Argument Against PCS",
    "sourceAnchor": "David Chalmers, \"Phenomenal Concepts and the Explanatory Gap\" (2007)",
    "stem": "How does David Chalmers’ \"Master Argument\" attack the Phenomenal Concept Strategy (PCS)?",
    "options": [
      "Chalmers proves that brains contain zero concepts at all.",
      "Chalmers argues PCS collapses into Malebranche’s occasionalism.",
      "Chalmers concedes PCS works completely and converts to Type Identity Theory.",
      "Either (1) a physicalist zombie could possess the *same* functional/psychological mechanisms underpinning phenomenal concepts (making PCS fail to explain our epistemic situation physically, since zombies wouldn’t really know *phenomenal* concepts), OR (2) the psychological feature explaining PCS’s concepts itself isn’t physically explainable—recreating the explanatory gap one level up."
    ],
    "correctIndex": 3,
    "correctExplanation": "Chalmers’ dilemma for PCS (2007): Consider the thesis C (\"humans possess phenomenal concepts with epistemic feature E—explanatory isolation + direct acquaintance\"). Is C itself *physically explainable*? If YES, then a physical duplicate zombie possesses C too—contradicting the fact that zombies lack phenomenal acquaintance! If NO, then C itself resists physical explanation, proving the explanatory gap hasn’t been closed!",
    "teachingTakeaway": "Chalmers’ PCS trap: Can a *zombie* have genuine phenomenal concepts? If yes, PCS misses real acquaintance; if no, then phenomenal concepts aren’t physical!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Absurd Claim",
        "whyTempting": "Nonsense.",
        "refutation": "Chalmers obviously accepts humans possess concepts."
      },
      "1": {
        "trapName": "Irrelevant Tradition",
        "whyTempting": "Random dualist label.",
        "refutation": "Occasionalism has nothing to do with Chalmers’ 2007 dilemma."
      },
      "2": {
        "trapName": "Historical Falsehood",
        "whyTempting": "Opposite of Chalmers’ view.",
        "refutation": "Chalmers defends anti-physicalism (property dualism / Russellian monism)."
      }
    }
  },
  {
    "id": "mmd-q077",
    "number": 77,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Interactionist Property Dualism vs. Substance Dualism",
    "sourceAnchor": "Karl Popper & John Eccles (1977); David Chalmers (1996); E. J. Lowe (2008)",
    "stem": "Why might a contemporary dualist prefer *Interactionist Property Dualism* over *Cartesian Substance Dualism*—and what major objection do they STILL share?",
    "options": [
      "Because Substance Dualism denies that thoughts exist.",
      "Because Property Dualism proves souls survive brain death effortlessly.",
      "Interactionist Property Dualism avoids positing detachable ghost-substances (keeping minds anchored in physical brains), yet STILL violates Causal Closure of the Physical (CDP) by claiming non-physical properties deflect physical brain trajectories.",
      "Because Interactionist Property Dualism obeys Causal Closure completely."
    ],
    "correctIndex": 2,
    "correctExplanation": "Dropping immaterial *substances* avoids disembodied-soul puzzles (evolutionary origin, bodily persistence), yet keeping *non-physical downward interaction* still collides head-on with Causal Closure of the Physical (CDP) and physical conservation/Born-rule constraints!",
    "teachingTakeaway": "Switching from *Substance* to *Property* dualism drops the ghost—but if you keep *interaction*, Causal Closure still hits just as hard!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Absurd Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Substance dualism affirms thoughts are the essence of *res cogitans*."
      },
      "1": {
        "trapName": "Inverted Survival Logic",
        "whyTempting": "Conflates substance vs. property dualism.",
        "refutation": "Without an independent soul-substance, property dualism makes disembodied survival *harder*, not easier."
      },
      "3": {
        "trapName": "Closure Contradiction",
        "whyTempting": "Property dualism sounds more naturalistic.",
        "refutation": "*Interactionist* property dualism explicitly denies physical Causal Closure."
      }
    }
  },
  {
    "id": "mmd-q078",
    "number": 78,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Nida-Rümelin vs. Parfit on Brain-Split / Duplication",
    "sourceAnchor": "Martine Nida-Rümelin (2018) vs. Derek Parfit, Reasons and Persons (1984)",
    "stem": "Suppose your brain is split or duplicated into two qualitatively identical future bodies (Left and Right). Both Derek Parfit and Martine Nida-Rümelin inspect this case, yet draw polar-opposite conclusions. How do they differ?",
    "options": [
      "Parfit argues there is *no deep further fact* beyond psychological/physical continuity (\"which one am I?\" is an empty question); Nida-Rümelin argues from the first-person anticipatory perspective (\"either I will feel Left’s pain or I won’t\") that there *must* be a determinate, non-descriptive subject-fact beyond all physical/psychological facts.",
      "Parfit defends Cartesian immortal souls, while Nida-Rümelin endorses eliminative materialism.",
      "Both conclude that personal identity is strictly identical to fingerprint patterns.",
      "Nida-Rümelin argues split brains violate conservation of mass, while Parfit accepts substance dualism."
    ],
    "correctIndex": 0,
    "correctExplanation": "This is one of the cleanest contrasts in contemporary metaphysics of mind! Parfit uses fission/duplication to dissolve the non-reductive Cartesian ego (\"identity doesn’t matter; psychological connectedness does\"). Nida-Rümelin insists that when you imagine *facing* duplication tomorrow where Left gets tortured and Right gets bliss, \"whether I suffer tomorrow\" cannot be a mere linguistic convention—pointing to irreducible non-descriptive subjecthood!",
    "teachingTakeaway": "Same thought experiment, opposite morals: Parfit = \"no further fact\" (Reductionism); Nida-Rümelin = \"further determinate first-person fact\" (Neo-Cartesianism).",
    "distractorAnalysis": {
      "1": {
        "trapName": "Reversed Thinkers",
        "whyTempting": "Simply flips the names.",
        "refutation": "Parfit is the famous *anti*-Cartesian reductionist; Nida-Rümelin is the contemporary *Neo-Cartesian*."
      },
      "2": {
        "trapName": "Trivial Caricature",
        "whyTempting": "Absurd.",
        "refutation": "Neither reduces personal identity to fingerprints."
      },
      "3": {
        "trapName": "Mangled Positions",
        "whyTempting": "Mixes random buzzwords.",
        "refutation": "Parfit strictly rejects substance dualism; Nida-Rümelin’s argument is phenomenological/modal."
      }
    }
  },
  {
    "id": "mmd-q079",
    "number": 79,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Hylomorphism vs. Reductionism (The Frog in a Blender)",
    "sourceAnchor": "William Jaworski, Structure and the Metaphysics of Mind (2016)",
    "stem": "Why does William Jaworski use the vivid example of \"putting a living organism in a blender\" to illustrate Neo-Aristotelian Hylomorphism?",
    "options": [
      "Every microphysical atom (matter) remains in the container afterwards, yet the living organism and its mental/biological powers vanish—showing that *structure/form* is a real, ontologically irreducible principle rather than merely an aggregate of atoms.",
      "To defend logical behaviorism by reducing life to fluid turbulence.",
      "To prove that chemical atoms cease to obey gravity after biological death.",
      "Because putting a frog in a blender releases an invisible 21-gram Cartesian soul cloud."
    ],
    "correctIndex": 0,
    "correctExplanation": "Jaworski’s core point is anti-aggregate physicalism: you keep 100% of the *hyle* (carbon, hydrogen, oxygen, nitrogen atoms), yet lose the *frog* completely because you obliterated its dynamic *morphe* (organization/structure). Thus structure is neither a ghostly extra object nor an ignorable epiphenomenon.",
    "teachingTakeaway": "Keep all the atoms, destroy the structure → lose the mind/life. Structure is real without being ghost-stuff!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Behaviorist Mismatch",
        "whyTempting": "Irrelevant.",
        "refutation": "Hylomorphism is an ontological metaphysics of structured powers, not behaviorism."
      },
      "2": {
        "trapName": "Physics Nonsense",
        "whyTempting": "Exaggeration.",
        "refutation": "Gravity still governs every molecule in the beaker."
      },
      "3": {
        "trapName": "Cartesian Drift",
        "whyTempting": "Sounds anti-physicalist.",
        "refutation": "Jaworski explicitly rejects Cartesian immaterial substances."
      }
    }
  },
  {
    "id": "mmd-q080",
    "number": 80,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Does Hylomorphism Escape Kim’s Exclusion?",
    "sourceAnchor": "Jaworski (2016); Koons (2014); Kim’s Critique of Emergentism",
    "stem": "What is the sharpest dilemma physicalist critics (following Jaegwon Kim) press against Jaworski’s Neo-Aristotelian Hylomorphism?",
    "options": [
      "Because hylomorphism entails Block’s China Brain is conscious.",
      "Because hylomorphism requires denying that human brains contain carbon atoms.",
      "Because Aristotle never wrote anything about biological organisms or the soul.",
      "Either (1) structured organismic powers produce *no* trajectories differing from Standard Model microphysics—making \"irreducible form\" look dangerously like Subset/Non-Reductive Physicalism subject to Exclusion—OR (2) form alters microphysical trajectories, violating physical Causal Closure (Strong Emergence)."
    ],
    "correctIndex": 3,
    "correctExplanation": "This is the exact 2016–2026 frontier test for Neo-Aristotelian Hylomorphism! Jaworski rejects Kimian microphysical Causal Closure as a dogmatic reductionist prejudice, arguing that real higher-level structures constrain lower-level materials (citing systems biology). Physicalists press back: unless you show *where* microphysics actually breaks down inside synapses, doesn’t microphysical closure squeeze out hylomorphic structure?",
    "teachingTakeaway": "Ask every hylomorphist: \"Do atoms inside a living neuron obey *only* Standard Model physics, or does *form* bend their trajectories?\"",
    "distractorAnalysis": {
      "0": {
        "trapName": "Wrong Target",
        "whyTempting": "Mixes functionalism into hylomorphism.",
        "refutation": "Hylomorphists insist *living biological* organization matters—often *rejecting* China Brain computational equivalence!"
      },
      "1": {
        "trapName": "Matter-Denial Error",
        "whyTempting": "Confuses hylomorphism with idealism.",
        "refutation": "*Hyle* (matter) is one of hylomorphism’s two essential principles!"
      },
      "2": {
        "trapName": "Historical Falsehood",
        "whyTempting": "Absurd.",
        "refutation": "Aristotle literally wrote *De Anima* (\"On the Soul\") and foundational biological treatises."
      }
    }
  },
  {
    "id": "mmd-q081",
    "number": 81,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Descartes’ Methodological Doubt vs. Substance Ontology",
    "sourceAnchor": "Descartes, Meditations I–II (1641)",
    "stem": "In Meditation II, what exact conclusion does the *Cogito* (\"I am, I exist\" as a thinking thing) legitimately establish *before* Meditation VI’s Real Distinction proof?",
    "options": [
      "That \"I\" necessarily exist whenever I am thinking and am essentially a thinking thing—while *explicitly leaving open* (until Meditation VI) whether this thinking \"I\" might secretly turn out to be a bodily structure.",
      "That the pineal gland is made of immaterial light.",
      "That animals possess immortal rational souls.",
      "That external physical tables and chairs do not exist."
    ],
    "correctIndex": 0,
    "correctExplanation": "Descartes carefully says in Meditation II (AT VII 27): \"I do not yet know enough... Perhaps those very things I suppose to be nothing [my body] are in reality identical with the 'I' of which I am aware.\" He deliberately suspends judgment on mind-body non-identity until Meditation VI!",
    "teachingTakeaway": "Meditation II proves *I am a thinking thing*; ONLY Meditation VI proves *I am ONLY a thinking thing (and NOT my body)*.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pineal Mix-up",
        "whyTempting": "Famous Cartesian term.",
        "refutation": "The pineal gland is purely extended matter and isn’t used to prove the Cogito."
      },
      "2": {
        "trapName": "Complete Opposite",
        "whyTempting": "Random.",
        "refutation": "Descartes held animals are purely mechanical without rational souls."
      },
      "3": {
        "trapName": "Idealist Misreading",
        "whyTempting": "Med I doubts external bodies.",
        "refutation": "Hyperbolic *doubt* in Med I–II is methodological suspension, NOT dogmatic denial that bodies exist."
      }
    }
  },
  {
    "id": "mmd-q082",
    "number": 82,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Mental-to-Physical vs. Physical-to-Mental Causation",
    "sourceAnchor": "Descartes (1641); Jackson (1982); Kim (2005)",
    "stem": "Which direction of causation does **Epiphenomenalism** ACCEPT, and which direction does it REJECT?",
    "options": [
      "It ACCEPTS mental-to-physical causation and REJECTS physical-to-mental causation.",
      "It ACCEPTS both directions equally via the pineal gland.",
      "It ACCEPTS physical-to-mental causation (brain events cause qualia) and REJECTS mental-to-physical and mental-to-mental causation (qualia cause nothing).",
      "It REJECTS both directions completely (requiring divine occasionalism)."
    ],
    "correctIndex": 2,
    "correctExplanation": "Epiphenomenalism is strictly one-way upward causation: Physical → Qualia. Qualia are causal dead-ends: they never trigger motor neurons (Qualia → Physical = 0) AND never trigger subsequent thoughts/memories (Qualia → Qualia = 0).",
    "teachingTakeaway": "One-way valve: Physical → Phenomenal, never back down or sideways!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Inverted Arrow",
        "whyTempting": "Flips the direction.",
        "refutation": "That would make matter epiphenomenal (akin to mental causation without sensory reception)."
      },
      "1": {
        "trapName": "Interactionism Swap",
        "whyTempting": "Classic dualism.",
        "refutation": "Two-way pineal causation is Cartesian *Interactionism*."
      },
      "3": {
        "trapName": "Parallelism Swap",
        "whyTempting": "Both avoid physical violations.",
        "refutation": "Rejecting *both* directions describes *Parallelism* or *Occasionalism*, not Epiphenomenalism."
      }
    }
  },
  {
    "id": "mmd-q083",
    "number": 83,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Epiphenomenalism and Mental-to-Mental Causation",
    "sourceAnchor": "Frank Jackson (1982); Sven Walter (2007)",
    "stem": "Suppose someone says: \"Okay, maybe pain qualia can’t move my arm, yet surely my *felt pain* causes my *felt fear*!\" Why does consistent Epiphenomenalism deny even *mental-to-mental* qualia causation?",
    "options": [
      "Because felt fear itself is generated by its own neural supervenience/causal base P_fear; if P_pain already physically causes P_fear, which generates Q_fear, Q_pain is excluded from causing Q_fear just as in physical behavior.",
      "Because epiphenomenalists deny humans ever experience fear.",
      "Because Descartes proved mental states cannot follow one another in time.",
      "Because mental-to-mental causation violates conservation of angular momentum."
    ],
    "correctIndex": 0,
    "correctExplanation": "Even inside the mental realm, if Q_pain and Q_fear each require underlying brain processes (P_pain → P_fear → Q_fear), then Q_pain is just as causally redundant for Q_fear as it is for yelling \"Ouch!\"—two steam whistles don’t blow each other; the underlying engines drive both!",
    "teachingTakeaway": "Two puffs of steam from consecutive train whistles don’t push each other—the boiler underneath drives both!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Eliminativist Misread",
        "whyTempting": "Extreme.",
        "refutation": "Epiphenomenalists recognize fear qualia exist as by-products."
      },
      "2": {
        "trapName": "Temporal Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Mental states clearly occur sequentially in time."
      },
      "3": {
        "trapName": "Wrong Domain Error",
        "whyTempting": "Angular momentum is physical.",
        "refutation": "Qualia-to-qualia causation doesn’t directly involve physical angular momentum; it fails via *causal closure/common physical cause* of P_pain → P_fear."
      }
    }
  },
  {
    "id": "mmd-q084",
    "number": 84,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Leibniz’s Two Clocks Analogy",
    "sourceAnchor": "Leibniz, \"Second Explanation of the New System\" (1696)",
    "stem": "In Leibniz’s famous \"Two Clocks\" analogy comparing solutions to the mind-body problem, what do the three clockmaker methods represent?",
    "options": [
      "(1) Identity Theory, (2) Functionalism, and (3) Eliminativism.",
      "(1) Mutual physical influence between clocks = *Cartesian Interactionism* (impossible for mind/body); (2) A craftsman constantly adjusting the second clock manually = *Occasionalism*; (3) Engineering both clocks with supreme precision from the start so they keep exact time independently = *Pre-Established Harmony*.",
      "(1) Pineal gland, (2) Corpus callosum, and (3) Ventricles.",
      "(1) Hempel’s Dilemma, (2) Blockhead, and (3) Subset Realization."
    ],
    "correctIndex": 1,
    "correctExplanation": "Leibniz’s 1696 Two Clocks analogy is one of the clearest pedagogical maps in early modern philosophy: (1) direct mechanical coupling (\"way of influence\" = Descartes, broken because soul/body have incompatible natures); (2) continuous hand-tweaking (\"way of assistance\" = Malebranche’s Occasionalism, turning nature into perpetual miracles); (3) flawless initial craft (\"Pre-Established Harmony\" = Leibniz).",
    "teachingTakeaway": "Two perfectly synchronized independent clocks = Leibniz’s visual signature for Pre-Established Harmony.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Anachronistic List",
        "whyTempting": "20th-century mind theories.",
        "refutation": "Leibniz was comparing 17th-century dualisms."
      },
      "2": {
        "trapName": "Anatomical Scramble",
        "whyTempting": "Brain parts.",
        "refutation": "Leibniz’s analogy is about clock coordination, not brain regions."
      },
      "3": {
        "trapName": "Wrong Suite Era",
        "whyTempting": "20th-century puzzles.",
        "refutation": "Anachronistic."
      }
    }
  },
  {
    "id": "mmd-q085",
    "number": 85,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "E. J. Lowe’s Non-Cartesian Substance Dualism",
    "sourceAnchor": "E. J. Lowe, Subjects of Experience (1996) & Personal Agency (2008)",
    "stem": "How does E. J. Lowe’s \"Non-Cartesian Substance Dualism\" differ from Descartes’ classic substance dualism?",
    "options": [
      "Lowe denies that the self/person is completely *non-spatial* or pure thought—holding instead that persons are basic psychological substances *bearing physical properties* (like height and location) yet *distinct from* their biological bodies because their persistence conditions differ.",
      "Lowe claims persons are identical to single potassium ions in the hippocampus.",
      "Lowe argues persons are fictional narrative centers of gravity with no metaphysical reality.",
      "Lowe adopts Malebranche’s occasionalism and denies humans have physical bodies."
    ],
    "correctIndex": 0,
    "correctExplanation": "E. J. Lowe (1996, 2008) rejected Descartes’ \"unextended ghost\" while keeping *Substance Dualism*! On Lowe’s Non-Cartesian Substance Dualism, a *person* is a primitive substance distinct from their *body* (you and your corpse/body have different persistence conditions—you cannot survive as a corpse, whereas your body can!), yet you have physical properties like height and spatial location—sidestepping Kim’s non-spatial Pairing Problem!",
    "teachingTakeaway": "Substance Dualism ≠ \"non-spatial ghost\"! Lowe’s person-substance has spatial location and physical height, yet isn’t identical to the biological body.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Absurd Micro-Reduction",
        "whyTempting": "Nonsense.",
        "refutation": "Lowe explicitly argues persons are *irreducible* psychological subjects."
      },
      "2": {
        "trapName": "Dennettian Swap",
        "whyTempting": "Dennett called the self a \"center of narrative gravity\".",
        "refutation": "Lowe is a staunch realist about persisting person-substances, opposing Dennett’s fictionalism."
      },
      "3": {
        "trapName": "Occasionalist Error",
        "whyTempting": "Mixes dualisms.",
        "refutation": "Lowe defends real libertarian mental causation (\"fact-causation\" / intentional agency), not occasionalism."
      }
    }
  },
  {
    "id": "mmd-q086",
    "number": 86,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Split-Brain Evidence Against Cartesian Indivisibility",
    "sourceAnchor": "Roger Sperry (1968); Elizabeth Schechter, Self-Consciousness and \"Split\" Brains (2018)",
    "stem": "Why do neurophilosophers cite *split-brain* (corpus callosotomy) experiments as a direct empirical challenge to Descartes’ Meditation VI Divisibility Argument?",
    "options": [
      "Because split-brain surgery surgically cuts an immaterial soul physically in half with a scalpel.",
      "Physically severing the corpus callosum splits perceptual access and can induce conflicting right-hand vs. left-hand behavioral agency—suggesting psychological unity depends on physical neural connectivity and can be partially divided, contradicting Descartes’ premise that the mind is utterly indivisible.",
      "Because split-brain patients lose all consciousness permanently.",
      "Because split-brain patients prove the pineal gland controls language."
    ],
    "correctIndex": 1,
    "correctExplanation": "Descartes argued the mind is *utterly indivisible*, whereas bodies are divisible. Callosotomy physically divides interhemispheric white-matter tracts and produces striking behavioral/perceptual disunity (e.g., left hand buttoning a shirt while right hand unbuttons it; verbal left hemisphere confabulating over right-hemisphere stimuli)—showing cognitive unity tracks physical anatomical wiring!",
    "teachingTakeaway": "Cut the physical bridge (corpus callosum), and aspects of conscious unity fracture—empirically pressuring Descartes’ \"indivisible mind\".",
    "distractorAnalysis": {
      "0": {
        "trapName": "Literal Dualist Nonsense",
        "whyTempting": "Sounds vivid.",
        "refutation": "Surgeons cut axons, not immaterial souls."
      },
      "2": {
        "trapName": "Factual Error",
        "whyTempting": "Overstates impairment.",
        "refutation": "Split-brain patients remain fully conscious and remarkably normal in everyday un-lateralized life."
      },
      "3": {
        "trapName": "Anatomical Error",
        "whyTempting": "Mixes pineal gland with callosotomy.",
        "refutation": "Language lateralization involves left-hemisphere perisylvian cortex, not the pineal gland."
      }
    }
  },
  {
    "id": "mmd-q087",
    "number": 87,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Swinburne on Brain Transplants & Individuation",
    "sourceAnchor": "Richard Swinburne, The Evolution of the Soul (1997)",
    "stem": "In Swinburne’s hemisphere-transplant thought experiment (where your left hemisphere goes into Body A and your right hemisphere goes into Body B, with both survivors acting psychologically like you), what does Swinburne conclude?",
    "options": [
      "That the original person literally becomes numerically identical to BOTH Body A and Body B simultaneously.",
      "Because *physical and psychological continuity* are equal across both survivors yet it seems metaphysically determinate whether *I* wake up in Body A, Body B, or neither, personal identity requires a further immaterial soul-component (\"thisness\") beyond matter and memory.",
      "That personal identity reduces to physical fingernail continuity.",
      "That neither hemisphere can hold memories after transplantation."
    ],
    "correctIndex": 1,
    "correctExplanation": "Swinburne exploits the indeterminacy of fission: if you face a brain-split transplant tomorrow where Body A is tortured and Body B wins the lottery, \"Will *I* suffer or rejoice?\" feels like a real, all-or-nothing question—even if all physical and psychological facts are completely symmetric! Therefore, Swinburne argues, something non-physical (the soul) must settle which body carries *me*.",
    "teachingTakeaway": "Physical/psychological continuity splits 50/50 cleanly; first-person survival feels all-or-nothing → Swinburne infers an immaterial soul!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Transitivity Violation",
        "whyTempting": "Would explain symmetry.",
        "refutation": "By transitivity of identity, if P = A and P = B, then A = B—impossible when A and B are distinct bodies walking apart!"
      },
      "2": {
        "trapName": "Trivial Distractor",
        "whyTempting": "Joke option.",
        "refutation": "Obviously false."
      },
      "3": {
        "trapName": "Neuro-Myth",
        "whyTempting": "Factual detour.",
        "refutation": "Thought experiments assume biological feasibility to test *conceptual/metaphysical* identity criteria."
      }
    }
  },
  {
    "id": "mmd-q088",
    "number": 88,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Dualism vs. Parallelism vs. Epiphenomenalism",
    "sourceAnchor": "Kim, Philosophy of Mind (2011), Ch. 2",
    "stem": "Which dualist view holds that Mind → Body causation occurs AND Body → Mind causation occurs?",
    "options": [
      "Interactionist Dualism (e.g., Descartes, Hasker, Popper & Eccles).",
      "Epiphenomenalism (Huxley, Jackson 1982).",
      "Occasionalism (Malebranche).",
      "Psychophysical Parallelism (Leibniz)."
    ],
    "correctIndex": 0,
    "correctExplanation": "Only *Interactionist Dualism* affirms genuine two-way finite causation between mind and body (Body → Mind in perception/pain; Mind → Body in voluntary action). Epiphenomenalism allows only Body → Mind; Parallelism and Occasionalism deny direct finite causation in *both* directions.",
    "teachingTakeaway": "Map of dualist arrows: Interactionism (↔), Epiphenomenalism (Body → Mind only), Parallelism/Occasionalism (neither directly).",
    "distractorAnalysis": {
      "1": {
        "trapName": "One-Way Confusion",
        "whyTempting": "Body → Mind exists in epiphenomenalism.",
        "refutation": "Epiphenomenalism explicitly *denies* Mind → Body causation."
      },
      "2": {
        "trapName": "Divine-Only Confusion",
        "whyTempting": "Looks like interaction mediated by God.",
        "refutation": "Occasionalism denies finite minds and bodies exert direct causal power on each other."
      },
      "3": {
        "trapName": "Zero-Arrow Confusion",
        "whyTempting": "Both mind and body unfold together.",
        "refutation": "Parallelism denies *any* direct causal arrows between finite mind and body."
      }
    }
  },
  {
    "id": "mmd-q089",
    "number": 89,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Hume’s Critique of Substance & Causal Exclusion vs. Descartes",
    "sourceAnchor": "David Hume, A Treatise of Human Nature I.iv.5–6 (1739)",
    "stem": "How did David Hume turn Princess Elisabeth’s interaction puzzle upside down in the *Treatise of Human Nature* when evaluating mind-body causation?",
    "options": [
      "Hume proved Descartes’ pineal gland transmits Newtonian gravitational waves.",
      "Hume defended Cartesian *res cogitans* as directly observable via introspection.",
      "Hume argued that *a priori* nothing rules out any kind of object causing any other (since causation is known strictly by constant conjunction, not perceived mechanical necessity), YET simultaneously undermined Cartesian dualism by rejecting any introspectible \"simple, indivisible immaterial soul-substance\" behind fleeting perceptions.",
      "Hume endorsed Malebranche’s occasionalism completely."
    ],
    "correctIndex": 2,
    "correctExplanation": "Hume’s subtle double-move: (1) Against rationalists who claimed mind and body *cannot* interact because their essences look dissimilar, Hume countered that *anything may produce anything* a priori—only experience tells us what constantly conjoins with what! (2) Yet against Descartes’ substance dualism, Hume’s \"bundle theory\" reported finding only fleeting impressions/ideas in introspection, never an underlying indivisible *res cogitans*!",
    "teachingTakeaway": "Hume actually *rescued* mind-body causation from rationalist essence-bans (\"constant conjunction suffices!\"), while *dissolving* Descartes’ underlying soul-substance!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Physics Nonsense",
        "whyTempting": "Hume admired Newton.",
        "refutation": "Hume never attributed gravitational waves to the pineal gland."
      },
      "1": {
        "trapName": "Total Reversal",
        "whyTempting": "Famous contrast.",
        "refutation": "Hume’s *Bundle Theory of Self* famously denies observing any permanent simple Cartesian self."
      },
      "3": {
        "trapName": "Theological Inversion",
        "whyTempting": "Hume adapted Malebranche’s critique of necessary connection.",
        "refutation": "Hume replaced Malebranche’s divine occasionalism with naturalistic custom and habit."
      }
    }
  },
  {
    "id": "mmd-q090",
    "number": 90,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Gertler’s Introspective Argument for Property Dualism",
    "sourceAnchor": "Brie Gertler, \"In Defense of Mind-Body Dualism\" (2007)",
    "stem": "How does Brie Gertler’s contemporary *epistemic/introspective* argument refine Descartes’ Real Distinction without relying on divine omnipotence?",
    "options": [
      "By showing that introspecting pain yields exact fMRI coordinates in Brodmann areas.",
      "Using phenomenal *demonstrative* concepts (\"this feeling\"), one can have complete epistemic grasp of a pain state’s intrinsic phenomenal character while remaining coherently open on every physical/micro-neural property—grounding a modal gap unless physicalism explains away the direct epistemic transparency of pain.",
      "By replacing introspection with automated LLM sentiment analysis.",
      "By arguing that only behaviorist dispositions can be introspected."
    ],
    "correctIndex": 1,
    "correctExplanation": "Brie Gertler updates Descartes for post-Kripkean metaphysics: unlike natural-kind concepts (\"water\") that point blindly to hidden microstructures, direct introspective grasp of *felt pain* captures its essential phenomenal nature directly, yet leaves open whether C-fibers exist—resisting the standard \"water/H2O\" reply unless physicalists can dismantle phenomenal transparency.",
    "teachingTakeaway": "Modern Neo-Cartesianism replaces \"God can separate them\" with \"Introspective acquaintance reveals the whole phenomenal essence without neural content.\"",
    "distractorAnalysis": {
      "0": {
        "trapName": "Empirical Absurdity",
        "whyTempting": "Neuro-vocabulary.",
        "refutation": "Introspection obviously gives zero anatomical knowledge of Brodmann areas."
      },
      "2": {
        "trapName": "Anachronistic Nonsense",
        "whyTempting": "Modern AI buzzword.",
        "refutation": "Irrelevant to Gertler’s introspective argument."
      },
      "3": {
        "trapName": "Behaviorist Flip",
        "whyTempting": "Rylean view.",
        "refutation": "Gertler staunchly defends introspective phenomenal realism against behaviorism."
      }
    }
  },
  {
    "id": "mmd-q091",
    "number": 91,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "2D Semantics: Primary vs. Secondary Intensions",
    "sourceAnchor": "David Chalmers, \"The Two-Dimensional Argument Against Materialism\" (2010)",
    "stem": "In Chalmers’ Two-Dimensional Semantics, why does \"Water is not H2O\" pass *primary* conceivability yet fail *secondary* (metaphysical) possibility—while Chalmers claims \"P ∧ ¬Q (Zombies)\" passes BOTH?",
    "options": [
      "Because \"water\" is a non-rigid description while \"H2O\" is a fictional chemical.",
      "Because \"water\" has distinct primary (\"watery stuff around here\" = XYZ on Twin Earth) and secondary (\"H2O\" in all counterfactual worlds) intensions; whereas for phenomenal \"pain\" (Q), *feeling like pain IS being pain*, so its primary and secondary intensions coincide!",
      "Because zombies are literally observed walking in chemistry laboratories.",
      "Because secondary intensions only describe past historical worlds before 1900."
    ],
    "correctIndex": 1,
    "correctExplanation": "Two-Dimensional Semantics cleanly blocks the \"maybe consciousness is just like Water = H2O!\" defense! For *water*, Twin-Earth XYZ satisfies the primary intension (\"clear drinkable liquid\") without being H2O—explaining why Water ≠ H2O seems conceivable. For *pain*, anything that feels like pain *is* pain (1-intension = 2-intension)—so if a physical duplicate without felt pain is ideally conceivable, it is metaphysically possible!",
    "teachingTakeaway": "Water splits 1-intension (\"watery stuff\") from 2-intension (\"H2O\"); Pain locks 1-intension and 2-intension together (\"painy feel = pain\").",
    "distractorAnalysis": {
      "0": {
        "trapName": "Kripke Error",
        "whyTempting": "Scrambles Kripkean semantics.",
        "refutation": "For Kripke and Chalmers, \"water\" IS a rigid designator whose secondary intension picks out H2O across all worlds."
      },
      "2": {
        "trapName": "Empirical Absurdity",
        "whyTempting": "Confuses metaphysical possibility with actual existence.",
        "refutation": "Chalmers denies zombies actually exist in our world—his claim is *metaphysical* possibility."
      },
      "3": {
        "trapName": "Temporal Misunderstanding",
        "whyTempting": "Confuses 2D modal worlds with historical dates.",
        "refutation": "Primary vs. secondary intensions evaluate worlds *considered as actual* vs. *considered as counterfactual*, not past vs. present."
      }
    }
  },
  {
    "id": "mmd-q092",
    "number": 92,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Russellian Reply Inside 2D Zombie Argument",
    "sourceAnchor": "Chalmers (2010, Ch. 6)",
    "stem": "Wait: in Chalmers’ 2D Zombie Argument, what subtle loophole regarding *physical* concepts (P) forces Chalmers to acknowledge *Russellian Monism* alongside Property Dualism?",
    "options": [
      "Because physics proves electrons have zero mass in every possible world.",
      "Because Chalmers argues zombies actually lack all spatial extension.",
      "Because 2D semantics proves H2O is identical to consciousness.",
      "Physics’ structural/dispositional concepts (P) might have *different* primary vs. secondary intensions: while our 1-intension of mass/charge captures only relational *structure*, the 2-intension (intrinsic essence in our actual world) might include hidden phenomenal/proto-phenomenal *quiddities*—making pure structural zombies possible while actual-world quiddity-equipped physical duplicates necessitate consciousness!"
    ],
    "correctIndex": 3,
    "correctExplanation": "Subtle masterpiece of 2D modal metaphysics! Chalmers admits: for Q (consciousness), 1-intension = 2-intension. What about P (physical truth)? Physics only reveals *structural dispositions* (1-intension of P)! So a zombie world matching our *structural* physics (P_1) could exist without consciousness, *yet* a world duplicating our actual *intrinsic quiddities* (P_2) would necessitate consciousness—landing directly on **Russellian Monism**!",
    "teachingTakeaway": "If P’s 1-intension (relational physics) ≠ P’s 2-intension (intrinsic quiddities), the Zombie Argument yields either Property Dualism OR Russellian Monism!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Physics Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Electrons have characteristic rest mass in actual physics."
      },
      "1": {
        "trapName": "Zombie Misdefinition",
        "whyTempting": "Confuses zombies with Cartesian ghosts.",
        "refutation": "Philosophical zombies are *physically identical* spatial human bodies lacking only consciousness."
      },
      "2": {
        "trapName": "Absurd Identity",
        "whyTempting": "Mixes Kripke’s H2O example carelessly.",
        "refutation": "Nobody identifies consciousness with water."
      }
    }
  },
  {
    "id": "mmd-q093",
    "number": 93,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Interactionist Dualism & Energy Conservation",
    "sourceAnchor": "Papineau (2002); Averill & Keating (1981)",
    "stem": "How did 20th-century critics sharpen Princess Elisabeth’s 1643 objection using classical *energy conservation*?",
    "options": [
      "Because souls absorb ambient sunlight and turn muscles green.",
      "Because conservation of energy implies physical brains cannot move at all.",
      "In a physically closed system, total energy is conserved; if an immaterial soul injects kinetic energy into resting synaptic ions to trigger action potentials, total physical energy in the brain would increase out of nowhere—violating the First Law of Thermodynamics.",
      "Because Descartes denied energy exists in physical geometry."
    ],
    "correctIndex": 2,
    "correctExplanation": "Triggering a resting neuron (or opening voltage-gated ion channels) requires physical work/energy transfer. Unless the immaterial soul borrows energy from somewhere physical—or triggers zero-energy violations—adding new motion inside the brain breaks local energy/momentum conservation.",
    "teachingTakeaway": "Immaterial push → uncompensated physical work → local violation of conservation of energy/momentum.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Comical Absurdity",
        "whyTempting": "Joke.",
        "refutation": "Photosynthesis nonsense."
      },
      "1": {
        "trapName": "Physics Misstatement",
        "whyTempting": "Misreads conservation.",
        "refutation": "Conservation of energy governs *transformations* of energy (chemical ATP → electrical/kinetic motion), never banning movement!"
      },
      "3": {
        "trapName": "Historical Error",
        "whyTempting": "Descartes used \"quantity of motion\" (speed × size) instead of modern energy.",
        "refutation": "Descartes literally founded early conservation laws of motion!"
      }
    }
  },
  {
    "id": "mmd-q094",
    "number": 94,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Averill & Keating’s \"Non-Conservative Force\" Reply",
    "sourceAnchor": "Edward Averill & B. F. Keating, \"Does Interactionism Violate a Law of Conservation?\" (Mind, 1981)",
    "stem": "How did Averill and Keating (1981) argue that interactionist dualism does *not* strictly contradict physical conservation laws?",
    "options": [
      "They proved human minds have zero effect on brains.",
      "They argued energy conservation only holds outside the Earth’s atmosphere.",
      "Physical conservation laws explicitly carry a *\"closed physical system\"* (no external net forces) proviso; if an immaterial mind acts as an external force, physics isn’t \"contradicted\" conceptually—rather, the brain isn’t a closed physical system (though empiricists respond no such non-physical energy anomalies have ever been observed).",
      "They proved Descartes’ soul is made of dark matter."
    ],
    "correctIndex": 2,
    "correctExplanation": "Philosophically sharp distinction: Conservation of Energy says *in a causally closed system with no external forces*, energy is conserved. So an interactionist isn’t violating a *logical* law—they are claiming the brain is *open* to non-physical forces! The empirical rejoinder (Papineau 2002) is that two centuries of physiology and neuroscience have found *zero* missing energy anomalies in synapses.",
    "teachingTakeaway": "Interactionism isn’t *logically* barred by conservation (\"open system\"); it’s *empirically* disconfirmed by the absence of missing physical energy!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Epiphenomenalist Slip",
        "whyTempting": "Misses Averill & Keating’s defense of interactionism.",
        "refutation": "They wrote specifically to defend interactionism from conservation-law refutation."
      },
      "1": {
        "trapName": "Geographic Nonsense",
        "whyTempting": "Absurd.",
        "refutation": "Physical laws are universal."
      },
      "3": {
        "trapName": "Physics Buzzword",
        "whyTempting": "Dark matter is an unknown physical mass-energy component.",
        "refutation": "Dark matter is physical, not an immaterial Cartesian soul."
      }
    }
  },
  {
    "id": "mmd-q095",
    "number": 95,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Noether’s Theorem & Mental Symmetry",
    "sourceAnchor": "Emmy Noether (1918); Sean Carroll (2016); David Papineau (2002)",
    "stem": "Why do contemporary physicists and physicalists (e.g., Sean Carroll) invoke *Noether’s Theorem* against soul-body interactionism?",
    "options": [
      "Noether’s theorem proves energy conservation is equivalent to *time-translation symmetry* of fundamental physical laws; if immaterial souls randomly intervened at specific historical moments to push neurons, the fundamental physical dynamics would break time-translation symmetry without any supporting empirical evidence.",
      "Noether’s theorem proves souls must be spherical in 3D space.",
      "Noether’s theorem proves all human decisions are illusions.",
      "Noether’s theorem validates Leibniz’s Pre-Established Harmony."
    ],
    "correctIndex": 0,
    "correctExplanation": "Modern physics grounds conservation deeply in symmetries: time-translation invariance entails energy conservation, and spatial-translation invariance entails momentum conservation. Non-physical interventions kicking in arbitrarily inside human cortex would violate the core symmetries of the Standard Model Lagrangian.",
    "teachingTakeaway": "Conservation isn’t an arbitrary rule—it reflects *time-translation symmetry* (Noether). Soul-kicks would break spacetime symmetry.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Geometric Fabrication",
        "whyTempting": "Symmetry sounds spherical.",
        "refutation": "Noether’s energy theorem concerns *time-translation* invariance, not spherical souls."
      },
      "2": {
        "trapName": "Free-Will Leap",
        "whyTempting": "Determinism debates.",
        "refutation": "Compatibilist and neural-level choices stay intact without breaking physical symmetries."
      },
      "3": {
        "trapName": "Historical Scramble",
        "whyTempting": "Leibnizian harmony.",
        "refutation": "Noether (1918) proved mathematical conservation-symmetry theorems in Lagrangian physics."
      }
    }
  },
  {
    "id": "mmd-q096",
    "number": 96,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Dualism vs. Idealism vs. Neutral Monism",
    "sourceAnchor": "Descartes (1641); Berkeley (1710); James (1904)",
    "stem": "Which metaphysical view holds that BOTH physical matter and individual minds are derivative constructions out of a single underlying kind of reality that is *neither* purely mental *nor* purely physical?",
    "options": [
      "Cartesian Substance Dualism.",
      "Neutral Monism (e.g., William James’s \"pure experience\", Ernst Mach, early Bertrand Russell).",
      "Berkeleyan Subjective Idealism.",
      "Mind-Brain Type Identity Physicalism."
    ],
    "correctIndex": 1,
    "correctExplanation": "Neutral Monism posits one fundamental *neutral* base (neither Cartesian res cogitans nor purely dead extended matter) from which both mental phenomena and physical objects are structured—avoiding two incompatible substances while resisting reduction to standard physical matter.",
    "teachingTakeaway": "2 stuffs = Dualism; only Mind = Idealism; only Matter = Materialism; 1 neither-stuff = Neutral Monism.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Two-Substance Error",
        "whyTempting": "Dualism.",
        "refutation": "Cartesian dualism explicitly posits *two* irreducible fundamental substances."
      },
      "2": {
        "trapName": "Mind-Only Error",
        "whyTempting": "Idealism is also monistic.",
        "refutation": "Berkeley holds reality is strictly *mental* (spirits and ideas), NOT neutral."
      },
      "3": {
        "trapName": "Matter-Only Error",
        "whyTempting": "Also monistic.",
        "refutation": "Type physicalism makes *physical matter* fundamental, not neutral elements."
      }
    }
  },
  {
    "id": "mmd-q097",
    "number": 97,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Hasker’s Emergent Dualism vs. Substance Dualism Creationism",
    "sourceAnchor": "William Hasker, The Emergent Self (1999)",
    "stem": "What biological/evolutionary problem facing traditional Cartesian Substance Dualism is William Hasker’s *Emergent Dualism* explicitly designed to solve?",
    "options": [
      "Traditional substance dualism makes the emergence of a brand-new immaterial soul during embryonic brain development look like an ad hoc miracle unconnected to evolution; Hasker’s Emergent Dualism lets the conscious soul-field emerge *naturally and lawfully* once biological neural complexity crosses the requisite threshold.",
      "Hasker proves humans evolved from silicon microprocessors rather than primates.",
      "Hasker argues every single hydrogen atom in space contains a mature rational soul.",
      "Hasker denies that conscious souls exert any downward causal power."
    ],
    "correctIndex": 0,
    "correctExplanation": "Cartesian dualists often had to invoke special divine creation of each soul at conception/gestation—making mental evolution across mammals mysterious. Hasker (1999) analogizes the emergent self to a magnetic field generated continuously by electrical currents in a coil: the brain lawfully generates a unified emergent non-physical soul-field that tracks brain location and evolution.",
    "teachingTakeaway": "Emergent Dualism keeps a distinct unified subject + interactionism while grounding the soul’s origin in biological neuro-evolution.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Sci-Fi Absurdity",
        "whyTempting": "Joke.",
        "refutation": "Obviously false."
      },
      "2": {
        "trapName": "Panpsychism Confusion",
        "whyTempting": "Mixes emergentism with panpsychism.",
        "refutation": "Emergent dualism says consciousness arises *only* in complex nervous systems, NOT in isolated hydrogen atoms!"
      },
      "3": {
        "trapName": "Epiphenomenalist Misread",
        "whyTempting": "Confuses weak emergence with epiphenomenalism.",
        "refutation": "Hasker defends robust downward libertarian agency for the emergent self."
      }
    }
  },
  {
    "id": "mmd-q098",
    "number": 98,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Interactionist Dualism & Neural Correlates (NCC)",
    "sourceAnchor": "Koch (2004); Chalmers (2010); Nida-Rümelin (2007)",
    "stem": "Suppose fMRI and single-unit recordings show that stimulating area MT alters motion perception and lesions to V4 abolish color experience. Why does this empirical evidence *not* immediately refute Interactionist Dualism by itself?",
    "options": [
      "Because lesions to V4 prove Descartes’ pineal gland theory.",
      "Because Interactionist Dualism *expects* tight two-way brain-to-mind causal dependence (damage the bodily receiver/transmitter and conscious perception degrades)—just as damaging a radio antenna scrambles music without proving the radio signal *is* the copper wire.",
      "Because dualists claim human brains are completely unconnected to sensory perception.",
      "Because fMRI machines cannot detect blood oxygen changes in V4."
    ],
    "correctIndex": 1,
    "correctExplanation": "Classic methodological subtlety! Showing that \"brain trauma alters experience\" rules out *independent disembodied functioning during normal life*, NOT Interactionist Dualism (which *literally predicts* physical-to-mental causal dependence!). What actually pressures Interactionism is *Causal Closure* (finding complete physical sufficiency inside motor pathways with no extra non-physical pushes) and *Kim’s Pairing Problem*.",
    "teachingTakeaway": "Never use \"alcohol/lesions affect thinking\" as a knockdown refutation of dualism—Interactionists *agree* the brain acts on the mind! Use *Causal Closure* and *Pairing* instead.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Historical Non-Sequitur",
        "whyTempting": "Random brain link.",
        "refutation": "Cortical color specialization (V4) actually undermines Descartes’ single pineal-gland bottleneck."
      },
      "2": {
        "trapName": "Straw-Man Dualism",
        "whyTempting": "Confuses interactionism with strict parallelism.",
        "refutation": "Interactionists explicitly affirm sensory organs and cortex causally affect conscious mind."
      },
      "3": {
        "trapName": "Empirical Falsehood",
        "whyTempting": "Attacks imaging technology.",
        "refutation": "fMRI BOLD signals reliably measure hemodynamic responses in V4/MT."
      }
    }
  },
  {
    "id": "mmd-q099",
    "number": 99,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Descartes’ Wax Argument vs. Real Distinction",
    "sourceAnchor": "Descartes, Meditation II (AT VII 30–33)",
    "stem": "What is the actual conclusion of Descartes’ famous *Piece of Wax* thought experiment in Meditation II (often wrongly cited as his dualism argument)?",
    "options": [
      "That beeswax is composed of immaterial conscious monads.",
      "Even our knowledge of *physical bodies* (wax) comes fundamentally through the *intellect* (\"inspection of the mind alone\") rather than fluctuating sensory qualities—making the nature of our own *mind* better known and more easily grasped than body.",
      "That the mind and the piece of wax are identical substances.",
      "That physical wax melts because of Malebranche’s occasionalism."
    ],
    "correctIndex": 1,
    "correctExplanation": "In Meditation II, every sensory property of the melting wax (smell, color, hardness, sound) changes, yet we judge it is the *same extended flexible wax* via pure intellectual judgment! Descartes’ moral isn’t dualism yet—it is *rationalist epistemic priority*: every sensory perception of body proves even more vividly the existence and intelligibility of the perceiving mind!",
    "teachingTakeaway": "Piece of Wax = anti-empiricist *epistemology* (\"intellect, not senses, grasps bodily persistence; hence mind is better known than body\"), NOT the Real Distinction proof!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Panpsychist Projection",
        "whyTempting": "Nonsense.",
        "refutation": "Wax is pure unthinking *res extensa*."
      },
      "2": {
        "trapName": "Absurd Conflation",
        "whyTempting": "Weird misreading.",
        "refutation": "Descartes distinguishes mind from wax completely."
      },
      "3": {
        "trapName": "Wrong Thinker",
        "whyTempting": "Later Cartesianism.",
        "refutation": "Descartes doesn’t invoke occasionalism in Med II."
      }
    }
  },
  {
    "id": "mmd-q100",
    "number": 100,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Swinburne’s Informative Designator Objection",
    "sourceAnchor": "Swinburne (2013); Papineau (2014); Parfit (1984)",
    "stem": "Why do physicalist critics reject Swinburne’s claim that `\"I\"` functions as an *informative designator* revealing an immaterial soul-essence?",
    "options": [
      "Because `\"I\"` operates as a *pure indexical* (referring simply to whichever thinker/speaker produces the token thought, like `\"here\"` or `\"now\"`)—competence with `\"I\"` requires zero grasp of the metaphysical nature of the underlying thinker, whether brain, organism, or soul.",
      "Because `\"I\"` is not a word in English or Latin.",
      "Because Swinburne proved `\"water\"` is an informative designator.",
      "Because indexicals only exist in formal Turing machines."
    ],
    "correctIndex": 0,
    "correctExplanation": "Just as knowing how to use the word `\"here\"` correctly requires zero geological knowledge of what continent lies beneath your feet, knowing how to use `\"I\"` in first-person thoughts requires zero metaphysical insight into whether you are a biological organism, a brain, or an immaterial soul! Thus `\"I\"` may be *uninformative* about substance essence.",
    "teachingTakeaway": "Indexicality kills essence-revelation: using `\"I\"` doesn’t reveal whether you’re made of neurons or soul-stuff any more than using `\"here\"` reveals granite vs. limestone!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Absurd Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Obviously false."
      },
      "2": {
        "trapName": "Inverted Swinburne",
        "whyTempting": "Mixes Swinburne’s contrast case.",
        "refutation": "Swinburne explicitly cites `\"water\"` as an *uninformative* designator!"
      },
      "3": {
        "trapName": "Category Error",
        "whyTempting": "Random AI term.",
        "refutation": "Indexicals are central to natural-language semantics (Kaplan, Perry)."
      }
    }
  },
  {
    "id": "mmd-q101",
    "number": 101,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Two Senses of \"Conceivability\" (Negative vs. Positive)",
    "sourceAnchor": "David Chalmers, \"Does Conceivability Entail Possibility?\" (2002)",
    "stem": "In Chalmers’ modal dualism framework, why is *Positive Conceivability* stronger than mere *Negative Conceivability* when arguing for dualism?",
    "options": [
      "Positive conceivability means liking the thought experiment emotionally.",
      "Negative conceivability merely means failing to spot an obvious contradiction (`¬P` isn’t ruled out yet); *Positive* conceivability requires coherently constructing a detailed, modal-consistent scenario (e.g., an atom-for-atom physical world lacking consciousness) without hidden conceptual gaps.",
      "Negative conceivability applies only to mathematical prime numbers.",
      "Positive conceivability proves Descartes’ pineal gland must be spherical."
    ],
    "correctIndex": 1,
    "correctExplanation": "Someone can *negatively* conceive \"Goldbach’s Conjecture is false\" merely because no proof yet rules it out—even though mathematically it might be impossible! *Ideal positive conceivability* demands constructing a coherent, fully specified world-model under ideal rational reflection, making it a far tighter guide to metaphysical possibility.",
    "teachingTakeaway": "Negative = \"I don’t see a contradiction yet\" (weak!); Positive = \"I can coherently picture/model the scenario under ideal reflection\" (stronger!).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Psychological Pun",
        "whyTempting": "Uses everyday meaning of \"positive\".",
        "refutation": "Chalmers’ terms are technical modal-epistemology distinctions."
      },
      "2": {
        "trapName": "Arbitrary Restriction",
        "whyTempting": "Goldbach is a classic example.",
        "refutation": "Negative vs. positive conceivability applies across *all* propositions, empirical and mathematical."
      },
      "3": {
        "trapName": "Irrelevant Detail",
        "whyTempting": "Random.",
        "refutation": "Unrelated to pineal geometry."
      }
    }
  },
  {
    "id": "mmd-q102",
    "number": 102,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Hylomorphism vs. Functionalism",
    "sourceAnchor": "William Jaworski (2016), Ch. 6–8",
    "stem": "How does Neo-Aristotelian Hylomorphism differ from standard Computational Functionalism?",
    "options": [
      "Hylomorphism defines mind as a finite Turing-machine lookup table.",
      "Hylomorphism denies that human beings have sensory organs.",
      "Functionalism typically treats mental states as substrate-neutral software roles runnable on arbitrary inorganic silicon, whereas hylomorphism ties mental capacities intimately to *living biological organization* configuring dynamic metabolic matter.",
      "Functionalism posits immortal non-spatial Cartesian souls."
    ],
    "correctIndex": 2,
    "correctExplanation": "While both care about *organization/form* rather than bare chemical lists, standard functionalism abstracts software completely away from living biology (allowing silicon chips or China Brains). Aristotelian/Jaworskian hylomorphism sees psychological capacities as *biological* structured powers of living organisms (*hyle* matters for *morphe*!).",
    "teachingTakeaway": "Functionalism = *substrate-neutral software*; Hylomorphism = *embodied living form-in-matter*.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Swapped Definitions",
        "whyTempting": "Mixes Putnam/Block into Jaworski.",
        "refutation": "Turing-machine tables belong to Machine Functionalism, not hylomorphism."
      },
      "1": {
        "trapName": "Empirical Absurdity",
        "whyTempting": "Nonsense.",
        "refutation": "Aristotle and Jaworski place sensory organs at the core of embodied cognition."
      },
      "3": {
        "trapName": "Dualist Scramble",
        "whyTempting": "Random.",
        "refutation": "Functionalism is anti-Cartesian."
      }
    }
  },
  {
    "id": "mmd-q103",
    "number": 103,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "The \"No-Space\" Defense of Substance Dualism (John Foster)",
    "sourceAnchor": "John Foster, The Immaterial Self (1991); Kim (2005)",
    "stem": "In *The Immaterial Self*, John Foster conceded that non-spatial souls cannot rely on spatial proximity for mind-body pairing, and proposed an alternative. How did Kim critique Foster’s \"fundamental law of pairing\" reply?",
    "options": [
      "Kim replied that Foster’s soul must physically weigh 21 grams.",
      "Kim argued brute laws violate basic arithmetic.",
      "Foster argued brute psychophysical causal laws could directly bind Soul A to Body A; Kim replied that genuine causal laws must be *universal/qualitative* (connecting kinds like F-events to G-events), not proper-name rules mentioning specific individuals like \"only Soul A acts on Body A\" without a spatial pairing metric.",
      "Foster rejected substance dualism in favor of Mind-Brain Identity Theory."
    ],
    "correctIndex": 2,
    "correctExplanation": "Brilliant philosophy-of-science point by Kim! Scientific/metaphysical causal laws range over *types/universals* (\"Whenever an F occurs in relation R to a G...\"), never haecceitistic proper names (\"Whenever *this* soul wills, move *that* specific lump of carbon!\"). Without an asymmetric *relation R* (like spatial closeness) distinguishing Body A from twin Body B, universal laws cannot selectively pair Soul A with Body A!",
    "teachingTakeaway": "Laws connect *kinds* via *relations* (like distance)—not proper-name tickets (\"Soul #1 → Body #1\")!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Folklore Distractor",
        "whyTempting": "Silly myth.",
        "refutation": "Irrelevant."
      },
      "1": {
        "trapName": "Math Error",
        "whyTempting": "Random.",
        "refutation": "The issue is lawfulness and universals, not arithmetic."
      },
      "3": {
        "trapName": "Position Flip",
        "whyTempting": "Totally backwards.",
        "refutation": "John Foster was one of the late 20th century’s most rigorous defenders of Cartesian substance dualism and idealism."
      }
    }
  },
  {
    "id": "mmd-q104",
    "number": 104,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Dualism & The Problem of Other Minds",
    "sourceAnchor": "Descartes, Meditations II; Bertrand Russell (1948); J. S. Mill (1865)",
    "stem": "Why does Cartesian Substance Dualism notoriously exacerbate the *Problem of Other Minds* compared to Physicalism or Functionalism?",
    "options": [
      "Because Descartes proved other humans are definitely unconscious robots.",
      "If mental states are completely private properties of an invisible, non-extended immaterial substance disconnected in essence from bodily behavior, observing someone else’s physical body never directly guarantees an immaterial mind resides behind it (leaving only fragile analogical inference).",
      "Because physicalism denies that I know my own mind.",
      "Because substance dualists hold that all humans share one brain."
    ],
    "correctIndex": 1,
    "correctExplanation": "If mind and body are *really distinct* substances capable of separate existence, any physical human body walking past you could logically be an elaborate mechanical automaton without *res cogitans*! You observe only outward *res extensa* and must extrapolate an invisible soul by precarious analogy—whereas behaviorism, functionalism, and identity theory weave behavior/brains directly into mentality.",
    "teachingTakeaway": "Separating mind and body cleanly at the metaphysical level immediately opens an epistemic moat between your mind and mine!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Overstatement",
        "whyTempting": "Descartes joked about hats and coats in Med II potentially hiding automata.",
        "refutation": "Descartes uses speech and universal reason (Discourse V) to infer other *humans* DO have minds—the *philosophical gap* is how strong that inference is."
      },
      "2": {
        "trapName": "Misplaced Contrast",
        "whyTempting": "Behaviorism struggles with first-person asymmetry.",
        "refutation": "Physicalism easily explains self-knowledge via neural self-monitoring/acquaintance."
      },
      "3": {
        "trapName": "Absurd Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Clearly false."
      }
    }
  },
  {
    "id": "mmd-q105",
    "number": 105,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Regius and Early Cartesian Soul-as-Mode Tension",
    "sourceAnchor": "Henricus Regius, Broadsheet (1647); Descartes, Comments on a Certain Broadsheet (1648)",
    "stem": "In 1647, Descartes’ former disciple Henricus Regius triggered a crisis by suggesting that thought and extension could simply be two *attributes/modes* of ONE corporeal substance (human body). How did Descartes reply?",
    "options": [
      "Descartes enthusiastically agreed and abandoned substance dualism in 1648.",
      "Descartes argued that two attributes whose complete concepts strictly exclude each other (non-extended thought vs. spatial extension) cannot inhere as principal essences in a single subject without contradiction—requiring two genuinely distinct substances.",
      "Descartes argued that wax and minds are identical.",
      "Descartes cited Kripke’s rigid designators to refute Regius."
    ],
    "correctIndex": 1,
    "correctExplanation": "Regius remarkably anticipated *Property Dualism* (\"maybe one physical human substance has both material and thinking properties!\"). Descartes struck back in *Comments on a Certain Broadsheet* (1648): because \"extended\" and \"thinking/unextended\" are mutually exclusive essences, putting them in one subject makes that subject contradict itself unless they belong to two united yet distinct substances!",
    "teachingTakeaway": "Regius (1647) essentially invented *Property Dualism* on the spot—and Descartes’ fierce reply explains *why* classical Cartesians insisted on two *substances*!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Historical Flip",
        "whyTempting": "Regius was his former student.",
        "refutation": "Descartes furiously broke with Regius and refuted his broadsheet publicly."
      },
      "2": {
        "trapName": "Med II Misread",
        "whyTempting": "Recall Med II wax.",
        "refutation": "Descartes never identified mind with wax."
      },
      "3": {
        "trapName": "Anachronism",
        "whyTempting": "Kripke (1980).",
        "refutation": "Impossible in 1648."
      }
    }
  },
  {
    "id": "mmd-q106",
    "number": 106,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Substantial Union vs. Accidental Union",
    "sourceAnchor": "Descartes to Regius (Jan 1642) & Meditations VI",
    "stem": "Why did Descartes urge Regius to describe a human being as an *ens per se* (a genuine substantial union of mind and body) rather than an *ens per accidens* (an accidental composite like a sailor in a ship)?",
    "options": [
      "Because sailors in ships cannot perceive colors.",
      "Because *ens per accidens* is a Latin term for Leibnizian monads.",
      "Because Descartes secretly believed humans have zero immaterial souls.",
      "Because sensory qualia like pain, hunger, and bodily passions arise ONLY from an intimate substantial union where mind and body function as one single living human system—not a detached intellect inspecting a meat-vehicle."
    ],
    "correctIndex": 3,
    "correctExplanation": "Descartes faced fierce scholastic pressure from Utrecht theologians when Regius called humans an *ens per accidens*. Descartes insisted a human being is a true *ens per se* in virtue of the substantial union of soul and body—though balancing *Real Distinction* (two separable substances) with *Substantial Union* (\"quasi-unum\") remained Descartes’ most famous internal tension (sometimes called \"trialism\").",
    "teachingTakeaway": "Descartes tried to keep BOTH \"really distinct substances\" AND \"genuine unified human organism\"—the tension Elisabeth exploited!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Literalism",
        "whyTempting": "Focuses on sailor metaphor literally.",
        "refutation": "The point of the sailor metaphor is intellectual *detachment* vs. felt *pain-intermingling*."
      },
      "1": {
        "trapName": "Term Scramble",
        "whyTempting": "Latin jargon.",
        "refutation": "Scholastic Aristotelian terminology, predating Leibniz."
      },
      "2": {
        "trapName": "Materialist Misreading",
        "whyTempting": "Sounds anti-dualist.",
        "refutation": "Descartes never abandoned *res cogitans*."
      }
    }
  },
  {
    "id": "mmd-q107",
    "number": 107,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Stapp’s Quantum Zeno Interactionism",
    "sourceAnchor": "Henry Stapp (2005); Schwartz, Stapp & Beauregard (Philosophical Transactions B, 2005)",
    "stem": "How does Henry Stapp try to use the *Quantum Zeno Effect* to defend mind-to-brain causal interaction—and what is the standard physical/neuroscientific objection?",
    "options": [
      "Stapp argues calcium ions travel backward in time to Descartes’ pineal gland.",
      "Critics object that the Quantum Zeno Effect violates Davidson’s Principle of Charity.",
      "Stapp claims rapid conscious attentional \"observations\" repeatedly collapse synaptic calcium-ion wavefunctions to hold neural patterns active without adding classical energy; critics reply that warm brain decoherence (~10^-13 s) collapses superpositions far faster than mental attention (~10^-2 s) and Born-rule collapse remains physically stochastic rather than freely biased.",
      "Stapp denies quantum mechanics applies to atoms inside brains."
    ],
    "correctIndex": 2,
    "correctExplanation": "Schwartz, Stapp & Beauregard (2005) proposed that focused willful attention acts like repeated quantum measurement (\"Quantum Zeno Effect\"), slowing transition decay of exocytosis states in synapses. Neurophysicists (e.g., Tegmark, Koch, Hepp) counter that environmental thermal scattering already \"measures\" (decoheres) ions trillions of times per second regardless of consciousness, AND Orthodox von Neumann collapse gives zero license for *intentional biasing* of Born probabilities.",
    "teachingTakeaway": "Quantum Zeno dualism hits two walls: (1) thermal decoherence beats mental frequency by ~10^11 orders, (2) measurement collapse can’t be steered without breaking Born-rule statistics!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Sci-Fi Distortion",
        "whyTempting": "Quantum retrocausality pops up in fringe theories.",
        "refutation": "Stapp uses orthodox von Neumann measurement collapse, not pineal time-travel."
      },
      "1": {
        "trapName": "Cross-Field Scramble",
        "whyTempting": "Mixes Davidson into physics.",
        "refutation": "Principle of Charity concerns linguistic interpretation, not quantum decoherence."
      },
      "3": {
        "trapName": "Opposite Claim",
        "whyTempting": "Nonsense.",
        "refutation": "Stapp’s entire proposal *depends* on quantum mechanics governing synaptic ions."
      }
    }
  },
  {
    "id": "mmd-q108",
    "number": 108,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Epistemic vs. Ontological Dualism",
    "sourceAnchor": "Chalmers (1996); Nagel (1974)",
    "stem": "Why does accepting an *epistemic/explanatory gap* (feeling unable to deduce \"what it’s like to taste espresso\" from fMRI physics) NOT automatically establish *ontological dualism*?",
    "options": [
      "Because espresso contains zero chemical molecules.",
      "Because explanatory gaps prove panpsychism is identical to behaviorism.",
      "Because ontological dualism denies any explanatory gap exists.",
      "Because two completely different concepts or ways of knowing (first-person experiential vs. third-person physical) can refer to the *exact same single physical reality*—leaving an epistemic/conceptual gap without two distinct ontological properties or substances."
    ],
    "correctIndex": 3,
    "correctExplanation": "This is the golden distinction between **Epistemology** (how we know/conceptualize) and **Ontology/Metaphysics** (what actually exists). Nearly all physicalists (except strict a priori Canberra planners) admit a vivid *explanatory/epistemic* gap between neural formulas and felt taste—yet deny this entails an *ontological* gap in reality (e.g., Phenomenal Concept Strategy).",
    "teachingTakeaway": "Epistemic gap (\"hard to deduce X from Y\") ≠ Ontological gap (\"X ≠ Y\"). You must supply a modal/conceivability bridge to cross from epistemology to metaphysics!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Absurdity",
        "whyTempting": "Joke.",
        "refutation": "Obviously false."
      },
      "1": {
        "trapName": "Word Salad",
        "whyTempting": "Buzzword soup.",
        "refutation": "Panpsychism and behaviorism are polar opposites."
      },
      "2": {
        "trapName": "Inverted View",
        "whyTempting": "Backwards.",
        "refutation": "Ontological dualists *rely* heavily on explanatory gaps as evidence for distinct properties."
      }
    }
  },
  {
    "id": "mmd-q109",
    "number": 109,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Dualism vs. Monism Classification",
    "sourceAnchor": "Kim, Philosophy of Mind (2011), Ch. 1–2",
    "stem": "Which pair correctly matches a *dualism* with a *monism*?",
    "options": [
      "Dualism: Interactionist Property Dualism; Monism: Mind-Brain Identity Theory.",
      "Dualism: Russellian Neutral Monism; Monism: Malebranchean Occasionalism.",
      "Dualism: Type Physicalism; Monism: Epiphenomenalism.",
      "Dualism: Anomalous Monism; Monism: Cartesian Substance Dualism."
    ],
    "correctIndex": 0,
    "correctExplanation": "Property Dualism posits two irreducible fundamental kinds of properties (physical + phenomenal). Mind-Brain Identity Theory is a physicalist Monism (one fundamental physical reality). Anomalous Monism is a monism; Occasionalism and Epiphenomenalism are dualisms.",
    "teachingTakeaway": "Check the ontology count: Dualism = two irreducible fundamental kinds (substances or properties); Monism = one.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Reversed Pair",
        "whyTempting": "Swaps them.",
        "refutation": "Neutral Monism = monism; Occasionalism = substance dualism."
      },
      "2": {
        "trapName": "Reversed Pair",
        "whyTempting": "Swaps them.",
        "refutation": "Type Physicalism = monism; Epiphenomenalism = dualism."
      },
      "3": {
        "trapName": "Reversed Pair",
        "whyTempting": "Swaps them cleanly.",
        "refutation": "Davidson’s Anomalous Monism is literally a *monism*; Descartes’ dualism is literally a *dualism*."
      }
    }
  },
  {
    "id": "mmd-q110",
    "number": 110,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Kripke’s Essentiality of Qualia (\"Pain Feels Like Pain\")",
    "sourceAnchor": "Saul Kripke, Naming and Necessity (1980), Lecture III",
    "stem": "In Lecture III of *Naming and Necessity*, why does Kripke argue that the standard physicalist escape for \"Heat = Molecular Motion\" CANNOT rescue \"Pain = C-fiber firing\"?",
    "options": [
      "Because Kripke proved molecular kinetic energy is an immaterial soul.",
      "Because Kripke claimed C-fibers do not exist in human beings.",
      "For \"Heat ≠ Molecular Motion\", we explain away the illusion of contingency by saying something else (say, alien photons) could *feel* like heat without *being* molecular motion; for \"Pain\", *feeling* like pain IS pain—there is no non-pain appearance standing between us and pain!",
      "Because \"heat\" is a non-rigid description while \"pain\" is an uninformative chemical name."
    ],
    "correctIndex": 2,
    "correctExplanation": "Kripke’s famous asymmetry: Why does \"Heat could exist without molecular motion\" seem conceivable? Because we fix the reference of \"heat\" via *the sensation of warmth*—and an alien world could have a *sensation of warmth* caused by something other than molecular motion! Try that exact trick on \"Pain\": you can’t say \"Maybe something just *felt like pain* without actually being pain\"—because the phenomenal *feel* of pain IS pain’s essence!",
    "teachingTakeaway": "For Heat, Appearance ≠ Reality (escape works!). For Pain, Appearance = Reality (escape fails, unless Phenomenal Concept Strategy explains away conceptual contingency!).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Absurd Claim",
        "whyTempting": "Nonsense.",
        "refutation": "Kripke accepts Heat = Molecular Motion as necessary a posteriori."
      },
      "1": {
        "trapName": "Empirical Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Kripke uses \"C-fiber stimulation\" as a standard philosophical placeholder for whatever physical pain-correlate science finds."
      },
      "3": {
        "trapName": "Semantic Inversion",
        "whyTempting": "Reverses Kripke’s rigid designator thesis.",
        "refutation": "For Kripke, BOTH \"heat\" and \"pain\" are rigid designators!"
      }
    }
  },
  {
    "id": "mmd-q111",
    "number": 111,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Nida-Rümelin’s Subject-Body Separation Argument",
    "sourceAnchor": "Martine Nida-Rümelin (2007, 2018)",
    "stem": "Consider Nida-Rümelin’s *Brain-State Exchange* scenario: two physically identical organisms A and B exist, and suppose *your* stream of conscious subjectivity transfers smoothly from Brain A to Brain B while Brain A continues running identically. What thesis is this thought experiment designed to establish?",
    "options": [
      "That transferring memories over Wi-Fi proves Mind-Brain Type Identity.",
      "That subjects of experience are identical to behavioral dispositions.",
      "That facts about *subject identity* (\"which conscious subject is undergoing these experiences\") are underdetermined by all qualitative, functional, and physical facts—meaning conscious subjects are irreducible non-physical particulars.",
      "That Brain A and Brain B are numerically the exact same lump of tissue."
    ],
    "correctIndex": 2,
    "correctExplanation": "Even if we hold fixed every physical particle configuration AND every qualitative color/pain property across two bodies, we seem able to coherently grasp a scenario where *this very subject* (me) inhabits A vs. inhabits B—indicating that subjecthood (*who* experiences) isn’t exhaustively fixed by physical or qualitative properties alone.",
    "teachingTakeaway": "Dualism isn’t just about *qualia* (\"what redness feels like\")—Neo-Cartesianism focuses on *subjecthood* (\"which duplicate is *me*?\").",
    "distractorAnalysis": {
      "0": {
        "trapName": "Opposite Conclusion",
        "whyTempting": "Random tech spin.",
        "refutation": "The scenario argues *against* physicalist identity."
      },
      "1": {
        "trapName": "Behaviorist Flip",
        "whyTempting": "Opposite extreme.",
        "refutation": "Behaviorism eliminates irreducible inner subjects."
      },
      "3": {
        "trapName": "Contradiction",
        "whyTempting": "Mixes qualitative vs. numerical identity.",
        "refutation": "A and B are qualitatively identical duplicates, numerically distinct."
      }
    }
  },
  {
    "id": "mmd-q112",
    "number": 112,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Descartes’ \"Union\" vs. \"Real Distinction\" Compatibility",
    "sourceAnchor": "Marleen Rozemond, Descartes’s Dualism (1998); Paul Hoffman (1986)",
    "stem": "What is the enduring interpretive puzzle in Descartes’ philosophy of mind sometimes dubbed Cartesian *\"Trialism\"*?",
    "options": [
      "Descartes simultaneously affirms (1) Mind and Body are strictly distinct substances (*Real Distinction*), AND (2) Mind-Body Union produces sensory/passionate modes belonging strictly to *neither* disembodied mind alone *nor* dead matter alone—leaving unclear whether the *union* itself constitutes a third quasi-substance or merely an interactive relation.",
      "Descartes posited three separate pineal glands in the spinal cord.",
      "Descartes believed in Mind, Body, and Turing Machines.",
      "Descartes claimed human beings actually possess three heads."
    ],
    "correctIndex": 0,
    "correctExplanation": "Scholarly debate (Cottingham, Hoffman, Rozemond) highlights Descartes’ \"trialism\" tension: pure intellect belongs to mind alone; geometry belongs to body alone; yet *pain, hunger, and passions* belong strictly to the **union** (*substantial union* of mind and body). Is that union a third irreducible entity (challenging pure dualism) or simply causal interaction between the two substances?",
    "teachingTakeaway": "Sensations live in the *union*, not pure intellect or pure extension—creating the famous \"Cartesian trialism\" debate.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Anatomical Nonsense",
        "whyTempting": "Weird guess.",
        "refutation": "Descartes explicitly chose the pineal gland because it is *single*."
      },
      "2": {
        "trapName": "Anachronism",
        "whyTempting": "Turing.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Absurdity",
        "whyTempting": "Joke.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q113",
    "number": 113,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Mind-Body Interaction: Common Sense vs. Dualism",
    "sourceAnchor": "Kim (2011); Elisabeth (1643)",
    "stem": "Why does commonsense experience seem to *support* Interactionist Dualism at first glance, yet create a severe metaphysical crisis once Cartesian substance definitions are examined?",
    "options": [
      "Because common sense denies that stubbing a toe ever hurts.",
      "Everyday life constantly exhibits both Body → Mind effects (stubbing a toe causes pain) and Mind → Body effects (deciding to wave moves an arm); yet defining mind as wholly unextended and matter as governed by closed physical mechanics makes it deeply mysterious how the two can causally touch.",
      "Because physics proves arms never move when people decide to wave.",
      "Because dualism denies that minds exist."
    ],
    "correctIndex": 1,
    "correctExplanation": "Commonsense intuition pulls toward dualism (\"my thoughts aren’t gray mush!\") AND toward interaction (\"my fear makes my heart race!\"). Combining both inside Cartesian definitions collides head-on with mechanistic contact, conservation, and Causal Closure.",
    "teachingTakeaway": "Dualism + Interactionism feels intuitively obvious—until you try to write down *how* a non-spatial entity nudges an ion channel!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Absurd Denial",
        "whyTempting": "Nonsense.",
        "refutation": "Common sense affirms pain."
      },
      "2": {
        "trapName": "Absurd Denial",
        "whyTempting": "Nonsense.",
        "refutation": "Arms obviously move."
      },
      "3": {
        "trapName": "Contradiction",
        "whyTempting": "Nonsense.",
        "refutation": "Dualism affirms minds exist."
      }
    }
  },
  {
    "id": "mmd-q114",
    "number": 114,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Epiphenomenalism & Memory/Report Paradox",
    "sourceAnchor": "William Robinson (2019); De Brigard (2014)",
    "stem": "Suppose you feel a vivid toothache at noon, and at 12:05 PM you say, \"I took aspirin *because* my toothache was unbearable.\" Under strict Epiphenomenalism, why is that causal explanation literally FALSE?",
    "options": [
      "Because epiphenomenalists deny aspirin relieves physical inflammation.",
      "Because under Epiphenomenalism, the physical nociceptive neural event P_noon caused *both* the epiphenomenal toothache qualia Q_noon AND the physical arm-reaching/speech event at 12:05 PM; Q_noon itself contributed zero causal push toward taking aspirin or speaking.",
      "Because epiphenomenalism holds that Q_noon retroactively caused P_noon.",
      "Because toothaches last longer than 5 minutes."
    ],
    "correctIndex": 1,
    "correctExplanation": "Under epiphenomenalism, \"I took aspirin *because* it hurt\" confuses a *common-cause correlation* with direct causation: P_noon → Q_noon (dead end!) and P_noon → motor reach for aspirin. Saying Q_noon made you take aspirin is like saying the *shadow* of a falling rock broke the glass beneath the rock!",
    "teachingTakeaway": "Epiphenomenalism turns \"I cried because it hurt\" into a harmless common-cause illusion: Neural state P caused *both* the hurt *and* the crying!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Irrelevant Pharmacology",
        "whyTempting": "Distractor.",
        "refutation": "Aspirin works physically via COX inhibition regardless."
      },
      "2": {
        "trapName": "Retrocausal Nonsense",
        "whyTempting": "Wild claim.",
        "refutation": "Epiphenomenalism rejects *any* Qualia → Physical causation."
      },
      "3": {
        "trapName": "Timing Quibble",
        "whyTempting": "Trivial.",
        "refutation": "Irrelevant to causal structure."
      }
    }
  },
  {
    "id": "mmd-q115",
    "number": 115,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Acquaintance Defense of Epiphenomenalism",
    "sourceAnchor": "David Chalmers (2003, 2010); William Robinson, Epiphenomenal Mind (2019)",
    "stem": "How do contemporary defenders of Epiphenomenalism (such as William Robinson) try to answer the *Self-Stultification Objection* (\"if qualia are inert, you cannot know you have qualia\")?",
    "options": [
      "By rejecting a strictly *causal* theory of self-knowledge for phenomenal states: we know our own current qualia via direct, non-causal *phenomenal acquaintance* (or constitutive truthmaking), while brain processes independently wire our verbal reports in reliable alignment with those qualia.",
      "By admitting qualia actually exert strong electromagnetic forces on Broca’s area.",
      "By collapsing into Smart’s Mind-Brain Type Identity Theory.",
      "By denying humans can ever form true beliefs about their pains."
    ],
    "correctIndex": 0,
    "correctExplanation": "Standard causal theories of knowledge (\"to know X, X must cause your belief about X\") fit external objects like distant stars. Robinson and Chalmers argue current conscious awareness isn’t mediated by causal signals from inside your own mind—you are directly *acquainted* with your pain! Critics still press back: how can the *physical belief-state* inside your cortex track Q reliably if Q has zero causal contact with the cortex?",
    "teachingTakeaway": "Acquaintance helps explain *private awareness* of Q—yet still struggles to explain why our *physical brains/mouths* talk accurately about Q!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Abandoning Epiphenomenalism",
        "whyTempting": "Restores causal knowledge.",
        "refutation": "Admitting qualia exert electromagnetic force literally *abandons* epiphenomenalism for interactionism."
      },
      "2": {
        "trapName": "Physicalist Flip",
        "whyTempting": "Opposite camp.",
        "refutation": "Epiphenomenalists remain dualists."
      },
      "3": {
        "trapName": "Skeptical Capitulation",
        "whyTempting": "What critics claim follows!",
        "refutation": "Defenders of epiphenomenalism reject this skeptical consequence via acquaintance."
      }
    }
  },
  {
    "id": "mmd-q116",
    "number": 116,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Descartes vs. Princess Elisabeth on Mind-Body Knowledge",
    "sourceAnchor": "Elisabeth to Descartes (16 May 1643); Descartes to Elisabeth (28 June 1643)",
    "stem": "Why did Descartes tell Elisabeth in June 1643 *not* to spend many hours meditating on metaphysics, advising her to grasp mind-body union through ordinary life instead?",
    "options": [
      "Because Descartes discovered in June 1643 that the soul is located in the fingertips.",
      "Because Descartes wanted to hide his secret conversion to occasionalism.",
      "Because Descartes thought women lacked mathematical education to read geometry.",
      "Descartes held that pure intellectual meditation reveals mind and body as *distinct*, whereas sensory perception and ordinary practical life reveal their *union*—meaning trying to visualize their union purely via abstract metaphysics breeds confusion."
    ],
    "correctIndex": 3,
    "correctExplanation": "Descartes famously told Elisabeth that the intellect grasps mind *alone*, imagination + intellect grasp body *alone*, and everyday embodied activity/conversation grasps their *union*—and no one can simultaneously conceive mind and body as *one single thing* AND *two distinct things*! Elisabeth politely refused this evasion, pressing that an unexplained mystery isn’t solved by telling us not to analyze it.",
    "teachingTakeaway": "Descartes: \"Live the union, don’t analyze it philosophically!\" Elisabeth: \"That’s not a philosophical answer!\"",
    "distractorAnalysis": {
      "0": {
        "trapName": "Anatomical Nonsense",
        "whyTempting": "Nonsense.",
        "refutation": "Descartes consistently named the pineal gland as the principal seat of interaction."
      },
      "1": {
        "trapName": "Invention",
        "whyTempting": "Fabricated.",
        "refutation": "Descartes remained an interactionist."
      },
      "2": {
        "trapName": "Historical Falsehood",
        "whyTempting": "Sadly common 17th-century prejudice.",
        "refutation": "Descartes genuinely admired Elisabeth’s mathematical brilliance (dedicating *Principles of Philosophy* to her!)."
      }
    }
  },
  {
    "id": "mmd-q117",
    "number": 117,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Immateriality and Immortality in Descartes",
    "sourceAnchor": "Descartes, Meditations Synopsis (AT VII 13–14)",
    "stem": "In the *Synopsis* of the *Meditations*, why does Descartes caution readers that proving the Real Distinction in Meditation VI does NOT *automatically* prove the soul’s eternal immortality by philosophy alone?",
    "options": [
      "Because Descartes believed souls dissolve completely into thin air three days after death.",
      "Because Descartes retracted Real Distinction in the Synopsis.",
      "Because immortality belongs solely to extended res extensa.",
      "Real Distinction shows the soul is *naturally incorruptible* (not destroyed by bodily decay since it has no divisible parts), yet God’s omnipotence could still annihilate it—so absolute immortality also requires knowing God’s will/goodness."
    ],
    "correctIndex": 3,
    "correctExplanation": "Notice Descartes’ careful theological precision in the Synopsis: bodily death destroys *arrangements of extended parts*, whereas the indivisible soul cannot dissolve by physical decay; nevertheless, created substances depend continually on God’s conservation, so absolute immortality rests on divine will rather than bare substancehood.",
    "teachingTakeaway": "Real Distinction proves the soul doesn’t *rot with the body*; it doesn’t block God from annihilating a finite substance.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Materialist Misreading",
        "whyTempting": "Stoic/Epicurean view of pneuma.",
        "refutation": "Epicureans held atom-souls disperse; Descartes explicitly rejects this."
      },
      "1": {
        "trapName": "False Retraction",
        "whyTempting": "Nonsense.",
        "refutation": "Descartes defends Real Distinction vigorously throughout."
      },
      "2": {
        "trapName": "Flipped Attributes",
        "whyTempting": "Backwards.",
        "refutation": "*Res extensa* bodies decay by reconfiguring parts; minds are indivisible."
      }
    }
  },
  {
    "id": "mmd-q118",
    "number": 118,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Spinoza’s Double-Aspect Monism vs. Descartes",
    "sourceAnchor": "Baruch Spinoza, Ethics Part II (1677)",
    "stem": "How did Baruch Spinoza completely eliminate Descartes’ and Elisabeth’s interaction problem in his *Ethics* (1677)?",
    "options": [
      "By inventing a smaller pineal gland inside the brainstem.",
      "By adopting J. J. C. Smart’s topic-neutral physicalism.",
      "By endorsing Malebranche’s continuous miracle intervention.",
      "By rejecting two distinct substances altogether: Mind and Body are simply two *attributes* (or modes expressed under Thought and Extension) of *one single infinite substance* (\"God or Nature\")—meaning my mind and my body are *one and the same thing* conceived in two ways, requiring zero cross-substance pushing."
    ],
    "correctIndex": 3,
    "correctExplanation": "Spinoza solved the interaction problem with a radical surgical strike: *no two substances = no inter-substance causal bridge needed!* Because Thought and Extension are parallel attributes of the *exact same underlying reality* (*Deus sive Natura*), \"the order and connection of ideas is the same as the order and connection of things\"—your mental volition and bodily motion are two expressions of *one* underlying event!",
    "teachingTakeaway": "Descartes: 2 substances → interaction crisis. Spinoza: 1 substance, 2 attributes (Thought & Extension) → mind & body are one thing viewed under two lenses!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Anatomical Joke",
        "whyTempting": "Mocking Descartes.",
        "refutation": "Spinoza mocked Descartes’ pineal-gland mechanism in the Preface to *Ethics* Part V!"
      },
      "1": {
        "trapName": "Anachronism",
        "whyTempting": "Smart (1959).",
        "refutation": "Spinoza lived in the 17th century and held Thought is an irreducible fundamental attribute alongside Extension—not reducible physicalism."
      },
      "2": {
        "trapName": "Wrong Rationalist",
        "whyTempting": "Malebranche.",
        "refutation": "Spinoza rejected transcendent miracle interventions."
      }
    }
  },
  {
    "id": "mmd-q119",
    "number": 119,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Hylomorphism & Top-Down Biological Constraints",
    "sourceAnchor": "William Jaworski (2016); Alicia Juarrero (1999); Denis Noble (2012)",
    "stem": "In 2016–2026 Neo-Aristotelian Hylomorphism and philosophy of systems biology, what role do *boundary/organizational constraints* play in explaining how psychological/biological \"form\" influences physical components?",
    "options": [
      "Global anatomical and physiological *organization* sets boundary conditions that channel and restrict the degrees of freedom of local micro-components (like a cellular membrane voltage channel shaping ion flows), illustrating how structural form co-determines system behavior alongside microphysical laws.",
      "Boundary constraints create brand-new chemical elements not found on the periodic table.",
      "Boundary constraints eliminate all need for physical matter (*hyle*).",
      "Boundary constraints operate exclusively via disembodied Cartesian angels."
    ],
    "correctIndex": 0,
    "correctExplanation": "Systems biologists (Denis Noble) and hylomorphists (Jaworski, Juarrero) emphasize that differential equations of microphysics yield actual behavior *only* once macro-level *boundary and initial conditions* (cell membranes, synaptic topologies, organismic loops) are plugged in! Form acts as an *enabling/restricting organizational constraint*—though Kimian physicalists still ask whether boundary conditions are themselves fully physically realized.",
    "teachingTakeaway": "Macro-structure doesn’t invent new forces—it *constrains degrees of freedom* (like canal banks steering water flow without creating water!).",
    "distractorAnalysis": {
      "1": {
        "trapName": "Alchemy Nonsense",
        "whyTempting": "Exaggerates emergence.",
        "refutation": "Hylomorphism operates with ordinary periodic-table elements."
      },
      "2": {
        "trapName": "Matter Denial",
        "whyTempting": "Forgets *hyle*.",
        "refutation": "Constraints always constrain *something*—specifically physical matter!"
      },
      "3": {
        "trapName": "Theological Caricature",
        "whyTempting": "Mocks Aristotle/Aquinas.",
        "refutation": "Jaworski’s structural hylomorphism is naturalistic and biological."
      }
    }
  },
  {
    "id": "mmd-q120",
    "number": 120,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Cartesian Doubt vs. Kripkean Rigid Designation",
    "sourceAnchor": "Descartes (1641); Kripke (1980)",
    "stem": "Why does a physicalist who accepts Kripke’s *necessary a posteriori* identities (\"Water = H2O\") still refuse to grant Descartes’ Real Distinction (\"Mind ≠ Body\")?",
    "options": [
      "Because Kripke proved that water is actually an immaterial soul.",
      "Because physicalists deny that water equals H2O.",
      "Because Descartes explicitly endorsed Mind-Brain Type Identity Theory.",
      "Because \"I can conceive X without Y\" only proves X ≠ Y if no hidden physical essence underlies X; physicalists argue introspection reveals only a partial/opaque mode of access to brain states, leaving the conceptual separation merely *epistemic* (like pre-chemistry Water without H2O)."
    ],
    "correctIndex": 3,
    "correctExplanation": "Physicalists agree with Kripke that *if* Mind = Brain, it’s *necessarily* true! Where they reject Descartes (and Kripke/Chalmers) is the premise that clear introspection/conception guarantees there is *no* hidden physical essence behind phenomenal appearance—treating our introspective access as conceptually blind to its neural realization.",
    "teachingTakeaway": "Physicalists concede the conditional (\"If Mind = Brain, it’s necessary\"), then attack the conceivability-to-possibility bridge!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Absurdity",
        "whyTempting": "Nonsense.",
        "refutation": "Obviously false."
      },
      "1": {
        "trapName": "Factual Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Physicalists treat Water = H2O as their favorite paradigm example!"
      },
      "2": {
        "trapName": "Total Historical Flip",
        "whyTempting": "Nonsense.",
        "refutation": "Descartes is the founding father of substance dualism."
      }
    }
  },
  {
    "id": "mmd-q121",
    "number": 121,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Leibniz’s Law Modal Scope Trap",
    "sourceAnchor": "Descartes, Meditations VI; Smullyan (1948); Quine (1953)",
    "stem": "Why is `□(Brain = Brain)` yet `¬□(Mental = Brain)` a *valid* way to argue Mental ≠ Brain ONLY IF you avoid smuggling epistemic operators into `□`?",
    "options": [
      "Because Leibniz’s Law applies only to prime numbers.",
      "Because Brain = Brain is an empirical contingent falsehood.",
      "Because genuine metaphysical necessity (`□`, true in all possible worlds) IS an extensional/alethic modal property of the entity itself—so if Brain *essentially* could exist without Mind, Brain ≠ Mind; by contrast, epistemic \"it is conceivable/unknown to me that...\" is *intensional* and breaks Leibniz’s Law!",
      "Because modal logic bans the symbol `□` from philosophy of mind."
    ],
    "correctIndex": 2,
    "correctExplanation": "Clean modal logic check! Applying Leibniz’s Law to **alethic metaphysical modality** (`◇(A exists ∧ ¬B exists) → A ≠ B`) is 100% logically valid! The entire fight in philosophy of mind is whether our *epistemic* conceivability legitimately licenses the *alethic* `◇` premise without falling into epistemic opacity.",
    "teachingTakeaway": "Metaphysical `◇` obeys Leibniz’s Law cleanly; epistemic \"I can imagine...\" does NOT. Never blur the two!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Arbitrary Restriction",
        "whyTempting": "Nonsense.",
        "refutation": "Leibniz’s Law holds universally across all objects."
      },
      "1": {
        "trapName": "Logical Absurdity",
        "whyTempting": "Nonsense.",
        "refutation": "Self-identity (`x = x`) is necessarily true everywhere."
      },
      "3": {
        "trapName": "False Logic Claim",
        "whyTempting": "Quine was skeptical of de re modality.",
        "refutation": "Post-Kripke quantified modal logic uses `□` and `◇` routinely."
      }
    }
  },
  {
    "id": "mmd-q122",
    "number": 122,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Property Dualism vs. Emergentism",
    "sourceAnchor": "C. D. Broad, The Mind and Its Place in Nature (1925); Chalmers (1996)",
    "stem": "What makes *Strong Emergentist Property Dualism* (e.g., C. D. Broad 1925) a form of dualism rather than reductive physicalism?",
    "options": [
      "It reduces all psychological reports strictly to muscle twitches.",
      "It argues that every subatomic quark already possesses full human reasoning.",
      "It denies that living organisms are composed of chemical atoms.",
      "It holds that when matter reaches specific biological/neural configurations, irreducibly *novel fundamental properties and causal laws* emerge that cannot be deduced even in principle from microphysical laws alone."
    ],
    "correctIndex": 3,
    "correctExplanation": "C. D. Broad’s *trans-ordinal emergentism* accepts one physical material world (no ghost-substances), yet insists complex neural wholes generate irreducible new fundamental laws/properties unpredicted from micro-parts—making it a classic non-Cartesian Property Dualism with downward emergent laws.",
    "teachingTakeaway": "Strong Emergence = one physical stuff + irreducible new fundamental macro-laws un-entailed by microphysics!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Behaviorist Flip",
        "whyTempting": "Opposite extreme.",
        "refutation": "Rejects behaviorist reduction completely."
      },
      "1": {
        "trapName": "Panpsychism Confusion",
        "whyTempting": "Opposite of emergence.",
        "refutation": "Emergentism denies micro-particles have consciousness—that’s the whole reason consciousness *emerges* at higher complexity!"
      },
      "2": {
        "trapName": "Matter Denial",
        "whyTempting": "Confuses with idealism.",
        "refutation": "Emergentists firmly believe brains are built of ordinary chemical atoms."
      }
    }
  },
  {
    "id": "mmd-q123",
    "number": 123,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Goff’s \"Phenomenal Transparency\" Critique of Materialism",
    "sourceAnchor": "Philip Goff, Consciousness and Fundamental Reality (2017), Ch. 4",
    "stem": "How does Philip Goff’s *Phenomenal Transparency* thesis sharpen Descartes’ and Kripke’s anti-physicalist arguments against the Phenomenal Concept Strategy?",
    "options": [
      "Goff argues that phenomenal concepts reveal the *complete essential nature* of pain/redness directly in experience (Transparency); if pain’s essence were actually neural firing (C-fibers), pain would appear *hidden/opaque* like \"water\", contradicting transparency—meaning physicalism cannot hide a neural essence behind phenomenal feelings.",
      "Goff argues transparent glass windows prove panpsychism.",
      "Goff argues introspection reveals the exact molecular weight of serotonin.",
      "Goff claims physicalism is true because neurons are literally transparent under MRI."
    ],
    "correctIndex": 0,
    "correctExplanation": "Goff’s *Revelation / Transparency* thesis: when you feel agony, you don’t merely attach an opaque blind label (\"whatever neural state happens to cause this\")—you directly grasp *what agony fundamentally is*! If agony fundamentally WERE a bunch of voltage-gated sodium channels, you’d have to be *wrong* or *blind* about agony’s nature unless C-fibers showed up inside the feeling—challenging PCS’s \"just a different opaque concept of the same neural reality\".",
    "teachingTakeaway": "Physicalists need phenomenal concepts to be *opaque* (hiding neural nature); Goff insists introspection reveals phenomenal essence *transparently*!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literal Wordplay",
        "whyTempting": "Plays on \"transparent\".",
        "refutation": "Transparency here is an *epistemic* thesis about concept-essence revelation."
      },
      "2": {
        "trapName": "Absurd Empiricism",
        "whyTempting": "Opposite of transparency.",
        "refutation": "Goff’s point is precisely that serotonin/neurons do NOT show up in introspective essence—which is why pain isn’t pure physical structure!"
      },
      "3": {
        "trapName": "Total Reversal",
        "whyTempting": "Wrong conclusion.",
        "refutation": "Goff uses transparency to *refute* standard physicalism and argue for Russellian monism."
      }
    }
  },
  {
    "id": "mmd-q124",
    "number": 124,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Dualism & The Problem of Mind-Body Correlation",
    "sourceAnchor": "Descartes (1649); Campbell (1970); Kim (2005)",
    "stem": "Suppose an Interactionist Dualist explains voluntary walking by saying: \"My soul’s decision causes pineal gland tilt → muscle contraction.\" Why does Jaegwon Kim still insist that *purely empirically*, this adds an unmotivated miracle compared to Physicalism?",
    "options": [
      "Because humans walk exclusively through unconscious spinal reflexes and never decide anything.",
      "Because Kim believes Cartesian dualism is actually identical to Functionalism.",
      "Because muscle contractions require zero electrical ions.",
      "Because neurophysiology traces continuous electrochemical cascades from motor cortex → spinal alpha motor neurons → acetylcholine release → muscle actin-myosin contraction with zero physical causal gaps needing an immaterial shove."
    ],
    "correctIndex": 3,
    "correctExplanation": "Inside the motor pathway, every link from premotor planning to actin-myosin cross-bridging runs smoothly on physical biochemistry—nowhere does an unexplained physical acceleration appear out of thin air! Thus Interactionism conflicts with the empirical completeness of motor neurophysiology.",
    "teachingTakeaway": "Follow the motor neuron downward: no missing physical push is ever spotted in the synapse!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Overstatement",
        "whyTempting": "Reflexes exist.",
        "refutation": "Voluntary walking clearly involves cortical motor planning—the issue is that cortical planning is *physical neural activity*, not an unextended soul."
      },
      "1": {
        "trapName": "Category Collapse",
        "whyTempting": "Weird error.",
        "refutation": "Kim sharply separates substance dualism from functionalism."
      },
      "2": {
        "trapName": "Biological Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Action potentials and calcium-ion signaling are fundamental to neuromuscular physiology."
      }
    }
  },
  {
    "id": "mmd-q125",
    "number": 125,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Epiphenomenalism vs. Type Physicalism on Evolution",
    "sourceAnchor": "William James, Principles of Psychology (1890), Ch. 5; Jackson (1982)",
    "stem": "In *The Principles of Psychology* (1890), what classic Darwinian argument did William James deploy against T. H. Huxley’s \"conscious automaton\" (epiphenomenalism)?",
    "options": [
      "Because James proved epiphenomenalism entails Leibnizian Pre-Established Harmony.",
      "Because Huxley denied humans evolved from primates.",
      "Why does consciousness correlate so systematically with *adaptive survival needs* (pleasure tracks nutrition/reproduction; agony tracks tissue harm) rather than inverted (\"enjoying burns, hating water\")? If qualia actually steer behavior, selection explains that alignment; if qualia are causally inert by-products, their tight survival alignment looks bizarrely fortuitous.",
      "Because Darwinian selection proves consciousness is made of immutable granite."
    ],
    "correctIndex": 2,
    "correctExplanation": "William James’s \"Pleasure-Pain Darwinian Argument\" (1890): If feelings have zero causal grip on muscles, an organism whose brain wired *ecstatic pleasure* to scalding water while wiring *avoidance behavior* mechanically would survive identically to us! Why did evolution attach agony specifically to harm and pleasure to fitness? Only if feelings *do causal work*—prompting Jackson’s later pleiotropy reply.",
    "teachingTakeaway": "James (1890): If pain does zero behavioral work, why doesn’t burning your hand feel *amazing* while your hand still pulls away mechanically?",
    "distractorAnalysis": {
      "0": {
        "trapName": "Label Scramble",
        "whyTempting": "Mixes dualisms.",
        "refutation": "James didn’t equate Huxley’s epiphenomenalism with Leibniz’s pre-established harmony."
      },
      "1": {
        "trapName": "Historical Falsehood",
        "whyTempting": "Inverts Huxley.",
        "refutation": "T. H. Huxley was famously \"Darwin’s Bulldog\"—a fierce champion of human evolution!"
      },
      "3": {
        "trapName": "Absurdity",
        "whyTempting": "Joke.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q126",
    "number": 126,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Cartesian Definition of Thought (*Cogitatio*)",
    "sourceAnchor": "Descartes, Principles of Philosophy I.9 (1644) & Meditations II",
    "stem": "When Descartes calls the mind a *thinking thing* (*res cogitans*), what does \"thought\" (*cogitatio*) encompass in Cartesian terminology?",
    "options": [
      "Exclusively formal syllogistic deductions in pure arithmetic.",
      "Every conscious mental episode of which we are immediately aware—including doubting, understanding, affirming, denying, willing, imagining, AND sensory feeling (e.g., seeming to see light or feel heat).",
      "Only outward spoken English and Latin sentences.",
      "Only subconscious neural reflexes inside the spinal cord."
    ],
    "correctIndex": 1,
    "correctExplanation": "Crucial vocabulary check! Today \"thought\" often means purely intellectual reasoning vs. \"feeling\". For Descartes (*Principles* I.9 & *Meditation* II), *cogitatio* means **all immediate conscious awareness**—willing, emotions, sensory appearings (\"it *seems* to me I see light\"), and pain!",
    "teachingTakeaway": "Descartes’ *cogitatio* = *consciousness broadly* (reasoning + willing + sensory experience), NOT purely cold logical calculation!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Narrow Modern Usage Trap",
        "whyTempting": "Today we contrast \"thinking\" with \"feeling\".",
        "refutation": "Meditation II explicitly lists \"willing, refusing, imagining, and *having sensory perceptions*\" inside *res cogitans*!"
      },
      "2": {
        "trapName": "Behaviorist Collapse",
        "whyTempting": "Mixes language output with thought.",
        "refutation": "Speech is bodily air-vibration used to *express* inner *cogitatio*."
      },
      "3": {
        "trapName": "Unconscious Reflex Error",
        "whyTempting": "Cartesian physiology.",
        "refutation": "Spinal reflexes for Descartes belong purely to *res extensa* machine-mechanics without *cogitatio*."
      }
    }
  },
  {
    "id": "mmd-q127",
    "number": 127,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Lowe’s \"Causal Fact-Causation\" vs. Physical Energy Closure",
    "sourceAnchor": "E. J. Lowe, Personal Agency (2008)",
    "stem": "How did E. J. Lowe attempt to reconcile Substance Dualist intentional action with physical conservation laws inside a deterministic/quantum brain?",
    "options": [
      "By distinguishing *event-causation* (energy/momentum transfer among physical neural events) from non-energetic *fact-causation / enabling constraints*: a mental choice can make it *the case* that a convergent set of independent neural causal chains triggers an outcome without injecting new physical energy or violating conservation.",
      "By claiming the mind injects 50 volts of direct current into the corpus callosum.",
      "By reducing intentional choices to Davidsonian physical event-tokens.",
      "By arguing physical conservation laws apply only to rocks, never living tissue."
    ],
    "correctIndex": 0,
    "correctExplanation": "Lowe (2008) proposed that while every physical event inside the motor cortex has sufficient prior *physical* energy-conserving ancestors, an agent’s *intentional choice* could act as an overarching non-physical *fact-cause* explaining why an otherwise coincidental convergence of neural chains coalesced into a unified purposeful act—though critics (like Papineau and Kim) fiercely object that if physical ancestors already fix the neural trajectory 100%, Lowe still risks overdetermination!",
    "teachingTakeaway": "Lowe’s clever dodge: don’t inject energy into one neuron—explain the *convergent organization* of neural chains! (Still faces Kim’s Closure squeeze.)",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literal Voltage Error",
        "whyTempting": "Sounds neurophysiological.",
        "refutation": "Injecting voltage directly breaks energy conservation, which Lowe wanted to preserve."
      },
      "2": {
        "trapName": "Physicalist Slip",
        "whyTempting": "Mixes Davidson into Lowe.",
        "refutation": "Lowe rejects Davidsonian physicalist token-identity."
      },
      "3": {
        "trapName": "Vitalist Falsehood",
        "whyTempting": "19th-century vitalism.",
        "refutation": "Lowe accepts physics applies uniformly to living matter."
      }
    }
  },
  {
    "id": "mmd-q128",
    "number": 128,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Descartes’ \"No Empty Space\" Physics & Elisabeth",
    "sourceAnchor": "Descartes, Principles II.16 (1644); Elisabeth Letters (1643)",
    "stem": "Why does Descartes’ identification of physical space with extended matter (*res extensa*) intensify Elisabeth’s question: \"Where IS the soul?\"",
    "options": [
      "Because Elisabeth denied that human bodies exist in space.",
      "Because for Descartes, having *any* spatial location or occupying any volume literally means being *extended matter*; hence the soul cannot sit inside a tiny empty pocket in the skull, yet somehow must act specifically on *this* body’s pineal gland.",
      "Because Descartes thought souls occupy infinite cubic meters.",
      "Because Descartes denied the universe has three dimensions."
    ],
    "correctIndex": 1,
    "correctExplanation": "If space = extension = body (Descartes’ *plenum* physics, denying vacuum!), there is no \"non-physical space\" for an immaterial soul to float inside! Saying the soul is \"in\" the pineal gland can only mean *holomeric* or *functional* presence (acting there without spatial extension)—which leaves Elisabeth asking how non-spatial presence can mechanically push extended animal spirits.",
    "teachingTakeaway": "In Cartesian physics, \"occupying a place\" = \"being extended matter\"—forcing the soul completely outside geometric space!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Idealist Flip",
        "whyTempting": "Nonsense.",
        "refutation": "Elisabeth accepted physical bodies wholeheartedly."
      },
      "2": {
        "trapName": "Exaggeration",
        "whyTempting": "Confuses with Henry More’s infinite extended spirit.",
        "refutation": "Henry More *opposed* Descartes by making spirits spatially extended; Descartes insisted souls have zero spatial extension."
      },
      "3": {
        "trapName": "Factual Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Cartesian geometry famously formalizes 3D spatial coordinates."
      }
    }
  },
  {
    "id": "mmd-q129",
    "number": 129,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Henry More’s \"Extended Spirit\" Critique of Descartes",
    "sourceAnchor": "Henry More & René Descartes, Correspondence (1648–1649)",
    "stem": "How did Cambridge Platonist Henry More modify Cartesian dualism in his 1648 letters to Descartes to solve the spatial-interaction paradox?",
    "options": [
      "More rejected souls altogether and became a strict behaviorist.",
      "More argued souls exist only inside mathematical equations.",
      "More proposed Leibniz’s Two Clocks.",
      "More argued that *everything real—including God and immaterial souls—must be spatially extended*, distinguishing immaterial souls from matter not by lack of extension, but by *penetrability and self-activity* vs. matter’s impenetrability and passivity."
    ],
    "correctIndex": 3,
    "correctExplanation": "Henry More spotted the exact same spatial-interface vulnerability as Elisabeth, and took the opposite dualist route: drop Cartesian *unextendedness*! If souls have spatial extension (penetrating the body like light fills a room without displacing air), they gain a spatial address inside the skull—avoiding *nullibism* (\"nowhere-ism\") and anticipating spatial solutions to Kim’s Pairing Problem!",
    "teachingTakeaway": "More (1648): Extension ≠ Impenetrability! Let souls be *spatially co-located yet penetrable*, and \"where is my soul?\" vanishes!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Total Flip",
        "whyTempting": "Nonsense.",
        "refutation": "More was a passionate spiritual dualist opposing Hobbesian materialism."
      },
      "1": {
        "trapName": "Platonist Confusion",
        "whyTempting": "More was a \"Cambridge Platonist\".",
        "refutation": "He insisted concrete spirits exist everywhere in space, not as abstract math."
      },
      "2": {
        "trapName": "Wrong Thinker",
        "whyTempting": "17th-century rationalism.",
        "refutation": "Two Clocks is Leibniz (1696)."
      }
    }
  },
  {
    "id": "mmd-q130",
    "number": 130,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Core Distinction: Substance vs. Mode vs. Attribute",
    "sourceAnchor": "Descartes, Principles of Philosophy I.51–56 (1644)",
    "stem": "In Cartesian metaphysics, what is the ontological status of a particular *shape* (being spherical) or a particular *thought* (doubting 2+2=5)?",
    "options": [
      "They are independent self-subsisting substances capable of floating alone without any subject.",
      "They are physical brain neurotransmitters.",
      "They are examples of Leibniz’s pre-established harmony.",
      "They are *modes* (particular modifications) that depend asymmetrically on a *substance* and its principal attribute (shape depends on extended body; doubting depends on thinking mind)."
    ],
    "correctIndex": 3,
    "correctExplanation": "A *substance* depends on nothing else (besides God) to exist; a *mode* (like \"being square\" or \"fearing snakes\") cannot exist on its own without inhering in a substance possessing the matching principal attribute (extension or thought).",
    "teachingTakeaway": "You can’t have a grin without a Cheshire Cat: shapes and individual thoughts are *modes* needing an underlying *substance*.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Reification Fallacy",
        "whyTempting": "Treats properties as mini-objects.",
        "refutation": "Only substances exist independently; modes depend on substances."
      },
      "1": {
        "trapName": "Anachronistic Materialism",
        "whyTempting": "Modern neuroscience.",
        "refutation": "Neurotransmitters were unknown in 1644 and wouldn’t capture Cartesian *cogitatio*."
      },
      "2": {
        "trapName": "Wrong Concept",
        "whyTempting": "Early modern mix-up.",
        "refutation": "Pre-established harmony is Leibniz’s inter-substance coordination thesis."
      }
    }
  },
  {
    "id": "mmd-q131",
    "number": 131,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "2020–2026 Neo-Dualism & The \"Interactionist Price\" Assessment",
    "sourceAnchor": "Saad (2018); Buckareff (2022); Papineau (2020)",
    "stem": "In recent 2018–2026 analytic metaphysics of mind, why do even many anti-physicalists (e.g., Chalmers, Goff) shy away from *Interactionist* Dualism in favor of Russellian Monism or Epiphenomenalism?",
    "options": [
      "Because modern philosophers universally endorse Logical Behaviorism.",
      "Because Interactionist Dualism was mathematically refuted by Putnam’s Turing machine table.",
      "Because Interactionist Dualism requires positing violations of physical Causal Closure (Standard Model dynamics / conservation / Born-rule probabilities) inside living brains without empirical neurophysical evidence of missing forces—whereas Russellian Monism integrates consciousness *into* physics’ intrinsic grounds.",
      "Because 2024 neuroscience discovered that Cartesian souls are made of graphene."
    ],
    "correctIndex": 2,
    "correctExplanation": "Empirical neurobiology and physics have relentlessly tightened Causal Closure over the past century. Rather than fighting physics by asserting unexplained ghost-kicks in synapses (Interactionism) or accepting self-stultifying inertness (Epiphenomenalism), contemporary anti-physicalists increasingly gravitate toward *Russellian Monism*—putting phenomenal/proto-phenomenal properties *inside* physical causation’s categorical base.",
    "teachingTakeaway": "Modern anti-physicalist migration: Interactionism (breaks physics) → Epiphenomenalism (breaks self-knowledge) → Russellian Monism (hides inside physics’ categorical grounds!).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Historical Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "Logical behaviorism was largely abandoned decades ago."
      },
      "1": {
        "trapName": "Wrong Target",
        "whyTempting": "Mixes Putnam into dualism.",
        "refutation": "Putnam’s machine functionalism targeted *Type Physicalism*, not mathematical refutation of interactionism."
      },
      "3": {
        "trapName": "Absurd Fabrication",
        "whyTempting": "Fake tech.",
        "refutation": "Pure nonsense."
      }
    }
  },
  {
    "id": "mmd-q132",
    "number": 132,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Cartesian Clear & Distinct Perception vs. Conceivability",
    "sourceAnchor": "Descartes, Principles I.45–46 & Meditations VI",
    "stem": "Why can’t just *any* whimsical daydream (\"I imagine flying pigs!\") count as a Cartesian *clear and distinct* conceivability proof?",
    "options": [
      "Because pigs are made of *res cogitans*.",
      "Cartesian *clear and distinct perception* is a disciplined *intellectual* grasp of essential, non-contradictory completeness (like grasping a triangle’s geometric definition), NOT sensory imagery or sloppy unawareness of hidden incompatibilities.",
      "Because only clear and distinct dreams occurring during REM sleep count.",
      "Because Descartes banned all imagination from mathematics as well."
    ],
    "correctIndex": 1,
    "correctExplanation": "A chiliagon (1,000-sided polygon) cannot be *pictured* clearly in sensory imagination, yet Descartes says it is *clearly and distinctly conceived* by pure intellect! Conversely, fuzzy sensory daydreams aren’t clear and distinct intellectual grasp of complete essences.",
    "teachingTakeaway": "Conceiving ≠ picturing! You can’t *visualize* a 1,000-sided polygon, yet you clearly and distinctly *conceive* it.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Absurd Claim",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "2": {
        "trapName": "REM Anachronism",
        "whyTempting": "Meditation I dream skepticism.",
        "refutation": "REM sleep was discovered in 1953."
      },
      "3": {
        "trapName": "Overstatement",
        "whyTempting": "Descartes privileges intellect over imagination.",
        "refutation": "Descartes welcomes imagination as helpful for *simple geometric figures* (triangles, squares)."
      }
    }
  },
  {
    "id": "mmd-q133",
    "number": 133,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Dualist Interaction & The \"Over-Correction\" Problem",
    "sourceAnchor": "Descartes (1649); Popper & Eccles (1977)",
    "stem": "Suppose an Interactionist Dualist claims: \"The soul doesn’t exert *physical* energy; it just *selects* which equally probable neural pathway fires.\" Why does Kim argue this fails to rescue dualism from the *Pairing* and *Mechanism* objections?",
    "options": [
      "Saying the soul \"selects\" pathway A over pathway B still requires (1) a causal mechanism altering physical transition probabilities (breaking Born-rule closure), AND (2) a spatial/structural pairing relation linking *this* soul specifically to *this* brain’s synapses rather than an identical twin’s synapses.",
      "Because neurons only have one single synapse in the human cortex.",
      "Because selecting a pathway makes the soul heavier than lead.",
      "Because probability theory was invented by Descartes’ opponents to refute Meditation I."
    ],
    "correctIndex": 0,
    "correctExplanation": "Swapping \"pushing\" for \"selecting\" doesn’t dodge metaphysics! Why did *your* soul’s selection bias *your* synapse rather than your twin’s identical synapse across the room (Pairing)? And how does altering quantum/neural probabilities avoid violating the physical Born-rule statistics of quantum mechanics (Closure)?",
    "teachingTakeaway": "Relabeling \"push\" as \"selection\" or \"guidance\" never gets an unextended soul past *Pairing* and *Statistical Closure*!",
    "distractorAnalysis": {
      "1": {
        "trapName": "Absurd Neuro-Claim",
        "whyTempting": "Nonsense.",
        "refutation": "Human cortex contains ~100 trillion synapses."
      },
      "2": {
        "trapName": "Silly Literalism",
        "whyTempting": "Weight-of-soul trope.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Historical Nonsense",
        "whyTempting": "Pascal/Fermat pioneered probability around 1654.",
        "refutation": "Irrelevant to Meditation I."
      }
    }
  },
  {
    "id": "mmd-q134",
    "number": 134,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Dualism Taxonomy Check",
    "sourceAnchor": "Chalmers (1996); Kim (2011)",
    "stem": "A philosopher says: \"There are no ghostly non-physical souls surviving death—only physical human brains exist. Yet conscious qualia are fundamental, non-physical properties generated by brains that cannot be reduced to physics.\" Which position is this?",
    "options": [
      "Cartesian Substance Dualism.",
      "Mind-Brain Type Identity Theory.",
      "Eliminative Materialism.",
      "Property Dualism."
    ],
    "correctIndex": 3,
    "correctExplanation": "One kind of concrete substance (physical brains) + two irreducible kinds of fundamental properties (physical + phenomenal qualia) = **Property Dualism** (specifically naturalistic/emergent property dualism, which may be epiphenomenalist or interactionist).",
    "teachingTakeaway": "No ghost-substance + irreducible non-physical qualia = Property Dualism.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Substance Error",
        "whyTempting": "Both are dualisms.",
        "refutation": "Explicitly rejects separate non-physical soul-substances."
      },
      "1": {
        "trapName": "Physicalist Error",
        "whyTempting": "Accepts only physical brains.",
        "refutation": "Type Identity holds qualia *are* physical brain processes, not irreducible non-physical properties."
      },
      "2": {
        "trapName": "Eliminativist Error",
        "whyTempting": "Denies ghosts.",
        "refutation": "Eliminativism denies qualia/folk mental states are real; this view affirms qualia are *fundamental*!"
      }
    }
  },
  {
    "id": "mmd-q135",
    "number": 135,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Nida-Rümelin vs. Animalism on Personal Persistence",
    "sourceAnchor": "Martine Nida-Rümelin (2018); Eric Olson (1997)",
    "stem": "How does Nida-Rümelin’s Neo-Cartesianism clash directly with *Animalism* (Eric Olson’s view that \"I am strictly identical to a biological human animal\")?",
    "options": [
      "Animalism claims dogs possess Cartesian immortal souls, while Nida-Rümelin denies dogs feel pain.",
      "Both Animalism and Neo-Cartesianism accept Mind-Brain Type Identity Theory.",
      "If I am identical to a biological organism, then any two physically identical cloned animals share identical persistence facts—yet Nida-Rümelin argues a whole-brain transplant into a new body cleanly moves *the experiencing subject* (\"where *I* wake up\") while leaving the old biological organism behind, separating subject-identity from biological animal identity.",
      "Nida-Rümelin identifies human subjects with non-conscious liver cells."
    ],
    "correctIndex": 2,
    "correctExplanation": "Olson’s Animalism implies that if your cerebrum were transplanted into a new brainless body, *you* wouldn’t go with your cerebrum—you’d stay behind in the persistent vegetative biological organism! Nida-Rümelin uses first-person transplantation scenarios to argue we directly grasp that *the conscious subject* goes where the *subject’s* stream goes, proving subjects ≠ biological animals.",
    "teachingTakeaway": "Brain-transplant test: Animalism says \"you stay with the brainless living body\"; Neo-Cartesianism says \"the subject goes where the subjective stream continues\" (and even beyond physical brains!).",
    "distractorAnalysis": {
      "0": {
        "trapName": "Total Mischaracterization",
        "whyTempting": "Reads \"Animalism\" literally.",
        "refutation": "Animalism is *biological materialism* (\"we are Homo sapiens organisms\"), NOT dualism for pets!"
      },
      "1": {
        "trapName": "Position Merge Error",
        "whyTempting": "Both reject Parfitian bundle views.",
        "refutation": "Neo-Cartesianism is anti-physicalist dualism; Animalism is biological physicalism."
      },
      "3": {
        "trapName": "Absurd Falsehood",
        "whyTempting": "Nonsense.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "mmd-q136",
    "number": 136,
    "tier": "Intermediate",
    "subfield": "dualism-interaction",
    "topic": "Hylomorphism and Multiple Realizability",
    "sourceAnchor": "William Jaworski (2016)",
    "stem": "How does Aristotle’s / Jaworski’s Hylomorphism explain why a specific biological capacity (like vision) cannot exist inside arbitrary inanimate junk without breaking into Cartesian ghost-talk?",
    "options": [
      "Because forms float around outer space searching for random rocks to possess.",
      "Because butter is actually composed of immaterial thoughts.",
      "Because hylomorphism entails Putnam’s infinite-table Blockhead.",
      "Because *form* (*morphe*) is always the active organization *of suitable matter* (*hyle*): just as you cannot build a working axe out of butter (the matter lacks the rigid cutting potential), psychological forms require matter capable of sustaining living metabolic and sensory organization."
    ],
    "correctIndex": 3,
    "correctExplanation": "Aristotle’s classic \"iron saw / butter axe\" constraint: form isn’t arbitrarily detachable software that runs on *anything*—matter constrains which forms it can bear! Mind requires dynamically self-maintaining, sensorimotor-capable physical materials rather than arbitrary inert stuff.",
    "teachingTakeaway": "You can’t make a saw out of wool or an axe out of butter—in Hylomorphism, *matter* constrains *form*!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Ghostly Plato/Descartes Mix-up",
        "whyTempting": "Confuses immanent form with floating ghosts.",
        "refutation": "Aristotelian forms don’t float independently seeking bodies."
      },
      "1": {
        "trapName": "Absurdity",
        "whyTempting": "Joke.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Wrong Theory",
        "whyTempting": "Functionalism term.",
        "refutation": "Hylomorphism rejects pure behaviorism/lookup tables."
      }
    }
  },
  {
    "id": "mmd-q137",
    "number": 137,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Descartes on Error & Mind-Body Union",
    "sourceAnchor": "Descartes, Meditation VI (AT VII 84–89)",
    "stem": "In Meditation VI, why does Descartes use *phantom-limb pain* and *dropsy* (feeling thirsty when water would harm the body) to analyze the mind-body causal interface?",
    "options": [
      "To endorse Malebranche’s occasionalism.",
      "To abandon the existence of physical nerves altogether.",
      "To prove that phantom-limb amputees secretly still have invisible spiritual legs made of res extensa.",
      "To show that mind-body interaction relies on *fixed mechanical brain pathways* (pineal/nerve signals): when a nerve mid-pathway fires identically to an intact foot, the soul automatically feels foot-pain—proving reliable general bodily design rather than malicious deception, while underscoring neural causal mediation."
    ],
    "correctIndex": 3,
    "correctExplanation": "Descartes’ analysis of phantom limbs (Med VI) is remarkably modern neurophysiology: nerves act like bell-ropes pulling at the brain; pulling the rope mid-way triggers the exact same pineal motion as pulling at the foot, causing the soul to feel \"foot pain\"! This absolves God of malice (a fixed reliable brain-signal rule works best overall) while revealing how rigidly soul-experience tracks local brain input.",
    "teachingTakeaway": "Descartes used *phantom limbs* in 1641 to prove sensory qualia respond to *local central brain motion*, not distant toe-contact directly!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Wrong Thinker",
        "whyTempting": "Occasionalism.",
        "refutation": "Descartes maintains genuine bodily-to-mental causal interaction."
      },
      "1": {
        "trapName": "Absurd Opposite",
        "whyTempting": "Nonsense.",
        "refutation": "The argument literally relies on physical nerve mechanics."
      },
      "2": {
        "trapName": "Ghost-Limb Misread",
        "whyTempting": "Literally \"phantom limb\".",
        "refutation": "Descartes attributes phantom pain to preserved central stump-nerve signals hitting the brain."
      }
    }
  },
  {
    "id": "mmd-q138",
    "number": 138,
    "tier": "Expert",
    "subfield": "dualism-interaction",
    "topic": "Hylomorphism vs. Shoemaker’s Subset Physicalism",
    "sourceAnchor": "Jaworski (2016) vs. Jessica Wilson (2021)",
    "stem": "What is the subtlest ontological difference between *Jaworski’s Hylomorphism* and *Shoemaker–Wilson Subset Physicalism*?",
    "options": [
      "Subset Physicalism posits Cartesian immortal souls, while Hylomorphism denies physical matter exists.",
      "Hylomorphism endorses epiphenomenalism, whereas Subset Physicalism rejects mental causation.",
      "There is zero difference—both hold mental states are identical to C-fiber chemicals.",
      "Subset Physicalism treats all higher-level mental powers as *proper subsets* of underlying microphysical powers (preserving strict microphysical Causal Closure); Jaworski’s Hylomorphism elevates *structure* itself as a fundamental ontological principle conferring genuine *structured organismic powers* not reducible to unstructured microphysical aggregates."
    ],
    "correctIndex": 3,
    "correctExplanation": "Both reject ghost-substances AND both reject simple Type Identity! Yet Wilson’s Subset Physicalism explicitly enforces `Powers(M) ⊂ Powers(P)` so physical Closure remains inviolate at the micro-level (Weak Emergence), whereas Jaworski rejects microphysical completeness/priority, granting *structure* independent fundamental explanatory and causal status alongside matter.",
    "teachingTakeaway": "Subset Physicalism = microphysics holds *all* the powers (M takes a subset); Hylomorphism = *form/structure* is an irreducible co-principle alongside matter!",
    "distractorAnalysis": {
      "0": {
        "trapName": "Total Distortion",
        "whyTempting": "Scramble.",
        "refutation": "Subset Physicalism is strictly anti-Cartesian physicalism, and Hylomorphism relies on *hyle* (matter)."
      },
      "1": {
        "trapName": "Position Flip",
        "whyTempting": "Misreads mental causation views.",
        "refutation": "Both actively defend *robust mental causation* against epiphenomenalism!"
      },
      "2": {
        "trapName": "Flat Reduction Error",
        "whyTempting": "Simplistic collapse.",
        "refutation": "Both reject flat microphysical type-identity reduction."
      }
    }
  },
  {
    "id": "mmd-q139",
    "number": 139,
    "tier": "Basic",
    "subfield": "dualism-interaction",
    "topic": "Dualism & Causal Closure Trilemma Check",
    "sourceAnchor": "Kim (2005); Campbell (1970)",
    "stem": "Keith Campbell’s famous \"Incompatible Triad\" in *Body and Mind* (1970) consists of: (1) Mind is immaterial/non-physical; (2) Immaterial mind cannot cause physical brain changes; (3) Immaterial mind causes physical behavior. Which classic position results from dropping (3) while keeping (1) and (2)?",
    "options": [
      "Mind-Brain Identity Theory.",
      "Machine Functionalism.",
      "Interactionist Substance Dualism.",
      "Epiphenomenalism (or Parallelism/Occasionalism)."
    ],
    "correctIndex": 3,
    "correctExplanation": "Keep (1) mind is non-physical and (2) non-physical mind cannot move physical brains, and you MUST drop (3) mental-to-physical causation—landing directly on *Epiphenomenalism* (or Parallelism)! Drop (1) instead, and you get Physicalism; drop (2), and you get Interactionist Dualism.",
    "teachingTakeaway": "Campbell’s Triad cleanly generates the 3 classic options: drop (1) → Physicalism; drop (2) → Interactionism; drop (3) → Epiphenomenalism.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Drops Premise (1)",
        "whyTempting": "Valid escape from the triad!",
        "refutation": "Identity Theory drops *(1)* (\"mind is immaterial\"), not *(3)*."
      },
      "1": {
        "trapName": "Drops Premise (1)",
        "whyTempting": "Valid functionalist escape.",
        "refutation": "Functionalism normally rejects *(1)* (immateriality) and keeps *(3)*!"
      },
      "2": {
        "trapName": "Drops Premise (2)",
        "whyTempting": "Also valid escape!",
        "refutation": "Interactionism keeps *(3)* and drops *(2)*."
      }
    }
  },
  {
    "id": "mmd-q140",
    "number": 140,
    "tier": "Advanced",
    "subfield": "dualism-interaction",
    "topic": "Contemporary Dualism & The \"Mental Chemistry\" Paradox",
    "sourceAnchor": "Chalmers (1996); Nida-Rümelin (2007); Kim (2005)",
    "stem": "Why do critics accuse *Interactionist Dualism* of violating scientific *parsimony and integration* even if no logical contradiction exists in \"souls nudging neurons\"?",
    "options": [
      "Because logical contradictions do exist inside basic arithmetic.",
      "Because Cartesian dualism predicts human brains have zero weight.",
      "Because science rejects all mathematical models.",
      "Because every major physical advance (thermodynamics, molecular genetics, synaptic biochemistry) unified special phenomena under physics without residual non-physical forces—whereas Interactionism requires positing unexplained psychophysical exceptions in synapses while still failing Kim’s spatial Pairing test."
    ],
    "correctIndex": 3,
    "correctExplanation": "As David Papineau documents in his \"Rise of Physicalism\" history (2002), 19th-century vitalism and dualist interactionism didn’t fail by armchair logic alone—they lost empirically as physiology closed conservation budgets and traced cellular pathways completely without vital or spiritual pushes, leaving interactionism unmotivated and plagued by Pairing.",
    "teachingTakeaway": "Historical punchline: Vitalism and Cartesian interactionism lost the *empirical race* as physics and cellular neuroscience closed the causal ledger.",
    "distractorAnalysis": {
      "0": {
        "trapName": "Category Error",
        "whyTempting": "Arithmetic.",
        "refutation": "Dualism doesn’t contradict arithmetic."
      },
      "1": {
        "trapName": "Factual Nonsense",
        "whyTempting": "Confuses brain with soul.",
        "refutation": "Dualism agrees physical brains weigh ~1.4 kg."
      },
      "2": {
        "trapName": "Absurdity",
        "whyTempting": "Nonsense.",
        "refutation": "Science is deeply mathematical."
      }
    }
  }
];
