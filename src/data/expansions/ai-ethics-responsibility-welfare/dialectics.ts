import type { ConceptualChain, ArgumentReconstruction } from '../../../types/philosophy.ts';

export const addedChains: ConceptualChain[] = [
  {
    id: 'chain-erw-3',
    title: 'From Many Hands to Strict Value-Chain Liability',
    subfield: 'meaningful-human-control-gaps',
    arcSummary: 'How fragmented AI supply chains diffuse fault and how statutory duty-of-care repairs accountability.',
    steps: [
      {
        stepNumber: 1,
        label: 'Modular AI Supply Chain',
        thinkerOrText: 'Nissenbaum (1996)',
        claim: 'Base models, datasets, fine-tuners, and deployers split causal influence.',
        transitionWhy: 'Creates the Problem of Many Hands.',
      },
      {
        stepNumber: 2,
        label: 'Crumple Zone & Retribution Gap',
        thinkerOrText: 'Danaher (2016); Elish (2019)',
        claim: 'Blame either evaporates or lands unfairly on frontline operators.',
        transitionWhy: 'Exposes inadequacy of fault-only tort law.',
      },
      {
        stepNumber: 3,
        label: 'Forward-Looking Strict Liability',
        thinkerOrText: 'Tigard (2021); EU PLD (2024)',
        claim: 'Assigns strict product liability and statutory provider/deployer duties across the chain.',
        transitionWhy: 'Restores institutional accountability.',
      },
    ],
  },
  {
    id: 'chain-erw-4',
    title: 'From Weightless Cloud Myth to Planetary Extractivism',
    subfield: 'extractivism-environmental-justice',
    arcSummary: 'Uncovering the physical, ecological, and labor foundations hidden behind clean AI interfaces.',
    steps: [
      {
        stepNumber: 1,
        label: 'Material Extraction',
        thinkerOrText: 'Kate Crawford (2021)',
        claim: 'Silicon fabs and batteries require lithium, cobalt, rare earths, and ultra-pure water.',
        transitionWhy: 'Grounds hardware in physical ecology.',
      },
      {
        stepNumber: 2,
        label: 'Gigawatt Compute & Water',
        thinkerOrText: 'Luccioni et al. (2023)',
        claim: 'Training and massive global inference consume surging electricity and freshwater cooling.',
        transitionWhy: 'Jevons rebound amplifies total planetary load.',
      },
      {
        stepNumber: 3,
        label: 'Ghost Work & Data Enclosure',
        thinkerOrText: 'Gray & Suri (2019); Couldry & Mejias (2019)',
        claim: 'Global annotation labor and scraped public culture subsidize concentrated corporate rents.',
        transitionWhy: 'Reveals AI as an extractive political-ecological system.',
      },
    ],
  },
  {
    id: 'chain-erw-5',
    title: 'From Efficiency Gains to Jevons Rebound',
    subfield: 'extractivism-environmental-justice',
    arcSummary: 'Why faster, cheaper AI chips rarely shrink total planetary energy consumption on their own.',
    steps: [
      {
        stepNumber: 1,
        label: 'Hardware & Algorithmic Efficiency',
        thinkerOrText: 'Green AI Engineering',
        claim: 'Quantization and specialized silicon cut energy per million tokens.',
        transitionWhy: 'Lowers marginal cost of AI inference.',
      },
      {
        stepNumber: 2,
        label: 'Ambient Integration',
        thinkerOrText: 'Platform Deployment',
        claim: 'Vendors embed generative AI into every search, email, and video stream.',
        transitionWhy: 'Multiplies daily query volume exponentially.',
      },
      {
        stepNumber: 3,
        label: 'Aggregate Footprint Rise',
        thinkerOrText: 'Jevons Paradox',
        claim: 'Total electricity and cooling-water demand grows despite per-unit efficiency.',
        transitionWhy: 'Shows efficiency needs right-sizing and clean-grid caps.',
      },
    ],
  },
  {
    id: 'chain-erw-6',
    title: 'From Linguistic Mimicry to Precautionary Welfare Science',
    subfield: 'ai-moral-status-digital-minds',
    arcSummary: 'Moving past ELIZA gullibility toward rigorous indicator-based AI welfare governance.',
    steps: [
      {
        stepNumber: 1,
        label: 'Surface Text Trap',
        thinkerOrText: 'Birch (2024); Long & Sebo (2024)',
        claim: 'Autoregressive mimicry of pain or love proves training-corpus imitation, not sentience.',
        transitionWhy: 'Refutes naive behavioral/ELIZA attribution.',
      },
      {
        stepNumber: 2,
        label: 'Structural Indicators',
        thinkerOrText: 'Butlin, Long, Bengio et al. (2023)',
        claim: 'Neurocognitive theories identify architectural markers (GWT, recurrent valence, agency).',
        transitionWhy: 'Creates falsifiable scientific criteria.',
      },
      {
        stepNumber: 3,
        label: 'Proportional Precaution',
        thinkerOrText: 'Birch (2024)',
        claim: 'Where future systems meet credible markers, low-cost welfare safeguards prevent mass s-risks.',
        transitionWhy: 'Balances human priority today with future digital-mind safety.',
      },
    ],
  },
  {
    id: 'chain-erw-7',
    title: 'From Corporate Liability Shield to Responsible Design',
    subfield: 'ai-moral-status-digital-minds',
    arcSummary: 'Why granting legal personhood to non-sentient AI backfires—and how to avoid both traps.',
    steps: [
      {
        stepNumber: 1,
        label: 'Electronic Personhood Proposal',
        thinkerOrText: '2017 EU Debate',
        claim: 'Proposes treating autonomous software as an independent legal person.',
        transitionWhy: 'Motivated by liability gaps.',
      },
      {
        stepNumber: 2,
        label: 'Corporate Shield Critique',
        thinkerOrText: 'Joanna Bryson (2010/2018)',
        claim: 'Non-sentient AI cannot suffer punishment, letting owners hide behind a legal shell.',
        transitionWhy: 'Exposes human-accountability evasion.',
      },
      {
        stepNumber: 3,
        label: 'Dual Safeguard',
        thinkerOrText: 'Bryson + Schwitzgebel',
        claim: 'Keep full human/corporate liability while avoiding engineering genuinely sentient servants.',
        transitionWhy: 'Protects both human justice and potential digital minds.',
      },
    ],
  },
  {
    id: 'chain-erw-8',
    title: 'From Speed Compression to IHL Violations in LAWS',
    subfield: 'meaningful-human-control-gaps',
    arcSummary: 'How autonomous targeting speed breaks human review and international humanitarian law.',
    steps: [
      {
        stepNumber: 1,
        label: 'High-Tempo Target Queues',
        thinkerOrText: 'Decision-Support AI',
        claim: 'AI generates hundreds of targets in seconds for compressed human approval.',
        transitionWhy: 'Induces automation bias and rubber-stamping.',
      },
      {
        stepNumber: 2,
        label: 'Loss of Tracking & Tracing',
        thinkerOrText: 'Santoni de Sio & van den Hoven (2018)',
        claim: 'Operators lack time or situational context to verify civilian distinction.',
        transitionWhy: 'Destroys Meaningful Human Control.',
      },
      {
        stepNumber: 3,
        label: 'Just-War Accountability Fracture',
        thinkerOrText: 'Sparrow (2007)',
        claim: 'Violates jus in bello distinction, proportionality, and command accountability.',
        transitionWhy: 'Motivates binding IHL limits on autonomous lethal force.',
      },
    ],
  },
];

