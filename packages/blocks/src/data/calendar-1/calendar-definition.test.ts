import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import {
  eventCalendarLabels,
  propertyIcons,
  propertyLabels,
  viewSettingsIcons,
} from '@tc96/primitives/lib/vocabulary'
import { calendarDefinition } from './calendar-definition'

describe('calendarDefinition', () => {
  it('stays React-free across its module graph', () => {
    for (const file of ['./calendar-definition.ts', './types.ts']) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeats the vocabulary property labels it cannot import', () => {
    expect<string>(calendarDefinition.labels.columns.owner).toBe(
      propertyLabels.owner,
    )
    expect<string>(calendarDefinition.texts.kinds.deadline).toBe(
      propertyLabels.dueDate,
    )
    expect<string>(calendarDefinition.texts.kinds.due).toBe(propertyLabels.due)
    expect<string>(calendarDefinition.labels.groupings.calendar).toBe(
      propertyLabels.calendar,
    )
    expect<Record<string, string>>(
      calendarDefinition.labels.options.calendar,
    ).toEqual(eventCalendarLabels)
  })

  it('names only icons the vocabulary resolves', () => {
    const known = Object.keys({ ...propertyIcons, ...viewSettingsIcons })
    for (const column of calendarDefinition.columns) {
      if ('icon' in column) expect(known).toContain(column.icon)
    }
  })
})
