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
      <main
        id={CONTENT_ID}
        className="mx-auto flex max-w-420 flex-col py-(--gutter) [grid-area:main] desktop:mx-0"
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
      <ContentsColumn headings={headings} current={current} />
    </>
  );
}
