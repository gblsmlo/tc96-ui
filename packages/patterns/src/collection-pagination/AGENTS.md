# CollectionPagination

Not a pattern: the controlled page bar (page size, record range, first, previous, next and last page) that every collection with pagination uses. The root barrel re-exports `index.ts`, and the `collection` registry item ships this folder as an area.

## Map

| Folder | Holds |
| --- | --- |
| `components/` | `collection-pagination.tsx` |
| `index.ts` | the barrel |

Import direction: `components/` → `layout-shared/lib/page-range.ts`, `@tc96/primitives/*` and `@tc96/utils`. It never imports `collection`.

## Dependents

- `collection/components/collection-footer.tsx` and the `RecordsPager` fixture of the Storybook.

## Invariants

- Controlled: it keeps no page state. The page-size selector renders only with `pageSizes` and `onPageSizeChange`; the range text only with `total` and `pageSize`.
- Texts default to the vocabulary of the `LocaleProvider`, or the English one; the consumer overrides any of them.
- `busy` disables every control and sets `aria-busy`.

## Styling

Slots: `collection-pagination`, `collection-pagination-page-size`, `collection-pagination-page`.

## Verify

```bash
bun fmt --check packages/patterns/src/collection-pagination && bun lint --no-script packages/patterns/src/collection-pagination
bun run typecheck && bun run lint && bun run public-api:check
```
