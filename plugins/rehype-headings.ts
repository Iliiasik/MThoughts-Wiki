import { valueToEstree } from 'estree-util-value-to-estree';
import type { Element, Root } from 'hast';
import { toString as readText } from 'hast-util-to-string';
import type { MdxjsEsm } from 'mdast-util-mdx';
import { visit } from 'unist-util-visit';

const COMBINING_DOT = '\u0307';
const DEPTHS: Record<string, number> = { h2: 2, h3: 3 };

interface Heading {
  id: string;
  text: string;
  depth: number;
}

export function rehypeHeadings() {
  return (tree: Root): void => {
    const headings: Heading[] = [];
    visit(tree, 'element', (node: Element) => {
      const depth = DEPTHS[node.tagName];
      if (!depth) return;
      const id = String(node.properties.id).replaceAll(COMBINING_DOT, '');
      node.properties.id = id;
      headings.push({ id, text: readText(node), depth });
    });
    tree.children.unshift(createExport('headings', headings));
  };
}

function createExport(name: string, value: unknown): MdxjsEsm {
  return {
    type: 'mdxjsEsm',
    value: '',
    data: {
      estree: {
        type: 'Program',
        sourceType: 'module',
        body: [
          {
            type: 'ExportNamedDeclaration',
            specifiers: [],
            attributes: [],
            declaration: {
              type: 'VariableDeclaration',
              kind: 'const',
              declarations: [
                { type: 'VariableDeclarator', id: { type: 'Identifier', name }, init: valueToEstree(value) },
              ],
            },
          },
        ],
      },
    },
  };
}
