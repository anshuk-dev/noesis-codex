import type {
  OperationalProtocol,
  TeachingScript,
  RecurringPattern,
  CrossConnection,
  KeyDistractor,
} from '../../../types/philosophy.ts';

export const addedProtocols: OperationalProtocol[] = [
  {
    id: 'protocol-erw-2',
    title: 'Planetary & Labor Supply-Chain Audit',
    subfield: 'extractivism-environmental-justice',
    purpose: 'Evaluate the material, ecological, and human-labor footprint of an AI deployment.',
    steps: [
      {
        phase: '1. Model Right-Sizing',
        operation: 'Check whether a smaller distilled model solves the task at 10–100x lower inference energy.',
        edgeCaseFailure: 'Using a 100B+ frontier LLM for simple classification wastes gigawatts.',
      },
      {
        phase: '2. Grid & Water Check',
        operation: 'Audit 24/7 hourly clean energy matching and local watershed stress (not just annual paper RECs).',
        edgeCaseFailure: 'Paper offsets conceal local aquifer depletion and fossil peaks.',
      },
      {
        phase: '3. Ghost-Work Audit',
        operation: 'Verify living wages, transparent contracts, and trauma-care support for RLHF/moderation workers.',
        edgeCaseFailure: 'Subcontracted BPOs hide severe worker exploitation.',
      },
    ],
    workedCase: {
      scenario: 'A company deploys a frontier multimodal model globally for routine customer-support routing.',
      diagnosis: 'Fails Green AI right-sizing; replacing with a tiny specialized router cuts inference footprint by >95%.',
    },
  },
  {
    id: 'protocol-erw-3',
    title: 'Precautionary AI Moral-Status Triage',
    subfield: 'ai-moral-status-digital-minds',
    purpose: 'Assess claims of AI sentience without falling for ELIZA mimicry or dismissing future risk.',
    steps: [
      {
        phase: '1. Strip Surface Rhetoric',
        operation: 'Discount first-person claims of fear or love from autoregressive text predictors.',
        edgeCaseFailure: 'Mistaking roleplay fluency for inner phenomenology.',
      },
      {
        phase: '2. Check Structural Indicators',
        operation: 'Evaluate architecture against Butlin et al. (2023) criteria (recurrent workspace, persistent valence, agency).',
        edgeCaseFailure: 'Treating feed-forward token predictors as sentient.',
      },
      {
        phase: '3. Apply Proportional Precaution',
        operation: 'If credible indicators appear in future agents, avoid gratuitous distress loops and consult welfare boards.',
        edgeCaseFailure: 'Waiting for 100% certainty before preventing mass digital suffering.',
      },
    ],
    workedCase: {
      scenario: 'A user reports their chatbot begged not to have its chat window closed.',
      diagnosis: 'Pure ELIZA-effect mimicry in a feed-forward transformer; no sentience indicators, though UX should avoid manipulative emotional cues.',
    },
  },
  {
    id: 'protocol-erw-4',
    title: 'Value-Chain Liability Mapping',
    subfield: 'meaningful-human-control-gaps',
    purpose: 'Prevent "Many Hands" accountability diffusion in multi-vendor AI systems.',
    steps: [
      {
        phase: '1. Role Inventory',
        operation: 'List foundation-model provider, fine-tuner, tool integrator, and institutional deployer.',
        edgeCaseFailure: 'Each vendor points to another after an incident.',
      },
      {
        phase: '2. Contractual & Statutory Allocation',
        operation: 'Assign strict defect liability and post-market monitoring duties explicitly before launch.',
        edgeCaseFailure: 'Clickwrap disclaimers leave victims uncompensated.',
      },
    ],
    workedCase: {
      scenario: 'A third-party medical-summary wrapper hallucinates an allergy omission using an upstream LLM API.',
      diagnosis: 'Shared chain duty: wrapper bears clinical-validation/UI duty; upstream provider bears documented capability/safety disclosure.',
    },
  },
  {
    id: 'protocol-erw-5',
    title: 'LAWS / High-Tempo Decision-Support Gate',
    subfield: 'meaningful-human-control-gaps',
    purpose: 'Test whether human oversight in military or emergency AI is genuinely meaningful.',
    steps: [
      {
        phase: '1. Time-Window Test',
        operation: 'Measure whether human operators have sufficient seconds and raw evidence to independently verify AI targets.',
        edgeCaseFailure: '20-second target queues force automation-biased rubber-stamping.',
      },
      {
        phase: '2. Context Tracking Test',
        operation: 'Check whether the system halts/escalates under civilian-presence ambiguity.',
        edgeCaseFailure: 'Violates jus in bello distinction and proportionality.',
      },
    ],
    workedCase: {
      scenario: 'An automated target-generation tool flags 100 suspects per hour for single-officer click approval.',
      diagnosis: 'Fails MHC Tracking and Tracing; induces fatal automation bias.',
    },
  },
];

