// Packs a folder as .tar.gz without the system's tar: the one in Windows crashes on Arabic file names.
import { lstatSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { createGzip } from 'node:zlib';

const pad = (size) => Buffer.alloc((512 - (size % 512)) % 512);
function header(name, size, time, type) {
  const h = Buffer.alloc(512), octal = (n, at, length) => h.write(`${Math.floor(n).toString(8).padStart(length - 1, '0')}\0`, at);
  h.write(name, 0, 100, 'utf8'); octal(type === '5' ? 0o755 : 0o644, 100, 8); octal(0, 108, 8); octal(0, 116, 8); octal(size, 124, 12); octal(time, 136, 12);
  h.fill(' ', 148, 156); h.write(type, 156); h.write('ustar\u000000', 257, 'latin1');
  h.write(`${h.reduce((sum, b) => sum + b, 0).toString(8).padStart(6, '0')}\0 `, 148);
  return h;
}
/** Names that are long or not plain ASCII go into an extra record, which every tar on Linux reads as UTF-8 */
function* entry(name, size, time, type) {
  if (Buffer.byteLength(name) > 100 || /[^\x20-\x7e]/.test(name)) {
    const line = ` path=${name}\n`, bytes = Buffer.byteLength(line);
    let total = bytes + 1; while (String(total).length + bytes !== total) total = String(total).length + bytes;       // the length counts itself
    const record = Buffer.from(`${total}${line}`);
    yield header('long-name', record.length, time, 'x'); yield record; yield pad(record.length);
    name = name.replace(/[^\x20-\x7e]/g, '_').slice(-100);
  }
  yield header(name, size, time, type);
}
function* files(root, folder = '') {
  for (const name of readdirSync(join(root, folder)).sort()) {
    const path = folder + name, info = lstatSync(join(root, path)), time = info.mtimeMs / 1000;
    if (info.isDirectory()) { yield* entry(`${path}/`, 0, time, '5'); yield* files(root, `${path}/`); }
    else if (info.isFile()) { const data = readFileSync(join(root, path)); yield* entry(path, data.length, time, '0'); yield data; yield pad(data.length); }
  }
  if (!folder) yield Buffer.alloc(1024);
}
export const packed = (root) => Readable.from(files(root)).pipe(createGzip());
