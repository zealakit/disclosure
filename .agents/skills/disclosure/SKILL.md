---
name: disclosure
description: >-
  Use for any Disclosure code, test, documentation, or release work: deciding
  where logic belongs, keeping the four packages aligned, validating behavior,
  and packaging releases. Covers headless Collapsible/Accordion for React, Vue,
  Svelte, and Vanilla JS.
---

# Disclosure

Read `.agents/AGENTS.md` first. Keep this file compact; add separate skills only for other source trees.

This repo ships **framework-specific** headless primitives. Framework-free rules live once in the published `@zealakit/disclosure` core package (`packages/core`); keep APIs and behavior aligned across adapters.

## What it is

- **Collapsible** — single open/closed panel
- **Accordion** — grouped panels (single or multiple)
- Behavior + a11y only — consumers own visual styling via `data-slot` / `data-state`
- Built-in CSS grid height animation (`minmax(0, 0fr)` ↔ `minmax(0, 1fr)`), enabled by default
- Respect `prefers-reduced-motion`

## Map

```text
react ───┐
vue ─────┤  four independent packages (no arrows between them)
svelte ──┤
vanilla ─┘

examples/* -> packages
docs/ (9-locale overviews + package docs) -> product documentation
```

- **react:** compound components + context; presence in `use-presence.ts`
- **vue:** components as `.ts` render functions (`defineComponent` + `h()`)
- **svelte:** `.svelte` components + `createPresence` (`use-presence.svelte.ts`)
- **vanilla:** declarative `data-*` markup + `createDisclosure()`
- **Docs** live in `README.md` (with root `README.md` symlinked to it), `docs/overview/overview.<locale>.md` (9 locales), `docs/packages/<pkg>/overview.<locale>.md` (9 locales), and concise English npm cards at `packages/<pkg>/README.md`, structured by the
  [readme-system skill](../readme-system/SKILL.md).

## Package boundaries

| Path | Publish name | Notes |
| --- | --- | --- |
| `packages/core/` | `@zealakit/disclosure` | Framework-free core rules; peer dependency of all adapters |
| `packages/react/` | `@zealakit/disclosure-react` | Ships `"use client"` on client entrypoints. Peers: React `^18.0.0 \|\| ^19.0.0` |
| `packages/vue/` | `@zealakit/disclosure-vue` | Vue `^3.5.0` |
| `packages/svelte/` | `@zealakit/disclosure-svelte` | Svelte `^5.20.0` |
| `packages/vanilla/` | `@zealakit/disclosure-vanilla` | Declarative `data-*` + `createDisclosure()`; ESM only; no framework peers |

Put genuinely shared, framework-free rules in `packages/core` (animation config, the accordion value model, the keyboard rules, the presence rules, the injected styles) and keep framework plumbing per adapter. Ids stay per adapter (X11). The presence *state container* is adapter-specific, but the `mounted`/`present`/`animated`, exit-filter and `forceMount` rules come from core (07-2). Vanilla uses HTML attributes instead of framework props — keep the contract aligned, not the implementation.

## Tree

```text
disclosure/
├── .agents/
│   ├── AGENTS.md                  # hard rules, commands, boundaries
│   ├── rules/disclosure.mdc       # editor always-apply rule
│   └── skills/
│       ├── disclosure/SKILL.md    # this workflow
│       └── readme-system/SKILL.md # README structure spec
├── AGENTS.md    -> .agents/AGENTS.md
├── CLAUDE.md    -> .agents/AGENTS.md
├── .cursor      -> .agents
├── assets/images/                 # README cover image
├── examples/                      # react, vue, svelte, vanilla, nextjs
├── packages/{core,react,vue,svelte,vanilla}/ # src/ + tests/ + generated dist/
├── monitor/                       # local dependency dashboard
├── plans/                         # proposals, not docs
├── scripts/                       # npm-publish, pack-packages, check-readmes, check-animation-parity
├── skills/                        # user-facing integration skills (disclosure-*.md)
├── docs/                          # 9-locale overviews, package docs, and README.md
├── README.md -> README.md    # root symlink
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── .oxlintrc.json                # Oxlint rules
└── .oxfmtrc.json                 # Oxfmt options
```

Typical `src/` (per package):

```text
src/
  collapsible.*      # root / trigger / content
  accordion.*        # root / item / trigger / content + context
  *-types.*          # public prop types
  *-context.*        # provide/inject or context
  animation.*        # shared animation config (identical in all four packages)
  use-presence.*     # enter/exit presence (framework-specific)
  styles.*           # structural height-animation stylesheet
  index.*            # public exports
tests/               # setup.ts, support/dom.ts, *.test.ts (React: createElement, no JSX)
```

