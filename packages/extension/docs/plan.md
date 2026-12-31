# Plan

The plan panel opens when you have prepared a plan by clicking on the Plan button ![The plan button](images/EMMA_plan_button.png) on the Foundry VTT details panel.

:::{figure} images/EMMA_details_foundry.png
:alt: EMMA's Foundry details panel
:width: 50%
:align: center

The details panel shown when the root Foundry VTT node on the installation tree is selected.
:::

The plan panel shows a header containing the Run plan and Clear choices buttons, a **Keep** section that provides easy access to selecting snapshots and backups, and then a table listing the core, game systems, and modules that EMMA suggests you update.

For each entry in the update table EMMA shows the currently installed version, the version that EMMA proposes, and the manifest URL that EMMA will use to install the chosen version.

:::{figure} images/EMMA_plan_panel.png
:alt: EMMA's Plan panel
:width: 100%

EMMA's Plan panel
:::

If you click on any package entry name the corresponding entry in the installation tree will be selected and the details panel will show its details.

## The plan table

When you start assembling your plan a table is shown listing the proposed changes.

Each row keeps its name and its manifest URL on one line. A name too long for its column, which is never narrower than
20 characters, is cut short with an ellipsis, its whole on its tooltip, while the state of a run beside it is shown
whole; a URL too long for its column scrolls sideways. In a panel too narrow for the columns, the plan scrolls sideways.

Each change chosen has **−** at the right of its row, **Take <title> out of the plan**. A change another needs has
none: it is locked in while that change is in the plan. A click takes out that change alone: what it brought in stays,
chosen at the versions the plan has, so the rest of the plan is as it was; what another change still needs stays
needed by it, locked in. A shift-click takes out what it brought in
too, but for what another change still needs. So does a click on a change in a ring of changes that need each other,
such as a module, a module it requires and the game system they run in, each newer: alone, it would only come back.

## Snapshots and backups

These are selected as part of the plan (rather than being prompted during an update).

Before the changes, under **Keep first**, the plan offers what Foundry's **Manage Backups** makes by hand:

- a **snapshot of the installation**, unchecked unless the plan changes Foundry VTT, when EMMA checks it as a strong
  recommendation, which can be unchecked;
- a **backup of each world** that uses a package the plan changes, what you added against EMMA's advice included: its
  game system, a module its record says it runs, or one it will need when next run. Each is unchecked, as a reminder.

Each has a note, which Foundry keeps with it, written for it at first and free to change. The snapshot's row gives the
space it needs and the space free, as Foundry's own dialog does, and says when there is too little; Foundry does not say
what a world's backup needs, so its row gives the space free alone. What is checked is performed before anything changes
(you will see the snapshots and backups you selected are the first entries in the run list presented for confirmation).

:::{figure} _static/screenshots/screenshot-3-update-plan.png
:alt: The update plan: a snapshot and world backups to keep first, then the changes
:width: 100%

The update plan: what to keep first, with the space it needs, then the changes.
:::


