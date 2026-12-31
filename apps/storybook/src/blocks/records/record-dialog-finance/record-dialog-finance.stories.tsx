import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordDialogFinance1 as RecordDialogFinance1Block,
  type RecordDialogFinance1Props,
  RecordDialogFinance2 as RecordDialogFinance2Block,
  type RecordDialogFinance2Props,
  RecordDialogFinance3 as RecordDialogFinance3Block,
  type RecordDialogFinance3Props,
  RecordDialogFinance4 as RecordDialogFinance4Block,
  type RecordDialogFinance4Props,
  RecordDialogFinance5 as RecordDialogFinance5Block,
  type RecordDialogFinance5Props,
  RecordDialogFinance6 as RecordDialogFinance6Block,
  type RecordDialogFinance6Props,
  RecordDialogFinance7 as RecordDialogFinance7Block,
  type RecordDialogFinance7Props,
  RecordDialogFinance8 as RecordDialogFinance8Block,
  type RecordDialogFinance8Props,
  RecordDialogFinance9 as RecordDialogFinance9Block,
  type RecordDialogFinance9Props,
} from '@tc96/blocks/records/record-dialog'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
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
import {
  household,
  householdExpenseCategories,
  householdIncomes,
} from './fixtures/household.ts'
import {
  recordDialogFinanceDisplayLabels,
  recordDialogFinanceLabels,
  recordDialogFinance1Texts,
  recordDialogFinance2Texts,
  recordDialogFinance3Texts,
  recordDialogFinance4Texts,
  recordDialogFinance5Texts,
  recordDialogFinance6Texts,
  recordDialogFinance7Texts,
  recordDialogFinance8Labels,
  recordDialogFinance8Texts,
  recordDialogFinance9Labels,
  recordDialogFinance9Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-finance'
import { recordDialogFinance1Schemas } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-1'
import { withTexts } from '@tc96/core/texts'
import { recordDialogFinance2Schema } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-2'
import { recordDialogFinance3Schema } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-3'
import { recordDialogFinance4Schemas } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-4'
import { recordDialogFinance5Schemas } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-5'
import { recordDialogFinance6Schema } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-6'
import { recordDialogFinance7Schema } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-7'
import { recordDialogFinance8Schema } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-8'
import { recordDialogFinance9Schema } from '@tc96/blocks/records/record-dialog-finance/record-dialog-finance-9'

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
  title: 'Blocks/Records/Record Dialog',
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
      displayLabels={recordDialogFinanceDisplayLabels}
      labels={recordDialogFinanceLabels}
      schema={withTexts(
        recordDialogFinance1Schemas.lawtech.income,
        recordDialogFinance1Texts.lawtech.income,
      )}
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
      displayLabels={recordDialogFinanceDisplayLabels}
      labels={recordDialogFinanceLabels}
      schema={withTexts(recordDialogFinance2Schema, recordDialogFinance2Texts)}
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
        displayLabels={recordDialogFinanceDisplayLabels}
        labels={recordDialogFinanceLabels}
        schema={withTexts(
          recordDialogFinance3Schema,
          recordDialogFinance3Texts,
        )}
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
      displayLabels={recordDialogFinanceDisplayLabels}
      labels={recordDialogFinanceLabels}
      schema={withTexts(
        recordDialogFinance4Schemas.received,
        recordDialogFinance4Texts.received,
      )}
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
      displayLabels={recordDialogFinanceDisplayLabels}
      labels={recordDialogFinanceLabels}
      schema={withTexts(
        recordDialogFinance5Schemas.fintech,
        recordDialogFinance5Texts.fintech,
      )}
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
      displayLabels={recordDialogFinanceDisplayLabels}
      labels={recordDialogFinanceLabels}
      schema={withTexts(recordDialogFinance6Schema, recordDialogFinance6Texts)}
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
      displayLabels={recordDialogFinanceDisplayLabels}
      labels={recordDialogFinanceLabels}
      schema={withTexts(recordDialogFinance7Schema, recordDialogFinance7Texts)}
      locale="pt-BR"
      {...(args as unknown as RecordDialogFinance7Props)}
    />
  ),
}

export const RecordDialogFinance8: Story = {
  args: {
    defaultValues: {
      amountCents: 4200,
      categoryId: 'market',
      owner: 'house',
    },
    freeCents: 77_000,
    house: household,
    options: { categoryId: householdExpenseCategories },
  },
  name: 'RecordDialogFinance8',
  render: (args) => (
    <RecordDialogFinance8Block
      labels={recordDialogFinance8Labels}
      schema={withTexts(recordDialogFinance8Schema, recordDialogFinance8Texts)}
      locale="pt-BR"
      {...(args as unknown as RecordDialogFinance8Props)}
    />
  ),
}

export const RecordDialogFinance9: Story = {
  args: { defaultMode: 'income', onSave: fn(), people: householdIncomes },
  name: 'RecordDialogFinance9',
  render: (args) => (
    <RecordDialogFinance9Block
      labels={recordDialogFinance9Labels}
      schema={withTexts(recordDialogFinance9Schema, recordDialogFinance9Texts)}
      locale="pt-BR"
      {...(args as unknown as RecordDialogFinance9Props)}
    />
  ),
}
