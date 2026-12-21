import { describe, expect, test } from 'bun:test'
import { eventChipVariants } from './event-chip'

describe('eventChipVariants', () => {
  test('tightens the block padding only below the narrow lane width', () => {
    const block = eventChipVariants({ display: 'block' })

    expect(block).toContain('px-2')
    expect(block).toContain('[@container_calendar-item_(width<3.5rem)]:px-px')
  })

  test('keeps the chip display padding independent of the lane width', () => {
    expect(eventChipVariants({ display: 'chip' })).not.toContain('width<')
  })
})
