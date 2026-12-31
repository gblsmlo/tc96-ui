import {
  CaretRightIcon,
  CheckCircleIcon,
  CoinsIcon,
  PlayIcon,
  UserCheckIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { agentsSummary1Texts } from '@tc96/locales/pt-BR/blocks/summary/agents-summary'
import { Amount, Sparkline, Widget } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Meter, MeterIndicator, MeterTrack } from '@tc96/primitives/meter'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import preview from '../../../../.storybook/preview'
import {
  pendingParts,
  runHistory,
  successDays,
} from './fixtures/agents-summary-1.ts'

const reais = (amount: number) =>
  formatAmount(amount, {
    currency: 'BRL',
    locale: 'pt-BR',
    maximumFractionDigits: 0,
  })

/** The row of numbers on top of a page of AI agents. While the numbers load, each card takes `pending`; on an error, one `Widget` takes the place of the row. */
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
  title: 'Blocks/Summary/Agents',
})

/** For what the agents did today and what waits for a person. */
export const AgentsSummary1 = meta.story({
  name: 'AgentsSummary1',
  render: () => {
    const texts = agentsSummary1Texts.stats
    const cards = [
      {
        caption: (
          <Text foreground="muted" render={<p />} size="sm">
            {texts.attention.caption.label.replace('{value}', 'há 2 horas')}
          </Text>
        ),
        drawing: (
          <Stack
            className="h-12 gap-0.5"
            gap="0"
            justify="center"
            render={<dl />}
          >
            {pendingParts.map((part) => (
              <Stack direction="row" justify="between" key={part.id}>
                <Text foreground="muted" render={<dt />} size="sm" truncate>
                  {texts.attention.parts[part.id].label}
                </Text>
                <Text
                  className="tabular-nums"
                  render={<dd />}
                  size="sm"
                  weight="medium"
                >
                  {part.value}
                </Text>
              </Stack>
            ))}
          </Stack>
        ),
        format: { style: 'decimal' as const },
        icon: <UserCheckIcon />,
        id: 'attention',
        label: texts.attention.label,
        value: 4,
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
              8
            </Text>
            <Text foreground="muted" size="sm">
              {texts.runs.caption.label}
            </Text>
          </Stack>
        ),
        drawing: <Sparkline height={48} points={runHistory} />,
        format: { style: 'decimal' as const },
        icon: <PlayIcon />,
        id: 'runs',
        label: texts.runs.label,
        value: 342,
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
              13
            </Text>
            <Text foreground="muted" size="sm">
              {texts.success.caption.label.other}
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
            {successDays.map((day, index) => (
              <Stack
                className="min-w-0 flex-1"
                gap="1"
                key={day.date.day}
                render={<li />}
              >
                <span className="sr-only">
                  {formatDate(day.date, 'dayFull', { locale: 'pt-BR' })}:{' '}
                  {formatAmount(day.value, {
                    locale: 'pt-BR',
                    maximumFractionDigits: 1,
                    style: 'percent',
                  })}
                </span>
                <span aria-hidden="true" className="flex flex-1 items-end">
                  <span
                    className={`min-h-0.5 w-full rounded-sm ${day.ok ? 'bg-success' : 'bg-destructive'}`}
                    style={{ height: day.height }}
                  />
                </span>
                <Text
                  align="center"
                  aria-hidden="true"
                  className="tabular-nums"
                  foreground={
                    index === successDays.length - 1 ? 'base' : 'muted'
                  }
                  leading="none"
                  size="xs"
                  weight={
                    index === successDays.length - 1 ? 'medium' : 'normal'
                  }
                >
                  {day.date.day}
                </Text>
              </Stack>
            ))}
          </Stack>
        ),
        format: { maximumFractionDigits: 1, style: 'percent' as const },
        icon: <CheckCircleIcon />,
        id: 'success',
        label: texts.success.label,
        value: 0.961,
      },
      {
        caption: (
          <Text foreground="muted" render={<p />} size="sm">
            {texts.cost.caption.label.replace('{value}', reais(2500))}
          </Text>
        ),
        drawing: (
          <Meter
            aria-label={texts.cost.progressLabel}
            className="py-5"
            getAriaValueText={() => reais(1840)}
            value={73.6}
          >
            <MeterTrack>
              <MeterIndicator className="bg-chart-1" />
            </MeterTrack>
          </Meter>
        ),
        format: { currency: 'BRL', maximumFractionDigits: 0 },
        icon: <CoinsIcon />,
        id: 'cost',
        label: texts.cost.label,
        value: 1840,
      },
    ]

    return (
      <div className="@container min-w-0">
        <Grid
          className="@lg:grid-cols-2 @5xl:grid-cols-4"
          gap="4"
          render={<ul aria-label={agentsSummary1Texts.title} />}
        >
          {cards.map((card) => (
            <li key={card.id}>
              <Widget
                aria-labelledby={`agents-${card.id}`}
                className="h-full"
                density="compact"
              >
                <Collapsible
                  expandedFrom="lg"
                  render={<Stack direction="row" gap="1" />}
                >
                  <CollapsibleTrigger
                    aria-labelledby={`agents-${card.id}`}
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
                            id={`agents-${card.id}`}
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
