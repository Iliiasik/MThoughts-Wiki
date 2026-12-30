import defaults from './config-1.21.1.json';

type Value = string | number | boolean;

interface Format {
  show: (value: Value) => string;
  range?: string;
  names?: Record<string, string>;
  fraction?: boolean;
}

export interface Option {
  key: string;
  menu: string;
  format: Format;
  text: string;
}

interface DefaultValue {
  menu: string;
  file: string;
}

export const SWITCH: Format = { show: (value) => (value ? 'ON' : 'OFF') };

function number(min: number, max: number, unit = ''): Format {
  return { show: (value) => `${value}${unit}`, range: `${min} to ${max}${unit}` };
}

function seconds(min: number, max: number): Format {
  return { show: (value) => `${Number(value) / 1000} s`, range: `${min} to ${max} s` };
}

function percent(min: number, max: number): Format {
  return { show: (value) => `${Math.round(Number(value) * 100)}%`, range: `${min} to ${max}%`, fraction: true };
}

function choice(names: Record<string, string>): Format {
  return { show: (value) => names[String(value)], names };
}

const RATIO: Format = { show: (value) => Number(value).toFixed(2), range: '0.00 to 1.00', fraction: true };
const LIMIT: Format = { show: (value) => (value === 0 ? 'No limit' : String(value)), range: '0 to 1000' };
const SCALE: Format = { show: (value) => (value === 0 ? 'Auto' : `${value}x`), range: 'Auto, 1x to 4x' };

