import type { ReactNode } from 'react';
import { Sprite } from '@/components/ui/Sprite';
import config from '@/data/config-1.21.1.json';
import { Cell, HeaderCell, Paragraph, Row, Table } from './Prose';

type Level = (typeof config.wellRested.levels)['level1'];

const NUMERALS = ['first', 'second', 'third', 'fourth', 'fifth'];
const LEVELS = Object.values(config.wellRested.levels);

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
  return (
    <Table>
      <thead>
        <Row>
          {['Level', ...columns].map((column) => (
            <HeaderCell key={column}>{column}</HeaderCell>
          ))}
        </Row>
      </thead>
      <tbody>
        {LEVELS.map((level, index) => (
          <Row key={NUMERALS[index]}>
            <Cell>
              <Sprite name={`moonlight_wr_${NUMERALS[index]}_level`} scale={1.5} alt={`Level ${index + 1}`} />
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
  return (
    <>
      <LevelTable
        columns={['Length', 'Health', 'Regeneration']}
        readCells={(level) => [
          `${level.durationMinutes} min`,
          `+${readPhases(level, 'max_health')[0]}`,
          level.regenBonus,
        ]}
      />
      <Paragraph>Two points of health are one heart. The values below are for phases 1, 2 and 3.</Paragraph>
      <LevelTable
        columns={['Speed, %', 'Damage', 'Attack speed, %', 'Mining speed, %']}
        readCells={(level) => [
          formatPercents(level, 'movement_speed'),
          readPhases(level, 'attack_damage').join('/'),
          formatPercents(level, 'attack_speed'),
          formatPercents(level, 'block_break_speed'),
        ]}
      />
      <Paragraph>The mining speed bonus does not exist on 1.20.1.</Paragraph>
    </>
  );
}
