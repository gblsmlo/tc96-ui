# Sources: Mastra platform, screen by screen
Read on 2026-12-28 through a fetch tool that summarizes pages: check exact UI labels on the linked page before using them as copy.

- "snippet only": seen in a search summary, the page was not read for it.
- "Studio": the Mastra Studio UI, which may differ from the hosted platform dashboard.
- "CLI", "SDK", "API": the fact comes from that surface, not from a screen.
- URL prefix `P` = https://mastra.ai/docs/mastra-platform

## Dashboards
| Field, state, control or view | Meaning | Source URL |
|---|---|---|
| "Dashboards" at organization and project level | organization shows all projects; project shows its own; each has its own default | P/observability/dashboards.md |
| Default dashboard "Metrics" | general application health; cannot be renamed or deleted; name reserved | same |
| Filter bar: time range, project, filters | apply to every widget; kept in the URL, not in the dashboard | same |
| "Save filters for next time" | keeps filters in the browser | same |
| Organization dashboard filtered to one project | read-only | same |
| Widget types: chart, KPI, scores card | up to 20 per dashboard | same |
| Data sources: Traces, Spans, Scores, Custom metrics | total, over time, per group, percentiles (custom metrics) | same |
| "Add view" (tabs), up to 8 queries per view | each view has its own data | same |
| "Compare with the previous period" | switch on KPI widgets | same |
| Widget "Actions" (under "Card metadata & actions") | opens Traces, Spans, Logs or Threads filtered to the widget data; "Open in…" button or click on a bar or point | same |
| "Create alert" | organization admins; opens the alert form prefilled | same |
| "Add widget", "Save" | layout changes save automatically; editor changes need Save | same |
| Organization limit | some widgets limited to 14 days | same |

### Studio metrics dashboard
| Field, state, control or view | Meaning | Source URL |
|---|---|---|
| Date range: last 24 hours to 30 days | period | https://mastra.ai/docs/studio/observability.md |
| Top row: total agent runs, model cost, token consumption, average scorer performance | KPIs | same |
| Cards: model usage and cost per model; token usage per agent; token usage over time with cost; trace volume (completed, error); latency p50 and p95; scorer trends | charts | same |

## Traces and Spans
| Field, state, control or view | Meaning | Source URL |
|---|---|---|
| "Traces" | one item per request, such as an agent or workflow run | P/observability/dashboards.md |
| "Spans" | every step: model calls, tool calls, workflow steps | same |
| Filters: time range, primitive type, environment, status, score, feedback, "and more" | Traces tab, platform and Studio | https://mastra.ai/blog/introducing-trace-queries |
| "contains words" operator; Traces: Any span content, Span input, Span output, Span error | content search | P/observability/overview.md |
| Spans: Any Content, Input, Output, Error | content search | same |
| Search limits: 5 words, 256 characters, 120 days; over 7 days can take up to a minute | search behavior | same |
| Retention: six months (may change for monthly plans) | traces | same |
| "Columns" menu: input, entity, duration, input tokens, output tokens, estimated cost, custom metadata | Studio trace list; saved in browser | https://mastra.ai/docs/studio/observability.md |
| "Branches" view | Studio view; token and cost columns hidden | same |
| "Download trace JSON" | every span with input, output, metadata, attributes | same |
| Trace row previews: inputPreview, outputPreview, errorPreview (100 chars), threadId, resourceId | SDK light list | https://mastra.ai/reference/client-js/observability |
| status: success or error | derived from whether an error was recorded (API) | https://mastra.ai/reference/observability/tracing/trace-query |
| outcome: success, error, abort, limit, unknown (examples); stopReason e.g. max_steps | how a span ended (API) | same |
| Filterable fields: traceId, threadId, resourceId, runId, sessionId, userId, serviceName, entity, name, spanType, environment, durationMs, timeToFirstTokenMs, tags, metadata.<key>; span: model, provider | query API | same |
| Span: id, traceId, name, type, startTime, endTime, attributes, metadata, input, output, errorInfo, requestContext, isEvent | span data model | https://mastra.ai/reference/observability/tracing/spans |
| Exported span: parentSpanId, model, provider, outcome, stopReason, timeToFirstTokenMs, errorCount | span data model | same |
| "span tree" | nested steps, model calls, timestamps (Studio) | https://mastra.ai/blog/introducing-thread-view |
| Click a span: input, output, attributes and metadata | detail panel; snippet only | https://mastra.ai/reference/observability/tracing/spans (search summary) |

