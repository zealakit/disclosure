# Changelog

All notable changes to this project are documented here. Every package shares one version;
`@zealakit/disclosure-core` stays private and is bundled into each adapter.

## Unreleased (engine)

No version is set and nothing here is published (D23).

### Changed

- **The animation timing types come from `@zealakit/ui-engine/presence`** (E37). The public names and members are unchanged; disclosure keeps its 200 ms / on-unless-disabled defaults and its `normalizeAnimationConfig`/`getAnimationStyle`.
- **`@zealakit/disclosure-react`, `-vue` and `-svelte` now require `@zealakit/ui-engine` as a peer dependency** (install it next to the package). The animation option types are unchanged.
- **`@zealakit/disclosure-vanilla` now declares `@zealakit/ui-engine` as a peer**
  (`^1.0.0-beta.1`). Generated ids come from the engine's page-wide counter. A new peer is a
  breaking change for 1.1.x users, so the next release should be at least a minor; the version is
  not set here.
- **Generated vanilla ids changed format:** `zealakit-collapsible-trigger-N`,
  `zealakit-collapsible-content-N`, `zealakit-accordion-trigger-N` and
  `zealakit-accordion-content-N` instead of `collapsible-trigger-N` and so on. React, Vue and
  Svelte keep their framework ids (`useId`, `$props.id()`), so their output is unchanged. Code,
  tests or CSS that matched the old generated strings must be updated; an app-provided id still
  wins.

### Internal

- **New private package `@zealakit/disclosure-core`.** Framework-free rules — the animation
  config, the injected structural stylesheet, the accordion value model, the accordion keyboard
  rules and (since the presence work) the presence rules — now live once in `packages/core` and
  are vendored into each adapter's build. It is never published and is not a dependency of any
  published package; the packed adapters are self-contained.
- **Presence rules moved into the shared core.** Mount/enter/exit, `forceMount`,
  `prefers-reduced-motion` and the `grid-template-rows` exit filter behave exactly as in 1.1.0.
  Animation behaviour is unchanged; the public API, DOM output and `data-*` attributes did not
  change.
