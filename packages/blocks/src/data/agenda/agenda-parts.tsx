'use client'

import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { toZonedDateTime } from '@tc96/core/helpers/zoned-date-time'
import {
  type CollectionSlotProps,
  defineCollectionParts,
} from '@tc96/patterns/collection/parts'
import { Text } from '@tc96/primitives/text'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import {
  defaultDataCollectionLocale,
  defaultDataCollectionTimeZone,
} from '../shared/collection/labels'
import { createAgendaFormatters, shiftAgendaAnchor } from './agenda-calendar'
import {
  AgendaCancelCell,
  AgendaKindCell,
  AgendaLocationCell,
  AgendaModalityCell,
  AgendaOwnerCell,
  AgendaTitleCell,
  AgendaWhenCell,
} from './agenda-cells'
import { agendaDefinition } from './agenda-definition'
import { agendaPeriods } from './agenda-options'
import { AgendaCalendarChip, AgendaListRow } from './agenda-records'
import type { AgendaPartsOptions, AgendaPeriod } from './types'

const isPeriod = (value: string): value is AgendaPeriod =>
  agendaPeriods.some((item) => item === value)

/** Hoje, the previous and next period, the period on screen and Dia, Semana or Mês; reports through `options`, never as a state change. */
export function AgendaPeriodNav({
  options,
  texts,
}: CollectionSlotProps<typeof agendaDefinition, AgendaPartsOptions>) {
  const { anchor, formatters, onAnchorChange, onPeriodChange, period, today } =
    options
  return (
    <>
      <div className="flex min-w-0 items-center gap-2">
        <ToolbarButton
          onClick={() => onAnchorChange(today)}
          render={<Button type="button" variant="secondary" />}
        >
          {texts.today}
        </ToolbarButton>
        <ToolbarButton
          aria-label={texts.previous}
          onClick={() => onAnchorChange(shiftAgendaAnchor(anchor, period, -1))}
          render={<Button size="icon-sm" type="button" variant="ghost" />}
        >
          <CaretLeftIcon aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton
          aria-label={texts.next}
          onClick={() => onAnchorChange(shiftAgendaAnchor(anchor, period, 1))}
          render={<Button size="icon-sm" type="button" variant="ghost" />}
        >
          <CaretRightIcon aria-hidden="true" />
        </ToolbarButton>
        <Text
          aria-live="polite"
          className="min-w-0 first-letter:uppercase"
          render={<p />}
          size="sm"
          truncate
          weight="medium"
        >
          {formatters.periodTitle(anchor, period)}
        </Text>
      </div>
      <ToggleGroup
        aria-label={texts.period}
        onValueChange={(next) => {
          const [value] = next as string[]
          if (value && isPeriod(value)) onPeriodChange(value)
        }}
        value={[period]}
      >
        {agendaPeriods.map((item) => (
          <ToggleGroupItem
            key={item}
            render={
              <Button
                size="sm"
                variant={item === period ? 'secondary' : 'ghost'}
              />
            }
            value={item}
          >
            {texts.periods[item]}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </>
  )
}

const today = toZonedDateTime(new Date(), defaultDataCollectionTimeZone).date

export const agendaParts = defineCollectionParts<
  typeof agendaDefinition,
  AgendaPartsOptions
>(agendaDefinition, {
  cells: {
    title: AgendaTitleCell,
    kind: AgendaKindCell,
    when: AgendaWhenCell,
    modality: AgendaModalityCell,
    location: AgendaLocationCell,
    owner: AgendaOwnerCell,
    actions: AgendaCancelCell,
  },
  // `Agenda` replaces these with its own; they only let the map stand alone.
  options: {
    anchor: today,
    formatters: createAgendaFormatters(
      defaultDataCollectionLocale,
      defaultDataCollectionTimeZone,
      1,
    ),
    onAnchorChange: () => {},
    onPeriodChange: () => {},
    owners: [],
    period: 'week',
    today,
  },
  records: { calendar: AgendaCalendarChip, list: AgendaListRow },
  slots: { toolbarStart: AgendaPeriodNav },
})
