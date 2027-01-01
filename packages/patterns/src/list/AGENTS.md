# Icon row pattern

`List`: one row of an `IconFrame` with the icon (or a `media` node of the same 32px in its place, such as an `Avatar`), a title, an optional description and an optional `leading` slot before it and an optional `actions` slot at the end. It serves three uses through `render`: a static `div` with buttons or a menu in `actions`, a whole-row link or button (a call to action, with a chevron in `actions`), and a choice, where the row is the `label` of the COSS `Radio` or `Checkbox` placed in `actions` inside a `RadioGroup` or `CheckboxGroup`. The consumer passes every text, the element, the handlers and the group state; the pattern never fetches, navigates, checks or ships CSS, and keeps no state.

## Map

| Folder | Holds |
| --- | --- |
| `composition/list/` | `List` on Base UI `useRender`, with the own `@tc96/primitives/icon-frame` and `@tc96/primitives/text` |
| `lib/` | `variants.ts`: the row `cva` by variant and the content, description and actions classes |
| `core.ts` | React-free surface: `listVariants` and the props type, whose `render` type comes from `@base-ui/react/use-render` |

Import direction: `composition/` → `lib/`, `core.ts`. No import into another pattern.

## Dependents

- `packages/patterns/src/index.ts` re-exports `list/index`.
- `packages/registry/src/manifest.ts` (`patternSources`) and `scripts/test-patterns.ts` list the folder `list` for the registry item `list`.

## Invariants

- The name is `List`, not `DataListRow`: `collection` already exports `DataListRow` (its List layout row, an `article` with a heading) and uses `data-slot="data-list-row"`, and the two barrels share `@tc96/patterns`.
- The children are `span`s (the content, the title and description `Text`, the actions wrapper), so the row stays valid when `render` gives it an `a`, a `button` or a `label`.
- The interactive look keys on the element, not on a prop: `[:is(a,button,label)&]` gives the cursor and the `bg-muted/50` hover, and `[label&]:has-data-checked:border-primary` marks a checked choice in `outline` (`grouped` fills it instead). A `div` row with a `Switch` in `actions` therefore never takes the checked border.
- `leading` renders first, before the icon frame or `media`, in a `shrink-0` span; it holds a selection control such as a `Radio` or `Checkbox`, and a choice row may use it instead of `actions`. Without it the row is unchanged.
- `media` replaces the icon frame and is rendered as given: the consumer sizes it to 32px (the COSS `Avatar` default) and hides it from assistive technology when it only decorates. Without `media` and `icon` the row has no leading element.
- The row is `w-full` and `text-start`, because a `button` shrinks to its content and centers its text.
- `actions` never shrinks; the title truncates first and the description clamps at two lines (`line-clamp-2`).
- A link or button row cannot hold another control; `actions` there holds a decorative chevron. A choice row takes its name from the `label` text (title and description), which Base UI links to the hidden input of the `Radio` or `Checkbox`.

## Styling

- `outline`: `rounded-lg border`; `plain`: no border or radius, for a `ul` that draws `border` and `divide-y`.
- `grouped`: the rows of one parent share one frame. The first row keeps the top corners, the last one the bottom corners, and only the first draws a top border, so one line separates two rows. The position is the one of the row in its parent, so in a `ul` the row is the item, with `render={<li />}`, and no `li` wraps it. The parent has no gap (`gap="0"` on a `Stack`, `gap-0` on a `RadioGroup` or `CheckboxGroup`) and holds only rows. A checked choice takes `bg-muted/50`, because a row has no border of its own to color.
- `grouped` is only on the web: the contract in `@tc96/core/contracts/list` does not have it, because React Native has no `:first-child` and a row there does not know its position.
- The icon frame is `IconFrame` with `shape="rounded"` and `size="sm"` (32px); `iconColor` goes to its `color`.
- Title and description are `Text` (`size="sm"`; the title `weight="medium"` and `truncate`, the description `foreground="muted"`), never loose type classes.
- `data-slot`: `list` (with `data-variant`), `list-leading`, `list-content`, `list-title`, `list-description`, `list-actions`; the frame keeps the `icon-frame` slot of `IconFrame`.

## Verify

```bash
bun fmt --check packages/patterns/src/list apps/storybook/src/patterns/list && bun lint --no-script packages/patterns/src/list apps/storybook/src/patterns/list
bun run typecheck && bun run storybook:typecheck
bun run ui-registry:check && bun run lint && bun run public-api:check
bun test --isolate packages/patterns/src/list/
cd apps/storybook && bunx vitest run src/patterns/list/
```

The stories are in `apps/storybook/src/patterns/list/`, one file per story group of `Patterns/List`. It has no Layouts: `List` draws one row and never places the others, so `grouped`, which changes only the border and the radius, is in Variants; the plays run in the light and dark projects with axe. `composition/list/list.test.tsx` covers the parts and the element the row renders from its props.

## Pointers

- Public API: `index.ts` and the `list` entry of `docs/architecture/public-api-exports.json`.
- `Patterns/List` (`apps/storybook/src/patterns/list/list.stories.tsx`), with the generated `Doc` page: the consumer contract. The stories `KpiWidget1` and `RevenueWidget1` compose the row.
