import {
  computed,
  defineComponent,
  h,
  inject,
  onBeforeUnmount,
  ref,
  toRef,
  watch,
} from "vue";
import {
  ensureCollapsibleStyles,
  getAnimationStyle,
} from "@zealakit/disclosure";
import { CollapsibleContextKey } from "./collapsible-context.js";
import { usePresence } from "./use-presence.js";

export const CollapsibleContent = defineComponent({
  name: "CollapsibleContent",
  inheritAttrs: false,
  props: {
    id: { type: String, default: undefined },
    forceMount: { type: Boolean, default: false },
  },
  setup(props, { attrs, slots }) {
    const context = inject(CollapsibleContextKey);

    if (!context) {
      throw new Error(
        "CollapsibleContent must be used within a <Collapsible> root",
      );
    }

    const open = computed(() => context.open);
    const animated = computed(() => context.animation.enabled);
    const duration = computed(() => context.animation.duration);
    const delay = computed(() => context.animation.delay);
    const forceMount = toRef(props, "forceMount");
    const presence = usePresence(open, {
      animated,
      forceMount,
      duration,
      delay,
    });

    watch(
      () => props.id,
      (id) => {
        context.setContentId(id);
      },
      { immediate: true },
    );

    onBeforeUnmount(() => {
      context.setContentId(undefined);
    });

    const contentEl = ref<HTMLElement | null>(null);

    watch(
      contentEl,
      (el) => {
        if (!el) {
          ensureCollapsibleStyles();
          return;
        }
        const root = el.getRootNode();
        ensureCollapsibleStyles(
          root.nodeType === 9 || (root.nodeType === 11 && "host" in root)
            ? { root: root as Document | ShadowRoot }
            : undefined,
        );
      },
      { immediate: true, flush: "post" },
    );

    const state = computed(() => (presence.present.value ? "open" : "closed"));
    const animationStyle = computed(() => getAnimationStyle(context.animation));

    return () => {
      if (!presence.mounted.value) {
        return null;
      }
      const { class: className, style, ...rest } = attrs;
      return h(
        "div",
        {
          ref: contentEl,
          id: props.id ?? context.contentId,
          "data-slot": "collapsible-content",
          "data-state": state.value,
          "data-animated": presence.animated.value ? "" : undefined,
          hidden: !presence.present.value && !presence.animated.value,
          inert: !context.open ? true : undefined,
          style: animationStyle.value,
          onTransitionend: presence.onTransitionEnd,
        },
        [
          h(
            "div",
            {
              "data-collapsible-content-wrapper": "",
              "data-state": state.value,
              class: className,
              style,
              ...rest,
            },
            slots.default?.(),
          ),
        ],
      );
    };
  },
});
