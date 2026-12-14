import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const assets = JSON.parse(await readFile(new URL('./assets.json', import.meta.url), 'utf8'));
for (const asset of assets) {
  assert.match(asset.file, /^assets\/[a-z0-9/._-]+$/);
  const data = await readFile(new URL(asset.file, import.meta.url)).catch(() => null);
  assert.ok(data && data.length === asset.bytes && createHash('sha256').update(data).digest('hex') === asset.sha256,
    'Run npm run assets to restore: ' + asset.file);
}
for (const file of ['index.html', 'dmserifdisplay-OFL.txt', 'inter-OFL.txt', 'vendor/lenis.mjs', 'vendor/LENIS-LICENSE.txt', ...assets.map(item => item.file)]) {
  const destination = new URL('dist/' + file, import.meta.url);
  await mkdir(dirname(fileURLToPath(destination)), { recursive: true });
  await copyFile(new URL(file, import.meta.url), destination);
}
console.log('Built Seaward Residences in dist');
