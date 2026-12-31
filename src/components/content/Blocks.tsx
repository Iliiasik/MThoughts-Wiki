import { type CSSProperties, Fragment } from 'react';
import blocks from '@/data/comfort-blocks.json';
import { useTranslation } from '@/i18n/translation';

function BlockGroups({ groups }: { groups: string[][] }) {
  return (
    <div className="mb-12 flex flex-col gap-8">
      {groups.map((ids) => (
        <ul key={ids[0]} className="block-grid gap-2">
          {ids.map((id) => (
            <li key={id} className="frame frame-label px-3 text-soft wrap-anywhere">
              {id.split(/(?<=_)/).map((word) => (
                <Fragment key={word}>
                  {word}
                  <wbr />
                </Fragment>
              ))}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function Blocks({ category }: { category: keyof typeof blocks }) {
  const { newBlocks } = useTranslation().locale.game;
  const { all, since121 } = blocks[category];
  const longest = Math.max(...[...all, ...since121].flat().map((id) => id.length));
  return (
    <div style={{ '--letters': longest } as CSSProperties}>
      <BlockGroups groups={all} />
      {since121.length > 0 && (
        <>
          <p className="mb-6">{newBlocks}</p>
          <BlockGroups groups={since121} />
        </>
      )}
    </div>
  );
}
