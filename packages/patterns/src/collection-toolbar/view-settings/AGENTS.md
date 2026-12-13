# ViewSettings

Not a pattern: the display settings of a collection in one menu (`ViewSettings`, `ViewSettingsSection`) and the parts that organize its fields (`ViewSettingsSubmenu`, `ViewSettingsFieldSection`, `ViewSettingsShowAllFields`), usually placed in the `right` slot of a `CollectionToolbar`. Part of the `collection-toolbar` package: `../index.ts` re-exports this folder's `index.ts`, and the root barrel `packages/ui/src/patterns/index.ts` re-exports the package, which the registry treats as one area that ships only with the items whose files import it. The package keeps no state of its own: `ViewSettingsMenu` is controlled by `value` (or uncontrolled from `defaultValue`), and the consumer stores the value and handles the callbacks.

## Map

| Folder | Holds |
| --- | --- |
| `components/` | `view-settings-menu.tsx`: `ViewSettingsMenu`, the whole display menu from a schema and one value, the default for a collection; `view-settings.tsx`: the popover, its layout tabs, the footer and the section; `view-settings-submenu.tsx`, `view-settings-field-section.tsx`, `view-settings-show-all-fields.tsx`: the field organization; `view-settings-filter-section.tsx`: one multi-choice submenu per property; `view-settings-multi-submenu.tsx` and `view-settings-loading-rows.tsx`: internal pieces the menu and the filter section share; `view-settings-icons.tsx`: internal resolver of icon names and appearances; `view-settings-menu-button.tsx` and `view-settings-radio-menu.tsx`: the icon-trigger menu and its single-choice variant, for a toolbar with one menu per setting; `index.ts`: the barrel every block imports, which also re-exports `lib/` and `hooks/` |
| `lib/` | `view-settings-schema.ts`: React-free types and pure functions of the schema and the value (`defineViewSettings`, `resolveViewSettingsLayout`, counting, clearing, reset, snapshot, restore), tested next to it |
| `hooks/` | `use-view-settings-state.ts`: `useViewSettingsState`, the value in React state |
| `index.ts` | re-exports `components/index.ts` |

Import direction: `components/` → `lib/`, `@tc96/primitives/<component>`, `@tc96/primitives/lib/vocabulary`, `@tc96/utils`, `@phosphor-icons/react`, React and `../../components/collection-toolbar-menu-trigger`. It never imports a pattern.

## Dependents

- Blocks import `@tc96/patterns/collection-toolbar/view-settings/components` (the `components/index.ts` barrel, mapped in `packages/ui/package.json` `exports`), never a component file; `Tasks` puts its view settings in one `ViewSettings` with `ViewSettingsSubmenu` and `ViewSettingsFieldSection`, `ViewSettings5` builds its toolbar on `ViewSettingsMenuButton` and `ViewSettingsRadioMenu`, and `ViewSettings1` to `ViewSettings4` on `ViewSettingsFilterSection`.
- `record-group/composition/record-group-filter/record-group-filter.tsx` renders `ViewSettingsFilterSection` and `ViewSettingsSubmenu` by file path (not through the barrel), and `record-group/core.ts` types its props from them, so `RecordGroupFilter` is the same popover as `ViewSettings`; renaming or moving either file, or changing `ViewSettingsFilter`, `ViewSettingsFilterValues` or `ViewSettingsOption`, breaks the record group filter, the checklist filter and the record group blocks. The `record-group` registry item ships both files and `view-settings.tsx`, which `ViewSettingsFilterSection` imports for its section.
- The `collection` entry of `docs/architecture/public-api-exports.json` no longer lists `ViewSettings*`; the root `parttens` entry does.
- The `collection` registry item ships this folder with the `collection-toolbar` area, through `itemAreas` in `packages/registry/src/manifest.ts`.

## Invariants

