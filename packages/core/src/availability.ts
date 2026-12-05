/**
 * The resolver's verdicts as the running Foundry's availability codes. The resolver numbers its verdicts as Foundry 14
 * does (14.368), but Foundry 13 numbers them otherwise from 10: 14 added `REQUIRES_CORE_UPGRADE_UNKNOWN` there, and
 * `REQUIRES_DEPENDENCY_UPDATE` moved up one. So a verdict is handed to Foundry by name, not number; one the running
 * Foundry has no code for is given the nearest it has.
 *
 * Shared by the EMMA module's badges and the EMMA extension's on the setup screen.
 */
import { AVAILABILITY } from '@mondarth/fvtt-resolver';

import type { Availability } from '@mondarth/fvtt-resolver';

/** A verdict's name, as `AVAILABILITY` and Foundry's `CONST.PACKAGE_AVAILABILITY_CODES` both name them. */
type VerdictName = keyof typeof AVAILABILITY;

/**
 * The nearest code for a verdict an older Foundry lacks: an upgrade to a build not known to be stable reads as one to a
 * build not yet stable, the cautious reading. Both are unavailable.
 */
const NEAREST: Partial<Record<VerdictName, VerdictName>> = {
  REQUIRES_CORE_UPGRADE_UNKNOWN: 'REQUIRES_CORE_UPGRADE_UNSTABLE',
};

/** The verdicts' names, by the resolver's numbers. */
const NAMES = new Map(Object.entries(AVAILABILITY).map(([name, code]) => [code, name as VerdictName]));

/**
 * The running Foundry's code for a verdict of the resolver's.
 * @param availability - The resolver's verdict
 * @param codes - The running Foundry's codes, `CONST.PACKAGE_AVAILABILITY_CODES`
 * @returns Foundry's code for it, or its code for an unknown availability where it has neither that nor a nearest
 */
export function foundryAvailability(availability: Availability, codes: Readonly<Record<string, number>>): number {
  const name = NAMES.get(availability);
  const nearest = name === undefined ? undefined : NEAREST[name];
  return (
    (name === undefined ? undefined : codes[name]) ??
    (nearest === undefined ? undefined : codes[nearest]) ??
    codes.UNKNOWN ??
    AVAILABILITY.UNKNOWN
  );
}
