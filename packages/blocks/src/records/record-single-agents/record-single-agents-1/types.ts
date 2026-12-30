import type { ConnectorIdOf } from '@tc96/patterns/activity/core'
import type { RecordGroupListItem } from '@tc96/patterns/record-group/core'
import type {
  RecordSingleGroupIdOf,
  RecordSingleGroupsValue,
  RecordSingleHeadingLabels,
  RecordSingleHeadingProps,
  RecordSingleProps,
  RecordSingleTranslation,
} from '../../shared/record-single/types'
import type { RecordSingleAgents1Schemas } from './schema-ui'

/** How a run is, or how it ended. */
export type RecordSingleAgents1RunStatus =
  'canceled' | 'done' | 'failed' | 'running'

/** What started a run, one of the `connectors` of the schema of the runs. */
export type RecordSingleAgents1RunTrigger = ConnectorIdOf<
  RecordSingleAgents1Schemas['activity']
>

/** One execution of the agent. */
export interface RecordSingleAgents1Run {
  /** When it started, in ISO 8601. */
  at: string
  /** How long it took, as the app writes it, such as `42 s`. */
  duration?: string
  /** Identifies the run in `onRunOpen`. */
  id: string
  /** What came out of it or why it failed, under the status. */
  result?: string
  status: RecordSingleAgents1RunStatus
  /** What the run does, after what started it. */
  title: string
  trigger: RecordSingleAgents1RunTrigger
}

/** One app the agent may use. */
export interface RecordSingleAgents1App extends RecordGroupListItem {
  /** The logo, inline SVG markup such as an `@thesvg/icons` module; without it the icon of the group shows. */
  logo?: { readonly svg: string }
}

/** Texts of `RecordSingleAgents1`, with English defaults. */
export interface RecordSingleAgents1Labels extends RecordSingleHeadingLabels {
  /** Text of the button that edits the agent. */
  edit: string
  /** Text of the command that opens a run, in its menu. */
  openRun: string
  /** The verb between what started a run and what the run does. */
  runStarted: string
  /** Text of the button that starts an empty conversation. */
  startConversation: string
}

type AgentGroupId = Exclude<
  RecordSingleGroupIdOf<RecordSingleAgents1Schemas>,
  'starters'
>

type AgentRecordProps = RecordSingleProps<
  RecordSingleAgents1Schemas,
  RecordSingleAgents1Labels
>

/** Props of `RecordSingleAgents1`. */
export interface RecordSingleAgents1Props
  extends
    Pick<
      AgentRecordProps,
      | 'addableGroups'
      | 'className'
      | 'description'
      | 'displayLabels'
      | 'error'
      | 'groupLabels'
      | 'groupOptions'
      | 'icons'
      | 'labels'
      | 'locale'
      | 'now'
      | 'onPropertiesChange'
      | 'onRetry'
      | 'pending'
      | 'properties'
      | 'propertyAccess'
      | 'propertyOptions'
      | 'renderLink'
      | 'timeZone'
      | 'title'
    >,
    RecordSingleHeadingProps {
  /** The values of the groups of the sidebar, by group id; a missing group is empty. */
  groups?: Omit<
    RecordSingleGroupsValue<RecordSingleAgents1Schemas>,
    'apps' | 'starters'
  > & { readonly apps?: readonly RecordSingleAgents1App[] }
  /** Called by the add button of the skills, the MCP servers or the apps; without it no group has one. */
  onAdd?: (group: AgentGroupId) => void
  /** Called by the edit button; without it the button is not rendered. */
  onEdit?: () => void
  /** Called with every group, the changed one replaced; without it the fields are read-only. */
  onGroupsChange?: (
    next: NonNullable<RecordSingleAgents1Props['groups']>,
    details: { readonly field: string; readonly group: AgentGroupId },
  ) => void
  /** Called with a skill, an MCP server or an app that has no `href`; without it such an item is not a button. */
  onItemOpen?: (group: AgentGroupId, id: string) => void
  /** Called with a run by the command of its menu; without it no run has a menu. */
  onRunOpen?: (id: string) => void
  /** Called by the button after the last run; the app adds the next ones to `runs`. Without it, as when there are no more, the button is not rendered. */
  onRunsLoadMore?: () => void
  /** Called with the starter chosen, or with nothing by the button of the header; without it the button is not rendered and the starters are only text. */
  onStartConversation?: (starter?: string) => void
  /** The runs loaded so far, in the order they show, newest first. */
  runs?: readonly RecordSingleAgents1Run[]
  /** Whether more runs are on their way; the button that asked for them waits. */
  runsLoadingMore?: boolean
  /** The schemas with the texts of the app; the texts are in English by default. */
  schemas?: RecordSingleTranslation<RecordSingleAgents1Schemas>
  /** The sentences the agent offers to begin a conversation, each one different. */
  starters?: readonly string[]
}
