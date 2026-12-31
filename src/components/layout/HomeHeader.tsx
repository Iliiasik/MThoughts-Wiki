import { LanguageMenu } from '@/components/navigation/LanguageMenu';
import { Search } from '@/components/search/Search';
import { Sprite } from '@/components/ui/Sprite';
import { ExternalLinks } from './ExternalLinks';

export function HomeHeader() {
  return (
    <header className="relative z-10 overflow-x-clip" data-clear-sky>
      <div className="page-width flex min-h-(--header) items-center desktop:h-(--header) justify-between gap-12 tablet:items-start">
        <h1 className="slide-in desktop:flex-none [--out:0_calc(-100%-var(--px)*4)] leaving:slide-out desktop:max-wide:max-w-[calc(195*round(down,var(--px)*1.5,var(--dot)))]">
          <Sprite name="wordmark" scale={2} alt="Midnight Thoughts" />
        </h1>
        <div className="fade [--fade:450ms] relative flex h-[calc(var(--header)-var(--px))] leaving:fade-out flex-1 items-center gap-12 after:absolute after:top-full after:left-0 after:h-1 after:w-screen after:bg-line max-desktop:hidden">
          <Search className="flex-1" isCompact />
          <ExternalLinks />
          <LanguageMenu className="w-[9.25em]" />
        </div>
      </div>
    </header>
  );
}
