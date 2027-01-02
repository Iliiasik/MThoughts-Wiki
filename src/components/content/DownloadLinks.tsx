import { Sprite } from '@/components/ui/Sprite';

const PLATFORMS = [
  { name: 'Modrinth', icon: 'icons/modrinth', href: 'https://modrinth.com/mod/midnight-thoughts' },
  {
    name: 'CurseForge',
    icon: 'icons/curseforge',
    href: 'https://www.curseforge.com/minecraft/mc-mods/midnight-thoughts',
  },
];

export function DownloadLinks() {
  return (
    <ul className="mb-9 grid gap-4 tablet:grid-cols-2">
      {PLATFORMS.map(({ name, icon, href }) => (
        <li key={name}>
          <a
            className="frame frame-button touch:active:frame-button-pressed flex items-center gap-6 px-6 py-3 text-white"
            href={href}
          >
            <Sprite name={icon} />
            {name}
          </a>
        </li>
      ))}
    </ul>
  );
}
