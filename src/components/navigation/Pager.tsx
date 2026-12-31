import clsx from 'clsx';
import { PageLink } from '@/components/ui/PageLink';
import { PageName } from '@/components/ui/PageName';
import { useTranslation } from '@/i18n/translation';
import { PAGES, type Page } from '@/navigation';

function PagerLink({ page, title, className }: { page: Page; title: string; className?: string }) {
  return (
    <PageLink
      className={clsx('frame frame-button touch:active:frame-button-pressed px-8 py-4', className)}
      to={`/${page.slug}`}
    >
      <span className="block text-soft">{title}</span>
      <span className="text-white">
        <PageName slug={page.slug} />
      </span>
    </PageLink>
  );
}

export function Pager({ page }: { page: Page }) {
  const { interface: text } = useTranslation().locale;
  const index = PAGES.indexOf(page);
  const previous = PAGES[index - 1];
  const next = PAGES[index + 1];

  return (
    <nav className="mt-auto grid gap-8 tablet:grid-cols-2" aria-label={text.pager}>
      {previous && <PagerLink page={previous} title={text.previous} />}
      {next && <PagerLink page={next} title={text.next} className="text-right tablet:col-start-2" />}
    </nav>
  );
}
