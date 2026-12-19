# Quickstart

Trouble me not with the details, how do I update using EMMA?

Get set up:

1. [Install EMMA](installing.md)
2. [Connect to the catalogue](activating.md#connect)
3. [Activate EMMA on this server](activating.md)

Recommended:

4. Install and activate [EMMA module](https://docs.mondarth.com/emma/module/latest/) in every world. (This provides data about the world to EMMA on the setup screen.)

Check for updates:

5. Open EMMA by clicking on the EMMA button.
6. Select the root on the installation tree.
7. On the detail panel click **Find best versions**

EMMA will find the best available versions for your installation and show you an update plan in a new lower 'Plan' panel.

8. Click **Run Plan**

EMMA presents the final run order for your update.

9. Click **Run** to conform that EMMA should execute the plan shown.

EMMA will execute the updates.

Congratulations you're up to date!


## Wait! It says I need to update Foundry VTT

If a newer version of Foundry VTT is available EMMA will probably recommend it. Often you will not want to update your Foundry VTT install, so you can tell EMMA to stay with your current installed version by [Pinning](#pinning) or [Locking](#locking) your Foundry VTT.

Let's **Lock** Foundry VTT to your installed version.

With the root still selected, click the **Lock Foundry VTT** button. This tells EMMA to only consider packages compatible with the current Foundry VTT (useful for day-to-day updates).

Now, with Foundry VTT locked to the installed version, click the **Update....** button.

EMMA will calculate a new update plan relevant to your current installation.

## How about the Game System?

You may have a similar issue with the Game Systems. This is less of an issue
and may well be what you want. EMMA will suggest the 'best' (highest version)
for each Game System you have installed that remains compatible with your
installed modules (or at least for which module updates are available that are
compatible).

This is the benefit of using the EMMA module in all your worlds. With it installed EMMA can ensure[^limit] none of your worlds will be broken by updates.

Any package (Game System or Module) can be [Locked](#locking) or [Pinned](#pinning) just as we did with the Foundry VTT core itself.

1. Select the Game System in the installation tree.
2. In its details panel select **Lock...**

And replan:

3. Select the root in the installation tree. 
4. Click **Update...**

A new plan is produced without offering to update the game system.


## And now perform the update

So far EMMA has been preparing to perform updates. Now that you have a plan it is time to actually do the update.

1. With the plan showing in the lower panel, click the **Run Plan** button.

You will be presented with a final 'Run order' for the plan.

2. Click **Run** to confirm to EMMA that it should execute the plan as shown.

EMMA will perform the updates.

[^limit]: While EMMA tries to prevent breaking worlds it is limited to using information provided by package maintainers. If a package's `module.json` declares the module compatible with, for example, `DnD5e 5 and up` then EMMA will recommend it alongside `DnD 5e version 6` even if that module is not compatible. Basically, EMMA is only as good as the information provided in the `module.json` files.
