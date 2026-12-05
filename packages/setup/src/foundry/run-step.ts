/**
 * Carries out one step of an update plan on the setup screen, through Foundry's own methods, as its buttons do:
 * `game.createSnapshot` and `game.createBackup` as **Manage Backups** calls them, `game.installPackage` as its
 * Install button does, with the guard letting it through, and uninstalling as its **Uninstall** does once the user
 * confirms it (see `uninstallPackage`). Checked on Foundry 14.368 and 13.348.
 *
 * A package is installed without Foundry's dependency dialog: the plan has every package a change needs already, in
 * the order to install them. Foundry 14 is told so (`dependencies: false`); Foundry 13 cannot be, so its dialog is held
 * back while the install runs (see `installOn13`).
 */
import { format, localize } from '../lib/i18n';
import type { RunStep, StepProgress } from '../lib/run';
import type { Guard } from './guard';
import type { PackageInstall, SetupGame } from './setup-game';
import { field, uninstallPackage } from './setup-game';

/** Foundry's steps of an install, as its progress packets name them, by the phase each is of. */
const PHASES: Readonly<Record<string, StepProgress['phase']>> = { download: 'download', install: 'install' };

/**
 * Read how far an install has got from Foundry's progress packet: one of its downloading or installing steps, with
 * how much of it is done. Its other steps, such as `complete`, say nothing of how far.
 * @param data - The packet, the progress event's `data`; read with care, as Foundry's types do not describe it
 * @returns How far, or `undefined` for any other packet
 */
export function progressOf(data: unknown): StepProgress | undefined {
  if (typeof data !== 'object' || data === null) return undefined;
  const { step, pct } = data as Record<string, unknown>;
  const phase = typeof step === 'string' ? PHASES[step] : undefined;
  if (phase === undefined || typeof pct !== 'number' || !Number.isFinite(pct)) return undefined;
  return { phase, pct: Math.min(100, Math.max(0, Math.round(pct))) };
}

/**
 * Carry out a step.
 * @param game - The setup screen's `game`
 * @param guard - The guard, to let the installs through
 * @param step - The step; Foundry VTT's own update is not one of those carried out here
 * @param onProgress - Told how far an install has got, as Foundry says, each time that changes; only installs say
 * @returns Once done
 * @throws {Error} If it fails, saying why
 */
export async function runStep(
  game: SetupGame,
  guard: Guard,
  step: Exclude<RunStep, { kind: 'core' }>,
  onProgress?: (progress: StepProgress) => void,
): Promise<void> {
  switch (step.kind) {
    case 'snapshot': {
      const { createSnapshot } = game;
      if (createSnapshot === undefined) throw new Error(localize('Run.NoSnapshots'));
      await guard.quietly(() => createSnapshot.call(game, { note: step.note }));
      return;
    }
    case 'backup': {
      const { createBackup } = game;
      if (createBackup === undefined) throw new Error(localize('Run.NoBackups'));
      const backedUp = await guard.quietly(() =>
        createBackup.call(game, { type: 'world', ...step.world }, { note: step.note }),
      );
      if (!backedUp) throw new Error(format('Run.BackupFailed', { world: step.world.title }));
      return;
    }
    case 'install': {
      const { installPackage } = game;
      if (installPackage === undefined) throw new Error(localize('Run.NoInstalls'));
      const { manifest } = step;
      if (manifest === undefined)
        throw new Error(format('Run.NoManifest', { title: step.title, version: step.version }));
      let last: StepProgress | undefined;
      /**
       * Tells of a packet of Foundry's, if it says the install has got further.
       * @param data - The packet
       */
      const tell = (data: unknown): void => {
        const progress = progressOf(data);
        if (progress === undefined || (progress.phase === last?.phase && progress.pct === last.pct)) return;
        last = progress;
        onProgress?.(progress);
      };
      const install = { type: step.type, id: step.id, manifest, notify: false };
      await guard.allowing(() =>
        generationOf(game) < 14
          ? installOn13(game, installPackage, install, tell)
          : installPackage.call(game, {
              ...install,
              dependencies: false,
              // A public option of Foundry 14's installPackage, as documented there.
              onProgress: event => {
                tell(event.data);
              },
            }),
      );
      return;
    }
    case 'uninstall':
      await guard.allowing(() => uninstallPackage(game, step.type, step.id));
  }
}

/**
 * The generation of the Foundry build the setup screen runs, such as 13 for 13.351.
 * @param game - The setup screen's `game`
 * @returns The generation
 */
function generationOf(game: SetupGame): number {
  return Number.parseInt(game.version, 10);
}

/**
 * Installs a package on Foundry 13, whose `installPackage` takes neither `dependencies` nor `onProgress` (both Foundry
 * 14's).
 *
 * FRAGILE: checked on Foundry 13.348. Once the package is installed, Foundry calls `game.installDependencies`, unawaited,
 * which asks the user about any required or recommended package not installed, in the middle of EMMA's run: so, while
 * the install runs, it does nothing. And Foundry tells each packet of the install's progress to its package list's
 * `ui.setupPackages.onProgress`: so, while the install runs, EMMA is told too. Both are put back once it is done.
 * @param game - The setup screen's `game`
 * @param installPackage - Its `installPackage`
 * @param install - What to install
 * @param tell - Told each packet of the install's progress
 * @returns Once installed
 */
async function installOn13(
  game: SetupGame,
  installPackage: NonNullable<SetupGame['installPackage']>,
  install: PackageInstall,
  tell: (data: unknown) => void,
): Promise<void> {
  const { installDependencies } = game;
  game.installDependencies = () => Promise.resolve();
  const list = field(field(globalThis, 'ui'), 'setupPackages');
  const own = field(list, 'onProgress');
  const listening = typeof list === 'object' && list !== null && typeof own === 'function';
  if (listening)
    Reflect.set(list, 'onProgress', function (this: unknown, data: unknown): unknown {
      tell(data);
      return (own as (data: unknown) => unknown).call(this, data);
    });
  try {
    await installPackage.call(game, install);
  } finally {
    if (installDependencies === undefined) delete game.installDependencies;
    else game.installDependencies = installDependencies;
    if (listening) Reflect.set(list, 'onProgress', own);
  }
}
