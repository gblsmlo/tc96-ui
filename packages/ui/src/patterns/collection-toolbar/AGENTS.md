# CollectionToolbar

Not a pattern: the collection toolbar package. The root holds the frame (`CollectionToolbar`, `CollectionToolbarGroup`) with `left`, `center` and `right` slots and a `mode`, the heading parts for the `left` slot (`CollectionToolbarHeading`, `CollectionToolbarTitle`, `CollectionToolbarDescription`), and the internal menu trigger that the controls in its slots share; the two controls that fill the slots live in `view-switcher/` and `view-settings/`, each with its own `AGENTS.md`. The root barrel `packages/ui/src/patterns/index.ts` re-exports `index.ts`, which re-exports both subfolders, so the registry treats the whole package as one area that ships only with the items whose files import it. The frame keeps no state: the consumer passes `mode` and the slots.

## Map

| Folder | Holds |
| --- | --- |
| `components/` | `collection-toolbar.tsx`; `collection-toolbar-heading.tsx`, the heading parts; `collection-toolbar-menu-trigger.tsx`, the ghost `ToolbarButton` that opens a menu, internal and not exported; and `collection-toolbar.test.ts`, the bun check of the root barrel's toolbar surface |
| `view-switcher/` | `ViewSwitcher` and its parts; see `view-switcher/AGENTS.md` |
| `view-settings/` | `ViewSettings`, `ViewSettingsMenu` and their parts; see `view-settings/AGENTS.md` |
| `index.ts` | the barrel of the package: the frame, then `view-settings/index.ts` and `view-switcher/index.ts` |

Import direction: `components/` → `@tc96/ui/<component>`, `@tc96/utils` and React only; `collection-toolbar.test.ts` imports the root barrel `../../index`. `view-settings/` imports `components/collection-toolbar-menu-trigger`; `components/` never imports a subfolder, and the package never imports a pattern.

## Dependents

- `blocks/data/shared/collection/data-collection-toolbar.tsx` imports `components/collection-toolbar` and `components/collection-toolbar-heading` by path; stories import through `@tc96/ui/patterns`.
- `collection/shared/components/collection-presets-menu.tsx` imports `components/collection-toolbar-menu-trigger` by path.
- `collection-view/components/` and `collection-view/lib/` import the frame, `view-switcher/` and `view-settings/` by path; `record-group/` and `activity/` import `view-settings/` by path (see `view-settings/AGENTS.md`). Since the area is the whole package, an item that imports one file of `view-settings/` also receives the package barrel and, through it, `view-switcher/`.
- The `collection` registry item ships the package through `itemAreas` in `packages/registry/src/manifest.ts`, and `build-registry.ts` fails when an area the aggregate exports ships with no item.

## Invariants

- `CollectionToolbar` is only the frame: no heading, no `children`. The `left` slot holds either the heading parts or the view switcher, never both (decided 2026-11-24).
- `CollectionToolbarTitle` is an `h2` and `CollectionToolbarDescription` a muted `p`, both truncated on one line; the description returns `null` for `null`, `undefined` or `''`, so a block passes a description that may be missing without its own condition.
- `mode` defaults to `plain`, which strips the COSS frame with `rounded-none border-0 bg-transparent p-0`; `default` keeps it. Height is `min-h-9 md:min-h-10`, not fixed, so a two-line `left` grows the bar. `aria-label` defaults to `Controles da coleção`.
- `left`, `center` and `right` are destructured so they never reach the DOM. Without `center` the right group carries `ms-auto`; with it, both sides become `flex-1 basis-0` (an `aria-hidden` spacer stands in for a missing side) so the center group sits at the toolbar's midpoint whatever the side widths.
- `collection-toolbar-menu-trigger.tsx` renders a Base UI `ToolbarButton`, so every control built on it (`ViewSettings`, `PresetsMenu`) must render inside a `CollectionToolbar`.
- `components/collection-toolbar.test.ts` pins the root barrel's toolbar surface: `ViewSettings`, `ViewSettingsSection`, `PresetsMenu` and `Action` must exist, and `SavedViewsMenu`, `FilterMenu` and `SettingsMenu` must not.

## Styling

| Attribute | Where | Styled by |
| --- | --- | --- |
| `data-mode="default\|plain"` | the toolbar root | consumers; the component picks its classes from the `mode` prop, and `apps/storybook/src/patterns/collection-toolbar/collection-toolbar.stories.tsx` and the table and data grid block plays assert it |

- `data-slot` names set here: `collection-toolbar-heading`, `collection-toolbar-title`, `collection-toolbar-description`. `toolbar` and `toolbar-group` come from COSS.
- No `cva` variants: the only design axis is the `mode` conditional inside `CollectionToolbar`, and every class is a complete string. Colors only from theme tokens.
- `scripts/override-exceptions.json` has no entry for this folder.

## Verify

```bash
bun test --isolate packages/ui/src/patterns/collection-toolbar
bunx biome check packages/ui/src/patterns/collection-toolbar apps/storybook/src/patterns/collection-toolbar
bun run typecheck && bun run boundaries:check && bun run overrides:check && bun run public-api:check
cd apps/storybook && bunx vitest run --project=storybook src/patterns/collection-toolbar
```

The story folder mirrors the package: `apps/storybook/src/patterns/collection-toolbar/` holds the frame's files, each named `collection-toolbar-<role>` (`canvas`, `controls`, `variants`, `layouts`, `usages`), and `view-switcher/` and `view-settings/` hold theirs with their own prefix. Only `collection-toolbar.stories.tsx` (`Patterns/CollectionToolbar`) has a `Doc` page, and its `subcomponents` list the parts of the frame, of the view switcher and of the view settings (owner, 2026-12-11); `Patterns/CollectionToolbar/Layouts`, `Patterns/CollectionToolbar/ViewSwitcher` and `Patterns/CollectionToolbar/ViewSettings` set `tags: ['!autodocs']`. Interface tests are `play` functions in the four story files; `PresetsMenu` and `Action` are tested in the frame's file, inside the bar. `layouts/layouts.stories.tsx` (`Patterns/CollectionToolbar/Layouts`, no `Doc`) groups the filled layouts: `With View Menu`, `With Search`, `With Heading` and `With Menus Navigations` (owner, 2026-12-11); the root keeps only `Default` and the test-only stories. The slot arrangements drawn with anatomy placeholders in `collection-toolbar-layouts.tsx` have no stories of their own and render only in test-only stories. What fills the slots lives in `collection-toolbar-usages.tsx`. The Playground picks the content of each slot with a select, and `ComposedToolbar` builds the view switcher and the view settings from the compositions in `view-switcher/` and `view-settings/`. The frame's only bun test is `components/collection-toolbar.test.ts`, which renders nothing. Stories run axe with `test: 'error'`. The layout wrapper is the `CollectionToolbarCanvas` decorator, `w-full max-w-6xl p-6`.

## Pointers

- Public API: `index.ts` and the `parttens` entry of `docs/architecture/public-api-exports.json`.
- Decisions: `docs/architecture/tc96-ui.md`, sections "ActionBar, Pagination e Toolbar: uma pasta por componente da sidebar" and "CollectionToolbar: um pacote com o seletor e a exibição".