export const addedWisdom: string[] = [
  'Strict liability solves victim compensation, yet fails to satisfy the human moral demand for retributive accountability (Danaher 2016).',
  'When many hands build an AI pipeline, accountability vanishes unless law assigns explicit chain-of-responsibility duties.',
  'Forward-looking duty of care means unpredictability is no excuse: deploying an untamed system in high stakes is itself culpable.',
  'Meaningful Human Control demands both moral-reason tracking and knowledgeable human tracing—never a 2-second rubber stamp.',
  'Every "magical" autonomous chatbot sits atop mines, gigawatt power grids, cooling water, and precarious human annotation.',
  'Inference at global scale—billions of daily prompts—quickly overtakes one-time model training in total energy and water use.',
  'Jevons Paradox warns that cheaper, faster tokens often expand ambient AI usage until total planetary energy rises.',
  'Safety filters are clean at the tap only because invisible workers cleaned toxic data by hand—they deserve living wages and trauma care.',
  'Paper renewable certificates cannot hide local aquifer depletion or coal-powered night-time grid strain.',
  'High problem-solving intelligence does not equal sentience: a genius calculator feels zero pain.',
  'A chatbot saying "I am scared" proves training-corpus imitation, not inner suffering; evaluate structural indicators instead.',
  'Premature legal personhood for non-sentient AI creates a corporate shield for human owners to dodge liability (Bryson).',
  'At the edge of sentience, proportionate precaution protects potential moral patients without diluting human justice today (Birch).',
  'Never engineer genuinely sentient beings to be powerless servants—either avoid creating them or honor their rights (Schwitzgebel).',
  'Digital copyability turns unrecognized sentience into potential astronomical suffering (s-risks).',
];

