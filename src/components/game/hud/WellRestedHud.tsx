import { Texture } from '@/components/game/drawing/Texture';
import { useTranslation } from '@/i18n/translation';

const TIME_LEFT = 0.7;

interface HudProps {
  label: string;
  style: string;
  isMvp?: boolean;
}

function Hud({ label, style, isMvp = false }: HudProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-12 gap-y-3 text-soft">
      {label}
      <span className="ml-auto flex gap-1 [--spacing:calc(var(--texel)*2)]">
        <Texture name={`hud/${style}/${isMvp ? 'mvp' : 'well_rested'}`} className="size-9" />
        {!isMvp && <Texture name={`hud/${style}/wr_third_level`} className="size-9" />}
        <span className="relative">
          <Texture name={`hud/${style}/scale`} className="h-9 w-54" />
          <span
            className="absolute top-2 left-2 h-5 overflow-hidden"
            style={{ width: `calc(var(--spacing) * ${50 * TIME_LEFT})` }}
          >
            <Texture name={`hud/${style}/fill`} className="h-5 w-50" />
          </span>
        </span>
      </span>
    </div>
  );
}

export function WellRestedHud() {
  const { choices, game } = useTranslation().locale;
  return (
    <div className="mb-16 grid justify-center gap-16" data-pagefind-ignore>
      {Object.entries(choices['ui.wellRestedHudStyle']).map(([style, name]) => (
        <figure key={style} className="grid gap-6">
          <figcaption className="text-center text-white">{name}</figcaption>
          <Hud label={game.regularHud} style={style} />
          <Hud label="MVP" style={style} isMvp />
        </figure>
      ))}
    </div>
  );
}
