#!/usr/bin/env node
// Fails when git tracks a generated, binary or oversized file. Node standard library only.
// Usage: node check-vcs.mjs   (from anywhere inside the repository)

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { basename, extname, join } from 'node:path';

const MAX_BYTES = 200_000;
const SYMLINK = '120000';
const LOCK_FILES = new Set([
  'Cargo.lock', 'bun.lock', 'bun.lockb', 'gradle.lockfile', 'mise.lock', 'package-lock.json',
  'Package.resolved', 'pnpm-lock.yaml', 'Podfile.lock', 'poetry.lock', 'skills-lock.json',
  'uv.lock', 'yarn.lock',
]);
const OUTPUT_FOLDERS = ['.agents/skills', '.claude/skills', '.gradle', 'DerivedData', '__pycache__',
  'build', 'dist', 'node_modules', 'target'];
const OUTPUT_TYPES = new Set(['.aab', '.apk', '.blend', '.dll', '.dylib', '.exe', '.fbx', '.gif', '.glb',
  '.gltf', '.ico', '.ipa', '.jar', '.jpeg', '.jpg', '.ktx2', '.mp3', '.mp4', '.obj', '.ogg', '.pdf',
  '.png', '.pyc', '.so', '.wasm', '.wav', '.webm', '.webp', '.zip']);
const MARKER = /@generated\b|\b(auto-?|code )?generated\b.*\bdo not edit\b/i;

export function problem(path, content) {
  const folder = OUTPUT_FOLDERS.find((f) => `/${path}`.includes(`/${f}/`));
  if (folder) return `inside the output folder ${folder}`;
  if (LOCK_FILES.has(basename(path))) return 'a lock file';
  if (OUTPUT_TYPES.has(extname(path).toLowerCase())) return `a ${extname(path)} file`;
  if (content.length > MAX_BYTES) return `${content.length} bytes, over ${MAX_BYTES}`;
  if (content.includes(0)) return 'a binary file';
  const head = content.toString('utf8').split('\n', 5).join('\n');
  return MARKER.test(head) ? 'marked as generated' : undefined;
}

export function check(directory) {
  const git = (...args) => execFileSync('git', args, { cwd: directory, encoding: 'utf8', maxBuffer: 1e8 });
  const root = git('rev-parse', '--show-toplevel').trim();
  return git('ls-files', '-sz', '--full-name', root)
    .split('\0')
    .filter(Boolean)
    .map((line) => ({ mode: line.slice(0, 6), path: line.slice(line.indexOf('\t') + 1) }))
    .filter(({ mode }) => mode !== SYMLINK)
    .map(({ path }) => ({ path, reason: problem(path, readFileSync(join(root, path))) }))
    .filter(({ reason }) => reason);
}

if (!process.env.NODE_TEST_CONTEXT) {
  const found = check(process.cwd());
  for (const { path, reason } of found) console.log(`${path}: ${reason}`);
  console.log(`check-vcs: ${found.length} problem(s)`);
  process.exit(found.length > 0 ? 1 : 0);
}
