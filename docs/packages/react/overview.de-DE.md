# @zealakit/disclosure-react

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Headless Collapsible und Accordion für React. Bietet Zustand, Komposition, Barrierefreiheit und eine integrierte Höhenanimation. Das visuelle Styling übernimmst du selbst.

Wende Padding, Rahmen und Hintergründe über `className` auf `CollapsibleContent` / `AccordionContent` (oder `[data-collapsible-content-wrapper]`) an. Diese Styles landen auf dem geclippten Content-Panel, damit Schließ-Animationen sauber zusammenklappen.

> **Note**
> Disclosure ist kein Ersatz für eine vollständige UI-Bibliothek. Nutze es, wenn Accordion oder Collapsible in deinem Kit schwer umzugestalten sind — oder wenn du nur dieses eine Primitive brauchst und kein großes Design-System einbinden willst.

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
| `defaultOpen` | `boolean` | `false` | Anfangszustand im unkontrollierten Modus |
| `open` | `boolean` | — | Kontrollierter Öffnungszustand |
| `onOpenChange` | `(open: boolean) => void` | — | Wird aufgerufen, wenn sich der Öffnungszustand ändern soll |
| `disabled` | `boolean` | `false` | Deaktiviert das gesamte Collapsible |
| `animation` | `boolean \| AnimationConfig` | `true` | Höhen-Animation beim Auf-/Zuklappen. `false` schaltet sie ab; Objekt zur Anpassung übergeben |
| `children` | `ReactNode` | — | Zusammengesetzte Teile (`Trigger`, `Content`, …) |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | An das Root-Element weitergereicht |

Root-Attribute: `data-slot="collapsible"`, `data-state="open" | "closed"`, `data-disabled` wenn deaktiviert.

### `CollapsibleTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits root | Deaktiviert diesen Trigger |
| `children` | `ReactNode` | — | Trigger-Label / Inhalt |
| `...button props` | `ButtonHTMLAttributes` | — | An das native `<button>` weitergereicht |

Setzt `aria-expanded`, `aria-controls`, `data-slot="collapsible-trigger"` und `data-state`.

### `CollapsibleContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Inhalt im geschlossenen Zustand im DOM behalten |
| `children` | `ReactNode` | — | Panel-Inhalt |
| `className` / `style` | — | — | Wird auf den **inneren** Content-Wrapper angewendet (während der Animation geclippt) |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | An den inneren Wrapper weitergereicht |

Der animierte Viewport steuert Höhe + Clipping. Lege Rahmen/Padding auf `className` / den Wrapper, nicht nur über `[data-slot="collapsible-content"]` auf den Viewport.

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
| `enabled` | `boolean` | `true` mit Konfiguration | Auf `false` setzen, um die Animation auszuschalten. |
| `duration` | `number` | `200` | Millisekunden. |
| `delay` | `number` | `0` | Millisekunden. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` oder beliebige CSS Timing Function. |
| `...` | — | — | `true` für Standardwerte oder `false` zum Deaktivieren übergeben. |

Animation ist **standardmäßig aktiv** (Overlay: aus), die Standarddauer beträgt 200ms (Overlay: 160ms), und es gibt kein `type` / `direction`: Disclosure hat genau eine integrierte Höhen-Transition.

Wenn die Animation aus ist, erfolgen Öffnen/Schließen sofort und duration/delay werden ignoriert. `prefers-reduced-motion: reduce` deaktiviert ebenfalls die Bewegung.

CSS-Variablen auf dem Content-Viewport:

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
| `type` | `"single" \| "multiple"` | `"single"` | Auswahlmodus |
| `animation` | `boolean \| AnimationConfig` | `true` | Höhenanimation für Element-Panels (von allen Elementen geteilt). `false` schaltet sie ab; Objekt zur Anpassung übergeben |
| `disabled` | `boolean` | `false` | Deaktiviert das gesamte Accordion |
| `children` | `ReactNode` | — | `AccordionItem`-Kinder |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | An das Root-Element weitergereicht |

Animations-Props gehören dem Accordion-Root und werden an jedes Element vererbt. Es gibt keine Animations-Overrides pro Element.

### `Accordion` props (`type="single"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | Kontrolliertes geöffnetes Element |
| `defaultValue` | `string \| null` | `null` | Unkontrolliertes Anfangselement |
| `collapsible` | `boolean` | `false` | Schließen des geöffneten Elements erlauben |
| `onValueChange` | `(value: string \| null) => void` | — | Callback bei Wertänderung |

### `Accordion` props (`type="multiple"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | Kontrollierte geöffnete Elemente |
| `defaultValue` | `string[]` | `[]` | Unkontrollierte Anfangselemente |
| `onValueChange` | `(value: string[]) => void` | — | Callback bei Wertänderung |

`collapsible` gilt nicht im Multiple-Modus.

### `AccordionItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | Stabile Element-ID |
| `disabled` | `boolean` | `false` | Deaktiviert dieses Element |
| `children` | `ReactNode` | — | Trigger + content |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | An das Element-Root weitergereicht |

### `AccordionTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits | Deaktiviert diesen Trigger |
| `children` | `ReactNode` | — | Trigger-Label |
| `...button props` | `ButtonHTMLAttributes` | — | An das native `<button>` weitergereicht |

Tastatur: Arrow Up/Down, Home, End.

### `AccordionContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Inhalt im geschlossenen Zustand eingehängt lassen |
| `children` | `ReactNode` | — | Panel-Inhalt |
| `className` / `style` | — | — | Wird auf den inneren geclippten Wrapper angewendet |
| `...section props` | — | — | An den inneren Wrapper weitergereicht |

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

Dieses Paket enthält `"use client"` in seinen Client-Einstiegspunkten. Füge im Next.js App Router `"use client"` am Anfang deiner eigenen Komponentendatei hinzu, wenn du Event-Handler übergibst oder React-Hooks verwendest — zum Beispiel:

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
| `data-slot` | root / trigger / content | Teile im CSS ansprechen |
| `data-state` | `"open" \| "closed"` | Styling für geöffnet/geschlossen |
| `data-disabled` | wenn deaktiviert | Styling für deaktivierten Zustand |
| `data-collapsible-content-wrapper` | inneres Panel | Rahmen, Padding, Hintergründe |
| `data-animated` | Content-Viewport | Vorhanden, wenn die Höhenanimation aktiv ist |

## Agent Skill

Praktische React-Nutzung für AI-Coding-Agents: [disclosure-react skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-react.md).

## License

MIT © Zealakit
