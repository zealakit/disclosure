# Zealakit Disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Primitivas de divulgación headless para frameworks de UI modernos.

**Disclosure** incluye dos primitivas independientes:

- **Collapsible** — un único panel abierto/cerrado
- **Accordion** — paneles agrupados con selección única o múltiple

Solo comportamiento y accesibilidad — sin colores, iconos ni diseño. La animación de altura está integrada y activada por defecto. Aplica tu propio CSS mediante `data-slot` y `data-state`.

> **Note**
> Disclosure no sustituye a una biblioteca de UI completa. Úsalo cuando Accordion o Collapsible en tu kit sea difícil de reestilizar — o cuando solo necesites esa primitiva y no quieras incorporar un sistema de diseño grande.

## Packages

| Package | Framework | Documentación |
| --- | --- | --- |
| `@zealakit/disclosure` | Núcleo independiente del framework / headless | [docs/packages/core/overview.es-ES.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.es-ES.md) |
| `@zealakit/disclosure-react` | React 18+ | [docs/packages/react/overview.es-ES.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.es-ES.md) |
| `@zealakit/disclosure-vue` | Vue 3.5+ | [docs/packages/vue/overview.es-ES.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.es-ES.md) |
| `@zealakit/disclosure-svelte` | Svelte 5.20+ | [docs/packages/svelte/overview.es-ES.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.es-ES.md) |
| `@zealakit/disclosure-vanilla` | Vanilla JS / HTML estático | [docs/packages/vanilla/overview.es-ES.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.es-ES.md) |

Cada adaptador de framework se combina con el núcleo compartido (`@zealakit/disclosure`) y `@zealakit/ui-engine` como peer dependencies.

La API completa, las props y las guías de uso se encuentran en la documentación de cada paquete enlazada arriba.

## Installation

Usa tu gestor de paquetes preferido (`pnpm`, `npm`, `yarn`, `bun`, …):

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

Instrucciones específicas por framework para agentes de programación con IA:

- [Disclosure React Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-react.md)
- [Disclosure Vue Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vue.md)
- [Disclosure Svelte Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-svelte.md)
- [Disclosure Vanilla Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vanilla.md)

## License

MIT © Zealakit
