import { kpiWidget1Labels } from '@tc96/locales/pt-BR/blocks/widgets/kpi-widget'
import { Amount, List, TrendIndicator, Widget } from '@tc96/patterns'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { metrics } from './fixtures/kpi-widgets.ts'

/** A card with the main numbers of a business and how each one changed. */
const meta = preview.meta({
  args: { onRetry: fn() },
  component: Widget,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-md">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { include: ['density', 'variant', 'pending', 'error'] },
    layout: 'padded',
  },
  title: 'Blocks/Widgets/KPI',
})

/** For the numbers a manager reads first, each with its change. */
export const KpiWidget1 = meta.story({
  args: {
    children: (
      <Stack gap="0" render={<ul aria-label={kpiWidget1Labels.title} />}>
        {metrics.map((metric) => (
          <List
            actions={
              <Stack align="center" direction="row" gap="3">
                <Text size="sm" weight="medium">
                  <Amount format={metric.format} value={metric.value} />
                </Text>
                <TrendIndicator
                  format={{ maximumFractionDigits: 1, style: 'percent' }}
                  value={metric.change}
                />
              </Stack>
            }
            description={metric.description}
            icon={
              <Text size="xs" weight="medium">
                {metric.initials}
              </Text>
            }
            key={metric.id}
            render={<li />}
            title={metric.name}
            variant="grouped"
          />
        ))}
      </Stack>
    ),
    labels: kpiWidget1Labels,
    skeleton: (
      <Stack className="divide-y rounded-lg border" gap="0">
        {['a', 'b', 'c', 'd'].map((id) => (
          <Stack
            align="center"
            className="px-3 py-3"
            direction="row"
            gap="3"
            key={id}
          >
            <Skeleton className="size-8 shrink-0 rounded-md" />
            <Stack className="min-w-0 flex-1 gap-1.5" gap="0">
              <Skeleton className="h-4 w-36 max-w-full" />
              <Skeleton className="h-3.5 w-52 max-w-full" />
            </Stack>
            <Skeleton className="h-4 w-20 shrink-0" />
          </Stack>
        ))}
      </Stack>
    ),
    title: kpiWidget1Labels.title,
  },
  name: 'KpiWidget1',
})
