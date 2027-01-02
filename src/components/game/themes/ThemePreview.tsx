import type { ReactNode } from 'react';
import { SleepingPlayersHud } from '@/components/game/hud/SleepingPlayersHud';
import { SummaryCard } from '@/components/game/summary/SummaryCard';
import { ComfortTooltip } from '@/components/game/tooltip/ComfortTooltip';
import { useTranslation } from '@/i18n/translation';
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
  const { comfortTooltip, sleepingPlayersHud } = useTranslation().locale.game;
  return (
    <>
      <SummaryCard theme={theme} />
      <div className="grid grid-cols-1 gap-8">
        <Part name={comfortTooltip}>
          <ComfortTooltip theme={theme} found="lighting carpet furniture structure" />
        </Part>
        <Part name={sleepingPlayersHud}>
          <SleepingPlayersHud theme={theme} />
        </Part>
      </div>
    </>
  );
}
