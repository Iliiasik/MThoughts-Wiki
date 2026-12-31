import type { CSSProperties } from 'react';
import { readPageText, useTranslation } from '@/i18n/translation';
import { findBanner, findSprite } from '@/lib/images';
import type { Page } from '@/navigation';
import { Picture } from './Picture';

function PageIcon({ name }: { name: string }) {
  const { src, width, height } = findSprite(name);
  const texel = `max(var(--dot), round(var(--px) * var(--icon-size) / ${Math.max(width, height)}, var(--dot)))`;
  const style: CSSProperties = { width: `calc(${width} * ${texel})` };
  return (
    <img
      className="pixelated row-span-2 h-auto self-center [--icon-size:24] max-tablet:row-span-1 tablet:[--icon-size:44]"
      src={src}
      width={width}
      height={height}
      alt=""
      style={style}
    />
  );
}

export function PageTitle({ page }: { page: Page }) {
  const { title, description } = readPageText(useTranslation().locale, page.slug);
  const banner = findBanner(page.slug);
  const longestWord = Math.max(...title.split(/[\s-]/).map((word) => word.length));
  const fontSize = `min(var(--text-title), (100vw - var(--px) * 70) / ${longestWord} / 0.73)`;
  return (
    <>
      {banner && (
        <div className="mb-16">
          <Picture picture={banner} alt="" />
        </div>
      )}
      <header className="frame frame-card mb-20 grid grid-cols-[auto_1fr] gap-x-6 px-8 py-6 max-desktop:mb-8 tablet:gap-x-12 tablet:px-10 tablet:py-8">
        {page.icon && <PageIcon name={page.icon} />}
        <h1
          className={`long-words self-center text-title text-white ${page.icon ? '' : 'col-span-2'}`}
          style={{ fontSize }}
        >
          {title}
        </h1>
        <p className={`mt-4 text-soft ${page.icon ? 'max-tablet:col-span-2' : 'col-span-2'}`}>{description}</p>
      </header>
    </>
  );
}
