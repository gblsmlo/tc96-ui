# Themes

- Status: In progress
- Plan: [Tokens and foundations](../.specs/tokens-foundations/plan.md)
- Applies: Design system · Foundations · Themes

A theme, or preset, gives every token of [TOKENS.md](TOKENS.md) a value for light and for dark. It adds no token and no rule of its own. tc96-ui ships 54 presets in four kinds:

| Kind | Presets | Built from |
|---|---|---|
| Default | twincan | the tc96 design system: a stone primary over the stone recipe, an off-white page with white cards and a darker sidebar in light, and earthy chart colors; every other preset falls back to it |
| Product | finple, finple-lime, finple-forest, finple-lagoon, finple-ocean, finple-plum | family finance, one tone each: Figtree, the same radius and shadows, red and amber kept for warnings; each defines every token |
| Product | lemind | the Lemind app for law firms: a brown primary in light and a cream one in dark, over softer stone tones that set the sidebar, the page and the card apart in both modes |
| Grays | neutral, slate, stone, zinc | the Tailwind gray of the same name, on the design system core |
| References | 42 presets | tweakcn themes, kept as references |

## Preset

Each preset is a data file in packages/themes/src/presets, typed by ThemePreset in packages/themes/src/schema/theme.ts.

| Field | Holds |
|---|---|
| name, title | the id used in CSS and the label shown in a picker |
| source | tc96 or tweakcn |
| fonts | the Google Fonts families to load |
| typography | font-sans, font-mono, font-heading, letter-spacing |
| other | radius |
| light, dark | the color groups and shadows, per mode |

The order in presets/index.ts is the order of the Storybook toolbar and of the generated CSS.

## Base and fallback

Twincan is the default theme and the base of every other one. It defines every token.

- Its radius is 0.625rem. Every rounded corner is built from that token ([TOKENS.md](TOKENS.md), Tailwind).
- Another preset must define every color group except status and component.
- What a preset leaves out comes from twincan: status, component, destructive-foreground, the surface shadows, typography and other. Seven presets take the twincan radius this way: bold-tech, neutral, notebook, slate, stone, sunset-horizon and zinc.
- resolvePreset, in packages/themes/src/registry/resolve.ts, fills the gaps, so the generated CSS always declares every token.
- A value may use Tailwind's palette or functions, such as `var(--color-neutral-800)` or `--alpha()`. Only the consumer's Tailwind build resolves them; when a preset is applied at runtime, `--alpha()` becomes color-mix.

## Finple tones

The person picks one of six tones; `finple`, the indigo one, is the first. The six are built by one function in packages/themes/src/presets/finple.ts, so only the tone changes: type, radius, shadows and status colors are the same.

An app that lets the person choose loads `@tc96/ui/tokens.css`, which carries every preset, sets `data-theme-preset` on the root element to the picked name, and loads Figtree itself. `tc96 add --theme` installs a single tone.

## Outputs

| Output | Contains | Made by |
|---|---|---|
| presets.css in apps/example, read by Storybook | every preset, scoped by data-theme-preset; twincan also on :root and .dark | `bun run themes:build`; generated, never edited |
| themes/name.css in the consumer | one preset on :root and .dark, with the @theme inline block | `tc96 add --theme <name>` |
| @tc96/ui/tokens.css | every preset, as in presets.css | `bun run ui:build` |
| @tc96/ui/web/styles.css | the default preset, compiled with the components | `bun run ui:build` |
| @tc96/ui/tokens | every preset as a plain object, with the values the CSS carries | `bun run ui:build` |

Scoping by data-theme-preset lets several themes render on the same page. At runtime, applyThemePreset sets that attribute on the root and loads the preset's fonts; themeOptions lists the presets for a picker.

## Contrast

- axe checks every story with the default preset, in light and dark.
- A contrast failure is fixed where the element meets its surface, never by changing a token value. A redesign of the default theme decided by the owner is not such a fix ([ADR 0035](../.specs/adr/0035-twincan-tones.md)).
- Some tweakcn presets fall below WCAG. docs/accessibility.md records each preset's contrast.

The plan replaces this with one kit of components per preset, rendered once in light and dark, that fails any preset below WCAG 2.2 unless the pair is a recorded exception. A decision record will make that change.

## Adding or changing a preset

1. Write packages/themes/src/presets/name.ts with every required color group for both modes, and add it to presets/index.ts.
2. In fonts, list only Google Fonts families that a font stack names first.
3. Run `bun run themes:build`.
4. Check it in Storybook with the theme picker, in light and dark, and record its contrast in docs/accessibility.md, under Temas do exemplo.
5. Run the checks below.

## Verify

```bash
bun run test:themes
bun run themes:check
bun test packages/registry/src/theme.test.ts
bun run lint
bun run typecheck
```

## Reference

[shadcn theming](https://ui.shadcn.com/docs/theming) is the reference for how a theme is declared: CSS variables on :root and .dark, read by Tailwind through @theme inline. tweakcn is the source of the imported presets.
