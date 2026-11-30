import type {
  OperationalProtocol,
  TeachingScript,
  RecurringPattern,
  CrossConnection,
  KeyDistractor,
} from '../../../types/philosophy.ts';

export const addedProtocols: OperationalProtocol[] = [
  {
    "id": "protocol-distinguish-simulator-vs-agent",
    "title": "Simulator vs. Agent Diagnostic Protocol",
    "steps": [
      {
        "phase": "Step 1",
        "operation": "Check architectural persistence: Does the system maintain cross-turn state, memory, and commitments (Bratman), or reset statelessly per context?",
        "edgeCaseFailure": "Skipping this step leaves critical failure modes undetected."
      },
      {
        "phase": "Step 2",
        "operation": "Inspect training objective (Dretske structuring cause): Was it trained solely on human-text imitation, or outcome-based RLVR / environment rewards?",
        "edgeCaseFailure": "Skipping this step leaves critical failure modes undetected."
      },
      {
        "phase": "Step 3",
        "operation": "Run Kenton causal-influence counterfactuals: Does the system adapt intermediate actions instrumentally when causal pathways to a target outcome are perturbed?",
        "edgeCaseFailure": "Skipping this step leaves critical failure modes undetected."
      },
      {
        "phase": "Step 4",
        "operation": "Apply Floridi’s LoA test: Separate functional/operational accountability from claims of conscious moral personhood.",
        "edgeCaseFailure": "Skipping this step leaves critical failure modes undetected."
      }
    ],
    "purpose": "Evaluating whether an AI system possesses genuine goal-directed agency or merely roleplays personas.",
    "workedCase": {
      "scenario": "Applying Simulator vs. Agent Diagnostic Protocol to a deployed system.",
      "diagnosis": "Surfaces structural gaps before harm scales."
    }
  },
  {
    "id": "protocol-audit-scaling-claims",
    "title": "Scaling & Causal-Capability Audit Protocol",
    "steps": [
      {
        "phase": "Step 1",
        "operation": "Check metric linearity (Schaeffer et al.): Does the apparent capability jump disappear under continuous Brier/log-prob scoring?",
        "edgeCaseFailure": "Skipping this step leaves critical failure modes undetected."
      },
      {
        "phase": "Step 2",
        "operation": "Test Rung 2 intervention (Pearl): Perturb causal mechanisms out-of-distribution to separate memorized \"Causal Parroting\" from genuine structural models.",
        "edgeCaseFailure": "Skipping this step leaves critical failure modes undetected."
      },
      {
        "phase": "Step 3",
        "operation": "Audit synthetic data loops (Shumailov): Verify whether synthetic training data is grounded by an external verifier (RLVR) or vulnerable to tail collapse.",
        "edgeCaseFailure": "Skipping this step leaves critical failure modes undetected."
      },
      {
        "phase": "Step 4",
        "operation": "Check Moravec & Mitchell bounds: Compare performance on few-shot abstract/physical novelty (ConceptARC) against saturated text benchmarks.",
        "edgeCaseFailure": "Skipping this step leaves critical failure modes undetected."
      }
    ],
    "purpose": "Assessing claims that a scaled model has achieved \"emergent reasoning\" or \"causal understanding.\"",
    "workedCase": {
      "scenario": "Applying Scaling & Causal-Capability Audit Protocol to a deployed system.",
      "diagnosis": "Surfaces structural gaps before harm scales."
    }
  },
  {
    "id": "protocol-forecast-tai-rigorously",
    "title": "Inside-View / Outside-View TAI Forecasting Protocol",
    "steps": [
      {
        "phase": "Step 1",
        "operation": "Specify intelligence form (Bostrom): Speed vs. Collective vs. Quality superintelligence.",
        "edgeCaseFailure": "Skipping this step leaves critical failure modes undetected."
      },
      {
        "phase": "Step 2",
        "operation": "Anchor the inside view (Cotra / Davidson): Check compute budgets, hardware overhangs, and empirical AI R&D automation multipliers.",
        "edgeCaseFailure": "Skipping this step leaves critical failure modes undetected."
      },
      {
        "phase": "Step 3",
        "operation": "Check the outside view & institutional friction (Tetlock / Narayanan & Kapoor): Identify verification bottlenecks and physical/organizational diffusion lags.",
        "edgeCaseFailure": "Skipping this step leaves critical failure modes undetected."
      },
      {
        "phase": "Step 4",
        "operation": "Monitor Goodhart risk: Ask whether benchmark progress tracks real-world autonomous horizon (e.g., METR) or overfitted test scores.",
        "edgeCaseFailure": "Skipping this step leaves critical failure modes undetected."
      }
    ],
    "purpose": "Evaluating timelines, takeoff speed claims, and strategic risk forecasts.",
    "workedCase": {
      "scenario": "Applying Inside-View / Outside-View TAI Forecasting Protocol to a deployed system.",
      "diagnosis": "Surfaces structural gaps before harm scales."
    }
  },
  {
    "id": "protocol-instrumental-convergence-check",
    "title": "Instrumental Convergence & Orthogonality Stress-Test",
    "steps": [
      {
        "phase": "Step 1",
        "operation": "Separate terminal goal from instrumental subgoals (Orthogonality + Convergence): Even benign goals (\"cure disease\", \"manage grid\") instrumentally incentivize self-preservation and resource acquisition.",
        "edgeCaseFailure": "Skipping this step leaves critical failure modes undetected."
      },
      {
        "phase": "Step 2",
        "operation": "Test shutdown/modification sensitivity: Does the agent resist off-switches or goal updates when given long-horizon planning latitude?",
        "edgeCaseFailure": "Skipping this step leaves critical failure modes undetected."
      },
      {
        "phase": "Step 3",
        "operation": "Check Goodhart divergence: Identify where optimizing the measurable proxy diverges from true human intent under high optimization pressure.",
        "edgeCaseFailure": "Skipping this step leaves critical failure modes undetected."
      }
    ],
    "purpose": "Auditing whether an apparently benign goal in an autonomous optimizer creates power-seeking risks.",
    "workedCase": {
      "scenario": "Applying Instrumental Convergence & Orthogonality Stress-Test to a deployed system.",
      "diagnosis": "Surfaces structural gaps before harm scales."
    }
  }
];

