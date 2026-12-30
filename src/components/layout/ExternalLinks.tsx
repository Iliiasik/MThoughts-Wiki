import clsx from 'clsx';
import { Sprite } from '@/components/ui/Sprite';

const LINKS = [
  { label: 'GitHub', href: 'https://github.com/Iliiasik/MThoughts' },
  { label: 'Issues', href: 'https://github.com/Iliiasik/MThoughts/issues' },
  { label: 'CurseForge', icon: 'curseforge', href: 'https://www.curseforge.com/minecraft/mc-mods/midnight-thoughts' },
  { label: 'Modrinth', icon: 'modrinth', href: 'https://modrinth.com/mod/midnight-thoughts' },
];

export function ExternalLinks({ className }: { className?: string }) {
  return (
    <nav className={clsx('flex items-center gap-6', className)} aria-label="Links">
      {LINKS.map(({ label, icon, href }) =>
        icon ? (
          <a
            key={label}
            className="flex-none opacity-75 transition hover:-translate-y-1 hover:opacity-100 focus-visible:-translate-y-1 focus-visible:opacity-100"
            href={href}
            title={label}
          >
            <Sprite name={icon} alt={label} />
          </a>
        ) : (
          <a key={label} className="text-soft hover:text-white" href={href}>
            {label}
          </a>
        ),
      )}
    </nav>
  );
}
