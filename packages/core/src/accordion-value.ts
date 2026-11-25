/**
 * The accordion value model, shared by every adapter.
 *
 * Rules (pinned by `[DS-VAL-1]` in each adapter and by the tests beside this
 * file):
 * - single, not collapsible: opening item B while A is open moves to B; pressing
 *   the open item does nothing (`next === current`);
 * - single, collapsible: pressing the open item closes it (`null`);
 * - multiple: toggling appends, or removes that value, keeping the order of the
 *   remaining values.
 */

export type AccordionType = "single" | "multiple";

/**
 * Whether one item is open.
 *
 * @param type Single or multiple mode.
 * @param singleValue The open item in single mode.
 * @param multipleValue The open items in multiple mode.
 * @param itemValue The item to test.
 * @returns `true` when the item is open.
 */
export function isItemOpen(
  type: AccordionType,
  singleValue: string | null,
  multipleValue: readonly string[],
  itemValue: string,
): boolean {
  return type === "multiple"
    ? multipleValue.includes(itemValue)
    : singleValue === itemValue;
}

/**
 * The next single-mode value after pressing `itemValue`.
 *
 * @param current The open item, or `null`.
 * @param itemValue The pressed item.
 * @param collapsible Whether pressing the open item closes it.
 * @returns The next value; equal to `current` when the press changes nothing.
 */
export function nextSingleValue(
  current: string | null,
  itemValue: string,
  collapsible: boolean,
): string | null {
  const open = current === itemValue;
  return open ? (collapsible ? null : current) : itemValue;
}

/**
 * The next multiple-mode value after pressing `itemValue`.
 *
 * @param current The open items, in open order.
 * @param itemValue The pressed item.
 * @returns A new array: the value appended, or removed with the rest in order.
 */
export function nextMultipleValue(
  current: readonly string[],
  itemValue: string,
): string[] {
  return current.includes(itemValue)
    ? current.filter((value) => value !== itemValue)
    : [...current, itemValue];
}
