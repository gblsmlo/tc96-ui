import { InvoiceStatusWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { invoiceStatusWidgetArgs } from './invoice-status-widget-fixtures.tsx'

const meta = preview.meta({
  args: invoiceStatusWidgetArgs,
  component: InvoiceStatusWidget,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Finance/InvoiceStatusWidget',
})

export const Default = meta.story()
