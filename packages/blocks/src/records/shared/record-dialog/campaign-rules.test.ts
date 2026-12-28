import { describe, expect, it } from 'bun:test'
import { withCampaignPeriod } from './campaign-rules'

const message = 'The end comes before the start.'

describe('withCampaignPeriod', () => {
  const validate = withCampaignPeriod(message, undefined)

  it('refuses an end before the start', () => {
    expect(validate({ endAt: '2026-10-31', startAt: '2026-11-01' })).toEqual({
      endAt: message,
    })
  })

  it('accepts a campaign of one day and one with no end', () => {
    expect(validate({ endAt: '2026-11-01', startAt: '2026-11-01' })).toBeNull()
    expect(validate({ endAt: null, startAt: '2026-11-01' })).toBeNull()
  })

  it('keeps the rules of the app beside it', () => {
    const both = withCampaignPeriod(message, () => ({ code: 'In use.' }))
    expect(both({ endAt: '2026-10-31', startAt: '2026-11-01' })).toEqual({
      code: 'In use.',
      endAt: message,
    })
  })
})
