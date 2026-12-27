'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode, useMemo } from 'react'
import type { CrmBlockProps } from '../shared/types'
import { crm1Definition } from './crm-1-definition'
import { crm1Parts } from './crm-1-parts'
import type { CrmContactsOption, CrmContactsRecord } from './types'

export type Crm1Props<D extends CollectionDefinition = typeof crm1Definition> =
  Omit<CrmBlockProps<D, undefined, CrmContactsRecord>, 'catalogs'> & {
    /** The tag catalog of the Tags filter. */
    tags?: readonly CrmContactsOption[]
  }

const noTags: readonly CrmContactsOption[] = []

/** People: the people of the CRM as a table, each with how to reach them, the company they work at and their job title, with the saved views, the Archived, Tags and Leads filters, Archive and Unarchive. Controlled: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`. */
export function Crm1<
  const D extends CollectionDefinition = typeof crm1Definition,
>(props: Crm1Props<D>): ReactNode {
  const {
    definition = crm1Definition,
    parts = crm1Parts,
    tags = noTags,
    ...rest
  } = props as unknown as Crm1Props
  const catalogs = useMemo(() => ({ tags }), [tags])
  return (
    <Collection
      {...rest}
      catalogs={catalogs}
      definition={definition}
      parts={parts}
    />
  )
}
