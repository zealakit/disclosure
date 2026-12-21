import { nextTriggerIndex } from "@zealakit/disclosure";
import {
  type ComponentPublicInstance,
  computed,
  defineComponent,
  h,
  inject,
  mergeProps,
  onBeforeUnmount,
  watch,
} from "vue";
import {
  AccordionContextKey,
  AccordionItemContextKey,
} from "./accordion-context.js";

export const AccordionTrigger = defineComponent({
  name: "AccordionTrigger",
  inheritAttrs: false,
  props: {
    id: { type: String, default: undefined },
    disabled: { type: Boolean, default: undefined },
  },
  setup(props, { attrs, slots }) {
    const accordion = inject(AccordionContextKey);
    const item = inject(AccordionItemContextKey);

    if (!accordion || !item) {
      throw new Error(
        "AccordionTrigger must be used within an <AccordionItem>",
      );
    }

    const isDisabled = computed(() => Boolean(props.disabled ?? item.disabled));
    const isOpen = computed(() => item.open);

    watch(
      () => props.id,
      (id) => {
        item.setTriggerId(id);
      },
      { immediate: true },
    );

    let registeredValue: string | null = null;

    const syncRegistration = (button: HTMLButtonElement | null) => {
      const nextValue = item.value;
      if (registeredValue !== null && registeredValue !== nextValue) {
        accordion.registerTrigger(registeredValue, null);
      }
      const activeButton = isDisabled.value ? null : button;
      accordion.registerTrigger(nextValue, activeButton);
      registeredValue = activeButton ? nextValue : null;
    };

    const setTriggerRef = (node: Element | ComponentPublicInstance | null) => {
      const button =
        node && "tagName" in node ? (node as HTMLButtonElement) : null;
      item.triggerEl.value = button;
      syncRegistration(button);
    };

    watch([() => item.value, isDisabled], () => {
      syncRegistration(item.triggerEl.value);
    });

    onBeforeUnmount(() => {
      item.setTriggerId(undefined);
      if (registeredValue !== null) {
        accordion.registerTrigger(registeredValue, null);
        registeredValue = null;
      }
      accordion.registerTrigger(item.value, null);
    });

    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || isDisabled.value) {
        return;
      }
      accordion.toggleItem(item.value);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || isDisabled.value) {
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
    };

    return () =>
      h("h3", { "data-slot": "accordion-heading" }, [
        h(
          "button",
          mergeProps(attrs, {
            ref: setTriggerRef,
            type: "button",
            id: props.id ?? item.triggerId,
            "aria-expanded": isOpen.value,
            "aria-controls": item.contentId,
            disabled: isDisabled.value,
            "data-slot": "accordion-trigger",
            "data-state": isOpen.value ? "open" : "closed",
            "data-disabled": isDisabled.value ? "" : undefined,
            onClick: handleClick,
            onKeydown: handleKeyDown,
          }),
          slots.default?.(),
        ),
      ]);
  },
});
