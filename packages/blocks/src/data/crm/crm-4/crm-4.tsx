'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode, useMemo } from 'react'
import type { CrmBlockProps } from '../shared/types'
import { crm4Definition } from './crm-4-definition'
import { crm4Parts } from './crm-4-parts'
import type {
  CrmCompaniesOption,
  CrmCompaniesPerson,
  CrmCompaniesRecord,
} from './types'

export type Crm4Props<D extends CollectionDefinition = typeof crm4Definition> =
  Omit<CrmBlockProps<D, undefined, CrmCompaniesRecord>, 'catalogs'> & {
    /** The people the Owner cell, filter and action offer. */
    owners?: readonly CrmCompaniesPerson[]
    /** The industries the Industry cell, filter and action offer. */
    sectors?: readonly CrmCompaniesOption[]
    /** The tag catalog of the Tags filter. */
    tags?: readonly CrmCompaniesOption[]
  }

const noOptions: readonly CrmCompaniesOption[] = []

/** Companies: the companies of the CRM as a table, each with its website, owner, industry and address, with the saved views, the Owner, Industry, Tags and Archived filters, Archive and Unarchive. The owner and the industry change in the row, as an `edit`, or for the selected companies; an archived company keeps its own. Controlled: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`. */
export function Crm4<
  const D extends CollectionDefinition = typeof crm4Definition,
>(props: Crm4Props<D>): ReactNode {
  const {
    definition = crm4Definition,
    owners = noOptions,
    parts = crm4Parts,
    sectors = noOptions,
    tags = noOptions,
    ...rest
  } = props as unknown as Crm4Props
  const catalogs = useMemo(
    () => ({ owners, sectors, tags }),
    [owners, sectors, tags],
  )
  return (
    <Collection
      {...rest}
      catalogs={catalogs}
      definition={definition}
      parts={parts}
    />
  )
}
