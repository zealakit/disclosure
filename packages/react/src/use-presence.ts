import {
  useEffect,
  useLayoutEffect,
  useState,
  type TransitionEvent,
} from "react";
import {
  canFinishExit,
  enterFrameState,
  exitPresenceState,
  initialPresenceState,
  isExitTransitionEnd,
  nextPresenceState,
  resolveAnimated,
  resolveExitTimeoutMs,
  type PresenceState,
} from "@zealakit/disclosure";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export type PresenceSnapshot = PresenceState & { animated: boolean };

export function usePresence(
  open: boolean,
  options: {
    animated?: boolean;
    forceMount?: boolean;
    duration?: number;
    delay?: number;
  } = {},
): PresenceSnapshot & {
  onTransitionEnd: (event: TransitionEvent<HTMLElement>) => void;
} {
  const animatedProp = options.animated ?? true;
  const forceMount = options.forceMount ?? false;
  const duration = options.duration;
  const delay = options.delay;
  const shouldAnimate = resolveAnimated(animatedProp, undefined, duration);

  const [state, setState] = useState<PresenceState>(() =>
    initialPresenceState(open, forceMount),
  );

  useIsomorphicLayoutEffect(() => {
    setState(
      (current: PresenceState) =>
        nextPresenceState(current, open, {
          animated: shouldAnimate,
          forceMount,
        }).state,
    );

    if (open && shouldAnimate) {
      const frame = requestAnimationFrame(() => {
        setState((current: PresenceState) => enterFrameState(current));
      });
      return () => cancelAnimationFrame(frame);
    }
    return undefined;
  }, [open, shouldAnimate, forceMount]);

  const isExiting = !open && !forceMount && shouldAnimate && state.mounted;

  useEffect(() => {
    if (!isExiting) {
      return undefined;
    }
    const timer = setTimeout(
      () => {
        setState((current: PresenceState) =>
          exitPresenceState(current, { open, forceMount }),
        );
      },
      resolveExitTimeoutMs(duration, delay),
    );
    return () => clearTimeout(timer);
  }, [isExiting, open, forceMount, duration, delay]);

  const onTransitionEnd = (event: TransitionEvent<HTMLElement>) => {
    if (!isExitTransitionEnd(event) || !canFinishExit(open, forceMount)) {
      return;
    }
    setState((current: PresenceState) =>
      exitPresenceState(current, { open, forceMount }),
    );
  };

  return {
    mounted: forceMount || state.mounted,
    present: state.present,
    animated: shouldAnimate,
    onTransitionEnd,
  };
}
