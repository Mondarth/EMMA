/**
 * What each release stream releases for, beyond the Conventional Commits preset, and how its notes are laid out: the
 * same in every one of Mondarth's repositories.
 */

/** A release rule of `@semantic-release/commit-analyzer`: commits of this type and scope release so. */
export interface ReleaseRule {
  readonly type: string;
  readonly scope: string;
  readonly release: 'major' | 'minor' | 'patch';
}

/** A section of the release notes, as the conventionalcommits preset takes it. */
export interface NoteType {
  readonly type: string;
  readonly section: string;
  /** Left out of the notes (conventionalcommits 10's `effect`; the `hidden` that 9 read is ignored now). */
  readonly effect?: 'hidden';
}

/**
 * Releases beyond the preset's. A bump of what a package runs with, `build(deps)`, changes what it does, so it is
 * released as a patch, as the resolver's are. Dependabot's bumps of development tools, `build(deps-dev)`, are not.
 */
export const RELEASE_RULES: readonly ReleaseRule[] = [{ type: 'build', scope: 'deps', release: 'patch' }];

/**
 * The sections of the release notes: the preset's, with the build system shown, so that a release cut for a
 * dependency bump says what it was.
 */
export const NOTE_TYPES: readonly NoteType[] = [
  { type: 'feat', section: 'Features' },
  { type: 'feature', section: 'Features' },
  { type: 'fix', section: 'Bug Fixes' },
  { type: 'perf', section: 'Performance Improvements' },
  { type: 'revert', section: 'Reverts' },
  { type: 'build', section: 'Build System' },
  { type: 'docs', section: 'Documentation', effect: 'hidden' },
  { type: 'style', section: 'Styles', effect: 'hidden' },
  { type: 'chore', section: 'Miscellaneous Chores', effect: 'hidden' },
  { type: 'refactor', section: 'Code Refactoring', effect: 'hidden' },
  { type: 'test', section: 'Tests', effect: 'hidden' },
  { type: 'ci', section: 'Continuous Integration', effect: 'hidden' },
];
