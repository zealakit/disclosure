# @zealakit/disclosure-vue

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Collapsible ແລະ Accordion ແບບ headless ສຳລັບ Vue 3. Animation ຄວາມສູງໃນຕົວເປີດໃຊ້ເປັນຄ່າເລີ່ມຕົ້ນ. ທ່ານເປັນຜູ້ກຳນົດສະຕາຍເອງ.

ນຳໃຊ້ padding, border ແລະ background ຜ່ານ `class` ຢູ່ `CollapsibleContent` / `AccordionContent` (ຫຼື `[data-collapsible-content-wrapper]`). ສະຕາຍເຫຼົ່ານັ້ນຈະຢູ່ໃນແຜງເນື້ອຫາທີ່ຖືກ clip ເພື່ອໃຫ້ animation ປິດຫຍໍ້ລົງຢ່າງສະອາດ.

> **Note**
> Disclosure ບໍ່ແມ່ນສິ່ງທີ່ມາແທນທີ່ UI library ແບບຄົບຊຸດ. ໃຊ້ມັນເມື່ອ Accordion ຫຼື Collapsible ໃນ kit ຂອງທ່ານປັບແຕ່ງສະຕາຍໄດ້ຍາກ — ຫຼື ເມື່ອທ່ານຕ້ອງການພຽງ primitive ນັ້ນອັນດຽວ ແລະ ບໍ່ຢາກດຶງ design system ຂະໜາດໃຫຍ່ເຂົ້າມາ.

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
| `defaultOpen` | `boolean` | `false` | ສະຖານະເປີດເລີ່ມຕົ້ນເມື່ອໃຊ້ uncontrolled |
| `open` | `boolean` | — | ສະຖານະເປີດແບບ controlled (`v-model:open`) |
| `disabled` | `boolean` | `false` | ປິດການໃຊ້ງານ collapsible ທັງໝົດ |
| `animation` | `boolean \| AnimationConfig` | `true` | Animation ຂະຫຍາຍ/ຫຍໍ້ຄວາມສູງ. `false` ເພື່ອປິດ; ສົ່ງ object ເພື່ອປັບແຕ່ງ |

### `Collapsible` events

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `boolean` | ອັບເດດ `v-model:open` |
| `openChange` | `boolean` | Callback ເມື່ອສະຖານະເປີດປ່ຽນ |

Attribute ຂອງ root: `data-slot="collapsible"`, `data-state="open" | "closed"`, `data-disabled` ເມື່ອຖືກປິດ.

### `CollapsibleTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits root | ປິດການໃຊ້ງານ trigger ນີ້ |

ຕັ້ງຄ່າ `aria-expanded`, `aria-controls`, `data-slot="collapsible-trigger"`, ແລະ `data-state`. Attribute ເພີ່ມເຕີມຈະຖືກສົ່ງຕໍ່ໄປຫາ `<button>` ຕົ້ນສະບັບ.

### `CollapsibleContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | ຮັກສາເນື້ອຫາໄວ້ໃນ DOM ຕອນປິດ |

