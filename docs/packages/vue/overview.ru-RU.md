# @zealakit/disclosure-vue

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Headless Collapsible и Accordion для Vue 3. Встроенная анимация высоты включена по умолчанию. Визуальная стилизация остается за вами.

Задавайте padding, border и background через `class` на `CollapsibleContent` / `AccordionContent` (или `[data-collapsible-content-wrapper]`). Эти стили применяются к обрезаемой панели содержимого, чтобы анимация закрытия сворачивалась чисто.

> **Note**
> Disclosure не заменяет полноценную UI-библиотеку. Используйте его, когда Accordion или Collapsible в вашем наборе трудно перестилизовать — или когда нужен только этот примитив без подключения крупной дизайн-системы.

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-vue @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies: `vue` (^3.5), `@zealakit/disclosure`, `@zealakit/ui-engine` (`^1.0.0-beta.3`).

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
| `defaultOpen` | `boolean` | `false` | Начальное открытое состояние в неконтролируемом режиме |
| `open` | `boolean` | — | Контролируемое открытое состояние (`v-model:open`) |
| `disabled` | `boolean` | `false` | Отключает весь collapsible |
| `animation` | `boolean \| AnimationConfig` | `true` | Анимация раскрытия/сворачивания по высоте. `false` отключает; передайте объект для настройки |

### `Collapsible` events

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `boolean` | Обновление `v-model:open` |
| `openChange` | `boolean` | Колбэк изменения открытого состояния |

Атрибуты корня: `data-slot="collapsible"`, `data-state="open" | "closed"`, `data-disabled` при отключении.

### `CollapsibleTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits root | Отключает этот триггер |

Устанавливает `aria-expanded`, `aria-controls`, `data-slot="collapsible-trigger"` и `data-state`. Дополнительные атрибуты передаются нативному `<button>`.

### `CollapsibleContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Сохранять содержимое в DOM в закрытом состоянии |

`class` / `style` и другие атрибуты применяются к **внутренней** обертке содержимого (обрезается при анимации). Предпочтительно задавать border/padding там.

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
| `enabled` | `boolean` | `true` с объектом конфигурации | Установите `false`, чтобы отключить анимацию. |
| `duration` | `number` | `200` | Миллисекунды. |
| `delay` | `number` | `0` | Миллисекунды. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` или любая CSS timing function. |
| `...` | — | — | Передайте `true` для значений по умолчанию или `false` для отключения. |

Анимация **включена по умолчанию** (Overlay: выключена), длительность по умолчанию 200ms (Overlay: 160ms), и нет `type` / `direction`: в Disclosure один встроенный переход высоты.

Когда анимация выключена, открытие/закрытие обновляется мгновенно, а duration/delay игнорируются. `prefers-reduced-motion: reduce` также отключает движение.

CSS-переменные на viewport содержимого:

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
| `type` | `"single" \| "multiple"` | `"single"` | Режим выбора |
| `animation` | `boolean \| AnimationConfig` | `true` | Анимация высоты для панелей элементов (общая для всех элементов). `false` отключает; передайте объект для настройки |
| `disabled` | `boolean` | `false` | Отключает весь accordion |

Пропы анимации задаются на корневом Accordion и наследуются каждым элементом.

### `Accordion` props (`type="single"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | Контролируемый открытый элемент (`v-model:value`) |
| `defaultValue` | `string \| null` | `null` | Неконтролируемый начальный элемент |
| `collapsible` | `boolean` | `false` | Разрешить закрывать открытый элемент |

### `Accordion` props (`type="multiple"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | Контролируемые открытые элементы (`v-model:value`) |
| `defaultValue` | `string[]` | `[]` | Неконтролируемые начальные элементы |

`collapsible` не применяется в режиме multiple.

### `Accordion` events

| Event | Payload | Description |
| --- | --- | --- |
| `update:value` | `string \| null \| string[]` | Обновление `v-model:value` |
| `valueChange` | `string \| null \| string[]` | Колбэк изменения значения |

### `AccordionItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | Стабильный id элемента |
| `disabled` | `boolean` | `false` | Отключает этот элемент |

### `AccordionTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits | Отключает этот триггер |

Клавиатура: Arrow Up/Down, Home, End.

### `AccordionContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Сохранять содержимое смонтированным в закрытом состоянии |

`class` / `style` применяются к внутренней обрезаемой обертке.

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
| `data-slot` | root / trigger / content | Таргетинг частей в CSS |
| `data-state` | `"open" \| "closed"` | Стилизация открытого/закрытого состояния |
| `data-disabled` | при отключении | Стилизация отключенного состояния |
| `data-collapsible-content-wrapper` | внутренняя панель | Границы, отступы, фон |
| `data-animated` | viewport содержимого | Присутствует, когда активна анимация высоты |

## Agent Skill

Практическое руководство по Vue для AI-агентов: [disclosure-vue skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vue.md).

## License

MIT © Zealakit
