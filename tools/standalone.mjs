// Gera um único arquivo HTML com CSS e JS embutidos (abre com duplo clique)
import fs from 'fs';
const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('styles.css', 'utf8');
const js = fs.readFileSync('game.js', 'utf8').replace(/<\/script/gi, '<\\/script');
const out = html
  .replace('<link rel="stylesheet" href="styles.css">', () => `<style>\n${css}\n</style>`)
  .replace('<script src="game.js"></script>', () => `<script>\n${js}\n</script>`);
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/Paulinho-e-Julia-KART.html', out);
console.log('dist/Paulinho-e-Julia-KART.html', (out.length / 1024).toFixed(0) + ' KB');
