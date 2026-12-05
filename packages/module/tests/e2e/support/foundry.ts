import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';

export const MODULE_ID = 'mondarth-emma';
export const MODULE_TITLE = 'EMMA - Enhanced Module Manager Application';

/** The world created by `setup/bootstrap.setup.ts`. */
export const WORLD = {
  id: 'mondarth-emma-e2e',
  // The store's screenshots give it a title as a user's world would have (see store/screenshots.spec.ts).
  title: process.env['E2E_WORLD_TITLE'] ?? 'EMMA - Enhanced Module Manager Application E2E',
  system: 'dnd5e',
} as const;

export const USERS = { gm: 'Gamemaster', player: 'E2E Player' } as const;

/**
 * The generation of the Foundry build under test, as `compose.yaml` runs it (`FOUNDRY_VERSION`, such as `13.351.0`):
 * the catalogue's made-up releases are made for it, or for the one before ({@link OLDER}).
 */
export const GENERATION = String(Number.parseInt(process.env.FOUNDRY_VERSION ?? '14.368.0', 10));

/** The generation before the one under test: a release made only for it is too old. */
export const OLDER = String(Number(GENERATION) - 1);

/** The Settings sidebar tab's name: "Settings" in Foundry 14, "Game Settings" in 13. */
export const SETTINGS_TAB = /^(Game )?Settings$/;

/**
 * Show the Settings sidebar tab, clicking it as a user would: unlike `Sidebar#changeTab`, a click also expands a collapsed
 * sidebar. Foundry 13 collapses the sidebar when its active tab is clicked again (14 does not), so the tab is clicked only
 * when it is not already showing.
 * @param page - A logged-in page
 */
export async function openSettingsTab(page: Page): Promise<void> {
  const showing = await page.evaluate(
    () => ui.sidebar?.expanded === true && ui.sidebar.tabGroups.primary === 'settings',
  );
  if (!showing) await page.getByRole('tab', { name: SETTINGS_TAB }).click();
}

/**
 * The Settings tab's button for the game settings: "Game Settings" in Foundry 14, "Configure Settings" in 13, whose
 * name begins with its icon's glyph, as Foundry 13 does not hide its icons from assistive technology.
 */
export const CONFIGURE_SETTINGS = /(Game|Configure) Settings$/;

/**
 * Log in to the active world and wait until Foundry has finished loading.
 *
 * Locators here follow Foundry's own v14 templates (`templates/setup/parts/join-form.hbs`). The user is typed into a
 * text field, which has no accessible name, so it is found by its form field name.
 * @param page - The page to log in with
 * @param userName - Name of the Foundry user to join as
 */
export async function joinAs(page: Page, userName: string): Promise<void> {
  // A user stays marked as active for a moment after their previous session closes, and cannot join until then.
  await expect(async () => {
    await page.goto('/join');
    // v14 takes the user's name (`input[name="username"]`); v13 has them chosen from a list (`select[name="userid"]`).
    const name = page.locator('input[name="username"]');
    const choice = page.locator('select[name="userid"]');
    await expect(name.or(choice)).toBeVisible();
    if (await choice.isVisible()) await choice.selectOption({ label: userName });
    else await name.fill(userName);
    await page.getByRole('button', { name: 'Join Game Session' }).click();
    await page.waitForURL('**/game', { timeout: 5_000 });
  }).toPass({ timeout: 30_000 });

  await waitForReady(page);
}

/**
 * Wait until Foundry's `ready` hook has run on the page.
 * @param page - A page showing the game view
 */
export async function waitForReady(page: Page): Promise<void> {
  await page.waitForFunction(() => typeof game !== 'undefined' && game.ready, undefined, { timeout: 90_000 });
}
