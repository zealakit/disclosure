# @zealakit/disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Framework-free core for Zealakit Disclosure. Provides the shared animation configuration, injected stylesheet helper, accordion value model, presence state machine, and keyboard navigation rules used by every framework adapter (`@zealakit/disclosure-react`, `@zealakit/disclosure-vue`, `@zealakit/disclosure-svelte`, and `@zealakit/disclosure-vanilla`) and available directly for headless usage.

> **Note**
> Most applications should install `@zealakit/disclosure` together with a framework adapter (`@zealakit/disclosure-react`, `@zealakit/disclosure-vue`, `@zealakit/disclosure-svelte`, or `@zealakit/disclosure-vanilla`) and `@zealakit/ui-engine`. Install `@zealakit/disclosure` alone only when building a custom adapter or consuming the framework-free rules directly.

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependency: `@zealakit/ui-engine` (`^1.0.0`), used for animation timing types.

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

| Export | Description |
| --- | --- |
| `normalizeAnimationConfig(setting?)` | Resolves and sanitizes a boolean or `AnimationConfig` into concrete timing defaults |
| `getAnimationStyle(config)` | Returns sanitized CSS custom properties for `--collapsible-animation-*` |
| `DEFAULT_ANIMATION_DURATION`, `DEFAULT_ANIMATION_DELAY`, `DEFAULT_ANIMATION_EASING` | Default animation timing constants (`200`, `0`, `"ease-in-out"`) |
| `isItemOpen`, `nextSingleValue`, `nextMultipleValue` | Accordion value state transitions for `"single"` and `"multiple"` modes |
| `ACCORDION_KEYS`, `nextTriggerIndex` | APG keyboard navigation rules (`ArrowDown`, `ArrowUp`, `Home`, `End`) |
| `resolveAnimated`, `resolveExitTimeoutMs`, `initialPresenceState`, `nextPresenceState`, `enterFrameState`, `isExitTransitionEnd`, `canFinishExit`, `exitPresenceState`, `forceMountPresenceState` | Framework-free mount/present state machine for height transitions |
| `ensureCollapsibleStyles(options?)`, `prefersReducedMotion()`, `subscribeReducedMotion(listener)` | Injects the shared grid-row transition stylesheet once per `Document` or `ShadowRoot` (supporting `{ root, nonce }` and `<meta name="csp-nonce">`), checks reduced motion, and subscribes to reduced-motion changes |
| `createCollapsibleController`, `toReactProps`, `getCollapsibleTriggerProps`, `getCollapsibleContentProps` | Headless collapsible controller and ARIA/DOM prop helpers (also available with `@zealakit/disclosure/attach` for direct DOM attachment) |

## License

MIT
