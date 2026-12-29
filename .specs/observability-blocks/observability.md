# Observability: dashboards, traces, spans, threads, logs, alerts, intelligence

Blocks for the observability pages; gaps `GAP-n` and global decisions `D-n` are in `plan.md`. Facts about other products come from `sources/`. `Own` is a choice of this spec. No label here is final copy.

## Coverage

| Page asked | Existing block that covers it | New block |
|---|---|---|
| Dashboards | none | `observability-dashboard-1` |
| Traces | none | `observability-1`, `record-single-observability-1` |
| Spans | none | `observability-2` |
| Threads | none | `observability-3`, `record-single-observability-2` |
| Logs | none | `observability-4` |
| Alerts, rules and history | none | `observability-5`, `observability-6`, `record-dialog-observability-1` |
| Alerts, destinations | `settings-integration-1`, `settings-integration-2` | none |
| Intelligence | none | `observability-7`, `observability-dashboard-2` |

Alert destinations. The reference product has a "Destinations" tab that manages them and sends a test notification (https://mastra.ai/blog/introducing-incident-alerts).

| Block | Draws | Missing |
|---|---|---|
| `settings-integration-1` (webhooks) | per endpoint: URL, event count and last delivery, failing badge, enable switch, row menu with edit, send test and delete; a create button (`packages/blocks/src/settings/settings-integration/settings-integration-1/settings-integration-1.tsx:36-78`, `:105`) | nothing for a webhook |
| `settings-integration-2` (connected apps) | per app: logo, name, description, status badge, connect, reconnect or disconnect (`.../settings-integration-2/settings-integration-2.tsx:44-78`) | a "send test" action |

The reference product also sends to e-mail ([sources/mastra-platform.md](sources/mastra-platform.md), Alerts). No block lists e-mail addresses as destinations: `settings-notification-channel-1` and `-2` are tables of events by channel (`packages/registry/src/catalog.ts:384-395`). No block is planned for it; see "Not planned".

## New blocks

Every list below is `data`, group `observability`, one number per kind of record, as `data/legal/` is "seven blocks, one per kind of record" (`packages/blocks/src/AGENTS.md:76`).

Rules for all of them:

- A definition (`defineCollection`, React-free) and a parts map (`defineCollectionParts`) rendered by `Collection` (ADR 0013). `observability-1` exports `Observability1`, `observability1Definition` and `observability1Parts` from `data/observability/observability-1/`; shared code sits in `data/observability/shared/`.
- Controlled (`BLOCK-12`): no filter, sort, page, search or poll in the block. State is `state` and `onStateChange`, a request is one `onAction`, workspace data arrives as `catalogs`. Texts are English and replaceable (`BLOCK-14`). Stories have no `play` (`BLOCK-20`).
- Actions run on the selection, with no row menu: "None of the three has a row menu: their actions run on the selection (owner, 2026-12-28)" (`packages/blocks/src/AGENTS.md:87`, CRM). Finance does the same: "so they have no row menu and no toolbar export (owner, 2026-12-26)" (`:77`), and campaigns: "with no row menu (owner, 2026-12-26)" (`:80`).
- A row opens only when its record sets `openable`, as `support-1` (`packages/blocks/src/data/support/support-1/support-1-definition.ts:29`).
- Paging is by page: `pageSizes` 10, 20, 50, default 20 (`packages/blocks/src/AGENTS.md:151`). The reference product pages too, "25 per page" in its Threads SDK query (https://mastra.ai/reference/client-js/observability).
- A time range is a select in a toolbar slot that reports the `timeRange` event, with options from the app. A content search reports `search`. Model: "The queue's search and tab are consumer state reported as events, since a slot reports no state change" (`packages/blocks/src/AGENTS.md:154`).

### `observability-1` · Traces

| | |
|---|---|
| Serves | Observability: Traces |
| Category, group, number | `data`, `observability`, 1 |
| Title | Traces (not used in `packages/registry/src/catalog.ts`) |
| Description | One row per agent or workflow run, with status, duration, spans, tokens and cost. |
| Domain | `observability` (new, see plan.md D-2) |
| Wave | 2 |
| Needs first | none |

**Main message.** Which requests failed or were slow.

**Record.** One row per request, an agent or workflow run (https://mastra.ai/docs/mastra-platform/observability/dashboards.md).

| Field | Meaning | Source |
|---|---|---|
| `id` | trace id, copyable | https://mastra.ai/reference/observability/tracing/trace-query (API, `traceId`); copy button: Own |
| `name` | name of the trace | https://mastra.ai/reference/observability/tracing/trace-query (API) |
| `inputPreview` | start of the input | https://mastra.ai/reference/client-js/observability (SDK) |
| `entity.name` | what ran | https://mastra.ai/docs/studio/observability.md (Studio) |
| `entity.type` | primitive type | https://mastra.ai/blog/introducing-trace-queries |
| `status` | success or error | https://mastra.ai/reference/observability/tracing/trace-query (API) |
| `startedAt` | start | https://mastra.ai/reference/observability/tracing/spans (`startTime`) |
| `duration` | total time | https://mastra.ai/docs/studio/observability.md (Studio) |
| `spanCount` | number of spans | https://signoz.io/docs/userguide/traces/ |
| `inputTokens`, `outputTokens` | tokens used | https://mastra.ai/docs/studio/observability.md (Studio) |
| `cost` | estimated cost | https://mastra.ai/docs/studio/observability.md (Studio) |
| `environment` | where it ran | https://mastra.ai/reference/observability/tracing/trace-query (API) |
| `threadId` | optional | https://mastra.ai/reference/client-js/observability (SDK) |

**Definition.**

| | |
|---|---|
| Layouts | `datatable` |
| Columns | Trace (name, input preview as caption), Entity, Status, Started, Duration, Spans, Tokens (input and output in one cell), Cost; hidden by default: Environment, Trace id |
| Filters | status, entity type (catalog `entityTypes`), environment (catalog `environments`) |
| Sorts | started, duration, cost |
| Groupings, views, edits | none |
| Selection actions | Open (`max: 1`), Download JSON (https://mastra.ai/docs/studio/observability.md, "Download trace JSON") |
| Create | none |
| Events | `search` (slot `toolbarStart`), `timeRange` (slot `toolbarEnd`) |
| Pagination | yes |

**Parts.** The Trace id cell is a `TextProperty` with its copy button, as `packages/blocks/src/data/crm/shared/crm-contact-cells.tsx:19-35`.

**Companions.** `record-single-observability-1`, opened by Open. It enters `itemCompanions` in wave 4, when the page exists.

### `observability-2` · Spans

| | |
|---|---|
| Serves | Observability: Spans |
| Category, group, number | `data`, `observability`, 2 |
| Title | Spans (not used in `catalog.ts`) |
| Description | One row per step of any trace, grouped by kind of step or model, with outcome, duration and errors. |
| Domain | `observability` (new, see plan.md D-2) |
| Wave | 2 |
| Needs first | none |

**Main message.** Which kind of step is slow or failing.

**Record.** One row per step: model calls, tool calls, workflow steps (https://mastra.ai/docs/mastra-platform/observability/dashboards.md).

| Field | Meaning | Source |
|---|---|---|
| `id` | span id | https://mastra.ai/reference/observability/tracing/spans |
| `name` | span name | https://mastra.ai/reference/observability/tracing/spans; https://opentelemetry.io/docs/specs/otel/trace/api/ |
| `type` | span type; options are the catalog `spanTypes` from the app | https://mastra.ai/reference/observability/tracing/spans |
| `trace.id`, `trace.name` | the trace it belongs to | https://mastra.ai/reference/observability/tracing/spans (`traceId`); name: https://mastra.ai/reference/observability/tracing/trace-query (API) |
| `parentSpanId` | parent span, empty on a root | https://mastra.ai/reference/observability/tracing/spans; https://raw.githubusercontent.com/open-telemetry/opentelemetry-proto/main/opentelemetry/proto/trace/v1/trace.proto |
| `model`, `provider` | model calls only | https://mastra.ai/reference/observability/tracing/spans |
| `outcome` | how the span ended | https://mastra.ai/reference/observability/tracing/trace-query (API, values are examples) |
| `startedAt` | start | https://mastra.ai/reference/observability/tracing/spans (`startTime`) |
| `duration` | total time | https://mastra.ai/reference/observability/tracing/trace-query (API, `durationMs`) |
| `timeToFirstToken` | model latency | https://mastra.ai/reference/observability/tracing/spans |
| `errorCount` | errors | https://mastra.ai/reference/observability/tracing/spans |
| `environment` | where it ran | https://mastra.ai/reference/observability/tracing/trace-query (API, a filterable field) |

**Definition.**

| | |
|---|---|
| Layouts | `datatable` |
| Columns | Span, Type, Trace, Model, Outcome, Started, Duration, First token, Errors; hidden by default: Environment (set and order: Own) |
| Filters | type (catalog `spanTypes`), outcome, model (catalog `models`), environment (catalog `environments`) |
| Sorts | started, duration (Own) |
| Groupings | type, model. A span with no model is grouped under a `none` value the block writes, and the block orders the rows of a grouped table by the grouping's option order, as `projects` and `calendar-1` do (`packages/blocks/src/AGENTS.md:88`, `:91`): "Records without a value join the group drawn before them" (`packages/patterns/src/collection/types/parts.ts:117`) |
| Views, edits, create | none |
| Selection actions | Open trace (`max: 1`) |
| Events | `search`, `timeRange`, in the same two slots as Traces |
| Pagination | yes |

**Parts.** A cell with no value shows a dash: "A cell of a field the record does not have shows a dash" (`packages/blocks/src/AGENTS.md:81`, `campaigns-2`; `packages/blocks/src/data/campaigns/campaigns-2/campaigns-cells.tsx:81`).

**Companions.** `record-preview-1` (span schema), opened by the row; `record-single-observability-1`, opened by Open trace, declared in wave 4.

### `observability-3` · Threads

| | |
|---|---|
| Serves | Observability: Threads |
| Category, group, number | `data`, `observability`, 3 |
| Title | Threads (not used in `catalog.ts`) |
| Description | One row per conversation, with its first question, last answer, turns, cost and status. |
| Domain | `observability` (new, see plan.md D-2) |
| Wave | 2 |
| Needs first | none |

**Main message.** What the conversation was about and whether its last turn failed.

**Record.** One row per conversation; each turn is one trace (https://mastra.ai/blog/introducing-thread-view).

| Field | Meaning | Source |
|---|---|---|
| `id` | thread id | https://docs.langchain.com/langsmith/threads |
| `firstInput` | preview of the first input | https://docs.langchain.com/langsmith/threads |
| `lastOutput` | preview of the last output | https://docs.langchain.com/langsmith/threads |
| `status` | error when the last trace failed | https://mastra.ai/reference/client-js/observability (SDK) |
| `turns` | turn count | https://docs.langchain.com/langsmith/threads |
| `tokens` | total tokens | https://docs.langchain.com/langsmith/threads |
| `cost` | total cost | https://docs.langchain.com/langsmith/threads |
| `startedAt` | first start | https://docs.langchain.com/langsmith/threads |
| `lastActivity` | latest end | https://mastra.ai/reference/client-js/observability (SDK, `endedAt`) |
| `userId` or `resourceId` | who | https://mastra.ai/reference/client-js/observability (SDK) |
| `feedback` | optional | https://docs.langchain.com/langsmith/threads |

The Mastra thread fields are from its SDK and are not confirmed as columns.

**Definition.**

| | |
|---|---|
| Layouts | `list` (default, the first key), `datatable` |
| `record.label` | `firstInput` |
| Columns | Thread, Turns, Cost, Last activity, Status, then Tokens, Started, User, Feedback (order: Own) |
| List fields | `layouts.list.fields`: turns, cost, last activity, status (`CollectionListLayoutInput`, `packages/patterns/src/collection/types/definition.ts:82-89`) |
| Filters | status, environment (catalog `environments`) |
| Sorts | last activity (`defaults.sort`, newest first), started |
| Groupings, views, edits, create | none |
| Selection actions | Open (`max: 1`) |
| Events | none |
| Pagination | yes |

**Parts.** `records.list` draws the first input as the title, the last output as the second line, and places `fields` on the right (`packages/patterns/src/collection/types/parts.ts:65-66`).

**Companions.** none; see D-O1.

### `observability-4` · Log Explorer

| | |
|---|---|
| Serves | Logs |
| Category, group, number | `data`, `observability`, 4 |
| Title | Log Explorer (not used in `catalog.ts`) |
| Description | Log lines in time order, filtered by level and entity, each one linked to its trace. |
| Domain | `observability` (new, see plan.md D-2) |
| Wave | 2 |
| Needs first | none |

**Main message.** The newest lines at warn level or above, in time order. The reference logger stores `warn` and above by default (https://mastra.ai/docs/observability/logging).

**Record.**

| Field | Meaning | Source |
|---|---|---|
| `id` | row key | Own |
| `time` | when | https://mastra.ai/docs/observability/logging |
| `level` | debug, info, warn, error, fatal | https://mastra.ai/docs/observability/logging (`fatal` is accepted by config); https://opentelemetry.io/docs/specs/otel/logs/data-model/ (severity ranges) |
| `entity.name`, `entity.type` | who wrote it | https://mastra.ai/docs/studio/observability.md (Studio) |
| `message` | text | https://mastra.ai/docs/observability/logging (`msg`) |
| `data` | structured data | https://mastra.ai/docs/observability/logging (extra data) |
| `metadata` | metadata | https://mastra.ai/docs/studio/observability.md (Studio) |
| `traceId`, `spanId` | correlation, optional | https://mastra.ai/docs/observability/logging |

**Definition.**

| | |
|---|---|
| Layouts | `datatable` |
| Density | `density: true` and `defaults.density: 'compact'` (`packages/patterns/src/collection/types/definition.ts:248`, `:277`) |
| Columns | Time, Level, Entity, Message |
| Filters | level (`multiple: true`), entity type (catalog `entityTypes`). Studio has both as multi-select (https://mastra.ai/docs/studio/observability.md) |
| Sorts, groupings, views, edits, create | none |
| Selection actions | Open (`max: 1`), Open trace (`max: 1`, `when: { traced: true }`) |
| Events | `search`, `timeRange`, `live` |
| Pagination | yes |

`when` reads a boolean field, so the block derives `traced` on every row, as `documents` does (`packages/blocks/src/AGENTS.md:92`). A missing field passes `when` (`packages/patterns/src/collection/lib/is-allowed-by.ts:3-12`). The action stays in the bar, disabled, when no selected line passes (`lib/selection-actions.ts`, `ids.length === 0`).

**Parts.**

- Message: `Text` from `@tc96/primitives/text` with `family="mono"` and `truncate` (`packages/primitives/src/components/text/text.tsx:25-27`, `:67-68`).
- `toolbarStart`: search (https://mastra.ai/docs/studio/observability.md, Studio).
- `toolbarEnd`: time range select and an optional Live `Switch`, rendered only when the app passes `live`. It reports `live`; the app streams by changing `records`. No live mode was found in the reference product. References: https://grafana.com/docs/grafana/latest/visualizations/explore/logs-integration/ ("Live"), https://vercel.com/docs/logs/runtime ("Live mode").
- `beforeRecords`: a log volume chart, a stacked `BarChart` by level from `@tc96/patterns/charts/bar-chart`, drawn only when the app passes `volume` (https://grafana.com/docs/grafana/latest/visualizations/explore/logs-integration/, "Logs volume").

**Companions.** `record-preview-1` (log line schema), opened by Open (side panel: https://docs.datadoghq.com/logs/explorer/side_panel/); `record-single-observability-1`, opened by Open trace, declared in wave 4.

### `observability-5` · Alert Rules

| | |
|---|---|
| Serves | Alerts |
| Category, group, number | `data`, `observability`, 5 |
| Title | Alert Rules (not used in `catalog.ts`) |
| Description | The alert rules with their condition, state, destinations and an on and off switch. |
| Domain | `observability` (new, see plan.md D-2) |
| Wave | 2 |
| Needs first | none |

**Main message.** Which alerts are open now.

**Record.** The reference product's list columns were not found, so the column set is `Own`.

| Field | Meaning | Source |
|---|---|---|
| `id` | row key | Own |
| `name` | rule name | https://mastra.ai/docs/mastra-platform/observability/alerts.md |
| `condition` | one line of text the app builds from threshold and window | https://mastra.ai/docs/mastra-platform/observability/alerts.md; as one line: Own |
| `watches` | traces, spans, scores, custom metric | https://mastra.ai/docs/mastra-platform/observability/alerts.md |
| `alertFor` | agent, tool, model, resource, user | https://mastra.ai/docs/mastra-platform/observability/alerts.md |
| `state` | open or closed | https://mastra.ai/docs/mastra-platform/alerts; other state sets: https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/state-and-health/ , https://docs.datadoghq.com/monitors/manage/status/ |
| `destinations` | names | https://mastra.ai/docs/mastra-platform/alerts |
| `lastChecked` | last evaluation | Own; the product checks every five minutes (https://mastra.ai/docs/mastra-platform/observability/alerts.md) |
| `enabled` | off stops checks | https://mastra.ai/docs/mastra-platform/observability/alerts.md |

**Definition.**

| | |
|---|---|
| Layouts | `datatable` |
| Columns | Alert (name, condition as caption), Watches, State, Destinations, Last checked, Enabled |
| Filters | state, watches |
| Views | all, open, disabled |
| Sorts, groupings | none |
| Edits | `enabled` |
| Selection actions | Enable, Disable, Close (`when` on a derived boolean `open`), Delete (destructive) |
| Create | New alert (`create`) |
| Pagination | yes |

**Parts.** Enabled is a `Switch` that reports `edit` on `enabled`, as the visibility switch of `inventory-1` (`packages/blocks/src/data/inventory/inventory-1/inventory-cells.tsx:180-199`).

**Companions.** `record-dialog-observability-1`.

### `observability-6` · Alert Activity

| | |
|---|---|
| Serves | Alerts |
| Category, group, number | `data`, `observability`, 6 |
| Title | Alert Activity (not used in `catalog.ts`) |
| Description | The history of fired alerts, with who each fired for, its severity and how long it stayed open. |
| Domain | `observability` (new, see plan.md D-2) |
| Wave | 3 |
| Needs first | none |

**Main message.** What fired, for whom and for how long.

**Record.** The reference product has an "Activity" tab with this history (https://mastra.ai/blog/introducing-incident-alerts).

| Field | Meaning | Source |
|---|---|---|
| `id` | event id | https://mastra.ai/docs/mastra-platform/api.md (webhook payload) |
| `alertName` | rule that fired | Own |
| `group` | agent, tool, model, resource or user it fired for | https://mastra.ai/docs/mastra-platform/observability/alerts.md |
| `severity` | level | https://mastra.ai/docs/mastra-platform/api.md |
| `status` | open or closed | https://mastra.ai/docs/mastra-platform/api.md (field), https://mastra.ai/docs/mastra-platform/alerts (values); other sets: https://docs.pagerduty.com/incident-management/incidents/overview , https://docs.datadoghq.com/incident_response/incident_management/investigate/describe.md |
| `summary` | one line | https://mastra.ai/docs/mastra-platform/api.md |
| `openedAt` | when it fired | https://mastra.ai/docs/mastra-platform/api.md (`createdAt`); use as opening time: Own |
| `closedAt` | when it closed, optional | Own |

**Definition.**

| | |
|---|---|
| Layouts | `datatable` |
| Columns | Alert (name, summary as caption), Fired for, Severity, Status, Opened, Closed (set and order: Own) |
| Filters | status, severity (D-O3) |
| Sorts | opened at |
| Groupings, views, edits, create | none |
| Selection actions | Open (`max: 1`, D-O6), Close (`when` on a derived boolean `open`) |
| Pagination | yes |

**Companions.** none.

### `record-dialog-observability-1` · Alert Rule Dialog

| | |
|---|---|
| Serves | Alerts, New alert |
| Category, group, number | `records`, `record-dialog-observability`, 1 |
| Title | Alert Rule Dialog (not used in `catalog.ts`) |
| Description | Creates an alert rule: what to watch, the threshold, the window and where to send it, with an optional backtest chart. |
| Domain | `observability` (new, see plan.md D-2) |
| Wave | 2 |
| Needs first | none |

**Main message.** When this alert would fire, and who it tells.

**Properties.** Schema first on `RecordDialogForm`, as `RecordDialogTasks1` (`packages/blocks/src/records/record-dialog-tasks/record-dialog-tasks-1/record-dialog-tasks-1.tsx`).

| Property | Kind | Source |
|---|---|---|
| name | title | https://mastra.ai/docs/mastra-platform/observability/alerts.md |
| watches | `select` | https://mastra.ai/docs/mastra-platform/observability/alerts.md |
| alert for | `select` | https://mastra.ai/docs/mastra-platform/observability/alerts.md |
| comparison: above, below | `select` | https://mastra.ai/docs/mastra-platform/observability/alerts.md (threshold); two-value list: Own |
| threshold | `number` | https://mastra.ai/docs/mastra-platform/observability/alerts.md |
| window | `select` | https://mastra.ai/docs/mastra-platform/observability/alerts.md |
| destinations | `tags`, options from the app (`packages/patterns/src/properties/lib/record-properties-schema.ts:66-69`) | https://mastra.ai/docs/mastra-platform/alerts |
| span type, optional, from the "…" menu | `select` | https://mastra.ai/docs/mastra-platform/observability/alerts.md |

- Past five rows the form splits into steps with `groups`, as the finance dialogs: "every property shown and, past five rows, split into steps with `groups`" (`packages/blocks/src/AGENTS.md:51`).
- The schema stays generic: "A schema stays generic: no property shown, hidden or retitled by another property's value" (`packages/blocks/src/AGENTS.md:202`). Span type is never tied to the value of watches.

**Backtest.** An optional chart in `children`, drawn only when the app passes `backtest`: points over 6 hours, 1, 2 or 7 days, range controlled by the app. It sends no notification (https://mastra.ai/docs/mastra-platform/observability/alerts.md). It is a `LineChart` with the metric and, as a second `dashed` series with a constant value, the threshold. The charts pattern has no reference line; `dashed` exists: "Draws the line dashed, for a plan or a forecast" (`packages/patterns/src/charts/line-chart.tsx:7-8`).

**Built with.** `@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-form`, `@tc96/patterns/record-dialog/core`, `@tc96/patterns/charts/line-chart`.

**Nearest layouts.** `record-dialog-tasks-1` (no chart, no steps).

**Companions.** none.

### `observability-dashboard-1` · Agent Observability Dashboard

| | |
|---|---|
| Serves | Settings: Dashboards |
| Category, group, number | `dashboards`, `observability-dashboard`, 1 |
| Title | Agent Observability Dashboard (not used in `catalog.ts`) |
| Description | A board of trace volume, latency, tokens, scores and cost over a period, each panel leading to the records behind it. |
| Domain | `observability` (new, see plan.md D-2) |
| Wave | 3 |
| Needs first | none |

**Main message.** The trace volume with its errors over the period.

**Regions, top to bottom.**

| # | Region | Shows first | Source |
|---|---|---|---|
| 1 | `DashboardHeader` with the period select; under it, an environment filter (`DashboardFilter`), since the header takes only the period and Export (`packages/blocks/src/dashboards/shared/types.ts:49-65`) | period | https://mastra.ai/docs/studio/observability.md (Studio, 24 hours to 30 days); filters: https://mastra.ai/docs/mastra-platform/observability/dashboards.md |
| 2 | Full-width panel: trace volume over time, stacked completed and error (D-O5) | total and error rate as the headline | https://mastra.ai/docs/studio/observability.md (Studio) |
| 3 | Three panels in a row: latency p50 and p95 as lines; token usage over time as an area; score trend as a line | cost is the headline of the token panel | https://mastra.ai/docs/studio/observability.md (Studio) |
| 4 | Two rankings side by side: cost per model, tokens per agent (`CategoryBarChart`) | largest first | https://mastra.ai/docs/studio/observability.md (Studio) |

- No row of KPI cards and no table. Each headline number lives in its panel and is not repeated.
- With `compare`, a headline shows its change against the previous period (https://mastra.ai/docs/mastra-platform/observability/dashboards.md, "Compare with the previous period").
- Each panel menu reports `onPanelAction(panelId, target)`, target traces, spans, logs or threads, and renders only with the callback (same URL, widget "Actions").
- Each chart gets `ariaLabel` and `ariaDescription`: "The dashboards pass the chart name and summary to the chart (`ariaLabel`, `ariaDescription`) and never wrap it in another `role=\"img\"`" (`packages/blocks/src/AGENTS.md:157`).

**Data.**

| Field | Meaning | Source |
|---|---|---|
| volume points | completed and error per bucket | https://mastra.ai/docs/studio/observability.md (Studio) |
| error rate | errors over total | Own |
| latency points | p50, p95 | https://mastra.ai/docs/studio/observability.md (Studio) |
| token points, cost | usage over time and its cost | https://mastra.ai/docs/studio/observability.md (Studio) |
| score points | scorer trend | https://mastra.ai/docs/studio/observability.md (Studio) |
| cost per model, tokens per agent | rankings | https://mastra.ai/docs/studio/observability.md (Studio) |

**Props and callbacks.** The five data sets above; `period`, `periodOptions`, `onPeriodChange`; `environment`, `environmentOptions`, `onEnvironmentChange`; `compare`; `onPanelAction`; `pending`, `error`, `onRetry` for the whole page; `locale`, `currency`, `labels`.

**Built with.** `dashboards/shared/dashboard-header`, `dashboard-filter`, `dashboard-panel`, `dashboard-error`, `format`; `@tc96/patterns/charts/area-chart`, `bar-chart`, `line-chart`, `category-bar-chart`, `chart-legend`.

**Nearest layouts.** Each of the six dashboards opens with a row of metric cards, and five of them hold a table. This one is a board of panels, with neither.

| Block | Cards | Table |
|---|---|---|
| `revenue-dashboard-1` | `revenue-dashboard-1.tsx:181-189` | `:255` |
| `fulfillment-dashboard-1` | `fulfillment-dashboard-1.tsx:138-146` | `:224` |
| `team-dashboard-1` | `team-dashboard-1.tsx:133-141` | `:240` |
| `crm-dashboard-1` | `crm-dashboard-1.tsx:94-125` | `:166`, inside a panel; it ends in panels |
| `finance-dashboard-1` | `finance-dashboard-1.tsx:235`, `:247`, two rows | `:507` |
| `legal-dashboard-1` | `legal-dashboard-1.tsx:157-164` | none |

**Companions.** none.

### `record-single-observability-1` · Trace Page

| | |
|---|---|
| Serves | Observability: Traces, one trace |
| Category, group, number | `records`, `record-single-observability`, 1 |
| Title | Trace Page (not used in `catalog.ts`) |
| Description | One trace as a waterfall of its spans, with the input, output and error of the selected one. |
| Domain | `observability` (new, see plan.md D-2) |
| Wave | 4 |
| Needs first | GAP-3 (waterfall pattern: nested rows with a bar on one shared time axis), GAP-2 (code block primitive) |

**Main message.** Where the time of the request went, and the step that failed.

**Regions, top to bottom.**

| # | Region | Content | Source |
|---|---|---|---|
| 1 | Header | name, status, started, duration, entity, tokens, cost | fields of `observability-1` |
| 2 | Header menu | Download JSON; Open thread, only with a thread id | https://mastra.ai/docs/studio/observability.md (Studio); thread id: https://mastra.ai/reference/client-js/observability (SDK) |
| 3 | Body: span tree as a waterfall | per row: expand control, span name with type icon, duration, bar on the time of the whole trace; a failed span is marked | https://mastra.ai/blog/introducing-thread-view (Studio, span tree); https://docs.datadoghq.com/tracing/trace_explorer/trace_view/ ; https://grafana.com/docs/grafana/latest/explore/trace-integration/ ; https://docs.sentry.io/concepts/key-terms/tracing/trace-view/ ; https://docs.honeycomb.io/investigate/analyze/explore-traces/ |
| 4 | Sidebar: selected span | type, model, started, duration, time to first token; Input and Output in code blocks; attributes and metadata as label and value rows; the error when there is one | https://mastra.ai/reference/observability/tracing/spans (fields; the click detail is snippet only) |

**Props and callbacks.** The trace and its spans; `selectedSpanId`, `onSelectedSpanChange` (the app's); which spans are open is the block's; `onAction` for download and open thread; `pending`, `error`, `onRetry`; `locale`, `currency`, `labels`.

**Built with.** `@tc96/patterns/page/composition/single-shell/single-shell`; the waterfall (GAP-3) and code block (GAP-2) do not exist yet.

**Nearest layouts.** The record pages: `record-single-finance-2` has properties, notes and activity (`packages/blocks/src/records/record-single-finance/record-single-finance-2/record-single-finance-2.tsx:92-152`). This page has no activity and no notes; its body is one visualization.

**Companions.** none.

### `record-single-observability-2` · Thread Page

| | |
|---|---|
| Serves | Observability: Threads, one thread |
| Category, group, number | `records`, `record-single-observability`, 2 |
| Title | Thread Page (not used in `catalog.ts`) |
| Description | A whole conversation in order, read-only, with the numbers and the trace of each turn. |
| Domain | `observability` (new, see plan.md D-2) |
| Wave | 5, confirm with the owner before building (D-O1) |
| Needs first | none |

**Main message.** What was asked and answered, and which turn failed.

**Regions, top to bottom.**

| # | Region | Content | Source |
|---|---|---|---|
| 1 | Body: turns in order | question, answer, duration, tokens, cost, a link that opens the trace; a failed turn is marked; no composer | https://mastra.ai/blog/introducing-thread-view ("Open full thread"); https://docs.langchain.com/langsmith/view-traces ("Turns") |
| 2 | Sidebar | turns, total tokens, cost, user or resource, first and last activity | fields of `observability-3` |

**Props and callbacks.** The thread and its turns; `onOpenTrace(traceId)`; `pending`, `error`, `onRetry`; `locale`, `currency`, `labels`.

**Built with.** The `chat/conversation` files by path, as `ChatThread` does: "`ChatThread`, in `ai-agents/chat-conversation/shared/`, imports the COSS chat files of the `chat/conversation` pattern by path (`@tc96/patterns/chat/conversation/chat-conversation`, `chat-message`, `chat-message-text`, `chat-states`, `chat-typing-indicator`, `hooks/use-chat-scroll`)" (`packages/blocks/src/AGENTS.md:126`).

**Nearest layouts.** `chat-conversation-1` (`packages/blocks/src/ai-agents/chat-conversation/chat-conversation-1/`). This page is read-only and shows the numbers of each turn.

**Companions.** none.

### `observability-7` · Trace Intelligence Index

| | |
|---|---|
| Serves | Intelligence |
| Category, group, number | `data`, `observability`, 7 |
| Title | Trace Intelligence Index (not used in `catalog.ts`) |
| Description | One row per agent with how many traces were analyzed, how many signals are ready and whether it is still collecting or processing. |
| Domain | `observability` (new, see plan.md D-2) |
| Wave | 5, confirm the reading with the owner first (D-O2) |
| Needs first | none |

**Main message.** Which agents have themes to read.

**Record.** The feature is a private beta in the reference product.

| Field | Meaning | Source |
|---|---|---|
| `id`, `agent` | one row per agent | https://mastra.ai/docs/mastra-platform/observability/trace-intelligence.md |
| `analyzedTraces` | analyzed trace count | same URL |
| `signalsReady` | how many signals are ready | same URL |
| `status` | collecting, processing. "Ready" is said of a signal there, not of the row | same URL |
| `updatedAt` | last update | same URL |

**Definition.** `datatable`; columns Agent, Analyzed traces, Signals ready, Status, Last update; no filters, groupings, edits or create; sorts: Own, last update; selection Open (`max: 1`); pagination. The source index has search and sort (same URL).

**Companions.** none; Open leads to `observability-dashboard-2` of that agent.

### `observability-dashboard-2` · Trace Themes Dashboard

| | |
|---|---|
| Serves | Intelligence |
| Category, group, number | `dashboards`, `observability-dashboard`, 2 |
| Title | Trace Themes Dashboard (not used in `catalog.ts`) |
| Description | The themes of one agent's traces by signal, how their share moved and which entered or left. |
| Domain | `observability` (new, see plan.md D-2) |
| Wave | 5, confirm the reading with the owner first (D-O2) |
| Needs first | none |

**Main message.** How the share of each theme moved over the period.

**Regions, top to bottom.** Source of all: https://mastra.ai/docs/mastra-platform/observability/trace-intelligence.md.

1. Header: a signal toggle (goal, outcome, behavior, sentiment; controlled) and the period.
2. Each theme's share across the range as a stacked `AreaChart` (the source's "Lifelines").
3. Themes of the selected signal: name, share of the traces, change since the previous snapshot; a badge only on a theme that entered or left (the source's "Compare").
4. Selected theme (`selectedThemeId`, controlled): description and example trace summaries, each opening its trace.

**Data.**

| Field | Meaning | Source |
|---|---|---|
| theme `name`, `description`, `share` | theme details | https://mastra.ai/docs/mastra-platform/observability/trace-intelligence.md |
| `change`, entered or left | against the previous snapshot | same URL ("Compare") |
| share points | share per snapshot | same URL ("Lifelines") |
| examples | example trace summaries; trace id to open | same URL; trace id: Own |

**Props and callbacks.** `signal`, `onSignalChange`; `period`, `periodOptions`, `onPeriodChange`; `themes`; `selectedThemeId`, `onSelectedThemeChange`; `onOpenTrace(traceId)`; `pending`, `error`, `onRetry`; `locale`, `labels`.

**Built with.** `dashboards/shared/dashboard-header`, `dashboard-filter`, `dashboard-panel`; `@tc96/patterns/charts/area-chart`, `chart-legend`.

**Nearest layouts.** `observability-dashboard-1`. This one is about one agent, has one chart and a list with a selection.

**Companions.** none.

## Schemas added to an existing block

"Another arrangement is a new schema, not a new block" (`packages/blocks/src/AGENTS.md:54`). A variation of `record-preview-1` is a `<variation>-schema-ui.ts` file next to the block, exported from its `index.ts` with the block name, as `campaign-schema-ui.ts` exports `recordPreview1CampaignSchema`. Its sections are group schemas; a `slot` section or field draws what no field kind does (`packages/patterns/src/record-preview/lib/record-preview-schema.ts:17-23`).

| File, export | Used by | Sections |
|---|---|---|
| `log-schema-ui.ts`, `recordPreview1LogSchema` | `observability-4` | Message (full text); Data (structured data and metadata as label and value); Trace (trace id and span id, each opening its page) |
| `span-schema-ui.ts`, `recordPreview1SpanSchema` | a span row of `observability-2`, without leaving the list | Properties; Input; Output; Attributes |

- Data, metadata and Attributes are `slot` sections: their keys are known only at run time, and a group schema lists its fields ahead.
- Trace id and span id are `slot` fields: a `text` field has no link.
- Long text fits: a `text` field with `multiline` "Shows the whole text under the label, wrapped and with its line breaks; it is read-only" (`packages/patterns/src/record-group/lib/record-group-schema.ts:72-73`).
- Monospace does not: the field has no font option. Monospace input, output and data wait for GAP-2.
- Fields come from the field sources of `observability-4` and `observability-2`. Input, Output and Attributes: https://mastra.ai/reference/observability/tracing/spans.

## Vocabulary to add

Present in `packages/core/src/vocabulary.ts` and reused: states `open`, `closed`, `failed`.

| Set | Values with no label |
|---|---|
| Trace and thread status | success, error |
| Span outcome | success, error, abort, limit, unknown |
| Log level | debug, info, warn, error, fatal |
| Alert severity | values unknown (D-O3) |
| Intelligence lifecycle | collecting, processing |
| Theme change | entered, left |

## Not planned

- A list of saved dashboards and an editor of widgets. The reference product lets a person add widgets and views; a block is one use case with fixed regions (`BLOCK-01`, `BLOCK-02`).
- Cursor loading and a date-range filter in `Collection`. Time range is a toolbar select; paging is by page.
- The advanced alert settings: "Skip agents with fewer than", "Recovers below" or "Recovers above", "Wait for late data" (https://mastra.ai/docs/mastra-platform/observability/alerts.md).
- "Repeat" in the alert dialog: the source gives it to platform alerts only, and the dialog creates an observability alert (same URL).
- A block for e-mail destinations of alerts. One kind of row is not a use case of its own; it waits for the owner to ask.
- The flow chart of themes (nodes are themes, ribbons are traces shared between themes of two signals). The charts pattern has no flow or alluvial chart (GAP-4).

## Open decisions

| Id | Question | Options | Recommended | Why |
|---|---|---|---|---|
| D-O1 | Build the Thread Page, given how close it is to `chat-conversation-1`? | build; drop; a schema or variation elsewhere | ask the owner before wave 5 | It differs only by being read-only and by the numbers per turn (`BLOCK-10`) |
| D-O2 | What does "Intelligence" mean? | trace themes (reference product); anomaly and root cause (https://docs.datadoghq.com/watchdog/alerts/ ; https://docs.sentry.io/product/ai-in-sentry/seer/root-cause-analysis/ , snippet only) | trace themes, after the owner confirms | The reference product uses the word so; it is a private beta there |
| D-O3 | What are the alert severity values? | from the app as a catalog; a fixed set | open | The payload lists `severity` with no values |
| D-O4 | Does `observability-4` start with a level filter? | `defaults.filters` warn, error, fatal; none | open | The main message says warn or above; no filter default is decided |
| D-O5 | Which chart draws trace volume? | stacked `BarChart`; stacked `AreaChart` | open | No source names the mark |
| D-O6 | What does Open show on a fired alert? | a preview schema; the rule; the source link of the payload | open | No screen of an incident was found |

## Conflicts found

What the writing of this section found against the decisions it was given. All were settled in the specs above; each line says how.

- **Destinations.** `settings-integration-1` already has "send test" (`settings-integration-1.tsx:54`); only `settings-integration-2` lacks it. E-mail has no block (Coverage, Not planned).
- **Dashboards claim.** "Opens with four KPI cards and ends in a table" was true of three dashboards only. The Nearest layouts table of `observability-dashboard-1` now lists the six.
- **Grouping by model and grouped order.** `observability-2` writes a `none` group and orders the rows of a grouped table, as `projects` and `calendar-1`.
- **Spans environment.** The record gained `environment`, a filterable field of the source API.
- **Waves.** The trace page is declared as a companion in wave 4, not in wave 2.
- **Lifecycle.** The status of `observability-7` is collecting or processing; "ready" is a count of signals.
- **Label and value rows, links.** `slot` sections and `slot` fields in the two preview schemas.
- **Repeat.** Removed from the alert dialog (Not planned).
