# Page pattern

`PageFrame` is the main region of a page that sits inside an app shell: optional header and footer around the content, and an optional side panel beside it. It is not the app shell: `AppShell` owns the sidebar, the header bar, the collapse and the `main` landmark. The consumer passes the regions as nodes; the pattern lays them out and never fetches, routes, holds product content or ships CSS, and keeps no state. `SingleShell` is the page of one record, a centered container around `PageFrame`.

## Map

| Folder | Holds |
| --- | --- |
| `components/` | `PageScrollArea`, the scroll of the side panel and of the `SingleShell` body |
| `composition/page-frame/` | `PageFrame`: a CSS grid with optional header and footer around the content, optional side panel |
| `composition/single-shell/` | `SingleShell` on `PageFrame`: header, body and optional sidebar of one record, centered |

Everything imported is a primitive (`scroll-area`) and `@tc96/utils`. No import into another pattern or a block.

## Dependents

- `packages/patterns/src/index.ts` re-exports `page/index`.
- `patternSources` in `packages/registry/src/manifest.ts` maps the item `page` to this folder.
- Blocks import files of this pattern by path; which ones is in `packages/blocks/src/AGENTS.md`, Dependents.
- `SingleShell` is mounted by the pages of the template apps (`apps/saas-crm/src/pages/page-contact`) and by `apps/storybook/src/patterns/page/single-shell.stories.tsx`.
- The pages of the template apps mount `PageFrame` ([docs/TEMPLATES.md](../../../../docs/TEMPLATES.md) § 2). `PageWithSidebar` and `PageWithoutSidebar` were removed on 2026-12-04 (owner): a page shell with its own sidebar overlapped what the app shell does.

## Invariants

- `PageFrame` renders a `div`, never a `main`: the app shell's `SidebarInset` is already the page's `main`, and a second one would break the one-`main` rule. The content region does not scroll (owner, 2026-12-23): it takes the remaining height and passes it on, so a `Collection` inside it scrolls in its own body and its toolbar and pagination stay on screen. A `ScrollArea` around the content would give the collection its full height and move the scroll to the page. Content with no scroll of its own, such as a form, brings a `ScrollArea`. The side panel scrolls through `PageScrollArea` (axe fails a bare `overflow-y-auto` with `scrollable-region-focusable`). The side panel is a `div`, not an `aside`, because a complementary landmark inside `main` is not top-level. Header and footer render only when passed; with only `children` it is the bare content region. The root is at least as tall as its parent (`min-h-full`), so the footer sits at the bottom of the screen when the content is short; mount it in a shell with `padded={false}`.
- The root is a grid, not nested flex rows, so the header can choose its columns: with `headerSpan="content"` it sits above the content column only and the side panel spans the header and content rows from the top. The footer always spans every column. The side panel is 24rem (`w-96`) wide, raised from 18rem by the owner on 2026-12-06 for every consumer, templates included. Row templates list only the regions present, so an absent header or footer leaves no empty gap.

- `PageScrollArea` takes `-mx-2` and its content wrapper `px-2`: the visible content box does not move, and the 8px hover offset of `RecordGroupLink` and `Checklist` rows (`--record-group-hover-offset`, see `record-group/AGENTS.md`) paints inside the viewport. Without it the right 8px overflows the viewport and a horizontal scrollbar appears. The play `Complete Checklist Without Horizontal Scroll` guards it.
- `SingleShell` holds one record and no collection, so its body scrolls through `PageScrollArea`: with `scrollArea={false}` in the shell the header stays on screen, with the shell's default scroll area the whole page scrolls.
- `SingleShell` defaults `headerSpan` to `content`, unlike `PageFrame`, so the sidebar of a record starts at the top.
- The `SingleShell` container is between 72rem and 90rem because 72rem holds the 42rem body, the 24rem sidebar, the gap and the padding.

## Styling

- Layout classes only: no color, border, radius or shadow. The look of the regions belongs to the consumer's content.
- The only `data-slot` the pattern sets outside `PageFrame` is `single-shell`, on the `SingleShell` root.

## Verify

```bash
bun fmt --check packages/patterns/src/page apps/storybook/src/patterns/page && bun lint --no-script packages/patterns/src/page apps/storybook/src/patterns/page
bun run typecheck && bun run storybook:typecheck
bun run ui-registry:check && bun run lint && bun run public-api:check
bun run test:registry
bun test --isolate packages/patterns/src/page
cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark src/patterns/page
```

The stories are in `apps/storybook/src/patterns/page/`, one file per component, titled `Patterns/PageFrame` and `Patterns/SingleShell`. Their plays prove the layout through bounding boxes and run axe in both themes. The bun tests in `test/` cover what `SingleShell` renders from its props.

## Pointers

- Public API: `index.ts` and the `page` entry of `docs/architecture/public-api-exports.json`.
- Decision: `docs/architecture/layer-decision-map.md`, `Barra lateral do Storybook`.
