# Views

## Badges

In both views each module's version is shown in a badge, in Foundry's own colours and icons, coloured by how well the
module suits your world. Hover over the badge for the reason.

By default the badges show EMMA's checks, made from the installed modules alone, without fetching anything. Each
module is checked against your Foundry version and against the game system and its version. A module staged
active (moved across but not yet 'Saved') is also checked against the modules it requires and conflicts with, among those staged active: staging a module
active or inactive checks the others again. Foundry's own Module Management checks only the Foundry version, so it can
show a module as verified that does not work with your game system. To see Foundry's own badges instead, choose
**Foundry VTT's own checks** under **Badge checks** (see [Settings](./settings)); the footer then warns that they may
be inaccurate. [Hypothetical mode](hypothetical.md) always judges as EMMA does.

| Badge   | Meaning                                                                                       |
| ------- | --------------------------------------------------------------------------------------------- |
| Green   | Verified for this version of Foundry                                                          |
| Grey    | Verified for this generation of Foundry, but not this build                                   |
| Amber   | Not verified for this generation of Foundry, or not for the active game system                |
| Red     | Incompatible or of unknown compatibility, or missing (or needing updates to) what it requires |



(module-details)=
### Module details

Every module in either view has a disclosure triangle at its far right. Click it to open a drawer below the module
showing its details (by default its description, its authors and the languages it is translated into); click it
again to close the drawer.
Opening a drawer never changes which modules are selected or active, and any number can be open at once. The double
chevron at the far right of the toolbar, as in Foundry's own Module Management, opens every drawer; once they are all
open, it closes them all.

From the keyboard, press the right arrow key to open or close the drawer: in the list view, on the module's triangle or
checkbox, and in the split view, on the module the keyboard is on.

| To                                             | Mouse                    | Keyboard, list view                        | Keyboard, split view (with the list focused) |
| ---------------------------------------------- | ------------------------ | ------------------------------------------ | -------------------------------------------- |
| Open a module's drawer                         | Click its triangle       | **→** on the module's triangle or checkbox | **→** on the module                          |
| Close a module's drawer                        | Click its triangle again | **→** again                                | **→** again                                  |
| Open or close every drawer                     | Click the double chevron | **Tab** to it, then **Enter** or **Space** | **Tab** to it, then **Enter** or **Space**   |
| Open or close a dropdown in the drawer         | Click it                 | **Tab** to it, then **Enter** or **Space** | **Tab** to it, then **Enter** or **Space**   |
| Follow a link in the drawer                    | Click it                 | **Tab** to it, then **Enter**              | **Tab** to it, then **Enter**                |

Authors link to their web pages and email addresses where the module's manifest gives them, and their Discord names
are shown too. Where a module has several of a detail, such as authors or languages, the drawer lists them in a
dropdown, closed to begin with, that names how many there are. A detail the module's manifest does not give is left
out.

#### Choosing the details shown

Each user chooses the details their drawers show: in **Game Settings**, open the section for EMMA, choose **Choose
details** under **Module details**, check the details you want and **Save**. **Reset to defaults** checks the
defaults again. Open drawers change at once, and your choice follows you to every device you play on. Closing the
window with your choice changed and not saved asks first whether to discard the change or keep editing.

| Detail           | Shows                                                                                         |
| ---------------- | --------------------------------------------------------------------------------------------- |
| Description      | The module's description (shown by default)                                                   |
| Authors          | Its authors, with their web pages, email addresses and Discord names (shown by default)       |
| Languages        | The languages it is translated into (shown by default)                                        |
| Links            | Its project page, readme, changelog, bug tracker, licence, manifest and download, as given    |
| Compatibility    | The Foundry versions it declares: minimum, verified and maximum                               |
| Game systems     | The game systems it supports                                                                  |
| Requires         | The packages it requires, with the reasons given                                              |
| Recommends       | The packages it recommends, with the reasons given                                            |
| Conflicts with   | The packages it conflicts with, with the reasons given                                        |
| Compendium packs | Its compendium packs, with the type of document each holds                                    |
| Library          | Whether it is a library, providing features for other modules rather than its own             |
| Module ID        | Its package ID, as used in manifests and URLs                                                 |

EMMA remembers the view you last chose, separately for each user and on every device you play on. The list view is shown
until you choose otherwise.


