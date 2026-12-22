'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type { ReactNode } from 'react'
import type { LegalBlockProps } from '../shared/types'
import { legal7Definition } from './legal-7-definition'
import { legal7Parts } from './legal-7-parts'

export type Legal7Props<
  D extends CollectionDefinition = typeof legal7Definition,
> = LegalBlockProps<D>

/** Clientes: the clients of the office as a Tabela, or as a Kanban by Status or Responsável, with the contact, the active cases and the contracts. Controlled like `Collection`: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`. */
export function Legal7<
  const D extends CollectionDefinition = typeof legal7Definition,
>(props: Legal7Props<D>): ReactNode {
  const {
    definition = legal7Definition,
    parts = legal7Parts,
    ...rest
  } = props as unknown as Legal7Props
  return <Collection {...rest} definition={definition} parts={parts} />
}
