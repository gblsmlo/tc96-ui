# Layers of a consumer screen

Each layer has one responsibility. A layer imports only from the layers below it. The names below are the default layout of a tc96-mono consumer (`apps/<app>/src`); when the consumer already has another layout, keep it and map the same responsibilities onto it.

## Layer table

| Layer | Folder | Owns | Never |
| --- | --- | --- | --- |
| Layout route (template level) | `routes/_app.tsx` | `AppShell`, mounted once around the framed pages; active item and breadcrumb read from the route | importing a page; page data |
| Route | `routes/_app/<screen>.tsx` | URL search params, loader dependencies, prefetch, mounting the page, the error boundary | markup beyond mounting the page; calling the HTTP client |
| Page | `features/<f>/pages/` | `SingleShell` or `PageFrame`, which blocks go where, what one block opens in another, the first-use empty page | `AppShell`; fetching; importing the api layer; mapping data |
| Block component | `features/<f>/components/<block>/<block>.tsx` | Maps domain data and callbacks to the block's props, and passes the states | fetching; its own loading, empty or error markup |
| Schema | `features/<f>/components/<block>/schema-ui.ts` | The block's view settings schema, as data | JSX; logic |
| Hook | `features/<f>/hooks/` | Runs the queries, returns data with `pending`, `error` and catalog loading flags | JSX |
| Api | `features/<f>/api/` | The HTTP call, the wire to domain mapping, query options with their key | React; JSX |
| tc96 UI | `@tc96/ui` and the consumer's blocks package | Blocks, then patterns, then ui components, then utils: every visual decision | importing from `apps/*`; being edited by the consumer |

## Dependency diagram

```text
layout route ----------------> tc96 UI: AppShell
  |  renders
  v
route
  |  mounts
  v
page ------------------------> tc96 UI: SingleShell or PageFrame, blocks
  |  uses hook, mounts block components
  v
hook   block component ------> tc96 UI: block props, default schema
  |         ^  uses schema-ui
  v         |
api         schema-ui
  |
  v
HTTP / RPC client

tc96 UI: blocks -> patterns -> ui components -> utils   (imports nothing from apps)
```

The page calls the hook and passes data down to block components; a block component receives props and never calls the hook. The page never imports the api layer: the writes (create, rename, mark), the reads behind a preview and the pagination are hooks the page calls. The page may add a `role="alert"` for a failed action and the first-use empty page, and nothing else of its own.

## Folder tree

```text
apps/<app>/src/
  routes/
    _app.tsx                         layout route: AppShell, once
    _app/
      clients.tsx                    route: search params, prefetch, error boundary
  features/clients/
    api/
      clients.ts                     fetch and wire -> domain mapping, query options
    hooks/
      use-clients.ts                 queries and states, no JSX
    pages/
      page-clients.tsx               PageFrame + blocks, first-use page
    components/
      clients-table/
        clients-table.tsx            domain data -> block props, states
        schema-ui.ts                 view settings schema, data only
packages/blocks/src/                 tc96 copy: blocks (ui and patterns come from @tc96/ui)
```

## Examples

These are examples. They use TanStack Query and Router, which the reference consumer uses; write the same responsibilities with the consumer's own data library and router.

### Api: fetch, mapping and query options

```ts
// features/clients/api/clients.ts
export type ClientsDeps = { search: string; page: number }

const toClient = (wire: WireClient): Client => ({
  id: wire.id,
  name: wire.display_name,
  status: wire.status,
})

export async function fetchClients({ search, page }: ClientsDeps) {
  const response = await http.get('/clients', { query: { search, page } })
  return response.data.map(toClient)
}

export const clientsQuery = (deps: ClientsDeps) =>
  queryOptions({
    queryKey: ['clients', deps],
    queryFn: () => fetchClients(deps),
    placeholderData: keepPreviousData,
  })
```

The key holds every dependency, so a change of search or page is a new read. `keepPreviousData` keeps the rows on screen while `pending` is true; a screen that must not show stale data leaves it out.

### Hook: data and states, no JSX

