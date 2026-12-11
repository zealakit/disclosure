# @zealakit/disclosure-vue

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Vue 3 向けのヘッドレス Collapsible および Accordion です。組み込みの高さアニメーションがデフォルトで有効になっています。見た目のスタイルは自由に設計できます。

padding、border、background は `CollapsibleContent` / `AccordionContent` の `class`（または `[data-collapsible-content-wrapper]`）に指定してください。これらのスタイルはクリップされるコンテンツパネルに適用されるため、閉じアニメーションがきれいに折りたたまれます。

> **Note**
> Disclosure はフル機能の UI ライブラリの代替ではありません。既存のキット内の Accordion や Collapsible のスタイル変更が難しい場合、または大規模なデザインシステムを導入せずにこのプリミティブだけが必要な場合に使用してください。

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-vue @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies: `vue` (^3.5)、`@zealakit/disclosure`、`@zealakit/ui-engine`（`^1.0.0-beta.3`）。

## Collapsible

### Quick start

```vue
<script setup lang="ts">
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@zealakit/disclosure-vue";
</script>

<template>
  <Collapsible>
    <CollapsibleTrigger>Toggle</CollapsibleTrigger>
    <CollapsibleContent>Content</CollapsibleContent>
  </Collapsible>
</template>
```

### `Collapsible` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期展開状態 |
| `open` | `boolean` | — | 制御された展開状態（`v-model:open`） |
| `disabled` | `boolean` | `false` | collapsible 全体を無効化します |
| `animation` | `boolean \| AnimationConfig` | `true` | 高さの展開/折りたたみアニメーション。`false` で無効化、オブジェクトを渡してカスタマイズできます |

### `Collapsible` events

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `boolean` | `v-model:open` の更新 |
| `openChange` | `boolean` | 展開状態変更のコールバック |

ルート属性: `data-slot="collapsible"`、`data-state="open" | "closed"`、無効時は `data-disabled`。

### `CollapsibleTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits root | このトリガーを無効化します |

`aria-expanded`、`aria-controls`、`data-slot="collapsible-trigger"`、および `data-state` を設定します。追加の属性はネイティブの `<button>` にフォールスルーされます。

### `CollapsibleContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | 閉じた状態でも DOM にコンテンツを保持します |

`class` / `style` およびその他の属性は**内側**のコンテンツラッパーに適用されます（アニメーション中にクリップされます）。border/padding はそこに指定することを推奨します。

### Controlled usage

```vue
<script setup lang="ts">
import { ref } from "vue";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@zealakit/disclosure-vue";

const open = ref(false);
</script>

<template>
  <Collapsible v-model:open="open">
    <CollapsibleTrigger>Toggle</CollapsibleTrigger>
    <CollapsibleContent>Content</CollapsibleContent>
  </Collapsible>
</template>
```

### Animation configuration

```vue
<Collapsible
  :animation="{ duration: 300, delay: 50, easing: 'linear' }"
>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</Collapsible>
```

```vue
<Collapsible :animation="false">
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

```vue
<CollapsibleContent force-mount>
  Stays mounted while closed (`inert`; `hidden` when not animated).
</CollapsibleContent>
```

## Accordion

### Quick start

```vue
<script setup lang="ts">
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@zealakit/disclosure-vue";
</script>

<template>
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
</template>
```

### `Accordion` props (shared)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `"single" \| "multiple"` | `"single"` | 選択モード |
| `animation` | `boolean \| AnimationConfig` | `true` | 項目パネルの高さアニメーション（すべての項目で共有）。`false` で無効化、オブジェクトを渡してカスタマイズできます |
| `disabled` | `boolean` | `false` | accordion 全体を無効化します |

アニメーション関連の prop は Accordion ルートが所有し、すべての項目に継承されます。

### `Accordion` props (`type="single"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | 制御された開いている項目（`v-model:value`） |
| `defaultValue` | `string \| null` | `null` | 非制御時の初期項目 |
| `collapsible` | `boolean` | `false` | 開いている項目を閉じられるようにします |

### `Accordion` props (`type="multiple"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | 制御された開いている項目一覧（`v-model:value`） |
| `defaultValue` | `string[]` | `[]` | 非制御時の初期項目一覧 |

`collapsible` は multiple モードでは適用されません。

### `Accordion` events

| Event | Payload | Description |
| --- | --- | --- |
| `update:value` | `string \| null \| string[]` | `v-model:value` の更新 |
| `valueChange` | `string \| null \| string[]` | 値変更時のコールバック |

### `AccordionItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | 安定した項目 ID |
| `disabled` | `boolean` | `false` | この項目を無効化します |

### `AccordionTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits | このトリガーを無効化します |

キーボード: Arrow Up/Down、Home、End。

### `AccordionContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | 閉じた状態でもコンテンツをマウントしたままにします |

`class` / `style` は内側のクリップされるラッパーに適用されます。

### Multiple mode example

```vue
<Accordion type="multiple" :default-value="['general']">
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

```vue
<Accordion
  type="single"
  collapsible
  :animation="{ duration: 300, easing: 'ease-in-out', delay: 0 }"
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

AI コーディングエージェント向けの Vue 実践ガイド: [disclosure-vue skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vue.md)。

## License

MIT © Zealakit
