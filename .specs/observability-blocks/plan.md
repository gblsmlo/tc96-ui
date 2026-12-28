# Observability blocks: plan

- **Status:** proposed on 2026-12-28, waits for the owner. Nothing is built: no block, catalog entry or story changed.
- **Sections:** [settings.md](settings.md) (account, organization, billing), [observability.md](observability.md), [infrastructure.md](infrastructure.md).
- **Sources:** [sources/](sources/), one file per research pass. Each fact of another product has the URL of the page it was read on.

## Request

Blocks for applications whose subject is observability, with pages for:

1. Dashboards; Observability (Traces, Spans, Threads); Logs; Alerts; Intelligence.
2. Infrastructure: Deploys, Monitoring, Databases, Connect, File Systems, Sandboxes.
3. Account: Your details, Settings, Privacy, Security (two-factor and others).
4. Organization: General (Organization, Actions, Jobs, Accounts), Team (Members, Danger Zone), API Keys, and Billing: Stats (Current plan with price and usage resets, Credits), Usage, Gateway, Billing Period, Invoices.

Check the catalog first; create a block only where nothing covers the page.

## How the request was read

| Point | Reading | Kind |
|---|---|---|
| The first group is titled "Settings" | Its items are pages of the product, not settings screens: traces, spans and threads are data a person reads | Inference; see D-1 |
| Which product the navigation follows | The Mastra platform has "Dashboards", "Traces", "Spans", "Threads", "Logs", "Alerts", "Intelligence", "Connect", "Databases", "Gateway" and prepaid credits ([sources/mastra-platform.md](sources/mastra-platform.md)) | Inference. Not found there: an "Infrastructure" heading, "Actions", "Jobs", "Accounts", a "Billing Period" screen, an invoices screen |
| "Intelligence" | Themes found in traces by four signals: goal, outcome, behavior, sentiment (Mastra "Trace Intelligence", private beta). The other meaning, anomaly detection (Datadog Watchdog), is in [sources/observability-1.md](sources/observability-1.md) §7 | Inference; see D-O2 |
| "Connect" | Connections to outside services, and the requests agents made through them (Mastra "Connect") | Inference; see D-I3 |
| "API, Keys" | One page, "API keys" | Inference |
| "Actions, Jobs, Accounts" | Unknown. No source read says what they show, so nothing is planned for them | Open; see D-S1 |

## Coverage

"Covered" names the block that already draws the page. The evidence, with `file:line`, is in the section file.

| Page | Covered by | New block | Wave |
|---|---|---|---|
| Dashboards | none | `observability-dashboard-1` | 3 |
| Traces | none | `observability-1`, `record-single-observability-1` | 2, 4 |
| Spans | none | `observability-2` | 2 |
| Threads | none | `observability-3`, `record-single-observability-2` | 2, 5 |
| Logs | none | `observability-4` | 2 |
| Alerts | none; its destinations by `settings-integration-1` and `-2`, e-mail by none | `observability-5`, `record-dialog-observability-1`, `observability-6` | 2, 2, 3 |
| Intelligence | none | `observability-7`, `observability-dashboard-2` | 5 |
| Deploys | none | `infrastructure-1`, `record-single-infrastructure-1` | 3, 4 |
| Monitoring | none | `infrastructure-dashboard-1` | 3 |
| Databases | none | `infrastructure-2`, `record-single-infrastructure-2` | 3, 4 |
| Connect | `settings-integration-2` (the connections) | none; the request log waits for D-I3 | |
| File Systems | none | `infrastructure-3`, `infrastructure-5` | 3, 5 |
| Sandboxes | none | `infrastructure-4` | 3 |
| Account › Your details | `settings-account-1` | | |
| Account › Settings | `settings-preference-1` to `-3`, `settings-account-4`, `settings-notification-channel-1` and `-2` | | |
| Account › Privacy | `settings-security-1` | | |
| Account › Security | none | `settings-security-2`, `settings-security-3`, `settings-security-4` | 1, 1, 4 |
| Organization › General › Organization | `settings-workspace-1`; no id to copy, no leave (D-S4) | | |
| Organization › General › Actions, Jobs, Accounts | unknown (D-S1) | | |
| Organization › Team › Members | `settings-workspace-2` | | |
| Organization › Team › Danger Zone | `settings-workspace-1`, only delete (D-S4) | | |
| Organization › API Keys | `settings-integration-3` (the list) | `settings-integration-10` (create and show once) | 4 |
| Billing › Current plan, price, usage resets | `settings-account-2` | | |
| Billing › Credits | none | `settings-account-5` | 1 |
| Billing › Usage, Billing Period | none | `settings-account-6` | 1 |
| Billing › Gateway | none | `settings-account-7` | 2 |
| Billing › Invoices | `settings-account-3`; no number, no due date (D-S5) | | |