- `ViewSettingsMenu` is the default: a consumer builds its display menu with it and keeps no menu component of its own. It renders `resolveViewSettingsLayout` for the current `mode`, so the layout decides sections, items, options and fields; a section without renderable items and a fields group without fields do not render, and a `single` or `multi` item with neither static nor runtime options does not render (unless `loading`). `ViewSettings` with children stays for a menu that does not follow this shape.
- The value is one object: with `modes`, `mode` plus `layouts[mode]` per layout; switching tabs changes only `mode` and keeps every layout's values, including those the layout hides. The old props `sections`, `fields`, `modes`, `mode`, `onModeChange` and `defineViewSettingsSubmenu` no longer exist.
- The footer is computed by the package: the trigger count is `countActiveFilters`; "Limpar filtros" shows only when some item has `countsAsFilter`; "Redefinir" resets only the current layout and keeps the tab (`reason: 'reset'`); "Salvar preferência" shows only with `onSavePreference` and receives `snapshotViewSettings`. `isViewSettingsModified` ignores `mode` and disables both reset and save, so switching tabs alone is not a change. `modifiedOutside` enables both for a setting the consumer keeps outside the menu (the `Collection` footer page size); "Redefinir" still resets only the menu value, and the consumer resets its own setting on `reason: 'reset'`.
- `onValueChange` receives the whole next value and `details`: `id` is the item id for `item`, `'mode'` for `mode`, the fields group id for field toggles and `showAll`, absent for `clear` and `reset`. `toggle`, `multi` and field rows keep the menu open.
- Icon names in the schema resolve from the `icons` prop first, then `viewSettingsIcons` and `propertyIcons` of `@tc96/primitives/lib/vocabulary`; an unknown name renders no icon. `appearance` draws `PropertyMetaIcon` from `statusAppearance` or `priorityAppearance`.
- `value` and `defaultValue` together, or a switch between controlled and uncontrolled, warn in development.
- The trigger is the toolbar's menu trigger, a ghost `ToolbarButton`, so `ViewSettings` must render inside a `CollectionToolbar`.
- The layout tabs render only with two modes or more. Up to three sit in one row (`data-layout="inline"`), four or more stack the icon above the label (`data-layout="stacked"`); `modeLayout` overrides that choice and leaves the popup width to the count; the popup is `w-80` (320px) up to three tabs and `w-96` from four, so a submenu trigger fits its label and current value (`Responsável`, `Sem responsável`) with room between them.
- `ViewSettingsSubmenu` shows the label of the current option after its own label, and the option's icon in place of its own when the option has one, so the trigger reads the state without opening it. Without `value` no option is checked.
- With `all`, the submenu opens with its own label and the "all" option in a group of its own, a separator, then the options, as the filter submenus of the Playground; "all" is checked and named in the trigger while `value` is `undefined`, and choosing it calls `all.onSelect` instead of `onValueChange`, so `onValueChange` keeps receiving only option values.
- `ViewSettingsFieldSection` renders nothing for an empty list and shows the field count in its label; each row is a switch with `closeOnClick={false}`, so the menu stays open while fields are toggled.
- `ViewSettingsShowAllFields` keeps the menu open and stays disabled while `hiddenCount` is zero.
- The footer renders the clear item only with `onClearFilters`, and it stays disabled while `activeFilterCount` is zero; the reset item renders only with `onReset` and is disabled by `resetDisabled`; the save item renders only with `onSavePreference`. The order is clear, reset, save: clear and reset go back to a starting point, save moves forward from it. Clear and reset keep the menu open, so the result shows in the sections; save closes it.
- The trigger text is `formatTriggerLabel(label, activeFilterCount)` (default `label (count)`) only when the count is above zero, so a consumer in another language passes the function instead of a concatenated string.

## Styling

| Attribute | Where | Styled by |
| --- | --- | --- |
| `data-slot="view-settings-mode-tab"`, `data-layout="inline\|stacked"` | each layout tab | the component, and the plays in `apps/storybook/src/patterns/collection-toolbar/view-settings/view-settings.stories.tsx` |
| `data-checked` | the active tab (Base UI) | the component: `background` with a shadow, `input` in dark |
| `data-slot="view-settings-current-value"` | the current value in a `ViewSettingsSubmenu` trigger | the component: `muted-foreground`, end-aligned |
| `data-slot="view-settings-field-count"`, `data-field` | the count in a field section label, each field row | the plays |

- No `cva`: the arrangement is a conditional on the mode count, and every class is a complete string. Colors only from theme tokens.
- `scripts/override-exceptions.json` has no entry for this folder.

## Verify

```bash
bunx biome check packages/ui/src/patterns/collection-toolbar/view-settings
bun run typecheck && bun run boundaries:check && bun run overrides:check && bun run public-api:check
cd apps/storybook && bunx vitest run --project=storybook src/patterns/collection-toolbar/view-settings
```

`ViewSettingsFilterSection` and `ViewSettingsSubmenu` keep path and exports (the record group imports them by path); `ViewSettingsSubmenu` gained an optional `loading`.

Interface tests are `play` functions in `apps/storybook/src/patterns/collection-toolbar/view-settings/view-settings.stories.tsx` (`Patterns/CollectionToolbar/ViewSettings`). `view-settings-layouts.tsx` holds `PropertySubmenusLayout`, the one full menu every display story renders (tabs, Organizado por, Filtrado por, one Exibir group with every field and its switch, footer; `Default` is this menu), also used by the `CollectionToolbar` stories. `view-settings-data.tsx` holds the modes, filters and fields. `ViewSettingsCanvas` puts the story in the `right` slot of a `CollectionToolbar`. `FilterRadioSubmenu`, an item for the sections, stays in `collection/shared/` and on the `Patterns/Collection` pages.

## Pointers

- Public API: `index.ts` and the `parttens` entry of `docs/architecture/public-api-exports.json`.
- The frame it sits in: `packages/ui/src/patterns/collection-toolbar/AGENTS.md`.
