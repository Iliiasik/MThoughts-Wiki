import type { Root } from 'mdast';
import type { ContainerDirective, LeafDirective } from 'mdast-util-directive';
import { visit } from 'unist-util-visit';

export function remarkComponents() {
  return (tree: Root): void => {
    visit(tree, ['containerDirective', 'leafDirective'], (node) => {
      const { name, attributes } = node as ContainerDirective | LeafDirective;
      node.data = { hName: toComponentName(name), hProperties: attributes ?? {} };
    });
    visit(tree, 'textDirective', (node, index, parent) => {
      if (parent && index !== undefined) parent.children[index] = { type: 'text', value: `:${node.name}` };
    });
  };
}

function toComponentName(name: string): string {
  return name.replace(/(^|-)(\w)/g, (_, _dash, letter: string) => letter.toUpperCase());
}
