import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import {
  emptyValueLabels,
  eventCalendarLabels,
  propertyIcons,
  propertyLabels,
  statusLabels,
  viewSettingsIcons,
} from '@tc96/primitives/lib/vocabulary'
import { calendar1Definition } from './calendar-1-definition'

describe('calendar1Definition', () => {
  it('stays React-free across its module graph', () => {
    for (const file of ['./calendar-1-definition.ts', './types.ts']) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeats the vocabulary property labels it cannot import', () => {
    expect<string>(calendar1Definition.labels.columns.owner).toBe(
      propertyLabels.owner,
    )
    expect<string>(calendar1Definition.texts.kinds.deadline).toBe(
      propertyLabels.dueDate,
    )
    expect<string>(calendar1Definition.texts.kinds.due).toBe(propertyLabels.due)
    expect<string>(calendar1Definition.labels.groupings.calendar).toBe(
      propertyLabels.calendar,
    )
    expect<Record<string, string>>(
      calendar1Definition.labels.options.calendar,
    ).toEqual(eventCalendarLabels)
    expect<string>(calendar1Definition.texts.completedCaption).toBe(
      statusLabels.done,
    )
    expect<string>(calendar1Definition.texts.noLocation).toBe(
      emptyValueLabels.display(calendar1Definition.labels.columns.location),
    )
  })

  it('names only icons the vocabulary resolves', () => {
    const known = Object.keys({ ...propertyIcons, ...viewSettingsIcons })
    for (const column of calendar1Definition.columns) {
      if ('icon' in column) expect(known).toContain(column.icon)
    }
  })
})
