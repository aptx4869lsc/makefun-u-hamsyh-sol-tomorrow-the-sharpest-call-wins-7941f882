import fs from 'node:fs';
import path from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = '/output';

const line =
  "Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.";

function main(): void {
  const outPath = path.join(outputDir, 'line.txt');
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outPath, line + '\n', 'utf8');
}

main();
