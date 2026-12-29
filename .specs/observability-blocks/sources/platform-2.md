# Sources: infrastructure, account, organization and billing, second pass
Read on 2026-12-28 through a fetch tool that summarizes pages: check exact UI labels on the linked page before using them as copy.

## 1. Deployment statuses, list rows, actions

| Field, state or action | Meaning | Source URL |
|---|---|---|
| Vercel `readyState`: `QUEUED`, `INITIALIZING`, `BUILDING`, `READY`, `ERROR`, `CANCELED`, `BLOCKED` | `READY` means the build is ready, not that production serves it | https://vercel.com/docs/rest-api/deployments/get-a-deployment-by-id-or-url |
| Vercel `readySubstate`: `STAGED`, `ROLLING`, `PROMOTED` | Production traffic state of a ready deployment | same |
| Vercel production states "Staged", "Promoted", "Current" | Dashboard wording for production deployments | https://vercel.com/docs/deployments/promoting-a-deployment |
| Vercel list filters "Branch", "Date Range", "All Environments", "Status" | Deployments page dropdowns | https://vercel.com/docs/deployments/managing-deployments |
| "Redeploy" | Ellipsis menu; dialog asks whether to use the Build Cache | same |
| "Delete" | Menu on the deployment; removes instant rollback for it | same |
| "Instant Rollback" | Reassigns domains to an earlier deployment, no rebuild; dialog ends in "Confirm Rollback" | https://vercel.com/docs/instant-rollback |
| "Promote to Production" (preview, rebuilds) / "Promote" (staged, no rebuild) | Two promote paths | https://vercel.com/docs/deployments/promoting-a-deployment |
| Render deploy `status`: `created`, `queued`, `build_in_progress`, `update_in_progress`, `pre_deploy_in_progress`, `live`, `deactivated`, `build_failed`, `update_failed`, `pre_deploy_failed`, `canceled` | API enum | https://api-docs.render.com/reference/list-deploys |
| Render deploy fields: `id`, `commit` (`id`, `message`, `createdAt`), `image`, `status`, `trigger`, `startedAt`, `finishedAt`, `createdAt` | Data available for a row | same |
| Render "Rollback" | Button next to recent successful deploys; reuses the build artifact; disables auto-deploys | https://render.com/docs/rollbacks |
| Railway: Initializing, Building, Deploying, Active, Completed, Crashed, Failed, Removing, Removed | Initializing = in build queue; Completed = exit code 0 | https://docs.railway.com/deployments/reference |
| Railway: View logs, Restart, Redeploy, Rollback, Remove, Abort | Three-dots menu per deployment; Restart is inline on crashed ones | https://docs.railway.com/deployments/reference , https://docs.railway.com/guides/deployment-actions |

## 2. Service metrics

| Field, state or action | Meaning | Source URL |
|---|---|---|
| Render CPU and memory | All instances or a subset; aggregate min/max/average; absolute or % of plan | https://render.com/docs/service-metrics |
| Render "Disk Usage", "Disk Activity", "Disk Operations" | Disk charts | same |
| Render "Total Requests" | Filter or group by status code; host/path filters on team plans | same |
| Render "Response Times" | p50, p75, p90, p99; needs Pro or higher | same |
| Render outbound bandwidth: "HTTP Responses", "WebSocket Responses", "Service-Initiated", "Service-Initiated (Private Link)" | One point per hour; time range adjustable | same |
| Render retention 7 / 14 / 30 days | Hobby / Pro / Scale-Enterprise | same |
| Railway: CPU, Memory, Public Network Traffic, Volume Usage, Requests, Request Error Rate, Response Time | Last three only with a public domain; up to 30 days of data | https://docs.railway.com/observability/metrics |
| Railway "Sum" / "Replicas" toggle | On CPU and Memory charts | same |
| Fly.io metric families `fly_edge_*`, `fly_app_*`, `fly_instance_*`, `fly_volume_*`, `pg_*` | Proxy, instance, volume, Postgres; `instance` label (not on edge/volume); about 15 days kept; Grafana at fly-metrics.net | https://docs.fly.io/monitoring/metrics |
| Vercel Functions: "Invocations", "Error Rate", "Duration" | Per route; "P75 Duration" column and Duration chart need Observability Plus | https://vercel.com/docs/observability/insights |
| Vercel "Advanced metrics": Active CPU, Memory Usage, CPU Throttle, Time to First Byte, Start Type | Per route | same |
| Vercel `period`: 5m, 15m, 1h, 6h, 12h (default), 1d, 3d, 7d, 14d, 30d, plus `from`/`to`; `environment`: production (default), preview, all, custom | Time range and environment controls; readable range depends on plan | https://vercel.com/docs/observability |