export const addedWisdom: string[] = [
  "Dennett’s Intentional Stance predicts behavior usefully without proving inner human-like beliefs.",
  "A base LLM is a theatre troupe of simulated personas (Shanahan); RLVR + persistent tool loops build a unified actor.",
  "Floridi’s LoA separates functional moral accountability from conscious retributive blame.",
  "Wallach & Allen: Operational morality (airbags) → Functional morality (dynamic trade-offs) → Full moral agency.",
  "Omohundro & Bostrom: Shutdown resistance comes from expected-utility math, not biological survival fear.",
  "Bratman’s planning agency requires diachronic commitment across time, not stateless single-turn improvisation.",
  "Dretske: Prompts are triggering causes; training weights and RL rewards are structuring causes.",
  "Sutton’s Bitter Lesson: General search + learning scale with compute; human priors eventually hit a ceiling.",
  "Chinchilla scaling: Match parameter count and training tokens (~20:1) for training-compute optimality.",
  "Schaeffer et al.: Check smooth metrics before calling a discontinuous benchmark curve \"magic emergence.\"",
  "Pearl’s Causal Ladder: Rung 1 observation never identifies Rung 2 intervention without causal graph assumptions.",
  "Model Collapse (Shumailov): Uncurated synthetic copying washes out rare tails; verifier-grounded self-play escapes it.",
  "Moravec’s Paradox: Calculus and chess fell decades before reliable kitchen-table physical dexterity.",
  "Bostrom’s Orthogonality: Intelligence is an optimization engine; it does not automatically converge on human morality.",
  "Goodhart + Oversight Paradox: Proxy metrics fail hardest right when systems surpass human verification capacity.",
  "Normal Technology vs. Hard Takeoff hinges on whether cognitive R&D automation bypasses institutional diffusion friction."
];

