import { revenueWidget1Labels } from '@tc96/locales/pt-BR/blocks/widgets/revenue-widget'
import { Amount, List, Widget } from '@tc96/patterns'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  type RankingPeriod,
  rankingByPeriod,
  rankingPeriods,
} from './fixtures/revenue-widgets.ts'

/** A card that ranks who sold more in a period. */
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
  title: 'Blocks/Widgets/Revenue',
})

/** For who sold more in a period, with the share of each person. */
export const RevenueWidget1 = meta.story({
  name: 'RevenueWidget1',
  render: function Render(args) {
    const [period, setPeriod] = useState<RankingPeriod>('30d')

    return (
      <Widget
        {...args}
        action={
          <Select
            items={rankingPeriods}
            onValueChange={(next) => {
              if (next) setPeriod(next)
            }}
            value={period}
          >
            <SelectTrigger
              aria-label={revenueWidget1Labels.range}
              className="w-48"
              size="sm"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectPopup>
              {rankingPeriods.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
        }
        labels={revenueWidget1Labels}
        skeleton={
          <Stack>
            {['a', 'b', 'c', 'd', 'e'].map((id) => (
              <Stack
                align="center"
                className="rounded-lg border px-3 py-3"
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
        }
        title={revenueWidget1Labels.title}
      >
        <Stack className="grid" render={<ol />}>
          {rankingByPeriod[period].map((seller, index) => (
            <Stack
              align="center"
              direction="row"
              gap="3"
              key={seller.id}
              render={<li />}
            >
              <Text
                align="center"
                className="w-6 shrink-0 tabular-nums"
                foreground="muted"
                size="sm"
                weight="medium"
              >
                <span aria-hidden="true">{index + 1}</span>
                <span className="sr-only">
                  {revenueWidget1Labels.rank(index + 1)}
                </span>
              </Text>
              <List
                actions={
                  <Stack align="center" direction="row" gap="3">
                    <Text size="sm" weight="medium">
                      <Amount
                        format={{ currency: 'BRL', style: 'currency' }}
                        value={seller.amount}
                      />
                    </Text>
                    <Text
                      align="end"
                      className="w-12 tabular-nums"
                      foreground="muted"
                      size="sm"
                    >
                      {seller.share}
                    </Text>
                  </Stack>
                }
                icon={
                  <Text size="xs" weight="medium">
                    {seller.initials}
                  </Text>
                }
                title={seller.name}
              />
            </Stack>
          ))}
        </Stack>
      </Widget>
    )
  },
})
