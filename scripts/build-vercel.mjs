import { spawnSync } from 'node:child_process';

const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';

const res = spawnSync(npmCmd, ['run', 'build'], {
  stdio: 'inherit',
  shell: isWin,
  env: {
    ...process.env,
    VITE_DEPLOY_TARGET: 'vercel',
  },
});

process.exit(res.status ?? 1);
