import clsx from 'clsx';
import type { ComponentProps } from 'react';
import { PageLink } from '@/components/ui/PageLink';

const DOCUMENT_LINK = /^\.\/([\w-]+)\.md/;
const RULE =
  "before:h-1 before:min-w-8 before:flex-1 before:bg-rule before:content-[''] after:h-1 after:min-w-8 after:flex-1 after:bg-rule after:content-['']";

export function SectionHeading({ children, ...props }: ComponentProps<'h2'>) {
  return (
    <h2
      className={clsx(
        'mt-24 mb-12 flex items-center gap-6 text-center text-heading text-white long-words first:mt-0 tablet:mt-32 tablet:gap-10',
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
    <h3 className="mt-20 mb-5 font-bold text-white first:mt-0" {...props}>
      {children}
    </h3>
  );
}

export function Paragraph(props: ComponentProps<'p'>) {
  return <p className="mb-9 last:mb-0" {...props} />;
}

export function BulletList(props: ComponentProps<'ul'>) {
  return <ul className="mb-9 space-y-3 pl-11 *:pixel-bullet" {...props} />;
}

export function InlineCode(props: ComponentProps<'code'>) {
  return (
    <code
      className="bg-mark box-decoration-clone py-1 pr-3 pl-4 text-white wrap-anywhere in-[.code-block]:bg-transparent in-[.code-block]:p-0 in-[.code-block]:text-inherit in-[.code-block]:wrap-normal in-[table]:bg-transparent in-[table]:p-0 in-[table]:text-code in-[table]:wrap-normal in-[a]:text-inherit"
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
  const className = 'text-accent hover:text-white touch:active:text-white';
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
      className="border-rule border-b-[length:var(--px)] px-4 py-4 text-left align-bottom font-normal break-keep text-quiet wide:px-6"
      {...props}
    />
  );
}

export function Cell(props: ComponentProps<'td'>) {
  return <td className="px-4 py-5 align-top first:break-keep wide:px-6" {...props} />;
}

export function Row(props: ComponentProps<'tr'>) {
  return <tr className="in-[tbody]:odd:bg-dim/45" {...props} />;
}
