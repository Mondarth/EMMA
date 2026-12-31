# The details panel

To the right of the [installation tree](installation_tree.md) is the details panel. The contents of the details panel
changes according to what is selected in the installation tree.

In the panels, each name of a game system, module or world links to it in the tree: clicked, the tree opens to it and
selects it, as it shows in its group rather than under a world. The Install sections' names do not, as there a
title opens its details.

## Root (Foundry instance)

The details panel provides overview information about your system.

Importantly this is also where you find the planning tools.

Just under **Plan Updates**, what is held shows in up to three lists side by side: **Pinned**, each item pinned and
its version (see [Pinning](#pinning)); **Locked**, Foundry VTT if EMMA locks it and the game systems and modules locked
in Foundry; and **Ignored**, the worlds, game systems and modules EMMA ignores. Each list is five entries high and scrolls past that, and one with nothing in it is not shown. Each entry opens
its row in the tree, and the padlock or the eye beside it unlocks it or stops ignoring it at once.

**Plan the best versions**, under **Plan Updates** just below the actions in the root's panel, replaces the plan with the newest versions there are: those of Foundry
VTT, then of each game system, then of each module installed, each the newest the plan can take with those before it,
so that every recorded world keeps working, as choosing each by hand would. Packages locked in Foundry, and Foundry VTT
locked in EMMA, stay as they are. What was chosen before goes, uninstalls and packages added against advice among it.
Each is taken in that order, so another order might find newer versions of some packages at the cost of others. It
covers every package installed, used by a world or not.

Beside it, **Only what worlds use** limits it to the game systems the worlds use, recorded or not, and the modules the
recorded worlds run or will need. The others stay as they are installed, unless what is used needs one changed. They
are not ignored (see [Ignoring](#ignoring)): every other plan still takes them into account, and they can still be
chosen by hand. A world without a record may run modules EMMA cannot see, which the option then leaves as they are. The
browser remembers the choice for that server.

An update left out this way says so: in the tree, its arrow's tooltip says the update is available but not planned, as
no recorded world uses it; and its panel says the same, and that choosing a version plans it anyway. It stops saying so
once a version is chosen, the plan is cleared, or the best versions are planned for everything.


## Game System

A game system's panel gives the version installed, how many modules are for it, and the worlds that use it, each with
the version it last ran with; under a world, also the version that world last ran with.


## Module

A module's details panel is the same wherever it is selected: the version installed, the game 
systems it is for, the modules it requires and those that require it, and the recorded worlds it is active in; under a
world, also the version that world last ran with.

## World

A world's details panel lists the modules it ran with last time. If a module it runs has been updated since, and the new
version requires a module the world did not run, **Active in** still lists the world, with a note that it will need that
module when next run, and which updated modules require it. The world's panel lists the modules it will need, under
**Will need when next run**, and the root's summary counts them as active in a recorded world, saying how many only will
be.

## Updates

A version that needs other packages to change with it, or a newer Foundry VTT, is still offered if they can all change
together and every world that uses them keeps working: dnd5e 6, say, with the newer modules a world runs that need it,
and the Foundry build those need. If there is no such set, it is not offered, and its red arrow's panel says which world
cannot take it, or which build it needs, and why, step by step, in the words of EMMA's resolver.

### Packges

When the plan takes a version of a package other than its newest, whether you chose it, the plan needs it, or it is a
package to install anew, the package's panel says why: **Why 2.1.0, not 3.4.0** lists each newer version and why the plan
does not take it. It may run on no build of Foundry VTT the plan may choose, or need a newer one; there may be no
manifest URL for that version alone, which installing it needs; or the plan may not take it with the other versions
chosen, which EMMA explains. Versions one after another for one reason share a line. A package to install anew is
expected at its newest version, so in the plan, one taken at another stands out in amber, with a warning sign: its
tooltip names the newest version, and selecting the package says why.

:::{figure} _static/screenshots/screenshot-2-version-choice.png
:alt: A module's panel, at the version chosen, saying why the plan takes it rather than its newest
:width: 100%

A version chosen below the newest, and why: the newest needs a newer Foundry VTT.
:::

The extension works out updates with its own code, built in: it needs no code from the server, and the EMMA module
need not be installed for it. The module still records, in each world it is active in, what that world runs (see
[worlds without a record](#worlds-without-a-record)).

EMMA offers a package only versions that are safe for _every world that uses it_, as Foundry installs one version of a
package for all worlds:

- For each world with a record (has the EMMA module active), EMMA works out the best setup of the installed Foundry VTT, the world's game system and
  the modules its record says are active, each moved up to the newest version that works with the others. A package is
  offered the newest version that every world using it can take. If EMMA cannot plan updates for a world, nothing
  that world uses is offered an update, and the footer says so. The world itself is not changed: EMMA judges by what
  the packages' manifests declare, and a world may run well enough although they say it should not. **Why, world by
  world**, in the footer, opens to say why for each such world, in the resolver's words: which packages' declared
  requirements cannot all be met together, or which manifests EMMA could not read. The world's panel says the same,
  under **No update plan**. Packages EMMA ignores are never the cause: a module it ignores is not required, of the world
  or of anything else, and a game system it ignores is taken as installed.
- The game system of a world without a record is not offered an update, as EMMA cannot tell whether the modules the
  world runs would work with one.

  :::{danger}
  Although EMMA tries to never break a world any world without a record (has no
  EMMA module active) is **at risk** because the EMMA extension cannot 'see' what
  might be effected by any planned changed. Basically, it is best to ensure that
  the EMMA module is active in _all_ worlds. 
  :::
- A package no world with a record uses, such as a module that no world has
active, is offered its newest version that the installed Foundry VTT can run.


### Foundry VTT core

Foundry VTT itself is offered an update too, on the tree's root row: the newest stable build that every world with a
record can take, with its game system and modules free to move up as well. A world without a record holds Foundry VTT
to the builds its installed game system runs on, and a world EMMA cannot plan updates for holds it where it is. Its versions are coloured by how well the recorded worlds' packages fit each build, naming those that will not work
with it and those not verified with it. Foundry's builds come from EMMA's package catalogue; without it, Foundry VTT
is not offered an update.

