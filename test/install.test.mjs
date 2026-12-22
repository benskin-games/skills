import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { commands } from '../bin/install.mjs';

const sources = JSON.parse(readFileSync(new URL('../sources.json', import.meta.url), 'utf8'));

test('every shipped source is pinned to a commit', () => {
  assert.equal(commands(sources, '.').length, sources.length + 1);
});

test('refuses a source pinned to a branch', () => {
  assert.throws(() => commands([{ source: 'a/b', ref: 'main', skills: ['*'] }], '.'), /full commit SHA/);
});

test('never writes a lock file', () => {
  for (const args of commands(sources, '.')) assert.ok(args.includes('--no-lockfile'));
});
