import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const LIMIT = 5 * 1024;
let failed = false;
for (const file of ['dist/index.mjs', 'dist/snowdust.umd.js']) {
  const buf = readFileSync(file);
  const gz = gzipSync(buf, { level: 9 }).length;
  const ok = gz < LIMIT;
  if (!ok) failed = true;
  console.log(`${ok ? '✓' : '✗'} ${file}: ${buf.length} B raw, ${gz} B gzipped (limit ${LIMIT} B)`);
}
if (failed) process.exit(1);
