import type {
  AnimationEasing,
  AnimationTiming,
  ResolvedAnimationTiming,
} from "@zealakit/ui-engine/presence";

export type {
  AnimationEasing,
  AnimationTimingFunction,
} from "@zealakit/ui-engine/presence";

/**
 * Disclosure's animation option: the engine timing fields (E37).
 *
 * Defaults: duration 200 ms, delay 0, `ease-in-out`; on unless `false` or
 * `{ enabled: false }` is passed.
 */
export type AnimationConfig = AnimationTiming;

/** Animation is enabled unless `false` or `{ enabled: false }` is passed. */
export type AnimationSetting = boolean | AnimationConfig;

export type ResolvedAnimationConfig = ResolvedAnimationTiming;

export const DEFAULT_ANIMATION_DURATION = 200;
export const DEFAULT_ANIMATION_DELAY = 0;
export const DEFAULT_ANIMATION_EASING: AnimationEasing = "ease-in-out";

/**
 * Resolves an `animation` setting into concrete values.
 * Invalid numbers pass through unchanged (no validation).
 */
export function normalizeAnimationConfig(
  setting: AnimationSetting | undefined,
): ResolvedAnimationConfig {
  const config: AnimationConfig =
    typeof setting === "boolean" ? { enabled: setting } : (setting ?? {});
  return {
    enabled: config.enabled ?? true,
    duration: config.duration ?? DEFAULT_ANIMATION_DURATION,
    delay: config.delay ?? DEFAULT_ANIMATION_DELAY,
    easing: config.easing ?? DEFAULT_ANIMATION_EASING,
  };
}

/** CSS variables consumed by the injected stylesheet. */
export function getAnimationStyle(
  config: ResolvedAnimationConfig,
): Record<string, string> {
  return {
    "--collapsible-animation-duration": `${config.duration}ms`,
    "--collapsible-animation-easing": config.easing,
    "--collapsible-animation-delay": `${config.delay}ms`,
  };
}
