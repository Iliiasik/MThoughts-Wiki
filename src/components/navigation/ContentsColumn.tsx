import { ScrollColumn } from '@/components/layout/ScrollColumn';
import type { Heading } from '@/lib/documents';
import { ContentsList } from './ContentsList';

interface ContentsColumnProps {
  headings: Heading[];
  current?: string;
}

export function ContentsColumn({ headings, current }: ContentsColumnProps) {
  return (
    <ScrollColumn className="[grid-area:contents]">
      <nav aria-label="On this page" data-clear-sky>
        <p className="mb-4 text-quiet">On this page</p>
        <ContentsList headings={headings} current={current} />
      </nav>
    </ScrollColumn>
  );
}
