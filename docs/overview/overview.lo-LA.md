# Zealakit Disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Primitive disclosure ແບບ headless ສຳລັບ UI framework ສະໄໝໃໝ່.

**Disclosure** ມີສອງ primitive ທີ່ແຍກອິດສະຫຼະຈາກກັນ:

- **Collapsible** — ແຜງເປີດ/ປິດອັນດຽວ
- **Accordion** — ກຸ່ມແຜງທີ່ເລືອກໄດ້ທັງແບບດຽວ ຫຼື ຫຼາຍອັນ

ໃຫ້ສະເພາະພຶດຕິກຳ ແລະ accessibility — ບໍ່ມີສີ, ໄອຄອນ, ຫຼື layout. Animation ຄວາມສູງຖືກສ້າງມາພ້ອມ ແລະ ເປີດໃຊ້ງານເປັນຄ່າເລີ່ມຕົ້ນ. ປັບແຕ່ງສະຕາຍດ້ວຍ CSS ຂອງທ່ານເອງຜ່ານ `data-slot` ແລະ `data-state`.

> **Note**
> Disclosure ບໍ່ແມ່ນສິ່ງທີ່ມາແທນທີ່ UI library ແບບຄົບຊຸດ. ໃຊ້ມັນເມື່ອ Accordion ຫຼື Collapsible ໃນ kit ຂອງທ່ານປັບແຕ່ງສະຕາຍໄດ້ຍາກ — ຫຼື ເມື່ອທ່ານຕ້ອງການພຽງ primitive ນັ້ນອັນດຽວ ແລະ ບໍ່ຢາກດຶງ design system ຂະໜາດໃຫຍ່ເຂົ້າມາ.

## Packages

| Package | Framework | ເອກະສານ |
| --- | --- | --- |
| `@zealakit/disclosure` | ແກນຫຼັກທີ່ບໍ່ຂຶ້ນກັບ framework / headless | [docs/packages/core/overview.lo-LA.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.lo-LA.md) |
| `@zealakit/disclosure-react` | React 18+ | [docs/packages/react/overview.lo-LA.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.lo-LA.md) |
| `@zealakit/disclosure-vue` | Vue 3.5+ | [docs/packages/vue/overview.lo-LA.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.lo-LA.md) |
| `@zealakit/disclosure-svelte` | Svelte 5.20+ | [docs/packages/svelte/overview.lo-LA.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.lo-LA.md) |
| `@zealakit/disclosure-vanilla` | Vanilla JS / HTML ຄົງທີ່ | [docs/packages/vanilla/overview.lo-LA.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.lo-LA.md) |

ແຕ່ລະ framework adapter ໃຊ້ງານຮ່ວມກັບແກນຫຼັກ (`@zealakit/disclosure`) ແລະ `@zealakit/ui-engine` ເປັນ peer dependencies.

API ຄົບຖ້ວນ, props, ແລະ ຄູ່ມືການໃຊ້ງານຢູ່ໃນເອກະສານ package ທີ່ລິ້ງໄວ້ຂ້າງເທິງ.

## Installation

ໃຊ້ package manager ທີ່ທ່ານມັກ (`pnpm`, `npm`, `yarn`, `bun`, …):

```bash
# React
pnpm add @zealakit/disclosure @zealakit/disclosure-react @zealakit/ui-engine

# Vue
pnpm add @zealakit/disclosure @zealakit/disclosure-vue @zealakit/ui-engine

# Svelte
pnpm add @zealakit/disclosure @zealakit/disclosure-svelte @zealakit/ui-engine

# Vanilla
pnpm add @zealakit/disclosure @zealakit/disclosure-vanilla @zealakit/ui-engine

# Headless core only
pnpm add @zealakit/disclosure @zealakit/ui-engine
```

## Examples

```bash
pnpm install
pnpm build

pnpm dev:react
pnpm dev:vue
pnpm dev:svelte
pnpm dev:vanilla
pnpm dev:nextjs
```

## Agent Skills

ຄຳແນະນຳສະເພາະ framework ສຳລັບ AI coding agents:

- [Disclosure React Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-react.md)
- [Disclosure Vue Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vue.md)
- [Disclosure Svelte Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-svelte.md)
- [Disclosure Vanilla Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vanilla.md)

## License

MIT © Zealakit
