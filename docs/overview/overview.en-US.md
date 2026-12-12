# Zealakit Disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Headless disclosure primitives for modern UI frameworks.

**Disclosure** ships two independent primitives:

- **Collapsible** — a single open/closed panel
- **Accordion** — grouped panels with single or multiple selection

Behavior and accessibility only — no colors, icons, or layout. Height animation is built in and enabled by default. Style with your own CSS via `data-slot` and `data-state`.

> **Note**
> Disclosure is not a replacement for a full UI library. Use it when Accordion or Collapsible in your kit is hard to restyle — or when you only need that one primitive and don’t want to pull in a large design system.

## Packages

| Package | Framework | Documentation |
| --- | --- | --- |
| `@zealakit/disclosure` | Framework-free core / headless | [docs/packages/core/overview.en-US.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.en-US.md) |
| `@zealakit/disclosure-react` | React 18+ | [docs/packages/react/overview.en-US.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.en-US.md) |
| `@zealakit/disclosure-vue` | Vue 3.5+ | [docs/packages/vue/overview.en-US.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.en-US.md) |
| `@zealakit/disclosure-svelte` | Svelte 5.20+ | [docs/packages/svelte/overview.en-US.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.en-US.md) |
| `@zealakit/disclosure-vanilla` | Vanilla JS / static HTML | [docs/packages/vanilla/overview.en-US.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.en-US.md) |

Each framework adapter pairs with the shared core (`@zealakit/disclosure`) and `@zealakit/ui-engine` as peer dependencies.

Full API, props, and usage guides live in the package docs linked above.

## Installation

Use your preferred package manager (`pnpm`, `npm`, `yarn`, `bun`, …):

```bash
# React
pnpm add @zealakit/disclosure @zealakit/disclosure-react @zealakit/ui-engine

# Vue
pnpm add @zealakit/disclosure @zealakit/disclosure-vue @zealakit/ui-engine

# Svelte
pnpm add @zealakit/disclosure @zealakit/disclosure-svelte @zealakit/ui-engine

# Vanilla
pnpm add @zealakit/disclosure @zealakit/disclosure-vanilla @zealakit/ui-engine

# Headless core only
pnpm add @zealakit/disclosure @zealakit/ui-engine
```

## Examples

```bash
pnpm install
pnpm build

pnpm dev:react
pnpm dev:vue
pnpm dev:svelte
pnpm dev:vanilla
pnpm dev:nextjs
```

## Agent Skills

Framework-specific instructions for AI coding agents:

- [Disclosure React Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-react.md)
- [Disclosure Vue Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vue.md)
- [Disclosure Svelte Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-svelte.md)
- [Disclosure Vanilla Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vanilla.md)

## License

MIT © Zealakit
