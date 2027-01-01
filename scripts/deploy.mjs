// npm run pack    dist/ → ausbildungo.tar.gz, for uploading by hand in the hosting panel's file manager
// npm run deploy  dist/ → web host over SSH (HOST_SSH, HOST_PORT, HOST_PATH in .env)
import { spawn } from 'node:child_process';
import { createWriteStream, existsSync } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { remoteScript } from './remote.mjs';
import { packed } from './tar.mjs';

const { SITE_URL, HOST_SSH, HOST_PORT = '65002', HOST_PATH } = process.env;
const fail = (msg) => { console.error(msg); process.exit(1); };
if (!existsSync('dist/index.html')) fail('dist/ is missing: run "npm run build" first.');
if (!SITE_URL) fail('Set SITE_URL in .env and build again: without it the site stays hidden from search engines.');

if (process.argv[2] === 'pack') {
  await pipeline(packed('dist'), createWriteStream('ausbildungo.tar.gz'));
  console.log('ausbildungo.tar.gz is ready. Empty public_html, upload it there and extract it.');
} else {
  if (!/^[\w.-]+@[\w.-]+$/.test(HOST_SSH ?? '') || !HOST_PATH) fail('Set HOST_SSH and HOST_PATH in .env (see .env.example).');
  const ssh = spawn('ssh', ['-p', HOST_PORT, HOST_SSH, remoteScript(HOST_PATH)], { stdio: ['pipe', 'inherit', 'inherit'] });
  pipeline(packed('dist'), ssh.stdin).catch((e) => { if (!/^(EPIPE|EOF|ECONNRESET|ERR_STREAM_PREMATURE_CLOSE)$/.test(e.code)) { ssh.kill(); fail(`Packing failed: ${e.message}`); } });   // otherwise the host refused: its message is already on screen
  ssh.on('error', (e) => fail(`ssh: ${e.message}`));
  ssh.on('close', (code) => process.exit(code ?? 1));
}
