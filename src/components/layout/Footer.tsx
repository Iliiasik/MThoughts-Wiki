import type { ReactNode } from 'react';
import { useTranslation } from '@/i18n/translation';
import { REPOSITORY } from '@/site';

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="text-soft hover:text-white touch:active:text-white" href={href}>
      {children}
    </a>
  );
}

export function Footer() {
  const { license, trademark, disclaimer, themeCredits } = useTranslation().locale.interface;
  const [before, after] = trademark.split('{}');
  return (
    <footer className="divider-t text-center text-small text-balance text-quiet">
      <div className="page-width pt-10 pb-14">
        <p>
          © 2025 Iliiasik, <FooterLink href={`${REPOSITORY}/blob/1.21.1/LICENSE`}>{license}</FooterLink>
        </p>
        <p>
          {before}
          <FooterLink href="https://www.minecraft.net/">Minecraft</FooterLink>
          {after}
        </p>
        <p>{disclaimer}</p>
        <p>{themeCredits}</p>
      </div>
    </footer>
  );
}
