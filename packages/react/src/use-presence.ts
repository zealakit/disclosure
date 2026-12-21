import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type TransitionEvent,
} from "react";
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

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const getServerReducedMotion = () => false;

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

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    prefersReducedMotion,
    getServerReducedMotion,
  );

  const shouldAnimate = resolveAnimated(animatedProp, reducedMotion, duration);

  const [state, setState] = useState<PresenceState>(() =>
    initialPresenceState(open, forceMount),
  );
  const prevOpenRef = useRef(open);

  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const clearExitTimer = () => {
    if (exitTimerRef.current !== undefined) {
      clearTimeout(exitTimerRef.current);
      exitTimerRef.current = undefined;
    }
  };

  useIsomorphicLayoutEffect(() => {
    const wasOpen = prevOpenRef.current;
    prevOpenRef.current = open;

    setState(
      (current: PresenceState) =>
        nextPresenceState(current, open, {
          animated: shouldAnimate,
          forceMount,
        }).state,
    );

    if (open && !wasOpen && shouldAnimate) {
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
      clearExitTimer();
      return undefined;
    }
    exitTimerRef.current = setTimeout(
      () => {
        exitTimerRef.current = undefined;
        setState((current: PresenceState) =>
          exitPresenceState(current, { open, forceMount }),
        );
      },
      resolveExitTimeoutMs(duration, delay),
    );
    return clearExitTimer;
  }, [isExiting, open, forceMount, duration, delay]);

  const onTransitionEnd = (event: TransitionEvent<HTMLElement>) => {
    if (!isExitTransitionEnd(event) || !canFinishExit(open, forceMount)) {
      return;
    }
    clearExitTimer();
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
