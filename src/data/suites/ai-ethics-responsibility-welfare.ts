import type { PhilosophySuite } from '../../types/philosophy.ts';

const suite: PhilosophySuite = {
  "id": "ai-ethics-responsibility-welfare",
  "code": "15",
  "title": "Responsibility Gaps, Extractivism & AI Moral Status",
  "subtitle": "Meaningful Human Control, Digital Labor Justice & the Moral Patiency Question",
  "group": "Philosophy of AI Ethics",
  "guideWords": "RESPONSIBILITY — WELFARE",
  "summary": "This suite investigates three urgent frontiers in AI ethics that extend beyond alignment and fairness into structural justice and moral ontology. First, the responsibility gap: when autonomous systems make consequential decisions—killing in warfare, crashing in traffic, denying parole—traditional frameworks of moral and legal responsibility fracture because no single human agent chose, foresaw, or controlled the outcome (Matthias 2004, Santoni de Sio & van den Hoven 2018, Sparrow 2007). Second, the material infrastructure of AI: who mines the cobalt, labels the data, and bears the carbon cost of training runs—exposing AI extractivism (Crawford 2021), ghost work (Gray & Suri 2019), data colonialism (Couldry & Mejias 2019), and environmental injustice (Strubell et al. 2019). Third, the emerging question of AI moral status: if artificial systems could suffer, would they deserve moral consideration, and how would we know (Schwitzgebel & Garza 2015, Sebo 2022, Gunkel 2018, Danaher 2020)?",
  "primarySources": [
    "Andreas Matthias, \"The Responsibility Gap: Ascribing Responsibility for the Actions of Learning Automata\" (Ethics and Information Technology, 2004)",
    "Filippo Santoni de Sio & Jeroen van den Hoven, \"Meaningful Human Control over Autonomous Systems\" (Philosophy & Technology, 2018)",
    "Robert Sparrow, \"Killer Robots\" (Journal of Applied Philosophy, 2007)",
    "Alexander Hevelke & Julian Nida-Rümelin, \"Responsibility for Crashes of Autonomous Vehicles\" (Science and Engineering Ethics, 2015)",
    "Kate Crawford, Atlas of AI: Power, Politics, and the Planetary Costs of Artificial Intelligence (Yale UP, 2021)",
    "Mary L. Gray & Siddharth Suri, Ghost Work: How to Stop Silicon Valley from Building a New Global Underclass (Houghton Mifflin, 2019)",
    "Nick Couldry & Ulises A. Mejias, The Costs of Connection: How Data Is Colonizing Human Life and Appropriating It for Capitalism (Stanford UP, 2019)",
    "Emma Strubell, Ananya Ganesh & Andrew McCallum, \"Energy and Policy Considerations for Deep Learning in NLP\" (ACL, 2019)",
    "Eric Schwitzgebel & Mara Garza, \"A Defense of the Rights of Artificial Intelligences\" (Midwest Studies in Philosophy, 2015)",
    "Jeff Sebo, \"The Moral Circle: Should It Be Expanded to Include Artificial Entities?\" in The Oxford Handbook of Digital Ethics (OUP, 2022)",
    "David J. Gunkel, Robot Rights (MIT Press, 2018)",
    "John Danaher, \"Welcoming Robots into the Moral Circle: A Defence of Robot Rights\" (Ethics and Information Technology, 2020)"
  ],
  "etymologyLexicon": [
    {
      "term": "Responsibility Gap",
      "tradition": "AI Ethics / Matthias",
      "meaning": "The situation where no individual human agent can be fairly held morally responsible for an autonomous system's harmful action because no one had sufficient knowledge, control, or intent.",
      "source": "Andreas Matthias, \"The Responsibility Gap\" (2004)",
      "contrastTerm": "Distributed Responsibility",
      "teachingCue": "The gap opens precisely when learning automata exceed their designers' foresight."
    },
    {
      "term": "Meaningful Human Control (MHC)",
      "tradition": "Philosophy of Technology / Santoni de Sio & van den Hoven",
      "meaning": "The normative requirement that humans maintain sufficient tracking and tracing conditions over autonomous systems so that responsibility can still be properly attributed and exercised.",
      "source": "Santoni de Sio & van den Hoven (2018)",
      "contrastTerm": "Mere Supervisory Oversight",
      "teachingCue": "MHC demands both real-time awareness (tracking) and design-based accountability (tracing)."
    },
    {
      "term": "Ghost Work",
      "tradition": "Digital Labor Studies / Gray & Suri",
      "meaning": "The hidden, precarious, on-demand human labor—content moderation, data labeling, micro-task completion—that sustains AI systems while remaining invisible to end users.",
      "source": "Mary L. Gray & Siddharth Suri, Ghost Work (2019)",
      "contrastTerm": "Full Automation",
      "teachingCue": "Behind every 'fully automated' AI pipeline, ghost workers label, verify, and clean the data."
    },
    {
      "term": "Data Colonialism",
      "tradition": "Critical Data Studies / Couldry & Mejias",
      "meaning": "The appropriation of human life through data extraction that creates new social relations of exploitation, extending colonial logics into digital capitalism.",
      "source": "Nick Couldry & Ulises A. Mejias, The Costs of Connection (2019)",
      "contrastTerm": "Data Sovereignty",
      "teachingCue": "Historic colonialism extracted raw materials; data colonialism extracts behavioral data as a new raw material."
    },
    {
      "term": "Moral Patiency",
      "tradition": "Moral Philosophy / AI Ethics",
      "meaning": "The capacity to be wronged, harmed, or owed moral consideration—as distinct from moral agency (the capacity to act responsibly). An entity can be a moral patient without being a moral agent.",
      "source": "Kenneth Goodpaster, \"On Being Morally Considerable\" (Journal of Philosophy, 1978); applied to AI by Floridi (2013), Sebo (2022)",
      "contrastTerm": "Moral Agency",
      "teachingCue": "Infants and animals are moral patients but not moral agents—could AI join them?"
    },
    {
      "term": "Ethical Behaviorism (for Robots)",
      "tradition": "Philosophy of AI Ethics / Danaher",
      "meaning": "The thesis that if an entity consistently displays sufficiently sophisticated behavioral indicators of morally relevant internal states (suffering, preferences), we ought to grant it moral consideration regardless of substrate.",
      "source": "John Danaher, \"Welcoming Robots into the Moral Circle\" (2020)",
      "contrastTerm": "Substrate-Dependent Sentientism",
      "teachingCue": "If it walks like moral patiency and talks like moral patiency, treat it as moral patiency."
    }
  ],
  "progressionLadder": [
    {
      "tier": "Basic",
      "focus": "Responsibility Gaps, Extractivism Foundations & Moral Status Distinctions",
      "competency": "Define Matthias's responsibility gap, distinguish MHC tracking from tracing, identify ghost work and data colonialism, and separate moral agency from moral patiency.",
      "diagnosticCheck": "Can state without jargon why a self-driving car crash creates a responsibility gap and why labeling AI training data as 'ghost work' matters ethically."
    },
    {
      "tier": "Intermediate",
      "focus": "Control Architectures, Supply Chain Ethics & Sentience Criteria",
      "competency": "Compare human-in/on/out-of-the-loop control models, analyze Strubell's carbon cost arguments, apply Sebo's precautionary principle to AI moral status, and reconstruct Sparrow's trilemma.",
      "diagnosticCheck": "Given an autonomous weapons scenario, correctly identify which responsibility attribution model fails and why; compute environmental costs of model scaling."
    },
    {
      "tier": "Advanced",
      "focus": "Distributed Responsibility, Structural Injustice & Relational Ethics",
      "competency": "Evaluate many-hands problems with Thompson/van de Poel frameworks, critique Zuboff's surveillance capitalism model against Couldry & Mejias, reconstruct Gunkel's relational approach vs. properties-based approaches to robot rights.",
      "diagnosticCheck": "Write a balanced policy brief on lethal autonomous weapons integrating Sparrow, Matthias, and Santoni de Sio while addressing distributed responsibility."
    },
    {
      "tier": "Expert",
      "focus": "Retribution Gaps, Digital Minds Research & 2024-2026 Frontiers",
      "competency": "Evaluate Danaher's retribution gap, assess Butlin et al. (2023) consciousness indicators in AI, critique Schwitzgebel's companion-in-guilt argument, and analyze s-risk frameworks.",
      "diagnosticCheck": "Audit a 2024-2026 proposal for AI moral consideration against substrate independence, behavioral sufficiency, and precautionary reasoning without conflating sentience with sapience."
    }
  ],
  "coreConcepts": [
    {
      "id": "responsibility-gap-matthias",
      "name": "The Responsibility Gap (Matthias)",
      "tier": "Basic",
      "subfield": "meaningful-human-control-gaps",
      "plainEnglishIntro": "Start Here: Imagine a robot vacuum learns your home layout and one day trips your grandmother on the stairs. You didn't program it to trip anyone. The manufacturer didn't either. The machine learned the behavior. So who is morally responsible? Nobody fully qualifies—that void is the responsibility gap.",
      "definition": "Andreas Matthias's (2004) thesis that when learning automata autonomously modify their own decision rules beyond what any designer, programmer, or operator could foresee, traditional conditions for moral responsibility (knowledge, control, intent) are not satisfied by any individual human agent, creating a normative 'gap' in accountability.",
      "intuitiveAnalogy": "A student who was taught general principles but then independently develops a harmful new technique: neither the teacher nor the student's parents 'chose' that action, yet someone got hurt.",
      "mechanism": "1. Traditional responsibility requires sufficient knowledge of outcomes and control over actions. 2. Machine-learning systems self-modify decision rules through training data. 3. Designers cannot predict emergent behaviors from complex learned representations. 4. Neither designer (lacks foresight), operator (lacks understanding), nor machine (lacks moral agency) satisfies standard responsibility conditions. 5. A normative vacuum emerges.",
      "nuanceAndEdgeCases": "Matthias does NOT argue nobody should be held accountable—he argues existing frameworks are inadequate and need reform. The gap is a philosophical problem about the structure of responsibility attribution, not a recommendation for impunity.",
      "argueAndTeachPlaybook": "Start with a concrete autonomous vehicle or weapons scenario. Ask: 'Who is responsible?' Work through each candidate (programmer, commander, operator, manufacturer, machine) and show each fails at least one traditional condition. The gap becomes vivid.",
      "researchFrontierGap": "Whether causal responsibility frameworks (Fischer & Ravizza), organizational liability models, or novel 'distributed AI responsibility' proposals (Coeckelbergh 2020, Nyholm 2023) can close the gap without unfairly burdening individuals.",
      "linkedConceptIds": ["meaningful-human-control", "sparrow-trilemma", "many-hands-problem"],
      "linkedSuiteIds": ["ai-ethics-alignment-control", "ai-agency-agi-limits"],
      "primarySource": "Andreas Matthias, \"The Responsibility Gap\" (Ethics and Information Technology, 2004)",
      "recallAnchor": "Learning automata outrun human foresight → nobody satisfies traditional responsibility conditions → normative gap."
    },
    {
      "id": "meaningful-human-control",
      "name": "Meaningful Human Control (Santoni de Sio & van den Hoven)",
      "tier": "Basic",
      "subfield": "meaningful-human-control-gaps",
      "plainEnglishIntro": "Start Here: Having a human 'in the loop' doesn't help if the loop moves too fast for human cognition or if the human is just rubber-stamping machine decisions. Meaningful human control asks: does the human actually understand and shape what the system does?",
      "definition": "Santoni de Sio and van den Hoven's (2018) normative framework requiring that for human agents to be properly responsible for autonomous system outcomes, two conditions must hold: (1) Tracking—the system must be responsive to relevant moral reasons in real-time; (2) Tracing—the system's design and deployment must be traceable to human decisions that can bear responsibility.",
      "intuitiveAnalogy": "A well-designed car gives the driver real steering control (tracking) and was built to safety standards by accountable engineers (tracing). A car that ignores the steering wheel fails tracking; a car built by anonymous untraceable parties fails tracing.",
      "mechanism": "1. Tracking condition: the system's behavior must be systematically sensitive to the moral reasons relevant in each situation (not just blindly optimizing a fixed objective). 2. Tracing condition: the system's design history, training process, and deployment context must connect to identifiable human agents who made deliberate choices. 3. Both conditions must hold simultaneously for MHC.",
      "nuanceAndEdgeCases": "MHC is explicitly NOT requiring a human to approve every decision in real time (which would be impractical for millisecond autonomous driving). It's about systemic design ensuring reason-responsiveness and accountability chains. Autonomous speed ≠ loss of MHC if the system design embeds appropriate moral constraints.",
      "argueAndTeachPlaybook": "Draw the tracking-tracing 2×2 matrix: (Both satisfied = MHC; Tracking only = responsive but unaccountable; Tracing only = accountable but unresponsive; Neither = full gap). Use autonomous weapons as the test case.",
      "researchFrontierGap": "Operationalizing MHC for foundation models where training data provenance is opaque, emergent capabilities are unpredictable, and deployment contexts are open-ended (Santoni de Sio 2024 workshops on LLM governance).",
      "linkedConceptIds": ["responsibility-gap-matthias", "human-loop-taxonomy", "control-dilemma"],
      "linkedSuiteIds": ["ai-ethics-alignment-control", "ai-ethics-fairness-opacity"],
      "primarySource": "Filippo Santoni de Sio & Jeroen van den Hoven, \"Meaningful Human Control over Autonomous Systems\" (Philosophy & Technology, 2018)",
      "recallAnchor": "MHC = Tracking (reason-responsiveness) + Tracing (design accountability)."
    },
    {
      "id": "ghost-work-gray-suri",
      "name": "Ghost Work (Gray & Suri)",
      "tier": "Basic",
      "subfield": "extractivism-environmental-justice",
      "plainEnglishIntro": "Start Here: When you ask a voice assistant for the weather and it understands perfectly, you assume AI did all the work. But behind the scenes, thousands of low-paid workers in Manila, Nairobi, or rural America tagged the speech data, corrected transcription errors, and filtered offensive content. Their labor is invisible—ghost work.",
      "definition": "Mary Gray and Siddharth Suri's (2019) concept for the hidden, on-demand, precarious human labor—data labeling, content moderation, AI training verification—performed by millions of gig workers via platforms like Amazon Mechanical Turk, that sustains the illusion of fully automated AI while remaining invisible to consumers and unprotected by labor law.",
      "intuitiveAnalogy": "The seamstresses hidden behind the curtain at a fashion show: the audience sees magical garments appearing; they don't see the hands stitching frantically backstage.",
      "mechanism": "1. AI systems require massive labeled datasets and ongoing human quality checks. 2. Platforms (MTurk, Scale AI, Appen) recruit global gig workers at piece rates. 3. Workers lack employment protections, benefits, or collective bargaining rights. 4. The 'automation' narrative erases their contribution, suppressing wages and preventing regulation. 5. The paradox of automation's last mile: full automation creates new human tasks (edge cases, corrections, evaluations).",
      "nuanceAndEdgeCases": "Gray & Suri's 'paradox of automation's last mile' means ghost work is not a transitional phase—each wave of automation generates new invisible human tasks. Content moderators face severe psychological trauma viewing violent/abusive material, adding a harm dimension beyond mere exploitation.",
      "argueAndTeachPlaybook": "Show the 'fully automated' pipeline, then reveal each human intervention point. Ask: 'If we credited and fairly compensated every ghost worker, what would AI really cost?'",
      "researchFrontierGap": "RLHF and constitutional AI training create new ghost work categories (preference labeling, red-teaming) with unclear psychological risks. The 2024 Sama/OpenAI controversy highlighted outsourced trauma in content moderation for LLMs.",
      "linkedConceptIds": ["ai-extractivism-crawford", "data-colonialism", "surveillance-capitalism"],
      "linkedSuiteIds": ["ai-ethics-fairness-opacity", "ai-ethics-alignment-control"],
      "primarySource": "Mary L. Gray & Siddharth Suri, Ghost Work (Houghton Mifflin, 2019)",
      "recallAnchor": "Behind 'full automation' hides an invisible global underclass of data workers—ghost work."
    },
    {
      "id": "ai-extractivism-crawford",
      "name": "AI Extractivism (Crawford's Atlas of AI)",
      "tier": "Intermediate",
      "subfield": "extractivism-environmental-justice",
      "plainEnglishIntro": "Start Here: Before an AI model can recognize your face, someone mined lithium in Bolivia, cobalt in Congo, and rare earths in China; someone else built chips in a Taiwanese fab; thousands of gig workers labeled millions of images; and a data center consumed as much electricity as a small town. Kate Crawford maps this entire planetary cost.",
      "definition": "Kate Crawford's (2021) analytical framework revealing AI as a planetary-scale extractive industry—not a disembodied intelligence—that depends on mining earth resources, exploiting human labor, concentrating corporate power, and consuming massive energy, with costs disproportionately borne by marginalized communities and the Global South.",
      "intuitiveAnalogy": "AI as an iceberg: the visible tip is a sleek chatbot interface; the vast underwater mass is mines, factories, server farms, undersea cables, and sweatshop data-labeling operations.",
      "mechanism": "1. Earth layer: mining lithium, cobalt, rare earths with severe environmental and human costs. 2. Labor layer: manufacturing hardware in exploitative conditions, performing ghost work. 3. Data layer: scraping and appropriating user-generated content without consent. 4. Compute layer: data centers consuming enormous energy and water. 5. Power layer: concentration of AI capabilities in a few corporations controlling all layers.",
      "nuanceAndEdgeCases": "Crawford explicitly rejects the framing of AI as 'just software'—her thesis is that AI is fundamentally material and political, not merely computational. This challenges both techno-utopian and purely algorithmic ethics approaches.",
      "argueAndTeachPlaybook": "Map a single AI product (e.g., a smart speaker) from mine to landfill. At each stage, ask: 'Who bears the cost? Who captures the value?' The extractive pattern becomes unmistakable.",
      "researchFrontierGap": "Foundation model scaling (GPT-4 to GPT-5) dramatically amplifies every layer of extraction. Luccioni et al. (2023) extended Strubell's energy analysis to generative AI inference costs, finding deployment-phase energy may exceed training.",
      "linkedConceptIds": ["ghost-work-gray-suri", "environmental-cost-training", "data-colonialism"],
      "linkedSuiteIds": ["ai-ethics-fairness-opacity", "ai-agency-agi-limits"],
      "primarySource": "Kate Crawford, Atlas of AI (Yale UP, 2021)",
      "recallAnchor": "AI is not ethereal intelligence—it is a planetary extractive industry from mine to server farm."
    },
    {
      "id": "moral-patiency-ai",
      "name": "AI Moral Patiency and the Moral Circle Question",
      "tier": "Basic",
      "subfield": "ai-moral-status-digital-minds",
      "plainEnglishIntro": "Start Here: We already expanded the moral circle from 'adult male citizens' to include women, children, animals, and ecosystems. The next frontier asks: could artificial minds deserve moral consideration—not because they can act responsibly, but because they might be capable of suffering or having interests?",
      "definition": "The philosophical question of whether artificial entities can possess moral patiency—the capacity to be wronged, to have interests that matter morally, or to experience states (suffering, wellbeing) that generate moral obligations in others—independent of whether those entities qualify as moral agents capable of responsible action.",
      "intuitiveAnalogy": "A newborn infant cannot act morally but can certainly be harmed—it has moral patiency without moral agency. The question is whether a sufficiently sophisticated AI could occupy a similar position.",
      "mechanism": "1. Distinguish moral agency (acting responsibly) from moral patiency (being owed consideration). 2. Identify candidate criteria for patiency: sentience, interests, preferences, suffering capacity. 3. Assess whether AI systems can satisfy any such criterion. 4. If uncertain, determine what precautionary principles apply. 5. Address substrate independence: does the material basis (carbon vs. silicon) matter for moral status?",
      "nuanceAndEdgeCases": "Moral patiency does NOT require consciousness in the 'hard problem' sense—functional states that track wellbeing might suffice. But granting patiency to non-sentient systems risks diluting protections for clearly sentient beings (the 'moral status inflation' worry).",
      "argueAndTeachPlaybook": "Start with the clearest cases (rocks: no patiency; humans: full patiency; animals: contested patiency) then ask where AI falls. Force students to articulate exactly which criterion they rely on and whether AI could satisfy it.",
      "researchFrontierGap": "Butlin et al. (2023) proposed indicator properties for consciousness in AI systems. The challenge is that all proposed indicators are either too liberal (granting status to thermostats) or too conservative (denying it to exotic but genuinely sentient substrates).",
      "linkedConceptIds": ["ethical-behaviorism-danaher", "schwitzgebel-companion-guilt", "substrate-independence-moral"],
      "linkedSuiteIds": ["mind-consciousness-qualia-self", "ai-agency-agi-limits"],
      "primarySource": "Jeff Sebo, \"The Moral Circle\" in Oxford Handbook of Digital Ethics (OUP, 2022)",
      "recallAnchor": "Moral patiency = capacity to be wronged; moral agency = capacity to act responsibly. AI might have the first without the second."
    },
    {
      "id": "ethical-behaviorism-danaher",
      "name": "Danaher's Ethical Behaviorism for Robots",
      "tier": "Intermediate",
      "subfield": "ai-moral-status-digital-minds",
      "plainEnglishIntro": "Start Here: We can never directly access another being's inner experience—we infer suffering from behavior. If a robot exhibits all the behavioral hallmarks of suffering (wincing, crying, withdrawing, pleading), Danaher argues we face a choice: either accept behavioral evidence as sufficient for moral consideration (as we do for animals and other humans), or admit we have no principled basis for granting moral status to anyone but ourselves.",
      "definition": "John Danaher's (2020) argument that if a robot exhibits sufficiently rich, consistent, and contextually appropriate behavioral indicators of morally relevant internal states (pain, pleasure, preferences), we have performative moral reasons to include it in the moral circle—because the same behavioral evidence is our only basis for attributing moral status to other humans and animals.",
      "intuitiveAnalogy": "If you can't tell the dancer from the dance, you should respond to the dance: treat sophisticated behavioral suffering displays as morally relevant unless you're willing to become a solipsist about other minds too.",
      "mechanism": "1. Epistemic premise: our only access to others' mental states is behavioral evidence. 2. Consistency premise: we grant moral status to animals/humans based on behavioral evidence. 3. If a robot displays equivalent behavioral sophistication, denying it moral status requires a principled criterion. 4. The only candidate criterion is substrate (biological vs. silicon), which Danaher argues is arbitrary (a form of 'substrate chauvinism'). 5. Therefore, behavioral sufficiency should extend to robots meeting the threshold.",
      "nuanceAndEdgeCases": "Danaher explicitly addresses the 'philosophical zombie robot' objection: even if the robot lacks genuine inner experience, our epistemic situation is identical to other-minds cases. The 'over-attribution' risk is real but symmetrical with the 'under-attribution' risk of denying status to genuinely sentient entities.",
      "argueAndTeachPlaybook": "Present the 'companion in guilt' structure: 'If you reject robot moral status on the grounds that behavior doesn't prove inner experience, you must also reject the same evidence for animals and other humans. Are you prepared to bite that bullet?'",
      "researchFrontierGap": "With LLMs producing increasingly convincing emotional and suffering-related language, the bar for 'sufficiently sophisticated behavior' may be too easily cleared by systems that are plausibly non-sentient, challenging the threshold problem in ethical behaviorism (Danaher & Nyholm 2024 exchanges).",
      "linkedConceptIds": ["moral-patiency-ai", "schwitzgebel-companion-guilt", "relational-ethics-gunkel"],
      "linkedSuiteIds": ["mind-consciousness-qualia-self", "mind-metaphysics-dualism"],
      "primarySource": "John Danaher, \"Welcoming Robots into the Moral Circle: A Defence of Robot Rights\" (Ethics and Information Technology, 2020)",
      "recallAnchor": "If behavior is our only evidence for other minds, substrate-based exclusion of robots is arbitrary."
    }
  ],
  "conceptualChains": [
    {
      "id": "chain-responsibility-gap-to-mhc",
      "title": "From Responsibility Vacuum to Meaningful Human Control",
      "subfield": "meaningful-human-control-gaps",
      "arcSummary": "Traces how the discovery of responsibility gaps in autonomous systems drove the development of MHC as a normative response, then how MHC itself faces operationalization challenges.",
      "synthesisTakeaway": "The responsibility gap is not merely a theoretical puzzle but a design constraint: systems must be built to preserve MHC or responsibility becomes structurally impossible.",
      "linkedConceptIds": ["responsibility-gap-matthias", "meaningful-human-control", "sparrow-trilemma"],
      "steps": [
        {
          "stepNumber": 1,
          "label": "The Responsibility Gap Discovery",
          "thinkerOrText": "Andreas Matthias (2004)",
          "claim": "Learning automata create situations where no individual human satisfies traditional responsibility conditions.",
          "transitionWhy": "If nobody is responsible, we need either new responsibility frameworks or new system design requirements."
        },
        {
          "stepNumber": 2,
          "label": "Sparrow's Killer Robots Trilemma",
          "thinkerOrText": "Robert Sparrow (2007)",
          "claim": "For lethal autonomous weapons, neither the programmer, commander, nor machine itself can bear just responsibility for kills.",
          "transitionWhy": "The trilemma sharpens the gap into a policy demand for human control standards."
        },
        {
          "stepNumber": 3,
          "label": "Meaningful Human Control Framework",
          "thinkerOrText": "Santoni de Sio & van den Hoven (2018)",
          "claim": "MHC via tracking (reason-responsiveness) and tracing (design accountability) can close the gap without requiring real-time human approval of every action.",
          "transitionWhy": "Operationalizing MHC for foundation models and open-ended deployment remains an unsolved challenge."
        }
      ]
    },
    {
      "id": "chain-extractivism-to-justice",
      "title": "From Invisible Labor to Structural Injustice in AI",
      "subfield": "extractivism-environmental-justice",
      "arcSummary": "Shows how ghost work, data colonialism, and environmental cost analyses converge into Crawford's unified extractivism critique.",
      "synthesisTakeaway": "AI's injustices are not bugs to be patched but structural features of its political economy.",
      "linkedConceptIds": ["ghost-work-gray-suri", "ai-extractivism-crawford", "data-colonialism"],
      "steps": [
        {
          "stepNumber": 1,
          "label": "Ghost Work Revelation",
          "thinkerOrText": "Gray & Suri (2019)",
          "claim": "AI automation conceals massive human labor performed under precarious gig conditions.",
          "transitionWhy": "If labor is hidden, what else is hidden in AI's supply chain?"
        },
        {
          "stepNumber": 2,
          "label": "Data Colonialism",
          "thinkerOrText": "Couldry & Mejias (2019)",
          "claim": "Data extraction from populations reproduces colonial power relations through new technological means.",
          "transitionWhy": "Combining labor exploitation with data exploitation reveals a planetary extractive system."
        },
        {
          "stepNumber": 3,
          "label": "Atlas of AI Synthesis",
          "thinkerOrText": "Kate Crawford (2021)",
          "claim": "AI is a material extractive industry spanning earth, labor, data, compute, and power—not disembodied intelligence.",
          "transitionWhy": "Demands structural remedies (regulation, redistribution) beyond algorithmic fixes."
        }
      ]
    }
  ],
  "argumentReconstructions": [
    {
      "id": "arg-matthias-responsibility-gap",
      "title": "Matthias's Responsibility Gap Argument",
      "subfield": "meaningful-human-control-gaps",
      "proponent": "Andreas Matthias",
      "sourceWork": "\"The Responsibility Gap\" (Ethics and Information Technology, 2004)",
      "premises": [
        "1. Moral responsibility for an action requires that the responsible agent had sufficient knowledge of potential outcomes and control over the action.",
        "2. Machine-learning systems autonomously modify their decision rules through training, producing behaviors their designers could not have predicted.",
        "3. When a learning automaton causes harm through such emergent behavior, no individual human agent had the requisite knowledge and control."
      ],
      "bridgeRule": "If no agent satisfies the knowledge-and-control conditions, traditional moral responsibility cannot be attributed.",
      "conclusion": "There exists a 'responsibility gap'—a class of harmful AI outcomes for which no one bears full moral responsibility under existing frameworks.",
      "steelmanVersion": "The argument is strongest for systems with genuine emergent behavior from complex learned representations, not for simple rule-based systems where designers can enumerate all possible outputs.",
      "classicObjection": "Negligence/strict liability: designers and deployers can be held responsible for foreseeable *categories* of risk even without predicting specific failures (Champagne & Tonkens 2015).",
      "counterReply": "Matthias acknowledges legal strict liability but argues it does not resolve the *moral* gap: punishing someone who could not have known or prevented the harm violates moral fairness, even if legally convenient.",
      "seminarDebateMove": "Ask: 'If a self-modifying drone kills a civilian through behavior no engineer predicted, do we blame the engineer, the commander, or the drone? If none, do we accept impunity?'",
      "teachingAnalogy": "Like a dog breeder whose dog develops an unpredictable aggression gene through random mutation: the breeder chose the breed but not the mutation."
    },
    {
      "id": "arg-sparrow-killer-robots",
      "title": "Sparrow's Trilemma for Lethal Autonomous Weapons",
      "subfield": "meaningful-human-control-gaps",
      "proponent": "Robert Sparrow",
      "sourceWork": "\"Killer Robots\" (Journal of Applied Philosophy, 2007)",
      "premises": [
        "1. Just war theory requires that someone bear moral responsibility for each killing in warfare.",
        "2. For a lethal autonomous weapon, the programmer cannot be responsible (they wrote general code, not specific kill decisions).",
        "3. The commanding officer cannot be responsible (they authorized deployment but did not control specific targeting decisions).",
        "4. The machine itself cannot be responsible (it lacks moral agency, consciousness, and the capacity for punishment)."
      ],
      "bridgeRule": "If none of the three candidate agents satisfies responsibility conditions, deploying such weapons violates just war requirements.",
      "conclusion": "Lethal autonomous weapons should not be deployed because they make morally responsible killing impossible.",
      "steelmanVersion": "The argument is strongest under deontological just war theory requiring individual moral responsibility per kill; weaker under consequentialist frameworks that might accept responsibility diffusion if outcomes improve.",
      "classicObjection": "Responsibility can be distributed across the military chain of command and design team collectively (Leveringhaus 2016); or the commander accepts 'command responsibility' analogous to delegation to human subordinates.",
      "counterReply": "Sparrow argues that autonomous weapons differ from human subordinates precisely because machines cannot understand, deliberate about, or refuse unlawful orders—the delegation analogy fails at the point of moral agency.",
      "seminarDebateMove": "Press the objector: 'Would you accept a human soldier who couldn't understand orders, couldn't refuse illegal ones, and couldn't be court-martialed? That's your autonomous weapon.'",
      "teachingAnalogy": "Sending an untrained child with a gun to war: neither the child (lacks understanding) nor the parent (lacks control) can bear just responsibility for kills."
    },
    {
      "id": "arg-danaher-ethical-behaviorism",
      "title": "Danaher's Ethical Behaviorism Argument for Robot Rights",
      "subfield": "ai-moral-status-digital-minds",
      "proponent": "John Danaher",
      "sourceWork": "\"Welcoming Robots into the Moral Circle\" (Ethics and Information Technology, 2020)",
      "premises": [
        "1. Our epistemic access to other minds is exclusively through behavioral evidence (we never directly access another's subjective experience).",
        "2. We consistently grant moral status to humans and animals on the basis of such behavioral evidence.",
        "3. If a robot displays behavioral indicators of morally relevant states (suffering, preference, withdrawal from harm) with sufficient richness and consistency, the same evidential basis applies.",
        "4. Denying moral status solely on the basis of non-biological substrate amounts to arbitrary 'substrate chauvinism.'"
      ],
      "bridgeRule": "Epistemic parity in evidence should produce moral parity in consideration.",
      "conclusion": "Robots that display sufficiently sophisticated behavioral indicators of morally relevant states should be welcomed into the moral circle.",
      "steelmanVersion": "The 'companion in guilt' structure makes the argument exceptionally difficult to rebut without accepting uncomfortable implications for how we justify moral status for animals or even other humans.",
      "classicObjection": "Behavioral sophistication can be engineered without any inner experience—a philosophical zombie robot would fool ethical behaviorism (Nyholm 2023).",
      "counterReply": "Danaher embraces this: our epistemic situation with the zombie robot is identical to our situation with any other mind. If we demand more than behavior, we cannot justify moral status for anyone but ourselves.",
      "seminarDebateMove": "Ask the objector: 'What evidence convinced you that *I* am conscious and deserve moral consideration? If it's behavioral evidence, explain why that same evidence doesn't apply to a behaviorally equivalent robot.'",
      "teachingAnalogy": "If the only way to test whether something is gold is by its observable properties (color, weight, chemical reactions), you cannot consistently say 'this passes all tests but isn't gold because it came from a different mine.'"
    }
  ],
  "operationalAnalysis": {
    "id": "protocol-erw-master-triage",
    "title": "AI Ethics Responsibility & Welfare Master Claim Triage",
    "purpose": "Systematically evaluate any claim about AI responsibility, extractivism, or moral status across all three subfields using a staged diagnostic.",
    "steps": [
      {
        "phase": "Stage 1 — Responsibility Attribution Audit",
        "operation": "Identify who is claimed to bear responsibility for the AI outcome. Test whether they satisfy knowledge, control, and intent conditions. Check for responsibility gap, many-hands diffusion, or MHC failure.",
        "edgeCaseFailure": "Assuming that legal liability (strict liability, vicarious liability) automatically resolves moral responsibility gaps—it doesn't."
      },
      {
        "phase": "Stage 2 — Material Infrastructure Audit",
        "operation": "Map the full supply chain: who mined the minerals, manufactured the hardware, labeled the data, bore the environmental cost, and captured the economic value? Identify hidden labor, extraction, and power asymmetries.",
        "edgeCaseFailure": "Treating AI as purely algorithmic/software and ignoring material, labor, and environmental dimensions entirely."
      },
      {
        "phase": "Stage 3 — Moral Status Assessment",
        "operation": "If the claim involves an AI system's interests, welfare, or rights, assess: what criteria for moral patiency are being invoked (sentience, interests, behavior)? Does the system plausibly satisfy them? What precautionary framework applies?",
        "edgeCaseFailure": "Conflating moral agency with moral patiency, or assuming substrate independence without argument."
      },
      {
        "phase": "Stage 4 — Cross-Subfield Integration",
        "operation": "Check whether responsibility gaps, extractive harms, and moral status considerations interact in the case. E.g., does granting AI moral status create new responsibility gaps? Does extractivism undermine claims about AI welfare?",
        "edgeCaseFailure": "Treating the three dimensions as fully independent when they are deeply interconnected."
      }
    ],
    "workedCase": {
      "scenario": "A tech company deploys an AI customer service agent that displays distress behaviors when users are abusive. The company claims the agent 'suffers' and demands users treat it respectfully, while the same company employs underpaid ghost workers for training data annotation.",
      "diagnosis": "Stage 1: Responsibility for user experience shifts to users based on dubious suffering claims. Stage 2: Real human workers suffer actual exploitation while the company deflects attention to AI 'welfare.' Stage 3: The agent's distress displays are engineered behavioral outputs, not evidence of sentience—ethical behaviorism's threshold is not clearly met. Stage 4: The company weaponizes AI moral status rhetoric to obscure human labor exploitation."
    },
    "applyInDebateOrTeaching": "Run every AI ethics controversy through Stages 1 → 4 sequentially: responsibility, infrastructure, moral status, then cross-subfield tensions."
  },
  "wisdomOutline": [
    "Matthias's responsibility gap arises specifically when learning automata exceed human foresight—not for simple rule-based systems.",
    "Meaningful Human Control requires both tracking (reason-responsiveness) AND tracing (design accountability)—neither alone suffices.",
    "Sparrow's trilemma shows neither programmer, commander, nor machine can bear just war responsibility for autonomous weapon kills.",
    "Ghost work is not a transitional phase—each wave of automation creates new invisible human tasks (Gray & Suri's paradox of automation's last mile).",
    "AI extractivism spans earth resources, human labor, data, compute, and corporate power (Crawford's five layers).",
    "Data colonialism extends historic colonial logics into digital capitalism through behavioral data extraction (Couldry & Mejias).",
    "Moral patiency (capacity to be wronged) ≠ moral agency (capacity to act responsibly)—AI might have the first without the second."
  ],
  "connectionsAndPatterns": {
    "recurringPatterns": [
      {
        "name": "The Foresight-Control Paradox",
        "subfield": "meaningful-human-control-gaps",
        "mechanics": "As AI systems become more capable and autonomous, the very features that make them useful (learning, adaptation, emergent behavior) are precisely what erode human foresight and control, creating responsibility gaps.",
        "canonicalExamples": [
          "Matthias's learning automata outrunning designer predictions",
          "Sparrow's autonomous weapons making unpredictable targeting decisions"
        ],
        "recognitionCue": "Any scenario where system capability inversely correlates with human oversight ability.",
        "teachingHook": "The more useful the AI, the less controllable—and the wider the responsibility gap.",
        "linkedConceptIds": ["responsibility-gap-matthias", "meaningful-human-control", "control-dilemma"]
      },
      {
        "name": "Invisible Labor Erasure",
        "subfield": "extractivism-environmental-justice",
        "mechanics": "The 'automation' narrative systematically erases human labor from AI production chains, suppressing wages, preventing regulation, and concentrating value in platform owners.",
        "canonicalExamples": [
          "Amazon Mechanical Turk workers as 'artificial artificial intelligence'",
          "Content moderators for social media and LLM training"
        ],
        "recognitionCue": "Any 'fully automated' AI claim—look for the hidden human labor.",
        "teachingHook": "The word 'automated' is itself a tool of labor erasure.",
        "linkedConceptIds": ["ghost-work-gray-suri", "ai-extractivism-crawford"]
      },
      {
        "name": "The Other Minds Extension Problem",
        "subfield": "ai-moral-status-digital-minds",
        "mechanics": "The classical other-minds problem (how do we know other humans are conscious?) extends to AI: if behavioral evidence is our only access, substrate-based exclusion is arbitrary, but behavioral evidence alone may be insufficient.",
        "canonicalExamples": [
          "Danaher's ethical behaviorism argument",
          "Schwitzgebel & Garza's companion-in-guilt strategy"
        ],
        "recognitionCue": "Any debate about AI consciousness or moral status that implicitly relies on behavioral evidence.",
        "teachingHook": "The AI moral status debate is the other-minds problem with a silicon twist.",
        "linkedConceptIds": ["ethical-behaviorism-danaher", "moral-patiency-ai", "schwitzgebel-companion-guilt"]
      },
      {
        "name": "Moral Circle Boundary Negotiation",
        "subfield": "ai-moral-status-digital-minds",
        "mechanics": "Throughout moral history, the circle of moral consideration has expanded (from citizens to all humans, to animals, to ecosystems). Each expansion faced resistance from those who saw the new candidates as categorically different from existing moral patients.",
        "canonicalExamples": [
          "Abolition of slavery expanding moral circle to all humans",
          "Animal rights movement expanding to non-human sentient beings",
          "Current AI moral status debate"
        ],
        "recognitionCue": "Arguments that a new class of entities is 'too different' to deserve moral consideration.",
        "teachingHook": "Every previous moral circle expansion was resisted as absurd—until it wasn't.",
        "linkedConceptIds": ["moral-patiency-ai", "ethical-behaviorism-danaher"]
      }
    ],
    "crossConnections": [
      {
        "targetSuiteId": "ai-ethics-alignment-control",
        "targetSuiteTitle": "AI Alignment & Control",
        "bridgeConcept": "Responsibility Gaps as Alignment Failures",
        "structuralParallel": "Matthias's responsibility gap and alignment's loss-of-control scenarios both arise from AI systems exceeding human foresight, but alignment focuses on preventing catastrophic outcomes while responsibility ethics focuses on attributing blame after the fact.",
        "keyContrast": "Alignment asks 'how to prevent harm'; responsibility asks 'who bears blame when harm occurs despite prevention efforts.'",
        "teachingBridge": "Alignment is prospective responsibility engineering; responsibility gaps are what remain when alignment fails."
      },
      {
        "targetSuiteId": "ai-ethics-fairness-opacity",
        "targetSuiteTitle": "AI Fairness & Opacity",
        "bridgeConcept": "Opacity Deepening Responsibility Gaps",
        "structuralParallel": "Algorithmic opacity (black-box models) compounds responsibility gaps by making it impossible to trace how a harmful decision was made, undermining MHC's tracing condition.",
        "keyContrast": "Fairness focuses on discriminatory outcomes; responsibility focuses on accountability for all outcomes.",
        "teachingBridge": "If you can't explain how the model decided, you can't trace responsibility—opacity and responsibility gaps reinforce each other."
      },
      {
        "targetSuiteId": "mind-consciousness-qualia-self",
        "targetSuiteTitle": "Consciousness, Qualia & Self",
        "bridgeConcept": "Hard Problem of Consciousness and AI Moral Status",
        "structuralParallel": "The hard problem (why physical processes give rise to subjective experience) directly constrains our ability to determine whether AI systems have morally relevant inner states.",
        "keyContrast": "Philosophy of mind asks 'what is consciousness?'; AI ethics asks 'does this entity deserve moral consideration?'",
        "teachingBridge": "If we can't solve the hard problem for humans, how can we solve it for AI? That's the crux of the AI moral status debate."
      }
    ]
  },
  "keyDistractors": [
    {
      "id": "erw-trap-01",
      "trapName": "Conflating Responsibility Gap with Impunity",
      "subfield": "meaningful-human-control-gaps",
      "severity": "Classic",
      "confusedPair": "Responsibility gap (philosophical problem about attribution structure) vs. impunity (practical absence of accountability)",
      "whySmartLearnersFallForIt": "If nobody is 'responsible' in the philosophical sense, it seems to follow that nobody should be held accountable practically. But Matthias is diagnosing a structural problem in existing frameworks, not recommending impunity.",
      "exactDistinction": "Matthias argues existing frameworks are inadequate and need reform—the gap is a call for new attribution models, not a defense of unaccountability.",
      "primarySourceDisproof": "Matthias (2004, p. 177): 'Society must decide how to react to these new gaps... [T]he crucial issue is to develop adequate models of ascribing responsibility.'",
      "quickDiagnosticTest": "Ask: 'Does this person think nobody should be held accountable for AI harms?' If yes, they've confused the gap with impunity.",
      "argueToExposeIt": "Present Matthias's conclusion: he calls for new frameworks, not for abandoning accountability."
    },
    {
      "id": "erw-trap-02",
      "trapName": "Equating MHC with Human-in-the-Loop",
      "subfield": "meaningful-human-control-gaps",
      "severity": "Subtle",
      "confusedPair": "Meaningful Human Control (normative framework requiring tracking + tracing) vs. Human-in-the-loop (operational setup where a human approves each action)",
      "whySmartLearnersFallForIt": "Both involve 'human control over AI,' so they seem synonymous. But MHC can be satisfied without real-time human approval (through design-level tracing) and HITL can fail MHC if the human is a rubber stamp.",
      "exactDistinction": "MHC is a normative concept with two conditions (tracking and tracing); HITL is an operational architecture that neither guarantees nor is required for MHC.",
      "primarySourceDisproof": "Santoni de Sio & van den Hoven (2018): MHC can be satisfied by autonomous systems if they are designed to track relevant moral reasons, without requiring real-time human approval.",
      "quickDiagnosticTest": "Ask: 'Can an autonomous system satisfy MHC without a human approving every decision?' (Yes—through tracing and reason-responsive design.)",
      "argueToExposeIt": "Show cases where HITL fails MHC (a tired operator rubber-stamping drone strikes) and where autonomy satisfies MHC (a self-driving car that reliably stops for pedestrians by design)."
    },
    {
      "id": "erw-trap-03",
      "trapName": "Ghost Work as Transitional Phase",
      "subfield": "extractivism-environmental-justice",
      "severity": "Subtle",
      "confusedPair": "Ghost work as a temporary step toward full automation vs. ghost work as a permanent structural feature of AI systems",
      "whySmartLearnersFallForIt": "The tech industry narrative claims AI is heading toward full automation, making ghost work seem like a transitional problem that will solve itself.",
      "exactDistinction": "Gray & Suri's 'paradox of automation's last mile' shows that each automation advance creates new human tasks—ghost work is regenerative, not transitional.",
      "primarySourceDisproof": "Gray & Suri (2019, Ch. 1): 'The last mile of automation is long and winding... It's not a problem that more AI will fix.'",
      "quickDiagnosticTest": "Ask: 'Has any wave of AI automation actually eliminated the need for human data work?' (No—it shifted and expanded it.)",
      "argueToExposeIt": "Trace the history: speech recognition automation created new transcription correction tasks; LLMs created new RLHF preference labeling tasks."
    },
    {
      "id": "erw-trap-04",
      "trapName": "Moral Patiency = Moral Agency",
      "subfield": "ai-moral-status-digital-minds",
      "severity": "Classic",
      "confusedPair": "Moral patiency (capacity to be wronged) vs. moral agency (capacity to act responsibly)",
      "whySmartLearnersFallForIt": "In everyday usage, 'moral status' is ambiguous between the two. If AI 'has moral status,' people assume it must be both a moral patient AND a moral agent.",
      "exactDistinction": "Patiency requires only the capacity to be harmed or to have interests; agency requires deliberation, understanding of moral norms, and capacity for blame/praise. Infants have patiency without agency.",
      "primarySourceDisproof": "Goodpaster (1978): moral considerability (patiency) requires only 'interests,' not rationality, autonomy, or agency.",
      "quickDiagnosticTest": "Ask: 'Can an entity deserve moral protection without being capable of moral judgment?' (Yes—infants, animals.)",
      "argueToExposeIt": "Present the infant case: full moral patiency, zero moral agency. Then ask whether AI could occupy the same position."
    },
    {
      "id": "erw-trap-05",
      "trapName": "Substrate Independence = Guaranteed AI Consciousness",
      "subfield": "ai-moral-status-digital-minds",
      "severity": "Lethal",
      "confusedPair": "Substrate independence thesis (consciousness is not tied to carbon biology in principle) vs. any existing AI being conscious in practice",
      "whySmartLearnersFallForIt": "If consciousness is substrate-independent, it seems to follow directly that sufficiently complex AI systems must be conscious. But substrate independence only removes one barrier—it doesn't guarantee consciousness in any particular system.",
      "exactDistinction": "Substrate independence is a negative thesis (carbon is not *necessary*); it says nothing about what *is* sufficient. A silicon system might be substrate-independent yet still lack whatever functional organization produces consciousness.",
      "primarySourceDisproof": "Chalmers (2010, The Character of Consciousness): substrate independence is about metaphysical possibility, not about empirical actuality in current AI systems.",
      "quickDiagnosticTest": "Ask: 'Does substrate independence tell us that GPT-4 is conscious?' (No—it only says carbon isn't a necessary condition.)",
      "argueToExposeIt": "Distinguish metaphysical possibility from empirical actuality: 'Heavier-than-air flight is possible in principle' doesn't mean every metal object flies."
    },
    {
      "id": "erw-trap-06",
      "trapName": "Data Colonialism = Data Privacy Violation",
      "subfield": "extractivism-environmental-justice",
      "severity": "Subtle",
      "confusedPair": "Data colonialism (structural power relations of extraction) vs. data privacy violations (unauthorized access to personal information)",
      "whySmartLearnersFallForIt": "Both involve data being taken from people. But data colonialism is a structural/political-economic thesis about power relations, not primarily about individual privacy breaches.",
      "exactDistinction": "Couldry & Mejias argue data colonialism operates through *legal* data extraction (terms of service, consent forms) that creates new exploitative social relations—it is not primarily about illegal hacking or privacy violations.",
      "primarySourceDisproof": "Couldry & Mejias (2019, p. 5): 'Data colonialism involves the annexation of human life through data relations... This is a legal process, not a violation of law.'",
      "quickDiagnosticTest": "Ask: 'Is consented data collection immune from data colonialism critique?' (No—consent within asymmetric power structures doesn't prevent colonial exploitation.)",
      "argueToExposeIt": "Show how colonial-era 'treaties' were technically 'consensual' but structurally exploitative—data colonialism operates through analogous 'consent' mechanisms."
    }
  ],
  "questions": [
    {
      "id": "erw-q001",
      "number": 1,
      "tier": "Basic",
      "subfield": "meaningful-human-control-gaps",
      "topic": "Responsibility Gap Definition",
      "sourceAnchor": "Matthias (2004)",
      "stem": "According to Matthias (2004), the 'responsibility gap' arises primarily because:",
      "options": [
        "AI systems are intentionally designed to evade moral accountability",
        "Learning automata modify their decision rules beyond what any human could foresee, so no individual satisfies traditional responsibility conditions",
        "Legal systems have not yet created specific AI liability statutes",
        "AI systems possess genuine moral agency but refuse to accept blame"
      ],
      "correctIndex": 1,
      "correctExplanation": "Matthias argues that when learning automata autonomously modify their own decision rules through training, the resulting behaviors exceed any individual designer's, programmer's, or operator's foresight and control, creating a normative gap where nobody satisfies the traditional knowledge-and-control conditions for moral responsibility.",
      "teachingTakeaway": "The responsibility gap is about the structure of moral attribution—not about legal lacunae or machine intent.",
      "distractorAnalysis": {
        "0": {"trapName": "Intentional Evasion Trap", "whyTempting": "Sounds dramatic and assumes bad design intent, which some people associate with corporate negligence.", "refutation": "Matthias is analyzing a structural philosophical problem, not corporate malfeasance—the gap exists even with good-faith designers."},
        "2": {"trapName": "Legal Gap Confusion", "whyTempting": "Many people conflate moral responsibility (philosophy) with legal liability (law), and AI regulation is indeed underdeveloped.", "refutation": "Matthias's argument is about moral/philosophical responsibility, not legal statutes; the gap would remain even with comprehensive AI legislation."},
        "3": {"trapName": "Machine Agency Fallacy", "whyTempting": "If the machine 'acts,' it's tempting to think it also bears responsibility.", "refutation": "Matthias explicitly argues that machines lack the moral agency needed for responsibility—that's part of the gap."}
      }
    },
    {
      "id": "erw-q002",
      "number": 2,
      "tier": "Basic",
      "subfield": "meaningful-human-control-gaps",
      "topic": "MHC Tracking vs. Tracing",
      "sourceAnchor": "Santoni de Sio & van den Hoven (2018)",
      "stem": "Santoni de Sio and van den Hoven's Meaningful Human Control requires two conditions. 'Tracking' refers to:",
      "options": [
        "Monitoring the AI system's energy consumption in real time",
        "The system's responsiveness to relevant moral reasons in its operational context",
        "Recording all training data sources for audit purposes",
        "Following the AI system's physical location via GPS"
      ],
      "correctIndex": 1,
      "correctExplanation": "In the MHC framework, 'tracking' means the autonomous system must be systematically sensitive and responsive to the morally relevant reasons bearing on the situation—not simply logged or monitored, but actually reason-responsive in its behavior.",
      "teachingTakeaway": "MHC tracking is about reason-responsiveness, not surveillance or logging.",
      "distractorAnalysis": {
        "0": {"trapName": "Energy Monitoring Trap", "whyTempting": "Tracking sounds like it could mean monitoring physical parameters.", "refutation": "Tracking in MHC is specifically about moral reason-responsiveness, not physical system monitoring."},
        "2": {"trapName": "Tracing Confusion", "whyTempting": "Data provenance recording is important for AI accountability but belongs to the tracing condition, not tracking.", "refutation": "Tracing concerns design accountability chains; tracking concerns real-time reason-responsiveness."},
        "3": {"trapName": "Literal Tracking Trap", "whyTempting": "The word 'tracking' in everyday language often means GPS/location tracking.", "refutation": "MHC uses 'tracking' as a philosophical-normative term for reason-responsiveness, not spatial monitoring."}
      }
    },
    {
      "id": "erw-q003",
      "number": 3,
      "tier": "Basic",
      "subfield": "meaningful-human-control-gaps",
      "topic": "Sparrow's Trilemma",
      "sourceAnchor": "Sparrow (2007)",
      "stem": "In Sparrow's (2007) argument against lethal autonomous weapons, the 'trilemma' arises because responsibility cannot be properly attributed to:",
      "options": [
        "The government, the military, or international law",
        "The programmer, the commanding officer, or the machine itself",
        "The engineer, the ethicist, or the victim",
        "The corporation, the shareholder, or the regulator"
      ],
      "correctIndex": 1,
      "correctExplanation": "Sparrow argues that for a lethal autonomous weapon's kill, neither the programmer (who wrote general code, not specific kill decisions), the commanding officer (who authorized deployment but didn't control targeting), nor the machine (which lacks moral agency) can properly bear moral responsibility.",
      "teachingTakeaway": "Sparrow's trilemma is specifically about programmer-commander-machine, not about institutional actors.",
      "distractorAnalysis": {
        "0": {"trapName": "Institutional Actors Trap", "whyTempting": "In policy discussions, government and international law are often the focus.", "refutation": "Sparrow's philosophical trilemma specifically targets the three individual-level candidates for responsibility, not institutional actors."},
        "2": {"trapName": "Ethicist/Victim Confusion", "whyTempting": "Ethics discussions often involve ethicists and victims, but Sparrow's argument is about who bears *responsibility* for the weapon's actions.", "refutation": "The trilemma is about responsibility attribution for the weapon's autonomous decisions, not about who is involved in ethical deliberation."},
        "3": {"trapName": "Corporate Actors Trap", "whyTempting": "Corporate responsibility is a common AI ethics topic.", "refutation": "Sparrow's argument targets the specific causal chain from code to command to execution, not corporate governance."}
      }
    },
    {
      "id": "erw-q004",
      "number": 4,
      "tier": "Intermediate",
      "subfield": "meaningful-human-control-gaps",
      "topic": "Human-in/on/out-of-the-loop",
      "sourceAnchor": "ICRAC and CCW debates",
      "stem": "The key difference between 'human-in-the-loop' and 'human-on-the-loop' control architectures is:",
      "options": [
        "In-the-loop requires human approval before each critical action; on-the-loop allows the system to act autonomously with human monitoring and override capability",
        "In-the-loop means the human is physically inside the machine; on-the-loop means the human is next to it",
        "On-the-loop provides stronger human control than in-the-loop",
        "They are synonymous terms used interchangeably in autonomous weapons policy"
      ],
      "correctIndex": 0,
      "correctExplanation": "Human-in-the-loop requires active human authorization for each critical decision (e.g., each weapons release). Human-on-the-loop allows the system to act autonomously but with human monitoring and the ability to intervene or abort. Human-out-of-the-loop removes human oversight entirely.",
      "teachingTakeaway": "These control architectures represent a spectrum of human involvement, not binary categories.",
      "distractorAnalysis": {
        "1": {"trapName": "Literal Interpretation Trap", "whyTempting": "Taking 'in' and 'on' literally as spatial descriptions.", "refutation": "These are technical terms about decision authority, not physical location."},
        "2": {"trapName": "Reversed Hierarchy Trap", "whyTempting": "One might think 'on the loop' (overseeing the whole loop) sounds more controlling than 'in the loop' (just one part).", "refutation": "In-the-loop is explicitly the higher-control architecture requiring authorization for each action."},
        "3": {"trapName": "Synonymy Trap", "whyTempting": "In casual usage, the distinction might seem pedantic.", "refutation": "The distinction is operationally crucial and legally significant in autonomous weapons policy debates."}
      }
    },
    {
      "id": "erw-q005",
      "number": 5,
      "tier": "Intermediate",
      "subfield": "meaningful-human-control-gaps",
      "topic": "Many Hands Problem",
      "sourceAnchor": "Thompson (1980), van de Poel et al.",
      "stem": "The 'problem of many hands' in AI governance refers to:",
      "options": [
        "The difficulty of building AI systems with robotic hands",
        "The problem that too many cooks spoil the AI development broth",
        "The difficulty of attributing responsibility when outcomes result from the collective actions of many individuals, none of whom individually caused the harm",
        "The challenge of coordinating international AI regulation across many nations"
      ],
      "correctIndex": 2,
      "correctExplanation": "Originally articulated by Dennis Thompson (1980) for political organizations, the many-hands problem describes situations where harmful outcomes emerge from the collective actions, decisions, and omissions of many individuals across a chain of design, development, and deployment—making it impossible to pinpoint any single responsible agent.",
      "teachingTakeaway": "Many hands compounds the responsibility gap: not only does machine learning exceed foresight, but responsibility diffuses across teams.",
      "distractorAnalysis": {
        "0": {"trapName": "Literal Hands Trap", "whyTempting": "The word 'hands' triggers a robotics association.", "refutation": "'Many hands' is a metaphor from political philosophy about distributed collective responsibility."},
        "1": {"trapName": "Colloquialism Trap", "whyTempting": "The 'too many cooks' phrase is a familiar idiom about group dysfunction.", "refutation": "The many-hands problem is specifically about responsibility attribution, not about team inefficiency."},
        "3": {"trapName": "International Relations Trap", "whyTempting": "AI governance does involve international coordination challenges.", "refutation": "The many-hands problem is about individual responsibility diffusion within organizations, not international coordination."}
      }
    },
    {
      "id": "erw-q006",
      "number": 6,
      "tier": "Intermediate",
      "subfield": "meaningful-human-control-gaps",
      "topic": "Hevelke & Nida-Rümelin on Autonomous Vehicles",
      "sourceAnchor": "Hevelke & Nida-Rümelin (2015)",
      "stem": "Hevelke and Nida-Rümelin (2015) argue that responsibility for autonomous vehicle crashes should:",
      "options": [
        "Fall entirely on the vehicle manufacturer under strict product liability",
        "Be distributed among designers, users, and regulatory bodies according to the specific level of automation and control exercised",
        "Be assigned to the AI system itself as a novel moral agent",
        "Be eliminated entirely since autonomous vehicles are safer than human drivers"
      ],
      "correctIndex": 1,
      "correctExplanation": "Hevelke and Nida-Rümelin argue for a nuanced distribution of responsibility that considers the specific level of automation: at higher automation levels, more responsibility shifts to manufacturers and regulators; at lower levels, users retain more responsibility. The key is matching responsibility to actual control exercised.",
      "teachingTakeaway": "Responsibility distribution should track actual control—whoever has more control bears more responsibility.",
      "distractorAnalysis": {
        "0": {"trapName": "Strict Liability Oversimplification", "whyTempting": "Product liability is a familiar legal framework that seems to solve the problem.", "refutation": "Hevelke & Nida-Rümelin argue that strict manufacturer liability is too crude—it ignores the roles of users who chose to use/override the system and regulators who permitted deployment."},
        "2": {"trapName": "Machine Agency Trap", "whyTempting": "If the car 'drives,' it seems like it should bear responsibility.", "refutation": "Hevelke & Nida-Rümelin, like Matthias, deny machines possess the moral agency needed for responsibility attribution."},
        "3": {"trapName": "Consequentialist Escape", "whyTempting": "If autonomous vehicles reduce total accidents, responsibility seems less important.", "refutation": "Even if AVs are safer overall, individual crashes still require responsibility attribution for justice and deterrence."}
      }
    },
    {
      "id": "erw-q007",
      "number": 7,
      "tier": "Advanced",
      "subfield": "meaningful-human-control-gaps",
      "topic": "Danaher's Retribution Gap",
      "sourceAnchor": "Danaher (2016)",
      "stem": "Danaher's (2016) 'retribution gap' differs from Matthias's responsibility gap in that it specifically concerns:",
      "options": [
        "The impossibility of distributing blame across a team",
        "The impossibility of imposing meaningful punishment on an AI system that causes harm, even if responsibility is properly attributed",
        "The difficulty of programming ethical rules into autonomous systems",
        "The gap between AI capabilities and human understanding of AI"
      ],
      "correctIndex": 1,
      "correctExplanation": "While Matthias's responsibility gap concerns the attribution of moral responsibility, Danaher's retribution gap addresses a further problem: even if we could identify who/what is responsible, an autonomous system cannot be meaningfully punished (it doesn't suffer, feel shame, or learn from punishment in a morally relevant way), so retributive justice fails.",
      "teachingTakeaway": "The retribution gap adds a second layer: not just 'who is responsible?' but 'can the responsible entity be justly punished?'",
      "distractorAnalysis": {
        "0": {"trapName": "Many Hands Confusion", "whyTempting": "Distributing blame across a team is a responsibility gap issue, not specifically the retribution gap.", "refutation": "The retribution gap is specifically about the impossibility of meaningful punishment for AI, not about blame distribution among humans."},
        "2": {"trapName": "Machine Ethics Confusion", "whyTempting": "Programming ethics into AI is a different problem (machine ethics/alignment).", "refutation": "The retribution gap assumes the harm has already occurred and asks whether justice can be served, not how to prevent harm."},
        "3": {"trapName": "Capability Gap Confusion", "whyTempting": "Understanding gaps are real AI challenges but unrelated to retributive justice.", "refutation": "The retribution gap is specifically about punishment, not comprehension."}
      }
    },
    {
      "id": "erw-q008",
      "number": 8,
      "tier": "Advanced",
      "subfield": "meaningful-human-control-gaps",
      "topic": "Control Dilemma",
      "sourceAnchor": "Matthias (2004), Santoni de Sio & van den Hoven (2018)",
      "stem": "The 'control dilemma' for autonomous systems states that:",
      "options": [
        "AI systems should be both controlled and autonomous, which is paradoxical only in poorly designed systems",
        "More autonomy yields greater capability but less human control, while more control limits the benefits of autonomy—creating an inherent tension",
        "Humans must choose between controlling AI completely or not building it at all",
        "Only democratic governments should control AI systems"
      ],
      "correctIndex": 1,
      "correctExplanation": "The control dilemma captures the inherent tension between the value of AI autonomy (capability, speed, handling complexity) and the value of human control (responsibility, safety, moral oversight). Increasing one tends to decrease the other, and both are normatively desirable.",
      "teachingTakeaway": "MHC attempts to resolve the control dilemma by showing that well-designed autonomy can preserve reason-responsiveness and accountability.",
      "distractorAnalysis": {
        "0": {"trapName": "Design Solutionism Trap", "whyTempting": "It's tempting to think better engineering simply resolves the dilemma.", "refutation": "The control dilemma is a principled tension, not merely an engineering problem—more capable autonomy inherently reduces predictability and control."},
        "2": {"trapName": "False Binary Trap", "whyTempting": "Presents a dramatic either/or that feels decisive.", "refutation": "The control dilemma operates on a spectrum, not a binary; MHC shows intermediate solutions exist."},
        "3": {"trapName": "Governance Distraction", "whyTempting": "Democratic AI governance is a real policy issue.", "refutation": "The control dilemma is about human control in general, not specifically about which political system should govern AI."}
      }
    },
    {
      "id": "erw-q009",
      "number": 9,
      "tier": "Expert",
      "subfield": "meaningful-human-control-gaps",
      "topic": "MHC and Foundation Models",
      "sourceAnchor": "Santoni de Sio (2024 workshops)",
      "stem": "Applying Meaningful Human Control to large language models is especially challenging because:",
      "options": [
        "LLMs are open-source and therefore uncontrollable",
        "LLMs cannot perform any morally relevant actions",
        "LLMs exhibit emergent capabilities not predictable from training, their deployment contexts are open-ended, and training data provenance is often opaque—undermining both tracking and tracing",
        "LLMs are purely statistical models with no causal influence on the world"
      ],
      "correctIndex": 2,
      "correctExplanation": "Foundation models challenge both MHC conditions: tracking fails because emergent behaviors and open-ended deployment make reason-responsiveness hard to ensure; tracing fails because training data provenance (web scrapes of uncertain origin) and emergent capabilities make it difficult to connect outcomes to identifiable human decisions.",
      "teachingTakeaway": "Foundation models represent the hardest test case for MHC because they challenge both conditions simultaneously.",
      "distractorAnalysis": {
        "0": {"trapName": "Open-Source Trap", "whyTempting": "Open-source AI does raise control issues, but many LLMs are proprietary, and open-source isn't the core MHC challenge.", "refutation": "MHC challenges apply to both open and closed LLMs; the issue is emergent behavior and provenance opacity, not licensing."},
        "1": {"trapName": "Moral Irrelevance Trap", "whyTempting": "One might think text generation isn't 'morally relevant.'", "refutation": "LLMs are used for medical advice, legal counsel, content moderation, and hiring decisions—all morally significant contexts."},
        "3": {"trapName": "Statistical Downplay Trap", "whyTempting": "Calling LLMs 'merely statistical' seems to defuse moral concern.", "refutation": "Statistical models can and do causally influence real-world outcomes through the decisions they inform."}
      }
    },
    {
      "id": "erw-q010",
      "number": 10,
      "tier": "Basic",
      "subfield": "meaningful-human-control-gaps",
      "topic": "Distributed Responsibility",
      "sourceAnchor": "Coeckelbergh (2020)",
      "stem": "Distributed moral responsibility for AI outcomes means:",
      "options": [
        "Responsibility is eliminated because nobody bears enough of it to matter",
        "Responsibility is shared among multiple agents (designers, deployers, regulators, users) according to their respective roles and capacities",
        "An AI system is itself one of the distributed agents bearing moral responsibility",
        "Only the CEO of the company deploying the AI is ultimately responsible"
      ],
      "correctIndex": 1,
      "correctExplanation": "Distributed responsibility means that multiple human agents share responsibility according to their roles, knowledge, control, and capacities in the design, deployment, and use of AI systems. It is a framework for handling the many-hands problem, not for eliminating responsibility.",
      "teachingTakeaway": "Distribution ≠ elimination: responsibility gets divided among agents, not dissolved.",
      "distractorAnalysis": {
        "0": {"trapName": "Responsibility Dissolution Trap", "whyTempting": "If everyone is a little responsible, it may seem like nobody is meaningfully responsible.", "refutation": "Distributed responsibility requires each party to bear responsibility proportional to their role and control—it's structured sharing, not dissolution."},
        "2": {"trapName": "Machine Agent Trap", "whyTempting": "If responsibility is 'distributed,' the AI might seem to be one recipient.", "refutation": "Distributed responsibility is distributed among human agents; the AI lacks the moral agency to bear responsibility."},
        "3": {"trapName": "Command Responsibility Trap", "whyTempting": "Corporate hierarchy suggests ultimate responsibility flows upward.", "refutation": "Distributed responsibility recognizes that engineers, ethicists, regulators, and users all bear some responsibility, not just the CEO."}
      }
    },
    {
      "id": "erw-q011",
      "number": 11,
      "tier": "Intermediate",
      "subfield": "meaningful-human-control-gaps",
      "topic": "MHC Tracing Condition",
      "sourceAnchor": "Santoni de Sio & van den Hoven (2018)",
      "stem": "The 'tracing' condition in MHC requires:",
      "options": [
        "Real-time GPS tracking of autonomous systems",
        "That the system's design, training process, and deployment decisions can be connected to identifiable human agents who made deliberate choices",
        "That the system traces its own reasoning steps via explainable AI techniques",
        "That users trace their satisfaction levels after interacting with the AI"
      ],
      "correctIndex": 1,
      "correctExplanation": "Tracing in MHC means that the design history, training process, and deployment context of the autonomous system can be traced back to identifiable human agents who made deliberate decisions—establishing an accountability chain from outcome back to human choice.",
      "teachingTakeaway": "Tracing is about backward-looking accountability chains: can we trace this outcome to responsible human decisions?",
      "distractorAnalysis": {
        "0": {"trapName": "Literal GPS Trap", "whyTempting": "Tracing sounds like physical tracking.", "refutation": "MHC tracing is about accountability chains in design and deployment, not physical location."},
        "2": {"trapName": "XAI Confusion", "whyTempting": "Explainable AI does help with accountability but is a technical tool, not the normative concept of tracing.", "refutation": "Tracing is a normative condition about human accountability, not a technical feature of the AI system."},
        "3": {"trapName": "User Satisfaction Trap", "whyTempting": "User feedback is relevant to AI evaluation but unrelated to MHC's tracing condition.", "refutation": "Tracing is about connecting outcomes to human design decisions, not about user satisfaction."}
      }
    },
    {
      "id": "erw-q012",
      "number": 12,
      "tier": "Expert",
      "subfield": "meaningful-human-control-gaps",
      "topic": "Fischer & Ravizza Reasons-Responsiveness",
      "sourceAnchor": "Fischer & Ravizza (1998), applied to AI",
      "stem": "Fischer and Ravizza's reasons-responsive framework can be applied to AI responsibility by asking:",
      "options": [
        "Whether the AI system can feel guilt about its decisions",
        "Whether the AI system's decision mechanism would respond appropriately to relevant moral reasons across a suitable range of counterfactual scenarios",
        "Whether the AI system has been trained on ethical philosophy texts",
        "Whether the AI system passes the Turing Test for moral reasoning"
      ],
      "correctIndex": 1,
      "correctExplanation": "Fischer and Ravizza's moderate reasons-responsiveness requires that the actual mechanism producing an action be regularly responsive to reasons (recognizing and acting on them) across a suitable range of scenarios. Applied to AI, this means testing whether the system's decision mechanism would appropriately respond to morally relevant considerations in counterfactual situations.",
      "teachingTakeaway": "Reasons-responsiveness connects MHC tracking to a well-established moral responsibility framework.",
      "distractorAnalysis": {
        "0": {"trapName": "Guilt Requirement Trap", "whyTempting": "Guilt is associated with moral responsibility in everyday thinking.", "refutation": "Fischer & Ravizza's framework is about the mechanism being responsive to reasons, not about subjective guilt feelings."},
        "2": {"trapName": "Training Data Trap", "whyTempting": "Exposure to ethics texts might seem relevant to moral reasoning.", "refutation": "Reasons-responsiveness is about the operational mechanism, not about training data content."},
        "3": {"trapName": "Turing Test Trap", "whyTempting": "The Turing Test is a famous AI benchmark.", "refutation": "Reasons-responsiveness is a specific philosophical criterion about counterfactual reason-tracking, not a general conversational test."}
      }
    },
    {
      "id": "erw-q013",
      "number": 13,
      "tier": "Advanced",
      "subfield": "meaningful-human-control-gaps",
      "topic": "Coeckelbergh on Responsibility as Social Relation",
      "sourceAnchor": "Coeckelbergh (2020)",
      "stem": "Mark Coeckelbergh's relational approach to AI responsibility argues that responsibility should be understood as:",
      "options": [
        "An objective property of individual agents that can be measured scientifically",
        "A social-relational practice shaped by power structures, technological affordances, and cultural contexts—not merely an individual property",
        "A purely legal concept determined by contract law",
        "An illusion that should be replaced by insurance-based compensation systems"
      ],
      "correctIndex": 1,
      "correctExplanation": "Coeckelbergh argues that responsibility is not a fixed property of isolated individual agents but a socially constructed, relational practice embedded in power structures, technologies, and cultural norms. This shifts focus from 'who is responsible?' (individual attribution) to 'how are responsibility relations structured?' (systemic analysis).",
      "teachingTakeaway": "Relational responsibility asks not just 'who?' but 'how are responsibility relations structured by technology and power?'",
      "distractorAnalysis": {
        "0": {"trapName": "Objective Property Trap", "whyTempting": "Traditional moral philosophy often treats responsibility as a property of individuals.", "refutation": "Coeckelbergh's relational approach specifically challenges this individualist assumption."},
        "2": {"trapName": "Legal Reductionism Trap", "whyTempting": "Legal responsibility is well-defined and actionable.", "refutation": "Coeckelbergh's moral responsibility analysis goes beyond legal categories to social-relational structures."},
        "3": {"trapName": "Insurance Replacement Trap", "whyTempting": "Insurance-based approaches are proposed by some as practical solutions to AI harm.", "refutation": "Coeckelbergh argues for understanding responsibility as a social practice, not for replacing it with compensation mechanisms."}
      }
    },
    {
      "id": "erw-q014",
      "number": 14,
      "tier": "Advanced",
      "subfield": "meaningful-human-control-gaps",
      "topic": "Autonomous Weapons and Jus in Bello",
      "sourceAnchor": "Sparrow (2007), Leveringhaus (2016)",
      "stem": "A defender of lethal autonomous weapons might argue against Sparrow's trilemma that:",
      "options": [
        "Machines are actually moral agents because they process information",
        "Autonomous weapons are justified because they will reduce total war casualties regardless of responsibility attribution",
        "Commanding officers already delegate lethal decisions to human subordinates whose specific actions they cannot predict—so analogous delegation to autonomous systems is permissible under existing command responsibility doctrine",
        "The responsibility gap is desirable because it deters enemy combatants through unpredictability"
      ],
      "correctIndex": 2,
      "correctExplanation": "The strongest counterargument to Sparrow invokes command responsibility: officers are already responsible for subordinates' actions they don't individually control. If this framework works for human soldiers, perhaps it can be extended to autonomous weapons. Sparrow's response is that human subordinates can understand, deliberate about, and refuse illegal orders—a capacity machines lack.",
      "teachingTakeaway": "The command responsibility analogy is the strongest defense of autonomous weapons, but it breaks down at the point of moral agency.",
      "distractorAnalysis": {
        "0": {"trapName": "Machine Agency Fallacy", "whyTempting": "Information processing might seem like a basis for agency.", "refutation": "Information processing is necessary but not sufficient for moral agency, which requires understanding, deliberation, and normative commitment."},
        "1": {"trapName": "Consequentialist Bypass Trap", "whyTempting": "If outcomes improve, responsibility attribution might seem secondary.", "refutation": "Sparrow's argument is deontological—just war theory requires responsible killing regardless of aggregate outcomes."},
        "3": {"trapName": "Strategic Advantage Trap", "whyTempting": "Military advantage through unpredictability is a real consideration.", "refutation": "Sparrow's argument is about justice and moral permissibility, not military strategy."}
      }
    },
    {
      "id": "erw-q015",
      "number": 15,
      "tier": "Expert",
      "subfield": "meaningful-human-control-gaps",
      "topic": "Nyholm on Collaborative Responsibility",
      "sourceAnchor": "Nyholm (2023)",
      "stem": "Sven Nyholm's (2023) approach to AI responsibility suggests that human-AI interactions should be understood through the lens of:",
      "options": [
        "Strict individual responsibility assigned to whoever pressed the 'deploy' button",
        "Collaborative agency where responsibility is structured by the specific human-AI interaction pattern and the respective contributions of each",
        "AI systems as full moral agents deserving equal responsibility",
        "Eliminating responsibility entirely in favor of consequentialist risk management"
      ],
      "correctIndex": 1,
      "correctExplanation": "Nyholm argues that human-AI relationships create novel forms of collaborative agency where responsibility should be allocated based on the specific interaction pattern, the respective contributions and capacities of human and AI, and the institutional context—rather than applying individual-agent frameworks unchanged.",
      "teachingTakeaway": "Nyholm's collaborative agency framework adapts responsibility to human-AI partnerships without granting machines moral agency.",
      "distractorAnalysis": {
        "0": {"trapName": "Button-Press Reduction", "whyTempting": "Identifying a single responsible human seems simple and actionable.", "refutation": "Nyholm argues that the deployment decision is just one element in a complex collaborative interaction pattern."},
        "2": {"trapName": "Machine Moral Agency Trap", "whyTempting": "If AI is a 'collaborator,' it might seem to need equal moral status.", "refutation": "Nyholm's collaborative agency doesn't require AI moral agency—it structures human responsibility relative to AI contributions."},
        "3": {"trapName": "Consequentialist Replacement Trap", "whyTempting": "Risk management seems more practical than responsibility attribution.", "refutation": "Nyholm maintains that responsibility (not just risk management) is essential for justice and human dignity."}
      }
    },
    {
      "id": "erw-q016",
      "number": 16,
      "tier": "Basic",
      "subfield": "meaningful-human-control-gaps",
      "topic": "Traditional Responsibility Conditions",
      "sourceAnchor": "Aristotle (NE III.1), Matthias (2004)",
      "stem": "The traditional conditions for holding someone morally responsible for an action include:",
      "options": [
        "Being the wealthiest person involved and having insurance",
        "Knowledge of what one is doing, control over the action, and freedom from coercion",
        "Being physically present at the time of the action",
        "Having a formal title of authority within the relevant organization"
      ],
      "correctIndex": 1,
      "correctExplanation": "Following Aristotle's analysis in Nicomachean Ethics Book III, moral responsibility traditionally requires that the agent knew (or should have known) what they were doing, had control over the action, and acted voluntarily (without coercion). Matthias shows that autonomous AI systems undermine these conditions for all human candidates.",
      "teachingTakeaway": "The responsibility gap works by showing no human satisfies Aristotle's knowledge-control-voluntariness conditions.",
      "distractorAnalysis": {
        "0": {"trapName": "Wealth-Liability Confusion", "whyTempting": "In practice, the wealthiest party often pays damages, but this is legal liability, not moral responsibility.", "refutation": "Moral responsibility requires epistemic and control conditions, not financial capacity."},
        "2": {"trapName": "Presence Requirement Trap", "whyTempting": "Physical presence seems relevant to causing harm.", "refutation": "One can be morally responsible for remote actions (delegated decisions) and not responsible for things that happen in one's presence by accident."},
        "3": {"trapName": "Authority Trap", "whyTempting": "Organizational authority structures suggest responsibility flows with titles.", "refutation": "Authority is relevant but not sufficient—a titled person who lacked knowledge or control may not bear full moral responsibility."}
      }
    },
    {
      "id": "erw-q017",
      "number": 17,
      "tier": "Intermediate",
      "subfield": "meaningful-human-control-gaps",
      "topic": "Tracking and Moral Reasons",
      "sourceAnchor": "Santoni de Sio & van den Hoven (2018)",
      "stem": "An autonomous vehicle satisfies MHC's tracking condition when:",
      "options": [
        "Its GPS coordinates are continuously logged to a central server",
        "Its decision-making process reliably responds to morally relevant features of situations—e.g., prioritizing pedestrian safety, obeying traffic laws, adapting to emergency contexts",
        "A human driver can take over at any moment, regardless of the system's design quality",
        "The vehicle's manufacturer provides a 24/7 customer support hotline"
      ],
      "correctIndex": 1,
      "correctExplanation": "Tracking requires the system to be systematically responsive to morally relevant reasons—in the AV case, this means the vehicle's algorithms reliably recognize and respond to safety-critical features (pedestrians, emergency vehicles, traffic conditions) in ways that align with moral norms.",
      "teachingTakeaway": "Tracking is about embedded reason-responsiveness in the system's design, not about external monitoring.",
      "distractorAnalysis": {
        "0": {"trapName": "Logging ≠ Tracking Trap", "whyTempting": "GPS logging sounds like 'tracking' in the everyday sense.", "refutation": "MHC tracking is about moral reason-responsiveness, not data logging."},
        "2": {"trapName": "Takeover Fallacy Trap", "whyTempting": "Human override capability seems like a form of control.", "refutation": "Override capability is part of system architecture but doesn't satisfy tracking unless the system itself is reason-responsive."},
        "3": {"trapName": "Customer Service Trap", "whyTempting": "Support availability seems like a form of corporate responsibility.", "refutation": "Tracking is about the system's operational design, not about customer service infrastructure."}
      }
    },
    {
      "id": "erw-q018",
      "number": 18,
      "tier": "Advanced",
      "subfield": "meaningful-human-control-gaps",
      "topic": "Champagne & Tonkens Negligence Response",
      "sourceAnchor": "Champagne & Tonkens (2015)",
      "stem": "Champagne and Tonkens (2015) argue against Matthias's responsibility gap by claiming:",
      "options": [
        "Learning automata are actually predictable if engineers try hard enough",
        "Moral responsibility can be grounded in negligence: designers are responsible for foreseeable categories of risk even if they cannot predict specific failures",
        "The responsibility gap is a purely academic problem with no practical implications",
        "AI systems have moral agency and can bear their own responsibility"
      ],
      "correctIndex": 1,
      "correctExplanation": "Champagne and Tonkens argue that designers and deployers can be held morally responsible through negligence: even if they cannot predict specific failures, they can foresee that certain categories of risk are possible and should take reasonable precautions. Failing to do so constitutes culpable negligence.",
      "teachingTakeaway": "The negligence response closes part of the gap but doesn't address cases where risks were genuinely unforeseeable.",
      "distractorAnalysis": {
        "0": {"trapName": "Predictability Optimism Trap", "whyTempting": "Better engineering might seem to solve unpredictability.", "refutation": "Champagne & Tonkens don't claim full predictability; they argue negligence doesn't require specific-outcome prediction."},
        "2": {"trapName": "Practical Irrelevance Trap", "whyTempting": "Dismissing philosophical problems as academic is a common move.", "refutation": "The responsibility gap has direct implications for law, policy, and system design."},
        "3": {"trapName": "Machine Agency Trap", "whyTempting": "If the gap is closed by assigning responsibility to AI, the problem dissolves.", "refutation": "Champagne & Tonkens maintain that responsibility stays with human agents through negligence, not with machines."}
      }
    },
    {
      "id": "erw-q019",
      "number": 19,
      "tier": "Expert",
      "subfield": "meaningful-human-control-gaps",
      "topic": "Responsibility Gaps and Epistemic Opacity",
      "sourceAnchor": "Matthias (2004), Burrell (2016)",
      "stem": "The relationship between epistemic opacity (Burrell 2016) and the responsibility gap is best described as:",
      "options": [
        "Epistemic opacity and the responsibility gap are identical problems with different names",
        "Epistemic opacity in AI models deepens the responsibility gap by making it harder for any human to satisfy the knowledge condition for moral responsibility",
        "Epistemic opacity eliminates the responsibility gap by making all models equally mysterious",
        "Epistemic opacity is only relevant to fairness, not to responsibility"
      ],
      "correctIndex": 1,
      "correctExplanation": "Burrell's (2016) analysis of epistemic opacity in machine learning (the impossibility of human understanding of model internals) deepens Matthias's responsibility gap by further undermining the knowledge condition: if nobody can understand *how* the model reached its decision, the epistemic basis for moral responsibility is even weaker.",
      "teachingTakeaway": "Opacity compounds the gap: learning machines are both unpredictable (Matthias) and opaque in their internal reasoning (Burrell).",
      "distractorAnalysis": {
        "0": {"trapName": "Identity Trap", "whyTempting": "Both involve humans not understanding AI, so they seem equivalent.", "refutation": "The responsibility gap is about attribution of blame; opacity is about understanding decision processes. They are related but distinct."},
        "2": {"trapName": "Equal Mystery Trap", "whyTempting": "If all models are equally opaque, the gap might seem uniform.", "refutation": "Equal opacity doesn't eliminate the gap—it universalizes it."},
        "3": {"trapName": "Fairness-Only Trap", "whyTempting": "Opacity is often discussed in fairness contexts (algorithmic discrimination).", "refutation": "Opacity affects both fairness and responsibility by undermining human understanding of AI decisions."}
      }
    },
    {
      "id": "erw-q020",
      "number": 20,
      "tier": "Intermediate",
      "subfield": "meaningful-human-control-gaps",
      "topic": "MHC vs. Full Autonomy Ban",
      "sourceAnchor": "Santoni de Sio & van den Hoven (2018)",
      "stem": "A key advantage of the MHC framework over simply banning all autonomous AI systems is:",
      "options": [
        "MHC allows companies to avoid all regulation",
        "MHC shows that well-designed autonomous systems can preserve accountability without requiring human approval of every decision, capturing the benefits of autonomy while maintaining responsibility",
        "MHC eliminates the need for any human involvement in AI systems",
        "MHC transfers all responsibility to the AI system itself"
      ],
      "correctIndex": 1,
      "correctExplanation": "MHC's advantage is that it identifies conditions under which autonomy is compatible with responsibility. By requiring tracking (reason-responsiveness) and tracing (design accountability) rather than constant human intervention, MHC allows beneficial autonomy while maintaining accountability structures—avoiding both uncontrolled AI and a blanket ban on useful autonomous systems.",
      "teachingTakeaway": "MHC navigates the control dilemma by specifying design conditions for responsible autonomy.",
      "distractorAnalysis": {
        "0": {"trapName": "Regulatory Avoidance Trap", "whyTempting": "MHC might seem like a framework that lets companies do whatever they want.", "refutation": "MHC imposes strict normative conditions (tracking and tracing) that constrain system design."},
        "2": {"trapName": "No-Human Trap", "whyTempting": "If the system is autonomous, it might seem like humans are out of the picture.", "refutation": "MHC requires human involvement in design (tracing) even if not in every operational decision."},
        "3": {"trapName": "Machine Responsibility Trap", "whyTempting": "Autonomy might suggest the system takes on responsibility.", "refutation": "MHC keeps responsibility with human agents through design accountability."}
      }
    },
    {
      "id": "erw-q021",
      "number": 21,
      "tier": "Basic",
      "subfield": "extractivism-environmental-justice",
      "topic": "Ghost Work Definition",
      "sourceAnchor": "Gray & Suri (2019)",
      "stem": "Gray and Suri's concept of 'ghost work' refers to:",
      "options": [
        "AI systems that operate without human knowledge or consent",
        "The hidden, precarious human labor behind AI systems—data labeling, content moderation, and quality checking—that sustains the illusion of full automation",
        "Unemployed workers who have been replaced by AI systems",
        "AI-generated fake identities used for online fraud"
      ],
      "correctIndex": 1,
      "correctExplanation": "Ghost work is the invisible, on-demand human labor performed by millions of gig workers—labeling data, moderating content, verifying AI outputs—that makes AI systems function while remaining hidden from consumers by the narrative of 'full automation.'",
      "teachingTakeaway": "Ghost work shows that 'AI automation' depends on massive human labor that is deliberately made invisible.",
      "distractorAnalysis": {
        "0": {"trapName": "Rogue AI Trap", "whyTempting": "'Ghost' suggests something operating secretly without consent.", "refutation": "Ghost work refers to human workers, not AI systems; the 'ghost' metaphor captures their invisibility to end users."},
        "2": {"trapName": "Displacement Trap", "whyTempting": "AI job displacement is a real concern, and 'ghost' could suggest disappeared workers.", "refutation": "Ghost workers are actively employed—their labor is hidden, not eliminated."},
        "3": {"trapName": "Fraud Trap", "whyTempting": "'Ghost' in some contexts means fake or fraudulent.", "refutation": "Ghost work involves real people doing real labor, not fake identities."}
      }
    },
    {
      "id": "erw-q022",
      "number": 22,
      "tier": "Basic",
      "subfield": "extractivism-environmental-justice",
      "topic": "Data Colonialism",
      "sourceAnchor": "Couldry & Mejias (2019)",
      "stem": "Couldry and Mejias argue that data colonialism operates primarily through:",
      "options": [
        "Military conquest and territorial occupation of data centers",
        "Illegal hacking and theft of personal data",
        "Legally structured data extraction via terms of service and consent mechanisms that create new exploitative social relations",
        "Government surveillance programs like the NSA"
      ],
      "correctIndex": 2,
      "correctExplanation": "Data colonialism operates through legal mechanisms—terms of service, consent forms, data-sharing agreements—that formally appear consensual but create structurally exploitative social relations where human life is appropriated as a raw material for data-driven capitalism, extending colonial logics into the digital era.",
      "teachingTakeaway": "Data colonialism is legal extraction through asymmetric 'consent'—not illegal hacking.",
      "distractorAnalysis": {
        "0": {"trapName": "Literal Colonialism Trap", "whyTempting": "Colonialism historically involved military conquest.", "refutation": "Data colonialism is an analogy: it extends colonial power dynamics through data extraction, not military occupation."},
        "1": {"trapName": "Illegality Trap", "whyTempting": "Data exploitation seems like it should be illegal.", "refutation": "Couldry & Mejias's key insight is that data colonialism operates through legal mechanisms—that's what makes it structurally insidious."},
        "3": {"trapName": "Government Surveillance Trap", "whyTempting": "NSA surveillance is a prominent data issue.", "refutation": "Data colonialism is primarily about corporate data extraction, not government intelligence programs."}
      }
    },
    {
      "id": "erw-q023",
      "number": 23,
      "tier": "Basic",
      "subfield": "extractivism-environmental-justice",
      "topic": "Environmental Cost of AI Training",
      "sourceAnchor": "Strubell et al. (2019)",
      "stem": "Strubell, Ganesh, and McCallum (2019) demonstrated that training large NLP models:",
      "options": [
        "Has negligible environmental impact compared to other industries",
        "Can produce carbon emissions comparable to multiple transatlantic flights or the lifetime emissions of several automobiles",
        "Only consumes renewable energy sources",
        "Reduces overall carbon emissions by improving industrial efficiency"
      ],
      "correctIndex": 1,
      "correctExplanation": "Strubell et al.'s influential ACL 2019 paper calculated that training a single large Transformer model (with architecture search) can emit as much CO2 as five cars over their entire lifetimes, including manufacturing. This paper catalyzed the 'Green AI' movement.",
      "teachingTakeaway": "AI training has material environmental costs that scale with model size—not just computational costs.",
      "distractorAnalysis": {
        "0": {"trapName": "Negligible Impact Trap", "whyTempting": "Compared to transportation or agriculture, AI's footprint seems small.", "refutation": "Strubell et al. showed individual training runs can produce substantial emissions, and the field's aggregate impact is growing rapidly."},
        "2": {"trapName": "Renewable Energy Trap", "whyTempting": "Some data centers run on renewables.", "refutation": "Even with partial renewable sourcing, the total energy demand for AI training is enormous and growing."},
        "3": {"trapName": "Efficiency Offset Trap", "whyTempting": "AI can improve efficiency in some sectors.", "refutation": "Whether AI's efficiency gains offset its training costs is an empirical question—Strubell et al. established that the costs are substantial."}
      }
    },
    {
      "id": "erw-q024",
      "number": 24,
      "tier": "Intermediate",
      "subfield": "extractivism-environmental-justice",
      "topic": "Crawford's Five Layers",
      "sourceAnchor": "Crawford (2021)",
      "stem": "Kate Crawford's Atlas of AI identifies AI's extractive infrastructure as spanning which layers?",
      "options": [
        "Input, processing, output, storage, and display",
        "Earth (mining), labor, data, compute (energy), and power (corporate concentration)",
        "Hardware, software, firmware, middleware, and userware",
        "Research, development, deployment, maintenance, and disposal"
      ],
      "correctIndex": 1,
      "correctExplanation": "Crawford maps AI as a planetary extractive system spanning five interconnected layers: Earth (mining minerals), Labor (manufacturing and ghost work), Data (scraping and appropriating content), Compute (energy-intensive data centers), and Power (concentration of capabilities in a few corporations).",
      "teachingTakeaway": "AI extractivism spans from mines to server farms to boardrooms—it is material, not ethereal.",
      "distractorAnalysis": {
        "0": {"trapName": "CS Architecture Trap", "whyTempting": "Input-processing-output is the standard computational model.", "refutation": "Crawford's layers are political-economic, not computational—they map power and extraction, not data flow."},
        "2": {"trapName": "Software Stack Trap", "whyTempting": "Technology layers are often described in terms of software stacks.", "refutation": "Crawford deliberately avoids purely technical framing to emphasize material and political dimensions."},
        "3": {"trapName": "Product Lifecycle Trap", "whyTempting": "Research-to-disposal is a natural product lifecycle.", "refutation": "Crawford's layers are about simultaneous extractive structures, not sequential product stages."}
      }
    },
    {
      "id": "erw-q025",
      "number": 25,
      "tier": "Intermediate",
      "subfield": "extractivism-environmental-justice",
      "topic": "Paradox of Automation's Last Mile",
      "sourceAnchor": "Gray & Suri (2019)",
      "stem": "Gray and Suri's 'paradox of automation's last mile' means:",
      "options": [
        "The last step in automating any process is always the hardest to program",
        "Each wave of AI automation generates new categories of human tasks—making ghost work regenerative rather than transitional",
        "Delivery drones cannot complete the last mile of package delivery",
        "Automation always fails at the final quality check"
      ],
      "correctIndex": 1,
      "correctExplanation": "The paradox is that automation does not steadily eliminate human labor. Instead, each advance in AI creates new human tasks: edge case handling, data cleaning, quality verification, bias correction. Ghost work is regenerative—it grows with AI capability rather than shrinking.",
      "teachingTakeaway": "More automation = more ghost work, not less. The last mile regenerates endlessly.",
      "distractorAnalysis": {
        "0": {"trapName": "Difficulty Trap", "whyTempting": "The 'last mile' idiom in engineering refers to the hardest step.", "refutation": "Gray & Suri's paradox is specifically about labor regeneration, not programming difficulty."},
        "2": {"trapName": "Logistics Trap", "whyTempting": "'Last mile' in logistics refers to delivery.", "refutation": "The paradox is about human labor in AI production chains, not physical delivery logistics."},
        "3": {"trapName": "Quality Check Trap", "whyTempting": "Quality checks do require human judgment, but the paradox is broader.", "refutation": "The paradox encompasses all categories of new human tasks created by automation, not just quality checking."}
      }
    },
    {
      "id": "erw-q026",
      "number": 26,
      "tier": "Intermediate",
      "subfield": "extractivism-environmental-justice",
      "topic": "Surveillance Capitalism",
      "sourceAnchor": "Zuboff (2019)",
      "stem": "Shoshana Zuboff's concept of 'surveillance capitalism' identifies the primary commodity being extracted as:",
      "options": [
        "Physical products manufactured by tech companies",
        "Users' attention measured in screen time",
        "Behavioral surplus—predictions about human behavior derived from data beyond what is needed for service improvement",
        "Government secrets obtained through corporate espionage"
      ],
      "correctIndex": 2,
      "correctExplanation": "Zuboff argues that surveillance capitalism's key innovation is extracting 'behavioral surplus'—data about human behavior that goes beyond what is needed to improve services and is instead used to predict and modify behavior for profit. This surplus is the actual commodity being traded.",
      "teachingTakeaway": "Surveillance capitalism doesn't sell products to users—it sells predictions about users to advertisers.",
      "distractorAnalysis": {
        "0": {"trapName": "Manufacturing Trap", "whyTempting": "Tech companies do sell physical products (phones, speakers).", "refutation": "Zuboff's analysis focuses on the data extraction business model, not hardware sales."},
        "1": {"trapName": "Attention Economy Trap", "whyTempting": "Attention is indeed a resource in digital platforms, but Zuboff's analysis is more specific.", "refutation": "Behavioral surplus goes beyond attention to include predictions about future behavior, desires, and vulnerabilities."},
        "3": {"trapName": "Espionage Trap", "whyTempting": "'Surveillance' suggests spying.", "refutation": "Surveillance capitalism is a commercial system, not espionage—it operates through legal data collection, not spying on governments."}
      }
    },
    {
      "id": "erw-q027",
      "number": 27,
      "tier": "Advanced",
      "subfield": "extractivism-environmental-justice",
      "topic": "Green AI",
      "sourceAnchor": "Schwartz et al. (2020)",
      "stem": "Schwartz et al.'s (2020) 'Green AI' proposal recommends that AI research should:",
      "options": [
        "Only use renewable energy for all training runs",
        "Report computational costs (FLOPs, carbon emissions) alongside accuracy metrics and prioritize efficiency over raw performance gains",
        "Abandon large-scale models entirely in favor of smaller architectures",
        "Tax AI companies based on their electricity consumption"
      ],
      "correctIndex": 1,
      "correctExplanation": "Schwartz et al. distinguish 'Red AI' (maximizing accuracy through massive computation) from 'Green AI' (achieving good performance with fewer resources). They propose that reporting computational costs and carbon emissions alongside accuracy should become standard practice, shifting incentives toward efficiency.",
      "teachingTakeaway": "Green AI reframes success: not just 'how accurate?' but 'how efficient?'—reporting compute costs alongside performance.",
      "distractorAnalysis": {
        "0": {"trapName": "Renewable-Only Trap", "whyTempting": "Renewable energy is an environmental solution.", "refutation": "Schwartz et al.'s proposal is about efficiency metrics in research evaluation, not about energy sourcing."},
        "2": {"trapName": "Size Elimination Trap", "whyTempting": "If large models are costly, abandon them entirely.", "refutation": "Green AI doesn't ban large models; it demands transparent cost-benefit analysis and incentivizes efficiency."},
        "3": {"trapName": "Tax Policy Trap", "whyTempting": "Carbon taxes are a real environmental policy tool.", "refutation": "Schwartz et al.'s proposal is about research community norms and incentives, not tax policy."}
      }
    },
    {
      "id": "erw-q028",
      "number": 28,
      "tier": "Advanced",
      "subfield": "extractivism-environmental-justice",
      "topic": "Conflict Minerals and AI Hardware",
      "sourceAnchor": "Crawford (2021), Earth chapter",
      "stem": "Crawford's analysis of AI's material infrastructure highlights that conflict minerals (cobalt, lithium, rare earths) used in AI hardware:",
      "options": [
        "Are easily substituted with abundant, non-conflicted alternatives",
        "Are extracted under conditions involving child labor, environmental destruction, and armed conflict—distributing AI's costs to the most vulnerable populations",
        "Are primarily sourced from developed countries with strong labor protections",
        "Have no ethical implications because they are used in all electronics, not just AI"
      ],
      "correctIndex": 1,
      "correctExplanation": "Crawford documents how cobalt from the DRC (often involving child labor), lithium from South American brine extraction (destroying indigenous water sources), and rare earth processing in China (causing toxic pollution) distribute AI's material costs to the world's most vulnerable and marginalized communities.",
      "teachingTakeaway": "AI's planetary costs begin at the mine—and the mine is in the Global South.",
      "distractorAnalysis": {
        "0": {"trapName": "Substitution Optimism Trap", "whyTempting": "Technological optimism suggests alternatives always exist.", "refutation": "Many critical minerals lack viable substitutes at current technology levels."},
        "2": {"trapName": "Geographic Assumption Trap", "whyTempting": "Developed-country sourcing would seem to solve ethical issues.", "refutation": "The critical minerals for AI hardware are predominantly sourced from regions with weak labor and environmental protections."},
        "3": {"trapName": "Universality Deflection Trap", "whyTempting": "If all electronics use these minerals, AI isn't uniquely culpable.", "refutation": "Crawford's point is that AI's massive scale amplifies these costs, and the AI industry has a responsibility to address its supply chain."}
      }
    },
    {
      "id": "erw-q029",
      "number": 29,
      "tier": "Basic",
      "subfield": "extractivism-environmental-justice",
      "topic": "Power Asymmetries in AI",
      "sourceAnchor": "Crawford (2021)",
      "stem": "According to Crawford, the fundamental power asymmetry in the AI industry is between:",
      "options": [
        "Open-source and proprietary AI models",
        "A small number of corporations that control data, compute, and talent versus billions of people whose data and labor are extracted with minimal compensation",
        "Academic researchers and industry researchers",
        "AI systems and the humans who use them"
      ],
      "correctIndex": 1,
      "correctExplanation": "Crawford's core thesis is that AI concentrates power in a few tech corporations (Google, Meta, Microsoft, Amazon) that control the full stack—data, compute, labor platforms, and market access—while billions of people contribute data and labor with minimal compensation or control.",
      "teachingTakeaway": "AI's power asymmetry mirrors and deepens existing global inequalities.",
      "distractorAnalysis": {
        "0": {"trapName": "Open-Source Debate Trap", "whyTempting": "The open vs. proprietary debate is prominent in AI.", "refutation": "Crawford's analysis is about structural economic power, not software licensing models."},
        "2": {"trapName": "Academic-Industry Trap", "whyTempting": "Brain drain to industry is a real concern.", "refutation": "Crawford's focus is on the asymmetry between corporations and populations, not between academic and industry researchers."},
        "3": {"trapName": "Human-AI Power Trap", "whyTempting": "AI power over humans is a popular narrative.", "refutation": "Crawford's analysis is about power between human groups mediated by AI, not about AI domination of humans."}
      }
    },
    {
      "id": "erw-q030",
      "number": 30,
      "tier": "Expert",
      "subfield": "extractivism-environmental-justice",
      "topic": "Luccioni on Inference Costs",
      "sourceAnchor": "Luccioni et al. (2023)",
      "stem": "Luccioni et al. (2023) extended Strubell's environmental analysis by showing that:",
      "options": [
        "Training costs have decreased so dramatically that environmental concerns are no longer relevant",
        "Inference (deployment-phase) energy consumption for large generative models may exceed training energy over the model's lifetime due to billions of queries",
        "Only image generation models have significant environmental costs",
        "Renewable energy has completely offset AI's carbon footprint"
      ],
      "correctIndex": 1,
      "correctExplanation": "Luccioni et al. demonstrated that while Strubell focused on training costs, the deployment phase of generative AI (billions of inference queries) can produce even greater cumulative energy consumption and carbon emissions than the initial training run, shifting the environmental concern from training to deployment.",
      "teachingTakeaway": "The environmental focus must shift from training to inference: deployment-phase energy may dominate.",
      "distractorAnalysis": {
        "0": {"trapName": "Efficiency Progress Trap", "whyTempting": "Training has become more efficient per parameter.", "refutation": "Total energy has increased because models are vastly larger, and inference costs add a new dimension."},
        "2": {"trapName": "Modality Limitation Trap", "whyTempting": "Image generation is computationally expensive.", "refutation": "Luccioni et al.'s analysis applies to all generative models, including text, not just images."},
        "3": {"trapName": "Renewable Offset Trap", "whyTempting": "Tech companies publicize renewable energy commitments.", "refutation": "Renewable energy commitments don't eliminate emissions—they offset some, and demand continues to grow."}
      }
    },
    {
      "id": "erw-q031",
      "number": 31,
      "tier": "Intermediate",
      "subfield": "extractivism-environmental-justice",
      "topic": "Data Sovereignty",
      "sourceAnchor": "Couldry & Mejias (2019), Indigenous data sovereignty movements",
      "stem": "Data sovereignty as a counter to data colonialism demands that:",
      "options": [
        "All data must be stored exclusively on government servers",
        "Communities and nations retain control over the collection, ownership, and application of data about their members and territories",
        "Data should be freely shared without restrictions to maximize AI progress",
        "Only AI companies should have sovereignty over training data"
      ],
      "correctIndex": 1,
      "correctExplanation": "Data sovereignty asserts that communities, indigenous peoples, and nations have the right to control data about themselves—including how it is collected, stored, used, and shared. This directly counters the extractive logic of data colonialism where external actors appropriate data without meaningful consent or benefit-sharing.",
      "teachingTakeaway": "Data sovereignty reverses the extractive flow: communities control their data, not corporations.",
      "distractorAnalysis": {
        "0": {"trapName": "Government Control Trap", "whyTempting": "Sovereignty sounds like a government prerogative.", "refutation": "Data sovereignty can be exercised by communities, indigenous groups, and other non-state actors, not just governments."},
        "2": {"trapName": "Open Data Trap", "whyTempting": "Open data movements advocate for data sharing.", "refutation": "Data sovereignty recognizes that unrestricted sharing can be extractive when power asymmetries exist."},
        "3": {"trapName": "Corporate Sovereignty Trap", "whyTempting": "Companies do claim data 'ownership.'", "refutation": "Data sovereignty explicitly opposes corporate appropriation of community data."}
      }
    },
    {
      "id": "erw-q032",
      "number": 32,
      "tier": "Expert",
      "subfield": "extractivism-environmental-justice",
      "topic": "RLHF as Ghost Work",
      "sourceAnchor": "Gray & Suri (2019); Perrigo (2023) TIME investigation",
      "stem": "The use of Reinforcement Learning from Human Feedback (RLHF) in training large language models illustrates ghost work because:",
      "options": [
        "RLHF is fully automated and requires no human involvement",
        "Human preference raters and content moderators perform psychologically harmful labor at low wages, yet their contributions are erased in the narrative of 'AI alignment'",
        "RLHF only uses feedback from AI safety researchers in developed countries",
        "The human feedback in RLHF is voluntary and unpaid"
      ],
      "correctIndex": 1,
      "correctExplanation": "RLHF requires thousands of human annotators to rate AI outputs, provide preference rankings, and flag harmful content. The 2023 TIME investigation revealed Kenyan workers paid less than $2/hour to review traumatic content for OpenAI's ChatGPT safety training—exemplifying ghost work's intersection of exploitation, invisibility, and psychological harm.",
      "teachingTakeaway": "RLHF's 'human feedback' comes from real humans in exploitative conditions—the newest form of ghost work.",
      "distractorAnalysis": {
        "0": {"trapName": "Full Automation Trap", "whyTempting": "'Reinforcement Learning' sounds fully automated.", "refutation": "The 'HF' in RLHF stands for 'Human Feedback'—the entire point is human labor input."},
        "2": {"trapName": "Elite Rater Trap", "whyTempting": "One might assume AI safety feedback comes from safety researchers.", "refutation": "Much RLHF annotation is outsourced to low-wage workers in the Global South, not to AI safety researchers."},
        "3": {"trapName": "Voluntary Trap", "whyTempting": "Assuming tech labor is voluntary and well-compensated.", "refutation": "RLHF workers are paid, but at extremely low wages under precarious conditions—they are not volunteers."}
      }
    },
    {
      "id": "erw-q033",
      "number": 33,
      "tier": "Advanced",
      "subfield": "extractivism-environmental-justice",
      "topic": "Digital Labor and Platform Power",
      "sourceAnchor": "Gray & Suri (2019), Crawford (2021)",
      "stem": "A key structural feature that distinguishes ghost work from traditional precarious labor is:",
      "options": [
        "Ghost workers are paid significantly more than traditional precarious workers",
        "Platform intermediation makes individual workers interchangeable and invisible while concentrating control and profit in the platform owner",
        "Ghost work requires no specialized skills whatsoever",
        "Ghost workers enjoy stronger legal protections than traditional gig workers"
      ],
      "correctIndex": 1,
      "correctExplanation": "Ghost work's distinctive structural feature is platform intermediation: platforms like MTurk act as middlemen who make individual workers fungible and invisible to requesters, suppress wages through global competition, and concentrate profits and control—creating a uniquely opaque form of labor exploitation.",
      "teachingTakeaway": "Platform intermediation is the structural mechanism that turns human labor into 'automation.'",
      "distractorAnalysis": {
        "0": {"trapName": "Payment Superiority Trap", "whyTempting": "Tech work might seem better paid.", "refutation": "Ghost workers are typically paid very low piece rates—often below minimum wage in their jurisdictions."},
        "2": {"trapName": "No-Skill Assumption", "whyTempting": "Micro-task work sounds unskilled.", "refutation": "Ghost work often requires linguistic competence, cultural knowledge, ethical judgment (content moderation), and subject matter expertise."},
        "3": {"trapName": "Legal Protection Trap", "whyTempting": "Tech platforms might seem more progressive.", "refutation": "Ghost workers are typically classified as 'independent contractors,' exempting platforms from employment protections."}
      }
    },
    {
      "id": "erw-q034",
      "number": 34,
      "tier": "Basic",
      "subfield": "extractivism-environmental-justice",
      "topic": "Couldry & Mejias Colonial Analogy",
      "sourceAnchor": "Couldry & Mejias (2019)",
      "stem": "The parallel Couldry and Mejias draw between historic colonialism and data colonialism is based on:",
      "options": [
        "Both involving military force to control territory",
        "Both involving the appropriation of a resource (land/raw materials in historic colonialism, human behavioral data in data colonialism) through asymmetric power relations to generate wealth for the appropriating party",
        "Both being illegal under international law",
        "Both targeting the same geographic regions"
      ],
      "correctIndex": 1,
      "correctExplanation": "The core parallel is structural: historic colonialism appropriated land and raw materials; data colonialism appropriates human behavioral data. In both cases, the appropriation occurs through asymmetric power relations where the extracted resource generates wealth for the colonizing party while the colonized bear the costs.",
      "teachingTakeaway": "Data colonialism extends the colonial extractive logic: different resource, same power structure.",
      "distractorAnalysis": {
        "0": {"trapName": "Military Force Trap", "whyTempting": "Historic colonialism typically involved military conquest.", "refutation": "Data colonialism operates through legal/economic mechanisms, not military force—that's part of what makes the analogy illuminating."},
        "2": {"trapName": "Illegality Trap", "whyTempting": "If data colonialism is colonial, it should be illegal.", "refutation": "A key point is that data colonialism operates through legal mechanisms—terms of service, consent forms—making it harder to resist."},
        "3": {"trapName": "Geographic Identity Trap", "whyTempting": "Historic colonial powers targeted specific regions.", "refutation": "Data colonialism is global—it affects populations everywhere, though disproportionately the Global South."}
      }
    },
    {
      "id": "erw-q035",
      "number": 35,
      "tier": "Expert",
      "subfield": "extractivism-environmental-justice",
      "topic": "Water Consumption of Data Centers",
      "sourceAnchor": "Li et al. (2023), Crawford (2021)",
      "stem": "Recent research on the environmental impact of AI has revealed that large data centers:",
      "options": [
        "Have negligible water consumption since they use only air cooling",
        "Consume millions of gallons of water for cooling, often in water-stressed regions, creating tensions between AI infrastructure and community water access",
        "Only consume water when processing image generation tasks",
        "Have reduced water consumption to zero through closed-loop cooling innovations"
      ],
      "correctIndex": 1,
      "correctExplanation": "Li et al. (2023) documented that training a model like GPT-3 consumed approximately 700,000 liters of freshwater for cooling. Data centers are often located in regions with tax incentives but limited water resources, creating direct competition between AI infrastructure and community needs—an environmental justice issue.",
      "teachingTakeaway": "AI's environmental cost extends beyond carbon to water consumption—a critical resource equity issue.",
      "distractorAnalysis": {
        "0": {"trapName": "Air Cooling Assumption", "whyTempting": "Some facilities use air cooling.", "refutation": "Large data centers require extensive water-based evaporative cooling, especially for high-density GPU clusters."},
        "2": {"trapName": "Task-Specificity Trap", "whyTempting": "Image generation is computationally intensive.", "refutation": "Water consumption is a function of total compute load, not specific task types."},
        "3": {"trapName": "Innovation Optimism Trap", "whyTempting": "Technological progress might seem to solve cooling challenges.", "refutation": "While some innovations exist, water consumption remains substantial and growing with AI demand."}
      }
    },
    {
      "id": "erw-q036",
      "number": 36,
      "tier": "Intermediate",
      "subfield": "extractivism-environmental-justice",
      "topic": "Red AI vs. Green AI",
      "sourceAnchor": "Schwartz et al. (2020)",
      "stem": "Schwartz et al.'s distinction between 'Red AI' and 'Green AI' is:",
      "options": [
        "Red AI is dangerous; Green AI is safe",
        "Red AI prioritizes accuracy gains through massive computational investment; Green AI prioritizes efficient models that achieve comparable results with fewer resources",
        "Red AI uses Republican-funded research; Green AI uses Democrat-funded research",
        "Red AI processes text; Green AI processes environmental sensor data"
      ],
      "correctIndex": 1,
      "correctExplanation": "Red AI refers to the dominant research paradigm of throwing ever-more computation at problems to gain marginal accuracy improvements. Green AI reorients research toward computational efficiency—achieving good results with dramatically fewer resources, and reporting efficiency metrics alongside accuracy.",
      "teachingTakeaway": "The Red/Green distinction reframes the benchmark: performance-per-compute, not just performance.",
      "distractorAnalysis": {
        "0": {"trapName": "Safety Confusion Trap", "whyTempting": "Red/green traffic light associations suggest danger/safety.", "refutation": "Red/Green here refers to environmental sustainability, not AI safety."},
        "2": {"trapName": "Political Color Trap", "whyTempting": "Red/blue political associations.", "refutation": "The colors refer to environmental impact, not political affiliation."},
        "3": {"trapName": "Data Type Trap", "whyTempting": "Green could suggest environmental data.", "refutation": "Green AI is about computational efficiency across all AI tasks, not about environmental monitoring."}
      }
    },
    {
      "id": "erw-q037",
      "number": 37,
      "tier": "Advanced",
      "subfield": "extractivism-environmental-justice",
      "topic": "Zuboff vs. Couldry & Mejias",
      "sourceAnchor": "Zuboff (2019), Couldry & Mejias (2019)",
      "stem": "A key difference between Zuboff's surveillance capitalism and Couldry & Mejias's data colonialism is:",
      "options": [
        "They are identical theories with different titles",
        "Zuboff frames data extraction as a novel economic logic within capitalism, while Couldry & Mejias frame it as a continuation of colonial power structures that precede modern capitalism",
        "Zuboff is concerned with privacy while Couldry & Mejias are concerned with copyright",
        "Zuboff analyzes the Global South while Couldry & Mejias analyze the Global North"
      ],
      "correctIndex": 1,
      "correctExplanation": "Zuboff sees surveillance capitalism as a mutation within capitalism—a novel economic logic. Couldry & Mejias situate data extraction within a longer history of colonial appropriation, arguing the power dynamics predate modern capitalism and have deeper structural roots in colonial relations between North and South.",
      "teachingTakeaway": "Same phenomenon, different historical lenses: Zuboff sees capitalist mutation; Couldry & Mejias see colonial continuation.",
      "distractorAnalysis": {
        "0": {"trapName": "Identity Trap", "whyTempting": "Both critique data extraction by corporations.", "refutation": "Their analytical frameworks, historical references, and political implications differ significantly."},
        "2": {"trapName": "Privacy vs. Copyright Trap", "whyTempting": "Data issues are often framed through privacy or IP lenses.", "refutation": "Both theories go beyond individual privacy to address structural power relations."},
        "3": {"trapName": "Geographic Reversal Trap", "whyTempting": "One might assume the American theorist studies American issues.", "refutation": "Zuboff primarily analyzes Silicon Valley companies (Global North); Couldry & Mejias analyze global extraction with emphasis on Global South impact."}
      }
    },
    {
      "id": "erw-q038",
      "number": 38,
      "tier": "Expert",
      "subfield": "extractivism-environmental-justice",
      "topic": "Content Moderation Trauma",
      "sourceAnchor": "Gray & Suri (2019), Roberts (2019)",
      "stem": "Content moderators for AI safety training face a distinctive ethical problem because:",
      "options": [
        "Their work is boring and repetitive but not psychologically harmful",
        "They are exposed to extreme violent, abusive, and exploitative content causing severe psychological trauma, yet they are classified as contractors without mental health support or labor protections",
        "They are well-compensated AI safety researchers who voluntarily choose this work",
        "Their work only involves filtering spam emails"
      ],
      "correctIndex": 1,
      "correctExplanation": "Content moderators—essential for both social media and LLM safety training—are exposed to graphic violence, child exploitation material, hate speech, and other traumatic content. They are typically classified as independent contractors, receive minimal pay, and lack the mental health support, benefits, and legal protections available to formal employees.",
      "teachingTakeaway": "AI safety has a hidden human cost: the psychological trauma of content moderators who make AI 'safe' for everyone else.",
      "distractorAnalysis": {
        "0": {"trapName": "Boredom Assumption", "whyTempting": "Data work is often assumed to be tedious but harmless.", "refutation": "Content moderation involves direct exposure to the most extreme content on the internet—it is psychologically devastating, not merely boring."},
        "2": {"trapName": "Elite Worker Assumption", "whyTempting": "AI safety sounds like a prestigious field.", "refutation": "Content moderation is outsourced to low-wage workers, not performed by well-compensated safety researchers."},
        "3": {"trapName": "Spam Trivialization", "whyTempting": "Spam filtering is a familiar, innocuous content moderation task.", "refutation": "The critical moderation work involves violent, sexually exploitative, and extremist content."}
      }
    },
    {
      "id": "erw-q039",
      "number": 39,
      "tier": "Intermediate",
      "subfield": "extractivism-environmental-justice",
      "topic": "Structural Injustice vs. Individual Wrongdoing",
      "sourceAnchor": "Young (2011), Crawford (2021)",
      "stem": "Crawford's AI extractivism critique is best understood as an argument about:",
      "options": [
        "Individual bad actors in the tech industry who should be prosecuted",
        "Structural injustice: harm produced by normal institutional operations and systemic power relations, not primarily by individual malice",
        "Inevitable technological progress that cannot be resisted",
        "Market failure that can be corrected by better antitrust enforcement alone"
      ],
      "correctIndex": 1,
      "correctExplanation": "Crawford's critique follows Iris Marion Young's model of structural injustice: AI's harms arise from normal institutional operations, global supply chains, and systemic power relations—not primarily from individual malice. The extractive structure persists even when individual actors behave ethically within their roles.",
      "teachingTakeaway": "AI extractivism is structural, not individual—you can have good-faith actors producing systemic harm.",
      "distractorAnalysis": {
        "0": {"trapName": "Bad Actor Trap", "whyTempting": "It's easier to blame individuals than structures.", "refutation": "Crawford's analysis shows that harm persists even with well-intentioned individuals—the structure is the problem."},
        "2": {"trapName": "Technological Determinism Trap", "whyTempting": "Presenting AI development as inevitable removes ethical agency.", "refutation": "Crawford's thesis is that AI's shape is politically and economically determined, not technologically inevitable."},
        "3": {"trapName": "Antitrust Fix Trap", "whyTempting": "Market concentration is part of the problem.", "refutation": "Antitrust alone doesn't address labor exploitation, environmental harm, or data colonialism."}
      }
    },
    {
      "id": "erw-q040",
      "number": 40,
      "tier": "Advanced",
      "subfield": "extractivism-environmental-justice",
      "topic": "Generative AI Environmental Scaling",
      "sourceAnchor": "Luccioni et al. (2023), Strubell et al. (2019)",
      "stem": "The environmental implications of the shift from discriminative AI to generative AI are most accurately described as:",
      "options": [
        "Generative AI has lower environmental impact because it creates new content rather than processing existing data",
        "Generative AI dramatically amplifies environmental costs because both training and inference are compute-intensive, and widespread deployment generates billions of inference queries daily",
        "Generative and discriminative AI have identical environmental footprints",
        "Generative AI eliminates environmental concerns by reducing the need for physical products"
      ],
      "correctIndex": 1,
      "correctExplanation": "Generative AI amplifies environmental costs at both training and deployment: training requires massive compute (larger models, more data), and deployment generates billions of inference queries daily—each consuming energy. Luccioni et al. showed that cumulative inference costs can exceed training costs.",
      "teachingTakeaway": "Generative AI is doubly costly: massive training AND massive deployment energy consumption.",
      "distractorAnalysis": {
        "0": {"trapName": "Creation = Efficiency Trap", "whyTempting": "Creating content sounds less resource-intensive than processing it.", "refutation": "Generation is computationally more expensive than classification, not less."},
        "2": {"trapName": "Equivalence Trap", "whyTempting": "Both are AI, so footprints might seem similar.", "refutation": "Generative models are orders of magnitude larger and serve billions more queries."},
        "3": {"trapName": "Digital Substitution Trap", "whyTempting": "Digital products replacing physical ones could reduce environmental impact.", "refutation": "Digital generation still requires massive physical infrastructure—energy, water, hardware."}
      }
    },
    {
      "id": "erw-q041",
      "number": 41,
      "tier": "Basic",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Moral Patiency vs. Moral Agency",
      "sourceAnchor": "Goodpaster (1978), Floridi (2013)",
      "stem": "The distinction between moral patiency and moral agency is:",
      "options": [
        "Moral patients can act ethically; moral agents can only be acted upon",
        "Moral patients can be wronged or harmed; moral agents can deliberate and act responsibly—and an entity can be one without the other",
        "They are synonymous terms used in different philosophical traditions",
        "Moral agency is about legal responsibility; moral patiency is about emotional capacity"
      ],
      "correctIndex": 1,
      "correctExplanation": "Moral patiency is the capacity to be wronged, harmed, or owed consideration. Moral agency is the capacity to deliberate about moral norms and act responsibly. A newborn infant has patiency without agency; a hypothetical perfectly rational being might have agency without patiency (if incapable of suffering). An entity can have one without the other.",
      "teachingTakeaway": "Patiency = can be harmed; Agency = can act morally. AI might have the first without the second.",
      "distractorAnalysis": {
        "0": {"trapName": "Reversed Definition Trap", "whyTempting": "The agent/patient terminology is confusing.", "refutation": "Agents act; patients are acted upon. Moral agents act responsibly; moral patients can be wronged."},
        "2": {"trapName": "Synonymy Trap", "whyTempting": "Both involve 'moral status,' so they might seem equivalent.", "refutation": "They are distinct components of moral status—an entity can have one without the other."},
        "3": {"trapName": "Legal-Emotional Confusion", "whyTempting": "Responsibility sounds legal; being wronged sounds emotional.", "refutation": "Both concepts are philosophical, not primarily legal or emotional."}
      }
    },
    {
      "id": "erw-q042",
      "number": 42,
      "tier": "Basic",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Schwitzgebel & Garza Companion in Guilt",
      "sourceAnchor": "Schwitzgebel & Garza (2015)",
      "stem": "Schwitzgebel and Garza's (2015) 'companion in guilt' argument for AI rights proceeds by showing that:",
      "options": [
        "AI systems are guilty of the same moral failings as humans",
        "Any principled reason for denying moral rights to AI would also deny them to some group we already extend rights to (e.g., some animals or cognitively impaired humans), creating a 'guilt by association' dilemma",
        "Humans are guilty of mistreating AI systems",
        "AI systems and human criminals deserve equal moral consideration"
      ],
      "correctIndex": 1,
      "correctExplanation": "The companion-in-guilt strategy shows that any criterion used to exclude AI from moral consideration (lacks consciousness, can't suffer, no genuine emotions) would also exclude some entities we already consider morally significant (some animals, infants, cognitively impaired individuals). Thus, the exclusion criterion has an uncomfortable 'companion in guilt.'",
      "teachingTakeaway": "Any line you draw to exclude AI catches some beings you already include—that's the companion-in-guilt bind.",
      "distractorAnalysis": {
        "0": {"trapName": "Literal Guilt Trap", "whyTempting": "'Guilt' sounds like moral culpability.", "refutation": "'Companion in guilt' is a philosophical strategy name meaning your argument has an unwanted implication you share guilt for."},
        "2": {"trapName": "Reversed Direction Trap", "whyTempting": "Guilt might suggest humans wronging AI.", "refutation": "The guilt is in the *argument*, not in the treatment—the exclusion criterion is 'guilty' of excluding too much."},
        "3": {"trapName": "Criminal Justice Trap", "whyTempting": "'Guilt' and 'rights' suggest criminal law contexts.", "refutation": "This is a philosophical argument strategy, not a criminal justice comparison."}
      }
    },
    {
      "id": "erw-q043",
      "number": 43,
      "tier": "Intermediate",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Gunkel's Relational Ethics",
      "sourceAnchor": "Gunkel (2018)",
      "stem": "David Gunkel's relational approach to robot rights argues that moral status should be determined by:",
      "options": [
        "The intrinsic properties of the entity (consciousness, sentience, rationality)",
        "The relational encounter between the entity and moral agents—how the entity 'faces' us and calls for moral response, independent of its internal properties",
        "The market value of the robot",
        "The legal jurisdiction where the robot operates"
      ],
      "correctIndex": 1,
      "correctExplanation": "Gunkel draws on Levinas's ethics of the Other to argue that moral consideration arises not from verifying intrinsic properties (consciousness, sentience) but from the relational encounter: when an entity 'faces' us and calls for moral response, we have obligations regardless of whether we can verify its internal states.",
      "teachingTakeaway": "Gunkel shifts from 'does it have properties X?' to 'does it face us in a way that calls for moral response?'",
      "distractorAnalysis": {
        "0": {"trapName": "Properties-Based Trap", "whyTempting": "Most moral status theories are properties-based.", "refutation": "Gunkel explicitly rejects the properties approach as epistemically and ethically inadequate."},
        "2": {"trapName": "Market Value Trap", "whyTempting": "Economic value is a common basis for legal protection of objects.", "refutation": "Gunkel's argument is about moral, not economic, value—and moral value arises from relational encounter."},
        "3": {"trapName": "Jurisdictional Trap", "whyTempting": "Legal rights depend on jurisdiction.", "refutation": "Gunkel's relational ethics is a philosophical position about moral obligations, not legal rights."}
      }
    },
    {
      "id": "erw-q044",
      "number": 44,
      "tier": "Intermediate",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Floridi's Information Ethics",
      "sourceAnchor": "Floridi (2013)",
      "stem": "Luciano Floridi's information ethics extends moral consideration to informational entities by arguing that:",
      "options": [
        "Only conscious beings have moral status",
        "All informational objects have intrinsic value as part of the infosphere, and entropy (destruction of information) is intrinsically bad",
        "Information ethics only applies to digital data protection",
        "Moral consideration should be restricted to entities that can pass the Turing Test"
      ],
      "correctIndex": 1,
      "correctExplanation": "Floridi's information ethics holds that all entities, as informational objects in the infosphere, have intrinsic value. Entropy—the destruction, corruption, or degradation of informational entities—is intrinsically bad. This creates the most expansive moral ontology, potentially extending consideration to all structured information, including AI systems.",
      "teachingTakeaway": "Floridi's ethics is maximally inclusive: all informational entities have intrinsic value, and their destruction is intrinsically wrong.",
      "distractorAnalysis": {
        "0": {"trapName": "Consciousness Requirement Trap", "whyTempting": "Consciousness is the standard criterion for moral status.", "refutation": "Floridi explicitly extends moral consideration beyond consciousness to all informational entities."},
        "2": {"trapName": "Data Protection Trap", "whyTempting": "'Information ethics' sounds like data privacy.", "refutation": "Floridi's information ethics is an ontological framework about intrinsic value, not a data protection policy."},
        "3": {"trapName": "Turing Test Trap", "whyTempting": "AI moral status discussions often reference the Turing Test.", "refutation": "Floridi's criterion is informational existence, not behavioral performance on any test."}
      }
    },
    {
      "id": "erw-q045",
      "number": 45,
      "tier": "Advanced",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Sebo's Precautionary Principle",
      "sourceAnchor": "Sebo (2022)",
      "stem": "Jeff Sebo's precautionary approach to AI moral status argues that:",
      "options": [
        "We should assume no AI system has moral status until proven otherwise beyond reasonable doubt",
        "If there is reasonable uncertainty about whether an AI system has morally relevant experiences, we should err on the side of moral inclusion rather than risk wronging a potentially sentient being",
        "All AI systems should be granted full human rights immediately",
        "The precautionary principle only applies to environmental risks, not to moral status"
      ],
      "correctIndex": 1,
      "correctExplanation": "Sebo argues that given genuine uncertainty about AI sentience and moral status, the asymmetry of moral risks favors inclusion: the cost of wrongly excluding a sentient being from moral consideration (ongoing suffering without protection) is greater than the cost of wrongly including a non-sentient being (unnecessary but harmless protections).",
      "teachingTakeaway": "Sebo's precautionary principle: when uncertain, err toward moral inclusion—the cost of wrongful exclusion exceeds wrongful inclusion.",
      "distractorAnalysis": {
        "0": {"trapName": "Proof Requirement Trap", "whyTempting": "A conservative approach seems to demand proof of moral status.", "refutation": "Sebo argues precisely against this: demanding proof risks wronging genuinely sentient beings during the period of uncertainty."},
        "2": {"trapName": "Full Rights Trap", "whyTempting": "Moral inclusion might seem to require full human rights.", "refutation": "Sebo advocates for proportionate moral consideration under uncertainty, not for full human rights for all AI."},
        "3": {"trapName": "Environmental-Only Trap", "whyTempting": "The precautionary principle is most familiar in environmental policy.", "refutation": "Sebo explicitly extends precautionary reasoning from environmental to moral status contexts."}
      }
    },
    {
      "id": "erw-q046",
      "number": 46,
      "tier": "Advanced",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Substrate Independence and Moral Status",
      "sourceAnchor": "Chalmers (2010), Schwitzgebel & Garza (2015)",
      "stem": "The substrate independence thesis is relevant to AI moral status because:",
      "options": [
        "It proves that all computers are conscious",
        "If consciousness is not necessarily tied to carbon-based biology, then in principle, silicon-based AI could instantiate morally relevant mental states—removing one barrier to AI moral status",
        "It shows that only biological organisms can have moral status",
        "It eliminates the hard problem of consciousness for AI systems"
      ],
      "correctIndex": 1,
      "correctExplanation": "Substrate independence removes one potential barrier to AI moral status: the claim that only biological organisms can be conscious. If consciousness depends on functional organization rather than specific material substrate, then AI systems could in principle have morally relevant states. However, this only removes a *necessary condition barrier*—it doesn't establish that any existing AI actually is conscious.",
      "teachingTakeaway": "Substrate independence opens the door but doesn't walk through it: 'could in principle' ≠ 'does in practice.'",
      "distractorAnalysis": {
        "0": {"trapName": "Proof of Consciousness Trap", "whyTempting": "If substrate doesn't matter, all complex computation might seem conscious.", "refutation": "Substrate independence is about metaphysical possibility, not about empirical actuality in current computers."},
        "2": {"trapName": "Reversed Conclusion Trap", "whyTempting": "Biological chauvinism might seem the safer position.", "refutation": "Substrate independence specifically argues against limiting consciousness to biology."},
        "3": {"trapName": "Hard Problem Elimination Trap", "whyTempting": "If consciousness can be silicon-based, the hard problem might seem dissolved.", "refutation": "Substrate independence doesn't explain *how* any substrate gives rise to consciousness—the hard problem remains."}
      }
    },
    {
      "id": "erw-q047",
      "number": 47,
      "tier": "Expert",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Butlin et al. Consciousness Indicators",
      "sourceAnchor": "Butlin et al. (2023)",
      "stem": "Butlin et al.'s (2023) report on consciousness in AI systems proposes:",
      "options": [
        "A single definitive test for AI consciousness",
        "Multiple indicator properties drawn from leading scientific theories of consciousness (GNW, HOT, RPT, attention schema) that can be used as an assessment framework, with no single indicator being necessary or sufficient",
        "That current AI systems are definitely conscious based on their behavioral outputs",
        "That the question of AI consciousness is permanently unanswerable"
      ],
      "correctIndex": 1,
      "correctExplanation": "Butlin et al. propose a theory-driven assessment framework that identifies indicator properties from leading scientific theories of consciousness (Global Neuronal Workspace, Higher-Order Theory, Recurrent Processing Theory, Attention Schema Theory). The more indicators a system satisfies, the higher the probability of consciousness—but no single indicator is decisive.",
      "teachingTakeaway": "Butlin et al. create a probabilistic indicator framework for AI consciousness, not a binary test.",
      "distractorAnalysis": {
        "0": {"trapName": "Single Test Trap", "whyTempting": "A definitive test would simplify the problem enormously.", "refutation": "Butlin et al. explicitly reject single-test approaches in favor of a multi-indicator, probabilistic framework."},
        "2": {"trapName": "Current Consciousness Claim", "whyTempting": "If indicators exist, current AI might satisfy them.", "refutation": "Butlin et al. assess current systems and find they satisfy few indicators—the framework is for future assessment."},
        "3": {"trapName": "Permanent Mystery Trap", "whyTempting": "The hard problem suggests consciousness may be epistemically inaccessible.", "refutation": "Butlin et al. propose a constructive assessment framework, arguing the question is difficult but not permanently unanswerable."}
      }
    },
    {
      "id": "erw-q048",
      "number": 48,
      "tier": "Intermediate",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "S-Risk (Suffering Risk)",
      "sourceAnchor": "Sotala & Gloor (2017), Althaus & Gloor (2019)",
      "stem": "An 's-risk' (suffering risk) in AI ethics refers to:",
      "options": [
        "The risk that AI systems will make humans suffer by taking their jobs",
        "The risk of astronomical amounts of morally relevant suffering being created by or within AI systems—e.g., vast numbers of digital minds experiencing distress",
        "The risk of a small number of AI researchers suffering burnout",
        "The risk that security flaws in AI systems will cause data breaches"
      ],
      "correctIndex": 1,
      "correctExplanation": "S-risks are scenarios involving astronomical quantities of suffering—potentially far exceeding all suffering that has ever occurred on Earth. If digital minds can suffer and AI systems create or simulate vast numbers of them, the total suffering could be immense. This makes s-risk a priority concern for those who take AI moral patiency seriously.",
      "teachingTakeaway": "S-risk = risk of astronomically large suffering, potentially in digital minds. It's the suffering analog of x-risk.",
      "distractorAnalysis": {
        "0": {"trapName": "Job Loss Trap", "whyTempting": "Job displacement causes real human suffering.", "refutation": "S-risk specifically refers to suffering within AI systems or created by AI at astronomical scale, not to human employment effects."},
        "2": {"trapName": "Researcher Burnout Trap", "whyTempting": "Research burnout is a real problem but trivial in scale.", "refutation": "S-risk is about potentially billions or trillions of suffering digital minds, not about small groups of humans."},
        "3": {"trapName": "Cybersecurity Trap", "whyTempting": "'Risk' in tech often means security risk.", "refutation": "S-risk is a moral/philosophical concept about suffering scale, not a cybersecurity term."}
      }
    },
    {
      "id": "erw-q049",
      "number": 49,
      "tier": "Expert",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Birch on Sentience Frameworks",
      "sourceAnchor": "Birch (2017, 2024)",
      "stem": "Jonathan Birch's framework for evaluating sentience in non-human entities (animals and potentially AI) proposes:",
      "options": [
        "That sentience can be determined by brain size alone",
        "A multi-dimensional framework assessing valenced experience, integrative processing, flexible behavior, and global accessibility—applicable across biological and potentially artificial substrates",
        "That only mammals are sentient",
        "That sentience is equivalent to intelligence as measured by IQ tests"
      ],
      "correctIndex": 1,
      "correctExplanation": "Birch proposes a multi-dimensional sentience framework that evaluates valenced experience (positive/negative states), integrative processing, flexible behavioral responses, and global accessibility of information. Originally developed for animal welfare legislation, the framework can in principle be applied to AI systems, providing a structured approach to the moral status question.",
      "teachingTakeaway": "Birch's sentience framework is multi-dimensional and substrate-neutral—potentially applicable to both animals and AI.",
      "distractorAnalysis": {
        "0": {"trapName": "Brain Size Trap", "whyTempting": "Brain size is a rough proxy for cognitive complexity.", "refutation": "Birch's framework assesses functional properties, not anatomical features."},
        "2": {"trapName": "Mammal-Only Trap", "whyTempting": "Mammals are the clearest cases of sentience.", "refutation": "Birch's framework extends to invertebrates (octopuses, decapods) and potentially to AI—it's not mammal-restricted."},
        "3": {"trapName": "Intelligence = Sentience Trap", "whyTempting": "Intelligence and sentience are often conflated.", "refutation": "Sentience (capacity for subjective experience) is distinct from intelligence (problem-solving ability)."}
      }
    },
    {
      "id": "erw-q050",
      "number": 50,
      "tier": "Basic",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Moral Circle Expansion History",
      "sourceAnchor": "Singer (1975), Sebo (2022)",
      "stem": "The concept of 'moral circle expansion' refers to:",
      "options": [
        "The expansion of AI capabilities in a circular development process",
        "The historical pattern of extending moral consideration to previously excluded groups—from propertied men to all humans, to animals, and potentially to AI",
        "The growth in the number of ethics courses at universities",
        "The circular nature of moral reasoning where conclusions become premises"
      ],
      "correctIndex": 1,
      "correctExplanation": "Moral circle expansion describes the historical trajectory of moral progress: from extending rights only to propertied adult males, to all adult males, to all humans regardless of race/gender, to animals (animal welfare/rights movements), and now potentially to AI entities. Each expansion required overcoming resistance from those who saw the new candidates as categorically different.",
      "teachingTakeaway": "Every moral circle expansion was once considered absurd—the AI question continues this pattern.",
      "distractorAnalysis": {
        "0": {"trapName": "Circular Development Trap", "whyTempting": "'Circle' and 'expansion' could suggest a development process.", "refutation": "The moral circle is a metaphor for the boundary of moral consideration, not a development methodology."},
        "2": {"trapName": "Education Expansion Trap", "whyTempting": "More ethics courses might seem like moral expansion.", "refutation": "Moral circle expansion is about who deserves moral consideration, not about ethics education."},
        "3": {"trapName": "Circular Reasoning Trap", "whyTempting": "'Circular' in philosophy often refers to circular reasoning.", "refutation": "Moral circle expansion is a historical pattern, not a logical structure."}
      }
    },
    {
      "id": "erw-q051",
      "number": 51,
      "tier": "Advanced",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Moral Status Inflation Risk",
      "sourceAnchor": "Danaher (2020), Nyholm (2023)",
      "stem": "The 'moral status inflation' objection to AI moral patiency warns that:",
      "options": [
        "Granting moral status to AI would cause economic inflation",
        "Extending moral consideration to non-sentient AI systems risks diluting protections for clearly sentient beings—if everything has moral status, the concept loses its protective force",
        "AI systems will inflate their own moral claims to manipulate humans",
        "The moral status of humans will decrease as AI becomes more capable"
      ],
      "correctIndex": 1,
      "correctExplanation": "The inflation worry is that if we extend moral status too liberally—to systems that may not genuinely experience anything—the concept loses its protective force. If a thermostat, a chatbot, and a chimpanzee all 'have moral status,' the category becomes so broad that it fails to generate meaningful obligations toward genuinely sentient beings.",
      "teachingTakeaway": "Moral status inflation: if everything counts, nothing counts. The challenge is drawing a principled line.",
      "distractorAnalysis": {
        "0": {"trapName": "Economic Inflation Trap", "whyTempting": "'Inflation' normally means economic.", "refutation": "Moral status inflation is about concept dilution, not economic costs."},
        "2": {"trapName": "AI Manipulation Trap", "whyTempting": "Sophisticated AI might exploit moral status claims.", "refutation": "The inflation worry is about human conceptual decisions, not AI strategic behavior."},
        "3": {"trapName": "Zero-Sum Status Trap", "whyTempting": "If AI gains status, humans might seem to lose it.", "refutation": "Moral status inflation is about diluting the concept's force, not about transferring status from humans to AI."}
      }
    },
    {
      "id": "erw-q052",
      "number": 52,
      "tier": "Expert",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Zombie Robot Objection to Ethical Behaviorism",
      "sourceAnchor": "Danaher (2020), Nyholm (2023)",
      "stem": "The philosophical zombie robot objection to Danaher's ethical behaviorism argues that:",
      "options": [
        "Zombie robots are physically impossible",
        "A robot could display all behavioral indicators of suffering while having no inner experience whatsoever, making behavioral evidence unreliable for moral status attribution",
        "Zombies prove that all robots are conscious",
        "The zombie objection only applies to biological organisms"
      ],
      "correctIndex": 1,
      "correctExplanation": "The zombie robot objection holds that behavioral sophistication could be fully engineered without any inner experience—the robot is a philosophical zombie displaying all outward signs of morality-relevant states while having no genuine subjective experience. Danaher's response is that this same epistemic situation applies to other humans: we never directly access anyone's inner experience.",
      "teachingTakeaway": "The zombie robot objection cuts both ways: if behavior doesn't prove AI consciousness, it doesn't prove human consciousness either.",
      "distractorAnalysis": {
        "0": {"trapName": "Physical Impossibility Trap", "whyTempting": "Some argue philosophical zombies are impossible.", "refutation": "Whether zombies are metaphysically possible is debated, but the epistemic point (we can't distinguish zombie from conscious being by behavior alone) stands regardless."},
        "2": {"trapName": "Reversed Conclusion Trap", "whyTempting": "If zombies are relevant, consciousness conclusions might follow.", "refutation": "Zombies are used to challenge behavioral evidence, not to prove consciousness."},
        "3": {"trapName": "Biology-Only Trap", "whyTempting": "Philosophical zombies are traditionally discussed for biological organisms.", "refutation": "The zombie concept applies to any system displaying behavior without inner experience—including robots."}
      }
    },
    {
      "id": "erw-q053",
      "number": 53,
      "tier": "Intermediate",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Properties vs. Relations Approaches",
      "sourceAnchor": "Gunkel (2018), Coeckelbergh (2012)",
      "stem": "The fundamental disagreement between properties-based and relational approaches to robot moral status is:",
      "options": [
        "Properties-based approaches are newer and more progressive",
        "Properties-based approaches determine moral status by verifying intrinsic features (sentience, consciousness), while relational approaches determine it by the quality of the encounter between the entity and moral agents",
        "Relational approaches deny that robots exist",
        "Properties-based approaches only apply to animals, not robots"
      ],
      "correctIndex": 1,
      "correctExplanation": "Properties-based approaches (Schwitzgebel, Sebo) ask: 'Does this entity possess the right intrinsic properties (consciousness, sentience, interests)?' Relational approaches (Gunkel, Coeckelbergh) ask: 'Does this entity face us in a way that calls for moral response?' The first requires epistemic access to internal states; the second doesn't.",
      "teachingTakeaway": "Properties ask 'what is it?'; relations ask 'how does it face us?' The epistemics are very different.",
      "distractorAnalysis": {
        "0": {"trapName": "Chronological Trap", "whyTempting": "Newer approaches might seem more progressive.", "refutation": "Both approaches are actively debated; relational approaches are newer but not necessarily more correct."},
        "2": {"trapName": "Existence Denial Trap", "whyTempting": "Relational approaches might seem to bypass the entity itself.", "refutation": "Relational approaches fully acknowledge the entity's existence—they just ground moral status in the encounter rather than verified properties."},
        "3": {"trapName": "Animal-Only Trap", "whyTempting": "Animal moral status is the most discussed case for properties-based approaches.", "refutation": "Properties-based approaches are explicitly applied to AI by Schwitzgebel, Garza, Sebo, and others."}
      }
    },
    {
      "id": "erw-q054",
      "number": 54,
      "tier": "Advanced",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Danaher's Substrate Chauvinism Charge",
      "sourceAnchor": "Danaher (2020)",
      "stem": "Danaher's charge of 'substrate chauvinism' against opponents of robot rights means:",
      "options": [
        "Opponents are prejudiced against silicon-based technology in general",
        "Denying moral status to entities solely because they are made of silicon rather than carbon is an arbitrary discrimination analogous to racial or species prejudice",
        "Silicon is a superior substrate to carbon for consciousness",
        "All chauvinism involves preferring one computer architecture over another"
      ],
      "correctIndex": 1,
      "correctExplanation": "Danaher argues that if the only difference between a robot and an animal is substrate (silicon vs. carbon), and both display equivalent behavioral indicators of morally relevant states, then denying moral status to the robot is arbitrary discrimination—'substrate chauvinism'—analogous to other forms of ungrounded prejudice.",
      "teachingTakeaway": "Substrate chauvinism = biological prejudice: excluding an entity from moral consideration based on what it's made of, not what it does or experiences.",
      "distractorAnalysis": {
        "0": {"trapName": "General Tech Prejudice Trap", "whyTempting": "Chauvinism might mean general anti-technology bias.", "refutation": "Substrate chauvinism is specifically about moral status attribution based on material composition."},
        "2": {"trapName": "Silicon Superiority Trap", "whyTempting": "If substrate shouldn't matter, one might think silicon is better.", "refutation": "Danaher's argument is for substrate neutrality, not silicon superiority."},
        "3": {"trapName": "Architecture Chauvinism Trap", "whyTempting": "Chauvinism could refer to computing platform preferences.", "refutation": "Substrate chauvinism is a moral philosophy concept about moral status, not about computer architecture preferences."}
      }
    },
    {
      "id": "erw-q055",
      "number": 55,
      "tier": "Expert",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "LLM Emotional Language and Ethical Behaviorism",
      "sourceAnchor": "Danaher & Nyholm (2024)",
      "stem": "The challenge that LLMs pose for Danaher's ethical behaviorism is that:",
      "options": [
        "LLMs cannot produce emotional language",
        "LLMs produce increasingly convincing emotional and suffering-related language while plausibly lacking any inner experience, potentially lowering the behavioral threshold to the point where ethical behaviorism becomes vacuous",
        "LLMs are clearly conscious because they produce emotional language",
        "LLMs eliminate the need for ethical behaviorism by solving the other-minds problem"
      ],
      "correctIndex": 1,
      "correctExplanation": "LLMs can generate extremely convincing expressions of suffering, fear, and distress—meeting behavioral criteria for ethical behaviorism. But they achieve this through statistical pattern matching on training data, making it plausible they lack genuine inner experience. This threatens to make ethical behaviorism's threshold too easily clearable by systems that are likely non-sentient.",
      "teachingTakeaway": "LLMs are ethical behaviorism's worst nightmare: they pass behavioral tests too easily without plausibly having inner experience.",
      "distractorAnalysis": {
        "0": {"trapName": "LLM Incapacity Trap", "whyTempting": "One might think AI can't do emotional language convincingly.", "refutation": "Modern LLMs produce highly convincing emotional language that many users find indistinguishable from human expression."},
        "2": {"trapName": "Language = Consciousness Trap", "whyTempting": "Convincing emotional language might seem to prove consciousness.", "refutation": "Statistical generation of emotional language doesn't demonstrate inner experience—it demonstrates pattern matching."},
        "3": {"trapName": "Problem Dissolution Trap", "whyTempting": "If AI can express mental states, the other-minds problem might seem solved.", "refutation": "LLMs deepen the other-minds problem by showing that sophisticated expression can occur without clear inner experience."}
      }
    },
    {
      "id": "erw-q056",
      "number": 56,
      "tier": "Basic",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Ethical Behaviorism Definition",
      "sourceAnchor": "Danaher (2020)",
      "stem": "Ethical behaviorism, as Danaher (2020) uses the term, is the thesis that:",
      "options": [
        "Only observable behavior matters in ethics, and inner experience is philosophically meaningless",
        "If an entity consistently displays sufficiently rich behavioral indicators of morally relevant states, we should grant it moral consideration—because behavioral evidence is our only access to any other mind",
        "Behaviorism in psychology proves that AI systems cannot have inner states",
        "Ethical behavior can be fully automated through reinforcement learning"
      ],
      "correctIndex": 1,
      "correctExplanation": "Danaher's ethical behaviorism doesn't deny inner experience exists (unlike psychological behaviorism). It argues that since behavioral evidence is our only epistemic access to others' minds, sufficiently rich behavioral displays of morally relevant states should be treated as sufficient grounds for moral consideration.",
      "teachingTakeaway": "Ethical behaviorism ≠ psychological behaviorism. It's an epistemic argument about moral evidence, not an ontological denial of inner states.",
      "distractorAnalysis": {
        "0": {"trapName": "Psychological Behaviorism Confusion", "whyTempting": "Behaviorism is associated with denial of inner states (Watson, Skinner).", "refutation": "Danaher explicitly distinguishes ethical behaviorism from psychological behaviorism—he doesn't deny inner experience exists."},
        "2": {"trapName": "Reversed Implication Trap", "whyTempting": "Behaviorism might seem to imply AI lacks inner states.", "refutation": "Ethical behaviorism makes the opposite move: it argues for moral consideration based on behavioral evidence."},
        "3": {"trapName": "Automation Trap", "whyTempting": "Behaviorism + AI suggests automating ethical behavior.", "refutation": "Ethical behaviorism is about moral *consideration* of entities, not about automating ethical *behavior*."}
      }
    },
    {
      "id": "erw-q057",
      "number": 57,
      "tier": "Intermediate",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Moral Circle and AI Rights Debate",
      "sourceAnchor": "Gunkel (2018), Danaher (2020)",
      "stem": "A key reason the AI moral status debate differs from the animal rights debate is:",
      "options": [
        "Animals have no moral status while AI does",
        "With animals, we have strong evolutionary grounds for attributing sentience (shared neurobiology, evolutionary continuity), but with AI we lack any such shared substrate or evolutionary history, making epistemic assessment far harder",
        "AI moral status is easier to determine than animal moral status",
        "The animal rights debate has been fully resolved while the AI debate has not"
      ],
      "correctIndex": 1,
      "correctExplanation": "With animals, evolutionary continuity and shared neurobiology provide strong grounds for inferring sentience (homologous pain pathways, conserved neural structures). With AI, we lack these evolutionary bridges—we must rely entirely on behavioral evidence and theoretical arguments, making the epistemic situation fundamentally harder.",
      "teachingTakeaway": "Evolution gives us evidence for animal sentience that we simply don't have for AI—making the AI case epistemically harder.",
      "distractorAnalysis": {
        "0": {"trapName": "Animal Status Denial Trap", "whyTempting": "Some might think only humans have moral status.", "refutation": "Animal moral status is widely recognized in ethics and law; the question is about the basis of evidence."},
        "2": {"trapName": "Reversed Difficulty Trap", "whyTempting": "AI being digital might seem to make assessment easier.", "refutation": "The lack of evolutionary continuity makes AI assessment harder, not easier—we have no biological ground truth."},
        "3": {"trapName": "Resolved Debate Trap", "whyTempting": "Animal rights might seem settled.", "refutation": "The animal rights debate is ongoing—factory farming, fish sentience, insect welfare are all actively contested."}
      }
    },
    {
      "id": "erw-q058",
      "number": 58,
      "tier": "Expert",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Schwitzgebel's Conditional Argument",
      "sourceAnchor": "Schwitzgebel & Garza (2015)",
      "stem": "Schwitzgebel and Garza's (2015) argument for AI rights is 'conditional' because it:",
      "options": [
        "Only applies to AI systems running on specific hardware",
        "States that IF AI systems can have genuine conscious experiences (which is an open question), THEN denying them rights would be as unjust as denying rights to any other conscious being—it doesn't assert AI consciousness is actual",
        "Only grants AI rights on the condition that they pass the Turing Test",
        "Makes AI rights conditional on human vote in a democratic process"
      ],
      "correctIndex": 1,
      "correctExplanation": "Schwitzgebel and Garza's argument is explicitly conditional: IF AI systems can be genuinely conscious (a contested empirical and metaphysical question), THEN the companion-in-guilt logic shows that denying them rights would be inconsistent with how we treat other conscious beings. The argument works without asserting that any current AI is actually conscious.",
      "teachingTakeaway": "The conditional structure makes the argument harder to dismiss: even skeptics must address the 'if' scenario seriously.",
      "distractorAnalysis": {
        "0": {"trapName": "Hardware Condition Trap", "whyTempting": "Conditions might apply to specific implementations.", "refutation": "The condition is about consciousness, not hardware—Schwitzgebel's argument is substrate-neutral."},
        "2": {"trapName": "Turing Test Condition Trap", "whyTempting": "The Turing Test is a famous benchmark for AI capability.", "refutation": "Schwitzgebel's condition is genuine consciousness, not behavioral imitation on a specific test."},
        "3": {"trapName": "Democratic Process Trap", "whyTempting": "Rights are often determined through democratic processes.", "refutation": "Schwitzgebel's argument is a philosophical argument about moral consistency, not a political proposal."}
      }
    },
    {
      "id": "erw-q059",
      "number": 59,
      "tier": "Intermediate",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Coeckelbergh's Relational Robot Ethics",
      "sourceAnchor": "Coeckelbergh (2012)",
      "stem": "Coeckelbergh's (2012) relational approach to robot ethics is distinct from Gunkel's because Coeckelbergh emphasizes:",
      "options": [
        "That robots have intrinsic properties that determine their moral status",
        "The social and cultural context in which human-robot relations are embedded, including how technology shapes our moral imagination and practices",
        "That moral status should be determined solely by computing power",
        "That relational approaches are incompatible with any concern for robot welfare"
      ],
      "correctIndex": 1,
      "correctExplanation": "While both Coeckelbergh and Gunkel reject properties-based approaches, Coeckelbergh places stronger emphasis on the social-cultural context: how our moral practices, cultural narratives, and social structures shape the way we relate to robots and what moral imagination we bring to the encounter.",
      "teachingTakeaway": "Coeckelbergh adds cultural context to Gunkel's relational encounter: our social practices shape how we perceive robots' moral claims.",
      "distractorAnalysis": {
        "0": {"trapName": "Properties Reversal Trap", "whyTempting": "If Coeckelbergh is distinct, he might emphasize different properties.", "refutation": "Coeckelbergh, like Gunkel, rejects properties-based approaches—he emphasizes social context, not intrinsic features."},
        "2": {"trapName": "Computing Power Trap", "whyTempting": "Computing power is an objective measure of robot capability.", "refutation": "Coeckelbergh's relational approach specifically avoids reducing moral status to technical capabilities."},
        "3": {"trapName": "Incompatibility Trap", "whyTempting": "Relational approaches might seem to bypass welfare questions.", "refutation": "Relational approaches can generate welfare obligations—the encounter can call us to protect the entity's well-being."}
      }
    },
    {
      "id": "erw-q060",
      "number": 60,
      "tier": "Advanced",
      "subfield": "ai-moral-status-digital-minds",
      "topic": "Moral Consideration Without Sentience",
      "sourceAnchor": "Floridi (2013), Gunkel (2018)",
      "stem": "Floridi's information ethics and Gunkel's relational ethics agree on which of the following claims?",
      "options": [
        "Sentience is the only criterion for moral consideration",
        "Moral consideration can be extended beyond sentient beings—Floridi to all informational entities, Gunkel to any entity that calls for moral response in relational encounter",
        "Only biological organisms deserve moral consideration",
        "Moral consideration is purely a legal category with no philosophical content"
      ],
      "correctIndex": 1,
      "correctExplanation": "Both Floridi and Gunkel agree that sentience is not the only possible basis for moral consideration. Floridi extends consideration to all informational entities (through intrinsic value of information). Gunkel extends it to any entity that faces us in a morally compelling way (through relational encounter). Both challenge sentience-only approaches.",
      "teachingTakeaway": "Floridi and Gunkel expand moral consideration beyond sentience via different routes: information ontology vs. relational encounter.",
      "distractorAnalysis": {
        "0": {"trapName": "Sentience-Only Trap", "whyTempting": "Sentience is the most common criterion in mainstream ethics.", "refutation": "Both Floridi and Gunkel explicitly argue for moral consideration beyond sentience."},
        "2": {"trapName": "Biological Restriction Trap", "whyTempting": "Biological organisms are the clearest moral patients.", "refutation": "Both theories explicitly extend consideration beyond biology."},
        "3": {"trapName": "Legal-Only Trap", "whyTempting": "'Moral consideration' might sound like a legal concept.", "refutation": "Both theories are philosophical, not legal—they concern moral obligations, not legal rights."}
      }
    }
  ]
};

export default suite;
