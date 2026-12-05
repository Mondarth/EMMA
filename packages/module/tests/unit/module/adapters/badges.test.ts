import type { ReleaseCheck } from '@mondarth/fvtt-resolver';
import { AVAILABILITY } from '@mondarth/fvtt-resolver';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { releaseBadge } from '@module/adapters/badges';
import { installFoundryMocks } from '../../mocks/foundry';

/** Foundry 13's `CONST.PACKAGE_AVAILABILITY_CODES`: none for an upgrade of unknown stability, and the last one less. */
const V13 = Object.fromEntries(
  Object.entries(AVAILABILITY)
    .filter(([name]) => name !== 'REQUIRES_CORE_UPGRADE_UNKNOWN')
    .map(([name, code]) => [name, name === 'REQUIRES_DEPENDENCY_UPDATE' ? 10 : code]),
);

/**
 * What checking found of a module's release, with a verdict.
 * @param availability - The verdict
 * @returns The release checked
 */
const checked = (availability: number): ReleaseCheck =>
  ({
    release: {
      package: { type: 'module', id: 'app' },
      version: '2.0.0',
      compatibility: {},
      relationships: { requires: [], systems: [], conflicts: [], recommends: [] },
    },
    availability,
  }) as unknown as ReleaseCheck;

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("a release's badge", () => {
  test("hands Foundry 14 the resolver's verdict as it is", () => {
    const { foundry } = installFoundryMocks();
    const app = checked(AVAILABILITY.REQUIRES_DEPENDENCY_UPDATE);
    releaseBadge(app, [app]);
    expect(vi.mocked(foundry.packages.Module.getVersionBadge).mock.calls[0]?.[0]).toBe(11);
  });

  // Regression: Foundry 13 numbers its codes from 10 otherwise, so a verdict handed by number named another.
  test('hands Foundry 13 its own code for the verdict, or the nearest it has', () => {
    const { foundry } = installFoundryMocks({ availabilityCodes: V13 });
    const badge = vi.mocked(foundry.packages.Module.getVersionBadge);
    for (const verdict of [AVAILABILITY.REQUIRES_DEPENDENCY_UPDATE, AVAILABILITY.REQUIRES_CORE_UPGRADE_UNKNOWN]) {
      const app = checked(verdict);
      releaseBadge(app, [app]);
    }
    expect(badge.mock.calls.map(([code]) => code)).toEqual([10, AVAILABILITY.REQUIRES_CORE_UPGRADE_UNSTABLE]);
  });
});