## Threads
| Field, state, control or view | Meaning | Source URL |
|---|---|---|
| Thread turn | each agent call with `thread` and `resource` is one turn and one trace | https://mastra.ai/blog/introducing-thread-view |
| Thread view | messages of the turn beside the span tree (Studio, agent traces with a thread) | same |
| "Highlight spans" | on message hover; fades the rest of the tree | same |
| "Open full thread" | whole conversation in order | same |
| Thread row: firstTraceId, lastTraceId, traceCount, inputPreview, outputPreview, errorPreview, timeToFirstChunkMs, timeToFirstTokenMs | SDK query, not confirmed as columns | https://mastra.ai/reference/client-js/observability |
| Thread status success or error | error when the last started trace's root span errored | same |
| Filters: threadId, resourceId, userId, sessionId, serviceName, environment, entity, status, startedAt, endedAt, traceCount; sort by startedAt or endedAt (default endedAt desc); 25 per page, max 100 | SDK query | same |

## Logs
| Field, state, control or view | Meaning | Source URL |
|---|---|---|
| Search: message content and entity names, including trace IDs | Studio | https://mastra.ai/docs/studio/observability.md |
| Date presets: last 24 hours to 30 days | Studio | same |
| Multi-select filters: level, entity type; plus entity name | Studio | same |
| Detail panel: full message, structured data, metadata; jump to trace and span timeline | Studio, when correlated | same |
| Levels debug, info, warn, error (config also accepts fatal) | `logging.level` defaults to warn; lower levels not stored | https://mastra.ai/docs/observability/logging |
| Record: level, time, name, msg, extra data, trace_id, span_id | PinoLogger output | same |

## Alerts
| Field, state, control or view | Meaning | Source URL |
|---|---|---|
| "Alerts" sidebar item; "New alert" then "Observability alert" | creation | https://mastra.ai/blog/introducing-observability-alerts |
| Templates (e.g. "Tool failures") or "Start blank" | starting point | same |
| "Watch": Traces, Spans (optional span type), Scores, Custom metrics | what is measured | P/observability/alerts.md |
| "Alert for" | split per agent, tool, model, resource or user; up to 50 groups | same |
| Filters "Primitive name", "is any of", "is none of" | narrow the data | same |
| Threshold and window (e.g. one hour; since midnight) | condition; window ends at check time | same |
| "Backtest chart": 6h, 1d, 2d, 7d | replays past data, no notifications | same |
| "Advanced": "Skip agents with fewer than", "Recovers below"/"Recovers above", "Wait for late data" | tuning | same |
| Checks every five minutes; enable switch by the name | off stops checks | same |
| States Open, Closed | threshold crossed; recovered or closed by hand | P/alerts |
| Destinations: Slack, email, webhooks; PagerDuty | shared by both alert types; PagerDuty listed by the docs, "coming" in the older blog | P/alerts and https://mastra.ai/blog/introducing-incident-alerts |
| "Repeat" | platform alerts only: resend limit while open | P/observability/alerts.md |
| Platform alerts: failed deploy, stopped service, too many 5xx, usage threshold | event alerts | P/alerts, P/observability/alerts.md, P/api.md |
| "Activity" tab | history of fired alerts | https://mastra.ai/blog/introducing-incident-alerts |
| "Destinations" tab | manage destinations, send test notification | same |
| "Alerts", "Destinations", "Activity" tabs under organization settings | location; snippet only | P/alerts (search summary) |
| Webhook payload: id, version, type, createdAt, fingerprint, severity, status, summary, source, data, links | alert event shape | P/api.md |
| Only organization admins create, change, close, delete | members and viewers read | P/alerts |

