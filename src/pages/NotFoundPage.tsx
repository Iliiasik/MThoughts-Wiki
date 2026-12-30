import { DocumentHeader } from '@/components/layout/DocumentHeader';
import { PageLink } from '@/components/ui/PageLink';
import { Sprite } from '@/components/ui/Sprite';
import { CONTENT_ID } from '@/site';

export function NotFoundPage() {
  return (
    <div className="fade leaving:fade-out">
      <DocumentHeader />
      <main id={CONTENT_ID} className="grid justify-items-center gap-12 px-10 py-60 text-center">
        <Sprite name="new_moon" scale={5} />
        <h1 className="text-title text-white">Page not found</h1>
        <PageLink className="text-accent underline hover:text-white" to="/">
          Back to the main menu
        </PageLink>
      </main>
    </div>
  );
}
