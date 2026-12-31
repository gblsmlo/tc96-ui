import { describe, expect, it } from 'bun:test'
import {
  propertyIcons,
  viewSettingsIcons,
} from '@tc96/primitives/lib/vocabulary'
import { calendar1Definition } from './calendar-1-definition'

describe('calendar1Definition', () => {
  it('names only icons the vocabulary resolves', () => {
    const known = Object.keys({ ...propertyIcons, ...viewSettingsIcons })
    for (const column of calendar1Definition.columns) {
      if ('icon' in column) expect(known).toContain(column.icon)
    }
  })
})
