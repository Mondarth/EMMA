# Settings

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

