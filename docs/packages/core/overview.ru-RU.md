# @zealakit/disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Независимое от фреймворка ядро для Zealakit Disclosure. Предоставляет общую конфигурацию анимации, помощник для инъекции таблицы стилей, модель значений аккордеона, конечный автомат присутствия и правила навигации с клавиатуры, используемые всеми адаптерами фреймворков (`@zealakit/disclosure-react`, `@zealakit/disclosure-vue`, `@zealakit/disclosure-svelte` и `@zealakit/disclosure-vanilla`), а также доступные напрямую в headless-режиме.

> **Note**
> Большинству приложений следует устанавливать `@zealakit/disclosure` вместе с адаптером фреймворка (`@zealakit/disclosure-react`, `@zealakit/disclosure-vue`, `@zealakit/disclosure-svelte` или `@zealakit/disclosure-vanilla`) и `@zealakit/ui-engine`. Устанавливайте `@zealakit/disclosure` отдельно только при создании собственного адаптера или прямом использовании правил без фреймворка.

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependency: `@zealakit/ui-engine` (`^1.0.0`), используется для типов времени анимации.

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

| Export | Описание |
| --- | --- |
| `normalizeAnimationConfig(setting?)` | Преобразует и очищает boolean или `AnimationConfig` в конкретные значения тайминга по умолчанию |
| `getAnimationStyle(config)` | Возвращает очищенные пользовательские CSS-свойства для `--collapsible-animation-*` |
| `DEFAULT_ANIMATION_DURATION`, `DEFAULT_ANIMATION_DELAY`, `DEFAULT_ANIMATION_EASING` | Константы тайминга анимации по умолчанию (`200`, `0`, `"ease-in-out"`) |
| `isItemOpen`, `nextSingleValue`, `nextMultipleValue` | Переходы состояния значений аккордеона для режимов `"single"` и `"multiple"` |
| `ACCORDION_KEYS`, `nextTriggerIndex` | Правила навигации с клавиатуры APG (`ArrowDown`, `ArrowUp`, `Home`, `End`) |
| `resolveAnimated`, `resolveExitTimeoutMs`, `initialPresenceState`, `nextPresenceState`, `enterFrameState`, `isExitTransitionEnd`, `canFinishExit`, `exitPresenceState`, `forceMountPresenceState` | Независимый от фреймворка конечный автомат mount/present для переходов высоты |
| `ensureCollapsibleStyles(options?)`, `prefersReducedMotion()`, `subscribeReducedMotion(listener)` | Однократно внедряет общую таблицу стилей grid-row перехода для каждого `Document` или `ShadowRoot` (с поддержкой `{ root, nonce }` и `<meta name="csp-nonce">`), проверяет предпочтение уменьшенного движения и подписывается на его изменения |
| `createCollapsibleController`, `toReactProps`, `getCollapsibleTriggerProps`, `getCollapsibleContentProps` | Headless-контроллер collapsible и помощники ARIA/DOM-пропсов (также доступны с `@zealakit/disclosure/attach` для прямого подключения к DOM) |

## License

MIT
