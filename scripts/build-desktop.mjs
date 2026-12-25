import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const target = process.argv[2] || 'build';
const rootDir = process.cwd();
const outDir = path.join(rootDir, 'out');
const npmCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';

function run(cmd, args, env = process.env) {
  const result = spawnSync(cmd, args, {
    cwd: rootDir,
    stdio: 'inherit',
    env,
    shell: process.platform === 'win32',
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

console.log('\n[SecLens Desktop] Exporting all offline topics and pages...\n');
run(npmCmd, ['next', 'build'], {
  ...process.env,
  NODE_ENV: 'production',
  DESKTOP_BUILD: '1',
});

if (!fs.existsSync(path.join(outDir, 'index.html'))) {
  console.error('\n[SecLens Desktop] Export failed: out/index.html was not generated.');
  process.exit(1);
}

if (target === 'build') {
  console.log('\n[SecLens Desktop] Static offline bundle ready in ./out\n');
  process.exit(0);
}

if (target === 'preview') {
  console.log('\n[SecLens Desktop] Launching standalone Electron window...\n');
  run(npmCmd, ['--yes', 'electron@33', '.']);
  process.exit(0);
}

const builderTargets = {
  mac: ['--mac', 'dir'],
  win: ['--win', 'nsis'],
  linux: ['--linux', 'AppImage'],
};

if (!builderTargets[target]) {
  console.error(`Unknown target "${target}". Use: build | preview | mac | win | linux`);
  process.exit(1);
}

console.log(`\n[SecLens Desktop] Packaging standalone ${target.toUpperCase()} installer...\n`);
run(npmCmd, [
  '--yes',
  'electron-builder@25',
  ...builderTargets[target],
  '--config',
  'electron-builder.yml',
  '--config.electronVersion=33.2.1',
]);

if (target === 'mac' && process.platform === 'darwin') {
  const candidates = [
    path.join(rootDir, 'dist-desktop', 'mac-arm64', 'SecLens.app'),
    path.join(rootDir, 'dist-desktop', 'mac', 'SecLens.app'),
  ];
  for (const appPath of candidates) {
    if (!fs.existsSync(appPath)) continue;
    const isArm = appPath.includes('mac-arm64');
    const dmgPath = path.join(
      rootDir,
      'dist-desktop',
      isArm ? 'SecLens-0.1.0-arm64.dmg' : 'SecLens-0.1.0.dmg'
    );
    console.log(`\n[SecLens Desktop] Creating ${path.basename(dmgPath)} via hdiutil...\n`);
    run('hdiutil', [
      'create',
      '-volname',
      'SecLens',
      '-srcfolder',
      appPath,
      '-ov',
      '-format',
      'UDZO',
      dmgPath,
    ]);
  }
}

console.log('\n[SecLens Desktop] Done! Your standalone installer is inside ./dist-desktop/\n');
