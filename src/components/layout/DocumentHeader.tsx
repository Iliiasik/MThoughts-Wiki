import { Search } from '@/components/search/Search';
import { PageLink } from '@/components/ui/PageLink';
import { ExternalLinks } from './ExternalLinks';
import { MobileMenu } from './MobileMenu';

export function DocumentHeader() {
  return (
    <header className="divider-b sticky top-0 z-10 bg-sky">
      <div className="page-width page-grid flex h-(--header) items-center gap-10 desktop:grid desktop:gap-0">
        <PageLink className="text-white [grid-area:side]" to="/">
          Home
        </PageLink>
        <Search className="flex-1 [grid-area:main] max-desktop:static" />
        <ExternalLinks className="justify-between [grid-area:contents] max-desktop:hidden" />
        <MobileMenu />
      </div>
    </header>
  );
}
