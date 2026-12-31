import { ScrollColumn } from '@/components/layout/ScrollColumn';
import { useTranslation } from '@/i18n/translation';
import type { Heading } from '@/lib/documents';
import { ContentsList } from './ContentsList';

interface ContentsColumnProps {
  headings: Heading[];
  current?: string;
}

export function ContentsColumn({ headings, current }: ContentsColumnProps) {
  const { contents } = useTranslation().locale.interface;
  return (
    <ScrollColumn className="[grid-area:contents]">
      <nav aria-label={contents} data-clear-sky>
        <p className="mb-4 text-quiet">{contents}</p>
        <ContentsList headings={headings} current={current} />
      </nav>
    </ScrollColumn>
  );
}
