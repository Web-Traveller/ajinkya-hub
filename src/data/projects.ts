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
    slug: 'hammer-pro-journal',
    name: 'Hammer Pro Journal',
    shortName: 'Hammer Journal',
    tagline: 'Desktop trading journal built for Hammer Pro workflows',
    description:
      'Log and review trades locally with fast order imports and R-multiple stats.',
    platform: 'Windows (.exe / .msi)',
    repo: 'Web-Traveller/hammer-pro-journal',
    highlights: ['Order Import', 'R-Multiple Stats', '100% Local'],
    fallbackVersion: 'v2.3.7',
    fallbackAssets: [
      { name: 'Hammer.Pro.Journal_2.3.7_x64-setup.exe', sizeLabel: '4.9 MB', kind: 'exe' },
      { name: 'Hammer.Pro.Journal_2.3.7_x64_en-US.msi', sizeLabel: '6.5 MB', kind: 'msi' },
    ],
  },
  {
    slug: 'ecn-trainer',
    name: 'ECN Execution Trainer',
    shortName: 'ECN Trainer',
    tagline: 'Keyboard-first order routing & ECN execution simulator',
    description:
      'Practice rapid hotkey order entry and ECN routing in an offline simulator.',
    platform: 'Windows (.exe / .msi)',
    repo: 'Web-Traveller/ecn-trainer',
    highlights: ['Hotkeys First', 'ECN Routing', 'Practice Mode'],
    fallbackVersion: 'v2.2.1',
    fallbackAssets: [
      { name: 'ECN.Execution.Trainer_2.2.1_x64-setup.exe', sizeLabel: '3.6 MB', kind: 'exe' },
      { name: 'ECN.Execution.Trainer_2.2.1_x64_en-US.msi', sizeLabel: '4.9 MB', kind: 'msi' },
    ],
  },
  {
    slug: 'fxjournal',
    name: 'FXJournal',
    shortName: 'FXJournal',
    tagline: 'Institutional Forex trading journal & Prop Firm HUD',
    description:
      'Track daily drawdown limits, prop firm rules, and session stats offline.',
    platform: 'Windows (.exe / .msi)',
    repo: 'Web-Traveller/FxJournal',
    highlights: ['Prop Firm HUD', 'Drawdown Guard', 'Session Stats'],
    fallbackVersion: 'v0.1.0',
    fallbackAssets: [
      { name: 'FxJournal_0.1.0_x64-setup.exe', sizeLabel: '1.9 MB', kind: 'exe' },
      { name: 'FxJournal_0.1.0_x64_en-US.msi', sizeLabel: '2.8 MB', kind: 'msi' },
    ],
  },
];