## Change workflow

1. Identify the owning package(s) and their tests.
2. If behavior is shared, change all four packages in the same change.
3. Use TypeScript `type` aliases, `import type`, explicit `.js` relative imports.
4. Keep imports SSR-safe: no browser globals at module init or during render.
5. Clean up listeners, rAF, and `transitionend` handlers (`destroy()` restores markup in Vanilla).
6. Export only implemented public APIs and their types from `src/index.ts`.
7. Add focused tests in each touched package; run `pnpm check`.
8. Update `docs/` (all 9 locales) and `packages/<pkg>/README.md` when public behavior changes; load the
   [readme-system skill](../readme-system/SKILL.md) and run `pnpm readme:check`.

### Framework notes

- **React:** context + compound parts; presence via `use-presence.ts`; Strict Mode-safe effects. The package ships `"use client"` on its client entrypoints.
- **Vue:** Vue 3.5+; `defineComponent` + `h()` in `.ts` (no SFCs); typed `emits`; `watch` with `flush: "post"` in presence; `provide`/`inject` contexts.
- **Svelte:** Svelte 5 runes; `createPresence` in `use-presence.svelte.ts`; built with `svelte-package`; tests compile `.svelte` fixtures (and `*.svelte.js` modules) through `registerHooks` in `tests/setup.ts`.
- **Vanilla:** `createDisclosure(root?)`, `refresh()` / `destroy()`; closed content detaches through a placeholder comment; `destroy()` restores author markup.

## Animation / DOM rules

- Animate height on the **viewport**; put borders/padding/backgrounds on the **inner content wrapper** (`data-collapsible-content-wrapper`), not the animated viewport.
- Use `minmax(0, …)` floors — bare `0fr` can leave exit artifacts.
- Expose animation through one `animation` option (`boolean | AnimationConfig`: `enabled`, `duration`, `delay`, `easing`), consistently across frameworks. Vanilla uses `data-animation` and `data-animation-{duration,delay,easing}`.
- **Shared animation contract:** the timing types come from `@zealakit/ui-engine/presence` (E37); `pnpm check:animation` only checks that adapters keep no copy.
- Intentional differences from Overlay: animation is **on** by default, default duration is 200ms, and there is no `type` / `direction`.

## Verification

```bash
pnpm --filter @zealakit/disclosure-<pkg> run typecheck
pnpm --filter @zealakit/disclosure-<pkg> run test
pnpm check
```

- Tests use Node + happy-dom, React Testing Library, Vue Test Utils, and compiled Svelte fixtures. Do not add a second test framework or DOM library.
- `examples/*` consume workspace packages. After package changes, rebuild (`pnpm build` or the matching `build:*`) before relying on a running example.
- For visual or animation bugs, check in an example in a browser, not only in happy-dom.

## Release

- All four packages share one version. Peer ranges: React `^18.0.0 || ^19.0.0`, Vue `^3.5.0`, Svelte `^5.20.0`.
- Preflight: `pnpm install --frozen-lockfile`, `pnpm clean`, `pnpm check`, `pnpm readme:check`, build every example, then `pnpm pack:packages` (tarballs in `artifacts/`, no publish).
- Inspect each tarball: only `dist/**`, `README.md`, `LICENSE`, and `package.json`; `main`/`module`/`types`/`exports` point into `dist`.
- Publishing is manual and needs explicit authorization: `pnpm npm:publish:check`, then `pnpm npm:publish:<pkg>` or `npm:publish:all`. No CI publishing. Tag `vX.Y.Z` only after preflight.

## Documentation

- READMEs are the only product documentation; follow the [readme-system skill](../readme-system/SKILL.md).
- User-facing integration skills live in `skills/disclosure-<framework>.md`; internal agent guidance stays in `.agents/`. Link the former from READMEs, never the latter.
- Maintain all 9 locales (`en-US`, `vi-VN`, `zh-CN`, `ru-RU`, `es-ES`, `ja-JP`, `lo-LA`, `fr-FR`, `de-DE`) together; use absolute GitHub blob links and unwrap paragraph line breaks.
- Document implemented behavior only.

## Reuse

To support another source tree, copy this file to `.agents/skills/<source>/SKILL.md`, change `name`/`description` and paths, and add it to `.agents/AGENTS.md`. Keep hard repository rules in `AGENTS.md`; keep this file compact.
