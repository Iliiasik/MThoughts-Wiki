export interface Page {
  slug: string;
  title: string;
  label?: string;
  description: string;
  icon?: string;
}

export interface Section {
  title: string;
  pages: Page[];
}

export const SECTIONS: Section[] = [
  {
    title: 'Gameplay',
    pages: [
      {
        slug: 'comfort-system',
        title: 'Comfort',
        icon: 'comfort',
        description:
          'The blocks around the bed decide the Well Rested level, bring nightmares or stop the player from sleeping.',
      },
      {
        slug: 'well-rested',
        title: 'Well Rested',
        icon: 'flame',
        description:
          'An effect with five levels and three phases that the player wakes up with after a comfortable night.',
      },
      {
        slug: 'sleep-overlay',
        title: 'Sleep overlay',
        icon: 'waxing_crescent',
        description: 'The moon, the slides and the nightmares the player sees while sleeping.',
      },
      {
        slug: 'player-statistics',
        title: 'Player statistics',
        label: 'Statistics',
        description: 'What each player did since their last sleep, the MVP of the night and experience for the day.',
      },
      {
        slug: 'summary-screen',
        title: 'Summary screen',
        label: 'Summary',
        icon: 'clock',
        description: 'The morning card with the statistics of the day, its rewards and achievements.',
      },
    ],
  },
  {
    title: 'Customization',
    pages: [
      {
        slug: 'themes',
        title: 'Themes',
        description: 'Four looks of the summary screen, the comfort tooltip and the sleeping players HUD.',
      },
      {
        slug: 'custom-facts',
        title: 'Custom slides',
        description: 'Slides for any language and category, written in the config menu or in JSON files.',
      },
      {
        slug: 'custom-achievements',
        title: 'Custom achievements',
        icon: 'achievement',
        description: 'Achievements with conditions on the statistics of the day, shown on the summary card.',
      },
      {
        slug: 'languages',
        title: 'Languages',
        description: 'The 13 languages of the interface and the slides, and how the language of a player is chosen.',
      },
    ],
  },
  {
    title: 'Administration',
    pages: [
      {
        slug: 'config',
        title: 'Config',
        description: 'The config menu, the config file with every option, and the rules for reading it.',
      },
      {
        slug: 'commands',
        title: 'Commands',
        description: 'Reloading files, recreating the config, checking comfort and controlling Well Rested.',
      },
      {
        slug: 'for-servers',
        title: 'For servers',
        label: 'Servers',
        description: 'Installation, settings for all players, phantoms, vanilla messages and the sleeping players HUD.',
      },
      {
        slug: 'compatibility',
        title: 'Compatibility',
        description: 'Loaders, sleep mods, dimensions and supported integrations.',
      },
    ],
  },
  {
    title: 'Developers',
    pages: [
      { slug: 'kubejs', title: 'KubeJS', description: 'Functions and events for KubeJS scripts.' },
      { slug: 'java-api', title: 'Java API', description: 'Events for other mods on Forge, NeoForge and Fabric.' },
      {
        slug: 'creating-a-theme',
        title: 'Creating a theme',
        description: 'The textures and the code that a new theme needs.',
      },
    ],
  },
];

export const PAGES: Page[] = SECTIONS.flatMap(({ pages }) => pages);

export function findPage(path: string): Page | undefined {
  return PAGES.find(({ slug }) => path === `/${slug}`);
}
