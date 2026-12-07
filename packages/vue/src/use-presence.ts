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
  resolveExitTimeoutMs,
  type PresenceState,
} from "@zealakit/disclosure";

export function usePresence(
  open: Ref<boolean>,
  options: {
    animated?: Ref<boolean> | boolean;
    forceMount?: Ref<boolean> | boolean;
    duration?: Ref<number | undefined> | number;
    delay?: Ref<number | undefined> | number;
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
  const duration = computed(() =>
    typeof options.duration === "number"
      ? options.duration
      : options.duration?.value,
  );
  const delay = computed(() =>
    typeof options.delay === "number" ? options.delay : options.delay?.value,
  );

  const shouldAnimate = computed(() =>
    resolveAnimated(animatedOption.value, undefined, duration.value),
  );
  const state = ref<PresenceState>(
    initialPresenceState(open.value, forceMount.value),
  );

  let frame = 0;
  let exitTimer: ReturnType<typeof setTimeout> | undefined;

  const cancelFrame = () => {
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  const clearExitTimer = () => {
    if (exitTimer !== undefined) {
      clearTimeout(exitTimer);
      exitTimer = undefined;
    }
  };

  watch(
    open,
    (isOpen) => {
      clearExitTimer();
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
      } else if (
        !isOpen &&
        !forceMount.value &&
        state.value.mounted &&
        shouldAnimate.value
      ) {
        exitTimer = setTimeout(
          () => {
            exitTimer = undefined;
            if (!canFinishExit(open.value, forceMount.value)) {
              return;
            }
            state.value = exitPresenceState(state.value, {
              open: open.value,
              forceMount: forceMount.value,
            });
          },
          resolveExitTimeoutMs(duration.value, delay.value),
        );
      }
    },
    { flush: "post" },
  );

  watch(forceMount, (value) => {
    if (value) {
      clearExitTimer();
    }
    state.value = forceMountPresenceState(state.value, {
      open: open.value,
      animated: shouldAnimate.value,
      forceMount: value,
    });
  });

  onUnmounted(() => {
    cancelFrame();
    clearExitTimer();
  });

  const onTransitionEnd = (event: TransitionEvent) => {
    if (
      !isExitTransitionEnd(event) ||
      !canFinishExit(open.value, forceMount.value)
    ) {
      return;
    }
    clearExitTimer();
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
