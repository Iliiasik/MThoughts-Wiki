import type { ReactNode } from 'react';
import { Texture } from '@/components/game/drawing/Texture';
import config from '@/data/config-1.21.1.json';
import { useTranslation } from '@/i18n/translation';
import { Cell, HeaderCell, Paragraph, Row, Table } from './Prose';

type Level = (typeof config.wellRested.levels)['level1'];

const LEVELS = Object.entries(config.wellRested.levels);
const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth'];

function readPhases(level: Level, attribute: string): number[] {
  const found = level.attributes.find(({ id }) => id.endsWith(attribute));
  if (!found) throw new Error(`A default Well Rested level has no ${attribute}`);
  return [found.phase1, found.phase2, found.phase3];
}

function formatPercents(level: Level, attribute: string): string {
  return readPhases(level, attribute)
    .map((value) => Math.round(value * 100))
    .join('/');
}

function LevelTable({ columns, readCells }: { columns: string[]; readCells: (level: Level) => ReactNode[] }) {
  const { level: levelName } = useTranslation().locale.levels;
  return (
    <Table>
      <thead>
        <Row>
          {[levelName, ...columns].map((column) => (
            <HeaderCell key={column}>{column}</HeaderCell>
          ))}
        </Row>
      </thead>
      <tbody>
        {LEVELS.map(([id, level], index) => (
          <Row key={id}>
            <Cell>
              <Texture
                name={`hud/moonlight/wr_${ORDINALS[index]}_level`}
                className="size-9 [--spacing:round(var(--px)*1.5,var(--dot))]"
                alt={`${levelName} ${index + 1}`}
              />
            </Cell>
            {readCells(level).map((cell, column) => (
              <Cell key={columns[column]}>{cell}</Cell>
            ))}
          </Row>
        ))}
      </tbody>
    </Table>
  );
}

export function WellRestedLevels() {
  const { levels: text, values } = useTranslation().locale;
  return (
    <>
      <LevelTable
        columns={[text.length, text.health, text.regeneration]}
        readCells={(level) => [
          values.minutes.replace('{}', String(level.durationMinutes)),
          `+${readPhases(level, 'max_health')[0]}`,
          level.regenBonus,
        ]}
      />
      <Paragraph>{text.hearts}</Paragraph>
      <LevelTable
        columns={[text.speed, text.damage, text.attackSpeed, text.miningSpeed]}
        readCells={(level) => [
          formatPercents(level, 'movement_speed'),
          readPhases(level, 'attack_damage').join('/'),
          formatPercents(level, 'attack_speed'),
          formatPercents(level, 'block_break_speed'),
        ]}
      />
      <Paragraph>{text.noMiningSpeed}</Paragraph>
    </>
  );
}
