# @zealakit/disclosure-react

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Collapsible ແລະ Accordion ແບບ headless ສຳລັບ React. ໃຫ້ state, composition, accessibility ແລະ animation ຄວາມສູງໃນຕົວ. ທ່ານເປັນຜູ້ກຳນົດສະຕາຍເອງ.

ນຳໃຊ້ padding, border ແລະ background ຜ່ານ `className` ຢູ່ `CollapsibleContent` / `AccordionContent` (ຫຼື `[data-collapsible-content-wrapper]`). ສະຕາຍເຫຼົ່ານັ້ນຈະຢູ່ໃນແຜງເນື້ອຫາທີ່ຖືກ clip ເພື່ອໃຫ້ animation ປິດຫຍໍ້ລົງຢ່າງສະອາດ.

> **Note**
> Disclosure ບໍ່ແມ່ນສິ່ງທີ່ມາແທນທີ່ UI library ແບບຄົບຊຸດ. ໃຊ້ມັນເມື່ອ Accordion ຫຼື Collapsible ໃນ kit ຂອງທ່ານປັບແຕ່ງສະຕາຍໄດ້ຍາກ — ຫຼື ເມື່ອທ່ານຕ້ອງການພຽງ primitive ນັ້ນອັນດຽວ ແລະ ບໍ່ຢາກດຶງ design system ຂະໜາດໃຫຍ່ເຂົ້າມາ.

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
| `defaultOpen` | `boolean` | `false` | ສະຖານະເປີດເລີ່ມຕົ້ນເມື່ອໃຊ້ uncontrolled |
| `open` | `boolean` | — | ສະຖານະເປີດແບບ controlled |
| `onOpenChange` | `(open: boolean) => void` | — | ຖືກເອີ້ນເມື່ອສະຖານະເປີດຄວນປ່ຽນ |
| `disabled` | `boolean` | `false` | ປິດການໃຊ້ງານ collapsible ທັງໝົດ |
| `animation` | `boolean \| AnimationConfig` | `true` | Animation ຂະຫຍາຍ/ຫຍໍ້ຄວາມສູງ. `false` ເພື່ອປິດ; ສົ່ງ object ເພື່ອປັບແຕ່ງ |
| `children` | `ReactNode` | — | ສ່ວນປະກອບ (`Trigger`, `Content`, …) |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | ສົ່ງຕໍ່ໄປຫາອົງປະກອບ root |

Attribute ຂອງ root: `data-slot="collapsible"`, `data-state="open" | "closed"`, `data-disabled` ເມື່ອຖືກປິດ.

### `CollapsibleTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits root | ປິດການໃຊ້ງານ trigger ນີ້ |
| `children` | `ReactNode` | — | ປ້າຍ / ເນື້ອຫາຂອງ trigger |
| `...button props` | `ButtonHTMLAttributes` | — | ສົ່ງຕໍ່ໄປຫາ `<button>` ຕົ້ນສະບັບ |

ຕັ້ງຄ່າ `aria-expanded`, `aria-controls`, `data-slot="collapsible-trigger"`, ແລະ `data-state`.

### `CollapsibleContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | ຮັກສາເນື້ອຫາໄວ້ໃນ DOM ຕອນປິດ |
| `children` | `ReactNode` | — | ເນື້ອຫາແຜງ |
| `className` / `style` | — | — | ນຳໃຊ້ກັບ wrapper ເນື້ອຫາ **ດ້ານໃນ** (ຖືກ clip ລະຫວ່າງ animation) |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | ສົ່ງຕໍ່ໄປຫາ wrapper ດ້ານໃນ |

