import { Texture } from './Texture';

const STYLES = { moonlight: 'Moonlight', amber: 'Amber' };
const TIME_LEFT = 0.7;

function Hud({ style, isMvp = false }: { style: string; isMvp?: boolean }) {
  return (
    <span className="flex gap-1">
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
  );
}

export function WellRestedHud() {
  return (
    <div className="mb-16 grid gap-x-24 gap-y-12 tablet:grid-cols-2" data-pagefind-ignore>
      {Object.entries(STYLES).map(([style, name]) => (
        <figure key={style} className="grid content-start gap-8">
          <figcaption className="text-soft">{name}</figcaption>
          <div
            className="grid gap-8 [--spacing:calc(var(--texel)*2)]"
            role="img"
            aria-label={`${name}: level 3 and the MVP`}
          >
            <Hud style={style} />
            <Hud style={style} isMvp />
          </div>
        </figure>
      ))}
    </div>
  );
}
