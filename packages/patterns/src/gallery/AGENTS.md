# Gallery

A grid of cards for one collection, usable alone or mounted by `CollectionLayoutOutlet`. The consumer passes the collection and `renderRecord`. It keeps no state.

## Map

| Folder | Holds |
| --- | --- |
| `components/` | `GalleryView`, the memoized item, the grid classes, the scroll box and the card skeleton, with `gallery-view.test.tsx` |
| `hooks/` | `usePinnedCards`, which measures the grid and fixes the pinned cards |
| `lib/` | `pinnedRows`, where each pinned card stops, with its test |
| `index.ts` | the barrel |

Import direction: `components/` → `hooks/` → `lib/`; `components/` → `layout-shared/lib/skeleton-keys.ts` and `layout-shared/types/`. It never imports another layout.

## Dependents

- `packages/patterns/src/index.ts` re-exports `index.ts`; `collection/composition/collection-layout-outlet.tsx` imports the view by file path and mounts it, so the `collection` registry item ships this folder.
- `scripts/bench/gallery.bench.ts` imports `index.ts`.

## Invariants

- `GalleryView` renders the flat `collection.records` in source order, the pinned ones first, and never groups, sorts or owns card anatomy. The grid has one column, two from `sm` and `columns` from `lg` (3 by default, or 4; `galleryGridClassName`, which the loading fallback of the collection reads too). It never paginates: `pageSize` (3, 6, 9 or 12) only sizes the page the consumer passes, so loading renders that many skeletons and the grid reserves the rows of a full page (`minmax(13rem, auto)`, the card `min-h-52`) at each breakpoint, and a partial last page keeps the height. Each size maps to one complete class string, so the Tailwind scanner sees every class. Loading renders `loadingCount` skeletons (four by default) shaped by `loadingAnatomy` (`media`, `eyebrow`, `action`, `titleLines`, `descriptionLines`, `footer`, `footerSeparator`, `density`, which is the one of `Card`), at the real line heights of the COSS `Card`, and an empty collection renders `emptyMessage` through the COSS `Empty` block.
- The grid sits in its own `ScrollArea` (`GalleryScrollArea`, which the loading fallback of the collection draws too; `flex-1`, bottom fade like the list), so inside a bounded flex column it takes the height left and scrolls there; without it, the grid overflowed `Collection`'s body and the cards ran under the pagination. Unbounded, it grows with its cards.
- The grid keeps 8px of inner space (`p-2`, in `galleryGridClassName`), because its `ScrollArea` clips the shadow and the outer ring of the cards at the edge. `Collection` offsets it, so the cards still line up with the toolbar. The scrollbar takes `mx-px` to fit in that space, beside the cards; `scrollbarGutter` would push the cards 10px in as soon as the grid scrolls.
- A card `getRecordPinned` accepts takes the first cells of the grid, in a `gallery-pinned-card` wrapper, and stays there while the others scroll under it; the cells beside it keep scrolling, so a single pinned card leaves no empty cell (2026-12-29). `usePinnedCards` reads the row tracks of the grid, because a pinned card of the second row stops below the first and the rows follow their content. Only the rows that together cover at most half of the viewport stay (`data-fixed`): pinned cards never hide the rest of the page, and on a phone or in a short box they scroll with the others. The fixed height is the `scroll-padding-top` of the viewport, so a card that takes the focus is not under them.
- A gallery selects nothing: the view draws no selection ring and no card draws a select box (owner, 2026-12-29).
- `GalleryRowSkeleton` wraps the card in an `output` with `aria-busy`, because an `article` cannot be `status`.
- The consumer's renderer runs in a memoized leaf below the stateful component: it re-runs only when its identity or inputs change, so a renderer that reads other state with a stable identity goes stale.

## Styling

| Attribute | Where | Read by |
| --- | --- | --- |
| `data-slot="gallery-view-scroll-area"` | the `ScrollArea` around the grid | tests; not styled |
| `data-slot="gallery-view"` | the `GalleryView` grid, inside the scroll area | consumers and tests; not styled outside the view |
| `data-slot="gallery-pinned-card"` | the wrapper of a pinned card | tests; not styled |
| `data-fixed` | that wrapper, while the card stays in place | the view |
| `data-columns` | the `GalleryView` grid root and the gallery fallback of the collection | tests; not styled |
| `data-page-size` | the `GalleryView` grid root, when `pageSize` is set | tests; not styled |
| `data-density`, `data-description-lines` | the `output` of `GalleryRowSkeleton`, from `loadingAnatomy` | tests; not styled |

- Colors only from theme tokens; the card is the theme's `Card`.

## Verify

```bash
bun fmt --check packages/patterns/src/gallery && bun lint --no-script packages/patterns/src/gallery
bun run typecheck && bun run lint && bun run public-api:check
bun run test:scope gallery
cd apps/storybook && bunx vitest run --project=storybook src/patterns/gallery
bun scripts/bench/gallery.bench.ts --compare scripts/bench/results/gallery.base.json --gate
```

Run the bench when rendering changed: `--gate` exits 1 when a render counter rose or a scenario disappeared; timing only warns. Regenerate the baseline with `--json` on an idle machine and update `README.md` in the same change.

The `Patterns/Gallery` plays (`Behaviors` and `Measures`) read `collection/fixtures/documents.ts`.

## Pointers

- Public API: `index.ts` and the `patterns` entry of `docs/architecture/public-api-exports.json`.
- Section "Gallery: grid controlado para registros" of the architecture doc.
- Decisions: `docs/architecture/tc96-ui.md`; accessibility: `docs/accessibility.md`, sections "Regras" and "Boas práticas".
- The collection outlet that mounts this layout, and the shared code it imports: `packages/patterns/src/collection/AGENTS.md`.
