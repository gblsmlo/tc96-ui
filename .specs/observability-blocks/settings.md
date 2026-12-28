# Settings: account, organization and billing

Covers the account, organization and billing pages of the request: what exists and seven new blocks. Gaps (`GAP-n`) and shared decisions are in [plan.md](plan.md).

## Coverage

Paths are under `packages/blocks/src/settings/`. `account-n` means `settings-account/settings-account-n/settings-account-n.tsx`, and the same for the other groups.

| Page asked | Existing block | What it draws today (file:line) | Missing |
|---|---|---|---|
| Account › Your details | `settings-account-1` | Avatar upload and profile fields (account-1:72-85, 105-115), saved on blur (`settings-account-1/types.ts:33-34`) | Nothing |
| Account › Settings | `settings-preference-1`, `-2`, `-3` | Display names, font size, theme, underlined links (preference-1:37-77); language, font size, e-mail summary (preference-2:45-76); mode and color theme (preference-3:97-150) | Nothing |
| Account › Settings | `settings-account-4` | E-mail, a count of sessions with "sign out of all devices", delete account (account-4:132-172) | Nothing |
| Account › Settings (notifications) | `settings-notification-channel-1`, `-2` | Events by channel: a table per tab (notification-channel-1:71-120), rows in collapsible groups (notification-channel-2:127-142) | Nothing |
| Account › Privacy | `settings-security-1` | Rows with a switch or an action button and a plan badge (security-1:37-68) | Nothing |
| Account › Security (two-factor and others) | none | `settings-account-4` shows only `sessionCount` (`settings-account-4/types.ts:45-46`) | Password row, two-factor methods, passkeys, recovery codes, list of sessions in the settings blocks |
| Organization › General › Organization | `settings-workspace-1` | Logo, name, URL slug, time zone (workspace-1:105-178) and a danger zone with delete (workspace-1:182-204) | Organization id with a copy button, and a "leave" action: [Vercel Team ID, Leave Team, Delete Team](https://vercel.com/docs/accounts) |
| Organization › General › Actions, Jobs, Accounts | unknown | No source read says what these three are | Not planned (D-S1) |
| Organization › Team › Members | `settings-workspace-2` | Members with role select and remove, seats line, invite button, pending invitations with resend and revoke (workspace-2:155-235) | Nothing |
| Organization › Team › Danger zone | `settings-workspace-1`, partly | One fixed danger row, delete (workspace-1:182-204) | Leave and transfer ownership |
| Organization › API keys | `settings-integration-3` | Name, masked token with copy, created, last used, active switch, rotate and revoke (integration-3:56-59, 89-164); a "New key" button that only calls `onCreate` (integration-3:66-71) | Create flow that shows the secret once; expiry and scope per key |
| Billing › Stats › Current plan (price, usage resets) | `settings-account-2` | Plan name, price per month, renewal date, change plan (account-2:53-63), one meter per usage limit (account-2:64-87) | Nothing |
| Billing › Stats › Credits | none | | Balance, auto-reload, grants |
| Billing › Usage, Billing period | none | `settings-account-2` has meters against limits | Period select, usage over time, cost |
| Billing › Gateway | none | | Spend by model |
| Billing › Invoices | `settings-account-3` | Date, status paid/pending/failed, amount, download (account-3:84-114) | Invoice number and due date: [Vercel invoices](https://vercel.com/docs/pricing/understanding-my-invoice) (D-S5) |

## New blocks

For all seven:

| Rule | What applies |
|---|---|
| Contract | Controlled (`BLOCK-12`). Every text is a label prop with an English default (`BLOCK-14`). `className` and `labels` as in the existing settings blocks |
| Loaded data | `settings-security-2`, `-3` and `settings-account-5`, `-6`, `-7` take `SettingsLoadProps` (`repo: packages/blocks/src/settings/shared/types.ts:19-36`, `BLOCK-13`). The two dialogs take what their own tables list |
| Width | None set (`repo: packages/blocks/src/AGENTS.md:186`) |
| Source column | It sources the meaning of the field. Prop names are `Own` |
| Import prefixes | `settings-row`, `settings-section`, `settings-section-header` are under `@tc96/patterns/setting-surface/composition/`; `shared/…` is `packages/blocks/src/settings/shared/` |

Billing stays in the group `settings-account`: the plan and the invoices already live there, and the skill says to use an existing group "when the entity and the kind of piece are the same" (`repo: .claude/skills/block-catalog/SKILL.md:51-52`). See D-S2.

The seven titles below are not in `packages/registry/src/catalog.ts`. No higher number of these three groups exists in git history.

### `settings-security-2` · Sign-In Security Settings

| | |
|---|---|
| Serves | Account › Security |
| Group, number | `settings-security`, next after `settings-security-1` |
| Title | Sign-In Security Settings |
| Description | The password, two-factor methods, recovery codes and passkeys of an account; unlike `settings-security-1`, its rows are sign-in methods, not privacy controls. |
| Wave | 1 |
| Needs first | none |

**Main message.** Whether two-factor is on.

**Sections, top to bottom.**
1. Password: one row, description "last changed <date>", trailing button Change password.
2. Two-factor authentication: no status badge in the header, because each row already says whether its method is set up (owner, 2026-12-28). One row per method: its icon in an `IconFrame`, title, description, then Set up when not configured, else a row menu (make preferred, remove). Last row, Recovery codes: how many are left, with a menu (view, generate new).
3. Passkeys: header action Add passkey; one row per passkey with a row menu (rename, remove).

**Fields.**

| Prop or field | Meaning | Source |
|---|---|---|
| `passwordChangedAt` | When the password was last changed, formatted | Own |
| `methods[].kind` | Authenticator app, SMS or security key | [GitHub 2FA](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication) |
| `methods[].title`, `.description` | Name, and a detail such as when it was added | Own |
| `methods[].configured`, `.preferred` | Set up or not; the one asked first | Own |
| `recoveryCodesLeft` | Unused codes. The set has 16 and each works once | [GitHub recovery](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication-recovery-methods) (16, single use); the count shown is Own |
| `passkeys[]` | Passwordless sign-in credentials | [GitHub passkeys](https://docs.github.com/en/authentication/authenticating-with-a-passkey/about-passkeys) |
| `passkeys[].name`, `.addedAt`, `.lastUsed` | Row contents | Own |

**Callbacks.**
- `onChangePassword`: no Change password button without it.
- `onMethodSetup(id)`: no Set up button without it.
- `onMethodAction(id, 'prefer' | 'remove')`: no method row menu without it. Menu items: Own.
- `onRecoveryCodesAction('view' | 'generate')`: no recovery menu without it. Generating new codes invalidates the old ones ([GitHub recovery](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication-recovery-methods)).
- `onAddPasskey`: no Add passkey button without it.
- `onPasskeyAction(id, 'rename' | 'remove')`: no passkey row menu without it.

**Built with.** `settings-section`, `settings-section-header`, `settings-row`, `@tc96/primitives/badge`, `@tc96/primitives/button`, `shared/settings-row-actions`, `shared/settings-load-state`.

**Nearest layouts.** `settings-account-4` (account-4:120-175) and `settings-security-1` (security-1:132-153): cards of rows with a trailing control. Here the rows are records (methods, passkeys) and the section header carries a status.

**Companions.** `settings-security-4`.

### `settings-security-3` · Active Session Settings

| | |
|---|---|
| Serves | Account › Security |
| Group, number | `settings-security`, next after `settings-security-2` |
| Title | Active Session Settings |
| Description | The devices signed in now, each with a revoke button; unlike `settings-security-2`, it lists sessions, not ways to sign in. |
| Wave | 1 |
| Needs first | none |

**Main message.** Which devices are signed in now.

**Sections, top to bottom.**
1. One section. Header action Sign out of all other sessions. One row per session: device icon in an `IconFrame`, title (browser and system), description (location and last active), a badge on the current session, trailing Revoke (not on the current one).

**Fields.**

| Prop or field | Meaning | Source |
|---|---|---|
| `sessions[]` | Active browser sessions | [GitHub sessions](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/viewing-and-managing-your-sessions) |
| `sessions[].device` | Picks the device icon | Own |
| `sessions[].browser`, `.system` | Title | Own |
| `sessions[].location`, `.lastActive` | Description | Own |
| `sessions[].current` | Badge, and no Revoke | Own |

The source does not name device, location or last active (`sources/platform-2.md`, "Could not verify").

**Callbacks.**
- `onRevoke(id)`: no Revoke button without it ([GitHub "Revoke session"](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/viewing-and-managing-your-sessions)).
- `onSignOutOthers`: no header button without it. Own.

**Built with.** `settings-section`, `settings-section-header`, `settings-row`, `@tc96/primitives/icon-frame`, `@tc96/primitives/badge`, `@tc96/primitives/button`, `shared/settings-load-state`.

**Nearest layouts.** `settings-account-4` (account-4:143-157) shows a count and one button for all devices. Here each session is a row that can be revoked alone.

**Companions.** none.

### `settings-security-4` · Two-Factor Setup Dialog

| | |
|---|---|
| Serves | Account › Security |
| Group, number | `settings-security`, next after `settings-security-3` |
| Title | Two-Factor Setup Dialog |
| Description | A three-step dialog that scans a code, verifies it and saves recovery codes; the only dialog of its group. |
| Wave | 4 |
| Needs first | GAP-1 (secret field, for the setup key) |

Category is `settings`, not `auth`: it changes how the account works. `otp-1` in `auth` is the code entry at sign in.

**Main message.** The step to do now.

**Sections, top to bottom.** Three steps, controlled `step`:
1. Scan: the QR code is a node the app passes, with the setup key under it as text to copy.
2. Verify: one six-digit code.
3. Recovery codes: the codes in two columns of monospace text, Copy and Download buttons, and a checkbox "I saved these codes" that enables Done.

The block draws no QR code and never generates a secret or a code (`BLOCK-12`).

**Fields.**

| Prop or field | Meaning | Source |
|---|---|---|
| `open` | Dialog open | Own |
| `step` | `scan`, `verify` or `recovery` | Own (three steps); controlled as `repo: packages/blocks/src/application/onboarding/onboarding-1/onboarding-1.tsx:64-74` |
| `qrCode` | Node with the QR code | [GitHub 2FA](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication) (app method); passing a node is Own |
| `setupKey` | Key typed by hand in the app | Own |
| `code` | Six-digit code | Own (six digits) |
| `pending`, `error` | State of the verification | Own |
| `recoveryCodes` | Codes to save | [GitHub recovery](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication-recovery-methods) |
| `saved` | The checkbox | Own |

**Callbacks.**
- `onOpenChange`, `onStepChange`, `onCodeChange`, `onSavedChange`.
- `onVerify(code)`: the app moves `step` when it accepts.
- `onCopyKey`: no copy button on the key without it.
- `onCopyCodes`, `onDownloadCodes`: each button only with its callback ([GitHub recovery](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication-recovery-methods): download, print, copy).
- `onDone`.

**Built with.** `@tc96/primitives/dialog`, `@tc96/patterns/wizard/composition/wizard/wizard`, `@tc96/patterns/wizard/composition/wizard-footer/wizard-footer`, `@tc96/primitives/otp-field` (inside a `Field` with a `FieldLabel`, `repo: packages/primitives/src/components/otp-field.tsx:15-16`), `@tc96/primitives/field`, `@tc96/primitives/checkbox`, `@tc96/primitives/button`, the GAP-1 secret field.

**To verify before building.** Whether `Wizard` can be mounted inside `Dialog`. Nothing in the wizard guide or code says so. The popup is `max-w-lg` (`repo: packages/primitives/src/components/dialog.tsx:106`) and the wizard stacks its nav above the card below 42rem (`repo: packages/patterns/src/wizard/AGENTS.md`, Styling).

**Nearest layouts.** `onboarding-1` (onboarding-1.tsx:58-111): the only block on `Wizard`, as a page section, not a dialog.

**Companions.** none. It is installed with `settings-security-2`.

### `settings-integration-10` · New API Key Dialog

| | |
|---|---|
| Serves | Organization › API keys |
| Group, number | `settings-integration`, next after `settings-integration-9` |
| Title | New API Key Dialog |
| Description | A dialog that creates a key with expiry and permissions and shows it once; `settings-integration-3` lists the keys. |
| Wave | 4 |
| Needs first | GAP-1 (secret field) |

**Main message.** Form state: what the key will be allowed to do. Created state: the key is shown only now.

**Sections, top to bottom.** One dialog, two states:
1. Form: name; expiry select; permissions radio group (all, restricted, read only); with restricted, one row per resource with none, read or write.
2. Created: the full key once in the secret field with copy, one warning line that it will not be shown again, and Done.

The block never keeps or generates the key.

**Fields.**

| Prop or field | Meaning | Source |
|---|---|---|
| `open` | Dialog open | Own |
| `values.name` | Name of the key | [Claude keys](https://platform.claude.com/docs/en/get-api-key), [Vercel tokens](https://vercel.com/docs/accounts/access-tokens) |
| `values.expiry`, `expiryOptions` | Expiry, options from the app | [Claude "Expires"](https://platform.claude.com/docs/en/manage-claude/api-keys), [Vercel token expiration](https://vercel.com/docs/accounts/access-tokens) |
| `values.permissions` | All, restricted, read only | [OpenAI key permissions](https://help.openai.com/en/articles/8867743-assign-api-key-permissions) |
| `resources[]`, `values.access` | None, read or write per resource | [OpenAI key permissions](https://help.openai.com/en/articles/8867743-assign-api-key-permissions) |
| `createdKey` | When set, shows the created state | [Claude](https://platform.claude.com/docs/en/get-api-key), [OpenAI](https://help.openai.com/en/articles/4936850-where-do-i-find-my-openai-api-key), [Vercel](https://vercel.com/docs/accounts/access-tokens): shown once |
| `error`, `fieldErrors` | Why the creation was refused; `error` goes to `errorMessage` of `RecordDialog` | Own |

**Callbacks.**
- `onOpenChange`.
- `onCreate(values)`: submit of the form state. It returns what `RecordDialog` expects from `onSubmit`: the dialog shows the save as pending until it settles, and `true` accepts it (`repo: packages/patterns/src/record-dialog/core.ts:50-51`). There is no `pending` prop.
- In the created state the one footer button is Done and closes the dialog; the block mounts `RecordDialog` with `keepOpenOnSuccess` so an accepted creation stays open to show the key (`core.ts:46-47`).
- `onCopy`: no copy button without it.

**Built with.** `@tc96/patterns/record-dialog/composition/record-dialog/record-dialog` (`RecordDialog`) and `record-dialog-headline` (`RecordDialogHeadline`, for the name), imported by file path as `settings-catalog-4` does (`repo: packages/blocks/src/settings/settings-catalog/settings-catalog-4/settings-catalog-4.tsx:6-7, 134-177`). That block also uses `RecordGroupRow` with `SelectProperty` for its one select (lines 163-173), which fits the expiry. Plus `@tc96/primitives/radio-group`, `@tc96/primitives/field`, the GAP-1 secret field.

**Nearest layouts.** The new-stage dialog of `settings-catalog-4` (lines 112-178): a short form in a `RecordDialog`. It has no second state.

**Companions.** none of its own. It is a companion of `settings-integration-3`, whose "New key" button opens it.

### `settings-account-5` · Credit Balance Settings

| | |
|---|---|
| Serves | Billing › Stats › Credits |
| Group, number | `settings-account`, next after `settings-account-4` |
| Title | Credit Balance Settings |
| Description | The credit balance, auto-reload and the credit grants; unlike `settings-account-2`, it is about prepaid money, not the plan. |
| Wave | 1 |
| Needs first | none |

**Main message.** The balance, as the one large figure. No other element restates it.

**Sections, top to bottom.**
1. Balance, with a trailing Buy credits button.
2. Row Auto-reload: a switch, a description built from the two amounts (when the balance reaches X, bring it back to Y), trailing Edit.
3. Optional row Monthly limit with its amount.
4. Table Credit grants: date, amount, remaining, expires, and a badge only on an expired grant.

**Fields.** An amount is a number in the unit of the currency, passed as it is to `formatAmount` with `currency` and `locale`, as `settings-account-2` and `-3` do (`repo: packages/blocks/src/settings/settings-account/settings-account-2/settings-account-2.tsx:54`, `settings-account-3/settings-account-3.tsx:102`). The same holds for `settings-account-6` and `-7`.

| Prop or field | Meaning | Source |
|---|---|---|
| `balance` | Credit left | [Claude billing](https://support.claude.com/en/articles/8977456-how-do-i-pay-for-my-claude-api-usage) |
| `autoReload.enabled` | Switch | [Claude auto-reload](https://support.claude.com/en/articles/8977456-how-do-i-pay-for-my-claude-api-usage), [OpenRouter auto top-up](https://openrouter.ai/docs/faq) |
| `autoReload.threshold`, `.target` | Reload when at X, up to Y | [Claude](https://support.claude.com/en/articles/8977456-how-do-i-pay-for-my-claude-api-usage), [OpenAI auto recharge](https://help.openai.com/en/articles/8264644-how-can-i-set-up-prepaid-billing) |
| `monthlyLimit?` | Cap of auto-reload per month | [OpenAI](https://help.openai.com/en/articles/8264644-how-can-i-set-up-prepaid-billing) |
| `grants[].date`, `.amount`, `.remaining` | Columns | Own |
| `grants[].expiresAt`, `.expired` | Expiry and its badge | [OpenAI](https://help.openai.com/en/articles/8264644-how-can-i-set-up-prepaid-billing) and [Claude](https://support.claude.com/en/articles/8977456-how-do-i-pay-for-my-claude-api-usage): credits expire after one year; the column and badge are Own |
| `currency`, `locale` | Formatting | `repo: packages/blocks/src/settings/settings-account/settings-account-2/types.ts:41-46` |

**Callbacks.**
- `onBuyCredits`: no button without it ([Claude "Buy credits"](https://support.claude.com/en/articles/8977456-how-do-i-pay-for-my-claude-api-usage)).
- `onAutoReloadChange(enabled)`: the switch is disabled without it, as in `settings-integration-3` (integration-3:141).
- `onEditAutoReload`: no Edit button without it.

**Built with.** `settings-section`, `settings-section-header`, `settings-row`, `@tc96/primitives/switch`, `@tc96/primitives/button`, `@tc96/primitives/badge`, `@tc96/primitives/table`, `@tc96/primitives/text`, `@tc96/patterns/state-surface/composition/state-surface/state-surface` (no grants), `@tc96/core/helpers/format`, `shared/settings-load-state`.

**Nearest layouts.** `settings-account-3` (account-3:81-119): a table in a card. `settings-account-2` (account-2:53-63): a money row with a button. Here the balance leads and the records are grants.

**Companions.** none.

### `settings-account-6` · Usage By Period Settings

| | |
|---|---|
| Serves | Billing › Usage, Billing period |
| Group, number | `settings-account`, next after `settings-account-5` |
| Title | Usage By Period Settings |
| Description | The cost of a billing period, by day and by product; unlike `settings-account-2`, it shows cost over time, not limits. |
| Wave | 1 |
| Needs first | none |

**Main message.** The total cost of the chosen billing period.

**Sections, top to bottom.**
1. Header: title; actions are the billing period select (current one marked) and Download CSV.
2. Total of the period, with one line "resets on <date>" only on the current period.
3. Stacked bar chart of cost per day by product, legend outside the chart.
4. Table per product: product, quantity with unit, included, on-demand cost.

"Billing period" of the request is this select, not a block of its own (`BLOCK-27`: a control or a state is not a group).

**Fields.**

| Prop or field | Meaning | Source |
|---|---|---|
| `period`, `periods[]` | Chosen billing cycle and the options | [Vercel usage](https://vercel.com/docs/pricing/manage-and-optimize-usage) |
| `periods[].current` | Marks the current cycle | Own |
| `groupBy`, `groupByOptions` | Product or project | [Vercel "Group By"](https://vercel.com/docs/pricing/manage-and-optimize-usage) |
| `total` | Cost of the period | [Claude cost](https://support.claude.com/en/articles/9534590-cost-and-usage-reporting-in-the-claude-console) |
| `resetsOn?` | Date the cycle resets, formatted | Own |
| `days[]`, `series[]` | Cost per day per product | [Vercel usage (daily)](https://vercel.com/docs/pricing/manage-and-optimize-usage), [OpenAI usage](https://help.openai.com/en/articles/10478918-api-usage-dashboard) |
| `rows[].product`, `.quantity`, `.unit` | Row | Own |
| `rows[].included`, `.onDemandCost` | Included allowance and cost beyond it | [Vercel "Included Credit", "On-Demand Spend"](https://vercel.com/docs/pricing/manage-and-optimize-usage); per row is Own |
| `currency`, `locale` | Formatting | `repo: packages/blocks/src/settings/settings-account/settings-account-2/types.ts:41-46` |

`period` and `groupBy` are controlled. The block never sums, filters or groups rows.

**Callbacks.**
- `onPeriodChange(value)`.
- `onGroupByChange(value)`: no group-by select without it.
- `onDownloadCsv`: no button without it ([Vercel "Download CSV"](https://vercel.com/docs/pricing/manage-and-optimize-usage)).

**Built with.** `settings-section`, `settings-section-header`, `@tc96/patterns/charts/bar-chart` (`stacked`, with `ariaLabel`), `@tc96/patterns/charts/chart-legend` (`repo: packages/patterns/src/charts/AGENTS.md`: the legend is never inside the chart), `@tc96/primitives/table`, `@tc96/primitives/button`, `shared/settings-select`, `shared/settings-load-state`, `@tc96/core/helpers/format`.

**Nearest layouts.** `settings-account-2` (account-2:64-87): meters against limits. This is the first settings block with a chart.

**Companions.** none.

### `settings-account-7` · Gateway Usage Settings

| | |
|---|---|
| Serves | Billing › Gateway |
| Group, number | `settings-account`, next after `settings-account-6` |
| Title | Gateway Usage Settings |
| Description | Model spend of a period, with requests and tokens per row; unlike `settings-account-6`, its records are models, providers or API keys. |
| Wave | 2 |
| Needs first | none |

**Main message.** Which model spends the money: rows sorted by cost.

**Sections, top to bottom.**
1. One section. Header actions: the same period select and a group-by toggle (model, provider, API key). Total of the period. Table: model with its provider, requests, input tokens, output tokens, cached tokens, cost.

**Fields.**

| Prop or field | Meaning | Source |
|---|---|---|
| `period`, `periods[]` | As in `settings-account-6` | [Vercel usage](https://vercel.com/docs/pricing/manage-and-optimize-usage) |
| `groupBy`, `groupByOptions` | Model, provider, API key | [OpenRouter Activity](https://openrouter.ai/docs/guides/features/activity), [OpenAI group by model](https://help.openai.com/en/articles/10478918-api-usage-dashboard) |
| `total` | Cost of the period | [OpenRouter Activity](https://openrouter.ai/docs/guides/features/activity) |
| `rows[].model`, `.provider` | Row identity | [Vercel AI Gateway](https://vercel.com/docs/ai-gateway/observability-and-spend/usage) |
| `rows[].requests` | Count of requests | [OpenRouter Activity](https://openrouter.ai/docs/guides/features/activity) |
| `rows[].inputTokens`, `.outputTokens`, `.cachedTokens` | `promptTokens`, `completionTokens`, `cachedTokens` | [Vercel AI Gateway](https://vercel.com/docs/ai-gateway/observability-and-spend/usage) |
| `rows[].cost` | Cost of the row | [Vercel AI Gateway](https://vercel.com/docs/ai-gateway/observability-and-spend/usage) |
| `currency`, `locale` | Formatting | `repo: packages/blocks/src/settings/settings-account/settings-account-2/types.ts:41-46` |

Rows arrive sorted by cost. The block does not sort or group them.

**Callbacks.**
- `onPeriodChange(value)`.
- `onGroupByChange(value)`: no toggle without it.

**Built with.** `settings-section`, `settings-section-header`, `@tc96/primitives/table`, `@tc96/primitives/toggle-group`, `shared/settings-select`, `shared/settings-load-state`, `@tc96/patterns/state-surface/composition/state-surface/state-surface` (no rows), `@tc96/core/helpers/format`.

**Nearest layouts.** `settings-integration-8` (integration-8:56-123): a table in a card with a header action. It is the same layout; records and columns differ (D-S3).

**Companions.** none.

## Not planned

- A block only for the danger zone of the team: it would repeat the row layout of `settings-workspace-1` (D-S4).
- Invoice number and due date in `settings-account-3`, and expiry and scope columns in `settings-integration-3`: changes to existing blocks (D-S5).
- The "Stats" strip as a block: one value with its change is a stat. "`finance-widget-8` (asset value) left the catalog on 2026-12-25 (owner: one value with its change is a stat, not a widget)" (`repo: packages/blocks/src/AGENTS.md:148`).
- "API" as a page apart from "Keys": read as "API keys". This is an inference.

## Open decisions

| Id | Question | Options | Recommended | Why |
|---|---|---|---|---|
| D-S1 | What do Organization › General › Actions, Jobs and Accounts show? | The owner describes each one; or they are dropped | Ask the owner | No source read defines them |
| D-S2 | Where do the three billing blocks live? | `settings-account-5` to `-7`; a new group `settings-billing` | `settings-account` | Plan and invoices are already there (`SKILL.md:51-52`) |
| D-S3 | Is gateway usage a block? | Keep `settings-account-7`; leave it to the app | Keep | `BLOCK-10` gives a new number to other records; `BLOCK-11` forbids folding it into `settings-account-6` behind a prop that changes the columns |
| D-S4 | Where do leave, transfer ownership and the organization id go? | Extend `settings-workspace-1` with a list of danger actions and the id with a copy button; a new block | Extend, after the owner's yes | It changes the props; `AGENTS.md` lists changing a public export of `@tc96/ui` as "ask first" |
| D-S5 | Add invoice number and due date to `settings-account-3`, and expiry and scope to `settings-integration-3`? | Add; leave as they are | Ask the owner | Changes to published blocks |

## Conflicts found

Two were settled in the specs above: amounts follow `settings-account-2` and are not cents, and `settings-integration-10` follows the submit contract of `RecordDialog`.

- `settings-security-2` (wave 1) names `settings-security-4` (wave 4) as companion. The `itemCompanions` entry can only be added with wave 4.
- The quoted `finance-widget-8` line says a stat is "not a widget". Applying it to "not a block" is this spec's reading.
- Outside this spec: `settings-workspace-1` draws the delete button even without `onDeleteWorkspace` (workspace-1:193-199), and its type says it is not rendered (`settings-workspace-1/types.ts:39-43`).