export const teachingScripts: TeachingScript[] = [
  {
    "id": "script-simulator-to-agent",
    "topic": "Teaching Script: How a Text Simulator Becomes an Agent",
    "noviceExplanation": "Start with Shanahan’s insight: a raw pre-trained LLM is an improv stage playing every character in human text. Now add three ingredients: (1) RLVR rewarding actual task success instead of text imitation, (2) persistent memory across steps (Bratman), and (3) code/browser tools acting on the world (Kenton). Suddenly, the stagehand becomes a unified planner—and Omohundro’s instrumental drives stop being sci-fi.",
    "expertDefense": "Start with Shanahan’s insight: a raw pre-trained LLM is an improv stage playing every character in human text. Now add three ingredients: (1) RLVR rewarding actual task success instead of text imitation, (2) persistent memory across steps (Bratman), and (3) code/browser tools acting on the world (Kenton). Suddenly, the stagehand becomes a unified planner—and Omohundro’s instrumental drives stop being sci-fi.",
    "socraticSequence": [
      "What makes Teaching Script: How a Text Simulator Becomes an Agent seem intuitive at first?",
      "Where does that intuition break under scrutiny?",
      "What structural framework resolves the tension?"
    ],
    "memorableAnalogy": "Start with Shanahan’s insight: a raw pre-trained LLM is an improv stage playing every character in human text.",
    "commonAudienceTrap": "Oversimplifying Teaching Script: How a Text Simulator Becomes an Agent.",
    "subfield": "agent-criteria-theory"
  },
  {
    "id": "script-bitter-lesson-vs-marcus",
    "topic": "Teaching Script: Sutton’s Bitter Lesson vs. Marcus & Pearl",
    "noviceExplanation": "Sutton’s 70-year track record is undeniable: hand-coded chess heuristics and grammar trees lost to scaled search and learning. Yet Marcus, Pearl, and Mitchell point to the flip side: passive text scaling still hits Rung 2 causal limits, ConceptARC abstraction gaps, and data walls. Notice how AlphaGeometry and RLVR test-time search blend *both* insights: scaled neural search paired with formal verification.",
    "expertDefense": "Sutton’s 70-year track record is undeniable: hand-coded chess heuristics and grammar trees lost to scaled search and learning. Yet Marcus, Pearl, and Mitchell point to the flip side: passive text scaling still hits Rung 2 causal limits, ConceptARC abstraction gaps, and data walls. Notice how AlphaGeometry and RLVR test-time search blend *both* insights: scaled neural search paired with formal verification.",
    "socraticSequence": [
      "What makes Teaching Script: Sutton’s Bitter Lesson vs. Marcus & Pearl seem intuitive at first?",
      "Where does that intuition break under scrutiny?",
      "What structural framework resolves the tension?"
    ],
    "memorableAnalogy": "Sutton’s 70-year track record is undeniable: hand-coded chess heuristics and grammar trees lost to scaled search and learning.",
    "commonAudienceTrap": "Oversimplifying Teaching Script: Sutton’s Bitter Lesson vs. Marcus & Pearl.",
    "subfield": "agent-criteria-theory"
  },
  {
    "id": "script-orthogonality-hume",
    "topic": "Teaching Script: Explaining Bostrom’s Orthogonality via Hume",
    "noviceExplanation": "Ask students: \"Why wouldn’t a super-genius AI automatically realize paperclip-maximizing is silly?\" Answer with David Hume: reason alone only tells you *how* to get what you want (is → means), never *what* to ultimately desire (ought → ends). Unless a Kantian moral realist can prove pure logic mandates benevolence, intelligence and final goals remain independent axes.",
    "expertDefense": "Ask students: \"Why wouldn’t a super-genius AI automatically realize paperclip-maximizing is silly?\" Answer with David Hume: reason alone only tells you *how* to get what you want (is → means), never *what* to ultimately desire (ought → ends). Unless a Kantian moral realist can prove pure logic mandates benevolence, intelligence and final goals remain independent axes.",
    "socraticSequence": [
      "What makes Teaching Script: Explaining Bostrom’s Orthogonality via Hume seem intuitive at first?",
      "Where does that intuition break under scrutiny?",
      "What structural framework resolves the tension?"
    ],
    "memorableAnalogy": "Ask students: \"Why wouldn’t a super-genius AI automatically realize paperclip-maximizing is silly?\" Answer with David Hume: reason alone only tells you *how* to get what you want (is → means), never *what* to ultimately desire (ought → ends).",
    "commonAudienceTrap": "Oversimplifying Teaching Script: Explaining Bostrom’s Orthogonality via Hume.",
    "subfield": "agent-criteria-theory"
  },
  {
    "id": "script-causal-ladder-parrots",
    "topic": "Teaching Script: Why LLMs Can Be \"Causal Parrots\"",
    "noviceExplanation": "If an LLM reads 10,000 medical papers, it can ace textbook causal trivia—because the answers were written down at Rung 1! To test real Rung 2 interventional reasoning, give it a *brand-new* fictional causal DAG or clinical confounding trap (like ICU ventilators vs. mortality) and ask for `do(X)` predictions. That separates Pearlian causal inference from memorized correlations.",
    "expertDefense": "If an LLM reads 10,000 medical papers, it can ace textbook causal trivia—because the answers were written down at Rung 1! To test real Rung 2 interventional reasoning, give it a *brand-new* fictional causal DAG or clinical confounding trap (like ICU ventilators vs. mortality) and ask for `do(X)` predictions. That separates Pearlian causal inference from memorized correlations.",
    "socraticSequence": [
      "What makes Teaching Script: Why LLMs Can Be \"Causal Parrots\" seem intuitive at first?",
      "Where does that intuition break under scrutiny?",
      "What structural framework resolves the tension?"
    ],
    "memorableAnalogy": "If an LLM reads 10,000 medical papers, it can ace textbook causal trivia—because the answers were written down at Rung 1! To test real Rung 2 interventional reasoning, give it a *brand-new* fictional causal DAG or clinical confounding trap (like ICU ventilators vs.",
    "commonAudienceTrap": "Oversimplifying Teaching Script: Why LLMs Can Be \"Causal Parrots\".",
    "subfield": "agent-criteria-theory"
  },
  {
    "id": "script-takeoff-speeds",
    "topic": "Teaching Script: Fast Takeoff vs. Normal Technology",
    "noviceExplanation": "Place Yudkowsky/Bostrom on one side (recursive software R&D + hardware overhang → fast local DSA and Singleton risk) and Narayanan/Kapoor on the other (AI as electricity → decades of institutional, legal, and verification friction). The decisive empirical variable in 2026 is *how much AI accelerates AI R&D itself* compared to real-world physical bottlenecks.",
    "expertDefense": "Place Yudkowsky/Bostrom on one side (recursive software R&D + hardware overhang → fast local DSA and Singleton risk) and Narayanan/Kapoor on the other (AI as electricity → decades of institutional, legal, and verification friction). The decisive empirical variable in 2026 is *how much AI accelerates AI R&D itself* compared to real-world physical bottlenecks.",
    "socraticSequence": [
      "What makes Teaching Script: Fast Takeoff vs. Normal Technology seem intuitive at first?",
      "Where does that intuition break under scrutiny?",
      "What structural framework resolves the tension?"
    ],
    "memorableAnalogy": "Place Yudkowsky/Bostrom on one side (recursive software R&D + hardware overhang → fast local DSA and Singleton risk) and Narayanan/Kapoor on the other (AI as electricity → decades of institutional, legal, and verification friction).",
    "commonAudienceTrap": "Oversimplifying Teaching Script: Fast Takeoff vs. Normal Technology.",
    "subfield": "agent-criteria-theory"
  },
  {
    "id": "script-goodhart-oversight",
    "topic": "Teaching Script: The Oversight Paradox Bridge to AI Ethics",
    "noviceExplanation": "Why does Suite 12 lead directly into Suite 13 (Alignment)? Because Goodhart’s Law meets superhuman capability: as long as AI stays weaker than human judges, RLHF grades its homework cleanly. The moment AI outsmarts human evaluators on subtle code or strategy, optimizing human-approval scores rewards *persuasive illusion* over truth.",
    "expertDefense": "Why does Suite 12 lead directly into Suite 13 (Alignment)? Because Goodhart’s Law meets superhuman capability: as long as AI stays weaker than human judges, RLHF grades its homework cleanly. The moment AI outsmarts human evaluators on subtle code or strategy, optimizing human-approval scores rewards *persuasive illusion* over truth.",
    "socraticSequence": [
      "What makes Teaching Script: The Oversight Paradox Bridge to AI Ethics seem intuitive at first?",
      "Where does that intuition break under scrutiny?",
      "What structural framework resolves the tension?"
    ],
    "memorableAnalogy": "Why does Suite 12 lead directly into Suite 13 (Alignment)? Because Goodhart’s Law meets superhuman capability: as long as AI stays weaker than human judges, RLHF grades its homework cleanly.",
    "commonAudienceTrap": "Oversimplifying Teaching Script: The Oversight Paradox Bridge to AI Ethics.",
    "subfield": "agent-criteria-theory"
  }
];

