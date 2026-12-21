# Clement’s recipes

A static cookbook for clementou.com/recipes/. Each recipe lives in `src/recipes/` as a Markdown file. Copy an existing recipe, change the ingredients and steps, and set its display order. The filename becomes its URL.

Run `bun run dev` with Bun 1.3.11 to preview at /recipes/. Run `bun run build` to generate dist/. No packages are required.

## Astro fallback


The original Astro templates, config and `bun.lockb` remain available.
To reproduce that build in a separate checkout, copy `package.astro.json` to
`package.json`, run `bun install --frozen-lockfile`, then `bun run astro build`.
The default Bun build uses none of those packages.
