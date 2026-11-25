import { computed, onUnmounted, ref, watch, type Ref } from "vue";
import {
  canFinishExit,
  enterFrameState,
  exitPresenceState,
  forceMountPresenceState,
  initialPresenceState,
  isExitTransitionEnd,
  nextPresenceState,
  resolveAnimated,
  type PresenceState,
} from "@zealakit/disclosure-core";

export function usePresence(
  open: Ref<boolean>,
  options: {
    animated?: Ref<boolean> | boolean;
    forceMount?: Ref<boolean> | boolean;
  } = {},
) {
  const animatedOption = computed(() =>
    typeof options.animated === "boolean"
      ? options.animated
      : (options.animated?.value ?? true),
  );
  const forceMount = computed(() =>
    typeof options.forceMount === "boolean"
      ? options.forceMount
      : (options.forceMount?.value ?? false),
  );

  const shouldAnimate = computed(() => resolveAnimated(animatedOption.value));
  const state = ref<PresenceState>(
    initialPresenceState(open.value, forceMount.value),
  );

  let frame = 0;
  const cancelFrame = () => {
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  watch(
    open,
    (isOpen) => {
      const step = nextPresenceState(state.value, isOpen, {
        animated: shouldAnimate.value,
        forceMount: forceMount.value,
      });
      state.value = step.state;
      cancelFrame();
      if (step.frame) {
        frame = requestAnimationFrame(() => {
          state.value = enterFrameState(state.value);
          frame = 0;
        });
      }
    },
    { flush: "post" },
  );

  watch(forceMount, (value) => {
    state.value = forceMountPresenceState(state.value, {
      open: open.value,
      animated: shouldAnimate.value,
      forceMount: value,
    });
  });

  onUnmounted(cancelFrame);

  const onTransitionEnd = (event: TransitionEvent) => {
    if (
      !isExitTransitionEnd(event) ||
      !canFinishExit(open.value, forceMount.value)
    ) {
      return;
    }
    state.value = exitPresenceState(state.value, {
      open: open.value,
      forceMount: forceMount.value,
    });
  };

  return {
    mounted: computed(() => forceMount.value || state.value.mounted),
    present: computed(() => state.value.present),
    animated: shouldAnimate,
    onTransitionEnd,
  };
}
