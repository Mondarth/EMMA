# Modules

## Installing

The panels of the **Game systems** and **Modules** groups have an **Install** section below them, of the packages on
Foundry's own package listing, as EMMA's package catalogue keeps it, at the version Foundry offers for the installed
build. Which premium packages you own only Foundry knows: EMMA asks it as its Install dialog does, and remembers the
answer in your browser for a week, so a package bought since shows as not owned until then. It offers those that fit the installation and the plan: not installed, not a premium package the user does not
own, whose newest version runs on the plan's Foundry VTT build, and, for a module, for a game system that stays
installed, or for any. A game system's group of modules offers those for it, and the universal group those for any
system. A search finds a package by its title, ID or author. The list shows enough packages to fill the panel, and
more as it is scrolled down.

:::{figure} _static/screenshots/screenshot-5-install.png
:alt: The Install section of the Modules group: the manifest URL field, filters, tags, and a module's details open
:width: 100%

The Install section, with a module's details from Foundry's listing.
:::

Three filters at the top of the modules details panel narrow the modules presented as options to install:

- **Hide … more than one generation behind the plan's build**, on at first, hides what was made for an older
  generation of Foundry VTT: one verified on, or, if it says none, requiring at least, a generation more than one
  behind, such as 12 or 0.6.6 on a 14 build. Many old packages declare no maximum, so would seem to run on every build
  since.
- **Show premium … I do not own**, off at first, shows premium packages that Foundry cannot install for you. They
  cannot be added to a plan as Foundry will not install premium modules you do not own.
- For modules, a badge for each tag on Foundry's listing, and **Untagged** for those it gives none, all on at first. A
  module shows if any of its tags is on. A click turns a tag on or off; a shift-click turns every other tag off first,
  so on a tag that is off it shows that tag alone, and on one that is on it turns every tag off.

Each package's title opens and closes a drawer of what Foundry's listing
says of it: its description, as plain text, authors, newest version, the Foundry VTT builds it declares, the game
systems a module is for, its tags, whether it is premium or exclusive content, and its web page.

The checkbox at the left of each title, **Install <title>**, is ticked while the plan installs it. Ticking it looks up
the package's releases, from the same sources as the updates, and the plan takes the newest version that fits with its
other choices, and with what that version requires, which comes in with it. It is added to he installation tree and its
row says it is not installed. If no version fits, the section says why, in the resolver's words, and the box stays
unticked. Unticking it takes it out of the plan again, with what it brought in. A premium package you do not own has its
box disabled. A package that depends on a premium package you do not own is similarly blocked, as Foundry would refuse to
install it part-way through the run: the section names the premium packages to buy first, and how the plan comes to need
each (**Alpha → Beta → Premium Maps**, both **Alpha** and **Beta** are denied until **Premium Maps** is owned), and the drawer marks
a required module that is premium and not owned before you tick the box. The same goes for a newer version of a game
system or module installed, as an update that newly requires premium content: choosing it is refused, the plan stays as
it was, and its panel says why, naming what to buy and the way to buy it. Once you have bought it, using the **Check what I own
again** button in the footer or beside the refusal has EMMA ask Foundry now, rather than at its weekly check, and reads the listings again
with what Foundry says; you can then add the package, or choose the version, again.

The **Manifest URL** field at the top of the section, installs a package from a manifest you give, as Foundry's own Install
dialog can. **+** (or Enter) has EMMA's package catalogue read it, and checks that it is a
manifest of a module. A package in the plan already is refused. One installed already is not planned, as its updates
are offered in the installation tree, but can be installed again from its manifest against EMMA's advice (below), as
a package installed by hand may need (modules not listed on EMMA's catalogue or Foundry's index). Otherwise EMMA looks up the modules
it requires, and checks the version it gives against the plan, as for any other: if the plan can take it, it is added,
at the manifest's URL as its own.