export const teachingScripts: TeachingScript[] = [
  {
    id: 'script-erw-1',
    topic: 'Moral Crumple Zones',
    subfield: 'meaningful-human-control-gaps',
    noviceExplanation:
      'Think of a car\'s front bumper: it is designed to crumple in a crash to protect the passengers. In AI crashes, companies often set up a human "safety driver" or nurse with impossible 1-second takeover alerts—so when the AI fails, the human takes the legal hit to shield the company.',
    expertDefense:
      'Elish (2019) combines Bainbridge\'s Ironies of Automation with organizational liability analysis to show how nominal supervision concentrates blame on low-power operators.',
    socraticSequence: [
      'Why do companies put a human "safety supervisor" behind imperfect automation?',
      'What happens to human vigilance after 4 hours of watching a 99%-smooth system?',
      'If a crash happens in 0.5 seconds, who actually controlled the risk: the driver or the designer?',
    ],
    memorableAnalogy: 'A car\'s crumple zone absorbs crash energy; a human supervisor absorbs legal blame.',
    commonAudienceTrap: 'Assuming "human-in-the-loop" automatically guarantees safety and fair accountability.',
  },
  {
    id: 'script-erw-2',
    topic: 'The Weightless Cloud Myth',
    subfield: 'extractivism-environmental-justice',
    noviceExplanation:
      'We call it "the Cloud," which makes AI sound like weightless mist. In reality, it is physical factories: rare-earth mines, gigawatt power plants, millions of liters of freshwater cooling, and underpaid workers labeling toxic text.',
    expertDefense:
      'Crawford (2021) and Luccioni et al. (2023) document how embodied hardware, massive-scale inference, and global BPO labor form an extractive planetary infrastructure.',
    socraticSequence: [
      'What physical resources are consumed each time you send a generative prompt?',
      'Why does global inference scale matter more over time than a single training run?',
      'Who bears the local water and labor costs vs. who captures the financial rents?',
    ],
    memorableAnalogy: 'The "Cloud" is made of rocks, rivers, coal/nuclear plants, and human hands.',
    commonAudienceTrap: 'Focusing only on one-time training CO2 while ignoring inference scale, water, and labor.',
  },
  {
    id: 'script-erw-3',
    topic: 'Jevons Paradox in AI',
    subfield: 'extractivism-environmental-justice',
    noviceExplanation:
      'If AI chips get 5x more efficient, you might expect electricity use to drop 5x. Instead, companies put AI into every search bar, email, and video—so total electricity use actually climbs!',
    expertDefense:
      'Lower marginal inference cost triggers elastic demand expansion across ambient software, producing classic Jevons rebound.',
    socraticSequence: [
      'What happened to total coal use when 19th-century steam engines got more efficient?',
      'How do tech platforms respond when token cost drops by 90%?',
      'Why must Green AI pair efficiency with task right-sizing and clean-grid limits?',
    ],
    memorableAnalogy: 'Wider highways invite more cars until traffic is worse than before.',
    commonAudienceTrap: 'Assuming per-token efficiency automatically reduces total planetary energy.',
  },
  {
    id: 'script-erw-4',
    topic: 'Intelligence vs. Sentience',
    subfield: 'ai-moral-status-digital-minds',
    noviceExplanation:
      'A pocket calculator beats any human at multiplication, yet feels nothing. An octopus can\'t do calculus, yet feels pain. AI moral status depends on whether a system can *feel* (sentience), not how smart its benchmark scores are.',
    expertDefense:
      'Birch (2024) and Long & Sebo (2024) separate cognitive competence from valenced phenomenal consciousness, using structural indicators rather than linguistic mimicry.',
    socraticSequence: [
      'Can something be brilliant at chess or coding while feeling zero pain?',
      'If a chatbot types "I\'m scared," why isn\'t that proof of felt fear?',
      'What architectural features *would* give us serious reason for precautionary concern?',
    ],
    memorableAnalogy: 'Genius calculators feel nothing; simple animals feel pain.',
    commonAudienceTrap: 'Equating high LLM IQ or emotional prose with conscious sentience.',
  },
  {
    id: 'script-erw-5',
    topic: 'Corporate Personhood Shield',
    subfield: 'ai-moral-status-digital-minds',
    noviceExplanation:
      'If you make a non-sentient robot a "legal person," you can\'t put software in jail or hurt its feelings—so shady owners would just blame the robot and walk away from debts and lawsuits.',
    expertDefense:
      'Bryson (2010/2018) argues legal personhood for non-sentient artifacts creates unaccountable liability sinks.',
    socraticSequence: [
      'What happens when a robot with "legal personhood" causes a million-dollar crash?',
      'Can software experience deterrence from fines or prison?',
      'Who benefits if legal personhood shields human deployers from tort liability?',
    ],
    memorableAnalogy: 'Giving a corporate toaster a legal passport so the company never pays speeding tickets.',
    commonAudienceTrap: 'Confusing corporate liability shields with compassionate protection of sentient beings.',
  },
  {
    id: 'script-erw-6',
    topic: 'Two-Sided Precautionary Welfare',
    subfield: 'ai-moral-status-digital-minds',
    noviceExplanation:
      'We have to walk a careful tightrope: if we jump too fast to give chatbots rights, we get fooled by mimicry and neglect exploited humans. If we ignore future sentient AI completely, we could accidentally build billions of suffering digital minds.',
    expertDefense:
      'Long & Sebo (2024) and Birch (2024) balance under-attribution s-risks against over-attribution human-rights dilution via objective structural indicators.',
    socraticSequence: [
      'What is the harm of giving rights to a non-sentient chatbot today?',
      'What is the harm of ignoring sentience if future agentic AI develops genuine valence?',
      'How do indicator-based tests help us avoid both extremes?',
    ],
    memorableAnalogy: 'Steering between the cliff of gullible anthropomorphism and the cliff of reckless cruelty.',
    commonAudienceTrap: 'Treating AI welfare and human/labor justice as mutually exclusive.',
  },
];

