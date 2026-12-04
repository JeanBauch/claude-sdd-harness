import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { repoRoot } from './helpers.mjs'

const template = (rel) => readFileSync(join(repoRoot, 'templates', 'project', rel), 'utf8')

test('every action in the template CI is pinned to a commit, with its tag in a comment', () => {
  const uses = template('.github/workflows/ci.yml').split('\n').filter((l) => /^\s*-?\s*uses:/.test(l))
  assert.ok(uses.length >= 4, 'checkout, pnpm, setup-node and upload-artifact')
  for (const line of uses) assert.match(line, /uses: [\w./-]+@[0-9a-f]{40} # v\d+/, line)
})

test('the template CI uploads test-results when the E2E run fails', () => {
  const ci = template('.github/workflows/ci.yml')
  assert.match(ci, /id: e2e\s+run: pnpm test:e2e/)
  assert.match(ci, /steps\.e2e\.outcome == 'failure'/)
  assert.match(ci, /path: test-results\//)
})

test('the template brings the test configs and one smoke test of each kind', () => {
  assert.match(template('vitest.config.mts'), /tsconfigPaths: true/)
  assert.doesNotMatch(template('vitest.config.mts'), /from "vite-tsconfig-paths"/)
  assert.match(template('playwright.config.ts'), /trace: "retain-on-failure"/)
  assert.match(template('e2e/home.spec.ts'), /heading/)
  assert.match(template('src/app/page.test.tsx'), /from "@\/app\/page"/)
})

test('the template ignores the Playwright output folders', () => {
  const lines = template('gitignore.append').split(/\r?\n/)
  for (const l of ['/test-results/', '/playwright-report/', '/blob-report/']) assert.ok(lines.includes(l), l)
})

test('the template turns off the claude.ai Supabase skills and the stand-alone to-spec', () => {
  const overrides = JSON.parse(template('.claude/settings.json')).skillOverrides
  assert.deepEqual(overrides, { 'to-spec': 'off', supabase: 'off', 'supabase-postgres-best-practices': 'off' })
})

test('the template CLAUDE.md warns about Git Bash path conversion and about chained publishing', () => {
  const md = template('CLAUDE.md')
  assert.match(md, /MSYS_NO_PATHCONV=1/)
  assert.match(md, /one command per call/i)
})
