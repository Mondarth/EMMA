# EMMA browser extension

The browser extension brings EMMA to Foundry VTT's setup screen: every world on a server, the modules each one runs,
and the plans that keep them working, before any world is launched. EMMA in a world is described in [the module's
documentation](https://docs.mondarth.com/emma/module/latest/).

The [EMMA module](https://docs.mondarth.com/emma/module/latest/) runs inside a world, but some of its work belongs outside any world: seeing every world on a Foundry VTT server at
once, and which modules each one runs, before launching any of them.

See [Help and feedback](https://docs.mondarth.com/emma/module/latest/help.html) for where to ask questions and report problems.

## Why an extension?

Foundry VTT does not provide a way to alter or extend the Setup screen. For
EMMA to be able to plan and execute updates on your Foundry VTT installation it
makes sense for it to appear on the Setup screen where Foundry's own
installation and updates run. The EMMA extension recognises Foundry VTT's Setup
page and will, with your permission, add EMMA to the page when
opened.

:::{important} While EMMA provides you with a lot of control over updating your
installation it ultimately still uses only Foundry's own module install and
update functions. EMMA's plan execution is effectively a series of manual
installs using specific module versions.
:::

```{toctree}
:maxdepth: 2

installing
activating
quickstart
extension
plan
controlling_versions
help
```
