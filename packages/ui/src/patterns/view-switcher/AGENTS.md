# ViewSwitcher

Not a pattern: the control that picks the saved view of a collection, usually placed in the `left` slot of a `CollectionToolbar`. `ViewSwitcher` builds the whole popover from a schema and the selected view id; the parts it composes (`ViewSwitcherMenu`, `ViewSwitcherSearch`, `ViewSwitcherItems`, `ViewSwitcherItem`, `ViewSwitcherCreate`) stay public for a switcher that does not follow the schema's shape. The root barrel `packages/ui/src/patterns/index.ts` re-exports `index.ts`, so the registry treats this folder as an area that ships only with the items whose files import it. The package keeps no state of its own beyond the popover's `open` and the search text: `ViewSwitcher` is controlled by `value` (or uncontrolled from `defaultValue`), and the consumer stores the selection and the views and handles the callbacks.

## Map

| Folder | Holds |
| --- | --- |
| `components/` | `view-switcher.tsx`: `ViewSwitcher`, the whole switcher from a schema, the default for a collection, with the internal icon resolver; `view-switcher-menu.tsx`: the popover and every part it composes; `index.ts`: the barrel every block imports, which also re-exports `lib/` and `hooks/` |
| `lib/` | `view-switcher-schema.ts`: React-free types and pure functions of the schema and the selection (`defineViewSwitcher`, `resolveViewSwitcherGroups`, listing, default, restore), tested next to it |
| `hooks/` | `use-view-switcher-state.ts`: `useViewSwitcherState`, the selection in React state |
| `index.ts` | re-exports `components/index.ts` |

Import direction: `components/` → `lib/`, `@tc96/ui/<component>`, `@tc96/ui/lib/vocabulary`, `@tc96/utils`, `@phosphor-icons/react` and React; `hooks/` → `lib/`. It never imports a pattern or the toolbar folder.

## Dependents

- Blocks import `@tc96/ui/patterns/view-switcher/components` (the `components/index.ts` barrel, mapped in `packages/ui/package.json` `exports`), never a component file. The collection, table and data grid switchers (`blocks/data/shared/collection/`, `table/`, `grid/`) render `ViewSwitcher` from their own `*-view-switcher-schema-ui.ts`; the collection one uses groups with and without static views, a group outside the search, per-group actions, the update item and `formatTriggerLabel`. Stories import through `@tc96/ui/patterns`.
- The `collection` registry item ships this folder through `itemAreas` in `packages/registry/src/manifest.ts`.

## Invariants