## Intelligence (Trace Intelligence, private beta)
| Field, state, control or view | Meaning | Source URL |
|---|---|---|
| "Intelligence" sidebar item | opens the entity index (agents), search and sort | P/observability/trace-intelligence.md |
| Entity index: analyzed trace count, ready and enabled signals, lifecycle status (collecting, processing), last update | one row per agent | same |
| "Goal" | what the user wants done | same |
| "Outcome" | final state: completed, partial, blocked, failed, unresolved, unclear | same |
| "Behavior" | observable agent actions: tool use, omissions, retries, failures, recovery | same |
| "Sentiment" | user's emotional state or attitude | same |
| "Signal settings" | organization admins manage custom signals | same |
| Flow chart node = theme | count of distinct traces in the selected snapshot | same |
| Theme details | description, share of snapshot, paged example summaries, trend | same |
| Ribbons | shared trace counts between themes of adjacent columns | same |
| "Other", "Noise" | merged small themes; summaries with no recurring theme | same |
| "Play", snapshot timeline, "Clear filter" | animate, pick snapshot, restore flow | same |
| "Compare" | themes that grew, shrank, entered or left between two points | same |
| "Lifelines" | each theme's share across the range | same |
| About 100 completed traces per agent | before first themes | same |

## Connect
| Field, state, control or view | Meaning | Source URL |
|---|---|---|
| "Connect" page | lists connections and recent agent requests through them | https://mastra.ai/blog/introducing-mastra-connect |
| Connection: organization-owned, attachable to several projects, display name, ID | fields | P/connect.md |
| Status: active, needs reauthorization, unconnected; "coming soon" | CLI colors green, yellow, grey | https://mastra.ai/reference/cli/mastra |
| Each proxied tool call is recorded; arguments and results are not logged | request log | P/connect.md |
| add (waits until active, optional name), remove (unlinks from project, keeps org connection) | CLI; reauthorize = remove then add (snippet only for reauthorize) | https://mastra.ai/reference/cli/mastra |
| Plan limits: 5 Free, 10 Starter, 50 Team; extra $0.50 | connections | https://mastra.ai/blog/introducing-mastra-connect |

## Databases
| Field, state, control or view | Meaning | Source URL |
|---|---|---|
| Project Settings, "Databases" section, "Add database" | location and creation | https://mastra.ai/blog/introducing-managed-databases |
| "Database" tab, one card per database: reads, writes, storage for the billing period | usage, metered continuously, rolled up daily | same |
| Providers Turso, Neon, Postgres; MongoDB coming | provider | P/database.md |
| Status "provisioning", "ready" | lifecycle | same |
| Scope environment (default) or project (Turso and Neon) | attachment | same |
| Name, environment, provider | set when attaching | same |
| Region | from the environment region; project scope takes a provider region ID (e.g. fra) | same |
| TURSO_DATABASE_URL + TURSO_AUTH_TOKEN, or DATABASE_URL | injected at runtime; masked by default, reveal on request | same |
| Delete | irreversible, removes data and variables; admin role | same |
| list: provider, status, scope, injected variable names; show: connection variables; create prints provider error on failure | CLI | https://mastra.ai/reference/cli/mastra |
| Free tiers and rates per provider (Turso: 1M rows written, 1GB; Neon: 5 compute-hours, 1GB) | monthly | https://mastra.ai/blog/introducing-managed-databases |

