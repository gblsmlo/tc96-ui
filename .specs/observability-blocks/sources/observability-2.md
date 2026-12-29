# Sources: observability, second pass
Read on 2026-12-28 through a fetch tool that summarizes pages: check exact UI labels on the linked page before using them as copy.

All URLs below were opened through WebFetch unless a row says "snippet only". WebFetch returns a small model's reading of each page, so check exact UI labels on the page before fixing them in the spec.

## 1. Traces list columns
| Field or control | Meaning | Source |
|---|---|---|
| SigNoz Traces View: "Root service name", "Root operation name", "Root duration", "Number of spans", "Trace ID" | one row per trace | https://signoz.io/docs/userguide/traces/ |
| SigNoz List View: Timestamp (cannot be removed), "Options" button | one row per span; columns added, removed, reordered | same |
| Mastra Studio "Columns" menu: Input, Entity, Duration, Input tokens, Output tokens, Estimated cost, custom metadata | optional columns of the trace list | https://mastra.ai/docs/studio/observability.md |
| Datadog List view | one row per span; default sort by timestamp, newest first; columns sorted, removed, added from facets; default columns not listed | https://docs.datadoghq.com/tracing/trace_explorer/visualize/ |
| Sentry tabs "Span Samples", "Trace Samples", "Aggregates" | editable span columns, sortable headers | https://docs.sentry.io/product/explore/traces/ |
| Honeycomb "Traces" tab | up to 10 slowest matching traces, each with trace button and Trace ID | https://docs.honeycomb.io/investigate/analyze/explore-traces/ |
| Langfuse filter fields: name, type, level, model, environment, user, session, tags, trace name, version; latency, cost, tokens | filters and chart metrics, not confirmed as columns | https://langfuse.com/docs/observability/features/events-table-charts |
| LangSmith tabs "Threads", "Traces", "Runs" | change what the table shows; columns not listed | https://docs.langchain.com/langsmith/view-traces |

## 2. Parent span id
| Field | Meaning | Source |
|---|---|---|
| `parent_span_id` (OTLP proto, Span message) | span_id of the parent; empty on a root span | https://raw.githubusercontent.com/open-telemetry/opentelemetry-proto/main/opentelemetry/proto/trace/v1/trace.proto |

## 3. One trace
| View or part | Meaning | Source |
|---|---|---|
| Datadog views: "Flame Chart" (default; this page does not say "Flame Graph"), "Span List", "Waterfall", "Map" | four visualizations | https://docs.datadoghq.com/tracing/trace_explorer/trace_view/ |
| Datadog waterfall row | duration bar (share of trace), ms, service, resource, HTTP status if any, color by service/host/container, chevron | same |
| Datadog Span List row | grouped by resource/service: span count, average duration, execution time, % of trace time | same |
| Datadog side panel: "Span Info", "Infrastructure", "Logs", "Processes", "Network", "Security", "Profiles", "Span Links" | tabs of the selected span | same |
| Jaeger views: "Trace Timeline", "Trace Graph", "Trace Statistics", "Trace Spans Table", "Trace Flamegraph", "Trace Logs", "GenAI View" | view menu (source code, not docs) | https://raw.githubusercontent.com/jaegertracing/jaeger-ui/main/packages/jaeger-ui/src/components/TracePage/TracePageHeader/AltViewOptions.tsx |
| Jaeger span detail: "Tags"/"Attributes", "Process"/"Resource", "Logs"/"Events", "References"/"Links", "Warnings", "Duration", "Start" | second label applies with OTel terms on (source code) | https://raw.githubusercontent.com/jaegertracing/jaeger-ui/main/packages/jaeger-ui/src/components/TracePage/TraceTimelineViewer/SpanDetail/index.tsx |
| Grafana trace view row (also used for Jaeger data) | expand control, service name, operation name, duration bar with darker critical path | https://grafana.com/docs/grafana/latest/explore/trace-integration/ |
| Grafana span details: "Span attributes", "Resource attributes", "Events", "Links" | click a row to open | same |
| Sentry waterfall row | operation on the left; duration and events such as errors on the right; ordered by time and ancestry | https://docs.sentry.io/concepts/key-terms/tracing/trace-view/ |
| Sentry detail panel: "Attributes" tree, "Pin to waterfall" | attributes; pinned one becomes a column | same |
| Honeycomb row | dependent-span count box, name, duration bar, "Fields" adds columns, errors red | https://docs.honeycomb.io/investigate/analyze/explore-traces/ |
| Honeycomb sidebar: "Fields", "Span Events", "Links", "Gen AI" | Gen AI only for spans with `gen_ai.operation.name` | same |
| Langfuse observation types: span, generation, event (and others) | observation kinds | https://langfuse.com/docs/observability/data-model |
| Langfuse tree / timeline toggle, "Graph" tab | hierarchy vs time bars vs graph; snippet only | https://langfuse.com/changelog/2025-03-19-new-trace-view |
| Langfuse detail focus: input, output, metadata | of the selected observation | https://langfuse.com/changelog/2026-11-20-redesigned-trace-view |
| LangSmith side panel: "Trajectory", "Turns", "Details" | Details shows inputs, outputs, timing, tokens, errors, metadata, child runs | https://docs.langchain.com/langsmith/view-traces |

