import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createRecordGroupFinance1Catalog,
  RecordGroupFinance1 as RecordGroupFinance1Block,
} from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-1'
import { useState } from 'react'
import { expect, within } from 'storybook/test'
import {
  billingCatalogLabels,
  billingIssuedAt,
  billingLabels,
  billingTimeZone,
  initialBilling,
} from '../../fixtures/billing.ts'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
} from '../../fixtures/shell.tsx'

const billingCatalog = createRecordGroupFinance1Catalog(billingCatalogLabels)

function Billing(controls: Readonly<ShellControls>) {
  const [billing, setBilling] = useState(initialBilling)

  return (
    <RecordGroupFinance1Block
      catalog={billingCatalog}
      labels={billingLabels}
      locale="pt-BR"
      onIssue={() =>
        setBilling((current) => ({ ...current, issuedAt: billingIssuedAt }))
      }
      onMethodChange={(method) =>
        setBilling((current) => ({ ...current, method }))
      }
      record={billing}
      timeZone={billingTimeZone}
      {...shellProps(controls, undefined)}
    />
  )
}

const meta = {
  args: { ...shellArgs, add: false, filter: false, viewAll: false },
  argTypes: {
    ...shellArgTypes,
    empty: { table: { disable: true } },
    filter: { table: { disable: true } },
  },
  component: Billing,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Finance/RecordGroupFinance1',
} satisfies Meta<typeof Billing>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupFinance1: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Fills a form and runs its command inside one property group with no count: the payment method is an editable select, the due date and the issue date are read-only, and the `sm` button passed through the `actions` slot stays disabled until a method is chosen, then issues the charge and turns into the second copy command; it is `secondary` in both states. The record (`method`, `dueAt`, `issuedAt`) comes in as props and the choices leave through `onMethodChange` and `onIssue`. The payment methods come from the catalog the block exports (`createRecordGroupFinance1Catalog`). The standard header actions are off here and each comes back with its prop.',
      },
    },
  },
  play: async ({ canvasElement }) => {
    const charge = within(
      within(canvasElement).getByRole('region', { name: 'Cobrança' }),
    )

    await expect(charge.getByText('Não emitida')).toBeVisible()
    await expect(
      charge.getByRole('button', { name: 'Emitir cobrança' }),
    ).toBeDisabled()
  },
}
