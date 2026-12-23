'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode, useMemo } from 'react'
import type { LegalBlockProps } from '../shared/types'
import { legal6Definition } from './legal-6-definition'
import { legal6Parts } from './legal-6-parts'

export type Legal6Props<
  D extends CollectionDefinition = typeof legal6Definition,
> = LegalBlockProps<D> & {
  /** ISO currency code of the amounts, `BRL` by default. */
  currency?: string
}

/** Fees: the fee agreements of the office as a Table, or as a Kanban by Status or Owner. Controlled like `Collection`: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`. */
export function Legal6<
  const D extends CollectionDefinition = typeof legal6Definition,
>(props: Legal6Props<D>): ReactNode {
  const {
    currency = 'BRL',
    definition = legal6Definition,
    parts = legal6Parts,
    ...rest
  } = props as unknown as Legal6Props
  const mountedParts = useMemo(
    () => ({ ...parts, options: { ...parts.options, currency } }),
    [currency, parts],
  )
  return <Collection {...rest} definition={definition} parts={mountedParts} />
}
