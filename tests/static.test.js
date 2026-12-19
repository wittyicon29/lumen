const fs = require('fs');
const assert = require('assert');

const html = fs.readFileSync('index.html', 'utf8');
const manifest = JSON.parse(fs.readFileSync('manifest.webmanifest', 'utf8'));
const sw = fs.readFileSync('sw.js', 'utf8');

for (const id of ['calmOverlay', 'breathStart', 'groundingStart', 'calmClose', 'breathOrb']) {
  assert(html.includes(`id="${id}"`), `missing #${id}`);
}
assert(html.includes('setCalm(true)'), 'calm mode should open by default');
assert(html.includes('prefers-reduced-motion'), 'reduced-motion styles required');
assert(html.includes('This tool is not medical care.'), 'medical-care limitation required');
assert(manifest.name && manifest.start_url === './', 'PWA manifest invalid');
assert(sw.includes("self.addEventListener('fetch'"), 'service worker fetch handler missing');

const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert(scripts.length === 1, 'expected one inline application script');
new Function(scripts[0][1]);

console.log('Lumen static checks passed.');
