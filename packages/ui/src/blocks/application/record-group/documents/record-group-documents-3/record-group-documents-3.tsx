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
  href: string
  id: string
  kind: RecordGroupDocuments3LinkKind
  label: string
  meta?: string
  status?: RecordGroupDocuments3Status
}

export type RecordGroupDocuments3Labels = RecordGroupBlockLabels

export interface RecordGroupDocuments3Props extends RecordGroupBlockProps {
  catalog?: RecordGroupDocuments3Catalog
  labels?: Partial<RecordGroupDocuments3Labels>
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
