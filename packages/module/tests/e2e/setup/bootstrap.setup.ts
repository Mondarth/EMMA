import { expect, test as setup } from '@playwright/test';

import { adminKey } from '../support/credentials';
import { joinAs, MODULE_ID, USERS, waitForReady, WORLD } from '../support/foundry';
import { dismissTours } from '../support/setup-screen';

/**
 * Take a freshly started Foundry server to a launched world with the module under test enabled.
 *
 * Every step is skipped when it has already happened, so the setup can be re-run against the same server. Locators
 * follow Foundry's own templates (licence form, admin authentication, setup screen, and the world creation page of v14,
 * `templates/setup/create/config.hbs`, or dialog of v13, `templates/sidebar/apps/world-config.hbs`).
 */
setup('prepare the Foundry world', async ({ page }) => {
  setup.setTimeout(300_000);

  await page.goto('/');

  // 1. End User License Agreement (first start of a new data directory only).
  if (new URL(page.url()).pathname.startsWith('/license')) {
    await page.getByLabel('I agree to these terms').check();
    await page.getByRole('button', { name: 'Agree' }).click();
  }

  await page.waitForURL(/\/(auth|setup|join|game)/);

  // 2. Administrator login.
  if (new URL(page.url()).pathname.startsWith('/auth')) {
    const key = adminKey();
    if (key === undefined) {
      throw new Error('Give foundry_admin_key in .foundryvtt/secrets.json, or set FOUNDRY_ADMIN_KEY, to log in');
    }

    await page.locator('input[name="adminPassword"]').fill(key);
    await page.getByRole('button', { name: 'Log In' }).click();
    await page.waitForURL(/\/(setup|join|game)/);
  }

  // 3. Create and launch the world (when the server is still on the setup screen).
  if (new URL(page.url()).pathname.startsWith('/setup')) {
    // Foundry's tours of the setup screen would cover the world tiles.
    await dismissTours(page);
    const worldTile = page.locator(`[data-package-id="${WORLD.id}"]`);
    // The world tiles render with the Create World button, after the page loads; count them any sooner and an
    // existing world looks missing.
    await expect(page.getByRole('button', { name: 'Create World' })).toBeVisible();

    if ((await worldTile.count()) === 0) {
      await page.getByRole('button', { name: 'Create World' }).click();
      // v14 creates worlds on a page of their own; v13 in a dialog on the setup screen (`form#world-config`,
      // `templates/sidebar/apps/world-config.hbs`).
      const dialog = page.locator('form#world-config');
      await expect(page.locator('form#world-create').or(dialog)).toBeVisible();
      if (await dialog.isVisible()) {
        await dialog.locator('input[name="title"]').fill(WORLD.title);
        await dialog.locator('input[name="id"]').fill(WORLD.id);
        await dialog.locator('select[name="system"]').selectOption(WORLD.system);
        await dialog.locator('button[type="submit"]').click();
        // v13 leaves the new world on the setup screen, to launch from its tile.
        await worldTile.hover();
        await worldTile.locator('[data-action="worldLaunch"]').click();
        await page.waitForURL('**/join', { timeout: 120_000 });
      } else {
        // v14 launches the new world straight away. On its first launch it opens the player configuration page; any
        // later visit to /join leaves that.
        const worldForm = page.locator('form#world-create');
        await worldForm.locator('input[name="title"]').fill(WORLD.title);
        // Named world-id rather than id, which would shadow the form's own id property.
        await worldForm.locator('input[name="world-id"]').fill(WORLD.id);
        await worldForm.locator('select[name="system"]').selectOption(WORLD.system);
        await worldForm.locator('button[type="submit"]').click();
        await page.waitForURL(/\/(players|join|game)/, { timeout: 120_000 });
      }
    } else {
      await worldTile.hover();
      await worldTile.locator('[data-action="worldLaunch"]').click();
      await page.waitForURL('**/join');
    }
  }

  // 4. Enable the module and the modules it requires (libWrapper) and create a player to test non-GM behaviour with.
  await joinAs(page, USERS.gm);

  const needsReload = await page.evaluate(
    async ({ moduleIds, playerName }) => {
      if (!game.ready) throw new Error('Foundry is not ready');

      if (!game.users.getName(playerName)) {
        await User.create({ name: playerName, role: CONST.USER_ROLES.PLAYER });
      }

      const configuration = game.settings.get('core', 'moduleConfiguration');
      if (moduleIds.every(id => configuration[id])) return false;

      // Changing this setting does not load the modules; the page must be reloaded afterwards.
      await game.settings.set('core', 'moduleConfiguration', {
        ...configuration,
        ...Object.fromEntries(moduleIds.map(id => [id, true])),
      });
      return true;
    },
    { moduleIds: [MODULE_ID, 'lib-wrapper'], playerName: USERS.player },
  );

  if (needsReload) {
    await page.reload();
    await waitForReady(page);
  }

  const active = await page.evaluate(id => {
    const moduleUnderTest = game.modules.get(id);
    return moduleUnderTest?.active ?? false;
  }, MODULE_ID);
  expect(active, `${MODULE_ID} should be active in the test world`).toBe(true);
});
