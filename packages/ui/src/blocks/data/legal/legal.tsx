'use client'

import { legalClientDefinition } from './contexts/clients'
import { legalContractDefinition } from './contexts/contracts'
import { legalDeadlineDefinition } from './contexts/deadlines'
import { legalFeeDefinition } from './contexts/fees'
import { legalMatterDefinition } from './contexts/matters'
import { legalMonitoringDefinition } from './contexts/monitoring'
import { legalPublicationDefinition } from './contexts/publications'
import { LegalCollection } from './legal-collection'
import { legalMatterKinds, pickLegal } from './legal-options'
import type { LegalProps } from './types'

/** The one collection block of the legal domain. `context` picks what it lists: `matters`, `deadlines`, `publications`, `monitoring`, `contracts`, `fees` or `clients`; every context renders as a Tabela, and every context except `publications` also as a Kanban, with the same toolbar, selection actions and pagination. Composes the shared data collection, `ActionBar`, `CollectionPagination`, the view settings sections and the text, people and tags properties. Controlled: it never filters, sorts or pages `records`; statuses come from `@tc96/ui/lib/vocabulary`. */
export function Legal(props: Readonly<LegalProps>) {
  switch (props.context) {
    case 'clients':
      return (
        <LegalCollection
          key="clients"
          {...props}
          definition={legalClientDefinition}
        />
      )
    case 'contracts':
      return (
        <LegalCollection
          key="contracts"
          {...props}
          definition={legalContractDefinition}
        />
      )
    case 'deadlines':
      return (
        <LegalCollection
          key="deadlines"
          {...props}
          definition={legalDeadlineDefinition}
        />
      )
    case 'fees':
      return (
        <LegalCollection
          key="fees"
          {...props}
          definition={legalFeeDefinition}
        />
      )
    case 'matters': {
      const { onCreate } = props
      return (
        <LegalCollection
          key="matters"
          {...props}
          definition={legalMatterDefinition}
          onCreate={
            onCreate
              ? (kind) => {
                  const matterKind = pickLegal(legalMatterKinds, kind)
                  if (matterKind) onCreate(matterKind)
                }
              : undefined
          }
        />
      )
    }
    case 'monitoring':
      return (
        <LegalCollection
          key="monitoring"
          {...props}
          definition={legalMonitoringDefinition}
        />
      )
    case 'publications':
      return (
        <LegalCollection
          key="publications"
          {...props}
          definition={legalPublicationDefinition}
        />
      )
  }
}

export const legalDefaultVisibleColumns = {
  clients: legalClientDefinition.defaultVisibleColumns,
  contracts: legalContractDefinition.defaultVisibleColumns,
  deadlines: legalDeadlineDefinition.defaultVisibleColumns,
  fees: legalFeeDefinition.defaultVisibleColumns,
  matters: legalMatterDefinition.defaultVisibleColumns,
  monitoring: legalMonitoringDefinition.defaultVisibleColumns,
  publications: legalPublicationDefinition.defaultVisibleColumns,
} as const

export const legalViews = {
  clients: legalClientDefinition.views,
  contracts: legalContractDefinition.views,
  deadlines: legalDeadlineDefinition.views,
  fees: legalFeeDefinition.views,
  matters: legalMatterDefinition.views,
  monitoring: legalMonitoringDefinition.views,
  publications: legalPublicationDefinition.views,
} as const
