import {
  CalendarBlankIcon,
  CaretRightIcon,
  NewspaperIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { legalSummary1Texts } from '@tc96/locales/pt-BR/blocks/summary/legal-summary'
import { Amount, Widget } from '@tc96/patterns'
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
import { deadlineDays, nextHearing } from './fixtures/legal-summary-1.ts'

const DueIcon = propertyIcons.due
const CaseIcon = propertyIcons.case

/** The row of numbers on top of a page of lawsuits. While the numbers load, each card takes `pending`; on an error, one `Widget` takes the place of the row. */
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
  title: 'Blocks/Summary/Legal',
})

/** For the deadlines, the publications and the hearings a law firm has ahead. */
export const LegalSummary1 = meta.story({
  name: 'LegalSummary1',
  render: () => {
    const texts = legalSummary1Texts.stats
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
              {texts.deadlines.caption.label.other}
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
            {deadlineDays.map((day, index) => (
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
        id: 'deadlines',
        label: texts.deadlines.label.other.replace('{count}', '5'),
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
              {texts.publications.caption.label}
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
                className="h-3 rounded-sm bg-muted-foreground/25"
                style={{ width: '65.22%' }}
              />
              <span
                className="h-3 rounded-sm bg-muted-foreground/60"
                style={{ width: '26.09%' }}
              />
              <span
                className="h-3 rounded-sm bg-destructive"
                style={{ width: '8.7%' }}
              />
            </Stack>
            <Stack className="gap-x-3" direction="row" gap="0" wrap>
              <Stack align="center" className="gap-1.5" direction="row" gap="0">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-xs bg-muted-foreground/25"
                />
                <Text foreground="muted" size="xs">
                  15 {texts.publications.parts.arrivedToday.label}
                </Text>
              </Stack>
              <Stack align="center" className="gap-1.5" direction="row" gap="0">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-xs bg-muted-foreground/60"
                />
                <Text foreground="muted" size="xs">
                  6 {texts.publications.parts.waiting.label}
                </Text>
              </Stack>
            </Stack>
          </Stack>
        ),
        format: { style: 'decimal' as const },
        icon: <NewspaperIcon />,
        id: 'publications',
        label: texts.publications.label,
        value: 23,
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
              {nextHearing.when}
            </Text>
            <Text foreground="muted" size="sm">
              {texts.hearings.caption.label}
            </Text>
          </Stack>
        ),
        drawing: (
          <Text className="py-3.5" render={<p />} size="sm" truncate>
            {nextHearing.court}
          </Text>
        ),
        format: { style: 'decimal' as const },
        icon: <CalendarBlankIcon />,
        id: 'hearings',
        label: texts.hearings.label,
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
              9
            </Text>
            <Text foreground="muted" size="sm">
              {texts.cases.caption.label}
            </Text>
          </Stack>
        ),
        drawing: (
          <Meter
            aria-label={texts.cases.progressLabel}
            className="py-5"
            getAriaValueText={() => '177'}
            value={95.16}
          >
            <MeterTrack>
              <MeterIndicator className="bg-chart-1" />
            </MeterTrack>
          </Meter>
        ),
        format: { style: 'decimal' as const },
        icon: <CaseIcon />,
        id: 'cases',
        label: texts.cases.label,
        value: 186,
      },
    ]

    return (
      <div className="@container min-w-0">
        <Grid
          className="@lg:grid-cols-2 @5xl:grid-cols-4"
          gap="4"
          render={<ul aria-label={legalSummary1Texts.title} />}
        >
          {cards.map((card) => (
            <li key={card.id}>
              <Widget
                aria-labelledby={`legal-${card.id}`}
                className="h-full"
                density="compact"
              >
                <Collapsible
                  expandedFrom="lg"
                  render={<Stack direction="row" gap="1" />}
                >
                  <CollapsibleTrigger
                    aria-labelledby={`legal-${card.id}`}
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
                            id={`legal-${card.id}`}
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
