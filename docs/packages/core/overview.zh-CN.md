# @zealakit/disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Zealakit Disclosure 的无框架核心包。提供各框架适配器（`@zealakit/disclosure-react`、`@zealakit/disclosure-vue`、`@zealakit/disclosure-svelte` 和 `@zealakit/disclosure-vanilla`）共用的动画配置、样式注入工具、手风琴值模型、存在状态机和键盘导航规则，也可直接用于无头模式。

> **Note**
> 大多数应用应将 `@zealakit/disclosure` 与对应的框架适配器（`@zealakit/disclosure-react`、`@zealakit/disclosure-vue`、`@zealakit/disclosure-svelte` 或 `@zealakit/disclosure-vanilla`）以及 `@zealakit/ui-engine` 一同安装。仅在构建自定义适配器或直接使用无框架规则时才单独安装 `@zealakit/disclosure`。

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependency：`@zealakit/ui-engine`（`^1.0.0`），用于动画时序类型。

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

| 导出 | 说明 |
| --- | --- |
| `normalizeAnimationConfig(setting?)` | 将布尔值或 `AnimationConfig` 解析并净化为具体的默认时序配置 |
| `getAnimationStyle(config)` | 返回净化后的 `--collapsible-animation-*` CSS 自定义属性 |
| `DEFAULT_ANIMATION_DURATION`, `DEFAULT_ANIMATION_DELAY`, `DEFAULT_ANIMATION_EASING` | 默认动画时序常量（`200`、`0`、`"ease-in-out"`） |
| `isItemOpen`, `nextSingleValue`, `nextMultipleValue` | `"single"` 和 `"multiple"` 模式的手风琴值状态转换 |
| `ACCORDION_KEYS`, `nextTriggerIndex` | APG 键盘导航规则（`ArrowDown`、`ArrowUp`、`Home`、`End`） |
| `resolveAnimated`, `resolveExitTimeoutMs`, `initialPresenceState`, `nextPresenceState`, `enterFrameState`, `isExitTransitionEnd`, `canFinishExit`, `exitPresenceState`, `forceMountPresenceState` | 用于高度过渡的无框架挂载/存在状态机 |
| `ensureCollapsibleStyles(options?)`, `prefersReducedMotion()`, `subscribeReducedMotion(listener)` | 为每个 `Document` 或 `ShadowRoot` 注入一次共享的 grid-row 过渡样式表（支持 `{ root, nonce }` 和 `<meta name="csp-nonce">`），检查减少动画偏好并订阅其变化 |
| `createCollapsibleController`, `toReactProps`, `getCollapsibleTriggerProps`, `getCollapsibleContentProps` | 无头折叠控制器及 ARIA/DOM 属性辅助函数（也可配合 `@zealakit/disclosure/attach` 直接附加到 DOM） |

## License

MIT
