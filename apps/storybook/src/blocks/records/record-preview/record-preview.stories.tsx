import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordPreview1 as RecordPreview1Block,
  recordPreview1TaskSchema,
  RecordPreview2 as RecordPreview2Block,
  recordPreview2TaskSchema,
  RecordPreview3 as RecordPreview3Block,
  recordPreview3DocumentSchema,
} from '@tc96/blocks/records/record-preview'
import { fn } from 'storybook/test'
import { toPtBr } from '../../../config/translate.ts'
import { recordGroupActivityArgs } from '../shared/record-group-activity.ts'
import {
  documentThumbnail,
  recordPreviewArgTypes,
  StatefulRecordPreview,
  StatefulRecordPreview2,
  taskArgs,
} from './record-preview-story.tsx'

const meta = {
  argTypes: recordPreviewArgTypes,
  component: RecordPreview1Block,
  parameters: { layout: 'centered' },
  subcomponents: {
    RecordPreview2: RecordPreview2Block,
    RecordPreview3: RecordPreview3Block,
  },
  title: 'Blocks/Records/Record Preview',
} satisfies Meta<typeof RecordPreview1Block>

export default meta

export const RecordPreview1: StoryObj<typeof RecordPreview1Block> = {
  args: { ...taskArgs, schema: toPtBr(recordPreview1TaskSchema) },
  name: 'RecordPreview1',
  render: (args) => (
    <StatefulRecordPreview args={args} block={RecordPreview1Block} />
  ),
}

export const RecordPreview2: StoryObj<typeof RecordPreview2Block> = {
  args: {
    ...taskArgs,
    activity: recordGroupActivityArgs,
    onTabChange: fn(),
    schema: toPtBr(recordPreview2TaskSchema),
  },
  argTypes: { activity: { control: false } },
  name: 'RecordPreview2',
  render: (args) => <StatefulRecordPreview2 args={args} />,
}

export const RecordPreview3: StoryObj<typeof RecordPreview3Block> = {
  args: {
    ...taskArgs,
    cover: {
      alt: 'Primeira página do contrato de honorários',
      src: documentThumbnail,
    },
    description: 'PDF, 12 páginas',
    schema: toPtBr(recordPreview3DocumentSchema),
    title: 'Contrato de honorários.pdf',
  },
  argTypes: { cover: { control: false } },
  name: 'RecordPreview3',
  render: (args) => (
    <StatefulRecordPreview args={args} block={RecordPreview3Block} />
  ),
}
