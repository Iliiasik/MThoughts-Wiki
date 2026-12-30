import type { ReactNode } from 'react';
import { ComfortTooltip } from './ComfortTooltip';
import { SleepingPlayersHud } from './SleepingPlayersHud';
import { SummaryCard } from './SummaryCard';
import type { Theme } from './themes';

function Part({ name, children }: { name: string; children: ReactNode }) {
  return (
    <figure>
      <figcaption className="mb-6 text-center text-soft">{name}</figcaption>
      {children}
    </figure>
  );
}

export function ThemePreview({ theme }: { theme: Theme }) {
  return (
    <>
      <SummaryCard theme={theme} />
      <div className="grid gap-x-12 gap-y-8 tablet:grid-cols-2">
        <Part name="Comfort tooltip">
          <ComfortTooltip theme={theme} found={['lighting', 'carpet', 'furniture', 'structure']} />
        </Part>
        <Part name="Sleeping players HUD">
          <SleepingPlayersHud theme={theme} />
        </Part>
      </div>
    </>
  );
}
