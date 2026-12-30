import { Sprite } from '@/components/ui/Sprite';

export function Sprites({ items }: { items: Record<string, string> }) {
  return (
    <ul className="my-12 grid grid-cols-4 gap-y-12 tablet:gap-x-4">
      {Object.entries(items).map(([name, label]) => (
        <li key={name} className="grid content-start justify-items-center gap-6 text-center text-soft">
          <Sprite name={name} scale={2} />
          {label}
        </li>
      ))}
    </ul>
  );
}
