import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroupActivity1 as RecordGroupActivity1Block,
  type RecordGroupActivity1Props,
} from '@tc96/blocks/records/record-group'
import { fn } from 'storybook/test'
import {
  recordGroupActivityArgs,
  useRecordGroupActivity,
} from '../shared/record-group-activity.ts'
import { inRecordGroupCanvas } from '../shared/record-group-canvas.tsx'

const meta = {
  argTypes: {
    icons: { control: false },
    schema: { control: false },
    variant: { control: 'inline-radio', options: ['card', 'plain'] },
  },
  component: RecordGroupActivity1Block,
  decorators: [inRecordGroupCanvas],
  parameters: { layout: 'padded' },
  title: 'Blocks/Records/Record Group',
} satisfies Meta<typeof RecordGroupActivity1Block>

export default meta

function Activity(args: Readonly<RecordGroupActivity1Props>) {
  return <RecordGroupActivity1Block {...useRecordGroupActivity(args)} />
}

export const RecordGroupActivity1: StoryObj<typeof RecordGroupActivity1Block> =
  {
    args: {
      ...recordGroupActivityArgs,
      labels: {
        ...recordSingleLabels,
        errorTitle: 'Não foi possível carregar as atividades',
      },
      onRetry: fn(),
      variant: 'card',
    },
    name: 'RecordGroupActivity1',
    render: (args) => <Activity {...args} />,
  }