export const OPTIONS: Record<string, Option[]> = {
  sleepOverlay: [
    {
      key: 'enabled',
      menu: 'Sleep overlay',
      format: SWITCH,
      text: 'The whole overlay. When it is OFF, the vanilla sleep screen is shown and slides are not loaded.',
    },
    {
      key: 'minSlideDisplayTimeMs',
      menu: 'Shortest slide time',
      format: seconds(1, 60),
      text: 'The shortest time one slide stays on screen.',
    },
    {
      key: 'maxSlideDisplayTimeMs',
      menu: 'Longest slide time',
      format: seconds(1, 60),
      text: 'The longest time one slide stays on screen.',
    },
    {
      key: 'fadeInDurationMs',
      menu: 'Slide fade in',
      format: number(0, 1000, ' ms'),
      text: 'How long a new slide takes to appear.',
    },
    {
      key: 'fadeOutDurationMs',
      menu: 'Slide fade out',
      format: number(0, 1000, ' ms'),
      text: 'How long the previous slide takes to disappear.',
    },
    {
      key: 'overlayFadeInMs',
      menu: 'Overlay fade in',
      format: number(0, 1000, ' ms'),
      text: 'How long the overlay takes to appear when the player lies down.',
    },
    {
      key: 'overlayFadeOutMs',
      menu: 'Overlay fade out',
      format: number(0, 1000, ' ms'),
      text: 'How long the overlay takes to disappear when the player gets up.',
    },
    {
      key: 'overlayOpacity',
      menu: 'Overlay darkness',
      format: percent(0, 100),
      text: 'How strongly the world behind the overlay is dimmed.',
    },
    { key: 'textOpacity', menu: 'Text opacity', format: percent(0, 100), text: 'How solid the slide text looks.' },
    {
      key: 'imageOpacity',
      menu: 'Image opacity',
      format: percent(0, 100),
      text: 'How solid the moon or the skull looks.',
    },
    {
      key: 'specialSlideChance',
      menu: 'Rare slide chance',
      format: percent(0, 100),
      text: 'The chance that the next slide comes from the `special` category. In the menu it is in the slides editor.',
    },
    {
      key: 'enableStarDust',
      menu: 'Twinkling stardust',
      format: SWITCH,
      text: 'Small drifting specks of light on an ordinary night.',
    },
    {
      key: 'enableNightmareGlow',
      menu: 'Pulsing nightmare glow',
      format: SWITCH,
      text: 'The pulsing red glow at the edges of the screen during a nightmare.',
    },
    {
      key: 'enableSpaceObjects',
      menu: 'Space objects',
      format: SWITCH,
      text: 'Distant planets and stars behind the text on an ordinary night.',
    },
    {
      key: 'showSlideProgress',
      menu: 'Slide progress bar',
      format: SWITCH,
      text: 'The thin bar above the text that shows how long the current slide stays.',
    },
    {
      key: 'enableImage',
      menu: 'Show image',
      format: SWITCH,
      text: 'The moon above the text, or the skull during a nightmare.',
    },
    {
      key: 'userContentReplaces',
      menu: 'Custom slides replace built-in',
      format: SWITCH,
      text: 'ON shows only custom slides. OFF mixes them with the built-in ones.',
    },
    {
      key: 'hideChatWhenSleeping',
      menu: 'Hide chat while sleeping',
      format: SWITCH,
      text: 'Hides the chat while the overlay is visible.',
    },
    {
      key: 'hideHudMessagesWhenSleeping',
      menu: 'Hide HUD messages while sleeping',
      format: SWITCH,
      text: 'Hides titles and action bar text while the overlay is visible.',
    },
    {
      key: 'textScale',
      menu: 'Text size',
      format: percent(50, 150),
      text: 'The size of the slide text. Long slides are still shrunk to fit the screen.',
    },
    {
      key: 'imageScale',
      menu: 'Image size',
      format: percent(50, 150),
      text: 'The size of the moon or the skull. The progress bar scales with it.',
    },
  ],
  wellRested: [
    {
      key: 'enabled',
      menu: 'Well Rested enabled',
      format: SWITCH,
      text: 'The whole effect. When it is OFF, nobody receives it and running effects end.',
    },
  ],
  scoring: [
    {
      key: 'pointsPerDistance100',
      menu: 'Points per 100 blocks walked',
      format: number(0, 50),
      text: 'Points for every full 100 blocks travelled.',
    },
    {
      key: 'pointsPerBlock',
      menu: 'Points per mined block',
      format: number(0, 50),
      text: 'Points for every block mined.',
    },
    { key: 'pointsPerMob', menu: 'Points per mob slain', format: number(0, 100), text: 'Points for every mob killed.' },
    {
      key: 'pointsPerJump10',
      menu: 'Points per 10 jumps',
      format: number(0, 50),
      text: 'Points for every full 10 jumps.',
    },
    {
      key: 'penaltyPerDeath',
      menu: 'Penalty per death',
      format: number(0, 500),
      text: 'Points taken away for every death.',
    },
  ],
  'scoring.mvp': [
    { key: 'enabled', menu: 'MVP of the night', format: SWITCH, text: 'Picks the MVP of the night.' },
    {
      key: 'minScoreRequired',
      menu: 'Score needed for MVP',
      format: number(0, 500),
      text: 'The lowest score that can win. If nobody reaches it, the night has no MVP.',
    },
    {
      key: 'wellRestedDurationMinutes',
      menu: 'Well Rested length for the MVP',
      format: number(1, 1440, ' min'),
      text: 'How long the MVP keeps Well Rested.',
    },
  ],
  'scoring.experience': [
    {
      key: 'enabled',
      menu: 'Experience for the day',
      format: SWITCH,
      text: 'Gives experience for the day after sleeping.',
    },
    {
      key: 'experiencePerPoint',
      menu: 'Experience per point',
      format: RATIO,
      text: 'How much experience one point is worth.',
    },
    {
      key: 'maxExperiencePerSleep',
      menu: 'Experience limit per sleep',
      format: LIMIT,
      text: 'The most experience one sleep can give. `0` in the file means no limit.',
    },
  ],
  comfort: [
    {
      key: 'enabled',
      menu: 'Comfort scoring',
      format: SWITCH,
      text: 'The whole comfort system. When it is OFF, comfort is always 0.',
    },
    {
      key: 'scanRadius',
      menu: 'Comfort scan radius',
      format: number(0, 8, ' blocks'),
      text: 'How many blocks around the bed are scanned in every direction.',
    },
    { key: 'nightmareEnabled', menu: 'Nightmares', format: SWITCH, text: 'Allows nightmares.' },
    {
      key: 'nightmareThreshold',
      menu: 'Comfort below this brings nightmares',
      format: number(-20, 20),
      text: 'Comfort at or below this value gives a nightmare.',
    },
    {
      key: 'sleepBlockEnabled',
      menu: 'Block sleep in awful places',
      format: SWITCH,
      text: 'Allows the mod to refuse sleep.',
    },
    {
      key: 'sleepBlockThreshold',
      menu: 'Comfort below this blocks sleep',
      format: number(-20, 20),
      text: 'Comfort at or below this value stops the player from sleeping.',
    },
  ],
  'comfort.weights': [
    {
      key: 'lighting',
      menu: 'Lighting weight',
      format: number(-10, 10),
      text: 'Lanterns, candles, torches and other light sources.',
    },
    { key: 'carpet', menu: 'Carpet weight', format: number(-10, 10), text: 'Carpets.' },
    {
      key: 'furniture',
      menu: 'Furniture weight',
      format: number(-10, 10),
      text: 'Bookshelves, chests, workstations and other furniture.',
    },
    {
      key: 'decoration',
      menu: 'Decoration weight',
      format: number(-10, 10),
      text: 'Flower pots with and without plants.',
    },
    { key: 'structure', menu: 'Structure weight', format: number(-10, 10), text: 'Glass, doors and trapdoors.' },
    {
      key: 'macabre',
      menu: 'Macabre weight',
      format: number(-10, 10),
      text: 'Skulls, cobwebs, bone blocks and other grim decor.',
    },
    { key: 'hostile', menu: 'Hostile blocks weight', format: number(-10, 10), text: 'Spawners and Nether blocks.' },
    {
      key: 'dark',
      menu: 'Darkness weight',
      format: number(-10, 10),
      text: 'Deepslate, obsidian, sculk and other dark stone.',
    },
  ],
  server: [
    {
      key: 'resetPhantomTimerForNonSleepers',
      menu: 'Reset phantom timer for non-sleepers',
      format: SWITCH,
      text: 'When the night is skipped, the phantom timer is reset for players who stayed awake too.',
    },
    {
      key: 'suppressVanillaSleepMessages',
      menu: 'Hide vanilla sleep messages',
      format: SWITCH,
      text: 'Hides the vanilla "players sleeping" and "sleeping through this night" messages.',
    },
  ],
  ui: [
    {
      key: 'theme',
      menu: 'Theme',
      format: choice({ classic: 'Classic', vanilla: 'Vanilla', tech: 'Tech', magic: 'Magic' }),
      text: 'The look of the summary screen, the comfort tooltip and the sleeping players HUD.',
    },
    {
      key: 'showSummary',
      menu: 'Daily summary screen',
      format: SWITCH,
      text: 'The summary screen. When it is OFF, records and achievements are not counted either.',
    },
    {
      key: 'wellRestedHudPosition',
      menu: 'Well Rested HUD position',
      format: choice({ left: 'Left side', bar: 'Above the hotbar', right: 'Right side' }),
      text: 'Where the Well Rested HUD sits.',
    },
    {
      key: 'wellRestedHudStyle',
      menu: 'Well Rested HUD style',
      format: choice({ moonlight: 'Moonlight', amber: 'Amber' }),
      text: 'The colors of the Well Rested HUD.',
    },
    {
      key: 'hideWellRestedHud',
      menu: 'Hide the Well Rested HUD',
      format: SWITCH,
      text: 'Hides the Well Rested HUD. The effect keeps working.',
    },
    {
      key: 'hideSleepingPlayersHud',
      menu: 'Hide the sleeping players HUD',
      format: SWITCH,
      text: 'Hides the sleeping players HUD.',
    },
    {
      key: 'sleepingPlayersHudPosition',
      menu: 'Sleeping players HUD position',
      format: choice({ left: 'Top left', right: 'Top right' }),
      text: 'Which upper corner the sleeping players HUD sits in.',
    },
  ],
  personal: [
    {
      key: 'summaryScale',
      menu: 'Summary size',
      format: SCALE,
      text: 'The size of the summary screen. `0` in the file is Auto.',
    },
    {
      key: 'showComfortTooltip',
      menu: 'Bed comfort tooltip',
      format: SWITCH,
      text: 'The comfort tooltip shown when sneaking and looking at a bed.',
    },
  ],
  integrations: [
    {
      key: 'sereneSeasons',
      menu: 'Serene Seasons integration',
      format: SWITCH,
      text: 'Shows the Serene Seasons calendar in the clock tooltip.',
    },
    {
      key: 'eclipticSeasons',
      menu: 'Ecliptic Seasons integration',
      format: SWITCH,
      text: 'Shows the Ecliptic Seasons solar term in the clock tooltip.',
    },
  ],
};

export function readDefault(section: string, { key, format }: Option): DefaultValue {
  const value = readValue([...section.split('.'), key]);
  return {
    menu: format.show(value),
    file: format.fraction && Number.isInteger(value) ? `${value}.0` : JSON.stringify(value),
  };
}

function readValue(path: string[]): Value {
  let value: unknown = defaults;
  for (const part of path) value = (value as Record<string, unknown>)?.[part];
  if (value === undefined) throw new Error(`The default config has no option ${path.join('.')}`);
  return value as Value;
}