Of 27 pages: 5 are covered as they are, 4 are covered in part and get no new block (Connect, Organization, Danger Zone, Invoices), 1 is unknown, and 17 get new blocks. API Keys keeps the block that lists them.

## New blocks

27 blocks. The spec of each one is in the section file.

| Block | Title | Category | Section |
|---|---|---|---|
| `settings-security-2` | Sign-In Security Settings | settings | [settings.md](settings.md) |
| `settings-security-3` | Active Session Settings | settings | settings.md |
| `settings-security-4` | Two-Factor Setup Dialog | settings | settings.md |
| `settings-integration-10` | New API Key Dialog | settings | settings.md |
| `settings-account-5` | Credit Balance Settings | settings | settings.md |
| `settings-account-6` | Usage By Period Settings | settings | settings.md |
| `settings-account-7` | Gateway Usage Settings | settings | settings.md |
| `observability-1` | Traces | data | [observability.md](observability.md) |
| `observability-2` | Spans | data | observability.md |
| `observability-3` | Threads | data | observability.md |
| `observability-4` | Log Explorer | data | observability.md |
| `observability-5` | Alert Rules | data | observability.md |
| `observability-6` | Alert Activity | data | observability.md |
| `observability-7` | Trace Intelligence Index | data | observability.md |
| `record-dialog-observability-1` | Alert Rule Dialog | records | observability.md |
| `record-single-observability-1` | Trace Page | records | observability.md |
| `record-single-observability-2` | Thread Page | records | observability.md |
| `observability-dashboard-1` | Agent Observability Dashboard | dashboards | observability.md |
| `observability-dashboard-2` | Trace Themes Dashboard | dashboards | observability.md |
| `infrastructure-1` | Deployments | data | [infrastructure.md](infrastructure.md) |
| `infrastructure-2` | Databases | data | infrastructure.md |
| `infrastructure-3` | File Systems | data | infrastructure.md |
| `infrastructure-4` | Sandboxes | data | infrastructure.md |
| `infrastructure-5` | File Browser | data | infrastructure.md |
| `record-single-infrastructure-1` | Deployment Page | records | infrastructure.md |
| `record-single-infrastructure-2` | Database Page | records | infrastructure.md |
| `infrastructure-dashboard-1` | Server Health Dashboard | dashboards | infrastructure.md |

The numbers are the next ones of each group. `settings-security`, `settings-account` and `settings-integration` never had a higher number: `git log --all --name-only -- 'packages/blocks/src/settings/**'` lists no folder past `settings-security-1`, `settings-account-4` and `settings-integration-9`, and `replacedItems` in `packages/registry/src/manifest.ts` names none. The other groups are new.

Two schemas are added to `record-preview-1`, for a log line and for a span. They are variations of a block that exists, not blocks (observability.md).

## What must exist first

A block never copies a pattern and never restyles its parts (`BLOCK-04`, `BLOCK-15`): what is missing goes into the layer below. Each gap adds a public export, which `AGENTS.md` lists as "ask first" (D-3).

