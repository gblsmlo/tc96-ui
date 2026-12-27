import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordSingleLegal1 as RecordSingleLegal1Block,
  type RecordSingleLegal1Decision,
  type RecordSingleLegal1Props,
} from '@tc96/blocks/records/record-single-legal/record-single-legal-1'
import { useState } from 'react'
import { fn } from 'storybook/test'
import {
  type PageArgs,
  RecordSingleCanvas,
  recordSingleArgs,
  recordSingleArgTypes,
  recordSingleParameters,
  useRecordSingle,
} from '../shared/record-single/record-single-story.tsx'
import { evidence, lawsuit } from './fixtures/record-single-legal-1.ts'
import {
  recordSingleLegal1Labels,
  recordSingleLegal1SchemasPtBr,
} from './fixtures/record-single-legal-1-texts.ts'

const meta = {
  component: RecordSingleLegal1Block,
  id: 'blocks-records-legal-single',
  parameters: recordSingleParameters,
  tags: ['!autodocs'],
  title: 'Blocks/Records/Legal',
} satisfies Meta<typeof RecordSingleLegal1Block>

export default meta

const decisions: readonly string[] = [
  'deadline',
  'hearing',
  'history',
  'task',
] satisfies RecordSingleLegal1Decision[]

function Lawsuit(args: Readonly<RecordSingleLegal1Props>) {
  const [open, setOpen] = useState(false)
  const [decided, setDecided] = useState(false)
  const page = useRecordSingle(args as unknown as PageArgs)
  const settle = (entries: PageArgs['activities']) =>
    entries?.map((entry) =>
      decided && entry.id === 'evidence' && entry.kind === 'connector'
        ? ({ ...entry, state: 'decided' } as never)
        : entry,
    )

  return (
    <RecordSingleCanvas
      block={RecordSingleLegal1Block}
      props={{
        ...page,
        activities: settle(page.activities),
        attention: decided
          ? args.attention?.filter(({ id }) => id !== 'activity')
          : args.attention,
        onAttentionAction: (id: string, action: string) => {
          if (id === 'activity' && decisions.includes(action)) setDecided(true)
          if (id === 'activity' && action === 'open') setOpen(true)
          page.onAttentionAction?.(id, action)
        },
        onAttentionSelect: (id: string) => {
          if (id === 'activity') setOpen(true)
          page.onAttentionSelect?.(id)
        },
        onPublicationClose: () => {
          setOpen(false)
          args.onPublicationClose?.()
        },
        onPublicationDecide: (id: string, next: RecordSingleLegal1Decision) => {
          setDecided(true)
          args.onPublicationDecide?.(id, next)
        },
        publication: open ? evidence : undefined,
      }}
    />
  )
}

export const RecordSingleLegal1: StoryObj<typeof RecordSingleLegal1Block> = {
  args: {
    ...recordSingleArgs,
    ...lawsuit,
    labels: recordSingleLegal1Labels,
    onPublicationClose: fn(),
    onPublicationDecide: fn(),
    schemas: recordSingleLegal1SchemasPtBr,
  },
  argTypes: recordSingleArgTypes,
  name: 'RecordSingleLegal1',
  render: (args) => <Lawsuit {...args} />,
}