```ts
// features/clients/hooks/use-clients.ts
export function useClients(deps: ClientsDeps) {
  const clients = useQuery(clientsQuery(deps))
  const statuses = useQuery(clientStatusesQuery())

  return {
    clients: clients.data ?? [],
    pending: clients.isPending || clients.isPlaceholderData,
    error: clients.isError && clients.data === undefined,
    retry: () => clients.refetch(),
    statusesPending: statuses.isPending,
  }
}
```

### Block component: mapping plus states

```tsx
// features/clients/components/clients-table/clients-table.tsx
export function ClientsTable({ state, onOpen }: ClientsTableProps) {
  return (
    <DataClientsTable
      clients={state.clients.map(toBlockRow)}
      error={state.error}
      onOpen={onOpen}
      onRetry={state.retry}
      pending={state.pending}
      viewSettingsSchema={viewSettingsSchema}
    />
  )
}
```

`DataClientsTable` stands for the block you installed; take its real name and props from its prompt. The component only renames and maps; it holds no condition on the states.

### Schema: view settings as data

```ts
// features/clients/components/clients-table/schema-ui.ts
import { defaultViewSettingsSchema } from '<blocks alias>/data/clients'
import { defineViewSettings } from '@tc96/ui/web'

export const viewSettingsSchema = defineViewSettings({
  ...defaultViewSettingsSchema,
  groupBy: ['status'],
})
```

Build it from the block's exported default schema. Names and import paths come from the block's prompt; the schema file holds no JSX and no logic.

### Page: placement and the first-use page

```tsx
// features/clients/pages/page-clients.tsx
export function PageClients({ deps }: { deps: ClientsDeps }) {
  const state = useClients(deps)
  const firstUse = !state.pending && !state.error && state.clients.length === 0 && !deps.search

  if (firstUse) return <FirstClientPage />

  return (
    <PageFrame>
      <ClientsTable state={state} />
    </PageFrame>
  )
}
```

The page shows no title: the breadcrumb already names it, and the action that creates a record stays in the toolbar of the block. `header` is for what the block does not hold, such as stats or the error of a write. `PageFrame` does not scroll: the collection scrolls in its own body, and content with no scroll of its own brings a `ScrollArea`.

The page of one record uses `SingleShell` instead of `PageFrame`, with its `header`, body and `sidebar`. The first-use page is a decision of the consumer's screen; an empty result after a search is the block's own empty state.

### Route: params and prefetch

```tsx
// routes/_app/clients.tsx
export const Route = createFileRoute('/_app/clients')({
  validateSearch: parseClientsSearch,
  loaderDeps: ({ search }) => ({ search: search.q, page: search.page }),
  loader: ({ context, deps }) => context.queryClient.prefetchQuery(clientsQuery(deps)),
  component: () => <PageClients deps={Route.useLoaderDeps()} />,
  errorComponent: RouteError,
  staticData: { title: 'Clientes' },
})
```

### Layout route: the app shell, once

```tsx
// routes/_app.tsx
export const Route = createFileRoute('/_app')({ component: AppLayout })

function AppLayout() {
  const title = useMatches({ select: (matches) => matches.at(-1)?.staticData.title })
  const path = useLocation({ select: (location) => location.pathname })

  return (
    <AppShell renderLink={(href) => <Link to={href} />}>
      <AppShellSidebar>
        <AppShellSidebarContent>
          <AppShellNav groups={navigationAt(path)} />
        </AppShellSidebarContent>
      </AppShellSidebar>
      <AppShellMain>
        <AppShellMainHeader breadcrumbs={title ? [{ label: title }] : []} />
        <AppShellMainBody scrollArea={false}>
          {title ? <h1 className="sr-only">{title}</h1> : null}
          <Outlet />
        </AppShellMainBody>
      </AppShellMain>
    </AppShell>
  )
}
```

`navigationAt` returns the menu groups with the item of the current path marked active. The page under `<Outlet />` does not know the shell. The shell does not scroll the page. `SingleShell` brings its padding and scrolls its own body, so its route needs `padded={false}`, and its header holds the `h1` with the name of the record.
