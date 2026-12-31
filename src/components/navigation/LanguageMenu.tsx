import clsx from 'clsx';
import { Link, useLocation } from 'react-router';
import { DropButton } from '@/components/ui/DropButton';
import { addLanguage, LANGUAGES, removeLanguage } from '@/i18n/languages';
import { useTranslation } from '@/i18n/translation';
import { useDisclosure } from '@/lib/disclosure';
import { findPage } from '@/navigation';

export function LanguageMenu({ className }: { className?: string }) {
  const { language, locale } = useTranslation();
  const { isOpen, toggle, close, container } = useDisclosure();
  const path = removeLanguage(useLocation().pathname);
  const translatedPath = findPage(path) ? path : '/';

  return (
    <nav className={clsx('relative', className)} aria-label={locale.interface.language} {...container}>
      <DropButton
        className="text-white"
        isOpen={isOpen}
        aria-label={`${locale.interface.language}: ${language.name}`}
        onClick={toggle}
      >
        {language.name}
      </DropButton>
      {isOpen && (
        <ul className="frame frame-card absolute inset-x-0 top-[calc(100%+var(--px)*4)] z-1 max-h-[calc(100dvh-var(--header)-var(--px)*16)] overflow-y-auto overscroll-contain">
          {LANGUAGES.map((other) => (
            <li key={other.code}>
              <Link
                className="block px-4 py-1 font-sans text-soft hover:bg-white/18 hover:text-white aria-[current=true]:text-accent pointer-coarse:py-4"
                to={addLanguage(translatedPath, other)}
                lang={other.tag}
                hrefLang={other.tag}
                aria-current={other.code === language.code ? 'true' : undefined}
                preventScrollReset
                onClick={close}
              >
                {other.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