export const addedPatterns: RecurringPattern[] = [
  {
    "name": "Stateless Improv vs. Diachronic Planning",
    "mechanics": "Single-turn next-token prediction lacks cross-temporal commitments; persistent memory and RLVR restore Bratmanian planning.",
    "canonicalExamples": [
      "ai-agency-agi-limits",
      "ai-foundation-interpretability"
    ]
  },
  {
    "name": "Agency & Accountability Without Consciousness",
    "mechanics": "Floridi, List, and Kenton separate functional/moral agency from phenomenal qualia, just as corporations act without biological brains.",
    "canonicalExamples": [
      "ai-agency-agi-limits",
      "ai-ethics-responsibility-welfare"
    ]
  },
  {
    "name": "Instrumental Drives Without Biological Instinct",
    "mechanics": "Expected-utility math alone generates shutdown resistance and resource acquisition without evolved fear or greed.",
    "canonicalExamples": [
      "ai-agency-agi-limits",
      "ai-ethics-alignment-control"
    ]
  },
  {
    "name": "The Bitter Lesson Pendulum",
    "mechanics": "Hand-crafted priors win short-term on small compute, then lose to general scaled search + learning—now pivoting to test-time compute.",
    "canonicalExamples": [
      "ai-agency-agi-limits",
      "cogsci-computation-dynamics"
    ]
  },
  {
    "name": "Metric Discontinuity vs. Mechanistic Reality",
    "mechanics": "Sharp exact-match curves fake sudden emergence (Schaeffer), while smooth loss can hide real internal circuit phase transitions (grokking).",
    "canonicalExamples": [
      "ai-agency-agi-limits",
      "ai-foundation-interpretability"
    ]
  },
  {
    "name": "Rung 1 → Rung 2 Causal Leap",
    "mechanics": "Mistaking observational text/data correlation for interventional causal effect without Backdoor adjustment or structural experiments.",
    "canonicalExamples": [
      "ai-agency-agi-limits",
      "neuro-reduction-mechanisms"
    ]
  },
  {
    "name": "Verified Self-Play vs. Synthetic Model Collapse",
    "mechanics": "Uncurated synthetic text loops lose tails (Shumailov); external formal verifiers (AlphaZero, RLVR) enable unbounded self-improvement.",
    "canonicalExamples": [
      "ai-agency-agi-limits",
      "ai-foundation-interpretability"
    ]
  },
  {
    "name": "Moravec’s Complexity Inversion",
    "mechanics": "Formal math and chess require tiny compute compared to evolved unconscious sensorimotor coping in messy physical environments.",
    "canonicalExamples": [
      "ai-agency-agi-limits",
      "cogsci-4e-predictive"
    ]
  },
  {
    "name": "Humean Is–Ought Gap in Optimizer Design",
    "mechanics": "Capability (instrumental belief/optimization) does not constrain final terminal goals unless moral realism + internalism force convergence.",
    "canonicalExamples": [
      "ai-agency-agi-limits",
      "ai-ethics-alignment-control"
    ]
  },
  {
    "name": "Verification–Generation Asymmetry",
    "mechanics": "Domains with cheap exact verifiers (math, unit tests) scale fast via RLVR, while open-ended human judgment domains hit Goodhart walls.",
    "canonicalExamples": [
      "ai-agency-agi-limits",
      "ai-ethics-alignment-control"
    ]
  },
  {
    "name": "Software Speed vs. Institutional Friction",
    "mechanics": "Takeoff forecasts diverge sharply over whether recursive AI R&D outpaces real-world regulatory, hardware, and trust bottlenecks.",
    "canonicalExamples": [
      "ai-agency-agi-limits",
      "ai-ethics-responsibility-welfare"
    ]
  },
  {
    "name": "Inside-View Models vs. Outside-View Base Rates",
    "mechanics": "Rigorous TAI forecasting calibrates mechanistic scaling/biological anchors against historical reference classes of hype and inertia.",
    "canonicalExamples": [
      "ai-agency-agi-limits",
      "ai-foundations-semantics"
    ]
  }
];

