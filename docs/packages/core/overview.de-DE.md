# @zealakit/disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Framework-unabhängiger Kern für Zealakit Disclosure. Bietet die gemeinsame Animationskonfiguration, den Hilfs-Stylesheet-Injektor, das Accordion-Wertmodell, die Presence-Zustandsmaschine und Tastaturnavigationsregeln, die von jedem Framework-Adapter (`@zealakit/disclosure-react`, `@zealakit/disclosure-vue`, `@zealakit/disclosure-svelte` und `@zealakit/disclosure-vanilla`) genutzt werden und direkt für Headless-Nutzung bereitstehen.

> **Note**
> Die meisten Anwendungen sollten `@zealakit/disclosure` zusammen mit einem Framework-Adapter (`@zealakit/disclosure-react`, `@zealakit/disclosure-vue`, `@zealakit/disclosure-svelte` oder `@zealakit/disclosure-vanilla`) und `@zealakit/ui-engine` installieren. Installiere `@zealakit/disclosure` nur allein, wenn du einen eigenen Adapter baust oder die framework-unabhängigen Regeln direkt nutzt.

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependency: `@zealakit/ui-engine` (`^1.0.0`), verwendet für Animations-Timing-Typen.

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

| Export | Beschreibung |
| --- | --- |
| `normalizeAnimationConfig(setting?)` | Löst ein boolean oder `AnimationConfig` auf und bereinigt es in konkrete Standard-Timing-Werte |
| `getAnimationStyle(config)` | Gibt bereinigte CSS Custom Properties für `--collapsible-animation-*` zurück |
| `DEFAULT_ANIMATION_DURATION`, `DEFAULT_ANIMATION_DELAY`, `DEFAULT_ANIMATION_EASING` | Standardkonstanten für Animations-Timing (`200`, `0`, `"ease-in-out"`) |
| `isItemOpen`, `nextSingleValue`, `nextMultipleValue` | Zustandsübergänge für Accordion-Werte im `"single"`- und `"multiple"`-Modus |
| `ACCORDION_KEYS`, `nextTriggerIndex` | APG-Tastaturnavigationsregeln (`ArrowDown`, `ArrowUp`, `Home`, `End`) |
| `resolveAnimated`, `resolveExitTimeoutMs`, `initialPresenceState`, `nextPresenceState`, `enterFrameState`, `isExitTransitionEnd`, `canFinishExit`, `exitPresenceState`, `forceMountPresenceState` | Framework-unabhängige Mount-/Presence-Zustandsmaschine für Höhenübergänge |
| `ensureCollapsibleStyles(options?)`, `prefersReducedMotion()`, `subscribeReducedMotion(listener)` | Injiziert das gemeinsame Grid-Row-Transition-Stylesheet einmalig pro `Document` oder `ShadowRoot` (mit Unterstützung für `{ root, nonce }` und `<meta name="csp-nonce">`), prüft Reduced Motion und abonniert Änderungen |
| `createCollapsibleController`, `toReactProps`, `getCollapsibleTriggerProps`, `getCollapsibleContentProps` | Headless-Collapsible-Controller und ARIA/DOM-Prop-Helfer (auch mit `@zealakit/disclosure/attach` zur direkten DOM-Anbindung verfügbar) |

## License

MIT
