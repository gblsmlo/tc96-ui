import { legalClientsDefinition } from './contexts/clients'
import { legalContractsDefinition } from './contexts/contracts'
import { legalDeadlinesDefinition } from './contexts/deadlines'
import { legalFeesDefinition } from './contexts/fees'
import { legalMattersDefinition } from './contexts/matters'
import { legalMonitoringDefinition } from './contexts/monitoring'
import { legalPublicationsDefinition } from './contexts/publications'

export const legalViews = {
  clients: legalClientsDefinition,
  contracts: legalContractsDefinition,
  deadlines: legalDeadlinesDefinition,
  fees: legalFeesDefinition,
  matters: legalMattersDefinition,
  monitoring: legalMonitoringDefinition,
  publications: legalPublicationsDefinition,
}

export type LegalViews = typeof legalViews
