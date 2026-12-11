# @zealakit/disclosure-vanilla

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Collapsible y Accordion headless para vanilla JavaScript y HTML estático. Proporciona estado, accesibilidad y una animación de altura integrada — sin React, Vue ni Svelte. Tú controlas el estilo visual.

Escribe HTML semántico con atributos `data-*` y llama a `createDisclosure()` una vez. Coloca padding, bordes y fondos en la clase del elemento content (movida a `[data-collapsible-content-wrapper]` al inicializar) para que las animaciones de cierre se contraigan limpiamente.

> **Note**
> Disclosure no sustituye a una biblioteca de UI completa. Úsalo cuando Accordion o Collapsible en tu kit sea difícil de reestilizar — o cuando solo necesites esa primitiva y no quieras incorporar un sistema de diseño grande.

## Install

### npm / bundler

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-vanilla @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies: `@zealakit/disclosure` y `@zealakit/ui-engine` (`^1.0.0-beta.3`), usadas para reglas compartidas e ids generados. Funciona con un bundler (Vite, esbuild, …) o un import map del navegador que apunte a la compilación ESM.

### CDN (static HTML)

Fija una versión publicada en producción. **No** uses URLs CDN `latest` sin versión.

Artefactos publicados (solo ESM):

| File | Uso |
| --- | --- |
| `dist/index.js` | ESM (bundlers, import maps, jsDelivr `/+esm`, esm.sh) |
| `dist/index.d.ts` | Declaraciones de TypeScript |

#### Native ESM CDN

```html
<script type="module">
  import { createDisclosure } from "https://cdn.jsdelivr.net/npm/@zealakit/disclosure-vanilla@1.1.0/+esm";

  const disclosure = createDisclosure();
</script>
```

También funciona con esm.sh:

```html
<script type="module">
  import { createDisclosure } from "https://esm.sh/@zealakit/disclosure-vanilla@1.1.0";

  const disclosure = createDisclosure();
</script>
```

### Migrating from 1.0

La compilación IIFE (`dist/index.global*.js`, el global `ZealakitDisclosure` y las entradas `unpkg` / `jsdelivr` / `./global*`) se eliminó en 1.1.0. Importa la compilación ESM en su lugar:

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

| Export | Descripción |
| --- | --- |
| `createDisclosure(root?)` | Inicializa todos los `[data-disclosure]` / `[data-accordion]` bajo `document` o un nodo raíz |
| `createDisclosure({ root })` | Igual, en forma de objeto de opciones |
| `DisclosureController.destroy()` | Elimina listeners y restaura los nodos de content |
| `DisclosureController.refresh()` | Destroy + reescaneo (para marcado insertado dinámicamente) |
| `DEFAULT_ANIMATION_DURATION` / `_DELAY` / `_EASING` | Mismos valores predeterminados de animación que los paquetes de framework |
| `normalizeAnimationConfig` / `getAnimationStyle` | Helpers de animación compartidos |

## Markup

### Collapsible markup

| Attribute | En | Descripción |
| --- | --- | --- |
| `data-disclosure` | root | Marca la raíz de un Collapsible |
| `data-disclosure-trigger` | `<button type="button">` | Control de alternancia |
| `data-disclosure-content` | región content | Cuerpo del panel |
| `data-default-open` | root | Iniciar expandido (`false` por defecto) |
| `data-disabled` | root | Deshabilitar interacción |
| `data-force-mount` | content | Mantener content en el DOM mientras está cerrado |
| `data-animation` | root | `"false"` deshabilita la animación de altura; `""` / `"true"` la activan (activada por defecto) |
| `data-animation-duration` | root | Duración en ms (por defecto `200`) |
| `data-animation-delay` | root | Retraso en ms (por defecto `0`) |
| `data-animation-easing` | root | `ease-in-out`, `linear` o cualquier CSS timing function (por defecto `ease-in-out`) |

Atributos en la raíz tras inicializar: `data-slot="collapsible"`, `data-state="open" \| "closed"`, `data-disabled` cuando está deshabilitado. Los triggers reciben `aria-expanded` / `aria-controls`.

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

| Attribute | En | Descripción |
| --- | --- | --- |
| `data-accordion` | root | Marca la raíz de un Accordion |
| `data-accordion-type` | root | `single` (por defecto) \| `multiple` |
| `data-collapsible` | root | Permitir cerrar el elemento abierto en modo single |
| `data-default-value` | root | Valor(es) iniciales; separados por espacio/coma para `multiple` |
| `data-disabled` | root o item | Deshabilita la raíz o un elemento |
| `data-accordion-item` + `data-value` | item | Id estable del elemento |
| `data-accordion-trigger` | `<button>` | Trigger del elemento (preferiblemente dentro de `h2`–`h6`) |
| `data-accordion-content` | panel | Región de contenido del elemento |
| Animation attrs | root | Igual que Collapsible |

Teclado (triggers habilitados): `ArrowDown` / `ArrowUp` / `Home` / `End`. Los acordeones anidados son independientes.

### Animation

La animación de altura usa CSS `grid-template-rows` (`minmax(0, 0fr)` ↔ `minmax(0, 1fr)`), activada por defecto (Overlay: desactivada; duración predeterminada 200ms frente a 160ms; sin `type` / `direction`). `prefers-reduced-motion: reduce` desactiva el movimiento. El contenido permanece montado durante la transición de salida y luego se desmonta salvo que se defina `data-force-mount`.

Variables CSS en el viewport de contenido:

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

Llamar a `createDisclosure()` dos veces sobre las mismas raíces no registra listeners duplicados. Usa `refresh()` o `destroy()` + `createDisclosure()` cuando cambie el marcado.

## Styling hooks

Headless — sin temas ni iconos. Estiliza mediante tu CSS y:

- `data-slot` — `collapsible`, `collapsible-trigger`, `collapsible-content`, `accordion`, `accordion-item`, `accordion-heading`, `accordion-trigger`, `accordion-content`
- `data-state` — `open` \| `closed`
- `data-disabled`

Coloca los estilos visuales en class/style del elemento content (se aplican a `[data-collapsible-content-wrapper]`).

## Agent Skill

Instrucciones prácticas para agentes: [skills/disclosure-vanilla.md](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vanilla.md)

## License

MIT © Zealakit
