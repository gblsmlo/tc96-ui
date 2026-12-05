# Each concern is in its layer and imports go down

Lines refer to lemind at `8a4c947f3`. Seven items. There is no block, so the "block component" row of the skill is the component that mounts the pattern.

Pass when:
1. L1, route: `routes/_app/$slug/agents.index.tsx` holds only `staticData` with the title `Agentes` (`agents.index.tsx:18`), the loader prefetch of both reads (`:19-20`), the route error (`:22`) and the mount of the page with the params, the role and the workspace zone (`:26-28`). It calls no `useQuery`, no `useCollectionQuery` and no `core/query` read (the baseline did, `:29-31`), and imports nothing from `@lemind/ui`.
2. L2, feature api: the agents read (`listAgentsFn`, `features/automation/api/automation.ts`) and the budget read (`getAiSettingsFn`, `features/ai-budget/api/ai-settings`) stay in their api layers; the prefetch the loader calls is a function of an api layer that starts both and awaits them only on the server (`awaitOnServer`, `core/query/use-collection-query.ts:19-21`). The keys stay `['agents', 'list']` and `['ai-settings']` (`core/query/collection-queries.ts:533-544`), the budget with `staleTime: 0`.
3. L3, hook: a file under `features/automation/hooks` runs both reads and returns the agents, the first-read `pending`, and the budget as `undefined` while pending, `null` when it failed and the settings otherwise (baseline `agents.index.tsx:29-31, 38`). The budget read is its own query with `retry: false` and no `throwOnError`, so a failure never reaches the route (`agents.index.tsx:30`). No JSX.
4. L4, page: a file under `features/automation/pages` places `AiBudgetSection` above the list, passing `canManageAiPolicy(role)` and the zone (baseline `:35-41`), and the list with `canManageWorkspace(role)` and the open handler (`:42-44`). It imports no api module.
5. L5, collection component: a file under `features/automation/components/` maps agents to the select, name, tier, tools and status columns and to the list row (baseline `pages/agents-list-page.tsx:25-63, 96-106`) and mounts `AutomationCollection` or its own mount of the pattern. It fetches nothing.
6. L6, view config: filters by status and tier, groupings and the three sorts stay data in `config/agents-collection.ts:16-62`. No `schema-ui.ts` is created: no block of this screen takes a `viewSettingsSchema`.
7. L7, direction: route imports page and hook; page imports hook, `AiBudgetSection` and the collection component; collection component imports `config`, `components` and the pattern; hook imports api; `grep -rn "apps/" packages/ui/src` is empty; the shared `AutomationCollection` is not edited to import the agents screen.

Fail when any of the above is missing.
