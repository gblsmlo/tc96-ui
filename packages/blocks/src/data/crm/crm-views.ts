import {
  crmCompaniesDefinition,
  crmPeopleDefinition,
} from './crm-contacts-definition'
import { crmLeadsDefinition } from './crm-leads-definition'

export const crmViews = {
  companies: crmCompaniesDefinition,
  leads: crmLeadsDefinition,
  people: crmPeopleDefinition,
} as const
