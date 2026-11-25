import { untrack } from "svelte";
import {
  canFinishExit,
  enterFrameState,
  exitPresenceState,
  initialPresenceState,
  isExitTransitionEnd,
  nextPresenceState,
  resolveAnimated,
  type PresenceState,
} from "@zealakit/disclosure-core";

export type PresenceOptions = {
  open: () => boolean;
  animated?: () => boolean;
  forceMount?: () => boolean;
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
 * The rules live in `@zealakit/disclosure-core`; this is the Svelte state
 * container plus its frame scheduling (07-2 Step 2).
 */
export function createPresence(options: PresenceOptions): Presence {
  const isOpen = () => options.open();
  const isForceMount = () => options.forceMount?.() ?? false;
  const shouldAnimate = () => resolveAnimated(options.animated?.() ?? true);

  let state = $state<PresenceState>(
    initialPresenceState(isOpen(), isForceMount()),
  );
  let frame = 0;

  $effect.pre(() => {
    const open = isOpen();
    const animate = shouldAnimate();
    const forceMount = isForceMount();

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
    if (step.frame) {
      frame = requestAnimationFrame(() => {
        state = enterFrameState(untrack(() => state));
        frame = 0;
      });
      return () => {
        if (frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      };
    }
    return undefined;
  });

  const onTransitionEnd = (event: TransitionEvent) => {
    if (
      !isExitTransitionEnd(event) ||
      !canFinishExit(isOpen(), isForceMount())
    ) {
      return;
    }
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
