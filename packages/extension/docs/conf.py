"""Sphinx configuration for EMMA browser extension: its manifest, mondarth-docs.json, and the Mondarth theme's settings."""

from mondarth_sphinx_theme import configure

configure(globals())

# The set's own settings follow, and override the theme's: an extension, say, `extensions.append('sphinx.ext.autodoc')`.
