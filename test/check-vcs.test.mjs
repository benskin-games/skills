import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import { check, problem } from '../skills/benskin-no-generated-files/scripts/check-vcs.mjs';

const text = (s) => Buffer.from(s);

test('accepts a hand-written source file', () => {
  assert.equal(problem('src/main.rs', text('fn main() {}\n')), undefined);
});

for (const path of ['Cargo.lock', 'web/dist/app.js', 'game.wasm', 'target/icon.png', '.agents/skills/x/SKILL.md']) {
  test(`refuses ${path}`, () => assert.ok(problem(path, text('x'))));
}

for (const path of ['concepts/bike.png', 'models/bike.glb', 'sounds/horn.ogg']) {
  test(`accepts ${path}`, () => assert.equal(problem(path, Buffer.from([1, 0, 2])), undefined));
}

test('refuses a media file over 10 MB', () => {
  assert.equal(problem('models/bike.glb', Buffer.alloc(10_000_001)), '10000001 bytes, over 10000000');
});

test('refuses a binary file without a known extension', () => {
  assert.equal(problem('data/blob', Buffer.from([1, 0, 2])), 'a binary file');
});

test('refuses a file marked as generated', () => {
  assert.equal(problem('api.ts', text(`// Code ${'generated'} by a tool. DO NOT EDIT.\n`)), 'marked as generated');
});

test('accepts a page that only talks about generated files', () => {
  assert.equal(problem('README.md', text('No generated files here.\n')), undefined);
});

test('reports tracked files and ignores untracked ones', () => {
  const dir = mkdtempSync(join(tmpdir(), 'vcs-'));
  const git = (...args) => execFileSync('git', args, { cwd: dir });
  git('init', '-q');
  writeFileSync(join(dir, 'a.zip'), 'x');
  writeFileSync(join(dir, 'b.zip'), 'x');
  git('add', 'a.zip');
  assert.deepEqual(check(dir), [{ path: 'a.zip', reason: 'a .zip file' }]);
});
