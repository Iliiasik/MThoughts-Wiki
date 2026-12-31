import { DropButton } from '@/components/ui/DropButton';
import { useTranslation } from '@/i18n/translation';
import { useDisclosure } from '@/lib/disclosure';
import type { Heading } from '@/lib/documents';
import { ContentsList } from './ContentsList';

interface ContentsMenuProps {
  headings: Heading[];
  current?: string;
}

export function ContentsMenu({ headings, current }: ContentsMenuProps) {
  const { contents } = useTranslation().locale.interface;
  const { isOpen, toggle, close, container } = useDisclosure();

  return (
    <nav
      className="sticky top-(--header) z-5 -mx-10 mb-12 bg-sky px-10 pt-4 desktop:hidden"
      aria-label={contents}
      data-pagefind-ignore
      {...container}
    >
      <DropButton className="py-1" isOpen={isOpen} onClick={toggle}>
        {headings.find(({ id }) => id === current)?.text ?? contents}
      </DropButton>
      {isOpen && (
        <div className="frame frame-card absolute inset-x-10 top-full max-h-[60dvh] overflow-y-auto">
          <ContentsList
            headings={headings}
            current={current}
            rowClassName="px-4 has-aria-[current=true]:bg-white/8 hover:bg-white/18"
            onSelect={close}
          />
        </div>
      )}
    </nav>
  );
}
