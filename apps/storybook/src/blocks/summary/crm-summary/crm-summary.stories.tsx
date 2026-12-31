import {
  CaretRightIcon,
  FunnelIcon,
  PhoneCallIcon,
  TrophyIcon,
  UserPlusIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { crmSummary1Texts } from '@tc96/locales/pt-BR/blocks/summary/crm-summary'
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
import { followUpDays, pipelineHistory } from './fixtures/crm-summary-1.ts'

const reais = (amount: number) =>
  formatAmount(amount, {
    currency: 'BRL',
    locale: 'pt-BR',
    maximumFractionDigits: 0,
  })

/** The row of numbers on top of a page of sales. While the numbers load, each card takes `pending`; on an error, one `Widget` takes the place of the row. */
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
  title: 'Blocks/Summary/CRM',
})

/** For who to call today, how much is open and how near the goal is. */
export const CrmSummary1 = meta.story({
  name: 'CrmSummary1',
  render: () => {
    const texts = crmSummary1Texts.stats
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
              {texts.leads.caption.label}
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
              style={{ width: '77.78%' }}
            />
            <span
              className="h-3 rounded-sm bg-destructive"
              style={{ width: '22.22%' }}
            />
          </Stack>
        ),
        format: { style: 'decimal' as const },
        icon: <UserPlusIcon />,
        id: 'leads',
        label: texts.leads.label,
        value: 9,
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
              3
            </Text>
            <Text foreground="muted" size="sm">
              {texts.followUps.caption.label.other}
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
            {followUpDays.map((day, index) => (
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
        icon: <PhoneCallIcon />,
        id: 'followUps',
        label: texts.followUps.label.other.replace('{count}', '7'),
        value: 18,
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
              4
            </Text>
            <Text foreground="muted" size="sm">
              {texts.pipeline.caption.label.other}
            </Text>
          </Stack>
        ),
        drawing: <Sparkline height={48} points={pipelineHistory} />,
        format: { currency: 'BRL', maximumFractionDigits: 0 },
        icon: <FunnelIcon />,
        id: 'pipeline',
        label: texts.pipeline.label,
        value: 138500,
      },
      {
        caption: (
          <Text foreground="muted" render={<p />} size="sm">
            {texts.won.caption.label.replace('{value}', reais(80_000))}
          </Text>
        ),
        drawing: (
          <Meter
            aria-label={texts.won.progressLabel}
            className="py-5"
            getAriaValueText={() => reais(62_000)}
            value={77.5}
          >
            <MeterTrack>
              <MeterIndicator className="bg-chart-1" />
            </MeterTrack>
          </Meter>
        ),
        format: { currency: 'BRL', maximumFractionDigits: 0 },
        icon: <TrophyIcon />,
        id: 'won',
        label: texts.won.label,
        value: 62000,
      },
    ]

    return (
      <div className="@container min-w-0">
        <Grid
          className="@lg:grid-cols-2 @5xl:grid-cols-4"
          gap="4"
          render={<ul aria-label={crmSummary1Texts.title} />}
        >
          {cards.map((card) => (
            <li key={card.id}>
              <Widget
                aria-labelledby={`crm-${card.id}`}
                className="h-full"
                density="compact"
              >
                <Collapsible
                  expandedFrom="lg"
                  render={<Stack direction="row" gap="1" />}
                >
                  <CollapsibleTrigger
                    aria-labelledby={`crm-${card.id}`}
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
                            id={`crm-${card.id}`}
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
