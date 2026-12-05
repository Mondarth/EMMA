import { afterEach, describe, expect, test, vi } from 'vitest';

import { contextMenuEntries } from '@module/foundry/context-menu';
import { installFoundryMocks } from '../../mocks/foundry';

type Entry = foundry.applications.ux.ContextMenu.Entry<HTMLElement>;

/** Foundry 13's context menu entry, which it reads by these names alone. */
interface V13Entry {
  name: string;
  icon?: string;
  condition?: ((target: HTMLElement) => boolean) | boolean;
  callback: (target: HTMLElement) => unknown;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('context menu entries', () => {
  const onClick = vi.fn();
  const visible = vi.fn(() => true);
  const ENTRIES: Entry[] = [
    { label: 'MONDARTH-EMMA.Ignore.Add', icon: '<i class="fa-solid fa-flask-vial"></i>', visible, onClick },
    { label: 'MONDARTH-EMMA.Ignore.Note', visible: false, onClick },
    { label: 'MONDARTH-EMMA.Always', onClick },
  ];

  test('are given to Foundry 14 as they are', () => {
    installFoundryMocks({ version: '14.368' });
    expect(contextMenuEntries(ENTRIES)).toEqual(ENTRIES);
  });

  // Regression: Foundry 13 reads an entry's name, condition and callback; given Foundry 14's label, visible and onClick,
  // it showed none of EMMA's hypothetical mode menu.
  test('are given to Foundry 13 by its own names: what they say, when they show, and what they do', () => {
    installFoundryMocks({ version: '13.351' });
    const [add, note, always] = contextMenuEntries(ENTRIES) as unknown as V13Entry[];
    const row = document.createElement('li');

    expect(add).toMatchObject({ name: 'MONDARTH-EMMA.Ignore.Add', icon: '<i class="fa-solid fa-flask-vial"></i>' });
    expect(add?.condition).toBe(visible);
    expect(note?.condition).toBe(false);
    expect(always).not.toHaveProperty('condition');
    for (const entry of [add, note, always]) {
      expect(entry).not.toHaveProperty('label');
      expect(entry).not.toHaveProperty('onClick');
      expect(entry).not.toHaveProperty('visible');
    }

    add?.callback(row);
    expect(onClick).toHaveBeenCalledWith(expect.any(Event), row);
  });
});
