import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { buffer } from 'node:stream/consumers';
import { remoteScript } from '../scripts/remote.mjs';
import { packed } from '../scripts/tar.mjs';

test('only a public_html folder can be replaced', () => {
  assert.match(remoteScript('domains/a-b.de/public_html'), /domains\/a-b\.de\/public_html/);
  for (const bad of ['', '/', 'domains', '../public_html', 'public_html/../x', 'public_html; rm -rf x', '$HOME/public_html'])
    assert.throws(() => remoteScript(bad), bad);
});

test('the upload keeps Arabic and very long file names', { skip: spawnSync('tar', ['--version']).stdout?.includes('GNU') ? false : 'needs GNU tar, like the web host' }, async () => {
  const dir = mkdtempSync(join(tmpdir(), 'pack-')), from = join(dir, 'from'), to = join(dir, 'to');
  const names = ['index.html', '.htaccess', 'مهنة/الطبخ-koch/index.html', `${'a'.repeat(95)}/${'é'.repeat(40)}.html`];
  try {
    for (const n of names) { mkdirSync(dirname(join(from, n)), { recursive: true }); writeFileSync(join(from, n), n.repeat(300)); }
    mkdirSync(to);
    const { status, stderr } = spawnSync('tar', ['-xzf', '-'], { cwd: to, input: await buffer(packed(from)) });
    assert.equal(status, 0, String(stderr));
    for (const n of names) assert.equal(readFileSync(join(to, n), 'utf8'), n.repeat(300));
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
