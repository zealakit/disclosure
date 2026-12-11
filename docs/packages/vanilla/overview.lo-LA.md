# @zealakit/disclosure-vanilla

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Collapsible ແລະ Accordion ແບບ headless ສຳລັບ vanilla JavaScript ແລະ HTML ຄົງທີ່. ໃຫ້ state, accessibility ແລະ animation ຄວາມສູງໃນຕົວ — ບໍ່ຕ້ອງການ React, Vue ຫຼື Svelte. ທ່ານເປັນຜູ້ກຳນົດສະຕາຍເອງ.

ຂຽນ HTML ທີ່ມີຄວາມໝາຍດ້ວຍ attribute `data-*`, ຈາກນັ້ນເອີ້ນ `createDisclosure()` ຄັ້ງດຽວ. ວາງ padding, border ແລະ background ໄວ້ໃນ class ຂອງອົງປະກອບ content (ຖືກຍ້າຍໄປ `[data-collapsible-content-wrapper]` ຕອນ init) ເພື່ອໃຫ້ animation ປິດຫຍໍ້ລົງຢ່າງສະອາດ.

> **Note**
> Disclosure ບໍ່ແມ່ນສິ່ງທີ່ມາແທນທີ່ UI library ແບບຄົບຊຸດ. ໃຊ້ມັນເມື່ອ Accordion ຫຼື Collapsible ໃນ kit ຂອງທ່ານປັບແຕ່ງສະຕາຍໄດ້ຍາກ — ຫຼື ເມື່ອທ່ານຕ້ອງການພຽງ primitive ນັ້ນອັນດຽວ ແລະ ບໍ່ຢາກດຶງ design system ຂະໜາດໃຫຍ່ເຂົ້າມາ.

## Install

### npm / bundler

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-vanilla @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies: `@zealakit/disclosure` ແລະ `@zealakit/ui-engine` (`^1.0.0-beta.2`), ໃຊ້ສຳລັບກົດລະບຽບຮ່ວມກັນ ແລະ id ທີ່ຖືກສ້າງຂຶ້ນ. ໃຊ້ໄດ້ກັບ bundler (Vite, esbuild, …) ຫຼື import map ຂອງບຣາວເຊີທີ່ຊີ້ໄປຫາ ESM build.

### CDN (static HTML)

ກຳນົດເວີຊັນທີ່ເຜີຍແຜ່ແລ້ວໃຫ້ຊັດເຈນໃນ production. **ຢ່າ** ໃຊ້ URL CDN `latest` ທີ່ບໍ່ມີເວີຊັນ.

Artifact ທີ່ເຜີຍແຜ່ (ESM ເທົ່ານັ້ນ):

| File | ການນຳໃຊ້ |
| --- | --- |
| `dist/index.js` | ESM (bundlers, import maps, jsDelivr `/+esm`, esm.sh) |
| `dist/index.d.ts` | ການປະກາດ TypeScript |

#### Native ESM CDN

```html
<script type="module">
  import { createDisclosure } from "https://cdn.jsdelivr.net/npm/@zealakit/disclosure-vanilla@1.1.0/+esm";

  const disclosure = createDisclosure();
</script>
```

ຍັງໃຊ້ໄດ້ກັບ esm.sh:

```html
<script type="module">
  import { createDisclosure } from "https://esm.sh/@zealakit/disclosure-vanilla@1.1.0";

  const disclosure = createDisclosure();
</script>
```

### Migrating from 1.0

IIFE build (`dist/index.global*.js`, ຕົວແປ global `ZealakitDisclosure` ແລະ entry `unpkg` / `jsdelivr` / `./global*`) ຖືກລຶບອອກໃນ 1.1.0. ໃຫ້ import ESM build ແທນ:

