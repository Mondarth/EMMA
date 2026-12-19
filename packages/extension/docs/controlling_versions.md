# Controlling versions

EMMA allows you to control which versions are considered in your update plans.

Without any controls EMMA will attempt to find the highest version of:

- Foundry VTT (the core installation)
- Each Game System installed
- Each Module installed

Sometimes you will want to tell EMMA to:

- **Keep the installed version**: You can Lock or Pin the installed version.
- **Keep, or install, a specific version**: You can Pin any available version.
- **Ignore a Game System or Module**: You can choose to have EMMA ignore packages.

## Pin a version

Any available version of a package can be pinned. A pinned version will always appear in your plan (or remain the installed version) and any modules that depend on it will have their versions constrained by the pinned version.

To pin a version, first select it in the installation tree, then either:

- Toggle its pinned status with the 'Pin' icon ![pin icon](images/EMMA_icon_pin_inactive.png)
- Clock the **Pin** button ![pin button](images/EMMA_button_pin.png) on the details panel

When pinned a package is listed in the 'Pinned' panel above the planning button.

![pin panel](images/EMMA_details_foundry_pinned.png)

When pinned an item shows with the 'Pin' icon active ![pin active](images/EMMA_icon_pin_active.png) on the installation tree, plan panel, and the pinned panel. The pin icon acts as a toggle.

## Lock a version

Locking is similar to pinning with two important differences.

1. You can only lock the currently installed version.
2. Locking is a basic Foundry action. Locking a package in EMMA also locks it in Foundry VTT and _vice versa_.

## Ignore a package

There are rare occasions where EMMA has difficulty with packages. If a package
has a public version and a private version EMMA can only see the public version
data so if you have a private version installed EMMA may suggest you 'update' the
public version (as it is the ony version EMMA can 'see'). This is likely wrong.
You could pin or lock the version but you can also tell EMMA to ignore the
package entirely, in which case it will be as if the package is not installed,
EMMA will not consider it at all in creating your plan.

You can ignore or un-ignore any package using the button at the top of the
package's details panel. When ignored the package is listed under the 'Ignored'
list above the planning button and a large 'Ignored' banner is displayed on the
package's own details panel.
