import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { repoRoot, tempDir, writeFile } from './helpers.mjs'

const script = join(repoRoot, 'scripts', 'apply-template.mjs')
const apply = (...args) => {
  const r = spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' })
  return { code: r.status, out: `${r.stdout}${r.stderr}` }
}

function allFiles(dir, prefix = '') {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name)
    const rel = prefix ? `${prefix}/${name}` : name
    return statSync(full).isDirectory() ? allFiles(full, rel) : [rel]
  })
}

test('dry run lists what would be created and writes nothing', () => {
  const target = tempDir()
  const r = apply(target, '--name', 'demo', '--dry-run')
  assert.equal(r.code, 0, r.out)
  assert.match(r.out, /create\s+CLAUDE\.md/)
  assert.match(r.out, /create\s+\.claude\/settings\.json/)
  assert.match(r.out, /create\s+\.claude\/hooks\/verify-gate\.mjs/)
  assert.deepEqual(readdirSync(target), [])
})

test('copies the template and fills in the project name everywhere', () => {
  const target = tempDir()
  const r = apply(target, '--name', 'demo-app')
  assert.equal(r.code, 0, r.out)
  assert.ok(existsSync(join(target, '.claude', 'hooks', 'git-guardrails.mjs')))
  assert.ok(existsSync(join(target, '.github', 'workflows', 'ci.yml')))
  assert.match(readFileSync(join(target, 'CLAUDE.md'), 'utf8'), /demo-app/)
  for (const file of allFiles(target)) {
    assert.doesNotMatch(readFileSync(join(target, file), 'utf8'), /\{\{PROJECT_NAME\}\}/, file)
  }
  assert.ok(!existsSync(join(target, 'gitignore.append')), 'the append fragment is not copied as a file')
})

test('never overwrites an existing file unless --force is given', () => {
  const target = tempDir()
  writeFile(target, 'CLAUDE.md', 'mine\n')
  const first = apply(target, '--name', 'demo')
  assert.match(first.out, /skip\s+CLAUDE\.md/)
  assert.equal(readFileSync(join(target, 'CLAUDE.md'), 'utf8'), 'mine\n')
  const forced = apply(target, '--name', 'demo', '--force')
  assert.match(forced.out, /overwrite\s+CLAUDE\.md/)
  assert.notEqual(readFileSync(join(target, 'CLAUDE.md'), 'utf8'), 'mine\n')
})

test('appends missing .gitignore lines once and keeps existing ones', () => {
  const target = tempDir()
  writeFile(target, '.gitignore', 'node_modules\n.next\n')
  apply(target, '--name', 'demo')
  apply(target, '--name', 'demo')
  const lines = readFileSync(join(target, '.gitignore'), 'utf8').split(/\r?\n/).filter(Boolean)
  assert.ok(lines.includes('node_modules'))
  assert.ok(lines.includes('CLAUDE.local.md'))
  assert.equal(lines.filter((l) => l === 'CLAUDE.local.md').length, 1)
})

test('fails when the target directory does not exist', () => {
  const r = apply(join(tempDir(), 'missing'))
  assert.notEqual(r.code, 0)
})

test('--only copies just the listed files and folders', () => {
  const target = tempDir()
  const r = apply(target, '--name', 'demo', '--only', '.claude/hooks/protect-paths.mjs', '--only', '.github')
  assert.equal(r.code, 0, r.out)
  assert.deepEqual(allFiles(target).sort(), ['.claude/hooks/protect-paths.mjs', '.github/workflows/ci.yml'])
  assert.doesNotMatch(r.out, /\.gitignore/)
})

test('--only with --force overwrites a listed file and leaves the others alone', () => {
  const target = tempDir()
  writeFile(target, '.claude/hooks/protect-paths.mjs', 'old\n')
  writeFile(target, 'CLAUDE.md', 'mine\n')
  const r = apply(target, '--name', 'demo', '--only', String.raw`.claude\hooks\protect-paths.mjs`, '--force')
  assert.equal(r.code, 0, r.out)
  assert.notEqual(readFileSync(join(target, '.claude', 'hooks', 'protect-paths.mjs'), 'utf8'), 'old\n')
  assert.equal(readFileSync(join(target, 'CLAUDE.md'), 'utf8'), 'mine\n')
})

test('--only fails on a path the template does not have', () => {
  const target = tempDir()
  const r = apply(target, '--only', '.claude/hooks/missing.mjs')
  assert.notEqual(r.code, 0)
  assert.match(r.out, /missing\.mjs/)
  assert.deepEqual(readdirSync(target), [])
})

test('--only gitignore.append merges the .gitignore lines', () => {
  const target = tempDir()
  const r = apply(target, '--only', 'gitignore.append')
  assert.equal(r.code, 0, r.out)
  assert.ok(readFileSync(join(target, '.gitignore'), 'utf8').includes('CLAUDE.local.md'))
})
