'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type { ReactNode } from 'react'
import type { LegalBlockProps } from '../shared/types'
import { legal3Definition } from './legal-3-definition'
import { legal3Parts } from './legal-3-parts'

export type Legal3Props<
  D extends CollectionDefinition = typeof legal3Definition,
> = LegalBlockProps<D>

/** Publicações: the publications of the courts as a Tabela, linked or not to a Processo. A publication has no stage, so there is no Kanban. Controlled like `Collection`: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`. */
export function Legal3<
  const D extends CollectionDefinition = typeof legal3Definition,
>(props: Legal3Props<D>): ReactNode {
  const {
    definition = legal3Definition,
    parts = legal3Parts,
    ...rest
  } = props as unknown as Legal3Props
  return <Collection {...rest} definition={definition} parts={parts} />
}
