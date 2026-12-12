# @zealakit/disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Zealakit Disclosure 用のフレームワーク非依存コアです。すべてのフレームワークアダプター（`@zealakit/disclosure-react`、`@zealakit/disclosure-vue`、`@zealakit/disclosure-svelte`、および `@zealakit/disclosure-vanilla`）で使用される共通のアニメーション設定、スタイルシート注入ヘルパー、アコーディオン値モデル、プレゼンスステートマシン、およびキーボードナビゲーションルールを提供し、ヘッドレス用途で直接使用することもできます。

> **Note**
> ほとんどのアプリケーションでは、`@zealakit/disclosure` をフレームワークアダプター（`@zealakit/disclosure-react`、`@zealakit/disclosure-vue`、`@zealakit/disclosure-svelte`、または `@zealakit/disclosure-vanilla`）および `@zealakit/ui-engine` と一緒にインストールしてください。カスタムアダプターを構築する場合やフレームワーク非依存ルールを直接使用する場合にのみ `@zealakit/disclosure` を単独でインストールしてください。

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependency: `@zealakit/ui-engine`（`^1.0.0-beta.3`）、アニメーションタイミング型に使用されます。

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

| Export | 説明 |
| --- | --- |
| `normalizeAnimationConfig(setting?)` | boolean または `AnimationConfig` を具体的なデフォルトタイミング設定に解決します |
| `getAnimationStyle(config)` | `--collapsible-animation-*` 用の CSS カスタムプロパティを返します |
| `DEFAULT_ANIMATION_DURATION`, `DEFAULT_ANIMATION_DELAY`, `DEFAULT_ANIMATION_EASING` | デフォルトのアニメーションタイミング定数（`200`、`0`、`"ease-in-out"`） |
| `isItemOpen`, `nextSingleValue`, `nextMultipleValue` | `"single"` および `"multiple"` モード用のアコーディオン値状態遷移 |
| `ACCORDION_KEYS`, `nextTriggerIndex` | APG キーボードナビゲーションルール（`ArrowDown`、`ArrowUp`、`Home`、`End`） |
| `resolveAnimated`, `initialPresenceState`, `nextPresenceState`, `enterFrameState`, `isExitTransitionEnd` | 高さトランジション用のフレームワーク非依存マウント/プレゼンスステートマシン |
| `ensureCollapsibleStyles()`, `prefersReducedMotion()` | 共有の grid-row トランジションスタイルシートを一度だけ注入し、reduced motion を確認します |

## License

MIT