If the plan cannot take it, the section says why, with **Override and add anyway**, in red. That adds it to the plan
against EMMA's advice: it is installed as the manifest gives it, and left out of everything the plan resolves, so it
stops nothing else being planned, nor is anything planned around it. Its row in the plan is red, and says **Added
against EMMA's advice**, and the section says it is in the plan, with a button to take it out again. A package added
this way is kept through a new search, until it is installed, but not through a reload for Foundry VTT's own update.
One installed already is installed again over what is installed, in place of any change the plan makes to it; its row
gives the version installed, and it stays in the plan until a run has installed it.

:::{note} Modules offered on the list

Foundry's listing gives each package's newest version alone, without the modules it requires, and looking up every
listed package's releases would take thousands of requests. So the section filters by what the listing says, and a
package whose newest version does not fit is not offered, even if an older version would.
:::

:::{caution} EMMA is limited to publicly available manifest data

Each installed package's own manifest is read as updates are searched for, as Foundry's updater reads it: the version
it gives now is offered, though Foundry's listing and EMMA's catalogue may not have it yet. For example, an author publishes
by the manifest alone (reusing the same manifest URL). Some packages publish only such a "latest" manifest, such as
`releases/latest/download/module.json` or a file on a branch, that always gives the newest version, and no version
specific manifests. EMMA installs and updates them from that manifest, at the version it gives now. A version the
catalogue saw it give before is installed from it only where Foundry's listing lists the package at that version. Older
versions found from it cannot be installed, as the manifest no longer gives them, so such a package has only the
version installed and the latest to choose between. What its download gives may also change under the same version.
:::

### Recommended modules

A module's manifest may name modules it recommends: modules that work with it, though it runs without them. Each shows
in the module's panel, under **Recommends**, and under the module in the tree, marked **Recommended**, with a checkbox
at its left, **Install _\<recommended\>_ with _\<module\>_**. A module ticked comes into the plan with the module that
recommends it, at the newest version that fits, when that module is added to the plan, or at once if it is in the plan
already; one installed already is left as it is. Its row in the plan says **recommended by _\<module\>_**. It goes with
that module, taken out of the plan, and so it does unticked. The tree's checkbox takes a click; from the keyboard, the
panel's does the same. Both lists are by name. A module installed already is shown ticked, and cannot be unticked,
as it is there whatever is chosen. One ticked that cannot come into the plan with its module, as no version of it fits,
is unticked again, saying why below it, or, in the tree, in its checkbox's tooltip.

A module that is schedulned to be installed (listed in the **Install** section) has the same information in its drawer:
opened, the drawer reads the module's manifest and lists what it **Requires**, which will always be added to the plan
with it. Recommendations are listed too, each with its checkbox. Selecting the **Always install recommendations** option
in the filters ticks every recommendation at first, so that a module added brings them all in; untick one in the drawer
before adding the module to leave it out. A module whose checked recommendation cannot be added (perhaps relying on
unowned premium content or no compatible version is available) is not added either: the section says which, so that it
can be unticked.

(uninstall_module)=
## Uninstalling

The panel of a currently installed game system or module has an **Uninstall** action. **Uninstall _\<title\>_** puts the package in
the plan: its row says **Uninstall**, with nothing to install, and the tree shows **Uninstall** in place of its version.
**Keep _\<title\>_ installed** takes it out again.

:::{danger}

Uninstalling deletes the package from the server, with any data it keeps
there, and cannot be undone; a snapshot keeps a copy.
:::

EMMA refuses an uninstall that would break something it knows of, saying what below the button:

- a game system a world uses;
- a module a recorded world runs, or will need when next run;
- a module another installed module requires, unless the plan uninstalls that one too;
- a package locked in Foundry;
- a package the plan's other choices need, such as a module a newer version chosen requires.

Trying to install a package that requires a package already planned to be uninstalled is blocked, and keeping a module
another uninstall depends on is refused while that uninstall stands.

:::{warning} 

What EMMA cannot know, it warns of without
refusing: a world without a record may run the module, and modules for a game system uninstalled may be left with no
system they run in.
:::

Running a plan uninstalls as Foundry's own **Uninstall** does once confirmed: the server deletes the package. An
uninstall stays in the plan while the package is still installed, as when its step failed.

