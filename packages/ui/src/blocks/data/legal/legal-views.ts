import { legalClientsView } from './contexts/clients'
import { legalContractsView } from './contexts/contracts'
import { legalDeadlinesView } from './contexts/deadlines'
import { legalFeesView } from './contexts/fees'
import { legalMattersView } from './contexts/matters'
import { legalMonitoringView } from './contexts/monitoring'
import { legalPublicationsView } from './contexts/publications'

export const legalViews = {
  clients: legalClientsView,
  contracts: legalContractsView,
  deadlines: legalDeadlinesView,
  fees: legalFeesView,
  matters: legalMattersView,
  monitoring: legalMonitoringView,
  publications: legalPublicationsView,
}

export type LegalViews = typeof legalViews
