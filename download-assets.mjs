import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
const assets = JSON.parse(await readFile(new URL('./assets.json', import.meta.url), 'utf8'));
for (const a of assets) {
  const r = await fetch(a.url);
  if (!r.ok) throw new Error('Asset download failed: ' + a.url + ' (' + r.status + ')');
  const data = Buffer.from(await r.arrayBuffer());
  if (data.length !== a.bytes || createHash('sha256').update(data).digest('hex') !== a.sha256) throw new Error('Asset checksum mismatch: ' + a.url);
  await mkdir(path.dirname(a.file), { recursive: true });
  await writeFile(a.file, data);
  console.log('Downloaded ' + a.file);
}
