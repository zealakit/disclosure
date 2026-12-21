# @zealakit/disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

ແກນຫຼັກທີ່ບໍ່ຂຶ້ນກັບ framework ສຳລັບ Zealakit Disclosure. ໃຫ້ການຕັ້ງຄ່າ animation ທີ່ໃຊ້ຮ່ວມກັນ, ຕົວຊ່ວຍແຊກ stylesheet, ໂມເດວຄ່າ accordion, state machine ຂອງ presence ແລະ ກົດລະບຽບການນຳທາງດ້ວຍແປ້ນພິມ ທີ່ໃຊ້ໂດຍທຸກ framework adapter (`@zealakit/disclosure-react`, `@zealakit/disclosure-vue`, `@zealakit/disclosure-svelte`, ແລະ `@zealakit/disclosure-vanilla`) ແລະ ສາມາດໃຊ້ໂດຍກົງສຳລັບການໃຊ້ງານແບບ headless.

> **Note**
> ແອັບພລິເຄຊັນສ່ວນໃຫຍ່ຄວນຕິດຕັ້ງ `@zealakit/disclosure` ຮ່ວມກັບ framework adapter (`@zealakit/disclosure-react`, `@zealakit/disclosure-vue`, `@zealakit/disclosure-svelte`, ຫຼື `@zealakit/disclosure-vanilla`) ແລະ `@zealakit/ui-engine`. ຕິດຕັ້ງ `@zealakit/disclosure` ແຍກຕ່າງຫາກສະເພາະເມື່ອສ້າງ adapter ເອງ ຫຼື ໃຊ້ກົດລະບຽບທີ່ບໍ່ຂຶ້ນກັບ framework ໂດຍກົງ.

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependency: `@zealakit/ui-engine` (`^1.0.0`), ໃຊ້ສຳລັບຊະນິດຂໍ້ມູນເວລາ animation.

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

| Export | ຄຳອະທິບາຍ |
| --- | --- |
| `normalizeAnimationConfig(setting?)` | ແປງ ແລະ ກັ່ນຕອງ boolean ຫຼື `AnimationConfig` ເປັນຄ່າເລີ່ມຕົ້ນຂອງເວລາທີ່ຊັດເຈນ |
| `getAnimationStyle(config)` | ສົ່ງຄືນ CSS custom properties ທີ່ກັ່ນຕອງແລ້ວສຳລັບ `--collapsible-animation-*` |
| `DEFAULT_ANIMATION_DURATION`, `DEFAULT_ANIMATION_DELAY`, `DEFAULT_ANIMATION_EASING` | ຄ່າຄົງທີ່ເວລາ animation ເລີ່ມຕົ້ນ (`200`, `0`, `"ease-in-out"`) |
| `isItemOpen`, `nextSingleValue`, `nextMultipleValue` | ການປ່ຽນສະຖານະຄ່າ accordion ສຳລັບໂໝດ `"single"` ແລະ `"multiple"` |
| `ACCORDION_KEYS`, `nextTriggerIndex` | ກົດລະບຽບການນຳທາງດ້ວຍແປ້ນພິມ APG (`ArrowDown`, `ArrowUp`, `Home`, `End`) |
| `resolveAnimated`, `resolveExitTimeoutMs`, `initialPresenceState`, `nextPresenceState`, `enterFrameState`, `isExitTransitionEnd`, `canFinishExit`, `exitPresenceState`, `forceMountPresenceState` | State machine mount/present ທີ່ບໍ່ຂຶ້ນກັບ framework ສຳລັບ transition ຄວາມສູງ |
| `ensureCollapsibleStyles(options?)`, `prefersReducedMotion()`, `subscribeReducedMotion(listener)` | ແຊກ stylesheet grid-row transition ທີ່ໃຊ້ຮ່ວມກັນຄັ້ງດຽວຕໍ່ `Document` ຫຼື `ShadowRoot` (ຮອງຮັບ `{ root, nonce }` ແລະ `<meta name="csp-nonce">`), ກວດສອບ reduced motion ແລະ ຕິດຕາມການປ່ຽນແປງ reduced-motion |
| `createCollapsibleController`, `toReactProps`, `getCollapsibleTriggerProps`, `getCollapsibleContentProps` | ຕົວຄວບຄຸມ collapsible ແບບ headless ແລະ ຕົວຊ່ວຍ prop ARIA/DOM (ສາມາດໃຊ້ຮ່ວມກັບ `@zealakit/disclosure/attach` ສຳລັບການເຊື່ອມຕໍ່ DOM ໂດຍກົງ) |

## License

MIT
