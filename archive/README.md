# Archive

`old-site/` is the previous akishai.com, exactly as it last stood on `main`
(commit `3ba6b2e`, 2026-12-19) before the Lookout redesign replaced it.

It is kept to be read, not run. Nothing in this folder is built, served,
type-checked or linted: Astro only builds `src/pages`, `tsconfig.json`
excludes `archive`, and its dependencies are not installed. Its paths assume
it sits at a repo root, so it would not run from here anyway.

The same code is also reachable as a runnable checkout at the git tag
`old-site-final`.
