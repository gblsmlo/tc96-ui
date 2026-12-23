import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordDialogFinance1 as RecordDialogFinance1Block,
  type RecordDialogFinance1Props,
} from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-1'
import {
  RecordDialogFinance2 as RecordDialogFinance2Block,
  type RecordDialogFinance2Props,
} from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-2'
import {
  RecordDialogFinance3 as RecordDialogFinance3Block,
  type RecordDialogFinance3Props,
} from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-3'
import {
  RecordDialogFinance4 as RecordDialogFinance4Block,
  type RecordDialogFinance4Props,
} from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-4'
import {
  RecordDialogFinance5 as RecordDialogFinance5Block,
  type RecordDialogFinance5Props,
} from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-5'
import {
  RecordDialogFinance6 as RecordDialogFinance6Block,
  type RecordDialogFinance6Props,
} from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-6'
import {
  RecordDialogFinance7 as RecordDialogFinance7Block,
  type RecordDialogFinance7Props,
} from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-7'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../../test-utils/meta-component.ts'
import {
  fintechAccounts,
  fintechAdjustmentCategories,
  fintechAdjustmentEntries,
} from './fixtures/fintech.ts'
import {
  lawtechAccounts,
  lawtechAlvaraDivision,
  lawtechAlvaraDivisionFor,
  lawtechAlvaraValues,
  lawtechCases,
  lawtechCaseTarget,
  lawtechCategories,
  lawtechClients,
  lawtechContracts,
  lawtechCostCenters,
  lawtechCurrentUserId,
  lawtechLawsuit,
  lawtechOwners,
  lawtechSucumbenciaPayers,
  lawtechTransferAccounts,
} from './fixtures/lawtech.ts'
import {
  financeRecordDialogTimeZone,
  financeRecordDialogToday,
} from './fixtures/shared.ts'
import { recordDialogFinance2PtBr } from '../../../../vocabulary/pt-br/blocks/application/record-dialog/finance/record-dialog-finance-2.ts'
import { recordDialogFinance3PtBr } from '../../../../vocabulary/pt-br/blocks/application/record-dialog/finance/record-dialog-finance-3.ts'
import { recordDialogFinance6PtBr } from '../../../../vocabulary/pt-br/blocks/application/record-dialog/finance/record-dialog-finance-6.ts'
import { recordDialogFinance7PtBr } from '../../../../vocabulary/pt-br/blocks/application/record-dialog/finance/record-dialog-finance-7.ts'
import { recordDialogFinance1PtBr } from '../../../../vocabulary/pt-br/blocks/application/record-dialog/finance/record-dialog-finance-1.ts'
import { recordDialogFinance4PtBr } from '../../../../vocabulary/pt-br/blocks/application/record-dialog/finance/record-dialog-finance-4.ts'
import { recordDialogFinance5PtBr } from '../../../../vocabulary/pt-br/blocks/application/record-dialog/finance/record-dialog-finance-5.ts'

type Args = Record<string, unknown>

const meta = {
  args: {
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    timeZone: financeRecordDialogTimeZone,
    today: financeRecordDialogToday,
  },
  component: metaComponent<Args>(RecordDialogFinance1Block),
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Finance',
} satisfies Meta<Args>

export default meta

type Story = StoryObj<typeof meta>

export const RecordDialogFinance1: Story = {
  args: {
    accounts: lawtechAccounts,
    categories: lawtechCategories,
    category: 'lawtech',
    defaultValues: { ownerId: lawtechCurrentUserId },
    options: {
      caseId: lawtechCases,
      clientId: lawtechClients,
      contractId: lawtechContracts,
      costCenterId: lawtechCostCenters,
      ownerId: lawtechOwners,
    },
    type: 'income',
  },
  name: 'RecordDialogFinance1',
  render: (args) => (
    <RecordDialogFinance1Block
      {...recordDialogFinance1PtBr('lawtech', 'income')}
      locale="pt-BR"
      {...(args as unknown as RecordDialogFinance1Props)}
    />
  ),
}

export const RecordDialogFinance2: Story = {
  args: {
    accounts: lawtechAccounts,
    categories: lawtechCategories,
    options: { costCenterId: lawtechCostCenters },
    target: lawtechCaseTarget,
  },
  name: 'RecordDialogFinance2',
  render: (args) => (
    <RecordDialogFinance2Block
      {...recordDialogFinance2PtBr}
      locale="pt-BR"
      {...(args as unknown as RecordDialogFinance2Props)}
    />
  ),
}

export const RecordDialogFinance3: Story = {
  args: {
    accounts: lawtechAccounts,
    defaultValues: lawtechAlvaraValues,
    division: lawtechAlvaraDivision,
    lawsuit: lawtechLawsuit,
    onPreview: fn(),
    options: { sucumbenciaPayerId: lawtechSucumbenciaPayers },
  },
  name: 'RecordDialogFinance3',
  render: function Render(args) {
    const props = args as unknown as RecordDialogFinance3Props
    const [division, setDivision] = useState(props.division)
    const [loading, setLoading] = useState(false)
    return (
      <RecordDialogFinance3Block
        {...recordDialogFinance3PtBr}
        locale="pt-BR"
        {...props}
        division={division}
        divisionLoading={loading}
        onPreview={(input) => {
          props.onPreview?.(input)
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

export const RecordDialogFinance4: Story = {
  args: {
    accounts: lawtechAccounts,
    defaultValues: { ownerId: lawtechCurrentUserId },
    kind: 'received',
    options: {
      caseId: lawtechCases,
      clientId: lawtechClients,
      ownerId: lawtechOwners,
    },
  },
  name: 'RecordDialogFinance4',
  render: (args) => (
    <RecordDialogFinance4Block
      {...recordDialogFinance4PtBr('received')}
      locale="pt-BR"
      {...(args as unknown as RecordDialogFinance4Props)}
    />
  ),
}

export const RecordDialogFinance5: Story = {
  args: { category: 'fintech' },
  name: 'RecordDialogFinance5',
  render: (args) => (
    <RecordDialogFinance5Block
      {...recordDialogFinance5PtBr('fintech')}
      locale="pt-BR"
      {...(args as unknown as RecordDialogFinance5Props)}
    />
  ),
}

export const RecordDialogFinance6: Story = {
  args: {
    accounts: fintechAccounts,
    options: {
      categoryId: fintechAdjustmentCategories,
      entryId: fintechAdjustmentEntries,
    },
  },
  name: 'RecordDialogFinance6',
  render: (args) => (
    <RecordDialogFinance6Block
      {...recordDialogFinance6PtBr}
      locale="pt-BR"
      {...(args as unknown as RecordDialogFinance6Props)}
    />
  ),
}

export const RecordDialogFinance7: Story = {
  args: { accounts: lawtechTransferAccounts, categories: lawtechCategories },
  name: 'RecordDialogFinance7',
  render: (args) => (
    <RecordDialogFinance7Block
      {...recordDialogFinance7PtBr}
      locale="pt-BR"
      {...(args as unknown as RecordDialogFinance7Props)}
    />
  ),
}
