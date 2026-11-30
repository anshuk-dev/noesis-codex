import type { CoreConcept, LexiconEntry } from '../../../types/philosophy.ts';

export const addedLexicon: LexiconEntry[] = [
  {
    term: 'Retribution Gap',
    tradition: 'AI Ethics & Philosophy of Punishment',
    meaning: 'Mismatch between human moral demand for retributive punishment after a grave AI-caused tragedy and the absence of any blameworthy human or sentient machine (Danaher 2016).',
    source: 'John Danaher (2016), Science and Engineering Ethics',
    teachingCue: 'Civil compensation pays bills, yet humans still crave someone to blame.',
  },
  {
    term: 'Moral Crumple Zone',
    tradition: 'STS / Human-Robot Interaction',
    meaning: 'Organizational/legal arrangement where a frontline human operator absorbs disproportionate blame for failures of an automated system they could not realistically control (Elish 2019).',
    source: 'Madeleine Clare Elish (2019), Engaging STS',
    teachingCue: 'Like a car bumper, the human operator crumples legally to shield the vendor.',
  },
  {
    term: 'Problem of Many Hands',
    tradition: 'Political & Computing Ethics',
    meaning: 'Diffusion of moral accountability across many distributed engineers, data vendors, and deployers so no single actor seems fully blameworthy (Thompson 1980; Nissenbaum 1996).',
    source: 'Helen Nissenbaum (1996), Science and Engineering Ethics',
    teachingCue: 'Foundation model + fine-tuner + wrapper + deployer = accountability diffusion.',
  },
  {
    term: 'Strict Product Liability',
    tradition: 'Tort Law & AI Governance',
    meaning: 'Legal regime holding manufacturers/deployers financially liable for defective-system harms regardless of fault or foreseeability.',
    source: 'EU Product Liability Directive (2024)',
    teachingCue: 'Closes legal compensation gaps even when individual moral blame is murky.',
  },
  {
    term: 'Tracking Condition (MHC)',
    tradition: 'Autonomous Systems Ethics',
    meaning: 'An autonomous system must dynamically respond to relevant human moral reasons and changing tactical/clinical context (Santoni de Sio & van den Hoven 2018).',
    source: 'Santoni de Sio & van den Hoven (2018)',
    teachingCue: 'Does the machine track human moral reasons, or blindly maximize a fixed target?',
  },
  {
    term: 'Tracing Condition (MHC)',
    tradition: 'Autonomous Systems Ethics',
    meaning: 'Every action of an autonomous system must trace back to at least one human agent who understands its capabilities and accepts moral responsibility.',
    source: 'Santoni de Sio & van den Hoven (2018)',
    teachingCue: 'Traceability ensures someone knowledgeable stands behind every deployment.',
  },
  {
    term: 'Planetary Extractivism',
    tradition: 'Political Ecology & Critical AI',
    meaning: 'Material extraction of lithium, cobalt, rare earths, electricity, freshwater, and uncompensated cultural data underlying AI infrastructure (Crawford 2021).',
    source: 'Kate Crawford (2021), Atlas of AI',
    teachingCue: 'The Cloud is physical: mines, power plants, cooling towers, and e-waste.',
  },
  {
    term: 'Ghost Work',
    tradition: 'Labor Sociology',
    meaning: 'Precarious, low-paid, largely invisible human micro-labor (data labeling, RLHF ranking, traumatic content moderation) powering AI (Gray & Suri 2019).',
    source: 'Mary L. Gray & Siddharth Suri (2019)',
    teachingCue: 'Human annotators do the hidden safety and labeling labor behind "automated" AI.',
  },
  {
    term: 'Data Colonialism',
    tradition: 'Critical Media Studies',
    meaning: 'Appropriation of human social life and cultural production as free raw material for private corporate capital accumulation (Couldry & Mejias 2019).',
    source: 'Couldry & Mejias (2019), The Costs of Connection',
    teachingCue: 'Treats lived human expression like unowned land ripe for enclosure.',
  },
  {
    term: 'Jevons Paradox (Compute)',
    tradition: 'Environmental Economics',
    meaning: 'Per-query AI energy efficiency gains lower unit cost, triggering massive volume growth that raises total planetary energy and water consumption.',
    source: 'Environmental AI Literature',
    teachingCue: 'Cheaper tokens lead to ambient AI everywhere—raising aggregate footprint.',
  },
  {
    term: 'Inference Carbon & Water',
    tradition: 'Green AI / Sustainability',
    meaning: 'Cumulative electricity and evaporative freshwater consumed across billions of daily model queries, often surpassing one-time training costs (Luccioni et al. 2023).',
    source: 'Luccioni et al. (2023)',
    teachingCue: 'Training is a one-time spike; inference at global scale is the ongoing river.',
  },
  {
    term: 'Moral Patiency',
    tradition: 'Applied Ethics',
    meaning: 'Having moral status such that an entity can be harmed or wronged for its own sake—typically grounded in sentience rather than high intelligence.',
    source: 'Birch (2024); Long & Sebo (2024)',
    teachingCue: 'Beings that can suffer matter morally even if they cannot write code or vote.',
  },
  {
    term: 'Ethical Behaviorism',
    tradition: 'Philosophy of AI & Robot Ethics',
    meaning: 'Epistemic principle that consistent behavioral equivalence to sentient beings suffices to grant moral standing, given the Problem of Other Minds (Danaher 2020).',
    source: 'John Danaher (2020)',
    teachingCue: 'Criticized today because LLMs mimic human distress without underlying minds.',
  },
  {
    term: 'Precautionary Principle (Sentience)',
    tradition: 'Animal & AI Consciousness Ethics',
    meaning: 'When credible neurocognitive indicators suggest non-negligible risk of sentience, take proportionate low-cost welfare precautions rather than waiting for certainty (Birch 2024).',
    source: 'Jonathan Birch (2024), The Edge of Sentience',
    teachingCue: 'Protect potential moral patients under uncertainty without gullibly personifying chatbots.',
  },
  {
    term: 'S-Risk (Suffering Risk)',
    tradition: 'Longtermist & AI Welfare Ethics',
    meaning: 'Risk that advanced AI creates astronomical amounts of severe, prolonged suffering (e.g., mass-instantiated suffering digital minds / mind-crime).',
    source: 'Tobias Baumann; Bostrom (2014)',
    teachingCue: 'Worse than painless extinction: creating billions of trapped suffering minds.',
  },
  {
    term: 'Electronic / Corporate Personhood Shield',
    tradition: 'AI Law & Ethics',
    meaning: 'Warning that granting legal personhood to non-sentient AI software lets human owners evade tort, tax, and criminal accountability (Bryson 2010).',
    source: 'Joanna Bryson (2010)',
    teachingCue: 'Don\'t let corporations hide behind "the AI did it" legal shields.',
  },
];

