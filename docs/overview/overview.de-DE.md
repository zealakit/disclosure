# Zealakit Disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Headless-Disclosure-Primitives für moderne UI-Frameworks.

**Disclosure** bietet zwei unabhängige Primitives:

- **Collapsible** — ein einzelnes auf- und zuklappbares Panel
- **Accordion** — gruppierte Panels mit Einzel- oder Mehrfachauswahl

Nur Verhalten und Barrierefreiheit — ohne Farben, Icons oder Layout. Die Höhenanimation ist integriert und standardmäßig aktiviert. Gestalte das Styling mit eigenem CSS über `data-slot` und `data-state`.

> **Note**
> Disclosure ist kein Ersatz für eine vollständige UI-Bibliothek. Nutze es, wenn Accordion oder Collapsible in deinem Kit schwer umzugestalten sind — oder wenn du nur dieses eine Primitive brauchst und kein großes Design-System einbinden willst.

## Packages

| Package | Framework | Dokumentation |
| --- | --- | --- |
| `@zealakit/disclosure` | Framework-unabhängiger Kern / Headless | [docs/packages/core/overview.de-DE.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.de-DE.md) |
| `@zealakit/disclosure-react` | React 18+ | [docs/packages/react/overview.de-DE.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.de-DE.md) |
| `@zealakit/disclosure-vue` | Vue 3.5+ | [docs/packages/vue/overview.de-DE.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.de-DE.md) |
| `@zealakit/disclosure-svelte` | Svelte 5.20+ | [docs/packages/svelte/overview.de-DE.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.de-DE.md) |
| `@zealakit/disclosure-vanilla` | Vanilla JS / statisches HTML | [docs/packages/vanilla/overview.de-DE.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.de-DE.md) |

Jeder Framework-Adapter arbeitet mit dem gemeinsamen Kern (`@zealakit/disclosure`) und `@zealakit/ui-engine` als Peer-Dependencies zusammen.

Vollständige API, Props und Nutzungsanleitungen findest du in den oben verlinkten Paketdokumentationen.

## Installation

Verwende deinen bevorzugten Paketmanager (`pnpm`, `npm`, `yarn`, `bun`, …):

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

Framework-spezifische Anleitungen für AI-Coding-Agents:

- [Disclosure React Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-react.md)
- [Disclosure Vue Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vue.md)
- [Disclosure Svelte Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-svelte.md)
- [Disclosure Vanilla Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vanilla.md)

## License

MIT © Zealakit
