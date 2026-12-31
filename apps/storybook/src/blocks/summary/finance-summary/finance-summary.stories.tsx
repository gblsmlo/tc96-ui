import {
  CaretRightIcon,
  HandCoinsIcon,
  ReceiptIcon,
  ScalesIcon,
  WalletIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { financeSummary1Texts } from '@tc96/locales/pt-BR/blocks/summary/finance-summary'
import { Amount, Sparkline, TrendIndicator, Widget } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import {
  Meter,
  MeterFooter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@tc96/primitives/meter'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import preview from '../../../../.storybook/preview'
import { cashHistory, payableDays } from './fixtures/finance-summary-1.ts'

const reais = (amount: number) =>
  formatAmount(amount, {
    currency: 'BRL',
    locale: 'pt-BR',
    maximumFractionDigits: 0,
  })

/** The row of numbers on top of a page of money. While the numbers load, each card takes `pending`; on an error, one `Widget` takes the place of the row. */
const meta = preview.meta({
  component: Widget,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-7xl">
        <Story />
      </div>
    ),
  ],
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Summary/Finance',
})

/** For the cash of today, what comes in, what goes out and the result of the month. */
export const FinanceSummary1 = meta.story({
  name: 'FinanceSummary1',
  render: () => {
    const texts = financeSummary1Texts.stats
    const cards = [
      {
        caption: (
          <Stack
            align="center"
            className="gap-x-1.5"
            direction="row"
            gap="0"
            render={<p />}
            wrap
          >
            <TrendIndicator
              format={{ maximumFractionDigits: 1, style: 'percent' }}
              value={0.062}
            />
            <Text foreground="muted" size="sm">
              {texts.cash.caption.label}
            </Text>
          </Stack>
        ),
        drawing: <Sparkline height={48} points={cashHistory} />,
        format: { currency: 'BRL', maximumFractionDigits: 0 },
        icon: <WalletIcon />,
        id: 'cash',
        label: texts.cash.label,
        value: 48250,
      },
      {
        caption: (
          <Stack
            align="center"
            className="gap-x-1.5"
            direction="row"
            gap="0"
            render={<p />}
            wrap
          >
            <Text
              className="tabular-nums"
              foreground="destructive"
              size="sm"
              weight="medium"
            >
              {reais(5800)}
            </Text>
            <Text foreground="muted" size="sm">
              {texts.receivables.caption.label}
            </Text>
          </Stack>
        ),
        drawing: (
          <Stack
            aria-hidden="true"
            className="gap-0.5 py-4.5"
            direction="row"
            gap="0"
          >
            <span
              className="h-3 rounded-sm bg-muted-foreground/40"
              style={{ width: '82.1%' }}
            />
            <span
              className="h-3 rounded-sm bg-destructive"
              style={{ width: '17.9%' }}
            />
          </Stack>
        ),
        format: { currency: 'BRL', maximumFractionDigits: 0 },
        icon: <HandCoinsIcon />,
        id: 'receivables',
        label: texts.receivables.label,
        value: 32400,
      },
      {
        caption: (
          <Stack
            align="center"
            className="gap-x-1.5"
            direction="row"
            gap="0"
            render={<p />}
            wrap
          >
            <Text className="tabular-nums" size="sm" weight="medium">
              {reais(3100)}
            </Text>
            <Text foreground="muted" size="sm">
              {texts.payables.caption.label}
            </Text>
          </Stack>
        ),
        drawing: (
          <Stack
            className="h-12 gap-1.5"
            direction="row"
            gap="0"
            render={<ol />}
          >
            {payableDays.map((day, index) => (
              <Stack
                className="min-w-0 flex-1"
                gap="1"
                key={day.date.day}
                render={<li />}
              >
                <span className="sr-only">
                  {formatDate(day.date, 'dayFull', { locale: 'pt-BR' })}:{' '}
                  {reais(day.value)}
                </span>
                <span aria-hidden="true" className="flex flex-1 items-end">
                  <span
                    className={`min-h-0.5 w-full rounded-sm ${index === 0 ? 'bg-chart-1' : 'bg-muted-foreground/40'}`}
                    style={{ height: day.height }}
                  />
                </span>
                <Text
                  align="center"
                  aria-hidden="true"
                  className="tabular-nums"
                  foreground={index === 0 ? 'base' : 'muted'}
                  leading="none"
                  size="xs"
                  weight={index === 0 ? 'medium' : 'normal'}
                >
                  {day.date.day}
                </Text>
              </Stack>
            ))}
          </Stack>
        ),
        format: { currency: 'BRL', maximumFractionDigits: 0 },
        icon: <ReceiptIcon />,
        id: 'payables',
        label: texts.payables.label.other.replace('{count}', '7'),
        value: 12460,
      },
      {
        drawing: (
          <Stack className="min-h-20" gap="3" justify="between">
            <Meter
              className="gap-1"
              getAriaValueText={() => reais(41_200)}
              max={41_200}
              value={41_200}
            >
              <MeterFooter>
                <MeterLabel variant="caption">
                  {texts.result.parts.income.label}
                </MeterLabel>
                <MeterValue variant="caption">{() => reais(41_200)}</MeterValue>
              </MeterFooter>
              <MeterTrack>
                <MeterIndicator className="bg-success" />
              </MeterTrack>
            </Meter>
            <Meter
              className="gap-1"
              getAriaValueText={() => reais(31_860)}
              max={41_200}
              value={31_860}
            >
              <MeterFooter>
                <MeterLabel variant="caption">
                  {texts.result.parts.expenses.label}
                </MeterLabel>
                <MeterValue variant="caption">{() => reais(31_860)}</MeterValue>
              </MeterFooter>
              <MeterTrack>
                <MeterIndicator className="bg-muted-foreground" />
              </MeterTrack>
            </Meter>
          </Stack>
        ),
        format: {
          currency: 'BRL',
          maximumFractionDigits: 0,
          signDisplay: 'exceptZero' as const,
        },
        icon: <ScalesIcon />,
        id: 'result',
        label: texts.result.label,
        value: 9340,
      },
    ]

    return (
      <div className="@container min-w-0">
        <Grid
          className="@lg:grid-cols-2 @5xl:grid-cols-4"
          gap="4"
          render={<ul aria-label={financeSummary1Texts.title} />}
        >
          {cards.map((card) => (
            <li key={card.id}>
              <Widget
                aria-labelledby={`finance-${card.id}`}
                className="h-full"
                density="compact"
              >
                <Collapsible
                  expandedFrom="lg"
                  render={<Stack direction="row" gap="1" />}
                >
                  <CollapsibleTrigger
                    aria-labelledby={`finance-${card.id}`}
                    className="group/trigger -ms-2 -mt-1.5"
                    render={<Button size="icon-sm" variant="ghost" />}
                  >
                    <CaretRightIcon
                      aria-hidden="true"
                      className="transition-transform group-data-panel-open/trigger:rotate-90"
                    />
                  </CollapsibleTrigger>
                  <Stack className="min-w-0 flex-1" gap="0">
                    <Stack gap="3">
                      <Stack
                        align="start"
                        direction="row"
                        gap="3"
                        justify="between"
                      >
                        <Stack className="min-w-0" gap="1">
                          <Text
                            foreground="muted"
                            id={`finance-${card.id}`}
                            render={<p />}
                            size="sm"
                          >
                            {card.label}
                          </Text>
                          <Amount
                            density="compact"
                            format={card.format}
                            value={card.value}
                          />
                        </Stack>
                        <IconFrame shape="rounded">{card.icon}</IconFrame>
                      </Stack>
                      {card.caption}
                    </Stack>
                    <CollapsiblePanel>
                      <div className="pt-3">{card.drawing}</div>
                    </CollapsiblePanel>
                  </Stack>
                </Collapsible>
              </Widget>
            </li>
          ))}
        </Grid>
      </div>
    )
  },
})
