/**
 * The accordion keyboard rules, shared by every adapter.
 *
 * The APG accordion keeps **every** header in the Tab order, so this is not
 * roving focus: the arrow keys move real DOM focus between headers, wrapping at
 * both ends, and disabled headers are never in the list the caller passes in.
 * That is also why the engine's `createRovingFocus` does not fit: it leaves
 * exactly one `tabindex="0"` and owns the tabindex attribute.
 *
 * `[DS-KEY-1…3]` in each adapter pin the observable behaviour.
 */

/** Keys the accordion handles; anything else returns `null`. */
export const ACCORDION_KEYS = ["ArrowDown", "ArrowUp", "Home", "End"] as const;

export type AccordionKey = (typeof ACCORDION_KEYS)[number];

/**
 * The index to focus after a key press.
 *
 * @param key The pressed key.
 * @param currentIndex Index of the pressed header in the enabled list.
 * @param count Number of enabled headers.
 * @returns The index to focus, or `null` when the key is not ours or nothing can move.
 */
export function nextTriggerIndex(
  key: string,
  currentIndex: number,
  count: number,
): number | null {
  if (count === 0 || currentIndex < 0 || currentIndex >= count) {
    return null;
  }
  switch (key) {
    case "ArrowDown":
      return (currentIndex + 1) % count;
    case "ArrowUp":
      return (currentIndex - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}
