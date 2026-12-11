# Zealakit Disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

面向现代 UI 框架的无头 Disclosure 基础组件。

**Disclosure** 目前提供两个独立基础组件：

- **Collapsible** — 单个开合面板
- **Accordion** — 支持单选/多选的分组面板

只提供交互行为与无障碍能力 — 不含颜色、图标或布局。默认内置高度动画。通过 `data-slot` 和 `data-state` 自行编写样式。

> **Note**
> Disclosure 不是完整 UI 库的替代品。适合在组件库里的 Accordion/Collapsible 难以定制时使用 — 或者你只需要这一个基础组件，而不想引入整套大型设计系统。

## Packages

| Package | Framework | 文档 |
| --- | --- | --- |
| `@zealakit/disclosure` | 无框架核心 / 无头模式 | [docs/packages/core/overview.zh-CN.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.zh-CN.md) |
| `@zealakit/disclosure-react` | React 18+ | [docs/packages/react/overview.zh-CN.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.zh-CN.md) |
| `@zealakit/disclosure-vue` | Vue 3.5+ | [docs/packages/vue/overview.zh-CN.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.zh-CN.md) |
| `@zealakit/disclosure-svelte` | Svelte 5.20+ | [docs/packages/svelte/overview.zh-CN.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.zh-CN.md) |
| `@zealakit/disclosure-vanilla` | Vanilla JS / 静态 HTML | [docs/packages/vanilla/overview.zh-CN.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.zh-CN.md) |

每个框架适配器均配合共享核心（`@zealakit/disclosure`）与 `@zealakit/ui-engine` 作为 peer dependency 使用。

完整 API、props 与使用指南见上方 package 文档。

## Installation

使用你喜欢的包管理器（`pnpm`、`npm`、`yarn`、`bun` …）：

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

面向 AI coding agent 的分框架使用说明：

- [Disclosure React Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-react.md)
- [Disclosure Vue Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vue.md)
- [Disclosure Svelte Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-svelte.md)
- [Disclosure Vanilla Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vanilla.md)

## License

MIT © Zealakit