## 4. Log explorers
| Control or part | Meaning | Source |
|---|---|---|
| Datadog: search query, facets, list or timeseries, Saved Views | explorer controls | https://docs.datadoghq.com/logs/explorer/ |
| Datadog facet panel: value counts, checkboxes, measure sliders, facet search, "Hide Facet" | narrows the query | https://docs.datadoghq.com/logs/explorer/facets/ |
| Datadog "Live Tail" | chosen in the time range options; sampled under high volume | https://docs.datadoghq.com/logs/explorer/live_tail/ |
| Datadog side panel | upper part: context (Host, Container, Service); lower: message and JSON attributes; Trace ID | https://docs.datadoghq.com/logs/explorer/side_panel/ |
| Datadog panel tabs and buttons: "Metrics", "Trace", "View in context", "View Trace Details", "Share" | infra metrics, full trace, surrounding logs | same |
| Datadog attribute actions | add column, include/exclude value, create facet or measure | same |
| Grafana "Logs volume" | histogram of log distribution | https://grafana.com/docs/grafana/latest/visualizations/explore/logs-integration/ |
| Grafana level colors | critical purple, error red, warning yellow, info blue, debug gray, trace light blue, unknown gray | same |
| Grafana "Live" | streams new logs; pause, clear, resume, stop | same |
| Grafana "Log details" | on line click: "Fields" (positive/negative filter), "Links"; inline or sidebar | same |
| Vercel filters: Timeline, Level, Route, Host, Deployment, Resource, Request Type, Request Method, Request Path, Cache, Status Code, Environment, Branch, own-browser filter | left sidebar; search box covers message and requestPath | https://vercel.com/docs/logs/runtime |
| Vercel "Level" | Warning, Error, Fatal; 4xx marked Warning, 5xx Error, other lines Info | same |
| Vercel "Live mode" | follows logs in real time | same |
| Vercel detail (right sidebar) | method, path, time (UTC), status, host, request id, user agent, region, firewall, cache, middleware, function, deployment, events, outgoing requests, log messages | same |
| Vercel retention | Hobby 1 hour; Pro 1 day; Enterprise 3 days; 30 days with Observability Plus (up to 14 consecutive days viewable) | same |

## 5. Alerting and incidents
| State or field | Meaning | Source |
|---|---|---|
| Grafana "View as": Grouped (folder, evaluation group, rule) or List | rules list layouts; filters: name, label, folder, group, data source, contact point, source, state, type, health | https://grafana.com/docs/grafana/latest/alerting/monitor-status/view-alert-rules/ |
| Rule state: Normal, Pending, Firing | (Grafana 10 on AWS) | https://docs.aws.amazon.com/grafana/latest/userguide/v10-alerting-manage-rulestate.html |
| Rule health: Ok, Error, NoData, "{status}, KeepLast" | evaluation health | same |
| "Evaluation group", "Evaluation interval", "Pending period", "Keep firing for" (instance is "Recovering") | rule timing | https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/ |
| Folder, Labels, Contact point, "Pause evaluation" | rule fields; pausing stops evaluation | https://grafana.com/docs/grafana/latest/alerting/alerting-rules/create-grafana-managed-rule/ |
| Datadog Monitor List: status, muted elapsed, muted left, name, tags | columns; mute presets and unmute | https://docs.datadoghq.com/monitors/manage/ |
| Datadog status: Alert, Warn, No Data, OK; Mute; Resolve | Resolve sets OK until the next evaluation | https://docs.datadoghq.com/monitors/manage/status/ |
| Datadog types (29), e.g. Host, Metric, APM, Logs, Error Tracking, Composite, SLO Alerts, Synthetic Monitoring, Watchdog | monitor types | https://docs.datadoghq.com/monitors/types/ |
| PagerDuty: Triggered, Acknowledged, Resolved | Acknowledged pauses escalation; timeout returns to Triggered | https://docs.pagerduty.com/incident-management/incidents/overview |
| PagerDuty urgency High/Low; priority (e.g. P1) | notification behavior; handling order | same |
| Datadog Incidents: Active, Stable, Resolved, Completed (optional) | status values; custom ones allowed | https://docs.datadoghq.com/incident_response/incident_management/investigate/describe.md |
| Grafana IRM severity: Critical, Major, Minor, Pending; status: Active, Resolved | defaults; custom allowed | https://grafana.com/docs/grafana-cloud/alerting-and-irm/irm/configure/incident-settings/statuses |

