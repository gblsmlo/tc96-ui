'use client'

import { FileTextIcon, type Icon, ReceiptIcon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/ui/icon-frame'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupLink } from '@tc96/ui/patterns/records/group/composition/record-group-link/record-group-link'
import { defaultRecordGroupBlockLabels } from '../../shared/labels'
import { recordGroupShell } from '../../shared/record-group-shell'
import { RecordGroupStatusMeta } from '../../shared/record-group-status-meta'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
} from '../../shared/types'
import {
  defaultRecordGroupDocuments3Catalog,
  type RecordGroupDocuments3Catalog,
  type RecordGroupDocuments3Status,
} from './catalog'

export type RecordGroupDocuments3LinkKind = 'file' | 'record'

export interface RecordGroupDocuments3Link {
  /** Destination of the anchor row. */
  href: string
  /** Stable id of the link. */
  id: string
  /** Picks the icon: a file or a record. */
  kind: RecordGroupDocuments3LinkKind
  /** Text of the row. */
  label: string
  /** Prepared muted text shown before the status badge. */
  meta?: string
  /** Key of the catalog status shown as a badge. */
  status?: RecordGroupDocuments3Status
}

export type RecordGroupDocuments3Labels = RecordGroupBlockLabels

export interface RecordGroupDocuments3Props extends RecordGroupBlockProps {
  /** Status vocabulary; built with `createRecordGroupDocuments3Catalog`. */
  catalog?: RecordGroupDocuments3Catalog
  /** Overrides for the default English labels. */
  labels?: Partial<RecordGroupDocuments3Labels>
  /** Links to list, already filtered and sorted. */
  links: readonly RecordGroupDocuments3Link[]
}

export const defaultRecordGroupDocuments3Labels: RecordGroupDocuments3Labels = {
  ...defaultRecordGroupBlockLabels,
  empty: 'No linked records yet',
  loading: 'Loading linked records',
  title: 'Linked records',
}

const linkIcons: Record<RecordGroupDocuments3LinkKind, Icon> = {
  file: FileTextIcon,
  record: ReceiptIcon,
}

/** The records tied to another record: a `RecordGroup` with one `RecordGroupLink` anchor per link, led by a record or file `IconFrame`, with a muted meta and a status badge from the catalog. It filters nothing and never fetches. */
export function RecordGroupDocuments3({
  catalog = defaultRecordGroupDocuments3Catalog,
  labels: labelsProp,
  links,
  ...props
}: Readonly<RecordGroupDocuments3Props>) {
  const labels = { ...defaultRecordGroupDocuments3Labels, ...labelsProp }

  return (
    <RecordGroup {...recordGroupShell(props, labels, links.length)}>
      {links.map(({ href, id, kind, label, meta, status }) => {
        const LinkIcon = linkIcons[kind]
        const statusMeta = status ? catalog.status[status] : undefined

        return (
          <RecordGroupLink
            href={href}
            key={id}
            leading={
              <IconFrame shape="rounded" size="xs">
                <LinkIcon aria-hidden="true" />
              </IconFrame>
            }
            meta={
              statusMeta || meta ? (
                <RecordGroupStatusMeta status={statusMeta}>
                  {meta}
                </RecordGroupStatusMeta>
              ) : undefined
            }
          >
            {label}
          </RecordGroupLink>
        )
      })}
    </RecordGroup>
  )
}
