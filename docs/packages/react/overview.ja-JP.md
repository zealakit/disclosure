# @zealakit/disclosure-react

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

React 向けのヘッドレス Collapsible および Accordion です。状態管理、コンポジション、アクセシビリティ、組み込みの高さアニメーションを提供します。見た目のスタイルは自由に設計できます。

padding、border、background は `CollapsibleContent` / `AccordionContent` の `className`（または `[data-collapsible-content-wrapper]`）に指定してください。これらのスタイルはクリップされるコンテンツパネルに適用されるため、閉じアニメーションがきれいに折りたたまれます。

> **Note**
> Disclosure はフル機能の UI ライブラリの代替ではありません。既存のキット内の Accordion や Collapsible のスタイル変更が難しい場合、または大規模なデザインシステムを導入せずにこのプリミティブだけが必要な場合に使用してください。

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-react @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies: `react`、`react-dom`（`^18.0.0 || ^19.0.0`）、`@zealakit/disclosure`、`@zealakit/ui-engine`（`^1.0.0`）。

## Collapsible

### Quick start

```tsx
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@zealakit/disclosure-react";

export function Example() {
  return (
    <Collapsible>
      <CollapsibleTrigger>Toggle</CollapsibleTrigger>
      <CollapsibleContent>Content</CollapsibleContent>
    </Collapsible>
  );
}
```

### `Collapsible` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期展開状態 |
| `open` | `boolean` | — | 制御された展開状態 |
| `onOpenChange` | `(open: boolean) => void` | — | 展開状態を変更する必要があるときに呼ばれます |
| `disabled` | `boolean` | `false` | collapsible 全体を無効化します |
| `animation` | `boolean \| AnimationConfig` | `true` | 高さの展開/折りたたみアニメーション。`false` で無効化、オブジェクトを渡してカスタマイズできます |
| `children` | `ReactNode` | — | 合成パーツ（`Trigger`、`Content` など） |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | ルート要素に転送されます |

ルート属性: `data-slot="collapsible"`、`data-state="open" | "closed"`、無効時は `data-disabled`。

### `CollapsibleTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits root | このトリガーを無効化します |
| `children` | `ReactNode` | — | トリガーのラベル / コンテンツ |
| `...button props` | `ButtonHTMLAttributes` | — | ネイティブの `<button>` に転送されます |

`aria-expanded`、`aria-controls`、`data-slot="collapsible-trigger"`、および `data-state` を設定します。

### `CollapsibleContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | 閉じた状態でも DOM にコンテンツを保持します |
| `children` | `ReactNode` | — | パネル本体 |
| `className` / `style` | — | — | **内側**のコンテンツラッパーに適用されます（アニメーション中にクリップされます） |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | 内側のラッパーに転送されます |

アニメーションするビューポートが高さとクリッピングを管理します。border/padding は `[data-slot="collapsible-content"]` を通じてビューポートだけに適用するのではなく、`className` / ラッパーに指定してください。

### Controlled usage

```tsx
const [open, setOpen] = useState(false);

<Collapsible open={open} onOpenChange={setOpen}>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</Collapsible>
```

### Animation configuration

```tsx
<Collapsible
  animation={{ duration: 300, delay: 50, easing: "linear" }}
>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</Collapsible>
```

```tsx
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

コンテンツビューポートに設定される CSS 変数:

- `--collapsible-animation-duration`
- `--collapsible-animation-easing`
- `--collapsible-animation-delay`

### `forceMount`

```tsx
<CollapsibleContent forceMount>
  Stays mounted while closed (`inert`; `hidden` when not animated).
</CollapsibleContent>
```

## Accordion

### Quick start

```tsx
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@zealakit/disclosure-react";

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
| `children` | `ReactNode` | — | `AccordionItem` の子要素 |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | ルート要素に転送されます |

アニメーション関連の prop は Accordion ルートが所有し、すべての項目に継承されます。項目ごとのアニメーション上書きはありません。

### `Accordion` props (`type="single"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | 制御された開いている項目 |
| `defaultValue` | `string \| null` | `null` | 非制御時の初期項目 |
| `collapsible` | `boolean` | `false` | 開いている項目を閉じられるようにします |
| `onValueChange` | `(value: string \| null) => void` | — | 値変更時のコールバック |

### `Accordion` props (`type="multiple"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | 制御された開いている項目一覧 |
| `defaultValue` | `string[]` | `[]` | 非制御時の初期項目一覧 |
| `onValueChange` | `(value: string[]) => void` | — | 値変更時のコールバック |

`collapsible` は multiple モードでは適用されません。

### `AccordionItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | 安定した項目 ID |
| `disabled` | `boolean` | `false` | この項目を無効化します |
| `children` | `ReactNode` | — | Trigger + content |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | 項目ルートに転送されます |

### `AccordionTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits | このトリガーを無効化します |
| `children` | `ReactNode` | — | トリガーラベル |
| `...button props` | `ButtonHTMLAttributes` | — | ネイティブの `<button>` に転送されます |

キーボード: Arrow Up/Down、Home、End。

### `AccordionContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | 閉じた状態でもコンテンツをマウントしたままにします |
| `children` | `ReactNode` | — | パネル本体 |
| `className` / `style` | — | — | 内側のクリップされるラッパーに適用されます |
| `...section props` | — | — | 内側のラッパーに転送されます |

### Multiple mode example

```tsx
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

```tsx
<Accordion
  type="single"
  collapsible
  animation={{ duration: 300, easing: "ease-in-out", delay: 0 }}
>
  ...
</Accordion>
```

## Next.js App Router

このパッケージのクライアントエントリには `"use client"` が含まれています。Next.js App Router でイベントハンドラを渡す場合や React フックを使う場合は、自身のコンポーネントファイルの先頭にも `"use client"` を追加してください — 例:

```tsx
// app/components/faq.tsx
"use client";

import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@zealakit/disclosure-react";

export function Faq() {
  return (
    <Collapsible>
      <CollapsibleTrigger>Toggle</CollapsibleTrigger>
      <CollapsibleContent>Content</CollapsibleContent>
    </Collapsible>
  );
}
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

AI コーディングエージェント向けの React 実践ガイド: [disclosure-react skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-react.md)。

## License

MIT © Zealakit
