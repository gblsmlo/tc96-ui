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
import { lawsuit, publications } from './fixtures/record-single-legal-1.ts'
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

const decided: Record<RecordSingleLegal1Decision, string> = {
  deadline: 'Virou prazo',
  hearing: 'Virou audiência',
  history: 'Só histórico',
  task: 'Virou tarefa',
}

function Lawsuit(args: Readonly<RecordSingleLegal1Props>) {
  const [opened, setOpened] = useState(args.publication?.id)
  const [decision, setDecision] = useState<RecordSingleLegal1Decision>()
  const page = useRecordSingle(args as unknown as PageArgs)
  const settle = (entries: PageArgs['activities']) =>
    entries?.map((entry) =>
      decision && entry.id === 'evidence' && entry.kind === 'connector'
        ? ({ ...entry, state: 'decided' } as never)
        : entry,
    )
  const publication = publications.find(({ id }) => id === opened)

  return (
    <RecordSingleCanvas
      block={RecordSingleLegal1Block}
      props={{
        ...page,
        activities: settle(page.activities),
        attention: decision
          ? args.attention?.filter(({ id }) => id !== 'activity')
          : args.attention,
        onAttentionAction: (id: string, action: string) => {
          if (action in decided && id === 'activity')
            setDecision(action as RecordSingleLegal1Decision)
          if (action === 'open' && id === 'activity') setOpened('evidence')
          page.onAttentionAction?.(id, action)
        },
        onAttentionSelect: (id: string) => {
          if (id === 'activity') setOpened('evidence')
          page.onAttentionSelect?.(id)
        },
        onPublicationClose: () => {
          setOpened(undefined)
          args.onPublicationClose?.()
        },
        onPublicationDecide: (id: string, next: RecordSingleLegal1Decision) => {
          setDecision(next)
          args.onPublicationDecide?.(id, next)
        },
        onPublicationOpen: (id: string) => {
          setOpened(id)
          args.onPublicationOpen?.(id)
        },
        publication:
          decision && publication?.id === 'evidence'
            ? { ...publication, status: { label: decided[decision] } }
            : publication,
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
    onPublicationOpen: fn(),
    schemas: recordSingleLegal1SchemasPtBr,
  },
  argTypes: recordSingleArgTypes,
  name: 'RecordSingleLegal1',
  render: (args) => <Lawsuit {...args} />,
}
