# @zealakit/disclosure-svelte

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Headless Collapsible и Accordion для Svelte 5.20 и новее. Встроенная анимация высоты включена по умолчанию. Визуальная стилизация остается за вами.

Задавайте padding, border и background через `class` на `CollapsibleContent` / `AccordionContent` (или `[data-collapsible-content-wrapper]`). Эти стили применяются к обрезаемой панели содержимого, чтобы анимация закрытия сворачивалась чисто.

> **Note**
> Disclosure не заменяет полноценную UI-библиотеку. Используйте его, когда Accordion или Collapsible в вашем наборе трудно перестилизовать — или когда нужен только этот примитив без подключения крупной дизайн-системы.

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-svelte @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies: `svelte` (^5), `@zealakit/disclosure`, `@zealakit/ui-engine` (`^1.0.0-beta.3`).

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
| `defaultOpen` | `boolean` | `false` | Начальное открытое состояние в неконтролируемом режиме |
| `open` | `boolean` | — | Контролируемое открытое состояние (`bind:open`) |
| `onOpenChange` | `(open: boolean) => void` | — | Вызывается при изменении открытого состояния |
| `disabled` | `boolean` | `false` | Отключает весь collapsible |
| `animation` | `boolean \| AnimationConfig` | `true` | Анимация раскрытия/сворачивания по высоте. `false` отключает; передайте объект для настройки |
| `class` / other attrs | — | — | Передаются корневому элементу |

Атрибуты корня: `data-slot="collapsible"`, `data-state="open" | "closed"`, `data-disabled` при отключении.

### `CollapsibleTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits root | Отключает этот триггер |
| `class` / other attrs | — | — | Передаются нативному `<button>` |

Устанавливает `aria-expanded`, `aria-controls`, `data-slot="collapsible-trigger"` и `data-state`.

### `CollapsibleContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Сохранять содержимое в DOM в закрытом состоянии |
| `class` / `style` | — | — | Применяются к **внутренней** обертке содержимого (обрезается при анимации) |
| other attrs | — | — | Передаются внутренней обертке |

Задавайте border/padding на обертке содержимого, а не только на анимированном viewport.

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
| `type` | `"single" \| "multiple"` | `"single"` | Режим выбора |
| `animation` | `boolean \| AnimationConfig` | `true` | Анимация высоты для панелей элементов (общая для всех элементов). `false` отключает; передайте объект для настройки |
| `disabled` | `boolean` | `false` | Отключает весь accordion |
| `class` / other attrs | — | — | Передаются корневому элементу |

Пропы анимации задаются на корневом Accordion и наследуются каждым элементом.

### `Accordion` props (`type="single"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | Контролируемый открытый элемент (`bind:value`) |
| `defaultValue` | `string \| null` | `null` | Неконтролируемый начальный элемент |
| `collapsible` | `boolean` | `false` | Разрешить закрывать открытый элемент |
| `onValueChange` | `(value: string \| null) => void` | — | Колбэк изменения значения |

### `Accordion` props (`type="multiple"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | Контролируемые открытые элементы (`bind:value`) |
| `defaultValue` | `string[]` | `[]` | Неконтролируемые начальные элементы |
| `onValueChange` | `(value: string[]) => void` | — | Колбэк изменения значения |

`collapsible` не применяется в режиме multiple.

### `AccordionItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | Стабильный id элемента |
| `disabled` | `boolean` | `false` | Отключает этот элемент |
| `class` / other attrs | — | — | Передаются корню элемента |

### `AccordionTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits | Отключает этот триггер |
| `class` / other attrs | — | — | Передаются нативному `<button>` |

Клавиатура: Arrow Up/Down, Home, End.

### `AccordionContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Сохранять содержимое смонтированным в закрытом состоянии |
| `class` / `style` | — | — | Применяются к внутренней обрезаемой обертке |
| other attrs | — | — | Передаются внутренней обертке |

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
| `data-slot` | root / trigger / content | Таргетинг частей в CSS |
| `data-state` | `"open" \| "closed"` | Стилизация открытого/закрытого состояния |
| `data-disabled` | при отключении | Стилизация отключенного состояния |
| `data-collapsible-content-wrapper` | внутренняя панель | Границы, отступы, фон |
| `data-animated` | viewport содержимого | Присутствует, когда активна анимация высоты |

## Agent Skill

Практическое руководство по Svelte для AI-агентов: [disclosure-svelte skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-svelte.md).

## License

MIT © Zealakit
