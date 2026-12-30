import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordSingleAgent1 as RecordSingleAgent1Block,
  type RecordSingleAgent1Props,
} from '@tc96/blocks/records/record-single'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { now } from '../shared/record-single/record-single-data.ts'
import {
  RecordSingleCanvas,
  recordSingleArgTypes,
  recordSingleParameters,
} from '../shared/record-single/record-single-story.tsx'
import { recordSinglePtBr } from '../shared/record-single/record-single-texts.ts'
import { supportTriage } from './fixtures/record-single-agent-1.ts'
import {
  recordSingleAgent1Labels,
  recordSingleAgent1SchemasPtBr,
} from './fixtures/record-single-agent-1-texts.ts'

const meta = {
  component: RecordSingleAgent1Block,
  parameters: recordSingleParameters,
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Single',
} satisfies Meta<typeof RecordSingleAgent1Block>

export default meta

function StatefulAgentPage(props: Readonly<RecordSingleAgent1Props>) {
  const [groups, setGroups] = useState(props.groups)
  const [properties, setProperties] = useState(props.properties)

  return (
    <RecordSingleCanvas
      block={RecordSingleAgent1Block}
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
        } satisfies RecordSingleAgent1Props
      }
    />
  )
}

export const RecordSingleAgent1: StoryObj<typeof RecordSingleAgent1Block> = {
  args: {
    ...recordSinglePtBr,
    ...supportTriage,
    labels: recordSingleAgent1Labels,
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
    schemas: recordSingleAgent1SchemasPtBr,
  },
  argTypes: recordSingleArgTypes,
  name: 'RecordSingleAgent1',
  render: (args) => <StatefulAgentPage {...args} />,
}