Viewport ທີ່ມີ animation ຈະຄວບຄຸມຄວາມສູງ + ການ clip. ໃສ່ border/padding ຢູ່ `className` / wrapper, ບໍ່ແມ່ນໃສ່ viewport ຜ່ານ `[data-slot="collapsible-content"]` ຢ່າງດຽວ.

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
| `enabled` | `boolean` | `true` ເມື່ອມີ config | ຕັ້ງເປັນ `false` ເພື່ອປິດ animation. |
| `duration` | `number` | `200` | ມິນລິວິນາທີ. |
| `delay` | `number` | `0` | ມິນລິວິນາທີ. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear`, ຫຼື CSS timing function ໃດກໍໄດ້. |
| `...` | — | — | ສົ່ງ `true` ສຳລັບຄ່າເລີ່ມຕົ້ນ ຫຼື `false` ເພື່ອປິດ. |

Animation **ເປີດເປັນຄ່າເລີ່ມຕົ້ນ** (Overlay: ປິດ), ໄລຍະເວລາເລີ່ມຕົ້ນແມ່ນ 200ms (Overlay: 160ms), ແລະ ບໍ່ມີ `type` / `direction`: Disclosure ມີ transition ຄວາມສູງໃນຕົວອັນດຽວ.

ເມື່ອປິດ animation, ການເປີດ/ປິດຈະອັບເດດທັນທີ ແລະ duration/delay ຈະຖືກຂ້າມ. `prefers-reduced-motion: reduce` ກໍປິດການເຄື່ອນໄຫວເຊັ່ນກັນ.

CSS variable ທີ່ຕັ້ງຢູ່ content viewport:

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
| `type` | `"single" \| "multiple"` | `"single"` | ໂໝດການເລືອກ |
| `animation` | `boolean \| AnimationConfig` | `true` | Animation ຄວາມສູງສຳລັບແຜງລາຍການ (ໃຊ້ຮ່ວມກັນທຸກລາຍການ). `false` ເພື່ອປິດ; ສົ່ງ object ເພື່ອປັບແຕ່ງ |
| `disabled` | `boolean` | `false` | ປິດການໃຊ້ງານ accordion ທັງໝົດ |
| `children` | `ReactNode` | — | ລູກ `AccordionItem` |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | ສົ່ງຕໍ່ໄປຫາອົງປະກອບ root |

Animation prop ຢູ່ທີ່ Accordion root ແລະ ສືບທອດໄປຫາທຸກລາຍການ. ບໍ່ມີການ override animation ແຍກຕາມລາຍການ.

### `Accordion` props (`type="single"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | ລາຍການທີ່ເປີດຢູ່ແບບ controlled |
| `defaultValue` | `string \| null` | `null` | ລາຍການເລີ່ມຕົ້ນແບບ uncontrolled |
| `collapsible` | `boolean` | `false` | ອະນຸຍາດໃຫ້ປິດລາຍການທີ່ເປີດຢູ່ |
| `onValueChange` | `(value: string \| null) => void` | — | Callback ເມື່ອຄ່າປ່ຽນ |

### `Accordion` props (`type="multiple"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | ລາຍການທີ່ເປີດຢູ່ແບບ controlled |
| `defaultValue` | `string[]` | `[]` | ລາຍການເລີ່ມຕົ້ນແບບ uncontrolled |
| `onValueChange` | `(value: string[]) => void` | — | Callback ເມື່ອຄ່າປ່ຽນ |

`collapsible` ບໍ່ນຳໃຊ້ໃນໂໝດ multiple.

### `AccordionItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | ID ຄົງທີ່ຂອງລາຍການ |
| `disabled` | `boolean` | `false` | ປິດການໃຊ້ງານລາຍການນີ້ |
| `children` | `ReactNode` | — | Trigger + content |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | ສົ່ງຕໍ່ໄປຫາ root ຂອງລາຍການ |

### `AccordionTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits | ປິດການໃຊ້ງານ trigger ນີ້ |
| `children` | `ReactNode` | — | ປ້າຍ trigger |
| `...button props` | `ButtonHTMLAttributes` | — | ສົ່ງຕໍ່ໄປຫາ `<button>` ຕົ້ນສະບັບ |

ແປ້ນພິມ: Arrow Up/Down, Home, End.

### `AccordionContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | ຮັກສາເນື້ອຫາ mount ໄວ້ຕອນປິດ |
| `children` | `ReactNode` | — | ເນື້ອຫາແຜງ |
| `className` / `style` | — | — | ນຳໃຊ້ກັບ wrapper ດ້ານໃນທີ່ຖືກ clip |
| `...section props` | — | — | ສົ່ງຕໍ່ໄປຫາ wrapper ດ້ານໃນ |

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

Package ນີ້ໃສ່ `"use client"` ມາພ້ອມໃນ client entrypoints. ໃນ Next.js App Router, ໃຫ້ເພີ່ມ `"use client"` ຢູ່ດ້ານເທິງຂອງໄຟລ໌ component ຂອງທ່ານເມື່ອສົ່ງ event handlers ຫຼືໃຊ້ React hooks — ຕົວຢ່າງ:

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
| `data-slot` | root / trigger / content | ກຳນົດເປົ້າໝາຍສ່ວນຕ່າງໆໃນ CSS |
| `data-state` | `"open" \| "closed"` | ສະຕາຍຕອນເປີດ/ປິດ |
| `data-disabled` | ເມື່ອຖືກປິດ | ສະຕາຍຕອນຖືກປິດ |
| `data-collapsible-content-wrapper` | ແຜງດ້ານໃນ | Border, padding, background |
| `data-animated` | content viewport | ມີຢູ່ເມື່ອ animation ຄວາມສູງກຳລັງເຮັດວຽກ |

## Agent Skill

ການໃຊ້ງານ React ພາກປະຕິບັດສຳລັບ AI coding agents: [disclosure-react skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-react.md).

## License

MIT © Zealakit
