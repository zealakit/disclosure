# @zealakit/disclosure-svelte

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/svelte/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Collapsible y Accordion headless para Svelte 5.20 o superior. La animación de altura integrada está activada por defecto. Tú controlas el estilo visual.

Aplica padding, bordes y fondos mediante `class` en `CollapsibleContent` / `AccordionContent` (o `[data-collapsible-content-wrapper]`). Esos estilos se aplican al panel de contenido recortado para que las animaciones de cierre se contraigan limpiamente.

> **Note**
> Disclosure no sustituye a una biblioteca de UI completa. Úsalo cuando Accordion o Collapsible en tu kit sea difícil de reestilizar — o cuando solo necesites esa primitiva y no quieras incorporar un sistema de diseño grande.

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-svelte @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies: `svelte` (^5), `@zealakit/disclosure`, `@zealakit/ui-engine` (`^1.0.0-beta.2`).

## Collapsible

### Quick start

```svelte
<script lang="ts">
  import {
    Collapsible,
    CollapsibleTrigger,
    CollapsibleContent,
  } from "@zealakit/disclosure-svelte";
</script>

<Collapsible>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</Collapsible>
```

### `Collapsible` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Estado abierto inicial en modo no controlado |
| `open` | `boolean` | — | Estado abierto controlado (`bind:open`) |
| `onOpenChange` | `(open: boolean) => void` | — | Se llama cuando debe cambiar el estado abierto |
| `disabled` | `boolean` | `false` | Deshabilita todo el collapsible |
| `animation` | `boolean \| AnimationConfig` | `true` | Animación de expansión/contracción de altura. `false` la desactiva; pasa un objeto para personalizarla |
| `class` / other attrs | — | — | Reenviadas al elemento raíz |

Atributos de la raíz: `data-slot="collapsible"`, `data-state="open" | "closed"`, `data-disabled` cuando está deshabilitado.

### `CollapsibleTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits root | Deshabilita este trigger |
| `class` / other attrs | — | — | Reenviadas al `<button>` nativo |

Establece `aria-expanded`, `aria-controls`, `data-slot="collapsible-trigger"` y `data-state`.

### `CollapsibleContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Mantiene el contenido en el DOM mientras está cerrado |
| `class` / `style` | — | — | Aplicado al contenedor de contenido **interno** (recortado durante la animación) |
| other attrs | — | — | Reenviadas al contenedor interno |

Coloca bordes/padding en el contenedor de contenido, no solo en el viewport animado.

### Controlled usage

```svelte
<script lang="ts">
  import {
    Collapsible,
    CollapsibleTrigger,
    CollapsibleContent,
  } from "@zealakit/disclosure-svelte";

  let open = $state(false);
</script>

<Collapsible bind:open>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</Collapsible>
```

### Animation configuration

```svelte
<Collapsible
  animation={{ duration: 300, delay: 50, easing: "linear" }}
>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</Collapsible>
```

```svelte
<Collapsible animation={false}>
  <CollapsibleTrigger>Instant</CollapsibleTrigger>
  <CollapsibleContent>No height transition</CollapsibleContent>
</Collapsible>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` con una configuración | Define `false` para desactivar la animación. |
| `duration` | `number` | `200` | Milisegundos. |
| `delay` | `number` | `0` | Milisegundos. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` o cualquier CSS timing function. |
| `...` | — | — | Pasa `true` para los valores por defecto o `false` para desactivar. |

La animación está **activada por defecto** (Overlay: desactivada), la duración por defecto es 200ms (Overlay: 160ms) y no hay `type` / `direction`: Disclosure tiene una única transición de altura integrada.

Cuando la animación está desactivada, abrir/cerrar se actualiza de inmediato y duration/delay se ignoran. `prefers-reduced-motion: reduce` también desactiva el movimiento.

Variables CSS en el viewport de contenido:

- `--collapsible-animation-duration`
- `--collapsible-animation-easing`
- `--collapsible-animation-delay`

### `forceMount`

```svelte
<CollapsibleContent forceMount>
  Stays mounted while closed (`inert`; `hidden` when not animated).
</CollapsibleContent>
```

## Accordion

### Quick start

```svelte
<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
  } from "@zealakit/disclosure-svelte";
</script>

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
| `type` | `"single" \| "multiple"` | `"single"` | Modo de selección |
| `animation` | `boolean \| AnimationConfig` | `true` | Animación de altura para los paneles de los elementos (compartida por todos los elementos). `false` la desactiva; pasa un objeto para personalizarla |
| `disabled` | `boolean` | `false` | Deshabilita todo el accordion |
| `class` / other attrs | — | — | Reenviadas al elemento raíz |

Las props de animación pertenecen a la raíz de Accordion y las heredan todos los elementos.

### `Accordion` props (`type="single"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | Elemento abierto controlado (`bind:value`) |
| `defaultValue` | `string \| null` | `null` | Elemento inicial no controlado |
| `collapsible` | `boolean` | `false` | Permite cerrar el elemento abierto |
| `onValueChange` | `(value: string \| null) => void` | — | Callback de cambio de valor |

### `Accordion` props (`type="multiple"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | Elementos abiertos controlados (`bind:value`) |
| `defaultValue` | `string[]` | `[]` | Elementos iniciales no controlados |
| `onValueChange` | `(value: string[]) => void` | — | Callback de cambio de valor |

`collapsible` no aplica en modo multiple.

### `AccordionItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | Id estable del elemento |
| `disabled` | `boolean` | `false` | Deshabilita este elemento |
| `class` / other attrs | — | — | Reenviadas a la raíz del elemento |

### `AccordionTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits | Deshabilita este trigger |
| `class` / other attrs | — | — | Reenviadas al `<button>` nativo |

Teclado: Arrow Up/Down, Home, End.

### `AccordionContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Mantener el contenido montado mientras está cerrado |
| `class` / `style` | — | — | Aplicado al contenedor interno recortado |
| other attrs | — | — | Reenviadas al contenedor interno |

### Multiple mode example

```svelte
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

```svelte
<Accordion
  type="single"
  collapsible
  animation={{ duration: 300, easing: "ease-in-out", delay: 0 }}
>
  ...
</Accordion>
```

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-slot` | root / trigger / content | Seleccionar partes en CSS |
| `data-state` | `"open" \| "closed"` | Estilo para estado abierto/cerrado |
| `data-disabled` | cuando está deshabilitado | Estilo para estado deshabilitado |
| `data-collapsible-content-wrapper` | panel interno | Bordes, padding, fondos |
| `data-animated` | viewport de contenido | Presente cuando la animación de altura está activa |

## Agent Skill

Uso práctico de Svelte para agentes de programación con IA: [disclosure-svelte skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-svelte.md).

## License

MIT © Zealakit
