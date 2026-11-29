/**
 * Keeps Unicode noncharacters (U+FDD0–U+FDEF, and U+FFFE and U+FFFF in every plane) out of the built setup script.
 *
 * Chromium injects a script file only if it is UTF-8 by its own test, which refuses noncharacters, though they are
 * valid UTF-8: `chrome.scripting.executeScript` fails with "It isn't UTF-8 encoded", and EMMA never reaches the setup
 * screen. The bundler writes a string's `\uffff` escape out as the character itself, as the resolver's version
 * sentinel did in the EMMA extension 0.16.1, so the built script has each written back as an escape, which means the
 * same in a string, template or regular expression, the only places they can be.
 */
import type { Plugin } from 'vite';

/** Every noncharacter. */
const NONCHARACTER = /\p{Noncharacter_Code_Point}/gu;

/**
 * The escape of a UTF-16 code unit, as `\uffff`.
 * @param unit - The code unit
 * @returns The escape
 */
const escapeUnit = (unit: number): string => `\\u${unit.toString(16).padStart(4, '0')}`;

/**
 * Whether code holds a noncharacter.
 * @param code - The code
 * @returns `true` if it does
 */
export function hasNoncharacters(code: string): boolean {
  return new RegExp(NONCHARACTER.source, 'u').test(code);
}

/**
 * Code with each noncharacter written as its escape: one for a character of the first plane, two (its surrogate pair)
 * for one beyond it.
 * @param code - The code
 * @returns The code, escaped
 */
export function escapeNoncharacters(code: string): string {
  return code.replace(NONCHARACTER, character =>
    Array.from({ length: character.length }, (_, index) => escapeUnit(character.charCodeAt(index))).join(''),
  );
}

/**
 * A Vite plugin that writes each noncharacter in the built chunks back as its escape. It works on each chunk as it is
 * written, once the bundler has printed it: the character appears only then.
 * @returns The plugin
 */
export function escapeNoncharactersPlugin(): Plugin {
  return {
    name: 'mondarth-emma:escape-noncharacters',
    apply: 'build',
    generateBundle(_options, bundle) {
      for (const output of Object.values(bundle)) {
        if (output.type === 'chunk' && hasNoncharacters(output.code)) output.code = escapeNoncharacters(output.code);
      }
    },
  };
}
