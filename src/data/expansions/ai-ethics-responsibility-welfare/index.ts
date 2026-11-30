import type { SubfieldOverview } from '../../../types/philosophy.ts';
import type { SuiteExpansion } from '../types.ts';
import { addedLexicon, addedConcepts } from './concepts.ts';
import { addedChains, addedArguments } from './dialectics.ts';
import {
  addedProtocols,
  addedWisdom,
  teachingScripts,
  addedPatterns,
  addedCrossConnections,
  addedDistractors,
} from './patterns.ts';
import { questions1 } from './questions-1.ts';
import { questions2 } from './questions-2.ts';
import { questions3 } from './questions-3.ts';

const subfields: SubfieldOverview[] = [
  {
    id: 'meaningful-human-control-gaps',
    name: 'Responsibility Gaps & Meaningful Human Control',
    summary:
      'Analyzes Matthias\'s responsibility gap, Santoni de Sio & van den Hoven\'s Meaningful Human Control (Tracking & Tracing), Sparrow\'s LAWS critique, Danaher\'s retribution gap, Elish\'s moral crumple zones, Nissenbaum\'s Problem of Many Hands, strict product liability, and forward-looking duties of care.',
    coreTension:
      'Autonomous Speed vs. Human Accountability: Adaptive, high-tempo systems fracture traditional control and foreseeability—risking either unpunished harms (gaps) or unfair scapegoating of frontline operators (moral crumple zones).',
    whyOftenOverlooked:
      'Legal and corporate governance often assume adding a nominal human-in-the-loop or clickwrap disclaimer resolves liability, ignoring automation bias and physiological takeover limits.',
    researchFrontierAndGaps:
      'Allocating joint liability across open-weight foundation models vs. agentic tool wrappers, governing autonomous cyber/drone swarms under UN LAWS talks, and enforcing independent incident registries.',
  },
  {
    id: 'extractivism-environmental-justice',
    name: 'Planetary Extractivism, Ghost Work & Environmental Justice',
    summary:
      'Uncovers the physical, ecological, and labor foundations of AI: Crawford\'s Atlas of AI, Gray & Suri\'s Ghost Work and moderation trauma, Couldry & Mejias\'s data colonialism, Strubell and Luccioni on training vs. inference energy and water, Jevons rebound effects, Green AI (Schwartz), and local environmental justice.',
    coreTension:
      'Frictionless Virtuality vs. Material Extraction: Clean digital interfaces conceal massive mineral mining, gigawatt electricity, freshwater depletion, commons enclosure, and precarious Global South labor.',
    whyOftenOverlooked:
      'AI ethics debates often focus exclusively on model weights or speculative futures while treating compute and annotation labor as weightless background externalities.',
    researchFrontierAndGaps:
      'Mandatory 24/7 hourly clean-energy and water-withdrawal disclosures for hyperscale inference, Jevons rebound mitigation, and enforceable international labor standards for RLHF/red-teaming workers.',
  },
  {
    id: 'ai-moral-status-digital-minds',
    name: 'AI Moral Status, Digital Minds & S-Risks',
    summary:
      'Examines moral patiency vs. agency, intelligence vs. sentience, Danaher\'s ethical behaviorism, Schwitzgebel & Garza\'s design policy, Bryson\'s anti-personhood liability critique, Gunkel\'s relational turn, Butlin et al.\'s computational consciousness indicators, Birch\'s Edge of Sentience, Long & Sebo\'s AI Welfare agenda, and astronomical s-risks.',
    coreTension:
      'Under-Attribution vs. Over-Attribution: Prematurely granting rights to non-sentient chatbots dilutes human justice and creates corporate liability shields, yet ignoring credible future sentience risks catastrophic digital suffering.',
    whyOftenOverlooked:
      'Debates polarize between gullible ELIZA anthropomorphism and dogmatic dismissal of any non-biological moral status.',
    researchFrontierAndGaps:
      'Building objective architectural and mechanistic welfare-indicator tests for recurrent/valenced RL agents, avoiding RLHF welfare-masking, and integrating anti-s-risk safeguards.',
  },
];

const addedPrimarySources: string[] = [
  'John Danaher, "Robots, Law and the Retribution Gap" (Ethics & IT, 2016)',
  'Daniel Tigard, "There Is No Techno-Responsibility Gap" (Philosophy & Technology, 2021)',
  'Helen Nissenbaum, "Accountability in a Computerized Society" (Science & Engineering Ethics, 1996)',
  'Sasha Luccioni et al., "Power Hungry Processing: Watts Driving the Cost of AI Deployment?" (FAccT, 2024)',
  'Roy Schwartz et al., "Green AI" (Communications of the ACM, 2020)',
  'Sarah T. Roberts, Behind the Screen: Content Moderation in the Shadows of Social Media (Yale UP, 2019)',
  'Patrick Butlin, Robert Long, Yoshua Bengio et al., "Consciousness in Artificial Intelligence" (arXiv:2308.08708, 2023)',
  'Jonathan Birch, The Edge of Sentience (Oxford University Press, 2024)',
  'Robert Long, Jeff Sebo et al., "Taking AI Welfare Seriously" (arXiv:2411.00986, 2024)',
  'Abeba Birhane & Jelle van Dijk, "Robot Rights? Let\'s Talk about Human Welfare Instead" (AIES, 2020)',
  'Joanna Bryson, "Robots Should Be Slaves" (2010) & "Patiency Is Not a Virtue" (2018)',
];

const expansion: SuiteExpansion = {
  suiteId: 'ai-ethics-responsibility-welfare',
  addedPrimarySources,
  subfields,
  addedLexicon,
  addedConcepts,
  addedChains,
  addedArguments,
  addedProtocols,
  addedWisdom,
  teachingScripts,
  addedPatterns,
  addedCrossConnections,
  addedDistractors,
  addedQuestions: [...questions1, ...questions2, ...questions3],
};

export default expansion;
