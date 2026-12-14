// Boost X entry: the posts on X are the entry; this program copies POSTS.json
// (the list of post addresses) to the output directory and exits 0.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
