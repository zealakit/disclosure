import { computed, onMounted, onUnmounted, ref, watch, type Ref } from "vue";
import {
  canFinishExit,
  enterFrameState,
  exitPresenceState,
  forceMountPresenceState,
  initialPresenceState,
  isExitTransitionEnd,
  nextPresenceState,
  prefersReducedMotion,
  resolveAnimated,
  resolveExitTimeoutMs,
  subscribeReducedMotion,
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

  const reducedMotion = ref(false);
  let stopReducedMotion: (() => void) | undefined;

  onMounted(() => {
    reducedMotion.value = prefersReducedMotion();
    stopReducedMotion = subscribeReducedMotion((matches) => {
      reducedMotion.value = matches;
    });
  });

  const shouldAnimate = computed(() =>
    resolveAnimated(animatedOption.value, reducedMotion.value, duration.value),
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

  const scheduleExitTimer = () => {
    clearExitTimer();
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
        scheduleExitTimer();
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
    if (!value && !open.value && state.value.mounted && shouldAnimate.value) {
      scheduleExitTimer();
    }
  });

  onUnmounted(() => {
    cancelFrame();
    clearExitTimer();
    stopReducedMotion?.();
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
