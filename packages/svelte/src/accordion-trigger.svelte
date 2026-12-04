<script lang="ts">
import { nextTriggerIndex } from "@zealakit/disclosure";
import {
  getAccordionContext,
  getAccordionItemContext,
} from "./accordion-context.js";

type Props = {
  disabled?: boolean;
  children?: import("svelte").Snippet;
  class?: string;
  id?: string;
  onclick?: (event: MouseEvent) => void;
  onkeydown?: (event: KeyboardEvent) => void;
  [key: string]: unknown;
};

let {
  disabled: disabledProp,
  children,
  class: className,
  id,
  onclick,
  onkeydown,
  ...rest
}: Props = $props();

const accordion = getAccordionContext();
const item = getAccordionItemContext();

const isDisabled = $derived(disabledProp ?? item.disabled);

$effect.pre(() => {
  const customId = id;
  item.setTriggerId(customId);
  return () => {
    item.setTriggerId(undefined);
  };
});

let node = $state<HTMLButtonElement | null>(null);

$effect(() => {
  const element = node;
  if (!element || isDisabled) {
    return;
  }
  const itemValue = item.value;
  accordion.registerTrigger(itemValue, element);
  return () => {
    accordion.registerTrigger(itemValue, null);
  };
});

function handleClick(event: MouseEvent) {
  onclick?.(event);
  if (event.defaultPrevented || isDisabled) {
    return;
  }
  accordion.toggleItem(item.value);
}

function handleKeyDown(event: KeyboardEvent) {
  onkeydown?.(event);
  if (event.defaultPrevented || isDisabled) {
    return;
  }

  const enabled = accordion.getEnabledTriggerValues();
  const currentIndex = enabled.indexOf(item.value);
  if (currentIndex === -1 || enabled.length === 0) {
    return;
  }

  const target = nextTriggerIndex(event.key, currentIndex, enabled.length);
  const next = target === null ? undefined : enabled[target];
  if (next !== undefined) {
    event.preventDefault();
    accordion.focusTrigger(next);
  }
}
</script>

<h3 data-slot="accordion-heading">
  <button
    type="button"
    {...rest}
    bind:this={node}
    id={id ?? item.triggerId}
    class={className}
    aria-expanded={item.open}
    aria-controls={item.contentId}
    disabled={isDisabled}
    data-slot="accordion-trigger"
    data-state={item.open ? "open" : "closed"}
    data-disabled={isDisabled ? "" : undefined}
    onclick={handleClick}
    onkeydown={handleKeyDown}
  >
    {@render children?.()}
  </button>
</h3>
