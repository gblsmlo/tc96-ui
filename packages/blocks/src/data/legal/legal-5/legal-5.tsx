'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode, useMemo } from 'react'
import type { LegalBlockProps } from '../shared/types'
import { legal5Definition } from './legal-5-definition'
import { legal5Parts } from './legal-5-parts'

export type Legal5Props<
  D extends CollectionDefinition = typeof legal5Definition,
> = LegalBlockProps<D> & {
  /** ISO currency code of the amounts, `BRL` by default. */
  currency?: string
}

/** Contracts: the contracts of the office as a Table, or as a Kanban by Status or Owner. Controlled like `Collection`: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`. */
export function Legal5<
  const D extends CollectionDefinition = typeof legal5Definition,
>(props: Legal5Props<D>): ReactNode {
  const {
    currency = 'BRL',
    definition = legal5Definition,
    parts = legal5Parts,
    ...rest
  } = props as unknown as Legal5Props
  const mountedParts = useMemo(
    () => ({ ...parts, options: { ...parts.options, currency } }),
    [currency, parts],
  )
  return <Collection {...rest} definition={definition} parts={mountedParts} />
}
