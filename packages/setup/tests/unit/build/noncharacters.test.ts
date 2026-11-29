import { describe, expect, it } from 'vitest';

import { escapeNoncharacters, escapeNoncharactersPlugin, hasNoncharacters } from '../../../scripts/build/noncharacters';

/** A chunk as the bundler writes it: the resolver's version sentinel, its `\uffff` escape written out. */
const CHUNK = 'var TOP = "\uffff";\nconst label = "Café";\n';

describe('noncharacters in the built setup script', () => {
  it('are written back as escapes, meaning the same, and nothing else is touched', () => {
    const escaped = escapeNoncharacters(CHUNK);
    expect(escaped).toBe('var TOP = "\\uffff";\nconst label = "Café";\n');
    expect(hasNoncharacters(escaped)).toBe(false);
    // The escape is the same string once read.
    expect(JSON.parse('"\\uffff"')).toBe('\uffff');
  });

  it('are found in every plane and range Chromium refuses, as a surrogate pair beyond the first', () => {
    for (const character of ['\ufdd0', '\ufdef', '\ufffe', '\uffff', '\u{1fffe}', '\u{10ffff}']) {
      expect(hasNoncharacters(`a${character}b`)).toBe(true);
    }
    expect(escapeNoncharacters('x\u{1ffff}y')).toBe('x\\ud83f\\udfffy');
    expect(hasNoncharacters('plain text, Café, 😀, \ufdcf, \ufdf0')).toBe(false);
  });

  it('are escaped in each chunk as it is written, and a chunk with none, or an asset, is left as it is', () => {
    const plugin = escapeNoncharactersPlugin();
    expect(plugin.apply).toBe('build');
    const bundle = {
      'emma-setup.js': { type: 'chunk', code: CHUNK },
      'plain.js': { type: 'chunk', code: 'var plain = 1;' },
      'style.css': { type: 'asset', source: 'a { content: "\uffff"; }' },
    };
    const generate = plugin.generateBundle as unknown as (options: unknown, written: typeof bundle) => void;
    generate({}, bundle);
    expect(bundle['emma-setup.js'].code).toBe(escapeNoncharacters(CHUNK));
    expect(bundle['plain.js'].code).toBe('var plain = 1;');
    expect(bundle['style.css'].source).toBe('a { content: "\uffff"; }');
  });
});
