'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode, useMemo } from 'react'
import type {
  CrmBlockProps,
  CrmContactsPerson,
  CrmContactsPartsOptions,
} from '../shared/types'
import { crm1Definition } from './crm-1-definition'
import { crm1Parts } from './crm-1-parts'

export type Crm1Props<D extends CollectionDefinition = typeof crm1Definition> =
  CrmBlockProps<D, CrmContactsPartsOptions, CrmContactsPerson> & {
    /** The confirmed search text; when set, the toolbar shows the search field, which reports the `search` event. */
    search?: string
  }

/** Pessoas: the people of the CRM as Lista or Tabela, with the saved views, the Arquivados, Tags and Leads filters, Arquivar and Desarquivar. The Pessoas and Empresas items of its view switcher report a `view` change through `onStateChange`; the consumer answers `companies` by mounting `Crm2`. Controlled: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`. */
export function Crm1<
  const D extends CollectionDefinition = typeof crm1Definition,
>(props: Crm1Props<D>): ReactNode {
  const {
    definition = crm1Definition,
    parts = crm1Parts,
    search,
    ...rest
  } = props as unknown as Crm1Props
  const mountedParts = useMemo(
    () => ({ ...parts, options: { ...parts.options, search } }),
    [parts, search],
  )
  return <Collection {...rest} definition={definition} parts={mountedParts} />
}
