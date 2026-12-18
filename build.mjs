// Builds public/ (index.html + app.js + styles.css) and a single-file preview.
import { build, transform } from 'esbuild';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { siGlovo, siMcdonalds, siKfc, siBurgerking, siStarbucks } from 'simple-icons';
import { createHash } from 'node:crypto';

const previewOut = process.argv[2];

await rm('public', { recursive: true, force: true });
await mkdir('public', { recursive: true });

await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  minify: true,
  format: 'esm',
  target: ['es2020'],
  outfile: 'public/app.js',
  legalComments: 'none',
});

const rawCss = await readFile('src/styles.css', 'utf8');
const { code: css } = await transform(rawCss, { loader: 'css', minify: true });
await writeFile('public/styles.css', css);

const template = (await readFile('src/index.html', 'utf8'))
  .replaceAll('{{GLOVO_PATH}}', siGlovo.path)
  .replaceAll('{{MCD_PATH}}', siMcdonalds.path)
  .replaceAll('{{KFC_PATH}}', siKfc.path)
  .replaceAll('{{BK_PATH}}', siBurgerking.path)
  .replaceAll('{{SBX_PATH}}', siStarbucks.path);

const hash = (f) => createHash('sha1').update(f).digest('hex').slice(0, 10);
const jsHash = hash(await readFile('public/app.js'));
const cssHash = hash(css);
const siteHtml = template
  .replace('<!--HEAD_ASSETS-->', () => `<link rel="stylesheet" href="./styles.css?v=${cssHash}" />`)
  .replace('<!--BODY_ASSETS-->', () => `<script type="module" src="./app.js?v=${jsHash}"></script>`);
await writeFile('public/index.html', siteHtml);

if (previewOut) {
  const js = (await readFile('public/app.js', 'utf8')).replace(/<\/script/gi, '<\\/script');
  const single = template
    .replace('<!--HEAD_ASSETS-->', () => `<style>${css}</style>`)
    .replace('<!--BODY_ASSETS-->', () => `<script type="module">${js}</script>`);
  await writeFile(previewOut, single);
}

const size = (await readFile('public/app.js')).length;
console.log(`built public/ (app.js ${(size / 1024).toFixed(0)} KB)${previewOut ? ' + preview' : ''}`);
