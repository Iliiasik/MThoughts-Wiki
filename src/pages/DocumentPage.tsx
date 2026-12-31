import { useLoaderData } from 'react-router';
import { components } from '@/components/content/components';
import { PageTitle } from '@/components/content/PageTitle';
import { ContentsColumn } from '@/components/navigation/ContentsColumn';
import { ContentsMenu } from '@/components/navigation/ContentsMenu';
import { Pager } from '@/components/navigation/Pager';
import type { Document } from '@/lib/documents';
import { useCurrentHeading } from '@/lib/use-current-heading';
import type { Page } from '@/navigation';
import { CONTENT_ID } from '@/site';

export function DocumentPage({ page }: { page: Page }) {
  const { default: Content, headings } = useLoaderData<Document>();
  const current = useCurrentHeading(headings);

  return (
    <>
      <div className="overflow-x-clip border-line max-desktop:-mx-10 max-desktop:px-10 desktop:grid desktop:grid-cols-subgrid desktop:border-x-[length:var(--px)] desktop:[grid-area:1/left-start/auto/right-end]">
        <main
          id={CONTENT_ID}
          className="turn-page mx-auto flex w-full max-w-420 flex-col py-(--gutter) desktop:col-[main]"
          data-clear-sky
        >
          <div className="mb-36" data-pagefind-body>
            <PageTitle page={page} />
            <ContentsMenu headings={headings} current={current} />
            <article>
              <Content components={components} />
            </article>
          </div>
          <Pager page={page} />
        </main>
      </div>
      <ContentsColumn headings={headings} current={current} />
    </>
  );
}
