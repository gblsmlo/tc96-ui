import {
  CaretRightIcon,
  CoinsIcon,
  FlagIcon,
  TimerIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { projectsSummary1Texts } from '@tc96/locales/pt-BR/blocks/summary/projects-summary'
import { Amount, Sparkline, Widget } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { Meter, MeterIndicator, MeterTrack } from '@tc96/primitives/meter'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import preview from '../../../../.storybook/preview'
import { costHistory, nextMilestone } from './fixtures/projects-summary-1.ts'

const ProjectIcon = propertyIcons.project

/** The row of numbers on top of a page of projects. While the numbers load, each card takes `pending`; on an error, one `Widget` takes the place of the row. */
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
  title: 'Blocks/Summary/Projects',
})

/** For which projects are off the plan, the next date and what the month costs. */
export const ProjectsSummary1 = meta.story({
  name: 'ProjectsSummary1',
  render: () => {
    const texts = projectsSummary1Texts.stats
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
              2
            </Text>
            <Text foreground="muted" size="sm">
              {texts.active.caption.label}
            </Text>
          </Stack>
        ),
        drawing: (
          <Stack className="h-12" justify="center">
            <Stack
              aria-hidden="true"
              className="gap-0.5"
              direction="row"
              gap="0"
            >
              <span
                className="h-3 rounded-sm bg-muted-foreground/40"
                style={{ width: '64.29%' }}
              />
              <span
                className="h-3 rounded-sm bg-warning"
                style={{ width: '21.43%' }}
              />
              <span
                className="h-3 rounded-sm bg-destructive"
                style={{ width: '14.29%' }}
              />
            </Stack>
            <Stack className="gap-x-3" direction="row" gap="0" wrap>
              <Stack align="center" className="gap-1.5" direction="row" gap="0">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-xs bg-muted-foreground/40"
                />
                <Text foreground="muted" size="xs">
                  9 {texts.active.parts.onTrack.label}
                </Text>
              </Stack>
              <Stack align="center" className="gap-1.5" direction="row" gap="0">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-xs bg-warning"
                />
                <Text foreground="muted" size="xs">
                  3 {texts.active.parts.atRisk.label}
                </Text>
              </Stack>
            </Stack>
          </Stack>
        ),
        format: { style: 'decimal' as const },
        icon: <ProjectIcon />,
        id: 'active',
        label: texts.active.label,
        value: 14,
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
              {texts.milestones.caption.label.other}
            </Text>
          </Stack>
        ),
        drawing: (
          <Stack className="h-12 gap-0.5" gap="0" justify="center">
            <Stack direction="row" justify="between">
              <Text foreground="muted" size="sm">
                {texts.milestones.nextLabel}
              </Text>
              <Text
                foreground="muted"
                render={<time dateTime="2026-12-14" />}
                size="sm"
              >
                {formatDate(nextMilestone.date, 'weekdayDay', {
                  locale: 'pt-BR',
                })}
              </Text>
            </Stack>
            <Text render={<p />} size="sm" truncate>
              {nextMilestone.name}
            </Text>
          </Stack>
        ),
        format: { style: 'decimal' as const },
        icon: <FlagIcon />,
        id: 'milestones',
        label: texts.milestones.label,
        value: 8,
      },
      {
        caption: (
          <Text foreground="muted" render={<p />} size="sm">
            {texts.hours.caption.label.replace('{value}', '640')}
          </Text>
        ),
        drawing: (
          <Meter
            aria-label={texts.hours.progressLabel}
            className="py-5"
            getAriaValueText={() => '486'}
            value={75.94}
          >
            <MeterTrack>
              <MeterIndicator className="bg-chart-1" />
            </MeterTrack>
          </Meter>
        ),
        format: { style: 'decimal' as const },
        icon: <TimerIcon />,
        id: 'hours',
        label: texts.hours.label,
        value: 486,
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
              1
            </Text>
            <Text foreground="muted" size="sm">
              {texts.cost.caption.label.one}
            </Text>
          </Stack>
        ),
        drawing: <Sparkline height={48} points={costHistory} />,
        format: { currency: 'BRL', maximumFractionDigits: 0 },
        icon: <CoinsIcon />,
        id: 'cost',
        label: texts.cost.label,
        value: 74300,
      },
    ]

    return (
      <div className="@container min-w-0">
        <Grid
          className="@lg:grid-cols-2 @5xl:grid-cols-4"
          gap="4"
          render={<ul aria-label={projectsSummary1Texts.title} />}
        >
          {cards.map((card) => (
            <li key={card.id}>
              <Widget
                aria-labelledby={`projects-${card.id}`}
                className="h-full"
                density="compact"
              >
                <Collapsible
                  expandedFrom="lg"
                  render={<Stack direction="row" gap="1" />}
                >
                  <CollapsibleTrigger
                    aria-labelledby={`projects-${card.id}`}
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
                            id={`projects-${card.id}`}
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
