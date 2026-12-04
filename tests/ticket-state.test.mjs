import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { join } from 'node:path'
import { repoRoot } from './helpers.mjs'
import { countAssumptions, metricsLine, preflight } from '../templates/project/.claude/scripts/ticket-state.mjs'

const url = (id) => `https://github.com/o/r/issues/9#issuecomment-${id}`
const comment = (id, body) => ({ url: url(id), body })

function fakeGh(data) {
  return (args) => {
    const key = args.join(' ')
    for (const [pattern, value] of Object.entries(data)) if (key.startsWith(pattern)) return value
    throw new Error(`unexpected gh ${key}`)
  }
}

test('a comment without numbered items counts its ASSUMPTION lines, and at least one', () => {
  assert.equal(countAssumptions([comment(1, 'ASSUMPTION: a\nASSUMPTION: b')]), 2)
  assert.equal(countAssumptions([comment(2, 'ASSUMPTION: a\n\ntexto sem item')]), 1)
})

test('each numbered item of an ASSUMPTION comment counts one', () => {
  assert.equal(countAssumptions([comment(1, 'ASSUMPTION:\n\n1. **A.** x\n\n2. **B.** y\n\n3. **C.** z')]), 3)
})

test('other comments are not assumptions', () => {
  assert.equal(countAssumptions([comment(1, 'Escalado para Opus: motivo'), comment(2, 'PROPOSTA: x'), comment(3, 'NEEDS-DECISION: y')]), 0)
})

test('a replacement restates items and adds none', () => {
  const comments = [
    comment(1, 'ASSUMPTION:\n\n1. a\n\n2. b'),
    comment(2, `ASSUMPTION (substitui o 2º item de ${url(1)}): b de novo`),
    comment(3, `ASSUMPTION (substitui ${url(1)}), itens 1 e 2:

1. a de novo

2. b de novo`),
  ]
  assert.equal(countAssumptions(comments), 2)
})

const ticket = (extra = {}) => ({
  state: 'OPEN',
  labels: [{ name: 'type:ticket' }],
  parent: { number: 3 },
  blockedBy: { nodes: [{ number: 12, state: 'CLOSED' }] },
  ...extra,
})

test('preflight passes for an open ticket whose blockers are closed and whose spec is ready', () => {
  const gh = fakeGh({ 'issue view 25': ticket(), 'issue view 3': { labels: [{ name: 'ready-for-agent' }] } })
  const r = preflight(25, gh)
  assert.equal(r.ok, true)
  assert.equal(r.model, 'default')
  assert.equal(r.spec, 3)
})

test('preflight names each failing check and reads the model:opus label', () => {
  const gh = fakeGh({
    'issue view 25': ticket({ state: 'CLOSED', labels: [{ name: 'model:opus' }], blockedBy: { nodes: [{ number: 12, state: 'OPEN' }] } }),
    'issue view 3': { labels: [] },
  })
  const r = preflight(25, gh)
  assert.equal(r.ok, false)
  assert.deepEqual(r.checks.filter((c) => !c.ok).map((c) => c.name), ['open', 'type:ticket', 'blockers closed', 'spec ready-for-agent'])
  assert.equal(r.model, 'opus')
})

const table = '| Finding | Veredito | Motivo |\n|---|---|---|\n| a | fix | x |\n| b | accept | y |\n| c | accept | z |\n| d | reject | w |'

function metricsGh({ labels = [], comments = [], runs = [] } = {}) {
  return fakeGh({
    'issue view 9': { labels, comments },
    'pr list': [{ number: 13, headRefName: 'feat/9-teste', body: table }],
    'run list': runs,
  })
}

test('the metrics line counts findings, assumptions and red CI rounds', () => {
  const gh = metricsGh({
    comments: [comment(1, 'ASSUMPTION: a'), comment(2, 'Escalado para Opus: bug')],
    runs: [
      { conclusion: 'failure', headSha: 's1' },
      { conclusion: 'failure', headSha: 's1' },
      { conclusion: 'success', headSha: 's2' },
    ],
  })
  assert.equal(metricsLine(9, gh), 'Métricas: modelo=sonnet→opus · findings=1/2/1 · assumptions=1 · ci-vermelho=1')
})

test('the model is opus with the label and sonnet without an escalation; --ci-red overrides the count', () => {
  assert.match(metricsLine(9, metricsGh({ labels: [{ name: 'model:opus' }] })), /modelo=opus ·/)
  assert.match(metricsLine(9, metricsGh(), { ciRed: 2 }), /modelo=sonnet · .* ci-vermelho=2$/)
})

test('the CLI prints a usage error without a command', () => {
  const r = spawnSync(process.execPath, [join(repoRoot, 'templates', 'project', '.claude', 'scripts', 'ticket-state.mjs')], { encoding: 'utf8' })
  assert.notEqual(r.status, 0)
  assert.match(r.stderr, /usage/)
})
