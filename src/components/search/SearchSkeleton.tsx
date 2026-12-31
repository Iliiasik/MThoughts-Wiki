import clsx from 'clsx';

const TITLE_WIDTHS = ['w-2/5', 'w-3/5', 'w-1/3', 'w-1/2'];

function SkeletonLine({ className }: { className: string }) {
  return (
    <span className="flex h-[1lh] items-center">
      <span className={clsx('skeleton h-[0.7em]', className)} />
    </span>
  );
}

export function SearchSkeleton({ isCompact }: { isCompact: boolean }) {
  return TITLE_WIDTHS.map((titleWidth) => (
    <span key={titleWidth} className="frame frame-button pointer-events-none block px-4 pt-1 pb-3" aria-hidden="true">
      <SkeletonLine className={titleWidth} />
      {isCompact ? (
        <span className="block leading-10">
          <SkeletonLine className="w-1/4" />
        </span>
      ) : (
        <>
          <SkeletonLine className="w-full" />
          <SkeletonLine className="w-4/5" />
        </>
      )}
    </span>
  ));
}
