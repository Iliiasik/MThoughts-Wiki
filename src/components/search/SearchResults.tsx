import { PageLink } from '@/components/ui/PageLink';
import { useTranslation } from '@/i18n/translation';
import type { Hit } from '@/lib/pagefind';

interface SearchHitProps {
  hit: Hit;
  isCompact: boolean;
  onSelect: () => void;
}

function SearchHit({ hit: { page, section, path, excerpt }, isCompact, onSelect }: SearchHitProps) {
  return (
    <PageLink
      className="frame frame-button touch:active:frame-button-pressed block px-4 pt-1 pb-3 text-soft outline-none"
      to={path}
      onClick={onSelect}
    >
      {isCompact ? (
        <>
          <span className="block text-white">{section ?? page}</span>
          {section && <span className="block leading-10 text-quiet">{page}</span>}
        </>
      ) : (
        <>
          <span className="block text-white">{section ? `${page}: ${section}` : page}</span>
          <span
            className="line-clamp-2 wrap-anywhere [&_mark]:bg-transparent [&_mark]:text-accent"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: Pagefind builds the excerpt from the pages of this site
            dangerouslySetInnerHTML={{ __html: excerpt }}
          />
        </>
      )}
    </PageLink>
  );
}

interface SearchResultsProps {
  hits: Hit[];
  isCompact: boolean;
  onSelect: () => void;
}

export function SearchResults({ hits, isCompact, onSelect }: SearchResultsProps) {
  const { nothingFound } = useTranslation().locale.interface;
  if (hits.length === 0) return <p className="px-4">{nothingFound}</p>;
  return hits.map((hit) => <SearchHit key={hit.path} hit={hit} isCompact={isCompact} onSelect={onSelect} />);
}
