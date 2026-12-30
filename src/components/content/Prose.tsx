import clsx from 'clsx';
import type { ComponentProps } from 'react';
import { PageLink } from '@/components/ui/PageLink';

const DOCUMENT_LINK = /^\.\/(?:docs\/)?([\w-]+)\.md/;
const RULE =
  "before:h-1 before:min-w-8 before:flex-1 before:bg-rule before:content-[''] after:h-1 after:min-w-8 after:flex-1 after:bg-rule after:content-['']";

export function SectionHeading({ children, ...props }: ComponentProps<'h2'>) {
  return (
    <h2
      className={clsx(
        'mt-24 mb-12 flex items-center gap-10 text-center text-heading text-white first:mt-0 tablet:mt-32',
        RULE,
      )}
      {...props}
    >
      {children}
    </h2>
  );
}

export function SubsectionHeading({ children, ...props }: ComponentProps<'h3'>) {
  return (
    <h3 className="mt-20 mb-5 font-medium text-white first:mt-0" {...props}>
      {children}
    </h3>
  );
}

export function Paragraph(props: ComponentProps<'p'>) {
  return <p className="mb-9 last:mb-0" {...props} />;
}

export function BulletList(props: ComponentProps<'ul'>) {
  return <ul className="mb-9 list-disc space-y-3 pl-11 marker:text-accent" {...props} />;
}

export function InlineCode(props: ComponentProps<'code'>) {
  return (
    <code
      className="bg-mark box-decoration-clone px-3 py-1 text-white wrap-anywhere in-[.code-block]:bg-transparent in-[.code-block]:p-0 in-[.code-block]:text-inherit in-[.code-block]:wrap-normal in-[table]:bg-transparent in-[table]:p-0 in-[table]:text-code in-[table]:wrap-normal"
      {...props}
    />
  );
}

export function SettingName(props: ComponentProps<'strong'>) {
  return (
    <strong
      className="bg-mark box-decoration-clone px-2 py-1 font-normal text-white in-[table]:bg-transparent in-[table]:p-0"
      {...props}
    />
  );
}

export function TextLink({ href = '', children, ...props }: ComponentProps<'a'>) {
  const className =
    'text-accent underline decoration-(length:--px) underline-offset-(length:--link-offset) hover:text-white';
  if (/^https?:/.test(href)) {
    return (
      <a className={className} href={href} {...props}>
        {children}
      </a>
    );
  }
  return (
    <PageLink className={className} to={href.replace(DOCUMENT_LINK, '/$1')} {...props}>
      {children}
    </PageLink>
  );
}

export function Table(props: ComponentProps<'table'>) {
  return (
    <div className="mb-16 overflow-x-auto" data-scroll="table">
      <table className="w-full border-collapse" {...props} />
    </div>
  );
}

export function HeaderCell(props: ComponentProps<'th'>) {
  return (
    <th
      className="border-rule border-b-[length:var(--px)] px-4 py-4 text-left align-bottom font-normal text-quiet wide:px-6"
      {...props}
    />
  );
}

export function Cell(props: ComponentProps<'td'>) {
  return <td className="px-4 py-5 align-top wide:px-6" {...props} />;
}

export function Row(props: ComponentProps<'tr'>) {
  return <tr className="in-[tbody]:odd:bg-dim/45" {...props} />;
}
