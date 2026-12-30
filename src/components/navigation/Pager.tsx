import clsx from 'clsx';
import { PageLink } from '@/components/ui/PageLink';
import { PAGES, type Page } from '@/navigation';

function PagerLink({ page, title, className }: { page: Page; title: string; className?: string }) {
  return (
    <PageLink className={clsx('frame frame-button hover:frame-button-hover px-8 py-4', className)} to={`/${page.slug}`}>
      <span className="block text-soft">{title}</span>
      <span className="text-white">{page.label ?? page.title}</span>
    </PageLink>
  );
}

export function Pager({ page }: { page: Page }) {
  const index = PAGES.indexOf(page);
  const previous = PAGES[index - 1];
  const next = PAGES[index + 1];

  return (
    <nav className="mt-auto grid gap-8 tablet:grid-cols-2" aria-label="Previous and next page">
      {previous && <PagerLink page={previous} title="Previous" />}
      {next && <PagerLink page={next} title="Next" className="text-right tablet:col-start-2" />}
    </nav>
  );
}
