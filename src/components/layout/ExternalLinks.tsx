import clsx from 'clsx';
import { useTranslation } from '@/i18n/translation';
import { REPOSITORY } from '@/site';

export function ExternalLinks({ className }: { className?: string }) {
  const { links, issues } = useTranslation().locale.interface;
  return (
    <nav className={clsx('flex items-center gap-6 whitespace-nowrap', className)} aria-label={links}>
      <a className="text-soft hover:text-white touch:active:text-white" href={REPOSITORY}>
        GitHub
      </a>
      <a className="text-soft hover:text-white touch:active:text-white" href={`${REPOSITORY}/issues`}>
        {issues}
      </a>
    </nav>
  );
}
