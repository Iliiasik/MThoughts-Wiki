import { LanguageMenu } from '@/components/navigation/LanguageMenu';
import { Search } from '@/components/search/Search';
import { PageLink } from '@/components/ui/PageLink';
import { Sprite } from '@/components/ui/Sprite';
import { ExternalLinks } from './ExternalLinks';
import { MobileMenu } from './MobileMenu';

export function DocumentHeader() {
  return (
    <header className="divider-b sticky top-0 z-10 bg-sky">
      <div className="page-width page-grid flex h-[calc(var(--header)-var(--px))] items-center gap-10 desktop:grid desktop:gap-0">
        <PageLink className="flex-none [grid-area:side]" to="/">
          <span className="tablet:hidden">
            <Sprite name="logo/monogram" alt="Midnight Thoughts" />
          </span>
          <span className="max-tablet:hidden">
            <Sprite name="logo/wordmark" scale={0.55} alt="Midnight Thoughts" />
          </span>
        </PageLink>
        <Search className="flex-1 [grid-area:main] max-desktop:static desktop:max-wide:mr-22" />
        <div className="flex items-center gap-6 justify-self-end [grid-area:1/right-start/auto/contents-end] max-desktop:hidden">
          <ExternalLinks />
          <LanguageMenu className="w-[9.25em]" />
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}