```html
<!-- 1.0.0 -->
<script src="https://cdn.jsdelivr.net/npm/@zealakit/disclosure-vanilla@1.0.0/dist/index.global.min.js"></script>
<script>
  ZealakitDisclosure.createDisclosure();
</script>

<!-- 1.1.0+ -->
<script type="module">
  import { createDisclosure } from "https://cdn.jsdelivr.net/npm/@zealakit/disclosure-vanilla@1/+esm";
  createDisclosure();
</script>
```

## Public API

| Export | ຄຳອະທິບາຍ |
| --- | --- |
| `createDisclosure(root?)` | ເລີ່ມຕົ້ນທຸກ `[data-disclosure]` / `[data-accordion]` ພາຍໃຕ້ `document` ຫຼື root node |
| `createDisclosure({ root })` | ຄືກັນ, ຮູບແບບ options object |
| `DisclosureController.destroy()` | ລຶບ listener ແລະ ຟື້ນຟູ content node |
| `DisclosureController.refresh()` | Destroy + ສະແກນໃໝ່ (ສຳລັບ markup ທີ່ແຊກແບບໄດນາມິກ) |
| `DEFAULT_ANIMATION_DURATION` / `_DELAY` / `_EASING` | ຄ່າເລີ່ມຕົ້ນ animation ຄືກັນກັບ framework package |
| `normalizeAnimationConfig` / `getAnimationStyle` | Helper animation ທີ່ໃຊ້ຮ່ວມກັນ |

## Markup

### Collapsible markup

| Attribute | ຢູ່ | ຄຳອະທິບາຍ |
| --- | --- | --- |
| `data-disclosure` | root | ໝາຍ root ຂອງ Collapsible |
| `data-disclosure-trigger` | `<button type="button">` | ປຸ່ມສະຫຼັບເປີດ/ປິດ |
| `data-disclosure-content` | ສ່ວນ content | ເນື້ອຫາແຜງ |
| `data-default-open` | root | ເລີ່ມຕົ້ນແບບເປີດ (ຄ່າເລີ່ມຕົ້ນ `false`) |
| `data-disabled` | root | ປິດການໂຕ້ຕອບ |
| `data-force-mount` | content | ຮັກສາ content ໄວ້ໃນ DOM ຕອນປິດ |
| `data-animation` | root | `"false"` ປິດ animation ຄວາມສູງ; `""` / `"true"` ເປີດໃຊ້ (ຄ່າເລີ່ມຕົ້ນເປີດ) |
| `data-animation-duration` | root | ໄລຍະເວລາ ms (ຄ່າເລີ່ມຕົ້ນ `200`) |
| `data-animation-delay` | root | ຄວາມໜ່ວງ ms (ຄ່າເລີ່ມຕົ້ນ `0`) |
| `data-animation-easing` | root | `ease-in-out`, `linear`, ຫຼື CSS timing function ໃດກໍໄດ້ (ຄ່າເລີ່ມຕົ້ນ `ease-in-out`) |

Attribute ຂອງ root ຫຼັງ init: `data-slot="collapsible"`, `data-state="open" \| "closed"`, `data-disabled` ເມື່ອຖືກປິດ. Trigger ຈະໄດ້ຮັບ `aria-expanded` / `aria-controls`.

### Accordion markup

```html
<div data-accordion data-accordion-type="single" data-collapsible>
  <section data-accordion-item data-value="item-1">
    <h3>
      <button type="button" data-accordion-trigger>
        First item
      </button>
    </h3>
    <div id="accordion-content-1" data-accordion-content hidden>
      First content
    </div>
  </section>
</div>
```