- The schema is static data, never a handler or a state (it survives `JSON.stringify`), as in View Settings: groups, their static views or none, the named actions each group allows (`rename`, `duplicate`, `delete`, `update`), `defaultView`, `search` and `labels`. Icons are names, resolved from the `icons` prop first, then `propertyIcons` and `viewSettingsIcons` of `@tc96/ui/lib/vocabulary`; an unknown name renders no icon. Counts, the runtime views, loading, `modified`, `pending` and the handlers come through props.
- A group without `views` in the schema is a runtime group: its views come from `views[groupId]` and only it accepts `loading`. With a runtime group the selection is typed `string`; with static groups only, it is the union of their view ids.
- `defineViewSwitcher` throws on no groups, a repeated group id, a view id repeated across groups, an action that is not a named one or is listed twice in a group, a `defaultView` that no static view holds while every group is static, and a `search.minViews` that is not a whole number from 0.
- The search filters every group by label (trimmed, case-insensitive in `locale`, default `pt-BR`) except a group with `searchable: false`, which stays whole, and shows only while the schema has `search` and the views of the searchable groups reach `search.minViews`. A group with no matching view does not render unless it is loading; with no group left, the popover shows `labels.empty`.
- Groups render in schema order with a separator between them; `showLabel` adds a visible, `aria-hidden` heading, since the `fieldset` is already named by the group label.
- Choosing a view calls `onValueChange(id, { group, reason: 'select' })` and closes the popover. The trigger names the selected view (through `formatTriggerLabel` when given) with its icon, or `labels.trigger` when nothing is selected.
- An action shows only when its group lists it and its handler (`onRename`, `onDuplicate`, `onDelete`) is passed, so the consumer hides one by leaving the handler out; a view with no action shown has no options menu. The menu order is fixed: rename, duplicate, then delete after a separator. Choosing an action calls its handler with `(viewId, { group })` and closes the popover. `pending` disables duplicate and update, because each starts a save the consumer has not finished.
- The update item and the create item (only with `onCreate`) share one section after a separator, update first. Update shows while `modified` is true, a view is selected, its group lists `update` and `onUpdate` is passed; choosing it calls `onUpdate(viewId, { group })` and closes the popover.
- `restoreViewSwitcherValue` never throws: a stored id still listed (pass the runtime views once loaded) is kept, anything else gives `defaultViewSwitcherValue` (`defaultView`, else the first static view, else `null`).
- `ViewSwitcherMenu` is a `Popover` (`role="dialog"`), not a menu, because it holds a search field and, in each view, an options button, which a `role="menu"` cannot contain. Its trigger is a COSS `ToolbarButton`, so it must render inside a `CollectionToolbar`.
- A `ViewSwitcherItem` label is a `PopoverClose`; pressing an item in its `options` menu closes the popover through a context `ViewSwitcherMenu` provides, because that menu is a separate Base UI tree.
- A `ViewSwitcherItem` `count` is `aria-hidden` and never joined to the label: the label button is named by the consumer's `aria-label` (`formatCountLabel` in `ViewSwitcher`), or by `label` alone. `0` renders, `undefined` renders nothing. The trigger shows no count: it names the active view only.
- `ViewSwitcherItems` with `loading` renders its children first and then `aria-hidden` skeleton rows, with `aria-busy` on the `fieldset`, so a view already known (the default one) stays selectable while the saved views load.

## Styling

| Attribute | Where | Styled by |
| --- | --- | --- |
| `data-selected` | the selected `ViewSwitcherItem` | consumers and tests |

- `data-slot` names set here: `view-switcher-search`, `view-switcher-items`, `view-switcher-item`, `view-switcher-item-count`, `view-switcher-create`, `view-switcher-group-label`, `view-switcher-empty`, `view-switcher-update`.
- The trigger `variant` is `default` (COSS `Button` `secondary`, the default) or `ghost`; no `cva` here. Colors only from theme tokens.
- `scripts/override-exceptions.json` has no entry for this folder.

## Verify

```bash
bunx biome check packages/ui/src/patterns/view-switcher
bun test packages/ui/src/patterns/view-switcher
bun run typecheck && bun run boundaries:check && bun run overrides:check && bun run public-api:check
cd apps/storybook && bunx vitest run --project=storybook src/patterns/view-switcher
```

Interface tests are `play` functions in `apps/storybook/src/patterns/view-switcher/view-switcher.stories.tsx` (`Patterns/ViewSwitcher`), one story per guarantee and one per non-default trigger `variant`; the `Schema*` stories cover `ViewSwitcher`. The plays check button variants by class name, because `:hover` does not respond to synthetic events. `view-switcher-schema-ui.ts` holds the schema as a consumer writes it, and `view-switcher-layouts.tsx` holds `ComposedViewSwitcher`, the stateful composition on that schema and `useViewSwitcherState` that the Playground, Layouts, Usages and the `CollectionToolbar` stories share. `ViewSwitcherCanvas` puts the story in the `left` slot of a `CollectionToolbar`.

## Pointers

- Public API: `index.ts` and the `parttens` entry of `docs/architecture/public-api-exports.json`.
- The model it follows: `packages/ui/src/patterns/view-settings/AGENTS.md` (`ViewSettingsMenu` from a schema).
- The frame it sits in: `packages/ui/src/patterns/toolbar/AGENTS.md`.
