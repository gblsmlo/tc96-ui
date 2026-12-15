import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogFinance3 } from '@tc96/blocks/application/record-dialog/record-dialog-finance-3'
import { useState } from 'react'
import { fn } from 'storybook/test'
import {
  lawtechAccounts,
  lawtechAlvaraDivision,
  lawtechAlvaraDivisionFor,
  lawtechAlvaraValues,
  lawtechLawsuit,
  lawtechSucumbenciaPayers,
} from './fixtures/lawtech.ts'
import {
  financeRecordDialogTimeZone,
  financeRecordDialogToday,
} from './fixtures/shared.ts'

const meta = {
  args: {
    accounts: lawtechAccounts,
    defaultValues: lawtechAlvaraValues,
    division: lawtechAlvaraDivision,
    lawsuit: lawtechLawsuit,
    onCreate: fn(),
    onOpenChange: fn(),
    onPreview: fn(),
    open: true,
    options: { sucumbenciaPayerId: lawtechSucumbenciaPayers },
    timeZone: financeRecordDialogTimeZone,
    today: financeRecordDialogToday,
  },
  component: RecordDialogFinance3,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Finance/RecordDialogFinance3',
} satisfies Meta<typeof RecordDialogFinance3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogFinance3',
  render: function Render(args) {
    const [division, setDivision] = useState(args.division)
    const [loading, setLoading] = useState(false)
    return (
      <RecordDialogFinance3
        {...args}
        division={division}
        divisionLoading={loading}
        onPreview={(input) => {
          args.onPreview(input)
          setLoading(true)
          setTimeout(() => {
            setDivision(lawtechAlvaraDivisionFor(input))
            setLoading(false)
          }, 400)
        }}
      />
    )
  },
}
