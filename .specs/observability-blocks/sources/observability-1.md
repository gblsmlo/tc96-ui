# Sources: observability, first pass
Read on 2026-12-28. Items a second pass confirmed are in observability-2.md.

## 2. Span / trace detail

Source: https://opentelemetry.io/docs/specs/otel/trace/api/ (fetched)

| Field or state | Meaning | Source URL |
|---|---|---|
| Span name | "The span name" | https://opentelemetry.io/docs/specs/otel/trace/api/ |
| TraceId | "A valid trace identifier is a 16-byte array" | https://opentelemetry.io/docs/specs/otel/trace/api/ |
| SpanId | "A valid span identifier is an 8-byte array" | https://opentelemetry.io/docs/specs/otel/trace/api/ |
| Parent span | "A parent span in the form of a Span, SpanContext, or null". The page does not name a `ParentSpanId` field. | https://opentelemetry.io/docs/specs/otel/trace/api/ |
| SpanKind | Allowed values: `SERVER`, `CLIENT`, `PRODUCER`, `CONSUMER`, `INTERNAL`. `INTERNAL` is the default. | https://opentelemetry.io/docs/specs/otel/trace/api/ |
| Start timestamp / End timestamp | Listed as "A start timestamp" and "An end timestamp" | https://opentelemetry.io/docs/specs/otel/trace/api/ |
| Attributes | Listed as `Attributes` | https://opentelemetry.io/docs/specs/otel/trace/api/ |
| Links | "A list of Links to other Spans" | https://opentelemetry.io/docs/specs/otel/trace/api/ |
| Events | "A list of timestamped Events" | https://opentelemetry.io/docs/specs/otel/trace/api/ |
| Status | Codes `Unset`, `Ok`, `Error` | https://opentelemetry.io/docs/specs/otel/trace/api/ |