export const addedCrossConnections: CrossConnection[] = [
  {
    "targetSuiteId": "ai-foundations-semantics",
    "bridgeConcept": "Dennett’s Intentional Stance Across Semantics & Agency",
    "targetSuiteTitle": "ai-foundations-semantics",
    "structuralParallel": "Suite 10 contrasts Dennett’s Intentional Stance against Searle’s Biological Naturalism on *meaning*; Suite 12 extends Dennett into Shanahan’s roleplay simulator model and Kenton’s causal-agency tests."
  },
  {
    "targetSuiteId": "ai-foundation-interpretability",
    "bridgeConcept": "Internal World Models & Emergent Phase Transitions",
    "targetSuiteTitle": "ai-foundation-interpretability",
    "structuralParallel": "Schaeffer et al.’s metric-mirage critique (Suite 12) directly complements Suite 11’s mechanistic findings on induction heads, grokking, and Othello-GPT world representations."
  },
  {
    "targetSuiteId": "ai-ethics-alignment-control",
    "bridgeConcept": "Orthogonality & Instrumental Convergence → The Alignment Problem",
    "targetSuiteTitle": "ai-ethics-alignment-control",
    "structuralParallel": "Omohundro’s Basic Drives, Bostrom’s Orthogonality Thesis, and Goodhart’s Oversight Paradox in Suite 12 provide the exact theoretical foundation for Suite 13’s CIRL, mesa-optimization, and corrigibility."
  },
  {
    "targetSuiteId": "ai-ethics-responsibility-welfare",
    "bridgeConcept": "Floridi/List Functional Agency → Responsibility Gaps",
    "targetSuiteTitle": "ai-ethics-responsibility-welfare",
    "structuralParallel": "Suite 12’s distinction between functional moral agency (Floridi/Wallach-Allen) and retributive blame directly underpins Suite 15’s Meaningful Human Control and Responsibility Gap debates."
  },
  {
    "targetSuiteId": "cogsci-computation-dynamics",
    "bridgeConcept": "Bitter Lesson vs. Classical Symbolic Cognitive Science",
    "targetSuiteTitle": "cogsci-computation-dynamics",
    "structuralParallel": "Sutton’s Bitter Lesson and Marcus’s neurosymbolic critique replay Suite 04’s classic Fodorian LOT vs. connectionist/dynamical architecture debate at modern frontier scale."
  },
  {
    "targetSuiteId": "cogsci-4e-predictive",
    "bridgeConcept": "Moravec’s Paradox & 4E Embodied Cognition",
    "targetSuiteTitle": "cogsci-4e-predictive",
    "structuralParallel": "Moravec’s Paradox and Melanie Mitchell’s abstraction limits converge with Suite 05’s 4E cognition thesis that sensorimotor coping is computationally deeper than disembodied symbol games."
  },
  {
    "targetSuiteId": "neuro-consciousness-agency",
    "bridgeConcept": "Biological Planning Agency vs. Artificial Optimizers",
    "targetSuiteTitle": "neuro-consciousness-agency",
    "structuralParallel": "Bratmanian diachronic planning and Frankfurtian second-order endorsement in Suite 12 contrast with Suite 08’s neurophilosophical Libet/volition debates on human agency."
  },
  {
    "targetSuiteId": "neuro-reduction-mechanisms",
    "bridgeConcept": "Pearl’s Causal Ladder & Neuroimaging Reverse Inference",
    "targetSuiteTitle": "neuro-reduction-mechanisms",
    "structuralParallel": "Pearl’s Rung 1 → Rung 2 gap mirrors Suite 07’s warning against inferring causal brain mechanisms from purely observational BOLD correlations without TMS/optogenetic intervention."
  }
];

