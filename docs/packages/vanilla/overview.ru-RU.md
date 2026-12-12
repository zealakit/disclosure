# @zealakit/disclosure-vanilla

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Headless Collapsible и Accordion для vanilla JavaScript и статического HTML. Предоставляет состояние, доступность и встроенную анимацию высоты — без React, Vue или Svelte. Визуальная стилизация остается за вами.

Пишите семантический HTML с атрибутами `data-*`, затем вызовите `createDisclosure()` один раз. Задавайте padding, border и background через class элемента content (переносится на `[data-collapsible-content-wrapper]` при инициализации), чтобы анимация закрытия сворачивалась чисто.

> **Note**
> Disclosure не заменяет полноценную UI-библиотеку. Используйте его, когда Accordion или Collapsible в вашем наборе трудно перестилизовать — или когда нужен только этот примитив без подключения крупной дизайн-системы.

## Install

### npm / bundler

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-vanilla @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies: `@zealakit/disclosure` и `@zealakit/ui-engine` (`^1.0.0-beta.3`), используются для общих правил и генерации id. Работает со сборщиком (Vite, esbuild, …) или с import map браузера, указывающим на ESM-сборку.

### CDN (static HTML)

Фиксируйте опубликованную версию в production. **Не** используйте неверсионированные CDN URL с `latest`.

Опубликованные артефакты (только ESM):

| File | Назначение |
| --- | --- |
| `dist/index.js` | ESM (сборщики, import map, jsDelivr `/+esm`, esm.sh) |
| `dist/index.d.ts` | Объявления TypeScript |

#### Native ESM CDN

```html
<script type="module">
  import { createDisclosure } from "https://cdn.jsdelivr.net/npm/@zealakit/disclosure-vanilla@1.1.0/+esm";

  const disclosure = createDisclosure();
</script>
```

Также работает с esm.sh:

```html
<script type="module">
  import { createDisclosure } from "https://esm.sh/@zealakit/disclosure-vanilla@1.1.0";

  const disclosure = createDisclosure();
</script>
```

### Migrating from 1.0

Сборка IIFE (`dist/index.global*.js`, глобальная переменная `ZealakitDisclosure` и точки входа `unpkg` / `jsdelivr` / `./global*`) удалена в 1.1.0. Импортируйте ESM-сборку:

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

| Export | Описание |
| --- | --- |
| `createDisclosure(root?)` | Инициализирует все `[data-disclosure]` / `[data-accordion]` внутри `document` или корневого узла |
| `createDisclosure({ root })` | То же, в виде объекта опций |
| `DisclosureController.destroy()` | Удаляет слушатели и восстанавливает узлы content |
| `DisclosureController.refresh()` | Destroy + повторное сканирование (для динамически добавленной разметки) |
| `DEFAULT_ANIMATION_DURATION` / `_DELAY` / `_EASING` | Те же значения анимации по умолчанию, что и в пакетах фреймворков |
| `normalizeAnimationConfig` / `getAnimationStyle` | Общие хелперы анимации |

## Markup

### Collapsible markup

| Attribute | На | Описание |
| --- | --- | --- |
| `data-disclosure` | root | Помечает корень Collapsible |
| `data-disclosure-trigger` | `<button type="button">` | Элемент переключения |
| `data-disclosure-content` | область content | Содержимое панели |
| `data-default-open` | root | Начать в открытом состоянии (по умолчанию `false`) |
| `data-disabled` | root | Отключить взаимодействие |
| `data-force-mount` | content | Сохранять content в DOM в закрытом состоянии |
| `data-animation` | root | `"false"` отключает анимацию высоты; `""` / `"true"` включают (по умолчанию включена) |
| `data-animation-duration` | root | Длительность в мс (по умолчанию `200`) |
| `data-animation-delay` | root | Задержка в мс (по умолчанию `0`) |
| `data-animation-easing` | root | `ease-in-out`, `linear` или любая CSS timing function (по умолчанию `ease-in-out`) |

Атрибуты корня после инициализации: `data-slot="collapsible"`, `data-state="open" \| "closed"`, `data-disabled` при отключении. Триггеры получают `aria-expanded` / `aria-controls`.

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

| Attribute | На | Описание |
| --- | --- | --- |
| `data-accordion` | root | Помечает корень Accordion |
| `data-accordion-type` | root | `single` (по умолчанию) \| `multiple` |
| `data-collapsible` | root | Разрешить закрытие открытого элемента в режиме single |
| `data-default-value` | root | Начальные значения; через пробел/запятую для `multiple` |
| `data-disabled` | root или item | Отключить корень или отдельный элемент |
| `data-accordion-item` + `data-value` | item | Стабильный id элемента |
| `data-accordion-trigger` | `<button>` | Триггер элемента (предпочтительно внутри `h2`–`h6`) |
| `data-accordion-content` | panel | Область содержимого элемента |
| Animation attrs | root | Так же, как в Collapsible |

Клавиатура (активные триггеры): `ArrowDown` / `ArrowUp` / `Home` / `End`. Вложенные аккордеоны независимы.

### Animation

Анимация высоты использует CSS `grid-template-rows` (`minmax(0, 0fr)` ↔ `minmax(0, 1fr)`), включена по умолчанию (Overlay: выключена; длительность по умолчанию 200ms против 160ms; без `type` / `direction`). `prefers-reduced-motion: reduce` отключает движение. Content остается смонтированным на время перехода закрытия, затем отсоединяется, если не задан `data-force-mount`.

CSS-переменные на viewport содержимого:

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

Повторный вызов `createDisclosure()` на тех же корнях не регистрирует дублирующие слушатели. Используйте `refresh()` или `destroy()` + `createDisclosure()` при изменении разметки.

## Styling hooks

Headless — без тем и иконок. Стилизуйте своим CSS и:

- `data-slot` — `collapsible`, `collapsible-trigger`, `collapsible-content`, `accordion`, `accordion-item`, `accordion-heading`, `accordion-trigger`, `accordion-content`
- `data-state` — `open` \| `closed`
- `data-disabled`

Задавайте оформление через class/style элемента content (применяется к `[data-collapsible-content-wrapper]`).

## Agent Skill

Практические инструкции для агентов: [skills/disclosure-vanilla.md](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vanilla.md)

## License

MIT © Zealakit
