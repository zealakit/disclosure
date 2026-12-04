import {
  computed,
  defineComponent,
  getCurrentInstance,
  h,
  mergeProps,
  type PropType,
  provide,
  reactive,
  ref,
  useId,
  watch,
} from "vue";
import {
  type AnimationSetting,
  normalizeAnimationConfig,
} from "@zealakit/disclosure";
import {
  CollapsibleContextKey,
  type CollapsibleContextValue,
} from "./collapsible-context.js";

export const Collapsible = defineComponent({
  name: "Collapsible",
  inheritAttrs: false,
  props: {
    defaultOpen: { type: Boolean, default: false },
    open: { type: Boolean, default: undefined },
    disabled: { type: Boolean, default: false },
    animation: {
      type: [Boolean, Object] as PropType<AnimationSetting>,
      default: undefined,
    },
  },
  emits: {
    "update:open": (_open: boolean) => true,
    openChange: (_open: boolean) => true,
  },
  setup(props, { attrs, slots, emit }) {
    const instance = getCurrentInstance();
    const reactId = useId();
    const defaultTriggerId = `collapsible-trigger-${reactId}`;
    const defaultContentId = `collapsible-content-${reactId}`;
    const customTriggerId = ref<string | undefined>(undefined);
    const customContentId = ref<string | undefined>(undefined);
    const uncontrolledOpen = ref(props.defaultOpen);

    const isControlled = () => instance?.vnode.props?.open !== undefined;

    const resolvedOpen = computed(() =>
      isControlled() ? Boolean(props.open) : uncontrolledOpen.value,
    );

    const animation = computed(() => normalizeAnimationConfig(props.animation));

    const context = reactive<CollapsibleContextValue>({
      open: resolvedOpen.value,
      disabled: props.disabled,
      animation: animation.value,
      get contentId() {
        return customContentId.value ?? defaultContentId;
      },
      get triggerId() {
        return customTriggerId.value ?? defaultTriggerId;
      },
      setOpen(next: boolean) {
        if (!isControlled()) {
          uncontrolledOpen.value = next;
        }
        emit("update:open", next);
        emit("openChange", next);
      },
      setContentId(id: string | undefined) {
        customContentId.value = id;
      },
      setTriggerId(id: string | undefined) {
        customTriggerId.value = id;
      },
    });

    watch(
      resolvedOpen,
      (value) => {
        context.open = value;
      },
      { immediate: true },
    );

    watch(
      () => props.disabled,
      (value) => {
        context.disabled = value;
      },
    );

    watch(
      animation,
      (value) => {
        context.animation = value;
      },
      { immediate: true },
    );

    provide(CollapsibleContextKey, context);

    return () =>
      h(
        "div",
        mergeProps(attrs, {
          "data-slot": "collapsible",
          "data-state": context.open ? "open" : "closed",
          "data-disabled": context.disabled ? "" : undefined,
        }),
        slots.default?.(),
      );
  },
});
