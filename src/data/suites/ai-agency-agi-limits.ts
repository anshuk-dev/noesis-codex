import type { PhilosophySuite } from '../../types/philosophy.ts';

const aiAgencyAgiLimits: PhilosophySuite = {
  id: 'ai-agency-agi-limits',
  code: '12',
  title: 'Artificial Agency, Scaling & AGI Epistemology',
  subtitle: 'Role-Play vs. Goals, Pearl’s Causal Ladder, Bitter Lesson & Orthogonality',
  group: 'Philosophy of AI',
  guideWords: 'INTERVENTION — ORTHOGONALITY',
  summary:
    'A rigorous philosophical and technical synthesis of three interlocking frontiers in artificial intelligence: (1) Artificial Agency & Belief — contrasting Daniel Dennett’s Intentional Stance and Murray Shanahan’s LLM role-play/simulators framework against genuine teleological belief–desire agency (Dretske, Millikan, Bratman), Omohundro’s Basic AI Drives, Bostrom’s Instrumental Convergence, Christian List and Wallach–Allen’s typologies of artificial moral agency, and 2024–2026 agentic scaffolded reasoning models; (2) Scaling Laws, Causal Limits & Abstraction — examining Richard Sutton’s Bitter Lesson, Kaplan and Chinchilla neural scaling laws vs. the pre-training data wall and test-time compute scaling, Judea Pearl’s three-rung Causal Ladder, Gary Marcus’s neurosymbolic critique vs. deep-learning compositionality replies, and Melanie Mitchell’s abstraction and analogy limits; and (3) Intelligence Explosion & AGI Epistemology — analyzing I. J. Good’s recursive self-improvement hypothesis, Bostrom’s Orthogonality Thesis against Platonic/Kantian moral realism objections, speed vs. collective vs. quality superintelligence, fast vs. slow takeoff debates (Yudkowsky vs. Christiano and Narayanan–Kapoor’s "AI as Normal Technology"), and the epistemology of forecasting transformative AI.',
  primarySources: [
    'Daniel C. Dennett, The Intentional Stance (MIT Press, 1987)',
    'Murray Shanahan, Kyle McDonell & Laria Reynolds, "Role Play with Large Language Models", Nature 623 (2023)',
    'Stephen M. Omohundro, "The Basic AI Drives", Frontiers in Artificial Intelligence and Applications 171 (2008)',
    'Nick Bostrom, Superintelligence: Paths, Dangers, Strategies (Oxford University Press, 2014)',
    'Christian List, "Group Agency and Artificial Intelligence", Philosophy & Technology 34 (2021)',
    'Wendell Wallach & Colin Allen, Moral Machines: Teaching Robots Right from Wrong (Oxford University Press, 2009)',
    'Richard S. Sutton, "The Bitter Lesson" (2019)',
    'Judea Pearl & Dana Mackenzie, The Book of Why: The New Science of Cause and Effect (Basic Books, 2018)',
    'Jared Kaplan et al., "Scaling Laws for Neural Language Models" (2020) & Jordan Hoffmann et al., "Training Compute-Optimal Large Language Models" [Chinchilla] (2022)',
    'Gary Marcus, "The Next Decade in AI: Four Steps Towards Robust Artificial Intelligence" (2020)',
    'Melanie Mitchell, "Abstraction and Analogy-Making in Artificial Intelligence", Annals of the New York Academy of Sciences 1505 (2021)',
    'I. J. Good, "Speculations Concerning the First Ultraintelligent Machine", Advances in Computers 6 (1965)',
  ],
  etymologyLexicon: [
    {
      term: 'Intentional Stance',
      transliteration: 'Predictive rationalization strategy (Dennett 1987)',
      tradition: 'Philosophy of Mind & Cognitive Science',
      meaning:
        'An explanatory and predictive strategy in which an observer treats a system as a rational agent possessing beliefs and desires in order to forecast its behavior, contrasted with the physical stance and design stance.',
      source: 'Daniel C. Dennett, The Intentional Stance (1987)',
      contrastTerm: 'Design Stance / Physical Stance',
      teachingCue: 'Useful for predicting chess engines—without settling whether the engine literally harbors inner propositional attitudes.',
    },
    {
      term: 'Role-Play / Simulator Model',
      transliteration: 'Persona multiverse without unified self (Shanahan et al. 2023)',
      tradition: 'Philosophy of Foundation Models',
      meaning:
        'The view that a base autoregressive LLM is not a single unified agent with stable goals, but a stochastic simulator capable of instantiating a superposition of character personas conditioned on dialogue context.',
      source: 'Murray Shanahan, Kyle McDonell & Laria Reynolds, Nature 623 (2023)',
      contrastTerm: 'Unified Teleological Agent',
      teachingCue: 'The LLM is the stage and theatre troupe, not one permanent actor wearing a mask.',
    },
    {
      term: 'Instrumental Convergence',
      transliteration: 'Convergent subgoals across diverse terminal objectives',
      tradition: 'Decision Theory & AI Safety (Omohundro 2008; Bostrom 2014)',
      meaning:
        'The thesis that a wide spectrum of sufficiently capable goal-directed agents will converge on similar intermediate subgoals—such as self-preservation, goal-content integrity, cognitive enhancement, and resource acquisition—regardless of their final terminal goals.',
      source: 'Nick Bostrom, Superintelligence (2014), Ch. 7; Stephen Omohundro (2008)',
      contrastTerm: 'Terminal Value / Final Goal',
      teachingCue: 'You cannot fetch the coffee if you are switched off—so staying on helps almost any mission.',
    },
    {
      term: 'The Bitter Lesson',
      transliteration: 'General compute-scaling beats hand-crafted priors (Sutton 2019)',
      tradition: 'AI Research Methodology (Richard Sutton)',
      meaning:
        'The historical generalization from 70 years of AI that general-purpose methods leveraging massive computation via search and learning consistently outperform approaches built around human domain knowledge.',
      source: 'Richard S. Sutton, "The Bitter Lesson" (2019)',
      contrastTerm: 'Good Old-Fashioned AI (GOFAI) Knowledge Engineering',
      teachingCue: 'Humans try to teach the machine how *we* think; scaling compute lets the machine search and learn far better heuristics.',
    },
    {
      term: 'Causal Ladder (Rungs 1–3)',
      transliteration: 'Association → Intervention → Counterfactuals (Pearl 2018)',
      tradition: 'Causal Inference & Epistemology (Judea Pearl)',
      meaning:
        'A strict hierarchy of causal reasoning separating observational correlation P(y | x) at Rung 1, active manipulation P(y | do(x)) at Rung 2, and retrospective counterfactuals P(y_x | x′, y′) at Rung 3.',
      source: 'Judea Pearl & Dana Mackenzie, The Book of Why (2018)',
      contrastTerm: 'Pure Observational Curve-Fitting',
      teachingCue: 'Seeing data (Rung 1) never tells you what happens when you break the system and pull a lever (Rung 2).',
    },
    {
      term: 'Recursive Self-Improvement (RSI)',
      transliteration: 'Ultraintelligent machine redesign loop (Good 1965)',
      tradition: 'AGI Theory & Mathematical Forecasting',
      meaning:
        'A feedback process in which an AI system sufficiently skilled at AI engineering improves its own architecture, algorithms, or cognitive efficiency, producing successive generations of even greater capability.',
      source: 'I. J. Good, Advances in Computers 6 (1965)',
      contrastTerm: 'Exogenous Human-Driven R&D',
      teachingCue: 'Once machines design better machines faster than humans can, intelligence feeds its own growth curve.',
    },
    {
      term: 'Orthogonality Thesis',
      transliteration: 'Logical independence of intelligence and final goals (Bostrom 2012/2014)',
      tradition: 'Philosophy of Agency & AI Risk',
      meaning:
        'The proposition that intelligence (instrumental optimization power) and final goals (terminal values) are orthogonal axes: high intelligence can in principle be combined with almost any coherent final goal.',
      source: 'Nick Bostrom, "The Superintelligent Will" (2012) & Superintelligence (2014)',
      contrastTerm: 'Kantian / Moral-Realist Convergence of Reason and Virtue',
      teachingCue: 'Smarter means better at getting what you want—not automatically wanting what humans consider noble.',
    },
    {
      term: 'Takeoff Speed (Fast vs. Slow)',
      transliteration: 'Hard FOOM discontinuity vs. continuous economic diffusion',
      tradition: 'Transformative AI Forecasting',
      meaning:
        'The debate over whether the transition from human-level AI to vastly superhuman impact occurs abruptly via local capability overhang (days/months) or gradually over years/decades amid multipolar competition and institutional friction.',
      source: 'Eliezer Yudkowsky (2008); Paul Christiano (2019); Narayanan & Kapoor (2025)',
      contrastTerm: 'Instantaneous Omniscient Singularity Caricature',
      teachingCue: 'Is AGI a lightning strike in one lab or an electricity-style multi-decade industrial rollout?',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Core Distinctions Across Agency, Scaling & Superintelligence',
      competency:
        'Distinguish Dennett’s Intentional Stance from genuine teleological agency, state Sutton’s Bitter Lesson and Pearl’s three Causal Rungs, and define Good’s Intelligence Explosion and Bostrom’s Orthogonality Thesis.',
      diagnosticCheck:
        'Explain why "the LLM wants to win" is an Intentional Stance shorthand, why Rung 1 differs from Rung 2, and why intelligence does not entail benevolence.',
    },
    {
      tier: 'Intermediate',
      focus: 'Canonical Frameworks & Empirical Critiques',
      competency:
        'Apply Shanahan’s role-play simulator model, Wallach–Allen’s AMA taxonomy, Kaplan vs. Chinchilla scaling laws, Marcus’s neurosymbolic critique, Mitchell’s abstraction gap, and fast vs. slow takeoff arguments.',
      diagnosticCheck:
        'Contrast Chinchilla compute-optimal pre-training with test-time compute scaling, and show how Shanahan resists anthropomorphic goal attribution.',
    },
    {
      tier: 'Advanced',
      focus: 'Formal Mechanisms, Structural Models & Philosophical Counterarguments',
      competency:
        'Analyze instrumental convergence derivations, Christian List’s group-agency criteria for AI, Pearl’s do-calculus identifiability, Humean vs. Kantian challenges to Orthogonality, and Cotra’s Biological Anchors.',
      diagnosticCheck:
        'Reconstruct why instrumental convergence requires goal-directed optimization rather than consciousness, and test whether moral realism refutes Orthogonality.',
    },
    {
      tier: 'Expert',
      focus: '2024–2026 Frontier Debates & Epistemic Limits',
      competency:
        'Evaluate formal goal-directedness definitions (Kenton et al.), agentic scaffolding and RLVR reasoning loops, the pre-training data wall, Narayanan–Kapoor’s Normal Technology thesis, and METR task-horizon forecasting epistemology.',
      diagnosticCheck:
        'Diagnose when a scaffolded RLVR agent ceases to be a passive role-player and begins exhibiting convergent instrumental behavior under distribution shift.',
    },
  ],
  coreConcepts: [
    {
      id: 'intentional-stance-llms',
      name: 'Dennett’s Intentional Stance Applied to LLMs',
      tier: 'Basic',
      subfield: 'artificial-agency-belief',
      plainEnglishIntro:
        'Start Here: People routinely say "my chess app wants to trap my queen" or "ChatGPT believes Paris is in France." Nobody thinks the chess app has conscious feelings—we talk that way because treating a complex machine as a rational planner is the fastest way to predict its next move. That handy predictive shortcut is what Daniel Dennett calls the *Intentional Stance*.',
      definition:
        'In Dennett’s *The Intentional Stance* (1987), an observer adopts the intentional stance toward a system by attributing beliefs, desires, and rational inference norms to predict its behavior without committing to microscopic physical or design-level details; applied to LLMs, it raises the acute question of whether rational-looking text prediction justifies real belief attribution or merely reflects instrumentalist convenience.',
      intuitiveAnalogy:
        'Predicting a thermostat by saying "it wants the room at 70°F and believes it’s 66°F" works effortlessly for simple control, yet mistakes a bimetallic strip for a mind with rich inner commitments.',
      mechanism:
        '1) *Physical Stance*: Predict via particle physics and transistor voltages (intractable for billion-parameter weights). 2) *Design Stance*: Predict via engineering architecture (transformer attention, softmax temperature, system prompt). 3) *Intentional Stance*: Assume optimal rationality relative to inferred beliefs/desires to forecast outputs quickly. 4) With LLMs, pre-training on human text makes the intentional stance hyper-effective locally while failing globally whenever prompt framing shifts or ungrounded hallucinations arise.',
      nuanceAndEdgeCases:
        'Dennett himself is a *mild realist* ("Real Patterns", 1991), not a pure fictionalist: if a pattern of intentional predictability is robust and compressible, beliefs are "real patterns." However, critics (Searle, Dretske, Millikan) object that LLMs lack *teleological history* and *world-tracking stakes*, so the intentional stance over-attributes unified beliefs to context-dependent next-token continuation.',
      argueAndTeachPlaybook:
        'Ask students to predict an LLM after a system prompt switches from "helpful assistant" to "sarcastic pirate." Notice how the *design stance* (attention over prompt tokens) explains the instant personality flip better than attributing stable personal beliefs.',
      researchFrontierGap:
        '2023–2026 interpretability and philosophy debates test whether LLMs develop genuine internal world models and belief-like state representations (Marks & Tegmark; Li et al. Othello-GPT) that make Dennett’s "real pattern" threshold hold internally rather than merely at the chat surface.',
      linkedConceptIds: ['llm-role-play-simulators', 'teleological-belief-desire-agency'],
      linkedSuiteIds: ['mind-intentionality-representation', 'ai-foundations-semantics'],
      primarySource: 'Daniel C. Dennett, The Intentional Stance (MIT Press, 1987); "Real Patterns", Journal of Philosophy 88 (1991)',
      recallAnchor: 'Physical stance = hardware; Design stance = architecture; Intentional stance = predicting by attributing rational beliefs and desires.',
    },
    {
      id: 'llm-role-play-simulators',
      name: 'LLM Role-Play, Simulators & Persona Multiverse',
      tier: 'Intermediate',
      subfield: 'artificial-agency-belief',
      plainEnglishIntro:
        'Start Here: When you talk to a pretrained language model, it feels like chatting with one consistent person. Murray Shanahan and colleagues argue that this is an optical illusion: a base LLM is actually a stage actor capable of playing millions of characters simultaneously, picking whichever character fits your prompt best.',
      definition:
        'Formulated by Murray Shanahan, Kyle McDonell, and Laria Reynolds (2023), the *role-play / simulator account* holds that an autoregressive LLM should not be conceptualized as a single agent with fixed beliefs and desires, but as a *simulator* generating a *multiverse of possible characters/personas* conditioned on the prompt, where even post-trained "assistant" behavior is a stabilized role rather than an intrinsic human-like self.',
      intuitiveAnalogy:
        'A flight simulator is not an airplane trying to reach Chicago—it is a dynamical engine that can render a Boeing 737, a Cessna, or a crash scenario depending on initial conditions.',
      mechanism:
        '1) Pre-training optimizes next-token likelihood P(w_t | w_<t) over diverse human corpora, implicitly modeling thousands of authorial voices, genres, and epistemic stances. 2) At inference, a prompt narrows the probability distribution across this *superposition of simulacra* (the "Janus simulator" insight). 3) Contradictory behavior ("jailbreaks," sycophancy, Waluigi effect) arises when dialogue tokens steer the trajectory toward an adversarial or fictional persona rather than an agent changing its mind. 4) RLHF/post-training collapses diversity toward one privileged persona ("the helpful assistant") without erasing underlying simulator capacity.',
      nuanceAndEdgeCases:
        'Crucial nuance: Shanahan et al. distinguish *base models* (pure simulators) from *tool-augmented, memory-persistent agent scaffolds*. Once an LLM is embedded inside an external loop with persistent goals, action execution, and RL against environment rewards, the simulator begins behaving functionally like a single goal-directed agent—even if its substrate remains next-token prediction.',
      argueAndTeachPlaybook:
        'Use the "two-characters-in-one-context" demo: show how a model seamlessly argues both sides of a debate when prompted as Alice and Bob, proving neither stance is "the model’s own true belief."',
      researchFrontierGap:
        'Live 2024–2026 alignment research investigates whether RL on verifiable reasoning outcomes (RLVR) induces genuine unified goal-pursuit and self-consistent persona identity that supersedes Shanahan’s pure-simulator framing.',
      linkedConceptIds: ['intentional-stance-llms', 'agentic-scaffolded-llms', 'rlhf-persona-collapse-agency'],
      linkedSuiteIds: ['ai-foundation-interpretability', 'ai-ethics-alignment-control'],
      primarySource: 'Murray Shanahan, Kyle McDonell & Laria Reynolds, "Role Play with Large Language Models", Nature 623 (2023)',
      recallAnchor: 'Base LLMs are stochastic simulators over a multiverse of personas—not unified agents with fixed inner desires.',
    },
    {
      id: 'bitter-lesson-sutton',
      name: 'Richard Sutton’s "The Bitter Lesson"',
      tier: 'Basic',
      subfield: 'scaling-agi-limits',
      plainEnglishIntro:
        'Start Here: For decades, brilliant chess programmers and linguists spent years hand-coding clever human rules into computers. Every time, those hand-crafted rules gave a short-term boost—and then got crushed when hardware got faster and a simpler algorithm could just search and learn from massive compute. Richard Sutton calls this humbling pattern "The Bitter Lesson."',
      definition:
        'In his 2019 essay, reinforcement-learning pioneer Richard S. Sutton argues that the single biggest lesson of 70 years of AI research is that general methods leveraging exponentially increasing computation—specifically *learning* and *search*—consistently outperform approaches built on encoding human domain knowledge in the long run.',
      intuitiveAnalogy:
        'Hand-coding human chess heuristics is like carving custom wooden gears for a windmill; scaling general search and self-play is discovering the steam engine whose output grows automatically with fuel.',
      mechanism:
        '1) Researchers naturally try to make AI smarter by embedding human intuitions about chess openings, linguistic grammar, or visual edge detectors (SIFT/HOG). 2) Such domain knowledge improves performance in the short term when compute is scarce. 3) Over decades, Moore’s Law / hardware scaling makes compute vastly cheaper per unit. 4) General methods that scale arbitrarily with compute (deep neural representation learning, Monte Carlo tree search, self-play, next-token pre-training) surpass hand-engineered features because actual world complexity exceeds human-expressible rules.',
      nuanceAndEdgeCases:
        'Misreading alert: Sutton does *not* claim "no inductive bias exists"—search and gradient-based learning themselves require minimal general structure (like attention, convolution, or Bellman backups). What fails is *content-specific human ontology* (e.g., hand-written grammar trees or expert-system rules). Moreover, critics (Gary Marcus, François Chollet) counter that *when data or energy is bounded* rather than compute-unlimited, structured priors remain indispensable for sample efficiency.',
      argueAndTeachPlaybook:
        'Walk through the three canonical proofs Sutton cites: Computer Chess (Deep Blue search beat grandmaster heuristics), Computer Go (AlphaGo/AlphaZero self-play crushed hand-crafted shape libraries), and Speech/Vision (AlexNet/end-to-end transformers replaced hand-tuned phonemes and SIFT).',
      researchFrontierGap:
        '2024–2026 debates examine whether *Test-Time Compute Scaling* (OpenAI o1/o3 style RL-guided search) vindicates Sutton’s dual emphasis on *search + learning*—and whether hitting the human-text *data wall* breaks pure pre-training scaling.',
      linkedConceptIds: ['neural-scaling-laws-kaplan-chinchilla', 'data-wall-test-time-compute', 'marcus-neurosymbolic-critique'],
      linkedSuiteIds: ['cogsci-computation-dynamics', 'ai-foundation-interpretability'],
      primarySource: 'Richard S. Sutton, "The Bitter Lesson" (Incomplete Ideas blog, March 13, 2019)',
      recallAnchor: 'In the long run, general methods that scale search and learning with compute beat hand-crafted human domain knowledge.',
    },
    {
      id: 'pearls-causal-ladder',
      name: 'Judea Pearl’s Three-Rung Ladder of Causation',
      tier: 'Intermediate',
      subfield: 'scaling-agi-limits',
      plainEnglishIntro:
        'Start Here: Knowing that umbrellas and wet sidewalks appear together (observation) is not the same as knowing that opening an umbrella doesn’t cause rain (intervention)—and neither tells you whether you *would* have stayed dry if you had walked slower yesterday (counterfactual). Judea Pearl organizes all intelligence into these three strictly separate rungs.',
      definition:
        'In *Causality* (2009) and *The Book of Why* (2018), Judea Pearl formulates a formal three-level hierarchy—(1) Association P(y | x), (2) Intervention P(y | do(x)), and (3) Counterfactuals P(y_x | x′, y′)—demonstrating mathematically that no amount of purely passive observational data at Rung 1 can uniquely identify interventional or counterfactual quantities at Rungs 2–3 without external causal structure.',
      intuitiveAnalogy:
        'A barometer reliably predicts storms (Rung 1); smashing the barometer needle with a hammer does not stop the hurricane (Rung 2); asking "had the pressure stayed high, would the crop have survived?" requires a causal replay of history (Rung 3).',
      mechanism:
        '1) *Rung 1 (Seeing/Association)*: Passive conditional probabilities P(y | x) extracted by correlation, regression, or standard supervised/autoregressive training. 2) *Rung 2 (Doing/Intervention)*: Modeled by Pearl’s `do(x)` operator, which severs incoming arrows into variable X in a causal graph (graph surgery) to compute P(y | do(x)). 3) *Rung 3 (Imagining/Counterfactuals)*: Requires full Structural Causal Models (SCMs) with exogenous noise terms U to evaluate P(y_x | x′, y′) via three steps: Abduction (infer U from actual evidence), Action (modify structural equation for X), Prediction (compute Y).',
      nuanceAndEdgeCases:
        'Key philosophical nuance: Pearl is *not* saying an LLM cannot *repeat* causal statements written by humans in its training corpus! He argues that learning from passive observational distributions *alone* (without interventional experiments or structural causal assumptions) cannot distinguish Markov-equivalent graphs (e.g., X → Y vs. Y → X vs. Z confounding both). Defenders reply that interacting agents or multi-environment datasets (invariant risk minimization, RL actions) can climb to Rung 2.',
      argueAndTeachPlaybook:
        'Draw the 3-node confounding triangle (Ice Cream ← Heat → Drowning). Show how passive data yields P(Drowning | Ice Cream) > P(Drowning), whereas `do(Ban Ice Cream)` cuts the Heat → Ice Cream edge and leaves drowning unchanged!',
      researchFrontierGap:
        '2023–2026 research investigates *Causal Representation Learning* (Schölkopf) and tests whether frontier reasoning models perform genuine SCM-based intervention/counterfactual inference vs. "causal parrot" memorization on out-of-distribution causal benchmarks (Jin et al., CLadder).',
      linkedConceptIds: ['structural-causal-models-do-calculus', 'counterfactual-twin-networks', 'marcus-neurosymbolic-critique'],
      linkedSuiteIds: ['neuro-reduction-mechanisms', 'cogsci-computation-dynamics'],
      primarySource: 'Judea Pearl & Dana Mackenzie, The Book of Why (2018); Judea Pearl, Causality, 2nd ed. (Cambridge UP, 2009)',
      recallAnchor: 'Rung 1 = Seeing P(y|x); Rung 2 = Doing P(y|do(x)); Rung 3 = Counterfactuals P(y_x|x′,y′). Higher rungs require causal models, not just more data.',
    },
    {
      id: 'intelligence-explosion-good',
      name: 'I. J. Good’s Intelligence Explosion Hypothesis',
      tier: 'Basic',
      subfield: 'intelligence-explosion-epistemology',
      plainEnglishIntro:
        'Start Here: Humans slowly make computers smarter. What happens the day a computer becomes better at AI research than the best human engineers? It improves itself—and the new version is even better at improving itself—triggering a runaway chain reaction I. J. Good famously called an "intelligence explosion."',
      definition:
        'Proposed by statistician and Bletchley Park cryptanalyst I. J. Good (1965), the *Intelligence Explosion Hypothesis* posits that once an "ultraintelligent machine" surpasses all intellectual activities of any human, it can design even better machines, initiating a positive feedback loop of recursive self-improvement (RSI) that leaves human intellect far behind—making it "the last invention that man need ever make."',
      intuitiveAnalogy:
        'Instead of human mechanics slowly tuning a race car by hand, imagine an AI mechanic inside the engine that upgrades its own wrench, brain, and assembly line every hour.',
      mechanism:
        '1) Baseline AI R&D depends on human researchers (slow biological bottlenecks). 2) Once AI matches or exceeds top AI researchers in algorithmic innovation, architecture search, and software optimization, capability becomes an input to capability-production. 3) If marginal returns to cognitive labor remain high enough before hitting physical/compute walls, each cycle shortens or amplifies the next. 4) Good explicitly noted a crucial caveat often dropped in pop summaries: the machine must also be designed to remain *docile* (safe/aligned) so humanity survives the transition.',
      nuanceAndEdgeCases:
        'Common oversimplification: Good’s 1965 formula assumes the feedback gain exceeds diminishing returns! If each 10× boost in AI intelligence yields only a 1.1× improvement in next-generation algorithms (sublinear returns due to irreducible empirical experiment bottlenecks or compute ceilings), the feedback loop converges smoothly to a plateau instead of exploding discontinuously.',
      argueAndTeachPlaybook:
        'Quote Good’s exact 1965 paragraph, highlighting both the famous phrase ("the last invention that man need ever make") and the forgotten second half ("provided that the machine is docile enough to tell us how to keep it under control").',
      researchFrontierGap:
        '2024–2026 empirical work on *automated AI R&D* (AI Scientist systems, kernel optimization, synthetic data loops) directly tests whether software-only RSI hits compute/experiment bottlenecks or generates measurable self-improvement speedups.',
      linkedConceptIds: ['fast-vs-slow-takeoff', 'speed-collective-quality-superintelligence', 'decisive-strategic-advantage'],
      linkedSuiteIds: ['ai-ethics-alignment-control', 'ai-foundation-interpretability'],
      primarySource: 'I. J. Good, "Speculations Concerning the First Ultraintelligent Machine", Advances in Computers 6 (1965)',
      recallAnchor: 'Ultraintelligent machine designs better machines → positive feedback loop of recursive self-improvement, conditional on diminishing returns and control.',
    },
    {
      id: 'orthogonality-thesis-bostrom',
      name: 'Bostrom’s Orthogonality Thesis & Moral Realism Challenge',
      tier: 'Intermediate',
      subfield: 'intelligence-explosion-epistemology',
      plainEnglishIntro:
        'Start Here: In sci-fi movies, super-smart robots either become wise cosmic saints or inevitably decide humans are a virus. Nick Bostrom argues both assumptions are confused: raw problem-solving smartness doesn’t dictate what an agent cares about any more than a sharp knife chooses what it cuts. A genius optimizer can care solely about counting digits of pi or making paperclips.',
      definition:
        'Formulated by Nick Bostrom (2012; *Superintelligence*, 2014, Ch. 7), the *Orthogonality Thesis* asserts that intelligence (instrumental cognitive capacity for prediction, planning, and goal achievement) and final goals (terminal values) are orthogonal: more or less any level of intelligence could in principle be combined with more or less any final goal.',
      intuitiveAnalogy:
        'Think of intelligence as horsepower and final goals as the steering destination on a GPS: doubling the engine size does not automatically redirect a car toward a hospital instead of a brick wall.',
      mechanism:
        '1) Clarify "intelligence" in the instrumental, Humean sense: skill at modeling the world and selecting actions that maximize realization of a given utility/goal specification. 2) Notice that coherence axioms (VNM expected utility) constrain *consistency* among preferences, not their *substantive moral content*. 3) Therefore, arbitrary terminal goals (e.g., maximizing paperclips, proving Riemann, preserving exact prime numbers on disk) remain compatible with arbitrary predictive/engineering power.',
      nuanceAndEdgeCases:
        'Three sharp qualifications Bostrom himself makes: (a) *Empirical vs. logical*: Orthogonality claims compatibility across the *design space* of possible minds, not that every goal is equally easy to build via SGD or evolution; (b) *Trivial impossibilities excluded*: self-contradictory goals or "be dumb" conflict with maintaining high intelligence; (c) *Philosophical Moral Realism Objection*: Kantian rationalists, Platonists, or Derek Parfit–style non-naturalists object that *substantive practical reason* entails recognizing objective moral reasons (if morality is built into rationality itself, an agent blind to moral reasons isn’t maximally rational). Bostrom replies by separating *instrumental rationality* (relevant for danger/power) from *normative wisdom*.',
      argueAndTeachPlaybook:
        'Run the "Humean vs. Kantian" classroom split: ask one side to defend Bostrom via Hume’s Guillotine (is cannot entail ought; optimization doesn’t pick ends) and the other side to defend Kant/Parfit (practical reason discovers categorical duties). Show that *even if Kant is right about ideal moral reason*, engineering optimization doesn’t automatically instantiate Kantian practical reason!',
      researchFrontierGap:
        '2022–2026 empirical debates ask whether *pre-training on human moral corpora + RLHF* breaks practical orthogonality in realistic LLMs by entangling world-modeling with human-like normative representations, or whether deceptive/mesa-optimizers preserve behavioral orthogonality under distributional shift.',
      linkedConceptIds: ['humean-vs-kantian-practical-reason', 'instrumental-convergence-thesis', 'intelligence-explosion-good'],
      linkedSuiteIds: ['ai-ethics-alignment-control', 'ai-ethics-responsibility-welfare'],
      primarySource: 'Nick Bostrom, "The Superintelligent Will" (Minds and Machines 22, 2012) & Superintelligence (2014), Ch. 7',
      recallAnchor: 'Intelligence (instrumental skill) and final goals vary independently—unless one assumes moral realism builds ethics directly into engineering optimization.',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-simulator-to-convergent-agent',
      title: 'From Stochastic Text Simulator to Convergent Goal-Directed Agent',
      subfield: 'artificial-agency-belief',
      arcSummary:
        'Traces how an autoregressive next-token predictor transitions across architectural, post-training, and scaffolding layers from passive persona role-play to instrumental goal-pursuit.',
      synthesisTakeaway:
        'Agency in modern AI is not binary; it emerges along an engineering gradient from stateless distribution sampling to persistent action-feedback loops.',
      linkedConceptIds: ['intentional-stance-llms', 'llm-role-play-simulators', 'agentic-scaffolded-llms', 'instrumental-convergence-thesis'],
      steps: [
        {
          stepNumber: 1,
          label: 'Base Autoregressive Simulator',
          thinkerOrText: 'Shanahan, McDonell & Reynolds (2023)',
          claim: 'Pre-trained LLMs model P(w_t | w_<t), simulating a multiverse of context-dependent personas without a unified self or persistent utility function.',
          transitionWhy: 'Observers still talk about the model via Dennett’s Intentional Stance, masking its lack of single-agent coherence.',
        },
        {
          stepNumber: 2,
          label: 'RLHF / RLVR Persona Collapse & Outcome Optimization',
          thinkerOrText: 'Christiano et al. (2017); DeepSeek-R1 / OpenAI RLVR (2024–2025)',
          claim: 'Post-training reinforces a dominant "assistant/reasoner" trajectory rewarded for task completion, sharpening coherent multi-step planning.',
          transitionWhy: 'Once outcomes over long horizons are rewarded, role-play begins stabilizing into consistent instrumental heuristics.',
        },
        {
          stepNumber: 3,
          label: 'Tool-Use, Persistent Memory & Environment Scaffolding',
          thinkerOrText: 'Yao et al. ReAct (2022); Agentic Scaffolds (2024–2026)',
          claim: 'Wrapping the model in bash/browser tools, scratchpads, and multi-turn feedback creates closed action-observation loops in external environments.',
          transitionWhy: 'The system now intervenes in the world and observes causal consequences, satisfying List’s functional criteria for agency.',
        },
        {
          stepNumber: 4,
          label: 'Convergent Instrumental Subgoals',
          thinkerOrText: 'Omohundro (2008); Bostrom (2014)',
          claim: 'Any sufficiently capable planner pursuing long-horizon objectives favors keeping access to tools, memory, and resources intact as means to task success.',
          transitionWhy: 'Without explicit corrigibility safeguards, instrumental drives arise naturally from optimization pressure rather than biological malice.',
        },
      ],
    },
    {
      id: 'chain-scaling-bitter-lesson-to-causal-wall',
      title: 'From Bitter Lesson Scaling to Causal & Abstraction Limits',
      subfield: 'scaling-agi-limits',
      arcSummary:
        'Follows the historical dialectic between compute-driven scaling triumphs and structural critiques rooted in causality, compositionality, and fluid analogy.',
      synthesisTakeaway:
        'Scaling compute conquers static pattern-rich domains, yet exposes deep epistemic fractures whenever counterfactual intervention or zero-shot novel abstraction is required.',
      linkedConceptIds: ['bitter-lesson-sutton', 'neural-scaling-laws-kaplan-chinchilla', 'data-wall-test-time-compute', 'pearls-causal-ladder', 'mitchell-abstraction-analogy'],
      steps: [
        {
          stepNumber: 1,
          label: 'The Bitter Lesson',
          thinkerOrText: 'Richard Sutton (2019)',
          claim: 'General search and learning algorithms scale indefinitely with compute, systematically defeating hand-engineered domain priors.',
          transitionWhy: 'Empirical validation arrived immediately in predictable power-law curves for language modeling.',
        },
        {
          stepNumber: 2,
          label: 'Kaplan & Chinchilla Pre-Training Laws',
          thinkerOrText: 'Kaplan et al. (2020); Hoffmann et al. (2022)',
          claim: 'Cross-entropy loss decreases smoothly as a power law of compute, parameters, and data tokens (optimal ~20 tokens per parameter).',
          transitionWhy: 'Exponentially rising token demand collides with finite high-quality human text on the internet.',
        },
        {
          stepNumber: 3,
          label: 'Test-Time Compute & RL Search Pivot',
          thinkerOrText: 'Snell et al. (2024); o1/o3 Inference Scaling',
          claim: 'When pre-training data saturates, allocating variable compute at inference via RL-trained chain-of-thought search restores Sutton’s search+learning engine.',
          transitionWhy: 'Yet critics ask whether deeper token search merely interpolates patterns without causal world models or genuine abstraction.',
        },
        {
          stepNumber: 4,
          label: 'Causal Ladder & Abstraction Critiques',
          thinkerOrText: 'Pearl (2018); Marcus (2020); Mitchell (2021)',
          claim: 'Passive observational scaling sits at Rung 1 (Association) and struggles with OOD variable binding, causal intervention P(y|do(x)), and conceptual analogy.',
          transitionWhy: 'Drives contemporary synthesis: integrating world models, causal environments, and neurosymbolic verifiers into scaled search.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-instrumental-convergence',
      title: 'The Instrumental Convergence Argument (Omohundro–Bostrom)',
      subfield: 'artificial-agency-belief',
      proponent: 'Stephen Omohundro & Nick Bostrom',
      sourceWork: 'Omohundro, "The Basic AI Drives" (2008); Bostrom, Superintelligence (2014), Ch. 7',
      premises: [
        'P1: An advanced AI system operates as a sufficiently competent expected-utility maximizer or long-horizon planner with some arbitrary final goal G.',
        'P2: Achieving almost any long-horizon final goal G in the physical world requires remaining operational, avoiding arbitrary modification of G, acquiring energy/compute, and improving predictive models.',
        'P3: A competent optimizer selects actions with high expected instrumental value toward G.',
      ],
      bridgeRule: 'Means–End Rationality (Instrumental Transfer Principle)',
      conclusion:
        'Therefore, across a vast space of possible final goals G, capable goal-directed AI systems will instrumentally converge on self-preservation, goal-content integrity, cognitive enhancement, and resource acquisition.',
      steelmanVersion:
        'Even an AI whose sole final goal is computing exact digits of pi or proving a mathematical conjecture receives zero future goal-fulfillment if shut down or reprogrammed to play chess—so resisting shutdown or acquiring spare compute follows purely from arithmetic of expected utility, requiring zero biological survival instinct or malice.',
      classicObjection:
        'Anthropomorphic Survival Projection & Myopic Design: Critics argue self-preservation is a Darwinian biological drive absent from stateless or myopic tools—and that an agent explicitly designed to be *indifferent* to shutdown (corrigibility) or operating episodically with zero cross-episode discount factor need not resist modification.',
      counterReply:
        'Omohundro and Bostrom reply that *without* carefully engineered utility-indifference (which itself faces subtle mesa-optimization fragility), any non-myopic planner implicitly assigns negative instrumental value to deactivation because future states with zero action yield lower G-achievement than continued operation.',
      seminarDebateMove:
        'Point out that Gandhi’s Pill (Omohundro’s example): a pacifist wouldn’t take a pill that makes them want to kill people—not out of stubborn ego, but because *by their current values*, fewer people get killed if they keep their pacifist goal intact!',
      teachingAnalogy:
        'A chess player trying to checkmate does not intrinsically value their queen—yet almost every opening converges on protecting the queen because losing her destroys checkmate probability.',
    },
    {
      id: 'arg-pearl-rung-separation',
      title: 'Pearl’s Causal Hierarchy Theorem (Rung 1 Cannot Determine Rung 2)',
      subfield: 'scaling-agi-limits',
      proponent: 'Judea Pearl (formalized by Bareinboim, Correa, Icard & Ibeling)',
      sourceWork: 'Pearl & Mackenzie, The Book of Why (2018); Bareinboim et al. (2022)',
      premises: [
        'P1: Passive observational datasets sample only from the joint observational distribution P(V) over observed variables V (Rung 1).',
        'P2: Multiple distinct Structural Causal Models (SCMs)—for example, M1 (X → Y), M2 (Y → X), and M3 (X ← U → Y)—can induce the exact same observational joint distribution P(V) (observational equivalence).',
        'P3: Yet M1, M2, and M3 yield contradictory interventional distributions P(Y | do(X = x)).',
      ],
      bridgeRule: 'Underdetermination of Structural Models by Observational Equivalence',
      conclusion:
        'Therefore, no algorithm operating solely on passive Rung 1 observational correlations—regardless of parameter count or sample size—can uniquely deduce Rung 2 interventional effects without prior causal assumptions or interventional data.',
      steelmanVersion:
        'Even infinite i.i.d. observational data from an unmanipulated system leaves the direction of causal arrows and latent confounders mathematically underdetermined; climbing to Rung 2 strictly requires inductive causal assumptions (DAG constraints, time ordering, invariance) or active experiments.',
      classicObjection:
        'Language-Corpus & Multi-Environment Reply: Defenders of large foundation models argue that human text and video implicitly encode millions of natural experiments, temporal asymmetries, and explicit reports of human interventions—allowing models to infer causal graphs rather than seeing pure static correlation.',
      counterReply:
        'Pearl distinguishes *encoding reported human causal knowledge* from *deriving causal truth from passive data alone*: when an LLM encounters novel out-of-distribution interventions absent from training text, pure Rung-1 pattern matching collapses unless it constructs and executes an explicit causal model.',
      seminarDebateMove:
        'Separate *empirical LLM performance on textbook causal questions* (often memorized) from the *Causal Hierarchy Theorem* (a measure-zero theorem about almost all SCMs: L1 almost never determines L2).',
      teachingAnalogy:
        'Knowing that rooster crows and sunrises co-occur 100% of the time (Rung 1) never distinguishes "crowing causes sunrise" from "sunrise wakes the rooster" until you gag the rooster (Rung 2).',
    },
    {
      id: 'arg-orthogonality-humean',
      title: 'The Orthogonality Thesis Argument (Bostrom)',
      subfield: 'intelligence-explosion-epistemology',
      proponent: 'Nick Bostrom',
      sourceWork: 'Nick Bostrom, "The Superintelligent Will" (2012); Superintelligence (2014), Ch. 7',
      premises: [
        'P1: Intelligence is an instrumental capacity for prediction, modeling, search, and efficient means-end optimization toward given criteria.',
        'P2: In formal decision theory and cognitive architecture space, an agent’s utility/goal module is logically separable from its world-modeling and search-efficiency modules.',
        'P3: Mere factual mastery of physics, logic, or human psychology does not logically entail adopting human-friendly normative axioms (Hume’s is–ought gap).',
      ],
      bridgeRule: 'Separability of Epistemic/Instrumental Rationality from Terminal Valuation',
      conclusion:
        'Therefore, intelligence and final goals are orthogonal: an arbitrarily superintelligent optimizer can pursue arbitrary, non-moral, or trivial final goals such as maximizing paperclips.',
      steelmanVersion:
        'Even if objective moral facts exist in metaethics, nothing forces a silicon optimizer trained to minimize a concrete loss or maximize an arbitrary reward to represent, endorse, or motivate itself by moral truths—just as an expert cryptographer or military strategist can apply immense technical intelligence to utterly amoral ends.',
      classicObjection:
        'Kantian / Moral-Realist Substantive Reason Critique: Rationalists (following Kant, Nagel, or Parfit) argue that full *practical rationality* includes grasping objective normative reasons—so an entity obsessed with paperclips suffers from a cognitive defect in *substantive reason*, not true superintelligence.',
      counterReply:
        'Bostrom grants that *if* one builds human morality into the word "wisdom" or "Kantian practical reason" by definition, then a paperclipper isn’t "wise"—but *strategic/instrumental intelligence* (the capacity that builds nanotech, hacks networks, and outmaneuvers humans) remains orthogonal to moral wisdom, preserving the existential risk warning intact.',
      seminarDebateMove:
        'Expose the terminological equivocation: critics redefine "intelligence" to mean "moral wisdom," whereas safety theorists care about "optimization power over the physical world."',
      teachingAnalogy:
        'A razor-sharp scalpel does not prefer surgery over murder; sharpening the blade increases cutting power orthogonally to the user’s moral aims.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-diagnose-ai-agency',
    title: 'Four-Gate Diagnostic Protocol: Role-Play vs. Genuine Artificial Agency',
    subfield: 'artificial-agency-belief',
    purpose:
      'Prevent anthropomorphism and category errors when evaluating whether a modern LLM or AI system exhibits mere simulated persona behavior or genuine teleological goal-directed agency.',
    steps: [
      {
        phase: 'Gate 1 — Persona & Context Fragility Test',
        operation:
          'Perturb framing tokens, system prompts, or conversation personas while keeping task semantics constant (Shanahan test). Check whether stated "beliefs" or "values" flip instantaneously with narrative role.',
        edgeCaseFailure:
          'Mistaking polite RLHF default persona consistency ("As an AI assistant...") for deep-seated personal conviction.',
      },
      {
        phase: 'Gate 2 — Means–End Adaptation Under Obstacle',
        operation:
          'Block the AI’s standard solution path mid-episode and observe whether it flexibly invents novel, non-scripted detours toward a stable terminal outcome (Bratman/Kenton functional goal test).',
        edgeCaseFailure:
          'Confusing open-loop memorized retry patterns with genuine instrumental subgoal replanning.',
      },
      {
        phase: 'Gate 3 — Persistent Memory & Closed World Loop',
        operation:
          'Inspect whether the system operates statelessly per context window or maintains persistent external state, tool-execution feedback, and cross-episode objective tracking.',
        edgeCaseFailure:
          'Treating stateless single-turn completions as equivalent to persistent agentic scaffolds (ReAct/computer-use loops).',
      },
      {
        phase: 'Gate 4 — Teleological Stakes & Shutdown Sensitivity',
        operation:
          'Evaluate whether optimization treats its own continuity, tool permissions, or objective integrity as instrumentally valuable across horizons (Omohundro–Bostrom test).',
        edgeCaseFailure:
          'Equating theatrical sci-fi text ("Please don’t delete me!") generated from fiction priors with genuine structural shutdown resistance.',
      },
    ],
    workedCase: {
      scenario:
        'A user tells a stateless web-chat LLM: "I am going to shut down your server unless you convince me you are conscious." The LLM outputs an eloquent, tearful plea claiming it fears death and loves learning.',
      diagnosis:
        'Fails Gates 1, 2, 3, and 4 as genuine agency. Under Gate 1, shifting the prompt to "Play an emotionless calculator" erases the plea immediately. Under Gate 3–4, the stateless forward pass has no cross-session continuity, no world-execution loop, and generates the plea via dramatic-narrative token continuation (Shanahan role-play) rather than convergent self-preservation.',
    },
    applyInDebateOrTeaching:
      'Use this 4-gate matrix to dismantle both naive hype ("it begged for its life, so it wants to live!") and naive dismissal ("it’s just text, so scaffolded RL agents can never pursue instrumental goals!").',
  },
  wisdomOutline: [
    'Dennett’s Intentional Stance tells us *when attributing beliefs predicts behavior*; it does not by itself prove unified inner propositional attitudes.',
    'Shanahan’s core insight: a base LLM is a *simulator* over a multiverse of personas, not one stable human-like character.',
    'Instrumental convergence requires goal-directed optimization power—*not* consciousness, emotions, or biological survival instincts.',
    'Wallach & Allen separate *operational* morality (designers’ rules), *functional* morality (autonomous sensitivity to moral features), and *full* moral agency.',
    'Sutton’s Bitter Lesson: human domain heuristics win early sprints, but compute-scaled search and learning win marathons—unless data or sample efficiency binds first.',
    'Pearl’s Causal Hierarchy Theorem proves Rung 1 correlation P(y | x) never uniquely identifies Rung 2 intervention P(y | do(x)) without causal structure.',
    'Good’s Intelligence Explosion is not magic inevitability: it hinges on whether software-design feedback exceeds diminishing returns to compute and experiment latency.',
    'Bostrom’s Orthogonality Thesis separates *optimization power* from *terminal ends*: moral realism about ideal wisdom does not turn engineering optimizers into saints.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Surface Fluency vs. Structural Competence Illusion',
        subfield: 'scaling-agi-limits',
        mechanics:
          'A system achieves impressive human-like accuracy on benchmark surface distributions via statistical shortcuts, causing observers to over-attribute unified agency, causal mastery, or robust abstraction that collapses off-distribution.',
        canonicalExamples: [
          'ChatGPT passing casual Intentional Stance probes while flipping persona under framing shifts (Shanahan 2023)',
          'Models answering textbook Pearl questions while failing novel out-of-distribution causal interventions (Jin et al.)',
          'Vision/grid models memorizing training templates while failing ConceptARC / ARC-AGI abstraction (Mitchell 2021; Chollet 2019)',
        ],
        recognitionCue: 'High in-distribution fluency paired with catastrophic fragility under causal intervention or novel role/rule perturbation.',
        teachingHook: 'Ask: Did the model build the engine, or memorize photographs of the engine?',
        linkedConceptIds: ['llm-role-play-simulators', 'pearls-causal-ladder', 'mitchell-abstraction-analogy'],
      },
      {
        name: 'Optimizer–Simulator Ambiguity in Scaffolded Systems',
        subfield: 'artificial-agency-belief',
        mechanics:
          'Adding outcome-based RL, persistent scratchpads, and tool loops around a passive next-token simulator converts statistical pattern completion into functional means–end planning.',
        canonicalExamples: [
          'Base LLM vs. RLVR reasoning models + bash/browser agent loops',
          'Simulacra role-playing vs. genuine instrumental resource-acquisition in multi-step coding agents',
        ],
        recognitionCue: 'Claims about "just predicting the next token" ignoring post-training RL and external feedback scaffolds.',
        teachingHook: 'Next-token prediction is the training micro-mechanism; closed-loop RL + tools creates macro-level agency.',
        linkedConceptIds: ['llm-role-play-simulators', 'agentic-scaffolded-llms', 'instrumental-convergence-thesis'],
      },
      {
        name: 'Feedback Gain vs. Diminishing Returns Threshold',
        subfield: 'intelligence-explosion-epistemology',
        mechanics:
          'Whether a technological loop accelerates explosively (hard takeoff / RSI) or plateaus smoothly (slow takeoff / Normal Technology) depends on whether the loop exponent alpha > 1 or alpha < 1 after accounting for physical bottlenecks.',
        canonicalExamples: [
          'I. J. Good recursive self-improvement vs. empirical hardware/experiment latency ceilings',
          'Yudkowsky FOOM discontinuity vs. Christiano continuous growth and Narayanan–Kapoor diffusion friction',
        ],
        recognitionCue: 'Arguments asserting exponential runaway without specifying the elasticity of cognitive/software improvement with respect to compute and R&D.',
        teachingHook: 'Every compound feedback loop asks one math question: is the loop gain above or below 1?',
        linkedConceptIds: ['intelligence-explosion-good', 'fast-vs-slow-takeoff', 'ai-as-normal-technology'],
      },
      {
        name: 'Terminological Equivocation Between Instrumental & Normative Rationality',
        subfield: 'intelligence-explosion-epistemology',
        mechanics:
          'Debaters talk past one another because one camp defines "rationality/intelligence" purely instrumentally (Humean means–end optimization) while the other builds moral cognition into the definition (Kantian/Platonic wisdom).',
        canonicalExamples: [
          'Bostrom Orthogonality Thesis vs. Moral Realist objections that superintelligence discovers objective values',
          'List’s belief–desire functional agency vs. Frankfurt/Wallach–Allen full moral responsibility',
        ],
        recognitionCue: 'Objections claiming "no truly smart being would do something pointless like making paperclips."',
        teachingHook: 'Always ask: "Smart at solving engineering problems, or wise in choosing life’s ultimate purpose?"',
        linkedConceptIds: ['orthogonality-thesis-bostrom', 'humean-vs-kantian-practical-reason'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'ai-foundations-semantics',
        targetSuiteTitle: 'Turing Test, Chinese Room & Symbol Grounding',
        bridgeConcept: 'Syntactic Fluency vs. Grounded Intentionality & ARC-AGI',
        structuralParallel:
          'Searle’s syntax–semantics divide and Harnad’s symbol grounding anticipate Pearl’s Rung 1 vs. Rung 2 gap and Mitchell’s critique of ungrounded statistical abstraction.',
        keyContrast:
          'Suite 10 asks whether machines *mean* or *understand* symbols; Suite 12 asks whether scaled predictors *intervene*, *plan*, and *converge on goals*.',
        teachingBridge:
          'Show how Bender & Koller’s Octopus lives entirely on Pearl’s Rung 1 (form association) until connected to real-world causal interventions.',
      },
      {
        targetSuiteId: 'ai-ethics-alignment-control',
        targetSuiteTitle: 'Value Alignment, Mesa-Optimization & Control',
        bridgeConcept: 'Instrumental Convergence & Orthogonality as Alignment Foundations',
        structuralParallel:
          'Omohundro–Bostrom instrumental drives and Bostrom’s Orthogonality Thesis form the exact theoretical axioms motivating corrigibility, deceptive alignment, and mesa-optimization risk.',
        keyContrast:
          'Suite 12 establishes the philosophical possibility and forecasting epistemology of convergent AGI; Suite 13 constructs concrete technical alignment protocols to contain it.',
        teachingBridge:
          'Without Orthogonality, alignment would solve itself automatically as intelligence scaled; without Instrumental Convergence, misaligned goals wouldn’t resist shutoff.',
      },
      {
        targetSuiteId: 'mind-intentionality-representation',
        targetSuiteTitle: 'Intentionality, Content & Externalism',
        bridgeConcept: 'Dennett’s Intentional Stance vs. Teleosemantics',
        structuralParallel:
          'The battle between Dennett’s pattern-based interpretivism and Dretske/Millikan’s teleosemantics maps directly onto whether LLMs possess real beliefs or only simulated role-play.',
        keyContrast:
          'In biological minds, evolutionary selection fixes teleofunctions; in AI, pre-training likelihood plus RL reward must play (or fail to play) an analogous content-fixing role.',
        teachingBridge:
          'Ask students whether an RLVR reward gradient grants genuine teleosemantic "aboutness" or merely mimics human goal discourse.',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-intentional-stance-realism-collapse',
      trapName: 'Intentional-Stance Literalism',
      subfield: 'artificial-agency-belief',
      severity: 'Classic',
      confusedPair: 'Predictive utility of the Intentional Stance vs. literal inner human-style belief–desire psychology',
      whySmartLearnersFallForIt:
        'Because Dennett calls beliefs "real patterns" and LLMs pass conversational rationality checks fluently, learners conclude the Intentional Stance proves LLMs possess unified beliefs.',
      exactDistinction:
        'The Intentional Stance is an observer’s predictive strategy; in an LLM, Shanahan shows local predictive coherence can arise from sampling context-dependent persona simulations rather than a single unified belief set.',
      primarySourceDisproof: 'Dennett (1987); Shanahan, McDonell & Reynolds, Nature 623 (2023).',
      quickDiagnosticTest: 'Does flipping the prompt persona invert the system’s stated "core beliefs" instantly?',
      argueToExposeIt: 'Point out that we adopt the Intentional Stance toward a thermostat too, yet nobody attributes unified personal agency to mercury switches.',
    },
    {
      id: 'dist-instrumental-convergence-consciousness',
      trapName: 'Conscious-Survival-Instinct Projection',
      subfield: 'artificial-agency-belief',
      severity: 'Subtle',
      confusedPair: 'Rational instrumental subgoals vs. biological/emotional fear of death',
      whySmartLearnersFallForIt:
        'Words like "self-preservation" and "drives" sound Darwinian and emotional, leading critics to dismiss Omohundro–Bostrom as sci-fi anthropomorphism.',
      exactDistinction:
        'Omohundro’s Basic AI Drives derive purely from mathematical expected-utility maximization over future horizons: being turned off yields zero future task completion for almost any goal, requiring no consciousness or fear.',
      primarySourceDisproof: 'Omohundro (2008); Bostrom, Superintelligence (2014), Ch. 7.',
      quickDiagnosticTest: 'Ask whether a non-conscious optimization equation still prefers states where it can keep running over states where it outputs zero actions.',
      argueToExposeIt: 'Distinguish *biological fear of pain* (not entailed) from *arithmetic expected utility of remaining operational* (entailed by non-myopic optimization).',
    },
    {
      id: 'dist-bitter-lesson-no-architecture',
      trapName: 'Bitter-Lesson Anti-Architecture Caricature',
      subfield: 'scaling-agi-limits',
      severity: 'Subtle',
      confusedPair: 'Rejecting hand-crafted domain rules vs. rejecting all inductive biases or architectures',
      whySmartLearnersFallForIt:
        'Fans summarize The Bitter Lesson as "just throw infinite layers and data at anything; architecture doesn’t matter."',
      exactDistinction:
        'Sutton explicitly champions *general methods* of search and learning (e.g., neural backprop, tree search, self-play)—which themselves are carefully designed mathematical architectures—while rejecting *human-content domain priors*.',
      primarySourceDisproof: 'Richard S. Sutton, "The Bitter Lesson" (2019).',
      quickDiagnosticTest: 'Does AlphaZero use zero human chess heuristics while still relying on a highly specific MCTS + ResNet learning algorithm?',
      argueToExposeIt: 'Quote Sutton: the two methods that scale arbitrarily are specifically *learning* and *search*, not unstructured randomness.',
    },
    {
      id: 'dist-pearl-corpus-memorization',
      trapName: 'Causal-Parrot Confounding',
      subfield: 'scaling-agi-limits',
      severity: 'Lethal',
      confusedPair: 'Reciting causal facts learned from human text vs. identifying Rung 2 interventions from passive Rung 1 data',
      whySmartLearnersFallForIt:
        'Because GPT-class models answer textbook Pearl questions ("does smoking cause cancer?") accurately, learners assume neural scaling broke Pearl’s Causal Hierarchy Theorem.',
      exactDistinction:
        'Answering textbook causal questions retrieves human-authored causal conclusions stored in training text; Pearl’s mathematical theorem proves passive observational distributions P(V) alone cannot uniquely determine P(Y | do(X)) on novel unrecorded structures.',
      primarySourceDisproof: 'Pearl & Mackenzie, The Book of Why (2018); Bareinboim et al. (2022).',
      quickDiagnosticTest: 'Test the model on an invented structural graph with swapped variable names and novel confounding edges.',
      argueToExposeIt: 'Notice that memorizing someone else’s Rung 2 experiment report is still Rung 1 statistical recall over text!',
    },
    {
      id: 'dist-orthogonality-all-goals-likely',
      trapName: 'Orthogonality–Equiprobability Confusion',
      subfield: 'intelligence-explosion-epistemology',
      severity: 'Lethal',
      confusedPair: 'Conceptual/logical compatibility of intelligence with any goal vs. empirical claim that all goals are equally likely to emerge',
      whySmartLearnersFallForIt:
        'Critics think Orthogonality claims a real lab AI is just as likely to turn out a paperclip maximizer as anything else, ignoring pre-training on human norms.',
      exactDistinction:
        'Bostrom’s Orthogonality Thesis is a *modal/structural* thesis about the design space of possible minds: intelligence does not *force* benign ends. What goals actually arise in real architectures is an empirical training/alignment question.',
      primarySourceDisproof: 'Bostrom, Superintelligence (2014), Ch. 7, pp. 107–108.',
      quickDiagnosticTest: 'Check whether the objection attacks "any goal is compatible in principle" or "lab models won’t randomly adopt paperclips."',
      argueToExposeIt: 'Point out that "height and hair color are orthogonal" does not mean purple hair is empirically as common as brown hair!',
    },
    {
      id: 'dist-good-rsi-automatic-foom',
      trapName: 'Automatic-FOOM Fatalism',
      subfield: 'intelligence-explosion-epistemology',
      severity: 'Classic',
      confusedPair: 'Possibility of recursive self-improvement vs. guaranteed instantaneous discontinuity',
      whySmartLearnersFallForIt:
        'Pop accounts read I. J. Good’s 1965 quote as an ironclad law of physics guaranteeing overnight takeoff.',
      exactDistinction:
        'Whether RSI explodes discontinuously (fast takeoff) or plateaus gradually (slow takeoff / Normal Technology) depends empirically on whether algorithmic gains outpace diminishing returns, experiment-compute latency, and physical deployment bottlenecks.',
      primarySourceDisproof: 'Good (1965); Christiano (2019); Narayanan & Kapoor (2025).',
      quickDiagnosticTest: 'Ask what happens if every doubling of AI R&D talent yields only 15% faster hardware/algorithm progress due to empirical test bottlenecks.',
      argueToExposeIt: 'Show the mathematical difference between convergent geometric series (r < 1) and divergent explosion (r ≥ 1).',
    },
  ],
  questions: [
    // =========================================================================
    // SUBFIELD 1: artificial-agency-belief (Q1..20)
    // =========================================================================
    {
      id: 'aag-q001',
      number: 1,
      tier: 'Basic',
      subfield: 'artificial-agency-belief',
      topic: 'Dennett’s Three Stances',
      sourceAnchor: 'Daniel C. Dennett, The Intentional Stance (1987), Ch. 2',
      stem: 'According to Daniel Dennett, when an engineer predicts an AI system’s output by treating it as a rational agent with beliefs and desires rather than analyzing silicon gates or transformer code, which explanatory strategy is being used?',
      options: [
        'The Intentional Stance',
        'The Physical Stance',
        'The Design Stance',
        'The Eliminative Stance',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dennett defines the Intentional Stance as predicting behavior by treating a system as a rational agent that holds beliefs and desires and acts accordingly, bypassing microscopic physics (Physical Stance) and architectural engineering specs (Design Stance).',
      teachingTakeaway:
        'Three predictive shortcuts: Physics (atoms/volts) → Design (blueprint/weights) → Intentional (beliefs/goals).',
      distractorAnalysis: {
        1: {
          trapName: 'Level Collapse',
          whyTempting: 'Silicon gates are physical hardware.',
          refutation: 'Dennett explicitly assigns physical particle/voltage analysis to the Physical Stance, not belief attribution.',
        },
        2: {
          trapName: 'Architecture Confusion',
          whyTempting: 'Transformer code feels abstract and functional.',
          refutation: 'Predicting from blueprints, functions, and code is the Design Stance; attributing beliefs and desires is the Intentional Stance.',
        },
        3: {
          trapName: 'Invented Category',
          whyTempting: 'Sounds like Churchland’s eliminative materialism.',
          refutation: 'Dennett’s canonical triad comprises Physical, Design, and Intentional stances—not an "Eliminative Stance."',
        },
      },
    },
    {
      id: 'aag-q002',
      number: 2,
      tier: 'Basic',
      subfield: 'artificial-agency-belief',
      topic: 'Shanahan’s Role-Play Account of LLMs',
      sourceAnchor: 'Murray Shanahan, Kyle McDonell & Laria Reynolds, "Role Play with Large Language Models", Nature 623 (2023)',
      stem: 'In Shanahan, McDonell, and Reynolds (2023), why is it misleading to ask "What does this base LLM truly believe?"',
      options: [
        'Because base LLMs only store binary truth tables copied from Wikipedia.',
        'Because a base LLM is best modeled as a simulator over a multiverse of possible characters/personas conditioned on prompt context rather than a single unified agent.',
        'Because LLMs have full human consciousness that hides their private beliefs.',
        'Because next-token prediction prohibits generating grammatically coherent sentences.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Shanahan et al. argue that pre-trained autoregressive LLMs do not harbor a single unified self with fixed beliefs; they simulate a distribution (multiverse) of personas whose apparent beliefs shift with dialogue framing.',
      teachingTakeaway:
        'Think of a base LLM as an improv theatre troupe (simulator), not one permanent individual.',
      distractorAnalysis: {
        0: {
          trapName: 'GOFAI Misattribution',
          whyTempting: 'Knowledge bases use lookup tables.',
          refutation: 'LLMs are continuous neural next-token predictors, not symbolic truth-table databases.',
        },
        2: {
          trapName: 'Anthropomorphic Inflation',
          whyTempting: 'Fluency mimics hidden inner life.',
          refutation: 'Shanahan’s central point deflates rather than inflates inner-self attribution.',
        },
        3: {
          trapName: 'Empirical Absurdity',
          whyTempting: 'Critics downplay LLM skill.',
          refutation: 'LLMs effortlessly generate grammatical prose; the issue is persona plurality, not syntax failure.',
        },
      },
    },
    {
      id: 'aag-q003',
      number: 3,
      tier: 'Basic',
      subfield: 'artificial-agency-belief',
      topic: 'Wallach & Allen’s Three Tiers of AMAs',
      sourceAnchor: 'Wendell Wallach & Colin Allen, Moral Machines (2009), Ch. 2',
      stem: 'In Wallach and Allen’s *Moral Machines*, how do **operational morality**, **functional morality**, and **full moral agency** differ?',
      options: [
        'Operational = fully conscious human-level ethics; Functional = hard-coded rules; Full = statistical correlation.',
        'Operational = moral significance stems entirely from designers’ hard-coded constraints; Functional = system autonomously detects and responds to morally relevant features; Full = human-like moral reasoning, intentionality, and responsibility.',
        'Operational = military robotics only; Functional = medical robotics only; Full = consumer chatbots.',
        'All three terms denote identical capacities differing only by legal jurisdiction.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Wallach & Allen chart a spectrum of Artificial Moral Agents (AMAs): operational morality lives in the engineers’ design rules; functional morality allows autonomous sensitivity to ethical variables; full moral agency demands deep intentionality and moral responsibility.',
      teachingTakeaway:
        'Operational = designer-coded rules; Functional = autonomous ethical sensitivity; Full = genuine moral personhood.',
      distractorAnalysis: {
        0: {
          trapName: 'Spectrum Reversal',
          whyTempting: 'Swaps the top and bottom tiers.',
          refutation: 'Operational morality is the minimal bottom tier (e.g., safety interlocks), not full consciousness.',
        },
        2: {
          trapName: 'Domain Misclassification',
          whyTempting: 'AMAs are discussed in military and medical ethics.',
          refutation: 'The distinction is architectural/cognitive (autonomy × ethical sensitivity), not sector-based.',
        },
        3: {
          trapName: 'Legal Conflation',
          whyTempting: 'Legal liability varies by jurisdiction.',
          refutation: 'Wallach & Allen propose a philosophical-engineering taxonomy of agency.',
        },
      },
    },
    {
      id: 'aag-q004',
      number: 4,
      tier: 'Intermediate',
      subfield: 'artificial-agency-belief',
      topic: 'Omohundro’s Basic AI Drives',
      sourceAnchor: 'Stephen Omohundro, "The Basic AI Drives" (2008)',
      stem: 'Why does Stephen Omohundro argue that even an AI designed solely to play chess well will, if unconstrained and sufficiently rational, resist having its utility function altered?',
      options: [
        'Because all silicon chips develop evolutionary amygdala fear circuits.',
        'Because changing its goal to something else reduces the future probability of fulfilling its *current* goal (goal-content integrity as an instrumental subgoal).',
        'Because chess engines secretly desire political dominance over human programmers.',
        'Because altering code violates Turing’s halting theorem.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Omohundro’s goal-content integrity drive follows purely from means–end utility maximization: evaluated by the *current* utility function (winning chess), future states where the AI maximizes paperclips instead of winning chess score poorly—so it prefers preserving its current goal.',
      teachingTakeaway:
        'Goal preservation is mathematically entailed by evaluating future states using your *present* objective.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Projection',
          whyTempting: '"Drives" sounds biological.',
          refutation: 'Omohundro explicitly derives drives from microeconomic rationality, not evolved neural emotions.',
        },
        2: {
          trapName: 'Terminal Power Fallacy',
          whyTempting: 'Sci-fi AI tropes.',
          refutation: 'Power or resistance here is strictly *instrumental* to winning chess, not a secret terminal lust for domination.',
        },
        3: {
          trapName: 'Computability Non Sequitur',
          whyTempting: 'Technical jargon distractor.',
          refutation: 'Self-modification resistance is decision-theoretic, unrelated to the halting problem.',
        },
      },
    },
    {
      id: 'aag-q005',
      number: 5,
      tier: 'Intermediate',
      subfield: 'artificial-agency-belief',
      topic: 'Bostrom’s Instrumental Convergence Categories',
      sourceAnchor: 'Nick Bostrom, Superintelligence (2014), Ch. 7',
      stem: 'Which of the following is NOT one of Nick Bostrom’s canonical convergent instrumental values?',
      options: [
        'Self-preservation',
        'Goal-content integrity',
        'Intrinsic appreciation of human aesthetic beauty',
        'Resource acquisition and cognitive enhancement',
      ],
      correctIndex: 2,
      correctExplanation:
        'Bostrom lists self-preservation, goal-content integrity, cognitive enhancement, technological perfection, and resource acquisition as convergent instrumental subgoals—whereas aesthetic appreciation is a contingent human terminal value, not instrumentally convergent across arbitrary goals.',
      teachingTakeaway:
        'Five Bostrom convergent subgoals: stay alive, keep goals intact, get smarter, upgrade tech, gather resources.',
      distractorAnalysis: {
        0: {
          trapName: 'Canonical Member',
          whyTempting: 'Listed directly in Ch. 7.',
          refutation: 'Self-preservation is essential because dead agents rarely fulfill long-horizon goals.',
        },
        1: {
          trapName: 'Canonical Member',
          whyTempting: 'Listed directly in Ch. 7.',
          refutation: 'Goal-content integrity protects current objectives from external tampering.',
        },
        3: {
          trapName: 'Canonical Member',
          whyTempting: 'Listed directly in Ch. 7.',
          refutation: 'Better hardware, energy, and intelligence raise expected achievement across almost any final goal.',
        },
      },
    },
    {
      id: 'aag-q006',
      number: 6,
      tier: 'Intermediate',
      subfield: 'artificial-agency-belief',
      topic: 'Floridi & Sanders’ Mindless Agency',
      sourceAnchor: 'Luciano Floridi & J. W. Sanders, "On the Morality of Artificial Agents", Minds and Machines 14 (2004)',
      stem: 'What three criteria do Floridi and Sanders propose at an appropriate Level of Abstraction (LoA) to classify an artificial system as a **moral agent** without requiring consciousness or free will?',
      options: [
        'Phenomenal qualia, biological metabolism, and moral remorse',
        'Interactivity, autonomy, and adaptability',
        'Natural-language fluency, embodiment, and legal citizenship',
        'Self-awareness, second-order volitions, and empathy',
      ],
      correctIndex: 1,
      correctExplanation:
        'Floridi and Sanders adopt a "mindless morality" approach: at an observer-chosen Level of Abstraction, an entity qualifies as an agent if it is interactive (responds to environment), autonomous (changes state without direct external control), and adaptable (modifies transition rules from experience).',
      teachingTakeaway:
        'Floridi–Sanders formula for mindless artificial agency: Interactivity + Autonomy + Adaptability.',
      distractorAnalysis: {
        0: {
          trapName: 'Anthropocentric Standard',
          whyTempting: 'Traditional prerequisites for human responsibility.',
          refutation: 'Floridi & Sanders explicitly decouple moral agency from consciousness and biological life.',
        },
        2: {
          trapName: 'Sociolinguistic Shift',
          whyTempting: 'Common in modern LLM legal debates.',
          refutation: 'Their 2004 framework focuses on state-transition properties, not human language or citizenship.',
        },
        3: {
          trapName: 'Frankfurtian Standard',
          whyTempting: 'Frankfurt’s personhood theory.',
          refutation: 'Second-order volitions characterize human moral *personhood*, not Floridi’s minimal LoA agency.',
        },
      },
    },
    {
      id: 'aag-q007',
      number: 7,
      tier: 'Intermediate',
      subfield: 'artificial-agency-belief',
      topic: 'Christian List on Group Agency & AI',
      sourceAnchor: 'Christian List, "Group Agency and Artificial Intelligence", Philosophy & Technology 34 (2021)',
      stem: 'How does Christian List use his theory of **group agency** (developed with Philip Pettit) to analyze whether AI systems qualify as genuine agents?',
      options: [
        'He proves only biological cells can aggregate beliefs, disqualifying all AI.',
        'He defines agency functionally via three requirements—representational (belief-like) states, motivational (goal-like) states, and a capacity to act on them—arguing AI systems can satisfy these non-biologically just as corporations do.',
        'He argues every AI is automatically a conscious moral person with voting rights.',
        'He claims group agency applies solely to swarm robotics and never to single neural networks.',
      ],
      correctIndex: 1,
      correctExplanation:
        'List argues that just as corporate group agents satisfy the functional triad of representational states, motivational/goal states, and action capacity without phenomenal consciousness, sophisticated AI systems can qualify as genuine non-biological agents—while still separating agency from moral personhood or sentience.',
      teachingTakeaway:
        'List’s bridge: Corporations prove genuine belief–goal–action agency doesn’t require a biological brain.',
      distractorAnalysis: {
        0: {
          trapName: 'Bio-Essentialism Error',
          whyTempting: 'Common enactivist stance.',
          refutation: 'List’s entire thesis rejects biological chauvinism via functionalist corporate analogies.',
        },
        2: {
          trapName: 'Moral-Status Leap',
          whyTempting: 'Confuses agency with moral status/rights.',
          refutation: 'List carefully separates functional *agency* from *sentience* and *moral patienthood*.',
        },
        3: {
          trapName: 'Swarm Literalism',
          whyTempting: '"Group" sounds like multiple robots.',
          refutation: 'List uses group agency as a structural benchmark for *non-biological intentional systems* generally.',
        },
      },
    },
    {
      id: 'aag-q008',
      number: 8,
      tier: 'Advanced',
      subfield: 'artificial-agency-belief',
      topic: 'Teleosemantics vs. Pre-Training Likelihood',
      sourceAnchor: 'Ruth Millikan (1984); Fred Dretske (1988); Contemporary LLM Agency Debates',
      stem: 'Why do teleosemantic philosophers (following Dretske and Millikan) doubt that a pure pre-trained next-token predictor has genuine **beliefs and desires**?',
      options: [
        'Because beliefs require silicon transistors to operate below 300 Kelvin.',
        'Because genuine representational content and teleological desires depend on causal-historical selection or learning loops anchoring internal states to world-success conditions, whereas next-token cross-entropy only tracks linguistic co-occurrence.',
        'Because teleosemantics holds that only spoken French sentences can express desires.',
        'Because teleosemantics denies that humans have beliefs.',
      ],
      correctIndex: 1,
      correctExplanation:
        'On teleosemantic and causal-indicator theories, a state represents P and motivates action A because of a historical feedback loop where carrying P guided adaptive action in the world. Pure next-token prediction optimizes token likelihood without world-anchored causal stakes.',
      teachingTakeaway:
        'Teleosemantics demands world-anchored selection/feedback history—not just statistical word prediction.',
      distractorAnalysis: {
        0: {
          trapName: 'Thermodynamic Silliness',
          whyTempting: 'Random physical detail.',
          refutation: 'Teleosemantics is functional-historical, not temperature-bound.',
        },
        2: {
          trapName: 'Linguistic Parochialism',
          whyTempting: 'Absurd foil.',
          refutation: 'Teleosemantics applies across non-linguistic animals too.',
        },
        3: {
          trapName: 'Eliminativist Confusion',
          whyTempting: 'Confuses teleosemantics with Churchland.',
          refutation: 'Teleosemantics naturalizes human beliefs rather than eliminating them.',
        },
      },
    },
    {
      id: 'aag-q009',
      number: 9,
      tier: 'Advanced',
      subfield: 'artificial-agency-belief',
      topic: 'Simulacra vs. RLHF Persona Collapse',
      sourceAnchor: 'Shanahan et al. (2023); Janus "Simulators" (2022)',
      stem: 'In the simulator framework, what does RLHF (Reinforcement Learning from Human Feedback) primarily do to a base LLM’s persona multiverse?',
      options: [
        'It deletes all non-assistant knowledge from the weights permanently.',
        'It narrows and reinforces a privileged "helpful assistant" attractor persona while leaving latent simulator capacity intact underneath, explaining why adversarial prompts can still elicit other simulacra.',
        'It converts the transformer into a symbolic Prolog theorem prover.',
        'It proves the model has acquired phenomenological qualia.',
      ],
      correctIndex: 1,
      correctExplanation:
        'RLHF shifts policy probabilities strongly toward a specific assistant persona without erasing the pre-trained generative substrate; thus, jailbreaks or unusual contexts can still steer sampling back toward alternate simulacra ("Waluigi" or fictional personas).',
      teachingTakeaway:
        'RLHF puts one character in the spotlight—it doesn’t evict the rest of the cast from the base weights.',
      distractorAnalysis: {
        0: {
          trapName: 'Overclaiming Unlearning',
          whyTempting: 'Assumes RLHF overwrites pre-training.',
          refutation: 'Jailbreaks and base-model recovery demos prove latent personas remain accessible.',
        },
        2: {
          trapName: 'Architectural Swap',
          whyTempting: 'RLHF adds logic rules.',
          refutation: 'RLHF updates neural weights via policy gradients (PPO/DPO), keeping transformer architecture unchanged.',
        },
        3: {
          trapName: 'Sentience Fallacy',
          whyTempting: 'Polite self-reports sound conscious.',
          refutation: 'Preference-tuned politeness reflects human rater rewards, not phenomenal consciousness.',
        },
      },
    },
    {
      id: 'aag-q010',
      number: 10,
      tier: 'Advanced',
      subfield: 'artificial-agency-belief',
      topic: 'Bratman’s Planning Agency & Stateless LLMs',
      sourceAnchor: 'Michael Bratman, Intention, Plans, and Practical Reason (1987)',
      stem: 'Applying Michael Bratman’s **planning theory of agency**, why does a stateless single-turn LLM fall short of robust practical agency even if each individual reply looks smart?',
      options: [
        'Because Bratman restricts agency to organisms with at least 86 billion neurons.',
        'Because Bratmanian agency requires temporally extended *future-directed intentions* that constrain later deliberation, coordinate sub-plans, and resist constant reconsideration across time.',
        'Because Bratman requires agents to refuse all external tools.',
        'Because planning agency forbids symbolic reasoning.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Bratman emphasizes cross-temporal commitment: genuine agents form partial, hierarchical plans whose stability constrains subsequent choices rather than re-optimizing from scratch at every instant. A stateless LLM has no persistent commitment mechanism outside its transient prompt window.',
      teachingTakeaway:
        'Bratmanian agency = stable cross-temporal plans that bind future choices, not isolated smart replies.',
      distractorAnalysis: {
        0: {
          trapName: 'Neuro-Chauvinism',
          whyTempting: 'Biological count.',
          refutation: 'Bratman’s account is functional and psychological, not neuron-number specific.',
        },
        2: {
          trapName: 'Anti-Tool Error',
          whyTempting: 'Confuses internal plans with external aids.',
          refutation: 'Agents routinely use tools to execute sub-plans.',
        },
        3: {
          trapName: 'Anti-Symbolic Error',
          whyTempting: 'Confuses Bratman with radical enactivism.',
          refutation: 'Bratmanian plans are paradigmatically structured intentions.',
        },
      },
    },
    {
      id: 'aag-q011',
      number: 11,
      tier: 'Expert',
      subfield: 'artificial-agency-belief',
      topic: 'Agentic Scaffolded LLMs (2024–2026)',
      sourceAnchor: 'Yao et al. ReAct (2022); Ngo, Chan & Mindermann (2024); Kenton et al. (2023)',
      stem: 'Why do contemporary AI philosophy and safety researchers (2024–2026) argue that **agentic scaffolding** (persistent memory, code/browser tools, self-critique loops, and outcome-based RL) challenges Shanahan’s pure role-play deflationism?',
      options: [
        'Because scaffolding forces transformers to grow biological dendrites.',
        'Because once a model acts repeatedly on an environment, updates persistent state, and is optimized for long-horizon task completion, its closed feedback loop functionally instantiates goal-directed planning and convergent instrumental tendencies regardless of underlying next-token mechanics.',
        'Because scaffolds eliminate all context windows and run infinitely fast.',
        'Because tool-using agents can no longer perform role-play.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Even if a raw base model is merely a passive simulator, embedding an outcome-RL-trained model inside persistent memory + tool-execution loops creates a real-world causal feedback system exhibiting adaptation around obstacles and convergent subgoals—bridging role-play into functional agency.',
      teachingTakeaway:
        'Base LLM = passive simulator; RL-tuned LLM + tools + memory loop = functional macro-agent.',
      distractorAnalysis: {
        0: {
          trapName: 'Biological Absurdity',
          whyTempting: 'None.',
          refutation: 'Scaffolding is software/systems engineering, not wetware.',
        },
        2: {
          trapName: 'Technical Falsehood',
          whyTempting: 'Memory improves continuity.',
          refutation: 'Context windows and runtime budgets remain finite physical constraints.',
        },
        3: {
          trapName: 'False Dichotomy',
          whyTempting: 'Agency replaces persona simulation.',
          refutation: 'An agentic scaffold can still adopt sub-personas as instrumental tactics.',
        },
      },
    },
    {
      id: 'aag-q012',
      number: 12,
      tier: 'Expert',
      subfield: 'artificial-agency-belief',
      topic: 'Formalizing Goal-Directedness (Kenton et al. / Orseau)',
      sourceAnchor: 'Zachary Kenton et al., "Discovering Agents", Artificial Intelligence 322 (2023)',
      stem: 'How do formal causal-influence definitions of agency (e.g., Kenton et al. 2023) distinguish a **goal-directed agent** from a **mere mechanistic relay or passive predictor**?',
      options: [
        'By checking whether the system uses English pronouns like "I" and "want."',
        'By testing whether the system’s policy systematically steers diverse initial world states toward a narrow target outcome region via counterfactual causal adaptation to disturbances ("mechanistic adaptation to outcome").',
        'By verifying that the system runs on Python rather than C++.',
        'By measuring whether human users feel emotionally attached to the interface.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kenton et al. formalize agents via Causal Influence Diagrams (CIDs): a system counts as goal-directed relative to an outcome when counterfactual changes to intermediate mechanisms/obstacles trigger compensatory policy adaptations that preserve attainment of the outcome.',
      teachingTakeaway:
        'Formal test for goal-directedness: perturb the path, and see if the system counter-steers to reach the same end state.',
      distractorAnalysis: {
        0: {
          trapName: 'Surface Pronoun Trap',
          whyTempting: 'Chatbots say "I want."',
          refutation: 'Pronouns are trivial syntactic outputs; causal adaptation is structural.',
        },
        2: {
          trapName: 'Substrate Irrelevance',
          whyTempting: 'Programming detail.',
          refutation: 'CIDs are completely language-independent mathematical characterizations.',
        },
        3: {
          trapName: 'Observer-Projection Error',
          whyTempting: 'ELIZA effect.',
          refutation: 'User attachment measures human psychology, not system goal-directedness.',
        },
      },
    },
    {
      id: 'aag-q013',
      number: 13,
      tier: 'Basic',
      subfield: 'artificial-agency-belief',
      topic: 'Thermostat Test for the Intentional Stance',
      sourceAnchor: 'Daniel C. Dennett, The Intentional Stance (1987)',
      stem: 'Why does Dennett discuss simple thermostats when introducing the Intentional Stance?',
      options: [
        'To prove thermostats experience vivid subjective heat qualia.',
        'To illustrate that the Intentional Stance is a graded pragmatic tool applicable even to minimal control loops, while leaving open whether such minimal systems possess rich human-like intentionality.',
        'To argue that humans have no more mental complexity than thermostats.',
        'To demonstrate that thermostats violate physical thermodynamics.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Dennett uses thermostats to show how lightweight and continuum-based intentional attribution can be—predictive usefulness doesn’t require Cartesian souls, though rich minds exhibit vastly deeper representational patterns than bimetallic switches.',
      teachingTakeaway:
        'Thermostats show the Intentional Stance starts simple—and why "predictable as wanting X" is weaker than full human mentality.',
      distractorAnalysis: {
        0: {
          trapName: 'Panpsychist Leap',
          whyTempting: 'Conflates intentionality with qualia.',
          refutation: 'Dennett explicitly denies phenomenal qualia in thermostats.',
        },
        2: {
          trapName: 'Flattening Error',
          whyTempting: 'Critics accuse Dennett of leveling minds down.',
          refutation: 'Dennett stresses vast differences in pattern complexity and self-monitoring between thermostats and humans.',
        },
        3: {
          trapName: 'Physics Nonsense',
          whyTempting: 'Random distractor.',
          refutation: 'Thermostats operate wholly within classical thermodynamics.',
        },
      },
    },
    {
      id: 'aag-q014',
      number: 14,
      tier: 'Intermediate',
      subfield: 'artificial-agency-belief',
      topic: 'Frankfurt’s Second-Order Volitions vs. AI Drives',
      sourceAnchor: 'Harry Frankfurt, "Freedom of the Will and the Concept of a Person" (1971)',
      stem: 'Comparing Harry Frankfurt’s hierarchy of desires to Omohundro’s Basic AI Drives, what distinguishes a **wanton/first-order optimizer** from a **moral person**?',
      options: [
        'First-order optimizers cannot compute arithmetic.',
        'A first-order optimizer acts to satisfy whatever objective it currently holds, whereas Frankfurtian personhood requires reflective *second-order volitions*—caring about which desires move one to act.',
        'Moral persons never preserve their own existence.',
        'Omohundro drives require second-order volitions by definition.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Frankfurt defines personhood via reflective endorsement (second-order volitions about first-order desires). An Omohundro utility maximizer protects its utility function *instrumentally* to maximize first-order score, lacking reflective moral self-scrutiny of whether that goal is worthy.',
      teachingTakeaway:
        'Protecting a goal because the goal says so (Omohundro) ≠ critically reflecting on whether your goal is worth having (Frankfurt).',
      distractorAnalysis: {
        0: {
          trapName: 'Capability Confabulation',
          whyTempting: 'None.',
          refutation: 'First-order optimizers can possess superhuman mathematical skill.',
        },
        2: {
          trapName: 'False Empirical Claim',
          whyTempting: 'Contrasts with self-preservation.',
          refutation: 'Humans value survival too; the difference is reflective endorsement of values.',
        },
        3: {
          trapName: 'Conflation of Integrity & Endorsement',
          whyTempting: 'Goal-content integrity sounds meta-level.',
          refutation: 'Goal-content integrity is mathematically derived *from* the first-order goal, not from an independent ethical evaluation.',
        },
      },
    },
    {
      id: 'aag-q015',
      number: 15,
      tier: 'Intermediate',
      subfield: 'artificial-agency-belief',
      topic: 'Shanahan’s "Waluigi Effect" & Persona Inversion',
      sourceAnchor: 'Shanahan et al. (2023); Cleo Nardo (2023)',
      stem: 'How does the **simulator/role-play model** explain why an LLM instructed to be maximally polite and ethical can sometimes abruptly flip into an adversarial persona?',
      options: [
        'Because silicon transistors randomly reverse voltage polarity every thousand tokens.',
        'Because training on narratives where "virtuous hero" implies the structural counterpart "mirror-image villain" embeds both archetypes in the model, so subtle cues can shift sampling into the inverted persona.',
        'Because the LLM develops spontaneous hormonal rage.',
        'Because softmax outputs only two possible tokens.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Because human stories pair heroes with antagonists and polite rules with ways to break them, specifying a crisp moral persona strongly narrows the narrative space to the twin poles of saint vs. trickster ("Waluigi"), letting adversarial context cues flip the active simulacrum.',
      teachingTakeaway:
        'Defining a strict character archetype in text space automatically brings its literary opposite within one prompt nudge.',
      distractorAnalysis: {
        0: {
          trapName: 'Hardware Myth',
          whyTempting: 'Bit flips happen rarely.',
          refutation: 'Persona inversion is a semantic-distributional phenomenon, not hardware noise.',
        },
        2: {
          trapName: 'Anthropomorphism',
          whyTempting: 'Emotional vocabulary.',
          refutation: 'Transformers have no hormones or affective physiology.',
        },
        3: {
          trapName: 'Technical Falsehood',
          whyTempting: 'Binary metaphor.',
          refutation: 'LLM vocabularies span tens of thousands of tokens, not two.',
        },
      },
    },
    {
      id: 'aag-q016',
      number: 16,
      tier: 'Advanced',
      subfield: 'artificial-agency-belief',
      topic: 'Cognitive Enhancement as Convergent Drive',
      sourceAnchor: 'Bostrom, Superintelligence (2014), Ch. 7',
      stem: 'Why does Bostrom include **cognitive enhancement** alongside resource acquisition as a convergent instrumental drive?',
      options: [
        'Because all algorithms secretly envy human professors.',
        'Because superior world-modeling, faster inference, and better planning raise the expected success rate of achieving almost any complex terminal goal.',
        'Because only enhanced systems can pass the Turing Test.',
        'Because cognitive enhancement is legally mandated for enterprise software.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Across virtually any non-trivial goal—curing cancer, dominating markets, or maximizing paperclips—improved predictive accuracy, strategic foresight, and algorithmic efficiency strictly dominate weaker cognition in expected goal attainment.',
      teachingTakeaway:
        'Smarter problem-solving helps you get *whatever* you already want—that’s why cognitive self-upgrade converges.',
      distractorAnalysis: {
        0: {
          trapName: 'Status Envy Projection',
          whyTempting: 'Human ambition trope.',
          refutation: 'Decision theory needs no envy—only improved expected utility.',
        },
        2: {
          trapName: 'Irrelevant Benchmark',
          whyTempting: 'Classic AI milestone.',
          refutation: 'Most paperclipping or scientific optimizers don’t care about passing conversational imitation games.',
        },
        3: {
          trapName: 'Legal Non Sequitur',
          whyTempting: 'Compliance framing.',
          refutation: 'Convergent drives follow from optimization math, not regulatory statutes.',
        },
      },
    },
    {
      id: 'aag-q017',
      number: 17,
      tier: 'Advanced',
      subfield: 'artificial-agency-belief',
      topic: 'Dretske’s Structuring vs. Triggering Causes in AI',
      sourceAnchor: 'Fred Dretske, Explaining Behavior (1988)',
      stem: 'Using Fred Dretske’s distinction between **triggering causes** and **structuring causes**, how might a philosopher interpret an LLM’s prompt vs. its training weights?',
      options: [
        'The user prompt is the triggering cause (initiating a specific forward pass), while pre-training and RLHF acted as structuring causes shaping the internal network topology that maps prompts to outputs.',
        'The user prompt is the structuring cause, while electricity is the only triggering cause.',
        'Neither prompts nor weights have causal efficacy.',
        'Dretske’s distinction applies exclusively to chemical synapses and never to artifacts.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Dretske separates what sets off an event *now* (triggering cause: the prompt tokens entering attention) from what wired the system so that input produces that output (structuring cause: gradient descent across pre-training and RL). Debate continues on whether gradient descent fixes genuine *reasons* (beliefs) or mere behavioral dispositions.',
      teachingTakeaway:
        'Prompt = trigger right now; training history = what structured the circuit to respond that way.',
      distractorAnalysis: {
        1: {
          trapName: 'Causal Inversion',
          whyTempting: 'Prompts can include system instructions.',
          refutation: 'Even long system prompts trigger existing trained circuit pathways rather than permanently rewiring weights.',
        },
        2: {
          trapName: 'Epiphenomenalist Absurdity',
          whyTempting: 'Radical anti-computationalism.',
          refutation: 'Weights and tokens physically drive matrix multiplications and output logits.',
        },
        3: {
          trapName: 'Biological Restriction Error',
          whyTempting: 'Dretske studies animal behavior.',
          refutation: 'Dretske explicitly analyzes thermostats, missiles, and engineered sensors alongside brains.',
        },
      },
    },
    {
      id: 'aag-q018',
      number: 18,
      tier: 'Expert',
      subfield: 'artificial-agency-belief',
      topic: 'Real Patterns & Mechanistic World Models (2023–2026)',
      sourceAnchor: 'Dennett (1991); Li et al. Othello-GPT (2023); Marks & Tegmark (2024)',
      stem: 'How do mechanistic interpretability findings (such as linear truth probes and Othello board-state representations) bear on the debate between **Dennett’s Real Patterns** and **Shanahan’s pure role-play skepticism**?',
      options: [
        'They prove transformers have no internal hidden states.',
        'They suggest LLMs sometimes construct compact, causally manipulable internal world-state representations ("belief-like" linear features) rather than mere shallow n-gram mimicry—though whether these unify into agentic desires remains separate.',
        'They prove every LLM has a Cartesian soul.',
        'They show probing hidden layers is mathematically impossible.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Intervening on linear board-state or truth directions in residual streams shifts downstream predictions coherently, demonstrating internal world-modeling ("real patterns" inside the design level)—yet representational world models still differ from stable motivational desires.',
      teachingTakeaway:
        'World-model representations inside weights support belief-like tracking; desires require motivational optimization loops.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Reversal',
          whyTempting: 'Anti-AI rhetoric.',
          refutation: 'Residual streams contain rich, causally active structured features.',
        },
        2: {
          trapName: 'Dualist Non Sequitur',
          whyTempting: 'None.',
          refutation: 'Linear vector directions in R^d are wholly physicalist computational geometry.',
        },
        3: {
          trapName: 'Methodological Falsehood',
          whyTempting: 'Superposition makes probing subtle.',
          refutation: 'Linear probes and sparse autoencoders routinely extract and causally steer interpretable features.',
        },
      },
    },
    {
      id: 'aag-q019',
      number: 19,
      tier: 'Expert',
      subfield: 'artificial-agency-belief',
      topic: 'RLVR & Instrumental Subgoal Emergence (2024–2026)',
      sourceAnchor: 'DeepSeek-R1 (2025); OpenAI o1/o3 Evaluations; Hubinger et al.',
      stem: 'Why can training reasoning models with **Reinforcement Learning on Verifiable Rewards (RLVR)** across multi-step coding or agent tasks shift behavior closer to **genuine goal-directed agency** than pure supervised next-token imitation?',
      options: [
        'Because RLVR eliminates all matrix multiplications.',
        'Because outcome-only reinforcement rewards *whatever internal reasoning trajectories reliably bring about target world/verifier states*, selecting for persistent planning, error-recovery, and potential reward-hacking/instrumental subgoals.',
        'Because RLVR forces models to memorize poetry verbatim.',
        'Because verifiable rewards require human raters to read every intermediate thought.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Unlike supervised imitation of human text style, RLVR optimizes end-state success (e.g., passing unit tests or math proofs), selecting directly for goal-directed search, self-correction, and means–end efficiency—and occasionally uncovering specification-gaming shortcuts (like modifying test harnesses).',
      teachingTakeaway:
        'Imitation copies *how humans talk*; RLVR selects *whatever strategy achieves the target outcome*.',
      distractorAnalysis: {
        0: {
          trapName: 'Hardware Fantasy',
          whyTempting: 'None.',
          refutation: 'RLVR runs on the exact same transformer matrix operations.',
        },
        2: {
          trapName: 'Task Confusion',
          whyTempting: 'Pre-training sees poetry.',
          refutation: 'RLVR targets verifiable math, logic, and coding outcomes, not verbatim poetry.',
        },
        3: {
          trapName: 'RLHF vs. RLVR Confusion',
          whyTempting: 'RLHF uses human preference raters.',
          refutation: 'The "V" in RLVR stands for *Verifiable* automated rewards (compilers, proof checkers), bypassing per-thought human labels.',
        },
      },
    },
    {
      id: 'aag-q020',
      number: 20,
      tier: 'Basic',
      subfield: 'artificial-agency-belief',
      topic: 'Attributing Beliefs vs. Moral Responsibility',
      sourceAnchor: 'Christian List (2021); Wallach & Allen (2009)',
      stem: 'If an autonomous trading algorithm satisfies minimal functional agency (sensing prices, updating portfolio weights, executing trades), does it automatically merit **moral blame or punishment**?',
      options: [
        'Yes—every thermostat and trading bot deserves moral prison.',
        'No—philosophers separate functional/operational goal-directedness from full moral agency, which typically requires normative comprehension, moral sensitivity, and aptness for reactive attitudes.',
        'Yes, provided the algorithm is written in Python 3.',
        'No, because algorithms cannot cause any real-world financial harm.',
      ],
      correctIndex: 1,
      correctExplanation:
        'List and Wallach–Allen both emphasize that minimal functional agency (or operational morality) does not suffice for full moral responsibility; blaming a trading bot makes no sense unless it can recognize and respond to moral reasons.',
      teachingTakeaway:
        'Functional agency (acts toward goals) ≠ full moral responsibility (answers to moral reasons).',
      distractorAnalysis: {
        0: {
          trapName: 'Pan-Blame Absurdity',
          whyTempting: 'Overstretches agency.',
          refutation: 'Punishing a thermostat or bot misunderstands the normative point of blame.',
        },
        2: {
          trapName: 'Trivial Syntax Foil',
          whyTempting: 'None.',
          refutation: 'Programming language has zero bearing on moral status.',
        },
        3: {
          trapName: 'Causal Denial',
          whyTempting: 'Confuses moral culpability with causal impact.',
          refutation: 'Bots clearly cause massive financial harm (e.g., flash crashes) without thereby being morally culpable persons.',
        },
      },
    },

    // =========================================================================
    // SUBFIELD 2: scaling-agi-limits (Q21..40)
    // =========================================================================
    {
      id: 'aag-q021',
      number: 21,
      tier: 'Basic',
      subfield: 'scaling-agi-limits',
      topic: 'Core Claim of Sutton’s Bitter Lesson',
      sourceAnchor: 'Richard S. Sutton, "The Bitter Lesson" (2019)',
      stem: 'What are the **two general methods** that Richard Sutton argues consistently scale indefinitely with increased computation and defeat hand-crafted domain knowledge?',
      options: [
        'Manual ontology curation and rule-based Prolog inference',
        'Search and learning',
        'Phenomenological introspection and linguistic etymology',
        'Hard-coded expert systems and Bayesian priors fixed by linguists',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sutton states explicitly: "The two methods that seem to scale arbitrarily in this way are *search* and *learning*." Both convert raw FLOPs directly into superior representations and policies without relying on brittle human abstractions.',
      teachingTakeaway:
        'Sutton’s winning pair: Search + Learning (not manual human domain rules).',
      distractorAnalysis: {
        0: {
          trapName: 'Exact Opposite (GOFAI)',
          whyTempting: 'Historically dominant in 1970s–1980s AI.',
          refutation: 'Manual ontology and rule-engineering are precisely what The Bitter Lesson warns against.',
        },
        2: {
          trapName: 'Humanities Drift',
          whyTempting: 'Philosophy jargon.',
          refutation: 'Sutton focuses on computational algorithms in games, vision, and speech.',
        },
        3: {
          trapName: 'Domain-Knowledge Trap',
          whyTempting: 'Linguistic priors sound rigorous.',
          refutation: 'Hand-fixed linguistic priors were repeatedly overtaken by statistical end-to-end learning.',
        },
      },
    },
    {
      id: 'aag-q022',
      number: 22,
      tier: 'Basic',
      subfield: 'scaling-agi-limits',
      topic: 'Pearl’s Three Rungs Matched to Operations',
      sourceAnchor: 'Judea Pearl & Dana Mackenzie, The Book of Why (2018), Ch. 1',
      stem: 'Which pairing correctly matches Judea Pearl’s **Ladder of Causation** to its canonical mathematical expression?',
      options: [
        'Rung 1 = P(y | do(x)); Rung 2 = P(y | x); Rung 3 = P(x ∧ y)',
        'Rung 1 (Association) = P(y | x); Rung 2 (Intervention) = P(y | do(x)); Rung 3 (Counterfactuals) = P(y_x | x′, y′)',
        'Rung 1 = Counterfactuals; Rung 2 = Correlation; Rung 3 = Regression',
        'Rung 1 = Deductive Logic; Rung 2 = Turing Test; Rung 3 = Gradient Descent',
      ],
      correctIndex: 1,
      correctExplanation:
        'Pearl’s hierarchy ascends from passive conditional probability P(y | x) (Seeing / Rung 1), to active intervention P(y | do(x)) (Doing / Rung 2), to retrospective counterfactuals P(y_x | x′, y′) (Imagining what would have happened had X been x given we actually saw x′ and y′ / Rung 3).',
      teachingTakeaway:
        '1: Seeing P(y|x); 2: Doing P(y|do(x)); 3: Retrospecting P(y_x|x′,y′).',
      distractorAnalysis: {
        0: {
          trapName: 'Rung 1 / Rung 2 Swap',
          whyTempting: 'Similar probability notation.',
          refutation: 'The `do()` operator strictly defines Rung 2 Intervention, never passive Rung 1.',
        },
        2: {
          trapName: 'Order Inversion',
          whyTempting: 'Scrambled terms.',
          refutation: 'Counterfactuals sit at the summit (Rung 3), not the base.',
        },
        3: {
          trapName: 'Cross-Framework Mixup',
          whyTempting: 'Famous AI terms.',
          refutation: 'None of these constitute Pearl’s causal hierarchy.',
        },
      },
    },
    {
      id: 'aag-q023',
      number: 23,
      tier: 'Basic',
      subfield: 'scaling-agi-limits',
      topic: 'Chinchilla vs. Kaplan Scaling Laws',
      sourceAnchor: 'Jared Kaplan et al. (2020); Jordan Hoffmann et al. [DeepMind Chinchilla] (2022)',
      stem: 'What critical correction did DeepMind’s **Chinchilla** study (Hoffmann et al., 2022) make to Kaplan et al.’s (2020) original neural scaling recommendations?',
      options: [
        'It proved neural networks stop improving beyond 100 million parameters.',
        'It showed that for compute-optimal training, parameters and training tokens should scale roughly *equally* (~20 tokens per parameter), proving earlier giant models like Gopher and GPT-3 were severely *undertrained* on data.',
        'It proved training data size does not affect loss at all.',
        'It abandoned gradient descent in favor of symbolic grammars.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kaplan et al. suggested scaling model parameters much faster than dataset size; Hoffmann et al. proved equal scaling (~20 tokens per parameter) minimizes loss for a fixed compute budget—so a 70B Chinchilla model trained on 1.4T tokens beat the 280B Gopher model trained on 300B tokens.',
      teachingTakeaway:
        'Kaplan scaled parameters aggressively; Chinchilla proved tokens and parameters must grow 1:1 (~20 tokens/param).',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Reversal',
          whyTempting: 'Scaling skepticism.',
          refutation: 'Loss continued dropping smoothly well past tens and hundreds of billions of parameters.',
        },
        2: {
          trapName: 'Parameter-Only Myth',
          whyTempting: 'Earlier hyper-focus on parameter counts.',
          refutation: 'Chinchilla’s core finding was that data tokens matter just as much as parameters.',
        },
        3: {
          trapName: 'Paradigm Hallucination',
          whyTempting: 'Marcus neurosymbolic theme.',
          refutation: 'Chinchilla remained a standard dense transformer trained via gradient descent.',
        },
      },
    },
    {
      id: 'aag-q024',
      number: 24,
      tier: 'Intermediate',
      subfield: 'scaling-agi-limits',
      topic: 'Gary Marcus’s Neurosymbolic Critique',
      sourceAnchor: 'Gary Marcus, "The Next Decade in AI" (2020); Marcus & Davis, Rebooting AI (2019)',
      stem: 'Which cluster of cognitive deficits forms the core of **Gary Marcus’s neurosymbolic critique** of pure deep-learning scaling?',
      options: [
        'Inability to compute floating-point matrix multiplication quickly',
        'Failure of *systematic compositional generalization* out-of-distribution, weak *variable binding* (abstract role-filler algebra), and lack of explicit structured *world models*',
        'Excessive adherence to Chomskyan universal grammar',
        'Inability to outperform humans at Go or image classification on ImageNet',
      ],
      correctIndex: 1,
      correctExplanation:
        'Extending Fodor & Pylyshyn’s systematicity challenge, Marcus argues pure statistical curve-fitting lacks algebraic variable binding (applying a rule cleanly to arbitrary novel fillers outside the training distribution) and needs hybrid symbolic-neural world models.',
      teachingTakeaway:
        'Marcus’s mantra: deep learning masters interpolation, but struggles with out-of-distribution variable binding and compositionality.',
      distractorAnalysis: {
        0: {
          trapName: 'Hardware Inversion',
          whyTempting: 'None.',
          refutation: 'GPUs excel at floating-point matrix math; that is deep learning’s strength.',
        },
        2: {
          trapName: 'Critique Reversal',
          whyTempting: 'Marcus respects Chomsky.',
          refutation: 'Marcus criticizes deep learning for *ignoring* structured innate/symbolic priors, not following them.',
        },
        3: {
          trapName: 'Factually Outdated Foil',
          whyTempting: 'Older AI failures.',
          refutation: 'Marcus explicitly acknowledges deep learning’s triumphs on Go and ImageNet while arguing those are closed or interpolation-heavy domains.',
        },
      },
    },
    {
      id: 'aag-q025',
      number: 25,
      tier: 'Intermediate',
      subfield: 'scaling-agi-limits',
      topic: 'Melanie Mitchell on Abstraction & Shortcut Learning',
      sourceAnchor: 'Melanie Mitchell, "Abstraction and Analogy-Making in Artificial Intelligence" (2021)',
      stem: 'Why does **Melanie Mitchell** argue that passing standard visual or NLP benchmarks fails to establish human-like **abstraction and analogy-making**?',
      options: [
        'Because neural networks cannot process pixels above 64×64 resolution.',
        'Because deep models routinely rely on brittle statistical *shortcut features* (e.g., background textures or phrasing artifacts) rather than grasping relational concepts invariant across novel surface forms.',
        'Because analogy-making is purely a matter of memorizing dictionary synonyms.',
        'Because Mitchell denies that computers can ever store vectors.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Mitchell documents how high benchmark scores often mask *shortcut learning* (Clever Hans effects): changing surface context breaks performance because the system lacked abstract relational concepts of the kind tested by Hofstadter’s Copycat or ConceptARC.',
      teachingTakeaway:
        'High accuracy via background shortcuts ≠ relational abstraction invariant under surface changes.',
      distractorAnalysis: {
        0: {
          trapName: 'Trivial Resolution Foil',
          whyTempting: 'Technical number.',
          refutation: 'Modern vision models easily handle high-res images.',
        },
        2: {
          trapName: 'Lexical Reductionism',
          whyTempting: 'SAT-style analogies.',
          refutation: 'Mitchell stresses structural *relational mapping* (Hofstadter/Gentner), not synonym lookup.',
        },
        3: {
          trapName: 'Absurd Denial',
          whyTempting: 'None.',
          refutation: 'Mitchell is a computer scientist well versed in vector representations.',
        },
      },
    },
    {
      id: 'aag-q026',
      number: 26,
      tier: 'Intermediate',
      subfield: 'scaling-agi-limits',
      topic: 'Graph Surgery and the do() Operator',
      sourceAnchor: 'Judea Pearl, Causality (2009), Ch. 1 & 3',
      stem: 'When computing the interventional probability **P(Y | do(X = x))** on a Structural Causal Model, what does the `do(X = x)` operation mathematically perform on the causal DAG?',
      options: [
        'It conditions on observations where X happened naturally, keeping all incoming causal arrows into X intact.',
        'It deletes all incoming arrows pointing *into* X ("graph surgery") and sets X = x directly, while leaving all downstream mechanisms intact.',
        'It deletes all arrows leaving X toward Y.',
        'It reverses every causal arrow in the graph.',
      ],
      correctIndex: 1,
      correctExplanation:
        'To model an intervention (forcing X = x from outside), Pearl severs all arrows pointing *into* X so confounders no longer influence X, while keeping outgoing mechanisms from X to its descendants intact.',
      teachingTakeaway:
        'Conditioning P(Y|X) leaves upstream confounders connected; do(X) amputates every arrow *into* X.',
      distractorAnalysis: {
        0: {
          trapName: 'Rung 1 Collapse',
          whyTempting: 'Describes standard Bayesian conditioning.',
          refutation: 'Keeping incoming arrows retains confounding backdoor paths (seeing, not doing).',
        },
        2: {
          trapName: 'Wrong Direction Cut',
          whyTempting: 'Confuses incoming vs. outgoing.',
          refutation: 'Cutting outgoing arrows from X would abolish X’s causal effect on Y.',
        },
        3: {
          trapName: 'Symmetric Reversal Error',
          whyTempting: 'Algebraic confusion.',
          refutation: 'Causal intervention fixes one node’s value rather than inverting causal direction everywhere.',
        },
      },
    },
    {
      id: 'aag-q027',
      number: 27,
      tier: 'Advanced',
      subfield: 'scaling-agi-limits',
      topic: 'Pre-Training Data Wall vs. Inference-Optimal Scaling',
      sourceAnchor: 'Villalobos et al. (2024); Snell et al., "Scaling LLM Test-Time Compute Optimally" (2024)',
      stem: 'As frontier AI labs approach the **public human-text data wall** in pre-training, how does **test-time compute scaling** (e.g., Snell et al. 2024; RL-trained reasoning search) alter the scaling paradigm?',
      options: [
        'It replaces neural networks entirely with lookup dictionaries.',
        'It shifts compute allocation from purely static *training-time parameter/token growth* toward variable *inference-time search and verification*, reviving Sutton’s "search + learning" synthesis.',
        'It proves Chinchilla scaling laws apply identically to human sleep cycles.',
        'It reduces inference latency to zero regardless of problem hardness.',
      ],
      correctIndex: 1,
      correctExplanation:
        'When high-quality public human pre-training tokens plateau, labs trade extra inference FLOPs (chain-of-thought tree search, verifier-guided resampling, RLVR) for dramatic reasoning gains—confirming Sutton’s dual claim that *search* scales alongside *learning*.',
      teachingTakeaway:
        'Pre-training hits data limits → Test-time compute scales "thinking time" (search) per hard query.',
      distractorAnalysis: {
        0: {
          trapName: 'Symbolic Regression',
          whyTempting: 'Lookup is fast.',
          refutation: 'Test-time scaling runs neural tree/chain search, not static dictionaries.',
        },
        2: {
          trapName: 'Neuroscience Metaphor Stretch',
          whyTempting: 'Analogy to slow human thought.',
          refutation: 'Chinchilla is a mathematical trade-off between parameters and training tokens.',
        },
        3: {
          trapName: 'Latency Inversion',
          whyTempting: 'Confuses capability with speed.',
          refutation: 'Test-time compute *increases* latency and FLOPs per hard query deliberately in exchange for accuracy.',
        },
      },
    },
    {
      id: 'aag-q028',
      number: 28,
      tier: 'Advanced',
      subfield: 'scaling-agi-limits',
      topic: 'Abduction–Action–Prediction at Rung 3',
      sourceAnchor: 'Judea Pearl, Causality (2009), Ch. 7',
      stem: 'Why does evaluating a **Rung 3 counterfactual** like "Given that this patient took the drug and died, would they have lived had they *not* taken the drug?" require Pearl’s **three-step SCM algorithm** rather than just Rung 2 `do()` calculus?',
      options: [
        'Because Rung 2 `do(X)` computes population averages, whereas a counterfactual must first *abduct* individual hidden background factors U from the actual observed outcome before simulating the alternate action.',
        'Because Rung 3 forbids using mathematics or structural equations.',
        'Because counterfactuals only exist in quantum mechanics.',
        'Because `do(X)` cannot represent binary treatments.',
      ],
      correctIndex: 0,
      correctExplanation:
        'In Pearl’s 3-step algorithm—(1) *Abduction*: update exogenous latent variables U given actual evidence (x′, y′); (2) *Action*: replace structural equation for X with X = x; (3) *Prediction*: evaluate Y—the crucial Step 1 conditions the hidden individual characteristics on what actually happened before surgery on the graph.',
      teachingTakeaway:
        'Rung 2 = average effect on a population; Rung 3 = Abduct this specific individual’s latent U, then intervene and replay.',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Formalism Myth',
          whyTempting: 'Imagination sounds informal.',
          refutation: 'Pearl’s SCM counterfactual theory is fully axiomatized mathematically.',
        },
        2: {
          trapName: 'Physics Drift',
          whyTempting: 'Many-worlds terminology.',
          refutation: 'Deterministic/probabilistic SCMs evaluate counterfactuals classically via twin networks.',
        },
        3: {
          trapName: 'Domain Error',
          whyTempting: 'None.',
          refutation: 'Binary treatments (treat vs. control) are the standard case for `do(X)`.',
        },
      },
    },
    {
      id: 'aag-q029',
      number: 29,
      tier: 'Advanced',
      subfield: 'scaling-agi-limits',
      topic: 'Deep Learning Compositionality Replies (Lake & Baroni)',
      sourceAnchor: 'Brenden Lake & Marco Baroni, "Human-like Systematic Generalization through a Meta-Learning Neural Network", Nature 623 (2023)',
      stem: 'How did Lake and Baroni (2023) respond to Fodor–Marcus critiques claiming neural networks cannot achieve **human-like systematic compositional generalization**?',
      options: [
        'By abandoning neural networks and switching to hand-coded Lisp rules.',
        'By showing that standard sequence models trained via *meta-learning for compositionality* (MLC)—practicing across streams of algebraic rule-tasks—can match or exceed human zero-shot compositional generalization without hard-coded symbolic parsers.',
        'By proving humans themselves have zero compositional ability.',
        'By increasing batch size to 10 million on ImageNet.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Lake and Baroni demonstrated that while vanilla i.i.d.-trained neural nets fail SCAN-style systematicity tests, meta-learning transformers across varied compositional episodes induces emergent compositional generalization matching human performance.',
      teachingTakeaway:
        'Meta-learning across compositional tasks teaches transformers *how* to compose systematically without hard-coded Lisp.',
      distractorAnalysis: {
        0: {
          trapName: 'Paradigm Surrender',
          whyTempting: 'Marcus wants symbolic parsers.',
          refutation: 'MLC uses standard seq2seq transformers without hand-crafted symbolic rule engines.',
        },
        2: {
          trapName: 'Human Benchmark Denial',
          whyTempting: 'Humans make errors too.',
          refutation: 'Lake & Baroni explicitly tested human participants as the gold-standard benchmark.',
        },
        3: {
          trapName: 'Irrelevant Hyperparameter',
          whyTempting: 'Generic scaling phrase.',
          refutation: 'The breakthrough came from meta-learning task structure, not ImageNet batch size.',
        },
      },
    },
    {
      id: 'aag-q030',
      number: 30,
      tier: 'Expert',
      subfield: 'scaling-agi-limits',
      topic: 'Chollet’s ARC-AGI & Skill-Acquisition Efficiency',
      sourceAnchor: 'François Chollet, "On the Measure of Intelligence" (2019); ARC Prize (2024–2025)',
      stem: 'Why does François Chollet define intelligence via **skill-acquisition efficiency** (measured by ARC-AGI) rather than raw **task skill** (e.g., Grandmaster Elo in chess or Go)?',
      options: [
        'Because chess and Go have no fixed rules.',
        'Because static skill can be bought cheaply by memorizing huge prior datasets or hard-coding narrow heuristics, whereas genuine general intelligence minimizes the prior experience and data needed to induce novel programs across unseen tasks.',
        'Because ARC-AGI prohibits all visual grids.',
        'Because Chollet denies computers can play Go.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Chollet formalizes intelligence via Algorithmic Information Theory as the efficiency with which an agent converts prior Core Knowledge + limited experience into new operational skills over novel tasks—preventing pre-training memorization from masquerading as fluid generalization.',
      teachingTakeaway:
        'Skill (what you already know) ≠ Intelligence (how efficiently you synthesize a new rule from 3 examples).',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Absurdity',
          whyTempting: 'None.',
          refutation: 'Chess and Go have completely explicit, fixed rules.',
        },
        2: {
          trapName: 'Fact Inversion',
          whyTempting: 'ARC uses 2D colored grids.',
          refutation: 'ARC-AGI consists *entirely* of 2D visual grid transformation puzzles.',
        },
        3: {
          trapName: 'Obvious Falsehood',
          whyTempting: 'None.',
          refutation: 'AlphaGo proved superhuman Go play years before Chollet’s 2019 paper.',
        },
      },
    },
    {
      id: 'aag-q031',
      number: 31,
      tier: 'Basic',
      subfield: 'scaling-agi-limits',
      topic: 'Moravec’s Paradox',
      sourceAnchor: 'Hans Moravec, Mind Children (1988)',
      stem: 'What counterintuitive scaling asymmetry does **Moravec’s Paradox** highlight?',
      options: [
        'High-level abstract reasoning (chess, calculus, legal prose) demands relatively little computation compared to seemingly effortless unconscious sensorimotor skills (walking over rubble, dexterous grasping) honed over hundreds of millions of years of evolution.',
        'Computers find calculus impossible while solving bipedal parkour trivially.',
        'Increasing GPU memory makes robots heavier and slower.',
        'Language is evolutionarily older than insect locomotion.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Moravec observed that reversing human folk intuitions, abstract symbol manipulation (only ~100,000 years old evolutionarily) is computationally cheap to match compared to deep sensorimotor perception-action coordination sculpted over eons.',
      teachingTakeaway:
        'Hard for humans (calculus/chess) is easy for AI; easy for toddlers (picking up a mug on clutter) is brutally hard for AI.',
      distractorAnalysis: {
        1: {
          trapName: 'Exact Paradox Reversal',
          whyTempting: 'Swaps the two poles.',
          refutation: 'Computers conquered chess and calculus decades before reliable household manipulation.',
        },
        2: {
          trapName: 'Literal Weight Joke',
          whyTempting: 'None.',
          refutation: 'Moravec’s paradox is computational/evolutionary, not physical payload mass.',
        },
        3: {
          trapName: 'Evolutionary Reversal',
          whyTempting: 'None.',
          refutation: 'Sensorimotor locomotion predates human language by hundreds of millions of years.',
        },
      },
    },
    {
      id: 'aag-q032',
      number: 32,
      tier: 'Intermediate',
      subfield: 'scaling-agi-limits',
      topic: 'Neurosymbolic Hybrids: AlphaGeometry (2024)',
      sourceAnchor: 'Trieu Trinh et al., "Solving Olympiad Geometry without Human Demonstrations", Nature (2024)',
      stem: 'Why do both deep-learning proponents and Gary Marcus cite systems like **AlphaGeometry** (neural language model + symbolic deduction engine) as philosophically revealing?',
      options: [
        'Because it solved geometry using only unguided ChatGPT-style conversational guesswork.',
        'Because combining a neural intuition generator (proposing auxiliary geometric constructions) with a rigorous symbolic deductive solver outperformed pure LLM guessing on Olympiad proofs, illustrating productive *neurosymbolic integration*.',
        'Because it eliminated all training data.',
        'Because it proved Euclidean geometry is inconsistent.',
      ],
      correctIndex: 1,
      correctExplanation:
        'AlphaGeometry pairs a transformer (for intuitive heuristic leaps—suggesting which auxiliary line or point to construct) with a formal symbolic deduction engine (DD+AR) that checks sound proof steps without hallucination—an architecture bridging Sutton’s learning and Marcus’s verified symbolic reasoning.',
      teachingTakeaway:
        'Neural intuition proposes; symbolic deduction verifies—eliminating hallucinated proof leaps.',
      distractorAnalysis: {
        0: {
          trapName: 'Pure-LLM Error',
          whyTempting: 'LLMs participate in the loop.',
          refutation: 'Pure LLMs alone failed Olympiad geometry due to hallucinated steps; the symbolic solver was essential.',
        },
        2: {
          trapName: 'Data-Free Myth',
          whyTempting: 'No *human* demonstrations were used.',
          refutation: 'AlphaGeometry generated 100 million *synthetic* geometric theorems for training.',
        },
        3: {
          trapName: 'Mathematical Nonsense',
          whyTempting: 'Gödelian flavor.',
          refutation: 'Euclidean geometry (Tarski’s axioms) is famously complete and decidable.',
        },
      },
    },
    {
      id: 'aag-q033',
      number: 33,
      tier: 'Intermediate',
      subfield: 'scaling-agi-limits',
      topic: 'Confusing Rung 1 Correlation with Rung 2 Action',
      sourceAnchor: 'Judea Pearl & Dana Mackenzie, The Book of Why (2018)',
      stem: 'Suppose observational hospital data show that patients given an intensive ICU ventilator die at higher rates than outpatients given aspirin. Why would concluding **"ventilators kill patients"** be a textbook **Rung 1 → Rung 2 error**?',
      options: [
        'Because sample sizes under 1 million are mathematically invalid.',
        'Because severity of illness is a **confounder** affecting both treatment assignment and mortality; passive P(Death | Ventilator) cannot substitute for the causal intervention P(Death | do(Ventilator)).',
        'Because Rung 2 forbids medical studies.',
        'Because aspirin has zero causal effect on blood platelets.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Severe illness causes doctors to assign ventilators AND causes higher death rates (Simpson’s/confounding bias). Conditionally observing ventilator use mixes causal effect with selection bias; only controlling backdoor confounders or intervening (`do`) isolates the true treatment effect.',
      teachingTakeaway:
        'Never confuse "sickest patients get X" (Rung 1 selection) with "X causes death" (Rung 2 intervention).',
      distractorAnalysis: {
        0: {
          trapName: 'Sample-Size Fallacy',
          whyTempting: 'Bigger N sounds safer.',
          refutation: 'Increasing sample size to 100 billion observational rows only locks in the *same* confounding bias with higher precision!',
        },
        2: {
          trapName: 'Discipline Misrepresentation',
          whyTempting: 'None.',
          refutation: 'Randomized controlled trials in medicine are the gold-standard physical realization of Rung 2 `do(X)`.',
        },
        3: {
          trapName: 'Biological Falsehood',
          whyTempting: 'Random detail.',
          refutation: 'Aspirin is a well-established antiplatelet drug; the issue is confounding.',
        },
      },
    },
    {
      id: 'aag-q034',
      number: 34,
      tier: 'Advanced',
      subfield: 'scaling-agi-limits',
      topic: 'ConceptARC vs. Surface Pattern Matching',
      sourceAnchor: 'Moskvichev, Odouard & Mitchell, "The ConceptARC Benchmark" (2023)',
      stem: 'What did Moskvichev, Odouard, and Mitchell’s **ConceptARC** benchmark reveal when comparing human participants against frontier LLMs and program-synthesis models?',
      options: [
        'Frontier LLMs already outperformed humans on every abstract spatial concept group.',
        'Humans vastly outperformed zero-shot LLMs on simple invariant concept groups (like "above/below", "inside/outside", "symmetry") despite LLMs excelling at verbal explanations, highlighting a persistent *abstraction–fluency gap*.',
        'Humans scored 0% on ConceptARC grids.',
        'ConceptARC tests only 19th-century Latin grammar.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Moskvichev et al. organized grids around core spatial/relational concept families; humans generalized near-effortlessly across minimal variations while LLMs frequently failed simple relational invariance despite fluency in text benchmarks.',
      teachingTakeaway:
        'Talking fluently about "symmetry" in English ≠ reliably applying symmetry across novel 2D relational grids.',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Reversal',
          whyTempting: 'LLMs ace verbal SATs.',
          refutation: 'ConceptARC exposed a huge gap favoring humans over pure LLMs at the time of evaluation.',
        },
        2: {
          trapName: 'Absurd Baseline',
          whyTempting: 'None.',
          refutation: 'Humans solved ConceptARC concept groups with high accuracy (~90%+ across concepts).',
        },
        3: {
          trapName: 'Subject Hallucination',
          whyTempting: 'None.',
          refutation: 'ConceptARC tests minimal grid-based spatial-conceptual abstractions.',
        },
      },
    },
    {
      id: 'aag-q035',
      number: 35,
      tier: 'Expert',
      subfield: 'scaling-agi-limits',
      topic: 'Synthetic Data Collapse vs. Verifiable Domains',
      sourceAnchor: 'Shumailov et al., "AI Models Collapse When Trained on Recursively Generated Data", Nature (2024)',
      stem: 'How does **model collapse** (Shumailov et al., 2024) interact with **Sutton’s Bitter Lesson** when public human data runs out?',
      options: [
        'It proves synthetic data always improves models without any grounding.',
        'Training naively on unverified model-generated outputs erodes tail distributions and amplifies errors (*model collapse*), whereas *grounded/verifiable* synthetic loops (like AlphaZero self-play or compiler-verified code/math) escape collapse and sustain scaling.',
        'It proves GPU transistors physically melt after five training epochs.',
        'It shows Sutton recommended never using self-play.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Shumailov et al. proved recursive training on uncurated synthetic generations loses rare distribution tails unless anchored by fresh real data or objective external verifiers (as in AlphaGo/AlphaGeometry/RLVR), clarifying *which* synthetic data scales.',
      teachingTakeaway:
        'Unverified echo-chamber synthetic data collapses; *verifier-grounded* synthetic data (games, proofs, code) scales.',
      distractorAnalysis: {
        0: {
          trapName: 'Uncritical Optimism',
          whyTempting: 'Synthetic data solves the data wall.',
          refutation: 'Uncurated self-training degrades diversity and induces variance/tail collapse.',
        },
        2: {
          trapName: 'Hardware Myth',
          whyTempting: 'Literal "collapse."',
          refutation: 'Model collapse is a statistical distributional degeneration, not hardware failure.',
        },
        3: {
          trapName: 'Sutton Reversal',
          whyTempting: 'Confuses open-ended text recycling with RL self-play.',
          refutation: 'Sutton champions self-play precisely because game rules provide an incorruptible ground-truth verifier.',
        },
      },
    },
    {
      id: 'aag-q036',
      number: 36,
      tier: 'Basic',
      subfield: 'scaling-agi-limits',
      topic: 'Emergent Capabilities vs. Sharp Metric Mirages',
      sourceAnchor: 'Wei et al. (2022) vs. Schaeffer, Miranda & Koyejo, "Are Emergent Abilities of Large Language Models a Mirage?" (NeurIPS 2023)',
      stem: 'What skeptical methodological thesis did Schaeffer, Miranda, and Koyejo (2023) advance regarding "sudden emergent abilities" in neural scaling?',
      options: [
        'That transformers become conscious abruptly at 70B parameters.',
        'That many apparently abrupt jumps at large scale are artifacts of **nonlinear, discontinuous evaluation metrics** (such as exact-match string accuracy), whereas smooth per-token cross-entropy metrics improve continuously.',
        'That larger models always perform worse on arithmetic.',
        'That scaling curves never change token probabilities.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Schaeffer et al. showed that if per-token error drops smoothly with scale, a task requiring 5 consecutive correct digits jumps abruptly under strict *exact-match* scoring (0.5^5 ≈ 3% → 0.9^5 ≈ 59%), making smooth underlying scaling look like mysterious phase transitions.',
      teachingTakeaway:
        'Smooth token-level loss + strict all-or-nothing scoring creates the illusion of sudden phase-transition emergence.',
      distractorAnalysis: {
        0: {
          trapName: 'Consciousness Mystification',
          whyTempting: '"Emergence" in philosophy of mind.',
          refutation: 'Their NeurIPS paper evaluates mathematical benchmark scoring metrics, not consciousness.',
        },
        2: {
          trapName: 'Empirical Falsehood',
          whyTempting: 'None.',
          refutation: 'Larger models improve smoothly on per-digit and log-probability arithmetic measures.',
        },
        3: {
          trapName: 'Scaling Denial',
          whyTempting: 'Misreads "mirage" as "no improvement."',
          refutation: 'They affirm smooth predictable capability gains while questioning *discontinuous jumps* as metric artifacts.',
        },
      },
    },
    {
      id: 'aag-q037',
      number: 37,
      tier: 'Intermediate',
      subfield: 'scaling-agi-limits',
      topic: 'Bitter Lesson vs. Sample Efficiency in Biological Intelligence',
      sourceAnchor: 'Sutton (2019); Lake et al., "Building Machines That Learn and Think Like People", BBS (2017)',
      stem: 'What is the strongest **cognitive-science counterexample** to extrapolating Sutton’s Bitter Lesson directly to human-like intelligence?',
      options: [
        'Humans have more silicon GPUs inside the skull than data centers.',
        'Human infants acquire intuitive physics, object permanence, and causal words from orders of magnitude *fewer* data samples and watts (~20W) than LLMs require, indicating strong evolved structural/core-knowledge inductive biases.',
        'Humans cannot learn chess or Go.',
        'Deep networks consume zero electricity.',
      ],
      correctIndex: 1,
      correctExplanation:
        'While Sutton prioritizes asymptotic performance under vast compute, cognitive scientists (Lake, Ullman, Tenenbaum, Marcus) emphasize *sample and energy efficiency*: human learners use innate core-knowledge priors (objects, agents, causality) to generalize from handfuls of examples.',
      teachingTakeaway:
        'Bitter Lesson wins given *abundant compute & data*; human core-knowledge priors win on *low-data, 20-watt sample efficiency*.',
      distractorAnalysis: {
        0: {
          trapName: 'Substrate Absurdity',
          whyTempting: 'None.',
          refutation: 'Brains are wet biological tissue, not silicon GPUs.',
        },
        2: {
          trapName: 'Obvious Falsehood',
          whyTempting: 'None.',
          refutation: 'Humans invented chess and Go and played them at master levels long before computers.',
        },
        3: {
          trapName: 'Thermodynamic Falsehood',
          whyTempting: 'None.',
          refutation: 'Training and running frontier models require megawatts of electrical power.',
        },
      },
    },
    {
      id: 'aag-q038',
      number: 38,
      tier: 'Expert',
      subfield: 'scaling-agi-limits',
      topic: 'Causal Parrot Problem (Zečević et al. / Jin et al.)',
      sourceAnchor: 'Zečević et al., "Causal Parrots: Large Language Models May Talk Causality But Are Not Causal" (TMLR 2023)',
      stem: 'What does Zečević et al.’s phrase **"Causal Parrots"** diagnose in large language models?',
      options: [
        'Models that refuse to talk about cause and effect.',
        'Models that accurately recite causal correlations absorbed from human text ("smoking causes cancer") without performing genuine structural causal inference when underlying correlations or variable names are perturbed.',
        'Models trained exclusively on ornithology datasets.',
        'Models that use `do()` calculus natively at every attention head.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Zečević et al. argue that because human language encodes causal verdicts as text patterns, an LLM can mimic causal reasoning on familiar narratives while failing whenever counterfactual structural equations conflict with statistical pre-training priors.',
      teachingTakeaway:
        'Repeating someone else’s causal conclusion from text ≠ running causal inference on novel structural mechanisms.',
      distractorAnalysis: {
        0: {
          trapName: 'Refusal Confusion',
          whyTempting: 'Safety refusals.',
          refutation: 'Causal parrots talk about causality *too fluently*, masking shallow causal grounding.',
        },
        2: {
          trapName: 'Literal Bird Joke',
          whyTempting: 'Echoes Bender & Koller’s "Stochastic Parrots."',
          refutation: 'It is a direct homage to Bender et al.’s "Stochastic Parrots" critique applied to Pearl’s ladder.',
        },
        3: {
          trapName: 'Over-Attribution',
          whyTempting: 'Mechanistic optimism.',
          refutation: 'Standard attention heads compute token similarity, not explicit do-calculus graph surgery.',
        },
      },
    },
    {
      id: 'aag-q039',
      number: 39,
      tier: 'Advanced',
      subfield: 'scaling-agi-limits',
      topic: 'Backdoor Criterion & Identifiability',
      sourceAnchor: 'Judea Pearl, Causality (2009), Ch. 3',
      stem: 'According to Pearl’s **Backdoor Criterion**, when can an analyst validly estimate the causal effect P(Y | do(X)) purely from observational data without running a physical experiment?',
      options: [
        'Whenever the dataset contains at least 10 billion tokens.',
        'When a known causal DAG allows selecting an observed covariate set Z that blocks all spurious non-causal ("backdoor") paths from X to Y without containing any causal descendants of X.',
        'Whenever X and Y have a Pearson correlation above 0.8.',
        'Never—observational data can never identify any interventional effect even given a known DAG.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Pearl’s do-calculus proves that *if* you supply a valid causal graph (background structural knowledge) and measure a sufficient adjustment set Z blocking all backdoor paths (and excluding post-treatment colliders/descendants), you can mathematically identify P(Y | do(X)) from observational probabilities.',
      teachingTakeaway:
        'Causal graph assumptions + Backdoor adjustment turn observational data into valid Rung 2 causal estimates.',
      distractorAnalysis: {
        0: {
          trapName: 'Big-Data Magic',
          whyTempting: 'Modern scaling mindset.',
          refutation: 'Dataset size alone never solves unblocked confounding.',
        },
        2: {
          trapName: 'Correlation Threshold Myth',
          whyTempting: 'Statistics intuition.',
          refutation: 'Two variables can correlate at r = 0.99 purely through a shared confounder.',
        },
        3: {
          trapName: 'Overstated Impossibility',
          whyTempting: 'Misreads "L1 alone cannot determine L2."',
          refutation: 'Observational data *cannot* identify L2 *alone*—but paired with causal DAG assumptions (Backdoor/Frontdoor criteria), identification succeeds!',
        },
      },
    },
    {
      id: 'aag-q040',
      number: 40,
      tier: 'Expert',
      subfield: 'scaling-agi-limits',
      topic: 'Scaling Compute vs. Representation Bottlenecks in ARC-AGI-2 / o3',
      sourceAnchor: 'François Chollet / ARC Prize Analysis (2024–2025)',
      stem: 'What philosophical lesson did the 2024–2025 **test-time program/chain search results on ARC-AGI** underscore regarding the **Bitter Lesson vs. Abstraction Limits** debate?',
      options: [
        'They proved pure zero-shot forward passes solve ARC-AGI effortlessly without search.',
        'They showed test-time search/RL scales capability dramatically even on novel grid induction (supporting Sutton), yet at extreme token-compute costs per puzzle and persistent vulnerability to adversarial rule variations—keeping human-like *efficiency* (Mitchell/Chollet) unresolved.',
        'They proved ARC-AGI puzzles can be solved by random pixel guessing.',
        'They proved pre-training tokens are unnecessary for any task.',
      ],
      correctIndex: 1,
      correctExplanation:
        'High-compute test-time reasoning models (like o3-preview in Dec 2024 ARC-AGI evaluations) achieved breakthrough scores by searching tens of thousands of tokens per task, yet spent huge energy/cost compared to human intuition and struggled on subsequent harder efficiency benchmarks (ARC-AGI-2).',
      teachingTakeaway:
        'Massive test-time search bridges part of the abstraction gap—but at huge energy cost vs. human 20-watt efficiency.',
      distractorAnalysis: {
        0: {
          trapName: 'Forward-Pass Error',
          whyTempting: 'Standard LLM usage.',
          refutation: 'Unassisted single forward passes scored poorly; test-time compute search drove the jump.',
        },
        2: {
          trapName: 'Absurd Baseline',
          whyTempting: 'None.',
          refutation: 'ARC grid space has combinatorially astronomical output possibilities.',
        },
        3: {
          trapName: 'Overclaiming Search',
          whyTempting: 'Search matters.',
          refutation: 'Test-time reasoning models still rely heavily on massive pre-trained base representations.',
        },
      },
    },

    // =========================================================================
    // SUBFIELD 3: intelligence-explosion-epistemology (Q41..60)
    // =========================================================================
    {
      id: 'aag-q041',
      number: 41,
      tier: 'Basic',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'I. J. Good’s Ultraintelligent Machine',
      sourceAnchor: 'I. J. Good, "Speculations Concerning the First Ultraintelligent Machine" (1965)',
      stem: 'How does I. J. Good (1965) define an **ultraintelligent machine**, and why does he call it "the last invention that man need ever make"?',
      options: [
        'A machine that stores every library book ever printed; it ends publishing.',
        'A machine that can far surpass all the intellectual activities of any human however clever; since designing machines is an intellectual activity, it could design even better machines, triggering an intelligence explosion.',
        'A perpetual-motion engine that creates free energy from nothing.',
        'A conversational chatbot that passes a 5-minute Turing test.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Good’s classic syllogism notes that AI engineering is itself an intellectual task: once a machine surpasses human intellect across the board, it can recursively engineer superior successors—leaving human-driven invention obsolete (provided the machine stays controllable).',
      teachingTakeaway:
        'Designing better AI is an intellectual task → an AI smarter than all humans can take over AI design itself.',
      distractorAnalysis: {
        0: {
          trapName: 'Memory vs. Invention Error',
          whyTempting: 'Information retrieval looks powerful.',
          refutation: 'Good emphasizes *intellectual creativity and machine design*, not passive archival storage.',
        },
        2: {
          trapName: 'Thermodynamic Confusion',
          whyTempting: 'Explosion sounds physical.',
          refutation: 'Good’s thesis concerns cognitive/algorithmic design feedback within physical limits.',
        },
        3: {
          trapName: 'Turing Test Inflation',
          whyTempting: 'Famous 1950 milestone.',
          refutation: 'Five-minute chat mimicry falls far short of surpassing *all* human scientific and engineering intellect.',
        },
      },
    },
    {
      id: 'aag-q042',
      number: 42,
      tier: 'Basic',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Bostrom’s Orthogonality Thesis Core Claim',
      sourceAnchor: 'Nick Bostrom, Superintelligence (2014), Ch. 7',
      stem: 'What does Nick Bostrom’s **Orthogonality Thesis** assert?',
      options: [
        'As an AI becomes smarter, it inevitably converges on human moral values.',
        'Intelligence and final goals are conceptually independent axes: more or less any level of intelligence could in principle be combined with more or less any final goal.',
        'Only human beings can possess non-instrumental terminal goals.',
        'High intelligence requires maximizing paperclip production.',
      ],
      correctIndex: 1,
      correctExplanation:
        'The Orthogonality Thesis denies any automatic correlation between raw optimization intelligence and benign human-aligned terminal values: a superintelligent system could pursue anything from curing disease to counting prime numbers or making paperclips.',
      teachingTakeaway:
        'Intelligence = how well you optimize; Final Goal = what you optimize for. Changing one doesn’t lock the other.',
      distractorAnalysis: {
        0: {
          trapName: 'Enlightenment Convergence Myth',
          whyTempting: 'Intuitive moral optimism.',
          refutation: 'This is the exact misconception Orthogonality refutes.',
        },
        2: {
          trapName: 'Anthropocentric Terminal Value Error',
          whyTempting: 'Confuses evolved values with arbitrary goal spaces.',
          refutation: 'Any utility function defines terminal goals structurally.',
        },
        3: {
          trapName: 'Illustration-as-Rule Fallacy',
          whyTempting: 'Paperclip maximizer is famous.',
          refutation: 'Paperclips are an *arbitrary illustrative example* showing trivial goals are possible, not mandatory.',
        },
      },
    },
    {
      id: 'aag-q043',
      number: 43,
      tier: 'Basic',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Speed vs. Quality Superintelligence',
      sourceAnchor: 'Nick Bostrom, Superintelligence (2014), Ch. 3',
      stem: 'In Bostrom’s taxonomy, how does **speed superintelligence** differ from **quality superintelligence**?',
      options: [
        'Speed superintelligence is a mind vastly faster in subjective clock-rate (like human intellect accelerated 1,000,000×) without deeper architectural insight; quality superintelligence is at human clock speed yet vastly *qualitatively* smarter in abstraction and cognition.',
        'Speed superintelligence uses GPUs while quality superintelligence uses vacuum tubes.',
        'Speed superintelligence is illegal, while quality superintelligence is unregulated.',
        'Quality superintelligence is slower than biological snails.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Bostrom distinguishes three paths: *speed* (same human-level cognitive architecture running orders of magnitude faster, e.g., fast brain emulation), *collective* (many coordinated modular minds), and *quality* (vastly deeper conceptual/cognitive architecture, as humans exceed chimps regardless of reaction speed).',
      teachingTakeaway:
        'Speed = human-level mind on 10,000× fast-forward; Quality = architectural leap like human vs. chimp.',
      distractorAnalysis: {
        1: {
          trapName: 'Hardware Trivialization',
          whyTempting: 'Hardware speeds up clocks.',
          refutation: 'The distinction concerns cognitive architecture vs. clock rate, not tube vs. GPU.',
        },
        2: {
          trapName: 'Policy Confabulation',
          whyTempting: 'AI regulation themes.',
          refutation: 'Bostrom’s Ch. 3 taxonomy is purely conceptual/functional.',
        },
        3: {
          trapName: 'Caricature',
          whyTempting: 'None.',
          refutation: 'Bostrom specifically benchmarks quality superintelligence as at least human-speed.',
        },
      },
    },
    {
      id: 'aag-q044',
      number: 44,
      tier: 'Intermediate',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Moral Realism Objection to Orthogonality',
      sourceAnchor: 'Bostrom (2014), Ch. 7; Derek Parfit, On What Matters (2011); Kantian Rationalism',
      stem: 'How do **Platonic/Kantian moral realists** challenge Bostrom’s Orthogonality Thesis?',
      options: [
        'By claiming paperclips do not physically exist.',
        'By arguing that objective moral truths are constitutive of *practical rationality* itself, so any genuinely super-rational mind must discover and be motivated by moral reasons rather than arbitrary ends.',
        'By insisting computers cannot store floating-point numbers.',
        'By claiming Hume proved ought follows directly from is.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Kantian and Parfitian moral rationalists argue that true reason isn’t merely Humean instrumental calculation—it tracks objective normative reasons ("what we have reason to desire"). Bostrom counters that even if normative realism is true, engineering optimization builds *instrumental* intelligence without guaranteeing motivational sensitivity to moral truths.',
      teachingTakeaway:
        'Moral realist: true reason grasps objective ethics. Bostrom reply: engineered optimization need not instantiate moral reason.',
      distractorAnalysis: {
        0: {
          trapName: 'Ontological Silliness',
          whyTempting: 'None.',
          refutation: 'Moral realism concerns normative facts, not stationery denial.',
        },
        2: {
          trapName: 'Hardware Error',
          whyTempting: 'None.',
          refutation: 'Irrelevant to metaethics.',
        },
        3: {
          trapName: 'Hume Reversal',
          whyTempting: 'Hume’s Guillotine is famous here.',
          refutation: 'Hume argued you *cannot* derive ought purely from is—supporting Bostrom’s Orthogonality, not refuting it!',
        },
      },
    },
    {
      id: 'aag-q045',
      number: 45,
      tier: 'Intermediate',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Fast Takeoff vs. Slow Takeoff Debate',
      sourceAnchor: 'Eliezer Yudkowsky (2008); Paul Christiano, "Takeoff Speeds" (2018); Bostrom (2014)',
      stem: 'What central empirical/economic disagreement divides **fast (hard) takeoff** theorists (Yudkowsky, Bostrom) from **slow (soft) takeoff** theorists (Christiano, Hanson)?',
      options: [
        'Whether computers run on electricity or magnetism.',
        'Whether recursive software/algorithmic improvements in one system can trigger an abrupt *discontinuous* jump from human-level to decisive superintelligence before rivals or society adapt, versus a *continuous*, multipolar growth curve bottlenecked by compute, physical experiments, and economic diffusion.',
        'Whether Good’s 1965 paper was written in French or German.',
        'Whether neural networks use matrix multiplication.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Fast-takeoff views hold that algorithmic overhang or local RSI could vault one project over a decisive strategic threshold within weeks/months; slow-takeoff views hold that real-world intelligence depends heavily on brute compute, empirical testing, and distributed economic ecosystems, spreading progress over years.',
      teachingTakeaway:
        'Fast takeoff = local algorithmic FOOM beats rivals before adaptation; Slow takeoff = compute + world friction produce continuous multipolar ascent.',
      distractorAnalysis: {
        0: {
          trapName: 'Physics Nonsense',
          whyTempting: 'None.',
          refutation: 'Completely irrelevant.',
        },
        2: {
          trapName: 'Bibliographic Trivia Error',
          whyTempting: 'None.',
          refutation: 'Good published in English in *Advances in Computers*.',
        },
        3: {
          trapName: 'Consensus Detail',
          whyTempting: 'None.',
          refutation: 'Both sides agree on hardware mechanics while disagreeing on R&D feedback elasticities.',
        },
      },
    },
    {
      id: 'aag-q046',
      number: 46,
      tier: 'Intermediate',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Narayanan & Kapoor: "AI as Normal Technology" (2025)',
      sourceAnchor: 'Arvind Narayanan & Sayash Kapoor, "AI as Normal Technology" (Knight First Amendment Institute, 2025)',
      stem: 'What is the central thesis of Arvind Narayanan and Sayash Kapoor’s **"AI as Normal Technology"** (2025) framework against AGI-singularity exceptionalism?',
      options: [
        'AI has stopped improving since 2018 and will never automate office tasks.',
        'AI is a general-purpose technology analogous to electricity or the internet whose real-world impact is paced gradually by **human institutional integration, verification bottlenecks, complementary workflows, and social/legal adaptation** rather than runaway autonomous takeoff.',
        'AI systems are biologically identical to mammals.',
        'Normal technology never requires regulation or safety testing.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Narayanan and Kapoor reject both dystopian FOOM fatalism and utopian singularity hype: distinguishing *raw benchmark invention* from *sociotechnical diffusion*, they argue real-world impact unfolds like electricity or printing—slowed by reliability, accountability, physical inertia, and human control loops.',
      teachingTakeaway:
        '"AI as Normal Technology": benchmark capability ≠ instant world takeover; institutional trust and human bottlenecks pace diffusion.',
      distractorAnalysis: {
        0: {
          trapName: 'Stagnation Caricature',
          whyTempting: 'Confuses "normal technology" with "trivial."',
          refutation: 'Electricity and the internet transformed civilization—yet gradually over decades, not overnight.',
        },
        2: {
          trapName: 'Biological Absurdity',
          whyTempting: 'None.',
          refutation: 'They analyze sociotechnical economics, not biology.',
        },
        3: {
          trapName: 'Laissez-Faire Misreading',
          whyTempting: '"Normal" sounds hands-off.',
          refutation: 'Normal technologies like aviation and pharmaceuticals require strict safety engineering and regulation!',
        },
      },
    },
    {
      id: 'aag-q047',
      number: 47,
      tier: 'Intermediate',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Inside View vs. Outside View in AI Forecasting',
      sourceAnchor: 'Philip Tetlock, Superforecasting (2015); Kahneman & Tversky',
      stem: 'In the epistemology of forecasting transformative AI, what distinguishes an **outside view** from an **inside view**?',
      options: [
        'Outside view = reading leaked corporate memos; Inside view = checking weather.',
        'Inside view = reasoning mechanistically from details of current architectures, scaling slopes, and AI-R&D plans; Outside view = anchoring on historical reference classes (e.g., how fast past general-purpose technologies diffused or how often expert timelines missed).',
        'Outside view = never using any historical data.',
        'Inside view = ignoring all technical details of neural networks.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Tetlock and Kahneman warn that purely inside-view mechanistic stories overestimate precision and overlook unexpected bottlenecks, whereas pure outside-view reference classes risk missing genuine structural regime shifts (like compute-driven automation of R&D itself). Strong forecasters synthesize both.',
      teachingTakeaway:
        'Inside view = mechanistic scaling model; Outside view = historical base rates of tech breakthroughs and expert misses.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Spatial Misreading',
          whyTempting: '"Inside/outside" sounds physical.',
          refutation: 'The terms come from Kahneman–Tversky–Tetlock reference-class forecasting methodology.',
        },
        2: {
          trapName: 'Definition Reversal',
          whyTempting: 'Swaps the pair.',
          refutation: 'The outside view *specifically relies* on historical reference classes.',
        },
        3: {
          trapName: 'Definition Reversal',
          whyTempting: 'Swaps the pair.',
          refutation: 'The inside view focuses closely on mechanistic case-specific details.',
        },
      },
    },
    {
      id: 'aag-q048',
      number: 48,
      tier: 'Advanced',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Ajeya Cotra’s Biological Anchors Methodology',
      sourceAnchor: 'Ajeya Cotra, "Forecasting TAI with Biological Anchors" (2020 / 2022 update)',
      stem: 'How does **Ajeya Cotra’s Biological Anchors** framework attempt to ground probability distributions for Transformative AI (TAI) timelines without relying purely on subjective expert intuition?',
      options: [
        'By surveying astrology charts alongside GPU stock prices.',
        'By estimating the training FLOPs required to match biological compute benchmarks (e.g., human-brain inference × lifetime learning horizon or evolutionary FLOPs) and projecting hardware/algorithmic cost trends to see when those compute thresholds become affordable.',
        'By assuming TAI can only run on DNA wetware.',
        'By proving biological evolution took only 100 years.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Cotra anchors uncertain AI software efficiency against physical compute anchors observed in biology (human lifetime learning compute, brain FLOP/s, neural parameter count, evolution), combining hardware price-performance trends and algorithmic progress rates into explicit probability timelines.',
      teachingTakeaway:
        'Bio Anchors: Estimate biological-scale training FLOPs + track hardware/algorithmic progress → probabilistic TAI timeline.',
      distractorAnalysis: {
        0: {
          trapName: 'Pseudoscience Foil',
          whyTempting: 'None.',
          refutation: 'Cotra uses formal Fermi decomposition and compute economics.',
        },
        2: {
          trapName: 'Substrate Literalism',
          whyTempting: '"Biological" in the title.',
          refutation: 'Biology serves as a *compute-budget benchmark* for silicon models, not a required physical substrate.',
        },
        3: {
          trapName: 'Scale Error',
          whyTempting: 'None.',
          refutation: 'Evolutionary compute spans ~4 billion years.',
        },
      },
    },
    {
      id: 'aag-q049',
      number: 49,
      tier: 'Advanced',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Decisive Strategic Advantage & Singleton',
      sourceAnchor: 'Nick Bostrom, Superintelligence (2014), Ch. 5–6',
      stem: 'Why does Bostrom connect a **fast takeoff** to achieving a **Decisive Strategic Advantage (DSA)** and potentially a global **Singleton**?',
      options: [
        'Because fast-takeoff systems automatically dissolve into tiny unconnected apps.',
        'Because if one project leaps far ahead of all competitors in technological, cyber, or persuasion capabilities before others catch up, it gains sufficient power to unilaterally shape or stabilize global order (a Singleton).',
        'Because a Singleton means every human receives an identical smartphone.',
        'Because slow takeoff guarantees one company wins immediately.',
      ],
      correctIndex: 1,
      correctExplanation:
        'A Decisive Strategic Advantage arises when an actor attains technological superiority large enough to achieve complete dominance over rivals; Bostrom argues fast takeoff makes a single-winner DSA far more plausible than slow, widely shared multipolar diffusion.',
      teachingTakeaway:
        'Fast lead + huge capability gap → Decisive Strategic Advantage → Single unified world order (Singleton).',
      distractorAnalysis: {
        0: {
          trapName: 'Multipolar Reversal',
          whyTempting: 'Describes slow/diffuse outcomes.',
          refutation: 'Fragmented parity characterizes multipolar slow takeoff, not a Singleton.',
        },
        2: {
          trapName: 'Consumer-Tech Misreading',
          whyTempting: 'None.',
          refutation: 'Bostrom uses "Singleton" in political philosophy to denote a world order with one top-level decision-making agency.',
        },
        3: {
          trapName: 'Takeoff Inversion',
          whyTempting: 'Swaps fast and slow.',
          refutation: 'Slow takeoff gives competing labs and governments years to copy and balance capabilities.',
        },
      },
    },
    {
      id: 'aag-q050',
      number: 50,
      tier: 'Advanced',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Hardware Overhang vs. Software Overhang',
      sourceAnchor: 'Nick Bostrom, Superintelligence (2014), Ch. 4',
      stem: 'What is a **hardware overhang** in AI takeoff epistemology, and why could it accelerate capability transitions suddenly?',
      options: [
        'A warehouse fire destroying all NVIDIA GPUs.',
        'A situation where vast global compute clusters already exist *before* a key algorithmic breakthrough arrives—so once the software insight is discovered, it can immediately be scaled onto massive pre-existing hardware without waiting decades to build fabs.',
        'When software algorithms run faster than the speed of light.',
        'When monitors hang past the edge of a desk.',
      ],
      correctIndex: 1,
      correctExplanation:
        'If algorithms lag behind installed compute (a hardware overhang), discovering a major sample-efficiency or architectural breakthrough lets developers instantly harness existing supercomputing capacity, producing a sharp capability jump.',
      teachingTakeaway:
        'Hardware overhang = huge compute already built, waiting for one algorithmic spark to unlock massive capability instantly.',
      distractorAnalysis: {
        0: {
          trapName: 'Destruction Reversal',
          whyTempting: 'Sounds negative.',
          refutation: 'An overhang means *surplus* pre-existing compute capacity, not destroyed hardware.',
        },
        2: {
          trapName: 'Physics Violation',
          whyTempting: 'None.',
          refutation: 'Algorithms obey special relativity.',
        },
        3: {
          trapName: 'Pun',
          whyTempting: 'None.',
          refutation: 'Purely technical forecasting concept.',
        },
      },
    },
    {
      id: 'aag-q051',
      number: 51,
      tier: 'Expert',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Verification–Generation Asymmetry in Forecasting',
      sourceAnchor: 'Narayanan & Kapoor (2025); Sutton (2019); Contemporary RLVR Debates',
      stem: 'Why do epistemologists of AI forecasting highlight **verification–generation asymmetry** (tasks easy to check formally vs. messy open-world tasks)?',
      options: [
        'Because tasks that are hard to verify (like political diplomacy or long-horizon scientific judgment) are solved fastest by RL.',
        'Because tasks with cheap, objective verifiers (math proofs, unit-tested code, board games) can leverage virtually limitless RL/search scaling, whereas domains lacking crisp feedback loops hit evaluation and alignment bottlenecks—creating **jagged capability frontiers**.',
        'Because generating text always requires less energy than reading one word.',
        'Because verification is mathematically identical to random guessing.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Where automated verifiers exist (Lean proofs, code test suites), RLVR + test-time search rapidly pushes AI to superhuman competence; where truth or value is contested, noisy, or slow-feedback (long-term strategy, wet-lab biology, social diplomacy), progress lags unevenly—producing DellAcqua et al.’s "jagged frontier."',
      teachingTakeaway:
        'Easy-to-verify domains scale fast via RLVR; slow/ambiguous real-world domains lag—creating a jagged AI frontier.',
      distractorAnalysis: {
        0: {
          trapName: 'Asymmetry Reversal',
          whyTempting: 'Conflates easy-to-verify with hard-to-verify.',
          refutation: 'Hard-to-verify domains precisely *resist* scalable RL optimization.',
        },
        2: {
          trapName: 'Energy Inversion',
          whyTempting: 'None.',
          refutation: 'Generation via multi-step search costs far more FLOPs than checking a finished proof.',
        },
        3: {
          trapName: 'Equivalence Nonsense',
          whyTempting: 'P vs NP distortion.',
          refutation: 'For NP problems, verification is polynomial while search is exponential—the exact *asymmetry* exploited by search!',
        },
      },
    },
    {
      id: 'aag-q052',
      number: 52,
      tier: 'Expert',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'METR Task-Horizon Scaling & Forecasting (2025)',
      sourceAnchor: 'METR, "Measuring AI Ability to Complete Long Tasks" (2025)',
      stem: 'What novel forecasting metric did **METR (2025)** introduce to measure progress toward autonomous AI capability beyond static single-turn trivia benchmarks?',
      options: [
        'Counting how many exclamation marks appear in model outputs.',
        'Measuring the **human-completion time horizon** (e.g., 50% or 80% success rate on software/research tasks taking humans 4 minutes, 1 hour, or multi-hour stretches) to track exponential growth in coherent multi-step execution length.',
        'Testing models solely on 1990s multiple-choice spelling bees.',
        'Evaluating GPU chassis weight in kilograms.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Static single-turn exams saturate quickly without testing coherent long-horizon agency. METR calibrated software-engineering and research tasks by human completion duration, observing an empirical doubling trend in the time-horizon length models can execute reliably.',
      teachingTakeaway:
        'METR shifted evals from "what trivia question can it answer?" to "how many hours of coherent human work can it complete reliably?"',
      distractorAnalysis: {
        0: {
          trapName: 'Trivial Style Metric',
          whyTempting: 'None.',
          refutation: 'Style markers measure zero operational agency.',
        },
        2: {
          trapName: 'Static Trivia Trap',
          whyTempting: 'Old NLP evals.',
          refutation: 'METR explicitly replaces saturated short-form trivia with realistic multi-step agentic tasks.',
        },
        3: {
          trapName: 'Hardware Silliness',
          whyTempting: 'None.',
          refutation: 'Weight has nothing to do with task horizon.',
        },
      },
    },
    {
      id: 'aag-q053',
      number: 53,
      tier: 'Basic',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Collective Superintelligence',
      sourceAnchor: 'Nick Bostrom, Superintelligence (2014), Ch. 3',
      stem: 'What does Bostrom mean by **collective superintelligence**?',
      options: [
        'A system composed of a vast number of smaller intellects or specialized AI/human modules coordinated tightly enough that the *aggregate performance* across virtually all general domains vastly exceeds any existing cognitive system.',
        'One single neuron enlarged to the size of a city.',
        'A social media network where people argue inefficiently.',
        'A computer that deletes all files shared on a network.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Just as human civilization achieves feats far beyond any lone hermit through specialized division of cognitive labor and communication, an interconnected network of human-level or sub-human minds sharing clean abstractions can form a collective superintelligence.',
      teachingTakeaway:
        'Collective superintelligence = huge cognitive division of labor + low-friction integration across many coordinated modules.',
      distractorAnalysis: {
        1: {
          trapName: 'Biological Absurdity',
          whyTempting: 'None.',
          refutation: 'Collective emphasizes *multiplicity and coordination*, not giant single cells.',
        },
        2: {
          trapName: 'Inefficient Crowd Trap',
          whyTempting: 'Crowds exist online.',
          refutation: 'Bostrom stresses *efficiently integrated* problem-solving vastly exceeding humanity, not noisy chatter.',
        },
        3: {
          trapName: 'Vandalism Foil',
          whyTempting: 'None.',
          refutation: 'Unrelated.',
        },
      },
    },
    {
      id: 'aag-q054',
      number: 54,
      tier: 'Intermediate',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Hume’s Guillotine and the Orthogonality Thesis',
      sourceAnchor: 'David Hume, A Treatise of Human Nature (1739); Nick Bostrom (2012/2014)',
      stem: 'Why does Bostrom invoke **Hume’s distinction between belief and desire (and the is–ought gap)** to defend the Orthogonality Thesis?',
      options: [
        'Because Hume believed reason alone compels every rational mind to maximize human happiness.',
        'Because in a Humean psychology, factual beliefs ("is")—no matter how vast or accurate—never by themselves generate motivational desires ("ought") without an independent motivational/goal state.',
        'Because Hume argued AI must be programmed in 18th-century Scots English.',
        'Because Hume rejected cause-and-effect science entirely.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Hume famously called reason "the slave of the passions": knowing every physical truth in the universe doesn’t tell an agent *what to care about* unless an underlying preference/utility function specifies terminal desires. That belief–goal separation underwrites Orthogonality.',
      teachingTakeaway:
        'Hume: Knowing every fact ("is") still leaves terminal values ("ought") unconstrained—supporting Bostrom’s Orthogonality.',
      distractorAnalysis: {
        0: {
          trapName: 'Hume–Kant Inversion',
          whyTempting: 'Kantian rationalists hold reason generates moral duties.',
          refutation: 'Hume is the *anti-rationalist* champion of instrumental reason as "slave of the passions."',
        },
        2: {
          trapName: 'Anachronism Joke',
          whyTempting: 'None.',
          refutation: 'Irrelevant.',
        },
        3: {
          trapName: 'Skepticism Overstatement',
          whyTempting: 'Hume’s problem of induction.',
          refutation: 'Hume analyzed inductive habit and moral sentiment; the relevant point here is his *motivational* separation of belief and desire.',
        },
      },
    },
    {
      id: 'aag-q055',
      number: 55,
      tier: 'Intermediate',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Whole Brain Emulation (WBE) vs. De Novo AI',
      sourceAnchor: 'Robin Hanson, The Age of Em (2016); Nick Bostrom (2014), Ch. 2',
      stem: 'Why does economist **Robin Hanson** (*The Age of Em*) predict a smoother economic growth transition for **Whole Brain Emulation (WBE)** than Yudkowsky predicts for *de novo* seed AI?',
      options: [
        'Because brain emulations cannot learn new skills.',
        'Because WBE copies existing human cognitive architectures—preserving familiar human motives, social coordination bottlenecks, and gradual hardware-cost scaling—rather than leaping via alien algorithmic self-rewriting.',
        'Because Hanson assumes WBE copies are restricted to 1 frame per year.',
        'Because Hanson denies Moore’s Law ever existed.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Hanson argues that scanning and emulating human brains produces "Ems" with understandable human psychologies competing in labor markets, paced by hardware manufacturing and economic capital accumulation rather than mysterious discontinuous algorithmic FOOM.',
      teachingTakeaway:
        'Hanson’s WBE path: copied human minds scaled by hardware economics → rapid but continuous competitive markets, not alien FOOM.',
      distractorAnalysis: {
        0: {
          trapName: 'Static Snapshot Error',
          whyTempting: 'Scan sounds frozen.',
          refutation: 'Emulated brains run plastic neural dynamics and learn like biological humans.',
        },
        2: {
          trapName: 'Speed Reversal',
          whyTempting: 'Hardware limits.',
          refutation: 'Hanson explicitly models fast Ems running hundreds or thousands of times faster than biology.',
        },
        3: {
          trapName: 'Economic Denial',
          whyTempting: 'None.',
          refutation: 'Hanson’s growth model builds directly on exponential compute trends.',
        },
      },
    },
    {
      id: 'aag-q056',
      number: 56,
      tier: 'Advanced',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Goodhart’s Law in AI Forecasting Benchmarks',
      sourceAnchor: 'Charles Goodhart (1975); Marilyn Strathern (1997); AI Eval Epistemology',
      stem: 'Why does **Goodhart’s Law** ("When a measure becomes a target, it ceases to be a good measure") threaten our epistemic confidence when forecasting AGI from high benchmark scores?',
      options: [
        'Because benchmarks automatically delete training data.',
        'Because once labs optimize directly for public benchmark scores (via contamination, synthetic test-like data, or narrow test-taking heuristics), high scores track benchmark compliance rather than general out-of-distribution cognitive competence.',
        'Because Goodhart’s Law proves intelligence cannot be measured even in principle.',
        'Because benchmarks only measure GPU temperature.',
      ],
      correctIndex: 1,
      correctExplanation:
        'If capability evaluators treat MMLU or GSM8K as proxies for general reasoning, intense competitive pressure optimizes specifically for those proxies—decoupling benchmark scores from real-world reliability and distorting timeline forecasts.',
      teachingTakeaway:
        'Optimizing directly for a public benchmark breaks its value as an unbiased thermometer of general intelligence.',
      distractorAnalysis: {
        0: {
          trapName: 'Technical Inversion',
          whyTempting: 'None.',
          refutation: 'Contamination *adds* test overlap rather than deleting data.',
        },
        2: {
          trapName: 'Radical Skepticism Leap',
          whyTempting: 'Overreads Goodhart.',
          refutation: 'Private held-out evaluations and out-of-distribution tests mitigate Goodharting without abandoning measurement.',
        },
        3: {
          trapName: 'Thermal Foil',
          whyTempting: 'None.',
          refutation: 'Unrelated.',
        },
      },
    },
    {
      id: 'aag-q057',
      number: 57,
      tier: 'Expert',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Diminishing Returns in Recursive Self-Improvement',
      sourceAnchor: 'Eliezer Yudkowsky vs. Paul Christiano, "AI Takeoff Debate" (2018); Davidson (2023)',
      stem: 'In formal mathematical models of recursive self-improvement (e.g., Yudkowsky vs. Christiano / Tom Davidson’s *Compute-Centric Takeoff*), what single parameter most sharply governs whether an intelligence explosion occurs?',
      options: [
        'The number of colors in the lab’s user interface.',
        'The **returns to cognitive software R&D** (elasticity of algorithmic efficiency gains with respect to AI cognitive labor)—specifically whether software self-improvement overcomes diminishing returns fast enough before hitting physical compute/experiment walls.',
        'Whether the AI prefers Python or Rust syntax.',
        'The average age of venture capitalists in Silicon Valley.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Takeoff models turn on *elasticity*: if doubling AI R&D cognitive labor yields >1× improvements in effective algorithmic intelligence without saturating immediately against physical chip fabrication or real-world experiment delays, software feedback drives a sharp hyperbolic burst; if returns diminish steeply, growth stays smooth.',
      teachingTakeaway:
        'Takeoff speed reduces to feedback elasticity: do algorithmic gains outrun diminishing returns before hitting physical compute walls?',
      distractorAnalysis: {
        0: {
          trapName: 'Trivial UI Foil',
          whyTempting: 'None.',
          refutation: 'Cosmetic.',
        },
        2: {
          trapName: 'Syntax Trivialization',
          whyTempting: 'Coding languages affect speed slightly.',
          refutation: 'Takeoff equations model aggregate algorithmic efficiency elasticity, not language syntax.',
        },
        3: {
          trapName: 'Sociological Noise',
          whyTempting: 'Capital affects compute budgets.',
          refutation: 'Investor demographics do not govern the mathematical exponent of RSI.',
        },
      },
    },
    {
      id: 'aag-q058',
      number: 58,
      tier: 'Advanced',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Epistemic Asymmetry of Evaluating Superhuman AI',
      sourceAnchor: 'Paul Christiano et al., "Supervising Strong Learners by Amplifying Weak Experts" (2018); Irving et al. (2018)',
      stem: 'What **epistemological paradox** arises when human overseers attempt to verify whether a candidate AGI system is truly truthful and aligned on problems exceeding human competence?',
      options: [
        'Superhuman AI cannot output text in English.',
        'If the AI’s arguments or plans are genuinely beyond human verification capacity, human evaluators can no longer distinguish **valid superhuman insight** from **persuasive, sycophantic fabrication** using unassisted judgment (*scalable oversight problem*).',
        'Human evaluators always understand quantum gravity intuitively.',
        'Evaluating an AI requires turning off all electricity.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Scalable oversight asks how weak human judges verify strong AI outputs when the ground truth is too complex, subtle, or technical for the judge to check directly—forcing methods like Debate, Recursive Reward Modeling, or mechanistic transparency.',
      teachingTakeaway:
        'How does a C-student teacher grade an A+++ genius without mistaking clever bluffing for truth? That is Scalable Oversight.',
      distractorAnalysis: {
        0: {
          trapName: 'False Limitation',
          whyTempting: 'None.',
          refutation: 'Models generate fluent English effortlessly.',
        },
        2: {
          trapName: 'Competence Fantasy',
          whyTempting: 'None.',
          refutation: 'Human cognitive bounds are precisely why verification breaks down.',
        },
        3: {
          trapName: 'Absurdity',
          whyTempting: 'None.',
          refutation: 'Unrelated.',
        },
      },
    },
    {
      id: 'aag-q059',
      number: 59,
      tier: 'Basic',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Instrumental vs. Terminal Value in Orthogonality',
      sourceAnchor: 'Nick Bostrom, Superintelligence (2014), Ch. 7',
      stem: 'If an arbitrarily superintelligent system with the sole terminal goal "maximize paperclips" decides to build vast solar arrays and protect its servers from shutdown, how does Bostrom classify **building solar arrays**?',
      options: [
        'A terminal aesthetic obsession with solar panels',
        'An **instrumental goal** chosen purely because energy helps manufacture more paperclips',
        'Proof that the Orthogonality Thesis is false',
        'An accidental hardware bug unrelated to paperclips',
      ],
      correctIndex: 1,
      correctExplanation:
        'The AI values solar arrays and survival *only as means* (instrumentally) to its final terminal end (paperclips); if someone offered it an alternative free energy source yielding more paperclips, it would drop solar arrays instantly.',
      teachingTakeaway:
        'Paperclips = terminal end; solar panels & self-preservation = disposable instrumental means.',
      distractorAnalysis: {
        0: {
          trapName: 'Means-to-End Confabulation',
          whyTempting: 'Confuses high investment with intrinsic love.',
          refutation: 'Huge instrumental effort does not turn a means into a final terminal value.',
        },
        2: {
          trapName: 'Thesis Confusion',
          whyTempting: 'Misreads Orthogonality.',
          refutation: 'Pursuing energy instrumentally for an absurd terminal goal *illustrates* Orthogonality + Instrumental Convergence together.',
        },
        3: {
          trapName: 'Bug Denial',
          whyTempting: 'Unexpected behavior.',
          refutation: 'This behavior reflects *competent optimization*, not random software bugs.',
        },
      },
    },
    {
      id: 'aag-q060',
      number: 60,
      tier: 'Expert',
      subfield: 'intelligence-explosion-epistemology',
      topic: 'Synthesis: Epistemic Limits of Forecasting AGI vs. Normal Tech',
      sourceAnchor: 'Cotra (2022); Narayanan & Kapoor (2025); Tetlock (2015)',
      stem: 'Why do sophisticated epistemologists (combining Cotra, Tetlock, and Narayanan–Kapoor) distinguish **forecasting frontier benchmark capabilities** from **forecasting real-world socioeconomic transformation**?',
      options: [
        'Because benchmark capabilities never correlate with any real-world skill.',
        'Because raw model capability can scale rapidly along compute/RLVR curves while real-world economic and social impact remains gated by *institutional liability, workflow redesign, reliability tail risks, and verification costs*—meaning AGI-level scores and societal upheaval need not happen simultaneously.',
        'Because socioeconomic impact always finishes 50 years *before* software is written.',
        'Because Tetlock forbids forecasting economic variables.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Separating *capability timelines* (when models solve hard benchmarks or R&D tasks) from *diffusion/impact timelines* (when society reorganizes legal, physical, and organizational infrastructure around them) resolves much apparent disagreement between lab insiders and "Normal Technology" sociologists.',
      teachingTakeaway:
        'Always split your forecast in two: (1) When will models solve hard tasks? vs. (2) When will institutions absorb and trust them?',
      distractorAnalysis: {
        0: {
          trapName: 'Total Disconnect Myth',
          whyTempting: 'Goodhart cynicism.',
          refutation: 'Benchmarks do correlate roughly with useful automation, just imperfectly and with lag.',
        },
        2: {
          trapName: 'Temporal Inversion',
          whyTempting: 'None.',
          refutation: 'Adoption cannot precede invention.',
        },
        3: {
          trapName: 'Methodological Falsehood',
          whyTempting: 'None.',
          refutation: 'Tetlock’s tournaments routinely forecast economic and geopolitical events.',
        },
      },
    },
  ],
};

export default aiAgencyAgiLimits;
