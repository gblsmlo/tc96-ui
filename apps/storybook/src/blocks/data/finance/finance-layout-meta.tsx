import type { Meta } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { financeControlArgs } from './finance-controls.ts'
import { ComposedFinance } from './finance-layouts.tsx'

export const financeLayoutMeta = {
  args: {
    ...financeControlArgs,
    onAccountChange: fn(),
    onAccountFilterChange: fn(),
    onAmountChange: fn(),
    onBulkDelete: fn(),
    onBulkFlag: fn(),
    onBulkOwnerChange: fn(),
    onBulkRefund: fn(),
    onBulkSettle: fn(),
    onCategoryChange: fn(),
    onContact: fn(),
    onCreate: fn(),
    onDueChange: fn(),
    onExport: fn(),
    onExportSelected: fn(),
    onFeeTypeFilterChange: fn(),
    onGroupByChange: fn(),
    onIssueCharge: fn(),
    onKindFilterChange: fn(),
    onMarkCollected: fn(),
    onMethodFilterChange: fn(),
    onOpen: fn(),
    onOwnerChange: fn(),
    onPageChange: fn(),
    onPeriodChange: fn(),
    onReissueCharge: fn(),
    onRetry: fn(),
    onSavedViewSelect: fn(),
    onSavePreference: fn(),
    onSortChange: fn(),
    onStageChange: fn(),
    onTypeFilterChange: fn(),
    onViewChange: fn(),
    onVisibleColumnsChange: fn(),
  },
  parameters: { controls: { disable: true }, layout: 'fullscreen' },
  render: (args) => (
    <div className="h-svh p-6">
      <ComposedFinance {...args} />
    </div>
  ),
} satisfies Meta<typeof ComposedFinance>
