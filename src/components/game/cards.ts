import type { Locale } from '@/i18n/translation';

type SummaryText = Locale['game']['summary'];

interface Card {
  head: string;
  mvp?: string;
  statistics: Record<keyof SummaryText['statistics'], number>;
  records: (keyof SummaryText['records'])[];
  experience: number;
  wellRestedLevel: number;
}

export interface CardDescription {
  head: string;
  headline: string;
  day: string;
  statistics: [name: string, value: number][];
  achievements: string[][];
  rewards: string[];
  moon: string;
}

const DAY = 42;

export const CARDS: Card[] = [
  {
    head: 'mock/tima',
    mvp: 'Tima',
    statistics: { mined: 412, walked: 3200, killed: 27, died: 0, jumped: 946, dealt: 684 },
    records: ['distance', 'mining', 'kills'],
    experience: 53,
    wellRestedLevel: 5,
  },
  {
    head: 'mock/player',
    statistics: { mined: 236, walked: 1900, killed: 9, died: 1, jumped: 512, dealt: 203 },
    records: ['distance'],
    experience: 27,
    wellRestedLevel: 3,
  },
];

function fill(template: string, value: string | number): string {
  return template.replace('{}', String(value));
}

export function formatNumber(value: number): string {
  return value < 1000 ? String(value) : `${Math.round(value / 100) / 10}K`;
}

export function describeCard(card: Card, text: SummaryText): CardDescription {
  const names = Object.keys(card.statistics) as (keyof Card['statistics'])[];
  return {
    head: card.head,
    headline: card.mvp ? fill(text.mvpHeadline, card.mvp) : text.ownHeadline,
    day: fill(text.day, DAY),
    statistics: names.map((name) => [text.statistics[name], card.statistics[name]]),
    achievements: card.records.map((record) => [text.records[record].name, text.records[record].text]),
    rewards: [
      text.rewards,
      fill(text.experience, card.experience),
      card.mvp ? text.mvpWellRested : fill(text.wellRested, card.wellRestedLevel),
    ],
    moon: text.moon,
  };
}
