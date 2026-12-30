import { type ComponentProps, useRef, useState } from 'react';

const COPIED_MS = 1500;

function Listing({ children, ...props }: ComponentProps<'pre'>) {
  return (
    <pre {...props} className="code-block frame frame-panel mb-12 overflow-auto px-9 py-7">
      {children}
    </pre>
  );
}

function CopyableCode({ children, ...props }: ComponentProps<'pre'>) {
  const code = useRef<HTMLPreElement>(null);
  const [isCopied, setCopied] = useState(false);

  async function copy(): Promise<void> {
    await navigator.clipboard.writeText(code.current?.textContent ?? '');
    setCopied(true);
    setTimeout(() => setCopied(false), COPIED_MS);
  }

  return (
    <div className="group relative mb-12">
      <pre
        {...props}
        ref={code}
        className="code-block max-h-320 overflow-auto border-[length:var(--px)] border-edge bg-dim px-10 py-8"
      >
        {children}
      </pre>
      <button
        type="button"
        className="frame frame-button hover:frame-button-hover absolute top-4 right-10 cursor-pointer px-5 text-white opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100"
        onClick={copy}
      >
        {isCopied ? 'Copied' : 'Copy'}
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
