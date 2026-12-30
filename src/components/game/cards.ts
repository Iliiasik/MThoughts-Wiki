export interface Card {
  head: string;
  headline: string[];
  statistics: Record<string, string>;
  achievements: string[][];
  rewards: string[];
}

const DISTANCE_RECORD = ['Distance record!', 'Beat your personal distance', 'record'];
const MINING_RECORD = ['Mining record!', 'Beat your personal mining', 'record'];
const KILL_RECORD = ['Kill record!', 'Beat your personal mob kill', 'record'];

export const DAY = 'Day 42';
export const MOON = 'Waning Gibbous';

export const CARDS: Card[] = [
  {
    head: 'mock/tima',
    headline: ['Tima became MVP'],
    statistics: { Mined: '412', Walked: '3.2K', Killed: '27', Died: '0', Jumped: '946', Dealt: '684' },
    achievements: [DISTANCE_RECORD, MINING_RECORD, KILL_RECORD],
    rewards: ['Rewards', '+53 experience', 'Well Rested for the MVP'],
  },
  {
    head: 'mock/player',
    headline: ['Since you last', 'slept, you have'],
    statistics: { Mined: '236', Walked: '1.9K', Killed: '9', Died: '1', Jumped: '512', Dealt: '203' },
    achievements: [DISTANCE_RECORD],
    rewards: ['Rewards', '+27 experience', 'Well Rested, level 3'],
  },
];
