import clsx from 'clsx';
import { useLocation } from 'react-router';
import { PageLink } from '@/components/ui/PageLink';
import { useTargetPath } from '@/lib/page-transition';
import { findPage, SECTIONS } from '@/navigation';

export function SideNav({ className }: { className?: string }) {
  const { pathname } = useLocation();
  const target = useTargetPath();
  const current = findPage(target) ?? findPage(pathname);

  return (
    <nav className={clsx('flex flex-col gap-10', className)} aria-label="Pages" data-clear-sky>
      {SECTIONS.map(({ title, pages }) => (
        <section key={title} className="flex flex-col-reverse justify-end gap-2">
          <h2 className="text-quiet">{title}</h2>
          <ul>
            {pages.map((page) => (
              <li key={page.slug}>
                <PageLink
                  className="frame frame-button hover:frame-button-hover aria-[current=page]:frame-button-active block px-4 aria-[current=page]:text-white pointer-coarse:py-4"
                  to={`/${page.slug}`}
                  aria-current={page === current ? 'page' : undefined}
                >
                  {page.label ?? page.title}
                </PageLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </nav>
  );
}
