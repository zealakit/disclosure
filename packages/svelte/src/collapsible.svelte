<script lang="ts">
import { untrack } from "svelte";
import {
  normalizeAnimationConfig,
  type AnimationSetting,
} from "@zealakit/disclosure";
import { setCollapsibleContext } from "./collapsible-context.js";

type Props = {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  animation?: AnimationSetting;
  children?: import("svelte").Snippet;
  class?: string;
  [key: string]: unknown;
};

let {
  defaultOpen = false,
  open = $bindable(),
  onOpenChange,
  disabled = false,
  animation,
  children,
  class: className,
  ...rest
}: Props = $props();

let uncontrolledOpen = $state(untrack(() => defaultOpen));
const instanceId = $props.id();

const resolvedAnimation = $derived(normalizeAnimationConfig(animation));

const resolvedOpen = $derived(
  open !== undefined ? Boolean(open) : uncontrolledOpen,
);

const defaultTriggerId = `collapsible-trigger-${instanceId}`;
const defaultContentId = `collapsible-content-${instanceId}`;
let customTriggerId = $state<string | undefined>(undefined);
let customContentId = $state<string | undefined>(undefined);
const triggerId = $derived(customTriggerId ?? defaultTriggerId);
const contentId = $derived(customContentId ?? defaultContentId);

function setOpen(next: boolean) {
  if (open !== undefined) {
    if (!onOpenChange) {
      open = next;
    }
  } else {
    uncontrolledOpen = next;
  }
  onOpenChange?.(next);
}

setCollapsibleContext({
  get open() {
    return resolvedOpen;
  },
  get disabled() {
    return disabled;
  },
  get animation() {
    return resolvedAnimation;
  },
  get contentId() {
    return contentId;
  },
  get triggerId() {
    return triggerId;
  },
  setOpen,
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
  data-slot="collapsible"
  data-state={resolvedOpen ? "open" : "closed"}
  data-disabled={disabled ? "" : undefined}
>
  {@render children?.()}
</div>
