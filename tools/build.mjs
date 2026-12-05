// Build de produção: gera a pasta dist/web (é ela que vai para a hospedagem HTTPS)
// e também o arquivo único dist/Paulinho-e-Julia-KART.html (1 jogador, abre com duplo clique).
import { build } from 'esbuild';
import fs from 'fs';
import { execSync } from 'child_process';

const common = { bundle: true, minify: true, format: 'iife', target: ['es2020', 'safari15'], logLevel: 'warning' };
await build({ ...common, entryPoints: ['src/main.js'], outfile: 'game.js' });
await build({ ...common, entryPoints: ['src/controller/main.js'], outfile: 'controller.js' });

const version = Date.now().toString(36);
const files = ['index.html', 'controller.html', 'styles.css', 'controller.css', 'game.js', 'controller.js', 'manifest.webmanifest',
  ...fs.readdirSync('icons').map((f) => 'icons/' + f), ...fs.readdirSync('assets').map((f) => 'assets/' + f)];
const out = 'dist/web';
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out + '/icons', { recursive: true });
fs.mkdirSync(out + '/assets', { recursive: true });
for (const f of files) {
  let data = fs.readFileSync(f);
  // força o navegador a buscar o JS/CSS novo a cada versão
  if (f.endsWith('.html')) data = data.toString().replace(/(href|src)="([\w-]+\.(?:css|js))"/g, `$1="$2?v=${version}"`);
  fs.writeFileSync(`${out}/${f}`, data);
}
// game.js é grande (~770 KB): alguns servidores gratuitos falham ao entregar arquivos assim.
// Ele é dividido em pedaços de ~120 KB, baixados em paralelo e juntados no celular.
const big = fs.readFileSync('game.js', 'utf8');
const CHUNK = 120 * 1024;
const parts = [];
fs.mkdirSync(`${out}/js`, { recursive: true });
for (let i = 0; i < big.length;) {
  let j = Math.min(big.length, i + CHUNK);
  const c = big.charCodeAt(j - 1);
  if (c >= 0xd800 && c <= 0xdbff) j++; // não corta um emoji (par de surrogates) ao meio
  const name = `js/game.${parts.length}.js`;
  parts.push(name);
  fs.writeFileSync(`${out}/${name}`, big.slice(i, j));
  i = j;
}
fs.rmSync(`${out}/game.js`);
const loader = `<script>
(function () {
  var parts = ${JSON.stringify(parts.map((p) => p + '?v=' + version))};
  function get(u, tries) {
    return fetch(u).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status + ' em ' + u); return r.text(); })
      .catch(function (e) { if (tries > 0) return new Promise(function (ok) { setTimeout(ok, 800); }).then(function () { return get(u, tries - 1); }); throw e; });
  }
  Promise.all(parts.map(function (u) { return get(u, 3); })).then(function (txt) {
    var s = document.createElement('script');
    s.src = URL.createObjectURL(new Blob([txt.join('')], { type: 'text/javascript' }));
    document.body.appendChild(s);
  }).catch(function (e) { window.dispatchEvent(new ErrorEvent('error', { message: 'falha ao baixar o jogo: ' + e.message })); });
})();
</script>`;
// controller.html vira um arquivo único (CSS e JS embutidos): abre mesmo se a hospedagem falhar em algum arquivo
{
  let ch = fs.readFileSync(`${out}/controller.html`, 'utf8');
  const css = fs.readFileSync('controller.css', 'utf8');
  const cjs = fs.readFileSync('controller.js', 'utf8').replace(/<\/script/gi, '<\\/script');
  ch = ch.replace(/<link rel="stylesheet" href="controller\.css[^"]*">/, () => `<style>\n${css}\n</style>`)
    .replace(/<script src="controller\.js[^"]*"><\/script>/, () => `<script>\n${cjs}\n</script>`);
  if (ch.includes('controller.js?') || ch.includes('controller.css?')) throw new Error('falha ao embutir o controle');
  fs.writeFileSync(`${out}/controller.html`, ch);
}
const idx = fs.readFileSync(`${out}/index.html`, 'utf8');
if (!idx.includes(`<script src="game.js?v=${version}"></script>`)) throw new Error('tag do game.js não encontrada');
fs.writeFileSync(`${out}/index.html`, idx.replace(`<script src="game.js?v=${version}"></script>`, () => loader));
files.splice(files.indexOf('game.js'), 1, ...parts);
const cached = ['./', ...files.map((f) => (/\.(css|js)$/.test(f) && f !== 'sw.js' ? `${f}?v=${version}` : f))];
const sw = fs.readFileSync('tools/sw.template.js', 'utf8').replace('__VERSION__', version).replace('__FILES__', JSON.stringify(cached));
fs.writeFileSync(`${out}/sw.js`, sw);
fs.writeFileSync(`${out}/.nojekyll`, '');
console.log('dist/web pronto — versão', version);
// cópia em docs/: o GitHub Pages publica direto da pasta docs da branch main
fs.rmSync('docs', { recursive: true, force: true });
fs.cpSync(out, 'docs', { recursive: true });
execSync('node tools/standalone.mjs', { stdio: 'inherit' });
