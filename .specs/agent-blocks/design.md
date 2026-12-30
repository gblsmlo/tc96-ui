# Agent blocks

- **Status:** Requested by the owner on 2026-12-28
- **Applies to:** `packages/blocks`, `packages/registry`, `apps/storybook/src/blocks`, `packages/core/src/vocabulary.ts`
- **Rules:** [docs/foundations/blocks.md](../../docs/foundations/blocks.md) (`BLOCK-*`), [docs/BLOCKS.md](../../docs/BLOCKS.md)
- **Screens:** [docs/runs/agent-blocks/screens](../../docs/runs/agent-blocks/screens/), one picture per block

## Story

As a team that builds an app where people create and run AI agents, I want the
screens that manage those agents ready to install, so that I write only the
data and the routes.

## Vocabulary

| Term on screen | Code | Meaning |
|---|---|---|
| Agent | `Agent` | An AI worker with a name, an avatar, instructions and a configuration. It answers in a chat and runs tasks |
| Conversation starter | `starter` | A sentence the agent offers to begin a conversation |
| Runtime | `Runtime` | The machine or daemon where an agent executes (a local daemon or a cloud sandbox). It has a host, a version, a heartbeat and a limit of concurrent tasks |
| Model | `model` | The language model the agent calls. The options depend on the runtime |
| Concurrency | `concurrency` | How many tasks one agent runs at the same time |
| Access | `access` | Who may use or edit the agent: its visibility (private or workspace) and the people and teams it is shared with, each with a role |
| Environment | `environment` | Variables the runtime sets for the agent. A secret one never shows its value until asked |
| Custom args | `args` | Arguments passed to the runtime when it starts the agent, in order |
| Capability | `capability` | Something the agent may do: web search, code execution, files, memory. Each has an approval mode |
| Skill | `skill` | A packaged set of instructions the agent loads, with a source and a version |
| MCP server | `mcpServer` | A server that gives tools to the agent through the Model Context Protocol, over `stdio` or `http` |
| App | `app` | A connected app of the workspace the agent may act on, with a permission level: read, write or ask first |
| Agent team | `AgentTeam` | A group of agents that work together: one lead and the others with a role |
| Run | `run` | One execution of an agent: when, how long, its status and its cost |

Agent status: idle, running, paused, failed. Runtime status: online, offline.
The labels come from the vocabulary (`packages/core/src/vocabulary.ts`), never
from a block.

## Blocks

Fifteen blocks in six new groups. The domain of all of them is `agents`.

| Asked | Block | Category | Title | Sidebar |
|---|---|---|---|---|
| Settings, General | `settings-agent-1` | settings | Agent Identity Settings | `Blocks/Settings/Agent` |
| Settings, Execution | `settings-agent-2` | settings | Agent Execution Settings | same |
| Settings, Access | `settings-agent-3` | settings | Agent Access Settings | same |
| Settings, Environment | `settings-agent-4` | settings | Agent Environment Settings | same |
| Settings, Custom Args | `settings-agent-5` | settings | Agent Argument Settings | same |
| Settings, Capabilities | `settings-agent-6` | settings | Agent Capability Settings | same |
| Settings, Skills | `settings-agent-7` | settings | Agent Skill Settings | same |
| Settings, MCPs | `settings-agent-8` | settings | Agent MCP Server Settings | same |
| Settings, Apps | `settings-agent-9` | settings | Agent App Settings | same |
| Agent Teams | `agent-teams-1` | ai-agents | Agent Teams | `Blocks/AI & Agents/Agent Teams` |
| Agent profile | `record-single-agents-1` | records | Agent Page | `Blocks/Records/Record Single` |
| Agent Analytics | `agent-dashboard-1` | dashboards | Agent Analytics Dashboard | `Blocks/Dashboards/Agent` |
| Agent list (All agents) | `agents-1` | data | All Agents | `Blocks/Data/Agents` |
| My Agents | `agents-2` | data | My Agents | same |
| All Runtimes | `runtimes-1` | data | All Runtimes | `Blocks/Data/Runtimes` |

### Settings: `settings-agent`

One block per section. The menu that goes from one section to another belongs
to the layout of the app (`BLOCK-23`). Every block is built on the
`setting-surface` pattern, holds no value and reports each change through a
callback, as the other settings blocks do.

| Block | Shows |
|---|---|
| `settings-agent-1` | the avatar with upload, the name, the description, and the conversation starters: add, edit, remove and reorder |
| `settings-agent-2` | the runtime and the model in selects, and the concurrency as a number with its unit |
| `settings-agent-3` | the visibility (private or workspace), and the people and teams with access, each with a role and a menu; an add button |
| `settings-agent-4` | the environment variables: key, value, masked when it is a secret, with reveal and copy; an add button and a menu per row |
| `settings-agent-5` | the arguments passed to the runtime, in order, each with a menu, and the resulting command line, read-only; an add button |
| `settings-agent-6` | one switch per capability, and the approval mode of each one in a select |
| `settings-agent-7` | the skills of the agent with source, version and a switch; an add button and a menu per row |
| `settings-agent-8` | the MCP servers with transport, connection status, number of tools and a switch; an add button and a menu per row |
| `settings-agent-9` | the apps the agent may use, each with its permission level in a select and a switch |

