import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createRecordGroupFinance1Catalog,
  RecordGroupFinance1,
} from '@tc96/ui/blocks/application/record-group/finance/record-group-finance-1'
import { fn } from 'storybook/test'
import {
  billingCatalogLabels,
  billingLabels,
  billingTimeZone,
  initialBilling,
} from '../../fixtures/billing.ts'
import { shellDecorators } from '../../fixtures/shell.tsx'

const meta = {
  args: {
    catalog: createRecordGroupFinance1Catalog(billingCatalogLabels),
    labels: billingLabels,
    locale: 'pt-BR',
    onIssue: fn(),
    onMethodChange: fn(),
    record: initialBilling,
    timeZone: billingTimeZone,
  },
  component: RecordGroupFinance1,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Finance/RecordGroupFinance1',
} satisfies Meta<typeof RecordGroupFinance1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupFinance1',
}
