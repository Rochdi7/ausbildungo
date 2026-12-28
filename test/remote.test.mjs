import test from 'node:test';
import assert from 'node:assert/strict';
import { remoteScript } from '../scripts/remote.mjs';

test('only a public_html folder can be replaced', () => {
  assert.match(remoteScript('domains/a-b.de/public_html'), /domains\/a-b\.de\/public_html/);
  for (const bad of ['', '/', 'domains', '../public_html', 'public_html/../x', 'public_html; rm -rf x', '$HOME/public_html'])
    assert.throws(() => remoteScript(bad), bad);
});
