import { DocumentHeader } from '@/components/layout/DocumentHeader';
import { PageLink } from '@/components/ui/PageLink';
import { Sprite } from '@/components/ui/Sprite';
import { useTranslation } from '@/i18n/translation';
import { CONTENT_ID } from '@/site';

export function NotFoundPage() {
  const { notFound, backHome } = useTranslation().locale.interface;
  return (
    <div className="fade leaving:fade-out">
      <DocumentHeader />
      <main id={CONTENT_ID} className="grid justify-items-center gap-12 px-10 py-60 text-center">
        <Sprite name="moon_phases/new_moon" scale={5} />
        <h1 className="text-title text-white">{notFound}</h1>
        <PageLink className="text-accent hover:text-white touch:active:text-white" to="/">
          {backHome}
        </PageLink>
      </main>
    </div>
  );
}
