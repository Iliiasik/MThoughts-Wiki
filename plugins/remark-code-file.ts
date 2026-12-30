import { readFileSync } from 'node:fs';
import type { Code, Root } from 'mdast';
import { visit } from 'unist-util-visit';

const FILE = /^file=(\S+)$/;

export function remarkCodeFile() {
  return (tree: Root): void => {
    visit(tree, 'code', (block: Code) => {
      const path = block.meta?.match(FILE)?.[1];
      if (!path) return;
      block.value = readFileSync(path, 'utf8').trimEnd();
      block.meta = null;
    });
  };
}
