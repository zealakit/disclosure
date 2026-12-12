# @zealakit/disclosure-vanilla

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Vanilla JavaScript と静的 HTML 向けのヘッドレス Collapsible および Accordion です。状態管理、アクセシビリティ、組み込みの高さアニメーションを提供し、React、Vue、Svelte は不要です。見た目のスタイルは自由に設計できます。

`data-*` 属性を持つセマンティックな HTML を記述し、`createDisclosure()` を一度呼び出します。閉じアニメーションがきれいに折りたたまれるように、padding、border、background は content 要素の class（初期化時に `[data-collapsible-content-wrapper]` へ移動）に指定してください。

> **Note**
> Disclosure はフル機能の UI ライブラリの代替ではありません。既存のキット内の Accordion や Collapsible のスタイル変更が難しい場合、または大規模なデザインシステムを導入せずにこのプリミティブだけが必要な場合に使用してください。

## Install

### npm / bundler

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-vanilla @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies: `@zealakit/disclosure` および `@zealakit/ui-engine`（`^1.0.0-beta.3`）、共通ルールと生成 ID に使用されます。バンドラー（Vite、esbuild など）や ESM ビルドを指すブラウザーの import map と併用できます。

### CDN (static HTML)

本番環境では公開済みのバージョンを固定してください。バージョンなしの `latest` CDN URL は**使用しないでください**。

公開アーティファクト（ESM のみ）:

| File | 用途 |
| --- | --- |
| `dist/index.js` | ESM（バンドラー、import map、jsDelivr `/+esm`、esm.sh） |
| `dist/index.d.ts` | TypeScript 型定義 |

#### Native ESM CDN

```html
<script type="module">
  import { createDisclosure } from "https://cdn.jsdelivr.net/npm/@zealakit/disclosure-vanilla@1.1.0/+esm";

  const disclosure = createDisclosure();
</script>
```

esm.sh でも動作します:

```html
<script type="module">
  import { createDisclosure } from "https://esm.sh/@zealakit/disclosure-vanilla@1.1.0";

  const disclosure = createDisclosure();
</script>
```

### Migrating from 1.0

IIFE ビルド（`dist/index.global*.js`、`ZealakitDisclosure` グローバル、および `unpkg` / `jsdelivr` / `./global*` エントリ）は 1.1.0 で削除されました。代わりに ESM ビルドをインポートしてください:

```html
<!-- 1.0.0 -->
<script src="https://cdn.jsdelivr.net/npm/@zealakit/disclosure-vanilla@1.0.0/dist/index.global.min.js"></script>
<script>
  ZealakitDisclosure.createDisclosure();
</script>

<!-- 1.1.0+ -->
<script type="module">
  import { createDisclosure } from "https://cdn.jsdelivr.net/npm/@zealakit/disclosure-vanilla@1/+esm";
  createDisclosure();
</script>
```

## Public API

| Export | 説明 |
| --- | --- |
| `createDisclosure(root?)` | すべての `[data-disclosure]` / `[data-accordion]`（`document` またはルートノード配下）を初期化します |
| `createDisclosure({ root })` | 同上、オプションオブジェクト形式 |
| `DisclosureController.destroy()` | リスナーを削除し、content ノードを復元します |
| `DisclosureController.refresh()` | Destroy + 再スキャン（動的に挿入されたマークアップ用） |
| `DEFAULT_ANIMATION_DURATION` / `_DELAY` / `_EASING` | フレームワークパッケージと同じアニメーションデフォルト値 |
| `normalizeAnimationConfig` / `getAnimationStyle` | 共有アニメーションヘルパー |

## Markup

### Collapsible markup

| Attribute | 対象 | 説明 |
| --- | --- | --- |
| `data-disclosure` | root | Collapsible のルートを示します |
| `data-disclosure-trigger` | `<button type="button">` | 開閉トグルコントロール |
| `data-disclosure-content` | content 領域 | パネル本体 |
| `data-default-open` | root | 初期状態で展開します（デフォルト `false`） |
| `data-disabled` | root | 操作を無効化します |
| `data-force-mount` | content | 閉じた状態でも DOM に content を保持します |
| `data-animation` | root | `"false"` で高さアニメーションを無効化、`""` / `"true"` で有効化（デフォルト有効） |
| `data-animation-duration` | root | 長さ（ms、デフォルト `200`） |
| `data-animation-delay` | root | 遅延（ms、デフォルト `0`） |
| `data-animation-easing` | root | `ease-in-out`、`linear`、または任意の CSS timing function（デフォルト `ease-in-out`） |

