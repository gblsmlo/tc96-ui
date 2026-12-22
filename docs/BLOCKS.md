# Blocks

- Status: draft
- Applies to: `packages/blocks`, its items in `packages/registry` and its stories in `apps/storybook/src/blocks`

The rules are in [foundations/blocks.md](foundations/blocks.md) (`BLOCK-*`),
decided in [ADR 0019](../.specs/adr/0019-blocks-foundation.md). This map holds
what belongs to this project: the prefix of each group and the open exceptions.
Whether a new piece is a block at all:
[architecture/layer-decision-map.md](architecture/layer-decision-map.md).

The map stays in draft while an exception below has a phase of the
[migration plan](../.specs/blocks-foundation/plan.md) to close it. The old and
new name of each item are in that plan.

## Prefix of each group

`BLOCK-06`. The group is the one of the Storybook sidebar.

| Group | Prefix | Example |
|---|---|---|
| Data | none | `Tasks1` |
| Auth | none: no other group has these entities | `Login1` |
| Settings | `Settings` | `SettingsAccount1` |
| Record Dialog | `RecordDialog` | `RecordDialogTasks1` |
| Record Properties | `RecordProperties` | `RecordPropertiesLeads1` |
| AI Chat, Card, Dashboard, Empty State, Flow, List, Navbar, Onboarding, Record Group, Record Preview, Rich Text Editor, Stats, Timeline, View Settings | none: the group is the entity | `Card1`, `AiChat1` |

## Exceptions

`BLOCK-22`. "Phase" is a phase of the
[migration plan](../.specs/blocks-foundation/plan.md).

| Blocks | Rule | Reason | Closed by |
|---|---|---|---|
| `app-shell-collapsible-sidebar`, `app-shell-floating-sidebar`, `app-shell-inset-sidebar`, `app-shell-section-rail`, `layout-1` to `layout-5`, `single-shell-1` | `BLOCK-02` | frames published before the rule | phase 3 |
| `inventory`, `marketing`, `team`, `stats-finance`, `record-dialog-legal`, the six `record-properties-*` | `BLOCK-07`, `BLOCK-09` | one block per domain had no number | phase 4 |
| `document-1`, `document-2`, `record-dialog-task-1`, `record-dialog-task-2`, `record-dialog-document-1` to `record-dialog-document-3` | `BLOCK-05` | named in the singular | phase 4 |
| `record-dialog-3`, `record-dialog-4`, `record-dialog-7` | `BLOCK-05` | the name has no entity | phase 4 |
| `tasks` | `BLOCK-07`, `BLOCK-10` | `Tasks2` exists only as a story | phase 4 |
| `crm`, `legal`, `revenue`, `support` | `BLOCK-07`, `BLOCK-11` | `context` picks the use case | phase 4 |
| `finance` | `BLOCK-07`, `BLOCK-17`, `BLOCK-18` | five blocks in one item, mounted by an internal component | phase 4 |
| `login-1`, `otp-1`, `signup-1`, `reset-password-1`, `forgot-password-1` | `BLOCK-09` | the props type has no number (`LoginProps`) | phase 4 |
| `inbox-1`, `calendar-1`, `document-1`, `document-2` | `BLOCK-09` | the definition has no number, and the folder of the entity is missing | phase 4 |
| `record-group-1` to `record-group-3`, `record-preview-1` to `record-preview-3` | `BLOCK-19` | the two groups share the schemas of `application/shared/record-group/` | phase 4 |
| Auth and Settings | `BLOCK-09`, `BLOCK-20` | stories named by the layout or the screen (`Card`, `General`) | phase 5 |
| groups with one page per block, such as Card, Dashboard and List | `BLOCK-20` | pages written before the rule | phase 5 |
| `projects` | `BLOCK-07`, `BLOCK-11` | its content is in `Tasks2`, and it leaves as a template | issue #845 |
| blocks with default texts in Brazilian Portuguese | `BLOCK-14` | written before the rule | issue #953 |

`signup-6`, `reset-password-6`, `forgot-password-6` and `magic-link-6` are not
exceptions: the gap before them stays, by `BLOCK-08`.

Some numbers published before the foundation differ only in layout:
`record-dialog-task-1` and `-2`, `view-settings-2` and `-3`, and part of Auth
(`login-1`, `login-3`, `login-6`, `login-7`). They stay as separate blocks, by
`BLOCK-08` (owner, 2026-12-22), and are not a model for a new number, which
follows `BLOCK-10`.

## Skills

The skills `block-write` and `template-assembly` in `packages/skills` were
written before the foundation and say that a consumer does not edit a block.
Where they disagree with a `BLOCK-*` rule, the rule wins.
