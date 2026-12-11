# Zealakit Disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Bộ primitive disclosure headless cho các UI framework hiện đại.

**Disclosure** hiện có hai primitive độc lập:

- **Collapsible** — một panel mở/đóng
- **Accordion** — nhóm panel với chế độ chọn một hoặc nhiều

Chỉ cung cấp hành vi và accessibility — không màu, icon hay layout. Animation chiều cao bật sẵn theo mặc định. Tự style bằng CSS qua `data-slot` và `data-state`.

> **Note**
> Disclosure không thay thế một UI library đầy đủ. Dùng khi Accordion/Collapsible trong kit khó custom — hoặc khi bạn chỉ cần một primitive đó và không muốn kéo cả design system lớn.

## Packages

| Package | Framework | Tài liệu |
| --- | --- | --- |
| `@zealakit/disclosure` | Core không phụ thuộc framework / headless | [docs/packages/core/overview.vi-VN.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.vi-VN.md) |
| `@zealakit/disclosure-react` | React 18+ | [docs/packages/react/overview.vi-VN.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.vi-VN.md) |
| `@zealakit/disclosure-vue` | Vue 3.5+ | [docs/packages/vue/overview.vi-VN.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.vi-VN.md) |
| `@zealakit/disclosure-svelte` | Svelte 5.20+ | [docs/packages/svelte/overview.vi-VN.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.vi-VN.md) |
| `@zealakit/disclosure-vanilla` | Vanilla JS / HTML tĩnh | [docs/packages/vanilla/overview.vi-VN.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.vi-VN.md) |

Mỗi framework adapter dùng chung core (`@zealakit/disclosure`) và `@zealakit/ui-engine` dưới dạng peer dependency.

API, props và hướng dẫn dùng nằm trong tài liệu package ở trên.

## Installation

Dùng package manager bạn thích (`pnpm`, `npm`, `yarn`, `bun`, …):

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

Hướng dẫn theo framework dành cho AI coding agent:

- [Disclosure React Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-react.md)
- [Disclosure Vue Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vue.md)
- [Disclosure Svelte Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-svelte.md)
- [Disclosure Vanilla Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vanilla.md)

## License

MIT © Zealakit