## Workspaces (filesystem and sandbox)
| Field, state, control or view | Meaning | Source URL |
|---|---|---|
| "Workspaces" tab, per environment | bucket and sandbox | P/workspaces.md |
| "Enable workspaces" | for projects not opted in | same |
| Bucket status and contents | status values not listed | same |
| Upload, download, delete | bucket actions | same |
| Recent sandbox sessions: command, exit code, duration | session list | same |
| Provisioning failure with "Retry" | error state | same |
| Sandbox status: pending, initializing, ready, starting, running, stopping, stopped, destroying, destroyed, error | SDK, not confirmed on screen | https://mastra.ai/reference/workspace/platform-sandbox |
| getInfo: id, provider, status, createdAt, sandboxId, providerResourceId, platformStatus | SDK | same |
| idleTimeoutMinutes, command timeout | SDK limits | same |
| Alpha; billed as project CPU time and egress | availability and cost | https://mastra.ai/blog/introducing-managed-sandboxes-and-filesystems-for-mastra-platform |

## Deploys
| Field, state, control or view | Meaning | Source URL |
|---|---|---|
| Status: queued, building (GitHub), uploading, starting, deploying, running; failed, cancelled, crashed, stopped | lifecycle; builds over 15 minutes fail | P/deploy/server.md |
| Deploy history row: status, environment, timestamp, active | newest first (CLI) | P/deploy/environments.md |
| Environment list: name, region, active deploy status, managed variables | (CLI) | same |
| Environment list JSON: id, name, slug, type, region, branch, URLs, managed variable names, latest status | (CLI) | https://mastra.ai/reference/cli/mastra |
| "Setup" page: one row per target (Studio, Server), live status badge, link to deploy detail | project screen | P/deploy/github.md |
| Commit SHA, branch, PR number, source push or "GitHub Workflow" | per deploy | same |
| "Show logs" | build and runtime logs inline; polls every 3 seconds while active | same |
| "Deploy from GitHub": Studio, Server or both, branch | manual deploy | same |
| Redeploy a prior successful artifact from the dashboard | rollback | P/deploy/overview.md |
| restart, pause (server), delete environment | CLI | https://mastra.ai/reference/cli/mastra |
| Server URL (stable), "/health" | endpoint and check | P/deploy/server.md |
| Sleeps after about 10 idle minutes; "Persistent Server" add-on | always on | same |
| "Secret" toggle on variables | environment variables | P/deploy/environments.md |
| Regions: us (pdx default, iad, sfo), eu (ams) | residency | P/deploy/regions.md |

## Server health (monitoring)
| Field, state, control or view | Meaning | Source URL |
|---|---|---|
| Requests view under "Observability", one per environment | monitoring | https://mastra.ai/blog/introducing-server-health-for-mastra-platform |
| Request volume | total | same |
| Mean and p95 request duration | latency KPIs | same |
| Response statuses over time | chart | same |
| Latency percentile breakdowns | chart | same |
| Heavily trafficked endpoint counts | ranking | same |

## Gateway usage and limits
| Field, state, control or view | Meaning | Source URL |
|---|---|---|
| "Gateway" > "Query": model, provider, tokens, cost, every provider attempt | one row per request | P/gateway/usage-and-limits.md |
| `x-request-id` | find one request | same |
| Prompts, completions, images, audio not stored | log content | same |
| Spend cap (organization), separate from auto top-up limit | 402 `spend_limit_reached` | same |
| Rate limits per key: 2,000/min, 400/10 s; optional organization per-minute cap | 429 with scope key, organization, upstream_provider | same |
| 3% fee on credit inference, waived through 2026-12-31; 402 `insufficient_credit` | credits | same |
| API: usage logs, log facets, request detail, activity, memory activity | endpoints only, no schemas | https://mastra.ai/reference/mastra-platform/api |
| "Gateway" > "API keys" (project or organization): label, expiry, allowed models, disable failover, spend limit (daily, weekly, monthly, lifetime), region US/EU, zero data retention | key fields | P/gateway/keys-and-byok.md |
| Rename; rotate (organization keys); revoke. Shown once | key actions | same |
| "Gateway" > "BYOK": provider key, assigned projects, expiry, spend limit; inactive state | own provider keys | same |
| "Gateway" > "Settings", "Zero data retention", "Turn on" | organization setting | same |
| `MASTRA_GATEWAY_API_KEY` injection on/off, allowed models | project setting | same |

