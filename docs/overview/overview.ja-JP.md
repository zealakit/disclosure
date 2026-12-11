# Zealakit Disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

モダンな UI フレームワーク向けのヘッドレス disclosure プリミティブ。

**Disclosure** には 2 つの独立したプリミティブが含まれます：

- **Collapsible** — 単一の開閉パネル
- **Accordion** — 単一または複数選択に対応したグループ化パネル

振る舞いとアクセシビリティのみを提供し、色・アイコン・レイアウトは含みません。高さアニメーションが組み込まれており、デフォルトで有効です。`data-slot` と `data-state` を使って独自の CSS でスタイルを設定してください。

> **Note**
> Disclosure はフル機能の UI ライブラリの代替ではありません。既存のキット内の Accordion や Collapsible のスタイル変更が難しい場合、または大規模なデザインシステムを導入せずにこのプリミティブだけが必要な場合に使用してください。

## Packages

| Package | Framework | ドキュメント |
| --- | --- | --- |
| `@zealakit/disclosure` | フレームワーク非依存コア / ヘッドレス | [docs/packages/core/overview.ja-JP.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ja-JP.md) |
| `@zealakit/disclosure-react` | React 18+ | [docs/packages/react/overview.ja-JP.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.ja-JP.md) |
| `@zealakit/disclosure-vue` | Vue 3.5+ | [docs/packages/vue/overview.ja-JP.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.ja-JP.md) |
| `@zealakit/disclosure-svelte` | Svelte 5.20+ | [docs/packages/svelte/overview.ja-JP.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.ja-JP.md) |
| `@zealakit/disclosure-vanilla` | Vanilla JS / 静的 HTML | [docs/packages/vanilla/overview.ja-JP.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.ja-JP.md) |

各フレームワークアダプターは、共有コア（`@zealakit/disclosure`）および `@zealakit/ui-engine` を peer dependency として組み合わせて使用します。

完全な API、props、および使用ガイドは上記のパッケージドキュメントに記載されています。

## Installation

お好みのパッケージマネージャー（`pnpm`、`npm`、`yarn`、`bun` …）を使用してください：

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

AI コーディングエージェント向けのフレームワーク別手順：

- [Disclosure React Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-react.md)
- [Disclosure Vue Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vue.md)
- [Disclosure Svelte Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-svelte.md)
- [Disclosure Vanilla Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vanilla.md)

## License

MIT © Zealakit