## 3. Managed database

| Field, state or action | Meaning | Source URL |
|---|---|---|
| Render Postgres `status`: `creating`, `available`, `unavailable`, `config_restart`, `suspended`, `maintenance_scheduled`, `maintenance_in_progress`, `recovery_failed`, `recovery_in_progress`, `unknown`, `updating_instance` | API enum | https://api-docs.render.com/reference/list-postgres |
| Render fields: `name`, `plan`, `region`, `version`, `diskSizeGB`, `diskAutoscalingEnabled`, `highAvailabilityEnabled`, `readReplicas`, `databaseName`, `databaseUser`, `ipAllowList`, `connectionPool`, `createdAt` | API object | same |
| Internal URL, External URL, PSQL command, access control (CIDR allow list) | Connection info; external access can be disabled | https://render.com/docs/postgresql-creating-connecting |
| Region: Oregon, Ohio, Virginia, Frankfurt, Singapore; storage up to 16 TB; connection limit 100/200/400/500 by memory | Plan details | same |
| Point-in-Time Recovery, "Restore database"; window 3 days (Hobby) / 7 days (Pro+) | Restore creates a new instance (name, date and time, copy settings) | https://render.com/docs/postgresql-backups |
| "Create export" | Logical export, download link, kept 7 days | same |
| Neon charts: RAM, CPU, Postgres connections count, Pooler client/server connections, Database size, Deadlocks, Rows, Replication delay, cache hit rate, Working set size | Monitoring page; branch and compute selectors, Refresh, UTC; range 1 / 3 / 14 days by plan | https://neon.com/docs/introduction/monitoring-page |
| Neon project data: storage, compute (CU ≈ 4 GB RAM; fixed or autoscaling), branches (default `production` in the Console) | Settings tabs: General, Postgres, Networking, Credentials and others | https://neon.com/docs/manage/projects |
| Neon Overview "Usage" panel: Compute, Storage, History, Network transfer | **snippet only** | https://neon.com/docs/introduction/monitor-usage |

## 4. Volumes and file storage

| Field, state or action | Meaning | Source URL |
|---|---|---|
| Fly `volumes list` columns: ID, STATE, NAME, SIZE, REGION, ZONE, ENCRYPTED, ATTACHED VM, CREATED AT | State shown in sample: `created` | https://docs.fly.io/volumes/volume-manage |
| Fly `snapshots list` columns: ID, SIZE, CREATED AT | IDs prefixed `vs_` | same |
| Fly `--all` | Shows destroyed volumes; `*` marks unreachable host | https://docs.fly.io/flyctl/volumes-list |
| Railway mount path, size | Default 0.5 GB Free/Trial, 5 GB Hobby, 50 GB Pro; grow live, no shrink; one volume per service | https://docs.railway.com/volumes/reference |
| Railway backups | Manual and automated | same |
| Render mount path, size | Size can only increase | https://render.com/docs/disks |
| Render snapshots and restore | Automatic every 24 h, kept 7 days, whole-disk restore; Disk page charts usage over time | same |
| Modal Volume: name, unique ID, version (v1/v2), size in dashboard | `commit()`, `reload()`; `modal volume list` exists | https://modal.com/docs/guide/volumes |

