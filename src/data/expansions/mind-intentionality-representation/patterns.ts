import type {
  CrossConnection,
  KeyDistractor,
  RecurringPattern,
} from '../../../types/philosophy.ts';

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Modus Ponens vs. Modus Tollens Flips on Irreducibility',
    subfield: 'intentionality-propositional-attitudes',
    mechanics:
      'Two thinkers agree completely on a premise ("Intentionality cannot be translated into extensional physics"), yet one derives Realism (*modus ponens*: intentionality is an irreducible mental reality) while the other derives Eliminativism (*modus tollens*: banish intentional talk from ultimate science).',
    canonicalExamples: [
      'Brentano / Chisholm (realism) vs. Quine (flight from intension)',
      'Fodor (folk-psychology realism) vs. Paul Churchland (eliminative materialism)',
    ],
    recognitionCue: 'Both sides cite the exact same failure of extensional reduction, yet draw opposite ontological verdicts.',
    teachingHook: 'Ask: "One philosopher’s *modus ponens* is another philosopher’s *modus tollens*—which direction is each thinker pushing?"',
    linkedConceptIds: ['brentano-intentional-inexistence', 'intensionality-vs-intentionality'],
  },
  {
    name: 'Syntactic Vehicle vs. Semantic Content Divorce',
    subfield: 'intentionality-propositional-attitudes',
    mechanics:
      'Distinguishes the physical/formal shape inside an information-processing system (which local causal laws read) from the external truth-conditions or meaning (which depends on history, consciousness, or external environment).',
    canonicalExamples: [
      'Fodor’s Formality Condition / Methodological Solipsism vs. Putnam’s Wide Content',
      'Searle’s Chinese Room syntax vs. semantics',
    ],
    recognitionCue: 'Debate over how an internal causal rule ("if token #42 fires, trigger motor #7") relates to external truth ("there is water ahead").',
    teachingHook: 'Syntax is the local key shape; semantics is which external house the key unlocks.',
    linkedConceptIds: ['propositional-attitudes-rtm', 'original-vs-derived-intentionality', 'narrow-vs-wide-content'],
  },
  {
    name: 'The Sleeping-Mathematician / Unconscious Content Dilemma',
    subfield: 'intentionality-propositional-attitudes',
    mechanics:
      'Any theory that ties original intentionality intimately to conscious phenomenology faces an immediate challenge explaining standing beliefs held during dreamless sleep or unconscious subpersonal processing.',
    canonicalExamples: [
      'Strong PIT (Mendelovici) vs. standing beliefs',
      'Searle’s Connection Principle vs. Chomsky/Marr’s deep unconscious rules',
    ],
    recognitionCue: 'Critique asking how an agent retains beliefs while unconscious or asleep.',
    teachingHook: 'Ask: "At 3 AM in deep NREM sleep, does a mathematician still believe 7+5=12, and if so, *how*?"',
    linkedConceptIds: [
      'phenomenal-intentionality-theory',
      'cognitive-phenomenology-unconscious',
      'connection-principle-tacit-content',
    ],
  },
  {
    name: 'Direction-of-Fit Normative Flip',
    subfield: 'intentionality-propositional-attitudes',
    mechanics:
      'Diagnoses mental states and speech acts by checking which side bears the blame when representation and reality fail to match: mind-to-world (representation is false) vs. world-to-mind (world fails to fulfill the goal).',
    canonicalExamples: [
      'Anscombe’s Detective List (belief) vs. Shopper List (desire)',
      'Millikan’s Pushmi-Pullyu representations (fusing both fits simultaneously)',
    ],
    recognitionCue: 'Thought experiment featuring a mismatch between an internal state/list and external reality.',
    teachingHook: 'Ask: "If the list and the shopping cart disagree, which one do you fix?"',
    linkedConceptIds: ['direction-of-fit-background', 'original-vs-derived-intentionality'],
  },
  {
    name: 'Social Deference & Incomplete Grasp Transfer',
    subfield: 'semantic-externalism-naturalism',
    mechanics:
      'Demonstrates that individual thinkers can possess determinate concepts without personally holding discriminating definitions, because linguistic norms delegate semantic authority to community experts.',
    canonicalExamples: [
      'Putnam’s inability to tell *elm* from *beech* (Division of Linguistic Labor)',
      'Burge’s patient believing he has *arthritis* in his thigh',
    ],
    recognitionCue: 'A speaker knows very little—or gets a conceptual boundary wrong—yet still refers determinately to the communal kind.',
    teachingHook: 'Semantic credit flows through the community network, not just inside an individual dictionary.',
    linkedConceptIds: ['division-of-linguistic-labor', 'burge-social-externalism'],
  },
  {
    name: 'Synchronic Law vs. Historical Etiology Split',
    subfield: 'semantic-externalism-naturalism',
    mechanics:
      'Divides naturalizers of content between ahistorical theorists who ground meaning purely in present counterfactual nomic laws (saving Swampman) and etiological theorists who require ancestral selection or learning history (solving error naturally).',
    canonicalExamples: [
      'Fodor’s Asymmetric Causal Dependence (synchronic) vs. Millikan’s Proper Functions (historical)',
      'Davidson’s Swampman test separating historical vs. ahistorical theories',
    ],
    recognitionCue: 'Look for a cosmic accident or instant duplicate (Swampman) lacking evolutionary/learning pedigree.',
    teachingHook: 'Like distinguishing *sunburn* (essentially historical) from *red skin* (purely synchronic).',
    linkedConceptIds: [
      'fodor-asymmetric-causal-dependence',
      'millikan-teleosemantics-proper-function',
      'swampman-etiological-objection',
    ],
  },
  {
    name: 'Producer–Consumer Content Indeterminacy Trade-Off',
    subfield: 'semantic-externalism-naturalism',
    mechanics:
      'Pits sensory-input (producer) accounts—which give fine-grained neurobiological accuracy at the cost of collapsing errors into proximal triggers—against behavioral-payoff (consumer) accounts—which handle distal error cleanly yet risk coarser functional indeterminacy.',
    canonicalExamples: [
      'Neander’s *small dark moving object* (producer) vs. Millikan’s *frog food / fly* (consumer)',
      'Shea’s Varitel Semantics balancing exploitable relations with downstream task functions',
    ],
    recognitionCue: 'Debate over how specifically to name the content of a frog’s or RL agent’s internal detector.',
    teachingHook: 'Check which end of the arc—sensor input or survival payoff—fixes the truth-condition.',
    linkedConceptIds: ['producer-vs-consumer-teleosemantics', 'varitel-deep-learning-grounding'],
  },
  {
    name: 'Transmission Failure Under Enabling Preconditions',
    subfield: 'mental-causation-first-person',
    mechanics:
      'Explains why a deductively valid inference (`P, P → Q ⊢ Q`) fails to yield novel armchair warrant for `Q` whenever `Q` is already an enabling precondition for being warranted in `P`.',
    canonicalExamples: [
      'Wright & Davies’ block against McKinsey’s Paradox ("I think water is wet → external water exists")',
      'G.E. Moore’s "Here is a hand → external world exists" proof',
    ],
    recognitionCue: 'An inference looks deductively valid yet suspiciously circular for proving a sweeping skeptical target.',
    teachingHook: 'Validity carries truth downward; *warrant transmission* jams whenever the conclusion already underpins the premise!',
    linkedConceptIds: ['mckinsey-paradox-compatibilism', 'burge-social-externalism'],
  },
  {
    name: 'Sorites Margin-of-Error Collapse of Epistemic Transparency',
    subfield: 'mental-causation-first-person',
    mechanics:
      'Pairs an ideal self-access principle (`C → K(C)`) with a realistic epistemic safety constraint across imperceptible gradations (`K(Cᵢ) → Cᵢ₊₁`) to generate a sorites contradiction from clear cases to opposite extremes.',
    canonicalExamples: [
      'Williamson’s Anti-Luminosity ("feeling cold" from dawn to noon)',
      'Srinivasan’s "Are We Luminous?" extension to internalist rationality norms',
    ],
    recognitionCue: 'Gradual millisecond-by-millisecond transition between `C` and `¬C` combined with safety/margin-of-error.',
    teachingHook: 'Without crisp digital jumps in finite discrimination, perfect self-luminosity unravels step by step.',
    linkedConceptIds: ['williamson-anti-luminosity', 'first-person-authority-asymmetry'],
  },
  {
    name: 'The Regress vs. Practical-Mode Maneuver',
    subfield: 'mental-causation-first-person',
    mechanics:
      'Critics argue that grounding skilled practice or background understanding in explicit rules triggers an infinite regress of meta-rules; intellectualists reply by hiding rules inside non-contemplative *practical modes of presentation* or tacit dispositions.',
    canonicalExamples: [
      'Ryle’s infinite regress against Intellectualism vs. Stanley–Williamson’s practical mode',
      'Searle’s non-intentional Background stopping rule-application regress',
    ],
    recognitionCue: 'Argument alleging that "applying a rule requires a further rule for applying it."',
    teachingHook: 'Ask whether "practical mode of presentation" explains skill without sneaking unreduced know-how back inside!',
    linkedConceptIds: ['know-how-vs-know-that-intellectualism', 'direction-of-fit-background'],
  },
  {
    name: 'Conceptual Dualism Without Ontological Dualism (And Its Dilemma)',
    subfield: 'mental-causation-first-person',
    mechanics:
      'Physicalists concede a sharp epistemic/explanatory gap by positing two cognitively isolated concept families (scientific vs. first-person phenomenal/quotational) picking out one physical referent; dualists counter by testing whether those special concepts are themselves physically entailed.',
    canonicalExamples: [
      'Loar/Papineau/Balog’s Phenomenal Concepts Strategy (PCS)',
      'Chalmers’ Master Argument (`P ∧ ¬C` Conceivability Dilemma)',
    ],
    recognitionCue: 'Appealing to distinct "modes of presentation" or "quotational concepts" to dissolve Mary’s Room or zombie intuitions.',
    teachingHook: 'Whenever someone invokes conceptual dualism to save monism, immediately apply Chalmers’ `P ∧ ¬C` test.',
    linkedConceptIds: ['phenomenal-concepts-strategy', 'chalmers-master-argument-pcs'],
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'cogsci-computation-dynamics',
    targetSuiteTitle: 'Computation, LOT, Connectionism & Dynamics',
    bridgeConcept: 'Fodor’s Language of Thought & Methodological Solipsism',
    structuralParallel:
      'Fodor’s Representational Theory of Mind (Suite 02) supplies the semantic and syntactic engine behind classical cognitivism in Suite 04: beliefs are computational relations to Mentalese sentences governed by formal syntax.',
    keyContrast:
      'Suite 02 asks *how* Mentalese tokens get external truth-conditions (Putnam, Dretske, Asymmetric Dependence); Suite 04 asks *whether* cognitive architecture actually uses discrete Mentalese vs. connectionist vectors or dynamical attractors.',
    teachingBridge:
      'Show how Fodor’s *Methodological Solipsism* links Twin Earth semantics directly to Turing-style syntactic computation.',
  },
  {
    targetSuiteId: 'cogsci-4e-predictive',
    targetSuiteTitle: '4E Cognition & Predictive Processing',
    bridgeConcept: 'Searle’s Background, Perceptual Anti-Individualism & Enactive Grounding',
    structuralParallel:
      'Both Searle’s non-intentional *Background* and Ryle’s irreducible *know-how* anticipate Embodied/Enactive 4E critiques of pure propositional cognitivism, while Burge’s externalism foreshadows Extended/Ecological individuation.',
    keyContrast:
      'Externalism in Suite 02 claims mental *content* is individuated by external environments (staying inside the head structurally); Extended Mind in Suite 05 claims the *vehicles* of cognition themselves spill outside the skull (Otto’s notebook).',
    teachingBridge:
      'Teach the iconic motto: **Externalism of Content (Putnam/Burge)** ≠ **Extended Vehicles (Clark/Chalmers)**—though both undermine skull-bound individualism!',
  },
  {
    targetSuiteId: 'neuro-reduction-mechanisms',
    targetSuiteTitle: 'Neuroreductionism, Mechanisms & Fallacies',
    bridgeConcept: 'Teleosemantics & Mechanistic Neural Representation',
    structuralParallel:
      'Neander’s producer-based informational teleosemantics and Shea’s Varitel Semantics provide the exact normative criterion neuroscience needs to say what a cortical population *represents* (rather than merely correlates with).',
    keyContrast:
      'Suite 07 examines mechanistic explanation and mereological fallacies ("do brains think?"); Suite 02 supplies the formal semantic conditions distinguishing true *misrepresentation* from mere electrical covariation.',
    teachingBridge:
      'Pair Craver’s mutual-manipulability causal graphs with Dretske’s *structuring vs. triggering causes* to show how representational content enters mechanistic neuroscience.',
  },
  {
    targetSuiteId: 'ai-foundation-interpretability',
    targetSuiteTitle: 'Foundation Models, Interpretability & AI Minds',
    bridgeConcept: 'Vector Grounding, Superposition & Unfaithful CoT Confabulation',
    structuralParallel:
      'Mechanistic interpretability probes whether LLM world-models represent genuine external constraints (Coelho Mollo & Millière) and whether Chain-of-Thought reports exhibit Carruthers-style post-hoc confabulation (ISA) rather than authoritative self-access.',
    keyContrast:
      'Suite 11 investigates technical methods (Sparse Autoencoders, causal scrubbing); Suite 02 supplies the foundational philosophical criteria (*Disjunction Problem*, *Original vs. Derived Intentionality*, *First-Person Authority*) deciding what those circuits mean.',
    teachingBridge:
      'Compare polysemanticity in SAEs directly to Fodor’s Disjunction Problem: when one neuron fires on both cat ears and car wheels, is it disjunctive or misrepresenting?',
  },
  {
    targetSuiteId: 'ai-agency-agi-limits',
    targetSuiteTitle: 'Artificial Agency, Scaling & AGI Epistemology',
    bridgeConcept: 'Intentional Stance, Role-Play & Belief–Desire Attribution in AI',
    structuralParallel:
      'Murray Shanahan and others apply Dennett’s Intentional Stance to evaluate whether frontier agents genuinely hold beliefs/goals or merely perform flexible simulacra ("role-play") with derived intentionality.',
    keyContrast:
      'Suite 12 focuses on causal interventions, planning, and AGI scaling limits; Suite 02 determines whether attributing *belief* and *know-how* to non-conscious systems captures Dennettian real patterns or commits Searlean category mistakes.',
    teachingBridge:
      'Use Dennett’s three stances (Physical → Design → Intentional) to analyze why engineers shift from matrix weights to goal talk when prompting frontier agents.',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-dennett-pure-fictionalism',
    trapName: 'Caricaturing Dennett as a Pure Fictionalist',
    subfield: 'intentionality-propositional-attitudes',
    severity: 'Subtle',
    confusedPair: 'Dennett’s *Mild Realism* ("Real Patterns") vs. Pure Instrumentalism / Eliminativism',
    whySmartLearnersFallForIt:
      'Because Dennett says adopting the Intentional Stance is a pragmatic predictive strategy, readers assume he thinks beliefs are useful myths like Santa Claus.',
    exactDistinction:
      'In "Real Patterns" (1991), Dennett explicitly rejects pure fictionalism: intentional states are *objectively real*, observer-independent data-compression patterns in behavior (even though they lack localized Mentalese boxes).',
    primarySourceDisproof: 'Daniel Dennett, "Real Patterns" (1991), Journal of Philosophy 88(1).',
    quickDiagnosticTest: 'Ask: Would two alien observers forced to predict a chess computer converge on the same intentional patterns? Dennett says yes—proving objectivity!',
    argueToExposeIt:
      'Cite Dennett’s Conway’s Game of Life glider analogy: a glider isn’t a made-up hallucination; it’s an objective macro-pattern yielding real predictive compression.',
  },
  {
    id: 'dist-searle-denies-unconscious',
    trapName: 'Assuming Searle’s Connection Principle Denies All Unconscious Beliefs',
    subfield: 'intentionality-propositional-attitudes',
    severity: 'Subtle',
    confusedPair: 'Everyday unconscious beliefs vs. *in-principle inaccessible* deep unconscious rules',
    whySmartLearnersFallForIt:
      'Searle’s rhetoric against cognitive science’s "unconscious mental rules" sounds like Cartesian denial of the unconscious.',
    exactDistinction:
      'Searle fully accepts unconscious beliefs (including your sleeping beliefs and Freudian repression) *provided* they are dispositions to produce conscious thoughts with aspectual shape; he rejects only Chomskyan/Marrian rules that are *in principle* cut off from consciousness.',
    primarySourceDisproof: 'John Searle, The Rediscovery of the Mind (1992), Ch. 7, pp. 152–173.',
    quickDiagnosticTest: 'Ask: Does Searle say you lose all your knowledge of French when you fall asleep? No—you retain brain dispositions *capable* of conscious manifestation.',
    argueToExposeIt:
      'Emphasize the modal phrase **in principle**: Searle targets *deep/non-conscious-in-principle* computational representations, not dormant memory.',
  },
  {
    id: 'dist-pit-ignores-external-reference',
    trapName: 'Thinking Phenomenal Intentionality Theory (PIT) Denies Wide Reference Exists',
    subfield: 'intentionality-propositional-attitudes',
    severity: 'Subtle',
    confusedPair: 'Grounding *original* narrow intentionality in consciousness vs. denying *derived/wide* external reference',
    whySmartLearnersFallForIt:
      'PIT uses Brain-in-a-Vat thought experiments to show internal phenomenal parity.',
    exactDistinction:
      'Moderate/Weak PIT (Horgan–Tienson, Kriegel) happily concedes that full Twin-Earth *wide truth-conditions* depend partly on external causal relations (H₂O vs. XYZ); what PIT insists is that the *intrinsic/narrow* foundation of aboutness is constitutively phenomenal.',
    primarySourceDisproof: 'Terence Horgan & John Tienson (2002); Uriah Kriegel (2011).',
    quickDiagnosticTest: 'Does an envatted twin share *phenomenal* intentionality with you? Yes! Does it refer to the same external H₂O molecule? Moderate PIT says no—wide reference adds external anchoring.',
    argueToExposeIt:
      'Distinguish **original narrow phenomenal content** (envatted parity) from **wide external reference** (Twin Earth divergence).',
  },
  {
    id: 'dist-putnam-vs-burge-mechanism',
    trapName: 'Conflating Putnam’s Natural-Kind Externalism with Burge’s Social Externalism',
    subfield: 'semantic-externalism-naturalism',
    severity: 'Classic',
    confusedPair: 'Physical microstructure fixing reference (Putnam) vs. social-linguistic expert norms (Burge)',
    whySmartLearnersFallForIt:
      'Both show "meanings ain’t in the head" using twin thought experiments.',
    exactDistinction:
      'Putnam’s Twin Earth keeps social English usage superficial and swaps *hidden chemical reality* (H₂O → XYZ); Burge’s Arthritis case keeps *physical reality* (leg pain, anatomy) identical and swaps *communal linguistic/medical conventions* (joint-only vs. joint+thigh).',
    primarySourceDisproof: 'Putnam (1975) vs. Burge, "Individualism and the Mental" (1979).',
    quickDiagnosticTest: 'Check what changed between the two worlds: chemistry (Putnam) or dictionary/social experts (Burge)?',
    argueToExposeIt:
      'Note that Burge’s *arthritis* is NOT a hidden microphysical chemical kind—proving anti-individualism covers social/artifact concepts too!',
  },
  {
    id: 'dist-externalism-vs-extended-mind',
    trapName: 'Conflating Semantic Externalism with the Extended Mind Thesis',
    subfield: 'semantic-externalism-naturalism',
    severity: 'Lethal',
    confusedPair: 'External *individuation of content* (Putnam/Burge) vs. External *vehicles of cognition* (Clark & Chalmers)',
    whySmartLearnersFallForIt:
      'Both slogans break the skull boundary ("meanings ain’t in the head" vs. "mind ain’t in the head").',
    exactDistinction:
      'Semantic Externalism (active vs. passive externalism) leaves the *causal vehicle* of belief inside the brain while saying its *meaning/content* depends on distant H₂O or social norms; Clark & Chalmers’ Extended Mind ("active externalism") claims external notebooks and smartphones serve as actual *physical cognitive vehicles*.',
    primarySourceDisproof: 'Clark & Chalmers, "The Extended Mind" (1998), p. 7–9.',
    quickDiagnosticTest: 'Does Putnam say Lake Michigan is *literally part of Oscar’s brain/computational machinery*? No! Only Otto’s notebook acts as an active memory vehicle.',
    argueToExposeIt:
      'Use Clark & Chalmers’ own distinction: **Passive/Content Externalism** (meaning depends on distant environment) vs. **Active/Vehicle Externalism** (external tools execute cognitive processing).',
  },
  {
    id: 'dist-fodor-loves-teleosemantics',
    trapName: 'Assuming Jerry Fodor Endorsed Darwinian Teleosemantics',
    subfield: 'semantic-externalism-naturalism',
    severity: 'Subtle',
    confusedPair: 'Fodor’s synchronic *Asymmetric Causal Dependence* vs. Millikan/Dretske’s *Teleosemantics*',
    whySmartLearnersFallForIt:
      'Fodor, Dretske, and Millikan are the three canonical externalist naturalizers tackling the Disjunction Problem.',
    exactDistinction:
      'Fodor *explicitly attacked* teleosemantics in *A Theory of Content* (1990, Ch. 3): Darwin selects for survival (*fitting the frog’s stomach*), which leaves content indeterminate between *fly* and *ambient small black moving dot*, AND wrongly strips Swampman of beliefs!',
    primarySourceDisproof: 'Jerry Fodor, A Theory of Content and Other Essays (1990), Ch. 3 ("A Theory of Content I").',
    quickDiagnosticTest: 'Ask: Does Fodor allow Swampman to have beliefs at `t₀`? Yes—because Asymmetric Causal Dependence is ahistorical!',
    argueToExposeIt:
      'Remind students that Fodor spent an entire famous chapter attacking teleosemantics precisely because "Darwin isn’t an intentional realist."',
  },
  {
    id: 'dist-millikan-vs-neander',
    trapName: 'Treating Millikan and Neander as Identical on Frog Content',
    subfield: 'semantic-externalism-naturalism',
    severity: 'Lethal',
    confusedPair: 'Consumer-side Biosemantics (Millikan) vs. Producer-side Informational Teleosemantics (Neander)',
    whySmartLearnersFallForIt:
      'Both are leading evolutionary teleosemanticists using the frog-and-fly example.',
    exactDistinction:
      'Millikan anchors content in the *consumer* (what the frog’s digestive/motor system needs for reproductive payoff: *nutritious fly / frog-food*). Neander anchors content in the *producer’s* sensory response function (what the retina/tectum carries information about: *small dark moving thing*).',
    primarySourceDisproof: 'Millikan, "Biosemantics" (1989) vs. Karen Neander, A Mark of the Mental (2017).',
    quickDiagnosticTest: 'If a frog snaps at a harmless non-nutritious moving pebble, does it misrepresent? Millikan: Yes (not frog-food). Neander: No (it really *is* a small dark moving object!).',
    argueToExposeIt:
      'Highlight how the non-nutritious moving pebble splits consumer teleosemantics from producer informational teleosemantics!',
  },
  {
    id: 'dist-anti-luminosity-vs-fallibility',
    trapName: 'Conflating Luminosity with Infallibility',
    subfield: 'mental-causation-first-person',
    severity: 'Lethal',
    confusedPair: 'Cartesian *Luminosity* (`C → K(C)`) vs. *Infallibility* (`B(C) → C` / `K(C)` truth)',
    whySmartLearnersFallForIt:
      'Both are aspects of Cartesian epistemic perfection, and both get rejected in modern philosophy of mind.',
    exactDistinction:
      'Infallibility means *if you believe you are in state C, you cannot be wrong* (`B(C) → C`, no false positives). Luminosity means *if you are in state C, you are always in a position to know it* (`C → K(C)`, no false negatives/hidden gaps). Williamson refutes Luminosity even if pains were infallible!',
    primarySourceDisproof: 'Timothy Williamson, Knowledge and Its Limits (2000), Ch. 4, pp. 95–96.',
    quickDiagnosticTest: 'Check the direction of the arrow: Infallibility (`Belief → Reality`); Luminosity (`Reality → Knowledge`).',
    argueToExposeIt:
      'Draw the two arrows explicitly: Williamson attacks `C → K(C)` via margin-of-error across gradual fading, leaving *false positives* aside.',
  },
  {
    id: 'dist-moran-vs-harman-transparency',
    trapName: 'Conflating Moran’s Transparency of Belief with Harman’s Transparency of Experience',
    subfield: 'mental-causation-first-person',
    severity: 'Classic',
    confusedPair: 'Moran/Evans *Deliberative Transparency* ("Is P true?") vs. Harman/Tye *Perceptual Transparency* ("No mental paint")',
    whySmartLearnersFallForIt:
      'Both use the exact phrase "transparency" and both say "look outward rather than inward."',
    exactDistinction:
      'Harman/Tye’s *perceptual transparency* is a phenomenological claim about vision/sensation (trying to introspect the blueness of an experience only reveals properties of the external blue sky, supporting representationalism about qualia). Evans/Moran’s *deliberative transparency* is an agential-epistemic rule for belief self-knowledge ("Do I believe P?" answered by rational deliberation on "Is P true?").',
    primarySourceDisproof: 'Gilbert Harman (1990) vs. Gareth Evans (1982) & Richard Moran (2001).',
    quickDiagnosticTest: 'Does Harman’s transparency settle whether you believe taxes should rise? No! Does Moran’s transparency refute non-representational visual qualia? No!',
    argueToExposeIt:
      'Label them explicitly: **Phenomenal Transparency (Harman/Tye)** vs. **Doxastic/Deliberative Transparency (Evans/Moran)**.',
  },
  {
    id: 'dist-ryle-ability-oversimplification',
    trapName: 'Equating Know-How Simply with Current Physical Ability',
    subfield: 'mental-causation-first-person',
    severity: 'Subtle',
    confusedPair: 'Know-how vs. present motor execution / physical ability',
    whySmartLearnersFallForIt:
      'Ryle’s anti-intellectualism is often paraphrased loosely as "know-how is just being able to do something."',
    exactDistinction:
      'An injured pianist whose hands are in casts—or a retired gymnastics coach—lacks the current *physical ability* to execute a routine yet undeniably still *knows how* to play or perform; conversely, a novice might stumble into executing a shot by luck without *knowing how*.',
    primarySourceDisproof: 'Paul Snowdon (2004); Alva Noë (2005); Jason Stanley & Timothy Williamson (2001).',
    quickDiagnosticTest: 'Ask: Does breaking your wrists erase your *know-how* to type or play piano? No—only your present *ability*!',
    argueToExposeIt:
      'Use the injured-pianist counterexample to show that **neither** Ryle’s crude ability-equivalence **nor** naive intellectualism survives intact without careful refinement.',
  },
  {
    id: 'dist-pcs-type-a-confusion',
    trapName: 'Confusing Type-B Phenomenal Concepts Strategy with Type-A Illusionism/Denial',
    subfield: 'mental-causation-first-person',
    severity: 'Subtle',
    confusedPair: 'Type-B Physicalism (PCS: real qualia, conceptual dualism) vs. Type-A Physicalism (no epistemic gap / illusionism)',
    whySmartLearnersFallForIt:
      'Both defend physicalism against Mary’s Room and Zombies.',
    exactDistinction:
      'Type-A physicalists (Dennett, Frankish) deny there is any deep epistemic gap or genuine new phenomenal fact/insight when Mary sees red. Type-B PCS theorists (Loar, Papineau, Balog) *embrace* the reality of consciousness and concede Mary gains genuinely new conceptual knowledge—arguing that the gap is an inevitable artifact of having isolated phenomenal concepts.',
    primarySourceDisproof: 'David Chalmers, "Consciousness and Its Place in Nature" (2002); Brian Loar (1997).',
    quickDiagnosticTest: 'Ask: Does the theorist admit `P ∧ ¬Q` is *epistemically conceivable* (even if metaphysically impossible)? PCS says YES; Type-A says NO!',
    argueToExposeIt:
      'Check the modal stance: PCS grants *conceptual/epistemic* dualism (`P ∧ ¬Q` conceivable) while defending *a posteriori* metaphysical physicalism.',
  },
  {
    id: 'dist-mckinsey-invalidity-mistake',
    trapName: 'Claiming Wright & Davies Reject Modus Ponens in McKinsey’s Paradox',
    subfield: 'mental-causation-first-person',
    severity: 'Lethal',
    confusedPair: '*Deductive Invalidity* vs. *Epistemic Warrant Transmission Failure*',
    whySmartLearnersFallForIt:
      'Blocking an argument `P, P → Q ⊢ Q` sounds like rejecting deductive closure or Modus Ponens.',
    exactDistinction:
      'Wright and Davies fully accept that `Q` follows *deductively* from `P` and `P → Q`. What fails is **warrant transmission**: because your *a priori* entitlement to `P` ("I think water is wet") presupposes `Q` ("external water/community exists"), you cannot use the inference to *generate* first-time non-circular proof of `Q`.',
    primarySourceDisproof: 'Crispin Wright, "Cogency and Question-Begging" (2000); Martin Davies (2000).',
    quickDiagnosticTest: 'Compare `"I see a hand → External world exists"`: valid? Yes! Generates non-circular proof against a skeptic? No (transmission failure)!',
    argueToExposeIt:
      'Separate **Truth-Preservation (Validity)** from **Justification-Transfer (Transmission)** in one crisp sentence.',
  },
];