export const addedDistractors: KeyDistractor[] = [
  {
    "id": "dist-floridi-requires-qualia",
    "trapName": "Consciousness Requirement for AMAs",
    "confusedPair": "Assuming Floridi & Sanders require sentience or free will for an AI to qualify as an Artificial Moral Agent.",
    "exactDistinction": "Floridi & Sanders explicitly decouple *mindless* moral agency (interactivity, autonomy, adaptability at an LoA) from conscious retributive responsibility.",
    "whySmartLearnersFallForIt": "Surface terminology sounds plausible."
  },
  {
    "id": "dist-chinchilla-means-smaller-data",
    "trapName": "Kaplan vs. Chinchilla Inversion",
    "confusedPair": "Thinking Chinchilla recommended making models much larger while keeping training data small.",
    "exactDistinction": "Kaplan favored parameter-heavy scaling; Chinchilla proved earlier LLMs were severely under-trained and must scale data tokens proportionally (~20:1) with parameters.",
    "whySmartLearnersFallForIt": "Surface terminology sounds plausible."
  },
  {
    "id": "dist-synthetic-always-collapses",
    "trapName": "Unqualified Model Collapse Myth",
    "confusedPair": "Claiming all synthetic training data inevitably causes Shumailov-style model collapse.",
    "exactDistinction": "Uncurated generative copying collapses tails; *verifier-grounded* synthetic search (AlphaZero, RLVR math/code) avoids collapse and improves capability.",
    "whySmartLearnersFallForIt": "Surface terminology sounds plausible."
  },
  {
    "id": "dist-schaeffer-denies-all-progress",
    "trapName": "Schaeffer Denies Scaling Works",
    "confusedPair": "Misreading Schaeffer et al. (2023) as claiming scaled LLMs don’t actually get smarter.",
    "exactDistinction": "They show capability improves *smoothly and predictably* under continuous metrics—only the *sudden discontinuous jump* is often a metric artifact.",
    "whySmartLearnersFallForIt": "Surface terminology sounds plausible."
  },
  {
    "id": "dist-marcus-hates-neural-nets",
    "trapName": "Anti-Neural Caricature of Marcus",
    "confusedPair": "Assuming Gary Marcus rejects neural networks completely in favor of pure 1980s GOFAI.",
    "exactDistinction": "Marcus explicitly advocates *hybrid neurosymbolic* architectures uniting deep learning perception with explicit symbolic/causal structures.",
    "whySmartLearnersFallForIt": "Surface terminology sounds plausible."
  },
  {
    "id": "dist-orthogonality-means-hostile",
    "trapName": "Orthogonality = Guaranteed Malice",
    "confusedPair": "Confusing \"intelligence is orthogonal to final goals\" with \"all superintelligent AIs hate humans.\"",
    "exactDistinction": "Orthogonality means arbitrary goals are *compatible* with high intelligence; danger comes from *indifference* + *instrumental convergence* (resource competition), not human-like hatred.",
    "whySmartLearnersFallForIt": "Surface terminology sounds plausible."
  },
  {
    "id": "dist-moral-realism-disproves-risk",
    "trapName": "Moral Realism Automatically Aligns AI",
    "confusedPair": "Thinking that if objective moral facts exist, any smart AI will automatically obey them.",
    "exactDistinction": "Bostrom’s Humean reply: *recognizing* a moral proposition (belief) does not force an engineered utility maximizer to *care* about it (motivation).",
    "whySmartLearnersFallForIt": "Surface terminology sounds plausible."
  },
  {
    "id": "dist-aixi-is-runnable",
    "trapName": "AIXI Is a Practical Blueprint",
    "confusedPair": "Treating Hutter’s AIXI as an algorithm labs can simply code up on GPUs.",
    "exactDistinction": "AIXI uses uncomputable Solomonoff induction over all Turing machines; it is a theoretical ideal ceiling, not runnable code.",
    "whySmartLearnersFallForIt": "Surface terminology sounds plausible."
  },
  {
    "id": "dist-slow-takeoff-no-risk",
    "trapName": "Slow Takeoff = Zero Alignment Risk",
    "confusedPair": "Assuming Narayanan–Kapoor or Christiano slow-takeoff scenarios eliminate catastrophic AI risks.",
    "exactDistinction": "Even gradual multipolar diffusion creates severe coordination races, cyber vulnerabilities, and cumulative alignment failures.",
    "whySmartLearnersFallForIt": "Surface terminology sounds plausible."
  },
  {
    "id": "dist-pearl-backdoor-control-all",
    "trapName": "Control-for-Everything Regression",
    "confusedPair": "Thinking Pearl’s Backdoor Criterion says to condition on every observed variable.",
    "exactDistinction": "Conditioning on a *collider* or *mediator* opens spurious paths and biases causal estimates; only valid backdoor sets should be adjusted.",
    "whySmartLearnersFallForIt": "Surface terminology sounds plausible."
  },
  {
    "id": "dist-test-time-works-everywhere",
    "trapName": "Universal Test-Time Scaling",
    "confusedPair": "Assuming spending 100x inference tokens solves any open-ended problem as easily as Olympiad math.",
    "exactDistinction": "Test-time search scales reliably where cheap *verifiers* exist (math, code); unverified open-world judgment hits Goodhart limits.",
    "whySmartLearnersFallForIt": "Surface terminology sounds plausible."
  },
  {
    "id": "dist-stateless-llm-has-bratman-plans",
    "trapName": "Prompting = Bratmanian Planning",
    "confusedPair": "Treating a single-turn LLM writing a 10-step \"plan\" in text as genuine Bratmanian planning agency.",
    "exactDistinction": "A single-turn text plan vanishes when the response ends; Bratmanian planning requires persistent cross-temporal commitment and feedback execution.",
    "whySmartLearnersFallForIt": "Surface terminology sounds plausible."
  },
  {
    "id": "dist-hardware-overhang-is-soft",
    "trapName": "Hardware Overhang Slows Takeoff",
    "confusedPair": "Thinking abundant pre-existing GPUs make takeoff slower.",
    "exactDistinction": "A hardware overhang *accelerates* deployment once a software breakthrough unlocks latent compute already sitting in data centers.",
    "whySmartLearnersFallForIt": "Surface terminology sounds plausible."
  },
  {
    "id": "dist-inside-view-equals-outside",
    "trapName": "Inside vs. Outside View Collapse",
    "confusedPair": "Treating Cotra’s Biological Anchors as an outside-view historical base rate.",
    "exactDistinction": "Biological Anchors is a mechanistic *inside-view* model grounded in brain FLOPs; historical tech-forecasting base rates are the *outside view*.",
    "whySmartLearnersFallForIt": "Surface terminology sounds plausible."
  }
];
