// Składa zwiedzanie.js i wpisuje jego skrót do index.html (?v=…). Po tym skrócie strona poznaje, że na serwerze jest nowsza wersja.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const { outputFiles: [js] } = await build({ entryPoints: ['zwiedzanie.src.js'], bundle: true, minify: true, format: 'iife', legalComments: 'eof', outfile: 'zwiedzanie.js', write: false });
const strona = readFileSync('../index.html', 'utf8').replace(/zwiedzanie\.js(\?v=\w+)?"/, 'zwiedzanie.js"');
const v = createHash('sha256').update(js.text).update(strona).digest('hex').slice(0, 8);
writeFileSync('zwiedzanie.js', js.text.replaceAll('@WERSJA@', v));
writeFileSync('../index.html', strona.replace('zwiedzanie.js"', `zwiedzanie.js?v=${v}"`));
console.log('wersja', v);
