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


**The actions** on what a panel shows, **Lock**, **Ignore** and **Uninstall**, sit side by side just below its title,
wrapping only where the panel is too narrow. Each button names what it does; the **ⓘ** beside it shows, or hides again,
what that is, hidden at first. Only why an uninstall is refused shows always, below its button.

(locking)=
## Lock a version

A game system or module locked in Foundry has a lock beside it in the tree. EMMA keeps it as it is installed, as
Foundry refuses to update or uninstall it: none of its other versions is offered, another package that
needs it changed cannot be updated or uninstalled either.

**Notes:** what you pin, lock or ignore can carry a note, such as why: once it is pinned, locked or ignored, a
**Note (optional)** field shows under its button. A note is kept when you leave the field or press Enter, Escape puts
back what was kept, and emptying it removes it; it is up to 200 characters. It shows in `[]` after the item's title in the
tree, in the root's **Pinned**, **Locked** and **Ignored** lists, and, for a pin, beside the pin on its line in the
update plan, its whole text in its tooltip. An item both locked
and ignored has a note for each. A note goes with what it is on: unpinning, unlocking or no longer ignoring the item
removes it, even when it is unlocked in Foundry rather than in EMMA. The browser keeps the notes for that server.

The panel of each installed game system and module has a **Lock** action: **Lock _\<title\>_ at _\<version\>_**, or **Unlock
_\<title\>_**, which locks or unlocks it in Foundry at once, as Foundry's own package menu does, and reads the installation
again. A choice of the package in the plan goes once it is locked.

Foundry VTT itself can be locked too, in EMMA alone, as Foundry has no lock for itself: the root's panel has the same
**Lock** action, **Lock Foundry VTT at _\<build\>_**. Locked, the plan never updates Foundry VTT, nor offers a newer
build, but still updates the game systems and modules that run on the build installed, so that a server can be kept on
its build and still have its packages brought up to date. The tree's root shows the lock, **Locked in EMMA**. The
browser remembers the lock for that server. It does not stop Foundry's own **Update Software**.

Locking is similar to pinning with two important differences.

1. You can only lock the currently installed version.
2. Locking is a basic Foundry action. Locking a package in EMMA also locks it in Foundry VTT and _vice versa_.

(pinning)=
## Pin a version

A pin is a softer lock: it keeps one version of Foundry VTT, a game system or a module in every plan until it is
unpinned, without Foundry knowing of it. The resolver takes it as fixed, so the plan is made around it. A version newer
than the installed one is installed by the plan; the installed version itself may be pinned too, to keep the package as
it is.

Pin a version from the **Pin** action in the item's panel, for the version the plan has or else the installed one;
from the pin beside a version in the plan's **Chosen** column; or from the pin beside a version list in the tree.
Pinning another version of the same item unpins the first, and so does choosing another version of it, uninstalling it,
or taking it out of the plan. When a choice cannot be made with a pin, the version list names the pin among the choices in the way, marked
**(pinned)**: unpinning it, or taking it out of the plan, which unpins it, lets the choice be made. **Clear choices** keeps the pins, and **Plan the best versions** plans
around them. The browser remembers the pins for that server.

A pin cannot be made of a package locked in Foundry, which stays as it is already, nor of one ignored, which no plan
takes into account, nor of Foundry VTT while EMMA locks it: the pin is disabled, saying why in its tooltip. A lock comes
before a pin: locking what is pinned, in Foundry or, for Foundry VTT, in EMMA, unpins it, and its note goes with the
pin. A pin whose
version is no longer found, or that the plan cannot take with the other pins, is left out of the plan and shows in red
in the **Pinned** list, its tooltip saying why, until it is unpinned.
Any available version of a package can be pinned. A pinned version will always appear in your plan (or remain the installed version) and any modules that depend on it will have their versions constrained by the pinned version.

To pin a version, first select it in the installation tree, then either:

