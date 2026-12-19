# Using EMMA - Enhanced Module Manager Application


## Opening EMMA

Once the module is active, the **Manage Modules** button in the Settings sidebar opens the **EMMA - module management**
window instead of Foundry's own Module Management window. Clicking the button again while the window is open brings it
to the front.

If EMMA ever fails to open, you are told so and Foundry's own Module Management window opens instead, so you can always
manage your modules.

If you need to disable EMMA while keeping it active in your world you can use EMMA's [**Settings**](./settings).

## Views

The toolbar at the top of the window switches between two views with the icon buttons on its right. Set apart at its
far right, the double chevron opens or closes every module's drawer (see [Module details](./views.md/#module-details)).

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

  To the right of the **Installed modules** title are shown the Active and Inactive module counts.

  In the list view only, the toolbar has a **Group related modules** button, just left of the view buttons. While it
  is pressed, related modules are grouped under the modules that relate to them (see
  [Related modules in the list view](./views.md#related-modules-in-the-list-view)); press it again for a flat list in
  alphabetical order. EMMA remembers your choice, as it does the view.


Split view
: Inactive modules on the left, active modules on the right, each side's count in parentheses beside its title. Select modules on one side, then move them across with
  the buttons between the lists: **`<`** stages the selected active modules to be deactivated, and **`>`** stages selected inactive modules 
  to be deactivated. Moved modules stay selected, so the opposite button undoes a move. Modules staged in this way are only updated when the **Save**
  button is pressed (if you try to close EMMA with staged changes you will be prompted to confirm).

  ```{figure} images/usage/EMMA_split.png
  :alt: EMMA's split view
  :width: 600px

  Split view: inactive on left, active on right
  ```

[More on views](./views)


## Modes

EMMA operates in two modes.

Normal
: In this mode you activate and deactivate modules in the current world. This is a two step process, similar to the
  standard module management application: select the modulesr to activate and deactivate, then click the `Save` button
  to commit those staged changes and actually activate or deactivate those modules.

  Views deal with [normal mode](./views) operation.

Hypothetical
: In hypothetical mode nothing can be saved, nothing you do in hypothetical mode has an effect on your Foundry game. Its purpose
  is to test what the efffect of changes on your Foundry game.

  [Hypothetical mode](./hypothetical) is documentetd separately.
  

(the-world-record)=
## The world record

EMMA keeps a small file, `mondarth-emma.json`, in the root of each world's folder that has EMMA active. It records the
world's setup: the Foundry version, the game system and its version, and each module the world has saved as active,
with its version. Tools outside the world can read it, so that a world can be checked before it is launched: EMMA's
[browser extension](https://docs.mondarth.com/emma/extension/latest/extension/) shows it on the setup screen.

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
How it is told is each GM's own setting, **Changes since the world last ran** (see [Settings](./settings)): a dialog,
the default, which only informs and changes nothing; a chat card whispered to that GM alone, which stays in the chat
log; both; or neither. Only the active GM is told, as only that GM checks the record when the world starts: a GM
joining later finds it written already.

The file holds nothing private, but like everything in a world's folder, anyone who can reach your Foundry server can
read it. Only a GM or assistant GM allowed to browse and upload files can write it.
