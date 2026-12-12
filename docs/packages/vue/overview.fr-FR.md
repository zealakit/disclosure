# @zealakit/disclosure-vue

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/vue/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Collapsible et Accordion headless pour Vue 3. L'animation de hauteur intégrée est activée par défaut. Vous maîtrisez le style visuel.

Appliquez padding, bordures et arrière-plans via `class` sur `CollapsibleContent` / `AccordionContent` (ou `[data-collapsible-content-wrapper]`). Ces styles s'appliquent au panneau de contenu rogné afin que les animations de fermeture se replient proprement.

> **Note**
> Disclosure ne remplace pas une bibliothèque UI complète. Utilisez-le lorsque Accordion ou Collapsible dans votre kit est difficile à restyler — ou lorsque vous n'avez besoin que de cette primitive sans importer tout un design system.

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-vue @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies : `vue` (^3.5), `@zealakit/disclosure`, `@zealakit/ui-engine` (`^1.0.0-beta.3`).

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
| `defaultOpen` | `boolean` | `false` | État ouvert initial en mode non contrôlé |
| `open` | `boolean` | — | État ouvert contrôlé (`v-model:open`) |
| `disabled` | `boolean` | `false` | Désactive tout le collapsible |
| `animation` | `boolean \| AnimationConfig` | `true` | Animation d'expansion/réduction de hauteur. `false` la désactive ; passez un objet pour la personnaliser |

### `Collapsible` events

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `boolean` | Mise à jour de `v-model:open` |
| `openChange` | `boolean` | Callback de changement d'état ouvert |

Attributs de la racine : `data-slot="collapsible"`, `data-state="open" | "closed"`, `data-disabled` si désactivé.

### `CollapsibleTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits root | Désactive ce déclencheur |

Définit `aria-expanded`, `aria-controls`, `data-slot="collapsible-trigger"` et `data-state`. Les attributs supplémentaires sont transmis au `<button>` natif.

### `CollapsibleContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Garde le contenu dans le DOM lorsqu'il est fermé |

`class` / `style` et autres attributs s'appliquent au wrapper de contenu **interne** (rogné pendant l'animation). Placez bordures/padding dessus.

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
| `enabled` | `boolean` | `true` avec une config | Définissez `false` pour désactiver l'animation. |
| `duration` | `number` | `200` | Millisecondes. |
| `delay` | `number` | `0` | Millisecondes. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear`, ou toute CSS timing function. |
| `...` | — | — | Passez `true` pour les valeurs par défaut ou `false` pour désactiver. |

L'animation est **activée par défaut** (Overlay : désactivée), la durée par défaut est 200ms (Overlay : 160ms) et il n'y a pas de `type` / `direction` : Disclosure n'a qu'une transition de hauteur intégrée.

Lorsque l'animation est désactivée, l'ouverture/fermeture est immédiate et duration/delay sont ignorés. `prefers-reduced-motion: reduce` désactive aussi le mouvement.

Variables CSS sur le viewport de contenu :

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
| `type` | `"single" \| "multiple"` | `"single"` | Mode de sélection |
| `animation` | `boolean \| AnimationConfig` | `true` | Animation de hauteur pour les panneaux d'éléments (partagée par tous les éléments). `false` la désactive ; passez un objet pour la personnaliser |
| `disabled` | `boolean` | `false` | Désactive tout l'accordion |

Les props d'animation appartiennent à la racine Accordion et sont héritées par chaque élément.

### `Accordion` props (`type="single"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | Élément ouvert contrôlé (`v-model:value`) |
| `defaultValue` | `string \| null` | `null` | Élément initial non contrôlé |
| `collapsible` | `boolean` | `false` | Autoriser la fermeture de l'élément ouvert |

### `Accordion` props (`type="multiple"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | Éléments ouverts contrôlés (`v-model:value`) |
| `defaultValue` | `string[]` | `[]` | Éléments initiaux non contrôlés |

`collapsible` ne s'applique pas en mode multiple.

### `Accordion` events

| Event | Payload | Description |
| --- | --- | --- |
| `update:value` | `string \| null \| string[]` | Mise à jour de `v-model:value` |
| `valueChange` | `string \| null \| string[]` | Callback de changement de valeur |

### `AccordionItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | Id stable de l'élément |
| `disabled` | `boolean` | `false` | Désactive cet élément |

### `AccordionTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits | Désactive ce déclencheur |

Clavier : Arrow Up/Down, Home, End.

### `AccordionContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Garder le contenu monté lorsqu'il est fermé |

`class` / `style` s'appliquent au wrapper interne rogné.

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
| `data-slot` | root / trigger / content | Cibler les parties en CSS |
| `data-state` | `"open" \| "closed"` | Style ouvert/fermé |
| `data-disabled` | si désactivé | Style désactivé |
| `data-collapsible-content-wrapper` | panneau interne | Bordures, padding, arrière-plans |
| `data-animated` | viewport de contenu | Présent lorsque l'animation de hauteur est active |

## Agent Skill

Utilisation pratique de Vue pour les agents de code IA : [disclosure-vue skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vue.md).

## License

MIT © Zealakit
