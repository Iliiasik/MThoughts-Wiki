import { findTexture, measureTexture } from './textures';

interface Span {
  from: number;
  size: number;
  start: number;
  length: number;
}

function splitSide(texture: number, target: number, border: number): Span[] {
  if (border === 0) return [{ from: 0, size: texture, start: 0, length: target }];
  return [
    { from: border, size: texture - border * 2, start: border, length: target - border * 2 },
    { from: 0, size: border, start: 0, length: border },
    { from: texture - border, size: border, start: target - border, length: border },
  ];
}

interface NineSliceProps {
  name: string;
  width: number;
  height: number;
  x?: number;
  y?: number;
  sides?: number;
  ends?: number;
}

export function NineSlice({ name, width, height, x = 0, y = 0, sides = 2, ends = 2 }: NineSliceProps) {
  const texture = measureTexture(name);
  if (!texture) return null;
  const columns = splitSide(texture.width, width, sides);
  const rows = splitSide(texture.height, height, ends);
  return rows.flatMap((row) =>
    columns.map((column) => (
      <svg
        key={`${column.from} ${row.from}`}
        x={x + column.start}
        y={y + row.start}
        width={column.length}
        height={row.length}
        viewBox={`${column.from} ${row.from} ${column.size} ${row.size}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <image className="pixelated" href={findTexture(name)} {...texture} />
      </svg>
    )),
  );
}
