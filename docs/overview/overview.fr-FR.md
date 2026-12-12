# Zealakit Disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Primitives de divulgation headless pour les frameworks UI modernes.

**Disclosure** fournit deux primitives indépendantes :

- **Collapsible** — un panneau unique ouvert/fermé
- **Accordion** — des panneaux groupés à sélection simple ou multiple

Uniquement le comportement et l'accessibilité — sans couleurs, icônes ni mise en page. L'animation de hauteur est intégrée et activée par défaut. Appliquez votre propre CSS via `data-slot` et `data-state`.

> **Note**
> Disclosure ne remplace pas une bibliothèque UI complète. Utilisez-le lorsque Accordion ou Collapsible dans votre kit est difficile à restyler — ou lorsque vous n'avez besoin que de cette primitive sans importer tout un design system.

## Packages

| Package | Framework | Documentation |
| --- | --- | --- |
| `@zealakit/disclosure` | Cœur sans framework / headless | [docs/packages/core/overview.fr-FR.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.fr-FR.md) |
| `@zealakit/disclosure-react` | React 18+ | [docs/packages/react/overview.fr-FR.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.fr-FR.md) |
| `@zealakit/disclosure-vue` | Vue 3.5+ | [docs/packages/vue/overview.fr-FR.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.fr-FR.md) |
| `@zealakit/disclosure-svelte` | Svelte 5.20+ | [docs/packages/svelte/overview.fr-FR.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.fr-FR.md) |
| `@zealakit/disclosure-vanilla` | Vanilla JS / HTML statique | [docs/packages/vanilla/overview.fr-FR.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.fr-FR.md) |

Chaque adaptateur de framework s'associe au cœur partagé (`@zealakit/disclosure`) et à `@zealakit/ui-engine` en tant que peer dependencies.

L'API complète, les props et les guides d'utilisation se trouvent dans la documentation des paquets liée ci-dessus.

## Installation

Utilisez votre gestionnaire de paquets préféré (`pnpm`, `npm`, `yarn`, `bun`, …) :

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

Instructions par framework pour les agents de code IA :

- [Disclosure React Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-react.md)
- [Disclosure Vue Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vue.md)
- [Disclosure Svelte Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-svelte.md)
- [Disclosure Vanilla Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vanilla.md)

## License

MIT © Zealakit
