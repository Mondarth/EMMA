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
  /** Left out of the notes: `hidden` for the preset up to version 9, `effect` from 10. */
  readonly hidden?: boolean;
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
  { type: 'docs', section: 'Documentation', hidden: true, effect: 'hidden' },
  { type: 'style', section: 'Styles', hidden: true, effect: 'hidden' },
  { type: 'chore', section: 'Miscellaneous Chores', hidden: true, effect: 'hidden' },
  { type: 'refactor', section: 'Code Refactoring', hidden: true, effect: 'hidden' },
  { type: 'test', section: 'Tests', hidden: true, effect: 'hidden' },
  { type: 'ci', section: 'Continuous Integration', hidden: true, effect: 'hidden' },
];
