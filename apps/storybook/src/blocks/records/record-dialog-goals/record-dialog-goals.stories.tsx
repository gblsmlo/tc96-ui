import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogGoals1 as RecordDialogGoals1Block } from '@tc96/blocks/records/record-dialog-goals/record-dialog-goals-1'
import { RecordDialogGoals2 as RecordDialogGoals2Block } from '@tc96/blocks/records/record-dialog-goals/record-dialog-goals-2'
import { fn } from 'storybook/test'
import { recordDialogGoals1PtBr } from './fixtures/record-dialog-goals-1-texts.ts'
import { recordDialogGoals2PtBr } from './fixtures/record-dialog-goals-2-texts.ts'

const dialogArgs = {
  locale: 'pt-BR',
  onCreate: fn(),
  onOpenChange: fn(),
  open: true,
  titleAncestor: 'Metas',
  today: '2026-12-26',
}

const meta = {
  component: RecordDialogGoals1Block,
  parameters: { layout: 'padded' },
  subcomponents: {
    RecordDialogGoals2: RecordDialogGoals2Block,
  },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Goals',
} satisfies Meta<typeof RecordDialogGoals1Block>

export default meta

export const RecordDialogGoals1: StoryObj<typeof RecordDialogGoals1Block> = {
  args: {
    ...dialogArgs,
    defaultValues: {
      endsOn: '2027-07-10',
      targetCents: 540_000,
      name: 'Viagem de julho',
    },
    freeCents: 60_000,
    savedCents: 60_000,
  },
  name: 'RecordDialogGoals1',
  render: (args) => (
    <RecordDialogGoals1Block {...recordDialogGoals1PtBr} {...args} />
  ),
}

export const RecordDialogGoals2: StoryObj<typeof RecordDialogGoals2Block> = {
  args: {
    ...dialogArgs,
    defaultValues: { amountCents: 180_000 },
    goals: [
      {
        id: 'reserve',
        label: 'Reserva de emergência',
        monthlyCents: 30_000,
        remainingCents: 420_000,
      },
      {
        id: 'trip',
        label: 'Viagem de julho',
        monthlyCents: 60_000,
        remainingCents: 480_000,
      },
      {
        id: 'bike',
        label: 'Bicicleta',
        monthlyCents: 15_000,
        remainingCents: 45_000,
      },
    ],
    openBillsCents: 64_990,
  },
  name: 'RecordDialogGoals2',
  render: (args) => (
    <RecordDialogGoals2Block {...recordDialogGoals2PtBr} {...args} />
  ),
}
