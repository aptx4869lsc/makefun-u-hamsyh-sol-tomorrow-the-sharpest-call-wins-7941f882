import fs from 'node:fs';
import path from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = '/output';

const line =
  "Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.";

function main(): void {
  const outPath = path.join(outputDir, 'line.txt');
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outPath, line + '\n', 'utf8');
}

main();
// rev 3
