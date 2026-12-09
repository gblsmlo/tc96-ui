# States of a screen

The tc96 UI draws every state. The consumer reads the data and passes the state as props. Nothing in the consumer decides how loading, empty or error looks.

## The contract

The data blocks take the same state props (`DataCollectionLoadProps`). There is one state for reads, `pending`; there is no `reloading` prop:

| Prop | Meaning | What the block does |
| --- | --- | --- |
| `pending` | Data is being read | No records: its skeleton, announced as busy. Records on screen: keeps them, dimmed and `aria-busy`, disables bulk actions, and announces its loading label in its own live region (`data-slot="collection-layout-reloading-status"`) |
| `error` with `onRetry` | The read failed and there is nothing to show | Shows its error surface; retry calls `onRetry` |
| none of these, zero records | Data was read and is empty | Shows its own empty state |

- A screen built from patterns that take no `error` and `onRetry` shows its read error at the route's error boundary, with the tc96 `StateSurface` and a retry that reads again; the consumer draws no error markup.
- The hook of a block that takes `error` and `onRetry` returns `error`; it never throws the read error to the route.
- The page-level first-use screen (nothing was ever created) is a consumer route decision, made from the data; see the page example in [layers.md](layers.md).
- A screen that must not show stale rows (for example a calendar window) passes empty records while `pending`; that is the consumer's call, and the block then draws its skeleton.
- Never build your own reloading or live-region component, and never derive a second flag from `pending` and a record count: pass `pending` and let the block decide.

## With TanStack Query

An example; map the same meanings with the consumer's own library.

| Prop | Value |
| --- | --- |
| `pending` | `isPending \|\| isPlaceholderData`, with `placeholderData: keepPreviousData` on the query so the rows stay |
| `error` | `isError && data === undefined` |
| `onRetry` | `refetch` |

`isError && data === undefined` keeps a failed background read from replacing data that is still valid.

## Tests: one per state

Write them in the consumer's own test setup, with the data layer controlled by the test (a mocked client or a mocked network). Assert what a user sees.

| State | Arrange | Assert |
| --- | --- | --- |
| First load | The read never resolves | The skeleton is shown (busy region by its accessible name) and no row |
| Reloading | Resolve once, then change the search or page and hold the second read | The first rows are still on screen and busy, the block's own live region announces its loading label, bulk actions are disabled |
| Error and retry | The read rejects, then resolves on the second call | The error surface is shown; activating retry reads again and the rows appear |
| Empty | The read resolves with zero records | The block's empty state is shown, not the skeleton |

The first-use page has its own test at the page: zero records with no filter shows it; zero records with a search does not.

## Anti-patterns

| Do not | Do instead |
| --- | --- |
| A skeleton, spinner or loading wrapper written in the consumer | Pass `pending`; the block draws its skeleton |
| Your own reloading flag or live region (`reloading = pending && records.length > 0`) | Pass `pending` (`isPending \|\| isPlaceholderData`); the block decides skeleton or dimmed rows and announces it |
| Fetching inside a page or a block | The hook runs the read; the page and the block receive its result |
| A page importing the api layer | The page calls the hook; the hook calls the api layer |
| Editing a copied block to add a feature | Keep the closest thing the block offers and report the gap for tc96-ui |
| A status or live region of the consumer's own for loading | The block already announces busy; add nothing |
| Hiding the table with `if (pending) return null` | Always mount the block and pass the states |
| A hook with `throwOnError` (or a shared hook that throws when there is no data) behind a block that takes `error` and `onRetry` | Return `error: isError && data === undefined` and `retry: refetch` from the hook; the block shows its error surface |
| `error: isError` while data is on screen | `isError && data === undefined`, so valid data is not replaced |
