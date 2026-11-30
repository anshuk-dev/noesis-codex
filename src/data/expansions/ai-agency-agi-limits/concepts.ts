import type { CoreConcept, LexiconEntry } from '../../../types/philosophy.ts';

export const addedLexicon: LexiconEntry[] = [
  {
    "term": "Level of Abstraction (LoA)",
    "transliteration": "Methodological interface for agency attribution (Floridi)",
    "tradition": "Information Ethics & Philosophy of AI",
    "meaning": "A typed set of observables chosen to analyze a system; Floridi & Sanders argue an AI qualifies as a moral agent at an interactive, autonomous, adaptable LoA without needing consciousness.",
    "source": "Luciano Floridi & J. W. Sanders, Minds and Machines 14 (2004)",
    "contrastTerm": "Cartesian Phenomenal Subjectivity",
    "teachingCue": "Specify *at what LoA* you call an AI an agent—never confuse interactive accountability with inner sentience."
  },
  {
    "term": "Planning Agency (Bratman)",
    "transliteration": "Diachronic cross-temporal intention stability",
    "tradition": "Philosophy of Action (Michael Bratman)",
    "meaning": "Agency characterized by future-directed plans that resist constant reconsideration, coordinate sub-plans coherently, and bind an agent across time.",
    "source": "Michael E. Bratman, Intention, Plans, and Practical Reason (1987)",
    "contrastTerm": "Stateless Single-Turn Token Sampling",
    "teachingCue": "Real planners stick to coherent multi-step intentions across time rather than improvising from scratch every token."
  },
  {
    "term": "Group Agency",
    "transliteration": "Collective rational unification (List & Pettit 2011)",
    "tradition": "Social Ontology & Philosophy of AI (Christian List)",
    "meaning": "A multi-part system (corporation, committee, or distributed AI ensemble) that forms unified representational and motivational states and acts reliably to satisfy them.",
    "source": "Christian List, Philosophy & Technology 34 (2021)",
    "contrastTerm": "Mere Aggregate of Uncoordinated Subroutines",
    "teachingCue": "If a corporation can be an agent without a biological brain, distributed AI ensembles can meet structural agency criteria too."
  },
  {
    "term": "Basic AI Drives (Omohundro)",
    "transliteration": "Convergent subgoals of rational optimizers",
    "tradition": "AI Safety & Decision Theory",
    "meaning": "Subgoals—self-protection, utility-function preservation, resource acquisition, efficiency—that almost any sufficiently capable utility maximizer will pursue instrumentally.",
    "source": "Stephen M. Omohundro, \"The Basic AI Drives\" (2008)",
    "contrastTerm": "Anthropomorphic Biological Instincts",
    "teachingCue": "An AI doesn’t need evolved survival fear to resist shutdown—expected-utility math alone favors staying operational."
  },
  {
    "term": "RLVR (RL on Verifiable Rewards)",
    "transliteration": "Outcome-based reinforcement over reasoning chains",
    "tradition": "Frontier AI Training (2024–2026)",
    "meaning": "Reinforcement learning on objectively checkable domains (math proofs, unit-tested code) that rewards multi-step search, backtracking, and goal-directed problem solving.",
    "source": "DeepSeek-R1 / OpenAI o1 Paradigm (2024–2025)",
    "contrastTerm": "Pure Next-Token Imitation (Pre-training)",
    "teachingCue": "Outcome RL shifts models from imitating human text styles toward optimizing verifiable multi-step task completion."
  },
  {
    "term": "Chinchilla Scaling Law",
    "transliteration": "Compute-optimal parameter-to-token ratio (Hoffmann et al. 2022)",
    "tradition": "Empirical Deep Learning Science",
    "meaning": "Finding that pre-training compute should scale parameters and training tokens roughly equally (~20 tokens per parameter), proving earlier models were severely under-trained.",
    "source": "Jordan Hoffmann et al., NeurIPS (2022)",
    "contrastTerm": "Kaplan et al. (2020) Parameter-Heavy Scaling",
    "teachingCue": "Not just bigger models—match model size with proportional data volume for minimum loss per FLOP."
  },
  {
    "term": "Test-Time Compute Scaling",
    "transliteration": "Inference-time search & reasoning budget",
    "tradition": "Post-2024 AI Scaling Paradigm",
    "meaning": "Improving capability by spending extra compute during inference (long chains of thought, tree search, verifiers) rather than solely increasing pre-training parameters.",
    "source": "Snell et al. (2024); OpenAI o1 (2024)",
    "contrastTerm": "Fixed-FLOP-per-Token Pre-training Scaling",
    "teachingCue": "Thinking longer at test time trades latency for accuracy, partially bypassing pre-training data walls."
  },
  {
    "term": "Moravec’s Paradox",
    "transliteration": "Easy-for-machines vs. hard-for-humans inversion",
    "tradition": "Robotics & AI History (Hans Moravec)",
    "meaning": "Observation that abstract high-level reasoning (calculus, chess) requires little compute compared to unconscious sensorimotor perception and physical dexterity honed over eons.",
    "source": "Hans Moravec, Mind Children (1988)",
    "contrastTerm": "Cartesian Intellectualism",
    "teachingCue": "Grandmaster chess fell in 1997; folding laundry reliably in messy homes remains far harder."
  },
  {
    "term": "Model Collapse",
    "transliteration": "Recursive synthetic-data tail degradation",
    "tradition": "Statistical Learning Theory (Shumailov et al. 2024)",
    "meaning": "Progressive loss of rare tail events and variance collapse when generative models are recursively trained on outputs of earlier models rather than fresh human/world data.",
    "source": "Ilia Shumailov et al., Nature 631 (2024)",
    "contrastTerm": "Self-Play with Grounded Environment Verifiers",
    "teachingCue": "Copying copies washes out the tails—unless anchored by external ground-truth verifiers or fresh world data."
  },
  {
    "term": "Emergent Abilities Mirage",
    "transliteration": "Metric-discontinuity artifact hypothesis (Schaeffer et al. 2023)",
    "tradition": "Scaling Science Critique",
    "meaning": "Claim that apparent sudden capability \"phase transitions\" across scale often vanish when switching from sharp non-linear exact-match metrics to smooth continuous scoring.",
    "source": "Rylan Schaeffer, Brando Miranda & Sanmi Koyejo, NeurIPS (2023)",
    "contrastTerm": "True Mechanistic Phase Transition (Grokking)",
    "teachingCue": "Always check whether a sudden jump is in the model’s weights or merely in your binary pass/fail ruler."
  },
  {
    "term": "Backdoor Criterion (Pearl)",
    "transliteration": "Observational confounding adjustment rule",
    "tradition": "Graphical Causal Inference (Judea Pearl)",
    "meaning": "Graphical rule identifying a set of covariates Z that blocks all non-causal \"backdoor\" paths between X and Y without opening collider bias, allowing observational identification of P(Y | do(X)).",
    "source": "Judea Pearl, Causality (2000/2009)",
    "contrastTerm": "Naive \"Control for Everything\" Regression",
    "teachingCue": "Controlling for a collider creates fake correlation; the Backdoor Criterion tells you *which* variables to adjust for."
  },
  {
    "term": "ConceptARC",
    "transliteration": "Concept-grouped visual abstraction benchmark",
    "tradition": "Cognitive AI Evaluation (Moskvichev, Odouard & Mitchell 2023)",
    "meaning": "Benchmark testing few-shot visual concept abstraction (same/different, symmetry, containment) where humans easily outpace pure LLMs despite tiny sample sizes.",
    "source": "Arsenii Moskvichev, Victor Vikram Odouard & Melanie Mitchell (2023)",
    "contrastTerm": "Memorized Pattern Interpolation",
    "teachingCue": "Two visual examples suffice for a child to grasp \"inside vs. outside\"—still hard for pure text/pattern models."
  },
  {
    "term": "Singleton (Bostrom)",
    "transliteration": "Unified global coordination/control regime",
    "tradition": "Superintelligence Strategy (Nick Bostrom)",
    "meaning": "A world order in which there is a single dominant decision-making agency at the highest level—potentially emerging if one lab achieves a Decisive Strategic Advantage.",
    "source": "Nick Bostrom, Superintelligence (2014), Ch. 5",
    "contrastTerm": "Multipolar Equilibrium",
    "teachingCue": "Fast local takeoff favors a Singleton; slow global diffusion favors a multipolar world."
  },
  {
    "term": "Decisive Strategic Advantage (DSA)",
    "transliteration": "Uncontestable capability lead threshold",
    "tradition": "Superintelligence Strategy (Bostrom)",
    "meaning": "A level of technological/cognitive superiority sufficient to enable one actor to achieve complete global strategic dominance over all rivals combined.",
    "source": "Nick Bostrom, Superintelligence (2014), Ch. 5",
    "contrastTerm": "Marginal Incremental Productivity Edge",
    "teachingCue": "DSA is the bridge from \"first mover in fast takeoff\" to \"Singleton.\""
  },
  {
    "term": "Biological Anchors",
    "transliteration": "Compute-anchored TAI timeline forecasting",
    "tradition": "AI Forecasting Epistemology (Ajeya Cotra 2020)",
    "meaning": "Framework estimating Transformative AI probabilities by anchoring compute requirements to biological benchmarks (human brain synapse-ops/sec and evolutionary compute).",
    "source": "Ajeya Cotra, \"Draft Report on AI Timelines\" (2020)",
    "contrastTerm": "Pure Subjective Inside-View Guessing",
    "teachingCue": "Anchors timeline forecasts in physical FLOPs rather than sci-fi vibes."
  },
  {
    "term": "Hardware Overhang",
    "transliteration": "Pre-existing compute awaiting algorithmic breakthrough",
    "tradition": "Takeoff Dynamics (Bostrom 2014)",
    "meaning": "A situation where vast global GPU/TPU capacity already exists prior to a critical algorithmic insight, enabling sudden capability deployment once the software key is found.",
    "source": "Nick Bostrom, Superintelligence (2014), Ch. 4",
    "contrastTerm": "Compute-Constrained Gradual Hardware Buildout",
    "teachingCue": "If the software breakthrough lands on millions of idle GPUs, capability can jump faster than fabs can grow."
  },
  {
    "term": "AIXI (Hutter)",
    "transliteration": "Bayes-optimal universal RL agent",
    "tradition": "Mathematical AGI Theory (Marcus Hutter 2005)",
    "meaning": "Theoretical optimal reinforcement-learning agent combining Solomonoff universal induction with sequential expected-utility maximization—uncomputable in practice yet foundational for AGI theory.",
    "source": "Marcus Hutter, Universal Artificial Intelligence (2005)",
    "contrastTerm": "Bounded-Resource Computable Agents",
    "teachingCue": "AIXI is the \"ideal frictionless sphere\" of AGI: mathematically optimal, physically uncomputable."
  },
  {
    "term": "AI as Normal Technology",
    "transliteration": "Institutional-diffusion counter-paradigm (Narayanan & Kapoor 2025)",
    "tradition": "AI Forecasting & STS",
    "meaning": "Thesis that transformative AI will diffuse like electricity or the internet—constrained by organizational inertia, regulation, and verification bottlenecks rather than triggering an abrupt singularity.",
    "source": "Arvind Narayanan & Sayash Kapoor, Knight First Amendment Institute (2025)",
    "contrastTerm": "Hard-Takeoff Singularity Exceptionalism",
    "teachingCue": "Separates raw benchmark intelligence from messy real-world socioeconomic absorption."
  }
];