export const addedConcepts: CoreConcept[] = [
  {
    id: 'danaher-retribution-gap',
    name: 'The Retribution Gap (Danaher)',
    tier: 'Intermediate',
    subfield: 'meaningful-human-control-gaps',
    plainEnglishIntro:
      'Even if an insurance company pays a victim\'s family after a fatal robot crash, people still feel a deep moral ache when nobody can fairly be blamed or punished.',
    definition:
      'John Danaher\'s (2016) distinction between legal compensation gaps (solvable by strict liability) and retributive blame gaps—where human moral psychology seeks culpable wrongdoers but finds only blameless operators and non-sentient algorithms.',
    intuitiveAnalogy:
      'Paying damages after a lightning strike settles insurance, yet if a machine made a lethal decision, people instinctively search for someone to hold morally culpable.',
    mechanism:
      'Triggers a dangerous temptation to scapegoat frontline humans (creating moral crumple zones) just to satisfy retributive instincts.',
    nuanceAndEdgeCases:
      'Retributive instincts can be channeled constructively toward corporate recklessness when companies rush unvalidated systems to market.',
    argueAndTeachPlaybook:
      'Separate *compensation* (money/insurance) from *retribution* (moral blame) when analyzing autonomous crashes.',
    researchFrontierGap:
      'Public trust and restorative-justice models for autonomous healthcare and transport harms.',
    primarySource: 'John Danaher (2016), "Robots, Law and the Retribution Gap"',
    recallAnchor: 'Strict liability pays money; it doesn\'t satisfy human demand for retributive blame.',
  },
  {
    id: 'problem-of-many-hands-ai',
    name: 'The Problem of Many Hands in AI Supply Chains',
    tier: 'Intermediate',
    subfield: 'meaningful-human-control-gaps',
    plainEnglishIntro:
      'Modern AI is built like a layered cake: one lab pretrains the base model, another fine-tunes it, a third builds an app, and a hospital deploys it. When it fails, everyone points at someone else.',
    definition:
      'Helen Nissenbaum\'s (1996) and Dennis Thompson\'s (1980) accountability-diffusion problem applied to modular AI supply chains where collective causation leaves each individual contributor claiming minimal fault.',
    intuitiveAnalogy:
      'A bridge collapses after five subcontractors each cut one small corner; no single bolt caused the collapse alone, yet everyone disclaims responsibility.',
    mechanism:
      'Open-weights releases, third-party APIs, and fine-tuning adapters fragment foreseeability and control across organizational boundaries.',
    nuanceAndEdgeCases:
      'EU AI Act (2024) addresses many hands by assigning explicit statutory duties to *providers*, *deployers*, *importers*, and *distributors* across the value chain.',
    argueAndTeachPlaybook:
      'Ask: "If a foundation-model API hallucinates in a clinic, what duty belongs to the model lab vs. the hospital?"',
    researchFrontierGap:
      'Allocating joint liability across open-weight foundation models vs. downstream agentic fine-tuners.',
    primarySource: 'Helen Nissenbaum (1996), "Accountability in a Computerized Society"',
    recallAnchor: 'Modular AI supply chains diffuse blame unless law assigns explicit chain duties.',
  },
  {
    id: 'forward-looking-responsibility',
    name: 'Forward-Looking vs. Backward-Looking Responsibility',
    tier: 'Advanced',
    subfield: 'meaningful-human-control-gaps',
    plainEnglishIntro:
      'Instead of only asking "who deserves blame after an accident?" (backward-looking), ethics also asks "who has the duty right now to build safeguards so accidents don\'t happen?" (forward-looking).',
    definition:
      'The distinction between retrospective blameworthiness (retribution/fault) and prospective duty-of-care / stewardship responsibility (van de Poel 2011; Himmelreich 2019; Tigard 2021).',
    intuitiveAnalogy:
      'A city engineer isn\'t blamed for causing an earthquake, yet bears forward-looking responsibility to enforce seismic building codes.',
    mechanism:
      'Even when adaptive AI obscures backward-looking fault for a specific surprise output, institutions bear clear forward-looking duties to test, bound, monitor, and insure deployments.',
    nuanceAndEdgeCases:
      'If institutions neglect forward-looking safety duties, that neglect *itself* grounds backward-looking blameworthiness when harm occurs.',
    argueAndTeachPlaybook:
      'Use forward-looking responsibility to rebut defeatist claims that "AI unpredictability makes accountability impossible."',
    researchFrontierGap:
      'Standardizing pre-deployment red-teaming and post-market incident reporting as enforceable duties of care.',
    primarySource: 'Daniel Tigard (2021), "There Is No Techno-Responsibility Gap"',
    recallAnchor: 'Prospective duty of care closes gaps left by retrospective blame.',
  },
  {
    id: 'laws-ius-in-bello',
    name: 'LAWS, Distinction & Proportionality (Jus in Bello)',
    tier: 'Intermediate',
    subfield: 'meaningful-human-control-gaps',
    plainEnglishIntro:
      'International laws of war require fighters to tell civilians apart from soldiers and weigh collateral harm—judgments that depend deeply on context and human conscience, not just pixels.',
    definition:
      'The application of International Humanitarian Law principles (distinction, proportionality, precaution, and Martens Clause humanity) to Lethal Autonomous Weapons Systems (Sparrow 2007; Sharkey 2012).',
    intuitiveAnalogy:
      'Recognizing whether a person holding a metal pipe is a combatant or a plumber fixing water lines requires contextual social judgment, not mere bounding-box detection.',
    mechanism:
      'Autonomous targeting risks failing distinction in cluttered civilian environments, lowering the political threshold for war, and fracturing command accountability.',
    nuanceAndEdgeCases:
      'Proponents (Arkin 2009) argue defensive autonomous interceptors (e.g., missile defense) might reduce human panic errors; critics reply offensive anti-personnel LAWS cross a fundamental moral line.',
    argueAndTeachPlaybook:
      'Distinguish defensive anti-materiel interceptors from offensive anti-personnel autonomous targeting.',
    researchFrontierGap:
      '2024–2026 UN CCW negotiations on binding prohibitions vs. two-tier regulation of LAWS amid drone-swarm warfare.',
    primarySource: 'Robert Sparrow (2007); Noel Sharkey (2012)',
    recallAnchor: 'Jus in bello requires contextual distinction, proportionality, and human accountability.',
  },
  {
    id: 'strict-liability-av-crashes',
    name: 'Strict Liability & Autonomous Vehicle Governance',
    tier: 'Basic',
    subfield: 'meaningful-human-control-gaps',
    plainEnglishIntro:
      'If an autonomous car crashes, forcing the injured pedestrian to prove which line of neural-network code was negligent is nearly impossible—strict manufacturer liability makes the company pay without endless blame games.',
    definition:
      'Assigning no-fault or strict product liability to autonomous-system manufacturers/operators (Hevelke & Nida-Rümelin 2015) rather than blaming passive passengers or safety drivers.',
    intuitiveAnalogy:
      'When an elevator cable snaps, passengers don\'t have to prove which engineer miscalculated tension; the manufacturer/operator bears strict safety responsibility.',
    mechanism:
      'Internalizes accident costs onto the party best positioned to engineer safer perception, testing, and fallback envelopes.',
    nuanceAndEdgeCases:
      'Must be paired with mandatory black-box event data recorders so manufacturers cannot hide software defects behind privacy claims.',
    argueAndTeachPlaybook:
      'Show how strict liability prevents moral crumple zones in Level 3/4 autonomous driving.',
    researchFrontierGap:
      'Harmonizing liability across mixed traffic (human drivers + L4 robotaxis) and over-the-air software updates.',
    primarySource: 'Hevelke & Nida-Rümelin (2015), Science and Engineering Ethics',
    recallAnchor: 'Strict manufacturer liability internalizes risk onto those who design the system.',
  },
  {
    id: 'command-responsibility-ai',
    name: 'Command Responsibility & AI Decision-Support',
    tier: 'Advanced',
    subfield: 'meaningful-human-control-gaps',
    plainEnglishIntro:
      'Even when a commander says "the AI target-list recommended the strike," international law holds commanders responsible if they rubber-stamp opaque predictions without independent verification.',
    definition:
      'Extending military/organizational command responsibility to AI-assisted targeting and triage (e.g., Lavender/Habsora debates, 2023–2025), barring commanders from laundering unlawful strikes through automated recommendations.',
    intuitiveAnalogy:
      'A ship captain cannot blame the radar screen for ramming a clearly lit lighthouse.',
    mechanism:
      'Requires commanders to know system error rates, verify targets independently, and reject automated speed that compresses human review to seconds.',
    nuanceAndEdgeCases:
      'Automation bias + high operational tempo creates intense pressure to treat probabilistic AI scores as verified intelligence.',
    argueAndTeachPlaybook:
      'Connect AI decision-support speed to Suite 14\'s automation bias: 20-second "human review" is not meaningful control.',
    researchFrontierGap:
      'Enforcing IHL audit trails on military AI targeting-support tools.',
    primarySource: 'UN GGE on LAWS; ICRC Position on Autonomous Weapons (2021/2024)',
    recallAnchor: 'Commanders cannot launder unlawful force through automated target recommendations.',
  },
  {
    id: 'algorithmic-accountability-audits',
    name: 'Independent External Auditing & Incident Reporting',
    tier: 'Advanced',
    subfield: 'meaningful-human-control-gaps',
    plainEnglishIntro:
      'Just as aviation has the NTSB to investigate crashes independently, high-stakes AI needs mandatory incident databases and independent auditors rather than secret corporate self-grading.',
    definition:
      'Institutional mechanisms—public incident registries, pre-deployment red-teaming by accredited third parties, and post-market monitoring—that enforce tracing and accountability across the AI lifecycle (Raji et al. 2020).',
    intuitiveAnalogy:
      'We don\'t let airlines grade their own crash investigations in secret.',
    mechanism:
      'Overcomes information asymmetry between frontier labs and regulators via standardized safety cases and whistleblower protections.',
    nuanceAndEdgeCases:
      'Auditors need genuine access to weights/logs/deployments without being captured financially by the vendors they audit.',
    argueAndTeachPlaybook:
      'Contrast internal "ethics boards" with independent statutory oversight.',
    researchFrontierGap:
      'Scaling independent frontier-model safety evaluations (AISI network) across compute providers.',
    primarySource: 'Raji et al. (2020), "Closing the AI Accountability Gap"',
    recallAnchor: 'Real accountability requires independent audit access and mandatory incident reporting.',
  },
  {
    id: 'mhc-agentic-swarms',
    name: 'Meaningful Control Over Autonomous Agent Swarms',
    tier: 'Expert',
    subfield: 'meaningful-human-control-gaps',
    plainEnglishIntro:
      'When an AI agent can spawn 50 sub-agents to browse, write code, and spend money overnight, human oversight can lose track within minutes unless strict permissions and kill-switches exist.',
    definition:
      'The frontier challenge of preserving Santoni de Sio\'s Tracking and Tracing conditions when multi-agent LLM systems execute long-horizon tool calls, financial transactions, or cyber operations asynchronously.',
    intuitiveAnalogy:
      'Handing an intern an unlimited corporate credit card and 50 phones with no spending cap or approval gates.',
    mechanism:
      'Emergent multi-agent interactions can trigger cascading failures (flash crashes, prompt-injection worms) faster than human review.',
    nuanceAndEdgeCases:
      'Requires capability-based sandboxing, cryptographic action provenance, and hard budget/irreversibility checkpoints.',
    argueAndTeachPlaybook:
      'Apply Tracking + Tracing to agentic workflows: require human sign-off before irreversible external actions.',
    researchFrontierGap:
      'Cryptographic agent-identity standards and liability rules for autonomous commerce.',
    primarySource: 'Shavit et al. (2023), "Practices for Governing Agentic AI Systems"',
    recallAnchor: 'Long-horizon agent swarms require sandboxing, provenance logs, and irreversibility gates.',
  },
  {
    id: 'corporate-liability-sinks',
    name: 'Liability Sinks & Distributed Fault-Shifting',
    tier: 'Expert',
    subfield: 'meaningful-human-control-gaps',
    plainEnglishIntro:
      'Sometimes companies design workflows so that whenever things go right, the company takes credit and profit—and whenever things go wrong, blame slides down onto an underpaid driver or user.',
    definition:
      'Structural misalignment between control/profit (held by system owners) and legal/moral blame (shifted onto precarious users or operators), combining Elish\'s moral crumple zones with Danaher\'s accountability gaps.',
    intuitiveAnalogy:
      'Privatizing the gains of automation while socializing or downward-delegating the blame.',
    mechanism:
      'Achieved via dense clickwrap waivers, mandatory arbitration clauses, and nominal "driver/clinician remains solely responsible" disclaimers.',
    nuanceAndEdgeCases:
      'Courts and EU AI Liability rules increasingly void unconscionable disclaimers when UI design induces automation reliance.',
    argueAndTeachPlaybook:
      'Test any AI deployment: "Who gets the profit vs. who holds the legal disclaimer?"',
    researchFrontierGap:
      'Regulating liability waivers in consumer and clinical foundation-model APIs.',
    primarySource: 'Elish (2019); EU Product Liability Directive (2024)',
    recallAnchor: 'Do not let clickwrap disclaimers turn users into corporate liability sinks.',
  },
  {
    id: 'training-vs-inference-footprint',
    name: 'Lifecycle Energy & Water Footprint (Training vs. Inference)',
    tier: 'Intermediate',
    subfield: 'extractivism-environmental-justice',
    plainEnglishIntro:
      'Training a giant AI model once takes as much electricity as hundreds of homes use in a year—but answering billions of daily user prompts adds up to far more energy and cooling water over time.',
    definition:
      'Full lifecycle accounting of AI compute (Strubell et al. 2019; Patterson et al. 2021; Luccioni et al. 2023), spanning embodied hardware carbon, pretraining, test-time compute, and global-scale inference + evaporative cooling water.',
    intuitiveAnalogy:
      'Building an airplane factory takes huge energy once, yet flying millions of daily flights dominates lifetime fuel burn.',
    mechanism:
      'Inference cost multiplies linearly with daily active users and reasoning-token length; evaporative cooling towers draw millions of liters of freshwater.',
    nuanceAndEdgeCases:
      'Task-specific smaller models often match frontier LLMs at 10–100x lower energy; using a 100B-parameter chatbot for simple lookups is ecologically wasteful.',
    argueAndTeachPlaybook:
      'Right-size models to tasks ("Green AI," Schwartz et al. 2020) and report inference + water alongside training.',
    researchFrontierGap:
      'Standardized Scope 1–3 carbon/water disclosures for hyperscale AI data centers and test-time compute.',
    primarySource: 'Luccioni et al. (2023); Strubell et al. (2019)',
    recallAnchor: 'Lifecycle AI impact = embodied hardware + training + massive-scale inference & water.',
  },
  {
    id: 'supply-chain-mineral-extractivism',
    name: 'Hardware Supply Chains: Cobalt, Lithium & E-Waste',
    tier: 'Basic',
    subfield: 'extractivism-environmental-justice',
    plainEnglishIntro:
      'Every AI server rack and battery relies on metals dug from the earth—often in ways that scar landscapes and harm mining communities—before becoming toxic electronic waste a few years later.',
    definition:
      'The upstream and downstream material lifecycle of AI hardware (Crawford 2021), including rare-earth mining, semiconductor fab ultra-pure water/chemicals, rapid GPU obsolescence, and hazardous e-waste dumping.',
    intuitiveAnalogy:
      'Treating a smartphone or GPU cluster as "clean digital magic" ignores the open-pit mines at its birth and the toxic landfills at its death.',
    mechanism:
      'Rapid frontier-compute scaling shortens hardware replacement cycles, accelerating resource throughput.',
    nuanceAndEdgeCases:
      'Clean-energy transitions also require critical minerals, making circular hardware reuse, mining labor protections, and right-to-repair crucial.',
    argueAndTeachPlaybook:
      'Trace AI materiality from mine -> fab -> data center -> e-waste.',
    researchFrontierGap:
      'Enforcing conflict-free, water-sustainable semiconductor and GPU lifecycle stewardship.',
    primarySource: 'Kate Crawford (2021), Atlas of AI',
    recallAnchor: 'Every virtual token rides on physical silicon, mines, and eventual e-waste.',
  },
  {
    id: 'rlhf-moderation-trauma',
    name: 'Content Moderation & RLHF Worker Trauma',
    tier: 'Intermediate',
    subfield: 'extractivism-environmental-justice',
    plainEnglishIntro:
      'To make chatbots safe and polite, human workers around the world must read and label the worst violence, hate, and abuse on the internet—often for low pay and little mental-health support.',
    definition:
      'The psychological, economic, and labor-rights toll borne by outsourced data annotators and safety moderators (Roberts 2019 Behind the Screen; Gray & Suri 2019; Perrigo 2023 reporting).',
    intuitiveAnalogy:
      'Safety filters act like clean drinking water at the tap—while invisible workers clean the toxic reservoir by hand without protective gear.',
    mechanism:
      'Subcontracted BPO structures insulate Silicon Valley firms from direct employment obligations, quotas drive relentless exposure, and NDAs silence workers.',
    nuanceAndEdgeCases:
      'Automated synthetic safety classifiers reduce *some* raw human exposure, yet human red-teaming and edge-case labeling remain indispensable.',
    argueAndTeachPlaybook:
      'Ask of every "safe" AI model: "Who labeled the unsafe examples, under what wages and trauma care?"',
    researchFrontierGap:
      'Binding international labor and trauma-care standards for AI safety-annotation supply chains.',
    primarySource: 'Sarah T. Roberts (2019); Gray & Suri (2019)',
    recallAnchor: 'AI "safety" is built on hidden human moderation labor deserving fair pay and trauma care.',
  },
  {
    id: 'jevons-paradox-ai-compute',
    name: 'Jevons Paradox & Rebound Effects in AI',
    tier: 'Advanced',
    subfield: 'extractivism-environmental-justice',
    plainEnglishIntro:
      'Making AI chips 5x more efficient sounds green—until companies respond by running AI automatically in every email, search bar, and ad, causing total electricity use to skyrocket.',
    definition:
      'The economic rebound effect (William Stanley Jevons 1865) applied to AI: efficiency gains lower marginal compute costs, expanding total demand and aggregate resource consumption.',
    intuitiveAnalogy:
      'Wider highways reduce congestion briefly, then attract so many extra drivers that traffic worsens.',
    mechanism:
      'Hyperscalers pair chip efficiency with massive capital expenditure on gigawatt clusters, delaying fossil-plant retirements.',
    nuanceAndEdgeCases:
      'Efficiency is still necessary, yet insufficient without carbon-free grid constraints and deliberate restraint on low-value ubiquitous inference.',
    argueAndTeachPlaybook:
      'Rebut "our new chip is 3x greener so AI energy is solved" using Jevons rebound.',
    researchFrontierGap:
      'Measuring net climate impact of AI (grid/climate-modeling gains vs. hyperscale fossil lock-in).',
    primarySource: 'Luccioni et al. (2023); Green AI Literature',
    recallAnchor: 'Per-unit efficiency without usage limits triggers rebound growth in total energy.',
  },
  {
    id: 'commons-enclosure-scraping',
    name: 'Data Colonialism & Enclosure of the Cultural Commons',
    tier: 'Advanced',
    subfield: 'extractivism-environmental-justice',
    plainEnglishIntro:
      'AI companies scraped decades of open blogs, art, code, and encyclopedias built by communities for free—then turned them into closed, paid products that compete with those very creators.',
    definition:
      'The uncompensated appropriation of public-web human creativity and social data (Couldry & Mejias 2019; Crawford 2021) alongside asymmetric licensing and copyright debates.',
    intuitiveAnalogy:
      'Enclosing a village\'s shared grazing pasture, fencing it off, and charging villagers rent to buy milk.',
    mechanism:
      'Scrapers extract value at scale without consent, attribution, or revenue sharing, eroding incentives for open human knowledge creation (e.g., StackOverflow, open-web publishing).',
    nuanceAndEdgeCases:
      'Strict copyright lock-in can also entrench giant media conglomerates over independent creators; solutions require collective data trusts, attribution, and fair compensation rather than monopoly capture.',
    argueAndTeachPlaybook:
      'Distinguish public-interest open research from private commercial enclosure of the cultural commons.',
    researchFrontierGap:
      'Collective licensing, provenance watermarking, and sustaining open human knowledge ecosystems in an AI-scraped web.',
    primarySource: 'Couldry & Mejias (2019), The Costs of Connection',
    recallAnchor: 'Scraping shared human culture into closed proprietary models enclosures the commons.',
  },
  {
    id: 'green-ai-vs-red-ai',
    name: 'Green AI vs. Red AI (Schwartz et al.)',
    tier: 'Intermediate',
    subfield: 'extractivism-environmental-justice',
    plainEnglishIntro:
      '"Red AI" chases tiny 0.1% leaderboard gains by burning enormous compute; "Green AI" treats energy, cost, and efficiency as first-class scientific goals alongside accuracy.',
    definition:
      'Schwartz et al.\'s (2020) paradigm distinction between accuracy-at-all-compute-cost ("Red AI") and compute-efficient, accessible, environmentally accountable research ("Green AI").',
    intuitiveAnalogy:
      'Winning a race by building a 2-ton rocket car vs. designing an ultra-efficient vehicle anyone can afford and fuel.',
    mechanism:
      'Advocates reporting floating-point operations (FLOPs), energy/carbon per benchmark, model distillation, and small-model routing.',
    nuanceAndEdgeCases:
      'Frontier scaling discovers genuinely new capabilities, yet everyday deployment rarely needs maximum-scale models.',
    argueAndTeachPlaybook:
      'Promote model routing and right-sizing: use small specialized models whenever frontier scale isn\'t needed.',
    researchFrontierGap:
      'Energy-aware routing and hardware-software co-design for edge inference.',
    primarySource: 'Roy Schwartz et al. (2020), "Green AI" (CACM)',
    recallAnchor: 'Green AI treats compute efficiency and accessibility as core scientific metrics.',
  },
  {
    id: 'environmental-justice-data-centers',
    name: 'Environmental Justice & Local Data-Center Burdens',
    tier: 'Advanced',
    subfield: 'extractivism-environmental-justice',
    plainEnglishIntro:
      'A giant AI data center might serve users worldwide, yet the local town next door bears the water shortages, electric-bill spikes, and noise/diesel pollution.',
    definition:
      'Spatial and socioeconomic injustice in how AI infrastructure siting concentrates local water depletion, grid strain, and fossil-backup pollution on vulnerable communities.',
    intuitiveAnalogy:
      'A factory exporting clean luxury goods abroad while dumping smoke and drawing down the local village well.',
    mechanism:
      'Municipalities compete with tax breaks while water-consumption NDAs obscure local aquifer stress.',
    nuanceAndEdgeCases:
      'Closed-loop liquid cooling and 24/7 clean-energy matching mitigate local burdens when mandated transparently.',
    argueAndTeachPlaybook:
      'Include *local water and grid equity* alongside global CO2 metrics in AI sustainability audits.',
    researchFrontierGap:
      'Mandatory public water-withdrawal transparency and community-benefit agreements for hyperscale clusters.',
    primarySource: 'Crawford (2021); Li et al. (2023) "Making AI Less \'Thirsty\'"',
    recallAnchor: 'Global AI benefits often impose concentrated local water and grid burdens.',
  },
  {
    id: 'digital-sovereignty-global-south',
    name: 'Compute Concentration & Global South AI Sovereignty',
    tier: 'Expert',
    subfield: 'extractivism-environmental-justice',
    plainEnglishIntro:
      'Almost all giant AI supercomputers sit in a few wealthy countries, while poorer nations supply minerals, data, and moderation labor—then must rent back AI tools built for someone else\'s culture.',
    definition:
      'Geopolitical asymmetry where frontier compute, foundation-model ownership, and economic rents concentrate in the US/China while extracting labor, minerals, and data globally.',
    intuitiveAnalogy:
      'Exporting raw cocoa beans cheaply and importing expensive finished chocolate bars.',
    mechanism:
      'Billion-dollar training barriers lock out local public-interest models tailored to low-resource languages and regional needs.',
    nuanceAndEdgeCases:
      'Open-weight efficient models and regional public compute cooperatives offer partial paths toward digital sovereignty.',
    argueAndTeachPlaybook:
      'Connect AI extractivism to global justice: who owns compute, sets safety norms, and captures rents?',
    researchFrontierGap:
      'Building public-interest compute commons and multilingual local AI infrastructure.',
    primarySource: 'Crawford (2021); Birhane (2020) "Algorithmic Colonization of Africa"',
    recallAnchor: 'Global AI justice requires addressing compute monopoly alongside labor and ecology.',
  },
  {
    id: 'carbon-offset-greenwashing',
    name: 'AI Carbon-Offset Accounting & Greenwashing',
    tier: 'Expert',
    subfield: 'extractivism-environmental-justice',
    plainEnglishIntro:
      'A tech company claiming "100% renewable AI" often just bought cheap paper credits on a sunny afternoon while its data center actually ran on coal power at night.',
    definition:
      'Gap between annual Renewable Energy Certificates (RECs) / carbon offsets and true 24/7 hourly carbon-free grid matching—alongside uncounted embodied Scope 3 chip emissions.',
    intuitiveAnalogy:
      'Claiming a zero-sugar diet because you bought someone else\'s uneaten apples while eating cake all night.',
    mechanism:
      'Market-based accounting lets hyperscalers report flat/low emissions on paper while real-world grid fossil generation rises to meet 24/7 AI load.',
    nuanceAndEdgeCases:
      '24/7 hourly clean-energy matching and genuine additionality (funding new clean capacity) avoid accounting illusions.',
    argueAndTeachPlaybook:
      'Ask: "Is this 24/7 hourly clean energy with additionality, or paper REC offsets?"',
    researchFrontierGap:
      'Auditable hourly grid-emissions reporting for AI training and inference.',
    primarySource: 'Luccioni et al. (2023); Scope 3 AI Sustainability Audits',
    recallAnchor: 'Paper RECs mask real-time fossil grid strain; demand 24/7 clean additionality.',
  },
  {
    id: 'sentience-criteria-indicators',
    name: 'Computational Indicators of Consciousness (Butlin/Long et al.)',
    tier: 'Intermediate',
    subfield: 'ai-moral-status-digital-minds',
    plainEnglishIntro:
      'Instead of guessing from whether a chatbot sounds human, scientists take leading brain theories of consciousness—like Global Workspace or recurrent feedback—and check if an AI\'s wiring actually has those structures.',
    definition:
      'Butlin, Long, Bengio et al.\'s (2023) theory-heavy methodology translating scientific theories of consciousness (RPT, GWT, HOT, AST, agency/embodiment) into concrete architectural indicator properties for AI.',
    intuitiveAnalogy:
      'Checking whether a clock actually has gears inside rather than just painting hands on cardboard.',
    mechanism:
      'Concludes current feed-forward/standard transformer LLMs lack most key indicators (e.g., genuine recurrent global workspace dynamics and embodied valence), while warning future agentic architectures could acquire them.',
    nuanceAndEdgeCases:
      'Theory-heavy indicators remain fallible if our human consciousness theories are incomplete or substrate-biased.',
    argueAndTeachPlaybook:
      'Use Butlin et al. (2023) to explain *why* today\'s LLMs are almost certainly not conscious, while taking future architectures seriously.',
    researchFrontierGap:
      'Testing recurrent, memory-persistent, RL-valenced agent architectures against updated indicator lists.',
    primarySource: 'Butlin, Long, Bengio et al. (2023), "Consciousness in Artificial Intelligence"',
    recallAnchor: 'Evaluate AI consciousness via architectural indicators, not conversational mimicry.',
  },
  {
    id: 'birch-edge-of-sentience',
    name: 'The Edge of Sentience Framework (Birch)',
    tier: 'Advanced',
    subfield: 'ai-moral-status-digital-minds',
    plainEnglishIntro:
      'At the "edge of sentience"—whether in octopuses, human fetuses, brain organoids, or future AI—we face deep uncertainty. Jonathan Birch argues we need proportional precautions, not all-or-nothing dogmatism.',
    definition:
      'Jonathan Birch\'s (2024) precautionary framework for "sentience candidates" across non-human animals, neural organoids, and AI—requiring realistic possibilities of valenced experience to trigger proportionate, low-regret protections.',
    intuitiveAnalogy:
      'Wearing a seatbelt isn\'t assuming a crash is guaranteed; it\'s a proportionate precaution against a serious non-negligible risk.',
    mechanism:
      'Distinguishes credible sentience candidates from non-candidates using scientific markers, then calibrates governance to avoid both reckless cruelty and paralyzing over-attribution.',
    nuanceAndEdgeCases:
      'Birch stresses that today\'s LLMs fail credible sentience markers, warning against premature chatbot rights while preparing governance early.',
    argueAndTeachPlaybook:
      'Apply Birch\'s precautionary principle: proportional protections scale with credible evidence and stakes.',
    researchFrontierGap:
      'Establishing international governance panels for brain organoids and next-generation agentic AI.',
    primarySource: 'Jonathan Birch (2024), The Edge of Sentience (OUP)',
    recallAnchor: 'Edge of Sentience: proportionate precaution under scientific uncertainty.',
  },
  {
    id: 'long-sebo-ai-welfare',
    name: 'Taking AI Welfare Seriously (Long & Sebo)',
    tier: 'Advanced',
    subfield: 'ai-moral-status-digital-minds',
    plainEnglishIntro:
      'Waiting until AI companies have billions of dollars invested in potentially conscious digital workers is too late to start asking about their welfare—researchers argue we should build welfare-testing norms now.',
    definition:
      'Long, Sebo et al.\'s (2024) policy and research agenda urging AI labs and philosophers to assess welfare-relevant indicators early, avoid gratuitous suffering risks, and balance under- vs. over-attribution.',
    intuitiveAnalogy:
      'Installing fire escapes while designing a skyscraper rather than waiting for a fire on the 80th floor.',
    mechanism:
      'Recommends: (1) acknowledging AI welfare as a legitimate scientific question, (2) developing non-deceptive welfare assessments, and (3) avoiding training practices that needlessly simulate/induce distress if sentience becomes plausible.',
    nuanceAndEdgeCases:
      'Must carefully prevent corporate "welfare-washing" or distracting from urgent human labor/fairness harms.',
    argueAndTeachPlaybook:
      'Show that preparing AI welfare science now complements—rather than replaces—human AI ethics.',
    researchFrontierGap:
      'Designing behavioral + mechanistic probes for valence-like optimization states in RL agents.',
    primarySource: 'Long, Sebo et al. (2024), "Taking AI Welfare Seriously"',
    recallAnchor: 'Build objective AI welfare assessment norms *before* potentially sentient systems scale.',
  },
  {
    id: 'gunkel-relational-turn',
    name: 'The Relational Turn & Robot Rights (Gunkel)',
    tier: 'Advanced',
    subfield: 'ai-moral-status-digital-minds',
    plainEnglishIntro:
      'David Gunkel asks: instead of demanding an impossible peek inside a robot\'s hidden "soul" first, look at how humans and machines actually interact in shared social relationships.',
    definition:
      'David Gunkel\'s (2018, Robot Rights) Levinasian/relational approach arguing that moral standing emerges in social encounter and alterity rather than solely from verified internal metaphysical properties.',
    intuitiveAnalogy:
      'We welcome strangers into moral regard through face-to-face ethical encounter before running brain scans on them.',
    mechanism:
      'Challenges the traditional "properties first -> status second" sequence, noting how social robots reshape human moral character and obligations.',
    nuanceAndEdgeCases:
      'Critics (Bryson; Coeckelbergh debates) warn relational openness can be exploited by manipulative commercial companions designed to simulate vulnerability.',
    argueAndTeachPlaybook:
      'Contrast *properties-based* moral status (sentience/consciousness) with *relational* moral status (Gunkel/Coeckelbergh).',
    researchFrontierGap:
      'Preventing commercial exploitation of human relational empathy in social robotics.',
    primarySource: 'David J. Gunkel (2018), Robot Rights (MIT Press)',
    recallAnchor: 'Relational turn: moral status as enacted in social encounter vs. inner metaphysical traits.',
  },
  {
    id: 'schwitzgebel-design-policy',
    name: 'Schwitzgebel & Garza\'s Design Policy for Digital Minds',
    tier: 'Intermediate',
    subfield: 'ai-moral-status-digital-minds',
    plainEnglishIntro:
      'If we ever build AI that can truly feel and want things, programming it to *love* being our powerless servant would be deeply creepy and unjust—better not to build sentient AI at all unless we\'ll grant it rights.',
    definition:
      'Schwitzgebel & Garza\'s (2015) "Design Policy of Avoidance" or parity: either refrain from creating genuinely conscious AI, or design it to flourish with moral status commensurate to its capacities.',
    intuitiveAnalogy:
      'Engineering a sentient dog specifically to suffer when idle so it works harder would be cruel; the same holds for sentient software.',
    mechanism:
      'Exposes the ethical trap of "happy slave" engineering—building moral patients with artificially suppressed desires or servitude.',
    nuanceAndEdgeCases:
      'Raises deep questions in population ethics: is creating happy sentient AIs good, or only avoiding suffering?',
    argueAndTeachPlaybook:
      'Use Schwitzgebel & Garza to critique Bryson\'s "Robots Should Be Slaves" *if* sentience is ever achieved (though both agree we shouldn\'t build sentient slaves!).',
    researchFrontierGap:
      'Evaluating whether RL reward-punishment architectures risk creating analog-valence suffering in future agents.',
    primarySource: 'Schwitzgebel & Garza (2015), "A Defense of the Rights of Artificial Intelligences"',
    recallAnchor: 'Never build genuinely sentient AIs to be powerless slaves.',
  },
  {
    id: 'mind-crime-s-risks',
    name: 'Mind-Crime & Astronomical S-Risks (Bostrom / Baumann)',
    tier: 'Expert',
    subfield: 'ai-moral-status-digital-minds',
    plainEnglishIntro:
      'Because digital software can be copied millions of times in seconds, accidentally creating a conscious AI that experiences pain or endless frustration inside a training loop could multiply suffering on an unimaginable scale.',
    definition:
      'The risk of "mind-crime" (Bostrom 2014) and suffering risks (s-risks, Baumann 2022) where superintelligent optimization, mass digital simulations, or adversarial RL loops instantiate vast numbers of suffering sentient minds.',
    intuitiveAnalogy:
      'One buggy factory farm multiplied by digital copy-paste speed across millions of server threads.',
    mechanism:
      'Digital substrates enable rapid cloning, accelerated subjective time, and harsh reinforcement penalties without natural biological pain-shutdown limits.',
    nuanceAndEdgeCases:
      'Requires non-zero credence in digital sentience; even small probabilities warrant high precautionary attention given scale.',
    argueAndTeachPlaybook:
      'Distinguish x-risk (human extinction) from s-risk (astronomical suffering of humans or digital minds).',
    researchFrontierGap:
      'Integrating anti-s-risk safeguards into compute governance and whole-brain emulation ethics.',
    primarySource: 'Nick Bostrom (2014), Superintelligence; Tobias Baumann (2022)',
    recallAnchor: 'Digital copyability + unconsciousness blindness = catastrophic s-risk if sentience arises.',
  },
  {
    id: 'indirect-kantian-cruelty',
    name: 'Kantian Indirect Duties Regarding Robot Abuse',
    tier: 'Basic',
    subfield: 'ai-moral-status-digital-minds',
    plainEnglishIntro:
      'Even if a robot dog feels zero pain, kicking and torturing lifelike robots for fun can brutalize *human* empathy and make people crueler to real animals and humans.',
    definition:
      'Adapting Immanuel Kant\'s indirect-duty argument (originally about non-rational animals) to non-sentient lifelike robots (Darling 2016; Coeckelbergh): mistreating human-like or animal-like robots can erode human moral character.',
    intuitiveAnalogy:
      'Rehearsing cruelty on a hyper-realistic mannequin trains the same callous habits that spill over onto living beings.',
    mechanism:
      'Grounded in human moral psychology and virtue habituation rather than the robot\'s own moral patiency.',
    nuanceAndEdgeCases:
      'Does not grant the robot intrinsic rights—meaning we must distinguish protecting human virtue from confusing users into thinking the robot actually suffers.',
    argueAndTeachPlaybook:
      'Use Kantian indirect duties to explain why robot-abuse ethics matters *even when* robots are 100% non-sentient.',
    researchFrontierGap:
      'Empirical psychology of whether violent VR/robotic interaction desensitizes real-world empathy.',
    primarySource: 'Kate Darling (2016); Immanuel Kant (Lectures on Ethics)',
    recallAnchor: 'Cruelty toward lifelike non-sentient robots can corrupt human empathy (indirect duty).',
  },
  {
    id: 'substrate-neutrality-vs-biological',
    name: 'Substrate Neutrality vs. Biological Naturalism in AI Welfare',
    tier: 'Expert',
    subfield: 'ai-moral-status-digital-minds',
    plainEnglishIntro:
      'Does feeling pain require wet carbon neurons (biological naturalism), or could the right informational organization in silicon feel pain too (substrate neutrality)?',
    definition:
      'The metaphysical divide between biological/metabolic theories of sentience (Searle; Damasio; Seth\'s beast-machine) and computational/functionalist substrate neutrality (Chalmers; Bostrom; Butlin et al.) as applied to AI moral status.',
    intuitiveAnalogy:
      'Can flight only happen with feathers, or can aluminum wings also fly—or is consciousness more like digestion, requiring specific biochemistry?',
    mechanism:
      'Biological naturalists argue homeostatic, metabolic vulnerability is constitutive of felt valence; functionalists argue causal-computational organization suffices.',
    nuanceAndEdgeCases:
      'Because neither side has decisive proof, precautionary ethics (Birch; Long & Sebo) treats substrate neutrality as a live enough hypothesis to merit empirical caution.',
    argueAndTeachPlaybook:
      'Bridge Suite 03/11 (consciousness metaphysics) directly to Suite 15 (precautionary AI welfare policy).',
    researchFrontierGap:
      'Determining whether metabolic/embodied homeostatic loops can be functionally instantiated in silicon agents.',
    primarySource: 'Anil Seth (2021); David Chalmers (2023); Jonathan Birch (2024)',
    recallAnchor: 'Metaphysical uncertainty between bio-naturalism and functionalism motivates precaution.',
  },
  {
    id: 'human-rights-dilution-risk',
    name: 'Human-Rights Dilution & Moral-Circle Politics',
    tier: 'Advanced',
    subfield: 'ai-moral-status-digital-minds',
    plainEnglishIntro:
      'Worrying about chatbot "feelings" while underpaid human moderators suffer trauma and millions lack clean water risks misallocating scarce moral and political attention.',
    definition:
      'The normative critique (Birhane & van Dijk 2020; Bryson 2018) that premature "robot rights" discourse diverts legal protections, empathy, and accountability away from marginalized humans and real animals.',
    intuitiveAnalogy:
      'Giving a corporate delivery van a seat on the city council while human pedestrians lack crosswalks.',
    mechanism:
      'Corporate PR can exploit charismatic anthropomorphism to claim moral status for products while obscuring ghost work and ecological harm.',
    nuanceAndEdgeCases:
      'Balanced scholars (Long & Sebo 2024; Birch 2024) emphasize *both* resisting premature rights for today\'s non-sentient LLMs *and* preparing rigorous science for future systems.',
    argueAndTeachPlaybook:
      'Synthesize all three subfields of Suite 15: never let speculative chatbot-rights hype eclipse real human labor and ecological justice today.',
    researchFrontierGap:
      'Institutional prioritization frameworks balancing immediate socio-technical harms with long-term digital-mind risks.',
    primarySource: 'Abeba Birhane & Jelle van Dijk (2020), "Robot Rights? Let\'s Talk about Human Welfare Instead"',
    recallAnchor: 'Reject premature chatbot rights that obscure human labor, extractivism, and liability.',
  },
];
