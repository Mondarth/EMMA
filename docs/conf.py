"""Sphinx configuration for EMMA's developer guide: its manifest, mondarth-docs.json, and the Mondarth theme's settings."""

from mondarth_sphinx_theme import configure

configure(globals())

myst_substitutions = {
    'LSP': '{abbr}`LSP (Language Server Protocol)`',
    'HMR': '{abbr}`HMR (Hot Module Reload)`',
}