| Gap | What is missing | Who needs it | Where it goes | How it was searched |
|---|---|---|---|---|
| GAP-1 | A secret field: a value shown masked, with reveal and copy | `settings-integration-10`, `settings-security-4`, `record-single-infrastructure-2` | A primitive. Two categories need it, so it cannot stay in a `shared` folder (`BLOCK-19`), and it has no domain (`docs/architecture/layer-decision-map.md:104-108`) | `grep -rn -i -E "mask|reveal|secret"` over `packages/patterns/src` and `packages/primitives/src`: only `AuthPasswordField` in `blocks/auth/shared`. `text-property.tsx:27` copies a plain value |
| GAP-2 | A code block: monospace text that keeps its lines, with copy, able to hold log lines | `record-single-observability-1` (input, output), `record-single-infrastructure-1` (logs) | A primitive | `grep -rln -E "CodeBlock|code-block|LogViewer|line-number"`: only the code blocks of the rich text editor |
| GAP-3 | A waterfall: nested rows, each with a bar placed on one shared time axis | `record-single-observability-1` | A pattern, with no domain: rows with a start and a duration | `grep -rli -E "waterfall|gantt"` over both source trees: nothing. The closest are `calendar-time-grid-frame.tsx` (hours of a day) and `DataTableExpandToggle` (the tree, without the bar) |
| GAP-4 | A flow chart: themes as nodes and shared traces as ribbons between two columns | Only the flow view of "Intelligence" | Not planned. `observability-dashboard-2` reads the same data as an area chart and a list | The charts pattern has line, area, bar, combo, category bar, donut, scatter and sparkline (`packages/patterns/src/charts/`) |

Not gaps, though they looked like ones:

- **Loading by cursor and live tail in `Collection`.** `Collection` pages only (`packages/patterns/src/collection/types/definition.ts:273-274`). The reference product pages its lists too ("25 per page", sources/mastra-platform.md, Threads), and no live mode was found in it. `observability-4` has an optional Live switch that only reports an event.
- **A date range filter in `Collection`.** A filter is a list of options (`definition.ts:52-56`). The time range is a select in a toolbar slot that reports an event, with the options the app passes.
- **A threshold line in a chart.** The charts pattern has none; a line series takes `dashed` (`packages/patterns/src/charts/line-chart.tsx:8`), so the threshold of the alert backtest is a second series with a constant value.

## Layouts

The owner's rule of 2026-12-26: a block whose layout exists and only changes the content is not created; each block has one main message and says a fact once. Every block spec has a "Main message" line and a "Nearest layouts" line for this check.

| Group of blocks | Layout |
|---|---|
| The 12 data blocks | The layout is `Collection`'s, by ADR 0013: a data block is a definition, not a screen. What is new in each is the record. `BLOCK-10` gives a new number to other records |
| `observability-dashboard-1` | New: a board of panels with no row of KPI cards and no table. Each of the six dashboards of the catalog opens with a row of metric cards |
| `record-single-observability-1` | New: the body is one visualization, the waterfall, with the chosen span in the sidebar |
| `record-single-infrastructure-1`, `-2` | New: steps and logs; connection variables and usage. On `SingleShell`, with no activity and no notes |
| `settings-security-4`, `settings-integration-10` | New: a dialog in steps with a QR code; a dialog whose second state shows a secret once |
| `settings-account-5`, `-6` | New in settings: a balance as the one large figure; the first settings block with a chart |
| `settings-security-2`, `-3` | Rows in a card, as every settings block. The records are new (sign-in methods, sessions) |

Four blocks are close to a layout that exists, and each is an open decision. Two wait in wave 5; `settings-account-7` is in wave 2 and `infrastructure-dashboard-1` closes wave 3:

| Block | Close to | Decision |
|---|---|---|
| `settings-account-7` | `settings-integration-8`, a table in a card | D-S3 |
| `infrastructure-dashboard-1` | `observability-dashboard-1` and the two-thirds chart row of `fulfillment-dashboard-1` | D-I1 |
| `record-single-observability-2` | `chat-conversation-1`, a transcript | D-O1 |
| `infrastructure-5` | `documents-1`, files in a table | D-I2 |

## Waves

A wave ends with the checks of the `block-catalog` skill, scoped: `bun run blocks:check`, `bun run test:registry`, `bun run test:blocks`, `bun run typecheck`, `bun run storybook:typecheck` and the stories of the groups touched. Each block enters whole (`BLOCK-21`): folder, catalog entry, story with no `play`, composition graph, `docs/consumers.md` and the public API baseline, whose `--record` needs the owner's yes.

