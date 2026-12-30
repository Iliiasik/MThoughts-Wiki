import clsx from 'clsx';
import type { CSSProperties } from 'react';
import { components } from '@/components/content/components';
import { ExternalLinks } from '@/components/layout/ExternalLinks';
import { Footer } from '@/components/layout/Footer';
import { HomeHeader } from '@/components/layout/HomeHeader';
import { Search } from '@/components/search/Search';
import { PageLink } from '@/components/ui/PageLink';
import Content from '@/content/home.mdx';
import { SECTIONS, type Section } from '@/navigation';
import { CONTENT_ID } from '@/site';

const LONGEST_SECTION = Math.max(...SECTIONS.map(({ pages }) => pages.length));
const TO_LEFT = '[--away:calc(var(--px)*-60)_0]';
const TO_RIGHT = '[--away:calc(var(--px)*60)_0]';
const PLACES = [
  `tablet:[grid-area:1/1/3] ${TO_LEFT}`,
  `tablet:[grid-area:1/2] ${TO_RIGHT}`,
  `tablet:[grid-area:2/2/4] ${TO_RIGHT}`,
  `tablet:[grid-area:3/1] ${TO_LEFT}`,
];

function queue(place: number): CSSProperties {
  return { '--place': place, '--places-after': LONGEST_SECTION - place } as CSSProperties;
}

function MenuSection({ section, index }: { section: Section; index: number }) {
  const isRight = index % 2 === 1;
  return (
    <section className={PLACES[index]}>
      <h2
        className={clsx(
          "slide-in leaving:slide-out mb-4 flex items-center gap-8 text-white uppercase after:h-1 after:flex-1 after:bg-rule after:content-['']",
          isRight && 'flex-row-reverse',
        )}
        style={queue(0)}
      >
        {section.title}
      </h2>
      <ul className="grid gap-2">
        {section.pages.map(({ slug, title, label = title }, order) => (
          <li key={slug} className="slide-in leaving:slide-out" style={queue(order + 1)}>
            <PageLink
              className={clsx(
                'frame frame-button hover:frame-button-hover focus-visible:frame-button-hover block px-6 py-2 text-white pointer-coarse:py-6',
                isRight && 'text-right',
              )}
              to={`/${slug}`}
            >
              {label}
            </PageLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <HomeHeader />
      <div className="page-width overflow-x-clip">
        <div className="fade leaving:fade-out relative z-1 mt-8 grid gap-8 desktop:hidden">
          <Search />
          <ExternalLinks className="gap-12" />
        </div>
        <nav
          className="grid gap-x-24 gap-y-16 pt-16 tablet:grid-cols-2 tablet:gap-y-20 tablet:pt-20"
          aria-label="Pages"
          data-clear-sky
        >
          {SECTIONS.map((section, index) => (
            <MenuSection key={section.title} section={section} index={index} />
          ))}
        </nav>
      </div>
      <main id={CONTENT_ID} className="fade leaving:fade-out page-width pt-32 pb-48">
        <article className="mx-auto max-w-420" data-clear-sky>
          <Content components={components} />
        </article>
      </main>
      <div className="fade leaving:fade-out">
        <Footer />
      </div>
    </>
  );
}
