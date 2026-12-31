import { type ComponentProps, useRef } from 'react';
import { useTranslation } from '@/i18n/translation';

function Listing({ children, ...props }: ComponentProps<'pre'>) {
  return (
    <pre {...props} className="code-block frame frame-listing mb-12 overflow-auto px-9 py-7">
      {children}
    </pre>
  );
}

function CopyableCode({ children, ...props }: ComponentProps<'pre'>) {
  const { copy } = useTranslation().locale.interface;
  const code = useRef<HTMLPreElement>(null);

  return (
    <div className="group mb-12 grid max-h-320 overflow-auto border-[length:var(--px)] border-edge bg-dim">
      <pre
        {...props}
        ref={code}
        className="code-block px-10 py-8 [grid-area:1/1] pointer-coarse:[grid-area:2/1] pointer-coarse:pt-4"
      >
        {children}
      </pre>
      <button
        type="button"
        className="frame frame-button active:frame-button-pressed sticky top-4 right-4 cursor-pointer self-start justify-self-end [grid-area:1/1] px-5 text-white opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:mt-4 pointer-coarse:opacity-100"
        onClick={() => navigator.clipboard.writeText(code.current?.textContent ?? '')}
      >
        {copy}
      </button>
    </div>
  );
}

interface CodeBlockProps extends ComponentProps<'pre'> {
  'data-no-copy'?: boolean;
}

export function CodeBlock({ 'data-no-copy': isListing, ...props }: CodeBlockProps) {
  return isListing ? <Listing {...props} /> : <CopyableCode {...props} />;
}
