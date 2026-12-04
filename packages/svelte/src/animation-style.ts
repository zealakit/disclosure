import {
  DEFAULT_ANIMATION_EASING,
  getAnimationStyle,
  type ResolvedAnimationConfig,
} from "@zealakit/disclosure";

const UNSAFE_CSS_VALUE_RE = /[;{}\r\n]/;

function sanitizeEasing(value: string): string {
  const trimmed = value.trim();
  if (!trimmed || UNSAFE_CSS_VALUE_RE.test(trimmed)) {
    return DEFAULT_ANIMATION_EASING;
  }
  return trimmed;
}

/** Serializes the animation CSS variables into an inline `style` string. */
export function getAnimationStyleText(config: ResolvedAnimationConfig): string {
  const safeConfig: ResolvedAnimationConfig = {
    ...config,
    easing: sanitizeEasing(config.easing),
  };
  return Object.entries(getAnimationStyle(safeConfig))
    .map(([name, value]) => `${name}: ${value};`)
    .join(" ");
}
