import { describe, expect, it } from 'bun:test'
import { alvaraPreviewInputOf, alvaraPreviewKey } from './alvara-preview'

const today = '2026-11-30'

describe('alvaraPreviewInputOf', () => {
  it('asks for a preview only with an amount above zero and a day', () => {
    expect(
      alvaraPreviewInputOf({ amountCents: 0, receivedOn: today }),
    ).toBeNull()
    expect(
      alvaraPreviewInputOf({ amountCents: 1000, receivedOn: null }),
    ).toBeNull()
    expect(
      alvaraPreviewInputOf({
        accountId: 'itau',
        amountCents: 1000,
        receivedOn: today,
        sucumbenciaCents: 200,
        sucumbenciaPayerId: null,
      }),
    ).toEqual({
      accountId: 'itau',
      amountCents: 1000,
      receivedOn: today,
      reimbursementEntryId: null,
      sucumbenciaCents: 200,
      sucumbenciaPayerId: null,
    })
  })
})

describe('alvaraPreviewKey', () => {
  it('keys the same input the same way and no input as null', () => {
    const input = alvaraPreviewInputOf({ amountCents: 1000, receivedOn: today })
    expect(alvaraPreviewKey(input)).toBe(
      alvaraPreviewKey(
        alvaraPreviewInputOf({ amountCents: 1000, receivedOn: today }),
      ),
    )
    expect(
      alvaraPreviewKey({
        sucumbenciaPayerId: null,
        sucumbenciaCents: null,
        reimbursementEntryId: null,
        receivedOn: today,
        amountCents: 1000,
        accountId: null,
      }),
    ).toBe(alvaraPreviewKey(input))
    expect(
      alvaraPreviewKey(
        alvaraPreviewInputOf(
          { amountCents: 1000, receivedOn: today },
          'lanc-1',
        ),
      ),
    ).not.toBe(alvaraPreviewKey(input))
    expect(alvaraPreviewKey(null)).toBeNull()
  })
})
