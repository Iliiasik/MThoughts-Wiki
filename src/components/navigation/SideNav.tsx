import clsx from 'clsx';
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { PageLink } from '@/components/ui/PageLink';
import { PageName } from '@/components/ui/PageName';
import { removeLanguage } from '@/i18n/languages';
import { useTranslation } from '@/i18n/translation';
import { useTargetPath } from '@/lib/page-transition';
import { findPage, SECTIONS } from '@/navigation';

export function SideNav({ className }: { className?: string }) {
  const { locale } = useTranslation();
  const { pathname } = useLocation();
  const target = useTargetPath();
  const current = findPage(removeLanguage(target)) ?? findPage(removeLanguage(pathname));
  const currentLink = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (current) currentLink.current?.scrollIntoView({ block: 'nearest' });
  }, [current]);

  return (
    <nav className={clsx('flex flex-col gap-10', className)} aria-label={locale.interface.pages} data-clear-sky>
      {SECTIONS.map(({ id, pages }) => (
        <section key={id} className="flex flex-col-reverse justify-end gap-2">
          <h2 className="text-quiet">{locale.sections[id]}</h2>
          <ul>
            {pages.map((page) => (
              <li key={page.slug} ref={page === current ? currentLink : undefined}>
                <PageLink
                  className="frame frame-button aria-[current=page]:frame-page-current block px-4 aria-[current=page]:text-white pointer-coarse:py-4"
                  to={`/${page.slug}`}
                  aria-current={page === current ? 'page' : undefined}
                >
                  <PageName slug={page.slug} />
                </PageLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </nav>
  );
}