| Wave | Blocks | Needs |
|---|---|---|
| 1 | `settings-security-2`, `settings-security-3`, `settings-account-5`, `settings-account-6` | Nothing |
| 2 | `observability-1` to `-5`, `record-dialog-observability-1`, `settings-account-7` | D-2 (the domain), the vocabulary entries listed in observability.md |
| 3 | `infrastructure-1` to `-4`, `observability-6`, `observability-dashboard-1`, then `infrastructure-dashboard-1` | D-2, D-I1, the vocabulary entries listed in infrastructure.md |
| 4 | GAP-1, then `settings-integration-10`, `settings-security-4`, `record-single-infrastructure-2`. GAP-2, then `record-single-infrastructure-1`. GAP-3, then `record-single-observability-1` | D-3 |
| 5 | `observability-7`, `observability-dashboard-2`, `record-single-observability-2`, `infrastructure-5` | D-O1, D-O2, D-I2: each waits for the owner to confirm the reading |

The vocabulary entries are states with no label in `packages/core/src/vocabulary.ts`: 6 sets in observability.md and 4 in infrastructure.md, under "Vocabulary to add". Each needs a status category and a label in the two languages the vocabulary already has (`vocabulary.ts:168-194`, `:653-679`, `:889-915`). The category of each value is not decided.

## Decisions for the owner

| Id | Question | Options | Recommended | Why |
|---|---|---|---|---|
| D-1 | Is the first group of the request the pages of the product, or settings screens for dashboards, observability, logs, alerts and intelligence? | Pages of the product; settings screens | Pages of the product | Traces, spans and threads are data. If they are settings screens, observability.md is replaced |
| D-2 | Add `observability` and `infrastructure` to `blockDomains` (`packages/registry/src/catalog.ts:16-31`)? | Add both; one domain for the two; no domain | Add both | The request names them as two areas. A new domain is the owner's call (`block-catalog` skill, step 5) |
| D-3 | Build GAP-1 (secret field), GAP-2 (code block) and GAP-3 (waterfall)? | All three; only some; none, and drop the blocks of wave 4 that need them | All three | Without them the 5 blocks of wave 4 cannot be built by the rules. Each is a new public export |
| D-4 | Which waves to build, and in this order? | All five; stop after a wave to review | Stop after wave 1 and review the four blocks | The review of 2026-12-26 found repeated layouts only after 24 blocks were built |

The decisions of each section: D-S1 to D-S5 in settings.md, D-O1 to D-O6 in observability.md, D-I1 to D-I4 in infrastructure.md. Each section ends with "Conflicts found": what its writing found against the decisions it was given, and how each was settled.

## Open items

Found while reading; outside this plan and not fixed.

- `packages/registry/src/catalog.ts:1234` says `inbox-1` is "loaded by cursor"; its definition pages (`packages/blocks/src/data/inbox/inbox-1/inbox-1-definition.ts:44-45`).
- `settings-workspace-1` draws the delete button without `onDeleteWorkspace` (`settings-workspace-1.tsx:193-199`); its type says the button is not rendered then (`types.ts:39-43`).

## Sources

| File | Holds |
|---|---|
| [sources/mastra-platform.md](sources/mastra-platform.md) | The reference product, screen by screen |
| [sources/observability-1.md](sources/observability-1.md) | OpenTelemetry span and log models, thread tables, alert states, the meanings of "intelligence" |
| [sources/observability-2.md](sources/observability-2.md) | Trace lists and trace views, log explorers, alert and incident lists, dashboards, which product has this navigation |
| [sources/platform-1.md](sources/platform-1.md) | Deploys, database branches, the meanings of "connect", blob storage, sandboxes, invoice statuses, gateway usage |
| [sources/platform-2.md](sources/platform-2.md) | Deployment statuses, service metrics, managed databases, volumes, sandboxes, account security, teams, API keys, billing |

The pages were read on 2026-12-28 through a fetch tool that summarizes them. A field or a state is safe to design on; the exact wording of a label is checked on the linked page before it becomes copy. What no page confirmed is under "Could not verify" in each file, and a field with no source is marked `Own` in the block spec.
