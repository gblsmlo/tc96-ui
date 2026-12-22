# tokens

`@tc96/tokens` is the token contract: which tokens exist, the groups they belong to and how they become Tailwind utilities. The values of theme tokens, per preset and mode, are `@tc96/themes`; only motion and stacking keep fixed values here.

## Map

- `src/tokens.ts`: the token names. Colors in groups (primary, secondary, accent, base, card, popover, muted, destructive, border-input, chart, sidebar, status, component), one shadow token per surface (card, popover, border-input, sidebar, chart), typography and other.
- `src/motion.ts`, `src/layers.ts`: the fixed durations, easings and z-index values.
- `src/tailwind.ts`: the `@theme inline` block that maps each color token to `--color-<token>` and derives the radius scale from `--radius`; the `@theme` block of the fixed tokens and the reduced motion rule.

## Dependents

- `packages/themes`: `ThemePreset` is typed by these groups, and `themeRegistryItem` writes `tailwindThemeCss()` into the installed theme.
- `apps/storybook/src/foundations/`: Colors reads `colorGroups`; Motion and Layers read `durations`, `easings` and `layers`.
- `scripts/check-motion.ts`: fails a component that writes its own duration, easing or overlay z-index.
- `@tc96/ui` bundles it through `@tc96/themes` (`bundledPackages` in `scripts/ui-package.ts`).

## Invariants

- Imports no other workspace package and no React (`bun run lint`, `bunfig.toml`). `@tc96/themes` imports it; never the reverse.
- A token added here is required in `twincan`; which ones the other presets may leave out is `docs/THEMES.md`, Base and fallback.

## Pointers

- Single source on tokens: `docs/TOKENS.md`; on the values themes give them: `docs/THEMES.md`. Update them in the same change.

## Verify

```bash
bun run test:themes
bun run motion:check
bun run lint
bun run typecheck
```