## 6. Dashboards
| Control or column | Meaning | Source |
|---|---|---|
| Grafana search: name, folders, "Filter by tags" | multiple tags must all match | https://grafana.com/docs/grafana/latest/dashboards/search-dashboards/ |
| Grafana page: time picker, refresh and auto-refresh interval, variables, rows, panels, star, share | parts of a dashboard | https://grafana.com/docs/grafana/latest/visualizations/dashboards/use-dashboards/ |
| Datadog list: Star, Name, Author, Teams, Modified, Popularity, type icon (Timeboard/Screenboard) | columns | https://docs.datadoghq.com/dashboards/list/ |
| Datadog filters: team, `favorites:true`, `author:`, `team:`, `popularity:>=N` | list filtering | same |

## 7. Which platform: best match is Mastra platform (partial)
| Section name | Evidence | Source |
|---|---|---|
| "Traces", "Spans" pages | one item per request; every step in a request | https://mastra.ai/docs/mastra-platform/observability/dashboards.md |
| "Threads", "Logs" pages | destinations of widget "Actions"; Threads not defined there | same |
| "Dashboards" | org and project page | same |
| "Observability" sidebar menu | holds the requests view (server health) | https://mastra.ai/blog/introducing-server-health-for-mastra-platform |
| "Alerts" sidebar item | states Open, Closed; checks every 5 minutes | https://mastra.ai/blog/introducing-observability-alerts and https://mastra.ai/docs/mastra-platform/observability/alerts.md |
| "Intelligence" sidebar item | Trace Intelligence (private beta): groups traces by Goal, Outcome, Behavior, Sentiment; views "Compare", "Lifelines" | https://mastra.ai/docs/mastra-platform/observability/trace-intelligence.md |
| "Connect" page | linked services (Slack, Linear etc.) and recent agent requests through them | https://mastra.ai/blog/introducing-mastra-connect |
| Databases | Project Settings, "Databases" section; reads, writes, storage per billing period | https://mastra.ai/blog/introducing-managed-databases |
| Filesystem and sandbox | under a "Workspaces" tab (buckets, sandbox sessions), not "File Systems"/"Sandboxes" | https://mastra.ai/docs/mastra-platform/workspaces.md |
| Deploys | docs section "Deploy" | https://mastra.ai/llms.txt |
| "Billing", "Credits", "Gateway" | prepaid credit, auto top-up, spend cap; "Gateway > Query" shows tokens and cost per request | https://mastra.ai/docs/mastra-platform/gateway/usage-and-limits.md |

Notes on Mastra:
- "Jobs" appears only as Gateway video-generation jobs, not as an organization area (https://mastra.ai/llms.txt). No "Actions" area was found; "Actions" in dashboards is a widget menu.
- A search summary (snippet only) says the docs group Databases, Connect and Workspaces under "Services", with no "Infrastructure" heading.

Other candidates:
- Blaxel: its docs index lists logs, traces, sandboxes, filesystem, deployments and billing, with no match for spans, threads, alerts, intelligence, databases, credits or invoices (https://docs.blaxel.ai/llms.txt).
- Agentuity: snippet only, with tracing, sessions and threads (https://agentuity.dev/Guides/agent-telemetry). agentuity.dev/llms.txt now redirects to agentcompany.com/agentuity, which I did not follow.
- Vercel and Cloudflare: searched only (snippet only). Nothing showed the listed section set.

## Could not verify
- **Langfuse traces table columns** (timestamp, input, output, scores etc. as columns). Tried langfuse.com/docs/observability/data-model, /features/events-table-charts, /faq/all/explore-observations-in-v4, and searches "Langfuse traces table columns latency tokens total cost tags user session docs" and "Langfuse tracing table columns Timestamp Name Input Output Latency Total Cost".
- **LangSmith table columns.** Tried /langsmith/view-traces, /filter-traces-in-application, and searches "LangSmith runs table columns ..." and "LangSmith view traces tracing project table columns ...".
- **Datadog Trace Explorer default columns.** Tried /tracing/trace_explorer/visualize/ and "Datadog Trace Explorer list columns Date Service Resource Duration".
- **Jaeger official docs for timeline rows and span detail.** jaegertracing.io/docs/latest/frontend-ui/ covers only configuration; only source code was found.
- **Grafana alert rules list column headers.** The view-alert-rules page does not name them.
- **Datadog incident severity levels.** The pages incident_management/, /incident_settings/ and /investigate/describe.md give no list (SEV-1 and SEV-2 appear only in search examples).
- **Grafana starred filter** in the current search docs. The star action is confirmed on the use-dashboards page.
- **Mastra "Threads" definition** (checked observability overview, dashboards and studio observability pages).
- **Mastra billing items** "Current Plan", "Usage resets", "Billing Period" as page names, and "Invoices"; organization "Actions", "Jobs", "Accounts"; the "Infrastructure" and "Monitoring" headings. Tried mastra.ai/pricing, team-members.md, configuration.md, gateway/usage-and-limits.md, and searches "Mastra platform sidebar Infrastructure Deploys Monitoring Databases Connect" and "Mastra changelog redesigned platform sidebar ... billing usage invoices".
