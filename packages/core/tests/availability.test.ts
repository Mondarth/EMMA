import { AVAILABILITY } from '@mondarth/fvtt-resolver';
import { describe, expect, test } from 'vitest';

import { foundryAvailability } from '../src/availability';

/** Foundry 13.348's `CONST.PACKAGE_AVAILABILITY_CODES`. */
const V13 = {
  UNKNOWN: 0,
  VERIFIED: 1,
  UNVERIFIED_BUILD: 2,
  UNVERIFIED_SYSTEM: 3,
  UNVERIFIED_GENERATION: 4,
  MISSING_SYSTEM: 5,
  MISSING_DEPENDENCY: 6,
  REQUIRES_CORE_DOWNGRADE: 7,
  REQUIRES_CORE_UPGRADE_STABLE: 8,
  REQUIRES_CORE_UPGRADE_UNSTABLE: 9,
  REQUIRES_DEPENDENCY_UPDATE: 10,
};

/** Foundry 14.368's, which added `REQUIRES_CORE_UPGRADE_UNKNOWN` before the last. */
const V14 = { ...V13, REQUIRES_CORE_UPGRADE_UNKNOWN: 10, REQUIRES_DEPENDENCY_UPDATE: 11 };

describe("the resolver's verdicts as Foundry's codes", () => {
  test('are the same on Foundry 14, whose codes the resolver follows', () => {
    for (const code of Object.values(AVAILABILITY)) expect(foundryAvailability(code, V14)).toBe(code);
  });

  test('are found by name on Foundry 13, whose codes from 10 differ', () => {
    expect(foundryAvailability(AVAILABILITY.REQUIRES_DEPENDENCY_UPDATE, V13)).toBe(10);
    expect(foundryAvailability(AVAILABILITY.MISSING_SYSTEM, V13)).toBe(5);
    expect(foundryAvailability(AVAILABILITY.VERIFIED, V13)).toBe(1);
  });

  test('take, for one Foundry 13 has no code for, the nearest it has', () => {
    // An upgrade to a build not known to be stable: as one not yet stable, the cautious reading.
    expect(foundryAvailability(AVAILABILITY.REQUIRES_CORE_UPGRADE_UNKNOWN, V13)).toBe(9);
  });

  test('are unknown where Foundry has neither the code nor a nearest one', () => {
    expect(foundryAvailability(AVAILABILITY.REQUIRES_CORE_UPGRADE_UNKNOWN, { UNKNOWN: 0 })).toBe(0);
    expect(foundryAvailability(99 as never, V14)).toBe(0);
    expect(foundryAvailability(99 as never, {})).toBe(0);
  });
});
