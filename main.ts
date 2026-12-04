import fs from 'node:fs';
import path from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = '/output';

const line =
  "Your grandma's secret ingredient was MSG — your version 'never tastes the same' because you season yours with nostalgia instead of salt.";

function main(): void {
  const outPath = path.join(outputDir, 'line.txt');
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outPath, line + '\n', 'utf8');
}

main();
// revised in build pass 2: tightened output
