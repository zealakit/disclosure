# @zealakit/disclosure-svelte

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Svelte 5.20 以降向けのヘッドレス Collapsible および Accordion です。組み込みの高さアニメーションがデフォルトで有効になっています。見た目のスタイルは自由に設計できます。

padding、border、background は `CollapsibleContent` / `AccordionContent` の `class`（または `[data-collapsible-content-wrapper]`）に指定してください。これらのスタイルはクリップされるコンテンツパネルに適用されるため、閉じアニメーションがきれいに折りたたまれます。

> **Note**
> Disclosure はフル機能の UI ライブラリの代替ではありません。既存のキット内の Accordion や Collapsible のスタイル変更が難しい場合、または大規模なデザインシステムを導入せずにこのプリミティブだけが必要な場合に使用してください。

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-svelte @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies: `svelte` (^5)、`@zealakit/disclosure`、`@zealakit/ui-engine`（`^1.0.0-beta.3`）。

## Collapsible

### Quick start

```svelte
<script lang="ts">
  import {
    Collapsible,
    CollapsibleTrigger,
    CollapsibleContent,
  } from "@zealakit/disclosure-svelte";
</script>

<Collapsible>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</Collapsible>
```

### `Collapsible` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期展開状態 |
| `open` | `boolean` | — | 制御された展開状態（`bind:open`） |
| `onOpenChange` | `(open: boolean) => void` | — | 展開状態を変更する必要があるときに呼ばれます |
| `disabled` | `boolean` | `false` | collapsible 全体を無効化します |
| `animation` | `boolean \| AnimationConfig` | `true` | 高さの展開/折りたたみアニメーション。`false` で無効化、オブジェクトを渡してカスタマイズできます |
| `class` / other attrs | — | — | ルート要素に転送されます |

ルート属性: `data-slot="collapsible"`、`data-state="open" | "closed"`、無効時は `data-disabled`。

### `CollapsibleTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits root | このトリガーを無効化します |
| `class` / other attrs | — | — | ネイティブの `<button>` に転送されます |

`aria-expanded`、`aria-controls`、`data-slot="collapsible-trigger"`、および `data-state` を設定します。

### `CollapsibleContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | 閉じた状態でも DOM にコンテンツを保持します |
| `class` / `style` | — | — | **内側**のコンテンツラッパーに適用されます（アニメーション中にクリップされます） |
| other attrs | — | — | 内側のラッパーに転送されます |

border/padding はアニメーションするビューポートだけでなく、コンテンツラッパーに指定してください。

### Controlled usage

```svelte
<script lang="ts">
  import {
    Collapsible,
    CollapsibleTrigger,
    CollapsibleContent,
  } from "@zealakit/disclosure-svelte";

  let open = $state(false);
</script>

<Collapsible bind:open>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</Collapsible>
```

### Animation configuration

```svelte
<Collapsible
  animation={{ duration: 300, delay: 50, easing: "linear" }}
>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</Collapsible>
```

```svelte
<Collapsible animation={false}>
  <CollapsibleTrigger>Instant</CollapsibleTrigger>
  <CollapsibleContent>No height transition</CollapsibleContent>
</Collapsible>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | 設定オブジェクト指定時は `true` | アニメーションをオフにするには `false` を指定します。 |
| `duration` | `number` | `200` | ミリ秒。 |
| `delay` | `number` | `0` | ミリ秒。 |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`、`linear`、または任意の CSS timing function。 |
| `...` | — | — | デフォルトを使う場合は `true`、無効にする場合は `false` を渡します。 |

アニメーションは**デフォルトで有効**（Overlay: 無効）で、デフォルト duration は 200ms（Overlay: 160ms）、`type` / `direction` はありません: Disclosure には組み込みの高さトランジションが 1 つだけあります。

アニメーションが無効な場合、開閉は即座に更新され、duration/delay は無視されます。`prefers-reduced-motion: reduce` もモーションを無効にします。

