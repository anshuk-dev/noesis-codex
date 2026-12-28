import type { ThemeId, TypographySettings, UxArchitectureId } from '../utils/storage';

export type CodexId = 'sophos' | 'bodhi' | 'noesis' | 'booklist';

export interface CodexPortalEntry {
  id: CodexId;
  name: string;
  shortName: string;
  tagline: string;
  coverage: string;
  url: string;
  repoUrl: string;
}

export interface CompanionLibraryEntry {
  id: string;
  name: string;
  shortName: string;
  access: 'Cloudflare App' | 'Passcode Portal' | 'Public App' | 'Private Reader';
  coverage: string;
  tagline: string;
  url: string;
  repoUrl?: string;
}

export const CODEX_HUB_URL = 'https://codex-one.pages.dev/';

export const CODEX_NETWORK: CodexPortalEntry[] = [
  {
    id: 'sophos',
    name: 'Sophos Codex',
    shortName: 'Sophos',
    tagline: 'Western, Political, Moral, Aesthetics, Continental & Indian Philosophy',
    coverage: '23 Suites · 5,750 Qs',
    url: 'https://codex-one.pages.dev/sophos/',
    repoUrl: 'https://github.com/anshuk-dev/sophos-codex',
  },
  {
    id: 'bodhi',
    name: 'Bodhi Codex',
    shortName: 'Bodhi',
    tagline: 'Early Buddhism, Abhidhamma, Madhyamaka, Yogacara, Pramana & Zen',
    coverage: '23 Suites · 5,750 Qs',
    url: 'https://codex-one.pages.dev/bodhi/',
    repoUrl: 'https://github.com/anshuk-dev/bodhi-codex',
  },
  {
    id: 'noesis',
    name: 'Noesis Codex',
    shortName: 'Noesis',
    tagline: 'Philosophy of Mind, CogSci, Neurophilosophy, AI, Science, Explainability & XAI',
    coverage: '18 Suites · 5,400 Qs',
    url: 'https://codex-one.pages.dev/noesis/',
    repoUrl: 'https://github.com/anshuk-dev/noesis-codex',
  },
  {
    id: 'booklist',
    name: 'Master Booklist',
    shortName: 'Books',
    tagline: 'Unified Neuroscience (EN/HI), Mind, AI, Western & Buddhist Primary Canon',
    coverage: '809 Works · 93 OA',
    url: 'https://codex-one.pages.dev/books/',
    repoUrl: 'https://github.com/anshuk-dev/codex-booklist',
  },
];

export const COMPANION_LIBRARIES: CompanionLibraryEntry[] = [
  {
    id: 'neuro-study',
    name: 'Neuro Study Library',
    shortName: 'Neuro EN/HI',
    access: 'Cloudflare App',
    coverage: '7 Bilingual Texts',
    tagline: 'Bilingual English/Hindi neuroscience reader (Craver, Clark, Bennett & Hacker, Churchland, Metzinger, Gouveia, Bechtel & Huang)',
    url: 'https://codex-one.pages.dev/neuro/',
    repoUrl: 'https://github.com/anshuk-dev/neuro-study-library',
  },
  {
    id: 'books-reader',
    name: 'Primary Books Reader',
    shortName: 'Books Reader',
    access: 'Passcode Portal',
    coverage: '382 Monographs',
    tagline: 'Online Aetheria PDF Reader via auto-synced Cloudflare Tunnel (Passcode protected)',
    url: 'https://codex-one.pages.dev/books/reader.html',
    repoUrl: 'https://github.com/anshuk-dev/books-reader',
  },
  {
    id: 'abhidhamma-reader',
    name: 'Abhidhamma Reader',
    shortName: 'Abhidhamma',
    access: 'Public App',
    coverage: '7 Pitaka Treatises',
    tagline: 'Canonical Abhidhamma Reader covering Dhammasangani through Patthana Conditional Relations',
    url: 'https://codex-one.pages.dev/abhidhamma/',
    repoUrl: 'https://github.com/anshuk-dev/abhidhamma-reader',
  },
  {
    id: 'tipitaka-app',
    name: 'Tipitaka App',
    shortName: 'Tipitaka',
    access: 'Public App',
    coverage: 'Pali Canon',
    tagline: 'Complete Vinaya, Sutta & Abhidhamma Pali Canon reader',
    url: 'https://codex-one.pages.dev/tipitaka/',
  },
  {
    id: 'philosophy-qbank',
    name: 'Philosophy Q-Bank',
    shortName: 'Phil Q-Bank',
    access: 'Public App',
    coverage: 'Rapid Recall',
    tagline: 'Fast interview & revision bank for general philosophy canons',
    url: 'https://codex-one.pages.dev/phil-q/',
    repoUrl: 'https://github.com/anshuk-dev/philosophy-question-bank',
  },
  {
    id: 'mind-neuro-qbank',
    name: 'Mind, Neuro & AI Q-Bank',
    shortName: 'Mind/AI Q-Bank',
    access: 'Public App',
    coverage: 'Rapid Recall',
    tagline: 'Fast interview & revision bank for Philosophy of Mind, Neuroscience & AI',
    url: 'https://codex-one.pages.dev/mind-q/',
    repoUrl: 'https://github.com/anshuk-dev/philosophy-mind-neuro-ai-bank',
  },
];

export function buildCodexHref(
  entry: CodexPortalEntry,
  theme: ThemeId,
  typography: TypographySettings,
  ux?: UxArchitectureId,
): string {
  const params = new URLSearchParams({
    theme,
    width: typography.layoutWidth,
    measure: typography.measure,
  });
  if (ux) {
    params.set('ux', ux);
  }
  return `${entry.url}?${params.toString()}`;
}
