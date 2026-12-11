# @zealakit/disclosure-vue

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

适用于 Vue 3 的无样式（headless）Collapsible 和 Accordion。内置高度动画，默认启用。视觉样式完全由你掌控。

通过 `CollapsibleContent` / `AccordionContent` 上的 `class`（或 `[data-collapsible-content-wrapper]`）来设置内边距、边框和背景。这些样式会作用在被裁剪的内容面板上，从而让收起动画平滑收拢。

> **Note**
> Disclosure 不是完整 UI 库的替代品。适合在组件库里的 Accordion/Collapsible 难以定制时使用 — 或者你只需要这一个基础组件，而不想引入整套大型设计系统。

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-vue @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies：`vue`（^3.5）、`@zealakit/disclosure`、`@zealakit/ui-engine`（`^1.0.0-beta.2`）。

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
| `defaultOpen` | `boolean` | `false` | 非受控模式下的初始展开状态 |
| `open` | `boolean` | — | 受控的展开状态（`v-model:open`） |
| `disabled` | `boolean` | `false` | 禁用整个 collapsible |
| `animation` | `boolean \| AnimationConfig` | `true` | 高度展开/收起动画。`false` 关闭；传入对象可自定义 |

### `Collapsible` events

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `boolean` | `v-model:open` 更新 |
| `openChange` | `boolean` | 展开状态变更回调 |

根元素属性：`data-slot="collapsible"`、`data-state="open" | "closed"`，禁用时带有 `data-disabled`。

### `CollapsibleTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits root | 禁用此触发器 |

会设置 `aria-expanded`、`aria-controls`、`data-slot="collapsible-trigger"` 和 `data-state`。额外的 attribute 会透传给原生 `<button>`。

### `CollapsibleContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | 收起时仍将内容保留在 DOM 中 |

`class` / `style` 及其他 attrs 会应用于**内部**内容包装层（动画期间会被裁剪）。建议把边框/内边距放在这里。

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
| `enabled` | `boolean` | 传入配置时为 `true` | 设为 `false` 关闭动画。 |
| `duration` | `number` | `200` | 毫秒。 |
| `delay` | `number` | `0` | 毫秒。 |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`、`linear` 或任意 CSS timing function。 |
| `...` | — | — | 传 `true` 使用默认值，传 `false` 关闭。 |

动画**默认开启**（Overlay 默认关闭），默认时长 200ms（Overlay 为 160ms），且没有 `type` / `direction`：Disclosure 只有一种内置高度过渡。

关闭动画时，展开/收起会立即更新，duration/delay 将被忽略。`prefers-reduced-motion: reduce` 同样会禁用动画。

内容 viewport 上的 CSS 变量：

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
| `type` | `"single" \| "multiple"` | `"single"` | 选择模式 |
| `animation` | `boolean \| AnimationConfig` | `true` | 项目面板的高度动画（所有项目共用）。`false` 关闭；传入对象可自定义 |
| `disabled` | `boolean` | `false` | 禁用整个 accordion |

动画相关 props 由 Accordion 根组件持有，并被所有项目继承。

### `Accordion` props (`type="single"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | 受控的展开项（`v-model:value`） |
| `defaultValue` | `string \| null` | `null` | 非受控的初始项 |
| `collapsible` | `boolean` | `false` | 允许关闭已展开的项目 |

### `Accordion` props (`type="multiple"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | 受控的展开项列表（`v-model:value`） |
| `defaultValue` | `string[]` | `[]` | 非受控的初始项列表 |

`collapsible` 不适用于 multiple 模式。

### `Accordion` events

| Event | Payload | Description |
| --- | --- | --- |
| `update:value` | `string \| null \| string[]` | `v-model:value` 更新 |
| `valueChange` | `string \| null \| string[]` | 值变更回调 |

### `AccordionItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | 稳定的项目 ID |
| `disabled` | `boolean` | `false` | 禁用此项目 |

### `AccordionTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits | 禁用此触发器 |

键盘操作：Arrow Up/Down、Home、End。

### `AccordionContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | 收起时仍保持内容挂载 |

`class` / `style` 应用于内部被裁剪的包装层。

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
| `data-slot` | root / trigger / content | 在 CSS 中定位各个部分 |
| `data-state` | `"open" \| "closed"` | 展开/收起状态的样式 |
| `data-disabled` | 禁用时 | 禁用状态的样式 |
| `data-collapsible-content-wrapper` | 内部面板 | 边框、内边距、背景 |
| `data-animated` | 内容 viewport | 高度动画生效时存在 |

## Agent Skill

面向 AI coding agent 的 Vue 实战说明：[disclosure-vue skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vue.md)。

## License

MIT © Zealakit
