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

const UNSAFE_CSS_VALUE_RE =
  /[;{}\\'"<>\r\n]|\/\*|\*\/|url\s*\(|expression\s*\(/i;

function sanitizeDuration(value: number | undefined, fallback: number): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    return fallback;
  }
  return value;
}

function sanitizeEasing(value: AnimationEasing | undefined): AnimationEasing {
  if (typeof value !== "string") {
    return DEFAULT_ANIMATION_EASING;
  }
  const trimmed = value.trim();
  if (!trimmed || UNSAFE_CSS_VALUE_RE.test(trimmed)) {
    return DEFAULT_ANIMATION_EASING;
  }
  return trimmed;
}

/**
 * Resolves an `animation` setting into concrete, sanitized values.
 * Non-finite or negative numbers fall back to defaults; unsafe CSS easing
 * tokens fall back to `DEFAULT_ANIMATION_EASING`.
 */
export function normalizeAnimationConfig(
  setting: AnimationSetting | undefined,
): ResolvedAnimationConfig {
  const config: AnimationConfig =
    typeof setting === "boolean" ? { enabled: setting } : (setting ?? {});
  return {
    enabled: config.enabled ?? true,
    duration: sanitizeDuration(config.duration, DEFAULT_ANIMATION_DURATION),
    delay: sanitizeDuration(config.delay, DEFAULT_ANIMATION_DELAY),
    easing: sanitizeEasing(config.easing),
  };
}

/** CSS variables consumed by the injected stylesheet. */
export function getAnimationStyle(
  config: ResolvedAnimationConfig,
): Record<string, string> {
  const duration = sanitizeDuration(
    config.duration,
    DEFAULT_ANIMATION_DURATION,
  );
  const delay = sanitizeDuration(config.delay, DEFAULT_ANIMATION_DELAY);
  const easing = sanitizeEasing(config.easing);
  return {
    "--collapsible-animation-duration": `${duration}ms`,
    "--collapsible-animation-easing": easing,
    "--collapsible-animation-delay": `${delay}ms`,
  };
}
