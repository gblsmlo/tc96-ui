import {
  CaretRightIcon,
  ChartLineUpIcon,
  HandCoinsIcon,
  ReceiptIcon,
  ScalesIcon,
  ShoppingCartIcon,
  WalletIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import {
  financeSummary1Texts,
  financeSummary2Texts,
  financeSummary3Texts,
} from '@tc96/locales/pt-BR/blocks/summary/finance-summary'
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
import type { ComponentProps, ReactNode } from 'react'
import preview from '../../../../.storybook/preview'
import { cashHistory, payableDays } from './fixtures/finance-summary-1.ts'
import { homeMoney } from './fixtures/finance-summary-2.ts'
import { receivableWeek } from './fixtures/finance-summary-3.ts'

const reais = (amount: number) =>
  formatAmount(amount, {
    currency: 'BRL',
    locale: 'pt-BR',
    maximumFractionDigits: 0,
  })

const wholeReais = { currency: 'BRL', maximumFractionDigits: 0 }

interface SummaryCard {
  caption?: ReactNode
  drawing: ReactNode
  format: ComponentProps<typeof Amount>['format']
  icon: ReactNode
  id: string
  label: string
  value: number
}

function SummaryCards({
  cards,
  title,
}: {
  cards: readonly SummaryCard[]
  title: string
}) {
  return (
    <div className="@container min-w-0">
      <Grid
        className="@lg:grid-cols-2 @5xl:grid-cols-4"
        gap="4"
        render={<ul aria-label={title} />}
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
}

function SummaryCaption({ label, value }: { label: string; value: ReactNode }) {
  return (
    <Stack
      align="center"
      className="gap-x-1.5"
      direction="row"
      gap="0"
      render={<p />}
      wrap
    >
      <Text className="tabular-nums" size="sm" weight="medium">
        {value}
      </Text>
      <Text foreground="muted" size="sm">
        {label}
      </Text>
    </Stack>
  )
}

function ResultMeters({
  expenses,
  income,
}: {
  expenses: number
  income: number
}) {
  const { parts } = financeSummary1Texts.stats.result
  return (
    <Stack className="min-h-20" gap="3" justify="between">
      <Meter
        className="gap-1"
        getAriaValueText={() => reais(income)}
        max={income}
        value={income}
      >
        <MeterFooter>
          <MeterLabel variant="caption">{parts.income.label}</MeterLabel>
          <MeterValue variant="caption">{() => reais(income)}</MeterValue>
        </MeterFooter>
        <MeterTrack>
          <MeterIndicator className="bg-success" />
        </MeterTrack>
      </Meter>
      <Meter
        className="gap-1"
        getAriaValueText={() => reais(expenses)}
        max={income}
        value={expenses}
      >
        <MeterFooter>
          <MeterLabel variant="caption">{parts.expenses.label}</MeterLabel>
          <MeterValue variant="caption">{() => reais(expenses)}</MeterValue>
        </MeterFooter>
        <MeterTrack>
          <MeterIndicator className="bg-muted-foreground" />
        </MeterTrack>
      </Meter>
    </Stack>
  )
}

interface DayAmount {
  date: { day: number; month: number; year: number }
  height: string
  value: number
}

function DayBars({ days }: { days: readonly DayAmount[] }) {
  return (
    <Stack className="h-12 gap-1.5" direction="row" gap="0" render={<ol />}>
      {days.map((day, index) => (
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
  )
}

function officeCards(receivables: SummaryCard): SummaryCard[] {
  const texts = financeSummary1Texts.stats

  return [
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
    receivables,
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
      drawing: <DayBars days={payableDays} />,
      format: { currency: 'BRL', maximumFractionDigits: 0 },
      icon: <ReceiptIcon />,
      id: 'payables',
      label: texts.payables.label.other.replace('{count}', '7'),
      value: 12460,
    },
    {
      drawing: <ResultMeters expenses={31_860} income={41_200} />,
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
}

/** The row of numbers on top of a page of money. While the numbers load, each card takes `pending`; on an error, one `Widget` takes the place of the row. */
const meta = preview.meta({
  component: Widget,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Summary/Finance',
})

/** For the cash of today, what comes in, what goes out and the result of the month. */
export const FinanceSummary1 = meta.story({
  name: 'FinanceSummary1',
  render: () => {
    const texts = financeSummary1Texts.stats

    return (
      <SummaryCards
        cards={officeCards({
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
        })}
        title={financeSummary1Texts.title}
      />
    )
  },
})

/** For a home: what is in the accounts, what is invested, the result of the month and what can still be spent. */
export const FinanceSummary2 = meta.story({
  name: 'FinanceSummary2',
  render: () => {
    const { stats, title } = financeSummary2Texts
    const { available, balance, investments, result } = homeMoney

    return (
      <SummaryCards
        cards={[
          {
            caption: (
              <SummaryCaption
                label={stats.balance.caption.label.replace(
                  '{date}',
                  formatDate(balance.expected.date, 'day', { locale: 'pt-BR' }),
                )}
                value={reais(balance.expected.amount)}
              />
            ),
            drawing: <Sparkline height={48} points={balance.history} />,
            format: wholeReais,
            icon: <WalletIcon />,
            id: 'home-balance',
            label: stats.balance.label,
            value: balance.amount,
          },
          {
            caption: (
              <SummaryCaption
                label={stats.investments.caption.label}
                value={
                  <TrendIndicator
                    format={{ maximumFractionDigits: 1, style: 'percent' }}
                    value={investments.change}
                  />
                }
              />
            ),
            drawing: <Sparkline height={48} points={investments.history} />,
            format: wholeReais,
            icon: <ChartLineUpIcon />,
            id: 'home-investments',
            label: stats.investments.label,
            value: investments.amount,
          },
          {
            drawing: (
              <ResultMeters expenses={result.expenses} income={result.income} />
            ),
            format: { ...wholeReais, signDisplay: 'exceptZero' },
            icon: <ScalesIcon />,
            id: 'home-result',
            label: stats.result.label,
            value: result.amount,
          },
          {
            caption: (
              <SummaryCaption
                label={stats.available.caption.label.replace(
                  '{date}',
                  formatDate(available.until, 'day', { locale: 'pt-BR' }),
                )}
                value={reais(available.perDay)}
              />
            ),
            drawing: (
              <Meter
                className="gap-1 py-2"
                getAriaValueText={() => reais(available.spent)}
                max={available.budget}
                value={available.spent}
              >
                <MeterFooter>
                  <MeterLabel variant="caption">
                    {stats.available.parts.spent.label}
                  </MeterLabel>
                  <MeterValue variant="caption">
                    {() =>
                      stats.available.parts.spent.value
                        .replace('{amount}', reais(available.spent))
                        .replace('{budget}', reais(available.budget))
                    }
                  </MeterValue>
                </MeterFooter>
                <MeterTrack>
                  <MeterIndicator className="bg-chart-1" />
                </MeterTrack>
              </Meter>
            ),
            format: wholeReais,
            icon: <ShoppingCartIcon />,
            id: 'home-available',
            label: stats.available.label,
            value: available.amount,
          },
        ]}
        title={title}
      />
    )
  },
})

/** For the same office when each day matters: what comes in and what goes out in the next seven days, side by side. */
export const FinanceSummary3 = meta.story({
  name: 'FinanceSummary3',
  render: () => {
    const { stats, title } = financeSummary3Texts

    return (
      <SummaryCards
        cards={officeCards({
          caption: (
            <SummaryCaption
              label={stats.receivables.caption.label}
              value={
                <Text
                  className="tabular-nums"
                  foreground="destructive"
                  size="sm"
                  weight="medium"
                >
                  {reais(receivableWeek.overdue)}
                </Text>
              }
            />
          ),
          drawing: <DayBars days={receivableWeek.days} />,
          format: wholeReais,
          icon: <HandCoinsIcon />,
          id: 'receivables',
          label: stats.receivables.label.other.replace(
            '{count}',
            String(receivableWeek.days.length),
          ),
          value: receivableWeek.total,
        })}
        title={title}
      />
    )
  },
})
