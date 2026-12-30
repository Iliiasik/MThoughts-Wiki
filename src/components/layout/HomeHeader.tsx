import { Search } from '@/components/search/Search';
import { Sprite } from '@/components/ui/Sprite';
import { ExternalLinks } from './ExternalLinks';

export function HomeHeader() {
  return (
    <header className="relative z-10 overflow-x-clip" data-clear-sky>
      <div className="page-width flex h-(--header) items-center justify-between gap-12 tablet:items-start">
        <h1 className="slide-in [--away:0_calc(var(--px)*-40)] leaving:slide-out desktop:max-wide:max-w-[calc(195*round(down,var(--px)*1.5,var(--dot)))]">
          <Sprite name="wordmark" scale={2} alt="Midnight Thoughts" />
        </h1>
        <div className="fade relative flex h-(--header) leaving:fade-out flex-none items-center gap-12 after:absolute after:top-full after:left-0 after:h-1 after:w-screen after:bg-line max-desktop:hidden">
          <Search className="w-150" isCompact />
          <ExternalLinks className="w-120 justify-between" />
        </div>
      </div>
    </header>
  );
}