初期化後のルート属性: `data-slot="collapsible"`、`data-state="open" \| "closed"`、無効時は `data-disabled`。トリガーには `aria-expanded` / `aria-controls` が設定されます。

### Accordion markup

```html
<div data-accordion data-accordion-type="single" data-collapsible>
  <section data-accordion-item data-value="item-1">
    <h3>
      <button type="button" data-accordion-trigger>
        First item
      </button>
    </h3>
    <div id="accordion-content-1" data-accordion-content hidden>
      First content
    </div>
  </section>
</div>
```

| Attribute | 対象 | 説明 |
| --- | --- | --- |
| `data-accordion` | root | Accordion のルートを示します |
| `data-accordion-type` | root | `single`（デフォルト）\| `multiple` |
| `data-collapsible` | root | single モードで開いている項目を閉じられるようにします |
| `data-default-value` | root | 初期値（`multiple` の場合はスペースまたはカンマ区切り） |
| `data-disabled` | root または item | ルートまたは単一項目を無効化します |
| `data-accordion-item` + `data-value` | item | 安定した項目 ID |
| `data-accordion-trigger` | `<button>` | 項目のトリガー（`h2`–`h6` 内に配置することを推奨） |
| `data-accordion-content` | panel | 項目のコンテンツ領域 |
| Animation attrs | root | Collapsible と同じ |

キーボード（有効なトリガー）: `ArrowDown` / `ArrowUp` / `Home` / `End`。ネストされたアコーディオンは独立して動作します。

### Animation

高さアニメーションは CSS `grid-template-rows`（`minmax(0, 0fr)` ↔ `minmax(0, 1fr)`）を使用し、デフォルトで有効です（Overlay: 無効、デフォルト duration 200ms 対 160ms、`type` / `direction` なし）。`prefers-reduced-motion: reduce` はモーションを無効にします。`data-force-mount` が設定されていない限り、終了トランジション中はマウントされたままになり、その後デタッチされます。

content ビューポート上の CSS 変数:

- `--collapsible-animation-duration`
- `--collapsible-animation-easing`
- `--collapsible-animation-delay`

## Usage

### Quick start

```html
<div data-disclosure>
  <button type="button" data-disclosure-trigger aria-expanded="false">
    Toggle content
  </button>
  <div id="content-1" data-disclosure-content hidden>
    Content
  </div>
</div>

<script type="module">
  import { createDisclosure } from "@zealakit/disclosure-vanilla";
  const disclosure = createDisclosure();
  // disclosure.refresh() after inserting new markup
  // disclosure.destroy() when tearing down
</script>
```

## Lifecycle

```ts
const disclosure = createDisclosure(document.getElementById("app"));

// After dynamically inserting markup:
disclosure.refresh();

// On page teardown / SPA unmount:
disclosure.destroy();
```

同じルートに対して `createDisclosure()` を 2 回呼び出しても重複したリスナーは登録されません。マークアップが変更された場合は `refresh()` または `destroy()` + `createDisclosure()` を使用してください。

## Styling hooks

ヘッドレス — テーマやアイコンはありません。独自の CSS と以下でスタイルを設定します:

- `data-slot` — `collapsible`, `collapsible-trigger`, `collapsible-content`, `accordion`, `accordion-item`, `accordion-heading`, `accordion-trigger`, `accordion-content`
- `data-state` — `open` \| `closed`
- `data-disabled`

見た目の装飾は content 要素の class/style に記述してください（`[data-collapsible-content-wrapper]` に適用されます）。

## Agent Skill

エージェント向けの実践ガイド: [skills/disclosure-vanilla.md](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vanilla.md)

## License

MIT © Zealakit
