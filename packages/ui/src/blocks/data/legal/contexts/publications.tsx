import {
  BuildingsIcon,
  HashIcon,
  HourglassIcon,
  QuotesIcon,
} from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import {
  LegalDateField,
  LegalNumberField,
  LegalPeopleField,
  LegalTextField,
} from '../legal-fields'
import type {
  LegalPublication,
  LegalPublicationColumnId,
  LegalPublicationSort,
  LegalPublicationView,
} from '../types'
import { type LegalDefinition, legalField } from './definition'

const field = legalField<LegalPublication>

export const legalPublicationColumns: readonly LegalPublicationColumnId[] = [
  'title',
  'lawsuit',
  'number',
  'tribunal',
  'availableOn',
  'excerpt',
  'lawyers',
  'wait',
]

export const legalPublicationViews: readonly LegalPublicationView[] = [
  'all',
  'unlinked',
  'linked',
]

export const legalPublicationDefinition: LegalDefinition<
  LegalPublication,
  LegalPublicationColumnId,
  LegalPublicationView,
  LegalPublicationSort
> = {
  columns: legalPublicationColumns,
  context: 'publications',
  defaultVisibleColumns: ['title', 'lawsuit', 'number'],
  fields: {
    availableOn: field(
      propertyIcons.date,
      150,
      (item) => item.availableOn,
      (item, context, label) => (
        <LegalDateField
          context={context}
          label={label}
          value={item.availableOn}
        />
      ),
    ),
    excerpt: field(
      QuotesIcon,
      320,
      (item) => item.excerpt,
      (item) => <LegalTextField value={item.excerpt} />,
    ),
    lawsuit: field(
      propertyIcons.case,
      260,
      (item) => item.lawsuitTitle,
      (item) => <LegalTextField value={item.lawsuitTitle} />,
    ),
    lawyers: field(
      propertyIcons.person,
      200,
      (item) => item.lawyers,
      (item, _, label) => (
        <LegalPeopleField label={label} names={item.lawyers} />
      ),
      { skeleton: 'avatar' },
    ),
    number: field(
      HashIcon,
      260,
      (item) => item.number,
      (item, context, label) => (
        <LegalNumberField context={context} label={label} value={item.number} />
      ),
      { interactive: true },
    ),
    tribunal: field(
      BuildingsIcon,
      140,
      (item) => item.tribunal,
      (item) => <LegalTextField value={item.tribunal} />,
    ),
    wait: field(
      HourglassIcon,
      130,
      (item) => item.wait,
      (item) => <LegalTextField value={item.wait} />,
    ),
  },
  labels: (labels) => labels.contexts.publications,
  settingsColumns: [
    'lawsuit',
    'number',
    'tribunal',
    'availableOn',
    'wait',
    'excerpt',
    'lawyers',
  ],
  sorts: ['oldest', 'newest'],
  views: legalPublicationViews,
}
