import type { Meta, StoryObj } from '@storybook/react-vite'
import { CrmSummary1 } from '@tc96/blocks/summary'
import { crmSummary1Value } from './fixtures/crm-summary-1'
import { crmSummary1Schema } from '@tc96/blocks/summary/crm-summary/crm-summary-1'
import { withTexts } from '@tc96/core/texts'
import { crmSummary1Texts } from '@tc96/locales/pt-BR/blocks/summary/crm-summary'

const meta = {
  component: CrmSummary1,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-7xl">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Summary/CRM',
} satisfies Meta<typeof CrmSummary1>

export default meta

export const Default: StoryObj<typeof CrmSummary1> = {
  args: {
    format: { currency: 'BRL', locale: 'pt-BR' },
    now: new Date('2026-12-10T17:30:00.000Z'),
    schema: withTexts(crmSummary1Schema, crmSummary1Texts),
    timeZone: 'America/Sao_Paulo',
    value: crmSummary1Value,
  },
  name: 'CrmSummary1',
}
