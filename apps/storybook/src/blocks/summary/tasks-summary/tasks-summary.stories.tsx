import {
  CaretRightIcon,
  CheckCircleIcon,
  ListChecksIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { tasksSummary1Texts } from '@tc96/locales/pt-BR/blocks/summary/tasks-summary'
import { Amount, Sparkline, TrendIndicator, Widget } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { statusAppearance } from '@tc96/primitives/lib/vocabulary'
import { Meter, MeterIndicator, MeterTrack } from '@tc96/primitives/meter'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import preview from '../../../../.storybook/preview'
import { completedHistory, dueDays } from './fixtures/tasks-summary-1.ts'

const DueIcon = propertyIcons.due
const BlockedIcon = statusAppearance.blocked.icon

/** The row of numbers on top of a page of tasks. While the numbers load, each card takes `pending`; on an error, one `Widget` takes the place of the row. */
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
  title: 'Blocks/Summary/Tasks',
})

/** For what is due, what is stuck and how much a team closed in the week. */
export const TasksSummary1 = meta.story({
  name: 'TasksSummary1',
  render: () => {
    const texts = tasksSummary1Texts.stats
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
            <Text
              className="tabular-nums"
              foreground="destructive"
              size="sm"
              weight="medium"
            >
              4
            </Text>
            <Text foreground="muted" size="sm">
              {texts.due.caption.label.other}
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
            {dueDays.map((day, index) => (
              <Stack
                className="min-w-0 flex-1"
                gap="1"
                key={day.date.day}
                render={<li />}
              >
                <span className="sr-only">
                  {formatDate(day.date, 'dayFull', { locale: 'pt-BR' })}:{' '}
                  {day.value}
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
        format: { style: 'decimal' as const },
        icon: <DueIcon />,
        id: 'due',
        label: texts.due.label.other.replace('{count}', '7'),
        value: 21,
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
              2
            </Text>
            <Text foreground="muted" size="sm">
              {texts.blocked.caption.label.other}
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
              style={{ width: '60%' }}
            />
            <span
              className="h-3 rounded-sm bg-destructive"
              style={{ width: '40%' }}
            />
          </Stack>
        ),
        format: { style: 'decimal' as const },
        icon: <BlockedIcon />,
        id: 'blocked',
        label: texts.blocked.label,
        value: 5,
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
              6
            </Text>
            <Text foreground="muted" size="sm">
              {texts.open.caption.label}
            </Text>
          </Stack>
        ),
        drawing: (
          <Meter
            aria-label={texts.open.progressLabel}
            className="py-5"
            getAriaValueText={() => '58'}
            value={90.63}
          >
            <MeterTrack>
              <MeterIndicator className="bg-chart-1" />
            </MeterTrack>
          </Meter>
        ),
        format: { style: 'decimal' as const },
        icon: <ListChecksIcon />,
        id: 'open',
        label: texts.open.label,
        value: 64,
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
            <TrendIndicator
              format={{ maximumFractionDigits: 1, style: 'percent' }}
              value={0.12}
            />
            <Text foreground="muted" size="sm">
              {texts.completed.caption.label}
            </Text>
          </Stack>
        ),
        drawing: <Sparkline height={48} points={completedHistory} />,
        format: { style: 'decimal' as const },
        icon: <CheckCircleIcon />,
        id: 'completed',
        label: texts.completed.label,
        value: 28,
      },
    ]

    return (
      <div className="@container min-w-0">
        <Grid
          className="@lg:grid-cols-2 @5xl:grid-cols-4"
          gap="4"
          render={<ul aria-label={tasksSummary1Texts.title} />}
        >
          {cards.map((card) => (
            <li key={card.id}>
              <Widget
                aria-labelledby={`tasks-${card.id}`}
                className="h-full"
                density="compact"
              >
                <Collapsible
                  expandedFrom="lg"
                  render={<Stack direction="row" gap="1" />}
                >
                  <CollapsibleTrigger
                    aria-labelledby={`tasks-${card.id}`}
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
                            id={`tasks-${card.id}`}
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
