# Page pattern

The two page shells of the `Patterns/Page` group: `PageWithSidebar` (a full-height page with a collapsible sidebar beside the main content) and `PageWithoutSidebar` (a full-height page with its content centered in a `Container`). The consumer passes the regions as nodes; the pattern lays them out and never fetches, routes, holds product content or ships CSS. The collapse of the sidebar is the sidebar primitive's, and the pattern keeps no state of its own.

## Map

| Folder | Holds |
| --- | --- |
| `composition/page-with-sidebar/` | `PageWithSidebar` on `SidebarProvider`, `Sidebar`, `SidebarInset`, `SidebarTrigger`, `ScrollArea` and `Stack` |
| `composition/page-without-sidebar/` | `PageWithoutSidebar` on `Container` |
| `components/` | `SidebarPanel`, the landmark and focus guard of the sidebar content; never public |

Import direction: `composition/` → `components/`. Everything else imported is a primitive (`sidebar`, `scroll-area`, `stack`, `container`) and `@tc96/utils`. No import into another pattern or a block.

## Dependents

- `packages/ui/src/patterns/index.ts` re-exports `page/index`.
- `patternSources` in `packages/registry/src/manifest.ts` maps the item `page` to this folder.
- `Templates` are built on these shells (decided 2026-11-30, `docs/architecture/layer-decision-map.md`); none exists yet.

## Invariants

- Collapse, the `Ctrl+B` shortcut, the `sidebar_state` cookie write and the mobile `Sheet` (below the `md` breakpoint of `@tc96/ui/hooks/use-media-query`) come from `@tc96/ui/sidebar`. The pattern forwards `defaultSidebarOpen`, `sidebarOpen` and `onSidebarOpenChange` and reads no cookie.
- `onSidebarOpenChange` is typed to require `sidebarOpen`. `SidebarProvider` treats any `onOpenChange` as control: with the callback and no `open`, the internal state is never updated and the sidebar stops toggling.
- The sidebar collapses off-canvas, never to icons, because the content is the consumer's and has no icon form.
- The `Sidebar` is rendered after the content column when `sidebarSide` is `right`. Its in-flow gap element sits where the `Sidebar` is in the markup, so before the content it would leave the gap on the left.
- The primitive renders no landmark, so `SidebarPanel` wraps the sidebar content in an `aside`. It is `inert` while the sidebar is collapsed on a desktop width, because the off-canvas panel only moves out of view and its links would stay in the tab order. On mobile the `Sheet` mounts the panel only while open.
- Landmarks: one `main` per shell (`SidebarInset` and a `Container` rendered as `main`), and the `header` is a sibling of `main`, so it is the page `banner`. The header bar of `PageWithSidebar` always renders, because it holds the `SidebarTrigger`; the trigger is first on the left and last on the right. Its accessible name is the primitive's English `Toggle Sidebar`.
- `PageWithSidebar` is `h-svh` and scrolls only inside `main`, so the header stays; `PageWithoutSidebar` is `min-h-svh` and scrolls with the document. A `className` is merged last and may replace the height.
- `size` goes to the `Container` of both the header and `main`, so they share one width; `padded` is not exposed.

## Styling

- Layout classes only: no color, border, radius or shadow, so no override exceptions. The look of the regions belongs to the consumer's content and the sidebar primitive.
- The pattern adds no `data-*` attribute; the slots come from the primitives (`sidebar`, `sidebar-inset`, `stack`, `container`).

## Verify

```bash
bunx biome check packages/ui/src/patterns/page apps/storybook/src/patterns/page
bun run typecheck && bun run storybook:typecheck
bun run check:ui-registry && bun run boundaries:check && bun run overrides:check && bun run verify:public-api
bun run test:registry
cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark src/patterns/page
```

The stories are in `apps/storybook/src/patterns/page/`, one file per shell, titled `Patterns/Page/WithSidebar` and `Patterns/Page/WithoutSidebar`. Their plays prove the layout through bounding boxes and the keyboard path through focus, and run axe in both themes. The pattern has no bun tests: it has no React-free code.

## Pointers

- Public API: `index.ts` and the `page` entry of `docs/architecture/public-api-exports.json`.
- Decision: `docs/architecture/layer-decision-map.md`, `Barra lateral do Storybook`.