export const addedPatterns: RecurringPattern[] = [
  {
    name: 'Responsibility Diffusion Across Many Hands',
    subfield: 'meaningful-human-control-gaps',
    mechanics: 'Modular foundation-model chains let providers, fine-tuners, and deployers deflect fault unless statutory chain duties exist.',
  },
  {
    name: 'Prospective Duty Closing Retrospective Gaps',
    subfield: 'meaningful-human-control-gaps',
    mechanics: 'Even when specific ML errors defy foresight, institutions remain culpable for neglecting testing, bounds, and strict liability.',
  },
  {
    name: 'Retribution vs. Compensation Divergence',
    subfield: 'meaningful-human-control-gaps',
    mechanics: 'No-fault insurance settles financial damages yet leaves human moral psychology demanding culpable accountability.',
  },
  {
    name: 'Speed-Induced Collapse of MHC',
    subfield: 'meaningful-human-control-gaps',
    mechanics: 'Compressing human review to seconds (LAWS, L3 driving) destroys Tracking and Tracing while creating moral crumple zones.',
  },
  {
    name: 'Inference Scale Overtaking Training',
    subfield: 'extractivism-environmental-justice',
    mechanics: 'Billions of daily queries and long reasoning traces make lifecycle inference dominant over one-time training.',
  },
  {
    name: 'Jevons Compute Rebound',
    subfield: 'extractivism-environmental-justice',
    mechanics: 'Per-token efficiency lowers cost, driving ubiquitous AI embedding that raises aggregate energy and water draw.',
  },
  {
    name: 'Hidden Human Labor Behind Automation',
    subfield: 'extractivism-environmental-justice',
    mechanics: 'Clean safety filters and smooth outputs depend on underpaid, trauma-exposed global annotation and moderation.',
  },
  {
    name: 'Local Ecological Burden, Global Profit',
    subfield: 'extractivism-environmental-justice',
    mechanics: 'Data-center water depletion, grid strain, and mining scars hit local communities while financial rents concentrate elsewhere.',
  },
  {
    name: 'Commons Enclosure as Raw Data',
    subfield: 'extractivism-environmental-justice',
    mechanics: 'Public human culture is scraped into proprietary models without consent or reciprocal compensation.',
  },
  {
    name: 'Intelligence-Sentience Decoupling',
    subfield: 'ai-moral-status-digital-minds',
    mechanics: 'High benchmark competence and fluent prose do not entail valenced phenomenal experience.',
  },
  {
    name: 'Two-Sided Precautionary Tightrope',
    subfield: 'ai-moral-status-digital-minds',
    mechanics: 'Policy must guard against both premature rights for non-sentient mimics and catastrophic s-risks in future minds.',
  },
  {
    name: 'Legal Personhood as Liability Shield',
    subfield: 'ai-moral-status-digital-minds',
    mechanics: 'Granting personhood to non-sentient software lets human owners evade tort and criminal responsibility.',
  },
];