## Saving

Changes you make in either view are staged, not applied: the footer counts them, and modules you have changed are
marked. **Save** applies them and asks to reload the world, which they need to take effect; every connected player
reloads with you. **Reset** discards them. Closing the window with changes staged asks first whether to discard them
or keep editing.

A module that requires other modules can only be saved as active together with them. EMMA keeps them active while it
is, but if the world was saved with one missing, or a required module is not installed, the footer names it and
**Save** stays disabled.

If your changes would deactivate EMMA itself, the footer warns you: once saved, the **Manage Modules** button opens
Foundry's own Module Management window instead, from which you can activate EMMA again.

Only a GM or assistant GM with permission to modify configuration settings can save. Everyone else sees EMMA read-only.

## List view


### Related modules in the list view

When you check a module in the list view:

- **Required modules are checked with it.** So are the modules they require in turn.
- **Related modules are grouped under it,** indented, in place of their usual positions: required modules first, then recommended ones, each in alphabetical order. Each grouped module has an information icon at its left; hover over it to see whether the module is **Required** or **Recommended**.
- **Recommended modules are left unchecked** for you to check if you want them, unless you turn on **Automatically activate/deactivate recommended modules** (see [Settings](./settings)).
- **A module related to several checked modules** appears under each of them. Every copy is the same module, so checking or unchecking one changes them all.

When you uncheck the module, the modules checked only because of it are unchecked again. If another checked module still needs them they cannot be unchecked. Modules you checked yourself, or that were already active, stay as they are.

A module that a checked module requires cannot be unchecked: its checkbox is dimmed and disabled, and hovering over
it says which modules require it. It is released once no active module requires it. Modules that
require each other do not lock one another, so neither is ever stuck.

A module that conflicts with one that is checked is shown in red, with a warning icon whose tooltip reads **Conflict**.

A module judged **incompatible** cannot be checked: one that cannot run with this Foundry version, or misses what it
needs, such as one needing a newer Foundry version, whose badge is red; or one none of whose declared game systems, at
the versions it declares, is the one in use, which Foundry badges **Incompatible Systems** though it only warns. Its
checkbox is dimmed and disabled, and hovering over it says why. Neither can a module that requires one, directly or
through a chain, as checking it would check the incompatible module too; a module it only recommends is left unchecked
instead. The judgement is that of the badges shown: EMMA's checks, or Foundry's own if you chose those (see
[Settings](./settings)). A module that is only unverified with this build or generation of Foundry, or whose
compatibility is unknown, can still be checked. An incompatible module already active can be unchecked, but not checked
again. Hypothetical mode does not stop you checking one, as nothing is saved there, so you can see what it would take.

## Split view

### Related modules in the split view

The split view follows the same rules, with selecting in place of checking:

- **Selecting a module selects the modules it requires** on the same side, following the chain, and groups them under
  it with the modules it recommends, required first. Each grouped module has the same information icon. Deselecting
  the module deselects them again, unless another selected module requires them.
- **Activating moves the required modules with it.** Moving a module to the active side activates what it requires,
  and, with **Automatically activate/deactivate recommended modules** on, what it recommends. Deactivating it
  deactivates the modules activated only for it.
- **Recommended modules wait for you.** While an active module is selected, the modules it recommends that are still
  inactive are grouped under it on the active side, each with a checkbox. Check it to activate that module too;
  uncheck it to change your mind.

A module required by an active module cannot be selected on the active side, nor an incompatible module, or one
requiring one, on the inactive side, so it cannot be activated. An inactive module that conflicts with an active one is
shown in red with a warning icon, as in the list view.


## Split view


### Selecting in the split view

| To                                   | Mouse                     | Keyboard (with the list focused)       |
| ------------------------------------ | ------------------------- | -------------------------------------- |
| Select one module                    | Click it                  | Arrow keys, **Home**, **End**          |
| Add or remove one module             | **Ctrl**-click (**⌘** on macOS) | **Ctrl**/**⌘** with the arrow keys to move, then **Space** |
| Select a range                       | **Shift**-click           | **Shift** with the arrow keys          |
| Select every module on that side     |                           | **Ctrl**+**A** (**⌘**+**A** on macOS)  |
