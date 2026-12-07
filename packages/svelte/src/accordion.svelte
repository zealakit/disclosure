<script lang="ts">
import { untrack } from "svelte";
import {
  isItemOpen as readItemOpen,
  nextMultipleValue,
  nextSingleValue,
  normalizeAnimationConfig,
  type AnimationSetting,
} from "@zealakit/disclosure";
import { setAccordionContext } from "./accordion-context.js";

type Props = {
  type?: "single" | "multiple";
  value?: string | string[] | null;
  defaultValue?: string | string[] | null;
  collapsible?: boolean;
  animation?: AnimationSetting;
  disabled?: boolean;
  onValueChange?: (value: never) => void;
  children?: import("svelte").Snippet;
  class?: string;
  [key: string]: unknown;
};

let {
  type = "single",
  value = $bindable(),
  defaultValue,
  collapsible = false,
  animation,
  disabled = false,
  onValueChange,
  children,
  class: className,
  ...rest
}: Props = $props();

let uncontrolledSingle = $state<string | null>(
  untrack(() =>
    type === "single" && typeof defaultValue === "string" ? defaultValue : null,
  ),
);
let uncontrolledMultiple = $state<string[]>(
  untrack(() =>
    type === "multiple" && Array.isArray(defaultValue) ? [...defaultValue] : [],
  ),
);

const triggers = new Map<string, HTMLButtonElement>();

const resolvedAnimation = $derived(normalizeAnimationConfig(animation));

const isControlled = $derived(value !== undefined);
const resolvedCollapsible = $derived(type === "single" ? collapsible : false);

const singleValue = $derived<string | null>(
  type === "multiple"
    ? null
    : isControlled
      ? ((value as string | null | undefined) ?? null)
      : uncontrolledSingle,
);

const multipleValue = $derived<string[]>(
  type === "multiple"
    ? isControlled
      ? [...((value as string[] | null | undefined) ?? [])]
      : uncontrolledMultiple
    : [],
);

function emit(next: string | string[] | null) {
  (onValueChange as ((value: string | string[] | null) => void) | undefined)?.(
    next,
  );
}

function toggleItem(itemValue: string) {
  if (disabled) {
    return;
  }

  if (type === "multiple") {
    const next = nextMultipleValue(multipleValue, itemValue);
    if (isControlled) {
      if (!onValueChange) {
        value = next;
      }
    } else {
      uncontrolledMultiple = next;
    }
    emit(next);
    return;
  }

  const next = nextSingleValue(singleValue, itemValue, resolvedCollapsible);
  if (next === singleValue) {
    return;
  }
  if (isControlled) {
    if (!onValueChange) {
      value = next;
    }
  } else {
    uncontrolledSingle = next;
  }
  emit(next);
}

setAccordionContext({
  get type() {
    return type;
  },
  get animation() {
    return resolvedAnimation;
  },
  get disabled() {
    return disabled;
  },
  get collapsible() {
    return resolvedCollapsible;
  },
  isItemOpen(itemValue: string) {
    return readItemOpen(type, singleValue, multipleValue, itemValue);
  },
  toggleItem,
  registerTrigger(itemValue: string, node: HTMLButtonElement | null) {
    if (node) {
      triggers.set(itemValue, node);
    } else {
      triggers.delete(itemValue);
    }
  },
  getEnabledTriggerValues() {
    return [...triggers.entries()]
      .filter(([, node]) => !node.disabled)
      .sort(([, a], [, b]) =>
        a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
          ? -1
          : 1,
      )
      .map(([itemValue]) => itemValue);
  },
  focusTrigger(itemValue: string) {
    triggers.get(itemValue)?.focus();
  },
});
</script>

<div
  {...rest}
  class={className}
  data-slot="accordion"
  data-orientation="vertical"
  data-disabled={disabled ? "" : undefined}
>
  {@render children?.()}
</div>
