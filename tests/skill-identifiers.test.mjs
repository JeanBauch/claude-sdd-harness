import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { join } from 'node:path'
import { repoRoot, tempDir, writeFile } from './helpers.mjs'
import { findMissing } from '../scripts/skill-identifiers.mjs'

function project() {
  const root = tempDir('skill-ids-')
  writeFile(root, 'src/data/auth/session.ts', 'export function loadSession() {}\nexport const MAX_TRIES = 5\nexport function existingFn() {}\n')
  writeFile(root, 'src/data/auth/session.test.ts', "test('revokeAll deletes every session', () => {})\n")
  writeFile(root, '.claude/skills/auth-identity/SKILL.md', [
    '# Auth',
    'Call `loadSession()` and `existingFn`, read `MAX_TRIES`.',
    'Use `auth.api.signInEmail` for the form, and `dropOldRows()` for cleanup.',
    'The plain words `login` and `cookie` are not identifiers.',
    'See `src/data/auth/session.ts` and `src/data/auth/gone.ts`.',
    'The test `revokeAll` proves it.',
    '## Unverified',
    'Maybe `ghostFn` works.',
    '## Next',
    'Then `after_hook_runner` runs.',
  ].join('\n'))
  writeFile(root, '.claude/skills/seo/SKILL.md', 'Use `generateMetadata` and `cacheComponents` here.')
  return root
}

test('lists identifiers and files that skills cite and the code lacks', () => {
  const missing = findMissing(project(), { skip: ['seo'] })
  assert.deepEqual(
    missing.map((m) => `${m.kind} ${m.name}`).sort(),
    ['file src/data/auth/gone.ts', 'identifier after_hook_runner', 'identifier dropOldRows', 'identifier signInEmail'],
  )
  const drop = missing.find((m) => m.name === 'dropOldRows')
  assert.equal(drop.file, '.claude/skills/auth-identity/SKILL.md')
  assert.equal(drop.line, 3)
})

test('a section titled Unverified is skipped, and a cited file is flagged only when it is missing', () => {
  const names = findMissing(project(), { skip: ['seo'] }).map((m) => m.name)
  assert.ok(!names.includes('ghostFn'))
  assert.ok(!names.includes('src/data/auth/session.ts'))
})

test('the CLI prints a table and exits 0, and fails without a project', () => {
  const root = project()
  const run = (...args) => spawnSync(process.execPath, [join(repoRoot, 'scripts', 'skill-identifiers.mjs'), ...args], { encoding: 'utf8' })
  const ok = run('--project', root, '--skip', 'seo')
  assert.equal(ok.status, 0, ok.stderr)
  assert.match(ok.stdout, /\| identifier \| dropOldRows \|/)
  assert.notEqual(run('--project', join(root, 'nope')).status, 0)
})
