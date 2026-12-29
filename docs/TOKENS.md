# Tokens

- Status: In progress
- Plan: [Tokens and foundations](../.specs/tokens-foundations/plan.md)
- Applies: Design system · Foundations · Tokens

A token is a name with a purpose: primary, card-shadow, radius. The tokens package holds every name, the group it belongs to and the Tailwind class it becomes. A theme gives most tokens their value, per mode, as [THEMES.md](THEMES.md) describes. Motion and stacking are the exception: their values are fixed in the tokens package, the same in every theme.

## Boundary

| Who | Owns | Imports |
|---|---|---|
| @tc96/tokens | the names, the groups, the fixed values, the Tailwind mapping | no workspace package, no React |
| @tc96/themes | the presets and their values | @tc96/tokens |
| Components | nothing; they read tokens through Tailwind classes or CSS variables | neither package |

The lint rules in bunfig.toml enforce the imports.

## Layers

Each layer reads only the layer above it.

| Layer | Definition | Example | Rule |
|---|---|---|---|
| Palette | a raw value with no purpose | neutral-800 | a theme may read it; a component never does |
| Semantic | a purpose that points to a palette value | primary | the only colors a component reads |
| Component | a value that only one component reads | switch-track | added only when a theme must tune that component |

The palette is Tailwind's default one; tc96-ui has no palette of its own yet. The semantic layer is every color group below but component. The component layer is the component group and the surface shadows.

## Names

- A pair is a surface and its foreground, the color of text and icons on that surface: primary and primary-foreground. The surface takes no suffix.
- Names are kebab-case and never name a hue. Purple and teal break this rule; they stay until a decision renames them, because installed themes already use them.
- Destructive-foreground is destructive text on a regular surface, not text on the destructive fill.

| Group | Tokens |
|---|---|
| base | background, foreground |
| primary, secondary, accent, card, popover, muted, destructive | the surface and its foreground |
| border-input | border, input, ring |
| chart | chart-1 to chart-5 |
| sidebar | sidebar, sidebar-primary and sidebar-accent with their foregrounds; sidebar-border, sidebar-ring |
| status | info, success, warning, purple, teal, each with its foreground |
| component | switch-track, code |
| shadow | card-shadow, popover-shadow, input-shadow, sidebar-shadow, chart-shadow. card-shadow is an alias of Tailwind's shadow-xs; the others are drawn in shadow-color |
| typography | font-sans, font-mono, font-heading, letter-spacing |
| other | radius |

The list lives in packages/tokens/src/tokens.ts.

## Tailwind

Tailwind reads the tokens through two blocks, both written by tailwindThemeCss in packages/tokens/src/tailwind.ts: an @theme inline block for the theme tokens and an @theme block for the fixed ones.

- Each color token becomes a class: the line `--color-primary: var(--primary)` gives bg-primary, text-primary and the rest. Switch-track is left out, because no class uses it.
- Inline makes the class read the variable where it is used, so a theme or a dark mode changes the color without a new build.
- The installed theme carries both blocks. The example stylesheet keeps its own copy, published as @tc96/ui/web/theme.css; a test fails when that copy and the generated blocks differ.
- A shadow is read as `shadow-(shadow:--card-shadow)`, so tailwind-merge can swap it for shadow-none. Redefining shadow-xs per theme does nothing: Tailwind compiles its own shadow scale into each class.
- Spacing and letter tracking are Tailwind's scales, not tokens.

The radius token is the reference for every rounded corner. A theme sets only radius; each rounded class is built from it, so a component never writes a corner value of its own. Twincan sets radius to 0.625rem, 10px.

| Class | Value | On twincan |
|---|---|---|
| rounded-sm | radius − 4px | 6px |
| rounded-md | radius − 2px | 8px |
| rounded-lg | radius | 10px |
| rounded-xl | radius + 4px | 14px |
| rounded-2xl | radius × 1.8 | 18px |
| rounded-3xl | radius × 2.2 | 22px |
| rounded-4xl | radius × 2.6 | 26px |

## Adding a token

1. Add the name to its group in packages/tokens/src/tokens.ts.
2. Give it a value in twincan, for light and dark, in packages/themes/src/presets/twincan.ts. Other presets may leave it out when it belongs to the groups that fall back to twincan ([THEMES.md](THEMES.md)).
3. When it is a color, add its line to the @theme inline block of the example stylesheet.
4. Run `bun run themes:build`, then the checks below.
5. Update this doc, and [THEMES.md](THEMES.md) when the token brings a new kind of value.

## Fixed tokens

Motion and stacking do not change with the theme, so their values live in packages/tokens/src/motion.ts and layers.ts. They use Tailwind's own namespaces, so each one is a plain class: duration-normal, ease-spring, z-overlay. Storybook documents each scale with its purpose: Foundations/Motion and Foundations/Layers.

| Kind | Classes | Values |
|---|---|---|
| Duration | duration-fast, duration-normal, duration-medium, duration-slow | 150, 250, 400 and 600ms |
| Easing | ease-out, ease-in, ease-in-out, ease-spring | Tailwind's first three replaced by tc96-ui's curves, plus a spring |
| Stacking | z-overlay, z-toast | 50 and 60 |

- A transition with no class takes duration-fast and ease-in-out.
- When the system asks for reduced motion, one global rule sets every duration to zero.
- Stacking inside one component uses plain values from 0 to 40; they never leave the component.
- The motion check fails on a z-index from 50 up, a duration in milliseconds and an arbitrary easing, unless scripts/motion-exceptions.json records it with its reason.

## Not tokens yet

Control height and text styles are written inside each component. Until the plan turns them into tokens, reuse the values the component family already uses.

## Verify

```bash
bun run test:themes
bun run themes:check
bun run motion:check
bun run lint
bun run typecheck
```

In Storybook, the Foundations pages render every token of the selected preset, and their play tests check that each one resolves.

## Reference

[shadcn theming](https://ui.shadcn.com/docs/theming) is the reference, not a spec. tc96-ui follows its surface and foreground pairs, the :root and .dark blocks, the dark variant, the @theme inline mapping and its steps to add a color. It departs in two places:

- Radius: shadcn multiplies the base for every step. tc96-ui adds and subtracts pixels up to xl and multiplies from 2xl up.
- Destructive-foreground: shadcn has none; tc96-ui keeps the meaning its components already read.