| Attribute | ຢູ່ | ຄຳອະທິບາຍ |
| --- | --- | --- |
| `data-accordion` | root | ໝາຍ root ຂອງ Accordion |
| `data-accordion-type` | root | `single` (ຄ່າເລີ່ມຕົ້ນ) \| `multiple` |
| `data-collapsible` | root | ອະນຸຍາດໃຫ້ປິດລາຍການທີ່ເປີດຢູ່ໃນໂໝດ single |
| `data-default-value` | root | ຄ່າເລີ່ມຕົ້ນ; ຂັ້ນດ້ວຍຍະຫວ່າງ/ຈຸດສຳລັບ `multiple` |
| `data-disabled` | root ຫຼື item | ປິດການໃຊ້ງານ root ຫຼື item ດຽວ |
| `data-accordion-item` + `data-value` | item | ID ຄົງທີ່ຂອງ item |
| `data-accordion-trigger` | `<button>` | Trigger ຂອງ item (ຄວນຢູ່ໃນ `h2`–`h6`) |
| `data-accordion-content` | panel | ສ່ວນເນື້ອຫາຂອງ item |
| Animation attrs | root | ຄືກັນກັບ Collapsible |

ແປ້ນພິມ (trigger ທີ່ເປີດໃຊ້): `ArrowDown` / `ArrowUp` / `Home` / `End`. Accordion ທີ່ຊ້ອນກັນເຮັດວຽກແຍກອິດສະຫຼະ.

### Animation

Animation ຄວາມສູງໃຊ້ CSS `grid-template-rows` (`minmax(0, 0fr)` ↔ `minmax(0, 1fr)`), ເປີດໃຊ້ເປັນຄ່າເລີ່ມຕົ້ນ (Overlay: ປິດ; ໄລຍະເວລາເລີ່ມຕົ້ນ 200ms ທຽບກັບ 160ms; ບໍ່ມີ `type` / `direction`). `prefers-reduced-motion: reduce` ຈະປິດການເຄື່ອນໄຫວ. Content ຈະຍັງຄົງ mount ຢູ່ຕະຫຼອດ exit transition, ຈາກນັ້ນຈຶ່ງຖອດອອກ ເວັ້ນເສຍແຕ່ວ່າຕັ້ງ `data-force-mount`.

CSS variable ຢູ່ content viewport:

- `--collapsible-animation-duration`
- `--collapsible-animation-easing`
- `--collapsible-animation-delay`

## Usage

### Quick start

```html
<div data-disclosure>
  <button type="button" data-disclosure-trigger aria-expanded="false">
    Toggle content
  </button>
  <div id="content-1" data-disclosure-content hidden>
    Content
  </div>
</div>

<script type="module">
  import { createDisclosure } from "@zealakit/disclosure-vanilla";
  const disclosure = createDisclosure();
  // disclosure.refresh() after inserting new markup
  // disclosure.destroy() when tearing down
</script>
```

## Lifecycle

```ts
const disclosure = createDisclosure(document.getElementById("app"));

// After dynamically inserting markup:
disclosure.refresh();

// On page teardown / SPA unmount:
disclosure.destroy();
```

ການເອີ້ນ `createDisclosure()` ສອງຄັ້ງໃນ root ດຽວກັນຈະບໍ່ລົງທະບຽນ listener ຊ້ຳ. ໃຊ້ `refresh()` ຫຼື `destroy()` + `createDisclosure()` ເມື່ອ markup ປ່ຽນແປງ.

## Styling hooks

Headless — ບໍ່ມີ theme ຫຼື icon. ປັບແຕ່ງສະຕາຍຜ່ານ CSS ຂອງທ່ານ ແລະ:

- `data-slot` — `collapsible`, `collapsible-trigger`, `collapsible-content`, `accordion`, `accordion-item`, `accordion-heading`, `accordion-trigger`, `accordion-content`
- `data-state` — `open` \| `closed`
- `data-disabled`

ວາງ chrome ໄວ້ໃນ class/style ຂອງອົງປະກອບ content (ນຳໃຊ້ກັບ `[data-collapsible-content-wrapper]`).

## Agent Skill

ຄຳແນະນຳພາກປະຕິບັດສຳລັບ agent: [skills/disclosure-vanilla.md](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vanilla.md)

## License

MIT © Zealakit
