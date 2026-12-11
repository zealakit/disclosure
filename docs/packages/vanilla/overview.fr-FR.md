# @zealakit/disclosure-vanilla

[English](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/disclosure/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Disclosure cover](https://github.com/zealakit/disclosure/blob/main/assets/images/disclosure-cover.jpg?raw=true)

Collapsible et Accordion headless pour vanilla JavaScript et HTML statique. Fournit l'état, l'accessibilité et une animation de hauteur intégrée — sans React, Vue ni Svelte. Vous maîtrisez le style visuel.

Écrivez du HTML sémantique avec des attributs `data-*`, puis appelez `createDisclosure()` une fois. Placez le padding, les bordures et les arrière-plans sur la classe de l'élément content (déplacée sur `[data-collapsible-content-wrapper]` à l'initialisation) afin que les animations de fermeture se replient proprement.

> **Note**
> Disclosure ne remplace pas une bibliothèque UI complète. Utilisez-le lorsque Accordion ou Collapsible dans votre kit est difficile à restyler — ou lorsque vous n'avez besoin que de cette primitive sans importer tout un design system.

## Install

### npm / bundler

```bash
pnpm add @zealakit/disclosure @zealakit/disclosure-vanilla @zealakit/ui-engine
# or: npm i / yarn add / bun add
```

Peer dependencies : `@zealakit/disclosure` et `@zealakit/ui-engine` (`^1.0.0-beta.2`), utilisés pour les règles partagées et les identifiants générés. Fonctionne avec un bundler (Vite, esbuild, …) ou un import map navigateur pointant vers le build ESM.

### CDN (static HTML)

Fixez une version publiée en production. N'utilisez **pas** d'URL CDN `latest` sans version.

Artefacts publiés (ESM uniquement) :

| File | Usage |
| --- | --- |
| `dist/index.js` | ESM (bundlers, import maps, jsDelivr `/+esm`, esm.sh) |
| `dist/index.d.ts` | Déclarations TypeScript |

#### Native ESM CDN

```html
<script type="module">
  import { createDisclosure } from "https://cdn.jsdelivr.net/npm/@zealakit/disclosure-vanilla@1.1.0/+esm";

  const disclosure = createDisclosure();
</script>
```

Fonctionne aussi avec esm.sh :

```html
<script type="module">
  import { createDisclosure } from "https://esm.sh/@zealakit/disclosure-vanilla@1.1.0";

  const disclosure = createDisclosure();
</script>
```

### Migrating from 1.0

Le build IIFE (`dist/index.global*.js`, la globale `ZealakitDisclosure` et les entrées `unpkg` / `jsdelivr` / `./global*`) a été supprimé en 1.1.0. Importez le build ESM à la place :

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

| Export | Description |
| --- | --- |
| `createDisclosure(root?)` | Initialise tous les `[data-disclosure]` / `[data-accordion]` sous `document` ou un nœud racine |
| `createDisclosure({ root })` | Identique, sous forme d'objet d'options |
| `DisclosureController.destroy()` | Supprime les écouteurs et restaure les nœuds de content |
| `DisclosureController.refresh()` | Destroy + réanalyse (pour du balisage inséré dynamiquement) |
| `DEFAULT_ANIMATION_DURATION` / `_DELAY` / `_EASING` | Mêmes valeurs d'animation par défaut que les paquets de framework |
| `normalizeAnimationConfig` / `getAnimationStyle` | Helpers d'animation partagés |

## Markup

### Collapsible markup

| Attribute | Sur | Description |
| --- | --- | --- |
| `data-disclosure` | root | Marque une racine Collapsible |
| `data-disclosure-trigger` | `<button type="button">` | Contrôle de bascule |
| `data-disclosure-content` | zone content | Corps du panneau |
| `data-default-open` | root | Démarrer ouvert (`false` par défaut) |
| `data-disabled` | root | Désactiver l'interaction |
| `data-force-mount` | content | Garder le content dans le DOM lorsqu'il est fermé |
| `data-animation` | root | `"false"` désactive l'animation de hauteur ; `""` / `"true"` l'activent (activée par défaut) |
| `data-animation-duration` | root | Durée en ms (par défaut `200`) |
| `data-animation-delay` | root | Délai en ms (par défaut `0`) |
| `data-animation-easing` | root | `ease-in-out`, `linear`, ou toute CSS timing function (par défaut `ease-in-out`) |

Attributs sur la racine après initialisation : `data-slot="collapsible"`, `data-state="open" \| "closed"`, `data-disabled` si désactivé. Les déclencheurs reçoivent `aria-expanded` / `aria-controls`.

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

| Attribute | Sur | Description |
| --- | --- | --- |
| `data-accordion` | root | Marque une racine Accordion |
| `data-accordion-type` | root | `single` (par défaut) \| `multiple` |
| `data-collapsible` | root | Autoriser la fermeture de l'élément ouvert en mode single |
| `data-default-value` | root | Valeur(s) initiale(s) ; séparées par espace/virgule pour `multiple` |
| `data-disabled` | root ou item | Désactiver la racine ou un seul élément |
| `data-accordion-item` + `data-value` | item | Identifiant stable de l'élément |
| `data-accordion-trigger` | `<button>` | Déclencheur de l'élément (de préférence dans `h2`–`h6`) |
| `data-accordion-content` | panel | Zone de contenu de l'élément |
| Animation attrs | root | Identique à Collapsible |

Clavier (déclencheurs actifs) : `ArrowDown` / `ArrowUp` / `Home` / `End`. Les accordéons imbriqués sont indépendants.

### Animation

L'animation de hauteur utilise CSS `grid-template-rows` (`minmax(0, 0fr)` ↔ `minmax(0, 1fr)`), activée par défaut (Overlay : désactivée ; durée par défaut 200ms contre 160ms ; sans `type` / `direction`). `prefers-reduced-motion: reduce` désactive le mouvement. Le contenu reste monté pendant la transition de sortie puis est détaché sauf si `data-force-mount` est défini.

Variables CSS sur le viewport de contenu :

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

Appeler `createDisclosure()` deux fois sur les mêmes racines n'enregistre pas d'écouteurs en double. Utilisez `refresh()` ou `destroy()` + `createDisclosure()` lorsque le balisage change.

## Styling hooks

Headless — aucun thème ni icône. Stylisez via votre CSS et :

- `data-slot` — `collapsible`, `collapsible-trigger`, `collapsible-content`, `accordion`, `accordion-item`, `accordion-heading`, `accordion-trigger`, `accordion-content`
- `data-state` — `open` \| `closed`
- `data-disabled`

Placez l'habillage sur class/style de l'élément content (appliqué à `[data-collapsible-content-wrapper]`).

## Agent Skill

Instructions pratiques pour agents : [skills/disclosure-vanilla.md](https://github.com/zealakit/disclosure/blob/main/skills/disclosure-vanilla.md)

## License

MIT © Zealakit
