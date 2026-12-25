import { Amount, StatList, type WidgetFrameProps } from '@tc96/patterns'
import { Skeleton } from '@tc96/primitives/skeleton'

export const widgetFrameArgs = {
  children: (
    <>
      <Amount className="font-medium text-2xl" value={48250.75} />
      <StatList
        stats={[
          { id: 'orders', label: 'Orders', value: '1,204' },
          { id: 'ticket', label: 'Average order', value: '$40.07' },
        ]}
      />
    </>
  ),
  skeleton: (
    <div className="grid gap-5">
      <Skeleton className="h-8 w-40" />
      <Skeleton className="h-10 w-full" />
    </div>
  ),
  title: 'Store revenue',
} satisfies WidgetFrameProps