Not fetched: the OTel Traces Data Model page (https://opentelemetry.io/docs/specs/otel/trace/data-model/). Its field list, including any parent span id name, is unverified.

SpanKind descriptions (fetched, paraphrased by the reader):
- SERVER: handles an incoming remote request while the caller waits for a reply.
- CLIENT: makes an outgoing request to a remote service and waits for its reply.
- PRODUCER: starts or schedules a local or remote operation. It often finishes before the matching consumer span begins.
- CONSUMER: processes an operation started by a producer, without the producer waiting for the result.
- INTERNAL: the default. Work inside the application that is not a remote call or handling.

Search snippet only (https://opentelemetry.io/docs/specs/otel/trace/data-model/, page not opened): status and kind are separate fields; HTTP conventions tie status to kind (a 4xx on a server span leaves status unset; a client span is set to Error).

The waterfall, side-panel and input/output layout was not verified. The LangSmith "view traces" page (fetched, https://docs.langchain.com/langsmith/view-traces) describes a side panel with Details, Trajectory and Turns views, and a `Cmd+F` search of run inputs, outputs, tags and metadata. It does not describe a waterfall.

## 3. Threads

Sources: https://docs.langchain.com/langsmith/threads (fetched); https://docs.langchain.com/langsmith/view-traces (fetched)

| Field or state | Meaning | Source URL |
|---|---|---|
| Grouping key | Threads are grouped by a metadata key, `session_id` or `thread_id`, set on every run including child runs. | https://docs.langchain.com/langsmith/threads |
| First input | Table field on the Threads tab | https://docs.langchain.com/langsmith/threads |
| Last output | Table field on the Threads tab | https://docs.langchain.com/langsmith/threads |
| Start times | Table field on the Threads tab | https://docs.langchain.com/langsmith/threads |
| Turn count | Table field on the Threads tab | https://docs.langchain.com/langsmith/threads |
| Latency (P50/P99) | Table field on the Threads tab | https://docs.langchain.com/langsmith/threads |
| Token usage | Table field on the Threads tab | https://docs.langchain.com/langsmith/threads |
| Cost | Table field on the Threads tab | https://docs.langchain.com/langsmith/threads |
| Feedback | Shown in the "Feedback" column | https://docs.langchain.com/langsmith/threads |
| Tabs: Threads / Traces / Runs | Change what the table shows | https://docs.langchain.com/langsmith/view-traces |

Langfuse (https://langfuse.com/docs/observability/features/sessions, fetched):
- A session is traces grouped by the `sessionId` attribute: "All observations with the same `sessionId` will be grouped together including their enclosing traces."
- The ID is any US-ASCII string under 200 characters. Longer IDs are dropped.
- The page names no list columns. It lists replay, public link, bookmark and scores as capabilities.

## 4. Logs data model

Source: https://opentelemetry.io/docs/specs/otel/logs/data-model/ (fetched)

| Field or state | Meaning | Source URL |
|---|---|---|
| Timestamp | When the event occurred, at the source clock, in nanoseconds since epoch. Optional. | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| ObservedTimestamp | When the collection system observed the event | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| TraceId | "Request trace ID, per W3C Trace Context" (optional) | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| SpanId | ID of the processing span; TraceId should also be present | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| TraceFlags | W3C flags; currently only the sampled flag | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| SeverityText | Original severity string from the source (optional) | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| SeverityNumber | Normalized integer, higher is more severe. 0 = unspecified. | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| SeverityNumber 1-4 | TRACE | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| SeverityNumber 5-8 | DEBUG | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| SeverityNumber 9-12 | INFO | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| SeverityNumber 13-16 | WARN | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| SeverityNumber 17-20 | ERROR | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| SeverityNumber 21-24 | FATAL | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| Body | Content, string or structured AnyValue | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| Resource | Entity that generated the log | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| InstrumentationScope | Scope that emitted the log | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| Attributes | Context specific to this event | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |
| EventName | Type of event; non-empty makes the record an Event | https://opentelemetry.io/docs/specs/otel/logs/data-model/ |

## 5. Alerts

Sources: https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/state-and-health/ (fetched); https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/nodata-and-error-states/ (search snippet only)

Grafana instance states:

| Field or state | Meaning | Source URL |
|---|---|---|
| Normal | Instance not firing | https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/state-and-health/ |
| Pending | Waits for the pending period before moving on | https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/state-and-health/ |
| Alerting | Firing, usually after a threshold breach | https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/state-and-health/ |
| No Data | Query ran and returned no data points | https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/state-and-health/ |
| Error | Query failed to evaluate, usually timeout or repeated failures | https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/state-and-health/ |
| grafana_state_reason | Why the state changed: `No Data`, `Error`, `Paused`, `RuleDeleted`, `Updated`, `MissingSeries` | https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/state-and-health/ |
| Pending period | How long an instance stays in Pending. 0 skips Pending. | https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/state-and-health/ |
| No-data and error handling | "Set No Data or Error state (default)", "Set Alerting state", "Set Normal state", "Keep last state" | https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/state-and-health/ |
| Evaluation timeout / max attempts | Default 30s and 3 attempts. Set in server config, not per rule. | https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/state-and-health/ |
| Labels on No Data / Error alerts | `alertname` (`DatasourceNoData` or `DatasourceError`), `datasource_uid`, `rulename` | https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/state-and-health/ |
| Contact point | A rule can notify a selected contact point directly instead of notification policies | https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/state-and-health/ |
| Evaluation interval | Not on this page | https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/state-and-health/ |

Datadog monitors (https://docs.datadoghq.com/monitors/status/, fetched):

| Field or state | Meaning | Source URL |
|---|---|---|
| OK | Status after resolve, "until its next evaluation" | https://docs.datadoghq.com/monitors/status/ |
| Alert, Warn, No Data | Named in search snippet only. The fetched page did not list them as named states. | https://docs.datadoghq.com/monitors/status/ (search snippet only) |
| Ignored, Skipped, Unknown | API enum, search snippet only | https://docs.datadoghq.com/api/latest/monitors/monitors-search/ (search snippet only) |
| Monitor types: metric, query alert, service check, event alert, synthetics | DDSQL monitors dataset, search snippet only | https://docs.datadoghq.com/ddsql_reference/data_directory/dd/dd.monitors.dataset/ (search snippet only) |
| Monitor types: composite, log alert, process alert, rum alert, trace-analytics alert, metric alert | API enum for monitor type, search snippet only | https://docs.datadoghq.com/api/latest/monitors/monitors-search/ (search snippet only) |
| "If data is missing" options | "Evaluate as zero", "Show last known status", "Show NO DATA", "Show NO DATA and notify", "Show OK" | https://docs.datadoghq.com/monitors/configuration/ (search snippet only) |

## 7. Intelligence features

| Product and feature | What it shows (verified or snippet) | Source URL |
|---|---|---|
| Datadog Watchdog Alerts (fetched) | One alert card: `Status`, `Timeline`, `Message`, `Graph`, `Tags`, `Impact` (when available). Overview may add `Expected Bounds`, `Suggested Next Steps`, `Monitors`. Status names: `ongoing`, `resolved`, `expired` (expired after ongoing more than 48 hours). | https://docs.datadoghq.com/watchdog/alerts/ |
| Datadog Watchdog Insights (search snippet only) | Anomalies as pre-calculated Watchdog alerts; "Outliers" are tags that are over-represented | https://docs.datadoghq.com/watchdog/insights/ (search snippet only) |
| Datadog Watchdog Explains (search snippet only) | Anomaly detection on timeseries graphs, looks back up to three weeks, highlights contributing tags | https://docs.datadoghq.com/dashboards/graph_insights/watchdog_explains/ (search snippet only) |
| Sentry Seer (search snippet only) | Issue Summary: "what's going wrong, a potential cause"; RCA via Autofix; issue becomes "Diagnosed" once a root cause is found. Webhook fields `one_line_description`, `five_whys`, `reproduction_steps`, `relevant_repo`. | https://docs.sentry.io/product/ai-in-sentry/seer/root-cause-analysis/ (search snippet only); https://docs.sentry.io/integrations/integration-platform/webhooks/seer/ (search snippet only) |
| Honeycomb BubbleUp (search snippet only) | Compares a selection to the baseline; fields split into Dimensions and Measures; "BubbleUp Insights" if Honeycomb Intelligence is enabled | https://docs.honeycomb.io/working-with-your-data/bubbleup/ (search snippet only) |

Fields of one insight (title, affected service, metric, deviation, time detected, status, suggested cause): only Datadog's alert fields (above) and Sentry's RCA fields are documented. "Deviation" and "time detected" are not verified as fields in any product.
