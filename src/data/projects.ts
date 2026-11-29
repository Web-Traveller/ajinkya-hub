export interface FallbackAsset {
  name: string;
  sizeLabel: string;
  kind: 'exe' | 'msi' | 'apk' | 'zip' | 'other';
}

export interface Project {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  platform: string;
  repo: string;
  highlights: string[];
  fallbackVersion: string;
  fallbackAssets: FallbackAsset[];
}

export const GITHUB_USER = 'Web-Traveller';

export const projects: Project[] = [
  {
    slug: 'fxjournal',
    name: 'FXJournal',
    shortName: 'FXJournal',
    tagline: 'Institutional Forex trading journal & Prop Firm HUD',
    description:
      'Desktop Forex trading journal and prop firm HUD built for tracking daily drawdown limits, rule compliance, and session execution without cloud lock-in.',
    platform: 'Windows (.exe / .msi)',
    repo: 'Web-Traveller/FxJournal',
    highlights: ['Prop Firm HUD', 'Drawdown Guard', 'Session Analytics'],
    fallbackVersion: 'v0.1.0',
    fallbackAssets: [
      { name: 'FxJournal_0.1.0_x64-setup.exe', sizeLabel: 'Installer', kind: 'exe' },
      { name: 'FxJournal_0.1.0_x64_en-US.msi', sizeLabel: 'MSI Package', kind: 'msi' },
    ],
  },
  {
    slug: 'hammer-pro-journal',
    name: 'Hammer Pro Journal',
    shortName: 'Hammer Journal',
    tagline: 'Desktop trading journal built for Hammer Pro workflows',
    description:
      'Log, review, and analyze your trades locally with fast order import, structured execution notes, and R-multiple performance breakdowns.',
    platform: 'Windows (.exe / .msi)',
    repo: 'Web-Traveller/hammer-pro-journal',
    highlights: ['Order Import', 'R-Multiple Stats', 'Local Storage'],
    fallbackVersion: 'v2.3.4',
    fallbackAssets: [
      { name: 'Hammer.Pro.Journal_2.3.4_x64-setup.exe', sizeLabel: 'Installer', kind: 'exe' },
      { name: 'Hammer.Pro.Journal_2.3.4_x64_en-US.msi', sizeLabel: 'MSI Package', kind: 'msi' },
    ],
  },
  {
    slug: 'ecn-trainer',
    name: 'ECN Execution Trainer',
    shortName: 'ECN Trainer',
    tagline: 'Keyboard-first order routing & ECN execution simulator',
    description:
      'Practice fast, keyboard-first order entry and ECN routing workflows in a realistic desktop simulator designed for active traders.',
    platform: 'Windows (.exe / .msi)',
    repo: 'Web-Traveller/ecn-trainer',
    highlights: ['Hotkeys First', 'ECN Routing', 'Execution Speed'],
    fallbackVersion: 'v2.2.1',
    fallbackAssets: [
      { name: 'ECN.Execution.Trainer_2.2.1_x64-setup.exe', sizeLabel: 'Installer', kind: 'exe' },
      { name: 'ECN.Execution.Trainer_2.2.1_x64-setup.msi'.replace('-setup.msi', '_x64_en-US.msi'), sizeLabel: 'MSI Package', kind: 'msi' },
    ],
  },
];
