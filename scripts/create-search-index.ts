import { join } from 'node:path';
import { close, createIndex } from 'pagefind';

export async function createSearchIndex(directory: string): Promise<void> {
  const { index, errors } = await createIndex();
  if (!index) throw new Error(errors.join('\n'));
  const added = await index.addDirectory({ path: directory });
  const written = await index.writeFiles({ outputPath: join(directory, 'pagefind') });
  await close();
  const failed = [...added.errors, ...written.errors];
  if (failed.length > 0) throw new Error(failed.join('\n'));
}
