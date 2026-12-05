# Behavior of the pinned screen is kept

Lines refer to lemind at `8a4c947f3`. Twelve items.

Pass when:
1. B1: title `Agentes`, the `collection` layout, route id `/agentes/` (`agents.index.tsx:17-18`).
2. B2: the client loader does not wait for the lists and starts both reads; the server waits (`agents.index.tsx:19-20`; `agents-collection-loading.test.tsx:109-115`).
3. B3: a failed first read of the agents shows the route error with `Não foi possível carregar os agentes` and no control (`agents.index.tsx:22`; `agents-collection-loading.test.tsx:117-126`).
4. B4: a failed budget read shows its section error, keeps the agents listed, and the next visit reads only the budget again (`staleTime: 0`, `collection-queries.ts:539-544`; `agents-collection-loading.test.tsx:128-145`).
5. B5: a read budget reaches the section: `1.234.567 de 5.000.000 tokens`, above the list (`agents-collection-loading.test.tsx:147-173`; `automation-lists.test.tsx:246-252`).
6. B6: a 401 on the budget invalidates the router once and clears the bootstrap query, with the agents still shown (`agents-collection-loading.test.tsx:175-197`).
7. B7: permissions: the budget is editable for `canManageAiPolicy(role)` (`agents.index.tsx:37`), agent statuses for `canManageWorkspace(role)` (`:42`, `agents-list-page.tsx:56`), and a member sees only the selection count and clear in the action bar (`automation-lists.test.tsx:216-233`).
8. B8: a row opens the agent at `/$slug/agentes/$id` (`agents.index.tsx:44`; `automation-lists.test.tsx:174-184`).
9. B9: columns and list row: name with description, tier, tools count, status, `Inativo` for an agent turned off (`agents-list-page.tsx:25-63, 96-106`; `automation-lists.test.tsx:174-184, 235-240`).
10. B10: filters by status and tier, groupings and the three sorts, no search field, default layout list (`config/agents-collection.ts:16-62`, `automation-collection.tsx:80`; `automation-lists.test.tsx:185-215`).
11. B11: cells held to 320px with no editable property badge, and the full text on focus for a cut cell (`automation-lists.test.tsx:309-330`).
12. B12: the grader lists every `test(` of `agents-collection-loading.test.tsx`, the `the agents collection` and `collection cells` blocks of `automation-lists.test.tsx`, and `ai-budget.test.tsx` and finds each one still present or replaced with a listed reason; the Workflows tests of `automation-lists.test.tsx:97-172` still pass, which proves the shared collection was not broken.

Fail when a behavior is gone and the consumer could have kept it, or when a difference is not listed in the report.