## Billing
| Field, state, control or view | Meaning | Source URL |
|---|---|---|
| "Billing" at projects.mastra.ai | add credits, auto top-up | P/gateway/usage-and-limits.md |
| "No credits left", "Add credits" | Studio state when a run fails | same |
| Credits API: outOfCredits, remainingUsd, byok, topUpUrl | balance | same |
| Plans Free $0, Starter $25, Team $250, Enterprise custom; per workspace per month | plan and price | https://mastra.ai/pricing |
| Overage rates: memory $0.25/GB-h, vCPU $0.25/h, connections $0.50, egress $0.10/GB, observability $10/100K events | usage lines | same |
| Allowances per plan (Free/Starter/Team): egress 10/25/50 GB, events 100K/250K/10M | usage meters | same |
| Projects: serverless, or dedicated Small $25, Medium $100, Large $200; storage $10/GB | per project cost | same |
| Usage grants reset on the first day of each calendar month; proration daily | usage reset (terms, unless an order form differs) | https://mastra.ai/terms-of-service |
| Subscription billed per cadence (monthly self-serve Teams); auto-renews; cancel takes effect at period end | billing period | same |
| Invoices by Mastra or its payment processor; Stripe, Mercury | terms only, no screen described | same |
| Admins check plan usage for the current period, switch plan, buy Gateway credits | Platform MCP, finished in the dashboard | https://mastra.ai/blog/introducing-mastra-platform-mcp |

## Organization, team, access tokens
| Field, state, control or view | Meaning | Source URL |
|---|---|---|
| Roles Admin, Member, Viewer | admin: members, billing, alerts, org settings; member: projects, deploys, Gateway, integrations, tokens; viewer: read | P/team-members.md |
| "Team" page, "Members" list | change role, remove | same |
| "Invite member", "Send invite", shareable link | admins | same |
| "Invitations": Pending; "Revoke"; link single use, 7 days | invitation states | same |
| "Leave organization"; at least one admin | constraint | same |
| Organization settings, "API Keys" | access tokens | P/access-tokens.md |
| Token list: name, creation date, last used | columns | same |
| "Create API key": name, "Create", copy once | creation | same |
| Remove icon, "Revoke" | immediate, irreversible | same |
| Admins and members create; viewers cannot; token ends if creator leaves | permissions | same |
| `--permission databases:write` | CLI token permission, admins grant | https://mastra.ai/reference/cli/mastra |
| "GitHub App" section in organization settings | install and pending requests; snippet only | P/deploy/github |
| Project "Repository" setting, "Unlink" | project settings | P/deploy/github.md |

## Could not verify
- Organization-level "Actions", "Jobs", "Accounts": search on mastra.ai "Mastra platform organization settings Actions Jobs Accounts dashboard" found none. "Jobs" exists only as Gateway video jobs.
- Danger zone and organization deletion: not in team-members.md or in the search "delete organization danger zone settings".
- Invoices screen, "Current Plan" and "Usage resets" labels, billing period screen, auto top-up fields: mastra.ai/pricing, usage-and-limits.md, terms-of-service (last 16K characters not read), search "billing page invoices usage resets billing period plan".
- Hosted platform Logs page (columns, filters, live mode): only Studio and SDK facts found. No live mode found anywhere. Tried client-js/logs, client-js/observability, two searches.
- Platform Traces and Spans list default columns, one-trace view (timeline vs tree), span detail tab names: observability/overview.md, studio/observability.md, two searches.
- Threads list screen: no columns documented.
- Alerts list columns and incident detail: alerts.md, P/alerts, incident-alerts blog.
- Connect per-connection and per-request fields on screen.
- Database list columns and connection-string UI beyond the CLI and variables.
- Filesystem object fields (name, size, date) and sandbox session states on screen.
- Server health column names, filters and time ranges.
- Gateway Query filters, column labels and log retention.
- "Infrastructure" heading: not found on any opened page.
- Partly unread long pages: reference/cli/mastra (one section between calls), trace-query (last 3K), connect/providers.
