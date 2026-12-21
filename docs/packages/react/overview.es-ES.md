# @zealakit/disclosure-react

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Collapsible y Accordion headless para React. Proporciona estado, composición, accesibilidad y una animación de altura integrada. Tú controlas el estilo visual.

Aplica padding, bordes y fondos mediante `className` en `CollapsibleContent` / `AccordionContent` (o `[data-collapsible-content-wrapper]`). Esos estilos se aplican al panel de contenido recortado para que las animaciones de cierre se contraigan limpiamente.

> **Note**
> Disclosure no sustituye a una biblioteca de UI completa. Úsalo cuando Accordion o Collapsible en tu kit sea difícil de reestilizar — o cuando solo necesites esa primitiva y no quieras incorporar un sistema de diseño grande.

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-react @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies: `react`, `react-dom` (`^18.0.0 || ^19.0.0`), `@zealakit/disclosure`, `@zealakit/ui-engine` (`^1.0.0`).

## Collapsible

### Quick start

```tsx
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@zealakit/disclosure-react";

export function Example() {
  return (
    <Collapsible>
      <CollapsibleTrigger>Toggle</CollapsibleTrigger>
      <CollapsibleContent>Content</CollapsibleContent>
    </Collapsible>
  );
}
```

### `Collapsible` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Estado abierto inicial en modo no controlado |
| `open` | `boolean` | — | Estado abierto controlado |
| `onOpenChange` | `(open: boolean) => void` | — | Se llama cuando debe cambiar el estado abierto |
| `disabled` | `boolean` | `false` | Deshabilita todo el collapsible |
| `animation` | `boolean \| AnimationConfig` | `true` | Animación de expansión/contracción de altura. `false` la desactiva; pasa un objeto para personalizarla |
| `children` | `ReactNode` | — | Partes compuestas (`Trigger`, `Content`, …) |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Reenviadas al elemento raíz |

Atributos de la raíz: `data-slot="collapsible"`, `data-state="open" | "closed"`, `data-disabled` cuando está deshabilitado.

### `CollapsibleTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits root | Deshabilita este trigger |
| `children` | `ReactNode` | — | Etiqueta / contenido del trigger |
| `...button props` | `ButtonHTMLAttributes` | — | Reenviadas al `<button>` nativo |

Establece `aria-expanded`, `aria-controls`, `data-slot="collapsible-trigger"` y `data-state`.

### `CollapsibleContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Mantiene el contenido en el DOM mientras está cerrado |
| `children` | `ReactNode` | — | Cuerpo del panel |
| `className` / `style` | — | — | Aplicado al contenedor de contenido **interno** (recortado durante la animación) |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Reenviadas al contenedor interno |

El viewport animado gestiona la altura y el recorte. Coloca bordes/padding en `className` / el contenedor, no solo en el viewport mediante `[data-slot="collapsible-content"]`.

### Controlled usage

```tsx
const [open, setOpen] = useState(false);

<Collapsible open={open} onOpenChange={setOpen}>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</Collapsible>
```

### Animation configuration

```tsx
<Collapsible
  animation={{ duration: 300, delay: 50, easing: "linear" }}
>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</Collapsible>
```

```tsx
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

Variables CSS establecidas en el viewport de contenido:

- `--collapsible-animation-duration`
- `--collapsible-animation-easing`
- `--collapsible-animation-delay`

### `forceMount`

```tsx
<CollapsibleContent forceMount>
  Stays mounted while closed (`inert`; `hidden` when not animated).
</CollapsibleContent>
```

## Accordion

### Quick start

```tsx
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@zealakit/disclosure-react";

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
| `children` | `ReactNode` | — | Hijos `AccordionItem` |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Reenviadas al elemento raíz |

Las props de animación pertenecen a la raíz de Accordion y las heredan todos los elementos. No hay sobrescrituras de animación por elemento.

### `Accordion` props (`type="single"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | Elemento abierto controlado |
| `defaultValue` | `string \| null` | `null` | Elemento inicial no controlado |
| `collapsible` | `boolean` | `false` | Permite cerrar el elemento abierto |
| `onValueChange` | `(value: string \| null) => void` | — | Callback de cambio de valor |

### `Accordion` props (`type="multiple"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | Elementos abiertos controlados |
| `defaultValue` | `string[]` | `[]` | Elementos iniciales no controlados |
| `onValueChange` | `(value: string[]) => void` | — | Callback de cambio de valor |

`collapsible` no aplica en modo multiple.

### `AccordionItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | Id estable del elemento |
| `disabled` | `boolean` | `false` | Deshabilita este elemento |
| `children` | `ReactNode` | — | Trigger + content |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Reenviadas a la raíz del elemento |

### `AccordionTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits | Deshabilita este trigger |
| `children` | `ReactNode` | — | Etiqueta del trigger |
| `...button props` | `ButtonHTMLAttributes` | — | Reenviadas al `<button>` nativo |

Teclado: Arrow Up/Down, Home, End.

### `AccordionContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Mantener el contenido montado mientras está cerrado |
| `children` | `ReactNode` | — | Cuerpo del panel |
| `className` / `style` | — | — | Aplicado al contenedor interno recortado |
| `...section props` | — | — | Reenviadas al contenedor interno |

### Multiple mode example

```tsx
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

```tsx
<Accordion
  type="single"
  collapsible
  animation={{ duration: 300, easing: "ease-in-out", delay: 0 }}
>
  ...
</Accordion>
```

## Next.js App Router

Este paquete incluye `"use client"` en sus puntos de entrada de cliente. En Next.js App Router, añade `"use client"` al inicio de tu propio archivo de componente cuando pases manejadores de eventos o uses hooks de React — por ejemplo:

```tsx
// app/components/faq.tsx
"use client";

import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@zealakit/disclosure-react";

export function Faq() {
  return (
    <Collapsible>
      <CollapsibleTrigger>Toggle</CollapsibleTrigger>
      <CollapsibleContent>Content</CollapsibleContent>
    </Collapsible>
  );
}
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

Uso práctico de React para agentes de programación con IA: [disclosure-react skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-react.md).

## License

MIT © Zealakit
