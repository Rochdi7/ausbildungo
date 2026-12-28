// npm run pack    dist/ → ausbildungo.tar.gz, for uploading by hand in the hosting panel's file manager
// npm run deploy  dist/ → web host over SSH (HOST_SSH, HOST_PORT, HOST_PATH in .env)
import { spawn, spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { remoteScript } from './remote.mjs';

const { SITE_URL, HOST_SSH, HOST_PORT = '65002', HOST_PATH } = process.env;
const fail = (msg) => { console.error(msg); process.exit(1); };
if (!existsSync('dist/index.html')) fail('dist/ is missing: run "npm run build" first.');
if (!SITE_URL) fail('Set SITE_URL in .env and build again: without it the site stays hidden from search engines.');

if (process.argv[2] === 'pack') {
  const { status } = spawnSync('tar', ['-czf', 'ausbildungo.tar.gz', '-C', 'dist', '.'], { stdio: 'inherit' });
  if (status !== 0) fail('Packing failed.');
  console.log('ausbildungo.tar.gz is ready. Empty public_html, upload it there and extract it.');
} else {
  if (!/^[\w.-]+@[\w.-]+$/.test(HOST_SSH ?? '') || !HOST_PATH) fail('Set HOST_SSH and HOST_PATH in .env (see .env.example).');
  const ssh = spawn('ssh', ['-p', HOST_PORT, HOST_SSH, remoteScript(HOST_PATH)], { stdio: ['pipe', 'inherit', 'inherit'] });
  const tar = spawn('tar', ['-czf', '-', '-C', 'dist', '.'], { stdio: ['ignore', 'pipe', 'inherit'] });
  tar.stdout.pipe(ssh.stdin);
  ssh.stdin.on('error', () => {});              // the host refused: its message is already on screen
  tar.on('error', (e) => fail(`tar: ${e.message}`));
  ssh.on('error', (e) => fail(`ssh: ${e.message}`));
  ssh.on('close', (code) => process.exit(code ?? 1));
}