## 5. Sandboxes

| Field, state or action | Meaning | Source URL |
|---|---|---|
| Vercel `status`: `pending`, `running`, `stopping`, `stopped`, `failed`, `aborted`, `snapshotting` | Sandbox and session status | https://vercel.com/docs/vercel-sandbox/sdk-reference |
| Vercel timeout | Default 5 min; up to 45 min (Hobby), 24 h (Pro/Enterprise); `extendTimeout` | same |
| Vercel `image` | `runtime` option was removed in SDK v5; default `vercel/sandbox/universal:latest` | same |
| Vercel `vcpus`, memory | Default 2 vCPUs, 2048 MB each | same |
| Vercel `ports` | Up to 15, public URL per port | same |
| Vercel `stop()`, `snapshot()`, `tags` | Persistent by default | same |
| Vercel Sandboxes list: name, status, resources (e.g. `4x CPU · 8 GiB`), last used, created | Dashboard list; detail shows URL and port. Charts: creations, running, CPU, memory, data transfer | https://vercel.com/docs/observability/insights |
| Modal states: `created`, `scheduled`, `starting`, `ready`, `terminating`, `terminated` | Lifecycle | https://modal.com/docs/guide/sandbox-lifecycle |
| Modal `timeout`, `idle_timeout` | Default 5 min, max 24 h; idle is optional | same |
| Modal termination reasons: `exited`, `failed`, `user_terminated`, `app_stopped`, `timeout`, `idle_timeout`, `preempted`, `spend_limit`, among others | Why it ended | same |
| Modal `terminate()`, `set_tags()` | Up to 10 tags | https://modal.com/docs/guide/sandbox |
| Daytona states: Unknown, Pulling Snapshot, Building Snapshot, Pending Build, Creating, Starting, Started, Resizing, Snapshotting, Forking, Stopping, Stopped, Pausing, Paused, Resuming, Archiving, Archived, Restoring, Deleting, Deleted, Build Failed, Error | State table | https://www.daytona.io/docs/en/sandboxes.md |
| Daytona auto-stop / auto-archive / auto-delete | 15 min (0 = off) / 7 days (0 = max 30) / not set by default | same |
| Daytona resources | Default 1 vCPU, 1 GiB RAM, 3 GiB disk | https://www.daytona.io/docs/en/sandboxes/ |

## 6. Account security (GitHub)

| Field, state or action | Meaning | Source URL |
|---|---|---|
| TOTP app, SMS, security key, passkey, GitHub Mobile | TOTP recommended; security key, passkey and Mobile require TOTP or SMS first (security key: after enabling) | https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication |
| 16 recovery codes; "View", Download, Print, Copy | Under Settings > Password and authentication; each code works once | https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication-recovery-methods |
| "Generate new recovery codes" | Invalidates earlier codes | same |
| "Web sessions": "See more", "Revoke session" | Active browser sessions | https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/viewing-and-managing-your-sessions |
| "GitHub Mobile sessions": "Revoke" | Signs out the device and removes it as a second factor | same |
| Passkeys: synced or device-bound | Passwordless sign-in; eligible security keys can be upgraded | https://docs.github.com/en/authentication/authenticating-with-a-passkey/about-passkeys |

## 7. Team and organization settings

