# Sources: infrastructure, account, organization and billing, first pass
Read on 2026-12-28. Items a second pass confirmed are in platform-2.md.

## 1. Deploys

| Field, state or action | Meaning | Source URL |
|---|---|---|
| Vercel `readyState: "READY"` | The build is ready. | https://vercel.com/docs/deployments |
| Vercel `readySubstate` `ROLLING` / `PROMOTED` | `ROLLING`: serves part of production traffic (Rolling Releases). `PROMOTED`: serves all production traffic. | https://vercel.com/docs/deployments |
| Vercel deployment page: build time, detected framework, logs | Shown when you select a deployment in "Deployments". | https://vercel.com/docs/deployments |
| Vercel "Deployment Summary" / "Resources" tab | Middleware, Static Assets (sizes), Functions (type, runtime, size, regions). | https://vercel.com/docs/deployments |
| Vercel "Project Overview" | Latest production deployment, its generated URL, commit details, deployment logs. | https://vercel.com/docs/deployments |
| Vercel actions: "redeploy a project", "assign a custom domain", "promote a preview to production" (promotion rebuilds with production env vars) | Actions from the Deployments list. | https://vercel.com/docs/deployments |
| Vercel rollback | Roll back to a previous production deployment (separate page). | https://vercel.com/docs/deployments |
| Render Manual Deploy: "Deploy latest commit", "Deploy a specific commit", "Clear build cache & deploy", "Restart service" | Manual deploy options. | https://render.com/docs/deploys |
| Render "Cancel deploy" | Cancels an in-progress deploy from the Deploys page. | https://render.com/docs/deploys |
| Render deploy stages: "Deploy initiated" → build → pre-deploy → start → "Deploy complete" | Flow of a deploy. A failed or timed-out command fails the deploy. | https://render.com/docs/deploys |

## 3. Databases

| Field, state or action | Meaning | Source URL |
|---|---|---|
| Neon branch table columns: "Branch", "Parent", "Compute hours", "Primary compute", "Data size", "Created by", "Last active" | Console list of branches. | https://neon.com/docs/manage/branches |
| Neon branch details: "Archive status", "ID" (prefix `br-`), "Created on", "Compute hours", "Data size", "Parent branch" | Branch details page. | https://neon.com/docs/manage/branches |
| Neon API `current_state` / `pending_state` (e.g. `init`, `ready`, `storage_deleted`); flags `primary`, `default`, `protected` | Branch state fields. | https://neon.com/docs/manage/branches |
| Neon actions: "New branch", "Auto-delete" (default "After 1 day"), "Rename", "Reset from parent", "Restore", "Set as default", "Set as protected", "Set expiration", "Connect", "Delete" | Actions on branches. "Reset" is not allowed on protected branches. | https://neon.com/docs/manage/branches |
| Neon connection string via "Connect" / `neon psql`; hostname starts with "ep-" | Connection goes through a compute. | https://neon.com/docs/manage/branches |
| Supabase "Session pooler", "Transaction pooler" (Connect dialog) | Connection options named on the page. | https://supabase.com/docs/guides/database/connecting-to-postgres |
| Supabase "Reset database password" (Connect dialog); the dashboard does not show the password after project creation; reset "breaks existing connections that use the old password" | Password handling. No masking detail on the page. | https://supabase.com/docs/guides/database/connecting-to-postgres |

## 4. "Connect"

| Meaning of "Connect" | Source URL |
|---|---|
| Supabase: a Connect dialog that gives connection strings (Session pooler, Transaction pooler, direct connection, dedicated pooler), plus a reset password option. | https://supabase.com/docs/guides/database/connecting-to-postgres |
| Neon: "Connect" button on a branch to get its connection string. | https://neon.com/docs/manage/branches |
| Vercel Blob: "Connect to Project" on a store's Projects tab; env vars added on connect (`BLOB_STORE_ID`, `VERCEL_OIDC_TOKEN`, `BLOB_WEBHOOK_PUBLIC_KEY`). | https://vercel.com/docs/vercel-blob |

## 5. File systems / volumes

