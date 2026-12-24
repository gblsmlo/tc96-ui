import type { Decorator } from '@storybook/react-vite'
import {
  Amount,
  StatList,
  TrendIndicator,
  type WidgetShellProps,
} from '@tc96/patterns'
import { CardHeader, CardPanel, CardTitle } from '@tc96/primitives/card'

export const WidgetCanvas: Decorator = (Story) => (
  <div className="mx-auto w-full max-w-md p-6">
    <Story />
  </div>
)

export const widgetShellArgs = {
  'aria-label': 'Store revenue',
  children: (
    <>
      <CardHeader>
        <CardTitle className="font-semibold text-base">Store revenue</CardTitle>
      </CardHeader>
      <CardPanel className="grid gap-5">
        <div className="flex items-center gap-3">
          <Amount
            className="font-medium text-4xl leading-tight tracking-tight"
            value={48250.75}
          />
          <TrendIndicator value={0.124} />
        </div>
        <StatList
          stats={[
            { id: 'orders', label: 'Orders', value: '1,204' },
            { id: 'ticket', label: 'Average order', value: '$40.07' },
          ]}
        />
      </CardPanel>
    </>
  ),
  density: 'medium',
} satisfies WidgetShellProps