| Field, state or action | Meaning | Source URL |
|---|---|---|
| Vercel "Team ID" | Unchangeable, copyable, under Settings > General | https://vercel.com/docs/accounts |
| "Leave Team" (+ "Confirm") | Blocked for the last owner or last confirmed member | same |
| "Delete Team" (+ "Confirm") | Team domains must be removed first | same |
| Team name and slug | Set at creation (`--name`, `--slug`) | same |
| Team `name`, `slug`, `avatar` are updatable | **snippet only** | https://vercel.com/docs/rest-api/teams/update-a-team |
| Personal avatar, username (max 48), emails (max 3, "Set as Primary"), "Delete Personal Account" | Account settings; deletion asks username plus a phrase and an email link | https://vercel.com/docs/accounts |
| Team roles: Owner, Member, Developer, Security, Billing, Pro Viewer, Enterprise Viewer, Contributor | Project roles: Project Administrator, Project Developer, Project Viewer | https://vercel.com/docs/rbac/access-roles |
| Invite by email + role, "Invite", "Add more" | Members settings | https://vercel.com/docs/rbac/managing-team-members |
| "Pending Invitations" | Expire after 7 days (30 with SAML) | same |
| "Team Members": "Manage Role", "Remove from Team" | Ownership transfer = promote new Owner, then demote the old one | same |
| GitHub "Invite member", "Role in the organization", optional team, "Send invitation" | Invitations expire after 7 days; "Failed invitations" has "Retry invitation" / "Cancel invitation" | https://docs.github.com/en/organizations/managing-membership-in-your-organization/inviting-users-to-join-your-organization |
| "Two-factor authentication" filter: Secure, Insecure, Disabled | People tab | https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-two-factor-authentication-for-your-organization/viewing-whether-users-in-your-organization-have-2fa-enabled |
| "Export" (CSV/JSON): username, display name, 2FA status, visibility (public/private), role (owner/member) | Member data | https://docs.github.com/en/organizations/managing-membership-in-your-organization/exporting-member-information-for-your-organization |

## 8. API keys

| Field, state or action | Meaning | Source URL |
|---|---|---|
| Claude Console "Create key": name, "Expires" (3 h, 1, 7, 30 days, custom, Never), "Linked account", "Scope" | Expiry cannot be changed later | https://platform.claude.com/docs/en/get-api-key , https://platform.claude.com/docs/en/manage-claude/api-keys |
| Claude: full key shown once | "The Console shows the full key only once." | https://platform.claude.com/docs/en/get-api-key |
| Claude "Disable" / "Re-enable" / "Delete"; API `status` active, inactive, archived | Table shows each key's expiration | https://platform.claude.com/docs/en/manage-claude/api-keys |
| OpenAI "+ Create new secret key"; permissions "All", "Restricted" (None/Read/Write per resource), "Read only" | Keys belong to projects | https://help.openai.com/en/articles/8867743-assign-api-key-permissions |
| OpenAI: full secret shown only once | Trash icon deletes | https://help.openai.com/en/articles/4936850-where-do-i-find-my-openai-api-key |
| Vercel token: name, "Scope" (Full Account, team, project), expiration, "Create" | "Vercel shows the value only once." Prefix `vcp_`; API exposes `activeAt` (last used), `createdAt` | https://vercel.com/docs/accounts/access-tokens |
| Stripe "Create secret key": use case, permissions (template, custom, full except sensitive, full), name, optional note | Live-mode secret not viewable again | https://docs.stripe.com/keys |
| Stripe row menu: edit, "View request logs", "Manage access policy", "Expire key", "Rotate key" | Page was served in Portuguese; labels here are translated back, so verify English wording | same |

## 9. Billing