| Field, state or action | Meaning | Source URL |
|---|---|---|
| Vercel Blob: store is "private" or "public" (cannot be changed later); region chosen at creation (cannot be changed); list fields `pathname`, `size`; dashboard "Latest value" and "Monthly average" of store size | Blob store details. | https://vercel.com/docs/vercel-blob |
| Vercel Blob actions: upload (`put`), read (`get`), list (`list`), "Connect to Project", transfer store to another team, `allowOverwrite`, `addRandomSuffix`, conditional writes via ETag | Store actions. | https://vercel.com/docs/vercel-blob |
| Vercel Blob file browser: folders are pathname prefixes; list order is lexicographic by pathname | Browsing. | https://vercel.com/docs/vercel-blob |

## 6. Sandboxes

| Field, state or action | Meaning | Source URL |
|---|---|---|
| E2B `state` (from `getInfo()` / `get_info()`): `running`, `paused` | Sandbox state. | https://e2b.dev/docs/sandbox/lifecycle |
| E2B `lifecycle` field: `onTimeout` (example `'kill'`), `autoResume` (example `false`) | Behavior when the timeout expires. | https://e2b.dev/docs/sandbox/lifecycle |
| E2B create timeout: `timeoutMs` (JS, ms) / `timeout` (Python, s) | Timeout set at creation. | https://e2b.dev/docs/sandbox/lifecycle |
| E2B limits: running sandboxes up to 24 h on Pro, 1 h on Hobby; pausing resets the runtime window | Limits. | https://e2b.dev/docs/sandbox/lifecycle |
| E2B actions: `setTimeout()` / `set_timeout()` (resets timeout from now), `getInfo()` / `get_info()`, `kill()` | Actions. | https://e2b.dev/docs/sandbox/lifecycle |

## 8. Organization and team

| Field, state or action | Meaning | Source URL |
|---|---|---|
| GitHub organization "Settings" tab (under "More" if hidden) | Where org settings live. | https://docs.github.com/en/organizations/managing-organization-settings/deleting-an-organization-account |
| GitHub "Danger zone" → "Delete this organization" → type name → "Cancel plan and delete the organization" | Delete flow. The page advises renaming instead of deleting. | https://docs.github.com/en/organizations/managing-organization-settings/deleting-an-organization-account |

## 10. Billing and usage

| Field, state or action | Meaning | Source URL |
|---|---|---|
| Stripe invoice status `draft` | New invoice; can be edited and deleted unless tied to a subscription. | https://docs.stripe.com/invoicing/overview |
| Stripe invoice status `open` | Finalized, awaiting payment. The dashboard can show `Past due`, `Retrying`, or `Pending` badges. | https://docs.stripe.com/invoicing/overview |
| Stripe invoice status `paid` | Paid. Returns to `open` only if payments are removed. | https://docs.stripe.com/invoicing/overview |
| Stripe invoice status `void` | Cancelled; terminal; zero value for reporting. Only `open` or `uncollectible` can be voided. | https://docs.stripe.com/invoicing/overview |
| Stripe invoice status `uncollectible` | Customer is unlikely to pay; can change to `void` or `paid`. | https://docs.stripe.com/invoicing/overview |
| Vercel AI Gateway: "AI Gateway Credits" balance and recent spend at top of the AI Gateway tab; Logs page with cost, duration, token usage per request | Dashboard. | https://vercel.com/docs/ai-gateway/observability-and-spend/usage |
| Vercel AI Gateway `GET /v1/generation` (cost, latency, finish reason, token usage) and `GET /v1/credits` (remaining balance and lifetime spend) | REST endpoints. | https://vercel.com/docs/ai-gateway/observability-and-spend/usage |
| Vercel AI Gateway generation fields: `provider`, `model`, latency, `promptTokens`, `completionTokens`, `reasoningTokens`, `cachedTokens`, `finishReason`; cost breakdown `market_cost`, `surcharge_cost`, `gateway_cost` | Generation fields. | https://vercel.com/docs/ai-gateway/observability-and-spend/usage |
| OpenRouter usage fields: `cost`, `cost_details` (`upstream_inference_cost`), `input_tokens` / `output_tokens` (Responses) or `prompt_tokens` / `completion_tokens` (Chat Completions), `cached_tokens`, `reasoning_tokens`, `is_byok` | Per-response usage. | https://openrouter.ai/docs/guides/administration/usage-accounting |
