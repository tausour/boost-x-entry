// Boost X entry for @ahao (@Tausour1998 on X).
// This entry hands in one quoted post: a Quote of make.fun's floor post,
// carrying make.fun, @makefunai and the play code makefun-peony-highland-tiger.
// The program below only validates POSTS.json and copies it to the output
// directory, so the house can read the post addresses from the repository.
// It prints nothing on success and exits 0; any problem exits 1.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Read and validate the entry's post list before copying it.
// A duplicate address would tie two entries to the same pool post, so
// reject a list that repeats an address.
const postsPath = join(BOT_DIR, 'POSTS.json');
const parsed = JSON.parse(readFileSync(postsPath, 'utf8')) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0 || parsed.posts.length > 4) {
  console.error('POSTS.json must list 1 to 4 post addresses');
  process.exit(1);
}
if (new Set(parsed.posts).size !== parsed.posts.length) {
  console.error('POSTS.json must not repeat a post address');
  process.exit(1);
}
for (const post of parsed.posts) {
  if (typeof post !== 'string' || !/^(https:\/\/)(x\.com|twitter\.com)\/\S+\/status\/\d+$/.test(post)) {
    console.error(`POSTS.json has an invalid post address: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