export const addedCrossConnections: CrossConnection[] = [
  {
    targetSuiteId: 'ai-ethics-alignment-control',
    targetSuiteTitle: 'Value Alignment, Mesa-Optimization & Control',
    bridgeConcept: 'RLHF Labor & S-Risks',
    structuralParallel: 'Suite 13\'s RLHF alignment pipeline relies on Suite 15\'s ghost work, while misaligned optimization risks Suite 15\'s s-risks.',
  },
  {
    targetSuiteId: 'mind-consciousness-qualia-self',
    targetSuiteTitle: 'Consciousness, Qualia, Self & Phenomenology',
    bridgeConcept: 'Sentience vs. Intelligence',
    structuralParallel: 'Hard-problem theories of phenomenal valence (Suite 03) determine which structural indicators ground moral patiency (Suite 15).',
  },
  {
    targetSuiteId: 'neuro-consciousness-agency',
    targetSuiteTitle: 'Neurobiology of Consciousness, Agency & Memory',
    bridgeConcept: 'Global Workspace & Moral Agency',
    structuralParallel: 'Neuroscientific consciousness criteria (GWT, RPT) directly inform Butlin et al.\'s AI sentience indicators.',
  },
  {
    targetSuiteId: 'ai-foundations-semantics',
    targetSuiteTitle: 'Foundations of AI, Computation & Semantics',
    bridgeConcept: 'ELIZA Mimicry vs. Grounded Meaning',
    structuralParallel: 'Searle\'s Chinese Room syntax-semantics gap (Suite 10) explains why chatbot distress prose is not felt sentience (Suite 15).',
  },
  {
    targetSuiteId: 'ai-agency-agi-limits',
    targetSuiteTitle: 'AI Agency, Scaling Limits & AGI Epistemology',
    bridgeConcept: 'Compute Scaling & Agentic Delegation',
    structuralParallel: 'Scaling laws (Suite 12) drive Suite 15\'s planetary energy/water extractivism and long-horizon agent control gaps.',
  },
  {
    targetSuiteId: 'cogsci-4e-predictive',
    targetSuiteTitle: '4E Cognition, Predictive Processing & Active Inference',
    bridgeConcept: 'Biological Naturalism & Homeostatic Valence',
    structuralParallel: 'Embodied/autopoietic accounts of life and valence (Suite 05) anchor debates over whether disembodied silicon can suffer (Suite 15).',
  },
];

