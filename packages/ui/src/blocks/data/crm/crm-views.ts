import { crmCompaniesView, crmPeopleView } from './crm-contacts-view'
import { crmLeadsView } from './crm-leads-view'

export const crmViews = {
  companies: crmCompaniesView,
  leads: crmLeadsView,
  people: crmPeopleView,
} as const
