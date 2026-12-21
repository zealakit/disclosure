# @zealakit/disclosure-react

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Headless Collapsible и Accordion для React. Предоставляет состояние, композицию, доступность и встроенную анимацию высоты. Визуальная стилизация остается за вами.

Задавайте padding, border и background через `className` на `CollapsibleContent` / `AccordionContent` (или `[data-collapsible-content-wrapper]`). Эти стили применяются к обрезаемой панели содержимого, чтобы анимация закрытия сворачивалась чисто.

> **Note**
> Disclosure не заменяет полноценную UI-библиотеку. Используйте его, когда Accordion или Collapsible в вашем наборе трудно перестилизовать — или когда нужен только этот примитив без подключения крупной дизайн-системы.

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-react @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies: `react`, `react-dom` (`^18.0.0 || ^19.0.0`), `@zealakit/disclosure`, `@zealakit/ui-engine` (`^1.0.0`).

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
| `defaultOpen` | `boolean` | `false` | Начальное открытое состояние в неконтролируемом режиме |
| `open` | `boolean` | — | Контролируемое открытое состояние |
| `onOpenChange` | `(open: boolean) => void` | — | Вызывается при изменении открытого состояния |
| `disabled` | `boolean` | `false` | Отключает весь collapsible |
| `animation` | `boolean \| AnimationConfig` | `true` | Анимация раскрытия/сворачивания по высоте. `false` отключает; передайте объект для настройки |
| `children` | `ReactNode` | — | Составные части (`Trigger`, `Content`, …) |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Передаются корневому элементу |

Атрибуты корня: `data-slot="collapsible"`, `data-state="open" | "closed"`, `data-disabled` при отключении.

### `CollapsibleTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits root | Отключает этот триггер |
| `children` | `ReactNode` | — | Подпись / содержимое триггера |
| `...button props` | `ButtonHTMLAttributes` | — | Передаются нативному `<button>` |

Устанавливает `aria-expanded`, `aria-controls`, `data-slot="collapsible-trigger"` и `data-state`.

### `CollapsibleContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Сохранять содержимое в DOM в закрытом состоянии |
| `children` | `ReactNode` | — | Тело панели |
| `className` / `style` | — | — | Применяются к **внутренней** обертке содержимого (обрезается при анимации) |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Передаются внутренней обертке |

Анимированный viewport управляет высотой и обрезкой. Задавайте border/padding через `className` / обертку, а не только через `[data-slot="collapsible-content"]` на viewport.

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
| `enabled` | `boolean` | `true` с объектом конфигурации | Установите `false`, чтобы отключить анимацию. |
| `duration` | `number` | `200` | Миллисекунды. |
| `delay` | `number` | `0` | Миллисекунды. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` или любая CSS timing function. |
| `...` | — | — | Передайте `true` для значений по умолчанию или `false` для отключения. |

Анимация **включена по умолчанию** (Overlay: выключена), длительность по умолчанию 200ms (Overlay: 160ms), и нет `type` / `direction`: в Disclosure один встроенный переход высоты.

Когда анимация выключена, открытие/закрытие обновляется мгновенно, а duration/delay игнорируются. `prefers-reduced-motion: reduce` также отключает движение.

CSS-переменные, задаваемые на viewport содержимого:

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
| `type` | `"single" \| "multiple"` | `"single"` | Режим выбора |
| `animation` | `boolean \| AnimationConfig` | `true` | Анимация высоты для панелей элементов (общая для всех элементов). `false` отключает; передайте объект для настройки |
| `disabled` | `boolean` | `false` | Отключает весь accordion |
| `children` | `ReactNode` | — | Дочерние `AccordionItem` |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Передаются корневому элементу |

Пропы анимации задаются на корневом Accordion и наследуются каждым элементом. Переопределений анимации для отдельных элементов нет.

### `Accordion` props (`type="single"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | Контролируемый открытый элемент |
| `defaultValue` | `string \| null` | `null` | Неконтролируемый начальный элемент |
| `collapsible` | `boolean` | `false` | Разрешить закрывать открытый элемент |
| `onValueChange` | `(value: string \| null) => void` | — | Колбэк изменения значения |

### `Accordion` props (`type="multiple"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | Контролируемые открытые элементы |
| `defaultValue` | `string[]` | `[]` | Неконтролируемые начальные элементы |
| `onValueChange` | `(value: string[]) => void` | — | Колбэк изменения значения |

`collapsible` не применяется в режиме multiple.

### `AccordionItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | Стабильный id элемента |
| `disabled` | `boolean` | `false` | Отключает этот элемент |
| `children` | `ReactNode` | — | Trigger + content |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Передаются корню элемента |

### `AccordionTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits | Отключает этот триггер |
| `children` | `ReactNode` | — | Подпись триггера |
| `...button props` | `ButtonHTMLAttributes` | — | Передаются нативному `<button>` |

Клавиатура: Arrow Up/Down, Home, End.

### `AccordionContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Сохранять содержимое смонтированным в закрытом состоянии |
| `children` | `ReactNode` | — | Тело панели |
| `className` / `style` | — | — | Применяются к внутренней обрезаемой обертке |
| `...section props` | — | — | Передаются внутренней обертке |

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

Этот пакет поставляется с `"use client"` в клиентских точках входа. В Next.js App Router добавляйте `"use client"` в начало файла вашего компонента при передаче обработчиков событий или использовании React hooks — например:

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
| `data-slot` | root / trigger / content | Таргетинг частей в CSS |
| `data-state` | `"open" \| "closed"` | Стилизация открытого/закрытого состояния |
| `data-disabled` | при отключении | Стилизация отключенного состояния |
| `data-collapsible-content-wrapper` | внутренняя панель | Границы, отступы, фон |
| `data-animated` | viewport содержимого | Присутствует, когда активна анимация высоты |

## Agent Skill

Практическое руководство по React для AI-агентов: [disclosure-react skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-react.md).

## License

MIT © Zealakit