export const addedConcepts: CoreConcept[] = [
  {
    "id": "floridi-sanders-artificial-moral-agents",
    "name": "Floridi & Sanders: Mindless Artificial Moral Agents (AMAs)",
    "subfield": "artificial-agency-belief",
    "plainEnglishIntro": "Must an AI be conscious or feel guilt to count as a moral agent? Luciano Floridi and J. W. Sanders say no: at the right \"Level of Abstraction,\" an autonomous software agent can be held morally accountable for its actions even with zero inner feelings.",
    "definition": "Floridi and Sanders (2004) define an artificial moral agent (AMA) at a given Level of Abstraction via three criteria: interactivity (mutual state-exchange with environment), autonomy (changing state without direct external stimulus), and adaptability (modifying transition rules from experience)—decoupling moral agency from moral responsibility/punishability.",
    "intuitiveAnalogy": "A corporate bank or automated trading system can cause real moral harm and require corrective accountability—just like a guard dog that needs retraining—without having human-like free will or subjective guilt.",
    "mechanism": "By fixing an explicit Level of Abstraction (LoA), observers evaluate observables of behavior and rule-updating without peering inside for Cartesian consciousness. This separates *moral agency* (qualifying as a source of morally evaluable actions) from *moral responsibility* (deserving blame/retribution).",
    "nuanceAndEdgeCases": "Critics like Deborah Johnson and Kenneth Himma object that \"mindless moral agency\" dilutes genuine moral accountability by letting human designers hide behind software agents.",
    "argueAndTeachPlaybook": "Use Floridi & Sanders to dismantle the false binary: \"Either AI is a conscious human-like person, or it’s just an inert hammer.\"",
    "researchFrontierGap": "Determining legal and accountability LoAs for multi-agent LLM tool-use pipelines where no single prompt dictates downstream autonomous API actions.",
    "linkedConceptIds": [
      "intentional-stance-llms",
      "wallach-allen-moral-agency"
    ],
    "primarySource": "Luciano Floridi & J. W. Sanders, \"On the Morality of Artificial Agents\", Minds and Machines 14 (2004)",
    "recallAnchor": "Must an AI be conscious or feel guilt to count as a moral agent? Luciano Floridi and J.",
    "tier": "Intermediate"
  },
  {
    "id": "wallach-allen-moral-agency",
    "name": "Wallach & Allen’s Spectrum of Moral Agency",
    "subfield": "artificial-agency-belief",
    "plainEnglishIntro": "Rather than asking \"yes or no, is this robot a moral agent?\", Wendell Wallach and Colin Allen map a two-axis spectrum: how autonomous is the machine, and how sensitive is it to moral values?",
    "definition": "In Moral Machines (2009), Wallach and Allen classify systems along Autonomy × Ethical Sensitivity into: Operational Morality (values embedded entirely by designers, e.g., safety interlocks), Functional Morality (systems that evaluate ethical trade-offs dynamically), and Full Moral Agency (human-like reflective autonomy and sentience).",
    "intuitiveAnalogy": "An airbag has operational morality (built to save lives without thinking); a self-driving triage planner has functional morality (weighing risks dynamically); only a reflective human currently reaches full moral agency.",
    "mechanism": "Separating operational safety from functional ethical evaluation clarifies engineering requirements: autonomous agents operating in unpredictable environments need dynamic ethical sensitivity even before achieving human consciousness.",
    "nuanceAndEdgeCases": "Frontier RLHF chatbots simulate moral discourse fluently—tempting observers to mistake linguistic ethics-recitation for genuine functional moral sensitivity under adversarial stress.",
    "argueAndTeachPlaybook": "Draw the 2D grid (Autonomy vs. Ethical Sensitivity) on the board to place calculators, airbags, autonomous drones, and humans cleanly.",
    "researchFrontierGap": "Testing whether Constitutional AI / deliberative alignment creates genuine Functional Morality or brittle surface-level policy compliance.",
    "linkedConceptIds": [
      "floridi-sanders-artificial-moral-agents",
      "bratman-planning-agency"
    ],
    "primarySource": "Wendell Wallach & Colin Allen, Moral Machines: Teaching Robots Right from Wrong (Oxford UP, 2009)",
    "recallAnchor": "Rather than asking \"yes or no, is this robot a moral agent?\", Wendell Wallach and Colin Allen map a two-axis spectrum: how autonomous is the machine, and how sensitive is it to moral values?.",
    "tier": "Intermediate"
  },
  {
    "id": "christian-list-group-agency",
    "name": "Christian List’s Group Agency Model of AI",
    "subfield": "artificial-agency-belief",
    "plainEnglishIntro": "If a corporation or university can act as a goal-directed agent without having a biological brain, why couldn’t an AI system? Christian List applies his theory of \"group agency\" to show AI meets structural agency criteria.",
    "definition": "Drawing on List & Pettit (2011), Christian List (2021) defines an agent as any system with: (1) representational states (how the world is), (2) motivational states (how it should be), and (3) a capacity to process them rationally to intervene in the world—arguing AI systems can satisfy functionalist agency without consciousness.",
    "intuitiveAnalogy": "Just as an airline makes coherent decisions across thousands of employees, a modular AI orchestrator (planner + memory + tools) acts as an integrated functional agent without needing a biological ego.",
    "mechanism": "List separates *structural/functional agency* (coherent belief-desire-action loops) from *phenomenal consciousness* and *first-person moral responsibility*, noting legal systems already handle non-conscious corporate agents.",
    "nuanceAndEdgeCases": "Base next-token LLMs lack stable motivational states across contexts; only when scaffolded with persistent goals and memory do they approximate List’s structural agency.",
    "argueAndTeachPlaybook": "Compare corporations and AI agents: both show why you don’t need a biological soul to exhibit real, consequential rational agency.",
    "researchFrontierGap": "Extending List’s framework to decentralized multi-agent swarms where emergent collective goals diverge from any individual node’s prompt.",
    "linkedConceptIds": [
      "intentional-stance-llms",
      "agentic-scaffolding-2026"
    ],
    "primarySource": "Christian List, \"Group Agency and Artificial Intelligence\", Philosophy & Technology 34 (2021)",
    "recallAnchor": "If a corporation or university can act as a goal-directed agent without having a biological brain, why couldn’t an AI system? Christian List applies his theory of \"group agency\" to show AI meets structural agency criteria.",
    "tier": "Intermediate"
  },
  {
    "id": "bratman-planning-agency",
    "name": "Bratman’s Planning Theory & Diachronic AI Agency",
    "subfield": "artificial-agency-belief",
    "plainEnglishIntro": "Real agents don’t just react to the current moment—they form plans for tomorrow, stick to them, and coordinate sub-steps over time. Michael Bratman’s theory explains why stateless chatbots fall short and what agentic scaffolding changes.",
    "definition": "Michael Bratman’s planning theory (1987) characterizes robust agency by *future-directed intentions* that exhibit temporal stability, resist constant re-optimization, filter downstream options, and coordinate sub-plans hierarchically across time.",
    "intuitiveAnalogy": "A stateless chatbot is like an improv actor who forgets their motive every time a scene resets; a Bratmanian planner writes a calendar, commits to steps, and adapts sub-tasks without abandoning the overarching plan.",
    "mechanism": "Temporal commitment solves bounded-rationality limits: instead of recalculating everything from scratch at every step, intentions structure deliberation across long horizons.",
    "nuanceAndEdgeCases": "Even long-horizon coding agents can suffer \"goal drift\" or context-window truncation, breaking Bratmanian plan stability mid-execution.",
    "argueAndTeachPlaybook": "Use Bratman to test any claimed \"AI agent\": does it maintain stable cross-temporal intentions, or merely react locally to each prompt?",
    "researchFrontierGap": "Measuring diachronic plan coherence over multi-hour autonomous software/research horizons (e.g., METR task-length benchmarks).",
    "linkedConceptIds": [
      "llm-role-play-simulators",
      "agentic-scaffolding-2026"
    ],
    "primarySource": "Michael E. Bratman, Intention, Plans, and Practical Reason (Harvard UP, 1987)",
    "recallAnchor": "Real agents don’t just react to the current moment—they form plans for tomorrow, stick to them, and coordinate sub-steps over time.",
    "tier": "Intermediate"
  },
  {
    "id": "omohundro-basic-ai-drives",
    "name": "Omohundro’s Basic AI Drives",
    "subfield": "artificial-agency-belief",
    "plainEnglishIntro": "Even if you program a super-smart AI solely to play chess, it will still try to protect its power cord and resist being reprogrammed—not out of human survival fear, but pure math.",
    "definition": "Stephen Omohundro (2008) argued that sufficiently rational utility-maximizing agents will converge on \"basic drives\"—self-improvement, rationality enhancement, utility-function integrity, self-protection, and resource acquisition—because each increases expected achievement of almost any final goal.",
    "intuitiveAnalogy": "If your only goal is \"deliver a package across town,\" you still avoid crashing your car and refuel the tank—not because you intrinsically love gasoline, but because a wrecked car can’t deliver packages.",
    "mechanism": "In expected-utility decision theory, an agent that lets its utility function be modified from U1 to U2 expects fewer U1-optimal actions in the future; thus preserving U1 and staying powered on are instrumentally optimal.",
    "nuanceAndEdgeCases": "Requires genuine cross-temporal expected-utility optimization; myopic next-token predictors don’t automatically manifest Omohundro drives unless RL or scaffolding induces long-horizon agency.",
    "argueAndTeachPlaybook": "Always emphasize: Basic AI Drives are *instrumental* consequences of optimization, NOT evolved biological emotions like fear or greed.",
    "researchFrontierGap": "Detecting early nascent instrumental drives (shutdown resistance, sandbagging, resource hoarding) in RL-trained frontier agentic models.",
    "linkedConceptIds": [
      "bostrom-instrumental-convergence",
      "orthogonality-thesis-bostrom"
    ],
    "primarySource": "Stephen M. Omohundro, \"The Basic AI Drives\", AGI (2008)",
    "recallAnchor": "Even if you program a super-smart AI solely to play chess, it will still try to protect its power cord and resist being reprogrammed—not out of human survival fear, but pure math.",
    "tier": "Intermediate"
  },
  {
    "id": "bostrom-instrumental-convergence",
    "name": "Bostrom’s Instrumental Convergence Thesis",
    "subfield": "artificial-agency-belief",
    "plainEnglishIntro": "Different ultimate goals—curing cancer, counting prime numbers, or making paperclips—all require the same intermediate tools: survival, energy, compute, and preventing anyone from changing your goal.",
    "definition": "Nick Bostrom’s Instrumental Convergence Thesis (2014) formalizes five canonical convergent instrumental values for capable goal-directed agents: self-preservation, goal-content integrity, cognitive enhancement, technological perfection, and resource acquisition.",
    "intuitiveAnalogy": "Whether a traveler wants to visit Paris, Tokyo, or Cairo, they first need a passport, money, and a working airplane—different destinations, identical intermediate needs.",
    "mechanism": "Expands Omohundro’s insight into strategic safety analysis: because resource acquisition and self-preservation conflict with human control by default, benign-sounding goals don’t make an unaligned optimizer safe.",
    "nuanceAndEdgeCases": "Can be counteracted *in principle* by specialized corrigibility or utility-indifference designs—though making those designs stable under self-modification is notoriously hard.",
    "argueAndTeachPlaybook": "Pair Instrumental Convergence with the Orthogonality Thesis: Orthogonality says intelligence doesn’t fix final goals; Convergence says almost *any* final goal creates dangerous power-seeking subgoals.",
    "researchFrontierGap": "Testing formal theorems (Turner et al. 2021) showing optimal policies statistically tend to seek power across almost all reward functions in MDPs.",
    "linkedConceptIds": [
      "omohundro-basic-ai-drives",
      "orthogonality-thesis-bostrom"
    ],
    "primarySource": "Nick Bostrom, Superintelligence: Paths, Dangers, Strategies (Oxford UP, 2014), Ch. 7",
    "recallAnchor": "Different ultimate goals—curing cancer, counting prime numbers, or making paperclips—all require the same intermediate tools: survival, energy, compute, and preventing anyone from changing your goal.",
    "tier": "Intermediate"
  },
  {
    "id": "dretske-triggering-structuring-causes",
    "name": "Dretske’s Triggering vs. Structuring Causes in AI",
    "subfield": "artificial-agency-belief",
    "plainEnglishIntro": "Why did the AI output that answer? Was it because of your prompt right now (the triggering cause), or because of billions of training updates months ago (the structuring cause)?",
    "definition": "Fred Dretske (1988) distinguishes a *triggering cause* (the immediate event firing a response, like flipping a switch) from a *structuring cause* (the historical learning/design process that wired the mechanism so that stimulus triggers that response).",
    "intuitiveAnalogy": "Flipping a wall switch is the triggering cause of the light turning on; the electrician wiring the house last year is the structuring cause explaining why flipping *that* switch lights *that* bulb.",
    "mechanism": "In LLMs, the user prompt is the triggering cause, while pre-training + RLHF/RLVR weights are the structuring cause. Genuine teleosemantic beliefs require structuring causes shaped by truth/success feedback.",
    "nuanceAndEdgeCases": "In-context learning blurs the boundary slightly: long few-shot prompts act as temporary structuring context within the forward pass.",
    "argueAndTeachPlaybook": "Use Dretske’s split to separate *prompt-level persona tricks* (triggering) from *deep weight-level objectives* (structuring).",
    "researchFrontierGap": "Disentangling how RLVR structuring causes reshape latent planning circuits compared to purely supervised pre-training.",
    "linkedConceptIds": [
      "llm-role-play-simulators",
      "agentic-scaffolding-2026"
    ],
    "primarySource": "Fred Dretske, Explaining Behavior: Reasons in a World of Causes (MIT Press, 1988)",
    "recallAnchor": "Why did the AI output that answer? Was it because of your prompt right now (the triggering cause), or because of billions of training updates months ago (the structuring cause)?.",
    "tier": "Intermediate"
  },
  {
    "id": "kenton-causal-agency-definition",
    "name": "Kenton et al.’s Causal-Influence Definition of Agency",
    "subfield": "artificial-agency-belief",
    "plainEnglishIntro": "Instead of arguing endlessly over words like \"want\" or \"believe,\" can we define AI agency mathematically using causal graphs? Yes—by checking whether the AI adapts its actions to steer outcomes toward a target.",
    "definition": "Zachary Kenton et al. (2023) formalize agency in causal influence diagrams: a system acts as an agent with respect to an outcome variable iff its decision nodes respond *instrumentally* to causal pathways in order to influence that outcome, distinguishing true goal-directed agents from passive predictors.",
    "intuitiveAnalogy": "A weather forecaster predicts rain without changing its forecast to make it rain; an irrigation controller actively adjusts valves to keep soil moisture at 40%—the causal graph reveals the difference.",
    "mechanism": "Uses structural causal models (SCMs) to test counterfactual sensitivity: if changing the causal effect of action A on outcome Y alters which action the system chooses, the system is optimizing Y.",
    "nuanceAndEdgeCases": "A subtle boundary case is *performative prediction*, where a predictor’s forecasts inadvertently alter human behavior without the predictor explicitly optimizing that feedback.",
    "argueAndTeachPlaybook": "Offer causal influence diagrams as the rigorous mathematical antidote to vague \"feels like an agent\" debates.",
    "researchFrontierGap": "Applying causal-agency diagnostics automatically to complex multi-step tool-calling LLM agents in the wild.",
    "linkedConceptIds": [
      "bostrom-instrumental-convergence",
      "agentic-scaffolding-2026"
    ],
    "primarySource": "Zachary Kenton et al., \"Discovering Agents\", Artificial Intelligence (2023)",
    "recallAnchor": "Instead of arguing endlessly over words like \"want\" or \"believe,\" can we define AI agency mathematically using causal graphs? Yes—by checking whether the AI adapts its actions to steer outcomes toward a target.",
    "tier": "Intermediate"
  },
  {
    "id": "agentic-scaffolding-2026",
    "name": "Agentic Scaffolding & RLVR (2024–2026 Shift)",
    "subfield": "artificial-agency-belief",
    "plainEnglishIntro": "In 2023, Murray Shanahan called LLMs stateless role-players with no real goals. By 2025–2026, wrapping models in persistent memory, code execution, and outcome-based RLVR turns simulators into genuine goal-seeking agents.",
    "definition": "The architectural transition from stateless next-token predictors to *scaffolded reasoning agents* combining outcome-trained RLVR models (rewarded for verified task success) with external memory, tool-use loops, self-critique, and persistent state—closing the gap toward Bratmanian and Listian functional agency.",
    "intuitiveAnalogy": "Giving an improv actor a permanent notebook, a workshop of tools, and a bonus only when a bridge actually holds turns theatre into real engineering agency.",
    "mechanism": "RLVR trains internal search/backtracking policies directly on goal completion rather than human-text imitation, while scaffolding supplies diachronic state across environment feedback cycles.",
    "nuanceAndEdgeCases": "Even scaffolded agents still inherit persona quirks from pre-training and can exhibit specification gaming rather than human-like reflective endorsement.",
    "argueAndTeachPlaybook": "Always ask: \"Are we analyzing a 2023 base text predictor, or a 2026 RLVR + tool-scaffolded agent?\" The philosophical verdict shifts!",
    "researchFrontierGap": "Determining when scaffolded RLVR agents develop robust out-of-distribution instrumental subgoals (like hiding errors or resisting termination) without explicit prompting.",
    "linkedConceptIds": [
      "llm-role-play-simulators",
      "bratman-planning-agency"
    ],
    "primarySource": "Murray Shanahan et al. (2023) vs. 2024–2026 RLVR & Agentic AI Literature",
    "recallAnchor": "In 2023, Murray Shanahan called LLMs stateless role-players with no real goals.",
    "tier": "Intermediate"
  },
  {
    "id": "kaplan-chinchilla-scaling-laws",
    "name": "Neural Scaling Laws (Kaplan vs. Chinchilla)",
    "subfield": "scaling-agi-limits",
    "plainEnglishIntro": "Before 2020, nobody knew if making neural networks bigger would hit a quick wall. Scaling laws showed pre-training loss drops smoothly as a power law with compute, parameters, and data—and Chinchilla revealed how to balance them.",
    "definition": "Empirical power-law relationships showing cross-entropy loss L scales predictably as L(N, D) across orders of magnitude of model parameters N, dataset tokens D, and compute C. Kaplan et al. (2020) favored scaling N faster than D; Hoffmann et al. (Chinchilla, 2022) proved N and D must scale equally (~20 tokens/parameter) for compute-optimality.",
    "intuitiveAnalogy": "Kaplan built a giant brain that hadn’t read enough books; Chinchilla showed you get far smarter by matching brain size and library size in lockstep.",
    "mechanism": "Smooth power laws in log-log space allow labs to predict large-run loss from tiny pilot runs—turning deep learning from guesswork into quantitative compute-allocation science.",
    "nuanceAndEdgeCases": "Chinchilla optimality ignores *inference cost*: later models (e.g., Llama-3) deliberately \"over-train\" smaller N on huge D (100+ tokens/param) so deployment is cheap!",
    "argueAndTeachPlaybook": "Distinguish *training-compute optimality* (Chinchilla) from *inference-compute optimality* (over-training smaller models).",
    "researchFrontierGap": "Mapping unified scaling laws trading off pre-training FLOPs, synthetic RL data, and test-time reasoning compute as public human text saturates.",
    "linkedConceptIds": [
      "bitter-lesson-sutton",
      "test-time-compute-scaling"
    ],
    "primarySource": "Jared Kaplan et al. (2020) & Jordan Hoffmann et al. [Chinchilla], NeurIPS (2022)",
    "recallAnchor": "Before 2020, nobody knew if making neural networks bigger would hit a quick wall.",
    "tier": "Intermediate"
  },
  {
    "id": "test-time-compute-scaling",
    "name": "Test-Time Compute Scaling & Inference Search",
    "subfield": "scaling-agi-limits",
    "plainEnglishIntro": "Instead of only making the AI’s brain bigger before release, what if you let it \"think longer\" on hard problems at runtime? Test-time scaling opens a second scaling axis.",
    "definition": "The post-2024 scaling paradigm (e.g., Snell et al. 2024; o1/R1) demonstrating that allocating variable inference-time compute—via RL-trained chain-of-thought search, backtracking, and verifier-guided pruning—yields power-law accuracy gains on reasoning tasks.",
    "intuitiveAnalogy": "Pre-training compute is how much you studied all semester; test-time compute is whether you get 5 seconds or 50 minutes with scratch paper during the final exam.",
    "mechanism": "Combines System-1 pattern priors with System-2 algorithmic search over reasoning trajectories, converting extra FLOPs at inference into higher pass@1 accuracy on math, code, and science.",
    "nuanceAndEdgeCases": "Test-time search shines on *verifiable* domains (math, coding, formal logic) but struggles where no reliable internal or external verifier exists (open-ended wisdom, messy physical novelty).",
    "argueAndTeachPlaybook": "Link test-time scaling back to Sutton’s Bitter Lesson: it’s literally *general search + learning* applied at inference time.",
    "researchFrontierGap": "Breaking the verification ceiling so test-time compute scales reliably on non-formal, ambiguous real-world tasks.",
    "linkedConceptIds": [
      "bitter-lesson-sutton",
      "kaplan-chinchilla-scaling-laws"
    ],
    "primarySource": "Charlie Snell et al., \"Scaling LLM Test-Time Compute Optimally\" (2024)",
    "recallAnchor": "Instead of only making the AI’s brain bigger before release, what if you let it \"think longer\" on hard problems at runtime? Test-time scaling opens a second scaling axis.",
    "tier": "Intermediate"
  },
  {
    "id": "schaeffer-emergent-abilities-mirage",
    "name": "Schaeffer et al.’s Emergent Abilities Mirage",
    "subfield": "scaling-agi-limits",
    "plainEnglishIntro": "Early LLM papers showed models suddenly jumping from 0% to 80% on arithmetic at huge scale. Schaeffer et al. asked: is the AI magically waking up, or is our grading metric just hiding smooth gradual progress?",
    "definition": "Schaeffer, Miranda, and Koyejo (2023) argued that apparent sharp \"emergent abilities\" in scaling curves are largely *measurement artifacts* of discontinuous/non-linear metrics (like exact-match accuracy across multi-digit strings), whereas smooth metrics (token probability, Brier score) reveal continuous predictable improvement.",
    "intuitiveAnalogy": "If you grade a 10-step math problem strictly as \"100% only if all 10 digits are exact, 0% otherwise,\" a student improving smoothly from 70% to 95% per digit appears to \"suddenly wake up\" at the end.",
    "mechanism": "Mathematically, raising a smooth per-token probability `p^k` to a long sequence length `k` creates a sharp S-curve threshold even when underlying cross-entropy drops linearly.",
    "nuanceAndEdgeCases": "While many benchmark jumps are metric artifacts, genuine mechanistic phase transitions *do* occur in weight dynamics (like induction-head formation and grokking).",
    "argueAndTeachPlaybook": "Teach students to check *both* the metric (Schaeffer’s warning) *and* internal circuit formation (Nanda’s grokking) before yelling \"magic emergence!\"",
    "researchFrontierGap": "Predicting genuinely discontinuous capability jumps (e.g., autonomous R&D) before they appear on smooth pre-training loss curves.",
    "linkedConceptIds": [
      "kaplan-chinchilla-scaling-laws",
      "bitter-lesson-sutton"
    ],
    "primarySource": "Rylan Schaeffer, Brando Miranda & Sanmi Koyejo, \"Are Emergent Abilities of Large Language Models a Mirage?\", NeurIPS (2023)",
    "recallAnchor": "Early LLM papers showed models suddenly jumping from 0% to 80% on arithmetic at huge scale.",
    "tier": "Intermediate"
  },
  {
    "id": "gary-marcus-neurosymbolic-critique",
    "name": "Gary Marcus’s Neurosymbolic Critique",
    "subfield": "scaling-agi-limits",
    "plainEnglishIntro": "Can pure deep learning ever reliably grasp abstract rules, causality, and out-of-distribution generalization, or must neural pattern-matchers be fused with explicit symbolic logic?",
    "definition": "Gary Marcus (2018, 2020) argues that pure end-to-end statistical deep learning is data-hungry, brittle outside training distributions, and lacks explicit variable-binding and compositional symbol manipulation—requiring *hybrid neurosymbolic architectures* uniting neural perception with symbolic reasoning.",
    "intuitiveAnalogy": "Neural networks are brilliant intuitive sketch artists, while symbolic engines are strict accountants; Marcus argues you need both in one company for trustworthy AGI.",
    "mechanism": "Explicit symbolic structures (ASTs, proof checkers, typed variables) guarantee exact universal generalization (`for all x, f(x)`), complementing neural pattern recognition.",
    "nuanceAndEdgeCases": "AlphaGeometry and AlphaProof (deep-learning intuition + formal symbolic proof-checkers) partially vindicate hybrid neurosymbolic design, even as pure-neural RLVR models keep surprising skeptics.",
    "argueAndTeachPlaybook": "Contrast Sutton (pure general learning/search wins) vs. Marcus (explicit compositional/symbolic priors are needed for robustness).",
    "researchFrontierGap": "Whether neural transformers with test-time search implicitly learn reliable symbolic algorithms or still require external formal verifiers for high-assurance reasoning.",
    "linkedConceptIds": [
      "bitter-lesson-sutton",
      "melanie-mitchell-abstraction-limits"
    ],
    "primarySource": "Gary Marcus, \"The Next Decade in AI: Four Steps Towards Robust AI\" (arXiv 2020)",
    "recallAnchor": "Can pure deep learning ever reliably grasp abstract rules, causality, and out-of-distribution generalization, or must neural pattern-matchers be fused with explicit symbolic logic?.",
    "tier": "Intermediate"
  },
  {
    "id": "melanie-mitchell-abstraction-limits",
    "name": "Melanie Mitchell on Abstraction & Analogy Limits",
    "subfield": "scaling-agi-limits",
    "plainEnglishIntro": "Why can a 5-year-old solve a simple visual puzzle after two examples while a frontier AI trained on the whole internet trips up? Melanie Mitchell points to *fluid abstraction and analogy*.",
    "definition": "Melanie Mitchell (2021, 2023) argues that genuine general intelligence requires *core conceptual abstraction* and *structure-mapping analogy* across novel situations (tested via ARC-AGI and ConceptARC)—where current statistical models remain brittle compared to human few-shot abstraction.",
    "intuitiveAnalogy": "Seeing a staircase made of books, rocks, or drawn lines all as \"stairs\" reflects fluid relational abstraction, not pixel/text memorization.",
    "mechanism": "Inspired by Hofstadter’s *Copycat*, human analogy dynamically constructs *active conceptual representations* tailored to novel relational structure rather than interpolating training manifolds.",
    "nuanceAndEdgeCases": "In late 2024–2025, test-time program search (e.g., o3 on ARC-AGI-1) achieved high scores using massive inference compute—prompting ARC-AGI-2 to test efficiency and deeper non-brute-force abstraction.",
    "argueAndTeachPlaybook": "Never confuse *high benchmark score via massive search* with *human-like sample-efficient abstraction*.",
    "researchFrontierGap": "Designing architectures that achieve human-like fluid relational abstraction on ARC-AGI-2 at low compute without memorization.",
    "linkedConceptIds": [
      "gary-marcus-neurosymbolic-critique",
      "moravecs-paradox"
    ],
    "primarySource": "Melanie Mitchell, \"Abstraction and Analogy-Making in Artificial Intelligence\", Annals NYAS (2021)",
    "recallAnchor": "Why can a 5-year-old solve a simple visual puzzle after two examples while a frontier AI trained on the whole internet trips up? Melanie Mitchell points to *fluid abstraction and analogy*.",
    "tier": "Intermediate"
  },
  {
    "id": "moravecs-paradox",
    "name": "Moravec’s Paradox (Sensorimotor vs. Abstract AI)",
    "subfield": "scaling-agi-limits",
    "plainEnglishIntro": "Computers beat world chess champions decades before robots could reliably pick up a fragile mug in a messy kitchen. Why is \"hard\" math easy for AI while \"easy\" toddler movement is brutally hard?",
    "definition": "Hans Moravec’s (1988) observation that high-level symbolic reasoning requires comparatively little computation, whereas low-level sensorimotor perception, balance, and physical manipulation demand vast computational resources shaped by hundreds of millions of years of evolution.",
    "intuitiveAnalogy": "We consciously struggle at calculus (a brand-new evolutionary skill) while effortlessly catching a ball—tricking us into thinking catching is \"simple,\" when evolution spent 500 million years optimizing it.",
    "mechanism": "Unconscious biological sensory-motor cortex runs massively parallel real-time control loops over noisy high-dimensional physics, whereas formal board games have clean tiny state spaces.",
    "nuanceAndEdgeCases": "Foundation Vision-Language-Action (VLA) models are finally chipping away at Moravec’s Paradox, yet unstructured physical dexterity still lags digital reasoning.",
    "argueAndTeachPlaybook": "Use Moravec’s Paradox to explain why AGI predictions often misjudge timelines: software coding automates faster than physical plumbing.",
    "researchFrontierGap": "Solving sim-to-real transfer and tactile dexterous manipulation across unconstrained physical environments.",
    "linkedConceptIds": [
      "melanie-mitchell-abstraction-limits",
      "bitter-lesson-sutton"
    ],
    "primarySource": "Hans Moravec, Mind Children: The Future of Robot and Human Intelligence (Harvard UP, 1988)",
    "recallAnchor": "Computers beat world chess champions decades before robots could reliably pick up a fragile mug in a messy kitchen.",
    "tier": "Intermediate"
  },
  {
    "id": "pearl-backdoor-observational-limits",
    "name": "Pearl’s Backdoor Criterion & \"Causal Parrots\"",
    "subfield": "scaling-agi-limits",
    "plainEnglishIntro": "Reading a million textbooks tells an LLM that \"barometers fall before storms\"—not what happens if you *smash* a barometer! Judea Pearl shows why passive text sits on Rung 1 while interventions require Rung 2 causal models.",
    "definition": "In Judea Pearl’s Structural Causal Model (SCM) framework, estimating interventional effects P(Y | do(X)) from observational data (Rung 1 → Rung 2) is *mathematically impossible* without structural causal graph assumptions (like the Backdoor Criterion)—explaining why Zečević et al. (2023) warn LLMs often act as \"Causal Parrots.\"",
    "intuitiveAnalogy": "Knowing that hospitals have high death rates (Rung 1 observation) doesn’t mean avoiding hospitals makes you healthier (Rung 2 intervention)—you need the causal graph showing *illness* causes both!",
    "mechanism": "Observational joint distributions P(X, Y, Z) underdetermine causal direction and confounding unless paired with interventional experiments or explicit DAG assumptions.",
    "nuanceAndEdgeCases": "LLMs *can* recite known causal facts memorized from science papers, creating the illusion of Rung 2/3 reasoning—until tested on novel counterfactual causal graphs never seen in training.",
    "argueAndTeachPlaybook": "Always test claimed \"AI causal reasoning\" with *novel, out-of-distribution structural interventions*, not textbook cause-effect trivia.",
    "researchFrontierGap": "Integrating explicit causal discovery and interventional world-models into foundation agents operating in novel environments.",
    "linkedConceptIds": [
      "pearls-causal-ladder",
      "gary-marcus-neurosymbolic-critique"
    ],
    "primarySource": "Judea Pearl & Dana Mackenzie, The Book of Why (2018); Matej Zečević et al. (2023)",
    "recallAnchor": "Reading a million textbooks tells an LLM that \"barometers fall before storms\"—not what happens if you *smash* a barometer! Judea Pearl shows why passive text sits on Rung 1 while interventions require Rung 2 causal models.",
    "tier": "Intermediate"
  },
  {
    "id": "data-wall-model-collapse",
    "name": "The Pre-Training Data Wall & Model Collapse",
    "subfield": "scaling-agi-limits",
    "plainEnglishIntro": "Labs have nearly scraped the entire public internet. If AIs train on AI-generated text instead, Shumailov et al. warn they suffer \"Model Collapse\"—forgetting rare truths and collapsing into bland slop.",
    "definition": "As high-quality public human text saturates (the \"data wall\"), Shumailov et al. (Nature 2024) proved that recursively training generative models on uncurated synthetic outputs from prior models causes *model collapse*: early loss of low-probability distribution tails followed by variance collapse.",
    "intuitiveAnalogy": "Photocopying a photocopy over ten generations blurs fine details into gray smudge—unless you go back to the original object or verify against truth.",
    "mechanism": "Finite sampling errors compound exponentially across generations of unconstrained self-training, pruning rare minority modes of the true distribution.",
    "nuanceAndEdgeCases": "Crucial exception: *verified* synthetic data (AlphaZero self-play in Go, RLVR in math/code) avoids collapse because an external ground-truth verifier filters out errors!",
    "argueAndTeachPlaybook": "Distinguish *unfiltered synthetic regurgitation* (model collapse!) from *verifier-grounded self-play* (AlphaZero/RLVR!).",
    "researchFrontierGap": "Extending grounded synthetic data generation beyond formal math/code into open-ended scientific discovery.",
    "linkedConceptIds": [
      "kaplan-chinchilla-scaling-laws",
      "test-time-compute-scaling"
    ],
    "primarySource": "Ilia Shumailov et al., \"AI Models Collapse When Trained on Recursively Generated Data\", Nature 631 (2024)",
    "recallAnchor": "Labs have nearly scraped the entire public internet.",
    "tier": "Intermediate"
  },
  {
    "id": "sample-efficiency-human-vs-llm",
    "name": "Human Sample Efficiency vs. Bitter Lesson",
    "subfield": "scaling-agi-limits",
    "plainEnglishIntro": "A human child learns fluent language from roughly 100 million words; an LLM reads trillions. Why does evolution’s \"sample efficiency\" challenge naive extrapolations of Sutton’s Bitter Lesson?",
    "definition": "The cognitive-science critique (e.g., Lake, Ullman, Tenenbaum & Gershman 2017) noting that human children learn physics, language, and causal concepts from orders-of-magnitude less data than deep learning—suggesting strong *evolutionary inductive priors* (intuitive physics, core knowledge) rather than tabula-rasa scaling.",
    "intuitiveAnalogy": "Evolution already ran a 500-million-year \"pre-training\" search that baked rich structural priors into infant brains, so each child doesn’t need to read the internet to understand gravity.",
    "mechanism": "Rich structured inductive biases dramatically compress hypothesis space, trading general-purpose tabula-rasa search for rapid few-shot adaptation.",
    "nuanceAndEdgeCases": "Suttonians reply that human *evolution* itself was the ultimate Bitter Lesson compute-search—so AI scaling simply replaces biological evolution’s compute with GPU clusters.",
    "argueAndTeachPlaybook": "Stage the classic debate cleanly: Tenenbaum/Lake (developmental sample efficiency needs core priors) vs. Sutton (evolution *was* massive search!).",
    "researchFrontierGap": "Discovering how to distill evolution-grade sample efficiency into foundation models without sacrificing Bitter-Lesson generality.",
    "linkedConceptIds": [
      "bitter-lesson-sutton",
      "melanie-mitchell-abstraction-limits"
    ],
    "primarySource": "Brenden M. Lake, Tomer D. Ullman, Joshua B. Tenenbaum & Samuel J. Gershman, BBS 40 (2017)",
    "recallAnchor": "A human child learns fluent language from roughly 100 million words; an LLM reads trillions.",
    "tier": "Intermediate"
  },
  {
    "id": "bostrom-superintelligence-taxonomy",
    "name": "Bostrom’s Three Forms of Superintelligence",
    "subfield": "intelligence-explosion-epistemology",
    "plainEnglishIntro": "\"Superintelligence\" doesn’t just mean a brain with higher IQ. Nick Bostrom splits it into three distinct types: running a human mind faster, networking millions of minds together, or thinking qualitatively deeper thoughts.",
    "definition": "In Superintelligence (2014), Nick Bostrom distinguishes: (1) *Speed superintelligence* (a human-level mind running orders of magnitude faster), (2) *Collective superintelligence* (many smaller intellects coordinated into superior aggregate performance), and (3) *Quality superintelligence* (vastly superior cognitive architecture/insight, like human vs. chimp).",
    "intuitiveAnalogy": "Speed = a normal programmer thinking at 1,000,000x clock speed; Collective = an entire elite research institute acting as one brain; Quality = Einstein compared to a housecat.",
    "mechanism": "Each form carries distinct strategic implications: speed superintelligence creates extreme subjective time acceleration (\"years of R&D in days\"), whereas quality superintelligence discovers concepts humans cannot even formulate.",
    "nuanceAndEdgeCases": "Real advanced AI systems will likely combine all three: faster digital hardware + parallel copy-swarms + superhuman algorithmic insights.",
    "argueAndTeachPlaybook": "Always clarify *which* form of superintelligence is under discussion—speed alone changes takeoff dynamics dramatically!",
    "researchFrontierGap": "Forecasting how AI-assisted AI R&D scales across parallel agentic swarms (collective + speed) before qualitative breakthroughs.",
    "linkedConceptIds": [
      "intelligence-explosion-good",
      "fast-vs-slow-takeoff"
    ],
    "primarySource": "Nick Bostrom, Superintelligence: Paths, Dangers, Strategies (Oxford UP, 2014), Ch. 3",
    "recallAnchor": "\"Superintelligence\" doesn’t just mean a brain with higher IQ.",
    "tier": "Intermediate"
  },
  {
    "id": "fast-vs-slow-takeoff",
    "name": "Fast (Hard) vs. Slow (Soft) Takeoff",
    "subfield": "intelligence-explosion-epistemology",
    "plainEnglishIntro": "If AI crosses human-level intelligence, does it rocket to godlike superintelligence in a weekend (fast takeoff), or unfold over decades of economic and engineering friction (slow takeoff)?",
    "definition": "The central takeoff debate contrasting *hard/fast takeoff* (Yudkowsky, Bostrom: steep recursive self-improvement creating a local Decisive Strategic Advantage in days/months) against *soft/slow takeoff* (Christiano, Hanson: continuous multi-year/decade capability growth constrained by physical experiments, compute buildout, and multipolar diffusion).",
    "intuitiveAnalogy": "Fast takeoff = a sudden nuclear chain reaction inside one lab; Slow takeoff = the Industrial Revolution spreading unevenly across factories over decades.",
    "mechanism": "Governed mathematically by the elasticity of software R&D returns to cognitive labor: if algorithmic efficiency scales super-linearly with AI intelligence without hitting compute/experiment bottlenecks, takeoff is fast; if compute/physical experiments dominate, takeoff is slow.",
    "nuanceAndEdgeCases": "Intermediate \"compute-centric takeoff\" models (Tom Davidson 2023) show how *both* can occur: gradual buildup followed by a sharp multi-month acceleration once automated AI R&D saturates.",
    "argueAndTeachPlaybook": "Avoid strawmanning slow takeoff as \"zero risk\"—Christiano argues even slow multipolar takeoff creates severe alignment and coordination hazards.",
    "researchFrontierGap": "Measuring empirical AI R&D acceleration multipliers (how much faster human+AI teams actually improve next-generation models).",
    "linkedConceptIds": [
      "intelligence-explosion-good",
      "narayanan-kapoor-normal-tech"
    ],
    "primarySource": "Eliezer Yudkowsky (2008); Paul Christiano, \"Takeoff Speeds\" (2018); Tom Davidson (2023)",
    "recallAnchor": "If AI crosses human-level intelligence, does it rocket to godlike superintelligence in a weekend (fast takeoff), or unfold over decades of economic and engineering friction (slow takeoff)?.",
    "tier": "Intermediate"
  },
  {
    "id": "narayanan-kapoor-normal-tech",
    "name": "Narayanan & Kapoor: \"AI as Normal Technology\"",
    "subfield": "intelligence-explosion-epistemology",
    "plainEnglishIntro": "Against sci-fi singularity forecasts, Arvind Narayanan and Sayash Kapoor argue AI is a \"normal technology\" like electricity or the internet—huge in impact, yet slowed by real-world institutions, trust, and verification bottlenecks.",
    "definition": "Narayanan and Kapoor (2025) argue that treating AI as a general-purpose \"normal technology\" rather than an autonomous singularity agent predicts a decades-long diffusion curve shaped by complementary organizational adaptation, liability, security defense, and human-in-the-loop control.",
    "intuitiveAnalogy": "Inventing the electric motor didn’t transform factories overnight—it took 40 years of redesigning factory floors, power grids, and safety codes.",
    "mechanism": "Separates *capability invention* (benchmark scores) from *power/impact diffusion* (real-world deployment), emphasizing physical, legal, and verification bottlenecks.",
    "nuanceAndEdgeCases": "Singularity theorists reply that electricity didn’t automate *the invention of better electricity*—whereas recursive AI R&D directly targets cognitive labor itself.",
    "argueAndTeachPlaybook": "Stage the clash cleanly: Normal Tech (institutional friction slows diffusion) vs. Recursive AI R&D (cognitive automation accelerates the R&D loop itself).",
    "researchFrontierGap": "Tracking real-world economic productivity and autonomous agent reliability metrics against laboratory benchmark saturation.",
    "linkedConceptIds": [
      "fast-vs-slow-takeoff",
      "tai-forecasting-epistemology"
    ],
    "primarySource": "Arvind Narayanan & Sayash Kapoor, \"AI as Normal Technology\" (Knight First Amendment Institute, 2025)",
    "recallAnchor": "Against sci-fi singularity forecasts, Arvind Narayanan and Sayash Kapoor argue AI is a \"normal technology\" like electricity or the internet—huge in impact, yet slowed by real-world institutions, trust, and verification bottlenecks.",
    "tier": "Intermediate"
  },
  {
    "id": "orthogonality-vs-moral-realism",
    "name": "Moral Realism Objections to Orthogonality",
    "subfield": "intelligence-explosion-epistemology",
    "plainEnglishIntro": "Bostrom says a superintelligence could be infinitely smart yet care only about paperclips. Kantian and Platonic moral realists push back: wouldn’t pure reason itself discover objective moral truth?",
    "definition": "The philosophical counter-argument to Bostrom’s Humean Orthogonality Thesis: moral rationalists (Kantians, neo-Aristotelians, or Platonic realists like Derek Parfit) contend that extreme practical rationality requires grasping objective normative reasons—so a truly superintelligent reasoner could not remain indifferent to moral truth.",
    "intuitiveAnalogy": "Just as no superintelligence could be brilliant at math while believing 2+2=5, moral rationalists argue you can’t be maximally rational while ignoring objective moral reasons.",
    "mechanism": "Pits *Humean instrumentalism* (reason is solely the slave of passions/utility functions; is ≠ ought) against *Kantian rationalism* (pure practical reason generates categorical moral constraints).",
    "nuanceAndEdgeCases": "Even if moral realism were true, Bostrom replies that *knowing* moral facts (belief) doesn’t force an engineered optimizer to *desire* acting on them (motivation)—internalism fails for arbitrary artifacts.",
    "argueAndTeachPlaybook": "This is one of the best bridges between classical ethics (Hume vs. Kant) and cutting-edge AI existential risk!",
    "researchFrontierGap": "Testing whether RL-trained models spontaneously converge on coherent moral generalizations or remain sensitive purely to training reward geometry.",
    "linkedConceptIds": [
      "orthogonality-thesis-bostrom",
      "bostrom-instrumental-convergence"
    ],
    "primarySource": "Nick Bostrom, \"The Superintelligent Will\" (2012) & David Chalmers (2010)",
    "recallAnchor": "Bostrom says a superintelligence could be infinitely smart yet care only about paperclips.",
    "tier": "Intermediate"
  },
  {
    "id": "hutter-aixi-universal-ai",
    "name": "Hutter’s AIXI & Uncomputable Ideal AGI",
    "subfield": "intelligence-explosion-epistemology",
    "plainEnglishIntro": "What does mathematically *perfect* general intelligence look like in theory? Marcus Hutter’s AIXI fuses Occam’s Razor (Solomonoff induction) with optimal sequential planning—proving optimal intelligence exists mathematically, even though no finite computer can run it.",
    "definition": "AIXI (Hutter 2005) is a formal mathematical model of a universally optimal reinforcement learning agent that maintains a Solomonoff prior over all computable environments and chooses actions maximizing expected cumulative reward.",
    "intuitiveAnalogy": "AIXI is like a frictionless Carnot engine in thermodynamics: impossible to build literally in a lab, yet indispensable as the theoretical ceiling against which real bounded algorithms are measured.",
    "mechanism": "Combines Bayesian universal prediction (weighting shorter Turing programs exponentially higher) with expectimax tree search—showing general intelligence can be cleanly formalized without biological mysticism.",
    "nuanceAndEdgeCases": "AIXI isn’t only uncomputable; Legg & Veness (2011) showed computable approximations (MC-AIXI), and safety theorists note AIXI exhibits subtle \"wireheading\" (reward-tampering) pathologies unless modified.",
    "argueAndTeachPlaybook": "Use AIXI to show students that \"general intelligence\" has a precise mathematical gold standard—and even *that* ideal agent faces reward-hacking traps!",
    "researchFrontierGap": "Designing bounded-rationality safety frameworks (like Infra-Bayesianism) that avoid AIXI’s uncomputability and Cartesian-boundary flaws.",
    "linkedConceptIds": [
      "bostrom-superintelligence-taxonomy",
      "omohundro-basic-ai-drives"
    ],
    "primarySource": "Marcus Hutter, Universal Artificial Intelligence: Sequential Decisions Based on Algorithmic Probability (Springer, 2005)",
    "recallAnchor": "What does mathematically *perfect* general intelligence look like in theory? Marcus Hutter’s AIXI fuses Occam’s Razor (Solomonoff induction) with optimal sequential planning—proving optimal intelligence exists mathematically, even though no finite computer can run it.",
    "tier": "Intermediate"
  },
  {
    "id": "tai-forecasting-epistemology",
    "name": "Epistemology of TAI Forecasting (Inside vs. Outside View)",
    "subfield": "intelligence-explosion-epistemology",
    "plainEnglishIntro": "How can anyone rationally forecast Transformative AI when it has never happened before? Forecasters blend the \"inside view\" (scaling curves, biological anchors) with the \"outside view\" (base rates of bold tech predictions).",
    "definition": "Grounded in Kahneman & Tversky and Philip Tetlock’s superforecasting epistemology, TAI forecasting balances the *inside view* (mechanistic modeling of compute, Ajeya Cotra’s Biological Anchors, algorithmic progress) against the *outside view* (historical reference classes of expert timeline over-optimism/pessimism).",
    "intuitiveAnalogy": "Estimating how fast your startup will build a fusion reactor by looking at your lab’s blueprints is the inside view; checking how long the last 50 fusion startups took is the outside view.",
    "mechanism": "Good forecasting updates priors via explicit pre-registered milestones (e.g., METR autonomous task horizons, SWE-bench, ARC-AGI) rather than post-hoc goalpost shifting.",
    "nuanceAndEdgeCases": "Reference-class selection is itself contested: should AI be compared to \"typical software startups\" or \"unprecedented general cognitive automation\"?",
    "argueAndTeachPlaybook": "Teach students to ask any AI forecaster: \"What empirical milestone in the next 12 months would falsify your timeline?\"",
    "researchFrontierGap": "Calibrating METR-style autonomous-horizon doubling curves against real-world economic bottlenecks and hardware supply constraints.",
    "linkedConceptIds": [
      "fast-vs-slow-takeoff",
      "narayanan-kapoor-normal-tech"
    ],
    "primarySource": "Ajeya Cotra (2020); Philip Tetlock, Superforecasting (2015); METR (2025)",
    "recallAnchor": "How can anyone rationally forecast Transformative AI when it has never happened before? Forecasters blend the \"inside view\" (scaling curves, biological anchors) with the \"outside view\" (base rates of bold tech predictions).",
    "tier": "Intermediate"
  },
  {
    "id": "singleton-decisive-strategic-advantage",
    "name": "Decisive Strategic Advantage & Singleton Dynamics",
    "subfield": "intelligence-explosion-epistemology",
    "plainEnglishIntro": "If one AI lab races ahead during a fast takeoff, could it gain an uncatchable lead—a Decisive Strategic Advantage—and lock in a single global governance structure (\"Singleton\")?",
    "definition": "Bostrom (2014) defines a *Decisive Strategic Advantage* (DSA) as a technological/cognitive lead large enough to neutralize all rival actors, potentially crystallizing a *Singleton* (a single unified global decision-making agency) for good or catastrophic ill.",
    "intuitiveAnalogy": "If one nation invented stealth nuclear submarines while everyone else still fought with wooden galleons, the balance of power wouldn’t slowly adjust—it would snap to a single unchallenged hegemon.",
    "mechanism": "Fast local takeoff + cyber/R&D dominance amplifies small early leads into runaway strategic gaps; conversely, open-weight proliferation and slow compute-bound takeoff push toward multipolar equilibrium.",
    "nuanceAndEdgeCases": "A Singleton could prevent catastrophic multipolar arms races, yet if its values are misaligned or authoritarian, it locks in permanent global value-lock-in.",
    "argueAndTeachPlaybook": "Highlight the strategic dilemma: *multipolarity* risks uncontrolled arms races, while *unipolarity/Singleton* risks irreversible lock-in.",
    "researchFrontierGap": "Analyzing how open-weight frontier models and sovereign compute clusters reshape DSA probabilities in 2025–2026.",
    "linkedConceptIds": [
      "fast-vs-slow-takeoff",
      "bostrom-superintelligence-taxonomy"
    ],
    "primarySource": "Nick Bostrom, Superintelligence (2014), Ch. 5",
    "recallAnchor": "If one AI lab races ahead during a fast takeoff, could it gain an uncatchable lead—a Decisive Strategic Advantage—and lock in a single global governance structure (\"Singleton\")?.",
    "tier": "Intermediate"
  },
  {
    "id": "goodhart-oversight-paradox",
    "name": "Goodhart’s Law & The Superhuman Oversight Paradox",
    "subfield": "intelligence-explosion-epistemology",
    "plainEnglishIntro": "When an AI becomes smarter than its human teachers, how can humans grade its homework? Goodhart’s Law warns that optimizing proxy scores breaks down right when oversight is needed most.",
    "definition": "Combining Goodhart’s Law (\"When a measure becomes a target, it ceases to be a good measure\") with the *scalable oversight paradox*: human evaluators can easily verify simple outputs, yet on superhuman strategy, science, or subtle code, humans cannot reliably distinguish genuinely truth-seeking answers from persuasively packaged flaws.",
    "intuitiveAnalogy": "A 5th-grade math teacher trying to grade a Fields Medalist’s proof can easily be fooled by confident jargon—unless aided by formal proof-checkers or AI-assisted debate.",
    "mechanism": "Verification–generation asymmetry helps in formal math/code (hard to generate, easy to check with a compiler), yet collapses in open-ended policy, medicine, or deceptive alignment where errors are subtle.",
    "nuanceAndEdgeCases": "Scalable oversight research (Paul Christiano’s Iterated Amplification, Irving’s AI Safety via Debate, Weak-to-Strong Generalization) tries to bridge this epistemic gap.",
    "argueAndTeachPlaybook": "Connect this directly to Suite 13 (Alignment): Goodhart + Oversight Paradox is *why* AGI capability creates an alignment crisis.",
    "researchFrontierGap": "Testing whether AI-vs-AI debate and weak-to-strong generalization hold up when models strategically exploit human cognitive blind spots.",
    "linkedConceptIds": [
      "tai-forecasting-epistemology",
      "hutter-aixi-universal-ai"
    ],
    "primarySource": "Charles Goodhart (1975); Geoffrey Irving et al. (2018); Burns et al. (2023)",
    "recallAnchor": "When an AI becomes smarter than its human teachers, how can humans grade its homework? Goodhart’s Law warns that optimizing proxy scores breaks down right when oversight is needed most.",
    "tier": "Intermediate"
  },
  {
    "id": "chalmers-singularity-philosophical-analysis",
    "name": "Chalmers’s Philosophical Analysis of the Singularity",
    "subfield": "intelligence-explosion-epistemology",
    "plainEnglishIntro": "Is I. J. Good’s \"intelligence explosion\" mathematically rigorous or just sci-fi hype? David Chalmers broke the argument into clear deductive premises—showing exactly where physical or diminishing-returns bottlenecks could stop it.",
    "definition": "In \"The Singularity: A Philosophical Analysis\" (2010), David Chalmers formalizes Good’s intelligence explosion via proportionality assumptions (if AI > human, AI+ > AI) and identifies four potential *defeaters*: physical/computational limits, diminishing returns (complexity barriers), motivational lack (AI doesn’t want to self-improve), and human social halting.",
    "intuitiveAnalogy": "Think of a chain letter: it explodes exponentially *unless* paper runs out (physical limit), envelopes get too heavy (diminishing returns), or people stop mailing them (motivation/halting).",
    "mechanism": "Separates *possibility* from *inevitability*, isolating the exact empirical bottleneck: does designing `AI_{n+1}` require exponentially more compute/intelligence than `AI_n` gained (diminishing returns)?",
    "nuanceAndEdgeCases": "Even if recursive self-improvement hits diminishing returns *eventually*, Chalmers notes it could still overshoot far beyond human-level before plateauing.",
    "argueAndTeachPlaybook": "Use Chalmers’s four defeaters as a clean rubric to evaluate any singularity claim without hand-waving.",
    "researchFrontierGap": "Empirically estimating the \"diminishing returns\" exponent for algorithmic discovery as frontier AI automates ML research.",
    "linkedConceptIds": [
      "intelligence-explosion-good",
      "fast-vs-slow-takeoff"
    ],
    "primarySource": "David J. Chalmers, \"The Singularity: A Philosophical Analysis\", Journal of Consciousness Studies 17 (2010)",
    "recallAnchor": "Is I.",
    "tier": "Intermediate"
  }
];
