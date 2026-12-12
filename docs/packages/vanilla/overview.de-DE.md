# @zealakit/disclosure-vanilla

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Headless Collapsible und Accordion für Vanilla JavaScript und statisches HTML. Bietet Zustand, Barrierefreiheit und eine integrierte Höhenanimation — ganz ohne React, Vue oder Svelte. Das visuelle Styling übernimmst du selbst.

Schreibe semantisches HTML mit `data-*`-Attributen und rufe `createDisclosure()` einmal auf. Lege Padding, Rahmen und Hintergründe auf die Klasse des Content-Elements (wird beim Initialisieren auf `[data-collapsible-content-wrapper]` verschoben), damit Schließ-Animationen sauber zusammenklappen.

> **Note**
> Disclosure ist kein Ersatz für eine vollständige UI-Bibliothek. Nutze es, wenn Accordion oder Collapsible in deinem Kit schwer umzugestalten sind — oder wenn du nur dieses eine Primitive brauchst und kein großes Design-System einbinden willst.

## Install

### npm / bundler

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-vanilla @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies: `@zealakit/disclosure` und `@zealakit/ui-engine` (`^1.0.0-beta.3`), verwendet für gemeinsame Regeln und generierte IDs. Funktioniert mit einem Bundler (Vite, esbuild, …) oder einer Browser-Import-Map auf den ESM-Build.

### CDN (static HTML)

Lege in der Produktion eine veröffentlichte Version fest. Verwende **keine** unversionierten `latest`-CDN-URLs.

Veröffentlichte Artefakte (nur ESM):

| File | Verwendung |
| --- | --- |
| `dist/index.js` | ESM (Bundler, Import-Maps, jsDelivr `/+esm`, esm.sh) |
| `dist/index.d.ts` | TypeScript-Deklarationen |

#### Native ESM CDN

```html
<script type="module">
  import { createDisclosure } from "https://cdn.jsdelivr.net/npm/@zealakit/disclosure-vanilla@1.1.0/+esm";

  const disclosure = createDisclosure();
</script>
```

Funktioniert auch mit esm.sh:

```html
<script type="module">
  import { createDisclosure } from "https://esm.sh/@zealakit/disclosure-vanilla@1.1.0";

  const disclosure = createDisclosure();
</script>
```

### Migrating from 1.0

Der IIFE-Build (`dist/index.global*.js`, das globale `ZealakitDisclosure` sowie die `unpkg`- / `jsdelivr`- / `./global*`-Einträge) wurde in 1.1.0 entfernt. Importiere stattdessen den ESM-Build:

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

| Export | Beschreibung |
| --- | --- |
| `createDisclosure(root?)` | Initialisiert alle `[data-disclosure]` / `[data-accordion]` unter `document` oder einem Root-Knoten |
| `createDisclosure({ root })` | Dasselbe, als Options-Objekt |
| `DisclosureController.destroy()` | Entfernt Listener und stellt Content-Knoten wieder her |
| `DisclosureController.refresh()` | Destroy + erneuter Scan (für dynamisch eingefügtes Markup) |
| `DEFAULT_ANIMATION_DURATION` / `_DELAY` / `_EASING` | Gleiche Animations-Standardwerte wie in den Framework-Paketen |
| `normalizeAnimationConfig` / `getAnimationStyle` | Gemeinsame Animations-Hilfsfunktionen |

## Markup

### Collapsible markup

| Attribute | Auf | Beschreibung |
| --- | --- | --- |
| `data-disclosure` | root | Markiert eine Collapsible-Wurzel |
| `data-disclosure-trigger` | `<button type="button">` | Umschalt-Steuerelement |
| `data-disclosure-content` | Content-Bereich | Panel-Inhalt |
| `data-default-open` | root | Geöffnet starten (standardmäßig `false`) |
| `data-disabled` | root | Interaktion deaktivieren |
| `data-force-mount` | content | Content im geschlossenen Zustand im DOM behalten |
| `data-animation` | root | `"false"` deaktiviert die Höhenanimation; `""` / `"true"` aktivieren sie (standardmäßig aktiv) |
| `data-animation-duration` | root | Dauer in ms (Standard `200`) |
| `data-animation-delay` | root | Verzögerung in ms (Standard `0`) |
| `data-animation-easing` | root | `ease-in-out`, `linear` oder beliebige CSS Timing Function (Standard `ease-in-out`) |

Root-Attribute nach der Initialisierung: `data-slot="collapsible"`, `data-state="open" \| "closed"`, `data-disabled` wenn deaktiviert. Trigger erhalten `aria-expanded` / `aria-controls`.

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

| Attribute | Auf | Beschreibung |
| --- | --- | --- |
| `data-accordion` | root | Markiert eine Accordion-Wurzel |
| `data-accordion-type` | root | `single` (Standard) \| `multiple` |
| `data-collapsible` | root | Schließen des geöffneten Eintrags im Single-Modus erlauben |
| `data-default-value` | root | Anfangswert(e); durch Leerzeichen/Komma getrennt für `multiple` |
| `data-disabled` | root oder item | Deaktiviert die Wurzel oder einen einzelnen Eintrag |
| `data-accordion-item` + `data-value` | item | Stabile Eintrags-ID |
| `data-accordion-trigger` | `<button>` | Eintrags-Trigger (vorzugsweise innerhalb von `h2`–`h6`) |
| `data-accordion-content` | panel | Inhaltsbereich des Eintrags |
| Animation attrs | root | Wie bei Collapsible |

Tastatur (aktivierte Trigger): `ArrowDown` / `ArrowUp` / `Home` / `End`. Verschachtelte Accordions sind unabhängig.

### Animation

Die Höhenanimation verwendet CSS `grid-template-rows` (`minmax(0, 0fr)` ↔ `minmax(0, 1fr)`), standardmäßig aktiv (Overlay: aus; Standarddauer 200ms vs. 160ms; kein `type` / `direction`). `prefers-reduced-motion: reduce` deaktiviert Bewegung. Der Inhalt bleibt während des Exit-Übergangs eingehängt und wird danach entfernt, sofern `data-force-mount` nicht gesetzt ist.

CSS-Variablen am Content-Viewport:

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

Ein zweiter Aufruf von `createDisclosure()` auf denselben Wurzeln registriert keine doppelten Listener. Nutze `refresh()` oder `destroy()` + `createDisclosure()`, wenn sich das Markup ändert.

## Styling hooks

Headless — keine Themes oder Icons. Gestalte mit deinem CSS und:

- `data-slot` — `collapsible`, `collapsible-trigger`, `collapsible-content`, `accordion`, `accordion-item`, `accordion-heading`, `accordion-trigger`, `accordion-content`
- `data-state` — `open` \| `closed`
- `data-disabled`

Lege Chrome auf class/style des Content-Elements (wird auf `[data-collapsible-content-wrapper]` angewendet).

## Agent Skill

Praktische Agenten-Anleitungen: [skills/disclosure-vanilla.md](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vanilla.md)

## License

MIT © Zealakit
