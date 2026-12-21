# @zealakit/disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Lõi không phụ thuộc framework cho Zealakit Disclosure. Cung cấp cấu hình animation dùng chung, hàm tiêm stylesheet, mô hình giá trị accordion, máy trạng thái presence và quy tắc điều hướng bàn phím được sử dụng bởi mọi framework adapter (`@zealakit/disclosure-react`, `@zealakit/disclosure-vue`, `@zealakit/disclosure-svelte`, và `@zealakit/disclosure-vanilla`), đồng thời có thể dùng trực tiếp ở chế độ headless.

> **Note**
> Phần lớn ứng dụng nên cài `@zealakit/disclosure` cùng với một framework adapter (`@zealakit/disclosure-react`, `@zealakit/disclosure-vue`, `@zealakit/disclosure-svelte`, hoặc `@zealakit/disclosure-vanilla`) và `@zealakit/ui-engine`. Chỉ cài riêng `@zealakit/disclosure` khi bạn tự xây dựng adapter hoặc dùng trực tiếp các quy tắc không phụ thuộc framework.

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependency: `@zealakit/ui-engine` (`^1.0.0`), dùng cho các kiểu thời gian animation.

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

| Export | Mô tả |
| --- | --- |
| `normalizeAnimationConfig(setting?)` | Chuẩn hóa và làm sạch boolean hoặc `AnimationConfig` thành cấu hình thời gian mặc định cụ thể |
| `getAnimationStyle(config)` | Trả về các biến CSS đã làm sạch cho `--collapsible-animation-*` |
| `DEFAULT_ANIMATION_DURATION`, `DEFAULT_ANIMATION_DELAY`, `DEFAULT_ANIMATION_EASING` | Các hằng số thời gian animation mặc định (`200`, `0`, `"ease-in-out"`) |
| `isItemOpen`, `nextSingleValue`, `nextMultipleValue` | Chuyển đổi trạng thái giá trị accordion cho chế độ `"single"` và `"multiple"` |
| `ACCORDION_KEYS`, `nextTriggerIndex` | Quy tắc điều hướng bàn phím APG (`ArrowDown`, `ArrowUp`, `Home`, `End`) |
| `resolveAnimated`, `resolveExitTimeoutMs`, `initialPresenceState`, `nextPresenceState`, `enterFrameState`, `isExitTransitionEnd`, `canFinishExit`, `exitPresenceState`, `forceMountPresenceState` | Máy trạng thái mount/present không phụ thuộc framework cho hiệu ứng chuyển tiếp chiều cao |
| `ensureCollapsibleStyles(options?)`, `prefersReducedMotion()`, `subscribeReducedMotion(listener)` | Tiêm stylesheet chuyển tiếp grid-row dùng chung một lần cho mỗi `Document` hoặc `ShadowRoot` (hỗ trợ `{ root, nonce }` và `<meta name="csp-nonce">`), kiểm tra reduced motion và đăng ký lắng nghe thay đổi reduced-motion |
| `createCollapsibleController`, `toReactProps`, `getCollapsibleTriggerProps`, `getCollapsibleContentProps` | Controller collapsible headless và các hàm trợ giúp prop ARIA/DOM (cũng khả dụng cùng `@zealakit/disclosure/attach` để gắn trực tiếp vào DOM) |

## License

MIT
