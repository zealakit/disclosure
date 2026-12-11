# Zealakit Disclosure

[English](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/overview/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Headless-примитивы раскрытия для современных UI-фреймворков.

**Disclosure** включает два независимых примитива:

- **Collapsible** — одна открывающаяся/закрывающаяся панель
- **Accordion** — группа панелей с одиночным или множественным выбором

Только поведение и доступность — без цветов, иконок и раскладки. Анимация высоты встроена и включена по умолчанию. Стилизуйте собственным CSS через `data-slot` и `data-state`.

> **Note**
> Disclosure не заменяет полноценную UI-библиотеку. Используйте его, когда Accordion или Collapsible в вашем наборе трудно перестилизовать — или когда нужен только этот примитив без подключения крупной дизайн-системы.

## Packages

| Package | Framework | Документация |
| --- | --- | --- |
| `@zealakit/disclosure` | Независимое от фреймворка ядро / headless | [docs/packages/core/overview.ru-RU.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/core/overview.ru-RU.md) |
| `@zealakit/disclosure-react` | React 18+ | [docs/packages/react/overview.ru-RU.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.ru-RU.md) |
| `@zealakit/disclosure-vue` | Vue 3.5+ | [docs/packages/vue/overview.ru-RU.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.ru-RU.md) |
| `@zealakit/disclosure-svelte` | Svelte 5.20+ | [docs/packages/svelte/overview.ru-RU.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.ru-RU.md) |
| `@zealakit/disclosure-vanilla` | Vanilla JS / статический HTML | [docs/packages/vanilla/overview.ru-RU.md](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.ru-RU.md) |

Каждый адаптер фреймворка работает с общим ядром (`@zealakit/disclosure`) и `@zealakit/ui-engine` в качестве peer-зависимостей.

Полное описание API, props и руководства по использованию находятся в документации пакетов по ссылкам выше.

## Installation

Используйте предпочитаемый менеджер пакетов (`pnpm`, `npm`, `yarn`, `bun`, …):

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

Инструкции по фреймворкам для AI-агентов:

- [Disclosure React Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-react.md)
- [Disclosure Vue Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vue.md)
- [Disclosure Svelte Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-svelte.md)
- [Disclosure Vanilla Skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vanilla.md)

## License

MIT © Zealakit