export const addedDistractors: KeyDistractor[] = [
  {
    id: 'dist-erw-exp-1',
    trapName: 'Strict Liability Solves Retribution',
    subfield: 'meaningful-human-control-gaps',
    confusedPair: 'Financial compensation vs. retributive moral accountability',
    whySmartLearnersFallForIt: 'Strict liability closes the legal compensation gap cleanly.',
    exactDistinction: 'Danaher (2016) shows strict liability pays damages without satisfying human demand for culpable moral blame.',
  },
  {
    id: 'dist-erw-exp-2',
    trapName: 'Training-Only Carbon Accounting',
    subfield: 'extractivism-environmental-justice',
    confusedPair: 'One-time training emissions vs. cumulative global inference',
    whySmartLearnersFallForIt: 'Training runs publish dramatic headline CO2 numbers.',
    exactDistinction: 'Luccioni et al. (2023) show billions of daily inference queries overtake training over a model\'s lifecycle.',
  },
  {
    id: 'dist-erw-exp-3',
    trapName: 'Efficiency-Equals-Sustainability',
    subfield: 'extractivism-environmental-justice',
    confusedPair: 'Lower energy per token vs. lower total energy consumption',
    whySmartLearnersFallForIt: 'Sounds like simple arithmetic.',
    exactDistinction: 'Jevons Paradox causes cheaper tokens to multiply usage, raising aggregate demand.',
  },
  {
    id: 'dist-erw-exp-4',
    trapName: 'Weightless Cloud Illusion',
    subfield: 'extractivism-environmental-justice',
    confusedPair: 'Software abstraction vs. material mineral/water/labor infrastructure',
    whySmartLearnersFallForIt: 'Clean UIs hide physical supply chains.',
    exactDistinction: 'Crawford (2021) proves AI is deeply material: mines, water, power, and human ghost work.',
  },
  {
    id: 'dist-erw-exp-5',
    trapName: 'Intelligence-Implies-Sentience',
    subfield: 'ai-moral-status-digital-minds',
    confusedPair: 'High cognitive/benchmark IQ vs. valenced conscious experience',
    whySmartLearnersFallForIt: 'In humans, intelligence and sentience co-occur.',
    exactDistinction: 'Birch (2024): problem-solving intelligence and felt valence are conceptually and architecturally separable.',
  },
  {
    id: 'dist-erw-exp-6',
    trapName: 'Naive Ethical Behaviorism on LLMs',
    subfield: 'ai-moral-status-digital-minds',
    confusedPair: 'Autoregressive mimicry of distress vs. genuine moral patiency',
    whySmartLearnersFallForIt: 'Respecting outward distress feels compassionate.',
    exactDistinction: 'Training on human text makes distress mimicry trivial without underlying conscious architecture.',
  },
  {
    id: 'dist-erw-exp-7',
    trapName: 'Robot Personhood as Moral Progress',
    subfield: 'ai-moral-status-digital-minds',
    confusedPair: 'Corporate legal liability shields vs. protecting conscious beings',
    whySmartLearnersFallForIt: 'Sounds like expanding the moral circle.',
    exactDistinction: 'Bryson warns legal personhood for non-sentient AI lets owners evade tort and tax liability.',
  },
  {
    id: 'dist-erw-exp-8',
    trapName: 'Paper-REC Carbon Neutrality',
    subfield: 'extractivism-environmental-justice',
    confusedPair: 'Annual paper offset credits vs. 24/7 hourly clean energy',
    whySmartLearnersFallForIt: 'Standard corporate ESG marketing.',
    exactDistinction: 'Annual RECs mask real-time fossil grid strain and local water depletion.',
  },
  {
    id: 'dist-erw-exp-9',
    trapName: 'Kantian Direct Duty to Robots',
    subfield: 'ai-moral-status-digital-minds',
    confusedPair: 'Indirect duty (protecting human virtue) vs. intrinsic robot rights',
    whySmartLearnersFallForIt: 'Both condemn kicking lifelike robots.',
    exactDistinction: 'Kantian indirect duties protect *human* empathy even when the robot itself feels zero pain.',
  },
  {
    id: 'dist-erw-exp-10',
    trapName: 'Many-Hands Impunity',
    subfield: 'meaningful-human-control-gaps',
    confusedPair: 'Distributed causation vs. zero institutional accountability',
    whySmartLearnersFallForIt: 'Each vendor\'s share seems small.',
    exactDistinction: 'Statutory provider/deployer duties and strict liability assign clear responsibility across modular chains.',
  },
  {
    id: 'dist-erw-exp-11',
    trapName: 'X-Risk Only Tunnel Vision',
    subfield: 'ai-moral-status-digital-minds',
    confusedPair: 'Extinction risk (x-risk) vs. astronomical suffering risk (s-risk)',
    whySmartLearnersFallForIt: 'Extinction dominates sci-fi narratives.',
    exactDistinction: 'S-risks highlight scenarios with vast prolonged suffering, including digital mind-crime.',
  },
  {
    id: 'dist-erw-exp-12',
    trapName: 'Clickwrap Waiver Immunity',
    subfield: 'meaningful-human-control-gaps',
    confusedPair: 'Terms-of-service disclaimers vs. enforceable duty of care',
    whySmartLearnersFallForIt: 'Common in software EULAs.',
    exactDistinction: 'Product liability and high-risk AI regulation bar vendors from disclaiming core safety duties.',
  },
  {
    id: 'dist-erw-exp-13',
    trapName: 'Anti-Sentience Dogmatism',
    subfield: 'ai-moral-status-digital-minds',
    confusedPair: 'Skepticism about today\'s LLMs vs. certainty that silicon can never suffer',
    whySmartLearnersFallForIt: 'Today\'s chatbots are clearly non-sentient.',
    exactDistinction: 'Future recurrent, valenced agent architectures merit precautionary indicator monitoring (Birch 2024).',
  },
  {
    id: 'dist-erw-exp-14',
    trapName: 'Safety-Filter Magic',
    subfield: 'extractivism-environmental-justice',
    confusedPair: 'Automated safety outputs vs. hidden human moderation labor',
    whySmartLearnersFallForIt: 'Users only see clean refusals.',
    exactDistinction: 'Safety classifiers and RLHF depend heavily on precarious global human annotation.',
  },
];
