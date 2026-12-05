// Build de produção: gera a pasta dist/web (é ela que vai para a hospedagem HTTPS)
// e também o arquivo único dist/Julia-e-Paulinho-Cart.html (1 jogador, abre com duplo clique).
import { build } from 'esbuild';
import fs from 'fs';
import { execSync } from 'child_process';

const common = { bundle: true, minify: true, format: 'iife', target: ['es2020', 'safari15'], logLevel: 'warning' };
await build({ ...common, entryPoints: ['src/main.js'], outfile: 'game.js' });
await build({ ...common, entryPoints: ['src/controller/main.js'], outfile: 'controller.js' });

const version = Date.now().toString(36);
const files = ['index.html', 'controller.html', 'styles.css', 'controller.css', 'game.js', 'controller.js', 'manifest.webmanifest',
  ...fs.readdirSync('icons').map((f) => 'icons/' + f)];
const out = 'dist/web';
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out + '/icons', { recursive: true });
for (const f of files) {
  let data = fs.readFileSync(f);
  // força o navegador a buscar o JS/CSS novo a cada versão
  if (f.endsWith('.html')) data = data.toString().replace(/(href|src)="([\w-]+\.(?:css|js))"/g, `$1="$2?v=${version}"`);
  fs.writeFileSync(`${out}/${f}`, data);
}
const cached = ['./', ...files.map((f) => (/\.(css|js)$/.test(f) && f !== 'sw.js' ? `${f}?v=${version}` : f))];
const sw = fs.readFileSync('tools/sw.template.js', 'utf8').replace('__VERSION__', version).replace('__FILES__', JSON.stringify(cached));
fs.writeFileSync(`${out}/sw.js`, sw);
fs.writeFileSync(`${out}/.nojekyll`, '');
console.log('dist/web pronto — versão', version);
// cópia em docs/: o GitHub Pages publica direto da pasta docs da branch main
fs.rmSync('docs', { recursive: true, force: true });
fs.cpSync(out, 'docs', { recursive: true });
execSync('node tools/standalone.mjs', { stdio: 'inherit' });
