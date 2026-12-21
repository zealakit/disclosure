/**
 * Presence rules shared by every adapter. Framework-free: each adapter keeps
 * its state container and asks these helpers for the next `mounted`/`present`
 * pair. `@zealakit/ui-engine/presence` is not used here because disclosure
 * filters `transitionend` by `grid-template-rows` and arms a fallback timer
 * only for exits.
 */
import {
  DEFAULT_ANIMATION_DELAY,
  DEFAULT_ANIMATION_DURATION,
} from "./animation.js";
import { prefersReducedMotion } from "./styles.js";

export type PresenceState = { mounted: boolean; present: boolean };

export type PresenceStep = { state: PresenceState; frame: boolean };

export const EXIT_TIMEOUT_BUFFER_MS = 50;

// Same object when nothing changed, so a framework can skip the update.
function settle(
  current: PresenceState,
  mounted: boolean,
  present: boolean,
): PresenceState {
  return current.mounted === mounted && current.present === present
    ? current
    : { mounted, present };
}

/** `animated && !prefers-reduced-motion && duration > 0`. */
export function resolveAnimated(
  animated: boolean,
  reducedMotion: boolean = prefersReducedMotion(),
  duration?: number,
): boolean {
  if (!animated || reducedMotion) {
    return false;
  }
  if (duration !== undefined && (!Number.isFinite(duration) || duration <= 0)) {
    return false;
  }
  return true;
}

/**
 * Fallback exit timeout (ms) when `transitionend` never fires
 * (e.g. ancestor `display: none` or CSP blocking `<style>` injection).
 */
export function resolveExitTimeoutMs(
  duration: number = DEFAULT_ANIMATION_DURATION,
  delay: number = DEFAULT_ANIMATION_DELAY,
): number {
  const safeDuration = Number.isFinite(duration)
    ? Math.max(0, duration)
    : DEFAULT_ANIMATION_DURATION;
  const safeDelay = Number.isFinite(delay)
    ? Math.max(0, delay)
    : DEFAULT_ANIMATION_DELAY;
  return safeDuration + safeDelay + EXIT_TIMEOUT_BUFFER_MS;
}

/** State before any effect has run. */
export function initialPresenceState(
  open: boolean,
  forceMount: boolean,
): PresenceState {
  return { mounted: open || forceMount, present: open };
}

/**
 * Next state for a new `open` value. `frame` asks the adapter to apply the
 * enter frame; an already-present panel never replays the enter transition.
 */
export function nextPresenceState(
  current: PresenceState,
  open: boolean,
  options: { animated: boolean; forceMount: boolean },
): PresenceStep {
  if (open) {
    return {
      state: settle(current, true, current.present || !options.animated),
      frame: options.animated && !current.present,
    };
  }
  return {
    // Never sets `mounted`: adapters OR `forceMount` in themselves, so removing
    // it from a closed panel must not leave a mount no transition can end.
    state: settle(
      current,
      current.mounted && (options.animated || options.forceMount),
      false,
    ),
    frame: false,
  };
}

/** State applied when the scheduled enter frame runs. */
export function enterFrameState(current: PresenceState): PresenceState {
  return settle(current, true, true);
}

/** Only the element's own `grid-template-rows` transition ends the exit. */
export function isExitTransitionEnd(event: {
  target: EventTarget | null;
  currentTarget: EventTarget | null;
  propertyName?: string;
}): boolean {
  if (event.currentTarget != null && event.target !== event.currentTarget) {
    return false;
  }
  if (event.propertyName && event.propertyName !== "grid-template-rows") {
    return false;
  }
  return true;
}

/** Whether a finished exit may unmount (re-open and forceMount block it). */
export function canFinishExit(open: boolean, forceMount: boolean): boolean {
  return !open && !forceMount;
}

/** State after a qualifying exit. */
export function exitPresenceState(
  current: PresenceState,
  options: { open: boolean; forceMount: boolean },
): PresenceState {
  if (!canFinishExit(options.open, options.forceMount)) {
    return current;
  }
  return settle(current, false, false);
}

/** State when the `forceMount` value changes. */
export function forceMountPresenceState(
  current: PresenceState,
  options: { open: boolean; animated: boolean; forceMount: boolean },
): PresenceState {
  if (options.forceMount) {
    return settle(current, true, current.present);
  }
  if (!options.open && !options.animated) {
    return settle(current, false, current.present);
  }
  return current;
}