`class` / `style` ແລະ attr ອື່ນໆນຳໃຊ້ກັບ wrapper ເນື້ອຫາ **ດ້ານໃນ** (ຖືກ clip ລະຫວ່າງ animation). ແນະນຳໃຫ້ໃສ່ border/padding ຢູ່ບ່ອນນັ້ນ.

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
| `enabled` | `boolean` | `true` ເມື່ອມີ config | ຕັ້ງເປັນ `false` ເພື່ອປິດ animation. |
| `duration` | `number` | `200` | ມິນລິວິນາທີ. |
| `delay` | `number` | `0` | ມິນລິວິນາທີ. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear`, ຫຼື CSS timing function ໃດກໍໄດ້. |
| `...` | — | — | ສົ່ງ `true` ສຳລັບຄ່າເລີ່ມຕົ້ນ ຫຼື `false` ເພື່ອປິດ. |

Animation **ເປີດເປັນຄ່າເລີ່ມຕົ້ນ** (Overlay: ປິດ), ໄລຍະເວລາເລີ່ມຕົ້ນແມ່ນ 200ms (Overlay: 160ms), ແລະ ບໍ່ມີ `type` / `direction`: Disclosure ມີ transition ຄວາມສູງໃນຕົວອັນດຽວ.

ເມື່ອປິດ animation, ການເປີດ/ປິດຈະອັບເດດທັນທີ ແລະ duration/delay ຈະຖືກຂ້າມ. `prefers-reduced-motion: reduce` ກໍປິດການເຄື່ອນໄຫວເຊັ່ນກັນ.

CSS variable ຢູ່ content viewport:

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
| `type` | `"single" \| "multiple"` | `"single"` | ໂໝດການເລືອກ |
| `animation` | `boolean \| AnimationConfig` | `true` | Animation ຄວາມສູງສຳລັບແຜງລາຍການ (ໃຊ້ຮ່ວມກັນທຸກລາຍການ). `false` ເພື່ອປິດ; ສົ່ງ object ເພື່ອປັບແຕ່ງ |
| `disabled` | `boolean` | `false` | ປິດການໃຊ້ງານ accordion ທັງໝົດ |

Animation prop ຢູ່ທີ່ Accordion root ແລະ ສືບທອດໄປຫາທຸກລາຍການ.

### `Accordion` props (`type="single"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | ລາຍການທີ່ເປີດຢູ່ແບບ controlled (`v-model:value`) |
| `defaultValue` | `string \| null` | `null` | ລາຍການເລີ່ມຕົ້ນແບບ uncontrolled |
| `collapsible` | `boolean` | `false` | ອະນຸຍາດໃຫ້ປິດລາຍການທີ່ເປີດຢູ່ |

### `Accordion` props (`type="multiple"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | ລາຍການທີ່ເປີດຢູ່ແບບ controlled (`v-model:value`) |
| `defaultValue` | `string[]` | `[]` | ລາຍການເລີ່ມຕົ້ນແບບ uncontrolled |

`collapsible` ບໍ່ນຳໃຊ້ໃນໂໝດ multiple.

### `Accordion` events

| Event | Payload | Description |
| --- | --- | --- |
| `update:value` | `string \| null \| string[]` | ອັບເດດ `v-model:value` |
| `valueChange` | `string \| null \| string[]` | Callback ເມື່ອຄ່າປ່ຽນ |

### `AccordionItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | ID ຄົງທີ່ຂອງລາຍການ |
| `disabled` | `boolean` | `false` | ປິດການໃຊ້ງານລາຍການນີ້ |

### `AccordionTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits | ປິດການໃຊ້ງານ trigger ນີ້ |

ແປ້ນພິມ: Arrow Up/Down, Home, End.

### `AccordionContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | ຮັກສາເນື້ອຫາ mount ໄວ້ຕອນປິດ |

`class` / `style` ນຳໃຊ້ກັບ wrapper ດ້ານໃນທີ່ຖືກ clip.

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
| `data-slot` | root / trigger / content | ກຳນົດເປົ້າໝາຍສ່ວນຕ່າງໆໃນ CSS |
| `data-state` | `"open" \| "closed"` | ສະຕາຍຕອນເປີດ/ປິດ |
| `data-disabled` | ເມື່ອຖືກປິດ | ສະຕາຍຕອນຖືກປິດ |
| `data-collapsible-content-wrapper` | ແຜງດ້ານໃນ | Border, padding, background |
| `data-animated` | content viewport | ມີຢູ່ເມື່ອ animation ຄວາມສູງກຳລັງເຮັດວຽກ |

## Agent Skill

ການໃຊ້ງານ Vue ພາກປະຕິບັດສຳລັບ AI coding agents: [disclosure-vue skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vue.md).

## License

MIT © Zealakit
