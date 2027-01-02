# Blocks

- Status: verified
- Applies to: `packages/blocks`, its items in `packages/registry` and its stories in `apps/storybook/src/blocks`

The rules are in [foundations/blocks.md](foundations/blocks.md) (`BLOCK-*`),
decided in [ADR 0019](../.specs/adr/0019-blocks-foundation.md),
[ADR 0023](../.specs/adr/0023-blocks-catalog-structure.md),
[ADR 0024](../.specs/adr/0024-block-groups-name-a-subject.md),
[ADR 0038](../.specs/adr/0038-blocks-receive-ready-values.md) and
[ADR 0046](../.specs/adr/0046-blocks-as-reference.md). This map holds what
belongs to this project: the categories, which of them are published, and the
open exceptions.
Whether a new piece is a block at all:
[architecture/layer-decision-map.md](architecture/layer-decision-map.md).

The old and new name of each item:
[migrate-to-package.md](migrate-to-package.md#10-block-names-that-changed).

## Categories

`BLOCK-25`. The list, its folders and its labels are `blockCategories` in
`scripts/check-blocks.ts`. To choose one, take the first row that is
true:

| Category | Folder | The block is for |
|---|---|---|
| Emails | `emails` | a message sent by e-mail, whatever its subject |
| Marketing | `marketing` | a public page: hero, pricing, blog |
| Auth | `auth` | getting into the app |
| Settings | `settings` | changing how the app or the account works |
| AI & Agents | `ai-agents` | talking to an AI, or following or organizing agents |
| Dashboards | `dashboards` | watching one area of the business, as a whole page |
| Summary | `summary` | reading the main numbers of one subject side by side, as a row of a dashboard |
| Widgets | `widgets` | reading one subject at a glance, as a card of a dashboard |
| Records | `records` | creating, editing or reading one record. Only for the components already published: their stories are in Data, and no new block enters |
| Data | `data` | working with the records of one entity: the collection, the page of one record and its dialogs |
| Application | `application` | any other part of a page of the app, such as the editor of a text |

Charts, Solutions and eCommerce are planned and enter with their first block.

## Published categories

`BLOCK-29`, `BLOCK-30`. No block enters this list anymore, and each one leaves when no
app imports it ([ADR 0046](../.specs/adr/0046-blocks-as-reference.md)). These blocks are in `@tc96/ui`, under `@tc96/ui/web/blocks/`:

| Entry | Groups |
|---|---|
| `auth` | every one |
| `records/<kind>` | every one |
| `data` | Calendar, CRM, Documents, Finance, Legal, Tasks |
| `dashboards` | Finance |
| `widgets` | CRM, Finance |
| `ai-agents/chat-init` | Chat Init |
| `application/flow` | Flow |

The list of entries is `publishedBlocks` in `scripts/ui-package.ts`; the groups of
`dashboards`, `data` and `widgets` are `indexGroups` in
`packages/registry/src/block-index.ts`. `tc96 add` also installs them while the pilot
of [the plan](../.specs/blocks-package/plan.md) lasts, and it is the only way to get
the others.

## Sidebar pages

`BLOCK-05`. The page of a group is its name in words, but for these. The story below
keeps the full name, such as `FinanceWidget1`.

| Group | Page |
|---|---|
| `settings-<subject>` | `Settings / Account` |
| `<subject>-dashboard` | `Dashboards / Finance` |
| `<subject>-summary` | `Summary / Finance` |
| `<subject>-widget` | `Widgets / Finance` |
| `<subject>-email` | `Emails / Task` |
| `single-<entity>` | the page of the entity: `SingleTask1` on `Data / Tasks`, `SingleContact1` on `Data / CRM`, `SingleContract1` on `Data / Legal` |
| `record-dialog-<entity>`, `record-preview-<entity>` | the page of the entity, as `RecordDialogTasks1` on `Data / Tasks` |

## Decisions

What the owner decided for the blocks of Data and Flow. It holds for a story too.

| Decision | Date |
|---|---|
| A property in a table, a grid, a list or a card has `variant="plain"` | 2026-12-30 |
| A data block pages by 10, 20 and 50, and starts at 20. With a gallery, by 12, 24 and 48, and starts at 12 | 2026-12-26, 2026-12-31 |
| A kanban drop always reports `move`: the app refuses a stage the record does not take, and the card goes back | 2026-12-10 |
| `Flow1` and `Flow2` of Application draw only the editor, with no bar, name or run button, and fill the space they are given | 2026-12-24, 2026-12-25 |
| One value with its change is a stat, not a widget | 2026-12-25 |
| A record is not an entity: the page of one record is `Single<Entity><n>`, on the page of its entity. A published component keeps the name `RecordSingle<Entity><n>` until it leaves the package, against `BLOCK-09` | 2027-01-02 |

## Exceptions

`BLOCK-22`. A new block enters with none.

### Checked by a script

`bun run blocks:check` reads the registry, the folders and the stories, and
compares them with these rules. Each open exception, with its reason and what
closes it, is in `scripts/block-exceptions.json`. An exception that is no longer
needed fails the check until it leaves the list.

| Rule | What the script compares |
|---|---|
| `BLOCK-03` | no import of another block |
| `BLOCK-05` | the group in words is the page of the sidebar; a settings screen, a dashboard, a summary, a widget and an e-mail show only their subject; what shows one record is on the page of its entity, in Data |
| `BLOCK-07` | the name ends with a number |
| `BLOCK-09` | component, props type, definition and parts, main file and story |
| `BLOCK-24`, `BLOCK-25` | the folder, the story file and the page of the sidebar |
| `BLOCK-11` | no `context` in the props |
| `BLOCK-19` | a `shared` folder serves its own group or category |
| `BLOCK-20` | no page below the one of the group, or of the page its groups share |
| `BLOCK-27` | the group is not `card`, `list`, `table`, `grid`, `board`, `timeline`, `stats` or `summary`, nor a state such as `empty-state`, `loading` or `error` |
| `BLOCK-23` | no import of a navbar, app shell, sidebar or breadcrumb, and no `navbar` or `breadcrumbs` prop. It reads the blocks that still have a component, so the `Navbar` of a hero story is checked in review |
| `BLOCK-21` | the composition graph names the block and a story that exists |

### Checked in review

`BLOCK-28`. These blocks were written before the rule, and step 4 of
[ADR 0038](../.specs/adr/0038-blocks-receive-ready-values.md) closes each one.
The catalog was not read block by block for this rule, so the list may grow.

| Block | What it decides |
|---|---|
| `finance-8` | what is left of a card and whether it is near or over the limit |
| `finance-10` | what is left of a budget line, its share and its state |
| `finance-11` | what is left of a goal and its share |
| `finance-widget-14` | who pays whom to even the people out |
| `finance-widget-17` | what is left of the free money after the price |
| `record-dialog-finance-1` | an income needs a contract or a case |
| `record-dialog-finance-8`, `record-dialog-finance-9` | the part of each person in an expense |

`signup-6`, `reset-password-6`, `forgot-password-6` and `magic-link-6` are not
exceptions: the gap before them stays, by `BLOCK-08`.

Some numbers published before the foundation differ only in layout, in Auth:
`login-1`, `login-3`, `login-6` and `login-7`. They stay as separate blocks, by
`BLOCK-08` (owner, 2026-12-22), and are not a model for a new number, which
follows `BLOCK-10`.

`tasks-1` (table and board) and `tasks-2` (list and board) also differ only in
layout, by decision of the owner (2026-12-26). `tasks-1` takes back a number that
had left the catalog the same day, against `BLOCK-08`.

`Chat1` (fixed panels) and `Chat2` (panels that collapse), which are only stories, also
differ only in layout, against `BLOCK-10`, by decision of the owner (2026-12-27). They
were `CustomerConversation1` and `CustomerConversation2` until 2027-01-01, when the owner
gave them a name that `chat-conversation-1` once had, against `BLOCK-08`.

`CampaignWidget1` (a strip and rows) and `CampaignWidget2` (a tile per number), which are
only stories, also differ only in layout, against `BLOCK-10`, by decision of the owner
(2026-12-27).

`Dashboard1` (a law firm), `Dashboard2` (the money of an office) and `Dashboard3` (the
money of a home), which are only stories, take numbers that `dashboard-1` to `dashboard-3`
had before 2026-12-25, against `BLOCK-08`, by decision of the owner (2026-12-31).

`Flow1` of `Blocks/Data/Flow`, which is only a story, has the name of the published
`flow-1` of Application, against `BLOCK-06`, by decision of the owner (2027-01-01). It
lists the requests a flow makes to the connected services, and `SingleFlow1` is
the page of one of them.

## Skills

The skills `block-write` and `template-assembly` in `packages/skills` were
written before the foundation and say that a consumer does not edit a block.
Where they disagree with a `BLOCK-*` rule, the rule wins.
