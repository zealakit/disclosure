<script lang="ts">
import { getAnimationStyleText } from "./animation-style.js";
import { getCollapsibleContext } from "./collapsible-context.js";
import { ensureCollapsibleStyles } from "@zealakit/disclosure";
import { createPresence } from "./use-presence.svelte.js";

type Props = {
  forceMount?: boolean;
  children?: import("svelte").Snippet;
  class?: string;
  id?: string;
  style?: string | null;
  ontransitionend?: (event: TransitionEvent) => void;
  [key: string]: unknown;
};

let {
  forceMount = false,
  children,
  class: className,
  id,
  style,
  ontransitionend,
  ...rest
}: Props = $props();

const context = getCollapsibleContext();
const presence = createPresence({
  open: () => context.open,
  animated: () => context.animation.enabled,
  forceMount: () => forceMount,
  duration: () => context.animation.duration,
  delay: () => context.animation.delay,
});

$effect.pre(() => {
  const customId = id;
  context.setContentId(customId);
  return () => {
    context.setContentId(undefined);
  };
});

const animationStyle = $derived(getAnimationStyleText(context.animation));

let contentEl = $state<HTMLElement | null>(null);

$effect(() => {
  if (!contentEl) {
    ensureCollapsibleStyles();
    return;
  }
  const root = contentEl.getRootNode();
  ensureCollapsibleStyles(
    root.nodeType === 9 || (root.nodeType === 11 && "host" in root)
      ? { root: root as Document | ShadowRoot }
      : undefined,
  );
});

function handleTransitionEnd(event: TransitionEvent) {
  ontransitionend?.(event);
  presence.onTransitionEnd(event);
}
</script>

{#if presence.mounted}
  <div
    bind:this={contentEl}
    id={id ?? context.contentId}
    data-slot="collapsible-content"
    data-state={presence.present ? "open" : "closed"}
    data-animated={presence.animated ? "" : undefined}
    hidden={!presence.present && !presence.animated}
    inert={!context.open ? true : undefined}
    style={animationStyle}
    ontransitionend={handleTransitionEnd}
  >
    <div
      {...rest}
      class={className}
      {style}
      data-collapsible-content-wrapper=""
      data-state={presence.present ? "open" : "closed"}
    >
      {@render children?.()}
    </div>
  </div>
{/if}
