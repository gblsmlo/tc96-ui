# Infrastructure: deploys, monitoring, databases, connect, file systems, sandboxes

The blocks of the six infrastructure pages of the request. Gaps (`GAP-n`) and global decisions are in [plan.md](plan.md).

## Coverage

| Page asked | Existing block that covers it, or "none" | New block |
|---|---|---|
| Deploys | none | `infrastructure-1`, `record-single-infrastructure-1` |
| Monitoring | none | `infrastructure-dashboard-1` |
| Databases | none | `infrastructure-2`, `record-single-infrastructure-2` |
| Connect | `settings-integration-2`, the connections only | none |
| File Systems | none | `infrastructure-3`; `infrastructure-5` if confirmed (D-I2) |
| Sandboxes | none | `infrastructure-4` |

### Connect

In the reference product the page lists connections to outside services and the recent requests agents made through them ([blog](https://mastra.ai/blog/introducing-mastra-connect)).

`settings-integration-2` draws one row per app with a status badge and one button (`repo: packages/blocks/src/settings/settings-integration/settings-integration-2/settings-integration-2.tsx:22-26`, `:48-72`).

| Source status ([CLI](https://mastra.ai/reference/cli/mastra)) | `status` of the block (`types.ts:7`) | What it draws |
|---|---|---|
| active | `connected` | "Connected" badge, Disconnect button |
| needs reauthorization | `error` | "Error" badge, Reconnect button; the app replaces the text with `labels.error` (`labels.ts:17`) |
| unconnected | `disconnected` | "Disconnected" badge, Connect button |

- The log of recent requests is not planned: no source read gives its fields (`repo: .specs/observability-blocks/sources/mastra-platform.md:240`). See D-I3.
- The other meaning found, a dialog with connection strings ([Supabase](https://supabase.com/docs/guides/database/connecting-to-postgres)), is served by the Connection region of `record-single-infrastructure-2`.

## New blocks

For the data blocks:

| Rule | What applies |
|---|---|
| Category, group | `data`, `infrastructure`, one number per kind of record, as `data/legal/` has "seven blocks, one per kind of record" (`repo: packages/blocks/src/AGENTS.md:76`) |
| Shape | A React-free definition (`defineCollection`) and a parts map (`defineCollectionParts`) rendered by `Collection` (ADR 0013). `infrastructure-1` gives `Infrastructure1`, `infrastructure1Definition`, `infrastructure1Parts`, folder `data/infrastructure/infrastructure-1/`; shared code in `data/infrastructure/shared/` (`BLOCK-09`, `BLOCK-19`) |
| Contract | Controlled (`BLOCK-12`): no filter, sort, page, search or polling in the block. State is `state` and `onStateChange`, each request is one `onAction`, workspace data arrives as `catalogs`. Default texts are English and replaceable (`BLOCK-14`). The story has no `play` (`BLOCK-20`) |
| Actions | On the selection, with no row menu: "they have no row menu and no toolbar export" (finance, `repo: packages/blocks/src/AGENTS.md:77`), "with no row menu (owner, 2026-12-26)" (campaigns, `:80`), "None of the three has a row menu: their actions run on the selection" (CRM, `:87`) |
| Paging | 10, 20 and 50, starting at 20 (`repo: packages/blocks/src/AGENTS.md:151`) |
| Status | A fixed union per block with `defineStatusAppearance`, as in "the statuses of deadlines, monitoring, contracts, fees and clients are fixed unions with `defineStatusAppearance`" (`repo: packages/blocks/src/AGENTS.md:150`; `data/legal/legal-2/legal-2-parts.tsx:27`) |
| Import paths | `@tc96/patterns/collection/composition/collection/collection`, `@tc96/patterns/collection/core`, `@tc96/patterns/collection/parts`; dates through `@tc96/core/helpers/date` |

### `infrastructure-1` · Deployments

| | |
|---|---|
| Serves | Deploys |
| Category, group, number | `data`, `infrastructure`, 1 |
| Title | Deployments (not in `packages/registry/src/catalog.ts`) |
| Description | The deploys of a project as a list or a table, with their status, the one that serves now, and redeploy and roll back on the selection. |
| Domain | `infrastructure` (new, see plan.md D-2) |
| Wave | 3 |
| Needs first | none |

**Main message.** What is live now and whether the last deploy went through.

**Record.**

| Field | Meaning | Source |
|---|---|---|
| `id` | Key of the record | `Own` |
| `commitMessage` | Title of the deploy | https://api-docs.render.com/reference/list-deploys (API) |
| `commitSha` | Commit deployed | https://mastra.ai/docs/mastra-platform/deploy/github.md |
| `branch` | Branch deployed | https://mastra.ai/docs/mastra-platform/deploy/github.md |
| `pullRequest` | Pull request number, optional | https://mastra.ai/docs/mastra-platform/deploy/github.md |
| `source` | Push or workflow | https://mastra.ai/docs/mastra-platform/deploy/github.md |
| `environment` | Environment of the deploy | https://mastra.ai/docs/mastra-platform/deploy/environments.md (CLI) |
| `target` | Studio or Server, optional | https://mastra.ai/docs/mastra-platform/deploy/github.md |
| `status` | Lifecycle, union below | https://mastra.ai/docs/mastra-platform/deploy/server.md |
| `active` | The deploy that serves now | https://mastra.ai/docs/mastra-platform/deploy/environments.md (CLI) |
| `createdAt` | When it was created | https://api-docs.render.com/reference/list-deploys (API) |
| `duration` | How long it took | `Own`; derivable from `startedAt` and `finishedAt`, https://api-docs.render.com/reference/list-deploys (API) |
| `author` | Who triggered it | `Own`: the reference product does not list it |
| `canRollBack` | An earlier successful deploy | `Own` |
| `canCancel` | Queued or building | `Own` |

**Status union.**

| Value | Source |
|---|---|
| `queued`, `building`, `uploading`, `starting`, `deploying`, `running`, `failed`, `cancelled`, `crashed`, `stopped` | https://mastra.ai/docs/mastra-platform/deploy/server.md |

Other products name theirs differently, so an app maps its own:

| Product | Values | Source |
|---|---|---|
| Vercel (API) | `QUEUED`, `INITIALIZING`, `BUILDING`, `READY`, `ERROR`, `CANCELED`, `BLOCKED` | https://vercel.com/docs/rest-api/deployments/get-a-deployment-by-id-or-url |
| Render (API) | `created`, `queued`, `build_in_progress`, `update_in_progress`, `pre_deploy_in_progress`, `live`, `deactivated`, `build_failed`, `update_failed`, `pre_deploy_failed`, `canceled` | https://api-docs.render.com/reference/list-deploys |
| Railway | Initializing, Building, Deploying, Active, Completed, Crashed, Failed, Removing, Removed | https://docs.railway.com/deployments/reference |

**Definition.**

- Layouts: `list` (default), `datatable`. `layouts.list` is `{ fields: [{ id, width? }] }` (`repo: packages/patterns/src/collection/types/definition.ts:82-89`), with the fields `environment`, `status`, `duration`, `createdAt` (age).
- Record: `key` is `id`, `label` is `commitMessage`, `openWhen: { openable: true }` as in `support-1`.
- Columns, in order, none hidden by default: `commitMessage`, `environment`, `status`, `duration`, `createdAt`, `branch`, `commitSha`, `pullRequest`, `source`, `target`, `author`.
- Filters: `status` (the union), `environment` (catalog `environments`), `branch` (catalog `branches`).
- Sorts: `createdAt`, newest first. Groupings: none. Views: none.
- Selection actions:

| Id | Label | `max` | `when` | Source |
|---|---|---|---|---|
| `open` | Show logs | 1 | | https://mastra.ai/docs/mastra-platform/deploy/github.md |
| `redeploy` | Redeploy | 1 | | https://vercel.com/docs/deployments/managing-deployments |
| `rollback` | Roll back to this | 1 | `{ canRollBack: true }` | https://mastra.ai/docs/mastra-platform/deploy/overview.md |
| `cancel` | Cancel | | `{ canCancel: true }` | https://render.com/docs/deploys |

- How `when` works: the bar action runs only on the selected records that pass, and is disabled when none does or when more than `max` are selected (`repo: packages/patterns/src/collection/lib/selection-actions.ts:96-116`). It is not hidden.
- The consumer sends `canRollBack` and `canCancel` on every record, `false` included: a record without the field passes `when` (`repo: packages/patterns/src/collection/lib/is-allowed-by.ts:9-11`). This follows finance, whose records carry `canEdit?: boolean` (`data/finance/shared/types.ts:55`) read by `when: { canEdit: true }` (`data/finance/finance-1/finance-1-definition.ts:80`).
- Edits: none. Events from slots: none. Create: none. Pagination: 10, 20, 50.

**Parts.**

- `records.list`: the commit message as the title; branch, sha and pull request as the second line; `fields` on the right. A badge on the title line of the active deploy only.
- The `commitMessage` cell shows the same badge in the table.

**Built with.** The data block imports; `@tc96/patterns/list-view/components/list-row`; `@tc96/primitives/badge`; `@tc96/primitives/lib/vocabulary`.

**Nearest layouts.** `tasks-2` (list first, `repo: packages/blocks/src/data/tasks/shared/tasks-definition.ts:53-65`) and `calendar-1` (list and table, `data/calendar/calendar-1/calendar-1-definition.ts:33`). The record differs.

**Companions.** `record-single-infrastructure-1`, which `open` leads to. It enters `itemCompanions` (`repo: packages/registry/src/manifest.ts:81`) when the page exists.

### `record-single-infrastructure-1` · Deployment Page

| | |
|---|---|
| Serves | Deploys |
| Category, group, number | `records`, `record-single-infrastructure`, 1 |
| Title | Deployment Page (not in the catalog) |
| Description | The page of one deploy: its steps in order, its build and runtime logs, and where it came from. |
| Domain | `infrastructure` (new, see plan.md D-2) |
| Wave | 4 |
| Needs first | GAP-2 (a code block primitive that can hold log lines) |

**Main message.** The step the deploy is at, or the one where it failed.

**Regions, top to bottom.** On `SingleShell`. No activity and no notes.

1. Header: commit message, status, environment. Menu: Redeploy, Roll back, Cancel.
2. Body: the steps of the deploy in order, each with its state and duration, on `RecordStatusList` and `RecordStatusItem`.
3. Body: the logs, with a controlled build or runtime toggle, in the code block.
4. Sidebar: source (commit, branch, pull request, author), URLs, region, created, duration.

**Props and callbacks.** The fields of the `infrastructure-1` record keep their sources.

| Prop | Meaning | Source |
|---|---|---|
| `title`, `status`, `environment` | Header | The record of `infrastructure-1` |
| `steps[]`: `id`, `title` | One step, in order | https://render.com/docs/deploys (deploy stages) |
| `steps[].status` | `pending`, `running`, `done`, `skipped`, `failed` | `repo: packages/patterns/src/status-list/core.ts:4-10` |
| `steps[].duration` | Written in `detail` | `Own` |
| `logKind`, `onLogKindChange` | `build` or `runtime` | https://mastra.ai/docs/mastra-platform/deploy/github.md |
| `logs[]` | Lines of the chosen kind | https://mastra.ai/docs/mastra-platform/deploy/github.md |
| `commitSha`, `branch`, `pullRequest`, `author`, `createdAt`, `duration` | Sidebar | The record of `infrastructure-1` |
| `urls[]` | Addresses of the deploy | https://mastra.ai/docs/mastra-platform/deploy/server.md ; https://vercel.com/docs/deployments |
| `region` | Where it runs | https://mastra.ai/docs/mastra-platform/deploy/regions.md |
| `moreActions`, `onMoreAction` | The app names the commands that apply: redeploy, roll back, cancel | https://vercel.com/docs/instant-rollback ; https://docs.railway.com/guides/deployment-actions ; https://render.com/docs/deploys |
| `pending`, `error`, `onRetry` | Load states (`BLOCK-13`) | `repo: docs/foundations/blocks.md:137-139` |

- While the deploy is active the app keeps passing lines. The reference product polls every 3 seconds ([source](https://mastra.ai/docs/mastra-platform/deploy/github.md)): the app does that, the block never polls.
- Rollback is the redeploy of a prior successful artifact ([source](https://mastra.ai/docs/mastra-platform/deploy/overview.md)).
- The record heading takes a string `subtitle` only (`repo: packages/blocks/src/records/shared/record-single/types.ts:151-152`), so the status badge is composed beside it in the header.

**Built with.** `@tc96/patterns/page/composition/single-shell/single-shell`; `@tc96/patterns/status-list/composition/record-status-list/record-status-list`; `@tc96/patterns/status-list/composition/record-status-item/record-status-item`; `@tc96/patterns/record-group/composition/record-group-view/record-group-view`; `@tc96/primitives/segmented-control`; `@tc96/primitives/badge`; `records/shared/record-single/` (heading, error); the code block of GAP-2 (does not exist yet).

**Nearest layouts.** The record pages, such as `record-single-finance-2` (`repo: packages/blocks/src/records/record-single-finance/record-single-finance-2/record-single-finance-2.tsx`). This one has no activity and no notes; its body is steps and logs.

**Companions.** none. It is a companion of `infrastructure-1`.

### `infrastructure-dashboard-1` · Server Health Dashboard

| | |
|---|---|
| Serves | Monitoring |
| Category, group, number | `dashboards`, `infrastructure-dashboard`, 1 |
| Title | Server Health Dashboard (not in the catalog) |
| Description | The requests of one environment over a period: responses by status class, request duration, resource use and the busiest endpoints. |
| Domain | `infrastructure` (new, see plan.md D-2) |
| Wave | 3 |
| Needs first | none |

**Main message.** The share of requests that fail, over the period.

**Regions, top to bottom.**

1. `DashboardHeader` with the period select; under it, an environment filter (`DashboardFilter`, one environment at a time), since the header takes only the period and Export (`repo: packages/blocks/src/dashboards/shared/types.ts:49-65`).
2. Left, two thirds: response statuses over time as stacked bars by class (2xx, 3xx, 4xx, 5xx). The request volume is the headline of the panel. Right, one third: request duration, mean and p95 as the headline, percentiles as lines.
3. Optional resource panels, each drawn only when passed: CPU, memory, network, disk, as compact area charts with the current value.
4. Busiest endpoints as a `CategoryBarChart` ranking.

No row of KPI cards and no table. Each chart gets `ariaLabel` and `ariaDescription`: the dashboards "never wrap it in another `role="img"`, which would nest the chart's own focusable image" (`repo: packages/blocks/src/AGENTS.md:157`).

**Props and callbacks.**

| Prop | Meaning | Source |
|---|---|---|
| `period`, `periodOptions`, `onPeriodChange` | Time range, the app passes the options | https://vercel.com/docs/observability |
| `environment`, `environmentOptions`, `onEnvironmentChange` | One at a time | https://mastra.ai/blog/introducing-server-health-for-mastra-platform |
| `statuses[]` | Requests per time bucket and status class | https://mastra.ai/blog/introducing-server-health-for-mastra-platform ; classes `Own`, grouping by status code in https://render.com/docs/service-metrics |
| `requestVolume` | Total requests | https://mastra.ai/blog/introducing-server-health-for-mastra-platform |
| `meanDuration`, `p95Duration` | Headline of the duration panel | https://mastra.ai/blog/introducing-server-health-for-mastra-platform |
| `percentiles[]` | Latency percentiles over time, one series each | https://mastra.ai/blog/introducing-server-health-for-mastra-platform ; p50 to p99 in https://render.com/docs/service-metrics |
| `cpu`, `memory` (optional) | Series and current value | https://render.com/docs/service-metrics ; https://docs.railway.com/observability/metrics |
| `network` (optional) | Series and current value | https://docs.railway.com/observability/metrics |
| `disk` (optional) | Series and current value | https://render.com/docs/service-metrics |
| `endpoints[]` | Endpoint and request count | https://mastra.ai/blog/introducing-server-health-for-mastra-platform |
| `pending`, `error`, `onRetry` | One for the whole page, as in `repo: packages/blocks/src/AGENTS.md:149` | `repo: docs/foundations/blocks.md:137-139` |

Numbers arrive raw and are formatted with `locale`. The block computes no share, percentile or total.

**Built with.** `dashboards/shared/dashboard-header`, `dashboard-filter`, `dashboard-panel`, `dashboard-error`; `@tc96/patterns/charts/bar-chart`, `line-chart`, `area-chart`, `category-bar-chart`, `chart-legend`; `@tc96/patterns/state-surface/composition/state-surface/state-surface`.

**Nearest layouts.** `fulfillment-dashboard-1` (`repo: packages/blocks/src/dashboards/fulfillment-dashboard/fulfillment-dashboard-1/fulfillment-dashboard-1.tsx:148-152`, `xl:grid-cols-[2fr_1fr]`) and `revenue-dashboard-1` (`.../revenue-dashboard-1/revenue-dashboard-1.tsx:191`). This one has no KPI row and no table. It is also close to `observability-dashboard-1` (observability.md), a board of panels on traces, tokens and cost: see D-I1.

**Companions.** none.

### `infrastructure-2` · Databases

| | |
|---|---|
| Serves | Databases |
| Category, group, number | `data`, `infrastructure`, 2 |
| Title | Databases (not in the catalog) |
| Description | One card per database with its reads, writes and storage of the billing period, also as a table. |
| Domain | `infrastructure` (new, see plan.md D-2) |
| Wave | 3 |
| Needs first | none |

**Main message.** Which databases exist and how much each used this billing period.

**Record.**

| Field | Meaning | Source |
|---|---|---|
| `id` | Key of the record | `Own` |
| `name` | Name of the database | https://mastra.ai/blog/introducing-managed-databases |
| `provider` | `turso`, `neon`, `postgres` (MongoDB announced) | https://mastra.ai/docs/mastra-platform/database.md |
| `status` | `provisioning`, `ready` | https://mastra.ai/docs/mastra-platform/database.md |
| `scope` | `environment` or `project` | https://mastra.ai/docs/mastra-platform/database.md |
| `environment` | Environment it is attached to | https://mastra.ai/blog/introducing-managed-databases |
| `region` | Region | https://mastra.ai/docs/mastra-platform/database.md |
| `reads`, `writes`, `storage` | Totals of the billing period | https://mastra.ai/blog/introducing-managed-databases |

**Status union.** `provisioning`, `ready` (https://mastra.ai/docs/mastra-platform/database.md). An app with other statuses maps its own; Render Postgres (API) has `creating`, `available`, `unavailable`, `config_restart`, `suspended`, `maintenance_scheduled`, `maintenance_in_progress`, `recovery_failed`, `recovery_in_progress`, `unknown`, `updating_instance` (https://api-docs.render.com/reference/list-postgres).

**Definition.**

- Layouts: `gallery` (default), `datatable`. The reference product draws one card per database ([source](https://mastra.ai/blog/introducing-managed-databases)). `gallery: true` (`Own`; three columns from `lg`).
- Record: `key` is `id`, `label` is `name`, `openWhen: { openable: true }`.
- Columns, in order, none hidden by default: `name`, `provider`, `status`, `scope`, `environment`, `region`, `reads`, `writes`, `storage`.
- Filters: `provider`, `environment` (catalog `environments`). Sorts, groupings, views: none.
- Create: Add database (`create`).
- Selection actions: `open` (max 1), `delete` (destructive, max 1). Delete is irreversible ([source](https://mastra.ai/blog/introducing-managed-databases)).
- Edits and slot events: none. Pagination: 10, 20, 50.

**Parts.**

- `records.gallery`: provider mark and name, a badge only while `provisioning`, environment and region, then the three figures. The card has the select box and a title that reports `open`.
- A gallery card is declared as `records: { gallery: DocumentsCard }` (`repo: packages/blocks/src/data/documents/shared/documents-parts.tsx:71`); the card is a `Card` with its own checkbox and open button (`documents-card.tsx`).

**Built with.** The data block imports; `@tc96/primitives/card`, `checkbox`, `badge`, `lib/vocabulary`.

**Nearest layouts.** `documents-1` (table and gallery, `repo: packages/blocks/src/data/documents/shared/documents-definition.ts:39-50`). Its card is a file preview; this card is three figures.

**Companions.** `record-single-infrastructure-2`, which `open` leads to. It enters `itemCompanions` when the page exists.

### `record-single-infrastructure-2` · Database Page

| | |
|---|---|
| Serves | Databases, and the connection strings meaning of Connect |
| Category, group, number | `records`, `record-single-infrastructure`, 2 |
| Title | Database Page (not in the catalog) |
| Description | The page of one database: the variables that connect to it and its usage of the billing period per day. |
| Domain | `infrastructure` (new, see plan.md D-2) |
| Wave | 4 |
| Needs first | GAP-1 (a secret field: masked value, reveal, copy) |

**Main message.** How to connect to it.

**Regions, top to bottom.** On `SingleShell`. No activity and no notes.

1. Header: name, provider, status. Menu: Delete.
2. Body, Connection: one row per variable the platform injects, with its name and its value masked, with reveal and copy.
3. Body, Usage of the billing period: reads, writes and storage, each a figure with a bar chart per day.
4. Sidebar: provider, region, scope, environment, created.

**Props and callbacks.**

| Prop | Meaning | Source |
|---|---|---|
| `title`, `provider`, `status`, `scope`, `environment`, `region` | Header and sidebar | The record of `infrastructure-2` |
| `createdAt` | When it was created | https://api-docs.render.com/reference/list-postgres (API) |
| `variables[]`: `id`, `name` | Injected variable, such as `DATABASE_URL` | https://mastra.ai/blog/introducing-managed-databases ; connection strings in https://supabase.com/docs/guides/database/connecting-to-postgres and https://neon.com/docs/manage/branches |
| `variables[].value` (optional) | Passed only after a reveal | https://mastra.ai/blog/introducing-managed-databases (masked by default, reveal on request) |
| `onReveal(variableId)` | The app passes the value; the block never holds a secret it was not given | `Own` |
| `usage.reads`, `usage.writes`, `usage.storage`: total and value per day | Metered continuously, rolled up daily | https://mastra.ai/blog/introducing-managed-databases |
| `moreActions`, `onMoreAction` | Delete | https://mastra.ai/blog/introducing-managed-databases |
| `pending`, `error`, `onRetry` | Load states (`BLOCK-13`) | `repo: docs/foundations/blocks.md:137-139` |

**Built with.** `@tc96/patterns/page/composition/single-shell/single-shell`; `@tc96/patterns/record-group/composition/record-group-view/record-group-view`; `@tc96/patterns/charts/bar-chart`; `records/shared/record-single/` (heading, error); the secret field of GAP-1 (does not exist yet).

**Nearest layouts.** The record pages (`record-single-finance-2`). This one has no activity and no notes; its body is variables and charts.

**Companions.** none. It is a companion of `infrastructure-2`.

### `infrastructure-3` · File Systems

| | |
|---|---|
| Serves | File Systems |
| Category, group, number | `data`, `infrastructure`, 3 |
| Title | File Systems (not in the catalog) |
| Description | The file systems of a project as a table, each with how full it is and what it is attached to. |
| Domain | `infrastructure` (new, see plan.md D-2) |
| Wave | 3 |
| Needs first | none |

**Main message.** How full each file system is.

**Record.**

| Field | Meaning | Source |
|---|---|---|
| `id` | Key of the record | https://docs.fly.io/volumes/volume-manage |
| `name` | Name | https://docs.fly.io/volumes/volume-manage |
| `state` | State, union below | https://docs.fly.io/volumes/volume-manage |
| `size` | Provisioned size | https://docs.fly.io/volumes/volume-manage ; https://docs.railway.com/volumes/reference |
| `used` | Space in use | https://docs.railway.com/observability/metrics (Volume Usage) ; https://render.com/docs/disks |
| `region` | Region | https://docs.fly.io/volumes/volume-manage |
| `attachedTo` | The service or sandbox | https://docs.fly.io/volumes/volume-manage (ATTACHED VM); sandbox `Own` |
| `mountPath` | Where it is mounted | https://docs.railway.com/volumes/reference ; https://render.com/docs/disks |
| `createdAt` | When it was created | https://docs.fly.io/volumes/volume-manage |

**State union.** See D-I4.

| Value | Source |
|---|---|
| `created` | https://docs.fly.io/volumes/volume-manage (the state shown in the sample) |
| `destroyed` | https://docs.fly.io/flyctl/volumes-list |

The reference product has a bucket per environment and does not list its status values (https://mastra.ai/docs/mastra-platform/workspaces.md).

**Definition.**

- Layouts: `datatable`.
- Record: `key` is `id`, `label` is `name`, `openWhen: { openable: true }`.
- Columns, in order, none hidden by default: `name`, `state`, `used`, `attachedTo`, `mountPath`, `region`, `createdAt`.
- Filters: `state`, `region` (catalog `regions`). Sorts, groupings, views: none.
- Create: New file system (`create`).
- Selection actions: `open` (max 1), `delete` (destructive).
- Edits and slot events: none. Pagination: 10, 20, 50.

**Parts.**

- The `used` cell is a meter of `used` against `size`. `Meter` takes `value`, `min` (0), `max` (100) and `percent` (`inside` or `tip`), and is named with `MeterLabel` or `aria-label` (`repo: packages/primitives/src/components/meter.tsx:66-93`). The cell passes `value={used}` and `max={size}` and writes both numbers as text.

**Built with.** The data block imports; `@tc96/primitives/meter`, `lib/vocabulary`.

**Nearest layouts.** `support-1` (a table alone, `repo: packages/blocks/src/data/support/support-1/support-1-definition.ts:31`). The record differs.

**Companions.** none.

### `infrastructure-4` · Sandboxes

| | |
|---|---|
| Serves | Sandboxes |
| Category, group, number | `data`, `infrastructure`, 4 |
| Title | Sandboxes (not in the catalog) |
| Description | The sandboxes of a project as a table, each with its recent commands under it, to stop or extend. |
| Domain | `infrastructure` (new, see plan.md D-2) |
| Wave | 3 |
| Needs first | none |

**Main message.** Which sandboxes run now and when each was last used. No source read gives a stop time: the record has `lastUsedAt` and `idleTimeout`.

**Record.**

| Field | Meaning | Source |
|---|---|---|
| `id` | Key of the record | https://mastra.ai/reference/workspace/platform-sandbox (SDK) |
| `name` | Name of a sandbox; the command in a session row | https://vercel.com/docs/observability/insights ; session use `Own` |
| `status` | Union below | https://mastra.ai/reference/workspace/platform-sandbox (SDK) |
| `vcpus`, `memory` | Resources | https://vercel.com/docs/observability/insights ; https://vercel.com/docs/vercel-sandbox/sdk-reference (SDK) |
| `createdAt` | When it was created | https://mastra.ai/reference/workspace/platform-sandbox (SDK) |
| `lastUsedAt` | Last use | https://vercel.com/docs/observability/insights |
| `idleTimeout` | Idle time before it stops | https://mastra.ai/reference/workspace/platform-sandbox (SDK, `idleTimeoutMinutes`) |
| `sessions[]` | Recent commands run in it | https://mastra.ai/docs/mastra-platform/workspaces.md |
| `sessions[].command`, `exitCode`, `duration` | One command | https://mastra.ai/docs/mastra-platform/workspaces.md |

**Status union.** `pending`, `initializing`, `ready`, `starting`, `running`, `stopping`, `stopped`, `destroying`, `destroyed`, `error` (https://mastra.ai/reference/workspace/platform-sandbox, SDK, not confirmed on screen).

Other products name theirs differently:

| Product | Values | Source |
|---|---|---|
| Vercel (SDK) | `pending`, `running`, `stopping`, `stopped`, `failed`, `aborted`, `snapshotting` | https://vercel.com/docs/vercel-sandbox/sdk-reference |
| E2B (SDK) | `running`, `paused` | https://e2b.dev/docs/sandbox/lifecycle |
| Modal | `created`, `scheduled`, `starting`, `ready`, `terminating`, `terminated` | https://modal.com/docs/guide/sandbox-lifecycle |
| Daytona | Unknown, Pulling Snapshot, Building Snapshot, Pending Build, Creating, Starting, Started, Resizing, Snapshotting, Forking, Stopping, Stopped, Pausing, Paused, Resuming, Archiving, Archived, Restoring, Deleting, Deleted, Build Failed, Error | https://www.daytona.io/docs/en/sandboxes.md |

**Definition.**

- Layouts: `datatable`.
- Record: `key` is `id`, `label` is `name`, `openWhen: { openable: true }`, `subRecords: { field: 'sessions', hideable: true }`. Model: `campaigns-2` (`repo: packages/blocks/src/data/campaigns/campaigns-2/campaigns-2-definition.ts`). The display menu shows or hides the sessions.
- A session row is a record of the same type: `record.subRecords.field` must name a list of the record type itself (`repo: packages/patterns/src/collection/types/checks.ts:92-98`). So a session has an `id` and a `name` (its command), and the sandbox-only fields are optional.
- Columns, in order, none hidden by default: `name`, `status`, `resources`, `createdAt`, `lastUsedAt`, `idleTimeout`, `command`, `exitCode`, `duration`.
- A session row fills only `command`, `exitCode` and `duration`; the other cells show a dash, as the campaign cells do (`campaigns-2/campaigns-cells.tsx:78-85`).
- Filters: `status`. Sorts, groupings, views, create: none.
- Selection actions:

| Id | Label | `max` | Source |
|---|---|---|---|
| `stop` | Stop | | https://vercel.com/docs/vercel-sandbox/sdk-reference (SDK) ; https://e2b.dev/docs/sandbox/lifecycle (SDK) |
| `extendTimeout` | Extend timeout | 1 | https://vercel.com/docs/vercel-sandbox/sdk-reference (SDK) ; https://e2b.dev/docs/sandbox/lifecycle (SDK) |

- Only sandboxes are selectable: `Collection` disables the checkbox of a sub-record (`repo: packages/patterns/src/collection/composition/collection/collection.tsx:167-170`; `collection/AGENTS.md:71`).
- Edits and slot events: none. Pagination: 10, 20, 50.

**Parts.**

- The expand toggle sits in the first visible column, `name` (`repo: packages/patterns/src/collection/AGENTS.md:71`).

**Built with.** The data block imports; `@tc96/primitives/lib/vocabulary`.

**Nearest layouts.** `campaigns-2` (a table with sub-records). Its levels are one kind of thing; here the child rows are commands of the parent.

**Companions.** none.

### `infrastructure-5` · File Browser

| | |
|---|---|
| Serves | File Systems |
| Category, group, number | `data`, `infrastructure`, 5 |
| Title | File Browser (not in the catalog) |
| Description | The folders and files of one file system as a table with folders as nested rows, with upload, download and delete. |
| Domain | `infrastructure` (new, see plan.md D-2) |
| Wave | 5; confirm with the owner before building (D-I2) |
| Needs first | none |

**Main message.** What one file system holds.

**Record.**

| Field | Meaning | Source |
|---|---|---|
| `path` | Key of the record | https://vercel.com/docs/vercel-blob (`pathname`) |
| `name` | Name of the folder or file | `Own`: the reference product names no object fields |
| `kind` | `folder` or `file` | `Own`; folders as pathname prefixes in https://vercel.com/docs/vercel-blob |
| `size` | Size | https://vercel.com/docs/vercel-blob |
| `modifiedAt` | Last change | `Own`: the reference product names no object fields |
| `children` | Content of a folder | `Own` |

**Definition.**

- Layouts: `datatable`.
- Record: `key` is `path`, `label` is `name`, `subRecords: { field: 'children' }` for the folders.
- Columns, in order, none hidden by default: `name`, `size`, `modifiedAt`.
- Filters, sorts, groupings, views: none.
- Selection actions: `download`, `delete` (destructive). Both in https://mastra.ai/docs/mastra-platform/workspaces.md. They reach top-level rows only (see Conflicts found).
- Events: `upload: collectionType<readonly File[]>()`. Pagination: 10, 20, 50.

**Parts.**

- `slots.toolbarEnd`: an Upload button that reports `upload` with the picked files, as the documents blocks do: `report({ event: 'upload', payload: files, type: 'event' })` (`repo: packages/blocks/src/data/documents/shared/documents-create-menu.tsx:86`; declared in `documents-definition.ts:96`). The block uploads nothing.

**Built with.** The data block imports; `@tc96/primitives/button`, `toolbar`.

**Nearest layouts.** `documents-1`: notes, pages, links and files as a table or a gallery (`repo: packages/blocks/src/AGENTS.md:92`). This one holds raw files by path and nested folders. This closeness is why it waits.

**Companions.** none.

## Vocabulary to add

The vocabulary has two label sets, `state` and `status` (`repo: packages/core/src/vocabulary.ts:889-924`). `pending`, `failed` and `active` exist in `state`; `canceled` exists in `status` and covers `cancelled`, as `legal-2` maps it (`data/legal/legal-2/legal-2-parts.tsx:28`). The values below have no label:

| Block | Values |
|---|---|
| `infrastructure-1` | `queued`, `building`, `uploading`, `starting`, `deploying`, `running`, `crashed`, `stopped` |
| `infrastructure-2` | `provisioning`, `ready` |
| `infrastructure-3` | `created`, `destroyed` |
| `infrastructure-4` | `initializing`, `ready`, `starting`, `running`, `stopping`, `stopped`, `destroying`, `destroyed`, `error` |

- Each new state needs a status category and a pt-BR and English label (`repo: packages/core/src/vocabulary.ts:168-194`, `:653-679`, `:889-915`). The category of each value is not decided here.
- A React-free definition that repeats a vocabulary label needs an entry in `scripts/vocabulary-exceptions.json` and a test, as `support-1` has (`:157-161` of that file).

## Not planned

- Database branches, backups and point-in-time recovery: provider features ([Neon](https://neon.com/docs/manage/branches), [Render](https://render.com/docs/postgresql-backups)), not on the reference screen.
- Environment variables and regions of a deploy target.
- A terminal into a sandbox.
- The log of requests of Connect (D-I3).

## Open decisions

| Id | Question | Options | Recommended | Why |
|---|---|---|---|---|
| D-I1 | `infrastructure-dashboard-1` is close to `observability-dashboard-1`. Build it as written? | Build both as written; review this layout against the other first; drop it | Build `observability-dashboard-1` first and review this layout against it before building | A block whose layout exists with other content is not created |
| D-I2 | Build `infrastructure-5`? | Build as written; build it flat, one folder per page, a folder row opening it; drop | Confirm with the owner before building | Close to `documents-1`: files in a table. As written, a file inside a folder cannot be downloaded or deleted, since `Collection` disables the checkbox of a sub-record (`repo: packages/patterns/src/collection/composition/collection/collection.tsx:165-170`) |
| D-I3 | What does the request log of Connect show? | The owner gives the fields or a screenshot; leave it out | Ask for the fields or a screenshot | No source read gives its fields |
| D-I4 | Which state values does a file system have? | `created` and `destroyed`, the two read in the sources; a list the owner gives | `created` and `destroyed` | No other value was read; the reference product lists none |

## Conflicts found

What the writing of this section found against the decisions it was given. Each line says where it went.

- `infrastructure-5`: the actions cannot reach a file inside a folder. Open, in D-I2.
- `infrastructure-4`: a session is typed as a sandbox record. Settled in its Definition.
- `infrastructure-4`: the main message named a stop time the record does not have. Settled: it now says when each was last used.
- `infrastructure-dashboard-1`: the environment filter is drawn under the header, not in it. Settled in its regions.