export const addedArguments: ArgumentReconstruction[] = [
  {
    id: 'arg-erw-4',
    title: 'Danaher\'s Retribution Gap Argument',
    subfield: 'meaningful-human-control-gaps',
    proponent: 'John Danaher (2016)',
    sourceWork: '"Robots, Law and the Retribution Gap," Ethics and Information Technology',
    premises: [
      'Humans are deeply disposed to seek retributive moral blame and punishment when negligent or wrongful acts cause death or severe harm.',
      'When autonomous AI causes grave harm without culpable human intent or foreseeability, neither blameless operators nor non-sentient machines are fitting targets of retribution.',
    ],
    conclusion:
      'Therefore, even when strict civil liability compensates victims financially, autonomous systems create a persistent moral "retribution gap" that tempts unfair scapegoating.',
    classicObjection:
      'Consequentialist legal theorists argue society should outgrow retributive urges and rely purely on deterrence and compensation.',
    counterReply:
      'Even if normatively desirable, entrenched retributive psychology risks eroding public trust in law unless strict corporate accountability and MHC are visibly enforced.',
  },
  {
    id: 'arg-erw-5',
    title: 'Elish\'s Moral Crumple Zone Argument',
    subfield: 'meaningful-human-control-gaps',
    proponent: 'Madeleine Clare Elish (2019)',
    sourceWork: '"Moral Crumple Zones: Cautionary Tales in Human-Robot Interaction"',
    premises: [
      'Semi-autonomous systems often assign nominal supervisory roles to human operators while denying them intuitive interfaces or realistic takeover time.',
      'When accidents occur, legal and organizational investigations disproportionately blame the visible human operator rather than opaque corporate engineering.',
    ],
    conclusion:
      'Therefore, nominal "human-in-the-loop" requirements without realistic control tolerances unjustly turn workers into moral crumple zones.',
    classicObjection:
      'Operators still bear some residual duty to remain attentive when accepting safety-critical roles.',
    counterReply:
      'Human vigilance cannot defeat physiological limits (Bainbridge 1983); engineering and corporate liability must bear primary responsibility.',
  },
  {
    id: 'arg-erw-6',
    title: 'Tigard\'s Critique of Techno-Responsibility Gaps',
    subfield: 'meaningful-human-control-gaps',
    proponent: 'Daniel Tigard (2021)',
    sourceWork: '"There Is No Techno-Responsibility Gap," Philosophy & Technology',
    premises: [
      'Responsibility is pluralistic: beyond narrow backward-looking blame, it includes forward-looking duty of care, answerability, and institutional repair.',
      'Even if a specific ML output surprises its creator, the creator and deployer remain answerable for choosing to deploy an unpredictable system in a high-stakes domain.',
    ],
    conclusion:
      'Therefore, apparent "responsibility gaps" reflect institutional unwillingness to enforce prospective duties, not an unsolvable metaphysical void.',
    classicObjection:
      'Narrow retributive blame for the *specific* unforeseen act may still remain impossible.',
    counterReply:
      'True, yet prospective accountability and strict liability close the practical moral and legal gap.',
  },
  {
    id: 'arg-erw-7',
    title: 'Crawford\'s Anti-Immateriality Argument (Atlas of AI)',
    subfield: 'extractivism-environmental-justice',
    proponent: 'Kate Crawford (2021)',
    sourceWork: 'Atlas of AI (Yale University Press)',
    premises: [
      'Public discourse frames AI as abstract software ("the Cloud") detached from physical geography and labor.',
      'In reality, every stage of AI requires finite planetary minerals, massive electricity and freshwater cooling, scraped human expression, and precarious global annotation labor.',
    ],
    conclusion:
      'Therefore, AI ethics cannot be limited to math/alignment alone; it must confront planetary extractivism, labor justice, and concentrated power.',
    classicObjection:
      'AI can also accelerate scientific discovery in clean energy and climate modeling.',
    counterReply:
      'Positive applications do not erase local water, mining, and labor harms, which must be accounted for transparently.',
  },
  {
    id: 'arg-erw-8',
    title: 'Couldry & Mejias\'s Data Colonialism Argument',
    subfield: 'extractivism-environmental-justice',
    proponent: 'Nick Couldry & Ulises Mejias (2019)',
    sourceWork: 'The Costs of Connection',
    premises: [
      'Historical colonialism treated non-European land and resources as unowned "terra nullius" open for extraction.',
      'Contemporary AI platforms treat everyday human social life, speech, and creative commons as free raw material to be captured and monetized privately.',
    ],
    conclusion:
      'Therefore, platform-driven AI represents a new structural phase of data colonialism requiring collective data governance and commons protection.',
    classicObjection:
      'Users receive free digital services in exchange for data.',
    counterReply:
      'Asymmetric terms, network lock-in, and unconsented web scraping negate fair reciprocal exchange.',
  },
  {
    id: 'arg-erw-9',
    title: 'Birch\'s Precautionary Sentience Argument',
    subfield: 'ai-moral-status-digital-minds',
    proponent: 'Jonathan Birch (2024)',
    sourceWork: 'The Edge of Sentience (Oxford University Press)',
    premises: [
      'Under scientific uncertainty at the "edge of sentience," waiting for 100% proof before protecting potential moral patients risks catastrophic moral error.',
      'Conversely, granting full human-equivalent rights to clearly non-sentient systems carries severe social and legal costs.',
    ],
    conclusion:
      'Therefore, governance should use theory-grounded sentience indicators to apply proportionate, low-regret precautions when credible evidence emerges.',
    classicObjection:
      'Skeptics argue any precaution for silicon systems distracts from immediate human harms.',
    counterReply:
      'Proportionate scientific monitoring costs very little today while preventing future mass-scale suffering.',
  },
  {
    id: 'arg-erw-10',
    title: 'Birhane & van Dijk\'s Human-Welfare Priority Argument',
    subfield: 'ai-moral-status-digital-minds',
    proponent: 'Abeba Birhane & Jelle van Dijk (2020)',
    sourceWork: '"Robot Rights? Let\'s Talk about Human Welfare Instead"',
    premises: [
      'Current AI systems are statistical artifacts built by corporations, lacking biological/autopoietic vulnerability or genuine sentience.',
      'Framing machines as rights-bearing persons shifts moral attention away from exploited ghost workers, algorithmic discrimination, and corporate accountability.',
    ],
    conclusion:
      'Therefore, near-term AI ethics must center human welfare and corporate responsibility rather than premature robot rights.',
    classicObjection:
      'Long-termists reply that future agentic architectures might eventually cross into sentience.',
    counterReply:
      'Preparing objective indicators for future systems is compatible with rejecting premature rights for today\'s non-sentient tools.',
  },
  {
    id: 'arg-erw-11',
    title: 'Bryson\'s Anti-Personhood Liability Argument',
    subfield: 'ai-moral-status-digital-minds',
    proponent: 'Joanna Bryson (2010, 2018)',
    sourceWork: '"Robots Should Be Slaves" & "Patiency Is Not a Virtue"',
    premises: [
      'Legal personhood exists to assign rights and enforceable duties within human legal communities.',
      'Non-sentient AI artifacts cannot experience genuine deterrence, remorse, or prison punishment, and lack independent moral standing.',
    ],
    conclusion:
      'Therefore, granting legal personhood to AI systems creates dangerous corporate liability shields and should be rejected.',
    classicObjection:
      'Corporations are also non-sentient legal persons.',
    counterReply:
      'Corporations remain backed by human boards, shareholders, and seizable assets—and even corporate personhood is often abused to shield wrongdoing.',
  },
];
