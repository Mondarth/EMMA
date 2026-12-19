# Using EMMA - Enhanced Module Manager Application

## Requirements

- Foundry VTT version 14 or later.
- [libWrapper](https://github.com/ruipin/fvtt-lib-wrapper) 1.13 or later. Foundry offers to install it with EMMA.

## Installation

In Foundry's **Add-on Modules** tab choose **Install Module** and paste the manifest URL:

```
https://raw.githubusercontent.com/Mondarth/EMMA/main/packages/module/module.json
```

Then enable **EMMA - Enhanced Module Manager Application** in your world under **Manage Modules**.

## Opening EMMA

Once the module is active, the **Manage Modules** button in the Settings sidebar opens the **EMMA - module management**
window instead of Foundry's own Module Management window. Clicking the button again while the window is open brings it
to the front.

If EMMA ever fails to open, you are told so and Foundry's own Module Management window opens instead, so you can always
manage your modules.

## Views

The toolbar at the top of the window switches between two views with the icon buttons on its right. Set apart at its
far right, the double chevron opens or closes every module's drawer (see [Module details](#module-details)).

List view
: Every installed module, with its version, under a title counting how many are active and inactive. Check or
  uncheck a module to activate or deactivate it. Modules you have changed are marked at their left edge.

  ```{figure} images/usage/EMMA_list.png
  :alt: EMMA's list view
  :width: 600px

  List view, similar to Foundry's own Module Management
  ```

  The checkbox at the start of the title row shows whether every module is active (checked), none is (unchecked), or
  some are (a dash). Click it to activate every module, or, when every module is active, to deactivate every one,
  EMMA included.

  In the list view only, the toolbar has a **Group related modules** button, just left of the view buttons. While it
  is pressed, related modules are grouped under the modules that relate to them (see
  [Related modules in the list view](#related-modules-in-the-list-view)); press it again for a flat list in
  alphabetical order. EMMA remembers your choice, as it does the view.

Split view
: Inactive modules on the left, active modules on the right, each side's count in parentheses beside its title. Select modules on one side, then move them across with
  the buttons between the lists: **<** deactivates the modules selected on the active side, and **>** activates the
  modules selected on the inactive side. Moved modules stay selected, so the opposite button undoes a move.

  ```{figure} images/usage/EMMA_split.png
  :alt: EMMA's split view
  :width: 600px

  Split view: inactive on left, active on right
  ```

In both views each module's version is shown in a badge, in Foundry's own colours and icons, coloured by how well the
module suits your world. Hover over the badge for the reason.

By default the badges show EMMA's checks, made from the installed modules alone, without fetching anything. Each
module is checked against your Foundry version and against the game system and its version, and a module staged
active is also checked against the modules it requires and conflicts with, among those staged active: staging a module
active or inactive checks the others again. Foundry's own Module Management checks only the Foundry version, so it can
show a module as verified that does not work with your game system. To see Foundry's own badges instead, choose
**Foundry VTT's own checks** under **Badge checks** (see [Settings](#settings)); the footer then warns that they may
be inaccurate. Hypothetical mode always judges as EMMA does.

| Badge   | Meaning                                                                                       |
| ------- | --------------------------------------------------------------------------------------------- |
| Green   | Verified for this version of Foundry                                                          |
| Grey    | Verified for this generation of Foundry, but not this build                                   |
| Amber   | Not verified for this generation of Foundry, or not for the active game system                |
| Red     | Incompatible or of unknown compatibility, or missing (or needing updates to) what it requires |

### Selecting in the split view

| To                                   | Mouse                     | Keyboard (with the list focused)       |
| ------------------------------------ | ------------------------- | -------------------------------------- |
| Select one module                    | Click it                  | Arrow keys, **Home**, **End**          |
| Add or remove one module             | **Ctrl**-click (**⌘** on macOS) | **Ctrl**/**⌘** with the arrow keys to move, then **Space** |
| Select a range                       | **Shift**-click           | **Shift** with the arrow keys          |
| Select every module on that side     |                           | **Ctrl**+**A** (**⌘**+**A** on macOS)  |

(related-modules-in-the-list-view)=
### Related modules in the list view

When you check a module in the list view:

- **Required modules are checked with it.** So are the modules they require in turn.
- **Related modules are grouped under it,** indented, in place of their usual positions: required modules first, then recommended ones, each in alphabetical order. Each grouped module has an information icon at its left; hover over it to see whether the module is **Required** or **Recommended**.
- **Recommended modules are left unchecked** for you to check if you want them, unless you turn on **Automatically activate/deactivate recommended modules** (see [Settings](#settings)).
- **A module related to several checked modules** appears under each of them. Every copy is the same module, so checking or unchecking one changes them all.

When you uncheck the module, the modules checked only because of it are unchecked again, unless another checked module still needs them, and they return to their usual places. Modules you checked yourself, or that were already active, stay as they are.

A module that a checked module requires cannot be unchecked: its checkbox is dimmed and disabled, and hovering over
it says which modules require it. In the split view, such a module on the active side cannot be selected, so it cannot
be deactivated, and hovering over it says the same. It is released once no active module requires it. Modules that
require each other do not lock one another, so neither is ever stuck.

A module that conflicts with one that is checked is shown in red, with a warning icon whose tooltip reads **Conflict**.

A module judged **incompatible** cannot be checked: one that cannot run with this Foundry version, or misses what it
needs, such as one needing a newer Foundry version, whose badge is red; or one none of whose declared game systems, at
the versions it declares, is the one in use, which Foundry badges **Incompatible Systems** though it only warns. Its
checkbox is dimmed and disabled, and hovering over it says why. Neither can a module that requires one, directly or
through a chain, as checking it would check the incompatible module too; a module it only recommends is left unchecked
instead. The judgement is that of the badges shown: EMMA's checks, or Foundry's own if you chose those (see
[Settings](#settings)). A module that is only unverified with this build or generation of Foundry, or whose
compatibility is unknown, can still be checked. An incompatible module already active can be unchecked, but not checked
again. Hypothetical mode does not stop you checking one, as nothing is saved there, so you can see what it would take.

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

## Hypothetical mode

GMs have a **Hypothetical mode** button, a flask ![hypothetical mode button](images/usage/EMMA_tool_hypothetical.png),
at the far left of the toolbar. Click it to turn the mode on; it stays pressed while on, and two buttons appear just
to its right:

- **Core**, showing the Foundry version you are running, such as `14.368`.
- **System**, showing the ID and version of the game system in use, such as `dnd5e 5.1.0`. Hover over it for the
  system's full name.

When you turn the mode on, EMMA looks up the versions of Foundry, the game system and every module staged active, using
[@mondarth/fvtt-resolver](https://www.npmjs.com/package/@mondarth/fvtt-resolver). Only modules staged active are
looked up, so inactive modules show their installed version's badge and no drop-down. While the mode is on, a
module you stage active, by checking it or moving it to the active side, is looked up then: its drop-down appears
after a second or two, once EMMA has found its versions and judged them. Each module is looked up only once while
EMMA is open, so staging it inactive and active again shows its drop-down straight away. A spinner shows beside the
System button while it looks.

```{figure} images/usage/EMMA_hypothetical.png
:alt: EMMA in hypothetical mode
:width: 600px

EMMA in hypothetical mode
```

### Choosing versions

Once the versions are found, each module staged active that has other versions to choose has its version badge
replaced by a drop-down, in the same colours. A module offers the version installed and every newer one; older
versions are left out, unless you choose to be shown some with the **Show older versions** setting (see
[Settings](#settings)). Click it, or **Tab** to it and
press **Enter**, to list those versions, newest first. The version shown on the badge is left out of the list, and
once you have chosen another version, the installed one is listed too, to go back to. Each version has the badge
Foundry would give it: green when verified for your Foundry version, red when it needs another Foundry version or a module it requires
is missing, and so on. Hover over a version for Foundry's explanation.

Choose a version to see it on the module's badge. Nothing in the world changes: choosing only changes how other
versions are judged. Each version is checked against the core, the system and the modules staged active at their
chosen versions, so staging a module active or inactive judges every badge again: a module whose required module
is staged inactive, for instance, turns red. Modules with no other version have no drop-down, but their badges are
judged the same way, so they change too.

| To                         | Mouse                    | Keyboard, list view                         |
| -------------------------- | ------------------------ | ------------------------------------------- |
| Open a module's versions   | Click its badge          | **Tab** to the badge, then **Enter**        |
| Move through the versions  | Point at a version       | **↑**, **↓**, **Home**, **End**             |
| Choose a version           | Click it                 | **Enter** or **Space**                      |
| Close without choosing     | Click elsewhere          | **Escape**                                  |

In the split view, the badges are mouse-only, as the lists handle the keyboard themselves.

### Choosing the Foundry and system versions

The **Core** and **System** buttons become drop-downs too, marked with a caret, once a newer version of Foundry or of
the game system is found. They open, and are driven from the keyboard, as a module's badge is. Foundry versions are
offered from the release channel of the build you are running or a more stable one: on a stable build, only newer
stable builds; on a testing build, testing builds too.

Each version in these lists is coloured by how well the setup it would make fits: by the worst badge it would leave
the game system or a module staged active with. Hover over a version to see which packages will not work with it, and
which may not. Choose a version to see it on the button; every module's badge is then judged again against it.

### Reporting on the setup

In the middle of the toolbar, three buttons each open a report on the setup hypothetical mode shows (the Foundry
version, the system and the modules staged active, at the versions chosen), in the order they are used in: check the
setup, update it, then plan installing it. They are enabled once the versions are looked up. Each report opens in a window of its own, so any of them can be open beside the others; a button shows
pressed while its report is open, and pressing it again closes the report:

- **Check** ![check tool button](images/usage/EMMA_tool_check.png) (a clipboard with a tick): whether every package
  can be used in the setup, then every active module with its badge, Foundry's verdict and, in words, everything found
  about it: what keeps it from being used (a module it depends on at the wrong version, a system it does not run in),
  what it prefers and is not given (a Foundry version or system version it is not verified with), what it advises (a
  module it recommends that is not active), and whether it is not known, or known only from a listing and so checked
  without its dependencies. The modules it finds nothing to report on are grouped after the others in a folded
  section, **Nothing to report**, with how many there are: click it to list them, each with its badge and verdict. In
  the downloaded text they follow the others after two blank lines.
  ```{figure} images/usage/EMMA_report_check.png
  :alt: The hypothetical mode's check report
  :width: 600px

  Report showing how the current staged versions of active modules fit.
  ```
- **Update** ![update tool button](images/usage/EMMA_tool_update.png) (an arrow up in a circle): the best versions of
  the active modules for the Foundry version and system chosen: the newest version of each, from the one chosen up,
  that works with the others' and with that Foundry version and system. A version that is only a compatibility risk
  (not verified for this Foundry, but not ruled out) is acceptable; one that needs another Foundry version, does not
  support the system version, or declares no compatibility at all is not, nor is a pre-release. It lists the versions
  to change, and modules an active module needs that it would add; or, when no versions work together, explains why in
  numbered sentences. It may need the manifests of versions known only from a listing, which it tries to fetch, so it
  can take a moment; versions whose manifests could not be loaded are named.
  ```{figure} images/usage/EMMA_report_update.png
  :alt: The hypothetical mode's update report
  :width: 600px

  The update report
  ```
- **Plan** ![plan tool button](images/usage/EMMA_tool_plan.png) (a numbered list): the active modules in the order to
  install them, numbered, in three columns: each module's ID, its name, and a manifest URL for the version chosen
  alone, such as a GitHub release's own `module.json`, so that installing from it installs that version. A module's
  own manifest URL usually gives whatever version is newest, so it is never shown; where no source gives a URL for the
  version, the plan says _none for this version_. The plan is in two lists, each under its title and numbered from 1:
  first the modules to install (a version other than the one installed, or a module not installed), then those kept at
  the version installed. In each, a module comes before the modules that depend on it: the modules are ordered by how
  deep the tree of active modules depending on each one goes, deepest first, so the libraries others build on come
  first.
  ```{figure} images/usage/EMMA_report_plan.png
  :alt: The hypothetical mode's plan report
  :width: 600px

  Plan report showing the recommended ordered install list.
  ```

When the **Update** changes any version, a button (a wand) just left of its download button chooses the versions it
recommends in the hypothetical setup, as if you had picked each from its drop-down. Every other choice is left as it
is, and nothing in the world changes. A module the update would add, which is not active, is given its version but not
staged active. Every report open then reports on the setup with those versions, without closing its window: the
**Update** is worked out again, and the **Plan** and the **Check**, if open, follow. Only the **Update** works out the
best versions, which may take requests, so opening the **Plan** or the **Check** alone makes none.

The reports consider the version chosen of each package and every newer one, and as many versions before it as
**Show older versions** says: none by default, as installing an older version into an existing world is risky, its data
not always going back, and the oldest versions are the ones most often missing, incomplete or gone. So by default the
**Update** never recommends an older version than the one chosen, and its explanations do not name older versions. A module an active module needs, which is not active, counts from
its installed version, if it is installed. Each report scrolls beneath its buttons, which stay in view.

The download button at the top of each report downloads it as a plain text file (`emma-plan.txt`, `emma-check.txt` or
`emma-update.txt`).

A report is made when it opens, from the setup as it is then. Changing a version, the Foundry version or the system,
or staging a module active or inactive, while it is open does not change it: it still reports on the setup it was
opened on. To report on the setup as it is now, press its button twice, closing it and opening it afresh. The one
exception is the **Update**'s button that chooses the versions it recommends: every report open then follows the
versions it chose. Leaving hypothetical mode, or closing EMMA, closes every report, as the setup they report on goes
with it.

### Where versions come from

EMMA looks every version up in its [package catalogue](https://mondarth.github.io/fvtt-package-catalogue/), which
keeps every version of Foundry's listed packages and of those it is asked for, each read from its own manifest, with
what they require and run in, and Foundry's own builds. When hypothetical mode is first turned on, one request gives
the versions of the game system and every installed module, so turning modules on and off asks nothing more. EMMA
sends the catalogue the IDs and versions of the installed packages, the manifest URLs they were installed from, and the
Foundry generation in use. A package the catalogue does not have yet, such as one installed from a manifest only, it
fetches by that URL, for next time; meanwhile EMMA knows only its installed version.

The catalogue deals only in package information. It sees your server's address and the packages it looks up, and
nothing about your worlds or players; its address and key are built into EMMA and never shown. Requests to it carry
EMMA's version in `X-Catalogue-Client`, so its logs can tell which version asks for what. EMMA asks nothing else for
versions: earlier versions looked them up through a CORS proxy, which a GM could choose, and which is gone.

The catalogue also keeps versions an author has published ahead of Foundry's package listing, such as releases on
GitLab not yet on the listing. EMMA offers them marked with a flask, and their tooltip says they are not on Foundry's
package listing: Foundry's own installer does not offer them, so choose one knowingly.

To install a version, EMMA needs a manifest URL for that version alone: a package's own manifest URL usually gives only
its newest. A version EMMA found but could not locate such a URL for is listed with a lock, and its tooltip says why: it
cannot be chosen, and **Update** never recommends it. The versions in use need none.

The catalogue also knows which packages cannot be had: those whose Foundry listing is **archived**, which Foundry's
Setup screen no longer offers (often because the author removed them), and those the catalogue's maintainers found
**gone**, their files no longer available. Hypothetical mode never looks such a module up or judges it, and leaves it
out of the setup it reports on, so a module that requires it shows that requirement as not met. Every report ends with
a **Not available** section naming each active module that cannot be had, and why. A module hypothetical mode ignores
(see [below](#modules-hypothetical-mode-ignores)) is taken as present instead, and not named there.

When the catalogue cannot be reached, hypothetical mode knows only the installed versions, and offers no newer Foundry
version: a note in the footer says **Catalogue unreachable** while the mode is on. Close EMMA and open it again to try
again. A warning beside the System button names the packages the catalogue could not list every version of.

### Staging in hypothetical mode

Hypothetical mode is for trying setups out, so nothing in it is saved:

- **Save** is disabled while the mode is on.
- **Reset** undoes everything done in the mode, both the modules staged or unstaged and the versions chosen, and
  restores what was staged when you turned the mode on, including changes you staged before it. You stay in the mode.
- Turning the mode off, by clicking the flask again, does the same: everything done in it is discarded, and what you
  had staged before is back, ready to save. The versions looked up are kept until EMMA closes, so turning the mode on
  again does not look them up again.
- Closing EMMA while the mode is on asks first only if you had staged changes before turning it on; what was staged in
  the mode is discarded without asking.

Hypothetical mode is not remembered: it is off each time EMMA opens. Players are not offered it.

(modules-hypothetical-mode-ignores)=
### Modules hypothetical mode ignores

Very rarely a module has no manifest EMMA can read, such as one made by hand rather than installed from a release.
Hypothetical mode can never look its versions up, so it would always find it a problem. Rather than deactivate it to
try a setup and activate it again afterwards, have hypothetical mode ignore it: right-click its row, in either view, and
choose **No hypotheticals**.

While the mode is on, an ignored module is greyed out, and its tooltip says why. Hypothetical mode never looks it up or
judges it, and leaves it out of the reports, but takes it as present at its installed version, so the modules that
require it are satisfied, whatever version of it they ask for. Every report names the modules it leaves out, and warns that it may be inaccurate: whether
they suit the setup is not known. It can still be activated and deactivated as usual. To have the mode consider it again,
right-click its row and choose **Add to hypotheticals**.

A GM can say why a module is ignored, for the other GMs and for later: right-click its row, while it is ignored, and
choose **Note…**, then write the note, up to 200 characters, and **Save note**. The note shows in `[]` after the
module's title in either view, in its tooltip, and beside its name where a report names the modules it leaves out.
Saving an empty note removes it, and having the mode consider the module again removes its note too. The notes are kept
for the world, as the modules ignored are.

The modules ignored are shared by the world's GMs, and kept until a GM adds them back. Players are not offered the menu.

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

## The world record

EMMA keeps a small file, `mondarth-emma.json`, in the root of each world's folder that has EMMA active. It records the
world's setup: the Foundry version, the game system and its version, and each module the world has saved as active,
with its version. Tools outside the world can read it, so that a world can be checked before it is launched: EMMA's
[browser extension](https://docs.mondarth.com/emma/extension/latest/extension.html) shows it on the setup screen.

A GM keeps it up to date, without being asked:

- when the world starts, by the world's active GM;
- when changes are saved from EMMA, before the world reloads;
- when a GM logs out or returns to setup, so that changes saved in Foundry's own Module Management window are recorded
  too.

The file is rewritten only when the setup has changed. Closing the browser tab, or stopping the server, does not
update it; the next start does. A world backup holds the whole world folder, so it includes the record, and restoring
the backup restores the record that matches it.

(changes-since-the-world-last-ran)=
### Changes since the world last ran

When the world starts, its active GM's check compares the record with the installation before writing it again, and
tells that GM what changed since the world last ran: changes made outside the world, such as on the setup screen. It
lists, as they apply:

- Foundry VTT's build, before and now;
- the game system's version, or another game system;
- each module updated or downgraded, with its versions;
- each module now active, and each no longer active, or no longer installed.

Nothing is said when nothing changed, when only the EMMA that wrote the record differs, or when there is no record yet.
How it is told is each GM's own setting, **Changes since the world last ran** (see [Settings](#settings)): a dialog,
the default, which only informs and changes nothing; a chat card whispered to that GM alone, which stays in the chat
log; both; or neither. Only the active GM is told, as only that GM checks the record when the world starts: a GM
joining later finds it written already.

The file holds nothing private, but like everything in a world's folder, anyone who can reach your Foundry server can
read it. Only a GM or assistant GM allowed to browse and upload files can write it.

(settings)=
## Settings

Disable EMMA
: A world setting, changed by the GM under **Game Settings**. When checked, the **Manage Modules** button opens
  Foundry's own Module Management window again. It takes effect immediately, without reloading.

Automatically activate/deactivate recommended modules
: A setting for each GM, off by default; players are not offered it, as only GMs change which modules are active. When
  on, activating a module, by checking it in the list view or moving it to the active side of the split view, also
  activates the modules it recommends, and deactivating it deactivates them again, as it does for required modules.

Badge checks
: A setting for each user: whose checks the version badges show outside hypothetical mode. **EMMA's checks** (the
  default) judge each module against the Foundry version and the game system and its version, and an active module
  against what it requires and conflicts with; **Foundry VTT's own checks** judge the Foundry version alone, as
  Foundry's Module Management does, so may be inaccurate, which the footer says while they are shown. A change shows at
  once.

Show older versions
: A setting for each GM, under **Game Settings**: how many versions before the one installed hypothetical mode offers in
  each version drop-down, and its reports consider, from 0 (the default) to 20. Older versions are rarely safe to
  install into an existing world, but one or two let you try rolling an update back: say a module update brought a
  change you dislike. Set this to 1, choose the version before in hypothetical mode and run the **Check**. If it finds
  no problems, install that version from the manifest URL in the **Plan**, and restore the world from the backup you
  made before updating. Each version shown is judged against every other, so showing many older versions can make
  hypothetical mode noticeably slower. A change applies the next time versions are judged, such as when you next open
  a drop-down or a report. Players are not offered it, as only GMs have hypothetical mode.

Changes since the world last ran
: A setting for each GM, under **Game Settings**: how EMMA tells them, as the world starts, what changed since it last
  ran (see [Changes since the world last ran](#changes-since-the-world-last-ran)). **Dialog** (the default) only
  informs; **Chat card** whispers the changes to them alone; **Dialog and chat card** does both; **Do not tell me**
  turns it off. Players are not offered it.

Module details
: A menu every user can open under **Game Settings**, choosing the details their drawers show for themselves. See
  [Module details](#module-details).

## The API

The module has no public API yet.
