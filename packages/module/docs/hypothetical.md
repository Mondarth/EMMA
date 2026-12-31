# Hypothetical mode

GMs have a **Hypothetical mode** button, a flask ![hypothetical mode button](images/usage/EMMA_tool_hypothetical.png),
at the far left of the toolbar. Click it to turn the mode on; it stays pressed while on, and two buttons appear just
to its right:

- **Core**, showing the Foundry version you are running, such as `14.368`.
- **System**, showing the ID and version of the game system in use, such as `dnd5e 5.1.0`. Hover over it for the
  system's full name.

Hypothetical mode provides tools to ask questions such as:

- If I update to the latest version of the game system, which modules are compatible?
- If I want the latest version of module A, what needs to be updated and will other modules be compatible?

In other words, it provides a safe way to check for updates relating to this world.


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

## Choosing versions

Once the versions are found, each module staged active that has other versions to choose has its version badge
replaced by a drop-down, in the same colours. A module offers the version installed and every newer one; older
versions are left out, unless you choose to be shown some with the **Show older versions** setting (see
[Settings](./settings)). Click it, or **Tab** to it and
press **Enter**, to list those versions, newest first. Each version has the badge
Foundry would give it: green when verified for your Foundry version, red when it needs another Foundry version or a module it requires
is missing, and so on. Hover over a version for Foundry's explanation.

Choose a version to see it on the hypothetical. Nothing in the world changes: choosing only changes how other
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

## Choosing the Foundry and system versions

The **Core** and **System** buttons become drop-downs too, marked with a caret, once a newer version of Foundry or of
the game system is found. They open, and are driven from the keyboard, as a module's badge is. Foundry versions are
offered from the release channel of the build you are running or a more stable one: on a stable build, only newer
stable builds; on a testing build, testing builds too.

Each version in these lists is coloured by how well the setup it would make fits: by the worst badge it would leave
the game system or a module staged active with. Hover over a version to see which packages will not work with it, and
which may not. Choose a version to see it on the button; every module's badge is then judged again against it.

## Reporting on the setup

In the middle of the toolbar, three buttons each open a report on the setup hypothetical mode shows (the Foundry
version, the system and the modules staged active, at the versions chosen). These are presented in the order they are commonly used: check the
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
**Show older versions** says: none by default, as installing an older version into an existing world is risky, module data is
rarely migrated backward, and the oldest versions of a module are the ones most often missing, incomplete or gone. So by default the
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

## Where versions come from

EMMA looks every version up in its [package catalogue](https://catalogue.mondarth.com), which
keeps every version of Foundry's listed packages and of those it is asked for, each read from its own manifest, with
what they require and run in, and Foundry's own builds. When hypothetical mode is first turned on, one request gives
the versions of the game system and every installed module, so turning modules on and off asks nothing more. EMMA
sends the catalogue the IDs and versions of the installed packages, the manifest URLs they were installed from, and the
Foundry generation in use. A package the catalogue does not have yet, such as one installed from a manifest only, it
fetches by that URL, for next time; meanwhile EMMA knows only its installed version.

The catalogue deals only in package information. It sees your server's address and the packages it looks up, and
nothing else about your worlds or players.

The catalogue also keeps versions an author has published ahead of Foundry's package listing, such as releases on
GitLab not yet on the listing. EMMA offers them marked with a flask, and their tooltip says they are not on Foundry's
package listing: Foundry's own installer does not offer them, so choose one knowingly.

To install a version, EMMA needs a manifest URL for that version specifically: a package's own manifest URL usually gives only
its latest. A version EMMA found but could not locate such a URL for is listed with a lock, and its tooltip says why: it
cannot be chosen, and **Update** never recommends it.

The catalogue also knows which packages cannot be had: those whose Foundry listing is **archived**, which Foundry's
Setup screen no longer offers (often because the author removed them), and those the catalogue's maintainers found
**gone**, their files no longer available. Hypothetical mode never looks such a module up or judges it, and leaves it
out of the setup it reports on, so a module that requires it shows that requirement as not met. Every report ends with
a **Not available** section naming each active module that cannot be had, and why. A module ignored in hypothetical mode
(see [below](#modules-hypothetical-mode-ignores)) is taken as present rather than unavailable, and not named there.

When the catalogue cannot be reached, hypothetical mode knows only the installed versions, and offers no newer Foundry
version: a note in the footer says **Catalogue unreachable** while the mode is on. Close EMMA and open it again to try
again. A warning beside the System button names the packages the catalogue could not list every version of.

## Staging in hypothetical mode

Hypothetical mode is for trying setups out, so nothing in it is saved:

- **Save** is disabled while the mode is on.
- **Reset** undoes everything done in the mode, both the modules staged or unstaged and the versions chosen, and
  restores what was staged when you turned the mode on, including changes you staged before it. You stay in hypothetical mode.
- Turning the mode off, by clicking the flask again, does the same: everything done in it is discarded, and what you
  had staged before is back, ready to save. The versions looked up are kept until EMMA closes, so turning the mode on
  again does not look them up again.
- Closing EMMA while the mode is on asks first only if you had staged changes before turning it on; what was staged in
  the mode is discarded without asking.

Hypothetical mode is not remembered: it is off each time EMMA opens. Players are not offered it.

(modules-hypothetical-mode-ignores)=
## Modules hypothetical mode ignores

Sometimes a module has no manifest EMMA can read, such as one made by hand rather than installed from a release or one the author has chosen as private in the catalogue.
Hypothetical mode can never look its versions up, so it would always find it a problem. Rather than deactivate it to
try a setup and activate it again afterwards, have hypothetical mode ignore it: right-click its row, in either view, and
choose **No hypotheticals**.

While the mode is on, an ignored module is greyed out, and its tooltip says why. Hypothetical mode never looks it up or
judges it, and leaves it out of the reports, but takes it as present at its installed version, so the modules that
require it are satisfied, whatever version of it they ask for. Every report names the modules it leaves out, and warns that it may be inaccurate: whether
they suit the setup is not known. It can still be activated and deactivated as usual. To have the mode consider it again,
right-click its row and choose **Add to hypotheticals**.

A GM can note why a module is ignored, for the other GMs and for later: right-click its row, while it is ignored, and
choose **Note…**, then write the note, up to 200 characters, and **Save note**. The note shows in `[]` after the
module's title in either view, in its tooltip, and beside its name where a report names the modules it leaves out.
Saving an empty note removes it, and having the mode consider the module again removes its note too. The notes are kept
for the world, as the modules ignored are.

The modules ignored are shared by the world's GMs, and kept until a GM adds them back. Players are not offered the menu.
