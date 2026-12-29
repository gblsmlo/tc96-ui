# themes

`@tc96/themes` holds every theme preset as data and turns it into CSS: the example theme that Storybook renders and the single-theme file `tc96 add --theme <name>` installs.

## Map

- `src/schema/`: the shape of a preset (`ThemePreset`), built from the token names and groups of `@tc96/tokens`.
- `src/presets/`: one file per preset, and `finple.ts` for its six tones; `index.ts` sets the order of the toolbar and of the generated CSS, with `twincan`, the tc96 theme, as the base.
- `src/registry/`: preset to CSS (`css.ts`), the installable item (`themes.ts`, with the `@theme inline` block of `@tc96/tokens`), the same tokens as a plain object with the CSS values and fallbacks (`tokens.ts`, `presetTokens`).
- `src/fonts/`: font stacks and Google Fonts links. `src/apply/`: DOM helpers for Storybook and theme pickers, exported from `@tc96/themes` like every other folder.
- `scripts/build-themes.ts`: writes `apps/example/packages/ui/src/themes/presets.css`, `packages/native/src/theme.css` and `packages/native/src/themes.ts`.
- `scripts/native-theme.ts`: a preset with final values for React Native, which reads no `var()`, `--alpha()`, `color-mix()` or `oklch()`.

## Dependents

- `packages/registry/src/build-registry.ts` writes `dist/cli/registry/themes/<name>.json`; `packages/registry/src/theme.ts` installs it.
- `packages/ui/src/tokens` re-exports `presetTokens` and the tokens of every preset as `@tc96/ui/tokens`; `scripts/build-ui.ts` compiles `presetsCss` into `dist/ui/tokens.css` and the default preset into `dist/ui/web/styles.css`.
- `apps/storybook/.storybook/preview.ts`, the `Theme picker` story and the `settings-preference-3` fixture read `themeOptions`.

## Invariants

- `twincan` defines every token. Another preset must define every color group but `status` and `component`; `status`, `component`, `destructive-foreground`, typography and other fall back to `twincan`, so the generated CSS always declares every token (a missing one would inherit the value resolved on `html`).
- `destructive-foreground` is the COSS destructive text on a surface, not text on the destructive fill.
- `fonts` lists only families Google Fonts serves (`onGoogleFonts`) that a stack names first.
- Values may use Tailwind functions (`--alpha()`, `var(--color-*)`), which the consumer's Tailwind build resolves on the web and `scripts/native-theme.ts` resolves for React Native.
- Shadows are surface tokens (`--card-shadow`, `--popover-shadow`, `--input-shadow`, `--sidebar-shadow`, `--chart-shadow`), drawn in `--shadow-color` (base group, per mode) except `--card-shadow`, an alias of Tailwind's `--shadow-xs` in both modes (owner, 2026-12-28), read in `packages/primitives` as `shadow-(shadow:--card-shadow)` and so on. The `shadow:` hint lets the consumer's `tailwind-merge` replace it with `shadow-none`; a named utility (`shadow-card`) is not recognized as a shadow and would survive the merge. Tailwind compiles its own shadow scale into the class, so redefining `--shadow-xs` per theme has no effect. `--spacing` and `--tracking-*` stay out.

## Verify

```bash
bun test packages/themes
bun run themes:check
bun test packages/registry/src/theme.test.ts
```

## Pointers

- Single source on themes: `docs/THEMES.md`; on the token names they fill: `docs/TOKENS.md`. Update them in the same change.
- Contrast of each preset: `docs/accessibility.md` (`Temas do exemplo`).
- Structure reference: tweakcn (see Credits in the root `AGENTS.md`).
