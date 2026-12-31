# Page pattern

`PageFrame` is the main region of a page that sits inside an app shell: optional header and footer around the content, and an optional side panel beside it. It is not the app shell: `AppShell` owns the sidebar, the header bar, the collapse and the `main` landmark. The consumer passes the regions as nodes; the pattern lays them out and never fetches, routes, holds product content or ships CSS, and keeps no state. `SingleShell` is the page of one record, a centered container around `PageFrame`.

## Map

| Folder | Holds |
| --- | --- |
| `components/` | `PageScrollArea`, the scroll of the side panel and of the `SingleShell` body |
| `composition/page-frame/` | `PageFrame`: a CSS grid with optional header and footer around the content, optional side panel; a column when narrow |
| `composition/page-frame-grid/` | `PageFrameGrid` and `PageFrameGridItem`: six columns for the content of a `PageFrame`, with items of 2, 4 or 6 |
| `composition/single-shell-sections/` | `SingleShellSections`: the groups that close the body of a `SingleShell` (what waits, the activity), 16px apart and 32px under the content (owner, 2026-12-27) |
| `composition/single-shell/` | `SingleShell` on `PageFrame`: header, body and optional sidebar of one record, centered |

Everything imported is a primitive (`scroll-area`) and `@tc96/utils`. No import into another pattern or a block.

## Dependents

- `packages/patterns/src/index.ts` re-exports `page/index`.
- `patternSources` in `packages/registry/src/manifest.ts` maps the item `page` to this folder.
- Blocks import files of this pattern by path; which ones is in `packages/blocks/src/AGENTS.md`, Dependents.
- `SingleShell` is mounted by `apps/storybook/src/patterns/page/single-shell/`.
- `PageWithSidebar` and `PageWithoutSidebar` were removed on 2026-12-04 (owner): a page shell with its own sidebar overlapped what the app shell does.

## Invariants

- `PageFrame` renders a `div`, never a `main`: the app shell's `SidebarInset` is already the page's `main`, and a second one would break the one-`main` rule. The content region does not scroll (owner, 2026-12-23): it takes the remaining height and passes it on, so a `Collection` inside it scrolls in its own body and its toolbar and pagination stay on screen. A `ScrollArea` around the content would give the collection its full height and move the scroll to the page. Content with no scroll of its own, such as a form, brings a `ScrollArea`. The side panel scrolls through `PageScrollArea` (axe fails a bare `overflow-y-auto` with `scrollable-region-focusable`). The side panel is a `div`, not an `aside`, because a complementary landmark inside `main` is not top-level. Header and footer render only when passed; with only `children` it is the bare content region. The root is at least as tall as its parent (`min-h-full`), so the footer sits at the bottom of the screen when the content is short; mount it in a shell with `padded={false}`.
- The layout follows the space for the frame, not the viewport: an outer `div` is the `@container/page-frame`, and from `@4xl/page-frame` (56rem) the panel sits beside the content. 56rem leaves the content at least 31rem beside the 24rem panel. The outer `div` measures the space available, so a small `container` on a wide screen keeps the panel beside the content.
- Below 56rem the regions are one column and `sidebarWhenNarrow` places the panel: `bottom` (default), `top` or `hidden`. In a parent with a fixed height the panel takes at most 40% of the frame and scrolls inside itself, so a long panel never takes the height of a `Collection`; when the whole page scrolls it takes its full height. `hidden` is CSS only: the panel stays mounted and comes back when the frame is wide. `top` moves the panel with `order`, so the keyboard still reaches the content first.
- From 56rem the frame is a grid, not nested flex rows, so the header can choose its columns: with `headerSpan="content"` it sits above the content column only and the side panel spans the header and content rows from the top. The footer always spans every column. The side panel is 24rem (`w-96`) wide, raised from 18rem by the owner on 2026-12-06 for every consumer, templates included. Row templates list only the regions present, so an absent header or footer leaves no empty gap.

- `PageFrameGrid` is the grid of a page of cards, such as a dashboard in 4 and 2 (owner, 2026-12-31). Its last two columns together never go below 24rem, the width of the side panel, so the 2 beside a 4 matches the sidebar of a `SingleShell`; the six are equal from 74rem of frame. It turns into one column at the same 56rem as the frame, whose container it reads, so it only works inside a `PageFrame`. A page that uses it passes no `sidebar`.
- `PageScrollArea` takes `-mx-2` and its content wrapper `px-2`: the visible content box does not move, and the 8px hover offset of `RecordGroupLink` and `Checklist` rows (`--record-group-hover-offset`, see `record-group/AGENTS.md`) paints inside the viewport. Without it the right 8px overflows the viewport and a horizontal scrollbar appears. The play `Complete Checklist Without Horizontal Scroll` guards it.
- `SingleShell` holds one record and no collection, so its body scrolls through `PageScrollArea`: with `scrollArea={false}` in the shell the header stays on screen, with the shell's default scroll area the whole page scrolls.
- `SingleShell` is an `article` named by `aria-label` that takes the height its parent leaves, so an app puts no element around it. It can sit in the `PageFrame` a route draws: its own frame then fills the content of that one, with the same measures. It stacks the children of `sidebar` 8px apart, so a page passes the groups with no wrapper.
- `SingleShell` defaults `headerSpan` to `content`, unlike `PageFrame`, so the sidebar of a record starts at the top. It passes `sidebarWhenNarrow` on to `PageFrame`, which owns the default.
- `SingleShell` keeps 40px (`gap-x-10`, its page padding) between the body and the sidebar, and `PageFrame` keeps 16px (owner, 2026-12-27). A narrower body was measured and rejected: with 1024px of page the body already is below its maximum, so the space stayed at 16px. The gap is the minimum: a page wider than the container minimum leaves more.
- Without `sidebar`, `SingleShell` centers the header, the body and the footer in one column as wide as the body (42rem), so the end of the header stays over the text. The play `Body Takes The Width Of An Absent Sidebar` guards it.
- The `SingleShell` container is between 73.5rem and 90rem because 73.5rem holds the 42rem body, the 24rem sidebar, the gap and the padding.

## Styling

- Layout classes only: no color, border, radius or shadow. The look of the regions belongs to the consumer's content.
- The only `data-slot`s the pattern sets outside `PageFrame` are `single-shell`, on the `SingleShell` root, and `single-shell-sections`.

## Verify

```bash
bun fmt --check packages/patterns/src/page apps/storybook/src/patterns/page && bun lint --no-script packages/patterns/src/page apps/storybook/src/patterns/page
bun run typecheck && bun run storybook:typecheck
bun run ui-registry:check && bun run lint && bun run public-api:check
bun run test:registry
bun test --isolate packages/patterns/src/page
cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark src/patterns/page
```

The stories are in `apps/storybook/src/patterns/page/`, one folder per component, titled `Patterns/Page/PageFrame` and `Patterns/Page/SingleShell`, with one file per story group. The plays are in the hidden `measures.stories.tsx` of each folder: they prove the layout through bounding boxes and run axe in both themes. The bun tests in `test/` cover the regions `PageFrame` and `SingleShell` render from their props.

## Pointers

- Public API: `index.ts` and the `page` entry of `docs/architecture/public-api-exports.json`.
- Decision: `docs/architecture/layer-decision-map.md`, `Barra lateral do Storybook`.
