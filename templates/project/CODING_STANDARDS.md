# Coding standards: {{PROJECT_NAME}}

Read by the implementer before coding and by reviewers after. Only judgement calls belong here: anything mechanical
(formatting, import order, banned APIs) belongs in lint, typecheck or a hook. Where this file and the
reviewer's code-smell baseline disagree, this file wins.

## Framework patterns

The rules in `.claude/skills/next-architecture/SKILL.md`, `.claude/skills/react-state/SKILL.md` and `.claude/skills/seo/SKILL.md` are standards too: review against them. This file holds the project's own judgement calls.

## Design

- Prefer deep modules: a small public interface hiding real behaviour. Avoid pass-through wrappers.
- No speculative generality: no options, layers or abstractions the spec does not need yet.
- Names use the terms in `GLOSSARY.md`; one concept, one name.

## Next.js and React

- Server Components by default. Add `"use client"` only for interactivity or browser APIs, as low in the tree as possible.
- Validate every external input (form data, route params, request bodies) at the boundary, before it reaches domain code.
- Data access lives behind a module interface, never inline in components.

## Errors

- No silent `catch`: handle the error, or let it propagate with context.
- Empty, loading and error states are explicit in the UI, not console output.
- Every client-side Server Action call handles a rejected promise (network drop, server restart) with an in-UI message. "The spec doesn't cover it" is not a reason to skip this.
- A multi-statement transaction rolls back on failure; a shared connection never stays inside an open transaction.

## Tests

- Test behaviour through public interfaces at the agreed seams; no tests of private functions or internal calls.
- Expected values come from the spec or a worked example, never recomputed the way the code computes them.
- A bug fix starts with a failing regression test.
- An E2E test proves only what needs a real browser and server: navigation, focus and keyboard, layout, response headers and status, a real request. What a component or unit test can see, such as text, links and attributes, is tested there. More E2E tests are not more coverage: each one adds CI time and a chance to flake.
- Each E2E test names the criterion it proves. A matrix of engines, widths, pages or sessions is only as wide as that criterion asks. A layout check, such as no horizontal scroll, still runs at the narrowest width of each layout (the lower edge of each breakpoint): that is where a layout breaks first.
- An E2E test waits for something the page shows (a role, a URL, a response), never for a fixed time.