コンテンツビューポート上の CSS 変数:

- `--collapsible-animation-duration`
- `--collapsible-animation-easing`
- `--collapsible-animation-delay`

### `forceMount`

```svelte
<CollapsibleContent forceMount>
  Stays mounted while closed (`inert`; `hidden` when not animated).
</CollapsibleContent>
```

## Accordion

### Quick start

```svelte
<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@zealakit/disclosure-svelte";
</script>

<Accordion type="single" collapsible>
  <AccordionItem value="general">
    <AccordionTrigger>General</AccordionTrigger>
    <AccordionContent>General content</AccordionContent>
  </AccordionItem>
  <AccordionItem value="advanced">
    <AccordionTrigger>Advanced</AccordionTrigger>
    <AccordionContent>Advanced content</AccordionContent>
  </AccordionItem>
</Accordion>
```

### `Accordion` props (shared)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `"single" \| "multiple"` | `"single"` | 選択モード |
| `animation` | `boolean \| AnimationConfig` | `true` | 項目パネルの高さアニメーション（すべての項目で共有）。`false` で無効化、オブジェクトを渡してカスタマイズできます |
| `disabled` | `boolean` | `false` | accordion 全体を無効化します |
| `class` / other attrs | — | — | ルート要素に転送されます |

アニメーション関連の prop は Accordion ルートが所有し、すべての項目に継承されます。

### `Accordion` props (`type="single"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | 制御された開いている項目（`bind:value`） |
| `defaultValue` | `string \| null` | `null` | 非制御時の初期項目 |
| `collapsible` | `boolean` | `false` | 開いている項目を閉じられるようにします |
| `onValueChange` | `(value: string \| null) => void` | — | 値変更時のコールバック |

### `Accordion` props (`type="multiple"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | 制御された開いている項目一覧（`bind:value`） |
| `defaultValue` | `string[]` | `[]` | 非制御時の初期項目一覧 |
| `onValueChange` | `(value: string[]) => void` | — | 値変更時のコールバック |

`collapsible` は multiple モードでは適用されません。

### `AccordionItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | 安定した項目 ID |
| `disabled` | `boolean` | `false` | この項目を無効化します |
| `class` / other attrs | — | — | 項目ルートに転送されます |

### `AccordionTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits | このトリガーを無効化します |
| `class` / other attrs | — | — | ネイティブの `<button>` に転送されます |

キーボード: Arrow Up/Down、Home、End。

### `AccordionContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | 閉じた状態でもコンテンツをマウントしたままにします |
| `class` / `style` | — | — | 内側のクリップされるラッパーに適用されます |
| other attrs | — | — | 内側のラッパーに転送されます |

### Multiple mode example

```svelte
<Accordion type="multiple" defaultValue={["general"]}>
  <AccordionItem value="general">
    <AccordionTrigger>General</AccordionTrigger>
    <AccordionContent>General content</AccordionContent>
  </AccordionItem>
  <AccordionItem value="advanced">
    <AccordionTrigger>Advanced</AccordionTrigger>
    <AccordionContent>Advanced content</AccordionContent>
  </AccordionItem>
</Accordion>
```

### Animation configuration

```svelte
<Accordion
  type="single"
  collapsible
  animation={{ duration: 300, easing: "ease-in-out", delay: 0 }}
>
  ...
</Accordion>
```

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-slot` | root / trigger / content | CSS でパーツを指定します |
| `data-state` | `"open" \| "closed"` | 開閉状態のスタイリング |
| `data-disabled` | 無効時 | 無効状態のスタイリング |
| `data-collapsible-content-wrapper` | 内側パネル | border、padding、background |
| `data-animated` | コンテンツビューポート | 高さアニメーションが有効なときに付与されます |

## Agent Skill

AI コーディングエージェント向けの Svelte 実践ガイド: [disclosure-svelte skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-svelte.md)。

## License

MIT © Zealakit
