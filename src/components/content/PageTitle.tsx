import { readPageText, useTranslation } from '@/i18n/translation';
import { findBanner } from '@/lib/images';
import type { Page } from '@/navigation';
import { Picture } from './Picture';

export function PageTitle({ page }: { page: Page }) {
  const { title, description } = readPageText(useTranslation().locale, page.slug);
  const banner = findBanner(page.slug);
  const longestWord = Math.max(...title.split(/[\s-]/).map((word) => word.length));
  const fontSize = `min(var(--text-title), (100vw - var(--px) * 40) / ${longestWord} / 0.73)`;
  return (
    <>
      {banner && (
        <div className="mb-16">
          <Picture picture={banner} alt="" />
        </div>
      )}
      <header className="frame frame-card mb-20 px-8 py-6 max-desktop:mb-8 tablet:px-10 tablet:py-8">
        <h1 className="long-words text-title text-white" style={{ fontSize }}>
          {title}
        </h1>
        <p className="mt-4 text-soft">{description}</p>
      </header>
    </>
  );
}
