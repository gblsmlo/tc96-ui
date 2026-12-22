'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type { ReactNode } from 'react'
import type { LegalBlockProps } from '../shared/types'
import { legal2Definition } from './legal-2-definition'
import { legal2Parts } from './legal-2-parts'

export type Legal2Props<
  D extends CollectionDefinition = typeof legal2Definition,
> = LegalBlockProps<D>

/** Prazos: the deadlines of the office as a Tabela, or as a Kanban by Status or Responsável, with the fatal date, the internal date and the days left. Controlled like `Collection`: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`. */
export function Legal2<
  const D extends CollectionDefinition = typeof legal2Definition,
>(props: Legal2Props<D>): ReactNode {
  const {
    definition = legal2Definition,
    parts = legal2Parts,
    ...rest
  } = props as unknown as Legal2Props
  return <Collection {...rest} definition={definition} parts={parts} />
}
