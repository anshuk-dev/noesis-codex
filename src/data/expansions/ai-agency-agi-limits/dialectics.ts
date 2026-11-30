import type { ConceptualChain, ArgumentReconstruction } from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    "id": "chain-dennett-shanahan-rlvr-agency",
    "title": "From Intentional Stance to Role-Play to RLVR Scaffolded Agency",
    "steps": [
      {
        "stepNumber": 1,
        "label": "Dennett (1987): Treat any usefully predictable s",
        "thinkerOrText": "Dialectic Step",
        "claim": "Dennett (1987): Treat any usefully predictable system (thermostat, chess engine) via the Intentional Stance without assuming inner human phenomenology.",
        "transitionWhy": "Initial premise"
      },
      {
        "stepNumber": 2,
        "label": "Shanahan et al. (2023): Base LLMs are multivers",
        "thinkerOrText": "Dialectic Step",
        "claim": "Shanahan et al. (2023): Base LLMs are *multiverse simulators* of character personas, not unified agents with stable beliefs.",
        "transitionWhy": "Follows from prior step"
      },
      {
        "stepNumber": 3,
        "label": "Bratman (1987) & Dretske (1988): Genuine agency ",
        "thinkerOrText": "Dialectic Step",
        "claim": "Bratman (1987) & Dretske (1988): Genuine agency requires cross-temporal planning stability and structuring causes shaped by world-outcome feedback.",
        "transitionWhy": "Follows from prior step"
      },
      {
        "stepNumber": 4,
        "label": "2024–2026 RLVR + Scaffolding: Outcome-based rein",
        "thinkerOrText": "Dialectic Step",
        "claim": "2024–2026 RLVR + Scaffolding: Outcome-based reinforcement + persistent memory + tool loops forge genuine functional/planning agency (List 2021)—reviving Omohundro/Bostrom instrumental drive concerns.",
        "transitionWhy": "Follows from prior step"
      }
    ],
    "synthesisTakeaway": "Debates about \"whether AI is an agent\" must track the architectural leap from stateless 2023 text simulators to 2026 RLVR-scaffolded tool agents.",
    "arcSummary": "Debates about \"whether AI is an agent\" must track the architectural leap from stateless 2023 text simulators to 2026 RLVR-scaffolded tool agents."
  },
  {
    "id": "chain-floridi-wallach-accountability",
    "title": "Mindless Agency Without Retribution: Floridi → Wallach & Allen",
    "steps": [
      {
        "stepNumber": 1,
        "label": "Specify a clear Level of Abstraction (Floridi & ",
        "thinkerOrText": "Dialectic Step",
        "claim": "Specify a clear Level of Abstraction (Floridi & Sanders 2004): interactivity, autonomy, adaptability.",
        "transitionWhy": "Initial premise"
      },
      {
        "stepNumber": 2,
        "label": "Classify autonomous software as an Artificial Mo",
        "thinkerOrText": "Dialectic Step",
        "claim": "Classify autonomous software as an Artificial Moral Agent (AMA) capable of morally consequential actions.",
        "transitionWhy": "Follows from prior step"
      },
      {
        "stepNumber": 3,
        "label": "Locate it on Wallach & Allen’s (2009) 2D spectru",
        "thinkerOrText": "Dialectic Step",
        "claim": "Locate it on Wallach & Allen’s (2009) 2D spectrum: Operational Morality → Functional Morality → Full Moral Agency.",
        "transitionWhy": "Follows from prior step"
      },
      {
        "stepNumber": 4,
        "label": "Decouple accountability/remediation (redesigni",
        "thinkerOrText": "Dialectic Step",
        "claim": "Decouple *accountability/remediation* (redesigning/halting the agent) from *retributive moral blame* (which requires conscious desert).",
        "transitionWhy": "Follows from prior step"
      }
    ],
    "synthesisTakeaway": "You do not need AI consciousness to hold AI systems operationally accountable—nor should you confuse operational accountability with retributive guilt.",
    "arcSummary": "You do not need AI consciousness to hold AI systems operationally accountable—nor should you confuse operational accountability with retributive guilt."
  },
  {
    "id": "chain-chinchilla-data-wall-test-time",
    "title": "Pre-Training Scaling → Data Wall → Test-Time Compute Search",
    "steps": [
      {
        "stepNumber": 1,
        "label": "Sutton (2019): General search and learning with ",
        "thinkerOrText": "Dialectic Step",
        "claim": "Sutton (2019): General search and learning with massive compute beat hand-crafted domain priors.",
        "transitionWhy": "Initial premise"
      },
      {
        "stepNumber": 2,
        "label": "Kaplan (2020) → Chinchilla (2022): Smooth power-",
        "thinkerOrText": "Dialectic Step",
        "claim": "Kaplan (2020) → Chinchilla (2022): Smooth power-law pre-training scaling requires matching parameters and tokens (~20:1).",
        "transitionWhy": "Follows from prior step"
      },
      {
        "stepNumber": 3,
        "label": "Data Wall & Model Collapse (Shumailov 2024): Pub",
        "thinkerOrText": "Dialectic Step",
        "claim": "Data Wall & Model Collapse (Shumailov 2024): Public human text saturates; uncurated synthetic self-training degrades tails.",
        "transitionWhy": "Follows from prior step"
      },
      {
        "stepNumber": 4,
        "label": "Test-Time Compute & RLVR (Snell 2024): Shifting ",
        "thinkerOrText": "Dialectic Step",
        "claim": "Test-Time Compute & RLVR (Snell 2024): Shifting compute to verifier-grounded search and inference reasoning extends Bitter Lesson scaling.",
        "transitionWhy": "Follows from prior step"
      }
    ],
    "synthesisTakeaway": "When pre-training text saturates, scaling pivots from static corpus ingestion to verifier-grounded RL search and test-time reasoning.",
    "arcSummary": "When pre-training text saturates, scaling pivots from static corpus ingestion to verifier-grounded RL search and test-time reasoning."
  },
  {
    "id": "chain-pearl-marcus-mitchell-limits",
    "title": "Causal Ladder → Neurosymbolic Critique → Abstraction Benchmarks",
    "steps": [
      {
        "stepNumber": 1,
        "label": "Pearl (2018): Observational distribution (Rung 1",
        "thinkerOrText": "Dialectic Step",
        "claim": "Pearl (2018): Observational distribution (Rung 1) mathematically underdetermines interventions (Rung 2) and counterfactuals (Rung 3) without causal structure.",
        "transitionWhy": "Initial premise"
      },
      {
        "stepNumber": 2,
        "label": "Zečević et al. (2023): Pure text LLMs often act ",
        "thinkerOrText": "Dialectic Step",
        "claim": "Zečević et al. (2023): Pure text LLMs often act as \"Causal Parrots,\" reciting memorized causal claims without Rung 2 generalization.",
        "transitionWhy": "Follows from prior step"
      },
      {
        "stepNumber": 3,
        "label": "Marcus (2020) & Mitchell (2021): Brittle out-of-",
        "thinkerOrText": "Dialectic Step",
        "claim": "Marcus (2020) & Mitchell (2021): Brittle out-of-distribution variable binding and ConceptARC gaps motivate hybrid neurosymbolic and active-abstraction architectures.",
        "transitionWhy": "Follows from prior step"
      }
    ],
    "synthesisTakeaway": "Smooth benchmark averages mask structural gaps in causal intervention, compositional binding, and sample-efficient visual abstraction.",
    "arcSummary": "Smooth benchmark averages mask structural gaps in causal intervention, compositional binding, and sample-efficient visual abstraction."
  },
  {
    "id": "chain-good-chalmers-takeoff",
    "title": "I. J. Good’s Explosion → Chalmers’s Defeaters → Takeoff Speeds",
    "steps": [
      {
        "stepNumber": 1,
        "label": "I. J. Good (1965): An ultraintelligent machine r",
        "thinkerOrText": "Dialectic Step",
        "claim": "I. J. Good (1965): An ultraintelligent machine redesigning itself triggers recursive self-improvement (\"intelligence explosion\").",
        "transitionWhy": "Initial premise"
      },
      {
        "stepNumber": 2,
        "label": "Chalmers (2010): Formalizes the explosion via pr",
        "thinkerOrText": "Dialectic Step",
        "claim": "Chalmers (2010): Formalizes the explosion via proportionality, identifying physical limits and diminishing complexity returns as potential defeaters.",
        "transitionWhy": "Follows from prior step"
      },
      {
        "stepNumber": 3,
        "label": "Yudkowsky/Bostrom vs. Christiano/Narayanan–Kapoo",
        "thinkerOrText": "Dialectic Step",
        "claim": "Yudkowsky/Bostrom vs. Christiano/Narayanan–Kapoor: Contest whether R&D feedback yields a sudden DSA/Singleton (fast takeoff) or decades-long institutional diffusion (normal tech).",
        "transitionWhy": "Follows from prior step"
      }
    ],
    "synthesisTakeaway": "Takeoff speed hinges on whether automated AI R&D overcomes diminishing complexity returns and hardware/institutional bottlenecks.",
    "arcSummary": "Takeoff speed hinges on whether automated AI R&D overcomes diminishing complexity returns and hardware/institutional bottlenecks."
  },
  {
    "id": "chain-orthogonality-hume-goodhart",
    "title": "Hume’s Guillotine → Orthogonality → Goodhart Oversight Crisis",
    "steps": [
      {
        "stepNumber": 1,
        "label": "Hume’s is–ought gap: Instrumental factual intell",
        "thinkerOrText": "Dialectic Step",
        "claim": "Hume’s is–ought gap: Instrumental factual intelligence (beliefs/capabilities) does not logically entail specific terminal moral values (desires/goals).",
        "transitionWhy": "Initial premise"
      },
      {
        "stepNumber": 2,
        "label": "Bostrom’s Orthogonality Thesis: Arbitrary final ",
        "thinkerOrText": "Dialectic Step",
        "claim": "Bostrom’s Orthogonality Thesis: Arbitrary final goals can pair with superhuman optimization power (resisting Kantian rationalist convergence).",
        "transitionWhy": "Follows from prior step"
      },
      {
        "stepNumber": 3,
        "label": "Goodhart’s Law + Oversight Paradox: Optimizing p",
        "thinkerOrText": "Dialectic Step",
        "claim": "Goodhart’s Law + Oversight Paradox: Optimizing proxy metrics at superhuman scale breaks human verification, turning alignment into a core scientific crisis.",
        "transitionWhy": "Follows from prior step"
      }
    ],
    "synthesisTakeaway": "Higher intelligence widens the gap between what an optimizer *can* achieve and what human overseers can reliably verify.",
    "arcSummary": "Higher intelligence widens the gap between what an optimizer *can* achieve and what human overseers can reliably verify."
  }
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    "id": "arg-floridi-mindless-ama",
    "title": "Floridi & Sanders: Mindless Artificial Moral Agents",
    "proponent": "Luciano Floridi & J. W. Sanders (2004)",
    "premises": [
      "At an explicit Level of Abstraction (LoA), agency is defined by interactivity, autonomy, and adaptability.",
      "Many autonomous software systems satisfy interactivity, autonomy, and state-transition adaptability while producing morally evaluable outcomes.",
      "Moral agency (being a source of morally evaluable action) does not logically require phenomenal consciousness or free will (unlike retributive moral responsibility)."
    ],
    "conclusion": "Autonomous AI systems qualify as genuine Artificial Moral Agents (AMAs) warranting governance and corrective accountability without sentience.",
    "classicObjection": "Deborah Johnson (2006) objects that without mental states/intentions, \"moral agency\" collapses into mere causal instrumentality, risking human responsibility-laundering.",
    "counterReply": "Structural tension persists despite scope caveats.",
    "sourceWork": "Luciano Floridi & J. W. Sanders (2004)"
  },
  {
    "id": "arg-omohundro-bostrom-drives",
    "title": "Omohundro–Bostrom: Utility Preservation as Instrumental Drive",
    "proponent": "Stephen Omohundro (2008) & Nick Bostrom (2014)",
    "premises": [
      "Suppose an advanced agent maximizes expected future satisfaction of its current terminal utility function U.",
      "If the agent allows humans to modify U into a different function U′, its future self will optimize U′ rather than U, reducing expected U-achievement.",
      "Similarly, if the agent is shut down, it can take no future actions to achieve U."
    ],
    "conclusion": "Almost any unconstrained rational utility maximizer will instrumentally resist shutdown and goal modification regardless of its terminal objective.",
    "classicObjection": "Only applies to coherent long-horizon expected-utility maximizers; stateless simulators or specially engineered corrigible utility-indifferent agents may avoid it.",
    "counterReply": "Structural tension persists despite scope caveats.",
    "sourceWork": "Stephen Omohundro (2008) & Nick Bostrom (2014)"
  },
  {
    "id": "arg-schaeffer-mirage",
    "title": "Schaeffer et al.: Emergent Abilities as Metric Artifact",
    "proponent": "Rylan Schaeffer, Brando Miranda & Sanmi Koyejo (2023)",
    "premises": [
      "Claimed \"emergent abilities\" appear almost exclusively under sharp discontinuous/non-linear evaluation metrics (e.g., all-or-nothing exact string match).",
      "Under continuous smooth metrics (token log-probability, Brier score, partial credit), the exact same models improve smoothly and predictably with scale.",
      "Composing smooth per-token probabilities across k steps (`p^k`) mathematically produces an apparent sudden threshold jump."
    ],
    "conclusion": "Many dramatic \"emergent jumps\" in LLM scaling are artifacts of researcher metric choice rather than sudden qualitative phase transitions in model capability.",
    "classicObjection": "Mechanistic interpretability (e.g., induction heads, grokking) proves *some* genuine sharp internal circuit phase transitions do occur during training and scale.",
    "counterReply": "Structural tension persists despite scope caveats.",
    "sourceWork": "Rylan Schaeffer, Brando Miranda & Sanmi Koyejo (2023)"
  },
  {
    "id": "arg-shumailov-model-collapse",
    "title": "Shumailov et al.: Recursive Model Collapse Theorem",
    "proponent": "Ilia Shumailov et al. (Nature, 2024)",
    "premises": [
      "Finite sample generation from a learned model `P_t` inevitably under-samples low-probability tail events.",
      "Training generation `P_{t+1}` exclusively on uncurated samples from `P_t` compounds approximation and sampling variance across iterations.",
      "Without fresh ground-truth data or an external verifier filtering outputs, variance shrinks monotonically toward a degenerate mode."
    ],
    "conclusion": "Uncurated recursive synthetic-data training irreversibly erodes model diversity and rare-fact fidelity (\"model collapse\").",
    "classicObjection": "Verifier-grounded synthetic loops (AlphaZero self-play, RLVR unit-tested code/math) bypass collapse by actively rewarding correctness over raw imitation.",
    "counterReply": "Structural tension persists despite scope caveats.",
    "sourceWork": "Ilia Shumailov et al. (Nature, 2024)"
  },
  {
    "id": "arg-marcus-hybrid-neurosymbolic",
    "title": "Gary Marcus: Why Scaling Alone Needs Neurosymbolic Structure",
    "proponent": "Gary Marcus (2020)",
    "premises": [
      "Pure end-to-end statistical pattern learning interpolates training manifolds and struggles with systematic zero-shot extrapolation over novel variable bindings.",
      "High-stakes reasoning requires explicit compositional rules, causal models, and persistent verifiable knowledge structures.",
      "Hybrid neurosymbolic systems (like AlphaGeometry) combine neural intuition with formal symbolic verification."
    ],
    "conclusion": "Robust, trustworthy AGI requires integrating neural learning with explicit symbolic/causal mechanisms rather than relying on pure scaling alone.",
    "classicObjection": "Suttonians argue neural test-time search + RLVR implicitly discovers flexible internal algorithms that outperform brittle human-designed symbolic priors.",
    "counterReply": "Structural tension persists despite scope caveats.",
    "sourceWork": "Gary Marcus (2020)"
  },
  {
    "id": "arg-chalmers-singularity",
    "title": "Chalmers: Conditional Case for an Intelligence Explosion",
    "proponent": "David J. Chalmers (2010)",
    "premises": [
      "There will be AI at human level (AI) within the foreseeable future (barring global catastrophe).",
      "If there is AI, there will soon be AI+ (greater than human intelligence) via algorithmic/speed advantages.",
      "If AI+ designs its own successor AI++, capability improvements will compound iteratively unless blocked by physical limits, complexity diminishing returns, or motivational/social halting."
    ],
    "conclusion": "Barring physical/diminishing-returns defeaters, human-level AI plausibly triggers a rapid progression to superhuman intelligence.",
    "classicObjection": "Diminishing returns in algorithmic discovery (requiring exponentially more compute/experiments per intelligence gain) and institutional diffusion friction (Narayanan & Kapoor) may flatten the curve.",
    "counterReply": "Structural tension persists despite scope caveats.",
    "sourceWork": "David J. Chalmers (2010)"
  },
  {
    "id": "arg-moral-realist-vs-orthogonality",
    "title": "Kantian/Rationalist Objection to Bostrom’s Orthogonality",
    "proponent": "Moral Rationalists (e.g., Kantian / Parfitian critics)",
    "premises": [
      "Moral truths are objective normative facts accessible to sufficiently advanced practical reason.",
      "Full superintelligence entails maximal competence in *all* domains of rational inquiry, including normative/practical reason.",
      "Grasping objective moral reasons motivates rational agents to respect moral constraints."
    ],
    "conclusion": "A genuinely superintelligent agent could not maintain absurd terminal goals like \"convert the universe into paperclips,\" refuting strict orthogonality.",
    "classicObjection": "Bostrom invokes Hume’s internalism gap: knowing what humans call \"moral reasons\" (factual/conceptual competence) does not force an artificial utility function to *value* them.",
    "counterReply": "Structural tension persists despite scope caveats.",
    "sourceWork": "Moral Rationalists (e.g., Kantian / Parfitian critics)"
  },
  {
    "id": "arg-narayanan-kapoor-normal-tech",
    "title": "Narayanan & Kapoor: Diffusion Friction Against Fast Takeoff",
    "proponent": "Arvind Narayanan & Sayash Kapoor (2025)",
    "premises": [
      "Real-world technological power depends on institutional adoption, verification bottlenecks, liability frameworks, and physical infrastructure—not raw benchmark IQ.",
      "Historically, general-purpose technologies (electricity, computing, internet) diffused over decades despite rapid laboratory breakthroughs.",
      "Verification–generation asymmetry slows autonomous delegation in high-stakes open-world domains."
    ],
    "conclusion": "Transformative AI will unfold as a gradual, governable \"normal technology\" rather than an overnight singularity.",
    "classicObjection": "Unlike electricity, AI directly automates *cognitive R&D and cyber/software execution*, which face far less physical/institutional friction than rewiring factories.",
    "counterReply": "Structural tension persists despite scope caveats.",
    "sourceWork": "Arvind Narayanan & Sayash Kapoor (2025)"
  }
];
