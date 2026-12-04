#!/usr/bin/env node
// Lists what a project's own skills cite that the code does not have: identifiers (camelCase, snake_case,
// UPPER_CASE, or any name written with parentheses) and file paths. A skill that names something the code lacks has
// fallen behind it (retro A14). Cheap and token-free: run it in the docs sync, then fix or mark each hit.
//
// Usage: node scripts/skill-identifiers.mjs --project <dir> [--skip <skill>,<skill>]
//   - reads only inline code spans (`like this`) of .claude/skills/**/*.md; fenced blocks are not read
//   - a section whose heading says "Unverified" is skipped: it lists on purpose what the code does not have yet
//   - skills that ship with the template are skipped by default; their names come from the template
//   - a path counts as present in the project or under node_modules; identifiers of a library (an option name)
//     show up as hits, so read the list as candidates to check, not as errors
//   - the code is every source file outside node_modules, .git, .next, .claude and docs; a name counts as present
//     when it appears as a whole word in any of them, tests included
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const templateSkills = join(dirname(fileURLToPath(import.meta.url)), '..', 'templates', 'project', '.claude', 'skills')
const SKIP_DIRS = new Set(['node_modules', '.git', '.next', '.claude', 'docs', 'dist', 'build', 'coverage', '.turbo', '.vercel'])
const SOURCE = /\.(?:[cm]?[jt]sx?|json|sql|css|ya?ml)$/
const MAX_BYTES = 1_000_000

function walk(dir, accept, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    const stat = statSync(full)
    if (stat.isDirectory()) {
      if (!SKIP_DIRS.has(name)) walk(full, accept, out)
    } else if (accept(name) && stat.size <= MAX_BYTES) out.push(full)
  }
  return out
}

function codeWords(root) {
  const words = new Set()
  for (const file of walk(root, (n) => SOURCE.test(n))) for (const w of readFileSync(file, 'utf8').split(/[^\w$]+/)) if (w) words.add(w)
  return words
}

const isIdentifier = (name, called) => /^[A-Za-z_$][\w$]*$/.test(name) && name.length >= 4 && (called || /[a-z][A-Z]/.test(name) || name.includes('_'))
const isPath = (span) => span.includes('/') && /\.\w{1,5}$/.test(span) && !/^[a-z]+:\/\//i.test(span) && !/[*<>{}\s]/.test(span)

export function findMissing(project, { skip = [] } = {}) {
  const root = resolve(project)
  const skillsDir = join(root, '.claude', 'skills')
  if (!existsSync(skillsDir)) return []
  const skipped = new Set([...skip, ...(existsSync(templateSkills) ? readdirSync(templateSkills) : [])])
  const words = codeWords(root)
  const missing = []
  const seen = new Set()

  const files = walk(skillsDir, (n) => n.endsWith('.md')).filter((f) => !skipped.has(relative(skillsDir, f).split(/[\\/]/)[0]))
  for (const file of files) {
    const rel = relative(root, file).replace(/\\/g, '/')
    let skippedLevel = null
    let fence = false
    readFileSync(file, 'utf8').split(/\r?\n/).forEach((line, i) => {
      if (/^\s*(```|~~~)/.test(line)) fence = !fence
      if (fence) return
      const heading = /^(#{1,6})\s+(.*)/.exec(line)
      if (heading) {
        if (skippedLevel !== null && heading[1].length <= skippedLevel) skippedLevel = null
        if (skippedLevel === null && /unverified|não verificad/i.test(heading[2])) skippedLevel = heading[1].length
        return
      }
      if (skippedLevel !== null) return
      for (const [, span] of line.matchAll(/`([^`\n]+)`/g)) {
        const add = (kind, name) => {
          const key = `${rel}|${kind}|${name}`
          if (seen.has(key)) return
          seen.add(key)
          missing.push({ kind, name, file: rel, line: i + 1 })
        }
        if (isPath(span)) {
          if (!existsSync(join(root, span)) && !existsSync(join(root, 'node_modules', span))) add('file', span)
          continue
        }
        const parts = span.replace(/\(.*$/, '').split('.')
        const called = span.includes('(')
        parts.forEach((part, k) => {
          if (isIdentifier(part, called && k === parts.length - 1) && !words.has(part)) add('identifier', part)
        })
      }
    })
  }
  return missing
}

function parseArgs(argv) {
  const args = { skip: [] }
  for (let i = 0; i < argv.length; i += 2) {
    if (argv[i] === '--project') args.project = argv[i + 1]
    else if (argv[i] === '--skip') args.skip = String(argv[i + 1]).split(',').filter(Boolean)
    else throw new Error('usage: skill-identifiers.mjs --project <dir> [--skip <skill>,<skill>]')
  }
  if (!args.project) throw new Error('usage: skill-identifiers.mjs --project <dir> [--skip <skill>,<skill>]')
  return args
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  try {
    const { project, skip } = parseArgs(process.argv.slice(2))
    if (!existsSync(project) || !statSync(project).isDirectory()) throw new Error(`project not found: ${project}`)
    const missing = findMissing(project, { skip })
    console.log(`skill-identifiers: ${missing.length} citation(s) without a match in the code of ${resolve(project)}`)
    if (missing.length) {
      console.log('\n| Tipo | Nome | Skill:linha |\n|---|---|---|')
      for (const m of missing) console.log(`| ${m.kind} | ${m.name} | ${m.file}:${m.line} |`)
    }
  } catch (err) {
    process.stderr.write(`skill-identifiers: ${err.message}\n`)
    process.exit(1)
  }
}
