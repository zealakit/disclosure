import { untrack } from "svelte";
import {
  canFinishExit,
  enterFrameState,
  exitPresenceState,
  initialPresenceState,
  isExitTransitionEnd,
  nextPresenceState,
  prefersReducedMotion,
  resolveAnimated,
  resolveExitTimeoutMs,
  subscribeReducedMotion,
  type PresenceState,
} from "@zealakit/disclosure";

export type PresenceOptions = {
  open: () => boolean;
  animated?: () => boolean;
  forceMount?: () => boolean;
  duration?: () => number | undefined;
  delay?: () => number | undefined;
};

export type Presence = {
  readonly mounted: boolean;
  readonly present: boolean;
  readonly animated: boolean;
  onTransitionEnd: (event: TransitionEvent) => void;
};

/**
 * Tracks mount/present state so content can stay mounted while its
 * close animation runs. Must be called during component initialisation.
 *
 * The rules live in `@zealakit/disclosure`; this is the Svelte state
 * container plus its frame scheduling.
 */
export function createPresence(options: PresenceOptions): Presence {
  const isOpen = () => options.open();
  const isForceMount = () => options.forceMount?.() ?? false;
  let reducedMotion = $state(false);

  $effect(() => {
    reducedMotion = prefersReducedMotion();
    return subscribeReducedMotion((matches) => {
      reducedMotion = matches;
    });
  });

  const shouldAnimate = () =>
    resolveAnimated(
      options.animated?.() ?? true,
      reducedMotion,
      options.duration?.(),
    );

  let state = $state<PresenceState>(
    initialPresenceState(isOpen(), isForceMount()),
  );
  let frame = 0;
  let exitTimer: ReturnType<typeof setTimeout> | undefined;

  const clearExitTimer = () => {
    if (exitTimer !== undefined) {
      clearTimeout(exitTimer);
      exitTimer = undefined;
    }
  };

  $effect.pre(() => {
    const open = isOpen();
    const animate = shouldAnimate();
    const forceMount = isForceMount();
    const duration = options.duration?.();
    const delay = options.delay?.();

    const current = untrack(() => state);
    const step = nextPresenceState(current, open, {
      animated: animate,
      forceMount,
    });
    state = step.state;

    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    clearExitTimer();

    if (step.frame) {
      frame = requestAnimationFrame(() => {
        state = enterFrameState(untrack(() => state));
        frame = 0;
      });
    } else if (!open && !forceMount && step.state.mounted && animate) {
      exitTimer = setTimeout(
        () => {
          exitTimer = undefined;
          if (!canFinishExit(isOpen(), isForceMount())) {
            return;
          }
          state = exitPresenceState(
            untrack(() => state),
            {
              open: isOpen(),
              forceMount: isForceMount(),
            },
          );
        },
        resolveExitTimeoutMs(duration, delay),
      );
    }

    return () => {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      clearExitTimer();
    };
  });

  const onTransitionEnd = (event: TransitionEvent) => {
    if (
      !isExitTransitionEnd(event) ||
      !canFinishExit(isOpen(), isForceMount())
    ) {
      return;
    }
    clearExitTimer();
    state = exitPresenceState(state, {
      open: isOpen(),
      forceMount: isForceMount(),
    });
  };

  return {
    get mounted() {
      return isForceMount() || state.mounted;
    },
    get present() {
      return state.present;
    },
    get animated() {
      return shouldAnimate();
    },
    onTransitionEnd,
  };
}