| Field, state or action | Meaning | Source URL |
|---|---|---|
| Vercel Pro: $20/month platform fee, 1 deploying seat, $20 monthly credit; extra Owner/Member seats $20; Viewer free | Credit expires at month end; beyond it is "on-demand" | https://vercel.com/docs/plans/pro-plan |
| Usage page "Time Range" (billing cycle, relative, custom), "Add Filter", "Group By" (Product or Project) | Daily/Weekly/Monthly, Cumulative, "Show $0 Rows", "Download CSV" | https://vercel.com/docs/pricing/manage-and-optimize-usage |
| Cards "Included Credit", "On-Demand Spend" | Pro summary | same |
| "Add Budget" (Team, Project, Product, Organization), USD per cycle | Alerts at 50/75/100%; webhook; "Pause production deployments" | https://vercel.com/docs/spend-management |
| Claude "Buy credits", "Set up auto-reload" ("When credit balance reaches", "Bring credit balance back up to", "Turn on") | Credits expire one year after purchase; non-refundable | https://support.claude.com/en/articles/8977456-how-do-i-pay-for-my-claude-api-usage |
| OpenAI "Buy credits" / "Add to credit balance" ($5 min); auto recharge: threshold, restore-to balance, optional monthly limit | Expire after one year (Japan purchases after a date: 180 days); free credits used first | https://help.openai.com/en/articles/8264644-how-can-i-set-up-prepaid-billing |
| OpenRouter fee 5.5% ($0.80 min) card, 5% crypto; auto top-up below a threshold | May expire after one year; refunds within 24 h, fee excluded | https://openrouter.ai/docs/faq |
| Claude Usage page: workspace, model, month (then day), API key filters; CSV export; input/output token charts | No explicit group-by | https://support.claude.com/en/articles/9534590-cost-and-usage-reporting-in-the-claude-console |
| Claude Cost page: workspace, model, month; "Daily Cost Chart", "Total Cost Statistics"; CSV | No API key filter listed | same |
| OpenAI Usage: filters (Project, API keys, Models, Users, Processing tier), Group by (Project, User, Model), intervals 1d/1h/1m/Auto, "Export CSV" | UTC | https://help.openai.com/en/articles/10478918-api-usage-dashboard |
| OpenRouter Activity: spend, requests, tokens, cost per million, cache hit rate; filters user, model, provider, API key, modality; "Group"/"Subgroup"; "Rollup"; CSV or PDF | Aggregates; per-request logs are on a separate Logs page | https://openrouter.ai/docs/guides/features/activity |
| Vercel invoices: invoice number, date issued, due date, total, PDF download icon / `…` menu, "Partial" label | Status filter in CLI: open, paid, uncollectible, void | https://vercel.com/docs/pricing/understanding-my-invoice |
| Stripe customer portal "Invoice history": date, amount, payment status, PDF | Third-party doc, not Stripe | https://www.meilisearch.com/docs/capabilities/platform/billing/invoices |
| Stripe portal can pay, view and download current and past invoices | Official | https://docs.stripe.com/customer-management |

## Could not verify

- **Dashboard row contents for a deployment** (commit, branch, author, environment, duration, age) on Vercel or Railway. Tried: vercel.com/docs/deployments, /managing-deployments, /environments, /promoting-a-deployment, docs.railway.com/deployments/reference, /guides/deployment-actions, one search.
- **Vercel labels "Queued/Building/Ready/Error/Canceled"** as dashboard text: only the API enum was opened.
- **Render Events page row contents.** Tried render.com/docs/deploys and /rollbacks.
- **Supabase database settings and Railway database page:** not opened; no search run.
- **Neon project dashboard widget layout:** snippet only (above).
- **Fly dashboard chart names and time-range control:** docs.fly.io/monitoring/metrics does not list them.
- **Modal `volume list` columns;** Modal CLI reference not opened.
- **GitHub session device, location and last accessed fields:** the sessions page does not name them.
- **Vercel team name, URL and avatar fields in the dashboard**, and team transfer: two searches, vercel.com/docs/accounts.
- **List columns for API keys** (created, last used, created by, workspace) in Claude Console, OpenAI and Stripe: not stated on the pages opened. Tried platform.claude.com api-keys pages, two OpenAI help articles, two searches, docs.stripe.com/keys and /keys-best-practices.
- **Claude workspace column in the key list:** not confirmed.
- **OpenAI credit grants table and OpenRouter activity CSV column headers:** not found.
- **Official Stripe list of invoice history columns:** not found (docs.stripe.com/customer-management; vercel.com/docs/invoices returned 404).
- Note: page content was read through a fetch tool that summarizes most pages, so confirm exact UI labels on the linked page before using them as copy.
