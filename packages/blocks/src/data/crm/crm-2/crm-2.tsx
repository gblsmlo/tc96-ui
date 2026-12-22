'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode, useMemo } from 'react'
import type {
  CrmBlockProps,
  CrmContactsCompany,
  CrmContactsPartsOptions,
} from '../shared/types'
import { crm2Definition } from './crm-2-definition'
import { crm2Parts } from './crm-2-parts'

export type Crm2Props<D extends CollectionDefinition = typeof crm2Definition> =
  CrmBlockProps<D, CrmContactsPartsOptions, CrmContactsCompany> & {
    /** The confirmed search text; when set, the toolbar shows the search field, which reports the `search` event. */
    search?: string
  }

/** Empresas: the companies of the CRM as Lista or Tabela, with the saved views, the Arquivados, Tags and Leads filters, Definir setor, Arquivar and Desarquivar. The Pessoas and Empresas items of its view switcher report a `view` change through `onStateChange`; the consumer answers `people` by mounting `Crm1`. Controlled: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`. */
export function Crm2<
  const D extends CollectionDefinition = typeof crm2Definition,
>(props: Crm2Props<D>): ReactNode {
  const {
    definition = crm2Definition,
    parts = crm2Parts,
    search,
    ...rest
  } = props as unknown as Crm2Props
  const mountedParts = useMemo(
    () => ({ ...parts, options: { ...parts.options, search } }),
    [parts, search],
  )
  return <Collection {...rest} definition={definition} parts={mountedParts} />
}
