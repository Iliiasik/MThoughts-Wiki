import clsx from 'clsx';
import { Link } from 'react-router';
import type { Heading } from '@/lib/documents';

interface ContentsListProps {
  headings: Heading[];
  current?: string;
  rowClassName?: string;
  onSelect?: () => void;
}

export function ContentsList({ headings, current, rowClassName, onSelect }: ContentsListProps) {
  return (
    <ul>
      {headings.map(({ id, text, depth }) => (
        <li key={id} className={rowClassName}>
          <Link
            className={clsx(
              'block py-2 text-soft hover:text-white aria-[current=true]:text-accent',
              depth === 3 && 'pl-8',
            )}
            to={`#${id}`}
            aria-current={id === current ? 'true' : undefined}
            onClick={onSelect}
          >
            {text}
          </Link>
        </li>
      ))}
    </ul>
  );
}
