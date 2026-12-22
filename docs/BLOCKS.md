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
| Card, Chat (today AI Chat), Dashboard, Empty State, Flow, List, Navbar, Onboarding, Record Group, Record Preview, Rich Text Editor, Stats, Timeline, View Settings | none: the group is the entity | `Card1`, `Chat1` |

## Exceptions

`BLOCK-22`. A new block enters with none. "Phase" is a phase of the
[migration plan](../.specs/blocks-foundation/plan.md).

### Checked by a script

`bun run blocks:check` reads the registry, the folders and the stories, and
compares them with these rules. Each open exception, with its reason and what
closes it, is in `scripts/block-exceptions.json`. An exception that is no longer
needed fails the check until it leaves the list.

| Rule | What the script compares |
|---|---|
| `BLOCK-03` | no import of another block |
| `BLOCK-05`, `BLOCK-06` | the entity is the word of the sidebar, after the prefix of the group |
| `BLOCK-07` | the name ends with a number |
| `BLOCK-09` | component, props type, definition and parts, folder, main file and story |
| `BLOCK-11` | no `context` in the props |
| `BLOCK-19` | a `shared` folder serves one group |
| `BLOCK-20` | no page for a single block |
| `BLOCK-23` | no import of a navbar, app shell, sidebar or breadcrumb, and no `navbar` or `breadcrumbs` prop |
| `BLOCK-21` | the composition graph names the block and a story that exists |

### Checked in review

| Blocks | Rule | Reason | Closed by |
|---|---|---|---|
| the four `app-shell-*`, `layout-1` to `layout-5`, `single-shell-1` | `BLOCK-02` | frames published before the rule | phase 3 |
| `ai-chat-1` | `BLOCK-23` | its page header is built by hand, so the script does not see it | phase 3 |
| `tasks` | `BLOCK-10` | `Tasks2` exists only as a story | phase 4 |
| `finance` | `BLOCK-17`, `BLOCK-18` | five blocks in one item, mounted by an internal component | phase 4 |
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
