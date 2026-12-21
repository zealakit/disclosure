# @zealakit/disclosure-react

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/react/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Collapsible et Accordion headless pour React. Fournit l'état, la composition, l'accessibilité et une animation de hauteur intégrée. Vous maîtrisez le style visuel.

Appliquez padding, bordures et arrière-plans via `className` sur `CollapsibleContent` / `AccordionContent` (ou `[data-collapsible-content-wrapper]`). Ces styles s'appliquent au panneau de contenu rogné afin que les animations de fermeture se replient proprement.

> **Note**
> Disclosure ne remplace pas une bibliothèque UI complète. Utilisez-le lorsque Accordion ou Collapsible dans votre kit est difficile à restyler — ou lorsque vous n'avez besoin que de cette primitive sans importer tout un design system.

## Install

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-react @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies : `react`, `react-dom` (`^18.0.0 || ^19.0.0`), `@zealakit/disclosure`, `@zealakit/ui-engine` (`^1.0.0`).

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
| `defaultOpen` | `boolean` | `false` | État ouvert initial en mode non contrôlé |
| `open` | `boolean` | — | État ouvert contrôlé |
| `onOpenChange` | `(open: boolean) => void` | — | Appelé lorsque l'état ouvert doit changer |
| `disabled` | `boolean` | `false` | Désactive tout le collapsible |
| `animation` | `boolean \| AnimationConfig` | `true` | Animation d'expansion/réduction de hauteur. `false` la désactive ; passez un objet pour la personnaliser |
| `children` | `ReactNode` | — | Parties composées (`Trigger`, `Content`, …) |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Transférées à l'élément racine |

Attributs de la racine : `data-slot="collapsible"`, `data-state="open" | "closed"`, `data-disabled` si désactivé.

### `CollapsibleTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits root | Désactive ce déclencheur |
| `children` | `ReactNode` | — | Libellé / contenu du déclencheur |
| `...button props` | `ButtonHTMLAttributes` | — | Transférées au `<button>` natif |

Définit `aria-expanded`, `aria-controls`, `data-slot="collapsible-trigger"` et `data-state`.

### `CollapsibleContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Garde le contenu dans le DOM lorsqu'il est fermé |
| `children` | `ReactNode` | — | Corps du panneau |
| `className` / `style` | — | — | Appliqué au wrapper de contenu **interne** (rogné pendant l'animation) |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Transférées au wrapper interne |

Le viewport animé gère la hauteur et le rognage. Placez bordures/padding sur `className` / le wrapper, pas uniquement sur le viewport via `[data-slot="collapsible-content"]`.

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
| `enabled` | `boolean` | `true` avec une config | Définissez `false` pour désactiver l'animation. |
| `duration` | `number` | `200` | Millisecondes. |
| `delay` | `number` | `0` | Millisecondes. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear`, ou toute CSS timing function. |
| `...` | — | — | Passez `true` pour les valeurs par défaut ou `false` pour désactiver. |

L'animation est **activée par défaut** (Overlay : désactivée), la durée par défaut est 200ms (Overlay : 160ms) et il n'y a pas de `type` / `direction` : Disclosure n'a qu'une transition de hauteur intégrée.

Lorsque l'animation est désactivée, l'ouverture/fermeture est immédiate et duration/delay sont ignorés. `prefers-reduced-motion: reduce` désactive aussi le mouvement.

Variables CSS définies sur le viewport de contenu :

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
| `type` | `"single" \| "multiple"` | `"single"` | Mode de sélection |
| `animation` | `boolean \| AnimationConfig` | `true` | Animation de hauteur pour les panneaux d'éléments (partagée par tous les éléments). `false` la désactive ; passez un objet pour la personnaliser |
| `disabled` | `boolean` | `false` | Désactive tout l'accordion |
| `children` | `ReactNode` | — | Enfants `AccordionItem` |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Transférées à l'élément racine |

Les props d'animation appartiennent à la racine Accordion et sont héritées par chaque élément. Il n'y a pas de surcharge d'animation par élément.

### `Accordion` props (`type="single"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | Élément ouvert contrôlé |
| `defaultValue` | `string \| null` | `null` | Élément initial non contrôlé |
| `collapsible` | `boolean` | `false` | Autoriser la fermeture de l'élément ouvert |
| `onValueChange` | `(value: string \| null) => void` | — | Callback de changement de valeur |

### `Accordion` props (`type="multiple"`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | Éléments ouverts contrôlés |
| `defaultValue` | `string[]` | `[]` | Éléments initiaux non contrôlés |
| `onValueChange` | `(value: string[]) => void` | — | Callback de changement de valeur |

`collapsible` ne s'applique pas en mode multiple.

### `AccordionItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | Id stable de l'élément |
| `disabled` | `boolean` | `false` | Désactive cet élément |
| `children` | `ReactNode` | — | Trigger + content |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Transférées à la racine de l'élément |

### `AccordionTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | inherits | Désactive ce déclencheur |
| `children` | `ReactNode` | — | Libellé du déclencheur |
| `...button props` | `ButtonHTMLAttributes` | — | Transférées au `<button>` natif |

Clavier : Arrow Up/Down, Home, End.

### `AccordionContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceMount` | `boolean` | `false` | Garder le contenu monté lorsqu'il est fermé |
| `children` | `ReactNode` | — | Corps du panneau |
| `className` / `style` | — | — | Appliqué au wrapper interne rogné |
| `...section props` | — | — | Transférées au wrapper interne |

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

Ce paquet inclut `"use client"` dans ses points d'entrée client. Dans Next.js App Router, ajoutez `"use client"` en haut de votre fichier de composant lorsque vous passez des gestionnaires d'événements ou utilisez des hooks React — par exemple :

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
| `data-slot` | root / trigger / content | Cibler les parties en CSS |
| `data-state` | `"open" \| "closed"` | Style ouvert/fermé |
| `data-disabled` | si désactivé | Style désactivé |
| `data-collapsible-content-wrapper` | panneau interne | Bordures, padding, arrière-plans |
| `data-animated` | viewport de contenu | Présent lorsque l'animation de hauteur est active |

## Agent Skill

Utilisation pratique de React pour les agents de code IA : [disclosure-react skill](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-react.md).

## License

MIT © Zealakit
