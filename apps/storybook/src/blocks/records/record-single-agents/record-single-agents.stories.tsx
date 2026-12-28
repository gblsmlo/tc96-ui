import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordSingleAgents1 as RecordSingleAgents1Block,
  type RecordSingleAgents1Props,
} from '@tc96/blocks/records/record-single-agents/record-single-agents-1'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { now } from '../shared/record-single/record-single-data.ts'
import {
  RecordSingleCanvas,
  recordSingleArgTypes,
  recordSingleParameters,
} from '../shared/record-single/record-single-story.tsx'
import { recordSinglePtBr } from '../shared/record-single/record-single-texts.ts'
import { supportTriage } from './fixtures/record-single-agents-1.ts'
import {
  recordSingleAgents1Labels,
  recordSingleAgents1SchemasPtBr,
} from './fixtures/record-single-agents-1-texts.ts'

const meta = {
  component: RecordSingleAgents1Block,
  parameters: recordSingleParameters,
  tags: ['!autodocs'],
  title: 'Blocks/Records/Agents',
} satisfies Meta<typeof RecordSingleAgents1Block>

export default meta

function StatefulAgentPage(props: Readonly<RecordSingleAgents1Props>) {
  const [groups, setGroups] = useState(props.groups)
  const [properties, setProperties] = useState(props.properties)

  return (
    <RecordSingleCanvas
      block={RecordSingleAgents1Block}
      props={
        {
          ...props,
          groups,
          onGroupsChange: (next, details) => {
            setGroups(next)
            props.onGroupsChange?.(next, details)
          },
          onPropertiesChange: (next, details) => {
            setProperties(next)
            props.onPropertiesChange?.(next, details)
          },
          properties,
        } satisfies RecordSingleAgents1Props
      }
    />
  )
}

export const RecordSingleAgents1: StoryObj<typeof RecordSingleAgents1Block> = {
  args: {
    ...recordSinglePtBr,
    ...supportTriage,
    labels: recordSingleAgents1Labels,
    now,
    onAdd: fn(),
    onEdit: fn(),
    onGroupsChange: fn(),
    onItemOpen: fn(),
    onMoreAction: fn(),
    onPropertiesChange: fn(),
    onRetry: fn(),
    onRunOpen: fn(),
    onRunsLoadMore: fn(),
    onStartConversation: fn(),
    schemas: recordSingleAgents1SchemasPtBr,
  },
  argTypes: recordSingleArgTypes,
  name: 'RecordSingleAgents1',
  render: (args) => <StatefulAgentPage {...args} />,
}
