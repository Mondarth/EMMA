import fs from 'node:fs';
import path from 'node:path';

import { describe, expect, test } from 'vitest';

/** The Svelte components of the module and of the EMMA extension's setup screen, from the repository. */
const PACKAGES = path.resolve(import.meta.dirname, '../../..');
const COMPONENTS = ['module/src', 'setup/src'].flatMap(folder =>
  fs
    .readdirSync(path.join(PACKAGES, folder), { recursive: true, encoding: 'utf8' })
    .filter(file => file.endsWith('.svelte'))
    .map(file => path.join(folder, file)),
);

// Regression: icons marked only `inert` kept their glyph in the names of the buttons they were in on Foundry 13, whose
// Font Awesome gives the glyph no empty alternative, so a screen reader read " Save" (and the end-to-end tests found
// no "Save"). `aria-hidden` leaves an icon out of every name, as an icon with a label of its own needs no hiding.
describe('the icons of the components', () => {
  test('are hidden from assistive technology, or have labels of their own', () => {
    const shown = COMPONENTS.flatMap(file =>
      [...fs.readFileSync(path.join(PACKAGES, file), 'utf8').matchAll(/<i\b[^>]*>/gs)]
        .map(([tag]) => tag)
        .filter(tag => !tag.includes('aria-hidden="true"') && !tag.includes('aria-label'))
        .map(tag => `${file}: ${tag.replace(/\s+/g, ' ')}`),
    );
    expect(COMPONENTS.length).toBeGreaterThan(20);
    expect(shown).toEqual([]);
  });
});
