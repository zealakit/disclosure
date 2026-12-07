<script lang="ts">
import {
  getAccordionContext,
  setAccordionItemContext,
} from "./accordion-context.js";

type Props = {
  value: string;
  disabled?: boolean;
  children?: import("svelte").Snippet;
  class?: string;
  [key: string]: unknown;
};

let {
  value,
  disabled: disabledProp,
  children,
  class: className,
  ...rest
}: Props = $props();

const accordion = getAccordionContext();
const instanceId = $props.id();
const defaultTriggerId = `accordion-trigger-${instanceId}`;
const defaultContentId = `accordion-content-${instanceId}`;
let customTriggerId = $state<string | undefined>(undefined);
let customContentId = $state<string | undefined>(undefined);
const triggerId = $derived(customTriggerId ?? defaultTriggerId);
const contentId = $derived(customContentId ?? defaultContentId);

const open = $derived(accordion.isItemOpen(value));
const disabled = $derived(Boolean(accordion.disabled || disabledProp));

setAccordionItemContext({
  get value() {
    return value;
  },
  get open() {
    return open;
  },
  get disabled() {
    return disabled;
  },
  get triggerId() {
    return triggerId;
  },
  get contentId() {
    return contentId;
  },
  setContentId(id: string | undefined) {
    customContentId = id;
  },
  setTriggerId(id: string | undefined) {
    customTriggerId = id;
  },
});
</script>

<div
  {...rest}
  class={className}
  data-slot="accordion-item"
  data-state={open ? "open" : "closed"}
  data-disabled={disabled ? "" : undefined}
>
  {@render children?.()}
</div>
