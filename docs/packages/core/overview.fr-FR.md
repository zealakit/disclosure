# @zealakit/disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Cœur sans framework pour Zealakit Disclosure. Fournit la configuration d'animation partagée, l'assistant d'injection de feuille de style, le modèle de valeur d'accordéon, la machine à états de présence et les règles de navigation clavier utilisées par chaque adaptateur de framework (`@zealakit/disclosure-react`, `@zealakit/disclosure-vue`, `@zealakit/disclosure-svelte` et `@zealakit/disclosure-vanilla`), et disponible directement pour un usage headless.

> **Note**
> La plupart des applications doivent installer `@zealakit/disclosure` avec un adaptateur de framework (`@zealakit/disclosure-react`, `@zealakit/disclosure-vue`, `@zealakit/disclosure-svelte` ou `@zealakit/disclosure-vanilla`) et `@zealakit/ui-engine`. N'installez `@zealakit/disclosure` seul que pour créer un adaptateur personnalisé ou consommer directement les règles sans framework.

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependency : `@zealakit/ui-engine` (`^1.0.0`), utilisé pour les types de temporisation d'animation.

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
| `normalizeAnimationConfig(setting?)` | Résout et assainit un boolean ou `AnimationConfig` en valeurs de temporisation par défaut concrètes |
| `getAnimationStyle(config)` | Retourne les propriétés CSS personnalisées assainies pour `--collapsible-animation-*` |
| `DEFAULT_ANIMATION_DURATION`, `DEFAULT_ANIMATION_DELAY`, `DEFAULT_ANIMATION_EASING` | Constantes de temporisation d'animation par défaut (`200`, `0`, `"ease-in-out"`) |
| `isItemOpen`, `nextSingleValue`, `nextMultipleValue` | Transitions d'état de valeur d'accordéon pour les modes `"single"` et `"multiple"` |
| `ACCORDION_KEYS`, `nextTriggerIndex` | Règles de navigation clavier APG (`ArrowDown`, `ArrowUp`, `Home`, `End`) |
| `resolveAnimated`, `resolveExitTimeoutMs`, `initialPresenceState`, `nextPresenceState`, `enterFrameState`, `isExitTransitionEnd`, `canFinishExit`, `exitPresenceState`, `forceMountPresenceState` | Machine à états mount/present sans framework pour les transitions de hauteur |
| `ensureCollapsibleStyles(options?)`, `prefersReducedMotion()`, `subscribeReducedMotion(listener)` | Injecte une seule fois la feuille de style partagée de transition grid-row par `Document` ou `ShadowRoot` (avec prise en charge de `{ root, nonce }` et `<meta name="csp-nonce">`), vérifie reduced motion et s'abonne à ses changements |
| `createCollapsibleController`, `toReactProps`, `getCollapsibleTriggerProps`, `getCollapsibleContentProps` | Contrôleur collapsible headless et utilitaires de props ARIA/DOM (également utilisables avec `@zealakit/disclosure/attach` pour un attachement DOM direct) |

## License

MIT
