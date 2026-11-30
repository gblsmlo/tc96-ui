'use client'

import { legal1ClientDefinition } from './contexts/clients'
import { legal1ContractDefinition } from './contexts/contracts'
import { legal1DeadlineDefinition } from './contexts/deadlines'
import { legal1FeeDefinition } from './contexts/fees'
import { legal1MatterDefinition } from './contexts/matters'
import { legal1MonitoringDefinition } from './contexts/monitoring'
import { legal1PublicationDefinition } from './contexts/publications'
import { Legal1Collection } from './legal-1-collection'
import { legal1MatterKinds, pickLegal1 } from './legal-1-options'
import type { Legal1Props } from './types'

export function Legal1(props: Readonly<Legal1Props>) {
  switch (props.context) {
    case 'clients':
      return (
        <Legal1Collection
          key="clients"
          {...props}
          definition={legal1ClientDefinition}
        />
      )
    case 'contracts':
      return (
        <Legal1Collection
          key="contracts"
          {...props}
          definition={legal1ContractDefinition}
        />
      )
    case 'deadlines':
      return (
        <Legal1Collection
          key="deadlines"
          {...props}
          definition={legal1DeadlineDefinition}
        />
      )
    case 'fees':
      return (
        <Legal1Collection
          key="fees"
          {...props}
          definition={legal1FeeDefinition}
        />
      )
    case 'matters': {
      const { onCreate } = props
      return (
        <Legal1Collection
          key="matters"
          {...props}
          definition={legal1MatterDefinition}
          onCreate={
            onCreate
              ? (kind) => {
                  const matterKind = pickLegal1(legal1MatterKinds, kind)
                  if (matterKind) onCreate(matterKind)
                }
              : undefined
          }
        />
      )
    }
    case 'monitoring':
      return (
        <Legal1Collection
          key="monitoring"
          {...props}
          definition={legal1MonitoringDefinition}
        />
      )
    case 'publications':
      return (
        <Legal1Collection
          key="publications"
          {...props}
          definition={legal1PublicationDefinition}
        />
      )
  }
}

export const legal1DefaultVisibleColumns = {
  clients: legal1ClientDefinition.defaultVisibleColumns,
  contracts: legal1ContractDefinition.defaultVisibleColumns,
  deadlines: legal1DeadlineDefinition.defaultVisibleColumns,
  fees: legal1FeeDefinition.defaultVisibleColumns,
  matters: legal1MatterDefinition.defaultVisibleColumns,
  monitoring: legal1MonitoringDefinition.defaultVisibleColumns,
  publications: legal1PublicationDefinition.defaultVisibleColumns,
} as const

export const legal1Views = {
  clients: legal1ClientDefinition.views,
  contracts: legal1ContractDefinition.views,
  deadlines: legal1DeadlineDefinition.views,
  fees: legal1FeeDefinition.views,
  matters: legal1MatterDefinition.views,
  monitoring: legal1MonitoringDefinition.views,
  publications: legal1PublicationDefinition.views,
} as const
