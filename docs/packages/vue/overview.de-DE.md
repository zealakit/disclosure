# @zealakit/disclosure-vue

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Headless Collapsible und Accordion für Vue 3. Integrierte Höhenanimation ist standardmäßig aktiviert. Das visuelle Styling übernimmst du selbst.

Wende Padding, Rahmen und Hintergründe über `class` auf `CollapsibleContent` / `AccordionContent` (oder `[data-collapsible-content-wrapper]`) an. Diese Styles landen auf dem geclippten Content-Panel, damit Schließ-Animationen sauber zusammenklappen.

> **Note**
> Disclosure ist kein Ersatz für eine vollständige UI-Bibliothek. Nutze es, wenn Accordion oder Collapsible in deinem Kit schwer umzugestalten sind — oder wenn du nur dieses eine Primitive brauchst und kein großes Design-System einbinden willst.

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-vue @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies: `vue` (^3.5), `@zealakit/disclosure`, `@zealakit/ui-engine` (`^1.0.0-beta.3`).

## Collapsible

### Quick start

```vue
<script setup lang="ts">
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@zealakit/disclosure-vue";
</script>

<template>
  <Collapsible>
    <CollapsibleTrigger>Toggle</CollapsibleTrigger>
    <CollapsibleContent>Content</CollapsibleContent>
  </Collapsible>
</template>
```

### `Collapsible` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Anfangszustand im unkontrollierten Modus |
| `open` | `boolean` | — | Kontrollierter Öffnungszustand (`v-model:open`) |
| `disabled` | `boolean` | `false` | Deaktiviert das gesamte Collapsible |
| `animation` | `boolean \| AnimationConfig` | `true` | Höhen-Animation beim Auf-/Zuklappen. `false` schaltet sie ab; Objekt zur Anpassung übergeben |

### `Collapsible` events

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `boolean` | `v-model:open`-Aktualisierung |
| `openChange` | `boolean` | Callback bei Änderung des Öffnungszustands |

Root-Attribute: `data-slot="collapsible"`, `data-state="open" | "closed"`, `data-disabled` wenn deaktiviert.

### `CollapsibleTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits root | Deaktiviert diesen Trigger |

Setzt `aria-expanded`, `aria-controls`, `data-slot="collapsible-trigger"` und `data-state`. Zusätzliche Attribute werden an das native `<button>` durchgereicht.

### `CollapsibleContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Inhalt im geschlossenen Zustand im DOM behalten |

`class` / `style` und andere Attribute gelten für den **inneren** Content-Wrapper (während der Animation geclippt). Lege Rahmen/Padding vorzugsweise dort an.

### Controlled usage

```vue
<script setup lang="ts">
import { ref } from "vue";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@zealakit/disclosure-vue";

const open = ref(false);
</script>

<template>
  <Collapsible v-model:open="open">
    <CollapsibleTrigger>Toggle</CollapsibleTrigger>
    <CollapsibleContent>Content</CollapsibleContent>
  </Collapsible>
</template>
```

### Animation configuration

```vue
<Collapsible
  :animation="{ duration: 300, delay: 50, easing: 'linear' }"
>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</Collapsible>
```

```vue
<Collapsible :animation="false">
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

CSS-Variablen am Content-Viewport:

- `--collapsible-animation-duration`
- `--collapsible-animation-easing`
- `--collapsible-animation-delay`

### `forceMount`

```vue
<CollapsibleContent force-mount>
  Stays mounted while closed (`inert`; `hidden` when not animated).
</CollapsibleContent>
```

## Accordion

### Quick start

```vue
<script setup lang="ts">
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@zealakit/disclosure-vue";
</script>

<template>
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
</template>
```

### `Accordion` props (shared)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `"single" \| "multiple"` | `"single"` | Auswahlmodus |
| `animation` | `boolean \| AnimationConfig` | `true` | Höhenanimation für Element-Panels (von allen Elementen geteilt). `false` schaltet sie ab; Objekt zur Anpassung übergeben |
| `disabled` | `boolean` | `false` | Deaktiviert das gesamte Accordion |

Animations-Props gehören dem Accordion-Root und werden an jedes Element vererbt.

### `Accordion` props (`type="single"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | Kontrolliertes geöffnetes Element (`v-model:value`) |
| `defaultValue` | `string \| null` | `null` | Unkontrolliertes Anfangselement |
| `collapsible` | `boolean` | `false` | Schließen des geöffneten Elements erlauben |

### `Accordion` props (`type="multiple"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | Kontrollierte geöffnete Elemente (`v-model:value`) |
| `defaultValue` | `string[]` | `[]` | Unkontrollierte Anfangselemente |

`collapsible` gilt nicht im Multiple-Modus.

### `Accordion` events

| Event | Payload | Description |
| --- | --- | --- |
| `update:value` | `string \| null \| string[]` | `v-model:value`-Aktualisierung |
| `valueChange` | `string \| null \| string[]` | Callback bei Wertänderung |

### `AccordionItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | Stabile Element-ID |
| `disabled` | `boolean` | `false` | Deaktiviert dieses Element |

### `AccordionTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits | Deaktiviert diesen Trigger |

Tastatur: Arrow Up/Down, Home, End.

### `AccordionContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Inhalt im geschlossenen Zustand eingehängt lassen |

`class` / `style` gelten für den inneren geclippten Wrapper.

### Multiple mode example

```vue
<Accordion type="multiple" :default-value="['general']">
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

```vue
<Accordion
  type="single"
  collapsible
  :animation="{ duration: 300, easing: 'ease-in-out', delay: 0 }"
>
  ...
</Accordion>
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

Praktische Vue-Nutzung für AI-Coding-Agents: [disclosure-vue skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vue.md).

## License

MIT © Zealakit
