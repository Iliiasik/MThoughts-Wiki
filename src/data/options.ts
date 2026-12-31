import type { Locale, OptionId } from '@/i18n/translation';
import defaults from './config-1.21.1.json';

type Values = Locale['values'];
type Value = string | number | boolean;

interface Format {
  show: (value: Value, values: Values) => string;
  range?: (values: Values) => string;
  choices?: keyof Locale['choices'];
  fraction?: boolean;
}

export interface Option {
  id: OptionId;
  format: Format;
}

interface DefaultValue {
  value: Value;
  file: string;
}

type Unit = 'percent' | 'seconds' | 'milliseconds' | 'minutes' | 'blocks';

export const SWITCH: Format = { show: (value, values) => (value ? values.on : values.off) };

function createRange(min: Value, max: Value, values: Values): string {
  return values.range.replace('{min}', String(min)).replace('{max}', String(max));
}

function number(min: number, max: number, unit?: Unit, divisor = 1): Format {
  const addUnit = (text: Value, values: Values): string =>
    unit ? values[unit].replace('{}', String(text)) : String(text);
  return {
    show: (value, values) => addUnit(Number(value) / divisor, values),
    range: (values) => addUnit(createRange(min, max, values), values),
  };
}

function seconds(min: number, max: number): Format {
  return number(min, max, 'seconds', 1000);
}

function percent(min: number, max: number): Format {
  return {
    ...number(min, max, 'percent'),
    show: (value, values) => values.percent.replace('{}', String(Math.round(Number(value) * 100))),
    fraction: true,
  };
}

function choice(choices: keyof Locale['choices']): Format {
  return { show: String, choices };
}

const RATIO: Format = {
  show: (value) => Number(value).toFixed(2),
  range: (values) => createRange('0.00', '1.00', values),
  fraction: true,
};
const LIMIT: Format = {
  show: (value, { noLimit }) => (value === 0 ? noLimit : String(value)),
  range: (values) => createRange(0, 1000, values),
};
const SCALE: Format = {
  show: (value, { auto, scale }) => (value === 0 ? auto : scale.replace('{}', String(value))),
  range: (values) =>
    `${values.auto}, ${createRange(values.scale.replace('{}', '1'), values.scale.replace('{}', '4'), values)}`,
};

const FORMATS: Record<OptionId, Format> = {
  'sleepOverlay.enabled': SWITCH,
  'sleepOverlay.minSlideDisplayTimeMs': seconds(1, 60),
  'sleepOverlay.maxSlideDisplayTimeMs': seconds(1, 60),
  'sleepOverlay.fadeInDurationMs': number(0, 1000, 'milliseconds'),
  'sleepOverlay.fadeOutDurationMs': number(0, 1000, 'milliseconds'),
  'sleepOverlay.overlayFadeInMs': number(0, 1000, 'milliseconds'),
  'sleepOverlay.overlayFadeOutMs': number(0, 1000, 'milliseconds'),
  'sleepOverlay.overlayOpacity': percent(0, 100),
  'sleepOverlay.textOpacity': percent(0, 100),
  'sleepOverlay.imageOpacity': percent(0, 100),
  'sleepOverlay.specialSlideChance': percent(0, 100),
  'sleepOverlay.enableStarDust': SWITCH,
  'sleepOverlay.enableNightmareGlow': SWITCH,
  'sleepOverlay.enableSpaceObjects': SWITCH,
  'sleepOverlay.showSlideProgress': SWITCH,
  'sleepOverlay.enableImage': SWITCH,
  'sleepOverlay.userContentReplaces': SWITCH,
  'sleepOverlay.hideChatWhenSleeping': SWITCH,
  'sleepOverlay.hideHudMessagesWhenSleeping': SWITCH,
  'sleepOverlay.textScale': percent(50, 150),
  'sleepOverlay.imageScale': percent(50, 150),
  'wellRested.enabled': SWITCH,
  'scoring.pointsPerDistance100': number(0, 50),
  'scoring.pointsPerBlock': number(0, 50),
  'scoring.pointsPerMob': number(0, 100),
  'scoring.pointsPerJump10': number(0, 50),
  'scoring.penaltyPerDeath': number(0, 500),
  'scoring.mvp.enabled': SWITCH,
  'scoring.mvp.minScoreRequired': number(0, 500),
  'scoring.mvp.wellRestedDurationMinutes': number(1, 1440, 'minutes'),
  'scoring.experience.enabled': SWITCH,
  'scoring.experience.experiencePerPoint': RATIO,
  'scoring.experience.maxExperiencePerSleep': LIMIT,
  'comfort.enabled': SWITCH,
  'comfort.scanRadius': number(0, 8, 'blocks'),
  'comfort.nightmareEnabled': SWITCH,
  'comfort.nightmareThreshold': number(-20, 20),
  'comfort.sleepBlockEnabled': SWITCH,
  'comfort.sleepBlockThreshold': number(-20, 20),
  'comfort.weights.lighting': number(-10, 10),
  'comfort.weights.carpet': number(-10, 10),
  'comfort.weights.furniture': number(-10, 10),
  'comfort.weights.decoration': number(-10, 10),
  'comfort.weights.structure': number(-10, 10),
  'comfort.weights.macabre': number(-10, 10),
  'comfort.weights.hostile': number(-10, 10),
  'comfort.weights.dark': number(-10, 10),
  'server.resetPhantomTimerForNonSleepers': SWITCH,
  'server.suppressVanillaSleepMessages': SWITCH,
  'ui.theme': choice('ui.theme'),
  'ui.showSummary': SWITCH,
  'ui.wellRestedHudPosition': choice('ui.wellRestedHudPosition'),
  'ui.wellRestedHudStyle': choice('ui.wellRestedHudStyle'),
  'ui.hideWellRestedHud': SWITCH,
  'ui.hideSleepingPlayersHud': SWITCH,
  'ui.sleepingPlayersHudPosition': choice('ui.sleepingPlayersHudPosition'),
  'personal.summaryScale': SCALE,
  'personal.showComfortTooltip': SWITCH,
  'integrations.sereneSeasons': SWITCH,
  'integrations.eclipticSeasons': SWITCH,
};

const OPTIONS: Option[] = Object.entries(FORMATS).map(([id, format]) => ({ id: id as OptionId, format }));

function isIn(section: string, id: string): boolean {
  return id.slice(0, id.lastIndexOf('.')) === section;
}

export function findOptions(section: string, only?: string): Option[] {
  const options = OPTIONS.filter(({ id }) => isIn(section, id));
  if (options.length === 0) throw new Error(`src/data/options.ts has no section "${section}"`);
  if (!only) return options;
  return only.split(' ').map((key) => {
    const option = options.find(({ id }) => id === `${section}.${key}`);
    if (!option) throw new Error(`src/data/options.ts has no option ${section}.${key}`);
    return option;
  });
}

export function readDefault({ id, format }: Option): DefaultValue {
  let value: unknown = defaults;
  for (const part of id.split('.')) value = (value as Record<string, unknown>)?.[part];
  if (value === undefined) throw new Error(`The default config has no option ${id}`);
  const file = format.fraction && Number.isInteger(value) ? `${value}.0` : JSON.stringify(value);
  return { value: value as Value, file };
}
