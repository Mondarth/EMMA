# Working with EMMA

Click on the EMMA button to open EMMA. The default window shows two panels side-by-side: the installation tree to the
left and the details panels to the right showing more information for the item currently selected in the installation
tree.

:::{important} EMMA protects and serves

EMMA only changes your installation when you explicitly choose to run the plan and then confirm the full planned
sequence. Until then everything you do in EMMA is about researching and planning changes.
:::

## Window layout

The handle between the [installation tree](installation_tree.md) and the [details panel](details_panel.md), and the one
above the [plan panel](plan.md), resize them, by dragging or from the keyboard: the arrow keys move a handle, and Home
and End to its limits. Each panel keeps its share as the window is resized, and the browser remembers the sizes. The
window opens where it was last left, at the size it was left; the update plan, which shows only while it has changes,
opens at the height it last had. Foundry keeps the window on the screen, so one left off a larger screen opens on it.

## First version load (as EMMA is opening)

EMMA finds versions in EMMA's package catalogue, in one request: it holds every release of Foundry's listed
packages and of those it is asked for, with the Foundry VTT versions each works with, and checks each package's own
manifest about every hour, so it knows a version published by the manifest alone. A package it does not hold yet,
such as one installed from a manifest only, it fetches by the manifest URL EMMA sends, to give it next time. Until you
sign in (see [signing in](#connect)), or while your subscription has ended, EMMA does not ask
the catalogue, and its footer says what to do. When the catalogue cannot be reached, or in a development build
without one, EMMA knows only what is installed, offers no updates, and its footer says **Catalogue unreachable**;
**Refresh** tries again.

The footer says how fresh the catalogue's versions are: as of when the installed packages' own manifests were last
checked, the oldest of them. A version published since by a manifest alone is not known yet. **Check live** has the
catalogue read each installed package's own manifest now, then looks again: a check takes a few seconds per package,
and the catalogue checks a package at most once every five minutes, however often it is asked. A package the
catalogue does not hold yet, it fetches, and the footer says how many it is fetching; EMMA looks again once, by
itself, when the catalogue says they may be found.

## Premium packages

Which premium packages you own, EMMA asks Foundry once a week, and keeps in your browser between. **Check what I own
again**, in the footer beside **Read again**, has it ask Foundry now, as after buying one, and reads the Install
listings again with what Foundry says; it is also offered beside every refusal for premium content you do not own.

(limitations)=
## Limitations

- A plan may fail part-way, as Foundry may refuse an install EMMA could not foresee. Back up your worlds before running
  one.
- EMMA disables Foundry's package buttons only in a browser where the extension is installed and has opened EMMA. It
  cannot stop installs from other browsers.
