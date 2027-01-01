# The installation tree

EMMA's window shows the installation as a tree to the left. The tree has three top level branches, presented in the order Foundry's Setup screen gives
them: the worlds, the game systems, and the modules:

:::{figure} _static/screenshots/screenshot-1-installation-tree.png
:alt: EMMA's window: the installation tree, with its worlds, game system and modules, and a module's panel giving its update
:width: 100%

The installation tree, and a module's panel: its update, what it requires, and the worlds it is active in.
:::

```text
Foundry VTT
  Worlds
    World 1
      the game system and the modules World 1 last ran with
    World 2
      the game system and the modules World 2 last ran with
  Game systems
    D&D 5e
    Pathfinder 2e
  Modules
    Universal
      the modules for any game system
    D&D 5e
      the modules for D&D 5e
```

- **The root**, Foundry VTT and its version: a summary of the worlds (how many, by game system, and how their records
  compare with what is installed) and of the modules (how many, and how many are active in a recorded world).
- **Worlds**: every world, each showing how its record compares with what is installed now:
  - **Matches its record**: Foundry, the game system and every module are installed at the versions the world last ran
    with.
  - **Changed since it last ran**: something has been updated or uninstalled since. The world's panel lists what.
  - **No record**, or **Record unreadable**: see below.
- **Under each world**, first its game system, then the modules it runs, each with the version the world last ran with
  and whether that version is **In use**, as it is installed, **Another version installed**, or **Not installed**. So a world that last
  ran with an older version of its system, or with a system since uninstalled, says so. A world without a record shows
  nothing under it, as EMMA cannot tell what it last ran with.
- **Game systems**: each installed system, with its version, marked **In use** if a world uses it; then any system a
  world uses that is not installed, marked **Not installed**. Only one version of a system is installed at a time. A
  system's panel lists the worlds that use it, each linked to its row.

  Each of the badges on the right end says what it reports in its tooltip:
  - **Current state**, 
  - **Planned update**
  
  A badge of something the plan changes:
  - A package it updates or uninstalls;
  - A world where its game system, a
  module it runs, or the Foundry VTT core version the plan changes

  takes its own colour and a dashed border instead of its usual colour.

- **Modules**: every installed module, marked **In use** if a world uses it, grouped by the game systems its manifest
  names. **Universal** holds the modules
  that name none, for use with any system. A module for several systems is in each of their groups.
- **Under each module**, wherever it shows, the modules it requires, and under those the modules they require in turn.
  A requirement that is not installed is marked **Not installed**.

Every row with rows under it opens and closes, from its triangle or from the keyboard: the arrow keys move up and down,
and open and close a row, and Home and End go to the first and last row. **Read again**, in the footer, reads the
installation afresh: its worlds and their records, and the game systems and modules installed, as after a change made
outside EMMA, then looks for updates again.

Typing in the tree finds: each key selects the first row, from the top, whose title has what is typed so far,
anywhere in it and ignoring case, so "eon" finds Dungeons and Dragons Fifth Edition. The rows it is under open to show
it, and close again when what is typed next is found elsewhere, if they were closed before. What is typed shows above
the tree, or that nothing has it; Backspace takes a letter back, Escape ends it, and so does a pause.

## Available updates

As soon as EMMA has read the installation, it looks for newer versions of the installed game systems and modules. The
footer says how many it found. Each package with an update has a blue upward arrow in a circle to the left of its rows
in the tree. A package with a newer version that EMMA cannot offer (typically because it conficts with the Foundry
version, game system version or another module) has a red one beside it, and its panel says which version, and which
worlds hold it back and why: EMMA cannot make every world that uses the package consistent with it. A closed row with
either kind of package anywhere under it has the same arrow, fainter, so nothing is hidden.

A blue arrow **struck through** marks an update the plan cannot take as it stands: a newer version is offered, but none
of them goes with the plan's choices and locks, as when Foundry VTT is locked and every newer version needs a newer
build. Its panel says what holds back each newer version, under **Why <installed>, not <newest>**, as for a version the
plan takes below its newest. A package the plan already changes keeps its plain arrow. A closed row whose updates under
it are all held back so has the struck arrow, fainter. EMMA checks again each time the plan changes, so the arrows may
take a moment to catch up after a change.

Each row that shows the installed version of a package with an update offers its versions in a list, from the newest
offered down to the installed one, which is marked so. Each version is in the colour of EMMA's badge for it, as in the
EMMA module's version lists: EMMA's checks judge it, not Foundry's, in each recorded world that uses the package, with
the other packages at the versions chosen. The badge is the worst of those worlds', and its tooltip names that world
when more than one uses the package. A package no recorded world uses is judged by the Foundry build alone. Opening a
list selects its row, and the panel beside the tree explains the version the keyboard or the pointer is on: its badge
and Foundry's explanation, what it needs as its manifest declares it (the Foundry builds it runs on, the packages it
requires, the game systems it runs in, and those it conflicts with), and for a package more than one recorded world
uses, how it fares in each. Once a version is chosen, the panel keeps explaining it, under **<version> update**. A list
offers only the versions that work with what is chosen already, and the panel says what else choosing one would change.
A version that other choices in the plan stand in the way of is listed too, locked: it cannot be chosen, and the panel
says which choices to take out of the plan for it, and why. So is a version EMMA found but could not locate a manifest
URL for that version alone, which EMMA needs to install it: it is marked **No manifest for this version**, its tooltip
and the panel say why, and it can never be chosen, nor does a plan ever bring it in. Nor is such a version ever the
update offered; when it is the newest, its red arrow says so. The installed versions need none.

A version that is not on Foundry's package listing, such as one its author publishes only on GitLab or GitHub ahead of
the listing, is offered too, its badge saying **Not on Foundry's package listing**. While a
listed version newer than the installed one is offered, that one is the update the row's arrow offers, as the plan takes
an unlisted version only when no listed one fits. A package the plan changes has its version list and badge in the tree
even when nothing newer runs on the installed build of Foundry VTT, as when the plan takes the newer build with it. A
version chosen is never changed to suit another. Choosing a version brings in whatever else it needs, from the fewest
changes that work: a world's other packages stay as they are where they can, and Foundry VTT moves only as far as it
must. Choosing a version other than the installed one opens the **Update plan** below the tree and the panel, the full
width of the window, listing each package that changes with its installed and new versions, and, for one a choice brings
in, which choice needs it, and, where the choice does not name it itself, the changes it is needed through: "needed for
DAE 14.6.0, through D&D 5e 5.4.0", for a module whose installed version does not run in the new game system DAE needs.
Foundry VTT is among them: a newer build reads as needed for D&D 5e 6.0.6, through Midi-QOL 14.6.8 and DAE 14.6.6, as
each of them needs the build, and DAE comes in as Midi-QOL requires it; a module whose installed version does not run on
the new build reads as needed through Foundry VTT. Each change that needs it is named, with the changes on the way to it
from the choice. The plan lists the changes in the order they are to be installed: Foundry VTT first, then the game
systems, then the modules, each after the modules in the plan it requires.

## New installs

A game system or module the plan installs anew shows in the tree as soon as it is added, at the version the plan takes,
on a pale amber background with an amber edge, marked **Pending**: a game system among the game systems, with a group of
the modules for it, and a module in the groups of the game systems it is for, as Foundry's listing says. Its panel, not
having the package installed to read, names it by its title on Foundry's listing, gives the version the plan installs
(**To install**), and, under **On Foundry's listing**, what the listing says of it, as the Install section's drawer
does: its description, authors, newest version, the Foundry VTT builds it declares, the game systems a module is for,
its tags, whether it is premium or exclusive content, and its web page.
