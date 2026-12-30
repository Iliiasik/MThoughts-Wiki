import blocks from '@/data/comfort-blocks.json';

function BlockList({ ids }: { ids: string[] }) {
  return (
    <ul className="mb-12 flex flex-wrap gap-2">
      {ids.map((id) => (
        <li key={id} className="frame frame-button max-w-full px-3 text-soft wrap-anywhere">
          {id}
        </li>
      ))}
    </ul>
  );
}

export function Blocks({ category }: { category: keyof typeof blocks }) {
  const { all, since121 } = blocks[category];
  return (
    <>
      <BlockList ids={all} />
      {since121.length > 0 && (
        <>
          <p className="mb-6">Only in Minecraft 1.21 and newer:</p>
          <BlockList ids={since121} />
        </>
      )}
    </>
  );
}
