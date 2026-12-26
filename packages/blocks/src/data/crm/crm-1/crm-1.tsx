'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { type ReactNode, useMemo } from 'react'
import type { DataCollectionPerson } from '../../shared/collection/types'
import type { CrmBlockProps } from '../shared/types'
import { crm1Definition } from './crm-1-definition'
import { crm1Parts } from './crm-1-parts'
import type {
  Crm1PartsOptions,
  CrmContactsOption,
  CrmContactsRecord,
  CrmContactsStage,
} from './types'

export type Crm1Props<D extends CollectionDefinition = typeof crm1Definition> =
  Omit<CrmBlockProps<D, Crm1PartsOptions, CrmContactsRecord>, 'catalogs'> & {
    /** The stages of the relationship, in the order of the board. */
    stages: readonly CrmContactsStage[]
    /** The people the Owner avatar of the card offers. */
    owners?: readonly DataCollectionPerson[]
    /** The tag catalog of the Tags filter. */
    tags?: readonly CrmContactsOption[]
  }

const noTags: readonly CrmContactsOption[] = []
const noOwners: readonly DataCollectionPerson[] = []

/** Contacts: the people and the companies of the CRM in one collection, as Table or as a board by stage (`stages`), with the All, People and Companies views, the saved views, the Stage, Archived, Tags and Leads filters, Archive and Unarchive. The stage changes in the row, as an `edit` of `stageId`, or by dropping the card in another column, as a `move`; an archived contact keeps its stage. The card shows the contact's `summary` in up to two lines, counts its tasks, comments and documents, each with a menu that reports `createRelated` or `viewRelated`, and shows its owner, an `edit` of `ownerId`. Controlled: it never fetches, filters, sorts, pages or edits records; every gesture reaches `onStateChange` or `onAction`. */
export function Crm1<
  const D extends CollectionDefinition = typeof crm1Definition,
>(props: Crm1Props<D>): ReactNode {
  const {
    definition = crm1Definition,
    owners = noOwners,
    parts = crm1Parts,
    stages,
    tags = noTags,
    ...rest
  } = props as unknown as Crm1Props
  const catalogs = useMemo(
    () => ({ stages: stages.map(({ id, label }) => ({ id, label })), tags }),
    [stages, tags],
  )
  const mountedParts = useMemo(
    () => ({ ...parts, options: { ...parts.options, owners, stages } }),
    [owners, parts, stages],
  )
  return (
    <Collection
      {...rest}
      catalogs={catalogs}
      definition={definition}
      parts={mountedParts}
    />
  )
}
