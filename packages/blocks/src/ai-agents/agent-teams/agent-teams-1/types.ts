import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'

/** What a team is doing: `running` with at least one active run, `idle` with none. */
export type AgentTeams1State = 'idle' | 'running'

export interface AgentTeams1Agent {
  /** Address of the picture; without it the initials of the name show. */
  avatar?: string
  id: string
  name: string
}

export interface AgentTeams1Member extends AgentTeams1Agent {
  /** What the agent does in this team. */
  role: string
}

export interface AgentTeams1Team {
  /** Runs in progress now; zero shows the team as idle. */
  activeRuns: number
  /** What the team does, cut at two lines. */
  description: string
  id: string
  /** The agent that coordinates the others. */
  lead: AgentTeams1Agent
  /** The other agents, in display order; the lead is not repeated here. */
  members: readonly AgentTeams1Member[]
  name: string
}

/** Texts of `AgentTeams1`; every key has an English default. */
export interface AgentTeams1Labels extends WidgetLoadLabels {
  /** Status of a team with active runs, from the label of the state and the count. */
  activeRuns: (state: string, count: number) => string
  /** How many agents a team has, the lead included. */
  agentCount: (count: number) => string
  /** Accessible name of the list of agents of a team. */
  agentsOf: (team: string) => string
  create: string
  delete: string
  edit: string
  emptyDescription: string
  emptyTitle: string
  /** Mark of the lead agent. */
  lead: string
  /** Accessible name of the menu of a team. */
  menu: (team: string) => string
  /** Row that stands for the agents not shown, always two or more. */
  moreAgents: (count: number) => string
  open: string
  states: Record<AgentTeams1State, string>
  title: string
}

/** Props of `AgentTeams1`; `pending`, `error` and `onRetry` come from `WidgetLoadProps`. */
export interface AgentTeams1Props extends WidgetLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<AgentTeams1Labels>
  /** Called by the button that creates a team; without it there is no button. */
  onCreateTeam?: () => void
  /** Called with the team id by the menu; without it the item is not rendered. The app asks for confirmation. */
  onDeleteTeam?: (teamId: string) => void
  /** Called with the team id by the menu; without it the item is not rendered. */
  onEditTeam?: (teamId: string) => void
  /** Called with the team id by a click on the card and by the menu; without it the card is not clickable. */
  onOpenTeam?: (teamId: string) => void
  /** Teams in display order; an empty list renders the empty state. */
  teams: readonly AgentTeams1Team[]
}
