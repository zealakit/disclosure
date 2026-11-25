# Agent instructions (Disclosure)

This repo is a **pnpm monorepo** of headless disclosure primitives (`Collapsible`, `Accordion`) for React, Vue, Svelte, and Vanilla JS. Shared, framework-free rules live in the private `packages/core` (`@zealakit/disclosure-core`); each adapter vendors that build into its own `dist/vendor/core` at build time and the core is never published (X9, plan 07-1).

This file is the root agent guidance. `.agents/` is the single source of truth for
repository-specific AI instructions: `AGENTS.md`, `CLAUDE.md`, and `.cursor/` are symlinks
into it — never duplicate instruction content outside `.agents/`.

## Always follow

- **Architecture:** [.agents/skills/disclosure/SKILL.md](skills/disclosure/SKILL.md) — layout, package boundaries, animation/a11y conventions
- **README skill:** [.agents/skills/readme-system/SKILL.md](skills/readme-system/SKILL.md)
  (load it before touching any README)
- **Rules:** [.agents/rules/](rules/)

Load the disclosure skill before code, test, docs, or release work. Copy and adapt it only
when adding support for another source tree; keep hard rules here.

## Quick map

| Area | Path |
| --- | --- |
| Private shared core | `packages/core/` (`@zealakit/disclosure-core`, never published) |
| React package | `packages/react/` (`@zealakit/disclosure-react`) |
| Vue package | `packages/vue/` (`@zealakit/disclosure-vue`) |
| Svelte package | `packages/svelte/` (`@zealakit/disclosure-svelte`) |
| Vanilla package | `packages/vanilla/` (`@zealakit/disclosure-vanilla`) |
| Examples | `examples/{react,vue,svelte,vanilla,nextjs}/` |
| Cover / assets | `assets/images/` |
| Docs | Root + per-package `README.md`, `README_VI.md`, `README_CN.md` |
| User-facing integration skills | `skills/disclosure-*.md` |
| Agent skills | `.agents/skills/{disclosure,readme-system}/SKILL.md` |
| Publish script | `scripts/npm-publish.ts` |
| Packaging helper | `scripts/pack-packages.mjs` |
| README structure check | `scripts/check-readmes.mjs` |
| Animation parity check | `scripts/check-animation-parity.mjs` |
| Plans (proposals, not docs) | `plans/` |
| Dependency UI | `monitor/` (`pnpm monitor`) |

## Commands

```bash
pnpm install
pnpm build           # build all four packages (tsc; svelte-package for Svelte)
pnpm test            # Node test runner + happy-dom; builds each package first
pnpm typecheck       # source + tests type check
pnpm lint            # oxlint
pnpm lint:fix        # oxlint --fix
pnpm format          # oxfmt (write)
pnpm format:check    # oxfmt --check (CI)
pnpm check           # build + typecheck + test + lint + format check + animation parity
pnpm check:animation # core's animation contract matches ../overlay; no adapter keeps a copy
pnpm check:vendored-core # no adapter's dist imports the private core
pnpm clean           # remove build output and local tarballs
pnpm pack:packages   # pack the four tarballs into artifacts/ (no publish)
pnpm release:check   # full checks + tarballs (no publish)
pnpm readme:check    # README structure: EN/VI/CN parity, absolute links, H1 = package name

pnpm dev:react
pnpm dev:vue
pnpm dev:svelte
pnpm dev:vanilla
pnpm dev:nextjs

pnpm npm:publish:check # build + test + inspect all four packages (no publish)
pnpm npm:publish:react # or npm:publish:vue / npm:publish:svelte / npm:publish:vanilla / npm:publish:all

pnpm monitor         # local dependency UI at http://127.0.0.1:4177
```

## Docs

Keep EN / VI / CN READMEs in sync when changing API or usage; structure and link rules are in
the [readme-system skill](skills/readme-system/SKILL.md).

## Tooling

- **Lint** with Oxlint (`pnpm lint`, `pnpm lint:fix`); **format** with Oxfmt (`pnpm format`,
  `pnpm format:check`). Do not add a second linter or formatter.
- **Suppressions need a reason:** use `// oxlint-disable-next-line <rule> -- <reason>` on the
  line before the finding. Unused suppressions fail lint (`reportUnusedDisableDirectives: error`).
- Oxfmt formats JS/TS/JSON/CSS. Markdown, YAML, HTML, Svelte and Vue files stay unformatted.
  `format:check` runs in CI and in `pnpm check`.

## Hard boundaries

- **Package independence:** adapters never import each other. The one shared package is the private `packages/core`: framework-free rules only, vendored into every adapter's `dist` by `scripts/vendor-core.mjs`, listed as a devDependency so no published adapter depends on it.
- **Headless:** no colors, icons, or layout opinions. The only CSS shipped is the structural
  height-animation stylesheet (`styles.ts`).
- **Shared behavior is mirrored, not shared:** the framework-free rules — the animation config,
  the presence rules (`mounted`/`present`/`animated`, the exit transition filter, `forceMount`,
  reduced motion) and a11y mappings — live in `packages/core`; each adapter keeps only its own
  state container and template. Vanilla mirrors them through `data-*` attributes.
- **Shared animation contract:** the shared block in `packages/core/src/animation.ts` mirrors
  `@zealakit/overlay`, so change both repos together and run `pnpm check:animation`.
- **SSR safety:** never touch `window`, `document`, or `matchMedia` during module
  initialization or during React/Vue/Svelte render. Guard DOM work behind lifecycle effects.
- **TypeScript:** `type` aliases, not `interface`; `import type` for type-only imports; ESM
  with explicit `.js` relative specifiers.
- **Naming:** files and folders are `kebab-case`; exported components are `PascalCase`.
- **Build:** `tsc` for React/Vue/Vanilla and `svelte-package` for Svelte. No bundler. ESM only.
  `packages/vue/src` has no `.vue` files.
- **Package surface:** do not export speculative or unimplemented APIs. No placeholder
  components, no fake implementations.
- **Tests:** changes need focused tests in the owning package (`packages/*/tests/`, `.ts` only;
  Node test runner + happy-dom against `dist`). Do not add a second test framework or DOM
  library.
- **Documentation:** there is intentionally no `docs/` folder. Product documentation lives only
  in the root and package READMEs (EN, VI, CN), following the
  [readme-system skill](skills/readme-system/SKILL.md). `examples/` are runnable integration
  references, and `plans/` are proposals, not docs.

## Definition of done

`pnpm check` and `pnpm readme:check` pass. Examples still build against the local workspace
packages (including `examples/nextjs`). Update this file and the
[skill](skills/disclosure/SKILL.md) when boundaries, commands, or workflows change.
