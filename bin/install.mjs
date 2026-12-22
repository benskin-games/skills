#!/usr/bin/env node
// Installs the skills of this repository and of sources.json into the current repository.
// Usage: npx --yes https://github.com/benskin-games/skills/archive/<commit>.tar.gz [--dry-run]

import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CLI = 'skills@1.12.2';
const AGENTS = ['claude-code', 'codex'];
const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export function commands(sources, ownPath) {
  const shared = [...AGENTS.flatMap((a) => ['-a', a]), '-y', '--no-lockfile', '--no-gitignore'];
  const all = [{ from: ownPath, skills: ['*'] }];
  for (const { source, ref, skills } of sources) {
    if (!/^[0-9a-f]{40}$/.test(ref ?? '')) throw new Error(`${source}: ref must be a full commit SHA`);
    all.push({ from: `${source}#${ref}`, skills });
  }
  return all.map(({ from, skills }) => [
    '--yes', CLI, 'add', from, ...skills.flatMap((s) => ['-s', s]), ...shared,
  ]);
}

if (process.argv[1] && import.meta.url.endsWith('install.mjs') && !process.env.NODE_TEST_CONTEXT) {
  const sources = JSON.parse(readFileSync(join(root, 'sources.json'), 'utf8'));
  for (const args of commands(sources, root)) {
    console.log(`npx ${args.join(' ')}`);
    if (process.argv.includes('--dry-run')) continue;
    const { status } = spawnSync('npx', args, { stdio: 'inherit', shell: process.platform === 'win32' });
    if (status !== 0) process.exit(status ?? 1);
  }
}
