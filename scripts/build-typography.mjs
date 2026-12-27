import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const inputFile = path.join(rootDir, 'src/styles/cjk.scss');
const outputFile = path.join(rootDir, 'assets/css/cjk.css');

const result = sass.compile(inputFile, {
  loadPaths: [path.join(rootDir, 'src/styles'), path.join(rootDir, 'node_modules')],
  style: 'compressed',
  quietDeps: true,
});

fs.mkdirSync(path.dirname(outputFile), { recursive: true });
fs.writeFileSync(outputFile, result.css + '\n', 'utf8');
console.log(`[build:typography] compiled ${path.relative(rootDir, outputFile)} (${result.css.length} bytes)`);