What sets two of them apart from blocks that exist:

- `settings-agent-9` against `settings-integration-2` and `-9`: those connect an
  app to the workspace; this one says what one agent may do with an app that is
  already connected.
- `settings-agent-8` against `settings-integration-7`: that one is a catalog of
  connectors; this one is the servers of one agent, with transport and tools.

### `agent-teams-1`

The teams as cards: the name and what the team does, the lead agent, the other
agents with their role, and how many runs are active. A button creates a team,
and each card has a menu.

### `record-single-agents-1`

The page of one agent, in the shape of `record-single-contacts-1`. Under the
header, the record properties: status, owner, team and the day it was created.
In the body: the description, the conversation starters, each one starting a
conversation, and the recent runs. In the side panel, in `RecordGroup`: runtime,
model and concurrency, the skills, the MCP servers, and the apps, each with its
logo (owner, 2026-12-28).

### `agent-dashboard-1`

The four layers of the dashboards that exist: header, KPI row (runs, success
rate, average duration, cost), chart row (runs per day stacked by status, beside
the cost per model) and a table of agents with a controlled `sort`. Charts come
from the `charts` pattern.

### Data: `agents` and `runtimes`

On `Collection`, each with `-definition.ts`, `-parts.tsx` and the thin component
([ADR 0013](../adr/0013-data-domain-as-collection-view-definition.md)).

| Block | Records and fields |
|---|---|
| `agents-1` | every agent of the workspace, as a table, for who administers them: agent, status, runtime, model, owner, team, last run, success rate; filters by status, runtime, owner and team; selection actions to pause and archive |
| `agents-2` | the agents of one person, as a gallery, to start working with one: those they created and those shared with them, with a pin and a button that opens a conversation on each card. It has no administration column |
| `runtimes-1` | the runtimes, as a table: name, kind, host, status, version, agents bound to it, running tasks against the concurrency, last heartbeat |

`agents-2` is a number of its own because its use is another (`BLOCK-10`): a
person picks an agent to talk to. If it becomes the list of `agents-1` filtered
by owner, it leaves the catalog and becomes a filter.

## Rules

| ID | Rule | Proof |
|---|---|---|
| AB-1 | No block brings a part of the app shell: no navbar, no app sidebar, no breadcrumb (`BLOCK-23`) | `bun run blocks:check` |
| AB-2 | A block that needs a panel on the left or on the right uses the components that exist, as the chat blocks do: `PageFrame` and `SidePanel`, a `Sheet` in a narrow space | review |
| AB-3 | Every block is controlled, shows loading, error, empty and data in this order, and every text can be replaced; the defaults are in English (`BLOCK-12` to `BLOCK-14`) | review; axe in the story |
| AB-4 | A status label or icon comes from the vocabulary, and a date from `formatDate` | review |
| AB-5 | No block imports another block or restyles a part of a pattern (`BLOCK-03`, `BLOCK-15`) | `bun run blocks:check`; review |
| AB-6 | Each block has one story with its name and no `play` (`BLOCK-20`), and one picture in the run folder | `bun run blocks:check`; the screens folder |

## Outside the blocks

- **Vocabulary:** the agent and the runtime statuses enter
  `packages/core/src/vocabulary.ts`. It changes a public export of `@tc96/ui`.
- **Domain:** `agents` enters `blockDomains` in `packages/registry/src/catalog.ts`.
- **Category:** the row of AI & Agents in `docs/BLOCKS.md` also covers organizing
  agents, so `agent-teams` fits it.
- **Shared code:** a block never imports another block. What two blocks of one
  category need is in the `shared` folder of the group or of the category; what
  two categories need is a helper in `core`, or is repeated (`BLOCK-19`).

## Order

| # | Task | Waits for |
|---|---|---|
| T1 | Vocabulary, domain and the row of `docs/BLOCKS.md` | |
| T2 | `agents-1`, `agents-2` | T1 |
| T3 | `runtimes-1` | T1 |
| T4 | `settings-agent-1` to `-5` | T1 |
| T5 | `settings-agent-6` to `-9` | T4 |
| T6 | `record-single-agents-1` | T1 |
| T7 | `agent-teams-1` | T1 |
| T8 | `agent-dashboard-1` | T1 |
| T9 | Counts and lists in the docs, the public API baseline, the pictures, the whole gate | T2 to T8 |

Each task closes with `bun run blocks:check`, `bun run test:registry`,
`bun run test:blocks`, `bun run typecheck`, `bun run storybook:typecheck` and
the stories of its group.

## Assumed

The owner approved the plan on 2026-12-28 without answering these, so the plan
went on with the assumption. Each one changes one block only.

| # | Question | Assumed |
|---|---|---|
| 1 | Is Access who may use the agent, or what the agent may reach? | who may use it |
| 2 | Is Agent Teams a page of cards, or a collection on `Collection`? | a page of cards |
| 3 | Is Agent Analytics of every agent, or of one? | of every agent |
| 4 | Is My Agents a use of its own, or a filter of All Agents? | a use of its own |
| 5 | Is a runtime the machine or daemon where the agent executes? | yes |
