import { defineActivity } from '@tc96/patterns/activity/core'
import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import {
  emptyValueLabels,
  propertyLabels,
  stateLabels,
  statusLabels,
} from '@tc96/primitives/lib/vocabulary'
import { stateSchemaOptions } from '../../shared/record-properties/options'

const empty = emptyValueLabels.display

export const recordSingleAgents1Schemas = {
  /** The recent runs: a connector is what started the run, and a connector state is the status of the run. */
  activity: defineActivity({
    connectors: [
      { icon: 'conversation', id: 'conversation', label: 'Conversation' },
      { icon: 'event', id: 'event', label: 'Event' },
      { icon: 'schedule', id: 'schedule', label: 'Schedule' },
    ],
    connectorStates: [
      { category: 'running', id: 'running', label: stateLabels.running },
      { category: 'done', id: 'done', label: statusLabels.done },
      { category: 'failed', id: 'failed', label: stateLabels.failed },
      { category: 'canceled', id: 'canceled', label: statusLabels.canceled },
    ],
    labels: {
      empty: 'No runs yet',
      entryActions: 'Actions',
      filter: 'Filter',
      title: 'Recent runs',
    },
    version: 1,
  }),
  groups: {
    apps: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'app',
      iconVariant: 'plain',
      labels: {
        add: 'Add app',
        empty: 'No apps yet',
        loading: 'Loading apps',
      },
      title: 'Apps',
    }),
    details: defineRecordGroup({
      display: 'fields',
      fields: [
        {
          icon: 'person',
          id: 'owner',
          kind: 'person',
          label: propertyLabels.owner,
        },
        {
          allowEmpty: true,
          icon: 'team',
          id: 'team',
          kind: 'select',
          label: 'Team',
          placeholder: empty('Team'),
        },
        {
          icon: 'date',
          id: 'createdAt',
          kind: 'dateTime',
          label: propertyLabels.createdAt,
          readOnly: true,
        },
      ],
      labels: { loading: 'Loading details' },
      title: 'Details',
    }),
    execution: defineRecordGroup({
      display: 'fields',
      fields: [
        { icon: 'runtime', id: 'runtime', kind: 'select', label: 'Runtime' },
        { icon: 'model', id: 'model', kind: 'select', label: 'Model' },
        {
          icon: 'concurrency',
          id: 'concurrency',
          kind: 'number',
          label: 'Concurrency',
        },
      ],
      labels: { loading: 'Loading execution' },
      title: 'Execution',
    }),
    mcpServers: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'mcpServer',
      iconVariant: 'plain',
      labels: {
        add: 'Add MCP server',
        empty: 'No MCP servers yet',
        loading: 'Loading MCP servers',
      },
      title: 'MCP servers',
    }),
    skills: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'skill',
      iconVariant: 'plain',
      labels: {
        add: 'Add skill',
        empty: 'No skills yet',
        loading: 'Loading skills',
      },
      title: 'Skills',
    }),
    starters: defineRecordGroup({
      display: 'list',
      icon: 'conversation',
      iconVariant: 'plain',
      labels: {
        empty: 'No conversation starters yet',
        loading: 'Loading conversation starters',
      },
      title: 'Conversation starters',
    }),
  },
  properties: defineRecordProperties({
    properties: [
      {
        icon: 'status',
        id: 'status',
        kind: 'select',
        label: propertyLabels.status,
        options: stateSchemaOptions(['idle', 'running', 'paused', 'failed']),
        readOnly: true,
      },
    ],
  }),
}

export type RecordSingleAgents1Schemas = typeof recordSingleAgents1Schemas