- Toggle its pinned status with the 'Pin' icon ![pin icon](images/EMMA_icon_pin_inactive.png)
- Click the **Pin** button ![pin button](images/EMMA_button_pin.png) on the details panel

When pinned a package is listed in the 'Pinned' panel above the planning button.

![pin panel](images/EMMA_details_foundry_pinned.png)

When pinned an item shows with the 'Pin' icon active ![pin active](images/EMMA_icon_pin_active.png) on the installation tree, plan panel, and the pinned panel. The pin icon acts as a toggle.

(ignoring)=
## Ignore a package

There are rare occasions where EMMA has difficulty with packages. If a package
has a public version and a private version EMMA can only see the public version
data so if you have a private version installed EMMA may suggest you 'update' the
public version (as it is the only version EMMA can 'see'). This is likely wrong.
You could pin or lock the version but you can also tell EMMA to ignore the
package entirely, in which case it will be as if the package is not installed,
EMMA will not consider it at all in creating your plan.

You can ignore or un-ignore any package using the button at the top of the
package's details panel. When ignored the package is listed under the 'Ignored'
list above the planning button and a large 'Ignored' banner is displayed on the
package's own details panel.

A world, game system or module can be ignored, in EMMA alone: no plan takes it into account. This is the EMMA module's
hypothetical-mode ignore (see [Modules hypothetical mode ignores](https://docs.mondarth.com/emma/module/latest/hypothetical/#modules-hypothetical-mode-ignores)), extended
to whole worlds and to game systems, outside any one world.

- **An ignored game system or module** stays at its installed version. EMMA never looks up or judges its other
  releases, so it is never updated or offered as an update. What it asks of the setup holds nothing back, and whatever
  version of it another package asks for is taken to be the one installed. An ignored module is not even required, of a
  world or of another package, so its version never matters, even one that looks like a pre-release. Use it for a
  package whose releases EMMA cannot read or judge correctly.
- **An ignored phantom module**: a world's record may name a module that is not a real one, such as a synthetic
  module another module adds, so that it never installs. Its row, under the world, offers **Ignore** too; ignored, it is
  no longer counted as a change since the world last ran.
- **An ignored world** holds nothing back: what it runs is not taken into account, so a plan may leave it unable to
  run. Use it for a world no longer played.

Each world's panel, and each installed game system's and module's, has an **Ignore** action: **Ignore <title>** or
**Stop ignoring <title>**. It takes effect at once, reading the installation again, not in the plan. An ignored row is
greyed out and struck through in the tree, and can still be selected: its panel has an **Ignored** block in its top
right corner, which stays in view as the panel scrolls. The browser remembers what is ignored for that server.

(worlds-without-a-record)=
## Worlds without a record

EMMA learns which modules a world runs from the record EMMA keeps in the world's folder (see
[The world record](https://docs.mondarth.com/emma/module/latest/usage/#the-world-record)). A world that has not been opened with EMMA 0.9 or later active has no
record yet, and is marked **No record**: open it once, with EMMA active, and EMMA records its setup. A world whose
record cannot be read is marked **Record unreadable**; opening it with EMMA active records it again.

## How versions are compared

EMMA compares versions as Foundry VTT does, so that what it plans Foundry accepts. That includes one anomaly: a version
with more parts is newer than the same version with fewer, so Foundry reads `6.1.0` as newer than `6.1`. A module
whose manifest allows a game system up to `"maximum": "6.1"` therefore does not run, in Foundry's eyes, on that system
at 6.1.0, though its author likely meant it to; Foundry's Setup screen says the system needs a downgrade, and EMMA
says the module cannot take that version. EMMA keeps to Foundry's reading rather than guess what was meant. A
manifest that means "any 6.1" can say so with a maximum such as `6.1.99`. Only Foundry VTT's own `maximum`, as a whole
number like `14`, is read as a whole generation, by Foundry and EMMA alike.

