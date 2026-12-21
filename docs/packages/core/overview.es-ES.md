# @zealakit/disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Núcleo independiente del framework para Zealakit Disclosure. Proporciona la configuración de animación compartida, el asistente de inyección de hoja de estilos, el modelo de valores del acordeón, la máquina de estados de presencia y las reglas de navegación por teclado usadas por cada adaptador de framework (`@zealakit/disclosure-react`, `@zealakit/disclosure-vue`, `@zealakit/disclosure-svelte` y `@zealakit/disclosure-vanilla`), además de estar disponible directamente para uso headless.

> **Note**
> La mayoría de las aplicaciones deben instalar `@zealakit/disclosure` junto con un adaptador de framework (`@zealakit/disclosure-react`, `@zealakit/disclosure-vue`, `@zealakit/disclosure-svelte` o `@zealakit/disclosure-vanilla`) y `@zealakit/ui-engine`. Instala `@zealakit/disclosure` por separado solo al construir un adaptador personalizado o consumir las reglas sin framework directamente.

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependency: `@zealakit/ui-engine` (`^1.0.0`), usado para tipos de temporización de animación.

## Usage

```ts
import {
  normalizeAnimationConfig,
  getAnimationStyle,
  nextSingleValue,
  nextTriggerIndex,
  ensureCollapsibleStyles,
} from "@zealakit/disclosure";

ensureCollapsibleStyles();

const config = normalizeAnimationConfig({ duration: 250 });
const styleVars = getAnimationStyle(config);
const nextOpen = nextSingleValue("item-1", "item-2", true);
const nextFocus = nextTriggerIndex("ArrowDown", 0, 3);
```

## Public API

| Export | Descripción |
| --- | --- |
| `normalizeAnimationConfig(setting?)` | Resuelve y sanea un boolean o `AnimationConfig` en valores predeterminados de temporización concretos |
| `getAnimationStyle(config)` | Devuelve propiedades CSS personalizadas saneadas para `--collapsible-animation-*` |
| `DEFAULT_ANIMATION_DURATION`, `DEFAULT_ANIMATION_DELAY`, `DEFAULT_ANIMATION_EASING` | Constantes predeterminadas de temporización de animación (`200`, `0`, `"ease-in-out"`) |
| `isItemOpen`, `nextSingleValue`, `nextMultipleValue` | Transiciones de estado de valor del acordeón para modos `"single"` y `"multiple"` |
| `ACCORDION_KEYS`, `nextTriggerIndex` | Reglas de navegación por teclado APG (`ArrowDown`, `ArrowUp`, `Home`, `End`) |
| `resolveAnimated`, `resolveExitTimeoutMs`, `initialPresenceState`, `nextPresenceState`, `enterFrameState`, `isExitTransitionEnd`, `canFinishExit`, `exitPresenceState`, `forceMountPresenceState` | Máquina de estados mount/present sin framework para transiciones de altura |
| `ensureCollapsibleStyles(options?)`, `prefersReducedMotion()`, `subscribeReducedMotion(listener)` | Inyecta una vez la hoja de estilos compartida de transición grid-row por `Document` o `ShadowRoot` (compatible con `{ root, nonce }` y `<meta name="csp-nonce">`), comprueba reduced motion y se suscribe a sus cambios |
| `createCollapsibleController`, `toReactProps`, `getCollapsibleTriggerProps`, `getCollapsibleContentProps` | Controlador collapsible headless y utilidades de props ARIA/DOM (también disponible con `@zealakit/disclosure/attach` para adjuntarlo directamente al DOM) |

## License

MIT
