/**
 * Context menu entries for Foundry's own `ContextMenu`, as the running Foundry reads them. EMMA writes them as Foundry
 * 14 does: `label`, `visible` and `onClick(event, target)`. Foundry 13 reads only `name`, `condition` and
 * `callback(target)` (checked on 13.348; 14 still takes those, with a deprecation warning, until 15), so there they are
 * given by those names.
 */

/** A context menu entry, as Foundry 14 takes it. */
type Entry = foundry.applications.ux.ContextMenu.Entry<HTMLElement>;

/**
 * The entries, as the running Foundry reads them.
 * @param entries - The entries, as Foundry 14 takes them
 * @returns The same entries for Foundry 14, or each by Foundry 13's names
 */
export function contextMenuEntries(entries: readonly Entry[]): Entry[] {
  if (game.release.generation >= 14) return [...entries];
  return entries.map(({ label, visible, onClick, ...rest }) => {
    const entry = {
      ...rest,
      name: label,
      ...(visible !== undefined && { condition: visible }),
      // Foundry 13 passes the target alone; EMMA's entries ask nothing of the event.
      callback: (target: HTMLElement) => onClick?.(new PointerEvent('click'), target),
    };
    return entry as unknown as Entry;
  });
}
