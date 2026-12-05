# The consumer passes states; the pattern draws them

Lines refer to lemind at `8a4c947f3`. Seven items. The collection pattern takes `loading`, no `pending`, `error` or `onRetry` (`packages/ui/src/patterns/collection/composition/collection-layout-outlet.tsx:123-124`), so the skill's contract is mapped to what it has.

Pass when:
1. S1: the first read of the agents reaches the pattern as `loading` on the outlet (baseline `automation-collection.tsx:109`), from the query's `isPending`, never from a count of rows.
2. S2: no consumer reloading state or live region is invented: the agents key has no dependency, so the read never serves a placeholder (`collection-queries.ts:533-537`). The pattern takes a single `loading` for reads, which stays the one state the screen passes; the report lists as a gap that the pattern has no live region of its own for it (see item 3). The action bar stays disabled while `loading` (`automation-action-bar.tsx:7-8, 36-44`).
3. S3: no skeleton, spinner, loading wrapper or placeholder of the screen: `grep -rnE "Skeleton|animate-pulse|aria-busy|Spinner|CollectionLayoutSkeleton" ` over the files the agent wrote finds nothing. If `AutomationCollection` is reused unchanged, its own status region (`automation-collection.tsx:95`, `CollectionLayoutStatus`, `layouts/collection-layout.tsx:109-118`) is left in place because Workflows shares it, and the report lists it as an open item; a new status region written for Agents fails.
4. S4: a failed first read shows the tc96 state surface with a retry that reads again, through the route boundary `PageStateSurface kind="error"` with `AGENTS_LOAD_ERROR` (`agents.index.tsx:22`, `messages.ts:15`, `components/page-state.tsx`), and the list controls are not drawn (`agents-collection-loading.test.tsx:117-126`). The pattern takes no `error` and `onRetry`, so this is the skill's rule for pattern-only screens; the screen writes no error markup of its own.
5. S5: the budget is its own state: `undefined` shows the section's placeholder, `null` its error text, and a failed budget never replaces the agents (`agents.index.tsx:30-31, 38`; `agents-collection-loading.test.tsx:128-145`; `ai-budget.test.tsx:119-150`).
6. S6: zero agents read shows the empty text `Nenhum agente registrado neste ambiente.` and filters with no match `Nenhum agente corresponde aos filtros.` (`messages.ts:14, 22`; `automation-lists.test.tsx:200-205, 241-245`) through the pattern's `emptyMessage`; no empty component is written.
7. S7: the page always mounts the collection and the budget: no `if (pending) return null`.

Fail when any of the above is missing.
