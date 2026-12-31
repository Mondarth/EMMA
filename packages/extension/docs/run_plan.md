# Run plan

**This is it!**

You created your plan.

You scheduled your backups.

You're ready to update your system.

## The `Run plan` button

At the top of the plan panel you will see the `Run plan` button. Click this and EMMA presents the final run list for
your plan showing when backups are created and when each item is updated. Nothing has happened yet, this is your final
check list (did you forget a backup?).

Once you are happy with the run list click `Run` at the bottom of the run list. EMMA will now perform each step in the
run list in the order presented. If any step fails EMMA will stop.

**Run plan** scrolls the plan to its top, where it lists the steps and asks to confirm them, then runs them, scrolling
back to the top so that the steps are in view:

1. the snapshot and backups checked, one at a time, as Foundry's **Manage Backups** makes them;
2. the package changes, a package installed anew among them, each installed from the manifest URL of the version
   chosen, as Foundry's Install button installs one; the guard lets EMMA's installs through. Up to five run at once,
   as Foundry's own **Update All** runs them, each as soon as the changes it needs are done: the game systems it runs
   in and the modules it requires, that the plan changes. Foundry's dependency dialog is not shown, as the plan
   already has what each change needs. What you added against EMMA's advice is installed once the rest are over;
3. each package to uninstall, last, one at a time, once the changes of the packages that needed it are done (see
   [Uninstalling](#uninstall_module)).

:::{figure} _static/screenshots/screenshot-4-before-running.png
:alt: The update plan asking to confirm its steps, listed in order, before it runs them
:width: 100%

Before it runs, the plan lists its steps, in order, and asks to confirm them.
:::



:::{warning} EMMA tries to 'fail safe'

EMMA's planned run order tries to ensure a safe update by ordering steps so that if one fails your system is still likely
to work.

**However:**
- EMMA is only as good as the information supplied by developers in their manifests.
- Sometimes module dependencies are such that a module updated early on the run list may not be compatible with an
existing version of a module scheduled for update later, if the run fails before that later update your system will be
'broken'.
:::

:::{tip} Don't panic!

If a run fails it may just require a re-run. The plan remains in place (or you can simply replan) and re-running may fix
problems like temporary internet outage or some failure to download and update.
:::

### Updates to Foundry itself

If your plan calls for an new version of Foundry itself, EMMA will attempt an 'in-place' update unless you are running
Foundry in a way that prevents this (e.g. using the Electron app).

If EMMA cannot update your Foundry, but the plan calls for a Foundry update, then the plan is stopped and you are
instructed to update your Foundry version. Simply update your Foundry instance ar you would normall, when you go back to
the Setup screen EMMA should pick up your plan where it left off.

:::{tip} If EMMA does not continue properly...

Open EMMA. If your plan shows then just rerun it, if it does not you may have to replan. Since you have already updated
your Foundry instance the plan will not include that step.
:::


## Executtion

Each step shows its own progress in the plan. Foundry's own progress bars, at the top of its package tabs, are hidden
while EMMA makes a snapshot, a backup, an install or an uninstall, and come back as each is done, so that a step's
progress shows in one place. Installs and uninstalls you make with Foundry's own buttons, once you let it, still
show Foundry's bars.

A step that fails stops only the steps that need it, and those that need them in turn: they are **Not run**, each
saying which step it needed. Every other step goes on. Every change needs the snapshot and backups, so if one of
those fails, nothing changes.

Each row says how far its step has got, and the footer how the run went, until the plan is changed again, as by
starting a new one. A package being installed or updated says how far, as Foundry tells it: **Downloading 42%**, then
**Installing 70%**, with a thin bar along the foot of its name, blue as it downloads and then green over it as it
installs. A step done is underlined in green, with a tick and **Done**; a step that failed in red, as far as it got.
Foundry says nothing of how far a snapshot, a backup or an uninstall has got, so those show a spinner until done. The plan's title and its **Run the plan** and **Clear choices** buttons stay in view as its tables
scroll. The footer names the first step that failed, and why, and counts any others that failed or were not run. Each
package's name in the plan opens its row in the tree, and its panel: a step that failed leads it with what EMMA asked
Foundry to do (the version, and the manifest URL it was installed from) and what Foundry answered, with a hint that
fits the answer: when the package's file could not be downloaded, whether its host refused for too many requests (try
again in a few minutes), had no file there, or refused it outright; otherwise, that the manifest may give another
version than the one the plan chose. A
run stops before Foundry VTT's own update: updating Foundry in place restarts it, and is for the user to do with
care. Meanwhile the choices cannot change. After a run, EMMA reads the installation again, so what was done leaves the
plan and the rest stays in it, to run again.

EMMA keeps a copy of the plan in the browser as it runs: as the run starts, and again after each step, with what is
done taken out. It forgets the copy once every step is done. A run that stops before Foundry VTT's own update keeps the
rest of the plan with the build it stopped before: once the setup screen opens on that build, or a later one, however
Foundry was updated (by its own updater, or by a new container image, for example), EMMA restores the plan, and the
footer says so. A run cut short otherwise, by a step failing, or by the page closing while it ran, leaves its copy too:
the next time EMMA opens, the footer offers to **Resume the plan** or **Discard it**. Either way the choices come back
together, as one plan, and the footer names any that cannot, as their versions are no longer offered.

:::{caution} Updating Foundry VTT 'in place'

A run that reaches Foundry VTT's own update stops there, and the plan shows the step with a warning: updating Foundry
VTT in place is not recommended, as it replaces what every world runs on and cannot be undone from the setup screen.
It points to Foundry's guide, [Updating Foundry VTT](https://foundryvtt.com/article/updating/), which shows how to
test an update on a separate copy first. Updating in place is offered only where Foundry's own updater can do it:

- not when the server was started with in-place updates switched off (`--noupdate`), as container images and some
  hosts start it: such a Foundry VTT is updated the way it was installed. EMMA cannot tell from the browser how that
  was, so it does not say;
- not when the updater would install another build than the plan's: it installs only the newest build on Foundry's
  update channel, which EMMA asks it for, so the plan says to choose that build, or to install the plan's by other
  means;
- not for a build Foundry installs only by hand (e.g. updating v13 to v14).

The plan says so before a run too: once it has Foundry VTT's update, EMMA asks Foundry's updater which build it would
install, and where it cannot update in place, an amber warning triangle at the left of Foundry VTT's title gives the
reason in its tooltip.


Where an in place update is offered, the user must type a code of six letters and digits that EMMA shows, to enable
**Update Foundry VTT to <version> in place**. EMMA then starts Foundry's updater, as its **Update Software** form does:
Foundry downloads the build, installs it, and stops or restarts the server. Once the setup screen opens on that build,
EMMA restores the rest of the plan, which the run kept as it stopped, and the footer says so: running the plan then
finishes it. If Foundry does not update, EMMA says why, and keeps the rest of the plan for when Foundry is updated by
other means. Each row gives the manifest URL that installs the version chosen: one for that version alone, since a
package's own manifest URL usually gives its newest. Foundry VTT updates itself, and a version for which none is found
is marked so. **Clear choices** takes them all back, and choosing the installed version takes back one, with what it
brought in. The plan is shown only while something is chosen.

:::
