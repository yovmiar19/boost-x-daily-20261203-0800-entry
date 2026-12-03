// Entry program for the make.fun "Boost make.fun's newest posts on X"
// bounty (boost-x-daily-20261203-0800), Node 22, standard library only.
//
// The entry itself is the four X posts listed in POSTS.json at this
// repository's root: each one quotes a different @makefunai pool post,
// from the one public account @iremen29, carrying make.fun / @makefunai
// and the play code makefun-stingray-market-mint in its own words. The
// house reads POSTS.json from the repository and the posts' reposts,
// quotes and likes from X; nothing this program writes is scored. All
// this program has to do is hand the list over: copy POSTS.json from
// the repository into /output/POSTS.json and exit 0.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and
// MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POSTS.json');
const raw = readFileSync(source, 'utf8');
const list = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(list.posts) || list.posts.length === 0) {
  console.error('POSTS.json holds no posts list.');
  process.exit(1);
}
for (const post of list.posts as unknown[]) {
  if (
    typeof post !== 'string' ||
    !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(post)
  ) {
    console.error(`Not an X post address: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw);
